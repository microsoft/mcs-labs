---
title: "Check four bank reconciliations"
description: "Check four fictional October bank reconciliations against statements and trial balances, then explain an Arles exception without clearing it."
module: cowork-activation
order: 414
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user", "developer"]
unlisted: true
search: false
sitemap: false
---

# Check four bank reconciliations

## Goal

Build a four-account reconciliation review with four distinct controls, traceable exceptions, and unsent follow-up drafts.

## Lab Details

| Detail | Value |
|---|---|
| Duration | 45 minutes, estimated including generation and review |
| Role | Financial controller |
| Product | Microsoft Copilot Cowork |
| Output | XLSX Reconciliations sheet and accountant draft files |
| Scenario | Caldova bank close, 1–31 October 2026 |

### Prerequisites and files

- Use a Microsoft 365 Copilot (add-on) license with Cowork enabled and usage-based/Cowork billing enabled.
- Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle.
- Download and extract the [bank reconciliation document pack](assets/lab-files.zip?raw=true).
- Keep Excel or an XLSX viewer available to inspect balances and formulas.

Use your variance workbook from the preceding lab or the supplied `Caldova_Budget_vs_Actual_2026-10.xlsx` with Data, UK (GBP), Assumptions and seeded Comments. The starter is a reference example, not a guaranteed copy of your previous result.

The pack includes `Bank_Control_Convention.docx`, `Accountant_Directory.xlsx`, `Finance_Model_Export.xlsx`, and `Arles_Reconciliation_Context.docx`. Each `PB/<company>/2026/10/` folder contains four uniquely prefixed files: `<company>_RAPPRO.xlsx`, `<company>_DIAG.xlsx`, `<company>_STATEMENT.xlsx`, and `<company>_GL_Trial_Balance.xlsx`. Companies are 1010 (head office), 1020 (Lyon), 1030 (Arles CCP), and 1040 (UK Barclays 51270120). The `2026/09` files are prior-month decoys, not October evidence.

All files are fictional offline snapshots. The DOCX records are authored email and meeting context, not live messages. Do not open SAP or claim a SharePoint, Teams, or Fabric connection; the supplied trial balances are the GL reference.

## Demo

### Check the four accounts

Select **Add attachments**, then **Upload images and files**. Attach the workbook, convention DOCX, accountant directory, model export, and the 16 files under the four `2026/10` folders. Wait for the uploads to finish. Leave the September decoys and Arles context out of the first request.

```text
Review all four Caldova bank reconciliations for October 2026 using only the attached local files. Use PB 1010, 1020, 1030 and 1040, and only the 2026/10 folders. The prefixed RAPPRO, DIAG, STATEMENT and GL_Trial_Balance filenames identify each PB; their sheets also identify the account. Exclude all September decoys. NEVER open SAP or query another system.

Apply the signed-balance convention in Bank_Control_Convention.docx. For each account perform four independent checks:
1. Compare both RAPPRO Summary and DIAG Summary bank balances with STATEMENT Statement closing balance, and confirm all source periods cover 1–31 October inclusive. A date-coverage failure remains KO even if an internal calculation agrees.
2. Compare both report book balances with the final October GL_Trial_Balance TrialBalance closing balance in the same currency.
3. Group RAPPRO Items by Book/Bank side and Receipt/Payment type; compare both counts and positive totals with DIAG Counts, including zero categories.
4. Compute report bank plus Book receipts minus Book payments plus Bank payments minus Bank receipts. Compare with DIAG theoretical book balance to the cent or penny. Use the integer cents/pence columns to avoid rounding ambiguity.

Add Reconciliations to Caldova_Budget_vs_Actual_2026-10.xlsx, preserving the existing sheets. Include PB, account, currency, report bank and book balances, GL balance, four separate OK/KO checks, overall status, reason, signed variance and accountant. Overall OK requires all four checks OK. Cite source file and sheet for each exception. Use report bank minus statement for a bank mismatch, otherwise report book minus GL for a book mismatch. Do not mix GBP and EUR totals or hide an exception by netting it with another.

Use ReconciliationHistory in Finance_Model_Export.xlsx to add six months of status and oldest-item history, May–October 2026, without replacing the current-period controls with history. Draft a separate follow-up Markdown file for each KO account using Accountant_Directory.xlsx. Request evidence or correction; do not post journals, send messages or mark explained differences as resolved. Return the updated workbook and drafts.
```

### Explain the Arles difference

Attach `Arles_Reconciliation_Context.docx` and continue after the initial review.

```text
Investigate the Arles CCP book-to-GL mismatch using the authored email "Arles CCP late journal" and meeting note "Arles reconciliation refresh" in Arles_Reconciliation_Context.docx. Identify the journal, amount, posting timing and author. Update the Reconciliations reason with those citations, distinguishing an explained difference from a corrected and signed reconciliation. Keep the four check results defensible against the original October files. Revise the Arles draft to request the refreshed signed reconciliation by the date in the note; do not request a duplicate journal or send the message. Return the revised workbook and draft.
```

Download and open the revised workbook and both drafts. If the outputs are only described, ask Cowork to provide the files.

## Sources

- [Original Cowork lab collection](https://vibehub.microsoft.com/app/elpie-copilotlabs) — reference collection; access may require sign-in.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started) — access and readiness.
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork) — file attachments and generated outputs.
- [Export data from a Power BI visualization](https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-export-data) — exported analysis context; the pack is authored sample data.

## Result and value

Your review distinguishes two OK accounts (head office and UK) from two KO accounts. Lyon fails bank balance/date coverage: EUR 51900 in the reports versus EUR 52000 on the full-month statement. Arles fails book-to-GL: EUR 74800 versus EUR 75300. Item and control checks still pass on both accounts. The late EUR 500 Arles journal explains, but does not clear, the exception. Separate drafts give Jonah Vale and Elise Rowan specific next actions without changing the books.
