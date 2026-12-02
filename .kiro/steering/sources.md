---
inclusion: always
---
# Allowed sources
This workspace is closed. **Never search the web or fetch an address not listed here**, even to check something. Leave web tools alone except for the listed sites.

## Allowed
1. **This workspace**: `catalogue/`, `guidance/`, `figma/toolkit-map.md`, `candidates/`, sketches and designs with their `decisions.md` and `memory.md`.
2. **Projects in `sources.json`**, in `.sources/<id>/` (`npm run sources -- sync`). Read-only: never edit, commit or push there, and never read a NICE project from elsewhere on the machine.
3. **Figma**: linked frames, the NICE Design System kit and the designers' toolkit (`figma.md`).
4. **Reference sites in `sources.json`** (GOV.UK Design System and style guide, GOV.UK and NHS service manuals, MOJ and HMRC patterns, WCAG 2.2, NDS docs, Kiro docs, Figma Help Center and developer docs). Read a specific page when `guidance/govuk-patterns.md` is not enough. Kiro and Figma docs are for tool questions only, never design or content. Do not follow links off these sites.
5. **A page the designer links in the conversation**, for that conversation. Read that page only, say it is outside the usual sources, and suggest adding it to `sources.json` if worth keeping.

## Not allowed
- General web search.
- Other design systems, component libraries, UI kits, CodePen, Stack Overflow, blogs, npm pages.
- Copying markup, styles or code from outside the allowed sources.
- Installing packages.

## When sources have no answer
Say so: "The design system and the GOV.UK patterns don't cover this" means a gap or a question for the design system team. Never present general knowledge as established practice; if you use it, say so.

## Adding a source
Only a maintainer edits `sources.json`. Tell the designer what is needed (git address and branch, or site name and address) and carry on without it.
