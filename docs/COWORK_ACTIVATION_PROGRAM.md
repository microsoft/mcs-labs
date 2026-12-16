# Cowork Activation Program

## Scope

The program is independent of Agent Academy. Its unlisted landing page is
`_workshops/cowork.md`, served at `/workshops/cowork/`; the parent teaching module is
`_modules/cowork-activation.md`. Keep the stable `cowork` workshop ID and URL when
changing the display name.

The workshop currently selects **15 labs** across HR, Legal, Sales, and Finance.
The three Copilot Platform labs remain authored, unlisted resources but are no
longer in this workshop's cards or Previous/Next sequence. Ops & IT has no section.
Source provenance stays in these maintainer notes, not in learner-facing workshop
or lab pages, prompts, or input packs. Keep each exercise self-contained while
retaining official product documentation and regulatory references.

## Persona navigation

`personas:` on the workshop defines each section's `id`, short navigation `label`,
`title`, `icon`, and `description`. Each entry in the existing `labs:` list carries
its `persona` ID. Keep entries grouped in section order: the same list drives
both the cards and event-context navigation, without duplicating lab URLs, titles,
durations, or levels.

`_includes/workshop-personas.html` renders the sticky anchor navigation and lab
sections. `_includes/workshop-persona-icon.html` supplies decorative SVG icons.
Styles live in `assets/css/_workshop-series.scss` and reuse the site's theme
tokens, keyboard focus treatment, and reduced-motion preference. The navigation,
and cards work without JavaScript. A short program and Tell-Show-Tell summary
precedes the catalogue; there is no detailed curriculum or roadmap below the labs.
Persona and return links opt out of the theme's fixed-offset smooth scrolling so
native jumps respect the responsive sticky navigation's CSS scroll margins.

## Source inventory

Source: [Microsoft × Adopt AI · Cowork Lab](https://vibehub.microsoft.com/app/elpie-copilotlabs).
All six tracks were inspected in the English view on December 15, 2026. VibeHub
requires Microsoft sign-in. Its footer identifies the scenarios and data as
fictional. The new input documents are independently authored fiction, not copies
of inaccessible SharePoint files.

| Track | Source exercise | Rebuilt lab slug | Source scope retained |
| --- | --- | --- | --- |
| Copilot Platform | 1 | cowork-platform-sales-week | CRM, roadmap, and customer commitments to weekly priorities |
| Copilot Platform | 2 | cowork-platform-marketing-event | Clean event data, build the committee deck, add stand plans, draft the announcement |
| Copilot Platform | 3 | cowork-platform-supplier-orders | Contract controls, follow-ups, recharge proposal, CFO status |
| HR | 1 | cowork-hr-review-course | Annual-review course, last-minute preparation, optional announcement |
| HR | 2 | cowork-hr-career-paths | Mobility prototype, job-shadow requests, sharing-ready revision |
| Legal | 1 | cowork-legal-answer-base | Validated-answer search and date-sensitive review status |
| Legal | 2 | cowork-legal-contract-handoff | Related-contract report, obligations tracker, sales recap |
| Legal | 3 | cowork-legal-review-actions | Redline preparation and Cowork action-prompt improvement |
| Legal | 4 | cowork-legal-gdpr-reference | Processing-agreement context and independent regulatory reference grid |
| Sales | 3 | cowork-sales-pipeline-review | Compare CRM and customer minutes, preserve controls and out-of-CRM projects |
| Sales | 4 | cowork-sales-credit-check | Apply credit rules and distinguish a proposal from a filed request |
| Sales | 5 | cowork-sales-committee-followup | Three email drafts and a six-slide committee deck |
| Sales | 6 | cowork-sales-weekly-routine | Specify the Monday 08:00 Paris review and its activation boundary |
| Finance | 2 | cowork-finance-variance-context | SAP evidence, team explanations, model context, accountant follow-up |
| Finance | 3 | cowork-finance-bank-reconciliations | Four bank-account checks, history, and follow-ups |
| Finance | 4 | cowork-finance-currency-effects | Rate direction, operating and FX effects, bank translation |
| Finance | 5 | cowork-finance-reconciliation-dashboard | Reconciliation KPIs, history, and filters |
| Finance | 6 | cowork-finance-close-briefing | Five-slide close briefing, chart, and CFO draft |

Excluded because they contain no Cowork step: HR 3 (recruitment), HR 4
(engagement analysis), HR 5 (annual-review briefing), Sales 1 (Copilot Chat
preparation), Sales 2 (Copilot Code cockpit), and Finance 1 (Excel variance
analysis). Their necessary prerequisite evidence is supplied as fictional inputs
to the retained labs instead of leaving a broken dependency.

Ops & IT showed **Coming soon**, with no exercises. It has no rebuilt lab.
The original adaptation inventory therefore has **18 rebuilt, 6 excluded, and
0 Ops & IT exercises**. This inventory is broader than the workshop's current
15-lab persona selection.

## Teaching format

Use the classic lab format so a demo does not inherit per-exercise reveals or
knowledge checks. Keep the two hand-maintained copies synchronized.

Each lab has one opening **Goal**, an open-ended **Demo** containing copyable
English prompts, and one closing **Result and value**. Practical readiness and
attachment instructions are not additional teaching reveals. Quizzes inside an
HR training-course *output* are distinct from quizzes in the lab walkthrough.

Preserve the source's scenario and prompt sequence. Adaptations are deliberate:
English filenames and sheet labels; local fictional inputs instead of private
tenant paths; attached procedure documents instead of pretending custom skills
are installed; draft proposals instead of business-system writes; a reviewed
routine specification instead of activating a recurring task on static fixtures.
Mixed-tool Legal labs retain preparation context and support a direct Cowork
entry without requiring a private previous conversation.

## Fictional document packs

Each lab's `assets/` directory contains the input files, `manifest.json` with
SHA-256 hashes, and `lab-files.zip`. The archive contains the same files and
manifest. Input packs include independently usable starter outputs for later
phases, not assertions that a participant's previous output was correct.
`.gitattributes` disables line-ending conversion for these assets so manifests,
individual files, and ZIP entries retain identical bytes across checkouts.

Rebuild binary fixtures from their authored data with:

```powershell
npm ci
node scripts\cowork-activation\build-files.js
```

The script generates **input assets only**, never lab Markdown. Source data lives
in `scripts/cowork-activation/`; `files.js` provides shared Word, Excel, manifest,
and archive formatting. Do not copy real customer, employee, contract, financial,
or tenant data into these generators.

Workbook fixtures preserve formulas and cached sample results. After changing
formula data, recalculate with LibreOffice, run
`node scripts\cowork-activation\build-files.js --repack` to refresh hashes and ZIPs
from the recalculated bytes, and run the fixture checks. Do not deliver a stale cache
as if it were the current calculation.

The source's live systems and plugins are **not provisioned** by these files:
Salesforce, Dynamics 365, Jira, Miro, SAP, Fabric, Workday, and private SharePoint
libraries remain separate integrations. Snapshots must not be described as a
live connection, a managed app, a security boundary, a posted transaction, or a
scheduled automation. Synthetic exchange rates are not published market data.
Fictional contracts and HR policies are not legal advice. Official legal rules
must be retrieved from the authoritative sources or reported as unavailable.

## Validation and delivery

Run the program's contracts with `node --test scripts/cowork-activation.test.js`,
audit the 18 named slugs, and build the site locally. Check the program and labs
with `?event=cowork`, all ZIP downloads, light/dark display, and the absence of the
unlisted program and labs from catalogue listings. `npm test` also includes the
program contracts and the series layout regression tests.

The authored packs contain 155 fictional input files plus 18 pack-readme files.
Local validation covered all 18 paired labs and archives, 43 distinct Word packages
against the document schema, and LibreOffice recalculation of 11 distinct
formula-bearing workbooks (160 formula cells). Archive hashes were refreshed after
recalculation. Eight program contracts and four real Liquid-rendering regressions cover the
content, numerical controls, persona grouping, card/context-link parity, series
layout, and unlisted parent modules. The retained Platform fixtures remain covered
even though they are not selected by the workshop.

The full Node suite has one pre-existing failure in
`scripts/managed-apps-build.test.js`: the reference-screenshot assertion
expects a relative asset link while the unchanged lab uses a GitHub download URL.
This program does not modify that lab or its test.

Durations are planning estimates. A content/fixture check is not a live product
run-through. Test the generated learner outputs in an approved training tenant
before advertising a delivery. Governance, FinOps, champions, enterprise
integration, buildathon, and CoE modules remain curriculum outlines rather than
invented source labs.
