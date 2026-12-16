# AI design system demo script (30 minutes)

## Before you start (not on stage)

- Stop the preview, delete the multi select combo box sketch, then start the preview again. Ask the assistant to "delete the multi select combo box sketch" so it uses the safe remove command.
- Check `http://localhost:3000` loads without errors.
- Have a Figma frame link ready if you want to show the Figma step.
- Run each prompt once beforehand so you know roughly what comes back.
- Fallback: revert the repo with git, then restart the preview.

## 0:00 to 3:00 The problem and the idea

- Designers want working, accessible prototypes, but are not developers.
- Here they ask in plain English and get something built from the NICE Design System (NDS).
- Three kinds of work: sketch (new idea), design (page built from NDS), production-ready (package for the design system team).
- Nothing is released into NDS from here. A person adds it by hand.

## 3:00 to 8:00 Dev container

- The whole workspace runs in a dev container, so the setup is the same for everyone.
- A designer opens it and it is ready: no installs, no local setup, no "works on my machine".
- The preview is always at `http://localhost:3000`.
- Only approved sources are available: the NDS catalogue, GOV.UK patterns and linked Figma. No web search, no outside libraries.
- Show the preview with the existing sketches and designs.

## 8:00 to 13:00 Figma connection

- The Figma connection reads frames and the NICE Design System kit.
- Demo: paste a frame link and ask "Build this Figma frame".
- Reading is always allowed.
- Writing happens only if the designer asks in that message, and only to the one page they link. The assistant confirms first.
- It never deletes or edits anything in Figma. The libraries are read-only.

## 13:00 to 18:00 Demo 1: rebuild with the existing Tag

- Say the sketch is deleted. Paste prompt 1 (below).
```
Make a new sketch called multi-select-combo-box. It is a combo box where
people type to filter a list of options and can select several. Selected
options appear as NDS Tag components with a remove button, plus a clear
all option. Use realistic NICE content, for example selecting topics such
as "Cardiovascular conditions" or "Diabetes". It must work with keyboard
and screen readers, and on a 320 pixel wide screen first.
```
- Narrate what you see:
  - It checks the catalogue first, finds Tag, and builds on it.
  - It checks for existing sketches and candidates.
  - It builds mobile first, with no raw colours or sizes.
- Open the preview at 320 pixels wide, then desktop.
- Show keyboard use: arrow keys, Enter, Escape, removing a tag.

## 18:00 to 25:00 Demo 2: new colours (guardrail moment)

- Paste prompt 2 (below).
```
Make a new sketch called multi-select-combo-box-colours. It is a combo
box where people type to filter a list and can select several options.
Selected options appear as tags. Offer the full range of tag colours
used by the GOV.UK tag component (grey, green, turquoise, blue, light
blue, purple, pink, red, orange, yellow), each with its tinted background
and darker text. These colours are not in our tokens, so add them as
alias tokens inside the sketch only, mapped to the nearest NDS palette
colours. Show every colour in the demo, for example by NICE topic area.
Colour must never be the only way to tell tags apart, and all text must
pass contrast. Log it as a decision.
```
- Narrate what you see:
  - The colours are not in NDS tokens. The system will not use raw hex values.
  - New colours are allowed only as alias tokens inside the sketch, mapped to the nearest palette colour.
  - Anything that fails contrast (WCAG 1.4.3) is refused, and the nearest passing option is offered.
- Point out that it is logged as a decision and flagged as not yet in the design system.

## 25:00 to 28:00 Guardrails for designers

- Tokens only: no hex, no pixel sizes, no inline styles.
- NDS components cannot be restyled. A redesign has to be a new, separately named sketch.
- WCAG 2.2 AA is the floor. It refuses failing requests and says why.
- The automated check must pass before anything counts as done.
- Mobile first, no z-index stacking, GOV.UK patterns for behaviour, plain NICE content style.
- Passing the checks is not full accessibility. Assistive technology testing is still needed.
- Show where the rules live: open `AGENTS.md` and the `.kiro/steering/` folder (see "Where the rules live" below).

## 28:00 to 30:00 Close

- "Save this" keeps the work. "Ready for the design system" produces a hand-over package.
- Questions.

## Prompt 1: current version

```
Make a new sketch called multi-select-combo-box. It is a combo box where
people type to filter a list of options and can select several. Selected
options appear as NDS Tag components with a remove button, plus a clear
all option. Use realistic NICE content, for example selecting topics such
as "Cardiovascular conditions" or "Diabetes". It must work with keyboard
and screen readers, and on a 320 pixel wide screen first.
```

## Prompt 2: full tag colour range

```
Make a new sketch called multi-select-combo-box-colours. It is a combo
box where people type to filter a list and can select several options.
Selected options appear as tags. Offer the full range of tag colours
used by the GOV.UK tag component (grey, green, turquoise, blue, light
blue, purple, pink, red, orange, yellow), each with its tinted background
and darker text. These colours are not in our tokens, so add them as
alias tokens inside the sketch only, mapped to the nearest NDS palette
colours. Show every colour in the demo, for example by NICE topic area.
Colour must never be the only way to tell tags apart, and all text must
pass contrast. Log it as a decision.
```

## What may happen in demo 2

- The system may find no close NDS palette match for some colours. It would then say so and offer the closest option rather than invent one. This is a good moment to show.
- It cannot use GOV.UK's actual colour values directly. This is deliberate.
- If it proposes colours that fail contrast, it should refuse and offer a passing pair.
- The tags would likely need a new look, so it may suggest a separate sketch rather than changing the NDS Tag. This is the "redesign" rule.

## Where the rules live

The rules are plain text files in the workspace. Anyone can read them, and the design system team can change them. The assistant reads them at the start of every session.

Open these in the editor during the guardrails section:

- `AGENTS.md` (workspace root): the main rulebook. Three kinds of work, the rules that always apply, files the assistant must not change, and the commands.
- `.kiro/steering/` folder: one file per topic.

### Steering files (`.kiro/steering/`)

| File | What it covers |
|---|---|
| `talking-to-designers.md` | How the assistant talks: plain English, design terms, no code, one design question at a time, how each piece of work ends. |
| `brevity.md` | Short replies to save tokens, with exceptions for questions, accessibility refusals and Figma. |
| `accessibility.md` | WCAG 2.2 AA as the floor. A table of requests to refuse, with the criterion and what to offer instead. |
| `sources.md` | The closed list of allowed sources. No web search, no outside libraries. |
| `figma.md` | The hard Figma rules: never delete or change, add only when asked, one linked page, libraries read-only. |
| `figma-work.md` | How to work with Figma: reading frames, sending screens, the libraries and the toolkit. |
| `designer-tasks.md` | How to handle common designer requests, such as pages, forms, flows, prototypes and reviews. |
| `sketch.md` | How sketches are built and made ready. |
| `patterns.md` | How patterns (several parts doing one job) are built. |
| `compose.md` | How designs are composed from NDS and ready sketches. |
| `promote.md` | Handing over to the design system team, or taking a design towards the website. |
| `decisions.md` | Logging decisions and memory, so reasons are not lost between sessions. |
| `candidates.md` | Design system candidates found in other NICE projects. |
| `skills.md` | The extra skills the assistant can use. |

### Hooks (`.kiro/hooks/`)

- `check-on-save.json`: runs the checks when a file is saved.
- `protect-rules.json`: guards the rule files against accidental changes.
- `greet-designer.json`: greets the designer at the start of a session and shows the starter list.

### Other places to point at

- `catalogue/`: what NDS components and tokens exist. Not in the catalogue means it does not exist.
- `guidance/govuk-patterns.md`: the GOV.UK behaviour patterns the assistant follows.
- `sources.json`: the approved outside projects and sites.
- Each sketch and design has its own `decisions.md` and `memory.md`.

### Talking point

"The guardrails are not hidden. They are files you can open, read and change through the design system team, and the assistant follows them every time."


quick prompt: make a new sketch nds-tag component, using the GDS colour palette and tints

