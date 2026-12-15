---
title: "Explain monthly budget variances"
description: "Explain October budget variances from fictional finance snapshots, separate evidence from assumptions, and draft an accountant follow-up."
module: cowork-activation
order: 413
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user", "developer"]
unlisted: true
search: false
sitemap: false
---

# Explain monthly budget variances

## Goal

Build an October 2026 variance commentary workbook with traceable explanations and a draft request for missing invoice evidence.

## Lab Details

| Detail | Value |
|---|---|
| Duration | 45 minutes, estimated including generation and review |
| Role | Financial controller |
| Product | Microsoft Copilot Cowork |
| Output | Updated XLSX with a Comments sheet and an unsent email draft |
| Scenario | Caldova, a fictional manufacturing group; October 2026 close |

### Prerequisites and files

- Use a Microsoft 365 Copilot (add-on) license with Cowork enabled and usage-based/Cowork billing enabled.
- Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle.
- Download and extract the [finance variance document pack](assets/lab-files.zip?raw=true).
- Keep Excel or an XLSX viewer available to inspect the returned workbook.

The pack contains `Caldova_Budget_vs_Actual_2026-10.xlsx` (Data, UK (GBP), Assumptions), `SAP_Line_Items_1010_622600_2026-10.xlsx` (Scope, LineItems), `Finance_Context.docx`, `Finance_Model_Export.xlsx` (Monthly, Energy, ReconciliationHistory, Wheat, Metadata), and `Accountant_Directory.xlsx` (Accountants).

These are supplied fictional snapshots, not connections to SAP, Fabric, email, Teams, meetings, or SharePoint. Source messages are authored inside the DOCX, not retrieved from a mailbox. The workbook is the local reference for this exercise. No live lookup, posting, or sending is required.

## Demo

### Explain the exceptions

Select **Add attachments**, then **Upload images and files**, and attach the five named files. Wait for the uploads to finish, then paste the request into the message box. Let Cowork choose how to investigate within the stated source order.

```text
Prepare the October 2026 variance commentary for fictional Caldova using only the five attached files. Use Data in Caldova_Budget_vs_Actual_2026-10.xlsx and review every row where the absolute actual-minus-budget percentage is strictly greater than 5%. Costs are positive, so an increase is adverse; distinguish revenue from cost. Treat the dates as the scenario period, not the current month.

FIRST perform exactly one SAP-equivalent lookup by reading SAP_Line_Items_1010_622600_2026-10.xlsx: company 1010, GL account 622600, fiscal year 2026, period 010. Identify the largest documents with date, document ID, text, partner and amount, and reconcile their total to the head-office-fees actual. Do not query SAP or perform other SAP-equivalent lookups.

THEN read the email, Teams-message and meeting-note snapshots in Finance_Context.docx for explanations of each qualifying variance. Cite the section title and its named author; these are supplied documents, not live communications.

THEN examine the Finance semantic-model reference export Finance_Model_Export.xlsx: use Monthly for the last 12 months, Energy for price and production context, and relevant recurring baselines. Do not claim a Fabric connection. Distinguish observed facts from hypotheses and avoid treating the largest invoice as proof of non-recurring treatment.

Return an updated Caldova_Budget_vs_Actual_2026-10.xlsx preserving the original sheets and formulas. Add Comments with entity, nature, budget, actual, variance amount, variance percent, explanation, source title and author, confirmation status (observed versus assumed), and entity accountant. If no explanation is supported, write "To be requested" and identify the accountant from Accountant_Directory.xlsx. Do not invent a packaging explanation. Include a short evidence summary and downloadable workbook.
```

### Draft the invoice request

Continue in the same session after the workbook is returned.

```text
Draft an email to the head-office accountant in Accountant_Directory.xlsx about the largest October invoice identified in the single permitted lookup. Include its document ID, posting date, partner, amount and text. Ask for the invoice and confirmation of its business purpose, period covered and recurring or non-recurring treatment. Explain which part of the EUR 25000 budget variance is observed and which interpretation still needs confirmation. Save the draft as Head_Office_Invoice_Query.md with recipient, subject and body. Do not send anything or create an Outlook item.
```

Download and open the workbook and draft. If a file is missing, ask Cowork to create the downloadable artifact rather than accepting a description of it.

## Sources

- [Original Cowork lab collection](https://vibehub.microsoft.com/app/elpie-copilotlabs) — reference collection; access may require sign-in.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started) — access and readiness.
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork) — attaching files and retrieving generated outputs.
- [Export data from a Power BI visualization](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data) — background on exported analytical data; this lab supplies an authored export instead.

## Result and value

You have a workbook connecting four over-5% exceptions to evidence or a named evidence request: head-office fees +25%, Lyon energy +15%, Arles maintenance +12%, and Arles packaging +9%. UK revenue and payroll do not cross the threshold. The SAP snapshot totals EUR 125000; its largest document is EUR 25000. The draft asks Maya Reed for substantiation without sending a message. This makes commentary reviewable without presenting an assumption as an accounting conclusion.
