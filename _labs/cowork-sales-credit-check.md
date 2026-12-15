---
title: "Check customer credit before a sales commitment"
description: "Apply a fictional credit policy to a reconciled forecast and prepare requests without confusing drafts with filed records."
module: cowork-activation
order: 410
duration: 30
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Check customer credit before a sales commitment

## Goal

Extend a sales forecast with a credit review, showing which commitments need approval and what request would be required before proceeding.

## Lab Details

| Level | Persona | Duration | Purpose |
| --- | --- | --- | --- |
| 200 | Sales and credit operations | 30 minutes | Turn policy into traceable approval proposals. |

## Table of Contents

- [Goal](#goal)
- [Lab Details](#lab-details)
- [Before you start](#before-you-start)
- [Demo](#demo)
- [Result and value](#result-and-value)
- [Sources](#sources)

## Before you start

Use an account with a Microsoft 365 Copilot (add-on) license, Cowork enabled, and usage-based Cowork billing enabled. Download and extract the [fictional credit-review files](assets/lab-files.zip).

Use your workbook from the pipeline review, or the supplied `Pipeline_Review_Starter.xlsx`. Also use `Credit_Snapshot.xlsx`, `Credit_Policy.md`, and `Pipeline_Review_Procedure.md`.

The reference demonstration uses a Finance portal. This version uses exported fictional records and prepares drafts; it does not file requests or receive real reference numbers. A live portal extension requires a separately approved system and connection.

## Demo

Open [Microsoft Copilot](https://copilot.cloud.microsoft), select **Cowork**, and start a task, or continue your pipeline-review task. Attach the four inputs through **Add attachments** > **Upload images and files** and wait for the uploads to finish.

```text
Continue phase 2 of the fictional Caldova pipeline review using Pipeline_Review_Procedure.md.

Apply Credit_Policy.md to the reconciled scope and Q4 eligibility in my review workbook, using Credit_Snapshot.xlsx for limits, outstanding balances, overdue amounts, and maximum delay.

Add a Credit sheet showing each customer, the source figures, the rule triggered, request type, and reference. Prepare at most one draft request per customer and request type, checking the Existing requests sheet first.

These are snapshots, not a Finance portal. Do not open a business portal or file a request. Label required request references Not filed - draft only. Do not create a reference number. Leave excluded 2027 deals outside the Q4 approval calculation.

Retain the source references and explain any uncertainty. Do not change a CRM or send anything.
```

Ask Cowork to explain a policy decision, compare two customers, or show what would change under a hypothetical credit limit. Keep hypothetical values separate from the source snapshot.

## Result and value

You have built a policy-based credit review and approval proposals. Inspect the result: Solace needs a payment waiver for the overdue age; Veyra needs a limit increase for the expanded scope. An overdue balance already included in outstanding must not be added twice.

The value is identifying the approval needed before making a commitment. The draft references must remain **Not filed**; only a real system response could prove that a request exists.

## Sources

- [Microsoft × Adopt AI Cowork Lab: Sales, exercise 4](https://vibehub.microsoft.com/app/elpie-copilotlabs)
- [Get started with Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started)
- [Use Cowork and review actions](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
