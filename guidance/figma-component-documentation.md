# Standard format for Figma component documentation

Draft 1, based on the "CCMS design components" page in the NICE Design System kit (read only). Expect changes.

Follow this whenever a sketch, pattern or design goes into Figma: only after the designer asks and links the target page (`.kiro/steering/figma.md`). Never in the kit or any library.

## Two parts

Per component, side by side on the named page:
1. A **documentation frame** explaining it.
2. A **build frame**, in a "Component builds" section, holding the reusable component and variants that designers drag into screens.

## Part 1: documentation frame

One per component, named as in code, sentence case ("Segmented button"). Frames sit in a row, 1788 wide, with gaps. Sections top to bottom in this order; omit only what does not apply.

1. **Header**: a reusable `.header` component; only the title changes. Small label "NICE Design System - CCMS" (or the applicable project), large component name, thick full-width rule.
2. **Overview**, two or three lines: what it is; when to use and not; origin, naming any source design system or NDS component and what differs ("Based on the NDS tag. Layout and size are the same, only the colours change"), with a link; status (sketch, ready, in the design system).
3. **Anatomy**: annotated picture naming each part (container, label, icon, divider), one line each.
4. **Structure and measurements**: measurement markers plus a list of height, minimum width, padding, gap, border width, radius. Token first, number in brackets: "Padding: spacing-sm (9px, 0.5rem) left and right", "Button height: 44px". Never a raw hex alone: colours are token names; if a token has no Figma variable, give the code token and say so.
5. **States**, in order: Default (or Unselected), Hover, Selected, Active, Focus, Inactive (disabled), Error. Show focus on every focusable variant. Spec notes per state, one per line, in order:
   - Background: token
   - Text: token, type style
   - Border: width, style, token
   - Radius: token or value
   - Text decoration, if any

   Colours give the Figma variable and code token: "Border: 1px solid, border-selected (colours.$border-selected)". Type gives the NDS style: "Body small (Inter, regular)".
6. **Variants**: a heading per variant ("Two buttons", "Three buttons") with the component and how it differs.
7. **Responsive behaviour**: each breakpoint, mobile first, with NDS names Extra small (xs), Small (sm), Medium (md), Large (lg). State the layout rule ("If the width is greater than 400px at xs, reflow to stacked buttons"). Always show 320 wide.
8. **Content rules**: plain English, sentence case; realistic labels, shortest and longest that fit, long and missing content.
9. **Accessibility** (required), one line each: semantic element and role; keyboard (keys, tab and focus order); focus style token and that focus is never hidden; contrast pairs and ratios; target size at least 24 by 24 (NDS controls here use 44); screen reader announcements including state changes; reduced motion if any.
10. **Links**: the preview page and the source Figma frame, if any.

## Part 2: build frame

One per component, in the "Component builds" section.

**Naming**
- Frame: the project's existing prefix plus name ("MH - <Component name>" in the CCMS file).
- Component: the part name, sentence case ("Segmented button one", "Segmented button middle two", "Segmented button three" where position changes shape).
- Example instances keep the component name.

**Variant properties**: each component is a component set with `Property=Value` pairs, named consistently:
- `Breakpoint`: Large, Medium, Small, Extra small. Identical md, sm and xs may combine as "Md/Sm/Es" (as the segmented button does), but separate values map better to code.
- `State`: Unselected, Hover, Selected, Focus, Inactive, plus Active or Error where they apply.
- Other properties (variant, size) only if the component has them.

Lay variants out as a grid: states down, breakpoints across, each row labelled with its state.

**Variables, not values**: every fill, stroke, radius, spacing and text style uses a design system variable or style, grouped as the design system does (`background/bg-secondary`, `border/border-selected`, `text/text-link`, `spacing/spacing-sm`, `Desktop/Small`, `Mobile/Small`). If one is missing, stop and tell the designer so the design system team can add it. Never create one in a library.

**Hidden helpers**: do not add the hidden "CCMS Delete" work-in-progress instance the current file uses. Say in the overview if a build is not final.

## Placement
- Only on the page linked in that request, in empty space, under "From code: <name> <date>".
- Never in the kit or a library. Never move, rename or delete existing Figma content.
- Code is the source of truth: changes from Figma comments are made here and sent again.

## Mapping to this project

| Figma | This project |
|---|---|
| Documentation frame | The sketch's `demo.tsx` and its `decisions.md` |
| Overview, when to use | `sketch.json` description and the catalogue-style guidance |
| States | The states shown in the demo |
| Spec notes (tokens) | `_tokens.scss` and the SCSS module |
| Responsive behaviour | The 320 and 1200 screenshots from `npm run check`, plus the layout rules at each breakpoint |
| Accessibility block | The checks in `accessibility.md` and the automated check report |
| Build frame variants | The props of the component and its state classes |

## Figma variables and code tokens

For spec notes ("Border: border/border-selected (colours.$border-selected)") and checking builds. Compiled 30 November 2026 from the NICE Design System kit (read only), `catalogue/tokens.md` and nds-core 4.1.0. Found by name search: a large sample, not guaranteed complete.

- **Matched**: Figma value read; same colour as the code token.
- **By name**: variable exists, value not read; code token has the same meaning. Check before relying on it.
- **Differs**: names or values do not line up; see note.
- **No token**: no general code token. Ask the design system team before using it in new work.

### Text

| Figma variable | Code token | Status | Note |
|---|---|---|---|
| `text/text-primary` | `colours.$text` | Matched | |
| `text/text-inverse` | `colours.$text-inverse` | Matched | |
| `text/text-secondary` | none | No token | Same colour as `black-tint-1`, which code uses only for component tokens such as `$form-group-hint` and `$card-metadata` |
| `text/text-link` | `colours.$link` | Matched | |
| `text/text-link-hover` | `colours.$link-hover` | By name | |
| `text/text-link-visited` | `colours.$link-visited` | By name | |
| `text/text-link-active` | `colours.$link-active` | By name | |
| `text/text-link-focus` | `colours.$link-focus` | By name | |
| `text/text-link-inverse` | `colours.$link-inverse` | Matched | |
| `text/text-link-inverse-hover` | `colours.$link-inverse-hover` | By name | |
| `text/text-link-inverse-visited` | `colours.$link-inverse-visited` | By name | |
| `text/text-link-inverse-active` | `colours.$link-inverse-active` | By name | |
| `text/text-link-inverse-focus` | `colours.$link-inverse-focus` | Matched | |
| `text/text-error` | `colours.$error` | By name | |
| `text/text-info` | `colours.$info` | By name | |
| `text/text-caution` | `colours.$caution` | By name | |
| `text/text-sucess` | `colours.$success` | By name | The kit spells it "sucess" |
| `text/text-print` | `colours.$text-print` | By name | |
| `Text/DS Secondary text colour` (style) | none | Differs | Its colour is not in the design system palette. Do not use it |

### Backgrounds

| Figma variable | Code token | Status | Note |
|---|---|---|---|
| `background/bg-page` | `colours.$fill-page-background` | Matched | |
| `background/bg-contrast` | `colours.$fill-white-background` | Matched | |
| `background/bg-primary` | none | No token | Same colour as `custom-grey-2`, used in code only by component tokens |
| `background/bg-secondary` | none | No token | Same colour as `custom-grey-4`, used in code only by component tokens such as `$btn-inverse-hover` and `$tab-pane` |
| `background/bg-info` | `colours.$info-background` | By name | |
| `background/bg-error` | `colours.$error-background` | By name | |
| `background/bg-caution` | `colours.$caution-background` | By name | |
| `background/bg-success` | `colours.$success-background` | By name | |
| `background/bg-active`, `bg-current`, `bg-impact-subtle`, `bg-impact-mid`, `bg-impact-strong` | none | By name | No general code token. The nearest are component tokens (panels, page header, stacked nav) |
| `background/bg-link-hover-contrast` | none | No token | |
| `background/bg-site-footer` | none | No token | Footer is global nav, outside this workspace |
| `background/bg-button-secondary` | `colours.$btn-primary` | Differs | Same colour, different name. Figma "secondary" is the code "primary" button |
| `background/bg-button-secondary-hover` | `colours.$btn-primary-hover` | Differs | As above |
| `background/bg-button-tertiary` | `colours.$btn-secondary` | Differs | Figma "tertiary" is the code "secondary" button |
| `background/bg-button-tertiary-hover` | `colours.$btn-secondary-hover` | Differs | As above |
| `background/bg-button-primary`, `bg-button-primary-hover` | `colours.$btn-cta`, `$btn-cta-hover` | By name | Probably the call to action button, given the shift above. Check the value |
| `background/bg-button-inverse` | `colours.$btn-inverse` | Matched | |
| `background/bg-button-inverse-hover` | `colours.$btn-inverse-hover` | By name | |

### Borders and focus

| Figma variable | Code token | Status | Note |
|---|---|---|---|
| `border/border-primary` | `colours.$border` | Matched | The Tags frame labels this border as a lighter grey than the variable really is. Trust the variable |
| `border/border-strong` | `colours.$border-dark` | Matched | |
| `border/border-selected` | `colours.$border-selected` | Matched | |
| `border/border-subtle-hover` | `colours.$border` | Matched | Same colour as `border-primary` |
| `border/border-focus` | `colours.$focus` | Matched | In code, use the `focus` mixins, not the colour |
| `border/border-focus-inverse` | `colours.$focus-inverse` | Matched | As above |
| `border/border-focus-visible` | `colours.$focus` | By name | As above |
| `border/border-inverse` | none | No token | White border. No general code token |
| `border/border-subtle`, `border-highlight-mid` | none | By name | No general code token |
| `border/border-info`, `border-error`, `border-caution`, `border-success` | `colours.$info`, `$error`, `$caution`, `$success` | By name | |

### Primitives and data colours

The kit has `Colour/...` primitives (such as `Colour/purple-400`, the same as `custom-purple-1`) and `data/colour-1` to `data/colour-5`. Never use primitives in builds or spec notes; use the alias variables above. Code has no data colour tokens: charts are a gap.

### Spacing

Figma shows spacing at desktop size; code scales with root font size, so Figma numbers are slightly larger. The steps match.

| Figma variable | Figma value | Code token | Code value | Status |
|---|---|---|---|---|
| `spacing/spacing-none` | 0 | none (use 0) | 0 | By name |
| `spacing/spacing-xxs` | 2 | `spacing.$xx-small` | 2 | Matched |
| `spacing/spacing-xs` | 5 | `spacing.$x-small` | 4 | Matched (scaled) |
| `spacing/spacing-sm` | 9 | `spacing.$small` | 8 | Matched (scaled) |
| `spacing/spacing-md` | 18 | `spacing.$medium` | 16 | Matched (scaled) |
| `spacing/spacing-lg` | not read | `spacing.$large` | 32 | By name |
| `spacing/spacing-xl` | not read | `spacing.$x-large` | 48 | By name |
| `spacing/spacing-xxl` | not read | `spacing.$xx-large` | 64 | By name |
| `spacing/spacing-xxxl` | not read | none | | No token |

Some builds use `SpacingNew/3-desktop` (9), `3-tablet` (8), `4-desktop` (18) and `4-tablet` (16): the same scale per breakpoint. Prefer `spacing/...` in new builds.

### Radius

The kit has `Radius/sm`, `md` and `lg` primitives; code has no radius tokens. Write the value and flag it as not yet a token.

### Type

Styles come in `Desktop/...` and `Mobile/...` pairs; map by name to typography mixins.

| Figma style | Code |
|---|---|
| `Heading 1 (H1)` to `Heading 6 (H6)` | `typography.h1` to `h6`, or the matching heading element |
| `Heading 1 alt (H1 alt)` | `typography.h1-alt` |
| `Lead` | `typography.lead` |
| `Body`, `Body with Link`, `Body Semi Bold` | `typography.p` (bold and link come from the element) |
| `Small`, `metadata`, `Legal Body` | `typography.font-size(-1)` or `(-2)`. Check against the design |
| `Tag`, `Accordion Heading`, `Header Navigation Text Link` | Belong to their components. Do not use them elsewhere |
| `System docs/...` (Atkinson Hyperlegible) | Only for documentation frames, never for the component itself |

### Kit colours outside the design system

The CCMS Tags frame draws success, info and caution tag text in colours outside the palette (only error red is in it). They cannot be built from tokens as drawn: a gap for the design system team. Do not copy the values.

## Open questions
- Keep `Md/Sm/Es` combined, or split?
- Show status (sketch, ready, in design system) as a visible tag in the Overview?
- Where does the build section live in the file, and who owns it?
- Kit button names are one step off from code (Figma "secondary" is code "primary"): which side changes?
- Should CCMS status tag colours become tokens, or use existing status colours?
- Should code gain radius tokens for `Radius/sm`, `md` and `lg`?
