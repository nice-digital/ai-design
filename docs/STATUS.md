# Project status and findings

Where the workspace stands, what was learned and what is next. Last updated 2 December 2026. `README.md` explains use; this file is for whoever picks the project up.

## What this is

NICE UX designers build interactive designs in code by describing them to an AI agent, within the NICE Design System (NDS), with automated checks as the guard rail.

Owner decisions:
- **Kiro**, not Claude. Rules in tool-neutral `AGENTS.md` plus `.kiro/steering/`.
- **Designers are not coders.** Plain English in, preview link out.
- **Code is the design medium**: the interactions cannot be expressed in Figma. Figma is an input and, on request, a destination for screens.
- **Three kinds of work:** sketch, design, production-ready.
- **Nothing is released into NDS from here.** Components become a hand-over package (`sketches/<name>/handover/`) a developer adds to the monorepo by hand.
- **Figma is never deleted from or changed**, and nothing is sent automatically: only on explicit request, confirmed, onto the one linked page. Libraries are read-only. Local `.fig` files are never touched.
- **WCAG 2.2 AA is a hard floor**, sketches included.
- **Mobile first**, enforced.
- **GOV.UK patterns** decide behaviour and wording; NDS decides parts and look.
- **Decisions are logged and attributed**, kept small.
- **Everything about an item lives in its folder**; no memory elsewhere.
- **Other NICE projects are read from git** via `sources.json` (next-web, global-nav, nice-design-system).
- **No internet search.**
- Coding style: build on NDS components, nds-core tokens, mixins and utilities.

## Built and verified

On the development machine (Linux, Node 22) unless stated.

| Part | Where | Verified |
|---|---|---|
| Preview app (Next.js 15.5.29, pages router, React 18) | `prototype/` | Pages load; screenshots reviewed |
| Catalogue: 32 components, tokens, 51 icons | `catalogue/`, `scripts/build-catalogue.ts` | From `@nice-digital/design-system` 5.6.1; 26 with "when to use" |
| Checks | `scripts/check.ts`, `tests/gates.spec.ts`, `.stylelintrc.json`, `.eslintrc.json` | Every rule caught a planted violation |
| Scaffold, delete, log, name commands | `scripts/new.ts`, `remove.ts`, `log.ts`, `who.ts` | End to end, including refusals |
| Hand-over generator | `scripts/package.ts`, `jest.handover.config.js` | `sketches/character-count/handover/` complete; 13 tests pass here and under the monorepo's Jest (scratch copy) |
| Workspace pages | `prototype/pages/index.page.tsx`, `prototype/pages/workspace/` | Reviewed at desktop and phone widths |
| Worked examples | `sketches/character-count/`, `sketches/feedback-form/` (pattern), `prototype/pages/designs/guidance-feedback/` | Pass all checks; invented content |
| Patterns and sketchbooks | `"type": "pattern"`; `scripts/sketchbook.ts`; `/workspace/sketchbook/<id>` | Pattern composes a ready sketch; component importing a sketch rejected; rename works |
| Sources and candidate scan | `sources.json`, `scripts/sources.ts`, `scripts/candidates.ts`, `candidates/` | All three fetched; 107 next-web and 18 global-nav components; triage kept |
| Delete and "Scan again" buttons | `prototype/pages/api/delete.api.ts`, `candidates.api.ts` (`runScript` in `prototype/lib/workspace.ts`) | Throwaway deleted; in-use sketch refused; unconfirmed request rejected |
| "Design system candidates" sketchbook | id `design-system-candidates` | Page reviewed |
| "Made from" list | `partsOf` in `prototype/lib/workspace.ts` | Feedback form lists Alert, Button, Character count |
| Per-item memory | `memory.md` via `npm run log -- remember` | End to end |
| Dev container | `.devcontainer/` | Opened on Windows (Kiro 1.5); fast check passes. Workspace trust must be granted inside the container |
| Skills | `.kiro/skills/` (caveman, frontend-design, vercel-react-best-practices), scoped by `skills.md` | **Not confirmed in Kiro** |
| Agent instructions | `AGENTS.md`, `.kiro/steering/` (14 files, 5 always on), `.kiro/hooks/` (3, v1 JSON), `MAINTAINERS.md` | **Not confirmed loading in Kiro** (see Known problems) |
| GOV.UK patterns guide | `guidance/govuk-patterns.md` | Written from memory with source links; **needs review** |

## Not tested

1. **Kiro behaviour.** Whether the agent follows the steering: plain English, WCAG refusals, logging, starting the preview, confirming before Figma. Also whether `auto` steering (`designer-tasks`, `figma-work`) loads when it should.
2. **Figma.** Reading frames, library lookup, write tools (may not be enabled), desktop connection (`figma-desktop`, `http://127.0.0.1:3845/mcp` from memory).
3. **`figma/toolkit-map.md`** is an empty template; neither library has been read.
4. **Hand-over in the monorepo.** Docs page not built there; no developer has followed `HANDOVER.md`.
5. **Route to `next-web`** exists only in `promote.md`.
6. **Retrofitting a candidate** has not been tried; `Testimonial` is the obvious first.
7. **No scheduled scan.** It needs a CI job committing `candidates/`.
8. **Scan judgement** is tuned to next-web; for global-nav it calls almost everything separable.
9. **No-internet rule** is an instruction; Kiro's web tools are not switched off.
10. **`_tokens.scss` conversion** in `package.ts` is untested.

## Known problems

- **Untrusted workspace disables hooks and steering.** In the first dev container session Kiro logged `hooks.v2.executionDisabledUntrustedWorkspace` and loaded no steering, so the greeting, caveman and rules were all skipped and every command needed approval. Trust the workspace (inside the container too) before use.
- **Work machine: browser checks failed, then appeared to hang.** Cause unknown; code rules passed. The check now logs stages and names the reason (missing browser, build failure, port in use, timeout). Next: `npm run check -- --fast`, `npm run preview`, a full check, then `.preview/browser-log.txt`. Suspects: Chromium not installed, Google Fonts blocked at first build, a leftover preview on port 3000.
- **Never run two previews at once**: they share a build folder and corrupt each other. A preview you started is fine; the check reuses it.
- **`npm audit`: 60 findings, none critical.** Next.js 14's critical one fixed by 15.5.29; the rest (`picomatch`, `minimatch`, `postcss` in tooling) need breaking changes. Next.js 16 untried (React 18 support uncertain; NDS needs React 18 or lower).
- **Automated accessibility covers well under half of WCAG.** The agent claims only "passes the automated checks".
- **Tap-target check ignores WCAG's spacing exception**, so may flag a passing control.
- **Check results and screenshots are local** (`.preview/`). Decisions and notes are committed.
- **`nice-design-system` is private**: syncing it needs git access, or the catalogue keeps existing guidance.
- **Checks are slow under heavy machine load.**
- **Windows checkouts** show permission and CRLF changes in the container (see README, dev container).

## Findings about other NICE repositories

None were changed.

- **`nice-design-system`** (Lerna, npm workspaces, 32 packages, Next.js docs):
  - Its rules are not enforced: stylelint configured but not installed; `lint:js` skips TypeScript; no raw-value ban (68 raw `px`).
  - No Storybook, visual regression or automated accessibility tests; tests mostly snapshots.
  - No component generator: adding one means hand-editing root `tsconfig.json`, `components/design-system/package.json`, `components/design-system/scss/nice-design-system.scss`, `docs/data/components.ts`, a docs MDX page and an example.
  - `jest.setup.ts` imports `@testing-library/jest-dom/extend-expect`, removed in the installed 6.9.1; tests would not start in a scratch copy until it was removed.
  - Stale: README says Node 22, `.nvmrc` 24; `nds-core`'s `style` entry is missing; accordion absent from the SCSS bundle; docs use a non-existent `<Tag live>`; React 19 on an unmerged branch.
  - Was on `PARS-9-migrate-design-system-to-private-access-repository`: publishing moves to CodeArtifact, so every `npm install` here needs registry credentials.
  - No Figma linkage in code beyond a manual icon export from `NICE Icons.fig`.
- **`next-web`** is on Next.js 14.2.35 with the critical advisories fixed here: worth raising with its team.
- **`next-web/web/src/components/`** has about 25 NDS candidates (`Testimonial`, `Toggle`, `PromoBox`, `ProductCard`...).
- No NICE repository had AI agent configuration before this.

## Figma facts

From Figma's documentation, November 2026; recheck before relying on them.
- Online connection (`https://mcp.figma.com/mcp`) reads and, where enabled, writes. Desktop is read-only, reading the selection.
- Write tools (`use_figma`, `generate_figma_design`) are flagged per account; not on Figma for Government.
- Dev or Full seats get workable read limits; View and Collab get a handful a month.
- "Never delete, never change" are instructions, not a lock. For a guarantee, give Kiro's Figma account view-only access to libraries.

## Next

1. **Trust the workspace and run one real Kiro session with a designer.** Check it greets them, loads the rules ("What rules are you following?"), speaks plainly, logs a decision and refuses a WCAG breach. Adjust steering.
2. **Get the browser checks passing on the work machine.**
3. **Connect Figma**, list its tools, fill in `figma/toolkit-map.md`.
4. **A design system developer follows `HANDOVER.md`** and reports gaps.
5. **Review `guidance/govuk-patterns.md`** against GOV.UK.
6. **Protect the rules on GitHub**: CODEOWNERS for maintainer paths, branch protection.
7. Later, as wanted: sign-off before "ready"; shareable previews; screenshot comparison; a Figma library generated from code (only with write tools; start with tokens and a few components).

Set aside: a separate UI for checks (chat plus workspace pages suffice); publishing from the workspace (replaced by the hand-over package).

## Resuming with an AI assistant

Point it at this file, `README.md` and `AGENTS.md`. Each script in `scripts/` explains itself at the top. To prove a rule change: `npm run new:sketch -- zz-test "x"`, plant a violation, `npm run check -- zz-test`, then `npm run remove -- sketch zz-test --yes`.
