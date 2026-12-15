---
title: "Build an annual review preparation course"
description: "Use Cowork and an approved fictional HR guide to build an offline, role-aware annual review course."
module: cowork-activation
order: 403
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user", "developer"]
unlisted: true
search: false
sitemap: false
---

# Build an annual review preparation course

## Goal

Turn Caldova's fictional approved review guide into an accessible local course that helps employees and managers prepare without inventing policy.

## Lab Details

- **Role:** HR learning designer.
- **Duration:** 45 minutes estimated, including generation and checking; the announcement is optional.
- **Output:** An offline HTML course, a quick-preparation view and optional unsent announcement drafts.
- **Source adaptation:** The source scenario's French guide and “Mon entretien 2027” course become English fictional inputs and “My Review 2027.” The result is a downloadable HTML file, not a deployed app or a connected HR service.
- **Data boundary:** The supplied guide is the only approved policy source. All people, jobs and internal rules are fictional; no employment-law advice is provided.

## Prerequisites and files

Use an account with the Microsoft 365 Copilot (add-on) license, Cowork access and the required Cowork usage-based billing enabled. You need a browser that can open a downloaded HTML file. This file-based route does not require the managed App skill or Frontier access.

Download and extract [the lab files](assets/lab-files.zip). The pack contains `Annual_Review_Guide_2027.docx` and `course-build-brief.md`; the DOCX contains the policy, dates, 18 jobs, skills, cases and appendices used below.

## Demo

### Build the course from one approved guide

Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle. Start a task, select **Add attachments** > **Upload images and files**, attach both extracted files, and wait for their uploads to finish. Paste this prompt into the message box.

```text
Build “My Review 2027,” an English interactive preparation course for fictional Caldova employees and managers, using Annual_Review_Guide_2027.docx as the ONLY approved policy authority. Follow course-build-brief.md for delivery constraints, not as a second policy source.
Create one self-contained downloadable HTML file that opens offline on mobile and desktop, with inline code, no external libraries, fonts, network calls or analytics. Use Segoe UI and the Caldova palette #12122E, #1B1F5E, #2F5BEA and #7C3AED with accessible contrast, semantic headings, visible keyboard focus and labeled controls. Do not use a managed App skill, deploy, publish or access any HR system.
Begin with a home screen offering employee/manager profile, the guide's 18 jobs grouped by family, and optional situations: days-based contract, return from leave, midcareer and approaching 60. Do not collect names, health details or real employee data. These selections personalize explanations, never ratings or employment decisions. Display that the campaign opens 11 January 2027.
Include eight modules in this order: (1) purpose, five goals and Parts A/B; (2) the complete 26 November 2026–2 July 2027 calendar and downloadable all-day ICS reminders with no attendees or automatic calendar writes; (3) the four SOIN values; (4) the 1–4 scale, not-observed option, six core skills, five role-skill dimensions and four management skills; (5) SMART objectives using the guide's examples; (6) the seven-step conversation and six fictional cases; (7) Part B reflection, CPF and career advice within the guide's limits; (8) responsible AI do/don't guidance. Give managers the SBI, bias and difficult-situation material without hiding employee content.
Include the twelve preparation questions, FAQ and glossary. You may add short practice quizzes inside the course, but explain answers from the guide and cite its section beside each substantive rule. Do not turn a fictional policy into French law or promise CPF funding, promotion, pay or retirement outcomes. Say “Not covered by the guide—ask the People team” where information is missing; invent no portal or contact link.
Produce the HTML and a brief source-coverage table mapping all eight modules and appendices to guide sections. Keep all outputs local/drafts; do not send invitations or messages.
```

Download and open the HTML locally. Try employee and manager profiles, a job in each family, a situation and an ICS download. Use the keyboard to reach the profile controls and return home. Compare the opening date, rating labels and one case with the DOCX; ask Cowork to correct a mismatch in the same task.

### Add a two-minute preparation view

Keep the same task and send the next prompt.

```text
Add a “2 minutes before the review” entry to the existing local HTML course. Use exactly the guide's eight-item checklist and three preparation questions from Appendix D, with links back to the relevant modules. Make it readable on a phone and reachable by keyboard from every module. Do not add policy, save personal responses to a server, change the campaign dates or remove any existing content. Return a replacement self-contained HTML file and identify the sections you changed.
```

Download the replacement and open the quick view. Count the eight items and three questions against Appendix D; check that a return link still reaches the course home.

### Draft a campaign announcement (optional)

Use this final prompt only after the course is ready.

```text
Draft a manager announcement for “My Review 2027” based only on the approved guide and the course we created. Provide a plain-text email of at most ten lines, an accessible HTML email version and a short Teams message. Include these three dates with their meaning: 11 January 2027 campaign opening; 26 February 2027 Part A completion; 30 April 2027 Part B completion. Refer to the course as a local draft file pending HR approval; do not invent a hosted link. Keep fictional policy distinct from legal requirements. Save drafts only: do not send, schedule, publish or upload anything.
```

## Result and value

You have a local course whose coverage can be traced to one approved guide, plus a short preparation view. Open the final HTML offline and compare a manager explanation and an employee case with the source: the useful result is preparation grounded in policy, not an AI-generated policy or automated assessment. Any announcement remains an unsent draft.

## Sources

- [Original Cowork lab scenarios](https://vibehub.microsoft.com/app/elpie-copilotlabs) — scenario sequence adapted into English fictional files.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started) — entry, attachments and file downloads.
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork) — working with tasks and generated outputs.
- `Annual_Review_Guide_2027.docx` in the pack — fictional policy authority for this exercise, not employment law.
