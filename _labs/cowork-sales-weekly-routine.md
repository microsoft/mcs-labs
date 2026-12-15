---
title: "Prepare a repeatable weekly sales review"
description: "Turn a reviewed sales task into a reusable routine specification, with a separate activation decision."
module: cowork-activation
order: 412
duration: 30
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Prepare a repeatable weekly sales review

## Goal

Build a repeatable Monday sales-review specification that makes its sources, timing, outputs, and approval boundary explicit before anyone activates it.

## Lab Details

| Level | Persona | Duration | Purpose |
| --- | --- | --- | --- |
| 200 | Sales operations and champions | 30 minutes | Move from a successful task to an owned, reviewable routine. |

## Table of Contents

- [Goal](#goal)
- [Lab Details](#lab-details)
- [Before you start](#before-you-start)
- [Demo](#demo)
- [Result and value](#result-and-value)
- [Sources](#sources)

## Before you start

Use an account with a Microsoft 365 Copilot (add-on) license, Cowork enabled, and usage-based Cowork billing enabled. Download and extract the [fictional routine-design files](assets/lab-files.zip).

Use your reviewed forecast or `Pipeline_Review_Starter.xlsx`, together with `Pipeline_Review_Procedure.md` and `Routine_Brief.md`. The reference exercise creates a schedule; this self-contained version first prepares its specification. It does not activate a recurring job against static training files.

## Demo

Open [Microsoft Copilot](https://copilot.cloud.microsoft), select **Cowork**, and start a task, or continue your reviewed sales task. Attach the three inputs through **Add attachments** > **Upload images and files** and wait for the uploads to finish.

```text
Turn the fictional Caldova pipeline review into a reusable weekly routine proposal. Follow Pipeline_Review_Procedure.md and Routine_Brief.md.

Write the task instructions for every Monday at 08:00 Europe/Paris, with a review document and an unsent summary email draft as outputs. Specify the input sources, owner, control totals, exception handling, and what must never be changed or sent automatically.

The attached records are fixed November 2026 snapshots. Label them as training data and explain what must be replaced with approved current sources before activation.

Do not create, enable, or run a scheduled task. Give me the reusable task instructions and a separate activation checklist, including how I would find, review, and delete an actual schedule in Cowork.
```

Refine the proposal for a real working pattern: ask what should happen when a source is stale, a control total fails, or the owner is absent. Keep a draft specification distinct from a running automation.

If you later activate a routine in your own environment, review the actual sources, permissions, time zone, billing, and outputs first. Explicitly request schedule creation only after that review, and inspect the resulting schedule in **Automations**. Delete an actual training schedule there when no longer needed; this demo has not created one.

## Result and value

You have built reusable review instructions and an activation checklist. Check that the time zone, owner, dated inputs, draft-only outputs, failure behavior, and deletion path are explicit.

The value is a routine someone can safely own and maintain, not an unsupported claim that work will now happen automatically. A written specification is not an active schedule.

## Sources

- [Microsoft × Adopt AI Cowork Lab: Sales, exercise 6](https://vibehub.microsoft.com/app/elpie-copilotlabs)
- [Get started with Cowork and find Automations](https://learn.microsoft.com/en-us/copilot/cowork/get-started)
- [Use Cowork and manage tasks](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
