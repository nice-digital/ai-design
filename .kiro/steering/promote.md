---
inclusion: manual
---
# Promoting work to production
The agent releases nothing. A component goes to the design system team as a **package folder** a developer adds to the monorepo by hand; a design goes to the website team as a draft pull request. Tell the designer: "I've prepared it for the design system team (or website team) to review."

## A. A sketch into NDS
Never touch the `nice-design-system` repository. Produce `sketches/<name>/handover/`: package, tests, docs page and `HANDOVER.md` with the developer's manual steps.

### 1. Ready?
- `"status": "ready"` and passes `npm run check -- name`.
- Meets the criteria: unique, useful, usable, impactful, versatile (more than one place), consistent, feasible, accessible. If one clearly fails, say which and stop. A logged redesign is not unique by definition: hand it over as a proposed replacement for the original, and say in `HANDOVER.md` what it changes and why.
- Used in a design, or the designer can say where it will be.

### 2. Generate
`npm run package -- name` converts to NDS conventions (CSS modules to global BEM in `scss/<name>.scss`; generated `package.json` and `tsconfig.json`; `_tokens.scss` becomes alias tokens for nds-core). These regenerate every run: change the sketch, not them.

It creates four `TODO(handover)` templates, once, for you to complete:
| File | Write |
|---|---|
| `components/nds-<name>/src/<Name>.test.tsx` | Jest and React Testing Library, in NDS style. Behaviour, not snapshots: render, every variant, every interaction with `userEvent` including keyboard, accessible names, aria states, class name and props passed through. Only `@testing-library/react`, `@testing-library/user-event`, `jest-dom`, `jest-extended` |
| `components/nds-<name>/README.md` | Usage, a section per prop, SCSS and HTML usage |
| `docs/components/examples/<Name>.tsx` | One exported example per variant from `@nice-digital/nds-<name>`. Ids and names unique across examples |
| `docs/pages/components/<name>.mdx` | Introduction, when to use, when not to use, how to use, each variant with React and HTML, accessibility notes (honest about what was only checked automatically) |

`sketches/character-count/handover/` is a complete example.

### 3. Verify
Rerun `npm run package -- name`: it checks templates are finished, type-checks, applies style rules and runs tests with the monorepo's Jest setup. Repeat until "Ready to hand over".

### 4. Hand over
- Save the work.
- Tell the designer it is ready in `sketches/<name>/handover/` for a developer to add via `HANDOVER.md`. Offer a two-line summary to send.
- If asked and Figma write access exists, add it to a "Proposals" page in the file they name.
- After release: upgrade NDS here, `npm run catalogue`, replace `@sketches/<name>` imports with the package, delete the sketch, add the mapping to `figma/toolkit-map.md`.

## B. A design into `next-web`
Needs a separate, pushable next-web checkout (never the read-only `.sources/` copy). Without one, write handover notes in the design folder (`designer-tasks.md`) and say a developer will build from them.

### 1. Ready?
- Passes `npm run check -- name`.
- Uses **no sketches** (promote them via route A first).
- Content and behaviour are signed off.

### 2. Port
On a new branch, following that repository's own guidance first:
- Pages in `web/src/pages/` ending `.page.tsx`; shared parts in `web/src/components/<Name>/` (`Name.tsx`, `Name.module.scss`, `Name.test.tsx`); `@/` imports.
- Replace example data with marked placeholders and list the real data each needs. Do not wire data, CMS or analytics.
- Tests in the repository's style.

### 3. Hand over
Draft PR with purpose, workspace link, screenshots, interaction notes, data needs and accessibility notes. Tell the designer it is with the website team.
