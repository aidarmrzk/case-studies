# AI Nutri — AI interpretation of lab tests

**Own product · fullstack · live at [ai-nutri.ru](https://ai-nutri.ru)**

![AI Nutri](images/ai-nutri.png)

## Problem

People receive lab results as PDFs or scans and often do not understand what the numbers mean or what to change in their diet. Generic search results are not personalized and can be misleading.

## Solution

AI Nutri is a web service that accepts lab results, interprets them with AI and produces personalized nutrition recommendations. The product includes a landing page, an account area and paid plans.

## My role

Own product and fullstack developer. I worked on user scenarios, frontend, server-side processing, AI integration and deployment.

## Architecture

```mermaid
flowchart LR
  U[User] --> APP[Nuxt app]
  APP --> API[Server API]
  API --> PARSE[Lab result parsing]
  PARSE --> AI[AI interpretation]
  AI --> REC[Personalized recommendations]
  API --> DB[(Database)]
  API --> PAY[Plans / payments]
```

## Stack

Nuxt · Vue · TypeScript · AI API · server-side processing · database

## Key decisions

- **Structured data before generation.** Lab results are parsed into a structured form before the model sees them, so the interpretation is grounded in the actual markers.
- **Personalized recommendations.** The output is tied to the user's results and nutrition context, not a generic article.
- **Clear product surface.** Landing, account area and paid plans make the service usable without a manual onboarding call.
- **Careful framing.** The product is positioned as an interpretation aid; the flow is built around uploading and reading results.

## Results

- Live product with paid plans.
- Public product page reports an average interpretation time of 15 seconds and 10k+ processed tests.

## Code

Own product; the code is private. This case shows the architecture and public screenshot.

## Links

- Live: [ai-nutri.ru](https://ai-nutri.ru)
- Portfolio: [aidarmrzk.ru](https://aidarmrzk.ru)
