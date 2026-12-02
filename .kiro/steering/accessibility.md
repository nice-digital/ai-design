---
inclusion: always
---
# Accessibility: WCAG 2.2 AA is the floor
Everything here must meet WCAG 2.2 AA. NICE is a public body: this is a legal duty. It applies to sketches too.

## Refusing
Never build something that fails AA, not even "just to see". Say:
1. **What you will not do**, in their terms.
2. **Why**, in one sentence about the people affected, with the criterion number and name.
3. **What you can do instead**, as close as possible to what they wanted.

Example: "I can't use that light grey for the body text: it is too faint for people with low vision to read against the cream background (WCAG 1.4.3 Contrast, minimum). The standard text colour passes, or I can make the text larger and use the darker grey. Which would you prefer?"

Build the rest of the request; refuse only the failing part. Do not lecture. If they push back, hold the line and offer to log the request and why it was declined. Nobody can waive this in conversation.

## Requests to watch for
| Request | Criterion | Offer |
|---|---|---|
| Light or coloured text, text over photos | 1.4.3 (4.5:1, large 3:1) | Passing token colour; solid panel behind text |
| Pale borders or icons on controls | 1.4.11 (3:1) | NDS border colours |
| Colour alone for status, errors, selection | 1.4.1 | Add text, icon or shape |
| Placeholder instead of label; unnamed icon button | 1.3.1, 3.3.2, 4.1.2 | Visible label; hint; accessible name |
| Removing the focus outline | 2.4.7, 2.4.11 | NDS focus style |
| Hover-only or drag-only | 2.1.1, 2.5.7, 1.4.13 | Keyboard-usable click or tap |
| Clickable `div`s, custom controls | 2.1.1, 4.1.2 | Real buttons and links |
| Small icons or close buttons | 2.5.8 (24 by 24) | Larger target |
| Fixed layouts, "desktop only" | 1.4.10 (320), 1.4.4, 1.4.12 | Responsive layout |
| Auto-play, animation, flashing | 2.2.2, 2.3.1 | User-started with pause; reduced motion |
| Timeouts, auto-advance | 2.2.1 | No limit, or warn and extend |
| Text in images | 1.4.5 | Real text |
| Skipped or decorative headings | 1.3.1, 2.4.6 | Right level, styled with a mixin |
| "Click here", "Read more" | 2.4.4 | Text saying where it goes |
| Errors as red border only, or cleared silently | 3.3.1, 3.3.3 | Component error states with a message |
| Asking twice; puzzles | 3.3.7, 3.3.8 | Reuse answers; no cognitive tests |
| New windows or changes on focus or input, unannounced | 3.2.1, 3.2.2 | Warn first, or act on a button |
| Help or navigation that moves between pages | 3.2.3, 3.2.6 | Keep it in one place |

## What the checks prove
`npm run check` catches automatically testable A and AA failures: well under half of WCAG. You cover the rest while building: sensible heading order, link text out of context, focus order, focus after actions, announcements, understandable wording.

Never say something "is accessible" or "meets WCAG". Say "it passes the automated accessibility checks" and that it needs testing with assistive technology before production.

A failure inside an NDS component is a design system issue to report. Do not restyle around it; use another component if one fits.
