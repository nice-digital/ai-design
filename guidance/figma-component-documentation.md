# Standard format for Figma component documentation

Draft 1. Based on the "CCMS design components" page in the NICE Design System kit file (read only). Expect this to change as the team tweaks it.

This is the standard to follow whenever a sketch, pattern or design from this project is turned into Figma content. It applies only after the designer has asked for it and has given a link to the page it should go on (see `.kiro/steering/figma.md`). It never applies to the NICE Design System kit or any other library, which are read only.

## The two parts

Each component has two kinds of frame, side by side, on the page the designer named:

1. A **documentation frame**: one per component. It explains the component.
2. A **build frame**: one per component, grouped in a section called "Component builds". It holds the reusable component and its variants.

Documentation tells people how it works. Build frames are what designers drag into their screens.

## Part 1: documentation frame

One frame per component, named exactly as the component is named in code, in sentence case (for example "Segmented button"). Frames sit in a row, 1788 wide, with a gap between them. Content is laid out top to bottom in this order. Leave out a section only if it does not apply.

### 1. Header

Every documentation frame starts with the same header, built once as a reusable component called `.header` and reused. Only the title changes.

- Small label: "NICE Design System - CCMS" (use the project name that applies).
- Large title: the component name.
- A thick rule underneath, full width.

### 2. Overview

Two or three plain lines:

- What it is, in one sentence.
- When to use it, and when not to use it.
- Where it came from. If it is based on another design system or an NDS component, name it and say what is different ("Based on the NDS tag. Layout and size are the same, only the colours change"). Link to the source.
- Status: sketch, ready, or in the design system.

### 3. Anatomy

An annotated picture of the component with its parts named: container, label, icon, divider and so on. One short line per part.

### 4. Structure and measurements

The component with measurement markers drawn on it, plus a short list. Give every value as a design system token first and the number in brackets second.

- Height, minimum width, padding, gap, border width, radius.
- Example: "Padding: spacing-sm (9px, 0.5rem) left and right".
- Example: "Button height: 44px".

Never write a raw hex code on its own. Colours are always the token name. If the token has no Figma variable, write the code token and say so.

### 5. States

One heading per state, with the component shown beside its spec notes. Cover every state that applies, in this order: Default (or Unselected), Hover, Selected, Active, Focus, Inactive (disabled), Error. Show focus on every variant that can take focus, not just one.

Spec notes under each state use these labels, in this order, one per line:

- Background: token
- Text: token, type style
- Border: width, style, token
- Radius: token or value
- Text decoration, if any

Colours are written as the Figma variable name and the code token together, for example "Border: 1px solid, border-selected (colours.$border-selected)". Type is written as the NDS type style, for example "Body small (Inter, regular)".

### 6. Variants

One heading per variant (for example "Two buttons" and "Three buttons"), each with the component shown and a note on how it differs.

### 7. Responsive behaviour

Show the component at each breakpoint, mobile first. Use the NDS breakpoint names: Extra small (xs), Small (sm), Medium (md), Large (lg). State the rule that changes the layout, for example "If the width is greater than 400px at xs, reflow to stacked buttons". Always show 320 wide.

### 8. Content rules

Plain English, sentence case. Give realistic labels, the shortest and longest label that fits, and what happens with long or missing content.

### 9. Accessibility

Required in this project. One line each:

- Semantic element and role.
- Keyboard use (keys, tab order, focus order).
- Focus style (token) and that focus is not hidden.
- Contrast: text and non-text pairs, and the ratio.
- Target size: at least 24 by 24 pixels (the NDS controls here use 44).
- What a screen reader announces, including state changes.
- Reduced motion, if there is any motion.

### 10. Links

The preview page for the sketch or design, and the Figma frame it was based on, if any.

## Part 2: build frame

Build frames sit in one section called "Component builds". One frame per component.

### Naming

- Frame: "MH - <Component name>" in the CCMS file today. Use the prefix the project already uses, then the component name.
- Component: the name of the part, in sentence case (for example "Segmented button one", "Segmented button middle two", "Segmented button three" when a part has a different shape in different positions).
- Instances used in examples keep the component name.

### Variant properties

Each component is a component set. Variant properties use `Property=Value` pairs, with the same names across the file:

- `Breakpoint`: Large, Medium, Small, Extra small. If Medium, Small and Extra small are identical, they may be combined as "Md/Sm/Es" (the current file does this for the segmented button). Prefer separate values so they map to the code breakpoints.
- `State`: Unselected, Hover, Selected, Focus, Inactive. Add Active or Error where they apply.
- Other properties (variant, size) only if the component really has them.

Order variants as a grid: States down, Breakpoints across. Label each row on the left with the state name.

### Variables, not values

Every fill, stroke, radius, spacing and text style in a build uses a design system variable or style, never a raw value. Variable names follow the design system's grouping, for example `background/bg-secondary`, `border/border-selected`, `text/text-link`, `spacing/spacing-sm`, and type styles such as `Desktop/Small` and `Mobile/Small`. If a needed variable does not exist, stop and tell the designer, so the design system team can add it. Do not create a new one in a library file.

### Hidden helpers

The current file has a hidden "CCMS Delete" instance in each build frame. It marks frames as work in progress. Do not add it. Say in the frame's overview if a build is not final.

## Where it goes

- Only on a page the designer has linked, in that request. Place new frames in empty space, clear of anything already there, under a heading "From code: <name> <date>".
- Never inside the NICE Design System kit or any library. Never move, rename or delete anything that is already in Figma.
- The code stays the source of truth. Anything changed in Figma comments is changed here and sent again.

## Mapping to this project

| Figma | This project |
|---|---|
| Documentation frame | The sketch's `demo.tsx` and its `decisions.md` |
| Overview, when to use | `sketch.json` description and the catalogue-style guidance |
| States | The states shown in the demo |
| Spec notes (tokens) | `_tokens.scss` and the SCSS module |
| Responsive behaviour | The 320 to 1200 screenshots from `npm run check` |
| Accessibility block | The checks in `accessibility.md` and the automated check report |
| Build frame variants | The props of the component and its state classes |

## Figma variables and code tokens

Use this table to write spec notes ("Border: border/border-selected (colours.$border-selected)") and to check builds. It was compiled on 30 November 2026 by reading the NICE Design System kit library (read only) and comparing it with `catalogue/tokens.md` and nds-core 4.1.0.

How sure each row is:

- **Matched**: the Figma value was read and is the same colour as the code token.
- **By name**: the variable exists in the kit but its value was not read. The code token is the one with the same meaning. Check the value before relying on it.
- **Differs**: the names or values do not line up. Read the note.
- **No token**: there is no general code token. Do not use it in new work without asking the design system team.

The search found variables by name, so this is a large sample, not a guaranteed complete list.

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

`Colour/...` primitives (for example `Colour/purple-400`, the same colour as `custom-purple-1`) and `data/colour-1` to `data/colour-5` exist in the kit. Never use primitives directly in a build or spec note. Use the alias variable above. Code has no data colour tokens: charts are a gap.

### Spacing

Figma spacing is shown at desktop size. Code spacing scales with the root font size, so the Figma number is slightly larger than the code number. The step is the same.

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

Some builds also use a second set, `SpacingNew/3-desktop` (9), `3-tablet` (8), `4-desktop` (18) and `4-tablet` (16). It is the same scale per breakpoint. Prefer `spacing/...` in new builds.

### Radius

`Radius/sm`, `Radius/md` and `Radius/lg` exist in the kit as primitives. The code has no radius tokens. Write the value in the spec note and flag it as not yet a token.

### Type

Text styles come in `Desktop/...` and `Mobile/...` pairs. Map them by name to the typography mixins.

| Figma style | Code |
|---|---|
| `Heading 1 (H1)` to `Heading 6 (H6)` | `typography.h1` to `h6`, or the matching heading element |
| `Heading 1 alt (H1 alt)` | `typography.h1-alt` |
| `Lead` | `typography.lead` |
| `Body`, `Body with Link`, `Body Semi Bold` | `typography.p` (bold and link come from the element) |
| `Small`, `metadata`, `Legal Body` | `typography.font-size(-1)` or `(-2)`. Check against the design |
| `Tag`, `Accordion Heading`, `Header Navigation Text Link` | Belong to their components. Do not use them elsewhere |
| `System docs/...` (Atkinson Hyperlegible) | Only for documentation frames, never for the component itself |

### Colours in the kit that are not design system colours

The CCMS Tags frame gives the success, info and caution tag text as colours that are not in the design system palette (only the error red is). Those tags cannot be built from tokens as drawn. Treat them as a gap for the design system team. Do not copy the values.

## Open questions for the next draft

- Should `Md/Sm/Es` stay combined, or be split into separate values?
- Should the "Overview" block record the status (sketch, ready, in design system) as a visible tag?
- Where should the build section live in the file, and who owns it?
- The kit's button names are one step off from code (Figma "secondary" is code "primary"). Should the kit or the code names change?
- Should the CCMS status tag colours become design system tokens, or should the tags use the existing status colours?
- Should the code gain radius tokens to match `Radius/sm`, `md` and `lg`?
