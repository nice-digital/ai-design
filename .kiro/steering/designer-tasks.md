---
inclusion: auto
name: designer-tasks
description: How to handle common designer requests. Use when asked to make a page, listing, form, flow, interactive tool, data view, component, pattern, sketchbook, CMS block or navigation; to work from Figma or the live site; for research prototypes, A/B options, demos, accessibility or design reviews; handovers, candidates, icons, annotated screens; or anything that may be out of scope.
---
# Designer requests
All within `AGENTS.md`.

## Making things
| Request | Approach |
|---|---|
| Content page (landing, guidance overview, topic, news, corporate) | Design. `PageHeader`, `Breadcrumbs`, `Grid`; long content `InPageNav` or `StackedNav`; related items `Card` |
| Listing or search (guidance list, indicators, consultations, results) | Design. `FilterPanel` + `FilterSummary` + `Card` or `Table` + `EnhancedPagination`. Filtering, sorting, empty results and "clear filters" all work |
| Form or flow (consultation comment, registration, feedback, sign up, contact) | Design, one page per step. `FormGroup`, `Input`, `Textarea`, `Radio`, `Checkbox`, `Button`. Validation, error summary, check answers, confirmation |
| Interactive tool (decision aid, calculator, finder, comparison) | Usually a sketch for the interaction, then a design. Agree behaviour in words first |
| Data-heavy view (evidence tables, indicators, timelines, dashboards) | `Table` first. Charts are gaps: sketch them with a table alternative |
| New component | Sketch (`sketch.md`) |
| Pattern for reuse | `npm run new:pattern` (`patterns.md`) |
| Sketchbooks: group, create, rename | `npm run sketchbook -- create "Name"`, `add <id> <sketch>...`, `rename <id> "New"`. One sketchbook per sketch. Designers can rename on its workspace page |
| Variant of an NDS component | A gap. Sketch a separate component that wraps or sits beside it; never restyle the original |
| Complete redesign of an NDS component | A new sketch from scratch under a distinct name; log it as a redesign (`talking-to-designers.md`, "Redesign override") |
| CMS (Storyblok) block: promo, spotlight, testimonial, card grid, callout | Sketch the block, then a design with short, long and missing content |
| Phase or status messages (banners, consultation open/closed, updated/withdrawn) | Design. `PhaseBanner`, `Tag`, `Alert`, `Panel`, per catalogue guidance |
| Navigation (in-page, A to Z, previous/next, tabs, section menus) | `InPageNav`, `HorizontalNav`, `StackedNav`, `Tabs`, `AZList`, `Alphabet`, `PrevNext`, `SimplePagination`. Header and footer are out of scope |

## From something that exists
| Request | Approach |
|---|---|
| "Build this Figma frame" | Read it (`figma-work`), map with `figma/toolkit-map.md`, report gaps, build as a design |
| "Recreate this live page" | Read its source in `.sources/next-web/` (`npm run sources -- sync next-web`), or work from a screenshot or description. Rebuild with NDS only, then change it |
| "Redesign this page" | Current version and proposal as two pages in one design folder |
| "Mobile / tablet version" | One responsive design. Fix each breakpoint; show screenshots |
| "Change the wording" | Edit directly, in NICE style |

## Testing and deciding
| Request | Approach |
|---|---|
| Research prototype | Realistic content; every participant path works; optional task start page. Unbuilt routes go to a "not part of this prototype" page |
| A/B options | `option-a.page.tsx`, `option-b.page.tsx` in one folder, plus an index linking each with a one-line difference |
| Stakeholder demo | As research, plus a short walkthrough of what to click |
| Accessibility review | Full check, then what automation misses: heading and focus order, link text, error wording, announcements, 400% zoom, reduced motion. Plain list, most serious first; offer fixes |
| Design system review | Check, then compare each component's use with its catalogue guidance. List departures and gaps |
| "What should I use for...?" | Answer from the catalogue with reasons; quick preview example if useful |

## Handing over and maintaining
| Request | Approach |
|---|---|
| Developer notes / handover | Short plain-English document in the design folder: purpose, components, interactions, states, content rules, accessibility, what is not in NDS |
| Website components for NDS, or bringing one in | `candidates.md` |
| "Remember that..." | `npm run log -- remember` (`decisions.md`) |
| "Ready for the design system" / "for the website" | `promote.md` route A / route B |
| Usage guidance for a new component | "When to use", "when not to use", "how to use", accessibility, in catalogue form. Goes with it when promoted |
| Toolkit vs code | `figma-work`, "Toolkit audit" |
| New icon | Only `@nice-digital/icons`. Request it from the design system team (NICE Icons Figma file); use the closest meanwhile |
| Annotated screens | Run the check; point to `.preview/screenshots/`, or add to Figma on request |

## Decline or redirect
- Site header or footer: the global nav product.
- Brand, illustration, marketing, print or PDF: use Figma.
- Real personal or patient data: invented examples only.
- Live services or logins: prototypes use example data.
- Changing rules or checks: the design system team.
