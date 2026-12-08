---
slug: workflows-autonomous
permalink: /labs/workflows-autonomous/
lab_format: missions
module: workflows-latest
title: "Workflows"
order: 342
duration: 45
difficulty: 300
lab_type: local
section: advanced_labs
journeys: ["autonomous-ai", "developer"]
description: "Learn to build workflows that plan tasks, classify incoming email and ask for approval before sending a reply."
classes: wide
author_profile: false
toc: false
mission_lab:
  headline: "Build workflows"
  headline_emphasis: "for tasks and email"
  promise: "You'll start with a workflow that plans a To Do task. Then you'll classify email and review an AI-drafted reply before approving it to be sent."
  hero_image:
    src: /labs/workflows-autonomous/images/inquiry-path-succeeded.webp
    alt: "Successful Copilot, Human review, If, and Reply to email steps; Flag email and Archive email are skipped."
    width: 875
    height: 160
    caption: "The Customer Inquiry path drafts a reply, waits for approval, and sends it."
  scenario: |-
    This lab uses **Workflows** in the **Microsoft Copilot harness**. You'll first automate planning a new To Do task. Then you'll work with an order-desk mailbox that receives promotions, customer questions, supplier delays and quote requests. You'll classify these messages and use company information to draft a customer reply, with human approval before it is sent.
  self_setup: |-
    Use a development environment with Copilot Studio **Workflows**, available Copilot Credits, Outlook, and Microsoft Copilot access.

    Import [LAB: Order Management Workflows](../mcs-workflows/assets/solutions/LABOrderManagementWorkflows_1_0_0_8.zip) and connect the requested services. The solution includes the Order Management Workflow and Price Quote Agent. Ensure you can edit and publish the workflow before starting.

    Task planning also needs Microsoft To Do. Optional extensions need [Warehouse MCP](../mcs-workflows/assets/mcp-servers/EnhancedTaskCompletion_1_0_0_2.zip), or the SharePoint pricing guide and Dataverse account records for the Price Quote Agent.
  prerequisites:
    - "Sign in to [Copilot Studio](https://copilotstudio.microsoft.com/) with your provided training account and select its assigned environment."
    - "Open [Outlook](https://outlook.office.com/) with the same account."
  pacing: "Exercises Automate tasks, Inspect routing, Classify email and Review replies take about 45 minutes, or up to 60 minutes if you are new to the workflow designer; exercises Handle inventory and Generate quotes are optional."
  missions:
    - id: time-block
      verb: Automate tasks
      title: "Plan a new task with an agent"
      minutes: 25
      tool: Microsoft To Do · Agent · Outlook Calendar
      brief: "Create a To Do Time Block workflow that watches your default Tasks list."
      outcome: "A personal calendar block and a task with a due date, reminder, and useful notes."
      steps:
        - title: "Open To Do and create the workflow"
          instruction: |
            In [Microsoft To Do](https://to-do.office.com/), sign in with the same training account. The workflow watches your default **Tasks** list, so no new list is needed.

            In Copilot Studio, select **Workflows → New workflow**. It opens as **Untitled workflow** in **Draft**. Rename it **To Do Time Block**: select the name in the designer header (*Click to rename*), replace the existing text with the new name, and press **Enter**.
        - title: "Switch to a To Do trigger and add an agent"
          instruction: |
            Use the **Microsoft To-Do (Business)** connector, not the Consumer one, which is for personal Microsoft accounts.

            Select the **Start** node and switch **Trigger type** from **Manual** to **Connector**. Select **Select trigger...**, search `to-do`, and under **Microsoft To-Do (Business)**             select **When a new to-do in a specific folder is created**. In **Connection**, wait for your training-account connection to resolve and reuse it. This can take about 20 seconds; your account then shows a green check. Only if it is missing or incorrect, select **Create new connection → Create** and sign in with your training account. In **To-do list**, select **Tasks**; the **Needs setup** badge clears.

                        Select **+ → Agent** after the trigger, reuse your training-account connection, and choose **New agent for this workflow**. Keep the default model next to **Instructions**.
          screenshot:
            title: the To Do trigger on your Tasks list
            src: /labs/workflows-autonomous/images/uc1-trigger-tasks-list.webp
            src_dark: /labs/workflows-autonomous/images/uc1-trigger-tasks-list-dark.webp
            alt: "Trigger When a new to-do in a specific folder is created under Microsoft To-Do (Business), with To-do list set to Tasks."
            width: 1240
            height: 355
            caption: "Pick the Business trigger; the Consumer one targets personal Microsoft accounts."
        - title: "Start the goal in Instructions"
          instruction: "Paste this first fragment into the agent's **Instructions**. Add a space, type **/** on your keyboard to open the dynamic-content picker, and insert the trigger's **Title** token before the next fragment. The chip can show an expression such as `items('Apply_to_each')?['title']` instead of **Title**, and an **Apply to each** loop appears around the **Agent** node on the canvas. Both are expected; keep them."
          prompt_label: Agent · Instructions · Before Title token
          prompt: |-
            Find a time that is appropriate for this task
        - title: "Complete the goal after the Title token"
          instruction: "Add a space after the **Title** token and paste this second fragment."
          prompt_label: Agent · Instructions · After Title token
          prompt: |-
            on my calendar in the next couple of business days and block that time on my calendar to work on this task. Then update the to-do with a due date a week out from the time block we created. Add appropriate notes and suggestions in the notes on key things I might want to consider. Also set a reminder 2 days before the due date. Make sure that the format of the Calendar notes and To-Do are formatted properly for the user to be able to read them well. Only schedule the time block within my normal working hours of 8:00 AM to 5:00 PM.
          screenshot:
            title: the agent's instructions
            src: /labs/workflows-autonomous/images/uc1-agent-instructions.webp
            src_dark: /labs/workflows-autonomous/images/uc1-agent-instructions-dark.webp
            alt: "Agent Instructions with the trigger Title token between the two fragments."
            width: 1240
            height: 465
            caption: "The Title chip can display its expression instead of the word Title."
        - title: "Add the agent's tools and publish"
          instruction: |
            Select the **Agent** node on the workflow canvas to open its settings. In that agent's **Tools** section, select **+** and add these three tools:

            - **Find meeting times** from **Office 365 Outlook**
            - **Create event** from **Office 365 Outlook**
            - **Update to-do** from **Microsoft To-Do (Business)**

            These tools must appear in the agent's **Tools** list; do not add them as separate connector nodes on the workflow canvas. Reuse your training-account connections. If **Connection** shows **Not connected** for the first Outlook tool, open it and select **Create new connection**, then **Create**. Pick your training account in the sign-in tab that opens, return to Copilot Studio and select **Add**. The other tools reuse your connections.

            Then scroll down in the agent settings and turn on **Web search**.

            Select **Save**, then **Publish**. Publishing can take a couple of minutes; wait until the label next to the workflow name changes from **Draft** to **Published**. Then check that the workflow shows **Enabled** before adding the task.
          screenshot:
            title: the published To Do Time Block workflow
            src: /labs/workflows-autonomous/images/uc1-workflow-published.webp
            src_dark: /labs/workflows-autonomous/images/uc1-workflow-published-dark.webp
            alt: "Published To Do Time Block workflow with Trigger, Apply to each and Agent nodes."
            width: 1536
            height: 820
            caption: "Apply to each appears automatically when the Title token is inserted."
        - title: "Create the original sample task"
          instruction: "Open the [Microsoft To Do app](https://to-do.office.com/), select your **Tasks** list in the left pane, not **My Day**, and add the task title below. If a tour appears, close it before you type. The agent only blocks time on your calendar to work on this task; it doesn't book the venue."
          prompt_label: Microsoft To Do · Tasks · Task title
          prompt: |-
            Book Skull's Rainbow Room in Nashville for Next Friday
        - title: "Check the calendar block and updated task"
          instruction: |
            In Copilot Studio, open **Workflows → To Do Time Block**, then select **Activity**. Select **Refresh** and open the run that started after you created the test task. The To Do trigger checks for new tasks periodically, so a run can take a few minutes to appear; wait and refresh rather than adding the task again. A finished run shows a green check and its duration.

            In the run diagram, follow **Trigger → Apply to each → Agent**. Select the **Agent** node to read its tool calls and output. Look for **Find meeting times**, **Create event** and **Update to-do**.

            Open the task in [Microsoft To Do](https://to-do.office.com/) and the event in [Outlook Calendar](https://outlook.office.com/calendar/). If **Your privacy matters** appears in Outlook, read it and select **Continue**. Check that your calendar has a new time block during working hours and that the task now has a due date, a reminder and notes. Don't worry if the agent reads **Next Friday** differently than you expect. The agent may report the time in UTC while Outlook shows your local time, so times can look shifted because of timezones. Verify the saved task and event, not only what the agent says it did.
      reveal:
        title: "Dynamic data turns a goal into a per-item action"
        line: "The Title token tells the agent which task to plan; its tools let it update your calendar and the task."
        explanation: "An agent can choose how to satisfy a goal rather than replay one fixed action. Calendar and task checks remain necessary."
        flow: ["New task → Title token", "Agent → calendar and task tools", "Calendar block + updated task"]
      check:
        question: "Why insert the trigger's Title token into the agent instructions?"
        options:
          - text: "It gives the agent the title of each new task to plan."
            correct: true
            feedback: "Correct. Dynamic content makes the same workflow work with each incoming task."
          - text: "It makes every run plan the same fixed task."
            correct: false
            feedback: "A fixed task title would repeat the same request; the token supplies the current task."
    - id: isolate
      verb: Inspect routing
      title: "Understand the prepared email workflow"
      minutes: 5
      tool: Copilot Studio · Workflows
      brief: "Follow an incoming email from its trigger to the classification branches."
      outcome: "You can explain what starts the workflow and how it chooses an action."
      steps:
        - title: "Open the starter and set up node connections"
          instruction: |
            Select **Workflows → Order Management Workflow → Build**.

            Select each node on the canvas, including nodes in every branch. Where a **Connection** field is shown, select your training-account connection, or select **Create new connection** if there isn't one.

            The **Human review** connection may not be created by default. If it isn't, open that node, select **Create new connection** in **Connection**, complete the setup and select the new connection. If you already created it, reuse it. Resolve missing-connection warnings on all nodes before publishing; an unconnected node can block publication even if your next test uses another branch.

            **If your Outlook isn't in English:** the workflow is set to the English folder names *Inbox* and *Archive*, so it can't find your folders. Choose them yourself:

            - Open **When a new email arrives**, select **Folder**, and choose your inbox.
            - Open **Archive email** in the **Other** branch, select **Folder**, and choose your archive folder.
        - title: "Follow the email through the workflow"
          instruction: |
            Open the trigger: **When a new email arrives** from **Office 365 Outlook**, not **Outlook.com**. Leave its **Subject filter** as it is: only emails whose subject contains **Order Management** start the workflow. The filter shows as a **string** chip; hover over it to see `string('Order Management')`.

            Follow the canvas to **Classify**, then explore the **Quote Request**, **Supplier Delay**, **Customer Inquiry**, and **Other** branches. Notice that each branch handles a different kind of email.
      reveal:
        title: "One trigger, different actions"
        line: "The trigger starts the workflow; classification chooses the branch."
        explanation: "The subject filter selects relevant messages. Classify uses the email content to choose what happens next."
        flow: ["Incoming email", "Classify", "Selected branch"]
      check:
        question: "What decides which branch handles an incoming email?"
        options:
          - text: "Classify selects a category from the email content."
            correct: true
            feedback: "Correct. The trigger starts the workflow and Classify routes the message."
          - text: "The subject filter runs every branch."
            correct: false
            feedback: "The filter decides which emails start the workflow, not which branch runs."
    - id: route
      verb: Classify email
      title: "Classify a quote and route an unrelated email"
      minutes: 5
      tool: Classify · Outlook · Activity
      brief: "Test how Classify labels a quote request, then send an email that the Other branch archives."
      outcome: "Quote Request node output plus a separate successful Other run and actual archived message."
      steps:
        - id: route-configure
          title: "Choose the model for Classify"
          instruction: |
            On the workflow canvas, select the existing **Classify** node. In the panel on the right, open **Configure**. Next to **Input to classify**, choose **GPT 6 Sol** from the model dropdown. If it isn't listed, choose another available model.

            Leave the **Body** token in place. It supplies the text of each incoming email. Under **Categories**, you'll see **Quote Request**, **Supplier Delay**, and **Customer Inquiry**. On the canvas, **Other** handles messages that don't match any of the three.
          screenshot:
            src: /labs/workflows-autonomous/images/classify-model.webp
            src_dark: /labs/workflows-autonomous/images/classify-model-dark.webp
            title: "Model and email input on Configure"
            alt: "Input to classify with GPT 6 Sol selected in the model dropdown and the Body token in the field below."
            width: 712
            height: 280
            caption: "On Configure, the dropdown selects the model. The Body token below it supplies the email text."
        - id: route-1
          title: "Test a quote request"
          instruction: |
            At the top of the same **Classify** panel, switch from **Configure** to **Run node**. Under **When a new email arrives**, paste the sample below into **Body** and select **Run**.

            Under **Output**, look for **category: Quote Request**. Only **Classify** ran; no email was sent.
          prompt_label: Classify · Run node · Body
          prompt: |-
            Hi, I would like to request a quote for 500 units of Product A.
          screenshot:
            src: /labs/workflows-autonomous/images/classify-quote-result.webp
            src_dark: /labs/workflows-autonomous/images/classify-quote-result-dark.webp
            title: "Test input and output on Run node"
            alt: "Classify panel with Run node selected beside Configure, the sample in the Body test input, and Quote Request output."
            width: 406
            height: 505
            caption: "On Run node, Body holds the sample email. Output shows the predicted category: Quote Request."
        - id: route-2
          title: "Publish the workflow"
          instruction: |
            Confirm every node that requires a connection has one selected, including **Human review**. Select **Save** (or **Ctrl+S**) then **Publish**. Wait for **Published**, then return to **Workflows** and confirm **Enabled**.
          help: "If publishing reports a missing connection, open the named node, create or select its connection, then save and publish again. If **Save** and **Publish** are greyed out after the node test, open **Classify** → **Configure** and reselect the model next to **Input to classify**. This turns **Save** back on. Select **Save**, then **Publish**."
        - id: route-3
          title: "Address the Other test to yourself"
          instruction: |
            Open Outlook. If **Your privacy matters** appears, read it and select **Continue**. Compose a new message, enter your own email address in **To** and paste this subject. Don't send it yet; you'll add the body in the next step.
          prompt_label: Outlook · Other test · Subject
          prompt: |-
            Order Management - Congratulations! Your order desk has been selected
        - id: route-4
          title: "Send the promotional test email"
          instruction: "Paste this sample promotional message and select **Send**."
          prompt_label: Outlook · Other test · Body
          prompt: |-
            Dear Order Manager,

            Congratulations! Your order management team has been selected in our monthly business draw and is entitled to claim an exclusive cash reward.

            To release your reward, please reply with your full name and contact details, and a small processing fee may apply.

            Act soon, as unclaimed rewards expire.

            Regards,
            Promotions Team
            MegaDraw Rewards
        - id: route-5
          title: "Verify both Activity and Archive"
          instruction: |
            In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, follow **Classify → Other → Archive email** and check for **Succeeded**. Separately find the exact message in your archive folder in Outlook.

            If no run appears, check **Enabled** and that the subject contains **Order Management**. Otherwise, continue to Review.
          screenshot:
            src: /labs/workflows-autonomous/images/other-path-succeeded.webp
            src_dark: /labs/workflows-autonomous/images/other-path-succeeded-dark.webp
            title: "Other branch executed"
            alt: "Executed Other branch leading to a successful Archive email action."
            width: 420
            height: 90
            caption: "The Other branch archives the promotional email."
      reveal:
        title: "Classification is not delivery"
        line: "Run node only shows the category; a real email runs the whole workflow, including Archive email."
        explanation: "The Quote Request test ran only Classify. The promotional email started the workflow from Outlook and ran Archive email. You also checked your archive folder, because a successful run alone doesn't show where the email ended up."
        flow: ["Body sample → category", "Self-email → trigger", "Other → Archive → mailbox verification"]
      check:
        question: "Does the Quote Request test mean a quote email was sent?"
        options:
          - text: "No. Run node only ran Classify; nothing after it ran."
            correct: true
            feedback: "Correct. To see an action happen, send a real email, as you did for Other."
          - text: "Yes. A successful category test executes every action in that branch."
            correct: false
            feedback: "Run node ran only Classify; no quote was sent."
    - id: review
      verb: Review replies
      title: "Approve a grounded reply, then verify delivery"
      minutes: 10
      tool: Copilot · Human review · Outlook
      brief: "Inspect the draft-and-approval path and send the exact Customer Inquiry sample to yourself."
      outcome: "A reviewed answer or holding reply, a successful approved run, and its received email."
      result_check: "Your Outlook mailbox contains the reviewed reply, and the matching run executed Reply to email. A safe rejection instead leaves the original flagged with no reply; it is not the approved-reply outcome."
      steps:
        - title: "Inspect the grounded drafting step"
          instruction: |
            In Copilot Studio, go back to **Workflows → Order Management Workflow → Build** and open **Classify → Customer Inquiry → Copilot**. **Customer question** uses the incoming email **Body**. Read the prompt that's already there and keep it as it is. It searches your earlier emails for an answer. If it finds one, it drafts a reply; if not, it drafts a holding reply without invented facts.

            The Copilot node only reads and drafts. The **Reply to email** node later sends the reply.
        - title: "Inspect the human decision and reply fields"
          instruction: |
            Open **Human review**. It sends the Copilot draft through **Outlook** to the sender of the incoming email (**From**); because you email yourself, you are the reviewer. It asks **Send proposed reply?** with one **Yes/No** input named **Approve**.

            Next, the **If/Else** node checks your answer: **Yes** leads to **Reply to email** and **No** leads to **Flag email**.
        - title: "Prepare the inquiry subject"
          instruction: "Compose a new Outlook message to your own email address. Paste this subject; add the body in the next step before sending."
          prompt_label: Outlook · Customer Inquiry · Subject
          prompt: |-
            Order Management - Question about iPad Air warranty and MDM
        - title: "Send the customer question to yourself"
          instruction: "Paste this body and select **Send**."
          prompt_label: Outlook · Customer Inquiry · Body
          prompt: |-
            Hi team,

            Quick question before we expand our last order. What is the standard warranty period on the iPad Air (M2), and can the devices be enrolled in our mobile device management (MDM)? I think we asked something similar a few months back but I can't find the reply.

            Thanks,
            Jordan Kim
            IT, Alpine Ski House
        - title: "Wait for the draft, then review it"
          instruction: |
            In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, follow **Classify → Customer Inquiry**. **Copilot** drafts first; **Human review** then waits for your response.

            In Outlook, open **Action Needed: Review Customer Enquiry Reply** and read the proposed response.

            Choose **Yes** under **Approve**, then **Submit** to send the reply. If it contains unsupported facts, choose **No → Submit** instead: the original email is flagged and **Reply to email** is skipped.
        - title: "Verify the reply and the completed route"
          instruction: |
            Open the received reply in Outlook and compare it with the draft you approved.

            Return to the same run in **Order Management Workflow → Activity**. In the run diagram, confirm **Succeeded** and that **Copilot → Human review → If → Reply to email** executed. **Flag email** and **Archive email** are skipped on this approved route; that is expected.
          help: "If the approval email doesn't arrive, open the run and check whether **Copilot** is still drafting or **Human review** is waiting. If **Human review** is waiting, check its connection. Don't send the test email again; each new email starts another approval."
          screenshot:
            src: /labs/workflows-autonomous/images/inquiry-path-succeeded.webp
            src_dark: /labs/workflows-autonomous/images/inquiry-path-succeeded-dark.webp
            title: "Approved inquiry route"
            alt: "Successful Copilot, Human review, If, and Reply to email steps; Flag email and Archive email are skipped."
            width: 875
            height: 160
            caption: "The approved inquiry follows the Reply to email branch."
      reveal:
        title: "Grounding and approval solve different problems"
        line: "Copilot drafts the reply from your mailbox; you decide whether it is sent."
        explanation: "The Copilot node retrieves and drafts but does not send. Human review pauses the workflow, and the If branch allows the reply only after Yes is submitted. When the mailbox has no answer, a holding reply is the right result."
        flow: ["Question → grounded draft", "Human review → Yes + Submit", "Reply → received message + successful run"]
      check:
        question: "The mailbox has no evidence about the warranty. What is an acceptable draft?"
        options:
          - text: "A holding reply that acknowledges the question without inventing warranty or MDM facts."
            correct: true
            feedback: "Correct. Grounding matters more than a confident or specific answer."
          - text: "A specific warranty period invented to make the test look complete."
            correct: false
            feedback: "A holding reply acknowledges the question without inventing an answer."
    - id: inventory
      verb: Handle inventory
      title: "Turn a supplier delay into one verifiable Task"
      minutes: 15
      optional: true
      tool: Agent · Warehouse MCP · Dataverse MCP
      brief: "Ground a stock decision in tool data and inspect the resulting Dataverse row."
      outcome: "If prerequisites work, one Task with a verified arrival-plus-three-days due date and matching structured output."
      steps:
        - title: "Check assets and operations before building"
          instruction: |
            Event attendees use installed assets. For self-paced setup, import [Enhanced Task Completion](../mcs-workflows/assets/mcp-servers/EnhancedTaskCompletion_1_0_0_2.zip) for Warehouse MCP and ensure Dataverse MCP can create **Task** rows.

            In your Order Management workflow, select **Classify → Supplier Delay → + → Agent**. Keep **New agent for this workflow** and the default available model. Select **Expand** and name the node **Inventory Task Agent**.

            In the **Inventory Task Agent** settings, under **Tools → Model Context Protocol (MCP servers)**, add **Microsoft Dataverse MCP Server** and **Warehouse MCP Server** (detail title **Warehouse MCP**). Open each MCP server and check its list of tools: Warehouse MCP should list **Get restock date**, and Dataverse should list its operations. Check that **Connection** shows your account. If a server shows **No tools found**, remove it from this agent, add it again, save and publish, then check again. If the tools are still missing, ask the proctor.
        - title: "Set the inventory agent's instructions"
          instruction: "Paste the complete original block into **Instructions**. It limits the lookup and the columns written. Replace its two input placeholders with real dynamic content in the next step."
          prompt_label: Inventory Task Agent · Instructions
          prompt: |-
            Purpose
            You triage supplier shipment-delay notices into restock tasks for Contoso Electronics. A delay notice names a delayed product but does not include stock levels, so you use the Warehouse tool to find the current stock and judge how urgent the delay is, then record a task in Dataverse.

            Inputs
            Delay notice: [email body]
            Review by (Due Date): [due date]

            Guidelines
            Take the current stock and all restock details from the Warehouse tool; the email does not contain them.
            Judge urgency from the current on-hand quantity: zero on-hand means the delay causes a stockout and is urgent; low but above zero means the buffer is at risk; healthy stock means the delay is tolerable.
            The Warehouse is a sample-data service. If its next shipment date is in the past relative to the delay notice, state that the ETA is stale and must be reconfirmed. Do not invent a future shipment date or a warehouse location.

            Steps
            Read the product or SKU named in the delay notice.
            Call the Warehouse restock-date lookup once, passing the exact SKU from the notice (no extra spaces). It returns the current quantity, next shipment date, expected quantity, and supplier. Do not call the stock-check tool.
            Decide the urgency of the delay from the current on-hand quantity.
            Use Dataverse to create one row in the Task table in the current environment, setting only these columns:
            Subject: Restock delay - [product] ([SKU]).
            Description: the current on-hand quantity; the next shipment date, the expected quantity, and the supplier returned by the tool; the urgency judgement; and a one-line action for the replenishment team. Include warehouse location only if the restock lookup supplies it. Flag a stale shipment date for reconfirmation.
            Priority: High if the on-hand quantity is zero, otherwise Normal.
            Due Date (scheduledend): set this to the exact Review by (Due Date) input above, which is the trigger email's arrival date and time plus three days.

            Rules
            Create exactly one Task row and set only the columns listed above.
            If the product is not found in the Warehouse, record it as unrecognised for a person to check.
        - title: "Insert the body and generate the due-date expression"
          instruction: |
            Replace **[email body]** using the **lightning** dynamic-content picker with trigger **Body**. Replace **[due date]** using the lightning picker and the **diamonds → Ask Copilot to generate an expression** control above its search bar. Enter this expression-generation request.
          prompt_label: Ask Copilot to generate an expression · Due Date request
          prompt: |-
            Add 3 days to the date and time of arrival of the trigger email
        - title: "Compare the generated expression and configure typed output"
          instruction: |
            Compare the returned expression with this reference output, then select **Insert** only when it represents the trigger arrival plus three days:

            ```output
            addDays(triggerOutputs()?['body/receivedDateTime'], 3)
            ```

            Set **Output → Structured output**: `sku` **Text** (the SKU named in the delay notice), `stock` **Number** (current warehouse stock for that SKU), and `risk` **Yes/No** (true if stock is zero).
        - title: "Prepare the supplier delay subject"
          instruction: |
            Select **Save → Publish** and confirm **Enabled**. In Outlook, compose a new message to your own email address and paste this subject.
          prompt_label: Outlook · Supplier Delay · Subject
          prompt: |-
            Order Management - Shipment delay - LumiRead E-Reader
        - title: "Send the supplier delay body"
          instruction: "Paste the body and select **Send**. Send it only once; each new email creates another Task."
          prompt_label: Outlook · Supplier Delay · Body
          prompt: |-
            Hello Contoso,

            We're writing to let you know that the upcoming shipment of the LumiRead E-Reader (16GB), SKU-LUMI, has been delayed and will not arrive on the originally planned date.

            We apologise for the inconvenience and will keep you updated.

            Regards,
            LumiRead Supply Team
        - title: "Check the tool calls and the created Task"
          instruction: |
            In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, select **Classify → Supplier Delay → Inventory Task Agent** and inspect the warehouse lookup, Dataverse describe/create operations, and structured output. With the current sample data, expect `sku = SKU-LUMI`, `stock = 0` and `risk = true`. If the lookup returns different values, that's fine; check the Task against what the lookup returned.

            Open [Power Apps](https://make.powerapps.com/) in the same environment, **Tables → Task**. Find your new **Restock delay - LumiRead E-Reader (16GB) (SKU-LUMI)** row. Use Subject **Filter by** and **Created On** to distinguish duplicates.

            Check three things: the Description matches the lookup, Priority is **High** if stock is zero, and **Due Date** is three days after the email arrived (times can look shifted by timezone). If the row is missing or the due date is blank, the Task wasn't saved correctly, even if the run succeeded.
      reveal:
        title: "Structured output is not proof of persistence"
        line: "The tool result, typed output, and actual Task must agree."
        explanation: "The warehouse is sample data, so its shipment date can be out of date. The Task's due date comes from when the email arrived, not from the shipment date. Check the saved Task row, not just the agent's completion message."
        flow: ["Delay → exact SKU lookup", "Stock → urgency + typed output", "Create one Task → inspect its fields"]
      check:
        question: "Which date should the Task's Due Date use?"
        options:
          - text: "The triggering email's arrival date and time plus three days."
            correct: true
            feedback: "Correct. That deadline is separate from the supplier's shipment ETA."
          - text: "A future shipment date invented when the warehouse ETA is stale."
            correct: false
            feedback: "Flag stale tool data; never invent it or use it as the review deadline."
    - id: specialist
      verb: Generate quotes
      title: "Call a published price-quote specialist"
      minutes: 10
      optional: true
      tool: Published Agent · SharePoint knowledge · Mail · Dataverse
      brief: "Use the price-quote specialist to prepare and send a quote."
      outcome: "If prerequisites work, a real quote received by your training account with traceable pricing and account lookup."
      steps:
        - title: "Inspect the assigned specialist, not another attendee's agent"
          instruction: |
            Open **Agents** and select your assigned **Price Quote Agent**. Self-paced users must provide the SharePoint Sales & Pricing Guide and Dataverse Adventure Works/Fabrikam account records; these are not in the solution package. Ask the proctor for missing event assets.

            Inspect **Tools: Microsoft Dataverse MCP Server and Mail**, **Knowledge: Order Management** (SharePoint), and **Skills: price-quote**. The broad instructions describe the role; the skill defines account/employee lookup, tier, SKU/list price, discounts, terms, lead time, and sending.

            Check each tool's operations and connection. **Mail** should list **Send draft message**, **Reply to message** and **Search messages** (labels can differ slightly by connector version). Dataverse should list **Read query**, **Create record** and **Update record**. If a tool shows **Not Connected**, connect your account and wait for its operations to load before selecting **Done**. If a tool shows **No tools found**, remove it, add it again from MCP, then save and publish. If operations are still missing, ask the proctor.

            Keep the agent **Published**; save/publish changes if needed. Only published agents appear in the workflow selector.
        - title: "Pass the request to the published agent"
          instruction: |
            In your Order Management workflow, select **Classify → Quote Request → + → Agent**, then choose the published **Price Quote Agent**. Paste this template into **Message**.

            Replace **[email sender]** via the arrow **>** / **lightning** picker with trigger **From**, and **[email body]** with trigger **Body**. Delete leftover literal placeholders, not the tokens. Confirm that the resolved email recipient is your training account before **Save → Publish**; publishing enables the trigger.
          prompt_label: Quote Request · Agent · Message template
          prompt: |-
            Prepare a price quote for this customer request:
            Customer email: [email sender]
            Request: [email body]
        - title: "Prepare the quote request subject"
          instruction: "Compose a new Outlook message to your own email address. Paste this subject before adding the body."
          prompt_label: Outlook · Quote Request · Subject
          prompt: |-
            Order Management - Quote request - Adventure Works
        - title: "Send the original quote request"
          instruction: "Paste the request and select **Send**."
          prompt_label: Outlook · Quote Request · Body
          prompt: |-
            Hello Contoso team,

            We're fitting out a new office and would like a quote for:
            - 10 Sony WH-1000XM5 headphones
            - 5 iPad Air (M2, 256GB)

            Delivery to our Santa Cruz, California office. Could you confirm your best price, the payment terms, and the delivery estimate?

            Thanks,
            Nancy Anderson
            Procurement, Adventure Works
        - title: "Check account lookup, pricing, and delivery"
          instruction: |
            In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, select **Classify → Quote Request → Agent**. Read the actual tool calls and completion output. Verify the account/employee lookup, knowledge-backed tier and prices, quantities, line totals, subtotal, discount, terms, and lead time; no estimates or invented handbook facts.

            Open Outlook to confirm the actual quote arrived at your account. A claimed send or a green run with missing operations is insufficient. If required knowledge or tools are unavailable, record the blocker instead of claiming success.
        - title: "Optionally inspect the Fabrikam pricing answer"
          instruction: |
            Go to **Agents**, open **Price Quote Agent** and ask this question in its **Preview**. Inspect Dataverse `read_query` for Fabrikam employee count and the SharePoint tier/discount evidence. The classic sample expects **Mid** tier, but verify current data rather than assuming it.
          prompt_label: Price Quote Agent · Preview · Pricing question
          prompt: |-
            What are the iPad Air prices applicable to Fabrikam?
        - title: "Optionally reuse the sample email"
          instruction: |
            In the same **Preview**, paste this template. Replace **[your lab email]** with your own email address and **[email body]** with the quote request you sent earlier. The **price-quote** skill sends the quote by email, so it goes to you. Check that **price-quote** loads and that the quote arrives in your inbox.
          prompt_label: Price Quote Agent · Preview · Customer email template
          prompt: |-
            We have received this customer email:
            Customer email: [your lab email]
            Request: [email body]
      reveal:
        title: "Reuse the capability, verify the result"
        line: "Publication exposes the specialist; its knowledge and tools still need evidence."
        explanation: "A reusable agent separates repeatable quote procedure from the workflow's routing. Its success criterion is a grounded calculation and received quote email, not merely appearing in the selector or returning Succeeded."
        flow: ["Published specialist → From/Body tokens", "Account + pricing knowledge → quote", "Mail action → actual received message"]
      check:
        question: "Why might the assigned Price Quote Agent be absent from the selector?"
        options:
          - text: "It has been saved but not published."
            correct: true
            feedback: "Correct. Verify publication before wiring the branch."
          - text: "The workflow's Message field contains dynamic data."
            correct: false
            feedback: "Dynamic From and Body tokens are intended; they do not replace the publication requirement."
  stuck:
    - problem: "A prepared workflow or optional asset is missing or inaccessible."
      solution: "Ask the proctor to check the training environment."
    - problem: "No run appears after you send a test email."
      solution: "Check Enabled and that the subject contains Order Management, then refresh Activity."
    - problem: "The Customer Inquiry run seems stuck."
      solution: "Open the run and check whether Copilot is still drafting or Human review is waiting. If Human review is waiting, find the approval email in Outlook, choose Yes, then Submit; if no email arrives, check the Human review connection. Don't send the test email again."
  finish:
    title: "A verified action is more than a green run"
    message: "You automated task planning, explored email classification, archived a promotional message, and reviewed an AI-drafted reply. Optional extensions add inventory tasks and a price-quote specialist."
    takeaways:
      - label: "Route"
        text: "Classify chooses a branch; its node-only test does not execute downstream actions."
      - label: "Review"
        text: "Copilot only drafts the reply; a person approves it before it is sent."
      - label: "Verify"
        text: "Check Activity and the resulting calendar event, task, mailbox, or record."
      - label: "Extend"
        text: "Use MCP tools and a published specialist to add inventory and price-quote capabilities."
    reflection: "Which action in your own workflow needs a human decision, and what external evidence would prove the action really happened?"
  sources:
    - title: "Workflows in Microsoft Copilot Studio"
      url: https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flows-overview
    - title: "Workflow designer, testing, and run history"
      url: https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flow-designer
    - title: "Add new or published agents and tools to a workflow"
      url: https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/agent-node-workflow
    - title: "Event triggers for Standard harness agents (comparison)"
      url: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-triggers-about
---

# Workflows

Follow this lab in [Copilot & Agents Bootcamp](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/).

You'll start with a workflow that plans a To Do task. Then you'll classify email and review an AI-drafted reply before approving it to be sent.



![Successful Copilot, Human review, If, and Reply to email steps; Flag email and Archive email are skipped.](images/inquiry-path-succeeded.webp)

*The Customer Inquiry path drafts a reply, waits for approval, and sends it.*

## Lab Details

| Level | Persona | Duration | Finish line |
| --- | --- | --- | --- |
| 300 | Maker / Developer | 45 minutes core | A planned task, classified email, and a reviewed reply |

Exercises Automate tasks, Inspect routing, Classify email and Review replies take about 45 minutes, or up to 60 minutes if you are new to the workflow designer; exercises Handle inventory and Generate quotes are optional.

**Scenario:** First, automate planning a new To Do task. Then work with an order desk that receives unrelated promotions, customer questions, supplier delays, and quote requests. A workflow classifies the message; a grounded draft and human decision protect the customer-facing reply.

This lab uses **Workflows** in the **Microsoft Copilot harness**. The [classic Workflows lab](../mcs-workflows-latest/) remains available.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Exercise 1: Automate tasks](#exercise-1-automate-tasks)
- [Exercise 2: Inspect routing](#exercise-2-inspect-routing)
- [Exercise 3: Classify email](#exercise-3-classify-email)
- [Exercise 4: Review replies](#exercise-4-review-replies)
- [Optional: Handle inventory](#optional-handle-inventory)
- [Optional: Generate quotes](#optional-generate-quotes)
- [Troubleshooting](#troubleshooting)
- [Finish](#finish)
- [Sources](#sources)

## Prerequisites

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

Use a development environment with Copilot Studio **Workflows**, available Copilot Credits, Outlook, and Microsoft Copilot access.

Import [LAB: Order Management Workflows](../mcs-workflows/assets/solutions/LABOrderManagementWorkflows_1_0_0_8.zip) and connect the requested services. The solution includes the Order Management Workflow and Price Quote Agent. Ensure you can edit and publish the workflow before starting.

Task planning also needs Microsoft To Do. Optional extensions need [Warehouse MCP](../mcs-workflows/assets/mcp-servers/EnhancedTaskCompletion_1_0_0_2.zip), or the SharePoint pricing guide and Dataverse account records for the Price Quote Agent.

</details>

- Sign in to [Copilot Studio](https://copilotstudio.microsoft.com/) with the provided training account and select the assigned environment.
- Open [Outlook](https://outlook.office.com/) with the same account.

## Exercise 1: Automate tasks

**25 minutes · Microsoft To Do / Agent / Outlook Calendar**

**Outcome:** a personal calendar block and a task with a due date, reminder, and useful notes.

1. In [Microsoft To Do](https://to-do.office.com/), sign in with the same training account. The workflow watches your default **Tasks** list; no new list is needed.
2. In Copilot Studio, select **Workflows → New workflow**; it opens as **Untitled workflow** in **Draft**. Rename it **To Do Time Block**: select the name in the designer header (*Click to rename*), replace the existing text with the new name, and press **Enter**.
3. Use the **Microsoft To-Do (Business)** connector, not the Consumer one, which is for personal Microsoft accounts.

   In the **Start** node, switch **Trigger type** from **Manual** to **Connector**, select **Select trigger...**, search `to-do`, and under **Microsoft To-Do (Business)** select **When a new to-do in a specific folder is created**. In **Connection**, wait for your training-account connection to resolve and reuse it. This can take about 20 seconds; your account then shows a green check. Only if it is missing or incorrect, select **Create new connection → Create** with your training account. Select **To-do list → Tasks**; the **Needs setup** badge clears.

   Select **+ → Agent** after the trigger, reuse your training-account connection, and choose **New agent for this workflow**. Keep the default model next to **Instructions**.


<picture><source media="(prefers-color-scheme: dark)" srcset="images/uc1-trigger-tasks-list-dark.webp"><img src="images/uc1-trigger-tasks-list.webp" alt="Trigger When a new to-do in a specific folder is created under Microsoft To-Do (Business), with To-do list set to Tasks."></picture>
4. Paste the first Instructions fragment, add a space, type **/** on your keyboard to open the dynamic-content picker, and insert trigger **Title**. The chip can show an expression such as `items('Apply_to_each')?['title']` instead of **Title**, and an **Apply to each** loop appears around the **Agent** node on the canvas. Both are expected; keep them.

**Agent · Instructions · Before Title token**

```text
Find a time that is appropriate for this task
```

5. Add a space after the **Title** token and paste this second fragment.

**Agent · Instructions · After Title token**

```text
on my calendar in the next couple of business days and block that time on my calendar to work on this task. Then update the to-do with a due date a week out from the time block we created. Add appropriate notes and suggestions in the notes on key things I might want to consider. Also set a reminder 2 days before the due date. Make sure that the format of the Calendar notes and To-Do are formatted properly for the user to be able to read them well. Only schedule the time block within my normal working hours of 8:00 AM to 5:00 PM.
```

<picture><source media="(prefers-color-scheme: dark)" srcset="images/uc1-agent-instructions-dark.webp"><img src="images/uc1-agent-instructions.webp" alt="Agent Instructions with the trigger Title token between the two fragments."></picture>

6. Select the **Agent** node on the workflow canvas to open its settings. In that agent's **Tools** section, select **+** and add these three tools:

   - **Find meeting times** from **Office 365 Outlook**
   - **Create event** from **Office 365 Outlook**
   - **Update to-do** from **Microsoft To-Do (Business)**

   These tools must appear in the agent's **Tools** list; do not add them as separate connector nodes on the workflow canvas. Reuse your training-account connections. If **Connection** shows **Not connected** for the first Outlook tool, open it and select **Create new connection**, then **Create**. Pick your training account in the sign-in tab that opens, return to Copilot Studio and select **Add**. The other tools reuse your connections.

   Then scroll down in the agent settings and turn on **Web search**.

   Select **Save**, then **Publish**. Publishing can take a couple of minutes; wait until the label next to the workflow name changes from **Draft** to **Published**. Then check that the workflow shows **Enabled** before adding the task.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/uc1-workflow-published-dark.webp"><img src="images/uc1-workflow-published.webp" alt="Published To Do Time Block workflow with Trigger, Apply to each and Agent nodes."></picture>

7. Open the [Microsoft To Do app](https://to-do.office.com/), select your **Tasks** list in the left pane, not **My Day**, and add the task title below. If a tour appears, close it before you type. The agent only blocks time on your calendar to work on this task; it doesn't book the venue.

**Microsoft To Do · Tasks · Task title**

```text
Book Skull's Rainbow Room in Nashville for Next Friday
```

8. In Copilot Studio, open **Workflows → To Do Time Block**, then select **Activity**. Select **Refresh** and open the run that started after you created the test task. The To Do trigger checks for new tasks periodically, so a run can take a few minutes to appear; wait and refresh rather than adding the task again. A finished run shows a green check and its duration.

   In the run diagram, follow **Trigger → Apply to each → Agent**. Select the **Agent** node to read its tool calls and output. Look for **Find meeting times**, **Create event** and **Update to-do**.

   Open the task in [Microsoft To Do](https://to-do.office.com/) and the event in [Outlook Calendar](https://outlook.office.com/calendar/). If **Your privacy matters** appears in Outlook, read it and select **Continue**. Check that your calendar has a new time block during working hours and that the task now has a due date, a reminder and notes. Don't worry if the agent reads **Next Friday** differently than you expect. The agent may report the time in UTC while Outlook shows your local time, so times can look shifted because of timezones. Verify the saved task and event, not only what the agent says it did.

**Reveal — Dynamic data makes the goal per-item:** **New task → Title token → agent/tools → calendar block + updated task.**

**Knowledge check:** Why insert the trigger's Title token into the agent instructions?
- **Correct:** It gives the agent the title of each new task to plan. Dynamic content makes the same workflow work with each incoming task.
- **Incorrect:** It makes every run plan the same fixed task. A fixed task title would repeat the same request; the token supplies the current task.

## Exercise 2: Inspect routing

**5 minutes · Copilot Studio / Workflows**

**Outcome:** you can explain what starts the workflow and how it chooses an action.

1. Select **Workflows → Order Management Workflow → Build**.

   Select each node on the canvas, including nodes in every branch. Where a **Connection** field is shown, select your training-account connection, or select **Create new connection** if there isn't one.

   The **Human review** connection may not be created by default. If it isn't, open that node, select **Create new connection** in **Connection**, complete the setup and select the new connection. If you already created it, reuse it. Resolve missing-connection warnings on all nodes before publishing; an unconnected node can block publication even if your next test uses another branch.

   **If your Outlook isn't in English:** the workflow is set to the English folder names *Inbox* and *Archive*, so it can't find your folders. Choose them yourself:

   - Open **When a new email arrives**, select **Folder**, and choose your inbox.
   - Open **Archive email** in the **Other** branch, select **Folder**, and choose your archive folder.

2. Open the trigger: **When a new email arrives** from **Office 365 Outlook**, not **Outlook.com**. Leave its **Subject filter** as it is: only emails whose subject contains **Order Management** start the workflow. The filter shows as a **string** chip; hover over it to see `string('Order Management')`. Follow the canvas to **Classify**, then explore the **Quote Request**, **Supplier Delay**, **Customer Inquiry**, and **Other** branches. Notice that each branch handles a different kind of email.

**Reveal — One trigger, different actions:** The trigger starts the workflow; classification chooses the branch. The subject filter selects relevant messages. Classify uses the email content to choose what happens next. **Incoming email → Classify → selected branch.**

**Knowledge check:** What decides which branch handles an incoming email?
- **Correct:** Classify selects a category from the email content. The trigger starts the workflow and Classify routes the message.
- **Incorrect:** The subject filter runs every branch. The filter decides which emails start the workflow, not which branch runs.

## Exercise 3: Classify email

**5 minutes · Classify / Outlook / Activity**

**Outcome:** Quote Request node output, plus a separate successful Other run and actual archived message.

1. On the workflow canvas, select the existing **Classify** node. In the panel on the right, open **Configure**. Next to **Input to classify**, choose **GPT 6 Sol** from the model dropdown. If it isn't listed, choose another available model.

   Leave the **Body** token in place. It supplies the text of each incoming email. Under **Categories**, you'll see **Quote Request**, **Supplier Delay**, and **Customer Inquiry**. On the canvas, **Other** handles messages that don't match any of the three.

   <picture><source media="(prefers-color-scheme: dark)" srcset="images/classify-model-dark.webp"><img src="images/classify-model.webp" alt="Input to classify with GPT 6 Sol selected in the model dropdown and the Body token in the field below." width="712" height="280" loading="lazy"></picture>

   *On Configure, the dropdown selects the model. The Body token below it supplies the email text.*

2. At the top of the same **Classify** panel, switch from **Configure** to **Run node**. Under **When a new email arrives**, paste the sample below into **Body** and select **Run**.

   <picture><source media="(prefers-color-scheme: dark)" srcset="images/classify-quote-result-dark.webp"><img src="images/classify-quote-result.webp" alt="Classify panel with Run node selected beside Configure, the sample in the Body test input, and Quote Request output." width="406" height="505" loading="lazy"></picture>

   *On Run node, Body holds the sample email. Output shows the predicted category: Quote Request.*

   **Classify · Run node · Body**

   ```text
   Hi, I would like to request a quote for 500 units of Product A.
   ```

   Under **Output**, look for **category: Quote Request**. Only **Classify** ran; no email was sent.

3. Confirm every node that requires a connection has one selected, including **Human review**. Select **Save** (or **Ctrl+S**) then **Publish**. Wait for **Published**, then return to **Workflows** and confirm **Enabled**.

   If publishing reports a missing connection, open the named node, create or select its connection, then save and publish again. If **Save** and **Publish** are greyed out after the node test, open **Classify** → **Configure** and reselect the model next to **Input to classify**. This turns **Save** back on. Select **Save**, then **Publish**.

4. Open Outlook. If **Your privacy matters** appears, read it and select **Continue**. Compose a new message, enter your own email address in **To** and paste this subject. Don't send it yet; you'll add the body in the next step.

   **Outlook · Other test · Subject**

   ```text
   Order Management - Congratulations! Your order desk has been selected
   ```

5. Paste the sample below into the email body and select **Send**.

   **Outlook · Other test · Body**

   ```text
   Dear Order Manager,

   Congratulations! Your order management team has been selected in our monthly business draw and is entitled to claim an exclusive cash reward.

   To release your reward, please reply with your full name and contact details, and a small processing fee may apply.

   Act soon, as unclaimed rewards expire.

   Regards,
   Promotions Team
   MegaDraw Rewards
   ```

6. In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, follow **Classify → Other → Archive email** and check for **Succeeded**. Find the message in your archive folder in Outlook. If no run appears, check **Enabled** and that the subject contains **Order Management**. Otherwise, continue to Review.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/other-path-succeeded-dark.webp"><img src="images/other-path-succeeded.webp" alt="Executed Other branch leading to a successful Archive email action."></picture>

*The Other branch archives the promotional email.*

**Reveal — Classification is not delivery:** Run node only shows the category; a real email runs the whole workflow, including Archive email. **Body → category; self-email → trigger → Other → Archive → mailbox verification.**

**Knowledge check:** Does the Quote Request test mean a quote email was sent?
- **Correct:** No. Run node only ran Classify; nothing after it ran.
- **Incorrect:** Yes; a category test executes every branch action. Run node ran only Classify; no quote was sent.

## Exercise 4: Review replies

**10 minutes · Copilot / Human review / Outlook**

**Outcome:** a reviewed answer or holding reply, a successful approved run, and its received email.

1. In Copilot Studio, go back to **Workflows → Order Management Workflow → Build** and open **Classify → Customer Inquiry → Copilot**. **Customer question** uses the incoming email **Body**. Read the prompt that's already there and keep it as it is. It searches your earlier emails for an answer. If it finds one, it drafts a reply; if not, it drafts a holding reply without invented facts. The Copilot node only reads and drafts. The **Reply to email** node later sends the reply.
2. Open **Human review**. It sends the Copilot draft through **Outlook** to the sender of the incoming email (**From**); because you email yourself, you are the reviewer. It asks **Send proposed reply?** with one **Yes/No** input named **Approve**. Next, the **If/Else** node checks your answer: **Yes** leads to **Reply to email** and **No** leads to **Flag email**.
3. Compose a new Outlook message to your own email address with this subject and body.

**Outlook · Customer Inquiry · Subject**

```text
Order Management - Question about iPad Air warranty and MDM
```

**Outlook · Customer Inquiry · Body**

```text
Hi team,

Quick question before we expand our last order. What is the standard warranty period on the iPad Air (M2), and can the devices be enrolled in our mobile device management (MDM)? I think we asked something similar a few months back but I can't find the reply.

Thanks,
Jordan Kim
IT, Alpine Ski House
```

4. Select **Send**. In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, follow **Classify → Customer Inquiry**. **Copilot** drafts first; **Human review** then waits for your response.
5. In Outlook, open **Action Needed: Review Customer Enquiry Reply** and read the proposed response. Choose **Yes** under **Approve**, then **Submit** to send the reply. If it contains unsupported facts, choose **No → Submit** instead: the original email is flagged and **Reply to email** is skipped.
6. Open the received reply in Outlook and compare it with the draft you approved. Return to the same run in **Order Management Workflow → Activity**. In the run diagram, confirm **Succeeded** and that **Copilot → Human review → If → Reply to email** executed. **Flag email** and **Archive email** are expected skipped nodes on this path.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/inquiry-path-succeeded-dark.webp"><img src="images/inquiry-path-succeeded.webp" alt="Successful Copilot, Human review, If, and Reply to email steps; Flag email and Archive email are skipped."></picture>

*The approved inquiry follows the Reply to email branch.*

If the approval email doesn't arrive, open the run and check whether **Copilot** is still drafting or **Human review** is waiting. If **Human review** is waiting, check its connection. Don't send the test email again; each new email starts another approval.

**Reveal — Grounding and approval solve different problems:** Copilot drafts the reply from your mailbox; you decide whether it is sent. **Question → grounded draft → Human review → Yes + Submit → reply → received message and successful run.**

**Knowledge check:** What is acceptable when the mailbox lacks warranty evidence?
- **Correct:** A holding reply without invented warranty/MDM facts. Grounding matters more than specificity.
- **Incorrect:** An invented warranty period to make the test complete. Never approve unsupported facts.

**Check your result:** Your Outlook mailbox contains the reviewed reply, and the matching run executed Reply to email. A safe rejection instead leaves the original flagged with no reply; it is not the approved-reply outcome.

## Optional: Handle inventory

**15 additional minutes · Agent / Warehouse MCP / Dataverse MCP**

**Outcome:** if prerequisites work, one verified Task with arrival-plus-three-days due date and matching structured output.

> Event attendees use installed assets. Self-paced users import [Enhanced Task Completion](../mcs-workflows/assets/mcp-servers/EnhancedTaskCompletion_1_0_0_2.zip) for Warehouse MCP and ensure Dataverse MCP can create **Task** rows.

1. In your Order Management workflow, **Classify → Supplier Delay → + → Agent**. Keep **New agent for this workflow**, default available model, **Expand**, and name it **Inventory Task Agent**.
2. In the **Inventory Task Agent** settings, under **Tools → Model Context Protocol (MCP servers)** add **Microsoft Dataverse MCP Server** and **Warehouse MCP Server** (detail title **Warehouse MCP**). Open each MCP server and check its list of tools: Warehouse MCP should list **Get restock date**, and Dataverse should list its operations. Check that **Connection** shows your account. If a server shows **No tools found**, remove it from this agent, add it again, save and publish, then check again. If the tools are still missing, ask the proctor.
3. Paste these exact instructions; replace its two input placeholders next.

**Inventory Task Agent · Instructions**

```text
Purpose
You triage supplier shipment-delay notices into restock tasks for Contoso Electronics. A delay notice names a delayed product but does not include stock levels, so you use the Warehouse tool to find the current stock and judge how urgent the delay is, then record a task in Dataverse.

Inputs
Delay notice: [email body]
Review by (Due Date): [due date]

Guidelines
Take the current stock and all restock details from the Warehouse tool; the email does not contain them.
Judge urgency from the current on-hand quantity: zero on-hand means the delay causes a stockout and is urgent; low but above zero means the buffer is at risk; healthy stock means the delay is tolerable.
The Warehouse is a sample-data service. If its next shipment date is in the past relative to the delay notice, state that the ETA is stale and must be reconfirmed. Do not invent a future shipment date or a warehouse location.

Steps
Read the product or SKU named in the delay notice.
Call the Warehouse restock-date lookup once, passing the exact SKU from the notice (no extra spaces). It returns the current quantity, next shipment date, expected quantity, and supplier. Do not call the stock-check tool.
Decide the urgency of the delay from the current on-hand quantity.
Use Dataverse to create one row in the Task table in the current environment, setting only these columns:
Subject: Restock delay - [product] ([SKU]).
Description: the current on-hand quantity; the next shipment date, the expected quantity, and the supplier returned by the tool; the urgency judgement; and a one-line action for the replenishment team. Include warehouse location only if the restock lookup supplies it. Flag a stale shipment date for reconfirmation.
Priority: High if the on-hand quantity is zero, otherwise Normal.
Due Date (scheduledend): set this to the exact Review by (Due Date) input above, which is the trigger email's arrival date and time plus three days.

Rules
Create exactly one Task row and set only the columns listed above.
If the product is not found in the Warehouse, record it as unrecognised for a person to check.
```

4. Replace **[email body]** using **lightning** with trigger **Body**. For **[due date]**, open lightning, then **diamonds → Ask Copilot to generate an expression** above search. Enter:

**Ask Copilot to generate an expression · Due Date request**

```text
Add 3 days to the date and time of arrival of the trigger email
```

5. Compare the returned expression with this **reference output**, then **Insert** only if it represents trigger arrival plus three days:

```output
addDays(triggerOutputs()?['body/receivedDateTime'], 3)
```

6. Set **Output → Structured output**: `sku` **Text** (SKU named in notice), `stock` **Number** (current warehouse stock for that SKU), `risk` **Yes/No** (true when zero stock).
7. Select **Save → Publish** and confirm **Enabled**. In Outlook, compose a new message to your own email address, paste the subject and body, and select **Send**. Send it only once; each new email creates another Task.

**Outlook · Supplier Delay · Subject**

```text
Order Management - Shipment delay - LumiRead E-Reader
```

**Outlook · Supplier Delay · Body**

```text
Hello Contoso,

We're writing to let you know that the upcoming shipment of the LumiRead E-Reader (16GB), SKU-LUMI, has been delayed and will not arrive on the originally planned date.

We apologise for the inconvenience and will keep you updated.

Regards,
LumiRead Supply Team
```

8. In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, select **Classify → Supplier Delay → Inventory Task Agent** and inspect warehouse lookup, Dataverse describe/create operations, and structured output. With the current sample data, expect `sku = SKU-LUMI`, `stock = 0` and `risk = true`. If the lookup returns different values, that's fine; check the Task against what the lookup returned.
9. In [Power Apps](https://make.powerapps.com/) / same environment, **Tables → Task**, find your new **Restock delay - LumiRead E-Reader (16GB) (SKU-LUMI)** row. Use Subject **Filter by** and **Created On** to distinguish duplicates. Check three things: the Description matches the lookup, Priority is **High** if stock is zero, and **Due Date** is three days after the email arrived (times can look shifted by timezone). If the row is missing or the due date is blank, the Task wasn't saved correctly, even if the run succeeded.

**Reveal — Typed output is not proof of persistence:** **Exact SKU lookup → stock/urgency/typed output → create one Task → inspect fields.** The due date comes from when the email arrived, not from the warehouse's shipment date.

**Knowledge check:** Which date belongs in Due Date?
- **Correct:** Trigger arrival plus three days, independent of shipment ETA.
- **Incorrect:** An invented future shipment date when ETA is stale. Flag stale data instead.

## Optional: Generate quotes

**10 additional minutes · Published Agent / SharePoint knowledge / Mail / Dataverse**

**Outcome:** if prerequisites work, a real self-received quote with traceable pricing and account lookup.

> Use your assigned **Price Quote Agent**. Self-paced users provide the SharePoint Sales & Pricing Guide and Dataverse Adventure Works/Fabrikam accounts; the solution does not contain them. Event attendees ask the proctor for missing assets.

1. Open **Agents** and select **Price Quote Agent**. Inspect **Tools: Microsoft Dataverse MCP Server and Mail**, **Knowledge: Order Management** (SharePoint), **Skills: price-quote**. Read the skill: account/employee lookup, tier, SKU/list price, discounts, terms, lead time, and sending. Broad instructions describe the role; procedural logic belongs to the skill.
2. Check each tool's operations and connection. **Mail** should list **Send draft message**, **Reply to message** and **Search messages** (labels can differ slightly by connector version). Dataverse should list **Read query**, **Create record** and **Update record**. If a tool shows **Not Connected**, connect your account and wait for its operations to load before selecting **Done**. If a tool shows **No tools found**, remove it, add it again from MCP, then save and publish. If operations are still missing, ask the proctor.
3. Verify the agent is **Published**; save/publish changes if needed. In your workflow, **Classify → Quote Request → + → Agent**, choose **Price Quote Agent**. Only published agents appear. Paste into **Message**:

**Quote Request · Agent · Message template**

```text
Prepare a price quote for this customer request:
Customer email: [email sender]
Request: [email body]
```

4. Replace **[email sender]** using arrow **>** / **lightning** with trigger **From**, and **[email body]** with **Body**. Delete leftover literal placeholders, not tokens. Confirm the resolved quote recipient is your training account before **Save → Publish**, which enables the trigger.
5. Compose a new Outlook message to your own email address, paste the subject and body, and select **Send**.

**Outlook · Quote Request · Subject**

```text
Order Management - Quote request - Adventure Works
```

**Outlook · Quote Request · Body**

```text
Hello Contoso team,

We're fitting out a new office and would like a quote for:
- 10 Sony WH-1000XM5 headphones
- 5 iPad Air (M2, 256GB)

Delivery to our Santa Cruz, California office. Could you confirm your best price, the payment terms, and the delivery estimate?

Thanks,
Nancy Anderson
Procurement, Adventure Works
```

6. In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, select **Classify → Quote Request → Agent** and inspect actual tool calls, and output. Verify account/employee lookup, knowledge-backed tier/prices, quantities, line totals, subtotal, discounts, terms, lead time; no estimates or invented handbook facts. Confirm the actual quote in your Outlook inbox.
7. Optional bonus: go to **Agents**, open **Price Quote Agent** and ask this question in its **Preview**. Inspect Dataverse `read_query` for Fabrikam employee count and SharePoint tier/discount evidence. The classic sample expects **Mid** tier, but verify current data.

**Price Quote Agent · Preview · Pricing question**

```text
What are the iPad Air prices applicable to Fabrikam?
```

8. In the same **Preview**, paste this template. Replace **[your lab email]** with your own email address and **[email body]** with the quote request you sent earlier. The **price-quote** skill sends the quote by email, so it goes to you. Check that **price-quote** loads and that the quote arrives in your inbox.

**Price Quote Agent · Preview · Customer email template**

```text
We have received this customer email:
Customer email: [your lab email]
Request: [email body]
```


**Reveal — Reuse the capability, verify the result:** **Published specialist + From/Body → account/pricing knowledge → quote → Mail → actual received message.** Publication exposes the agent; knowledge and tool results still need evidence.

**Knowledge check:** Why might the assigned agent be absent from the selector?
- **Correct:** Saved but not published. Verify publication.
- **Incorrect:** Message contains dynamic data. From/Body tokens are intended and do not replace publication.

## Troubleshooting

| Problem | Next check |
| --- | --- |
| Event workflow or optional asset missing | Ask the proctor to check the training environment. |
| No run after you send a test email | Check that the workflow is **Enabled** and the subject contains **Order Management**, then refresh **Activity**. |
| Customer Inquiry run seems stuck | Open the run and check whether Copilot is still drafting or Human review is waiting. If Human review is waiting, find the approval email in Outlook, choose Yes, then Submit; if no email arrives, check the Human review connection. Don't send the test email again. |

## Finish

**Core complete:** you automated task planning, explored email classification, archived a promotional message, and reviewed an AI-drafted reply. Optional extensions add inventory tasks and a price-quote specialist.

- **Route:** Classify picks a branch; its node-only test does not execute downstream actions.
- **Review:** Copilot only drafts the reply; a person approves it before it is sent.
- **Verify:** Check Activity and the resulting calendar event, task, mailbox, or record.
- **Extend:** Use MCP tools and a published specialist to add inventory and price-quote capabilities.

**Reflection:** Which action in your workflow needs a human decision, and what external evidence would prove it really happened?

## Sources

- [Workflows in Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flows-overview)
- [Workflow designer, testing, and run history](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flow-designer)
- [Add new or published agents and tools to a workflow](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/agent-node-workflow)
- [Event triggers for Standard harness agents (comparison)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-triggers-about)
