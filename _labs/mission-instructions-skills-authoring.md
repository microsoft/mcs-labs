---
slug: instructions-skills-authoring
permalink: /labs/instructions-skills-authoring/
lab_format: missions
module: instructions-skills-runtime-and-sandbox
title: "Instructions and Skills Authoring"
order: 298
duration: 30
difficulty: 300
lab_type: local
section: intermediate_labs
journeys: ["developer"]
description: "Learn how agent instructions and skills work together by building and testing an agent that responds to requests for proposals."
classes: wide
author_profile: false
toc: false
mission_lab:
  headline: "Write instructions"
  headline_emphasis: "and use reusable skills"
  promise: "You'll build an RFP Response agent, inspect its skill and use it to prepare a proposal and chart. You'll check both against the supplied source material. Optional exercises cover writing your own skill and inspecting the runtime."
  hero_image:
    src: /labs/instructions-skills-authoring/images/evaluation-weights.webp
    alt: "City of Westbrook evaluation-weight chart: Technical approach 30, Relevant municipal experience 25, Cost 20, Project team 15, Timeline 10."
    width: 2332
    height: 1146
    caption: "The RFP's five evaluation criteria shown as a chart, with weights totaling 100 points."
  scenario: |-
    A request for proposal (RFP) asks a supplier to explain how its products or services meet a customer's requirements. In this lab, you'll build an agent for the fictional **Aventra Software Group** using the company's approved answer library. You'll see how the agent's instructions and reusable skill guide its response, then check the proposal and chart against the source material before sharing them.
  self_setup: |-
    Complete the [classic lab prerequisites](https://microsoft.github.io/mcs-labs/labs/mcs-skills-authoring/#prerequisites) before starting, including harness access, permissions, credits, Work IQ, and sandbox capabilities.
  prerequisites:
    - "Sign in with the provided lab account."
    - "Open [Copilot Studio](https://copilotstudio.microsoft.com/)."
    - "Use only the fictional sample materials. Download each file at the step that uses it; no prior Skill-authoring experience is needed."
  pacing: "Exercises Configure, Inspect, Test and Verify take about 30 minutes; exercises Author and Explore are optional."
  missions:
    - id: configure
      verb: Configure
      title: "Give the agent its role"
      minutes: 6
      tool: Copilot Studio · Build
      brief: "Start with a short role and check the identity behind the agent's work tools."
      outcome: "An RFP Response Agent with reviewed Work IQ access and concise base instructions."
      steps:
        - title: "Create and name the RFP agent"
          id: configure-2
          instruction: "Open [Copilot Studio](https://copilotstudio.microsoft.com/). On **Home**, select **Agent** to create an agent on the **Microsoft Copilot harness**, not the **Standard harness**. The new agent can take up to a minute to open; don't select **Agent** again. On **Build**, replace **Untitled Agent** with the name below."
          prompt_label: Agent name field
          prompt: "RFP Response Agent"
          help: "Alternatively, open **Agents → More create options** beside **New agent**, then choose the **Agent** option for the Microsoft Copilot harness. Avoid the plain **New agent** button for this lab. Check the **Agent harness** or **Powered by** column in the list. Older badges can retain the former harness name; a **New name, same harness** notice explains the rename. **Running in your own tenant?** Complete the [classic lab prerequisites](https://microsoft.github.io/mcs-labs/labs/mcs-skills-authoring/#prerequisites) separately, including harness access, permissions, credits, Work IQ, and sandbox capabilities. These are not attendee setup tasks."
        - title: "Review the components and Work IQ connection"
          id: configure-4
          instruction: "In the right-hand panel, find **Skills**, **Tools**, and **Knowledge**. Select **Work IQ** under **Tools** to review its Microsoft 365 services and connection. If **Connection** shows **Provided by end user**, there's nothing to set up: each person who chats with the agent uses their own Microsoft 365 account. Select **Cancel** to close the dialog. Otherwise, a green check with the connection name means it's already connected. If there's no green check, open **Connection**, sign in with your lab account and select **Done**. Leave the existing **Search all websites** source in place; do not add extra connectors."
          help: "If Work IQ is missing, select **+** beside **Tools**, search for `Work IQ`, select the **MCP** tab, then **Work IQ**. Ask your facilitator if access is missing; do not switch to a production identity."
          notice: "Work IQ operates on the signed-in user's Microsoft 365 data. It can only see what that user can already access."
        - title: "Set the always-on instructions"
          id: configure-5
          instruction: "Paste the entire block into **Build → Instructions**, not Preview chat. Keep the detailed RFP procedure for the Skill in the next exercise."
          prompt_label: Build → Instructions
          prompt: |-
            You are the RFP Response Agent for our organization. You help our team write clear, accurate answers to customer RFPs (requests for proposal).

            When you are given an RFP question or document:
            - Find the material we already have: past RFP responses, product documentation, and company policies.
            - Draft the answer in our voice - direct, specific, and free of marketing filler.
            - Keep each answer self-contained so it can be pasted straight into the RFP form.
            - Never invent facts about our products, pricing, security posture, or certifications. If you cannot find a source, say so.

            Ask a clarifying question when the request is ambiguous. Keep answers concise unless the RFP asks for detail.
      reveal:
        title: "Why not paste the whole procedure here?"
        line: "Base instructions define the role; a Skill supplies a relevant procedure."
        explanation: "Keeping the always-on instructions short avoids repeating long procedures across agents. A Skill bundles activation language, instructions, and references so the relevant playbook can load on demand."
        flow: ["Agent role", "Relevant Skill", "Tools and evidence"]
      check:
        question: "Where should the detailed reusable RFP procedure live?"
        options:
          - text: "In a Skill, separate from the short base instructions."
            correct: true
            feedback: "The agent keeps its role while loading the matching procedure and references when needed."
          - text: "Only in a long greeting pasted into every conversation."
            correct: false
            feedback: "A greeting does not create an attached, reusable Skill package."
      stuck:
        - problem: "My agent or Work IQ options differ."
          solution: "Check the Microsoft Copilot harness and provided lab account. Ask the facilitator about missing rollout or connection access instead of creating agents on a different harness."

    - id: inspect
      verb: Inspect
      title: "Read the playbook before trusting it"
      minutes: 6
      tool: Copilot Studio · Skills
      brief: "Attach a real package and discover what makes it more than a long prompt."
      outcome: "The rfp-response Skill attached, with its description and answer library inspected."
      steps:
        - title: "Download, upload and save the sample Skill"
          id: inspect-2
          instruction: "Download [rfp-response.zip](assets/rfp-response.zip?raw=true), then open **Build → Skills → + → Upload a skill** and choose the ZIP. **Saving skill...** can take up to 2 minutes and shows no progress. Don't select anything until the dialog closes and **rfp-response** appears above Work IQ. Then select **Save** if enabled and wait for **Your agent has been saved.**"
          help: "An upload accepts `SKILL.md` or a ZIP containing it. The file needs YAML **name** and **description** fields. **Create from blank** is a separate, editable-in-place authoring option."
          notice: "The **Draft** badge can remain on a saved, unpublished agent. If the page then shows **Untitled Agent** and no Skill, your work is still saved; see **Something not matching?** below."
        - title: "Read the Skill and its reference files"
          id: inspect-4
          instruction: "Select **rfp-response** to open its files. Wait until the file tree shows **16 files**; the Skill isn't ready to test before then. In `SKILL.md`, read **Name**, **Description**, and **Instructions**. Notice how phrases such as “respond to this RFP” match likely user requests.\n\nIn the file tree, open **references/answer-library.md** and review the approved answers. Use the **…** button beside **X** to find **Download** and **Replace**, then close the viewer with **X**."
          notice: "The answer library describes a fictional company, **Aventra Software Group**, so the proposal will name Aventra even though the instructions say “our organization.” In a real deployment, replace these files with your own approved company material.\n\nUploaded Skills are **Read-only**: edit the downloaded package and use **Replace** to upload changes. A Skill made with **Create from blank** can be edited in place. You do not need to replace this sample."
          screenshot:
            title: the Skill viewer
            src: /labs/instructions-skills-authoring/images/skill-description.webp
            alt: "The rfp-response Skill viewer showing its description, answer library, checker script, and menu beside the close button."
            width: 1000
            height: 892
            caption: "The file tree lists the answer library and bundled checker script."
      reveal:
        title: "What is included in the Skill package?"
        line: "A clear description and approved reference files make the Skill reusable."
        explanation: "The description helps select the playbook. Its references supply approved facts; assets and scripts can support examples and artifact generation. A vague description can prevent activation before any procedure runs."
        flow: ["Request language", "Skill description", "Procedure and bundled material"]
      check:
        question: "The uploaded Skill needs a correction. What is the right path?"
        options:
          - text: "Edit its read-only Name and Instructions fields directly."
            correct: false
            feedback: "Uploaded package fields are read-only; blank-authored Skills are the editable-in-place case."
          - text: "Download, edit the package, then use Replace."
            correct: true
            feedback: "Replacement uploads the revised package; an authoring chat does not synchronize it automatically."
      stuck:
        - problem: "The package won't upload."
          solution: "Read the exact validation error and check for `SKILL.md` with YAML name and description. If you can't fix it, show the error to the facilitator."
        - problem: "After saving, the page shows Untitled Agent and the default instructions."
          solution: "Your work is saved; the page didn't refresh. Open **Agents** and select **RFP Response Agent**. If **Leave without saving?** appears, select **Discard**, not **Save and continue**."
        - problem: "The Skill viewer stays on Loading skill..."
          solution: "Select the **X** on the **rfp-response** chip under **Skills**, then select **Delete** in **Delete skill?**. Upload the ZIP again and wait until the viewer shows **16 files**."

    - id: test
      verb: Test
      title: "Test the Skill with an RFP"
      minutes: 10
      tool: Copilot Studio · Preview
      brief: "Ask for a proposal without naming the Skill, then inspect activation and the actual files."
      outcome: "A proposal in Markdown and PDF, plus a CSV checklist from the bundled script."
      steps:
        - title: "Attach the RFP and request a proposal"
          id: test-2
          instruction: "Download the [City of Westbrook RFP](assets/01-westbrook-permitting-portal.md?raw=true). Open **Preview** and use the **+** button beside the message box to attach it. Leave **Debug mode** on, then send the prompt below without naming the Skill."
          prompt_label: Preview chat
          prompt: "We are bidding on this RFP. Draft our response."
          notice: "The sample's fixed submission date has passed. A deadline warning is careful behavior, not a failed run.\n\nThe reply can take about 3 minutes. While it works, the trace can show **Thinking** with **0 items complete**; wait for the reply. The **credits** figure at the top of **Preview** shows the credits used so far."
        - title: "Inspect the Skill-load trace"
          id: test-3
          instruction: "Expand the `rfp-response` card in the activity trace. Look for `skill: rfp-response` under **Input**. It shows which skill the agent selected. You don't need to read the rest of the trace; it can mention an incomplete step even when the run worked."
          screenshot:
            title: the expanded Skill trace
            src: /labs/instructions-skills-authoring/images/skill-load-trace.webp
            alt: "Expanded Using skill: rfp-response trace showing the matched description and skill input."
            width: 967
            height: 445
            caption: "The expanded trace shows the matched description and the Skill input."
        - title: "Download and check the proposal files"
          id: test-4
          instruction: |-
            Read the summary for the proposed approach and anything the agent needs from you.

            Download and open the Markdown proposal, the PDF, and `proposal-checks.csv`. Select a file card under the reply to open it; if a preview opens, select **Download**. Check that the proposed fee is the same in the PDF and the Markdown.

            Each row in `proposal-checks.csv` is a gap the agent left for you to fill, such as `Marker: [Insert submission date]`, with its line number in the Markdown. Find one of those markers in the Markdown or PDF.

            Pick one fact in the proposal, such as a certification, and check that it appears in **references/answer-library.md**.
          notice: "`proposal-checks.csv` comes from the Skill's bundled script. It lists unfilled markers such as `[Insert submission date]`, `TBD` or `NEEDS SME INPUT`, plus any missing buyer headings. It doesn't check whether claims are true."
          screenshot:
            title: the three file downloads
            src: /labs/instructions-skills-authoring/images/uc1-output-files.webp
            alt: "Preview reply listing the Markdown proposal, PDF proposal, and CSV checklist, with download cards for all three."
            width: 366
            height: 369
            caption: "Use the file cards to download the Markdown proposal, PDF, and CSV checklist."
      reveal:
        title: "Why did the agent select the Skill without being told to?"
        line: "The orchestrator matched your request to its description."
        explanation: "The playbook directs the agent toward approved evidence and gaps. That guidance helps but is not a guarantee of correct claims: open the files and compare commitments with their sources before a customer sees them."
        flow: ["Natural request", "Matched Skill", "Reviewed proposal files"]
      check:
        question: "What shows that the agent selected the Skill?"
        options:
          - text: "The trace lists rfp-response under Input."
            correct: true
            feedback: "The trace identifies the selected Skill. Check the reply for the files it produced."
          - text: "The answer sounds professional."
            correct: false
            feedback: "Polished wording alone does not establish that the Skill loaded or the facts are supported."
      stuck:
        - problem: "The Skill isn't loading."
          solution: "Inspect its description first."
        - problem: "The agent says the skill is incomplete and won't draft."
          solution: "In **Build**, delete the **rfp-response** Skill and upload the ZIP again, as in **Inspect**. Then select **New chat** in **Preview**, attach the RFP and send the prompt again."
        - problem: "The CSV is missing."
          solution: "Ask the agent to run the bundled checker on the existing Markdown proposal and attach the CSV."
        - problem: "The PDF is missing."
          solution: "Ask the agent to make and attach a PDF from the Markdown it already created."

    - id: verify
      verb: Verify
      title: "Turn source weights into evidence"
      minutes: 8
      tool: Preview · Agent sandbox
      brief: "Require a real code-generated chart and verify it against the RFP, not the proposal."
      outcome: "An actual downloadable PNG plus five source weights totaling 100."
      steps:
        - title: "Ask the sandbox to read the source"
          id: verify-1
          instruction: "In the **same Preview conversation**, send this prompt and wait for the result. If the agent says it can't find the RFP, attach it again and resend."
          prompt_label: Same Preview chat
          prompt: |-
            Use your sandbox to analyze section 4, Evaluation criteria, of the attached City of Westbrook RFP. Read the source file with code and extract the criterion names and numeric weights; do not use scores or coverage claims from our proposal.

            Execute code to create a horizontal bar chart using matplotlib if it is installed, or another charting library already available in your sandbox. Keep the criteria in source order, label every bar with its weight, and label the axis "Evaluation weight (points)". Title the chart "City of Westbrook RFP - Evaluation criteria".

            Check that there are five criteria and that their weights sum to 100. If the source differs, report the discrepancy rather than changing its values. Save the chart as westbrook-evaluation-weights.png, verify the image opens, and attach the actual PNG. Also show the extracted data table and name the charting library you used.

            Do not regenerate the proposal, install packages, call external services, or invent data. If sandbox execution, the source file, or a usable charting library is unavailable, report that explicitly instead of claiming to have created a chart.
        - title: "Download the chart and compare the source weights"
          id: verify-3
          instruction: "Select the chart in the reply to open it full size (the chat shows a cropped preview), then select **Download** to save `westbrook-evaluation-weights.png`. Compare it with **4. Evaluation criteria** in the **City of Westbrook RFP** you attached. The chart should show the same five criteria in the same order: Technical approach **30**, Relevant municipal experience **25**, Cost **20**, Project team **15**, Timeline **10** (total **100**). These are evaluation weights, not scores awarded to Aventra."
          screenshot:
            title: the verified evaluation weights
            src: /labs/instructions-skills-authoring/images/evaluation-weights.webp
            alt: "Five horizontal bars in RFP source order with weights 30, 25, 20, 15, and 10 and an Evaluation weight (points) axis."
            width: 2332
            height: 1146
            caption: "Compare the five bars with the evaluation table in the City of Westbrook RFP."
      reveal:
        title: "What did you actually verify?"
        line: "Check the actual file against the source, not the agent's claim."
        explanation: "Sandbox capabilities must be observed, not assumed. Opening the image and checking it against the RFP verifies the output without confusing evaluation weights with proposal scores."
        flow: ["Source RFP", "Observed execution and PNG", "Five checked weights"]
      check:
        question: "The chart gives Technical approach a value of 30. What does that mean?"
        options:
          - text: "Aventra has been awarded 30 points."
            correct: false
            feedback: "The RFP describes evaluation weights, not awarded vendor scores."
          - text: "Technical approach carries 30 of the RFP's 100 evaluation points."
            correct: true
            feedback: "That is the source weight you checked, not a performance claim."
      stuck:
        - problem: "I only got a script or a text chart, not an image."
          solution: "Capture the exact error and check sandbox access with your facilitator or admin. A downloadable image is required."

    - id: author
      verb: Author
      title: "Package and test a guided intake"
      optional: true
      minutes: 25
      tool: Copilot Studio · Preview + Skills
      brief: "Create a Skill in a separate agent, then test the uploaded package rather than trusting its self-review."
      outcome: "A project-intake Skill ZIP, installed with base instructions and checked in two fresh conversations."
      steps:
        - title: "Download the process and prepare the authoring agent"
          id: author-2
          instruction: "Download the [Skill-generation materials](assets/skill-generation/skill-generation-materials-v3.zip) and extract them to a local folder, not a OneDrive for Business folder (encrypted files there may not open). You'll only use `project-intake-process-v2.docx`.\n\nCreate a separate **Home → Agent** on the **Microsoft Copilot harness** named **Project Process Assistant**; do not reuse the RFP agent. Leave **Build → Instructions empty**; clear generated instructions if present. Do not add Skills or connectors yet, and leave **Work IQ** and **Search all websites** as they are.\n\nUnder **Model**, select a reasoning model such as **Claude Opus 5.5**. If it isn't listed, ask your facilitator which model to use. Select **Save** and let the first save finish; it can return you to **Build**."
          notice: "The procedure collects **business goal, intended users, desired outcome, and target date**, reuses supplied answers, accepts unknowns, asks one missing question at a time, and requests confirmation. Skills can guide conversations like topics, but do not replace deterministic ordering, validation, or branching."
        - title: "Attach the process and generate the Skill package"
          id: author-4
          instruction: "Open **Preview** and select **New chat**. Use the **+** button beside the message box to attach only `project-intake-process-v2.docx`, then send the full block below. The prompt uses the harness's former name; it means the **Microsoft Copilot harness**."
          prompt_label: Blank agent · Preview chat
          prompt: |-
            Create a portable Agent Skill named project-intake-guide for a Copilot Studio agent powered by the GitHub Copilot harness.

            Use the attached project-intake-process-v2.docx as the procedure. Activate for requests such as "I want to request a project" or "Help me scope a new project", not for general questions about project management.

            Collect the business goal, intended users, desired outcome, and target date. Reuse details already supplied. Ask only one missing question at a time. Accept "not yet known" and record it without asking again. Once all four fields have either a value or an explicit unknown, show a summary and ask for confirmation. Apply corrections without restarting. Confirmation means the summary is accurate, not that the project is approved.

            Use your sandbox to create a real downloadable ZIP with SKILL.md at its root. SKILL.md must have valid YAML front matter with name and description, followed by Markdown instructions. Include a faithful Markdown version of the Word process under references/ and refer to it from the instructions. The finished intake Skill must not require tools, scripts, external services, or automatic actions. Keep the agent's base instructions separate from the Skill. Create the package now; do not start the intake interview or add agent instructions.

            Before packaging, check the procedure against an incomplete opening request and a request that supplies all four fields. Report limitations; this drafting check does not prove the uploaded Skill works. Provide the actual ZIP file, not just a description or a suggested script. If file generation fails, report the error rather than inventing a download.
        - title: "Recover only if the ZIP is missing"
          id: author-5
          instruction: "Skip this step if you already have a downloadable Skill ZIP. If you got questions, a draft or an intake interview instead, answer any questions, then send this in the **same Preview chat**."
          prompt_label: Same authoring chat · only if needed
          prompt: "Create the reusable Skill package from the process; do not run intake yet. Provide the downloadable ZIP."
        - title: "Review, upload and configure the intake Skill"
          id: author-7
          instruction: "Download the generated Skill ZIP (for example `project-intake-guide.zip`) and unzip a copy. Open `SKILL.md` and check that it starts with a **name** and **description** and asks for the four project details.\n\nIn the **same agent**, select **Build → Skills → + → Upload a skill** and upload the **ZIP file** itself, not the unzipped files. Wait for saving. Then paste the block below into **Build → Instructions** and wait for it to save."
          prompt_label: Project Process Assistant · Build → Instructions
          prompt: |-
            You help users capture and confirm project intake details. Use relevant Skills when requests match, and follow the loaded Skill's procedure for the conversation.

            Never invent missing details or imply that a project has been approved, funded, or scheduled. Do not send messages or make changes to external systems. Answer general project-management questions without starting intake unless the user requests it.
          notice: "If the upload shows an error, paste it into the authoring chat and ask for a corrected ZIP."
        - title: "Test 1: begin an incomplete request"
          id: author-8
          instruction: "Start a **new Preview conversation** in the same agent, without attachments. Send this prompt without naming the Skill. The agent should ask for a missing detail. Keep this test's replies in this conversation."
          prompt_label: Test 1 · new Preview chat
          prompt: "I want to request a new project: an agent to help our support team."
        - title: "Answer only if asked for the business goal"
          id: author-9
          instruction: "Wait for a missing-detail question. Send only the matching reply, not all three replies together."
          prompt_label: Test 1 · if asked about the business goal
          prompt: "Reduce repeat onboarding questions for our support team."
        - title: "Answer only if asked for the desired outcome"
          id: author-10
          instruction: "Send this in the same conversation only when the agent asks about the desired outcome."
          prompt_label: Test 1 · if asked about the desired outcome
          prompt: "A searchable FAQ assistant covering common onboarding questions."
        - title: "Accept an unknown date"
          id: author-11
          instruction: "Send this in the same conversation only when asked about the target date."
          prompt_label: Test 1 · if asked about the target date
          prompt: "Not yet known."
        - title: "Confirm the first summary"
          id: author-12
          instruction: "When the agent shows its summary, check that it kept the support team as the users and shows the date as not yet known. Send this confirmation. It confirms accuracy, not project approval."
          prompt_label: Test 1 · same Preview chat
          prompt: "Yes, that summary is accurate."
        - title: "Test 2: supply all four fields"
          id: author-13
          instruction: "Start another **new Preview conversation** without attachments. Send the complete request and check that it summarizes without repeating intake questions."
          prompt_label: Test 2 · new Preview chat
          prompt: "Help me scope a new project. Goal: reduce repeat support questions. Intended users: our support team. Desired outcome: a searchable FAQ assistant. Target date: not yet known."
        - title: "Correct just the audience"
          id: author-14
          instruction: "Send this correction in the **same Test 2 conversation**."
          prompt_label: Test 2 · same Preview chat
          prompt: "Change the intended users to new support hires."
        - title: "Confirm without restarting"
          id: author-15
          instruction: "Check that the revised summary changes only the intended users, then send this confirmation."
          prompt_label: Test 2 · same Preview chat
          prompt: "Yes, that summary is accurate."
      reveal:
        title: "What makes the generated package usable?"
        line: "Upload, observe, and test; generation alone proves neither installation nor behavior."
        explanation: "The authoring prompt makes a ZIP, base instructions define the role, and fresh conversations test the loaded Skill. Skill guidance is not deterministic validation, and confirmation is not project approval."
        flow: ["Generate and review ZIP", "Upload and configure role", "Test in Preview"]
      check:
        question: "The authoring chat says the Skill passed its self-check. Are you done?"
        options:
          - text: "Yes; its self-review proves the uploaded Skill works."
            correct: false
            feedback: "A drafting self-check is not a test of the installed package in a fresh conversation."
          - text: "No; upload it and run both intake tests."
            correct: true
            feedback: "Check actual activation, reuse, unknowns, correction, and confirmation in the target agent."
      stuck:
        - problem: "The agent interviews me instead of generating a ZIP."
          solution: "Check that Build instructions are empty during authoring and that only the process document is attached. Send the **Recover only if the ZIP is missing** prompt once. Keep authoring, installation, and testing as separate actions."

    - id: explore
      verb: Explore
      title: "Inspect this runtime, not an imagined one"
      optional: true
      minutes: 8
      tool: Copilot Studio · Agent Harness Explorer
      brief: "Use passive probes in a separate agent to distinguish observed, invisible, and unverified capabilities."
      outcome: "An inspected HTML runtime report, with optional JSON and Markdown snapshot exports."
      steps:
        - title: "Review the gallery package before downloading"
          id: explore-1
          instruction: "Open the [Agent Harness Explorer gallery page](https://microsoft.github.io/cat-agent-skills/skills/agent-harness-explorer/). Under **Add this skill**, read **Add only what you trust**; acknowledge only if you trust it, then select **Download bundle (.zip)**. Keep the ZIP if you need it offline."
        - title: "Configure a separate diagnostic agent"
          id: explore-2
          instruction: "Create another **Home → Agent** on the Microsoft Copilot harness, named **Harness Explorer**, separate from the RFP and intake agents. Paste this block into **Build → Instructions**, not chat."
          prompt_label: Harness Explorer · Build → Instructions
          prompt: "Help me understand the capabilities actually available in this agent's harness. Use the Harness Explorer Skill for runtime inspection. Distinguish observed capabilities from assumptions and unavailable observations. Never expose secrets or full environment-variable values."
        - title: "Upload the explorer Skill and inspect the runtime"
          id: explore-4
          instruction: "Select **Build → Skills → + → Upload a skill** and upload the gallery ZIP, preserving its bundled files. Confirm **agent-harness-explorer** appears; do not add connectors or publish. Remove **Work IQ** from **Tools**. Open **Preview** and send the prompt below."
          prompt_label: Harness Explorer · Preview chat
          prompt: "Inspect the harness. Use the Skill's passive probes only. Report the observed Python runtime and installed libraries, and the tools, Skills, and MCP servers actually visible to this agent. Clearly distinguish observed, not visible, and unverified capabilities. Do not install packages, make network requests, run active-safe probes, or read unrelated files. Generate a downloadable HTML harness report."
        - title: "Open the actual report"
          id: explore-5
          instruction: "Download and open the `harness-report.html` attachment. Check that it describes this agent's runtime, not a generic list of platform features."
          notice: "A Python script cannot independently see every agent tool or MCP server. **Not visible does not mean unsupported.**"
        - title: "Optionally export the snapshot"
          id: explore-7
          instruction: "Optionally send this in the same chat, then download the JSON and Markdown exports. You may provide the report to an authoring chat as context. Do not share reports containing sensitive information."
          prompt_label: Same Harness Explorer chat · optional
          prompt: "Export the latest snapshot as JSON and Markdown."
          notice: "Download the files now; the agent may not remember the snapshot later. The snapshot describes only this agent in this session."
      reveal:
        title: "Does a missing observation mean a missing feature?"
        line: "Visibility and support are different questions."
        explanation: "Passive inspection can report what it actually sees. Unobserved tools and libraries must stay unverified rather than being asserted available or unsupported."
        flow: ["Passive probes", "Observed snapshot", "Scoped conclusions"]
      check:
        question: "A Python probe cannot see an MCP server. What can you conclude?"
        options:
          - text: "That server is unsupported everywhere."
            correct: false
            feedback: "A probe's visibility is not a product-wide support statement."
          - text: "It was not visible to that probe in this run."
            correct: true
            feedback: "Keep the observation scoped to the agent and run that produced it."
      stuck:
        - problem: "The response describes a report but provides no file."
          solution: "Record the exact generation error and ask the facilitator. A generic capability list or an invented download is not the requested runtime evidence."

  finish:
    title: "Take the playbook, not the assumptions"
    message: "You attached and inspected a Skill, observed its activation, reviewed real proposal files, and checked a sandbox chart against its source. Optional authoring and inspection extend that evidence rather than replacing it."
    takeaways:
      - label: "Match"
        text: "Write descriptions in the user's words. If the Skill never loads, inspect its activation language first."
      - label: "Separate"
        text: "Keep the role in base instructions and reusable procedures, references, assets, and scripts in the Skill."
      - label: "Ground"
        text: "Use approved source files; report missing certifications, experience, or prices instead of inventing commitments."
      - label: "Verify"
        text: "Open the actual artifacts, compare them with source data, and distinguish observed execution from a claim."
      - label: "Test"
        text: "Test the installed Skill in fresh conversations. A self-review is not proof; a Skill is not deterministic validation."
    reflection: "Which repeatable procedure in your work belongs in a Skill, which source files would you trust, and what two tests would reveal a misleading success?"
    cleanup: "No publishing, scheduled jobs, or customer sends are required. Keep proposals as reviewed drafts; stop test runs when finished to avoid unnecessary credit use. Follow facilitator guidance for retaining or removing your lab agents and downloaded files."
  sources:
    - title: Microsoft Copilot harness overview (Learn may retain the former section name)
      url: https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview#github-copilot-harness
    - title: Skills overview for agents
      url: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview
    - title: Add and replace an uploaded Skill
      url: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-add-existing
    - title: Manage and delete Skills
      url: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-manage
    - title: Create a Skill
      url: https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-create
    - title: "CAT: Agents Have Skills Now"
      url: https://microsoft.github.io/mcscatblog/posts/modern-mcs-agent-skills/
    - title: "CAT: Turn Your Daily Digest Into a Podcast"
      url: https://microsoft.github.io/mcscatblog/posts/podcast-script-skill/
---
# Instructions and Skills Authoring

Follow this lab in [Copilot & Agents Bootcamp](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/).

You'll build an RFP Response agent, inspect its skill and use it to prepare a proposal and chart. You'll check both against the supplied source material. Optional exercises cover writing your own skill and inspecting the runtime.



## Lab Details

| Level | Persona | Duration | Finish line |
| --- | --- | --- | --- |
| 300 | Maker | 30 minutes | An RFP agent, a proposal in Markdown and PDF, a CSV checklist, and a chart checked against the RFP |

You are a proposal maker for fictional **Aventra Software Group**. Your job is to give an agent approved material and verify its outputs before sharing them with a customer.

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

Complete the [classic lab prerequisites](https://microsoft.github.io/mcs-labs/labs/mcs-skills-authoring/#prerequisites) separately, including harness access, permissions, credits, Work IQ, and sandbox capabilities. These are not attendee setup tasks.

</details>

Sign in with your provided lab account. Open [Copilot Studio](https://copilotstudio.microsoft.com/) and use only fictional materials. Download each file when its step needs it; no prior Skill-authoring experience is needed.

Exercises Configure, Inspect, Test and Verify take about 30 minutes; exercises Author and Explore are optional.

![City of Westbrook evaluation-weight chart: Technical approach 30, Relevant municipal experience 25, Cost 20, Project team 15, Timeline 10.](images/evaluation-weights.webp)

*The RFP's five evaluation criteria shown as a chart, with weights totaling 100 points.*

## Table of Contents

- [Configure: Give the agent its role](#configure-give-the-agent-its-role)
- [Inspect: Read the playbook before trusting it](#inspect-read-the-playbook-before-trusting-it)
- [Test: Test the Skill with an RFP](#test-test-the-skill-with-an-rfp)
- [Verify: Turn source weights into evidence](#verify-turn-source-weights-into-evidence)
- [Author: Package and test a guided intake (optional)](#author-package-and-test-a-guided-intake)
- [Explore: Inspect this runtime, not an imagined one (optional)](#explore-inspect-this-runtime-not-an-imagined-one)
- [Take it with you](#take-it-with-you)

## Configure: Give the agent its role

**6 minutes · Copilot Studio · Build**

**Outcome:** An RFP Response Agent with reviewed Work IQ access and concise base instructions.

1. Open [Copilot Studio](https://copilotstudio.microsoft.com/). On **Home**, select **Agent** to create an agent on the **Microsoft Copilot harness**, not the **Standard harness**. The new agent can take up to a minute to open; don't select **Agent** again. On **Build**, replace **Untitled Agent** with:

```text
RFP Response Agent
```

<details>
<summary>Another route to the same agent</summary>

Open **Agents → More create options** beside **New agent**, then choose the **Agent** option for the Microsoft Copilot harness. Avoid the plain **New agent** button for this lab. Check the **Agent harness** or **Powered by** column in the list. Older badges can retain the former harness name; a **New name, same harness** notice explains the rename.

</details>

2. In the right-hand panel, find **Skills**, **Tools**, and **Knowledge**. Select **Work IQ** under **Tools** to review its Microsoft 365 services and connection. If **Connection** shows **Provided by end user**, there's nothing to set up: each person who chats with the agent uses their own Microsoft 365 account. Select **Cancel** to close the dialog. Otherwise, a green check with the connection name means it's already connected. If there's no green check, open **Connection**, sign in with your lab account and select **Done**. Work IQ uses your lab account's Microsoft 365 data and can only see what that account can already access. Leave the existing **Search all websites** source in place; do not add extra connectors.

**If Work IQ is missing:** Select **+** beside **Tools**, search for `Work IQ`, select the **MCP** tab, then **Work IQ**. Ask your facilitator if access is missing; do not switch to a production identity.

3. Paste this entire block into **Build → Instructions**, not Preview chat:

```text
You are the RFP Response Agent for our organization. You help our team write clear, accurate answers to customer RFPs (requests for proposal).

When you are given an RFP question or document:
- Find the material we already have: past RFP responses, product documentation, and company policies.
- Draft the answer in our voice - direct, specific, and free of marketing filler.
- Keep each answer self-contained so it can be pasted straight into the RFP form.
- Never invent facts about our products, pricing, security posture, or certifications. If you cannot find a source, say so.

Ask a clarifying question when the request is ambiguous. Keep answers concise unless the RFP asks for detail.
```

**Reveal — Why not paste the whole procedure here?** Base instructions define the role; a Skill supplies a relevant procedure. Short role instructions avoid repeating long procedures across agents. The Skill bundles activation language, instructions, and references so the relevant playbook can load on demand.

**Quick check:** Where should the detailed reusable RFP procedure live?
- **In a Skill, separate from the short base instructions. — Correct.** The agent keeps its role and loads the matching procedure and references when needed.
- Only in a long greeting pasted into every conversation. — A greeting does not create an attached, reusable Skill package.

**If your options differ:** Check the Microsoft Copilot harness and lab account. Ask the facilitator about missing rollout or connection access instead of creating an agent on a different harness.

## Inspect: Read the playbook before trusting it

**6 minutes · Copilot Studio · Skills**

**Outcome:** The rfp-response Skill attached, with its description and answer library inspected.

1. Download [rfp-response.zip](assets/rfp-response.zip?raw=true), then open **Build → Skills → + → Upload a skill** and choose the ZIP. **Saving skill...** can take up to 2 minutes and shows no progress. Don't select anything until the dialog closes and **rfp-response** appears above Work IQ. Then select **Save** if enabled and wait for **Your agent has been saved.**

Uploads accept `SKILL.md` or a ZIP containing it, with YAML **name** and **description** fields. **Create from blank** is a separate authoring option.

The **Draft** badge can remain on a saved, unpublished agent. If the page then shows **Untitled Agent** and no Skill, your work is still saved; see the notes at the end of this exercise.

2. Select **rfp-response** to open its files. Wait until the file tree shows **16 files**; the Skill isn't ready to test before then. In `SKILL.md`, read **Name**, **Description**, and **Instructions**. Notice how phrases such as “respond to this RFP” match likely user requests.

   In the file tree, open **references/answer-library.md** and review the approved answers. Use the **…** button beside **X** to find **Download** and **Replace**, then close the viewer with **X**.

   The answer library describes a fictional company, **Aventra Software Group**, so the proposal will name Aventra even though the instructions say “our organization.” In a real deployment, replace these files with your own approved company material.

   Uploaded Skills are **Read-only**; changes require editing and replacing the package. Skills made with **Create from blank** are editable in place. Do not replace this sample.

   <picture><img src="images/skill-description.webp" alt="The rfp-response Skill viewer showing its description, answer library, checker script, and menu beside the close button."></picture>

**Reveal — What is included in the Skill package?** A clear description and approved reference files make the Skill reusable. The description helps select the playbook; references supply approved facts, while assets and scripts support examples and artifacts. A vague description can prevent activation before the procedure runs.

**Quick check:** The uploaded Skill needs a correction. What is the right path?
- Edit its read-only Name and Instructions fields directly. — Uploaded fields are read-only; blank-authored Skills are the editable-in-place case.
- **Download, edit the package, then use Replace. — Correct.** An authoring chat does not synchronize the installed package automatically.

**If upload fails:** Keep the exact validation error. Check for `SKILL.md` with YAML name and description. If you can't fix it, show the error to your facilitator.

**If the page shows Untitled Agent after saving:** Your work is saved; the page didn't refresh. Open **Agents** and select **RFP Response Agent**. If **Leave without saving?** appears, select **Discard**, not **Save and continue**.

**If the Skill viewer stays on Loading skill...:** Select the **X** on the **rfp-response** chip under **Skills**, then select **Delete** in **Delete skill?**. Upload the ZIP again and wait until the viewer shows **16 files**.

## Test: Test the Skill with an RFP

**10 minutes · Copilot Studio · Preview**

**Outcome:** A proposal in Markdown and PDF, plus a CSV checklist from the bundled script.

1. Download the [City of Westbrook RFP](assets/01-westbrook-permitting-portal.md?raw=true). Open **Preview** and use the **+** button beside the message box to attach it. Leave **Debug mode** on, then send:

```text
We are bidding on this RFP. Draft our response.
```

The sample's fixed submission date has passed; a deadline warning is careful behavior, not a failed run.

The reply can take about 3 minutes. While it works, the trace can show **Thinking** with **0 items complete**; wait for the reply. The **credits** figure at the top of **Preview** shows the credits used so far.

2. Expand the `rfp-response` card in the activity trace. Look for `skill: rfp-response` under **Input**. It shows which skill the agent selected. You don't need to read the rest of the trace; it can mention an incomplete step even when the run worked.

   <picture><img src="images/skill-load-trace.webp" alt="Expanded Using skill: rfp-response trace showing the matched description and skill input."></picture>

3. Read the summary for the proposed approach and anything the agent needs from you.
4. Download and open the Markdown proposal, the PDF, and `proposal-checks.csv`. Select a file card under the reply to open it; if a preview opens, select **Download**. Check that the proposed fee is the same in the PDF and the Markdown. Each row in `proposal-checks.csv` is a gap the agent left for you to fill, such as `Marker: [Insert submission date]`, with its line number in the Markdown. Find one of those markers in the Markdown or PDF.

   <picture><img src="images/uc1-output-files.webp" alt="Preview reply listing the Markdown proposal, PDF proposal, and CSV checklist, with download cards for all three."></picture>

5. Pick one fact in the proposal, such as a certification, and check that it appears in **references/answer-library.md**.

   `proposal-checks.csv` comes from the Skill's bundled script. It lists unfilled markers such as `[Insert submission date]`, `TBD` or `NEEDS SME INPUT`, plus any missing buyer headings. It doesn't check whether claims are true.

**Reveal — Why did the agent select the Skill without being told to?** The orchestrator matched the request to its description. The playbook directs it toward approved evidence and gaps; that is guidance, not a guarantee. Open the files and check key claims against the sources before a customer sees them.

**Quick check:** What shows that the agent selected the Skill?
- **The trace lists rfp-response under Input. — Correct.** Check the reply for the files it produced.
- The answer sounds professional. — Polished wording does not establish that the Skill loaded or facts are supported.

**If the Skill does not load:** Inspect its description first.

**If the agent says the skill is incomplete and won't draft:** In **Build**, delete the **rfp-response** Skill and upload the ZIP again, as in **Inspect**. Then select **New chat** in **Preview**, attach the RFP and send the prompt again.

**If the CSV is missing:** Ask the agent to run the bundled checker on the existing Markdown proposal and attach the CSV.

**If the PDF is missing:** Ask the agent to make and attach a PDF from the Markdown it already created.

## Verify: Turn source weights into evidence

**8 minutes · Preview · Agent sandbox**

**Outcome:** An actual downloadable PNG plus five source weights totaling 100.

1. In the **same Preview conversation**, send this prompt and wait for the result. If the agent says it can't find the RFP, attach it again and resend:

```text
Use your sandbox to analyze section 4, Evaluation criteria, of the attached City of Westbrook RFP. Read the source file with code and extract the criterion names and numeric weights; do not use scores or coverage claims from our proposal.

Execute code to create a horizontal bar chart using matplotlib if it is installed, or another charting library already available in your sandbox. Keep the criteria in source order, label every bar with its weight, and label the axis "Evaluation weight (points)". Title the chart "City of Westbrook RFP - Evaluation criteria".

Check that there are five criteria and that their weights sum to 100. If the source differs, report the discrepancy rather than changing its values. Save the chart as westbrook-evaluation-weights.png, verify the image opens, and attach the actual PNG. Also show the extracted data table and name the charting library you used.

Do not regenerate the proposal, install packages, call external services, or invent data. If sandbox execution, the source file, or a usable charting library is unavailable, report that explicitly instead of claiming to have created a chart.
```

2. Select the chart in the reply to open it full size (the chat shows a cropped preview), then select **Download** to save `westbrook-evaluation-weights.png`. Compare it with **4. Evaluation criteria** in the **City of Westbrook RFP** you attached. The chart should show the same five criteria in the same order: Technical approach **30**, Relevant municipal experience **25**, Cost **20**, Project team **15**, Timeline **10** (total **100**). These are evaluation weights, not scores awarded to Aventra.

![Five horizontal bars in RFP source order with weights 30, 25, 20, 15, and 10 and an Evaluation weight (points) axis.](images/evaluation-weights.webp)

*Compare the five bars with the evaluation table in the City of Westbrook RFP.*

**Reveal — What did you actually verify?** Check the actual file against the source, not the agent's claim. Sandbox capabilities must be observed, not assumed. Opening the image and checking it against the RFP verifies the output without confusing evaluation weights with proposal scores.

**Quick check:** Technical approach has value 30. What does that mean?
- Aventra has been awarded 30 points. — The source gives evaluation weights, not vendor scores.
- **Technical approach carries 30 of the RFP's 100 evaluation points. — Correct.** It is a checked source weight, not a performance claim.

**If you get only a script or text chart:** Capture the exact error and check sandbox access with your facilitator or admin. A real downloadable image is required.

**Core complete.** Review the takeaways or continue with the optional extensions below. No publishing is required.

## Author: Package and test a guided intake

**Optional · 25 minutes · Copilot Studio · Preview + Skills**

**Outcome:** A project-intake Skill ZIP, installed with base instructions and checked in two fresh conversations.

### Prepare the authoring chat

1. Download the [Skill-generation materials](assets/skill-generation/skill-generation-materials-v3.zip) and extract them to a local folder, not a OneDrive for Business folder (encrypted files there may not open). You'll only use `project-intake-process-v2.docx`. Create a separate **Home → Agent** on the **Microsoft Copilot harness** named **Project Process Assistant**; do not reuse the RFP agent.
2. Leave **Build → Instructions empty**; clear generated instructions if present. Do not add Skills or connectors yet, and leave **Work IQ** and **Search all websites** as they are. Under **Model**, select a reasoning model such as **Claude Opus 5.5**. If it isn't listed, ask your facilitator which model to use. Select **Save** and let the first save finish; it can return you to **Build**.

These are fictional source documents, not a ready-made Skill. The procedure collects **business goal, intended users, desired outcome, and target date**, reuses supplied answers, accepts unknowns, asks one missing question at a time, and requests confirmation. Skills can guide conversations like topics, but do not replace deterministic ordering, validation, or branching.

3. Open **Preview** and select **New chat**. Use the **+** button beside the message box to attach only `project-intake-process-v2.docx`, then send the full block below. The prompt uses the harness's former name; it means the **Microsoft Copilot harness**.

```text
Create a portable Agent Skill named project-intake-guide for a Copilot Studio agent powered by the GitHub Copilot harness.

Use the attached project-intake-process-v2.docx as the procedure. Activate for requests such as "I want to request a project" or "Help me scope a new project", not for general questions about project management.

Collect the business goal, intended users, desired outcome, and target date. Reuse details already supplied. Ask only one missing question at a time. Accept "not yet known" and record it without asking again. Once all four fields have either a value or an explicit unknown, show a summary and ask for confirmation. Apply corrections without restarting. Confirmation means the summary is accurate, not that the project is approved.

Use your sandbox to create a real downloadable ZIP with SKILL.md at its root. SKILL.md must have valid YAML front matter with name and description, followed by Markdown instructions. Include a faithful Markdown version of the Word process under references/ and refer to it from the instructions. The finished intake Skill must not require tools, scripts, external services, or automatic actions. Keep the agent's base instructions separate from the Skill. Create the package now; do not start the intake interview or add agent instructions.

Before packaging, check the procedure against an incomplete opening request and a request that supplies all four fields. Report limitations; this drafting check does not prove the uploaded Skill works. Provide the actual ZIP file, not just a description or a suggested script. If file generation fails, report the error rather than inventing a download.
```

4. **Skip this if you already have a downloadable Skill ZIP.** If you got questions, a draft or an intake interview instead, answer any questions, then send this in the **same Preview chat**:

```text
Create the reusable Skill package from the process; do not run intake yet. Provide the downloadable ZIP.
```

### Review, upload, then add the role

1. Download the generated Skill ZIP (for example `project-intake-guide.zip`) and unzip a copy. Open `SKILL.md` and check that it starts with a **name** and **description** and asks for the four project details.
2. In the **same agent**, select **Build → Skills → + → Upload a skill** and upload the **ZIP file** itself, not the unzipped files. Wait for saving. Then add the instructions below into **Build → Instructions** and save:

```text
You help users capture and confirm project intake details. Use relevant Skills when requests match, and follow the loaded Skill's procedure for the conversation.

Never invent missing details or imply that a project has been approved, funded, or scheduled. Do not send messages or make changes to external systems. Answer general project-management questions without starting intake unless the user requests it.
```

### Test 1: Complete an incomplete request

Start a **new Preview conversation** in the same agent, without attachments. Send this without naming the Skill:

```text
I want to request a new project: an agent to help our support team.
```

Wait for a missing-detail question. Send **only the matching reply** in the **same Test 1 conversation**, not all three together.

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

When the summary appears, check that it kept the support team as the users and shows the date as not yet known. Confirm in the same chat:

```text
Yes, that summary is accurate.
```

Confirmation means accuracy, **not project approval**.

### Test 2: Correct a complete summary

Start another **new Preview conversation** without attachments. Send:

```text
Help me scope a new project. Goal: reduce repeat support questions. Intended users: our support team. Desired outcome: a searchable FAQ assistant. Target date: not yet known.
```

Check that it summarizes without repeating intake questions. Send this correction in the **same Test 2 conversation**:

```text
Change the intended users to new support hires.
```

Check that the revised summary changes only the intended users, then confirm:

```text
Yes, that summary is accurate.
```

**Reveal — What makes the generated package usable?** Upload, observe, and test. The authoring prompt makes a ZIP, base instructions define the role, and fresh conversations test the loaded Skill. A drafting self-check is not evidence that the installed package works; Skill guidance is not deterministic validation.

**Quick check:** The authoring chat says the Skill passed its self-check. Are you done?
- Yes; its self-review proves the uploaded Skill works. — A drafting check is not a test in a fresh conversation.
- **No; upload it and run both intake tests. — Correct.** Check actual activation, reuse, unknowns, correction, and confirmation.

**If it interviews instead of packaging:** Check that Build instructions were empty and only the process document was attached. Send the step 4 follow-up prompt once. Keep authoring, installation, and testing as separate actions.

## Explore: Inspect this runtime, not an imagined one

**Optional · 8 minutes · Copilot Studio · Agent Harness Explorer**

**Outcome:** An inspected HTML runtime report, with optional JSON and Markdown exports.

1. Open the [Agent Harness Explorer gallery page](https://microsoft.github.io/cat-agent-skills/skills/agent-harness-explorer/). Under **Add this skill**, read **Add only what you trust**. Acknowledge only if you trust it, then select **Download bundle (.zip)**. Keep the ZIP if you need it offline.
2. Create a separate **Home → Agent** on the Microsoft Copilot harness named **Harness Explorer**, apart from the RFP and intake agents. Paste this into **Build → Instructions**, not chat:

```text
Help me understand the capabilities actually available in this agent's harness. Use the Harness Explorer Skill for runtime inspection. Distinguish observed capabilities from assumptions and unavailable observations. Never expose secrets or full environment-variable values.
```

3. Select **Build → Skills → + → Upload a skill** and upload the gallery ZIP. Confirm **agent-harness-explorer** appears; do not add connectors or publish. Remove **Work IQ** from **Tools**. Open **Preview** and send:

```text
Inspect the harness. Use the Skill's passive probes only. Report the observed Python runtime and installed libraries, and the tools, Skills, and MCP servers actually visible to this agent. Clearly distinguish observed, not visible, and unverified capabilities. Do not install packages, make network requests, run active-safe probes, or read unrelated files. Generate a downloadable HTML harness report.
```

4. Download and open the `harness-report.html` attachment. Check that it describes this agent's runtime, not a generic list of platform features.
5. Optionally send this in the same chat:

```text
Export the latest snapshot as JSON and Markdown.
```

Download the JSON and Markdown exports now; the agent may not remember the snapshot later. You may provide the report to an authoring chat as supporting context; **do not share reports containing sensitive information**. The snapshot describes only this agent in this session.

**Reveal — Does a missing observation mean a missing feature?** Visibility and support are different questions. A Python probe cannot independently see every agent tool or MCP server. **Not visible does not mean unsupported.** Unobserved capabilities remain unverified.

**Quick check:** A Python probe cannot see an MCP server. What can you conclude?
- That server is unsupported everywhere. — Probe visibility is not a product-wide support statement.
- **It was not visible to that probe in this run. — Correct.** Scope the observation to the agent and run that produced it.

**If no report file appears:** Record the exact generation error and ask the facilitator. A generic capability list or an invented download is not runtime evidence.

## Take it with you

- **Match:** Write descriptions in the user's words. If a Skill never loads, inspect activation language first.
- **Separate:** Keep the role in base instructions and reusable procedures, references, assets, and scripts in the Skill.
- **Ground:** Use approved files and report missing certifications, experience, or prices rather than inventing commitments.
- **Verify:** Open real artifacts, compare them with sources, and distinguish observed execution from a claim. A human must review proposal facts and commercial numbers before customer sharing.
- **Test:** Test the installed Skill in fresh conversations. A self-review is not proof, and a Skill is not deterministic validation.

**Reflect:** Which repeatable procedure in your work belongs in a Skill, which source files would you trust, and what two tests would reveal a misleading success?

**Cleanup:** No publishing, scheduled jobs, or customer sends are required. Keep proposals as reviewed drafts; stop test runs when finished to avoid unnecessary credit use. Follow facilitator guidance for retaining or removing lab agents and downloaded files.

### Product guidance

- [Microsoft Copilot harness overview](https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview#github-copilot-harness) — Learn may retain the former section name.
- [Skills overview for agents](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview)
- [Add and replace an uploaded Skill](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-add-existing)
- [Manage and delete Skills](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-manage)
- [Create a Skill](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-create)
- [CAT: Agents Have Skills Now](https://microsoft.github.io/mcscatblog/posts/modern-mcs-agent-skills/)
- [CAT: Turn Your Daily Digest Into a Podcast](https://microsoft.github.io/mcscatblog/posts/podcast-script-skill/)

Product UI, models, and capabilities vary by environment; generated results differ.
