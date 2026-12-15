---
title: "Prepare a sales rep's week"
description: "Cross-check customer commitments, a CRM snapshot, and a product roadmap to prepare a prioritized sales week."
module: cowork-activation
order: 400
duration: 30
difficulty: 100
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Prepare a sales rep's week

## Goal

Build a weekly sales brief that connects customer commitments with opportunity deadlines and roadmap changes. Finish with a short, sourced list of actions rather than three separate summaries.

## Lab Details

| Level | Persona | Duration | Purpose |
| --- | --- | --- | --- |
| 100 | Sales representative | 30 minutes | Prepare a useful week from conflicting business evidence. |

## Table of Contents

- [Goal](#goal)
- [Lab Details](#lab-details)
- [Before you start](#before-you-start)
- [Demo](#demo)
- [Result and value](#result-and-value)
- [Sources](#sources)

## Before you start

Use an account with a Microsoft 365 Copilot (add-on) license, Cowork enabled, and usage-based Cowork billing enabled.

Download and extract the [fictional sales-week files](assets/lab-files.zip). The pack contains `Salesforce_Weekly_Snapshot.xlsx`, `Jira_Roadmap_Snapshot.xlsx`, `Client_Commitments.docx`, and `Weekly_Preparation_Procedure.md`.

These are dated training exports, not live Salesforce, Jira, or SharePoint connections. The procedure replaces the reference demo's custom weekly-preparation skill; attaching it does not install a skill.

## Demo

Open [Microsoft Copilot](https://copilot.cloud.microsoft), select **Cowork**, and start a task. Select **Add attachments**, then **Upload images and files**, and attach the four extracted files. Wait for the uploads to finish.

Use this starting prompt, then steer the discussion toward the customers and decisions that matter to you.

```text
Follow Weekly_Preparation_Procedure.md to prepare my sales week for the fictional Caldova team, using the November 27, 2026 source snapshots.

Cross-check Salesforce_Weekly_Snapshot.xlsx, Jira_Roadmap_Snapshot.xlsx, and Client_Commitments.docx. Identify customer commitments, open opportunity risks, deadlines, and roadmap changes that could affect a sale.

Produce a concise weekly brief, ranked by urgency and commercial impact. For each priority, include the next action, its owner, its deadline, and the source file and record ID. Distinguish a confirmed customer commitment from a planned product release. Keep contradictions visible.

Use only the supplied files. Do not modify a CRM, Jira, or any other business system. Do not send anything.
```

Inspect the brief against the attached files. You can ask Cowork to change its prioritization, focus on one account, or produce a different format. Keep the evidence attached to the recommendations as you refine them.

## Result and value

You have built a sourced weekly sales brief. Check that the Redwood proposal accounts for the delayed integration, that Veyra's credit condition stays visible, and that Solace's unapproved phase 2 is not treated as a committed order.

The useful result is a decision-ready plan that connects commercial urgency with delivery constraints. Repeating the method with approved current sources could make it a working habit; these fixed snapshots do not provide a live weekly service.

## Sources

- [Microsoft × Adopt AI Cowork Lab: Copilot Platform, exercise 1](https://vibehub.microsoft.com/app/elpie-copilotlabs)
- [Get started with Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started)
- [Attach files and review Cowork work](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
