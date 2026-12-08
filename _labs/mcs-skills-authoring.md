---
layout: lab
module: instructions-skills-runtime-and-sandbox
title: "Instructions and Skills Authoring"
order: 297
duration: 30
difficulty: 300
lab_type: local
section: intermediate_labs
journeys: ["developer"]
description: "Build and test an RFP Response agent with an existing Skill, inspect its package, and chart source data in the sandbox. Optionally create your own Skill in an agent's Preview chat."

---
# Instructions and Skills Authoring

Build and test an RFP Response agent with an existing Skill, inspect its package, and chart source data in the sandbox. Optionally create your own Skill in an agent's Preview chat.

---


## Lab Details

| Level | Persona | Duration | Purpose |
| ----- | ------- | -------- | ------- |
| 300 | Maker | 30 minutes | Attach, inspect, and test an existing Skill in a Copilot Studio agent, then use sandbox code execution to chart source data. Skill creation is optional extra credit. |

---

## Table of Contents

- [Why This Matters](#why-this-matters)
- [Introduction](#introduction)
- [Core Concepts Overview](#core-concepts-overview)
- [Documentation and Additional Training Links](#documentation-and-additional-training-links)
- [Prerequisites](#prerequisites)
- [Summary of Targets](#summary-of-targets)
- [Use Cases Covered](#use-cases-covered)
- [Instructions by Use Case](#instructions-by-use-case)
  - [Use Case #1: Leveraging Skills in Copilot Studio agents](#use-case-1-leveraging-skills-in-copilot-studio-agents)
- [Conclusions and recommendations](#conclusions-and-recommendations)
- [Extra Credit: Create and test a Skill with Copilot Studio](#extra-credit-create-and-test-a-skill-with-copilot-studio)
- [Extra Credit: Explore the agent harness](#extra-credit-explore-the-agent-harness)

---

## Why This Matters

**Makers and Developers** - Have you written the same long instructions into three different agents, and watched them drift apart?

Think of a Skill as a playbook the orchestrator picks up only when it is relevant:
- **Without Skills**: Every rule lives in one agent's top-level instructions. The prompt grows, unrelated behaviour leaks into every conversation, and nothing is reusable anywhere else
- **With Skills**: "When to use me", "the material I work from", and "the procedure to follow" travel together as one component - loaded on demand, versioned, and portable across surfaces

**Common challenges solved by this lab:**
- "My agent instructions are thousands of words and I am afraid to touch them"
- "The agent loses track of the detailed procedure as its base instructions grow"
- "The agent sounds confident about things the company cannot actually commit to"

**In 30 minutes, build and test one Skill-equipped agent, inspect its playbook, and chart the RFP's evaluation weights. Creating your own Skill is optional extra credit, outside the core timebox.**

---

## Introduction

A Skill packages a named, self-contained playbook: a description that tells the orchestrator when the Skill applies, instructions describing the procedure, and the reference material the work depends on. Instead of cramming every rule into an agent's instructions, you hand the orchestrator something it can load only when a request matches.

**Real-world example:** a proposal team answers RFPs. The rules are stable - match the request to an offering, answer from pre-approved language, never claim a certification the company does not hold. A Skill keeps that procedure and its reference material together, ready for the agent to load when someone attaches an RFP.

Use Case #1 is the complete core lab: build an RFP Response agent with a sample Skill and watch it load. If you have extra time, the [optional Skill-creation exercise](#extra-credit-create-and-test-a-skill-with-copilot-studio) shows how to create a guided project-intake Skill in an agent's **Preview** chat. It uses a separate agent so the procedures do not compete.

---

## Core Concepts Overview

| Concept | Why it matters |
|---------|----------------|
| **Skill** | A named playbook - description, instructions, and bundled reference files - that the orchestrator loads only when a request matches it, keeping base instructions short and behaviour consistent |
| **Skill description** | The text the orchestrator matches a user request against. It is the single most common reason a Skill does or does not fire |
| **Skill generation and testing** | Give an authoring assistant a process and examples, review its generated Skill, then test it in the target agent. Generation is a starting point, not proof that the Skill works |
| **Bundled references and scripts** | The `references/`, `assets/` and `scripts/` folders that travel with `SKILL.md`, so the Skill answers from vetted material and can run its own helpers rather than improvising |
| **Agent sandbox** | Where the agent runs code, analyzes files, and creates outputs such as charts and PDFs. Check which tools and libraries are available. |
| **Skill guidance versus validation** | A Skill guides model behavior but does not guarantee exact question ordering, field validation, or branching. Test the behavior and use deterministic validation when guarantees are required |

---

## Documentation and Additional Training Links

These resources cover agents and Skills powered by the **Microsoft Copilot harness** in Copilot Studio. This harness was previously named the GitHub Copilot harness, and some Microsoft Learn pages still use that name.

**Microsoft Learn: Microsoft Copilot harness and Skills**

* [Microsoft Copilot harness overview](https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview#github-copilot-harness) (the harness was formerly named "GitHub Copilot harness", and Learn still titles this section that way)
* [Skills overview for agents (GitHub Copilot)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview)
* [Add and manage an uploaded skill (GitHub Copilot)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-add-existing)
* [Manage and delete skills in an agent (GitHub Copilot)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-manage)

**CAT blog: The Custom Engine**

* [Agents Have Skills Now - Here's How They Work in Copilot Studio](https://microsoft.github.io/mcscatblog/posts/modern-mcs-agent-skills/)
* [Turn Your Daily Digest Into a Podcast You'll Actually Listen To (a podcast-script Skill in Copilot Studio)](https://microsoft.github.io/mcscatblog/posts/podcast-script-skill/)

---

## Prerequisites

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

- Access to Microsoft Copilot Studio with agents powered by the **Microsoft Copilot** harness (previously named the GitHub Copilot harness), and permission to create agents and add Skills in your environment
- Copilot Credits available in the environment. Agents on the Microsoft Copilot harness use usage-based billing; the core lab's RFP conversation used about 115 credits in our test
- Sandbox code execution with a charting library available, for the chart step in Use Case #1
- An account that can connect to the **Work IQ** tool
- **Optional Skill-creation extra credit only:** a reasoning-capable model, such as **Claude Opus 5.5** if it is offered in your environment, plus file attachments and sandbox ZIP-file generation and download in the agent's **Preview** chat. Model names and availability vary by environment

</details>

You download the sample Skill package, the test RFP and the extra-credit materials in the steps where you use them. No prior Skill-authoring experience is needed.

---

## Summary of Targets

By the end of the core lab you will:

- Attach a Skill to a Copilot Studio agent and watch the orchestrator load it without being told to
- Read a Skill package and explain what its description, references, assets and scripts each do
- Use sandbox code execution to extract the RFP's evaluation weights and create a downloadable chart, checking the result against the source
- Explain why a Skill guides behavior but does not replace deterministic validation or guaranteed branching

**Optional extra credit:** turn a project-intake process into a Skill in a blank agent's Preview, upload the package, add agent instructions, and test the guided conversation.

---

## Use Cases Covered

**Use Case #1 is the only required exercise.** The Skill-creation exercise and other extra-credit sections are optional.

**Suggested 30-minute session:** 5 minutes for orientation, 20 minutes for Use Case #1, and 5 minutes for review and conclusions.

These are planning timeboxes for a prepared tenant, not measured execution guarantees. If you are running this lab in your own tenant, complete the [Prerequisites](#prerequisites) before the session. Allow extra time for connection prompts, model runs, or repairs. Extra-credit exercises are outside the 30-minute duration.

| Route | Use Case | Value added | Timebox |
|-------|----------|-------------|---------|
| Everyone | [Use Case #1: Leveraging Skills in Copilot Studio agents](#use-case-1-leveraging-skills-in-copilot-studio-agents) | Upload, inspect, and test an existing Skill, then chart source data in the sandbox | 20 min |
| Optional extra credit | [Create and test a Skill with Copilot Studio](#extra-credit-create-and-test-a-skill-with-copilot-studio) | Create a guided project-intake Skill in an agent's Preview chat, then upload and test it | 25 min extra |

---

## Instructions by Use Case

---

## Use Case #1: Leveraging Skills in Copilot Studio agents

**Core exercise. Timebox: 20 minutes.** You do not need to publish the agent.

### Step-by-step instructions

#### Create the agent

1. Open [Copilot Studio](https://copilotstudio.microsoft.com/). On **Home**, select the **Agent** card. It creates an agent on the **Microsoft Copilot** harness. The harness was previously named GitHub Copilot, so the card's badge may still read **GitHub Copilot** in some environments, as in the screenshot below.

    ![The Home page cards, with the Agent card carrying its harness badge (captured before the rename, so it reads GitHub Copilot)](images/uc1-home-agent-card.png)

    The agent designer can take up to a minute to open; don't select **Agent** again. It opens on the **Build** tab with a new, unsaved **Draft** agent.

    > [!TIP]
    > You can also start from **Agents**: open the menu next to **New agent** (**More create options**) and choose the **Agent** option for the Microsoft Copilot harness (labelled **Agent, GitHub Copilot** before the rename). A one-time **New name, same harness** bubble may appear there to confirm that the harness formerly named GitHub Copilot is now the Microsoft Copilot harness. Avoid the plain **New agent** button for this lab, because it may not create an agent on the Microsoft Copilot harness. The **Agents** list shows each agent's harness in the **Agent harness** column.

    Select the name field at the top and replace **Untitled Agent** with:

   ```text
   RFP Response Agent
   ```

    ![Name the new agent RFP Response Agent](images/uc1-name-agent.png)

1. Take a moment to look at the **components panel** on the right (the agent configuration rail). This is where every
    component of the agent is attached: **Model**, **Channels**, **Skills**, **Tools**, **Knowledge**,
    **Connected agents**, and **Memory**. A new agent already has the **Work IQ** tool under **Tools**
    and **Search all websites** under **Knowledge**.

    ![The components panel showing Model, Channels, Skills, Tools with Work IQ, Knowledge with Search all websites, Connected agents and Memory](images/uc1-agent-rail.png)

    > [!NOTE]
    > **Skills** sits above Tools and Knowledge. That ordering reflects how the orchestrator works: a Skill is the playbook that decides *when* and *how* the tools and knowledge below it get used.

#### Check the Work IQ tool

1. In the **Tools** section of the rail, select the **Work IQ** chip.

    > [!TIP]
    > If **Work IQ** is not listed, select **+** next to **Tools**, search for `Work IQ`, select the **MCP** tab to narrow the results, then select **Work IQ**.

    The **Edit tool** dialog opens. Under **Sources**, check that **SharePoint**, **OneDrive**, **Outlook mail**, **Teams**, **Calendar**, and **People** are selected. Leave **Business Apps** unselected. Then check **Connection**. **Provided by end user** means there's nothing to set up: each person who chats with the agent uses their own Microsoft 365 account. A green check with the connection name means it's already connected. If you see neither, open the **Connection** list and sign in with the account you are using for this lab.

    ![The Edit tool dialog for Work IQ with Connection set to Provided by end user and six Microsoft 365 sources selected](images/uc1-workiq-connection.png)

    > [!NOTE]
    > Work IQ covers Microsoft 365 operations - mail, calendar, files, chats and more. The connection is created under *your* identity, so the agent acts on the signed-in user's Microsoft 365 data.

1. Select **Done**, or **Cancel** if you didn't change anything. **Work IQ** stays under **Tools** in the rail.

    ![Work IQ attached under the Tools section](images/uc1-workiq-attached.png)

#### Give the agent its instructions

1. Select the **Instructions** box (it shows placeholder text until you type), then copy the entire block below into it. These are agent instructions, not a chat message.

   ```text
   You are the RFP Response Agent for our organization. You help our team write clear, accurate answers to customer RFPs (requests for proposal).

   When you are given an RFP question or document:
   - Find the material we already have: past RFP responses, product documentation, and company policies.
   - Draft the answer in our voice - direct, specific, and free of marketing filler.
   - Keep each answer self-contained so it can be pasted straight into the RFP form.
   - Never invent facts about our products, pricing, security posture, or certifications. If you cannot find a source, say so.

   Ask a clarifying question when the request is ambiguous. Keep answers concise unless the RFP asks for detail.
   ```

    ![The agent instructions describing the RFP Response Agent](images/uc1-instructions.png)

    > [!NOTE]
    > These instructions stay deliberately short. They describe *who the agent is* and the rules that always apply. The detailed "how to handle this kind of request" procedure goes into a **Skill** in the next section - which is exactly the split Skills exist to enable.

#### Add the RFP Response skill

1. Download the skill package:
    [rfp-response.zip](../instructions-skills-authoring/assets/rfp-response.zip?raw=true)

    The package contains a `SKILL.md` plus the reference material it draws on - an answer library,
    offering catalogs, past-performance and pricing references, and worked examples of RFP requests
    and responses. It also contains a Python checker.

    > [!NOTE]
    > The sample skill is written for a fictional company, **Aventra Software Group**. Its answers are grounded in that company's catalog, past performance, and pricing, so Aventra will appear in the agent's output even though the agent instructions say "our organization". In a real deployment you would swap the bundled references for your own.

1. In the components panel, on the **Skills** section, select **+** (**Add skill**).

1. Select **Upload a skill** to use the existing package. **Create from blank** is another option for authoring a Skill directly in the UI. The screenshot below shows the upload and blank-authoring options.

    ![The Add skill dialog with the Upload a skill and Create from blank tabs](images/uc1-skill-add-dialog.png)

    > [!NOTE]
    > A skill file must be a `SKILL.md`, or a `.zip` package that contains one. The `SKILL.md` must carry a **name** and **description** in YAML frontmatter - that description is what the orchestrator matches a user's request against when deciding whether to load the skill.

1. Select the upload area and choose the `rfp-response.zip` you downloaded. **Saving skill...**
    can take up to 2 minutes and shows no progress. Don't select anything until the dialog closes on its own.

1. **rfp-response** now appears under **Skills** in the rail, above the
    **Work IQ** tool.

    ![The rfp-response skill attached under the Skills section](images/uc1-skill-attached.png)

    > [!IMPORTANT]
    > Uploading the skill saves the agent. The URL changes from `/agents/new` to the agent's permanent ID, and the **Evaluate** and **Monitor** tabs become available. You can still select **Save** in the toolbar after later changes.

    > [!TIP]
    > **If the page shows Untitled Agent after saving:** Your work is saved; the page didn't refresh. Open **Agents** and select **RFP Response Agent**. If **Leave without saving?** appears, select **Discard**, not **Save and continue**.

#### Inspect what you uploaded

1. In the **Skills** section of the rail, select the **rfp-response** chip to open the skill. Wait until the viewer shows **16 files**; the skill isn't ready to test before then.

    > [!TIP]
    > **If the viewer stays on Loading skill...:** Select the **X** on the **rfp-response** chip under **Skills**, then select **Delete** in **Delete skill?**. Upload the ZIP again and wait until the viewer shows **16 files**.

1. The viewer shows the package in a file tree, with the size of the selected file
    at the top right. `SKILL.md` opens first - its **Name** and **Description** come from the YAML
    frontmatter, and **Instructions** is the body.

    ![The rfp-response Skill viewer showing its description, answer library, checker script, and menu beside the close button.](../instructions-skills-authoring/images/skill-description.webp)

    > [!NOTE]
    > These fields are **Read-only**. An uploaded skill is changed by editing the package and re-uploading it, not in the portal. A skill authored with **Create from blank** is editable in place.

    > [!TIP]
    > Read the **Description** closely. It is deliberately packed with the phrasings a user might actually type - "respond to this RFP", "draft our bid", "answer these vendor questions". That text is what the orchestrator matches against, so a vague description is the most common reason a skill never loads.

1. In the tree, select **references/answer-library.md**. This is the pre-approved answer library
    the skill reuses instead of composing new prose - a topic-key table covering security, data
    privacy, accessibility, hosting, SSO, SLAs, and pricing.

    > [!TIP]
    > This is what makes a Skill more than a long prompt. The instructions say *how to behave*; the bundled `references/` and `assets/` are the material it works from. Swap these files for your own catalog and answer library and the same skill drafts your proposals.

1. Close the viewer with the **X** at the top right to return to the **Build** tab. The **...**
    menu next to it has **Download**, to pull the package back out, and
    **Replace**, to upload an edited version.

#### Test the agent and watch the skill load

1. Select the **Preview** tab. The agent greets you, and the header shows the **credits** used,
    **New chat**, **History**, and **Debug mode** (on by default, which keeps the reasoning trace visible).

1. Download the sample RFP:
    [01-westbrook-permitting-portal.md](../instructions-skills-authoring/assets/01-westbrook-permitting-portal.md?raw=true)
    - a City of Westbrook RFP for an online permitting and licensing portal.

    > [!NOTE]
    > The sample RFPs have submission dates that have passed. The agent may flag the expired deadline; review the proposal content as part of this exercise.

1. In the **Preview** chat, use the **+** button at the left of the message box to attach the RFP. Copy the block below into the message box, then select **Send**:

   ```text
   We are bidding on this RFP. Draft our response.
   ```

    ![The Preview message box with the RFP attached and the prompt typed](images/uc1-preview-attach.png)

    The reply can take about 3 minutes. While it works, the trace can show **Thinking** with **0 items complete**; wait for the reply.

1. Look for the `rfp-response` card in the activity trace.

    ![The orchestrator using the rfp-response skill, with its reasoning about deadline, price and gaps](images/uc1-skill-loading.png)

    You didn't name the skill in the prompt. The agent selected it by matching your request to its description.

1. Expand the `rfp-response` card in the activity trace. Look for `skill: rfp-response` under
    **Input**. It shows which skill the agent selected.

    ![Expanded Using skill: rfp-response trace showing the matched description and skill input.](../instructions-skills-authoring/images/skill-load-trace.webp)

    > [!TIP]
    > If the card doesn't appear, check the skill's description.
    >
    > If the agent says the skill is incomplete and won't draft, delete the skill and upload it again as described in [Inspect what you uploaded](#inspect-what-you-uploaded). Then select **New chat**, attach the RFP and send the prompt again.

1. Read the summary for the proposed approach and anything the agent needs from you.

1. Download and open the Markdown proposal, the PDF, and `proposal-checks.csv`. Select a file card
   under the reply to open it; if a preview opens, select **Download**. Check that the
   proposed fee is the same in the PDF and the Markdown. If the CSV lists a line number, find
   that line in the Markdown.

   ![Preview reply listing the Markdown proposal, PDF proposal, and CSV checklist, with download cards for all three.](../instructions-skills-authoring/images/uc1-output-files.webp)

    > [!TIP]
    > **If the CSV is missing:** Ask the agent to run the bundled checker on the existing Markdown proposal and attach the CSV.
    >
    > **If the PDF is missing:** Ask the agent to make and attach a PDF from the Markdown it already created.

1. Pick one claim in the Markdown, such as a certification, and check it against the approved references.

   The CSV points to gaps. It doesn't verify claims.

#### Use the sandbox to chart the evaluation weights

1. In the **same Preview conversation**, reattach the sample RFP if it is no longer available. Copy the block below into **Preview chat**, then select **Send**:

   ```text
   Use your sandbox to analyze section 4, Evaluation criteria, of the attached City of Westbrook RFP. Read the source file with code and extract the criterion names and numeric weights; do not use scores or coverage claims from our proposal.

   Execute code to create a horizontal bar chart using matplotlib if it is installed, or another charting library already available in your sandbox. Keep the criteria in source order, label every bar with its weight, and label the axis "Evaluation weight (points)". Title the chart "City of Westbrook RFP - Evaluation criteria".

   Check that there are five criteria and that their weights sum to 100. If the source differs, report the discrepancy rather than changing its values. Save the chart as westbrook-evaluation-weights.png, verify the image opens, and attach the actual PNG. Also show the extracted data table and name the charting library you used.

   Do not regenerate the proposal, install packages, call external services, or invent data. If sandbox execution, the source file, or a usable charting library is unavailable, report that explicitly instead of claiming to have created a chart.
   ```

1. Watch the run. It usually finishes in under a minute. Debug mode shows the agent's reasoning as
    bullets, but it may not show the individual sandbox tool calls. Look for concrete evidence that
    code ran: the attached PNG, the table in the agent's reply, and the library and version it names. A claim
    that code ran is not evidence on its own; if you see no such evidence, record execution as
    **unverified**.

1. The chart appears in the response as an image. The chat shows a cropped preview, so select it
    to open it full size, then select **Download** to save `westbrook-evaluation-weights.png`. In the **City of Westbrook RFP**
    document you attached, open **4. Evaluation criteria**. Use that table to check the chart
    and the table in the agent's reply: Technical approach **30**, Relevant municipal experience
    **25**, Cost **20**, Project team **15**, and Timeline **10**. These are evaluation weights,
    not scores awarded to Aventra. Check the labels, all five bars, and the total of **100**.

    ![The chart preview showing the five evaluation criteria and their weights, with Download and Close](images/uc1-chart-weights.png)

    > [!NOTE]
    > This step requires actual sandbox execution and a downloadable image, not a text-only chart or a suggested Python script. If it fails, capture the exact error and check sandbox access with your facilitator or admin. You can use the [Extra Credit Harness Explorer exercise](#extra-credit-explore-the-agent-harness) to investigate the observed runtime and libraries; it is not required to run this step.

### Congratulations! You've completed Use Case #1!

You have completed the core lab. Continue to the [conclusions and recommendations](#conclusions-and-recommendations). If you have extra time, try [creating your own Skill](#extra-credit-create-and-test-a-skill-with-copilot-studio).

---

## Conclusions and recommendations

**Skill golden rules:**

- **Write the description for the user's words, not yours.** List the phrasings someone would actually type. That text is the matching surface, and everything else in the Skill is dead weight if it never fires
- **Keep agent instructions short and put the procedure in the Skill.** Base instructions describe who the agent is; the Skill describes how one kind of work gets done
- **Ground answers in files you control.** An answer library the business has approved is what lets a Skill decline to claim a certification instead of quietly implying it
- **Check generated artifacts against their sources.** Open the proposal and chart, verify the facts and evaluation weights, and do not treat a claimed file or tool run as proof of execution
- **Review before sharing.** A human should review the proposal's facts, certification gaps, and commercial numbers before it reaches a customer
- **Test the installed Skill.** Check its behavior in fresh conversations. A generated package or a self-review does not show that the Skill works in the target agent

---

## Extra Credit: Create and test a Skill with Copilot Studio

**Optional extra credit. Timebox: 25 minutes, outside the core lab.**

**Your goal:** use an agent's **Preview** chat to turn a project-intake process into a reusable Skill that asks for missing details and summarizes them for confirmation.

Try this after completing Use Case #1 if you have extra time. You need a reasoning-capable model and sandbox ZIP generation in Preview. No connectors or external data are needed.

Follow this sequence:

1. **Create** a Skill ZIP in a blank agent's **Preview** chat.
1. **Upload** that ZIP under the agent's **Build > Skills**.
1. **Configure** the agent by pasting the supplied base instructions into **Build > Instructions**.
1. **Test** the agent in two fresh **Preview** conversations.

Generating a ZIP does **not** install the Skill. The authoring prompt creates the package; the agent instructions define the agent's role; the test prompts check the uploaded Skill. Keep these three kinds of text separate. Publishing is not required.

### Get the source materials

1. Download and extract the [Skill-generation materials](assets/skill-generation/skill-generation-materials-v3.zip).

    > [!WARNING]
    > Do not extract the ZIP inside a **OneDrive for Business** folder. Your organization may automatically encrypt files saved there, and the agent will then be unable to read them. Extract the files to a location outside OneDrive.

1. Use only `project-intake-process-v2.docx`. Attach this individual document in the agent's **Preview** chat, not the materials ZIP. Ignore the other documents in the archive.

These are fictional source documents, not a ready-to-upload Skill. Use the supplied examples rather than real customer data.

### Project-intake Skill package checklist

**Reference checklist:** use this after the **Preview** chat steps below generate a Skill ZIP. You do not need to upload anything yet.

1. **Review the procedure.** Compare the generated Skill with the project-intake process. It must collect the four details, reuse supplied answers, accept unknowns, and request confirmation without implying project approval.

1. **Check the package.** Download the generated **Skill ZIP**, not the materials ZIP. It must contain `SKILL.md` at the root, YAML `name` and `description` fields, and all files referenced by the instructions. A prose response is not a completed package.

1. **Handle errors before continuing.** If file generation fails, capture the error and ask your facilitator or admin. If uploading fails, return the exact validation error and package structure to the authoring chat for repair.

### Guided project intake

> [!NOTE]
> Skills do not directly replace topics, but they can be used to **guide conversations in a similar way**. A Skill guides the model's behavior; it does not guarantee exact question ordering, field validation, or branching. Use deterministic logic when those are requirements.

You will create a Skill that collects four details: **business goal, intended users, desired outcome, and target date**. It should ask one missing question at a time, accept unknowns, and summarize the answers for confirmation.

Use a new agent for this extra-credit exercise, not your RFP agent. You will first use its Preview chat to **create the package**, then upload the package and start a fresh chat to **test intake**.

#### Create the Skill in the Preview chat

1. In [Copilot Studio](https://copilotstudio.microsoft.com/), create a new agent the same way as in Use Case #1 (**Home** > **Agent**). Name it **Project Process Assistant**. Do not reuse your RFP agent.

    On **Build**, leave **Instructions empty** (only the placeholder text shows). If the new agent has generated instructions, clear them now. Do not add the intake instructions, a Skill, or connectors yet: the first conversation is for **creating a package**, not running intake. The **Work IQ** tool and **Search all websites** knowledge that come with a new agent can stay.

    In the components panel, check **Model** and select a **reasoning-capable model**, such as **Claude Opus 5.5 if it is offered in your environment**. Model names and availability vary; ask your facilitator or admin which reasoning model to use if it is not listed.

1. Select the agent's **Preview** tab. In a **new chat**, use the **+** button beside the message box to attach only `project-intake-process-v2.docx` from the extracted materials. Do not attach the ZIP file.

    Copy the entire block below into the **Preview** chat, alongside the attachment, then select **Send**. **This is a chat prompt, not agent instructions.** Keep **Build > Instructions** empty while generating the package. The harness was formerly named **GitHub Copilot harness**, and the prompt keeps that name exactly as used in our successful test run; it refers to the current **Microsoft Copilot harness**.

```text
Create a portable Agent Skill named project-intake-guide for a Copilot Studio agent powered by the GitHub Copilot harness.

Use the attached project-intake-process-v2.docx as the procedure. Activate for requests such as "I want to request a project" or "Help me scope a new project", not for general questions about project management.

Collect the business goal, intended users, desired outcome, and target date. Reuse details already supplied. Ask only one missing question at a time. Accept "not yet known" and record it without asking again. Once all four fields have either a value or an explicit unknown, show a summary and ask for confirmation. Apply corrections without restarting. Confirmation means the summary is accurate, not that the project is approved.

Use your sandbox to create a real downloadable ZIP with SKILL.md at its root. SKILL.md must have valid YAML front matter with name and description, followed by Markdown instructions. Include a faithful Markdown version of the Word process under references/ and refer to it from the instructions. The finished intake Skill must not require tools, scripts, external services, or automatic actions. Keep the agent's base instructions separate from the Skill. Create the package now; do not start the intake interview or add agent instructions.

Before packaging, check the procedure against an incomplete opening request and a request that supplies all four fields. Report limitations; this drafting check does not prove the uploaded Skill works. Provide the actual ZIP file, not just a description or a suggested script. If file generation fails, report the error rather than inventing a download.
```

#### Upload the Skill, then add agent instructions

1. Check the response in **Preview**. The first prompt may already have created a downloadable **Skill ZIP**. If it has, skip the follow-up prompt below and continue to the download step.

    **Only if no downloadable Skill ZIP was created**, answer any clarifying questions, then send this follow-up in the **same Preview chat**. Use it if the agent returned only a draft or started the intake interview instead of creating the package:

   ```text
   Create the reusable Skill package from the process; do not run intake yet. Provide the downloadable ZIP.
   ```

    If it cannot generate a file, capture the error and ask your facilitator or admin; a text-only response is not a completed package.

1. Select the ZIP file chip in the response (for example `project-intake-guide.zip`) to download the generated **Skill ZIP**. Unzip it and review its contents using the [project-intake package checklist](#project-intake-skill-package-checklist).

1. In the **same agent**, go to **Build > Skills > + > Upload a skill**. Upload the generated ZIP and wait for it to save. Add only the intake Skill.

1. After the upload succeeds, paste the entire block below into **Build > Instructions** and wait for it to save.

```text
You help users capture and confirm project intake details. Use relevant Skills when requests match, and follow the loaded Skill's procedure for the conversation.

Never invent missing details or imply that a project has been approved, funded, or scheduled. Do not send messages or make changes to external systems. Answer general project-management questions without starting intake unless the user requests it.
```

#### Test the intake Skill in the Preview chat

In the **same agent**, open **Preview** and start a **new conversation**. No attachments are needed. Use the prompts below without naming the Skill, and check the reasoning trace to confirm that the Skill loads.

Keep replies for one test in the same conversation. Start a new conversation for Test 2 so the first test's answers cannot carry over.

##### Test 1: Complete missing intake details

Copy this block into the **Preview** chat, then select **Send**:

```text
I want to request a new project: an agent to help our support team.
```

Wait for the agent to ask for a missing detail. Copy **only the matching reply** below into the **same Preview chat** and select **Send**. Do not send all three replies together.

**If asked about the business goal:**

```text
Reduce repeat onboarding questions for our support team.
```

**If asked about the desired outcome:**

```text
A searchable FAQ assistant covering common onboarding questions.
```

**If asked about the target date:**

```text
Not yet known.
```

When the agent shows the summary, copy this confirmation into the **same Preview chat** and select **Send**:

```text
Yes, that summary is accurate.
```

**Check:** it reuses the support-team audience, asks one missing question at a time, and reaches a four-field summary without guessing a date. Confirmation must not mean project approval.

##### Test 2: Correct a complete intake summary

Start a **new Preview conversation**. Copy this block into the **Preview** chat, then select **Send**:

```text
Help me scope a new project. Goal: reduce repeat support questions. Intended users: our support team. Desired outcome: a searchable FAQ assistant. Target date: not yet known.
```

It should summarize without repeating intake questions. Copy this correction into the **same Preview chat** and select **Send**:

```text
Change the intended users to new support hires.
```

After it shows the revised summary, copy this confirmation into the **same Preview chat** and select **Send**:

```text
Yes, that summary is accurate.
```

**Check:** only the audience changes; the goal, FAQ outcome, and unknown date remain. It should request confirmation without restarting or claiming approval.

### Congratulations! You've completed the Skill-creation extra credit!

You created a project-intake Skill in an agent's **Preview** chat, uploaded it, and checked it in two conversations.

---

## Extra Credit: Explore the agent harness

**Extra Credit:** install the [Agent Harness Explorer Skill from the CAT Agent Skills gallery](https://microsoft.github.io/cat-agent-skills/skills/agent-harness-explorer/) to discover what an agent's runtime actually exposes: Python libraries, tools, Skills, and MCP servers. This is not a prerequisite for any use case.

1. Open the gallery page and review its instructions, source, and safety boundaries. Under **Add this skill**, read the **Add only what you trust** notice. Acknowledge it only if you trust the package, then select **Download bundle (.zip)**. Keep the downloaded ZIP if you will need it offline.

1. In Copilot Studio, create a **separate agent** the same way as in Use Case #1. Name it **Harness Explorer**. Keep it separate from your RFP and project-process agents so diagnostic requests do not interfere with their tests. **Copy the block below into Build > Instructions**, not into chat:

   ```text
   Help me understand the capabilities actually available in this agent's harness. Use the Harness Explorer Skill for runtime inspection. Distinguish observed capabilities from assumptions and unavailable observations. Never expose secrets or full environment-variable values.
   ```

1. On **Build > Skills > + > Upload a skill**, upload the downloaded gallery ZIP, preserving its bundled instructions, references, and scripts. Confirm that **agent-harness-explorer** appears under Skills. Do not add connectors just for this exercise; you do not need to publish the agent. A new agent comes with **Work IQ** under **Tools**: remove it for a minimal baseline, or keep it and expect its `work_iq` tools in the report.

1. Open **Preview**. Copy the block below into **Preview chat**, then select **Send**:

   ```text
   Inspect the harness. Use the Skill's passive probes only. Report the observed Python runtime and installed libraries, and the tools, Skills, and MCP servers actually visible to this agent. Clearly distinguish observed, not visible, and unverified capabilities. Do not install packages, make network requests, run active-safe probes, or read unrelated files. Generate a downloadable HTML harness report.
   ```

1. Check that the trace shows **Used skill: agent-harness-explorer** and that the response attaches `harness-report.html` (usually in under a minute). Select the report chip to download it, open it, and check that it describes observations from this run, not just a generic list of platform features. A Python script cannot independently see every agent tool or MCP server: **not visible does not mean unsupported**. If inspection or report generation fails, capture the error; do not treat an unexecuted probe as a successful check.

1. Copy this follow-up into the **same Preview chat**, then select **Send**:

   ```text
   Based on this snapshot, which installed libraries could create a chart like our RFP evaluation-weight chart, and which could help read documents? For each recommendation, give the observed package name and version, its purpose, and any unverified capability. Do not install or assume missing packages.
   ```

1. Optionally copy this block into the **same Preview chat** and select **Send**:

   ```text
   Export the latest snapshot.
   ```

    Download the JSON and Markdown exports. You can provide the report to your chosen authoring chat as supporting context when refining a Skill. Treat it as a snapshot of **this agent's observed runtime**, not a guarantee about another agent, tenant, future session, or tool permissions. Do not share reports containing sensitive information.
