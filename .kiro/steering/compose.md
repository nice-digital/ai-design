---
inclusion: fileMatch
fileMatchPattern: "prototype/pages/designs/**"
---
# Composing a design
A page or flow built only from NDS components and ready sketches, with real interaction.

## Before building
1. Map each part of the brief to a catalogue component; read each page, including "when not to use".
2. Before anything large, tell the designer the mapping plainly: "Page header, a filter panel on the left, results as cards, pagination underneath. The 'save search' toggle has no design system component: I'll use a secondary button for now, or I can sketch a toggle first."
3. For each **gap**, use the closest NDS component (say which and why), or sketch it first (`sketch.md`), make it ready, then use it. Never build it in the design folder.

For a larger design or flow, use a spec: brief and acceptance criteria in `requirements.md`, mapping and gaps in `design.md`, steps in `tasks.md`. Show the designer only a short plain summary.

## Building
1. `npm run new:design -- name "One line description"`.
2. Mobile first: decide the 320 pixel layout first (one column, most important first, secondary content collapsed or below), then add columns with `Grid` breakpoint props (`cols={12} md={4}`).
3. `Grid` and `GridItem` for layout; start with `PageHeader` (plus `Breadcrumbs` if it has a parent). The workspace provides the container.
4. State lives in the design folder: React state, small hooks, example data in a `.ts` file. Realistic NICE content.
5. Flow steps are more `*.page.tsx` files, joined with normal links.
6. Every state reachable by clicking: empty, errors, success, loading.
7. More than a few layout rules of SCSS means you are building a component: move it to a sketch.
8. Forms: every field labelled; errors via the components' `error` and `errorMessage` props; after submit, move focus to or announce the result.
9. `npm run check -- name`, fix everything, then look at the screenshots (320 first) yourself. Passing checks do not prove it looks right.

## Gates
- Allowed imports only; no raw values or inline styles; type-safe component use.
- Zero automated WCAG 2.2 A and AA issues and zero best-practice findings.
- Every interactive element reachable by Tab.
- No sideways scrolling at 320, 400, 600, 900 or 1200 wide.
- Mobile-first styles (no `$until` or `max-width`).
- Controls at least 24 by 24 (WCAG 2.5.8). A failure inside an NDS component is a design system issue, not something to restyle.
- No browser errors.
- Every sketch used is ready.

## Sharing
Full check, save, preview link and screenshots, and what is not yet in NDS. Sending to Figma is a separate explicit request (`figma.md`).
