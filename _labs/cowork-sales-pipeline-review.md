---
title: "Reconcile a sales pipeline with customer commitments"
description: "Build a sourced forecast workbook by comparing six fictional CRM opportunities with customer review minutes."
module: cowork-activation
order: 409
duration: 30
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Reconcile a sales pipeline with customer commitments

## Goal

Build a Q4 forecast that reflects what customers actually committed to, while keeping the original CRM values and the evidence behind every adjustment.

## Lab Details

| Level | Persona | Duration | Purpose |
| --- | --- | --- | --- |
| 200 | Sales operations and sales leaders | 30 minutes | Reconcile a pipeline without silently changing the CRM. |

## Table of Contents

- [Goal](#goal)
- [Lab Details](#lab-details)
- [Before you start](#before-you-start)
- [Demo](#demo)
- [Result and value](#result-and-value)
- [Sources](#sources)

## Before you start

Use an account with a Microsoft 365 Copilot (add-on) license, Cowork enabled, and usage-based Cowork billing enabled. Download and extract the [fictional pipeline-review files](assets/lab-files.zip).

Use `CRM_Opportunities.xlsx`, `Pipeline_Review_Procedure.md`, and all six Word documents in `Business_Reviews`. The pack also contains credit materials for later work; they are not needed in this phase.

The November 2026 CRM export and customer minutes are fictional snapshots, not a Dynamics 365 or SharePoint connection. The attached procedure replaces the reference demo's custom pipeline-review skill. This lab includes the customer evidence gathered in the source track's preceding Copilot Chat exercise, so you can start here.

## Demo

Open [Microsoft Copilot](https://copilot.cloud.microsoft), select **Cowork**, and start a task. Attach the workbook, the procedure, and the six review documents using **Add attachments** > **Upload images and files**. Wait for the uploads to finish.

```text
Follow Pipeline_Review_Procedure.md to prepare Caldova's Q4 forecast review, phase 1: the gaps and the forecast.

Read MS-001 through MS-006 in CRM_Opportunities.xlsx and the six attached business review minutes. Use the fixed November 2026 scenario, not today's pipeline. Keep the other sixty opportunities unchanged.

Create Pipeline_Review_Caldova.xlsx with Gaps, Forecast, and Outside CRM sheets. Preserve CRM amount, probability, and close date alongside the customer evidence. Use editable formulas and a chart to compare CRM weighted value with reconciled Q4 value. List 2027 projects outside Q4, without creating opportunities. Do not add a Credit sheet yet.

Cite the source document and record behind each adjustment. State the procedure's control totals and whether your workbook meets them. Do not modify a CRM and do not send anything.
```

Explore any disagreement between the CRM and the minutes. You can ask Cowork to show the calculation behind one forecast, distinguish an intention from a commitment, or change the workbook's presentation without changing the evidence.

## Result and value

You have built a forecast workbook that explains its adjustments. Open the formulas and source references: the six reviewed CRM opportunities have a weighted value of **6,373,500 USD**, while their reconciled Q4 contribution is **3,458,500 USD**. The unchanged remainder is **23,584,200 USD**, giving a reconciled total of **27,042,700 USD**.

The value is an explainable forecast, not an automatically corrected CRM. It exposes stale dates, scope changes, and 2027 work before leadership makes a decision.

## Sources

- [Microsoft × Adopt AI Cowork Lab: Sales, exercise 3](https://vibehub.microsoft.com/app/elpie-copilotlabs)
- [Get started with Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started)
- [Use Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
