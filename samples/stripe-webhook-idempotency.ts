/**
 * Illustrative example: Stripe webhook handling with idempotency.
 *
 * This is simplified, sanitized code for a case study. It is not production
 * code and contains no client or partner code.
 *
 * Production concerns not shown here:
 * - secret management and key rotation;
 * - full event coverage and retry policy;
 * - a dead-letter queue and alerting;
 * - wrapping each handler in a database transaction.
 */
import type { H3Event } from 'h3';
import { createError, defineEventHandler, getHeader, readRawBody } from 'h3';
import Stripe from 'stripe';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { processedStripeEvents, subscriptions } from '../db/schema';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export default defineEventHandler(async (event: H3Event) => {
  const signature = getHeader(event, 'stripe-signature');
  const rawBody = await readRawBody(event);

  if (!signature || !rawBody) {
    throw createError({ statusCode: 400, message: 'Missing signature or body' });
  }

  let stripeEvent: Stripe.Event;
  try {
    // The raw body is required: parsing it first would break the signature.
    stripeEvent = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch {
    throw createError({ statusCode: 400, message: 'Invalid signature' });
  }

  // Idempotency: a unique constraint on event_id turns duplicate deliveries
  // into a no-op. Insert first and handle the event only if the insert won.
  const inserted = await db
    .insert(processedStripeEvents)
    .values({ eventId: stripeEvent.id, type: stripeEvent.type })
    .onConflictDoNothing()
    .returning({ eventId: processedStripeEvents.eventId });

  if (inserted.length === 0) {
    return { received: true, duplicate: true };
  }

  switch (stripeEvent.type) {
    case 'checkout.session.completed': {
      const session = stripeEvent.data.object as Stripe.Checkout.Session;

      await db
        .update(subscriptions)
        .set({
          status: 'active',
          stripeCustomerId: String(session.customer),
        })
        .where(eq(subscriptions.stripeSessionId, session.id));

      break;
    }

    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const subscription = stripeEvent.data.object as Stripe.Subscription;

      await db
        .update(subscriptions)
        .set({ status: subscription.status })
        .where(eq(subscriptions.stripeSubscriptionId, subscription.id));

      break;
    }

    default:
      // Acknowledge unhandled events so Stripe stops retrying them.
      break;
  }

  return { received: true };
});
