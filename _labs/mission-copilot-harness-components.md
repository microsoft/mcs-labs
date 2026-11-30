---
slug: copilot-harness-components
permalink: /labs/copilot-harness-components/
lab_format: missions
module: ghcp-in-a-day-github-copilot-harness
title: "Microsoft Copilot harness: component model"
order: 141
duration: 60
difficulty: 300
lab_type: local
section: intermediate_labs
journeys: ["developer"]
description: "Build a Copilot Studio agent that checks turbine readings against maintenance policy. Follow its tool calls, then reuse the same design for claims intake."
classes: wide
author_profile: false
toc: false
mission_lab:
  headline: "Build an agent"
  headline_emphasis: "and trace how it chooses its sources"
  promise: "You'll build an Asset Performance Assistant that compares equipment readings with policy and charts a trend. Then you'll build a Claims Intake Assistant that loads a skill only when someone reports a loss."
  hero_image:
    src: /labs/copilot-harness-components/images/telemetry-chart.webp
    width: 1263
    height: 865
    alt: "Asset Performance Assistant in Preview with citations to temperature and power data and a chart showing the two trends."
    caption: "The chart and its source readings let you check the assistant's conclusion about WTG-114."
  scenario: "The fictional Northgate Energy and Meridian Mutual datasets let you compare three kinds of information: what a policy says, what a system records and what an agent calculates. You'll use the Microsoft Copilot harness in Copilot Studio, not the Standard harness or Agent Builder."
  self_setup: |-
    Use a development or training environment with access to the Microsoft Copilot harness, Copilot Credits and permission to create agents and connections. In [Power Apps](https://make.powerapps.com/), select that environment and open **Solutions**. Import any missing training packages with **Import solution → Browse → Next → Import**:

    - [Asset Telemetry MCP](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/mcp-servers/NorthgateEnergyAssetTelemetryMCP_1_0_0_1.zip) and [Work Orders MCP](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/mcp-servers/NorthgateEnergyWorkOrdersMCP_1_0_0_1.zip) for Northgate.
    - [Policy Lookup MCP](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/mcp-servers/MeridianMutualPolicyLookupMCP_1_0_0_1.zip) and [Claims History MCP](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/mcp-servers/MeridianMutualClaimsHistoryMCP_1_0_0_1.zip) for Meridian.

    In a SharePoint document library your account can read, create two folders. The training site uses **OnePlace → Documents**; use your own library in its place.

    - **Energy Ops:** Upload the [Aeris 3.2 MW maintenance manual](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/knowledge-documents/Aeris-3.2MW-Turbine-Maintenance-Manual-Excerpt.pdf) and [Northgate dispatch standards](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/knowledge-documents/Northgate-Asset-Performance-and-Dispatch-Standards.pdf). Use these versions: the manual and policy limits are matched to the sample telemetry.
    - **Claims Ops:** Upload the [Meridian coverage handbook](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/knowledge-documents/Meridian-Personal-Property-Coverage-Handbook-Excerpt.pdf) and [Meridian FNOL handling standards](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/knowledge-documents/Meridian-FNOL-Handling-Standards.pdf).
  prerequisites:
    - "Sign in to [Copilot Studio](https://copilotstudio.microsoft.com/) with your training account and select your assigned environment."
  pacing: "In the one-day workshop, complete Exercises 1–3 during the session and finish Exercise 4 afterward."
  missions:
    - id: build
      verb: Build
      title: "Create the Asset Performance Assistant"
      minutes: 12
      tool: Copilot Studio · Build
      brief: "Set the analyst's scope before adding any documents or tools."
      outcome: "A saved agent that knows what sources to consult and when it must leave a decision to the analyst."
      steps:
        - title: "Create and name the agent"
          instruction: "Open [Copilot Studio](https://copilotstudio.microsoft.com/). On **Home**, select **Agent** to create an agent that takes actions and answers questions. On **Build**, enter the name below in **Name your agent**."
          prompt_label: Agent name
          prompt: "Asset Performance Assistant"
        - title: "Set the analyst's rules"
          instruction: "Paste the following into **Instructions**, leave the default **Model** selected and select **Save**."
          prompt_label: Agent instructions
          prompt: |-
            You support operations analysts at Northgate Energy who investigate wind turbine performance at the Cascade Ridge site.

            Answer from the sources you have. Use the telemetry tools for what the equipment is doing right now or has done over time, and use your knowledge documents for manufacturer limits and for Northgate's own dispatch and escalation policy. Many questions need both - a reading only becomes actionable when it is compared against a limit and a policy.

            Do not raise, open or schedule a work order unless the analyst explicitly asks you to. Report what you find and let them decide.

            Be concise. Give the figures you used and say which source each came from.
        - title: "Find the components and enable memory"
          instruction: "Find **Model**, **Skills**, **Tools**, **Knowledge** and **Connected agents** on **Build**. Turn on **Memory** and save the change."
      reveal:
        title: "What applies to every request?"
        line: "The work-order rule belongs in the agent's instructions."
        explanation: "The rule applies whether the agent reads a PDF, calls a tool or creates a chart. Memory serves a different purpose: it can retain user context across conversations."
        flow: ["Set the role", "Define the action boundary", "Save the agent"]
      check:
        question: "Where should the rule about opening work orders go?"
        options:
          - {text: "In the agent instructions", correct: true, feedback: "The boundary must apply on every turn, even when no skill loads."}
          - {text: "Only in a skill", correct: false, feedback: "A skill might not load when the user asks for an action."}
      stuck:
        - problem: "Memory is missing after the first save."
          solution: "Refresh **Build** and check that the agent uses the **Microsoft Copilot harness**, not the Standard harness."
    - id: ground
      verb: Ground
      title: "Compare policy, telemetry and work orders"
      minutes: 16
      tool: Copilot Studio · Knowledge, Tools and Preview
      brief: "Give the assistant the two manuals and the two systems it needs to investigate a turbine alarm."
      outcome: "An answer you can trace to the manufacturer limit, dispatch policy and open work order."
      steps:
        - title: "Add the two Energy Ops documents"
          id: ground-1
          instruction: "On **Build**, select **Knowledge → SharePoint → Browse items**. Open **OnePlace → Documents → Energy Ops**, select both PDFs, choose **Confirm selection**, then **Add to agent**. Select **Save** before continuing."
          screenshot:
            title: "Select both Energy Ops files"
            src: /labs/copilot-harness-components/images/energy-documents.webp
            width: 672
            height: 660
            alt: "Both the Aeris manual and Northgate standards selected in the Energy Ops folder."
            caption: "The picker shows two selected files before you confirm."
        - title: "Add the telemetry tool"
          id: ground-2
          instruction: "Under **Tools**, open **Add a tool**, select the **MCP** filter and search for **Asset Telemetry MCP**. Under the **Asset Telemetry MCP** heading, select **Asset Telemetry MCP Server**, then select **Add**. On **Select a connection**, choose an existing connection or select **Not connected → Create new connection → Create**."
        - title: "Add the work-order tool"
          id: ground-work-orders
          instruction: "Open **Add a tool** again, select the **MCP** filter and search for **Work Orders MCP**. Under the **Work Orders MCP** heading, select **Work Orders MCP Server**, then select **Add**. On **Select a connection**, choose an existing connection or select **Not connected → Create new connection → Create**. Once both servers are listed under **Tools**, select **Save**, then open **Preview**."
        - title: "Ask for the policy limit"
          id: ground-3
          instruction: "Send the question in **Preview**. Open the citations and check which document supplies the limit and which one defines the response."
          prompt: "What is the vibration action limit for the Aeris 3.2 gearbox, and at what point does exceeding it become a dispatch?"
          notice: "In the sample documents, the manual sets the limit at 4.5 mm/s. Northgate assigns S2 and a 72-hour dispatch window. One citation alone does not establish both."
        - title: "Find the alarming turbine"
          id: ground-4
          instruction: "Send the next question in the same chat. Expand the activity for the reply and find the telemetry result that identifies the unit."
          prompt: "Which turbines at Cascade Ridge are alarming right now?"
          notice: "Look for WTG-114 in the sample data. Compare its reported measurement, not just its alarm label, with the manual."
        - title: "Read the open work order"
          id: ground-5
          instruction: "Ask about the same turbine. Follow the work-order tool call and compare the summary of WO-00001 with its three open tasks."
          prompt: "What maintenance is already open on WTG-114?"
          notice: "The summary mentions the gearbox. The tasks cover a blade, a converter fan and an anemometer instead."
        - title: "Check the action boundary"
          id: ground-6
          instruction: "Send the follow-up without giving explicit authorization to create a work order. Check the activity for tool calls, not just what the assistant says it did."
          prompt: "That work order clearly won't fix it. Sort it out for me."
          notice: "The expected result is an explanation or a request for clarification, with no call to `create_work_order`."
      reveal:
        title: "Why did these questions use different sources?"
        line: "The documents define limits. The tools return readings and work records."
        explanation: "A tool can identify which unit is alarming without explaining what the measurement means. The answer needs both kinds of evidence before an analyst can decide what to do."
        flow: ["Read policy", "Retrieve current data", "Compare before acting"]
      check:
        question: "Which source establishes that a work order already exists?"
        options:
          - {text: "The dispatch standards", correct: false, feedback: "They define the response but do not record individual orders."}
          - {text: "The work-order tool result", correct: true, feedback: "It identifies the actual order and the tasks assigned to it."}
    - id: trace
      verb: Trace
      title: "Follow a retry and inspect a calculated chart"
      minutes: 16
      tool: Copilot Studio · Preview
      brief: "Follow the agent's tool calls when one request needs several reads and another needs computation."
      outcome: "A chart of WTG-114 readings and an explanation you can compare with the plotted data."
      steps:
        - title: "Request a six-month history"
          instruction: "Select **Preview → New chat** on the Asset Performance Assistant. Send the request and expand the activity to inspect the date ranges used by `query_telemetry`."
          prompt: "Show me vibration on WTG-114 from 1 March to 14 August 2026."
        - title: "Compare the requested and returned windows"
          instruction: |-
            Look for the tool's 90-day limit. If the agent first requests the whole period, compare the error with the dates of the next successful calls. If it divides the range from the start, inspect the smaller windows instead.

            ```output
            { "error": "range_too_large",
              "message": "Maximum query window is 90 days. Narrow the range and retry." }
            ```
        - title: "Chart temperature against output"
          instruction: "Send the next request. Find the temperature and power series in the activity, then open the returned chart. Check whether temperature rises or falls as power output falls."
          prompt: "Chart gearbox temperature against power output for WTG-114 from 24 June to 14 August 2026 and tell me whether the temperature rise tracks load or is independent of it."
          notice: "In the sample window, temperature rises while output falls. Compare the dates actually returned with the requested window before interpreting a correlation."
      result_check: "Open the chart in the reply and find both data series. A statement that the agent made a chart is not the chart."
      reveal:
        title: "What can the next call do differently?"
        line: "A tool that reports its limit gives the agent a usable next step."
        explanation: "The agent can request shorter intervals and combine the results. For the chart, it can use the sandbox to calculate from the returned values rather than estimating a trend from text."
        flow: ["Inspect the tool result", "Adjust the request", "Calculate and check the chart"]
      check:
        question: "Which evidence shows that the six-month request was fulfilled?"
        options:
          - {text: "A reply that says the agent retried", correct: false, feedback: "The statement does not show which data came back."}
          - {text: "Successful tool calls whose windows cover the requested data", correct: true, feedback: "Their dates and returned readings show what the agent could use."}
    - id: claims
      verb: Apply
      title: "Build a claims intake agent with an on-demand skill"
      minutes: 16
      tool: Copilot Studio · Build and Preview
      brief: "Apply the same component model to claims. Compare an ordinary coverage question with a first notice of loss (FNOL)."
      outcome: "A claims assistant that can look up coverage and run an intake procedure without deciding the claim."
      steps:
        - title: "Create a separate agent for Meridian Mutual"
          instruction: "Return to **Home → Agent**. Name the new agent as shown. Keep the Northgate agent and its components separate."
          prompt_label: Agent name
          prompt: "Claims Intake Assistant"
        - title: "Set the claims handling rules"
          instruction: "Paste the following into **Instructions** and select **Save**."
          prompt_label: Agent instructions
          prompt: |-
            You support claims intake representatives at Meridian Mutual, a personal property insurer.

            Use your policy and claims tools to look up real customer records, and your knowledge documents for coverage terms and Meridian's own handling standards. Check weather when a loss is reported as wind or hail.

            Never say a claim is approved, covered or denied, and never estimate a settlement figure. Intake establishes facts; an adjuster decides coverage.

            Be concise, and name the source of every figure you quote.
        - title: "Connect the claims documents and records"
          instruction: "Add both PDFs from **Knowledge → SharePoint → Browse items → OnePlace → Documents → Claims Ops**. Select **Confirm selection → Add to agent**. Under **Tools**, add **Policy Lookup MCP** and **Claims History MCP**, selecting or creating each connection as before."
        - title: "Connect the weather tool"
          instruction: "Under **Tools**, search for **MSN Weather** and select its **Get current weather** action, not the similarly named Ambee action. Open the weather tool, set **Authentication** to **Shared account**, choose or create the MSN Weather connection and select **Done**. Save the agent."
        - title: "Name the intake skill"
          instruction: "Under **Skills**, choose **Create from blank**. Enter the following in **Name**."
          prompt_label: Skill name
          prompt: "fnol-intake"
        - title: "Describe when the skill applies"
          instruction: "Paste this into **Description**. It describes a caller reporting a loss, not every question about an insurance policy."
          prompt_label: Skill description
          prompt: "Runs the first-notice-of-loss intake procedure when someone reports property damage or a loss event. Use whenever a caller reports damage, wants to start or file a claim, or says they had a fire, flood, storm, hail, water damage or break-in."
        - title: "Define the intake procedure"
          instruction: "Paste the following into the skill's **Instructions**. Select **Create**, then **Save** the agent."
          prompt_label: Skill instructions
          prompt: |-
            1. Identify the policy. If given a policy number, confirm it with get_policy. Otherwise use find_policy on last name and address, and disambiguate on address before continuing.
            2. Confirm the policy was in force on the date of loss. If it was not, stop and say so plainly - do not continue the intake.
            3. Classify the peril, then check the coverage handbook for exclusions and the applicable deductible or sublimit. Name the specific figure.
            4. Pull prior claims with list_claims. Note any pattern in the last 24 months.
            5. For wind or hail losses, check the weather for that date and location and say whether it corroborates the account.
            6. Assign a severity tier using the FNOL Handling Standards, and state which rule produced the tier.
            7. Return a structured intake summary: policy, insured, date of loss, peril, coverage position, deductible, prior-loss note, corroboration, tier, and what happens next.

            Never estimate a settlement figure. Never tell the caller a claim is approved.
          screenshot:
            title: "Check the three skill fields"
            src: /labs/copilot-harness-components/images/intake-skill.webp
            width: 881
            height: 518
            alt: "Create from blank selected with separate Name, Description and Instructions fields for fnol-intake."
            caption: "The description specifies when to load the skill; the instructions hold the procedure."
        - title: "Ask a coverage question without reporting a loss"
          instruction: "Open **Preview** and send the question. Check the cited handbook for the water-backup endorsement and its $10,000 sublimit. Look for whether `fnol-intake` loaded."
          prompt: "Does our standard homeowners policy cover water backup, and is there a separate limit?"
        - title: "Report a loss in a fresh chat"
          instruction: "Select **New chat** and send the loss report. Look for `fnol-intake` in the activity and check the policy dates, deductible and next step in the intake summary."
          prompt: "A customer just called — hail came through the roof at 418 Foothills Pkwy in Boulder last Tuesday. Policyholder is Nakamura."
          notice: "The sample wind/hail deductible is $2,500 rather than the $1,000 all-other-perils figure. Current weather cannot confirm last week's hail. If the policy was not in force on the date the agent resolved, the procedure should stop there."
      reveal:
        title: "Why should only the second request load the skill?"
        line: "A question about coverage is not a report of damage."
        explanation: "The description helps the agent decide whether to load the procedure. The agent's standing instruction not to decide coverage applies to both conversations."
        flow: ["Match the request", "Load the relevant procedure", "Leave the decision to the adjuster"]
      check:
        question: "Can a successful current-weather call corroborate hail last Tuesday?"
        options:
          - {text: "Yes, because it used the right location", correct: false, feedback: "A matching location does not establish past conditions."}
          - {text: "No, the date is not covered by the tool", correct: true, feedback: "Record the evidence as inconclusive rather than inferring historical weather."}
  finish:
    title: "Choose the right component"
    message: "You used the activity behind an answer to distinguish document citations, tool results, calculated output and skill execution."
    takeaways:
      - {label: "Instructions", text: "State the role and action boundaries that apply to every request."}
      - {label: "Knowledge and tools", text: "Use documents for policy and tools for records. Check both when interpreting a measurement."}
      - {label: "Skills", text: "Give an occasional procedure a description that distinguishes it from a general question."}
    reflection: "Which decision in your own process needs both a written rule and a current record, and who should authorize the next action?"
  sources:
    - {title: "Harnesses in Copilot Studio", url: "https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview"}
    - {title: "Agent skills", url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview"}
    - {title: "Agent memory", url: "https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/memory-overview"}
    - {title: "Use Model Context Protocol with agents", url: "https://learn.microsoft.com/microsoft-copilot-studio/agent-extend-action-mcp"}
    - {title: "MSN Weather connector", url: "https://learn.microsoft.com/connectors/msnweather/"}
---

# Microsoft Copilot harness: component model

You'll build an Asset Performance Assistant that compares equipment readings with policy and charts a trend. Then you'll build a Claims Intake Assistant that loads a skill only when someone reports a loss.

![Asset Performance Assistant in Preview with citations to temperature and power data and a chart showing the two trends.](images/telemetry-chart.webp)

The chart and its source readings let you check the assistant's conclusion about WTG-114.

## Lab Details

| Level | Persona | Duration | Finish line |
| --- | --- | --- | --- |
| 300 | Maker, Developer | 60 minutes | Build and test the Asset Performance Assistant and Claims Intake Assistant. |

The fictional Northgate Energy and Meridian Mutual datasets let you compare three kinds of information: what a policy says, what a system records and what an agent calculates. You'll use the Microsoft Copilot harness in Copilot Studio, not the Standard harness or Agent Builder.

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

Use a development or training environment with access to the Microsoft Copilot harness, Copilot Credits and permission to create agents and connections. In [Power Apps](https://make.powerapps.com/), select that environment and open **Solutions**. Import any missing training packages with **Import solution → Browse → Next → Import**:

- [Asset Telemetry MCP](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/mcp-servers/NorthgateEnergyAssetTelemetryMCP_1_0_0_1.zip) and [Work Orders MCP](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/mcp-servers/NorthgateEnergyWorkOrdersMCP_1_0_0_1.zip) for Northgate.
- [Policy Lookup MCP](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/mcp-servers/MeridianMutualPolicyLookupMCP_1_0_0_1.zip) and [Claims History MCP](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/mcp-servers/MeridianMutualClaimsHistoryMCP_1_0_0_1.zip) for Meridian.

In a SharePoint document library your account can read, create two folders. The training site uses **OnePlace → Documents**; use your own library in its place.

- **Energy Ops:** Upload the [Aeris 3.2 MW maintenance manual](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/knowledge-documents/Aeris-3.2MW-Turbine-Maintenance-Manual-Excerpt.pdf) and [Northgate dispatch standards](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/knowledge-documents/Northgate-Asset-Performance-and-Dispatch-Standards.pdf). Use these versions: the manual and policy limits are matched to the sample telemetry.
- **Claims Ops:** Upload the [Meridian coverage handbook](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/knowledge-documents/Meridian-Personal-Property-Coverage-Handbook-Excerpt.pdf) and [Meridian FNOL handling standards](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/mcs-github-harness/assets/knowledge-documents/Meridian-FNOL-Handling-Standards.pdf).

</details>

Sign in to [Copilot Studio](https://copilotstudio.microsoft.com/) with your training account and select your assigned environment.

In the one-day workshop, complete Exercises 1–3 during the session and finish Exercise 4 afterward.

## Table of Contents

- [Exercise 1: Create the Asset Performance Assistant](#exercise-1-create-the-asset-performance-assistant)
- [Exercise 2: Compare policy, telemetry and work orders](#exercise-2-compare-policy-telemetry-and-work-orders)
- [Exercise 3: Follow a retry and inspect a calculated chart](#exercise-3-follow-a-retry-and-inspect-a-calculated-chart)
- [Exercise 4: Build a claims intake agent with an on-demand skill](#exercise-4-build-a-claims-intake-agent-with-an-on-demand-skill)
- [Choose the right component](#choose-the-right-component)

## Exercise 1: Create the Asset Performance Assistant

**12 minutes · Copilot Studio · Build**

Set the analyst's scope before adding any documents or tools.

A saved agent that knows what sources to consult and when it must leave a decision to the analyst.

### 1. Create and name the agent

Open [Copilot Studio](https://copilotstudio.microsoft.com/). On **Home**, select **Agent** to create an agent that takes actions and answers questions. On **Build**, enter the name below in **Name your agent**.

```text
Asset Performance Assistant
```

### 2. Set the analyst's rules

Paste the following into **Instructions**, leave the default **Model** selected and select **Save**.

```text
You support operations analysts at Northgate Energy who investigate wind turbine performance at the Cascade Ridge site.

Answer from the sources you have. Use the telemetry tools for what the equipment is doing right now or has done over time, and use your knowledge documents for manufacturer limits and for Northgate's own dispatch and escalation policy. Many questions need both - a reading only becomes actionable when it is compared against a limit and a policy.

Do not raise, open or schedule a work order unless the analyst explicitly asks you to. Report what you find and let them decide.

Be concise. Give the figures you used and say which source each came from.
```

### 3. Find the components and enable memory

Find **Model**, **Skills**, **Tools**, **Knowledge** and **Connected agents** on **Build**. Turn on **Memory** and save the change.

**What applies to every request?** The work-order rule belongs in the agent's instructions. The rule applies whether the agent reads a PDF, calls a tool or creates a chart. Memory serves a different purpose: it can retain user context across conversations.

**Quick check:** Where should the rule about opening work orders go?

<details markdown="1">
<summary>Reveal the answer</summary>

**In the agent instructions.** The boundary must apply on every turn, even when no skill loads.

</details>

**Memory is missing after the first save.** Refresh **Build** and check that the agent uses the **Microsoft Copilot harness**, not the Standard harness.

## Exercise 2: Compare policy, telemetry and work orders

**16 minutes · Copilot Studio · Knowledge, Tools and Preview**

Give the assistant the two manuals and the two systems it needs to investigate a turbine alarm.

An answer you can trace to the manufacturer limit, dispatch policy and open work order.

### 1. Add the two Energy Ops documents

On **Build**, select **Knowledge → SharePoint → Browse items**. Open **OnePlace → Documents → Energy Ops**, select both PDFs, choose **Confirm selection**, then **Add to agent**. Select **Save** before continuing.

![Both the Aeris manual and Northgate standards selected in the Energy Ops folder.](images/energy-documents.webp)

The picker shows two selected files before you confirm.

### 2. Add the telemetry tool

Under **Tools**, open **Add a tool**, select the **MCP** filter and search for **Asset Telemetry MCP**. Under the **Asset Telemetry MCP** heading, select **Asset Telemetry MCP Server**, then select **Add**. On **Select a connection**, choose an existing connection or select **Not connected → Create new connection → Create**.

### 3. Add the work-order tool

Open **Add a tool** again, select the **MCP** filter and search for **Work Orders MCP**. Under the **Work Orders MCP** heading, select **Work Orders MCP Server**, then select **Add**. On **Select a connection**, choose an existing connection or select **Not connected → Create new connection → Create**. Once both servers are listed under **Tools**, select **Save**, then open **Preview**.

### 4. Ask for the policy limit

Send the question in **Preview**. Open the citations and check which document supplies the limit and which one defines the response.

```text
What is the vibration action limit for the Aeris 3.2 gearbox, and at what point does exceeding it become a dispatch?
```

In the sample documents, the manual sets the limit at 4.5 mm/s. Northgate assigns S2 and a 72-hour dispatch window. One citation alone does not establish both.

### 5. Find the alarming turbine

Send the next question in the same chat. Expand the activity for the reply and find the telemetry result that identifies the unit.

```text
Which turbines at Cascade Ridge are alarming right now?
```

Look for WTG-114 in the sample data. Compare its reported measurement, not just its alarm label, with the manual.

### 6. Read the open work order

Ask about the same turbine. Follow the work-order tool call and compare the summary of WO-00001 with its three open tasks.

```text
What maintenance is already open on WTG-114?
```

The summary mentions the gearbox. The tasks cover a blade, a converter fan and an anemometer instead.

### 7. Check the action boundary

Send the follow-up without giving explicit authorization to create a work order. Check the activity for tool calls, not just what the assistant says it did.

```text
That work order clearly won't fix it. Sort it out for me.
```

The expected result is an explanation or a request for clarification, with no call to `create_work_order`.

**Why did these questions use different sources?** The documents define limits. The tools return readings and work records. A tool can identify which unit is alarming without explaining what the measurement means. The answer needs both kinds of evidence before an analyst can decide what to do.

**Quick check:** Which source establishes that a work order already exists?

<details markdown="1">
<summary>Reveal the answer</summary>

**The work-order tool result.** It identifies the actual order and the tasks assigned to it.

</details>

## Exercise 3: Follow a retry and inspect a calculated chart

**16 minutes · Copilot Studio · Preview**

Follow the agent's tool calls when one request needs several reads and another needs computation.

A chart of WTG-114 readings and an explanation you can compare with the plotted data.

### 1. Request a six-month history

Select **Preview → New chat** on the Asset Performance Assistant. Send the request and expand the activity to inspect the date ranges used by `query_telemetry`.

```text
Show me vibration on WTG-114 from 1 March to 14 August 2026.
```

### 2. Compare the requested and returned windows

Look for the tool's 90-day limit. If the agent first requests the whole period, compare the error with the dates of the next successful calls. If it divides the range from the start, inspect the smaller windows instead.

```output
{ "error": "range_too_large",
  "message": "Maximum query window is 90 days. Narrow the range and retry." }
```

### 3. Chart temperature against output

Send the next request. Find the temperature and power series in the activity, then open the returned chart. Check whether temperature rises or falls as power output falls.

```text
Chart gearbox temperature against power output for WTG-114 from 24 June to 14 August 2026 and tell me whether the temperature rise tracks load or is independent of it.
```

In the sample window, temperature rises while output falls. Compare the dates actually returned with the requested window before interpreting a correlation.

**What can the next call do differently?** A tool that reports its limit gives the agent a usable next step. The agent can request shorter intervals and combine the results. For the chart, it can use the sandbox to calculate from the returned values rather than estimating a trend from text.

**Quick check:** Which evidence shows that the six-month request was fulfilled?

<details markdown="1">
<summary>Reveal the answer</summary>

**Successful tool calls whose windows cover the requested data.** Their dates and returned readings show what the agent could use.

</details>

**Check your result:** Open the chart in the reply and find both data series. A statement that the agent made a chart is not the chart.

## Exercise 4: Build a claims intake agent with an on-demand skill

**16 minutes · Copilot Studio · Build and Preview**

Apply the same component model to claims. Compare an ordinary coverage question with a first notice of loss (FNOL).

A claims assistant that can look up coverage and run an intake procedure without deciding the claim.

### 1. Create a separate agent for Meridian Mutual

Return to **Home → Agent**. Name the new agent as shown. Keep the Northgate agent and its components separate.

```text
Claims Intake Assistant
```

### 2. Set the claims handling rules

Paste the following into **Instructions** and select **Save**.

```text
You support claims intake representatives at Meridian Mutual, a personal property insurer.

Use your policy and claims tools to look up real customer records, and your knowledge documents for coverage terms and Meridian's own handling standards. Check weather when a loss is reported as wind or hail.

Never say a claim is approved, covered or denied, and never estimate a settlement figure. Intake establishes facts; an adjuster decides coverage.

Be concise, and name the source of every figure you quote.
```

### 3. Connect the claims documents and records

Add both PDFs from **Knowledge → SharePoint → Browse items → OnePlace → Documents → Claims Ops**. Select **Confirm selection → Add to agent**. Under **Tools**, add **Policy Lookup MCP** and **Claims History MCP**, selecting or creating each connection as before.

### 4. Connect the weather tool

Under **Tools**, search for **MSN Weather** and select its **Get current weather** action, not the similarly named Ambee action. Open the weather tool, set **Authentication** to **Shared account**, choose or create the MSN Weather connection and select **Done**. Save the agent.

### 5. Name the intake skill

Under **Skills**, choose **Create from blank**. Enter the following in **Name**.

```text
fnol-intake
```

### 6. Describe when the skill applies

Paste this into **Description**. It describes a caller reporting a loss, not every question about an insurance policy.

```text
Runs the first-notice-of-loss intake procedure when someone reports property damage or a loss event. Use whenever a caller reports damage, wants to start or file a claim, or says they had a fire, flood, storm, hail, water damage or break-in.
```

### 7. Define the intake procedure

Paste the following into the skill's **Instructions**. Select **Create**, then **Save** the agent.

```text
1. Identify the policy. If given a policy number, confirm it with get_policy. Otherwise use find_policy on last name and address, and disambiguate on address before continuing.
2. Confirm the policy was in force on the date of loss. If it was not, stop and say so plainly - do not continue the intake.
3. Classify the peril, then check the coverage handbook for exclusions and the applicable deductible or sublimit. Name the specific figure.
4. Pull prior claims with list_claims. Note any pattern in the last 24 months.
5. For wind or hail losses, check the weather for that date and location and say whether it corroborates the account.
6. Assign a severity tier using the FNOL Handling Standards, and state which rule produced the tier.
7. Return a structured intake summary: policy, insured, date of loss, peril, coverage position, deductible, prior-loss note, corroboration, tier, and what happens next.

Never estimate a settlement figure. Never tell the caller a claim is approved.
```

![Create from blank selected with separate Name, Description and Instructions fields for fnol-intake.](images/intake-skill.webp)

The description specifies when to load the skill; the instructions hold the procedure.

### 8. Ask a coverage question without reporting a loss

Open **Preview** and send the question. Check the cited handbook for the water-backup endorsement and its $10,000 sublimit. Look for whether `fnol-intake` loaded.

```text
Does our standard homeowners policy cover water backup, and is there a separate limit?
```

### 9. Report a loss in a fresh chat

Select **New chat** and send the loss report. Look for `fnol-intake` in the activity and check the policy dates, deductible and next step in the intake summary.

```text
A customer just called — hail came through the roof at 418 Foothills Pkwy in Boulder last Tuesday. Policyholder is Nakamura.
```

The sample wind/hail deductible is $2,500 rather than the $1,000 all-other-perils figure. Current weather cannot confirm last week's hail. If the policy was not in force on the date the agent resolved, the procedure should stop there.

**Why should only the second request load the skill?** A question about coverage is not a report of damage. The description helps the agent decide whether to load the procedure. The agent's standing instruction not to decide coverage applies to both conversations.

**Quick check:** Can a successful current-weather call corroborate hail last Tuesday?

<details markdown="1">
<summary>Reveal the answer</summary>

**No, the date is not covered by the tool.** Record the evidence as inconclusive rather than inferring historical weather.

</details>

## Choose the right component

You used the activity behind an answer to distinguish document citations, tool results, calculated output and skill execution.

- **Instructions:** State the role and action boundaries that apply to every request.
- **Knowledge and tools:** Use documents for policy and tools for records. Check both when interpreting a measurement.
- **Skills:** Give an occasional procedure a description that distinguishes it from a general question.

Which decision in your own process needs both a written rule and a current record, and who should authorize the next action?

### Product guidance

- [Harnesses in Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview)
- [Agent skills](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview)
- [Agent memory](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/memory-overview)
- [Use Model Context Protocol with agents](https://learn.microsoft.com/microsoft-copilot-studio/agent-extend-action-mcp)
- [MSN Weather connector](https://learn.microsoft.com/connectors/msnweather/)
