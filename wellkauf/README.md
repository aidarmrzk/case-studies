# Wellkauf — international e-commerce

**Client work · frontend developer · [case study on aidarmrzk.ru](https://aidarmrzk.ru/cases/wellkauf-commerce)**

![Wellkauf](images/wellkauf.jpg)

## Scope

Wellkauf is an international e-commerce service. I worked on the frontend of three connected web applications:

- the customer storefront;
- the internal admin panel;
- the content blog.

## My role

Frontend developer in a product team. I owned client-side features and integrations across the three apps, working with the backend and design teams.

## Architecture

```mermaid
flowchart LR
  STORE[Storefront<br/>Next.js + React] --> API[Backend API]
  ADMIN[Admin panel<br/>Vue 3] --> API
  BLOG[Blog<br/>Nuxt 3] --> API
  API --> STRIPE[Stripe]
  API --> AUTH[Google / Apple OAuth]
  API --> DB[(Data)]
  STORE --> SENTRY[Sentry]
```

## Stack

Next.js · React · TypeScript · Effector · Vue 3 · Nuxt 3 · Vite · Tailwind · SCSS · Stripe · Zod · Sentry

## What I worked on

- Customer storefront on Next.js/React/TypeScript with Effector state management, SSR/SSG where needed.
- Stripe subscriptions and webhooks, Google/Apple OAuth sign-in.
- i18n, Zod form validation and Cookiebot consent for GDPR/ePrivacy.
- Admin panel on Vue 3: module refactoring, Vite, Sentry integration.
- Blog on Nuxt 3: i18n, SEO (meta tags, sitemap, Open Graph).
- Performance work: lazy loading, code splitting, component memoization, Core Web Vitals.

## Key decisions

- **SSR/SSG by page type.** SEO pages are statically generated; account and checkout flows are server-rendered.
- **Typed boundaries.** TypeScript plus Zod validation on forms and API edges.
- **Payments as a product feature.** Subscriptions, webhooks and subscription management are part of the frontend flow.
- **Consent and localization from day one.** Cookiebot and i18n are built into the shell, not added later.
- **Observability.** Sentry is wired into the admin panel to catch client errors early.

## Code

Client work; the code is private. This case shows public product information and a public screenshot.

## Links

- Case study: [aidarmrzk.ru/cases/wellkauf-commerce](https://aidarmrzk.ru/cases/wellkauf-commerce)
- Portfolio: [aidarmrzk.ru](https://aidarmrzk.ru)
