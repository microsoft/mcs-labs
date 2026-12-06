# Workflows

Follow this lab in [Copilot & Agents Bootcamp](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/).

You'll start with a workflow that plans a To Do task. Then you'll classify email and review an AI-drafted reply before approving it to be sent.



![Successful Copilot, Human review, If, and Reply to email steps; Flag email and Archive email are skipped.](images/inquiry-path-succeeded.webp)

*The Customer Inquiry path drafts a reply, waits for approval, and sends it.*

## Lab Details

| Level | Persona | Duration | Finish line |
| --- | --- | --- | --- |
| 300 | Maker / Developer | 45 minutes core | A planned task, classified email, and a reviewed reply |

Automate tasks, Inspect routing, Classify email and Review replies take about 45 minutes, or up to 60 minutes if you are new to the workflow designer; Handle inventory and Generate quotes are optional.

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
2. In Copilot Studio, select **Workflows → New workflow**; it opens as **Untitled workflow** in **Draft**. Rename it **To Do Time Block**: select the name in the designer header (*Click to rename*), type it, and press **Enter**.
3. In the **Start** node, switch **Trigger type** from **Manual** to **Connector**, select **Select trigger...**, search `to-do`, and under **Microsoft To-Do (Business)** select **When a new to-do in a specific folder is created**. In **Connection**, wait for your training-account connection to resolve and reuse it. Only if it is missing or incorrect, select **Create new connection → Create** with your training account. Select **To-do list → Tasks**; the **Needs setup** badge clears. Select **+ → Agent** after the trigger, reuse the training identity, and choose the option to create a new agent in this workflow. Configure its **Instructions** and **Tools** in the agent settings.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/uc1-trigger-tasks-list-dark.webp"><img src="images/uc1-trigger-tasks-list.webp" alt="Trigger When a new to-do in a specific folder is created under Microsoft To-Do (Business), with To-do list set to Tasks."></picture>
4. Paste the first Instructions fragment, add a space, type **/** and insert trigger **Title**. An **Apply to each** can appear when this array-item token is inserted.

**Agent · Instructions · Before Title token**

```text
Find a time that is appropriate for this task
```

5. Add a separating space after the actual Title token, then paste the second fragment. Do not leave a literal placeholder.

**Agent · Instructions · After Title token**

```text
on my calendar in the next couple of business days and block that time on my calendar to work on this task. Then update the to-do with a due date a week out from the time block we created. Add appropriate notes and suggestions in the notes on key things I might want to consider. Also set a reminder 2 days before the due date. Make sure that the format of the Calendar notes and To-Do are formatted properly for the user to be able to read them well. Only schedule the time block within my normal working hours of 8:00 AM to 5:00 PM.
```

<picture><source media="(prefers-color-scheme: dark)" srcset="images/uc1-agent-instructions-dark.webp"><img src="images/uc1-agent-instructions.webp" alt="Agent Instructions with the trigger Title token between the two fragments."></picture>

6. Select the **Agent** node on the workflow canvas to open its settings. In that agent's **Tools** section, select **+** and add **Find meeting times** and **Create event** from **Office 365 Outlook**, plus **Update to-do** from **Microsoft To-Do (Business)**. These tools must appear in the agent's **Tools** list; do not add them as separate connector nodes on the workflow canvas. Check connector names; similarly named Eventbrite actions are not calendar tools. Reuse your training-account connections and enable **Web search** in the same agent settings. **Save → Publish** and verify **Enabled** before creating the task.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/uc1-workflow-published-dark.webp"><img src="images/uc1-workflow-published.webp" alt="Published To Do Time Block workflow with Trigger, Apply to each and Agent nodes."></picture>

7. Open the [Microsoft To Do app](https://to-do.office.com/), select your **Tasks** list and add the task title below. It requests a personal planning block, not a reservation or invitation to a venue; do not authorize external booking/outreach.

**Microsoft To Do · Tasks · Task title**

```text
Book Skull's Rainbow Room in Nashville for Next Friday
```

8. In Copilot Studio, open **Workflows → To Do Time Block**, then select **Activity**. Select **Refresh** and open the run that started after you created the test task. The To Do trigger checks for new tasks periodically, so a run can take a few minutes to appear; wait and refresh rather than adding the task again.

In the run diagram, follow **Trigger → Apply to each → Agent**. Select the **Agent** node to read its tool calls and output. Look for **Find meeting times**, **Create event** and **Update to-do**.

Open the task in [Microsoft To Do](https://to-do.office.com/) and the event in [Outlook Calendar](https://outlook.office.com/calendar/). Check for a calendar block within **8:00 AM–5:00 PM**, a task due date one week after that block, a reminder two days before the due date and readable notes. Check displayed timezones and the actual date chosen for **Next Friday**; relative-date interpretation can vary. Verify the saved task and event, not only what the agent says it did.

**Reveal — Dynamic data makes the goal per-item:** **New task → Title token → agent/tools → calendar block + updated task.**

**Knowledge check:** Why insert the trigger's Title token into the agent instructions?
- **Correct:** It gives the agent the title of each new task to plan. Dynamic content makes the same workflow work with each incoming task.
- **Incorrect:** It makes every run plan the same fixed task. A fixed task title would repeat the same request; the token supplies the current task.

## Exercise 2: Inspect routing

**5 minutes · Copilot Studio / Workflows**

**Outcome:** you can explain what starts the workflow and how it chooses an action.

1. Select **Workflows → Order Management Workflow → Build** in your assigned environment.

   Select each node on the canvas, including nodes in every branch. Where a **Connection** field is shown, select a connection for your training account. Reuse an existing working connection; if none is available, select **Create new connection**, complete the setup and select the new connection.

   The **Human review** connection is not created by default. Open that node and create its connection manually using **Create new connection** in **Connection**. Complete the setup, then select the new connection. If you already created it, reuse it. Resolve missing-connection warnings on all nodes before publishing; an unconnected node can block publication even if your next test uses another branch.

   **If your Outlook isn't in English:** the workflow is set to the English folder names *Inbox* and *Archive*, so it can't find your folders. Choose them yourself:

   - Open **When a new email arrives**, select **Folder**, and choose your inbox.
   - Open **Archive email** in the **Other** branch, select **Folder**, and choose your archive folder.

2. Use **When a new email arrives** from **Office 365 Outlook**, not **Outlook.com**. Open the trigger and select its **Connection** for your training account. Keep the **Subject filter** matching emails containing **Order Management**. Follow the canvas to **Classify**, then explore the **Quote Request**, **Supplier Delay**, **Customer Inquiry**, and **Other** branches. Notice that each branch handles a different kind of email.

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

3. Confirm every node that requires a connection has one selected, including **Human review**. Select **Save** (or **Ctrl+S**) then **Publish**. Wait for **Published**, then return to **Workflows** and confirm **Enabled**. If publishing reports a missing connection, open the named node, create or select its connection, then save and publish again.

   If **Publish** is unavailable after the node test, open **Classify** → **Configure**. Reselect an available model next to **Input to classify**, then **Save** and try **Publish** again.

4. In Outlook, review **Your privacy matters → Continue** if shown. Compose to your training account, using **Check names** if needed. Paste the subject, then the body before sending.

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

**Reveal — Classification is not delivery:** Node output proves a category; an end-to-end test proves an action. **Body → category; self-email → trigger → Other → Archive → mailbox verification.**

**Knowledge check:** Does Quote Request output prove the specialist sent mail?
- **Correct:** No; Run node tested classification only. Downstream delivery needs a separate verified test.
- **Incorrect:** Yes; a category test executes every branch action. No specialist or quote dispatch ran here.

## Exercise 4: Review replies

**10 minutes · Copilot / Human review / Outlook**

**Outcome:** a reviewed answer or holding reply, a successful approved run, and its received email.

1. In your workflow, open **Classify → Customer Inquiry → Copilot**. Confirm **Customer question** uses trigger **Body**. Read the supplied prompt in place: search the connection owner's earlier email threads, answer when evidence exists, otherwise write a holding reply without invented facts, addressed **Dear Customer,** and signed **Contoso Electronics Order Management**. Keep the supplied prompt; this summary is not a replacement. Copilot retrieves/drafts read-only; the reply node dispatches.
2. In **Human review**, confirm the connection you created earlier is selected. If it is missing, use **Connection → Create new connection**, complete the setup and select it before publishing. Inspect the Copilot draft, **Outlook** delivery, incoming **From** reviewer, and **Approve** question **Send proposed reply?**. Follow **If/Else → Approve Equals Yes** to **Reply to email**. The Else branch leads to **Flag email** instead.
3. Compose a message to your training account with this subject and body.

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
5. In Outlook, open **Action Needed: Review Customer Enquiry Reply** and read the proposed response. A holding reply is valid when the mailbox lacks warranty/MDM information. Choose **Yes** under **Approve**, then **Submit** to send the reply. If it contains unsupported facts, choose **No → Submit** instead: the original email is flagged and **Reply to email** is skipped.
6. Open the received reply in Outlook and compare it with the draft you approved. Return to the same run in **Order Management Workflow → Activity**. In the run diagram, confirm **Succeeded** and that **Copilot → Human review → If → Reply to email** executed. **Flag email** and **Archive email** are expected skipped nodes on this path.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/inquiry-path-succeeded-dark.webp"><img src="images/inquiry-path-succeeded.webp" alt="Successful Copilot, Human review, If, and Reply to email steps; Flag email and Archive email are skipped."></picture>

*The approved inquiry follows the Reply to email branch.*

If approval is missing, inspect whether Copilot is drafting or Human review is waiting, then check reviewer and Connection. Repair only an unresolved/incorrect connection and republish. Check the original run before resending to avoid duplicate approvals.

**Reveal — Grounding and approval solve different problems:** Evidence constrains the draft; a person authorizes the send. **Question → grounded draft → Human review → Yes + Submit → reply → received message and successful run.**

**Knowledge check:** What is acceptable when the mailbox lacks warranty evidence?
- **Correct:** A holding reply without invented warranty/MDM facts. Grounding matters more than specificity.
- **Incorrect:** An invented warranty period to make the test complete. Never approve unsupported facts.

**Check your result:** Your Outlook mailbox contains the reviewed reply, and the matching run executed Reply to email. A safe rejection instead leaves the original flagged with no reply; it is not the approved-reply outcome.

## Optional: Handle inventory

**15 additional minutes · Agent / Warehouse MCP / Dataverse MCP**

**Outcome:** if prerequisites work, one verified Task with arrival-plus-three-days due date and matching structured output.

> Event attendees use installed assets. Self-paced users import [Enhanced Task Completion](../mcs-workflows/assets/mcp-servers/EnhancedTaskCompletion_1_0_0_2.zip) for Warehouse MCP and ensure Dataverse MCP can create **Task** rows.

1. In your Order Management workflow, **Classify → Supplier Delay → + → Agent**. Keep **New agent for this workflow**, default available model, **Expand**, and name it **Inventory Task Agent**.
2. In the **Inventory Task Agent** settings, under **Tools → Model Context Protocol (MCP servers)** add **Microsoft Dataverse MCP Server** and **Warehouse MCP Server** (detail title **Warehouse MCP**). Verify **Get restock date**, Dataverse operations, and Connection. Reuse working connections. Only for **No tools found**, remove the affected tool from this agent, re-add it, save/publish safely, and recheck. If still missing, stop and ask the proctor.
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

5. Compare the returned expression with this **reference output**, then **Insert** only if it represents trigger arrival plus three days. This is not a message to send:

```output
addDays(triggerOutputs()?['body/receivedDateTime'], 3)
```

The Task due date is independent of shipment ETA. Flag a past tool-data ETA for reconfirmation; never invent future dates or locations.

6. Set **Output → Structured output**: `sku` **Text** (SKU named in notice), `stock` **Number** (current warehouse stock for that SKU), `risk` **Yes/No** (true when zero stock). If offered, inspect **Request human assistance when unsure** as an ambiguity mechanism, not a substitute for tool verification.
7. Select **Save → Publish** and confirm **Enabled**. In Outlook, address yourself and paste the subject/body. Send after checking the recipient; repeated tests can create duplicate Tasks.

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

8. In Copilot Studio, open **Workflows → Order Management Workflow**, then select **Activity**. Select **Refresh** and open the run that started after you sent the test email. If it has not appeared, wait a few minutes and refresh before sending another email. In the run diagram, select **Classify → Supplier Delay → Inventory Task Agent** and inspect warehouse lookup, Dataverse describe/create operations, and structured output. Expected sample values `sku = SKU-LUMI`, `stock = 0`, `risk = true` apply only if the actual lookup still returns zero. Preserve real tool data, not a manufactured expected result.
9. In [Power Apps](https://make.powerapps.com/) / same environment, **Tables → Task**, find your new **Restock delay - LumiRead E-Reader (16GB) (SKU-LUMI)** row. Use Subject **Filter by** and **Created On** to distinguish duplicates; **+N more** exposes columns, not rows. Check Description against lookup, High priority only for zero stock, and **Due Date = trigger arrival + three days**, accounting for displayed timezone. A blank date or missing row is not a pass even if the run succeeded.

**Reveal — Typed output is not proof of persistence:** **Exact SKU lookup → stock/urgency/typed output → create one Task → inspect fields.** Preserve stale-data limitations and keep review date separate.

**Knowledge check:** Which date belongs in Due Date?
- **Correct:** Trigger arrival plus three days, independent of shipment ETA.
- **Incorrect:** An invented future shipment date when ETA is stale. Flag stale data instead.

## Optional: Generate quotes

**10 additional minutes · Published Agent / SharePoint knowledge / Mail / Dataverse**

**Outcome:** if prerequisites work, a real self-received quote with traceable pricing and account lookup.

> The earlier **Run node** test did not run this agent; this extension is a separate end-to-end test. Use only your assigned Price Quote Agent. Self-paced users provide the SharePoint Sales & Pricing Guide and Dataverse Adventure Works/Fabrikam accounts; the solution does not contain them. Event attendees ask the proctor for missing assets.

1. Open **Agents → Price Quote Agent → Build**. Inspect **Tools: Microsoft Dataverse MCP Server and Mail**, **Knowledge: Order Management** (SharePoint), **Skills: price-quote**. Read the skill: account/employee lookup, tier, SKU/list price, discounts, terms, lead time, and sending. It can send mail. Broad instructions describe the role; procedural logic belongs to the skill.
2. Verify operations and connections. The current **Mail** tool includes **Send draft message**, **Reply to message**, and **Search messages**; labels can differ by connector version. Dataverse should expose **Read query**, **Create record**, **Update record**. For **Not Connected**, connect your account and wait for operations to load before choosing **Done**. Only for **No tools found**, re-add that affected MCP tool, save/publish, and recheck. Preserve healthy tools/connections. Stop if operations stay absent; Succeeded with an inability explanation is not quote completion.
3. Verify the agent is **Published**; save/publish changes if needed. In your workflow, **Classify → Quote Request → + → Agent**, choose **Price Quote Agent**. Only published agents appear. Paste into **Message**:

**Quote Request · Agent · Message template**

```text
Prepare a price quote for this customer request:
Customer email: [email sender]
Request: [email body]
```

4. Replace **[email sender]** using arrow **>** / **lightning** with trigger **From**, and **[email body]** with **Body**. Delete leftover literal placeholders, not tokens. Confirm the resolved quote recipient is your training account before **Save → Publish**, which enables the trigger.
5. Compose in Outlook only to your resolved training account. Paste subject and body, recheck, and **Send**. The fictional signature/location does not authorize outreach elsewhere.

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
7. Optional bonus: in the assigned agent's **Preview**, ask the original question. Inspect Dataverse `read_query` for Fabrikam employee count and SharePoint tier/discount evidence. The classic sample expects **Mid** tier, but verify current data. Keep tool recipients constrained; do not authorize mail to real customers.

**Price Quote Agent · Preview · Pricing question**

```text
What are the iPad Air prices applicable to Fabrikam?
```

8. This original template can invoke the sending skill. Replace the brackets with the sample quote request above in Preview. Inspect whether **price-quote** loads and verify any real outcome; narration alone is insufficient.

**Price Quote Agent · Preview · Customer email template**

```text
We have received this customer email: []
```


**Reveal — Reuse the capability, verify the result:** **Published specialist + From/Body → account/pricing knowledge → quote → Mail → actual received message.** Publication exposes the agent; knowledge and tool results still need evidence.

**Knowledge check:** Why might the assigned agent be absent from the selector?
- **Correct:** Saved but not published. Verify publication.
- **Incorrect:** Message contains dynamic data. From/Body tokens are intended and do not replace publication.

## Troubleshooting

| Problem | Next check |
| --- | --- |
| Event workflow or optional asset missing | Ask the proctor. Do not import into the shared environment, edit another attendee's asset, or count blocked work complete. |
| No email-triggered run | Check publication/Enabled, resolved From, subject token, identity, and existing Activity before resending. |
| Inquiry paused | Distinguish Copilot drafting from Human review waiting; check reviewer/connection and Outlook. Safe approval requires Yes then Submit. |

## Finish

**Core complete:** you automated task planning, explored email classification, archived a promotional message, and reviewed an AI-drafted reply. Optional extensions add inventory tasks and a price-quote specialist.

- **Route:** Classify picks a branch; its node-only test does not execute downstream actions.
- **Review:** Read-only grounding and human authorization precede dispatch.
- **Verify:** Check Activity and the resulting calendar event, task, mailbox, or record.
- **Extend:** Use MCP tools and a published specialist to add inventory and price-quote capabilities.

**Reflection:** Which action in your workflow needs a human decision, and what external evidence would prove it really happened?

## Sources

- [Workflows in Microsoft Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flows-overview)
- [Workflow designer, testing, and run history](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flow-designer)
- [Add new or published agents and tools to a workflow](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/agent-node-workflow)
- [Event triggers for Standard harness agents (comparison)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-triggers-about)
