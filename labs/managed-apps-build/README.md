# Apps on Microsoft Copilot Managed Runtime

Follow this lab in [Copilot & Agents Bootcamp](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/).

You'll build a bootcamp tracker, create a OneDrive CSV file for storage and connect the app to it. You'll test that completion changes remain after a reload. The app stays in preview.



![My Bootcamp Lab App preview with day tabs, a timeline and completion tracking](images/completion-focus.webp)

*My Bootcamp Lab App: the agenda, day tabs and completion tracking in one interface.*

## 🧭 Lab Details

| Level | Persona | Duration | Purpose |
| --- | --- | --- | --- |
| 200 | Maker | 30 minutes | Build a preview and verify safe app-to-CSV persistence. |

Build, Prepare and Prove take about 30 minutes.

## 🧭 Table of Contents

- [Prerequisites](#-prerequisites)
- [Build](#-build)
- [Prepare](#-prepare)
- [Prove](#-prove)
- [Finish](#-finish)
- [Sources](#-sources)

## 🧭 Prerequisites

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

Arrange Copilot Studio Apps access, image upload, preview and permission to read the public agenda. You need your own OneDrive for Business with file read/create/update permission and permission to use or create its connection in the environment. No prepared CSV, SharePoint list, database or VS Code setup is needed.

</details>

You still download/upload the reference and create or verify your own connection and CSV in the exercises. Those lab-specific artifacts are not assumed to be pre-created.

**Attendee readiness:**

- Open the [live agenda](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/) to check lab names and times.
- Save the [provided reference image](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/managed-apps-build/assets/actual-app.png) to attach during Build: open the link, right-click the image and select **Save image as**. You can use a screenshot of your earlier Copilot Code app instead.
- Sign in to [Copilot Studio](https://copilotstudio.microsoft.com/) with your assigned training account, and select the assigned environment.
- Keep the app in preview.

## 🧭 Build

**8 minutes · Copilot Studio Apps**

**Outcome:** a synchronized in-memory preview that intentionally resets on reload.

### 🧭 Save and attach your design reference

Open the [provided reference screenshot](https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/managed-apps-build/assets/actual-app.png), right-click the image and select **Save image as**. You can use a screenshot of your earlier Copilot Code app instead. Use the image for appearance only. The live agenda sets the lab names, times and number of labs, so your app can show a different number of labs than the image.

![Design reference for the bootcamp tracker](images/design-reference.webp)

Open Copilot Studio in your assigned environment.

Select **Apps (Preview) → New app**, then **Add attachments → Upload images and files**. Choose the reference and wait for its thumbnail above **Chat input**.

### 🧭 Send Prompt 1 and watch the activity

Paste with the image attached. Watch agenda retrieval and build activity. The build takes about 3 minutes; wait for the preview rather than submitting duplicates. If a banner says **App setup is unavailable, but the preview is still running**, keep waiting; it usually clears on its own.

```text
Build an app called "My Bootcamp Lab App" using the attached screenshot as a visual reference.

Reproduce its dark theme, square corners, day tabs, timeline, lab cards, completion checkboxes, and overall progress indicator.

Fetch the current live published lab schedule from:
https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/

Include every day's scheduled "Lab N:" items and Lunch break.
Exclude other agenda items and optional labs. If you cannot read the agenda, stop and tell me rather than inventing the schedule.

Keep timeline buttons, card checkboxes, per-day counts, and overall progress synchronized. Lunch must never count toward completion.
Support keyboard interaction and visible focus.

For this first step, keep completion in memory. Do not add a connector or data store yet. Do not publish, deploy, or share the app. Show me the working preview.
```

If **App publish** starts, select **Stop generating response** and tell Copilot to keep the app in preview only. Ask the facilitator to check status: stopping an in-flight action does not prove that no changes occurred.

### 🧭 Test the baseline

1. Compare every day's lab numbers, titles and times with the live agenda. Include Lunch, exclude other items/optional labs, and check that all labs start unchecked.
2. Toggle a timeline lab button and then a card checkbox. Confirm both controls, day count and overall count agree.
3. Switch days and back; completion should remain during the session. Lunch must not be completable or counted.
4. Operate day tabs and completion controls with the keyboard; check visible focus.
5. Select **Reload preview**. Completion must reset because there is no persistent store yet.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/completion-focus-dark.webp"><img src="images/completion-focus.webp" alt="In-memory preview with a completed lab, synchronized counts and visible keyboard focus."></picture>

The app stays dark in both Studio themes. This is baseline evidence, not persistence proof; your totals follow the live agenda.

**Reveal — Appearance is not data, and a tick is not storage.** Attach appearance → read current agenda → test in-memory behavior. The image guides layout, the agenda supplies data, and the prompt defines behavior. Do not hide reset behind browser storage.

**Check:** Which source determines titles, times and total?
- The reference image. **Incorrect:** its data can be historical.
- The live published agenda. **Correct:** check every day's scheduled labs, excluding Lunch from totals.

**Stuck?** If the agenda cannot be read, stop and report it rather than inventing a schedule. Correct synchronization or outdated image-derived counts before adding storage.

## 🧭 Prepare

**8 minutes · Copilot Studio Apps + OneDrive for Business**

**Outcome:** a healthy own-account connection and safe CSV/readback, with existing progress preserved.

### 🧭 Send Prompt 2 in the same conversation

Continue after the baseline passes. Do not change app code yet. Setup takes a few minutes and pauses when Copilot needs your approval.

```text
Set up storage for saving lab completion. Don't change the app's code yet.

Use a CSV file in my own OneDrive, accessed through the OneDrive for Business connector. Do not use SharePoint, Dataverse, browser localStorage or sessionStorage.

You are authorized to create the OneDrive for Business connection with my account if I don't have a working one. If the connection is in an error state, stop and tell me before doing anything else.

File:
- Path: /Apps/My Bootcamp Lab App/lab-completion.csv
- Create it if it doesn't exist: one row per scheduled lab, using lab-N IDs from the live agenda's lab numbers, all incomplete. Lunch is never in the file.
- Columns: labId, completed (true/false), updatedAt (ISO time).
- If it already exists, don't change it.

Connect the app to OneDrive for Business so it can read and write this file.

Then report: the connection state, whether the file was created or already existed, and its current rows.
```

### 🧭 Confirm your connection

Check connection state before other actions. If **Allow Copilot Studio to connect to Onedriveforbusiness?** appears, select **Connect** (Onedriveforbusiness is the OneDrive for Business service). The card doesn't show an account: Copilot creates the connection with the account you're signed in with, and its setup report confirms it. Sign in with your training account if asked. Reuse a working existing connection. If it is in error, stop and report it.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/onedrive-connection-dark.webp"><img src="images/onedrive-connection.webp" alt="Create connection card for Onedriveforbusiness with Approve."></picture>

A connection card alone does not prove working access.

### 🧭 Verify or create the dedicated folders

Compare this intended path with the actual destination. **Reference value—compare, do not send as a prompt:**

```output
/Apps/My Bootcamp Lab App/lab-completion.csv
```

Reuse the folders if they already exist in your OneDrive. If they are missing, Copilot usually creates them during the CSV upload, so no folder card appears.

If **Create folder?** appears for **My Bootcamp Lab App**, verify `/Apps` in your own OneDrive, then select **Create**. The card shows only the folder name; check Copilot's message above it for the parent location. If `/Apps` itself is missing, first verify and approve **Name: Apps** at the OneDrive root, then create the app folder inside it.

If Copilot offers a single file-creation card instead, such as **App data send?** or **Invoke connector operation** (CreateFile), verify that its folder path is `/Apps/My Bootcamp Lab App` in your own OneDrive and follow the CSV approval checks below. Do not cancel solely because separate folder approvals did not appear.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/create-folder-dark.webp"><img src="images/create-folder.webp" alt="Create folder card for My Bootcamp Lab App."></picture>

### 🧭 Approve only a confirmed missing CSV

Review **Upload "lab-completion.csv"?** only after healthy access confirms the CSV is missing. Check that **To** shows **Apps/My Bootcamp Lab App** and **On name conflict** says **stop if a file has the same name**, so an existing file is never overwritten. **View details** shows the same rule as `conflict_behavior: fail`. Then select **Upload**. The card can also say **Some location names are unavailable**; continue if **To** shows your app folder.

If **To** doesn't show your app folder, or the card says **Location name unavailable** instead, select **Cancel** first: a question sent while approval is pending is queued until you answer the approval. Ask for the actual drive/folder mapping and missing-file proof, and add "Don't request an upload yet" so Copilot answers in text. After you check its answer, request a fresh fail-on-name-conflict upload in a separate message and compare its destination before approving. Stop if you cannot verify it. An empty search or failed read is not proof of absence. Never approve a new-file upload over an existing CSV.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/upload-file-content-dark.webp"><img src="images/upload-file-content.webp" alt="Upload lab-completion.csv card showing To Apps/My Bootcamp Lab App, Some location names are unavailable, stop if a file has the same name, and Cancel and Upload buttons."></picture>

The action label includes SharePoint and OneDrive; this exercise still targets only your own OneDrive.

### 🧭 Read back the setup report

Confirm connection health, whether the file was created or existed, and current rows. Verify `labId`, `completed`, `updatedAt`: one `lab-N` row per scheduled lab, no Lunch or optional labs. New rows must be `false` with ISO timestamps; preserve existing saved values. To see the rows yourself, open **OneDrive → My files → Apps → My Bootcamp Lab App → lab-completion.csv**; Excel for the web shows `false` as **FALSE**. Confirm the app has the connection available but its code/behavior has not changed.

**Reveal — Storage is not app wiring.** Check own connection → verify destination/existence → preserve or create safely → read back rows. A failed read can mean denied access, not an absent file. Prompt 2 prepares storage; the preview is still in-memory.

**Check:** What permits creating the CSV?
- Any failed read or empty search. **Incorrect:** errors must not become destructive initialization.
- Healthy access, verified destination and confirmed missing file. **Correct:** use fail-on-conflict and preserve existing files.

**Stuck?** If the connection or file creation fails, ask the facilitator. Do not switch to SharePoint, Dataverse, `localStorage` or `sessionStorage` to make the preview appear successful.

## 🧭 Prove

**14 minutes · Copilot Studio Apps + your OneDrive CSV**

**Outcome:** a verified app-driven tick, CSV change, reload, uncheck and reload cycle.

### 🧭 Send Prompt 3 after the storage gate

Confirm the healthy connection and file readback, then submit in the same conversation. Copilot may say it couldn't verify saving through the app itself; your tick test below is the proof.

```text
Now make lab completion save to and restore from that OneDrive CSV.

Reading the file:
- Request the file content as raw bytes, not with content-type inference (for "Get file content", set inferContentType to false). A .csv returned as text/csv can be rejected by the app's data layer before your code sees it.
- The content may still come back as text, base64 or raw bytes; handle all three and treat anything else as an error.

App behavior:
- On open, read the file and restore completion. Keep checkboxes and timeline buttons disabled until the load finishes.
- If the file is missing for the current user, create it; never overwrite an existing file on a failed read.
- On each change, rewrite the whole file. Run saves one at a time so the file never goes backwards. Show "Saving…" while saving.
- If a save fails, undo the change on screen and show a message.
- If loading fails, show an error with a Try again button, and log which step failed (metadata, read, create or save).
- Keep the existing interface and behavior unchanged: timeline, checkboxes, day counts and overall progress stay in sync, and Lunch never counts toward completion.

Before you report done, confirm the read and save work through the app itself, not only by calling the connector directly. If you can't verify this yourself, say so and list it as a remaining check.

When done, tell me how to test it in the preview (tick, reload, check the CSV). Don't publish until I say so.
```

### 🧭 Inspect the read contract

Ask Copilot to confirm **Get file content** uses `inferContentType: false` and handles text, base64 and raw bytes. Unsupported responses and failed reads must be errors, not reasons to initialize a file.

### 🧭 Tick, inspect, reload, undo

Use one open preview and your own verified OneDrive account.

1. Open the preview. Completion controls must stay disabled until loading finishes, then show saved values.
2. Complete one lab. Check synchronized controls/counts; wait for **Saving…** to finish.
3. Open **OneDrive → My files → Apps → My Bootcamp Lab App**, then open **lab-completion.csv**. Verify the correct lab has `completed: true` and an ISO `updatedAt`. Excel for the web shows **TRUE** and **FALSE** in capitals, which is normal. To avoid accidental changes, you can download a fresh copy and inspect it locally. Close the file tab when you're done: a tab you refresh can keep showing old values, so open the file again from OneDrive after each change.
4. Select **Reload preview**. Confirm the tick and both counts return.
5. Uncheck the same lab and wait for saving. Open the CSV again from OneDrive and verify `false`, then reload. It must remain unchecked with correct counts.
6. Change several labs quickly; wait for all saves. Open the CSV again from OneDrive and compare it and the screen with your final choices, not an earlier state.
7. Close the app and reopen it from **Apps (Preview)** with the same account; confirm saved values return.
8. Count CSV rows: exactly the scheduled labs, no Lunch or optional-lab rows.

A direct connector call or a surviving tick alone doesn't prove the app-to-file round trip.

**Reveal — Verify the whole path.** Change in app → inspect CSV → reload from file → undo and verify again. Serializing saves prevents an earlier write from replacing a later choice.

**Check:** Which evidence establishes persistence?
- Connection approval succeeded. **Incorrect:** setup is not app reads/writes.
- An app-driven save changes the actual CSV and reload restores it. **Correct:** repeat for unchecking and compare file and screen.

**Stuck?** If Copilot can't verify the app path, test it yourself with the steps above. Never infer persistence from the baseline screenshot.

## 🧭 Finish

Your finish line is **verified app-to-file persistence**, not a convincing UI.

- **Separate inputs:** image for appearance, live agenda for data, prompts for behavior.
- **Gate integration:** healthy own-account access and safe file setup precede wiring.
- **Prove the round trip:** tick, inspect CSV, reload, uncheck and repeat; verify rapid changes save in order.

**Reflection:** What independent evidence would prove a saved change in an app at work survives reload without risking existing data?

Keep the app in preview. Do not publish or share.

## 🧭 Sources

- [Microsoft Copilot Studio documentation](https://learn.microsoft.com/microsoft-copilot-studio/)
- [OneDrive for Business connector reference](https://learn.microsoft.com/connectors/onedriveforbusiness/)
- [Manage connections in Power Apps](https://learn.microsoft.com/power-apps/maker/canvas-apps/add-manage-connections)
- [What is Microsoft Copilot Managed Runtime (preview)](https://learn.microsoft.com/microsoft-365/copilot-managed-runtime/)
- [Live published bootcamp agenda](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/)
