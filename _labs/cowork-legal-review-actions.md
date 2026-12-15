---
title: "Turn contract changes into a legal action plan"
description: "Compare genuine revisions and full contract text, improve the follow-up prompt, then authorize a bounded draft action plan."
module: cowork-activation
order: 407
duration: 35
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Turn contract changes into a legal action plan

## Goal

Turn a fictional contract comparison into a source-linked action plan while keeping prompt preparation separate from permission to execute it.

## Lab Details

- **Role:** Legal reviewer.
- **Duration:** 35 minutes estimated, including comparison, prompt refinement and draft-plan generation.
- **Output:** A redline review, a reusable execution prompt and a local draft legal action plan.
- **Scenario:** Matter JUR-CTR-2026-041; Caldova France SAS and Fabrikam Industries SA.
- **Source adaptation:** The source starts with a Word redline summary, transfers it to Cowork, then improves the follow-up prompt. This standalone route attaches the same drafts and a seeded preparation note directly to Cowork; it does not pretend a transfer occurred or that a custom legal plugin is installed.

## Prerequisites and files

Use an account with the Microsoft 365 Copilot (add-on) license, Cowork access and the required Cowork usage-based billing enabled. You need a viewer for downloaded draft documents.

Download and extract [the lab files](assets/lab-files.zip). The pack contains contract v4 and v5, the offer, purchasing terms, Annexes 1/3/5/6, internal playbook, review procedures, `Initial_Review_Context.md` and `improve-legal-prompt.md`. Annex 9 is intentionally absent. The v5 Word file contains genuine unaccepted insertions/deletions and at least one ordinary-text change; it has no reviewer comments.

## Demo

### Review the proposed changes

Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle and start a task. Select **Add attachments** > **Upload images and files**, attach the extracted inputs, and wait for uploads to finish. Send this prompt.

```text
Review fictional matter JUR-CTR-2026-041 using Contract_v4_2026-11-03.docx, Contract_v5_2026-11-24.docx, the supporting bundle and Initial_Review_Context.md. The seed note replaces an earlier preparation/transfer step and is incomplete, not an authoritative finding. Keep its useful context, but verify every observation against the documents.
Summarize genuine tracked deletions/insertions in the v5 counterproposal, identifying the clause, old wording, proposed wording, operational impact, which party benefits and uncertainty. Treat insertions as unaccepted proposals; do not accept changes. There are no reviewer comments to summarize. If you cannot inspect revision markup, disclose that and distinguish a full-text comparison from a verified redline review.
Compare the complete v4 and v5 text as well, including paragraphs without tracking. Identify any material untracked change with both source clauses; do not assume the markup covers the whole negotiation. Use supporting annexes/offer/purchasing terms to identify missing evidence and contradictions, including Annex 9 and retention.
Apply the internal playbook categories Compliant, Negotiable deviation and Mandatory deviation only as fictional negotiation positions, with section 4 escalation. Return a detailed source-linked review and a separate “Suggested next actions” summary of no more than ten lines, ordered by decision urgency. Do not edit contracts, create business records, send anything, make legal conclusions or carry out the next actions yet.
```

Open the review and compare article 15.2 in both source drafts: a markup-only summary should not hide a changed reporting deadline. Confirm the summary does not describe the proposed liability cap as an accepted term.

### Improve the execution prompt without running it

Keep the same Cowork task so the review and supporting documents remain available. Send the next prompt.

```text
Follow the attached improve-legal-prompt.md procedure to turn your “Suggested next actions” into one stronger copyable English execution prompt. Preserve matter JUR-CTR-2026-041, the preparation context, verified v4/v5 findings and all unresolved issues. Do not invoke a custom installed skill or discard the prior review.
Specify the exact source files, clause-level evidence, playbook escalation, proposed-versus-accepted distinction, local draft output format, one action/owner per row, dependencies, decision due rules and missing evidence. Require source-supported dates or explicit assumptions, not invented deadlines. Keep a review-only boundary: no contract edits, accepted revisions, notifications, publishing or live records.
Explain briefly what you improved, then present the proposed prompt separately. Do not execute it or begin the action plan until I explicitly direct you to do so.
```

Read the proposed prompt. Keep any unresolved issue as a decision or evidence request; do not let an improved prompt quietly authorize a customer commitment. If it is too broad, ask Cowork to revise the prompt only before proceeding.

### Authorize the draft plan

Send this prompt only when the proposed execution prompt matches the review-only scope. Sending it is your explicit direction to create the local draft, not permission for external action.

```text
Execute the execution prompt you just proposed, but only to create a downloadable local draft legal action plan for human review. Keep the existing source documents unchanged. If any part of that proposed prompt conflicts with this boundary, omit that action and list it as not authorized.
Use one action and accountable owner per row, source filename/clause, proposed-versus-accepted status, dependency, decision needed, relative due rule or source-supported date, playbook category, escalation route and evidence still missing. Preserve the missing Annex 9, retention conflicts and untracked-change finding. Do not invent approvals, reviewer comments, calendar events or actual termination/incident dates. Do not send, publish, accept revisions, edit contracts or create real records. Summarize what remains for counsel to decide.
```

## Result and value

You have a traceable review and a local action plan whose execution scope you explicitly controlled. Open the plan and follow one action back to an actual v4/v5 difference, including an untracked change. Prompt improvement shaped the work; it did not itself approve negotiations, resolve missing evidence or grant permission to act in another system.

## Sources

- [Original Cowork lab scenarios](https://vibehub.microsoft.com/app/elpie-copilotlabs) — redline summary, context transfer and prompt-improvement sequence.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started).
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork).
- The attached contract bundle, seed note and procedures — fictional inputs, not legal advice or a real transferred review.
