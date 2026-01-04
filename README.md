# ¡HolaOlas! Embed Examples

¡HolaOlas! is the booking platform powering the public experience pages listed below. This repository shows how to embed those production pages on any website without additional credentials.

## Who this is for
- Developers, agencies, and webmasters integrating ¡HolaOlas! bookings
- Teams needing copy-paste examples that stay close to production

## What you can embed
- Provider pages (list and book all experiences from one operator)
- Individual experiences (shared, private, hotel-branded, activities)
- Booking flows that already handle payments through Stripe (funds go directly to the operator)

## Integration overview
- Use the production URLs below directly in iframes or in a thin web component wrapper.
- Start from the examples in `examples/` and adapt styling (width, height, responsiveness) to your site.
- No API key is required for the public booking pages used here.
- Payments are handled directly by the operator via Stripe (¡HolaOlas! never touches funds).

## Quick start
1. Pick one of the production URLs below.
2. Copy an example from `examples/`.
3. Adjust iframe height and container width to your layout.

## Real production URLs
- Provider page: https://holaolas.app/en/p/adorablesailing
- Shared experience: https://holaolas.app/en/p/adorablesailing/e/el-colectivo-excursion-compartida-en-velero-por-la-laguna-de-bacalar-bacalar
- Private experience: https://holaolas.app/en/p/adorablesailing/e/the-adventurers-5-hour-private-sailing-excursion-on-the-lagoon-bacalar
- Hotel demo: https://holaolas.app/en/p/adorable-sailing/e/casa-bonita-bacalar
- Private windsurf lesson: https://holaolas.app/en/p/navegua-bacalar/e/1-windsurfing-course-bacalar
- Real embedded site example: https://adorablesailing.com/en/elFavorito.html

## Experience IDs
Experience IDs come from the ¡HolaOlas! dashboard URLs (see `ids.json`):
- Hotel demo: `533cf2b2-1b02-4a49-803c-9e7fe56997b6`
- Shared experience: `d8bfd3eb-5de8-4292-b05b-72cb9371d8e9`
- Private experience: `98e13319-8836-4793-bcb2-57a60146ba6c`
- Windsurf activity: `5332813a-4967-4f89-9c77-3d4fa6066c04`

## Examples in this repo
- `examples/booking-form-embed.html`: responsive iframes for each experience type
- `examples/iframe-integration.html`: single provider page embedded with simple sizing controls
- `examples/web-component-basic.js`: lightweight web component that wraps a ¡HolaOlas! URL in a responsive iframe

## More docs
- Overview: `docs/overview.md`
- Integration guide: `docs/integration.md`
- FAQ: `docs/faq.md`

Maintained by ¡HolaOlas! — support: https://murmure-zeta.vercel.app/fr/contact
