---
title: "Prepare a marketing event"
description: "Turn messy event data and lessons learned into a dashboard, a decision deck, and an announcement draft."
module: cowork-activation
order: 401
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Prepare a marketing event

## Goal

Build an executive decision package for a fictional trade show: understand last year's results, compare next year's stand options, and prepare the meeting announcement.

## Lab Details

| Level | Persona | Duration | Purpose |
| --- | --- | --- | --- |
| 200 | Marketing and event teams | 45 minutes | Connect analysis, visual planning, and executive communication. |

## Table of Contents

- [Goal](#goal)
- [Lab Details](#lab-details)
- [Before you start](#before-you-start)
- [Demo](#demo)
- [Result and value](#result-and-value)
- [Sources](#sources)

## Before you start

Use an account with a Microsoft 365 Copilot (add-on) license, Cowork enabled, and usage-based Cowork billing enabled. Download and extract the [fictional marketing-event files](assets/lab-files.zip).

The inputs are `FABRIKA_2025_Raw.xlsx`, `FABRIKA_2025_Lessons.docx`, `FABRIKA_2027_Brief.docx`, and the two files in `Board_Export`. The board export replaces the reference demo's live Miro plugin; it does not provide a Miro connection. The December 8, 2026 committee is part of the fictional scenario.

## Demo

Open [Microsoft Copilot](https://copilot.cloud.microsoft), select **Cowork**, and start a task. Use **Add attachments** > **Upload images and files** to attach the workbook and both Word documents. Wait for the uploads to finish.

Start with the event data.

```text
Clean FABRIKA_2025_Raw.xlsx and keep a record of the cleaning decisions. Identify duplicate lead IDs, inconsistent labels, and missing values; do not silently invent replacements.

Analyze the cleaned data and create a readable, self-contained interactive HTML dashboard with charts of the key figures. Distinguish unique leads, qualified leads, meetings, won business, and estimated pipeline. Do not describe estimated pipeline as realized revenue or return on investment. Use only these fictional source files.
```

Continue in the same task, using the cleaned data and lessons learned.

```text
Prepare about ten PowerPoint slides for the fictional December 8, 2026 executive committee deciding our participation in FABRIKA 2027. Use the cleaned event data, FABRIKA_2025_Lessons.docx, and FABRIKA_2027_Brief.docx.

Cover the 2027 objectives, the 2025 figures, lessons and mistakes to avoid, the proposed budget, the show-day schedule, and the decisions needed. Cite the source of each figure and distinguish assumptions from observed results.

Leave space for a Stand and hall plan section. Do not send or publish anything.
```

Attach `Board_Export/Stand_Options.md` and `Board_Export/Hall_and_Stand.svg`, then continue.

```text
Complete the presentation using the attached fictional board export. Add a Stand and hall plan section comparing options A and B, their costs, the planned demonstrations, the entrance, the accessible aisle, and the emergency exit.

Use the supplied schematic, clearly labelled as a training illustration rather than a venue-approved floor plan. If it cannot be inserted, say so and provide an editable schematic instead; do not claim that a missing picture was added. Keep this export distinct from a live Miro board.
```

Prepare the meeting announcement after you have a deck worth reviewing.

```text
Using the presentation, prepare an email draft to the executive committee explaining the session agenda and the decisions to make. Leave recipient fields empty. Give me the draft text without sending it.
```

Explore different chart choices, challenge a budget assumption, or ask for a different recommendation. Keep the decision package grounded in the supplied evidence.

## Result and value

You have built a connected event-planning package: cleaned data, a dashboard, a presentation, and an announcement draft. Open the outputs and check that duplicate scans do not inflate lead counts, unknown deal value is not replaced with zero, and the stand choice fits the budget discussion.

The value is continuity from evidence to a decision, not simply generating four files. The same source figures should remain consistent across the dashboard, slides, and email.

## Sources

- [Microsoft × Adopt AI Cowork Lab: Copilot Platform, exercise 2](https://vibehub.microsoft.com/app/elpie-copilotlabs)
- [Get started with Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started)
- [Use Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
