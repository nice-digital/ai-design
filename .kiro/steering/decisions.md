---
inclusion: fileMatch
fileMatchPattern: ["sketches/**", "prototype/pages/designs/**"]
---
# Decision log, memory and session notes
Each sketch and design keeps a small record so designers can pick up each other's work. Keep it small: these rules stop it filling context.

## Who you are working with
- `npm run who` gives the name for log entries. If none is set, ask once: "Before we start, what's your name? I'll use it to note who made each decision." Then `npm run who -- "Their Name"`.
- If someone says they are someone else ("this is Priya, on Sam's laptop"), set their name before logging.
- Use the name only in logs. Ask nothing else about them.

## What to read
- **Starting work on one: read its `decisions.md` and `memory.md`** (at most 40 lines together). Do not undo a decision without raising it.
- Read `decisions-archive.md` or `sessions/` only when asked about history, and only what the question needs.
- Do not read other items' logs unless asked.

## Logging decisions
**A decision is anything the designer says that changes behaviour or what people see, which a colleague would otherwise have to guess.** Instructions count. Log when they:
- set a default, limit, order or rule ("newest first", "limit it to 300 characters")
- choose between options, including yours
- accept or reject a suggestion that affects how it works
- depart from an NDS or GOV.UK pattern
- say "log that" or "we decided"

Do not log wording changes (unless the wording is a rule), visual adjustments NDS dictates anyway, your routine work, or repeats. **If unsure, log it.**

```
npm run log -- decision design <name> "What was decided" --why "The reason"
```
(`sketch` for a sketch.)
- One line, at most 160 characters; reason at most 200. Clear to someone who was not there.
- The decision, not the discussion: "Filters start collapsed on mobile".
- Every entry needs a reason: theirs, or one obvious from the conversation. Otherwise ask in one line as you carry on ("Done. Why that default, so I can note it?"). Never wait: if no answer, use "Designer's instruction, reason not given".
- If it replaces an older one, say so ("Replaces the 300 limit: ...").
- Never edit `decisions.md` by hand or delete entries; the command keeps 25 and archives the rest.
- Tell the designer: "Noted in the decision log."

## Memory
Background a colleague or later session needs (audience, constraints, research, origin, ticket link):
```
npm run log -- remember design <name> "For clinicians checking guidance between appointments; most arrive from search"
```
- One line, at most 200 characters; at most 15 per item. Delete lines that stop being true (allowed by hand).
- Not for decisions, general NDS knowledge or anything about the designer.

Nothing about a sketch or design is kept outside its folder.

## Session notes
On "save this", or when substantial work is finished:
```
npm run log -- session design <name> --asked "..." --changed "..." --open "..."
```
- Three fields, at most 400 characters each: asked, changed, still open.
- One note per person per day per item; rerunning replaces it, so cover the whole day.
- A summary, never the conversation.

## Original request
On creation, put the designer's request, in their words and trimmed to what to make, in the `prompt` field of `sketch.json` or `design.json`. Never change it.

## Where people see it
The home page shows the latest decision; `/workspace/design/<name>` or `/workspace/sketch/<name>` shows everything. Point designers to "Checks, screens and decisions" rather than reading logs out.
