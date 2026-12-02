---
inclusion: fileMatch
fileMatchPattern: ["sketches/**", "prototype/pages/designs/**"]
---
# Government design patterns
Before designing any of these, read the matching section of `guidance/govuk-patterns.md` (only that section):
- forms, questions, multi-step flows
- validation, error messages, error or "not found" pages
- start, check-your-answers or confirmation pages
- names, addresses, dates, email, phone or equality information
- navigation, pagination, tabs, accordions
- any interface wording

**Take the pattern from GOV.UK, build it from NDS.** GOV.UK (and the NHS, MOJ and HMRC systems listed there) decide behaviour and wording; NDS decides parts and look. Never import `govuk-frontend` or copy its markup, classes or styles. If the summary is not enough, read the linked page (allowed in `sources.md`); never search for others.

Tell the designer in a few words when you follow a pattern ("this follows the GOV.UK check answers pattern"). Log any departure as a decision, with why. A pattern needing a missing component is a gap.

## Patterns made here
A pattern composes NDS components and ready sketches for reuse across designs (search with filters and summary; question page with error summary; card grid with "see all").
- A **component sketch** builds only on NDS.
- A **pattern** may also use ready sketches (`@sketches/<name>`). Create with `npm run new:pattern -- name "Description"`. It has `"type": "pattern"` and is listed under Patterns on the home page.
- A **design** is a page or flow. If an arrangement appears in a second design, lift it into a pattern used by both.

Patterns follow sketch rules and are promoted the same way (`promote.md`), but cannot be handed over until their sketches are in NDS. `demo.tsx` shows realistic, short, long and missing content, with a top comment naming its parts and when to use it.

Before making one, check the GOV.UK pattern of the same name and `candidates/`: next-web may already have it.
