# GOV.UK Design System patterns, applied with NDS

The [GOV.UK Design System](https://design-system.service.gov.uk) is UK government's best-researched source on how common tasks should work. NICE follows the same service standard.

**Take the pattern, not the parts.**
- GOV.UK decides **behaviour and wording**: step order, what to ask, errors, confirmations.
- NDS decides **parts and look**: components, colours, type, spacing.
- Never import `govuk-frontend`, copy GOV.UK markup, classes or styles, or use its look (Transport font, crown, black header, green buttons).
- A pattern needing a missing NDS component is a gap: say so and sketch it. GOV.UK's version is good evidence for the sketch and hand-over.
- NICE users are often professionals (clinicians, commissioners, researchers) doing repeat, expert work. Adapt citizen-transaction guidance where needed; say why and log it as a decision.

Summaries are from memory and may lag. The linked page wins.

## Asking for information

| Pattern | Practice | Build with |
|---|---|---|
| [Question pages](https://design-system.service.gov.uk/patterns/question-pages/) | One question (or close group) per page. The question is the heading and label or legend. Ask only what is needed. "Continue", not "Next" | One `*.page.tsx` per question; `FormGroup`, `Input`, `Radio`, `Checkbox`, `Textarea`, `Button` |
| [Names](https://design-system.service.gov.uk/patterns/names/), [Email](https://design-system.service.gov.uk/patterns/email-addresses/), [Phone](https://design-system.service.gov.uk/patterns/telephone-numbers/), [Addresses](https://design-system.service.gov.uk/patterns/addresses/), [Dates](https://design-system.service.gov.uk/patterns/dates/) | One full-name field unless parts are needed. Say why you need email or phone. Correct `type` and `autocomplete`; no `type="number"` for non-amounts. Memorable dates as day, month, year fields, not a picker | `Input` with the right attributes. Three-field date is a gap |
| [Equality information](https://design-system.service.gov.uk/patterns/equality-information/) | Ask only if used, explain why, all optional with "Prefer not to say" | `Radio` |
| Radios, checkboxes, select | Radios for one choice, checkboxes for several. Avoid selects: they hide options and test poorly | `Radio`, `Checkbox` |
| Optional fields | Mark the few optional ones "(optional)". No asterisks on required | Label text |
| Hint text | Help everyone needs goes in the hint, before the field. Never placeholder text | `hint` props |

## Errors and validation

| Pattern | Practice | Build with |
|---|---|---|
| [Validation](https://design-system.service.gov.uk/patterns/validation/) | Validate on submit, not while typing. Keep entries. Forgive format (spaces, case) | `error`, `errorMessage` props |
| [Error message](https://design-system.service.gov.uk/components/error-message/) | Say what is wrong and how to fix it: "Enter your email address", "Comment must be 300 characters or fewer". No "invalid", "please", blame or jargon. Same wording in summary and field | `errorMessage` |
| [Error summary](https://design-system.service.gov.uk/components/error-summary/) | At the top: "There is a problem", errors linking to fields. Focus moves to it. Title prefixed "Error: " | `Alert type="error"` with links is closest; a real summary is a gap worth sketching |
| [Problem with the service](https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/), [Page not found](https://design-system.service.gov.uk/patterns/page-not-found-pages/), [Service unavailable](https://design-system.service.gov.uk/patterns/service-unavailable-pages/) | What happened, not the user's fault where true, whether answers were saved, what to do next. No codes, no "Oops" | Content page with `PageHeader` |

## Shape of a transaction

| Pattern | Practice | Build with |
|---|---|---|
| [Start using a service](https://design-system.service.gov.uk/patterns/start-using-a-service/) | What it is for, who can use it, what they need, how long it takes; one start button | `PageHeader`, content, `Button variant="cta"` |
| [Check a service is suitable](https://design-system.service.gov.uk/patterns/check-a-service-is-suitable/) | Eligibility questions first | Question pages |
| [Step by step](https://design-system.service.gov.uk/patterns/step-by-step-navigation/), [Multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/) | For long, multi-sitting processes: ordered tasks, each with a status | Task list is a gap; `Tag` for statuses |
| [Check answers](https://design-system.service.gov.uk/patterns/check-answers/) | Every answer with a "Change" link that returns here. Button says what happens ("Send feedback") | Summary list is a gap; `Table` or a definition list meanwhile |
| [Confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/) | It worked, a reference if any, what happens next and when, how to get in touch | `Alert type="success"` or `Panel`, then content |
| [Confirm email](https://design-system.service.gov.uk/patterns/confirm-an-email-address/), [Create accounts](https://design-system.service.gov.uk/patterns/create-accounts/), [Passwords](https://design-system.service.gov.uk/patterns/passwords/) | Accounts only when really needed. Let people see what they typed | Question pages. Sign-in is NICE Accounts, out of scope |
| [Exit a page quickly](https://design-system.service.gov.uk/patterns/exit-a-page-quickly/) | For sensitive topics where being seen is a risk | A gap; discuss before sketching |

## Finding and reading

| Pattern | Practice | Build with |
|---|---|---|
| [Pagination](https://design-system.service.gov.uk/components/pagination/) | Page long lists; show current page; previous and next always there | `EnhancedPagination`, `SimplePagination`, `PrevNext` |
| [Navigate a service](https://design-system.service.gov.uk/patterns/navigate-a-service/) | Add navigation only when needed; few top-level sections | `HorizontalNav`, `StackedNav`, `Breadcrumbs`, `InPageNav` |
| [Contact a team](https://design-system.service.gov.uk/patterns/contact-a-department-or-service-team/) | A real contact route, with hours and response times | Content |
| [Cookies page](https://design-system.service.gov.uk/patterns/cookies-page/) | Out of scope: a separate NICE product | - |
| Tabs and accordions | Sparingly: they hide content people miss. Prefer headings and shorter pages | `Tabs`, `Accordion` (check "when not to use") |

## Content

From the [GOV.UK style guide](https://www.gov.uk/guidance/style-guide/a-to-z) and [content design guidance](https://www.gov.uk/guidance/content-design/writing-for-gov-uk), which NICE style follows closely:
- Plain English, short sentences, active voice. Reading age about 9 for public content.
- Sentence case for headings, buttons and labels.
- Front-load headings and links. Link text works out of context; never "click here".
- Buttons say what they do ("Send feedback"); one main action per page.
- No "please", "sorry", "simply", "just" or exclamation marks in interface text.
- Spell out abbreviations on first use unless the audience always uses the short form.
- Dates as "18 November 2026"; numbers as numerals; "to" in ranges, not a dash.

## Accessibility practice

WCAG 2.2 AA is the minimum. Beyond the automated checks:
- Works at 320 pixels wide and 400% zoom without sideways scrolling.
- Unique, descriptive `<title>`; one `h1`; headings in order.
- Never rely on colour, hover or placeholder text alone.
- Do not disable buttons for incomplete forms: let people submit and say what is missing.
- Avoid time limits; if needed, warn and allow extension.
- Test with real assistive technology before production. Automation finds well under half of problems.

## Other government systems

- [NHS digital service manual](https://service-manual.nhs.uk/design-system): health patterns (care cards, do and don't lists, expanders, review dates) and NHS content style. Closest to NICE's subject.
- [GOV.UK Service Manual](https://www.gov.uk/service-manual): service standard, research and accessibility guidance.
- [MOJ](https://design-patterns.service.justice.gov.uk) and [HMRC](https://design.tax.service.gov.uk/hmrc-design-patterns/): tested case-working and complex-transaction patterns (filters, sortable tables, timelines, multi-file upload), useful for professional tools.

Same rule for all: take the pattern, build it from NDS.
