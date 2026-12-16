# Customer Conversation Harness

Follow this lab in [Copilot & Agents Bootcamp](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/).

You'll build a Customer Assist Agent for a coffee subscription service, add a cancellation specialist and test how requests reach that specialist. You'll also try voice conversations. Adding other specialists is optional.



## 🧭 Lab Details

| Level | Persona | Duration | Finish line |
| --- | --- | --- | --- |
| 200 | Maker | 30 minutes | A primary agent, cancellation specialist, two skills and a chat-and-voice conversation. |

Exercises Build, Route and Speak take about 30 minutes; exercise Extend is optional.

![Zava Coffee Subscription Assistant with an intent skill connected to Subscription Cancellation with a cancellation skill.](images/canvas-one-subagent.webp)

*Your finish line: an unpublished Zava Coffee assistant with one cancellation specialist and a skill on each agent.*

## 📚 Table of Contents

- [Prerequisites](#-prerequisites)
- [Exercise inputs](#-exercise-inputs)
- [Build: Give the primary agent a clear job](#-build-give-the-primary-agent-a-clear-job)
- [Route: Give cancellation to a specialist](#-route-give-cancellation-to-a-specialist)
- [Speak: Try the voice experience](#-speak-try-the-voice-experience)
- [Extend: Add three optional specialists (optional)](#-extend-add-three-optional-specialists-optional)
- [Take it with you](#-take-it-with-you)
- [Product guidance](#-product-guidance)

## 🔑 Prerequisites

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

Prepare these separately before the timed exercise:

- Access to [Copilot Studio preview](https://copilotstudio.preview.microsoft.com/) in an environment offering **Customer conversation agent**.
- Permission to create agents in that environment.
- Copilot Studio access and billing capacity for the preview.

No live subscription backend, production phone number or contact-center deployment is required.

</details>



## 📋 Exercise inputs

- Use your assigned **training account** in [Copilot Studio preview](https://copilotstudio.preview.microsoft.com/). Check that the environment picker at the top right shows the environment your facilitator assigned; switch to it if needed.
- For the voice exercise, have a microphone and speakers or headset, and allow microphone access in the browser. If audio is unavailable, use Web Chat or watch the facilitator.

## 🔎 Build: Give the primary agent a clear job

**10 minutes · Copilot Studio preview**

Create the primary agent, give it general and voice instructions, and see how it handles a cancellation request before any specialist exists.

**Outcome:** A saved primary agent with General and Voice instructions, an identify-caller-intent skill, and a first chat test before any specialist exists.

### 1. Choose the customer-conversation creation option

Open [Copilot Studio preview](https://copilotstudio.preview.microsoft.com/) and sign in with your lab account. Check that the environment picker at the top right shows your assigned environment. Close any first-run notices; if a notice has a checkbox, select it first. Select **Agents**, then **More create options** (the arrow beside **New agent**), and choose **Customer conversation agent**.

**Customer conversation agent** builds a Customer Assist Agent, which is in preview. Do not choose either **Agent** option; they build a different type of agent. If **Customer conversation agent** is missing, ask your facilitator.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/new-agent-menu-dark.webp"><img src="images/new-agent-menu.webp" alt="The More create options menu lists Customer conversation agent, Microsoft Copilot agent and two options labelled Agent, tagged Uses Copilot Credits and Standard."></picture>

*Choose Customer conversation agent. Both Agent options and Microsoft Copilot agent build other types of agent.*

### 2. Create a distinctively named agent

Leave the description box empty. Under **Start from scratch**, select **Create agent**. In the naming dialog, enter the name below and select **Create**. If an agent with this name already exists, add your initials. Wait until provisioning finishes and fields become editable.

**Agent name**

```text
Zava Coffee Subscription Assistant
```

### 3. Open the primary agent

On **Build**, open the primary agent card.

### 4. Describe the concierge role

Select **Description**, paste the text below and select **Save** for that field.

**Primary agent · Description**

```text
Acts as a concierge for Zava customers, helping them enroll in new coffee subscriptions, manage account and billing details, adjust delivery preferences, or cancel subscriptions by routing each request to the right specialist.
```

### 5. Set the cross-channel instructions

Select **Instructions**. On the **General** tab, paste the instructions below. They name four specialists; you create only the cancellation specialist here, and the other three are optional at the end of the lab.

**Primary agent · General instructions**

```text
## Purpose
You are the main voice assistant for Zava Coffee subscriptions. Your role is to greet callers, understand their needs, collect essential details, and route them seamlessly to the right specialist sub-agent for subscription enrollment, account management, delivery adjustments, or cancellations.

## General Guidelines
- Be friendly, concise, and conversational.
- Confirm understanding by paraphrasing the caller's request.
- Collect shared prerequisites early (like `customerId`, `subscriptionId`, or `email`).
- Route silently to the appropriate sub-agent once you have the needed details.
- Never announce internal routing or department names.

## Routing Rules
- **New Subscription Enrollment** → Route to **Subscription Enrollment & Setup** once you confirm the caller wants to start a new subscription and collect their `email`, preferred coffee type, and delivery frequency.
- **Account or Billing Management** → Route to **Account & Billing Management** after confirming the caller's `customerId` and verifying which billing or payment detail they want to update.
- **Delivery Changes (dates, quantities, frequency)** → Route to **Delivery Scheduling & Adjustments** once you have the `subscriptionId` and the desired change details.
- **Pause or Skip Deliveries** → Also handled by **Delivery Scheduling & Adjustments**; confirm the `subscriptionId` and the pause duration.
- **Cancel Subscription** → Route to **Subscription Cancellation** after confirming the `subscriptionId` and reason for cancellation.

Shared prerequisites: `customerId`, `subscriptionId`, and `email` are required by multiple sub-agents. Collect and confirm these early, then pass them along silently to the sub-agent that needs them.

If a caller's request doesn't match any known intent, ask one clarifying question to determine whether it relates to subscription setup, account management, delivery, or cancellation before routing.
```

### 6. Add voice-only guidance

Under **Instructions**, select **Voice**, paste the guidance below, leave **Chat** unchanged, then select **Save**. Voice adds guidance on top of General; it does not replace it.

**Primary agent · Voice instructions**

```text
## Voice interaction guidelines
- Speak in short, natural turns.
- Confirm understanding by paraphrasing.
- Spell back critical data (names, phone numbers, confirmation codes) digit-by-digit.
- Ask one question at a time.
- Avoid reading long lists, URLs, or markdown aloud.
- Gracefully handle speech-recognition errors, silence, barge-in, and requests to repeat.
```

In some versions this tab is called **Speech**.

You can ignore **Human handoff** and its **Needs setup** status; this lab doesn't use it.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/voice-instructions-dark.webp"><img src="images/voice-instructions.webp" alt="Voice tab with short-turn, spell-back and one-question-at-a-time instructions and a Save control."></picture>

*Voice is extra guidance for calls. General remains active across channels.*

### 7. Add the intent procedure

Next to **Skills**, select **+**. In **Add skill**, select **Generative**. Set **Skill name** to `identify-caller-intent` and **Description** to `Determines what the caller wants to do with their coffee subscription before routing.` Paste the text below into **Instructions**, then select **Add skill**.

**identify-caller-intent · Instructions**

```text
### Purpose
Identify whether the caller wants to enroll, manage billing, change delivery, pause, or cancel.
### Steps
1. Greet the caller and ask what they'd like help with.
2. Listen for keywords like 'new subscription', 'billing', 'delivery', 'pause', or 'cancel'.
3. Confirm understanding by paraphrasing.
4. Collect shared prerequisites (`customerId`, `subscriptionId`, `email`).
5. Route silently to the correct sub-agent.
```

### 8. Start with an open request

Save your changes, then select **Preview**. Preview opens on **Voice Call**; select **Web Chat**. Send the message below and wait for a reply. The agent greets you and asks what you need help with.

**Web Chat · Baseline greeting**

```text
Hi, I need help with my coffee subscription
```

### 9. Observe the primary without a specialist

Send the cancellation request below, then view **Activity map**. The primary agent asks for details such as your subscription ID and handles the request itself; no sub-agent appears yet. You'll compare this with the next exercise.

**Web Chat · Before the specialist**

```text
I want to cancel my subscription
```

<picture><source media="(prefers-color-scheme: dark)" srcset="images/test-cancel-no-subagent-dark.webp"><img src="images/test-cancel-no-subagent.webp" alt="The primary agent requests subscription ID and cancellation reason while Activity map shows model response generation, not a sub-agent."></picture>

*Before you add the specialist, the primary agent handles the cancellation request itself.*

### Reveal: Why did the primary keep the request?

**Instructions can name a specialist, but the agent routes only to a specialist that exists.**

The baseline asked for cancellation details without invoking a sub-agent. **General** establishes the concierge role, **Voice** adds channel-specific guidance, and the **Generative skill** supplies a reusable procedure. They do not create the four specialists mentioned in the instructions.

Customer request → Intent procedure → Primary response while no specialist exists

### Quick check

Does naming Subscription Cancellation in General instructions create that specialist?

- Yes; the routing rules automatically create it.

- No; add the sub-agent and save its description and instructions.

<details>
<summary>Check your answer</summary>

- **Not quite: Yes; the routing rules automatically create it.** No. The baseline trace has no specialist invocation because you have not created a sub-agent.
- **Correct: No; add the sub-agent and save its description and instructions.** Correct. Routing needs an available specialist with an appropriate description; the next exercise adds it.

</details>

### If you get stuck

- **The creation option is missing or fields are disabled.** Confirm the preview URL and assigned environment. Wait for provisioning if fields are disabled. Ask the facilitator about missing access.

- **Preview doesn't show your latest edit.** Save each edited field, select **New test session** at the top right and repeat the same scenario. Preview uses saved changes.

## 🔎 Route: Give cancellation to a specialist

**12 minutes · Copilot Studio preview**

Add a cancellation specialist, test a cancellation conversation and check in Activity map that the specialist handled it.

**Outcome:** A cancellation specialist with its own skill, plus an Activity map comparison of cancellation and delivery requests.

### 1. Create and name the specialist

In **Build**, select **Add a sub-agent**. Wait for **New Sub-Agent** to finish provisioning. Select its title, enter the exact name below and click the **Save** button. Keep this spelling: the primary routing rules refer to it.

**Sub-agent name**

```text
Subscription Cancellation
```

### 2. Describe when to route here

Select **Description**, paste the text and select **Save** for that field. The primary uses this description when choosing a specialist. You do not need to add the policy knowledge it mentions.

**Subscription Cancellation · Description**

```text
Handles cancellation requests; includes the `Cancel Subscription Flow` skill and uses coffee subscription policy knowledge.
```

### 3. Give the specialist a bounded procedure

Open **Instructions**, paste the text and select **Save** for that field. Keep the **Demo Mode** section in the instructions: it asks for confirmation and simulates a result without connecting a backend.

**Subscription Cancellation · Instructions**

```text
### Purpose
Assist callers in canceling their coffee subscription.
### General Guidelines
- Handle only cancellation requests.
- Required inputs: `subscriptionId` and reason for cancellation.
- Confirm cancellation before finalizing.
- If the caller asks about billing or delivery, route back to the root agent silently.
### Steps
1. Confirm the caller's `subscriptionId`.
2. Ask for the reason for cancellation.
3. Confirm understanding and process cancellation.
4. Provide confirmation code and final delivery details.
### Error Handling
If the subscription cannot be canceled immediately, explain the next available cancellation date and confirm acceptance.
### Demo Mode
This is a demo with no backend system. Finish the whole cancellation yourself before you return to the main conversation:
- Once you have the `subscriptionId` and the reason, ask the caller to confirm with yes or no, and wait for the answer.
- When the caller says yes, reply in the same turn with a simulated success: a confirmation code like ZC-12345 and that the final delivery ships within 3 business days.
- Return to the main conversation only after you have given the confirmation code, or when the caller asks about something other than cancellation.
```

### 4. Add the cancellation skill

In the specialist panel, select **+** beside **Skills**. In **Add skill**, select **Generative**. Set **Skill name** to `cancel-subscription-flow` and **Description** to `Guides callers through canceling their coffee subscription.` Paste the text into **Instructions**, then select **Add skill**.

**cancel-subscription-flow · Instructions**

```text
### Purpose
Help callers cancel their subscription.
### Steps
1. Ask for the `subscriptionId`.
2. Confirm the reason for cancellation.
3. Verify and process the cancellation.
4. Provide confirmation code and any final delivery information.
```

### 5. Check the saved build

Close the panel. You now see the primary agent connected to **Subscription Cancellation**, with the skills **Identify caller intent** and **Cancel subscription flow** on their cards.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/canvas-one-subagent-dark.webp"><img src="images/canvas-one-subagent.webp" alt="Zava Coffee Subscription Assistant with an intent skill connected to Subscription Cancellation with a cancellation skill."></picture>

*The saved build contains the primary agent and its cancellation specialist.*

### 6. Begin the four-message test

Select **Preview** → **Web Chat**, then **New test session** at the top right. Send this first message. Wait for each reply before the next message; do not paste all four together.

**Web Chat · Original sequence 1 of 4**

```text
I want to cancel my subscription
```

Look for a confirmation request followed by a simulated cancellation code.

### 7. Supply the subscription ID

When asked for the subscription, send the fictional identifier below and wait for the next reply.

**Web Chat · Original sequence 2 of 4**

```text
SUB-1042
```

### 8. Supply the reason

When asked for the reason, send the text below. Wait for the confirmation question.

**Web Chat · Original sequence 3 of 4**

```text
I am moving abroad
```

### 9. Confirm only when asked

When the agent asks you to confirm cancellation, send the response below.

**Web Chat · Original sequence 4 of 4**

```text
Yes, please cancel it
```

The agent replies with a simulated confirmation code, such as **ZC-10421**, and says the final delivery ships within **3 business days**. Wording varies, and no real subscription changes.

### 10. Retry in one message only if the conversation stalls

Skip this step if you received a confirmation code. If the conversation stalled, select **New test session** and retry once with `I want to cancel my subscription. My subscription ID is SUB-1042, and I am moving abroad.` When asked, send `Yes, please cancel it`. If this also stalls, stop and ask your facilitator.

Use this recovery only if the conversation stalls.

### 11. Read the complete trace

In **Activity map**, find the **Subscription Cancellation** entry and the final **Return To Main Conversation Tool** entry, which shows the specialist handed the conversation back.

While the specialist waits for your next reply, its rows in **Activity map** can show a red **Cancelled** status. This is expected; look for the final **Completed** return after you confirm.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/test-cancel-routed-dark.webp"><img src="images/test-cancel-routed.webp" alt="Separate subscription ID, reason and confirmation turns produce simulated ZC-12345 while nested activity shows a Cancelled action followed by a Completed return."></picture>

*The cancellation specialist asks for confirmation and returns a simulated cancellation code.*

### 12. Compare with a delivery request

Select **New test session** and send the delivery question below. Inspect **Activity map** again. Without a delivery specialist, the primary handles this request itself. It may offer to help and ask for your subscription ID, but it cannot change the delivery. The optional Extend exercise adds a delivery specialist.

**Web Chat · Delivery without a specialist**

```text
Can I change my delivery date to next Friday?
```

### Reveal: What counts as evidence of routing?

**Check both the reply in chat and the specialist entries in Activity map.**

The saved **Description** helps the primary choose a specialist; **Activity map** shows when the specialist starts and when it hands the conversation back. The confirmation is simulated; no real system changes.

Intent and required inputs → Specialist invocation → Confirmation and simulated result → Return to primary

### Quick check

How can you see which specialist handled a request?

- The presence of a specialist on the build canvas shows it handled the request.

- Activity map shows the specialist invocation and return.

<details>
<summary>Check your answer</summary>

- **Not quite: The presence of a specialist on the build canvas shows it handled the request.** The build canvas shows the configuration, not the route taken by a conversation.
- **Correct: Activity map shows the specialist invocation and return.** Correct. Read the specialist activity alongside the customer reply to understand the route.

</details>

### If you get stuck

- **The cancellation does not route.** Check the exact specialist name and saved **Description**. Save all edits and use a fresh test session. If it still does not route, ask the facilitator.

- **The test pane reports TelephonyBadRequest or another error.** Select **New test session** and retry once. If it persists, ask your facilitator.

## 🔎 Speak: Try the voice experience

**8 minutes · Copilot Studio preview**

Try the same cancellation conversation in Voice Call and compare it with chat.

**Outcome:** A spoken cancellation conversation with a visible transcript.

### 1. Prepare audio and select Voice Call

Connect a microphone and speakers or a headset. In **Preview**, select **Voice Call**.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/voice-call-panel-dark.webp"><img src="images/voice-call-panel.webp" alt="Voice Call selected with the call control and an empty Live Transcript displaying Not connected."></picture>

*Select Start voice conversation to begin the call.*

### 2. Connect and check the transcript

Select **Start voice conversation** and allow microphone access if asked. After a few seconds, the agent greets you and **Live Transcript** shows the conversation.

If the call shows **Call ended** after a few seconds and **Live Transcript** stays empty, check that the browser can use your microphone: allow microphone access, check the selected audio device and select **Start voice conversation** again. If the call still ends, use **Web Chat** or watch the facilitator.

### 3. Speak the cancellation request

Say **“I want to cancel my subscription.”** Watch whether **Live Transcript** records what you said.

### 4. Provide details and confirm

When asked, say your subscription ID, for example **“S U B one zero four two”**, then a reason such as **“I’m moving abroad”**. Confirm when asked.

### 5. Compare voice with chat

Notice how the agent speaks compared with chat: short turns, one question at a time, identifiers read back clearly and no markdown read aloud. **Live Transcript** ends with a simulated confirmation code.

### 6. End the call and leave a draft

Select **End conversation**.

### Reveal: How does Voice build on General instructions?

**The task stays the same; the channel changes the delivery.**

**Voice** layers speaking guidance over **General**. Pauses, clear identifiers and one question at a time make the same conversation easier to follow aloud.

General instructions → Voice guidance → Spoken test and transcript → End conversation

### Quick check

What changes when you add Voice instructions?

- Voice replaces the General instructions.

- Voice adds speaking guidance to the same task.

<details>
<summary>Check your answer</summary>

- **Not quite: Voice replaces the General instructions.** Voice adds to General instructions rather than replacing them.
- **Correct: Voice adds speaking guidance to the same task.** Correct. The cancellation procedure stays the same while its spoken delivery changes.

</details>

### If you get stuck

- **There is no sound or microphone input.** Check browser microphone permission and the selected audio device, then try the call again. If audio remains unavailable, end the call and use Web Chat or watch the facilitator.

## 🔎 Extend: Add three optional specialists (optional)

**Optional · 15 minutes · Copilot Studio preview**

Extend the primary agent to enrollment, billing and delivery using the same specialist pattern.

**Outcome:** Three additional draft specialists and a routing test for each.

### 1. Reuse the specialist pattern

Create three more sub-agents the same way you created **Subscription Cancellation**. For each one, select **Add a sub-agent**, rename **New Sub-Agent** to the exact name given and select **Save**, save its **Description** and **Instructions**, then add a **Generative** skill. The next steps give the text for each sub-agent.

Keep the Demo Mode section in the instructions: these specialists simulate actions without a connected backend.

### 2. Name the enrollment specialist

Create the first optional sub-agent, enter this exact name and select **Save**.

**Enrollment · Name**

```text
Subscription Enrollment & Setup
```

### 3. Describe enrollment requests

Paste into the enrollment specialist’s **Description** and select **Save**.

**Enrollment · Description**

```text
Handles new coffee subscription sign-ups; includes the `Create New Subscription` skill and uses subscription setup knowledge.
```

### 4. Set the enrollment instructions

Paste into **Instructions** and select **Save**. The requested payment details must remain fictional; this is a simulated enrollment.

**Enrollment · Instructions**

```text
### Purpose
Assist callers in enrolling in a new Zava coffee subscription.
### General Guidelines
- Handle only new subscription requests.
- Required inputs: `email`, preferred coffee type, delivery frequency, and payment method.
- Confirm all details before finalizing enrollment.
- If the caller asks about billing or delivery changes, route back to the root agent silently.
### Steps
1. Confirm the caller wants to start a new subscription.
2. Gather required inputs.
3. Verify coffee preferences and delivery frequency.
4. Confirm payment method.
5. Summarize and confirm the subscription details.
6. Provide a confirmation code or next delivery date.
### Error Handling
If any required input is missing, ask for it clearly and confirm before proceeding.
### Demo Mode
This is a demo with no backend system. After the caller confirms, simulate success: give a confirmation code like ZC-12345.
```

### 5. Add the enrollment skill

Select **+** beside **Skills** → **Generative**. Set **Skill name** to `create-new-subscription` and **Description** to `Guides callers through creating a new Zava coffee subscription.` Paste these **Instructions** and select **Add skill**.

**create-new-subscription · Instructions**

```text
### Purpose
Help callers create a new Zava coffee subscription.
### Steps
1. Ask for the caller's `email` and preferred coffee type.
2. Confirm delivery frequency and quantity.
3. Collect payment details.
4. Review and confirm all information.
5. Provide confirmation code and expected first delivery date.
```

### 6. Name the billing specialist

Create the second optional sub-agent, enter this exact name and select **Save**.

**Billing · Name**

```text
Account & Billing Management
```

### 7. Describe account and billing requests

Paste into the billing specialist’s **Description** and select **Save**.

**Billing · Description**

```text
Manages customer account and billing details; includes the `Update Payment Method` skill and uses billing procedures knowledge.
```

### 8. Set the billing instructions

Paste into **Instructions** and select **Save**. Use only fictional payment details.

**Billing · Instructions**

```text
### Purpose
Assist callers with updating account or billing information.
### General Guidelines
- Handle only account and billing requests.
- Required inputs: `customerId`, `email`, and payment details.
- Confirm changes before saving.
- If the caller asks about delivery or cancellation, route back to the root agent silently.
### Steps
1. Confirm the caller's identity using `customerId`.
2. Ask what they want to update.
3. Collect and confirm the new payment or contact information.
4. Save and confirm the update.
### Error Handling
If payment details are incomplete, ask for the missing fields and confirm before proceeding.
### Demo Mode
This is a demo with no backend system. After the caller confirms, simulate success: give a confirmation code like ZC-12345.
```

### 9. Add the payment-method skill

Select **+** beside **Skills** → **Generative**. Set **Skill name** to `update-payment-method` and **Description** to `Helps callers update the payment method on their coffee subscription.` Paste these **Instructions** and select **Add skill**.

**update-payment-method · Instructions**

```text
### Purpose
Assist callers in updating their payment method.
### Steps
1. Ask for the `customerId` and current payment method.
2. Collect the new payment details.
3. Confirm accuracy and save changes.
4. Notify the caller of the successful update.
```

### 10. Name the delivery specialist

Create the third optional sub-agent, enter this exact name and select **Save**.

**Delivery · Name**

```text
Delivery Scheduling & Adjustments
```

### 11. Describe delivery requests

Paste into the delivery specialist’s **Description** and select **Save**.

**Delivery · Description**

```text
Handles delivery date, quantity, frequency changes, and pauses; includes the `Modify Delivery Schedule` skill and uses delivery schedule options knowledge.
```

### 12. Set the delivery instructions

Paste into **Instructions** and select **Save**. Keep the simulated success in Demo Mode.

**Delivery · Instructions**

```text
### Purpose
Assist callers in changing delivery dates, quantities, or frequency, and pausing or skipping deliveries.
### General Guidelines
- Handle only delivery-related requests.
- Required inputs: `subscriptionId` and the desired change details.
- Confirm all changes before saving.
- If the caller asks about billing or cancellation, route back to the root agent silently.
### Steps
1. Confirm the caller's `subscriptionId`.
2. Ask what change they want (date, quantity, frequency, pause).
3. Record and confirm the new schedule.
4. Summarize and confirm the next delivery date.
### Error Handling
If the requested date or quantity is unavailable, offer the nearest available option.
### Demo Mode
This is a demo with no backend system. After the caller confirms, simulate success: give a confirmation code like ZC-12345.
```

### 13. Add the delivery skill

Select **+** beside **Skills** → **Generative**. Set **Skill name** to `modify-delivery-schedule` and **Description** to `Helps callers change, pause, or skip deliveries on their coffee subscription.` Paste these **Instructions** and select **Add skill**.

**modify-delivery-schedule · Instructions**

```text
### Purpose
Help callers adjust their delivery schedule.
### Steps
1. Ask for the `subscriptionId`.
2. Ask what change they want (date, quantity, frequency, pause).
3. Confirm the new schedule.
4. Save and confirm the update.
```

### 14. Test each optional route independently

Save all fields and close the panel. Check for four specialists including cancellation. In **Preview** → **Web Chat**, select **New test session** before each test below. Answer follow-up questions with fictional details, then check **Activity map** for the expected specialist.

| Send | Expected specialist to verify |
| --- | --- |
| `Can I change my delivery date to next Friday? My subscription ID is SUB1042.` | Delivery Scheduling & Adjustments |
| `I want to start a new coffee subscription. My email is alex@contoso.com, medium roast, every two weeks.` | Subscription Enrollment & Setup |
| `I need to update my credit card. My customer ID is C-7781.` | Account & Billing Management |

The delivery request that the primary agent handled itself in the Route exercise now goes to **Delivery Scheduling & Adjustments**.

All confirmations are simulated; nothing changes in a real system.

### Reveal: What changed when the specialists became available?

**The primary agent can hand more jobs to specialists instead of handling every procedure itself.**

Each new specialist has a narrow description, its own instructions and a reusable skill. Adding a specialist makes a route possible; **Activity map** shows whether the agent actually used it.

Request type → Matching specialist description → Specialist procedure → Simulated result and return

### Quick check

What should demonstrate that delivery now uses its specialist?

- The primary instructions mention the specialist’s name.

- A fresh delivery conversation and Activity map showing the specialist invocation and return.

<details>
<summary>Check your answer</summary>

- **Not quite: The primary instructions mention the specialist’s name.** That name was present before the specialist existed. Instructions alone do not prove execution.
- **Correct: A fresh delivery conversation and Activity map showing the specialist invocation and return.** Correct. Activity map shows which specialist handled the request.

</details>

### If you get stuck

- **An optional request remains with the primary.** Verify the exact specialist name, save its **Description** and other edited fields, then start a fresh test session. If the request still does not route, ask the facilitator.

## 🎒 Take it with you

You built a Zava Coffee assistant, connected its cancellation specialist, and explored chat and voice interactions. Keep the agent as a draft for further development.

- **Separate responsibility:** The primary identifies intent; a specialist owns a bounded job and its skill.

- **Inspect the route:** Use saved descriptions, the actual conversation, and the specialist invocation and return to explain behavior.

- **Adapt to the channel:** General instructions define the task; Voice instructions shape how the agent speaks and listens.

- **Keep the safety boundary:** Demo Mode is simulation. A code is not proof of a backend change, and no real payment details belong here.

**Reflect:** Which customer task in your work deserves a specialist, and what evidence would you require before replacing its simulated result with a real action?

**Cleanup:** End any voice conversation and leave your agent unpublished. Follow the facilitator’s retention guidance before deleting anything.

## 📖 Product guidance

- [Create an agent with the Customer Conversation harness](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/build-new-agent-customer-conversation)

- [Configure details and channel-specific instructions](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-instructions-customer-conversation)

- [Create a Generative or Topic skill](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-create-customer-conversation)

- [Add a sub-agent](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/sub-agents-add-customer-conversation)

- [Preview and test chat, voice and routing](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/preview-test-customer-conversation)

- [Customer Conversation harness overview, preview and billing](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/overview-customer-conversation)

Product UI and available capabilities can vary by tenant, and generated replies can differ from the screenshots.
