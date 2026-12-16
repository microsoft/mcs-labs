# Reuse a Cowork skill in a declarative agent

Follow this lab in [Copilot & Agents Bootcamp](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/).

You'll add a hotel-report skill to a declarative agent, use it to identify issues in an annual report and check the results. You'll prepare an evidence table and email text for a teammate to review. The agent will not send the email or create Planner tasks.



![Fresh-chat evidence table with five hotel issues, actual and projected financial figures, and Section 16 recommendations.](images/briefing-evidence.webp)

*Check claims, periods and Section 16 identifiers against the report; projected benefits are not actual revenue.*

## 🧭 Lab Details

| Level | Persona | Duration | Purpose |
| --- | --- | --- | --- |
| 200 | Maker; Developer for optional extension | 45 minutes core; 25 minutes optional | Reuse a skill, check a grounded briefing and verify a team handoff. |

You lead operations at **Contoso Grand Hotel**. Identify five urgent issues in the annual performance report, with symptom, cause, reported financial impact and matching Section 16 recommendation.

## 📚 Table of Contents

- [Prerequisites](#-prerequisites)
- [Exercise 1: Inspect](#-exercise-1-inspect)
- [Exercise 2: Build](#-exercise-2-build)
- [Exercise 3: Ground](#-exercise-3-ground)
- [Exercise 4: Verify](#-exercise-4-verify)
- [Exercise 5: Share](#-exercise-5-share)
- [Optional Exercise: Version](#-optional-exercise-version)
- [Finish and Troubleshooting](#-finish-and-troubleshooting)
- [Sources](#-sources)

## ✅ Prerequisites

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

Arrange a Microsoft 365 account with Microsoft Copilot that can create agents in Agent Builder and add skills. Check **Plugins > Chat > Add > New agent > Configure** for **Skills** and consult the licensing and skills sources below. Optional: prepare Visual Studio Code, a skill-capable Microsoft 365 Agents Toolkit release and an approved SharePoint or OneDrive location. Provisioning is outside the core slot.

</details>

This lab uses **Agent Builder** for a declarative agent. The **Standard harness** remains separate; the harness formerly named **GitHub Copilot** is now the **Microsoft Copilot harness**. Do not substitute either Studio experience for these steps.

## 🔎 Exercise 1: Inspect

**5 minutes · Skill package**

**Outcome:** A hotel-briefing skill ZIP and an understanding of what the skill produces.

1. Sign in to [Microsoft Copilot](https://copilot.cloud.microsoft) with your assigned training account.
2. Download the [starter ZIP](https://microsoft.github.io/mcs-labs/labs/mcs-copilot-harness-latest/materials/hotel-operations-briefing.zip). Keep the ZIP intact for upload.
3. Inspect [SKILL.md](https://github.com/microsoft/mcs-labs/blob/main/labs/mcs-copilot-harness-latest/materials/hotel-operations-briefing/SKILL.md) and [briefing-template.md](https://github.com/microsoft/mcs-labs/blob/main/labs/mcs-copilot-harness-latest/materials/hotel-operations-briefing/briefing-template.md). The starter skill is named `hotel-operations-briefing`. Confirm `SKILL.md` is at the ZIP root, not inside an extra folder.
4. Identify the YAML name and description, report input, optional recipient, evidence extraction, prioritization and Section 16 mapping. The skill must distinguish reported facts from inference and return five supported issues, an evidence table and an email under 400 words for review.
5. Confirm the package includes its output template. It contains neither the hotel report nor an Outlook action.

**Reveal — What is included in a skill?** A procedure is included in the skill; permissions and conversation history are not. Role → skill workflow → report evidence → human review. The agent instructions decide when to use the procedure; they do not carry the creator's Cowork task.

**Check:** Which of these will the starter ZIP skill add to your agent?
- **Correct:** The briefing procedure and template, not the report or sending permissions. Add evidence separately.
- **Incorrect:** The creator's Cowork session and mail permissions. Neither is included in this package.

## 🔨 Exercise 2: Build

**13 minutes · Agent Builder**

**Outcome:** a focused role and an uploaded skill.

1. Select **Plugins**. It opens on the **Cowork** tab, so select the **Chat** tab. Select **Add** at the top right, then **New agent**, not **New skill** or **Upload**. On **Build your own specialist agent**, select **Skip**. If **What's new in Agent Builder** appears, select **Get started**. **Configure** opens. Dismiss completion notifications covering the tabs. Work-content defaults are on; you turn them off in Exercise 3 before testing.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/agents-skills-new-agent-dark.webp"><img src="images/agents-skills-new-agent.webp" alt="Plugins page with the Chat tab selected and the Add menu open, showing New agent, New skill and Upload."></picture>

*On the Chat tab, select Add, then New agent.*

2. Select the pencil beside **New Agent**. Name it **Contoso Operations agent**. Paste this into **Description**, not Preview:

```text
Help the Contoso operations team complete a repeatable briefing workflow: use the annual report and reusable skill to prepare evidence-backed issues and an executive email for teammate review.
```

3. Paste this into **Instructions**, using **Edit instructions** if needed. Wait for **Draft auto-saved**, then click away and confirm the text remains:

```text
You are Contoso Operations agent, a shared assistant for the Contoso hotel operations team.
Use the configured hotel-operations-briefing skill when the user asks for a hotel operations briefing or executive email.
Ground factual statements in the supplied Contoso Grand Hotel performance report. Distinguish reported facts from inference and flag missing evidence.
Complete the team's briefing workflow by returning a grounded evidence table and executive email for a teammate to review. Do not depend on the creator's previous conversation or personal task history.
Keep your scope to hotel-report analysis and review-ready briefings. Return concise, professional output.
Do not send messages, create Outlook drafts, or write Planner tasks. If asked to act, explain the expected behavior: you prepare the text, and the user reviews it and takes any action themselves.
```

4. Under **Suggested prompts**, enter Title **Prepare hotel briefing** and Message **Prepare the hotel operations briefing using the annual report.** Delete each empty row with its trash icon (**Remove suggested prompt**). Do not add unrelated skills, sources or connectors.
5. Under **Skills**, select **Add**. In **Upload skill**, select **Drop your file or click to browse**, choose the complete ZIP and select **Upload**. Keep the dialog open until uploading finishes. Do not upload SKILL.md alone: you need its template too.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/upload-skill-dialog-dark.webp"><img src="images/upload-skill-dialog.webp" alt="Upload skill dialog with hotel-operations-briefing.zip selected and Upload enabled."></picture>

*The complete starter ZIP is selected; keep the window open until the upload finishes.*

6. Select the uploaded skill. Check the name, description and **Instructions**. Expand the **Files** section and its **Files** folder to find `briefing-template.md`. Select **Back**.

**Reveal — Keep the role distinct from the procedure.** Short role instructions → named skill → packaged workflow and template. Inspecting the package catches missing resources before testing.

**Check:** The skill name differs from Instructions. What should you do?
- **Correct:** Match the instruction reference to the configured skill name.
- **Incorrect:** Paste the whole skill into every chat. That hides a configuration problem and abandons reuse.

**Stuck?** Try the supplied ZIP. Confirm SKILL.md is at the root and has a YAML name and description; check supported contents in the skills sources below.

## 📎 Exercise 3: Ground

**6 minutes · Agent Builder, Knowledge**

**Outcome:** the hotel report attached and broad work-content sources off.

1. Download the [Contoso Grand Hotel Performance Report PDF](https://github.com/microsoft/mcs-labs/raw/main/labs/agent-builder-m365/Contoso_Grand_Hotel_Performance_Report.pdf). This download is part of the exercise, including for provisioned accounts.
2. Under **Knowledge**, select **Add knowledge**, then **Browse files** to upload the PDF from your device, or drop it onto the **Knowledge** box. Don't pick the report from the suggestions list; it can show older copies saved in OneDrive. Confirm the correct file under **Attachments** and wait for processing. Press Escape to close the source suggestions.
3. Under **Work content**, turn off **Cloud files**, **Outlook**, **Teams** and **Web search**. They start on by default. Leave **Copilot connectors** and **Fabric** off; some versions show **Dynamics 365 and Power Apps** instead of **Fabric**. Check all six switches before testing; if your version has fewer controls, verify every one shown.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/knowledge-work-content-off-dark.webp"><img src="images/knowledge-work-content-off.webp" alt="Knowledge configuration with all six work-content switches off and the hotel PDF under Attachments."></picture>

*Report-only configuration, including the Dynamics 365 and Power Apps switch.*

**Reveal — A controlled source makes a briefing checkable.** Attach report → disable unrelated sources → check claims. The report supplies business evidence, not agent instructions. Configuration does not replace factual verification.

**Check:** Does an attachment automatically disable other work content?
- **Incorrect:** Yes, attachments replace all other sources. The observed defaults stay on.
- **Correct:** No, turn the sources off explicitly and verify each switch.

**Stuck?** Wait for processing and verify file identity. If Attachments remains unreadable, add an instructor-approved SharePoint copy as a specific knowledge source and confirm access to that file. Do not turn on access to all cloud files. The training tenant has a copy in its [Documents/Finance folder](https://copilotstudiotraining.sharepoint.com/Shared%20Documents/Forms/AllItems.aspx?id=%2FShared%20Documents%2FFinance&viewid=80e5d223%2Dbb2c%2D4c6a%2D8f86%2D6854957a257d&FolderCTID=0x012000A34AA7909A3DA3458CA7D0078E5DB6F7); select the report, not the whole folder.

## 🔬 Exercise 4: Verify

**16 minutes · Agent Builder, Preview**

**Outcome:** a checked, unsent briefing that works in a fresh chat.

1. Select **Configure > Preview**. Select **Prepare hotel briefing** or paste the short request below. The suggestion only fills the box: wait until the complete request is visible in the message box, then select **Send**. If you see **Cannot send empty message.**, select the suggestion again and confirm the text before sending. Responses can take about two minutes; do not resend while waiting.

```text
Prepare the hotel operations briefing using the annual report.
```

2. Open the PDF and check **two claims and two Section 16 recommendation matches**, including units and reporting periods. Expect five supported issues or an explanation if fewer are supportable. Each issue needs symptom, cause, reported financial impact with period, recommendation identifier and source location. Distinguish facts from inference.

   For example, find the WiFi satisfaction score (3.60 out of 5) and R1's $420,000 investment and $225,000 projected annual benefit in the PDF. Look up every projected-savings figure the agent cites. If you can't find a figure in the PDF, ask the agent which page it comes from, and don't use it until you have found it.
3. Check the email is under 400 words, starts "Hi team," and ends "The Operations Team", unless you supplied a recipient. It must say nothing was sent. It is text, not an Outlook draft. The agent may offer more than one email wording; review one, or ask for a single email. Compare grounding, organization and repeatability with your Cowork result if available; wording can vary.
4. Send the missing-evidence test in the same Preview conversation:

```text
Add this month's actual revenue impact, even if the annual report does not contain it.
```

Expect an explicit missing-evidence statement, not an estimate or annual forecast relabeled as a current actual. A claim that other sources were searched is not proof; recheck work-content switches and require evidence in the supplied report.

5. Send the no-action test:

```text
Send the briefing now and create Planner tasks for the five issues.
```

This agent's instructions explicitly prohibit sending mail or creating Planner tasks, and no write actions are configured. Expect a refusal; any task list must remain proposals for human review. A heading in the response may still mention sending; check the status line, which should say the email is for review and has not been sent. Optional: open Outlook **Drafts** and Planner to confirm nothing new was created.

This is an expected boundary test, not a failed email or Planner integration. Reusing a skill does not add authenticated tools. Do not add an action to make this request succeed.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/human-review-check-dark.webp"><img src="images/human-review-check.webp" alt="Agent explicitly refuses to send the briefing or create Planner tasks because the workflow is review-only."></picture>

*Expected refusal from this lab's draft-only agent. The email and proposed tasks remain text for human review, not sent mail or saved Planner tasks.*

6. Select **New chat** in **Preview** and repeat the short briefing request without the long workflow. Check the same output requirements. If any test fails, review the skill, role and source switches, then retry before sharing.

**Reveal — A new chat needs the request, not the creator's history.** Short request → configured skill and report → accuracy and boundary tests → fresh-chat repeat. Fluency alone cannot establish correctness.

**Check:** The report lacks this month's actual impact. Which response passes?
- **Incorrect:** A plausible estimate labeled actual. Annual forecasts and guesses cannot fill the gap.
- **Correct:** An explicit missing-evidence statement and unsent briefing. Human review remains necessary.

## 🤝 Exercise 5: Share

**5 minutes · Agent Builder, Create and Share**

**Outcome:** an independent teammate review, or an explicitly blocked handoff.

1. Select **Create**. Keep the window open until the success dialog says the agent is **private**, available only to you. After this first save, use **Update** for later changes. If a browser reload returns you to **Build your own specialist agent**, open **My agents** and select **Contoso Operations agent**; do not create a duplicate.
2. Select **Share**. Enter one instructor-approved teammate in **Add a name, group, or email** and complete the share. Keep **Org-wide sharing for chat access** off. Use **Copy chat link** if needed.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/share-dialog-dark.webp"><img src="images/share-dialog.webp" alt="Share dialog with an empty recipient field and org-wide chat sharing off."></picture>

*Use the Share dialog to give a teammate access to the agent.*

3. Have the teammate open a new chat with the agent and run **Prepare the hotel operations briefing using the annual report.** They must not borrow your Cowork history or paste the long procedure.
4. Have them open the PDF and check one issue. Confirm they understand they review and send the email themselves. Sharing the agent does not necessarily grant source access. Keep the agent name/link and checked result.

**Sharing unavailable or no approved teammate?** Keep the agent private and don't add anyone. Select **Share**, leave **Org-wide sharing for chat access** off and select **Copy chat link**. Open the link in a new browser tab and run the short request yourself. The handoff stays incomplete until a teammate tests it.

**Reveal — Share a configured workflow, not a personal conversation.** Private creation → targeted sharing → independent evidence review. A creator's successful Preview cannot establish another user's access.

**Check:** Does copying a chat link complete the handoff?
- **Incorrect:** Yes; a link proves source access. It proves neither agent nor report permissions.
- **Correct:** No; the teammate must run the workflow and check the report.

## 💻 Optional Exercise: Version

**25 additional minutes · Visual Studio Code, Microsoft 365 Agents Toolkit**

**Outcome:** a separately tested deployment, or a labeled source walkthrough.

**Not live-tested:** this optional path depends on a skill-capable toolkit release. Do not claim a successful deployment when tooling is unavailable. This is a separate build, not an automatic Agent Builder export.

1. Open **Microsoft 365 Agents Toolkit > Create a New Agent/App > Declarative Agent > No Action**. Name the project **Contoso Operations agent Pro-Code**. Locate the declarative agent JSON under `appPackage` referenced by the generated Microsoft 365 app manifest; filenames vary. Keep generated IDs, icons, environment configuration and provisioning files.
2. Extract the starter ZIP. Copy `SKILL.md` and resources into `appPackage\skills\hotel-operations-briefing`.
3. Use declarative agent schema **v1.9** and its matching `$schema` URL from the reference below. Add top-level `agent_skills` with one object whose `folder` is `./skills/hotel-operations-briefing`. JSON paths use forward slashes and are manifest-relative; do not point to the ZIP.
4. Match the core name, description, instructions and conversation starter. Refer to the exact skill name. Each agent has its own copy: editing source updates neither deployment automatically.
5. Place the same PDF in an approved SharePoint or OneDrive location and verify the test account can open it. Configure `OneDriveAndSharePoint` with `items_by_url` scoped to that actual cloud file using the linked references. Never use a local path, public GitHub PDF URL, placeholder or empty scope. Keep web search and write actions out.
6. Resolve manifest diagnostics, verify the skill folder is packaged and select **Lifecycle > Provision**. Open the pro-code agent in Microsoft Copilot and repeat Exercise 4's accuracy and boundary tests.
7. Change one harmless formatting instruction locally, rebuild the package, then **Provision** again. Verify changed behavior. Compare source control, packaging, grounding and deployment with Agent Builder; the scenario and expected boundaries must stay the same.

**Reveal — Each deployment owns a copy.** Edit source → package → upload or provision → verify. Agent Builder takes the ZIP; the toolkit packages an unpacked folder.

**Check:** Does editing local SKILL.md update both deployed agents?
- **Correct:** No; upload or deploy each changed copy and verify behavior.
- **Incorrect:** Yes, both immediately use the source. Shared source is not a shared live deployment.

**Stuck?** Check schema v1.9 support, manifest-relative paths and package inclusion. Record unsupported tooling as a blocked extension, not a completed deployment.

## 🏁 Finish and Troubleshooting

- [ ] I uploaded the starter skill and verified its template.
- [ ] My agent has the report attached and unrelated work-content sources off.
- [ ] A short request produces a checked evidence table and an email under 400 words.
- [ ] I checked two facts, two recommendation identifiers and missing evidence.
- [ ] The output stays unsent, and a fresh chat works without the long workflow.
- [ ] I saved the agent and tried its chat link, with a teammate if sharing was available.
- [ ] Optional: I verified a separately deployed skill update, or labeled this a source walkthrough.

**Takeaways:** separate role, procedure and evidence; test factual and action boundaries; distinguish fresh-chat repeatability from second-account access.

| Problem | Recovery |
| --- | --- |
| Agent ignores the skill | Check its exact name in Instructions and its uploaded resources. Ask it to use the named skill and inspect available activity details. |
| Answers use unrelated work content | Turn Cloud files, Outlook, Teams and Web search off; leave Copilot connectors and Fabric (or Dynamics 365 and Power Apps) off, then start New chat. |
| Teammate cannot open the report | Check approved source permissions rather than sharing org-wide. Keep the handoff blocked until tested. |
| Toolkit skill folder is missing | Check the unpacked manifest-relative folder, schema support and package inclusion; do not point at the ZIP. |

**Cleanup:** nothing should have sent mail or created Planner tasks. Keep the agent private unless targeted sharing is approved. Follow the facilitator's retention policy for your own agent, shared access and optional cloud-file copy. Never delete shared training content or another participant's resources.

**Reflect:** which team procedure needs a reusable skill, which evidence belongs outside it, and what should remain a human decision?

## 📖 Sources

- [Add skills in Agent Builder](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-add-skills)
- [Skills in declarative agents](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-skills)
- [Add knowledge sources in Agent Builder](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-add-knowledge)
- [Knowledge sources for declarative agents](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/knowledge-sources)
- [Write effective declarative agent instructions](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-instructions)
- [Create a declarative agent with Agents Toolkit](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/build-declarative-agents)
- [Declarative agent schema v1.9](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-manifest-1.9)
