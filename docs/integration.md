# Integration Guide

## Common patterns
- Link out: use the public URL directly (fastest, no layout work).
- Inline iframe: drop the public URL into an iframe and control width/height with your CSS.
- Thin web component: wrap the iframe in a reusable element for consistent sizing and sandboxing.

## Choosing what to embed
- Provider page: when you want visitors to browse all experiences from one operator.
- Single experience: when the surrounding page already gives context (hotel, article, landing page).
- Activities with upsells: embed the specific experience so users stay focused on that booking flow.

## iframe vs web component
- iframe: simplest, native, well-understood; keep it responsive and allow enough height for checkout steps.
- Web component wrapper: helpful when you need consistent styling, loading states, or to reuse the same embed across pages without repeating markup.

## Practical limitations
- Height: give at least 900–1100px on desktop; enable scrolling for smaller viewports.
- Responsiveness: use `width: 100%` and avoid fixed pixel widths; preserve a readable padding around the frame.
- External controls: do not manipulate the embedded DOM; treat the embed as a black box for security and compatibility.
