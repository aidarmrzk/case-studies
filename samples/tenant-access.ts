/**
 * Illustrative multi-tenant access guard.
 *
 * This is simplified, sanitized code for a case study. It is not production
 * code and contains no client or partner code.
 *
 * In a multi-tenant SaaS, every request must answer three questions:
 * 1. Which tenant does this request belong to?
 * 2. Is the current user a member of that tenant?
 * 3. Does the tenant still have the credits/limits required for the action?
 */
import { createError } from 'h3';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { tenants } from '../db/schema';

export interface User {
  id: string;
  tenantId: string | null;
  role: 'owner' | 'admin' | 'member';
}

export interface Tenant {
  id: string;
  slug: string;
  plan: 'free' | 'pro' | 'business';
  credits: number;
}

export interface RequestContext {
  user: User;
  tenant: Tenant;
}

/**
 * Resolve the tenant from the request host (workspace.example.com) or,
 * in an API context, from the authenticated session.
 */
export async function resolveTenant(input: {
  host: string;
  user: User;
}): Promise<Tenant> {
  const slug = input.host.split('.')[0];

  const tenant = await db.query.tenants.findFirst({
    where: eq(tenants.slug, slug),
  });

  if (!tenant) {
    throw createError({ statusCode: 404, message: 'Workspace not found' });
  }

  return tenant;
}

/** A user can only access the tenant they belong to. */
export function assertMembership(user: User, tenant: Tenant): void {
  if (!user.tenantId || user.tenantId !== tenant.id) {
    throw createError({ statusCode: 403, message: 'No access to this workspace' });
  }
}

/** Plan limits are checked before the expensive work starts. */
export function assertCredits(tenant: Tenant): void {
  if (tenant.credits <= 0) {
    throw createError({ statusCode: 402, message: 'Plan limit reached' });
  }
}

/**
 * Every data access goes through this helper. The tenant id is passed
 * explicitly, so forgetting the filter is visible in review instead of
 * becoming a silent cross-tenant leak.
 */
export function withTenant<T>(
  ctx: RequestContext,
  query: (tenantId: string) => Promise<T>,
): Promise<T> {
  return query(ctx.tenant.id);
}
