# Overview

¡HolaOlas! connects a public website to Stripe-backed booking flows. Public pages handle the booking UI and payments; Stripe processes funds directly to the operator. Embedding these pages lets you add bookings without rebuilding checkout.

## Core concepts
- Provider: an operator profile listing all its experiences (e.g., Adorable Sailing).
- Experience: a single product such as a shared outing, private charter, hotel-branded tour, or windsurf lesson.
- Booking: the transaction flow hosted by ¡HolaOlas! with Stripe payments.

## Public pages vs dashboard
- Public pages: production-ready booking pages you can embed or link to. No authentication is required to view them.
- Dashboard: authenticated back office where providers manage inventory and where experience IDs appear in the URL.

## Embed-first philosophy
- Use the existing public URLs; no custom API work is required for these examples.
- Keep the embed responsive and tall enough for the booking flow.
- Prefer minimal wrappers (iframe or a small web component) so updates on ¡HolaOlas! stay reflected automatically.

## Real URLs used in examples
- Provider page: https://holaolas.app/en/p/adorablesailing
- Shared experience: https://holaolas.app/en/p/adorablesailing/e/el-colectivo-excursion-compartida-en-velero-por-la-laguna-de-bacalar-bacalar
- Private experience: https://holaolas.app/en/p/adorablesailing/e/the-adventurers-5-hour-private-sailing-excursion-on-the-lagoon-bacalar
- Hotel demo: https://holaolas.app/en/p/adorable-sailing/e/casa-bonita-bacalar
- Windsurf lesson: https://holaolas.app/en/p/navegua-bacalar/e/1-windsurfing-course-bacalar
