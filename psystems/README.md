# PSystems — B2B platform (BMS)

**Client work · frontend developer · [psystems.biz](https://psystems.biz/)**

![PSystems](images/psystems.webp)

## Scope

PSystems is a B2B platform with a BMS (Business Management System) ecosystem and a corporate website. I worked on the frontend of the platform and the site.

BMS modules: Billing, Tracker, Messenger, Exchange, IAM, Academy, Archive.

## My role

Frontend developer. I worked on product interfaces, the design-system migration and the shared component library used across the platform and the corporate site.

## Architecture

```mermaid
flowchart LR
  BMS[BMS modules<br/>Billing, Tracker, Messenger, Exchange, IAM, Academy, Archive] --> UI[Shared UI library<br/>shadcn/UI + Tailwind]
  UI --> API[Backend API]
  SITE[Corporate site] --> API
  API --> I18N[i18n 12+ countries]
```

## Stack

Vue 3 · Nuxt · TypeScript · Pinia · Tailwind · shadcn/UI · SCSS · Vite · Figma

## What I worked on

- Product modules on Vue 3/Nuxt/TypeScript with typed API integration.
- Migration from Vuetify to shadcn/UI + Tailwind.
- Shared component library used by BMS and the corporate site.
- i18n for 12+ countries.
- Corporate site and product interfaces.

## Key decisions

- **Design-system migration without a feature freeze.** The UI moved to shadcn/UI + Tailwind incrementally, module by module.
- **One component library, several products.** BMS, the corporate site and internal tools share the same primitives.
- **Localization as architecture.** i18n is part of the component and routing model, not a later patch.
- **Typed state and API layer.** Pinia plus TypeScript keeps complex modules predictable.

## Results

- 7 BMS modules with a shared UI layer.
- Localization for 12+ countries.
- The component library is reused across the platform and the corporate site.

## Code

Client work; the code is private. This case shows public product information and a public screenshot.

## Links

- Live: [psystems.biz](https://psystems.biz/)
- Portfolio: [aidarmrzk.ru](https://aidarmrzk.ru)
