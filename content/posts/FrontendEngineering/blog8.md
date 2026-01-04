---
title: "Building a Scalable React Frontend for Financial Dashboards"
date: "2026-01-03"
published: true
---

## Question

Describe a time you improved performance and reliability in a React-based financial application.

## Situation

- Bank's internal dashboards suffered from slow initial loads and frequent re-renders, especially on mobile.
- Data-heavy components pulled multiple APIs redundantly.

## Task

Improve frontend performance, UX consistency, and reliability for web and mobile users.

## Action

- Migrated to Next.js (SSR + ISR) to:
    - Pre-render critical routes
    - Reduce Time-to-First-Byte
- Implemented:
    - React Query for API caching and background refresh
    - Component memoization (useMemo, useCallback)
    - Code splitting and dynamic imports
    - Created a BFF layer in Node.js to aggregate APIs and reduce frontend complexity.
    - Enforced TypeScript strict mode for API contracts.

## Result

- Reduced page load time by ~50%
- Cut frontend API calls by ~40%
- Improved Lighthouse performance scores across web and mobile

## What I’d Do Differently Today

- Introduce server components selectively for data-heavy views
- Add frontend observability earlier (Web Vitals → Datadog RUM)