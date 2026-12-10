# Aidanisman — AI assistant for SMBs (Turkey)

**Partner product · fullstack · live at [aidanisman.tr](https://aidanisman.tr)**

![Aidanisman](images/aidanisman-hero.webp)

## Problem

SMBs get the same questions every day in WhatsApp, Instagram, Telegram and on their website. Answering manually is slow and inconsistent; leads get lost; bookings depend on someone being online.

## Solution

AIDanisman is an AI assistant that answers from a company's documents and price lists, captures leads and books meetings. It works across:

- WhatsApp;
- Telegram;
- Instagram;
- the website widget.

The product was adapted for the Turkish market: TR/EN/RU interface, industry scenarios, pricing, landing and KVKK pages.

## My role

Partner and fullstack developer. I built the product from scratch: data model and API, customer dashboard, AI agents, RAG pipeline, channel integrations, billing and production deployment.

## Architecture

```mermaid
flowchart LR
  CH[WhatsApp / Telegram / Instagram / website] --> API
  API[Nuxt 4 / Nitro] --> DB[(PostgreSQL)]
  API --> Q[(Qdrant)]
  API --> LLM[OpenAI]
  API --> CAL[Google Calendar]
  API --> SHEETS[Google Sheets]
  API --> STRIPE[Stripe]
  API --> DASH[Customer dashboard]
```

## Stack

Nuxt 4 · Vue 3 · TypeScript · Nitro · PostgreSQL · Drizzle · Qdrant · OpenAI · Tailwind · shadcn-vue · Zod · Stripe · Docker · PM2

## Key decisions

- **Multi-tenant by design.** Accounts, agents, plans, limits and answer credits are isolated per business; every query is scoped to a tenant.
- **RAG over the customer's documents.** PDF/DOCX/text parsing, chunking, embeddings and search in Qdrant; the agent answers from the knowledge base instead of inventing facts.
- **Tool-using agent.** The assistant can capture leads, book meetings in Google Calendar, export leads to Google Sheets and hand the dialog to a human.
- **Channel integrations.** Website iframe, WhatsApp and Instagram via Unipile, Telegram bots, plus voice message validation and transcription.
- **Billing that survives retries.** Stripe subscriptions, webhooks, renewals, refunds and protection against duplicate charges.
- **Background jobs on PostgreSQL.** Queue, retries, locks and cron for subscriptions, payments and channel sync.

## Results

- Live commercial service with self-registration and online payment.
- Public product page reports 1–3 second replies and 5–10 minute onboarding on company data.
- Product adapted for the Turkish market, including TR/EN/RU and KVKK pages.

## Code

Partner product; the code is private (NDA). This case shows the architecture and public screenshots. See [code samples](https://github.com/aidarmrzk/case-studies/tree/main/samples) for simplified, sanitized examples.

## Links

- Live: [aidanisman.tr](https://aidanisman.tr)
- Portfolio: [aidarmrzk.ru](https://aidarmrzk.ru)
