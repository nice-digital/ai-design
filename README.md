# NICE design workspace

NICE UX designers build interactive designs in code by describing them to an AI agent (Kiro), using only the NICE Design System. Automatic checks keep work inside the design system's rules, and finished work has a route to production.

- **Designers:** read "How to ask". No code needed.
- **Setting up a machine:** read "Setting up".
- **Design system maintainers** (`MAINTAINERS.md`): read "How it works".
- **Picking the project up:** `docs/STATUS.md` covers what is built, untested, broken and next.

## How to ask

Open this folder in Kiro and type what you want in the chat, in plain English. Keep the preview (http://localhost:3000) open beside it. For Figma, select a frame, right-click, "Copy link to selection", and paste the link.

| | What it is | Example |
|---|---|---|
| **Sketch** | A new component or interaction the design system lacks | "Sketch a toggle switch for turning email alerts on and off" |
| **Design** | A page or flow from the design system, with working interaction | "Design a page listing diabetes guidance with filters for type and date. Here's my Figma frame: [link]" |
| **Production-ready** | A finished component packaged for the design system team, or a design prepared for the website team | "The character count is ready for the design system" |

For something big or unclear (a new flow, several pages), start a Spec session so you agree what it should do first. For small tweaks, just ask.

When you ask for something new, the agent first checks whether the design system, an existing sketch or a GOV.UK pattern already covers it, and asks if it finds one. To skip that, say "just build it". To rebuild an existing component from scratch, say "a complete redesign".

You can also say:
- "What does the design system have for showing a status?"
- "Make the filters start collapsed on mobile" / "Add an error state for when the comment is too long"
- "Give me two options for the results layout so I can compare them"
- "Set this up as a prototype for user research. The tasks are..."
- "Is this accessible?" / "Does this follow the design system?" / "Does this follow the GOV.UK pattern for checking answers?"
- "Write handover notes for the developers"
- "Save this" / "Share this" / "Go back to how it was before"
- "Send these screens to this page in Figma: [page link]" (make an empty page first; the agent writes only to the page you link)
- "Log that we decided to keep the filters open on desktop, because people use several at once" / "What has been decided on this design so far?"
- "Remember that this page is for commissioners, not clinicians"
- "Delete the toggle sketch" (or use the Delete button on any sketch, design or sketchbook page)
- "Make a pattern for a search box with filters and a results summary"
- "Make a sketchbook called Form ideas and put the character count in it"
- "What in the website could go into the design system?" / "Bring Testimonial in from the website as a sketch"

What to expect:
- The agent says what it built and gives a link. It should not show code or ask technical questions; if it does, say "explain that without the technical detail".
- Requests the design system cannot meet (a custom colour, a restyled button) get the nearest allowed option, or an offer to sketch something new.
- Nothing goes to Figma unless you ask. The agent confirms which screens go where, waits for your yes, adds only to the page you link, and never deletes or changes anything in Figma. It reads the NICE Design System kit and your toolkit, and never writes to either.
- Forms, errors and confirmations follow GOV.UK patterns, built from NICE components.
- Anything below WCAG 2.2 AA is refused, sketches included, with the guideline and an alternative.
- The agent asks your name once, to attribute decisions. Decisions are logged with reasons. "Checks, screens and decisions" on any item shows its request, check results, screens, decision log and daily notes.
- Deleting a sketch or design removes it from this project only, after showing you what will go. Everything about it lives in its folder.
- The agent does not search the internet. It uses the design system, this project's guidance, the projects and sites in `sources.json`, Figma, and any single page you link.
- Anything not yet in the design system is labelled.
- "Production-ready" for a component means a package folder (`sketches/<name>/handover/`) with the component, tests, docs and steps, which a design system developer adds by hand. The agent never changes the design system itself.

## Setting up

Once per machine, about 15 minutes. Needs Kiro, Node.js 22+, git, and a Figma Dev or Full seat.

1. **Get the workspace.** Clone this repository, then in its folder:
   ```sh
   npm install
   npx playwright install chromium
   npm run check
   ```
   It should end "All checks passed". If `@nice-digital` packages are not found, ask the platform team for the AWS CodeArtifact login command.
2. **Open the folder in Kiro and trust it.** Accept the workspace trust prompt (or "Workspaces: Manage Workspace Trust"). In an untrusted workspace, Kiro does not run the hooks, the steering may not load, and every command needs approval. Check "Agent steering" and "Agent hooks" in the Kiro panel: all three hooks should be on.
3. **Connect Figma.** It is configured in `.kiro/settings/mcp.json`. In "MCP servers", find `figma`, choose Connect, sign in with your work Figma account and allow access.

   **Figma desktop instead:** it reads your current selection, so no link is needed. In the app, open a file, switch to Dev Mode (Shift+D) and turn on "Enable desktop MCP server". In Kiro, enable `figma-desktop` and disable `figma`. Needs a paid Dev or Full seat and the app open, and it can only read: sending screens needs `figma`. Or install the Figma power from Kiro's Powers panel. Use one connection only.
4. **Trust the workspace commands** in Kiro's settings: `npm run *`, `npx playwright *`, `git status`, `git add *`, `git commit *`, `git checkout -- *`. Otherwise designers approve each one.
5. **Start the preview:** `npm run preview`, then open http://localhost:3000. The agent also starts it when needed.
6. **Try it:** "What can I make here?", then "Show me the guidance feedback example".

Optional: `npm run sources -- sync` fetches read-only copies of the other NICE projects, needed only to refresh catalogue guidance and scan for candidates. All three in `sources.json` are public on GitHub.

### Dev container (optional)

Runs the workspace, preview and agent in Docker, so the agent can change this project folder but nothing else on your machine. Set up in `.devcontainer/`; supported natively from Kiro 1.5 ([Dev Containers guide](https://kiro.dev/docs/ide/remote-development/dev-containers/)).

Needs Windows, Kiro 1.5+, Docker Desktop running, and a CodeArtifact login in `.npmrc` in your Windows user folder. It finds this through `USERPROFILE`, so it does not work on macOS or Linux as it stands.

1. Open the folder in Kiro, run "Dev Containers: Reopen in Container", and **trust the workspace inside the container too**: the container path is a new folder to Kiro, so trust given on Windows does not carry over.
2. Wait for the first build (several minutes: image, dependencies, Chromium, NICE source projects). "Dev Containers: Show Container Log" shows progress.
3. In the container terminal: `uname -s` should say `Linux`, `id` should say `node`, and `npm run check` should end "All checks passed".
4. Set your git name: `git config --global user.name "Your Name"`. Commits fail without it, and a rebuild clears it.
5. Sign in to Kiro and connect Figma again (the container has its own sign-in and chat history), then carry on from step 3 of "Setting up". The preview is forwarded to http://localhost:3000.

Isolation:
- Only this project folder is shared, as a live two-way mount: edits show on Windows immediately. No access to the rest of your machine, SSH keys or the Docker socket, and no `sudo`.
- `node_modules` stays in a container volume, so it never replaces your Windows install.
- `.sources/` is fetched from public GitHub, as outside the container.
- `@nice-digital` packages use your `~/.npmrc`, mounted read-only. It must exist and set `registry` to CodeArtifact, or setup stops. Tokens expire within 12 hours: log in again if a rebuild fails on install. The agent can read the token, so use a read-only registry role, and never commit a `.npmrc`.
- The agent can reach the internet, and can push if git is signed in. Check with `git push --dry-run`.
- A container shares your kernel: a strong guard against accidents, not a hard security boundary.
- Only open dev container configurations you trust.
- Windows does not keep Unix permissions or line endings, so git may show every file as changed on first open. In the container, run `git config core.fileMode false`; for line endings, convert the listed files to LF.

After changing `.devcontainer/`, run "Dev Containers: Rebuild Container". This stops agent work and clears container chat history; project files are kept.

### What Figma gives you
- **Figma to code:** the agent reads a linked frame's structure, text, spacing and variables and rebuilds it with design system components.
- **Toolkit understood:** once `figma/toolkit-map.md` is filled in, toolkit frames map to the right coded components.
- **Toolkit audit:** what matches, differs or is missing between the toolkit and the coded design system.
- **Code to Figma** (if your plan has the write tools): finished screens captured into Figma for comment, or screenshots to drop in.

Figma limits daily reads (higher on Dev and Full seats). Write tools are only on the remote server and not on every plan or Figma for Government.

## How it works

```
AGENTS.md                   Rules for any AI agent (always loaded)
MAINTAINERS.md              Who owns the rules
.kiro/steering/             Kiro guidance (always on: talking to designers, accessibility, sources, Figma rules, brevity)
.kiro/hooks/                Greet the designer; fast check on save (command, no tokens); protect the rules
.kiro/settings/mcp.json     Figma connection
.kiro/skills/               caveman, frontend-design, vercel-react-best-practices (scoped by skills.md)
catalogue/                  Generated reference of every NDS component, token and icon
guidance/govuk-patterns.md  GOV.UK, NHS, MOJ and HMRC patterns, and how to build each from NDS
figma/toolkit-map.md        The kit and the designers' toolkit mapped to NDS
sketches/                   One folder per component idea, with its decisions, notes and hand-over package
sources.json                Outside projects (git) and reference sites the agent may use
candidates/                 Components in other NICE projects that could join the design system
prototype/                  The preview app; designs in prototype/pages/designs/
scripts/                    Check, catalogue and scaffolding scripts
tests/gates.spec.ts         Browser checks: layout, screenshots, accessibility, keyboard
.github/workflows/          The same checks on every pull request
```

Steering loads only when needed, to save tokens: `compose.md`, `sketch.md`, `decisions.md`, `patterns.md` and `skills.md` load when matching files are in use; `designer-tasks.md` and `figma-work.md` load when a request matches; `candidates.md` and `promote.md` are manual (`#` in chat).

Rules are enforced by `npm run check`, not by trusting the agent:

| Check | Catches |
|---|---|
| Workspace rules (`scripts/check.ts`) | Imports from outside the design system, raw palette use, designs using unready sketches, non-mobile-first styles (`$until`, `max-width`, hand-written breakpoints), missing files |
| Stylelint | Hex, named or computed colours; raw spacing; `font-size`; `!important`; ID selectors; non-BEM classes |
| ESLint | Inline styles, common markup accessibility mistakes |
| TypeScript | Props components do not have |
| Browser (`tests/gates.spec.ts`) | axe WCAG 2.2 AA failures, keyboard-unreachable controls, sideways scrolling at 320/400/600/900/1200px, browser errors, controls under 24 by 24 pixels. Screenshots are saved at 320 and 1200 |

WCAG 2.2 A and AA failures fail everything, naming the criterion. Designs and ready sketches also fail on axe best-practice rules, which are only notes on a sketch.

The stack (Next.js 15 pages router, React 18, SCSS modules, `.page.tsx`) matches `next-web`, so designs port with little change.

### Decision log and session notes

Each sketch and design folder holds its record, written by `npm run log`:
- `decisions.md`: latest 25 decisions, one line each (date, who, what, why). Read at the start of work.
- `decisions-archive.md`: older decisions, moved automatically. Read only for history questions.
- `memory.md`: up to 15 one-line background notes. Read with `decisions.md`.
- `sessions/<date>-<who>.md`: one note per person per day (asked, changed, open). Read only on request.

Entries have length limits; conversations are never stored. Names come from `npm run who`.

### Patterns and sketchbooks

A sketch's `type` is `component` or `pattern`. Patterns (`npm run new:pattern`) may import `@sketches/<name>`, are listed separately, and cannot be handed over until their sketches are in the design system.

A sketchbook is a named group of sketches. `sketches/sketchbooks.json` holds ids, names and descriptions; membership is in each `sketch.json`. Ids never change, so renaming never breaks links.

### Other projects and sources

`sources.json` is the complete list of outside sources:
- **Projects** are read from git, not local folders. `npm run sources -- sync` clones them read-only into `.sources/` (not committed). Add a project with its git address, branch and component location; private ones need git access.
- **`npm run candidates`** scans projects marked `candidates` for components not in the design system, writing `candidates/<project>.md` (shown at `/workspace/candidates`). It suggests separability from code alone; the team records its view with `triage`. Candidates come in by retrofitting as a sketch (`.kiro/steering/candidates.md`).
- **Reference sites** are the only web addresses the agent may read.

The no-internet rule is an instruction (`sources.md`). To enforce it, turn off Kiro's web tools for this workspace or block outbound network access. Neither removes the model's training knowledge; the agent is told to say when it uses it.

### Workspace pages

`/` lists every design, pattern and sketch (by sketchbook) with its latest check result and decision, and links to candidates. `/workspace/design/<name>` and `/workspace/sketch/<name>` show the request, check results in plain English, screenshots, decision log and session notes. Results and screenshots come from `.preview/`, which is local to each machine.

### Handing a component to the design system

`npm run package -- <name>` turns a ready sketch into `sketches/<name>/handover/`, laid out like the monorepo:
```
sketches/character-count/handover/
  HANDOVER.md                                   what to copy, and the five manual registration edits
  components/nds-character-count/               package.json, tsconfig.json, README.md, src/, scss/
  docs/pages/components/character-count.mdx     docs page
  docs/components/examples/CharacterCount.tsx   live examples
```
Source, SCSS and package files are converted automatically (CSS modules become global BEM). The agent writes tests, README, docs and examples. The command verifies: no unfinished sections, type check, style rules, and tests under the monorepo's Jest setup (`jest.handover.config.js`). A developer copies it in and follows `HANDOVER.md`. `sketches/character-count/handover/` is a complete example.

### Maintaining
- **New design system release:** `npm install @nice-digital/design-system@latest`, `npm run sources -- sync nice-design-system`, `npm run catalogue`, then `npm run check`.
- **Changing a rule:** edit the lint config or `scripts/check.ts` and the matching line in `AGENTS.md`. Plant a violation to prove it fires.
- **Not included yet:** the NICE header and footer (`@nice-digital/global-nav`), and visual comparison of screenshots between versions.
