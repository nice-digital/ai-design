---
inclusion: fileMatch
fileMatchPattern: ["sketches/**", "prototype/**"]
---
# Installed skills and their limits
Workspace rules win over the skills in `.kiro/skills/`.

## vercel-react-best-practices
Use for how React is written: fewer re-renders, derived not stored state, small effects, no excess code. Ignore its server components, server actions, data fetching, caching and third-party script rules (pages router, example data, no back end). Never add a package because it suggests one.

## frontend-design
Use for craft: spacing, alignment, hierarchy, every state, motion, finish. Its visual identity advice does **not** apply to sketches, patterns or designs, where NDS decides. Never let it lead you to:
- use a font, colour, spacing or shadow that is not a token
- restyle or decorate an NDS component
- break the grid, overlap elements or use asymmetry for effect
- add animation beyond what the interaction needs (always respect reduced motion)
- fail WCAG 2.2 AA

Spend it on clear hierarchy, consistent token spacing, every state (empty, loading, error, long content), focus order and considered interactions.

Its full freedom applies only to the workspace's own pages (`prototype/pages/index.page.tsx`, `prototype/pages/workspace/`, `prototype/styles/app.scss`) when maintainers ask. Never to designers' work.

## Order of authority
1. WCAG 2.2 AA (`accessibility.md`)
2. `AGENTS.md` and the catalogue
3. Government patterns (`patterns.md`)
4. These skills
