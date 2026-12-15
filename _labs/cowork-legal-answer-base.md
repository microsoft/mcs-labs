---
title: "Build a validated legal answer base"
description: "Build a read-only local answer dashboard from fictional approved answers, with date-aware review flags and manual refresh."
module: cowork-activation
order: 405
duration: 35
difficulty: 100
lab_type: local
section: intermediate_labs
journeys: ["business-user", "developer"]
unlisted: true
search: false
sitemap: false
---

# Build a validated legal answer base

## Goal

Build “Caldova Ask Legal,” a local prototype that makes approved fictional answers easy to find while showing their version, authority and review date.

## Lab Details

- **Role:** Legal operations analyst.
- **Duration:** 35 minutes estimated, including generation and manual reload.
- **Output:** A downloadable read-only HTML dashboard and a reloadable local answer-data file.
- **Source adaptation:** The source managed app reads a live Excel workbook. This exercise uses an explicitly labeled file snapshot with manual reload; it does not achieve or demonstrate a live Excel connection. A supplied design procedure replaces an unavailable style plugin.
- **Data boundary:** “Validated” describes fictional workbook records, not legal approval of your generated prototype. The workbook remains read-only input; no legal answer is generated to fill a gap.

## Prerequisites and files

Use an account with the Microsoft 365 Copilot (add-on) license, Cowork access and the required Cowork usage-based billing enabled. You need a browser that opens local HTML files. No managed App skill, Frontier access or connected application is required.

Download and extract [the lab files](assets/lab-files.zip). The pack includes `Legal_Approved_Answers.xlsx` with twelve answers and governance notes, plus `dashboard-style.md`. Stored review-status labels deliberately disagree with some dates.

## Demo

### Build a searchable, read-only answer dashboard

Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle. Start a task and select **Add attachments** > **Upload images and files**. Attach the workbook and Markdown procedure, wait for uploads to finish, and paste this prompt.

```text
Create “Caldova Ask Legal” as an accessible English, self-contained local HTML prototype from Legal_Approved_Answers.xlsx, following the attached dashboard-style.md procedure. The workbook contains fictional internally validated answers, not legal advice. Read the workbook only; do not write to it, connect to Excel, create a managed app or use an installed plugin.
Provide search across Question, Approved answer and Basis, plus a domain filter, a “New in last 30 days” filter and an “Overdue review” filter. Display the full approved answer verbatim with answer ID, domain, basis, validator, validation date, review due date and version. If no approved answer matches, say no approved answer was found; do not synthesize legal advice.
Calculate overdue at runtime from Review due against today's local calendar date, not the Stored status column and not a frozen scenario date. Display today's date and the comparison rule. An answer due today is due today, not overdue; a past due date is overdue. Calculate new from validation dates within the last 30 calendar days inclusive, excluding future dates. Show unknown/invalid dates explicitly. Make clear overdue answers need human review.
Deliver the HTML plus an answer-data JSON file exported from the workbook with source filename, extraction timestamp, row count and all displayed fields. The HTML may embed the initial snapshot but must label it as such. Include a local file-picker reload control for that JSON schema, validate it, display the loaded filename and timestamp and replace all filters/counts from the loaded data. Keep the last valid data visible with an error if reload fails. Use inline code only: no CDN, external network calls, telemetry or automatic refresh.
Include a short README explaining how to attach a replacement workbook to Cowork to regenerate the JSON and select that downloaded JSON in the local dashboard. Manual reload is not a live workbook connection. Describe, without claiming implementation or testing, what authenticated read-only access, permission enforcement, current source retrieval, refresh/error handling and audit logging a connected version would require. Keep all outputs local/draft; do not publish or upload anything.
```

Download the HTML and JSON. Open the dashboard and search “liability,” then try the Privacy filter. Compare LA02 and LA03 with the workbook: review flags should follow the actual displayed date, even when **Stored status** says otherwise. Do not mark an answer new just because the prototype was created today.

### Reload the source explicitly

Continue the same task. Attach the original workbook again, or a facilitator-provided replacement of the same schema; do not alter the approved source as part of this exercise.

```text
Re-extract the just-attached Legal_Approved_Answers.xlsx into the existing prototype's answer-data JSON schema. Preserve approved wording, basis, validators, versions and dates exactly; do not edit the workbook or HTML. Include the source filename, a fresh extraction timestamp and actual answer row count. Report added/removed/changed answer IDs compared with the previous extraction, or say no content changes. Generate a downloadable JSON file for manual reload, not a live connection or a sharing link.
```

Download the new JSON and select it through the prototype's reload control. Check its displayed source and extraction timestamp, then search LA01 again. With an unchanged workbook, the content should remain unchanged; a fresh extraction time is not a new validation date. If reload is missing or fails, ask Cowork to repair the local loader rather than describing the snapshot as refreshed.

## Result and value

You have a searchable local reference whose answers retain their provenance and whose review flags follow today's date. Opening the dashboard and manually loading the downloaded JSON demonstrates the file-based route; it does not demonstrate live Excel refresh or production permissions. The value is finding approved wording without hiding its age or generating an unsupported answer.

## Sources

- [Original Cowork lab scenarios](https://vibehub.microsoft.com/app/elpie-copilotlabs) — answer-base scenario adapted from a connected app to local files.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started).
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork).
- `Legal_Approved_Answers.xlsx` and `dashboard-style.md` in the pack — fictional answer authority and supplied design procedure.
