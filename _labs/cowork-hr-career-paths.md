---
title: "Explore internal career paths"
description: "Build a fictional mobility prototype with explainable career routes, data-quality flags and consent-aware HR views."
module: cowork-activation
order: 404
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user", "developer"]
unlisted: true
search: false
sitemap: false
---

# Explore internal career paths

## Goal

Build a local career-mobility prototype that shows possible routes and their limits without ranking employees or pretending to be an HR system.

## Lab Details

- **Role:** HR mobility partner.
- **Duration:** 45 minutes estimated, including generation and route checking.
- **Output:** A downloadable HTML prototype with employee, manager and HR views, draft shadowing requests and local CSV exports.
- **Source adaptation:** The source's `/app` mobility build becomes a file-based prototype. Sharing means preparing files for review, not publishing. French interview-law assertions must be checked against official text or remain blocked.
- **Data boundary:** Every role, person, testimonial and interest is fictional. Consent switches simulate a UI; they are not authorization, access control or a production privacy model.

## Prerequisites and files

Use an account with the Microsoft 365 Copilot (add-on) license, Cowork enabled and the required Cowork usage-based billing enabled. You need a local HTML-capable browser; managed App skill/Frontier access is not required.

Download and extract [the lab files](assets/lab-files.zip). Use `Career_Mobility_Caldova.xlsx` and `mobility-prototype-brief.md`. The workbook contains 18 roles, directed bridges, training effort, site headcounts, vacancies, fictional interests and deliberately inconsistent rows. The **Interview reference** sheet contains unverified assertions, not legal authority.

## Demo

### Build explainable mobility routes

Open [Microsoft Copilot](https://copilot.cloud.microsoft), select **Cowork** in the top toggle, and start a task. Select **Add attachments** > **Upload images and files**, attach the workbook and brief, and wait for uploads to finish. Paste the prompt.

```text
Build an English, accessible, self-contained local HTML career-mobility prototype for fictional Caldova using Career_Mobility_Caldova.xlsx and mobility-prototype-brief.md. Do not invoke /app, use a managed App skill, create an HR database, deploy, publish or connect to live HR tools. Label the data fictional and show the workbook snapshot date.
First inventory the sheets and flag observable inconsistencies with sheet/row evidence: conflicting duplicate bridges, invalid durations, unknown roles/sites, self-loops and unreconciled site totals. Preserve raw rows; show accepted/quarantined rows and the reason. Do not silently repair or choose between conflicting duplicates. Ask a focused question if a decision is needed, while building unaffected routes.
Check the Interview reference sheet's assertions only against the currently accessible official French Code du travail at https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072050/ and the specific current articles retrieved from it. Record article, effective/version date, retrieval date and scope for a supported finding. Do not claim legal validation. If the official text cannot be accessed, mark legal-reference retrieval blocked, make no legal assertions and keep those statements out of the employee guidance. Continue the non-legal prototype.
Employee view: choose current role and site; compare a target's skills side by side with the current role; show the shortest and distinct second simple directed path, total transition months and total training days, with each bridge visible. Use the workbook's routing/tie-break rules. Include no-relocation, maximum-months and remote-only filters; show no path rather than inventing one. Include fictional testimonials with their fictional label.
Manager view: offer five development-conversation questions and a six-month development-plan editor with actions, owner, support and monthly milestones. Save draft plans only to an explicit local download, with an import route; do not claim server persistence.
HR view: calculate one-step and one/two-step reachability using unique predecessor-role incumbents, clearly distinct from consented named candidates. Show a consent-only named interest list without scoring or ranking people. Flag no pool, no incumbent, direct pool below 50 and no outgoing bridge. Explain denominators and deduplication. Support local CSV exports of routes, pools and data-quality exceptions. Consent simulation is not an access-control boundary.
Use semantic controls, visible keyboard focus and responsive layout, with no external dependencies or network calls in the HTML. Return the HTML plus a brief assumptions/data-quality note. Keep all records and outputs fictional, local and draft.
```

Open the downloaded prototype. Try the valid R01 → R02 → R03 route: it should total 15 months and 13 training days before filters. Try remote-only routing to an on-site role; it should not invent a route. Confirm the conflicting R04 → R07 rows are visible rather than silently selected, and that an explicit **No** interest never appears in the named pool.

If Cowork asks about the conflicting bridge, reply with your chosen row and ask it to retain the rejected row in the exception log. If legal text is inaccessible, leave the legal-reference panel blocked rather than supplying a legal answer from memory.

### Add a draft job-shadow request

Continue in the same task.

```text
Add a job-shadow request button to the existing local prototype. Let the user select current role, target role, site and a proposed date, then preview and download a draft request as a local file; do not send it or create a live HR record. Label the date proposed, not accepted. Add an HR view of draft request counts by site, counting only requests explicitly saved during this local session or imported from a draft export; do not invent requests from interests. Explain that reopening the HTML does not restore session requests unless a local export is imported. Keep existing filters, consent boundaries and data-quality flags.
```

Save one fictional request and compare its site with the count. Reopen or import as instructed by the prototype; a displayed “saved” message alone is not evidence that a draft file exists.

### Prepare a sharing-ready package

Send the final prompt.

```text
Prepare the current prototype for internal review as downloadable local files only. Include the final HTML, fictional input workbook, data-quality exceptions, a short user guide and an assumptions/privacy note explaining manual imports, local storage limits, simulated consent, unresolved legal references and what a production system would still need. Preserve all unresolved flags. Do not publish, deploy, upload, create sharing links or transmit employee data. Do not claim authentication, permission enforcement or legal validation.
```

## Result and value

You have a reviewable mobility exploration tool rather than a hiring recommendation engine. Open the final HTML, verify one route total and one exported shadowing draft, and check that unresolved input defects remain visible. Explicit data boundaries make route exploration useful without turning fictional interests into a real employee database.

## Sources

- [Original Cowork lab scenarios](https://vibehub.microsoft.com/app/elpie-copilotlabs) — mobility build, shadowing and sharing sequence.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started).
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork).
- [Official French Code du travail](https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072050/) — retrieve current applicable text before making a legal assertion; the workbook is not a legal source.
