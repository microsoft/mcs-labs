---
title: "Check and recharge supplier purchase orders"
description: "Compare fictional purchase orders with contracts, prepare follow-ups, and calculate an approval-ready recharge proposal."
module: cowork-activation
order: 402
duration: 30
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Check and recharge supplier purchase orders

## Goal

Build a finance control package that separates invoice-ready purchase orders from blocked orders, explains the exceptions, and prepares the recharge calculation for approval.

## Lab Details

| Level | Persona | Duration | Purpose |
| --- | --- | --- | --- |
| 200 | Finance operations | 30 minutes | Connect contract checks, exception handling, and a reviewed calculation. |

## Table of Contents

- [Goal](#goal)
- [Lab Details](#lab-details)
- [Before you start](#before-you-start)
- [Demo](#demo)
- [Result and value](#result-and-value)
- [Sources](#sources)

## Before you start

Use an account with a Microsoft 365 Copilot (add-on) license, Cowork enabled, and usage-based Cowork billing enabled. Download and extract the [fictional supplier-order files](assets/lab-files.zip).

Attach `Open_Purchase_Orders.xlsx`, `Supplier_Contracts.docx`, `Acceptance_Register.xlsx`, `FIN-07_Recharging.docx`, and `Recharge_Draft_Template.xlsx`. This file-based demo prepares a proposed SAP entry; it does not connect to SAP or post an invoice. All names, contracts, and amounts are fictional.

## Demo

Open [Microsoft Copilot](https://copilot.cloud.microsoft), select **Cowork**, and start a task. Attach the five files through **Add attachments** > **Upload images and files** and wait for the uploads to finish.

```text
You are helping the fictional Caldova Finance team. Read the five attached source files and follow FIN-07_Recharging.docx.

For each open purchase order, compare the daily rate, cap, expenses, signed acceptance evidence, service date against contract validity, and Chorus reference. Produce a table with PO, supplier, anomaly, and the blocked amount. Classify each complete order as To invoice or To follow up. Do not partially recharge a blocked order.

Prepare one follow-up email draft per owner concerned, explaining the blocking evidence and next action, with a proposed deadline of December 4, 2026 at 12:00 in this scenario. Include a note to copy the fictional finance coordinator on Karim's follow-up; leave all actual recipient fields empty. Do not send anything.

Stop after the controls and drafts. Wait for my review before calculating recharge entries.
```

Inspect the proposed classifications and follow-ups. Ask about an exception or challenge the evidence before proceeding. When you accept the classifications, continue with the approval boundary intact.

```text
Using the classifications I have reviewed, prepare the recharge proposal for To invoice orders in Recharge_Draft_Template.xlsx. Apply the service coefficients in FIN-07_Recharging.docx, retain editable formulas, and give the total recharge excluding VAT.

Mark every row Draft - not posted, and leave the SAP reference empty. Do not open SAP, post an entry, or imply that an invoice exists.

Prepare the CFO status message as unsent text: orders processed, proposed recharge excluding VAT, blocked amount, contracts to watch, and next actions. End with a five-line recap.
```

You can explore how the package changes when missing evidence is supplied. Do not treat a hypothetical repair as evidence that the actual source record has changed.

## Result and value

You have built a reviewed control table, exception drafts, a formula-based recharge proposal, and a CFO status draft. Compare the eligible rows with the contracts: PO-1001 and PO-1004 are ready, giving a proposed recharge of **30,585 EUR excluding VAT**. The other four orders are blocked for **36,100 EUR** in total.

The value is making the boundary between evidence, approval, and posting visible. A correct draft can support an authorized operator; it is not proof of a persisted SAP transaction.

## Sources

- [Microsoft × Adopt AI Cowork Lab: Copilot Platform, exercise 3](https://vibehub.microsoft.com/app/elpie-copilotlabs)
- [Get started with Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started)
- [Review Cowork actions and files](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
