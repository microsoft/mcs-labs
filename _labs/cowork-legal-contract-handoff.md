---
title: "Prepare a contract handoff for sales"
description: "Turn a fictional contract bundle into a source-linked report, obligations register and concise sales handoff."
module: cowork-activation
order: 406
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Prepare a contract handoff for sales

## Goal

Prepare a draft sales handoff that preserves the actual clauses, amounts, deadlines and unresolved legal decisions in a fictional negotiation.

## Lab Details

- **Role:** In-house legal operations partner.
- **Duration:** 45 minutes estimated, including three output generations and source comparison.
- **Output:** A Word related-contracts report, an Excel obligations register and a presentation of at most seven slides.
- **Scenario:** Matter JUR-CTR-2026-041, Caldova France SAS and Fabrikam Industries SA; supplier v4 dated 3 November 2026 and customer counterproposal v5 dated 24 November 2026.
- **Source adaptation:** Three attached Markdown procedures replace named source skills. They are instructions to follow, not installed plugins. Every output is a local review draft, not legal advice or authorization to accept terms.

## Prerequisites and files

Use an account with the Microsoft 365 Copilot (add-on) license, Cowork access and the required Cowork usage-based billing enabled. Have a local viewer for Word, Excel and PowerPoint outputs.

Download and extract [the lab files](assets/lab-files.zip). Attach both contract versions, `Signed_Offer_2026-10-02.docx`, `Customer_Purchasing_Terms.docx`, Annexes 1/3/5/6, `Internal_Contract_Playbook.docx` and the three procedure `.md` files. Annex 9 is deliberately missing. The internal playbook is not a contract; the fictional signed offer has an assumed signature status, not a real signature image.

## Demo

### Analyze the related contracts

Open [Microsoft Copilot](https://copilot.cloud.microsoft), select **Cowork** in the top toggle, and start a task. Select **Add attachments** > **Upload images and files**, attach the extracted inputs named above, and wait for uploads to finish. Send this prompt.

```text
Prepare a draft related-contracts report for fictional matter JUR-CTR-2026-041, Caldova France SAS / Fabrikam Industries SA. Follow the attached analyze-related-contracts.md procedure; it is a supplied procedure, not an installed skill. Read all supplied documents. Use the internal playbook only as negotiation guidance, never as an incorporated contract.
Inventory the 3 November 2026 supplier v4, the 24 November 2026 customer v5, the assumed-signed 2 October offer, customer purchasing terms and Annexes 1, 3, 5 and 6. Record Annex 9 as referenced but not provided, not as reviewed. Analyze proposed supersession under 30.1 and precedence/incorporation under 2.2, 2.3 and 30.5; identify which offer assumptions change and which purchasing terms are actually incorporated.
Read genuine Word deletions and insertions without accepting them. Label v5 inserted text an unaccepted proposal. Compare full v4/v5 text as well as markup so untracked changes are not missed; do not invent reviewer comments. If revision markup is inaccessible, disclose that and use full-text comparison without claiming a tracked-changes review.
Identify body/annex conflicts, especially retention under 10.3, Annex 1 and Annex 6. Separate contractual text, interpretation, missing evidence and decisions for counsel; do not silently resolve conflicts from precedence alone.
Produce a downloadable Word report with a source filename and clause beside every material finding, changed commercial assumptions and a short unresolved-decisions register. Classify issues against the fictional playbook as Compliant, Negotiable deviation or Mandatory deviation, with section 4 escalation owners. Do not issue an overall compliance opinion, edit the contracts, accept revisions, send anything or create business records.
```

Open the report. Check that it distinguishes the missing Annex 9 from the supplied annexes and does not apply the customer's standard 60-day payment term without considering article 30.5.

### Extract obligations and deadlines

Keep the same task and send the next prompt.

```text
Using the same source bundle and our related-contracts findings, follow extract-obligations-and-deadlines.md and create a downloadable Excel obligations/deadlines register. Use one action per responsible party per row, separating supplier duties from customer duties. Include source filename/clause, version, proposed/accepted status, action, party, operational owner, trigger, relative deadline, supported absolute date, amount, uncertainty, playbook category, escalation and a “Changed by v5” column.
Cover liability 18.2/18.3, credits 8.3/Annex 3, reporting 15.2, notice/switching/export/refunds 22.1–22.4, vigilance 7.5/Annex 1, processing 12.1/Annex 6, onboarding and quarterly billing under 1.1/Annex 5. Treat liability as a risk/decision, not a scheduled payment. Identify v5 changes even where ordinary text has no revision markup.
Keep EUR 120,000 annual fees, EUR 12,000 onboarding, EUR 30,000 quarterly invoices and credit calculations on the EUR 10,000 monthly equivalent distinct. Preserve calendar-day versus business-day rules. Do not invent a holiday calendar or an actual incident/termination event. If using the playbook's hypothetical January reporting or 1 March notice/31 March termination example, label the assumption and retain the original trigger beside the date.
Include a top-eight deadlines sheet with a transparent impact/proximity rationale and links or row IDs into the full register. Include the missing Annex 9 and unresolved retention decision as blockers, not fabricated obligations. Do not change source contracts or send reminders; all outputs are drafts for human review.
```

Open the workbook and compare a v4/v5 exit obligation with the contracts. Check that a 5% service credit is EUR 500 on the monthly equivalent, not EUR 6,000 on annual fees, and that **Changed by v5** does not imply acceptance.

### Explain the handoff to Sales

Send the final prompt.

```text
Follow explain-legal-concepts.md and turn our source-checked report/register into a downloadable PowerPoint handoff of no more than seven slides for fictional Sales and Delivery reviewers. Keep matter JUR-CTR-2026-041, party names, amounts, deadlines and clause numbers accurate.
Cover the document hierarchy and missing Annex 9; cap and exceptions 18.2/18.3; credits 8.3/Annex 3; notice, free switching days, export and refund consequences 22.1–22.4; vigilance 7.5/Annex 1; processing 12.1/Annex 6 and the retention conflict; then top-eight deadlines and open decisions. Combine topics where needed to stay within seven slides.
Use the playbook labels Compliant, Negotiable deviation and Mandatory deviation with section 4 escalation, distinguishing a company negotiation position from a legal conclusion. Explain practical consequences without changing figures or implying v5 is signed. Cite filenames/clauses on slides or speaker notes and identify unresolved evidence. End with what human reviewers must decide before any customer commitment. Keep it a local draft; do not publish, send, accept or edit the contract.
```

## Result and value

You have three draft artifacts that connect commercial consequences to exact source clauses. Open the deck and trace one liability statement and one deadline back through the register to v5. The value is a usable handoff with visible uncertainty, not automated contract acceptance; missing Annex 9, proposed revisions and retention decisions remain open for counsel.

## Sources

- [Original Cowork lab scenarios](https://vibehub.microsoft.com/app/elpie-copilotlabs) — related-contracts, obligations and sales-explanation sequence.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started).
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork).
- Contract bundle and internal playbook in the pack — authored legal fiction, not a real agreement or legal advice.
