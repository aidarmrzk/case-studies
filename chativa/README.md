# Chativa — AI sales automation SaaS

**Own product · fullstack · live at [chativa.ru](https://chativa.ru/)**

![Chativa](images/chativa-hero.webp)

## Problem

Small businesses sell through Instagram and Telegram, but the flow is manual: reply in DMs, qualify the lead, send a payment link, deliver the product, and keep the conversation alive. At scale this breaks: slow replies, lost leads and inconsistent answers.

## Solution

Chativa is a SaaS that turns Instagram comments and DMs into paid Telegram sales and runs AI agents across channels. It combines:

- dialog scenarios for sales and support;
- a knowledge base with grounded answers;
- payments and automatic product delivery;
- an admin area for dialogs, leads, scenarios and the knowledge base.

![Chativa flow](images/chativa-flow.webp)

## My role

Own product. I designed and built it end to end: product flows, frontend, backend, AI integration, billing, channel integrations, admin and deployment.

## Architecture

```mermaid
flowchart LR
  IG[Instagram] --> API
  TG[Telegram] --> API
  WEB[Website widget] --> API
  MP[Marketplace / Avito] --> API
  API[Nuxt / Nitro API] --> DB[(PostgreSQL)]
  API --> Q[(Qdrant)]
  API --> LLM[OpenAI]
  API --> PAY[Payments]
  API --> ADMIN[Admin panel]
```

## Stack

Nuxt · TypeScript · OpenAI · RAG · Qdrant · PostgreSQL · payments · Telegram / Instagram / Avito integrations · Docker

## Key decisions

- **Channel adapters behind one conversation contract.** Instagram, Telegram, the website widget and marketplaces have different APIs; the dialog engine works with a single normalized message model.
- **Per-account knowledge base in Qdrant.** Answers are grounded in the business's own documents and product data, not generic model knowledge.
- **Billing inside the product flow.** A payment unlocks delivery automatically, so the sales flow does not depend on a manual step.
- **Admin as a first-class surface.** Dialog history, leads, scenarios and the knowledge base are editable without a deploy.
- **Fast first value.** A first automation can go live in about 10 minutes for a typical scenario.

## Results

- Live SaaS with 24/7 sales and support flows.
- First automation goes live in about 10 minutes.
- Runs across Instagram, Telegram, the website and marketplaces.

## Code

Own product; the code is private. This case shows the architecture and public screenshots. See [code samples](https://github.com/aidarmrzk/case-studies/tree/main/samples) for simplified, sanitized examples.

## Links

- Live: [chativa.ru](https://chativa.ru/)
- Portfolio: [aidarmrzk.ru](https://aidarmrzk.ru)
