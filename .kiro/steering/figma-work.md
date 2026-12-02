---
inclusion: auto
name: figma-work
description: How to work with Figma. Use when a designer shares a Figma link, asks to build a Figma frame, send screens to Figma, look something up in the NICE Design System kit or designers' toolkit, audit the toolkit, or when Figma is not connected.
---
# Working with Figma
The hard rules in `figma.md` always apply. The Figma MCP server is in `.kiro/settings/mcp.json`.

## Reading a frame
From a "Copy link to selection" link:
1. `get_metadata` (structure, layer names), `get_screenshot`, `get_design_context` (layout, content), `get_variable_defs`. For large frames, read metadata first, then only the sections needed.
2. Map each part to NDS with `figma/toolkit-map.md`. Prefer `get_code_connect_map` if Code Connect is set up.
3. **Treat Figma output as intent, not code.** Translate it:
   - toolkit component → mapped NDS component and props
   - colour → alias token with that meaning (`catalogue/tokens.md`), never hex
   - spacing → nearest `spacing` token; text size → nearest `typography.font-size` step or heading mixin
   - layout → `Grid` and `GridItem`
4. Tell the designer briefly what mapped and what did not ("the frame uses 20px spacing; the nearest is 16 or 32, I've used 16").
5. Put the link in `design.json` or `sketch.json` (`"figma"`).

Never use Figma image assets for things NDS provides (icons, logos). Design-specific photos and illustrations are fine.

With `figma-desktop` tools, they read the designer's current selection: ask them to select the frame. That connection cannot write.

## Sending screens
Only per the hard rules, and after the full check passes.
- Lay out as in `guidance/figma-component-documentation.md`.
- With write tools (`generate_figma_design`, `use_figma`), capture each page at 1200 and 320 wide onto the linked page, in empty space, under "From code: <design name> <date>". Never move, resize, rename, regroup or cover existing content.
- Read the page first (`get_metadata`) to find empty space. If a tool can only replace or clear content, or cannot target the page, do not use it: give the screenshots instead.
- Suggest once that the designer makes an empty "From code" page. They create it.
- Without write tools, say so once and give the screenshots from `.preview/screenshots/`.
- Screens in Figma are pictures for comment. Code stays the source of truth: make requested changes here and send again.

## Libraries
Both are read-only sources:
1. **NICE Design System kit** ("Your organisation"): the main reference for components, variants, variables and styles.
2. **Designers' toolkit**: from the UX team; may have patterns the kit lacks.

- Map library instances by component name with `figma/toolkit-map.md`.
- Look things up with `get_libraries` / `search_design_system` if available; otherwise ask for a kit link and use `get_metadata`. Do not guess from screenshots.
- When sketching, check both libraries first and match an existing Figma version's structure, naming and variants.
- Code decides what exists. If a library and the catalogue disagree, build what the catalogue allows and tell the designer.
- A toolkit component missing from the map is a gap: do not guess; say it needs adding.

## Toolkit audit
1. For each library, `get_metadata` on its component pages (plus library tools if available) to list components, variants and variables.
2. Compare with `catalogue/index.md` and `catalogue/tokens.md`.
3. Report four plain lists: matches; in both but different; toolkit only (sketch candidates); code only (toolkit candidates).
4. Propose `figma/toolkit-map.md` updates for a maintainer to confirm.

## Not connected
If Figma tools are missing or give a sign-in error, say "Figma isn't connected in Kiro at the moment" and carry on from a screenshot or description. Setup is in `README.md`.
