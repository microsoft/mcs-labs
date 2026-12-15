---
title: "Separate operating and currency effects"
description: "Use fictional GBP-per-EUR rate snapshots to separate UK volume performance from currency translation and value a closing bank balance."
module: cowork-activation
order: 415
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user", "developer"]
unlisted: true
search: false
sitemap: false
---

# Separate operating and currency effects

## Goal

Build a formula-backed UK performance bridge that separates operating and currency effects, then explain the rate used for the closing GBP bank balance.

## Lab Details

| Detail | Value |
|---|---|
| Duration | 45 minutes, estimated including generation and review |
| Role | Group financial controller |
| Product | Microsoft Copilot Cowork |
| Output | Updated XLSX with a UK currency bridge and rate-policy explanation |
| Scenario | Caldova UK revenue and bank balance, October 2026 |

### Prerequisites and files

- Use a Microsoft 365 Copilot (add-on) license with Cowork enabled and usage-based/Cowork billing enabled.
- Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle.
- Download and extract the [currency effects document pack](assets/lab-files.zip?raw=true).
- Keep Excel or an XLSX viewer available to inspect formulas.

Use your earlier workbook if it includes Data, UK (GBP), Assumptions, Comments and Reconciliations, or use `Caldova_Budget_vs_Actual_2026-10.xlsx` from this pack. Its seeded sheets are a reference example, not your previous output. Also attach `FX_Synthetic_Snapshot_2026-10.xlsx` (Rates, Policy) and `Finance_Context.docx`.

The rates and business records are fictional supplied snapshots, not data retrieved from data.gouv.fr, Banque de France, ECB, SAP, Fabric, Teams, or SharePoint. The series labels describe the intended rate frequency; they do not establish that the sample values were published. All rates use **GBP per EUR**. No connector is required, and no live write or sending is part of this exercise.

## Demo

### Build the operating and currency bridge

Select **Add attachments**, then **Upload images and files**, and attach the three named files. Wait for the uploads to finish, then paste the request into the message box.

```text
Analyze fictional Caldova UK for October 2026 using only the attached files. Preserve the existing sheets and formulas in Caldova_Budget_vs_Actual_2026-10.xlsx.

FIRST read Rates and Policy in FX_Synthetic_Snapshot_2026-10.xlsx. Identify the synthetic October average sample labeled EXR.M.GBP.EUR.SP00.A and the last-business-day sample labeled EXR.D.GBP.EUR.SP00.A for 2026-10-30. Report the series label, observation period or date, value, GBP-per-EUR direction and filename. Also identify the internal budget rate. Explicitly label every value synthetic; do not claim a data.gouv.fr connector or official rate retrieval.

THEN calculate or verify editable formulas in UK (GBP): budget GBP at budget rate; actual GBP at average rate; operating effect = (actual GBP - budget GBP) / budget rate; FX effect = actual GBP / average rate - actual GBP / budget rate. Show that operating plus FX equals actual EUR minus budget EUR. Use full precision in formulas, present EUR to cents, and explain why GBP-per-EUR requires division. Keep the rounded Data revenue consistent with the bridge.

THEN read the closing UK Barclays 51270120 book balance from Reconciliations, not SAP. Translate that GBP book balance at the synthetic closing rate, showing the formula and source cells. Do not substitute the statement balance or use the monthly average for the bank balance under the supplied group policy.

FINALLY read the authored Teams snapshot "UK volume and translation" by Theo Marsh in Finance_Context.docx. Explain how FX can hide the operating decline in the EUR view, identifying the constant-price and mix assumption that makes the operating effect a volume effect here. Add a short sourced UK commentary without presenting the sample as actual market performance. Return the updated workbook and a concise explanation.
```

### Compare the alternative rate

Continue after the bridge is returned.

```text
Explain why the illustrative DGFIP/chancellery-style rate in FX_Synthetic_Snapshot_2026-10.xlsx is not automatically interchangeable with the average or closing rate required by this fictional group's Policy sheet. Do not describe the sample as a real official rate or give universal accounting advice. Identify which policy or authoritative source would be needed before changing the basis.

Using the same GBP bank book balance from Reconciliations, calculate the EUR value at the synthetic alternative rate and the alternative-minus-closing EUR difference. Add editable formulas alongside the closing-rate valuation in UK (GBP), label the comparison clearly, and keep revenue translation separate. Return the workbook and save the explanation as UK_FX_Rate_Basis.md. Do not query SAP or send any message.
```

Download and open the workbook and explanation. If a formula has been replaced by a typed answer, ask for the editable calculation.

For an optional live-rate extension, use a separate session only after an authorized official-source connection is available. Replace the sample values with verified observations and provenance; do not relabel this snapshot as a connector result.

## Sources

- [Original Cowork lab collection](https://vibehub.microsoft.com/app/elpie-copilotlabs) — reference collection; access may require sign-in.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started) — access and readiness.
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork) — attaching workbooks and downloading generated files.
- [Copilot Cowork overview](https://learn.microsoft.com/en-us/copilot/cowork/) — available task and document capabilities; it does not provision financial connectors.

## Result and value

Your bridge shows budget GBP 180000 at 0.90 = EUR 200000, actual GBP 171000 at 0.85 = EUR 201176.47, operating effect EUR -10000, and FX effect EUR +11176.47. The UK bank book balance is GBP 253250: at 0.84 it is EUR 301488.10; at the alternative 0.88 it is EUR 287784.09, a EUR -13704.00 change using unrounded calculations. You can now distinguish a translation benefit from stronger operations and make the valuation basis explicit.
