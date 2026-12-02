---
inclusion: fileMatch
fileMatchPattern: "sketches/**"
---
# Sketching a component
A new component or interaction NDS lacks. It may be new; it may not ignore NDS tokens, conventions or accessibility.

## Before building
1. Search `catalogue/index.md`. If NDS already does it (perhaps with a prop), use that and say so, unless the designer chose a redesign (`talking-to-designers.md`, "Redesign override").
2. Check `sketches/` for the same idea.
3. Check `candidates/`: if another NICE project built it, retrofit that (`candidates.md`).
4. Check `figma/toolkit-map.md` for a toolkit version to match.
5. Read any Figma frame first (`figma-work`).

## Building
1. `npm run new:sketch -- name "One line description"`.
2. Wrap NDS components (`Textarea`, `Button`, `Card`...) rather than bare HTML.
3. Follow `AGENTS.md` "How things are built"; `sketches/character-count/` is the reference.
4. `demo.tsx` shows default, each variant, error, empty and long content.
5. Keyboard and screen reader from the start: real `button` and `a`, `@include focus.default-focus-style`, `aria-expanded`/`aria-controls` on toggles, `aria-live` for in-page changes.
6. Mobile first: base styles for 320 pixels, `@include media-queries.mq($from: ...)` for wider. Tappable things at least 24 by 24.
7. Respect `prefers-reduced-motion`. Anything opening over or under content follows `AGENTS.md` rule 14: no `z-index`, normal flow, shown open in the demo with content below.
8. `npm run check -- name` and fix everything.

## Allowed
- May: new structure, new behaviour, new alias colour tokens in `_tokens.scss` mapped to the nds-core palette.
- May not: raw colours, spacing or font sizes; npm packages; restyling NDS classes; fetching data.

## Making a sketch ready
Sketches start `"status": "sketch"` and must already meet AA and token rules. Designs can use one only once `"ready"`, which turns best-practice notes into failures.
1. Set `"status": "ready"` in `sketch.json`.
2. `npm run check -- name`: zero findings of any kind.
3. Fix everything. If it cannot pass, set it back to `sketch` and tell the designer what blocks it.

Ready is not in NDS: designs using it stay flagged until it is promoted (`promote.md`).
