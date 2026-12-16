---
slug: copilot-code-web-app
permalink: /labs/copilot-code-web-app/
lab_format: missions
title: "Copilot Code: build a simple web app"
order: 121
duration: 45
difficulty: 100
lab_type: local
section: core_learning_path
journeys: ["business-user", "developer"]
description: "Learn to build and publish a web app with Copilot Code using a bootcamp lab tracker as the example."
classes: wide
author_profile: false
toc: false
mission_lab:
  headline: "Build a web app"
  headline_emphasis: "with Copilot Code"
  promise: "You'll use four prompts to build a Bootcamp Lab Tracker, improve its layout and controls, and publish it. You'll test the schedule, completion tracking and keyboard navigation without writing the code yourself."
  hero_image:
    src: /labs/copilot-code-web-app/images/tracker-day-tabs.webp
    alt: "Bootcamp Lab Tracker with a dark design, day tabs, a timeline and green completed lab cards."
    width: 2559
    height: 2340
    caption: "Your destination: a tracker with day tabs, a lab timeline and synchronized completion."
  scenario: |-
    You'll build a **Bootcamp Lab Tracker** that lists each day's labs and lets you mark them complete. Use the **published agenda** for lab names and times. The tracker should show lunch on the timeline without counting it as a completed lab.
  self_setup: |-
    Complete the [classic lab's prerequisite setup](https://microsoft.github.io/mcs-labs/labs/mcs-copilot-code/#prerequisites) separately before starting. Copilot Code is a Frontier preview in the browser; this exercise needs no local development toolchain.
  prerequisites:
    - "Sign in to [Microsoft Copilot](https://copilot.cloud.microsoft) with your provided **lab account**."
    - "Open the [published bootcamp agenda](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/) for comparison."
    - "Do not change tenant settings during the lab."
  pacing: "The Build, Style, Label, Navigate and Publish exercises take about 45 minutes; Extend is optional."
  missions:
    - id: build
      verb: Build
      title: "Turn the agenda into a tracker"
      minutes: 16
      tool: Copilot Code
      brief: "Start with a precise specification, then prove the basic tracker works before changing its appearance."
      outcome: "A published neutral-grey tracker whose schedule and completion controls match the brief."
      steps:
        - title: "Start one cloud session"
          instruction: "Open [Microsoft Copilot](https://copilot.cloud.microsoft) and sign in with your lab account. Select **Code** in the **Home &#124; Code** switcher at the top of the left pane, then **New session**. Find **Let's build something together.** and the **Create anything** box."
          screenshot:
            title: the new Code session
            src: /labs/copilot-code-web-app/images/code-new-session.webp
            src_dark: /labs/copilot-code-web-app/images/code-new-session-dark.webp
            alt: "Copilot Code with Code selected, New session in the left pane, and the Create anything box."
            width: 4140
            height: 1560
            caption: "Start in Create anything. Keep the same session for all four prompts."
        - title: "Send Prompt 1 unchanged"
          instruction: "Paste the entire prompt into **Create anything**, including the agenda URL and final instructions, then select the send arrow. You'll send the next three prompts after you check this first version."
          prompt_label: Create anything
          prompt: |-
            Build an app called "My Bootcamp Lab Tracker". Progress is kept in memory only: it starts with every lab unchecked and resets on reload.

            Fetch the agenda at https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/ and use every day's "Lab N:" items and "Lunch break" as the app's data (day, number, title, start, end). Skip everything else, including optional labs. If the page can't be fetched, stop and tell me.

            Layout (max 720px, centered):

            - **Sticky header:** "COPILOT BOOTCAMP" eyebrow, title, "N of TOTAL labs complete" (aria-live) and a progress bar.

            - **Timeline:** a Gantt chart for each day with hourly gridlines. Each row is labelled "LAB N" or "LUNCH". Lab bars are toggle buttons (aria-pressed) showing the title, truncated with "…". Hovering or focusing a bar shows a tooltip with its details. Lunch bars aren't clickable.

            - **Cards:** grouped by day. Each lab card is a label around a checkbox, showing "LAB N", the title and the time. Done cards get a strike-through and a "DONE" badge.

            Keep the bars, checkboxes, counter and progress bar in sync. Use neutral greys and square corners, with visible focus outlines. When done, give me a preview link I can open in my browser.
          notice: "Keep the tab open for about 5–7 minutes while Copilot Code fetches the agenda, writes and checks the code, then publishes. If it asks for permission to continue, for example to search the web, approve it."
        - title: "Open the published app"
          instruction: "When Copilot Code finishes, select **Open** on the **My Bootcamp Lab Tracker** app card in its reply to show **Preview** beside the chat. Then select the **Open in app** arrow in Preview's toolbar (accessible name: **Open My Bootcamp Lab Tracker in app**) to open the published tracker in a new browser tab. Keep this tab open: you'll run the checks below in it and come back to it after publishing."
          help: "The app tab may ask you to sign in again. Use the same lab account. If an account picker also lists your personal or work account, choose the lab account or **Use another account**; do not select the account connected to your device."
          screenshot:
            title: the app card
            src: /labs/copilot-code-web-app/images/prompt1-app-card.webp
            src_dark: /labs/copilot-code-web-app/images/prompt1-app-card-dark.webp
            alt: "My Bootcamp Lab Tracker app card with an Open button."
            width: 1350
            height: 264
            caption: "Open shows Preview; use its Open in app arrow for the published app."
          notice: "Copilot Code checks that the code builds and publishes, but it cannot click through the app itself in this flow, and its replies may say so after each prompt. The behavior checks are yours."
        - title: "Check the schedule and starting state"
          instruction: |
            1. Spot-check a few labs and each day's Lunch against the [published agenda](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/): number, title, and start/end times. Confirm they appear in time order.
            2. Confirm modules, welcome/re-cap, coffee breaks, Q&A, social, and all optional labs are excluded.
            3. Confirm the header starts at **0 of TOTAL**, where TOTAL is the number of labs in your tracker, not a fixed number.
            4. Confirm neutral greys and square corners. The initial app may follow your browser's light or dark theme; purple, green, amber, emojis, and day tabs come in the next three prompts.
        - title: "Test completion in both directions"
          instruction: |
            1. Click a lab's timeline bar. Check that its checkbox, styling, overall completion count, and progress bar update together.
            2. Toggle a card's checkbox and check that its timeline bar updates too.
            3. Uncheck a completed lab to reverse completion.
            4. Complete every included lab and confirm **TOTAL of TOTAL**.
            5. Try each day's Lunch bar and any Lunch card: they must not toggle or count toward progress.
            6. Reload the page and confirm all labs reset to unchecked.
            7. Use **Tab** to move between controls and **Space** to toggle them. Confirm an outline shows which bar or checkbox you're on.
          screenshot:
            title: synchronized completion
            src: /labs/copilot-code-web-app/images/tracker-basic-checked.webp
            src_dark: /labs/copilot-code-web-app/images/tracker-basic-checked-dark.webp
            alt: "Neutral-grey tracker with three DONE lab cards and a header showing 3 of 11 labs complete."
            width: 2205
            height: 1860
            caption: "Your total comes from the current agenda and can differ from this example."
          notice: "If a check fails, tell Copilot Code in this same session what you did, what you expected and what happened. Ask it to fix only that and publish. Then go to your app's browser tab, select **Refresh** if a **New version available** notice appears (if not, reload the tab), and check again before you send Prompt 2."
      reveal:
        title: "What makes this more than a convincing screen?"
        line: "A working app passes observable checks, including undo and reload."
        explanation: "The prompt specifies content, interactions, and constraints. The agenda is the source of truth. Marking a lab complete in one place should update it everywhere it shows: its bar, its checkbox, the counter and the progress bar. The app building without errors doesn't prove that; your checks do."
        flow: ["Published agenda", "Explicit specification", "Generated app", "Behavior you verify"]
      check:
        question: "Your tracker's total differs from the example screenshot. Which total is correct?"
        options:
          - text: "The total in the example screenshot."
            correct: false
            feedback: "An example screenshot is not the data source; the agenda can change."
          - text: "The number of included scheduled labs parsed from the agenda, excluding Lunch and optional labs."
            correct: true
            feedback: "The total must match the source data and the explicit exclusions."
      stuck:
        - problem: "Copilot Code is taking longer than expected."
          solution: "Check whether Copilot Code is waiting for permission. If it is actively working, read ahead without submitting the next prompt. Do not resend Prompt 1 or start a second session. Ask your facilitator for help if generation or troubleshooting overruns."
        - problem: "The app link does not open, or the agenda cannot be fetched."
          solution: "Ask Copilot Code for a working link if publishing completed. If it still fails, or the agenda cannot be fetched or contains no matching labs, stop and tell your facilitator. Do not fabricate the agenda."
        - problem: "A behavior check fails."
          solution: "Report the action, expected result, and actual result in the same Code session. Ask for a focused correction without changing the agenda or in-memory progress, publish it, and select **Refresh** in the app's **New version available** notice. A browser reload alone may still open the previous version. Repeat the failed check before continuing; ask your facilitator if it still fails."
        - problem: "When I press Tab, I can't see which bar or checkbox I'm on."
          solution: "Ask Copilot Code to show a clear outline around the bar or checkbox you reach with **Tab**, in both light and dark themes. Publish, refresh the app tab, and press **Tab** again to check that the outline shows."

    - id: style
      verb: Style
      title: "Change the look, preserve the behavior"
      minutes: 6
      tool: Copilot Code + Preview
      brief: "Apply a dark design without changing which labs count or how completion works."
      outcome: "A dark preview with purple to-do labs, green completed labs, and amber Lunch."
      steps:
        - title: "Send Prompt 2 in the same session"
          instruction: "Go back to the browser tab with your Code session. Paste Prompt 2 unchanged into **Ask a follow-up or request changes** and send it."
          prompt_label: Ask a follow-up or request changes
          prompt: |-
            Update with a dark theme, keeping everything else the same.
            - Background #0d0d0d, surfaces #161616/#1e1e1e, borders #2a2a2a, text #d4d4d4, headings #e8e8e8.
            - To do = purple #a78bfa (outlined bars, purple left border on cards).
            - Done = solid green #4ade80 bars, green-tinted cards.
            - Lunch = amber #fbbf24, with a dashed border and diagonal stripes.
            Keep focus outlines visible and respect prefers-reduced-motion.
        - title: "Inspect the changed preview"
          instruction: "Wait for Copilot Code to finish the update, then inspect the **Preview** pane beside the chat. The **Open in app** arrow opens the published app, not this live preview.           Confirm incomplete labs are purple, completed labs green, and Lunch amber with dashed borders and stripes. If your app was already dark, these colors are the main visible change."
          screenshot:
            title: the dark app design
            src: /labs/copilot-code-web-app/images/tracker-dark-theme.webp
            src_dark: /labs/copilot-code-web-app/images/tracker-dark-theme-dark.webp
            alt: "Preview of the dark tracker with purple lab outlines, one green completed lab, and amber striped Lunch bars."
            width: 2559
            height: 2250
            caption: "The preview shows the dark appearance requested in the prompt."
        - title: "Recheck the controls"
          instruction: "Toggle a lab in both directions. Confirm its bar, card, counter, and progress bar still agree, and focus outlines remain visible."
          notice: "Prompts 2–4 change **Preview** only; the published link keeps the basic version until you publish at the end. Each update reloads the preview, so earlier ticks reset because progress is in memory only."
      reveal:
        title: "Why say 'keeping everything else the same'?"
        line: "It tells Copilot Code to change only the look, not how the app works."
        explanation: "The design changes, but schedule and completion behavior remain acceptance criteria. Repeating a small behavior check after each update catches regressions before the final test."
        flow: ["One focused change", "Wait for Preview", "Recheck existing behavior"]
      check:
        question: "Preview shows the new colors, but your published app doesn't. What happened?"
        options:
          - text: "The follow-up changed the preview; the finished version still needs publishing."
            correct: true
            feedback: "Publish after the refinements, then refresh the app tab."
          - text: "The prompt failed, so you should start a new app."
            correct: false
            feedback: "Preview and published versions are separate at this stage. Keep the same session."
      stuck:
        - problem: "The timeline bars look cut off."
          solution: "Expand the Preview pane or check the published app in its own tab. The next prompt also shortens bar labels while retaining full titles elsewhere."

    - id: label
      verb: Label
      title: "Shorten labels without losing meaning"
      minutes: 5
      tool: Copilot Code + Preview
      brief: "Make the timeline easier to scan while preserving full lab titles and meaningful accessible names."
      outcome: "Consistent topic emojis and short Lab N bar labels (the lab number, for example Lab 3), with full titles still available."
      steps:
        - title: "Send Prompt 3"
          instruction: "Paste and send Prompt 3 in the same session. Wait about 1–2 minutes for the update before continuing."
          prompt_label: Same Code session
          prompt: |-
            Update by giving each lab a distinct emoji that suits its topic; lunch is 🥪. Show it before "LAB N" in the timeline row labels, on the cards and in the tooltips. Lunch bars read "🥪 Lunch", and lunch cards show 🥪 instead of a checkbox. Hide emojis from screen readers. At ≤480px, the timeline row labels show the emoji only.

            Lab bars should say "Lab N" instead of the title, which gets cut off. The full title stays in the tooltip, the aria-label and the card.
        - title: "Check the labels in Preview"
          instruction: "Confirm each lab's emoji is consistent across its timeline row, card, and tooltip. Check that the bars show **Lab N**, the lab number (for example, Lab 3), and that the full title still appears in the tooltip and card. Confirm Lunch still can't be clicked and any Lunch card shows 🥪 instead of a checkbox. You'll check the narrow-screen layout after publishing."
          screenshot:
            title: short labels with full tooltips
            src: /labs/copilot-code-web-app/images/tracker-emojis-tooltip.webp
            src_dark: /labs/copilot-code-web-app/images/tracker-emojis-tooltip-dark.webp
            alt: "Dark tracker with topic emojis, short Lab N bar labels, and a tooltip containing Lab 3's full title."
            width: 2559
            height: 2010
            caption: "Short visual labels must not remove the full title. Generated emoji choices can differ."
      reveal:
        title: "Did shorter labels mean less information?"
        line: "A compact visual label still needs a meaningful accessible name."
        explanation: "Emojis help scanning, but they are decorative here. The tooltip, aria-label, and card retain the title so a shortened bar does not become an unexplained control."
        flow: ["Short visual label", "Full title retained", "Accessible name checked"]
      check:
        question: "Which change would violate Prompt 3?"
        options:
          - text: "Showing Lab N on the bar while retaining the title in its accessible name."
            correct: false
            feedback: "That is the intended split between a compact label and complete information."
          - text: "Replacing the accessible name with only an emoji."
            correct: true
            feedback: "Decorative emojis must not replace the meaningful lab name."
      stuck:
        - problem: "The full title is no longer available."
          solution: "Hover or focus a bar and inspect the card and accessible name. Report the missing information to your facilitator; do not accept shortened labels that remove meaning."
        - problem: "Even Lab N is clipped on a short bar, or disappears when I complete it."
          solution: "Ask Copilot Code to keep the complete short label readable before and after completion, including at 400px, without changing the agenda times or accessible name. A label beside a short bar can remain part of the same toggle button. Recheck the label, tooltip, and toggle after the correction."

    - id: navigate
      verb: Navigate
      title: "Give each day an accessible tab"
      minutes: 6
      tool: Copilot Code + Preview
      brief: "Separate the days without losing completed labs or the overall progress total."
      outcome: "Equal-sized day tabs with per-day counts and preserved completion across tab switches."
      steps:
        - title: "Send Prompt 4"
          instruction: "Paste and send Prompt 4 in the same session. Wait about 1–2 minutes for the update."
          prompt_label: Same Code session
          prompt: |-
            Update so each day is its own tab ("Day N" plus an x/y count), using the accessible ARIA tabs pattern with arrow-key navigation. Each tab shows that day's timeline and cards. Keep the header's overall progress, and keep ticks when switching tabs.

            Make the tabs stand out: full-width, equal-size buttons with bold text. Unselected tabs are #1e1e1e with a #2a2a2a border and light text, and get lighter on hover. The selected tab is near-white #e8e8e8 with dark #0d0d0d text and a purple bottom border. A day's count turns green when all its labs are done.
        - title: "Inspect the day navigation"
          instruction: "Confirm the **Preview** pane shows equal-sized day buttons, a clearly highlighted selected tab, and only that day's timeline and cards. Complete a lab, switch days, then switch back: its tick must remain. Keep the session open for publishing."
          screenshot:
            title: the finished day tabs
            src: /labs/copilot-code-web-app/images/tracker-day-tabs.webp
            src_dark: /labs/copilot-code-web-app/images/tracker-day-tabs-dark.webp
            alt: "Tracker Preview with three equal day tabs, per-day counts, a highlighted selected day, and Publish above the app."
            width: 2559
            height: 2340
            caption: "The sample's Day 3 count is green because all its labs are complete. Verify your own counts."
      reveal:
        title: "Why must tab switches keep ticks?"
        line: "Navigation changes the view, not the underlying completion state."
        explanation: "Each day displays a subset of the same app state. The header includes all days; the selected tab shows one day's controls. A reload is different: it deliberately starts a new in-memory state."
        flow: ["Complete a lab", "Change the visible day", "Keep shared state"]
      check:
        question: "Which behavior matches the specification?"
        options:
          - text: "Switching tabs keeps ticks; reloading the page resets them."
            correct: true
            feedback: "Tab navigation must retain state, while a reload resets this intentionally in-memory prototype."
          - text: "Both switching tabs and reloading must reset ticks."
            correct: false
            feedback: "Resetting on tab switches loses progress while you navigate; that violates Prompt 4."
      stuck:
        - problem: "Switching days loses a completed lab."
          solution: "Reproduce the sequence in Preview and tell your facilitator the day, lab, and action that lost state. Do not confuse this defect with the expected reset after an update or page reload."

    - id: publish
      verb: Publish
      title: "Verify the version other people can open"
      minutes: 12
      tool: Preview + published app + browser DevTools
      brief: "Publish the refinements, then test the actual app for correct progress, keyboard access, and narrow-screen behavior."
      outcome: "A published tracker checked against the original specification, not just its appearance."
      steps:
        - title: "Publish the finished tracker"
          instruction: "Select **Publish** at the top of **Preview**. This republishes your app with the changes from Prompts 2–4. Wait about 3 minutes while it shows **Publishing…**, until **Your app is published** appears with **Open app** and **Share**. You can also ask Copilot Code to publish."
        - title: "Load the published update"
          instruction: "Go to the browser tab where your published app is open (if you closed it, select **Open app**). A **New version available** notice with a **Refresh** button may appear; select **Refresh**. If you don't see the notice, reload the tab, then select **Refresh** if the notice appears. Run the remaining checks in the published app's tab, not just Preview."
          screenshot:
            title: the new version notification
            src: /labs/copilot-code-web-app/images/published-new-version.webp
            src_dark: /labs/copilot-code-web-app/images/published-new-version-dark.webp
            alt: "New version available notification with a Refresh button in the published app."
            width: 912
            height: 429
            caption: "Use this Refresh button to load the newly published version."
        - title: "Repeat the schedule and completion checks"
          instruction: |
            1. Quickly repeat the Build exercise checks: schedule, Lunch, total, and checking and unchecking labs.
            2. Complete a lab on one day, switch to another, and switch back. Confirm the tick remains and the header includes completions from all days.
            3. Compare each tab's **x/y** count with that day's completed and total labs.
            4. Complete all labs on a day and confirm its count turns green both while that tab is selected and after selecting another day; uncheck one and confirm complete-day styling reverses.
            5. Confirm bars, checkboxes, per-day counts, the overall counter, and progress bar stay synchronized. Lunch must never count.
        - title: "Test keyboard access and meaningful names"
          instruction: |
            1. Use **Tab** to reach the day tabs and selected day's controls.
            2. Use the arrow keys to move between tabs. If a tab doesn't open when you reach it, press **Enter** or **Space**. Confirm you can see which tab has focus.
            3. Hover over or focus a lab bar and confirm its full title remains available.
            4. Optional: if you use a screen reader, confirm it skips the emojis and still reads each lab's name.
        - title: "Check 400px and the 480px boundary, then reload"
          instruction: |
            1. Press **F12** to open DevTools, then press **Ctrl+Shift+M** to turn on device emulation. In the toolbar at the top, type **400** in the width box next to **Dimensions**.
            2. Confirm timeline row labels show only emojis and day tabs remain usable. Repeat at **480px**, the limit set in Prompt 3.
            3. Reload the page and confirm completion resets because there is no storage. This differs from switching tabs, which must keep ticks.
            4. Confirm square corners and the dark theme remain after all updates.
          screenshot:
            title: the 400px-wide tracker
            src: /labs/copilot-code-web-app/images/tracker-narrow-screen.webp
            alt: "Finished tracker at 400px wide with emoji-only timeline row labels and three usable equal-sized day tabs."
            width: 1200
            height: 2856
            caption: "At 400px, row labels show only emojis and the day tabs stay usable."
      reveal:
        title: "When is the task really finished?"
        line: "After you open and use the published app."
        explanation: "Publishing updates the published app with your Preview changes. Repeating the original checks catches regressions; keyboard, screen-reader, and narrow-width checks test whether a polished layout remains usable."
        flow: ["Publish", "Refresh the app", "Repeat functional checks", "Test access and width"]
      check:
        question: "The app looks finished in Preview. What is still required?"
        options:
          - text: "Nothing; a successful preview proves the published version works."
            correct: false
            feedback: "The published link can still show the older version, and appearance does not prove behavior."
          - text: "Publish, refresh the app tab, and run the schedule, state, keyboard, and narrow-screen checks."
            correct: true
            feedback: "Verify the version that opens from the app link and the behaviors specified in the prompts."
      stuck:
        - problem: "The published link still shows an older version."
          solution: "Prompts 2–4 changed Preview only. Select Publish, wait for Your app is published, then Refresh in the app tab. If the link still fails, ask Copilot Code for a working link and tell your facilitator."
        - problem: "The labels remain full length at 480px."
          solution: "Tell Copilot Code that Prompt 3 requires emoji-only row labels at 480px inclusive, not just below it. Ask it to preserve screen-reader text and all other behavior, publish the correction, and load it with the app's Refresh notice. Recheck 400px, 480px, and 481px."
        - problem: "A final check fails."
          solution: "Report your action, expected result, and actual result to your facilitator. Keep the initial specification available; do not add persistent storage or invent a new schedule to conceal a failure."

    - id: extend
      verb: Extend
      title: "Transfer the method to your own idea"
      optional: true
      minutes: 3
      tool: Your notes
      brief: "Practice describing one further refinement and the behavior it must preserve."
      outcome: "A focused change brief with an acceptance check."
      steps:
        - title: "Describe one refinement"
          instruction: "Write down one further refinement for this tracker or your own small app. Name the existing behavior you would explicitly preserve; do not submit another build during the core lab."
        - title: "Choose an observable check"
          instruction: "Write one action and its expected result that proves the refinement works. Then note why you checked the app after each change (the dark theme, the short labels, the day tabs) instead of sending all four prompts at once."
      reveal:
        title: "What transfers beyond this tracker?"
        line: "Specify, inspect, and refine one change at a time."
        explanation: "This is a deliberately scoped prototype, not a production-ready service. The prompts do not require a single HTML file or a particular framework. Plain HTML/CSS/JavaScript and React still face the same acceptance checks. React can help organize reusable components and state as an interface grows, but adds dependencies and build tooling; accounts, shared data, saved cross-device progress, or server-side credentials call for a different, full-stack scope."
        flow: ["One change", "Preserved behavior", "Observable acceptance check"]
      check:
        question: "Which follow-up brief is easiest to verify?"
        options:
          - text: "Make it better in every way."
            correct: false
            feedback: "That gives neither a bounded change nor an observable success criterion."
          - text: "Name one improvement, the behavior to preserve, and an action that proves it works."
            correct: true
            feedback: "A focused brief makes both the refinement and a regression check concrete."
  finish:
    title: "You built, refined, and checked a web app"
    message: "Four unchanged prompts took you from a published agenda to a tracker with a dark design, emojis, accessible day tabs, and a published link. Your acceptance checks—not the generation summary—establish whether it works."
    takeaways:
      - label: Specify
        text: "Describe content, interactions, and constraints. The agenda determines the total; Lunch is not a lab."
      - label: Verify
        text: "Test completion and reversal across bars, cards, day counts, and overall progress."
      - label: Preserve
        text: "Change one thing at a time and recheck existing behavior. Tab switches keep ticks; reloads reset them."
      - label: Include
        text: "Check keyboard focus, arrow-key tabs, meaningful names, and narrow-screen labels."
      - label: Publish
        text: "Preview changes do not update the published link until you publish and refresh."
    reflection: "What small app would help your work, and what existing behavior would you explicitly preserve in its next refinement?"
  sources:
    - title: Get started with Copilot Code (Frontier)
      url: https://learn.microsoft.com/copilot/code/get-started
    - title: Use Copilot Code (Frontier)
      url: https://learn.microsoft.com/copilot/code/use-code
    - title: What is Copilot Managed Runtime (preview)
      url: https://learn.microsoft.com/microsoft-365/managed-apps/
    - title: Get started with web development using Visual Studio Code
      url: https://learn.microsoft.com/training/modules/get-started-with-web-development/
    - title: Overview of DevTools (Microsoft Edge)
      url: https://learn.microsoft.com/microsoft-edge/devtools/overview
    - title: Accessibility-testing features in Microsoft Edge DevTools
      url: https://learn.microsoft.com/microsoft-edge/devtools/accessibility/reference
---

# Copilot Code: build a simple web app

Follow this lab in [Copilot & Agents Bootcamp](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/).

You'll use four prompts to build a Bootcamp Lab Tracker, improve its layout and controls, and publish it. You'll test the schedule, completion tracking and keyboard navigation without writing the code yourself.



![Bootcamp Lab Tracker with day tabs, a timeline and completed lab cards](images/tracker-day-tabs.webp)

## Lab Details

| Level | Persona | Duration | Finish line |
| --- | --- | --- | --- |
| 100 | Maker | 45 minutes | A published tracker built from the agenda, with a dark design, emojis, accessible day tabs, and verified completion behavior. |

**Scenario:** You need one place to see every day's labs and mark them complete. Build from the published agenda, not an invented schedule. Lunch belongs on the timeline but must never count toward progress.

<p class="lab-setup-note">At a proctor-led event with a provided, pre-provisioned account? <strong>You're ready to start.</strong></p>

<details class="lab-setup" markdown="1">
<summary>Using your own tenant? View setup requirements</summary>

Complete the [classic lab's prerequisite setup](https://microsoft.github.io/mcs-labs/labs/mcs-copilot-code/#prerequisites) separately before starting. Copilot Code is a Frontier preview in the browser; this exercise needs no local development toolchain.

</details>

- Sign in to [Microsoft Copilot](https://copilot.cloud.microsoft) with your provided **lab account**.
- Open the [published bootcamp agenda](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/) for comparison.
- Do not change tenant settings during the lab.

The Build, Style, Label, Navigate and Publish exercises take about 45 minutes; Extend is optional.

## Table of Contents

- [Build: Turn the agenda into a tracker](#build-turn-the-agenda-into-a-tracker)
- [Style: Change the look, preserve the behavior](#style-change-the-look-preserve-the-behavior)
- [Label: Shorten labels without losing meaning](#label-shorten-labels-without-losing-meaning)
- [Navigate: Give each day an accessible tab](#navigate-give-each-day-an-accessible-tab)
- [Publish: Verify the version other people can open](#publish-verify-the-version-other-people-can-open)
- [Extend: Transfer the method to your own idea (optional)](#extend-transfer-the-method-to-your-own-idea)
- [Take it with you](#take-it-with-you)

## Build: Turn the agenda into a tracker

**16 minutes · Copilot Code**

**Outcome:** A published neutral-grey tracker whose schedule and completion controls match the brief.

1. Open [Microsoft Copilot](https://copilot.cloud.microsoft) and sign in with your lab account.
2. Select **Code** in the **Home &#124; Code** switcher at the top of the left pane, then **New session**.
3. Find **Let's build something together.** and the **Create anything** box.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/code-new-session-dark.webp"><img src="images/code-new-session.webp" alt="Copilot Code with Code selected, New session in the left pane, and the Create anything box."></picture>

Start in Create anything. Keep the same session for all four prompts.

4. Paste **Prompt 1** unchanged into **Create anything**, including the agenda URL and final instructions, then select the send arrow. You'll send the next three prompts after you check this first version.

```text
Build an app called "My Bootcamp Lab Tracker". Progress is kept in memory only: it starts with every lab unchecked and resets on reload.

Fetch the agenda at https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/ and use every day's "Lab N:" items and "Lunch break" as the app's data (day, number, title, start, end). Skip everything else, including optional labs. If the page can't be fetched, stop and tell me.

Layout (max 720px, centered):

- **Sticky header:** "COPILOT BOOTCAMP" eyebrow, title, "N of TOTAL labs complete" (aria-live) and a progress bar.

- **Timeline:** a Gantt chart for each day with hourly gridlines. Each row is labelled "LAB N" or "LUNCH". Lab bars are toggle buttons (aria-pressed) showing the title, truncated with "…". Hovering or focusing a bar shows a tooltip with its details. Lunch bars aren't clickable.

- **Cards:** grouped by day. Each lab card is a label around a checkbox, showing "LAB N", the title and the time. Done cards get a strike-through and a "DONE" badge.

Keep the bars, checkboxes, counter and progress bar in sync. Use neutral greys and square corners, with visible focus outlines. When done, give me a preview link I can open in my browser.
```

5. Keep the tab open for about **5–7 minutes** while Copilot Code fetches the agenda, writes and checks the code, then publishes. If it asks for permission to continue, for example to search the web, approve it.
6. When Copilot Code finishes, select **Open** on the **My Bootcamp Lab Tracker** app card in its reply to show **Preview** beside the chat. Then select the **Open in app** arrow in Preview's toolbar (accessible name: **Open My Bootcamp Lab Tracker in app**) to open the published tracker in a new browser tab. Keep this tab open: you'll run the checks below in it and come back to it after publishing.

   The app tab may ask you to sign in again. Use the same lab account. If an account picker also lists your personal or work account, choose the lab account or **Use another account**; do not select the account connected to your device.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/prompt1-app-card-dark.webp"><img src="images/prompt1-app-card.webp" alt="My Bootcamp Lab Tracker app card with an Open button."></picture>

Open shows Preview; use its Open in app arrow for the published app. Copilot Code checks that the code builds and publishes, but it cannot click through the app itself in this flow, and its replies may say so after each prompt. The behavior checks are yours.

### Check the basic tracker

1. Spot-check a few labs and each day's Lunch against the [published agenda](https://microsoft.github.io/mcs-labs/events/copilot-agents-bootcamp/): number, title, and start/end times. Confirm they appear in time order.
2. Confirm modules, welcome/re-cap, coffee breaks, Q&A, social, and all optional labs are excluded.
3. Confirm the header starts at **0 of TOTAL**, where TOTAL is the number of labs in your tracker, not a fixed number.
4. Confirm neutral greys and square corners. The initial app may follow your browser's light or dark theme; purple, green, amber, emojis, and day tabs come in the next three prompts.
5. Click a lab's timeline bar. Check that its checkbox, styling, overall completion count, and progress bar update together.
6. Toggle a card's checkbox and check that its timeline bar updates too.
7. Uncheck a completed lab to reverse completion.
8. Complete every included lab and confirm **TOTAL of TOTAL**.
9. Try each day's Lunch bar and any Lunch card: they must not toggle or count toward progress.
10. Reload the page and confirm all labs reset to unchecked.
11. Use **Tab** to move between controls and **Space** to toggle them. Confirm an outline shows which bar or checkbox you're on.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/tracker-basic-checked-dark.webp"><img src="images/tracker-basic-checked.webp" alt="Neutral-grey tracker with three DONE lab cards and a header showing 3 of 11 labs complete."></picture>

Your first milestone: a working tracker in neutral greys. Your total comes from the current agenda and can differ from this example.

If a check fails, tell Copilot Code in this same session what you did, what you expected and what happened. Ask it to fix only that and publish. Then go to your app's browser tab, select **Refresh** if a **New version available** notice appears (if not, reload the tab), and check again before you send Prompt 2.

**Reveal — What makes this more than a convincing screen?** A working app passes observable checks, including undo and reload. The prompt specifies content, interactions, and constraints. The agenda is the source of truth. Marking a lab complete in one place should update it everywhere it shows: its bar, its checkbox, the counter and the progress bar. The app building without errors doesn't prove that; your checks do.

**Flow:** Published agenda → Explicit specification → Generated app → Behavior you verify.

**Quick check:** Your tracker's total differs from the example screenshot. Which total is correct?

- The total in the example screenshot.
- The number of included scheduled labs parsed from the agenda, excluding Lunch and optional labs.

<details>
<summary>Check your answer</summary>

**The parsed scheduled-lab total is correct.** An example screenshot is not the data source; the agenda can change. The total must match the source data and the explicit exclusions.

</details>

**If Copilot Code takes longer than expected:** Check whether Copilot Code is waiting for permission. If it is actively working, read ahead without submitting the next prompt. Do not resend Prompt 1 or start a second session. Ask your facilitator for help if generation or troubleshooting overruns.

**If the link fails:** Ask Copilot Code for a working link before continuing. If it still fails, tell your facilitator. If the agenda cannot be fetched or contains no matching labs, stop and tell your facilitator; do not fabricate a schedule.

<details>
<summary>If a behavior or keyboard-focus check fails</summary>

Report the action, expected result, and actual result in the same Code session. Ask for a focused correction without changing the agenda or in-memory progress, publish it, and select **Refresh** in the app's **New version available** notice. A browser reload alone may still open the previous version. Repeat the failed check before continuing; ask your facilitator if it still fails.

If you press **Tab** but can't see which bar or checkbox you're on, ask Copilot Code to show a clear outline around it, in both light and dark themes. Publish, refresh the app tab, and press **Tab** again to check that the outline shows.

</details>

## Style: Change the look, preserve the behavior

**6 minutes · Copilot Code + Preview**

**Outcome:** A dark preview with purple to-do labs, green completed labs, and amber Lunch.

1. Go back to the browser tab with your Code session. Paste **Prompt 2** unchanged into **Ask a follow-up or request changes** in the same session and send it.

```text
Update with a dark theme, keeping everything else the same.
- Background #0d0d0d, surfaces #161616/#1e1e1e, borders #2a2a2a, text #d4d4d4, headings #e8e8e8.
- To do = purple #a78bfa (outlined bars, purple left border on cards).
- Done = solid green #4ade80 bars, green-tinted cards.
- Lunch = amber #fbbf24, with a dashed border and diagonal stripes.
Keep focus outlines visible and respect prefers-reduced-motion.
```

2. Wait for Copilot Code to finish the update, then inspect the **Preview** pane beside the chat. The **Open in app** arrow opens the published app, not this live preview.
3. Confirm incomplete labs are purple, completed labs green, and Lunch amber with dashed borders and stripes. If your app was already dark, these colors are the main visible change.
4. Toggle a lab in both directions. Confirm its bar, card, counter, and progress bar still agree, and focus outlines remain visible.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/tracker-dark-theme-dark.webp"><img src="images/tracker-dark-theme.webp" alt="Preview of the dark tracker with purple lab outlines, one green completed lab, and amber striped Lunch bars."></picture>

The preview shows the dark appearance requested in the prompt.

Prompts 2–4 change **Preview** only; the published link keeps the basic version until you publish at the end. Each update reloads the preview, so earlier ticks reset because progress is in memory only.

**Reveal — Why say 'keeping everything else the same'?** It tells Copilot Code to change only the look, not how the app works. The design changes, but schedule and completion behavior remain acceptance criteria. Repeating a small behavior check after each update catches regressions before the final test.

**Flow:** One focused change → Wait for Preview → Recheck existing behavior.

**Quick check:** Preview shows the new colors, but your published app doesn't. What happened?

- The follow-up changed the preview; the finished version still needs publishing.
- The prompt failed, so you should start a new app.

<details>
<summary>Check your answer</summary>

**The follow-up changed Preview only.** Publish after the refinements, then refresh the app tab. Preview and published versions are separate at this stage; keep the same session.

</details>

**If bars look cut off:** Expand Preview or check the published app in its own tab. The next prompt also shortens bar labels while retaining full titles elsewhere.

## Label: Shorten labels without losing meaning

**5 minutes · Copilot Code + Preview**

**Outcome:** Consistent topic emojis and short Lab N bar labels (the lab number, for example Lab 3), with full titles still available.

1. Paste and send **Prompt 3** in the same session.

```text
Update by giving each lab a distinct emoji that suits its topic; lunch is 🥪. Show it before "LAB N" in the timeline row labels, on the cards and in the tooltips. Lunch bars read "🥪 Lunch", and lunch cards show 🥪 instead of a checkbox. Hide emojis from screen readers. At ≤480px, the timeline row labels show the emoji only.

Lab bars should say "Lab N" instead of the title, which gets cut off. The full title stays in the tooltip, the aria-label and the card.
```

2. Wait about **1–2 minutes** for the update and inspect **Preview**.
3. Confirm each lab's emoji is consistent across its timeline row, card, and tooltip.
4. Check that the bars show **Lab N**, the lab number (for example, Lab 3), and that the full title still appears in the tooltip and card.
5. Confirm Lunch still can't be clicked and any Lunch card shows 🥪 instead of a checkbox. You'll check the narrow-screen layout after publishing.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/tracker-emojis-tooltip-dark.webp"><img src="images/tracker-emojis-tooltip.webp" alt="Dark tracker with topic emojis, short Lab N bar labels, and a tooltip containing Lab 3's full title."></picture>

Short visual labels must not remove the full title. Generated emoji choices can differ.

**Reveal — Did shorter labels mean less information?** A compact visual label still needs a meaningful accessible name. Emojis help scanning, but they are decorative here. The tooltip, aria-label, and card retain the title so a shortened bar does not become an unexplained control.

**Flow:** Short visual label → Full title retained → Accessible name checked.

**Quick check:** Which change would violate Prompt 3?

- Showing Lab N on the bar while retaining the title in its accessible name.
- Replacing the accessible name with only an emoji.

<details>
<summary>Check your answer</summary>

**Replacing the accessible name with only an emoji violates the prompt.** Decorative emojis must not replace the meaningful lab name. A compact visual label with a complete accessible name is the intended result.

</details>

**If the full title is missing:** Hover or focus a bar and inspect the card and accessible name. Report the missing information to your facilitator; do not accept shortened labels that remove meaning.

## Navigate: Give each day an accessible tab

**6 minutes · Copilot Code + Preview**

**Outcome:** Equal-sized day tabs with per-day counts and preserved completion across tab switches.

1. Paste and send **Prompt 4** in the same session.

```text
Update so each day is its own tab ("Day N" plus an x/y count), using the accessible ARIA tabs pattern with arrow-key navigation. Each tab shows that day's timeline and cards. Keep the header's overall progress, and keep ticks when switching tabs.

Make the tabs stand out: full-width, equal-size buttons with bold text. Unselected tabs are #1e1e1e with a #2a2a2a border and light text, and get lighter on hover. The selected tab is near-white #e8e8e8 with dark #0d0d0d text and a purple bottom border. A day's count turns green when all its labs are done.
```

2. Wait about **1–2 minutes** for the update.
3. Confirm **Preview** shows equal-sized day buttons, a clearly highlighted selected tab, and only that day's timeline and cards.
4. Complete a lab, switch days, then switch back: its tick must remain. Keep the session open for publishing.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/tracker-day-tabs-dark.webp"><img src="images/tracker-day-tabs.webp" alt="Tracker Preview with three equal day tabs, per-day counts, a highlighted selected day, and Publish above the app."></picture>

The sample's Day 3 count is green because all its labs are complete. Verify your own counts.

**Reveal — Why must tab switches keep ticks?** Navigation changes the view, not the underlying completion state. Each day displays a subset of the same app state. The header includes all days; the selected tab shows one day's controls. A reload deliberately starts a new in-memory state.

**Flow:** Complete a lab → Change the visible day → Keep shared state.

**Quick check:** Which behavior matches the specification?

- Switching tabs keeps ticks; reloading the page resets them.
- Both switching tabs and reloading must reset ticks.

<details>
<summary>Check your answer</summary>

**Switching tabs keeps ticks; reloading resets them.** Resetting on tab switches loses progress while you navigate and violates Prompt 4. A reload resets this intentionally in-memory prototype.

</details>

**If switching days loses a completed lab:** Reproduce the sequence in Preview and tell your facilitator the day, lab, and action that lost state. Do not confuse this defect with the expected reset after an update or page reload.

## Publish: Verify the version other people can open

**12 minutes · Preview + published app + browser DevTools**

**Outcome:** A published tracker checked against the original specification, not just its appearance.

1. Select **Publish** at the top of **Preview**. This republishes your app with the changes from Prompts 2–4. Wait about **3 minutes** while it shows **Publishing…**, until **Your app is published** appears with **Open app** and **Share**. You can also ask Copilot Code to publish.
2. Go to the browser tab where your published app is open (if you closed it, select **Open app**). A **New version available** notice with a **Refresh** button may appear; select **Refresh**. If you don't see the notice, reload the tab, then select **Refresh** if the notice appears.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/published-new-version-dark.webp"><img src="images/published-new-version.webp" alt="New version available notification with a Refresh button in the published app."></picture>

Refresh loads the finished version; the notification is shown over the earlier published app. Run the remaining checks in the published app's tab, not just Preview.

### Check the finished tracker

1. Quickly repeat [Check the basic tracker](#check-the-basic-tracker): schedule, Lunch, total, and checking and unchecking labs.
2. Complete a lab on one day, switch to another, and switch back. Confirm the tick remains and the header includes completions from all days.
3. Compare each tab's **x/y** count with that day's completed and total labs.
4. Complete all labs on a day and confirm its count turns green both while that tab is selected and after selecting another day; uncheck one and confirm complete-day styling reverses.
5. Confirm bars, checkboxes, per-day counts, the overall counter, and progress bar stay synchronized. Lunch must never count.
6. Use **Tab** to reach the day tabs and selected day's controls.
7. Use the arrow keys to move between tabs. If a tab doesn't open when you reach it, press **Enter** or **Space**. Confirm you can see which tab has focus.
8. Hover over or focus a lab bar and confirm its full title remains available.
9. Optional: if you use a screen reader, confirm it skips the emojis and still reads each lab's name.
10. Press **F12** to open DevTools, then press **Ctrl+Shift+M** to turn on device emulation. In the toolbar at the top, type **400** in the width box next to **Dimensions**.
11. Confirm timeline row labels show only emojis and day tabs remain usable. Repeat at **480px**, the limit set in Prompt 3.
12. Reload the page and confirm completion resets because there is no storage. This differs from switching tabs, which must keep ticks.
13. Confirm square corners and the dark theme remain after all updates.

<picture><img src="images/tracker-narrow-screen.webp" alt="Finished tracker at 400px wide with emoji-only timeline row labels and three usable equal-sized day tabs."></picture>

At 400px, row labels show only emojis and the day tabs stay usable.

**Reveal — When is the task really finished?** After you open and use the published app. Publishing updates the published app with your Preview changes. Repeating the original checks catches regressions; keyboard, screen-reader, and narrow-width checks test whether a polished layout remains usable.

**Flow:** Publish → Refresh the app → Repeat functional checks → Test access and width.

**Quick check:** The app looks finished in Preview. What is still required?

- Nothing; a successful preview proves the published version works.
- Publish, refresh the app tab, and run the schedule, state, keyboard, and narrow-screen checks.

<details>
<summary>Check your answer</summary>

**Publish, refresh, and test.** The published link can still show the older version, and appearance does not prove behavior. Verify the version that opens from the app link and the behaviors specified in the prompts.

</details>

**If the link shows an older version:** Prompts 2–4 changed Preview only. Select **Publish**, wait for **Your app is published**, then **Refresh** in the app tab. If the link still fails, ask Copilot Code for a working link and tell your facilitator.

<details>
<summary>If short labels are clipped or the 480px check fails</summary>

If even **Lab N** is clipped on a short bar, or disappears when completed, ask Copilot Code to keep it readable before and after completion, including at 400px, without changing the agenda times or accessible name. A label beside a short bar can remain part of the same toggle button. Recheck the label, tooltip, and toggle after the correction.

If row text remains visible at 480px, tell Copilot Code that Prompt 3 requires emoji-only row labels at **480px inclusive**, not just below it. Ask it to preserve screen-reader text and all other behavior, publish the correction, and load it with the app's **Refresh** notice. Recheck 400px, 480px, and 481px.

</details>

**If a final check fails:** Report your action, expected result, and actual result. Keep the initial specification available; do not add persistent storage or invent a new schedule to conceal a failure.

## Extend: Transfer the method to your own idea

**Optional · 3 minutes · Your notes**

**Outcome:** A focused change brief with an acceptance check.

1. Write down one further refinement for this tracker or your own small app.
2. Name the existing behavior you would explicitly preserve; do not submit another build during the core lab.
3. Write one action and its expected result that proves the refinement works.
4. Note why you checked the app after each change (the dark theme, the short labels, the day tabs) instead of sending all four prompts at once.

**Reveal — What transfers beyond this tracker?** Specify, inspect, and refine one change at a time. This is a deliberately scoped prototype, not a production-ready service. The prompts do not require a single HTML file or a particular framework. Plain HTML/CSS/JavaScript and React still face the same acceptance checks. React can help organize reusable components and state as an interface grows, but adds dependencies and build tooling; accounts, shared data, saved cross-device progress, or server-side credentials call for a different, full-stack scope.

**Flow:** One change → Preserved behavior → Observable acceptance check.

**Quick check:** Which follow-up brief is easiest to verify?

- Make it better in every way.
- Name one improvement, the behavior to preserve, and an action that proves it works.

<details>
<summary>Check your answer</summary>

**Name one improvement, preserved behavior, and an observable check.** A focused brief makes both the refinement and a regression check concrete. "Better in every way" gives neither a bounded change nor an observable success criterion.

</details>

## Take it with you

You built, refined, and checked a web app through four unchanged prompts. Your acceptance checks—not the generation summary—establish whether it works.

- **Specify:** Describe content, interactions, and constraints. The agenda determines the total; Lunch is not a lab.
- **Verify:** Test completion and reversal across bars, cards, day counts, and overall progress.
- **Preserve:** Change one thing at a time and recheck existing behavior. Tab switches keep ticks; reloads reset them.
- **Include:** Check keyboard focus, arrow-key tabs, meaningful names, and narrow-screen labels.
- **Publish:** Preview changes do not update the published link until you publish and refresh.

**Reflection:** What small app would help your work, and what existing behavior would you explicitly preserve in its next refinement?

### Product guidance

- [Get started with Copilot Code (Frontier)](https://learn.microsoft.com/copilot/code/get-started)
- [Use Copilot Code (Frontier)](https://learn.microsoft.com/copilot/code/use-code)
- [What is Copilot Managed Runtime (preview)](https://learn.microsoft.com/microsoft-365/managed-apps/)
- [Get started with web development using Visual Studio Code](https://learn.microsoft.com/training/modules/get-started-with-web-development/)
- [Overview of DevTools (Microsoft Edge)](https://learn.microsoft.com/microsoft-edge/devtools/overview)
- [Accessibility-testing features in Microsoft Edge DevTools](https://learn.microsoft.com/microsoft-edge/devtools/accessibility/reference)
