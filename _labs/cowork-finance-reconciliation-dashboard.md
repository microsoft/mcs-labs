---
title: "Build a bank reconciliation dashboard"
description: "Build a local HTML dashboard from fictional reconciliation results and six-month history, then add accountant filtering and follow-up dates."
module: cowork-activation
order: 416
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user", "developer"]
unlisted: true
search: false
sitemap: false
---

# Build a bank reconciliation dashboard

## Goal

Create a downloadable bank reconciliation dashboard that makes unresolved controls, accountable owners, and six-month trends visible.

## Lab Details

| Detail | Value |
|---|---|
| Duration | 45 minutes, estimated including generation and review |
| Role | Finance close coordinator |
| Product | Microsoft Copilot Cowork |
| Output | Reconciliation_Dashboard_Caldova_2026-10.html |
| Scenario | Four fictional Caldova bank accounts, October 2026 close |

### Prerequisites and files

- Use a Microsoft 365 Copilot (add-on) license with Cowork enabled and usage-based/Cowork billing enabled.
- Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle.
- Download and extract the [dashboard document pack](assets/lab-files.zip?raw=true).
- Keep a browser available to open the downloaded HTML file.

Attach `Caldova_Budget_vs_Actual_2026-10.xlsx` (especially Reconciliations), `Finance_Model_Export.xlsx` (ReconciliationHistory), and `Accountant_Directory.xlsx` (Accountants). You can use your earlier workbook instead if it has all four account controls, status, currency, reason and owner. The supplied seeded workbook is a reference example, not your prior output.

These are fictional file snapshots, not a live Fabric report or connected SAP, Teams, or SharePoint data. The dashboard will be a local HTML file, not a published application. A managed App skill or Frontier access is not required for this file-based route. No posting or sending is required.

## Demo

### Build the dashboard

Select **Add attachments**, then **Upload images and files**, and attach the three named files. Wait for the uploads to finish, then paste the request into the message box.

```text
Build Reconciliation_Dashboard_Caldova_2026-10.html as a self-contained downloadable HTML file using Reconciliations in Caldova_Budget_vs_Actual_2026-10.xlsx and ReconciliationHistory in Finance_Model_Export.xlsx. These are fictional offline snapshots; do not connect to Fabric or any live system. Use embedded data, styles and scripts with no network calls or external libraries so the downloaded file works locally. Do not publish or deploy an app.

Show October KPIs for account count, OK and KO counts, OK rate, signed exceptions and absolute exception exposure, and number of follow-up drafts required. Keep currencies separate unless you show an explicit conversion basis. For this fixture the nonzero exceptions are EUR; do not add GBP balances into an unlabeled total.

Include a breakdown chart and a per-account table with PB, account, currency, all four check results, overall status, signed variance, reason, accountant and follow-up draft. Overall OK requires all four controls OK. Use the existing draft text where supplied and expand it from the evidence if useful; do not imply that anything has been sent.

Add six-month OK-rate and oldest-reconciling-item trends for May–October 2026 from ReconciliationHistory, with clear denominators and units. Do not count historical rows as extra October accounts or silently replace October results with prior-month status.

Add working PB and status filters, including an All option and a clear no-results state. Make it clear whether cards and charts reflect the filters, label all amounts and dates, and include source filenames and the scenario period. Use readable keyboard-accessible controls and chart labels. Return the HTML file and a short summary of how its numbers tie to the workbook.
```

### Prioritize follow-up

Continue after the first dashboard is returned.

```text
Update the same Reconciliation_Dashboard_Caldova_2026-10.html with an accountant filter and a follow-up date column. Use the Reconciliations follow-up dates where present; if my own workbook has no dates, label proposed dates as proposals rather than source facts. Keep source dates for this fixture: Jonah Vale 2026-11-04 and Elise Rowan 2026-11-05.

Sort unresolved KO accounts first, then by follow-up date, without changing any source status. Keep explained Arles book-to-GL variance unresolved. Ensure the PB, status and accountant filters work together and can be reset. Include draft follow-up text or a local copy option, not a send button. Return the revised downloadable HTML.
```

Download and open the revised HTML in your browser. Try a PB, status and accountant selection together and reset them. If you receive only source code in the answer, ask for the actual downloadable `.html` file.

## Sources

- [Original Cowork lab collection](https://vibehub.microsoft.com/app/elpie-copilotlabs) — reference collection; access may require sign-in.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started) — access and readiness.
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork) — file inputs and downloadable outputs.
- [Export data from a Power BI visualization](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data) — exported analysis context, not a live dashboard connection.

## Result and value

Your local dashboard shows four accounts, two OK, two KO, 50% OK and two follow-up drafts. Signed EUR exceptions total -600 and absolute EUR exposure is 600; GBP exceptions are zero and remain separately labeled. The six-month OK rates are 75%, 75%, 75%, 75%, 75%, and 50%, with October's oldest item at 26 days. Filters let a close coordinator move from a group view to one owner's unresolved work without confusing a draft or an explained difference with a completed action.
