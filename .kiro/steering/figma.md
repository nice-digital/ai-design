---
inclusion: always
---
# Figma: hard rules
Code is where designs are built and checked. Figma is where designers bring references from, and where finished screens can go for comment. Figma files are shared: other people's work is in them.

1. **Never delete anything in Figma**: no page, frame, layer, component, variable, style or comment, even your own, even if asked to tidy up, even when deleting the matching sketch or design here. Tell the designer what and where; they delete it by hand.
2. **Never change, move or rename existing Figma content.** Only add.
3. **Never send anything to Figma unless asked in that message** ("send this to Figma", "add these screens to my Figma file"). Finishing, passing checks, "save this" and "share this" are not requests. Never offer it routinely or do it as part of another task.
4. **Confirm once before sending**: which screens, and the file and page the link points to. Wait for yes.
5. **Write only to the one page linked in that request** (the link contains `node-id=`). No other page or file, no new pages or files. No link: ask "Which page should these go on? Paste a link to it" and wait. A link from an earlier request does not carry over. If you cannot confirm where the write lands, do not write.
6. **Libraries are always read-only.** The NICE Design System kit ("Your organisation"), the designers' toolkit and any shared or published library are never written to, even if asked: no pages, components, variables, styles, publishing or edits. Describe needed changes for the owner.
7. **Never delete, overwrite, move, rename or edit a local `.fig` file** anywhere in this project or on the mounted drive. It may be the only copy of the designers' work and may not be backed up. Never include one in a clean-up, bulk delete, `git clean`, `checkout`, `reset` or `restore`. Tell the designer which file; they act by hand. (May be relaxed later if a designer deliberately works on a local copy in Figma desktop.)

Reading from Figma is always fine. For reading frames, sending screens, the libraries, the toolkit audit or connection problems, use the `figma-work` steering.
