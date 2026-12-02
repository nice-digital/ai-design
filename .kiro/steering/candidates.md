---
inclusion: manual
---
# Candidates from other NICE projects
Projects in `sources.json` (next-web and global nav so far) have components NDS could take. `npm run candidates` scans them from git into `candidates/<project>.md`, also at `/workspace/candidates`. Read the relevant section of the register before answering; it is long.

## Freshness
`npm run candidates` fetches the latest code first and reports new and removed components, keeping the team's views ("Scan again" on `/workspace/candidates` does the same). If `scannedAt` is over a week old, rescan before answering and mention what is new. If a project is unreachable, the scan uses the earlier copy and says so: pass that on.

## What the scan means
It records location, dependencies, usage count and how tied each component is to its project's data, then suggests "looks separable", "needs untangling" or "tied to the project". That reads the code; it is not a recommendation. Whether something belongs in NDS is the team's call against the criteria: unique, useful, usable, impactful, versatile, consistent, feasible, accessible.

## Requests
| They say | You do |
|---|---|
| "What in the website could go in the design system?" | Rescan, then summarise the "looks separable" group plainly (what, where used, what it needs). Point to `/workspace/candidates`. Do not list all 100 |
| "Put Testimonial forward" / "Rule out ProductCard" | `npm run candidates -- triage <Name> candidate` or `not-suitable` with `--note`. Ask for the reason if missing |
| "Bring Testimonial in as a sketch" | Retrofit, below |
| "Which sketches came from the website?" | The register's "Sketch" column, or each sketch's `source` |
| "Add another project" | A maintainer adds it to `sources.json`: git address, branch, where components live |

## Retrofitting
Rebuild the same component to this workspace's rules. Never change the original project.
1. Read the component, styles and tests in `.sources/<project>/`, plus one or two usages to see which options matter.
2. If NDS already has it, or nearly, tell the designer and stop.
3. `npm run new:sketch -- <name> "Description"` (`new:pattern` if it composes several).
4. Set `"source": "<project>:<path>"` exactly as the register gives it (`"next-web:components/Testimonial"`), then `npm run sketchbook -- add design-system-candidates <name>`.
5. Rebuild to `AGENTS.md`:
   - Keep generic props and behaviour. Drop CMS shapes, feed types, routing and analytics; pass content as plain props.
   - Replace project helpers and local colour or spacing files with nds-core tokens; unmatched colours go in `_tokens.scss`.
   - Convert raw values to tokens; off-scale values take the nearest, and tell the designer.
   - Rewrite desktop-first styles mobile first.
   - Fix accessibility problems found; the original may not meet AA.
6. `demo.tsx` shows every original variant.
7. `npm run check -- <name>`, fix everything, explain what changed and why. Log significant changes as decisions.
8. `npm run log -- remember sketch <name> "Retrofitted from <project> ..."` with what a later reader needs (such as which pages use the original).

Once released in NDS, the original project's team switches to it; not from here.
