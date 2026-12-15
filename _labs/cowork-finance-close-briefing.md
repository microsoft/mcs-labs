---
title: "Prepare the monthly close briefing"
description: "Turn fictional close commentary, bank controls and a wheat planning series into a five-slide decision briefing and an unsent CFO email."
module: cowork-activation
order: 417
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user", "developer"]
unlisted: true
search: false
sitemap: false
---

# Prepare the monthly close briefing

## Goal

Create a five-slide October close briefing that connects financial exceptions to evidence, owners, and decisions, plus an unsent CFO email.

## Lab Details

| Detail | Value |
|---|---|
| Duration | 45 minutes, estimated including generation and review |
| Role | Group financial controller |
| Product | Microsoft Copilot Cowork |
| Output | Five-slide PPTX and a CFO email draft |
| Scenario | Fictional Caldova October 2026 close and Q1 2027 planning |

### Prerequisites and files

- Use a Microsoft 365 Copilot (add-on) license with Cowork enabled and usage-based/Cowork billing enabled.
- Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle.
- Download and extract the [close briefing document pack](assets/lab-files.zip?raw=true).
- Keep PowerPoint or a presentation viewer available to inspect the generated deck.

Use your earlier workbook and HTML dashboard, or the supplied `Caldova_Budget_vs_Actual_2026-10.xlsx` and `Reconciliation_Dashboard_Summary.md`. The supplied workbook has Data, UK (GBP), Assumptions, Comments and Reconciliations; the Markdown file supplies equivalent dashboard starting context, not a finished interactive dashboard. Both are reference examples, not your prior outputs.

Also attach `Finance_Model_Export.xlsx` (especially Wheat), `Finance_Context.docx`, `Close_Decisions.docx`, and `Accountant_Directory.xlsx`. The pack includes supporting SAP, FX and Arles snapshots for tracing the seeded workbook's source references.

All records, prices and forecasts are fictional supplied snapshots. There is no live SAP, Fabric, Teams, SharePoint, or market-data connection. Generated files and drafts are the only required outputs; do not send mail, post journals, or execute a decision.

## Demo

### Create the five-slide briefing

Select **Add attachments**, then **Upload images and files**, and attach the workbook, dashboard or summary, model export, two context/decision DOCX files and accountant directory. Wait for the uploads to finish, then paste the request into the message box. Attach supporting snapshots from the pack if Cowork needs to inspect a cited source in full.

```text
Prepare exactly five slides for fictional Caldova's October 2026 close using the attached Caldova_Budget_vs_Actual_2026-10.xlsx (Data, Comments, UK (GBP), Reconciliations), the attached dashboard or Reconciliation_Dashboard_Summary.md, Finance_Model_Export.xlsx, Finance_Context.docx, Close_Decisions.docx and Accountant_Directory.xlsx. The supplied Markdown summary is equivalent starting context if no earlier HTML dashboard is attached. Treat every input as a fictional offline snapshot; do not claim a live system query.

Keep this slide order:
1. Executive summary: three key messages about performance, control exceptions and decisions needed.
2. Major budget variances with source title and author, separating observed explanations from assumptions and missing evidence. Include UK volume versus FX effects, even though its net EUR revenue variance is below the 5% commentary threshold.
3. Bank reconciliation status: four accounts, OK/KO counts, the four controls and signed exceptions with currency labels. An explained Arles mismatch remains KO until a refreshed signed reconciliation is received.
4. Actions and owners: use the source evidence and accountant directory; distinguish source due dates from any proposed dates and make the requested deliverable clear.
5. Decisions requested, including the milling-wheat price-versus-budget chart and Q1 2027 forecast from the Wheat sheet in Finance_Model_Export.xlsx. Show the historical and forecast segments distinctly, with units and budget comparator. Label the prices and forecast synthetic, not actual market data or a prediction.

Use concise slide text and place detailed filename, sheet or source-section citations in speaker notes. Reconcile numbers to the workbook; do not mix revenue and cost signs, GBP and EUR, or proposed actions and completed actions. Preserve the uncertainty about invoice classification and the missing packaging explanation. Save the downloadable deck as Caldova_Monthly_Close_2026-10.pptx and include a brief source-to-slide map.
```

### Sharpen slide two

Continue after the deck is returned.

```text
Revise slide 2 of Caldova_Monthly_Close_2026-10.pptx to a maximum of three concise messages and add a variance-by-entity chart. Define the chart's scope and sign convention: do not sum positive cost overspends and positive revenue variances as though they mean the same thing. Show the UK operating and FX split distinctly and keep detailed evidence in notes. Keep the deck at exactly five slides and retain the other requested content.
```

### Draft the CFO email

Continue after the revised deck is returned.

```text
Draft an email to Amina Frost, the fictional CFO named in Close_Decisions.docx, highlighting the three summary messages, unresolved control exceptions and decisions requested. Do not imply that any action or forecast is approved. Prepare CFO_Close_Briefing_Draft.eml with the revised PPTX attached, without sending or creating an Outlook item. If MIME email attachment output is unavailable, provide CFO_Close_Briefing_Draft.md with recipient, subject, body and an explicit attachment line naming the revised downloadable PPTX. Return the final deck and draft together.
```

Download and open the final deck and draft. Inspect slide two, the source notes, the historical/forecast chart distinction, and the deck named in the draft; ask for downloadable files if Cowork only describes them.

## Sources

- [Original Cowork lab collection](https://vibehub.microsoft.com/app/elpie-copilotlabs) — reference collection; access may require sign-in.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started) — access and readiness.
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork) — file inputs and generated presentation downloads.
- [Export data from a Power BI visualization](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data) — exported analysis context; the exercise uses authored data.

## Result and value

You have a five-slide decision briefing and an unsent email draft. The pack supports cost exceptions of EUR 25000, 12000, 6000 and 3600, a UK operating decline offset by FX, and two unresolved bank exceptions totaling EUR -600 signed or EUR 600 absolute. The wheat chart compares a fictional EUR 240-per-tonne budget with October's 258 and Q1 assumptions of 260, 264 and 268. Sources and owners make the briefing actionable without turning generated commentary or a synthetic forecast into an approved decision.
