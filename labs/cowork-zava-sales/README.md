# Cowork: from insights to action

You'll find a proposal, prepare for a customer call in Copilot Chat and create a lead with Zava Sales Agent (MCS). Then you'll use Cowork to prepare a pipeline review and save the procedure as a reusable skill.



## 🧭 Lab Details

| Level | Persona | Duration | Finish line |
| --- | --- | --- | --- |
| 200 | Business user | 30 minutes core; about 52 with all extensions | A cited proposal, an agent-assisted brief and lead, a branded deck, draft follow-ups, a reusable skill and scheduled preparation. |

Use your assigned **training account**. Your facilitator prepares Copilot access, credits, the sample Northwind proposal, Zava Sales data, Zava Sales Agent (MCS) and plugins. Start in **Chat, not Cowork**. Keep customer emails as **drafts**.

Open [Zava Sales Hub](https://aka.ms/ZavaSalesHub). It is the CRM app in this scenario, built on Dataverse sample sales data (accounts, contacts, leads, opportunities and activities). It is separate from **Zava Sales Agent (MCS)**, which you'll mention in Copilot Chat. On first use, check that the Microsoft Dataverse consent shows your assigned training account, then select **Allow**. Wait for **Live CRM** before checking what Copilot finds and the records you create.

Ask, Act, Delegate and Repeat take about 30 minutes; the Riley call and CRM update, Friday feedback loop and Zava Sales plugin exercises are optional.

## ✅ Prerequisites

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

Arrange Copilot access with Work IQ, the sample Northwind proposal, Cowork credits, and Zava Sales training data before starting. Make **Zava Sales Agent (MCS)** available to mention in Copilot Chat, and provide the **Microsoft Dataverse** and **Zava PowerPoint** plugins in Cowork. The separate **Zava Sales** Cowork plugin is needed only for the optional Specialize exercise. These are demo assets to obtain from your facilitator, not built-in capabilities to recreate during this lab.

</details>



## 📚 Table of Contents

- [Prerequisites](#-prerequisites)
- [Ask: find the proposal](#-ask-find-the-proposal)
- [Act: mention the sales agent](#-act-mention-the-sales-agent)
- [Delegate: make the review](#️-delegate-make-the-review)
- [Repeat: save and schedule](#-repeat-save-and-schedule)
- [Record: log the call and commitment (optional)](#-record-log-the-call-and-commitment)
- [Improve: learn from feedback (optional)](#-improve-learn-from-feedback)
- [Specialize: use the Zava Sales plugin (optional)](#-specialize-use-the-zava-sales-plugin)
- [Take it with you](#-take-it-with-you)

## 🔎 Ask: find the proposal

**3 minutes · Copilot Chat**

1. Open [Microsoft Copilot](https://copilot.cloud.microsoft/home?auth=2) with your assigned training account. Close the welcome tour if it appears.
2. Select **Chat, not Cowork** in the Home composer; the default mode can vary. In the page header at the top, open the model picker, then leave **Auto** selected. Quick response favors speed; Think deeper spends longer reasoning.
3. Keep **Work IQ on**; its control is also in the page header. It uses work context such as files, email, meetings and Teams within your permissions. Finding a proposal does not prove that Chat can retrieve a live CRM deal.
4. Send:

```text
Can you help me find and summarize the proposal we made to Northwind Trader a few month back? who was the economic buyer again, what was their decision criteria? my boss is asking...
```

Open the proposal citation and check the economic buyer and decision criteria against the document. The sample file is **Commercial_proposal_Northwind_Traders**. A past proposal is not evidence of today's CRM status.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/chat-model-picker-dark.webp"><img src="images/chat-model-picker.webp" alt="Copilot Chat model picker"></picture>

<picture><source media="(prefers-color-scheme: dark)" srcset="images/proposal-answer-dark.webp"><img src="images/proposal-answer.webp" alt="Copilot Chat cites the Northwind proposal and summarizes its economic buyer and decision criteria"></picture>

**Quick check:** Does Work IQ unlock every company record? **No.** Source configuration, your permissions and available data still apply.

**If the proposal is missing:** check the assigned account and Work IQ, then ask the facilitator to check access to the sample file. Do not provision Dataverse or invent a buyer.

## ✅ Act: mention the sales agent

**7 minutes · Copilot Chat and Zava Sales Agent (MCS)**

Select **New**, then confirm **Chat**, not Cowork. In this **new Copilot Chat session**, separate from the Northwind proposal conversation, open the model picker and select **Quick response**. Send:

```text
Help me prepare for a call about Northstar Teamwear’s $250K Pulse renewal. Where does the deal stand, what needs my attention, and what are the three most important questions to ask on the call?
```

The reply can take several minutes. It may end with a note that some sources could not be verified, for example because a connection needs sign-in; that is a valid result. Check the deal status, attention points and three call questions against the cited sources. A generic call plan is not a verified CRM brief; distinguish supported facts from gaps in the available sources. Keep this chat for the next step.

In the **same Copilot Chat session**, type `@` in the message box, then type `Zava` to filter the **Agents & Skills** list, then select **Zava Sales Agent (MCS)** to insert an actual @mention. Add the follow-up below after the mention and send it. Do not just type the agent's name as plain text or start a separate conversation:

```text
Thanks. By the way, can you help me create a new lead for them? John Doe mentioned a $50000 project in the Denver area. Details to be sent in a couple weeks so everything else is TBD.
```

Review **John Doe**, **Denver**, **$50,000 USD**, and the Northstar context in the agent's proposed details. For missing details, answer **TBD** or supply made-up details for this training exercise. Leave any unverified **Account** link unset. The $50,000 lead is separate from the $250K renewal; do not overwrite the renewal amount.

Confirm the requested action when the agent asks. Answer necessary follow-up questions with **TBD** or made-up details for this training exercise. Continue until **Zava Sales Agent (MCS)** confirms creation, then open the returned record link or find the lead in **Zava Sales Hub**. The **Leads** list shows only the name and status, so open the lead to check **Denver** and the **50,000** amount. Check its saved details and check for an existing lead before retrying to avoid duplicates.

If Chat answers rather than the agent, check that you selected **Zava Sales Agent (MCS)** from the `@` suggestions instead of typing its name as plain text. If the agent asks for missing information, answer **TBD** or supply made-up details for this training exercise. Leave any unverified **Account** link unset.

**Quick check:** Do proposed lead details prove the record exists? **No. Confirm the action, receive creation confirmation, and verify the resulting CRM record.**

## 🛠️ Delegate: make the review

**11 minutes · Cowork, Microsoft Dataverse and Zava PowerPoint**

1. Go to **Plugins → Cowork → Microsoft Dataverse**. This is Cowork's connection, separate from the Chat agent. A banner may say that agents are now a type of plugin; you can ignore it.
2. Turn **Enable Microsoft Dataverse** on, then **Connect Microsoft Dataverse**.
3. Enter `https://zavasalesdemo.crm.dynamics.com/`, select **Connect**, and confirm **Connected**. If already connected, leave it alone.

   <picture><source media="(prefers-color-scheme: dark)" srcset="images/dataverse-connection-dark.webp"><img src="images/dataverse-connection.webp" alt="Connect Microsoft Dataverse dialog with https://zavasalesdemo.crm.dynamics.com/ in the environment URL field"></picture>

4. Still in **Plugins → Cowork**, enable **Zava PowerPoint** and inspect its company-branding guidance. If already enabled, leave it enabled. This is not the optional **Zava Sales** plugin. Ask the facilitator if it is missing; do not silently substitute a generic deck.

   <picture><source media="(prefers-color-scheme: dark)" srcset="images/zava-powerpoint-plugin-dark.webp"><img src="images/zava-powerpoint-plugin.webp" alt="The enabled Zava PowerPoint plugin with its corporate-branding guidance and zava-powerpoint-brand skill"></picture>

5. After both plugin checks, select **New → Cowork** explicitly. Leave **Auto** selected, with **Auto adjust effort** on. Higher effort spends more time and credits. Cowork uses metered Copilot Credits; available models and tools depend on the tenant.

   <picture><source media="(prefers-color-scheme: dark)" srcset="images/cowork-model-effort-dark.webp"><img src="images/cowork-model-effort.webp" alt="Cowork model and effort settings"></picture>

6. Send the following. Keep the **same Cowork task for Repeat and the optional Riley call**. Improve starts here before its separate Friday task:

```text
I've got a pipeline review with my manager at the office tomorrow. Build me a new Zava-branded PowerPoint deck covering our biggest open deals with Northstar Teamwear, Coastal Performance Supply and BluePeak Athletics: where each stands and what we need to do to close. Then draft the customer follow-up emails I should send.
```

Watch Cowork discover and use **Zava PowerPoint** for the branded deck, query CRM through **Microsoft Dataverse**, and create Outlook drafts. Check the visible plugin/skill activity as well as the deck; saying “Zava” on a title slide is not proof of plugin use. As soon as a first deck exists, inspect it and send the correction below. If still working, use **Queue**:

```text
This is a good start, but you’re making a few calls I’d want to check with the deal owners first. Don’t assume we need to push Coastal to Q1 or change anyone’s forecast. Make it clear what we know and what we still need to ask. And cut it to three slides—I’ve only got five minutes with my manager.
```

![Cowork and the three-slide pipeline review](images/pipeline-three-slides.webp)

The image is a real result after the steering prompt, with Zava branding retained. Your wording and CRM values will differ. The biggest open Northstar deal can differ from the $250K renewal in your call brief; inspect the record links rather than assuming they are the same. Verify **three slides**, the **Zava PowerPoint branding guidance**, and actual output cards marked **Saved to drafts**, not just suggested email text. Customer emails stay unsent. If the preview is blank, dismiss a first-run Office notice or select **Open in PowerPoint**. Wait for each slide to finish rendering before judging its layout; do not restart the task.

**Quick check:** Should a CRM-informed recommendation automatically change a forecast? **No.** Confirm assumptions with the owner. Delegate preparation, not unchecked business decisions.

## 🔁 Repeat: save and schedule

**9 minutes · Skills and Automations**

Send each prompt in order in the same task:

```text
Let’s make this my weekly pipeline review. Every Monday morning, refresh the three slides for these accounts, highlight what’s changed, and draft any follow-ups I should review.
```

If asked for a time zone, confirm the one you intend. If **Create recurring task** appears, review it; it may default to **Monday 08:00**. Clear **Run once now** unless you want an extra test run; it may be selected by default. Then select **Schedule** before continuing. The later prompt changes this same Monday job to 8:30 rather than creating a duplicate.

```text
This is how I want to prepare for my pipeline reviews. Save it as a skill called Weekly Deal Review: the same three accounts, three slides, clear separation between what we know and what we need to ask, and customer follow-up drafts for me to review.
```

When the **Save skill** card appears, check that it names **weekly-deal-review**, then select **Save**.

If a **Copy file** approval appears, check that its destination is your Cowork folder's `skills/weekly-deal-review` before approving. In a scheduled task, **Always allow Copy artifact** grants ongoing copy permission to that task; do not approve unexpected destinations or overwrites.

If the first save proposes **Overwrite: Yes**, cancel that approval and inspect the destination in OneDrive. If the skill does not exist, ask Cowork to copy it with **overwrite disabled** and stop on a conflict. If it already exists, inspect it before deciding whether to reuse or revise it; do not delete it to make the approval succeed.

Let skill creation finish. Inspect the saved instructions: the same three accounts, three slides, facts versus questions, Zava PowerPoint branding guidance, and draft-only customer follow-ups. Find skills under **Plugins → Cowork**; this one may appear as **weekly-deal-review**. A skill is reusable instructions and a procedure, **not model retraining**.

<details>
<summary>Help: find and inspect the saved skill</summary>

Open **Plugins → Cowork → Manage all → weekly-deal-review**. If its tile is offscreen in the Added row, use the right arrow or **Manage all**. Inspect the actual instructions in **OneDrive → My files → Documents → Cowork → skills → weekly-deal-review → SKILL.md** in your training account.

If the skill page says it could not verify `SKILL.md` in OneDrive, reload once, then check the existing file there. An inventory entry alone does not verify its contents. Do not delete Cowork folders or create duplicate skills to clear the warning. If the file is absent or unreadable, ask your facilitator before continuing to skill reuse.

</details>

<picture><source media="(prefers-color-scheme: dark)" srcset="images/saved-skill-dark.webp"><img src="images/saved-skill.webp" alt="The saved weekly-deal-review skill"></picture>

```text
Run Weekly Deal Review every Monday at 8:30 a.m. and email me the slides. Keep the customer emails as drafts for me to review.
```

Cowork updates the existing job with an **Edit scheduled task** card. Check **Monday, 8:30 a.m., your own email recipient, and customer emails kept as drafts**. Confirm the time zone in Cowork's reply; the **Automations** list does not show it. Compare **Next run** with the recurrence; if they disagree, flag it with your facilitator before relying on delivery. For an update, complete **Next → Review permissions → Approve** when offered, with email permission limited to your account. Approving adds an **Always allowed** permission to email you, listed in the task's **Workspace** panel. A new schedule uses **Schedule**; some tenants show **Save** or **Activate** instead. Keep only one Monday review schedule.

When offered, **Run once now**, **Activate and run now**, or a preview lets you test without waiting for Monday. Leave it off if you only want the scheduled run. Any test email goes only to your training account. The first scheduled run may pause for your approval, for example to update the deck or use the CRM connection. Check **Automations → Runs** afterwards; setup is not proof of future execution.

**Quick check:** Does saving a skill start a recurrence? **No. The skill is the how; an activated schedule is the when.**

Return to the task, type the command below and select **Send** to check its cost:

```text
/cost
```

The command is free and shows **approximate cumulative task usage**, not an invoice or advance estimate. One Copilot Credit is roughly **US$0.01 at the standard pay-as-you-go rate**; pricing, discounts and tenant arrangements vary.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/task-cost-dark.webp"><img src="images/task-cost.webp" alt="Example cumulative task usage, not a fixed lab cost"></picture>

**Core lab complete.** [Take it with you](#-take-it-with-you), or continue with the optional exercises below.

## 📝 Record: log the call and commitment

**Optional · 8 minutes · Dataverse, PowerPoint and Outlook**

Return to the **pipeline-review Cowork task**, not the Copilot Chat session with Zava Sales Agent (MCS). Send:

```text
Just spoke with Riley at Northstar about the $250K renewal. They need a phased rollout plan before final approval, and I promised to send it by next Friday. Create a completed phone call with that recap and a task for me to send the plan. Link both to the renewal.
```

Review the **$250K Northstar renewal**, recap, task owner and calendar date for **next Friday** before approving. Prefer one-time **Approve/Allow** while learning. Session-wide always-allow, if offered, reduces future prompts for that permission; it does not remove your responsibility to review.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/dataverse-approval-dark.webp"><img src="images/dataverse-approval.webp" alt="Cowork history after approval, with separate Dataverse actions and the saved phone-call and task details"></picture>

This example shows the actions **after approval**, followed by the saved records and disclosed omissions.

Creating the call, completing it and creating the task can need separate approvals. Verify the phone call is **Completed**, the task is assigned to you with the right date, and both records are linked to the renewal. If a write fails, read the error and check for an existing record before retrying.

Check any disclosed omissions too. A completed status does not mean every field was populated; ask your facilitator before treating omitted details as complete.

Then send:

```text
Update my slides with what we learned from Riley, and change the draft email to her into a recap of our call. Mention that I’ll send the rollout plan by the deadline on my task.
```

Check the updated slides and Riley's unsent draft. The deadline must match the **saved task**, not a new interpretation of “next Friday.” CRM can display a different time zone from Cowork. If the earlier Northstar draft was for another contact and deal, Cowork may create a separate Riley draft rather than replace it. Check the recipient and keep both emails unsent.

**Quick check:** What proves completion? **The returned records and their actual status, owner, due date and relationship**, not just an acknowledgment.

## 🧠 Improve: learn from feedback

**Optional · 6 minutes · Work IQ and skill maintenance**

Send the complete prompt in the same task:

```text
Every Friday afternoon, look back at this week’s deal review and the feedback my manager gave me—in comments on the deck, the review meeting recording or transcript, Teams, and email.

Use that feedback to improve the Weekly Deal Review skill so next week’s review gets better without me repeating the same instructions. Pick up on what they wanted more or less of, which questions they kept asking, and what helped them make decisions. Distinguish lasting preferences from requests that only apply to a particular deal or week.

In the email you send with my weekly review, coach me based on previous feedback too: what to prepare, which questions my manager is likely to ask, and how I can present the deals more clearly. Keep it specific to that week’s deals and point out where I’ve addressed earlier feedback.

Update the skill automatically and send me a short recap of what changed, with links to the feedback behind it. Keep the previous version so we can undo changes. Leave the accounts, permissions, and recipients unchanged. If feedback conflicts or you can’t access a source, flag it rather than guessing.
```

If asked, choose **Separate Friday task**. This experience supports one recurring schedule per task: keep Monday at 8:30 a.m., rather than replacing it or adding extra no-op runs. If your training account has no configured manager or review meeting, say so and require it to report the gap without unsupported skill changes. Confirm a Friday afternoon time and time zone; **4:00 p.m. Europe/Paris** is one example.

Cowork may open **Create recurring task** directly with **Run in: New conversation**. Review that Friday job rather than creating another. If it provides handoff text instead, review it and copy it into **New → Cowork**. In either route, check the instructions name **Weekly Deal Review** and your existing deck, require a backup before skill edits, preserve accounts and permissions, keep customer emails as drafts, and send the recap only to you. Complete the Friday schedule confirmation, clearing **Run once now** so it does not immediately execute. Handoff text alone is not a saved schedule.

This configures future work, not a demonstrated learning result. **No accessible feedback** is valid; invented feedback is not. Automatic changes depend on available sources, permissions and successful runs. Skill-file changes may still wait for approval.

Find **Weekly Deal Review** under **Plugins → Cowork** and the separate Monday and Friday schedules under **Automations**. Check the Friday instructions require a dated backup before edits and report missing or conflicting feedback. After a real feedback run, inspect the change recap, source links and saved previous version.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/separate-automations-dark.webp"><img src="images/separate-automations.webp" alt="Separate Monday pipeline-review and Friday skill-improvement schedules"></picture>

**Quick check:** If a transcript cannot be accessed, should Cowork infer the feedback? **No. Flag the gap and use only substantiated feedback.**

## 🧩 Specialize: use the Zava Sales plugin

**Optional · 8 minutes · New Cowork task**

1. Open **Plugins → Cowork**, search for **Zava Sales**, and install/add it if your facilitator has supplied it. If already installed, leave it enabled. This optional plugin is separate from **Zava Sales Agent (MCS)** and the **Zava PowerPoint plugin** already used.
2. Review its skills, connections and prerequisites. The workshop plugin requires **Business apps (preview)**, published by **Microsoft Corporation**. Search for **Business apps**, install it if needed, and select **Connect** using your training identity. Verify **Connected** and leave it enabled. The **Microsoft Dataverse** connection from Delegate is separate and does not satisfy this dependency. Use only the supplied training environment and your own connection.
3. Start **New → Cowork** so the task discovers the plugin. Leave **Auto** selected, with **Auto adjust effort** on.
4. Send:

<picture><source media="(prefers-color-scheme: dark)" srcset="images/zava-sales-plugin-dark.webp"><img src="images/zava-sales-plugin.webp" alt="The enabled Zava Sales plugin and its two skills"></picture>

```text
Can you catch up on this week’s activity and help me get the CRM up to date?

One thing I haven’t logged anywhere: I had lunch with Morgan Patel from Northstar last Friday. She said they’re planning to grow by 20% next year. Add a note to Northstar so we remember to bring that up in our next account review.

She also mentioned her friend Jamie Chen, who runs purchasing at Summit Youth Sports. They’re adding six youth leagues next season and looking for a supplier for custom team kits. Morgan offered to introduce us next week. Can you create a lead and add a task for me to follow up with Morgan about the introduction next week. I don’t have Jamie’s contact details yet.
```

If asked, confirm the three requested records, your intended follow-up date and time zone. Review each proposed write and inspect the saved account note, lead and task. The **20% growth** is attributed to Morgan; Jamie's email and phone stay unknown; the introduction follow-up is with **Morgan**.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/zava-created-records-dark.webp"><img src="images/zava-created-records.webp" alt="Readback of the saved Northstar note, Jamie Chen lead and introduction follow-up task"></picture>

A plugin can combine **skills, connectors, or both**. It supplies business guidance as well as tools, without bypassing your permissions. Follow the **Zava Sales Hub** link if recommended, or open [Zava Sales Hub](https://aka.ms/ZavaSalesHub): a purpose-built app can be the best place to manage the results.

If Zava Sales is missing from the catalog, skip this optional extension and ask your facilitator rather than installing a lookalike. The core lab needs Zava Sales Agent (MCS), the Zava Sales Hub CRM app, Microsoft Dataverse and Zava PowerPoint, not this additional plugin. Before rerunning the prompt, check for existing records to avoid duplicates.

**Quick check:** Should Cowork generate a plausible email address for Jamie? **No. Unknown details remain unknown.**

## 🚀 Take it with you

**Copilot Chat** finds work-file evidence and prepares a call brief. Mention a specialist **agent** for business actions in the same chat, then confirm and inspect the saved records. **Cowork** coordinates work across files and tools. A **skill** saves the method, an **automation** schedules it, and a **plugin** supplies connected capabilities and guidance such as Zava's PowerPoint branding.

Which recurring task in your own work deserves a playbook like this?

Explore more scenarios in the **[Cowork Demo Hub](https://aka.ms/CoworkDemoHub)**.

**Before leaving:** open **Automations** and pause the Monday review and any Friday feedback schedule **you created for this lab**, unless your facilitator asks you to keep them running. This prevents unattended credit usage and training emails. To revoke the email permission too, select **X** next to its **Always allowed** entry in the task's **Workspace** panel. Do not change unrelated automations. Resetting the lab's checkmarks does not pause Cowork.

### Product guidance

- [Get started with Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started)
- [Using Cowork, approvals, skills and scheduled tasks](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
- [Models and effort](https://learn.microsoft.com/en-us/copilot/cowork/cowork-models)
- [Plugins](https://learn.microsoft.com/en-us/copilot/cowork/cowork-plugins)
- [Dataverse data in Copilot](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-data-copilot)
- [Copilot Credits and /cost](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-copilot-credits-cost)

Product UI and available capabilities can vary by tenant. Screenshots show the training experience; generated results and calendar dates will differ.
