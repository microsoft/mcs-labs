# Changelog

All notable changes to the Microsoft Copilot Studio Labs will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

### Changed
- **Copilot & Agents Bootcamp decks refreshed and renumbered to the live agenda.** The decks in `presentations/bootcamp-latest/` (Git LFS) are replaced with the current versions and numbered M01–M16 to match the Copilot & Agents Bootcamp's Module 1–16. The Standard Harness deck is no longer delivered, so every later deck moves down one number (for example `M06. New Copilot Studio Harnesses…` becomes `M05.`), and `Copilot Studio Kit.pptx` becomes `M16. Copilot Studio Kit.pptx`. Module `slides:` links and the Agent in a Day v3 Workflows row point to the new filenames. `M05. Standard Harness Component Model.pptx` stays for the archived Architecture Bootcamp. Links to the old filenames no longer resolve.

### Added
- **Lab material links now download instead of opening in the tab.** A link such as `assets/01-westbrook-permitting-portal.md?raw=true` used to show the Markdown as text, and a link to a lab's PDF opened in the browser's viewer, because GitHub Pages serves them as `text/markdown` and `application/pdf` and ignores `?raw=true`, so learners had to save them by hand. `assets/js/download-links.js`, loaded from `_includes/footer/custom.html`, adds the `download` attribute to same-origin links under `/labs/<slug>/`: archives and documents (`.zip`, `.pdf`, `.docx`, `.xlsx`, `.pptx`, `.csv`) anywhere in the lab folder, and text files (`.md`, `.json`, `.txt`, `.yml`) under `assets/`. It covers every lab and both formats without editing lab content, and a test fails when a lab links one of its own files that the script would miss. Links that already carry `download`, links to other pages and cross-origin links (GitHub `/raw/` and `/blob/` URLs and third-party CDNs, where browsers ignore the attribute) are left alone. Without JavaScript, and in GitHub's README view, the links open as before. See `docs/NEW_LAB_CHECKLIST.md`.
- **LATEST badges on current events.** Setting `latest: true` on an event or workshop shows a green **LATEST** badge on its homepage card, its Events or Workshops listing and its page header. The flag is an editorial choice, not a date calculation. Copilot & Agents Bootcamp and the Deep dive in modern agents workshop carry it; deprecated or archived status takes precedence when both are set. See `docs/NEW_LAB_CHECKLIST.md`.
- **Lab maintenance skills and a lab audit.** Four agent skills in `.github/skills/` cover the lab lifecycle for both classic and `lab_format: missions` labs. **`lab-create`** scaffolds both copies from templates and wires the module, agenda and unlisted preview. **`lab-review`** writes a read-only report from the audit, a learning-design rubric and dated product claims. **`lab-runthrough`** runs a lab in a training tenant like an attendee does, logs drift, and recaptures light/dark screenshot pairs with a bundled Puppeteer helper (`capture.cjs`) and crop script (`crop_images.py`). Raw captures stay outside the repo. **`lab-update`** applies findings to both copies and opens a PR for human review. All four use the new **`scripts/lab-audit.js`** (`npm run audit:labs`), which checks front matter, README/site copy parity, hand-written anchors, images, durations, missions contract, agenda references and retired product names from `scripts/lab-audit-terms.json`. It supports text, JSON and Markdown output, plus `--changed` and `--strict`. Tests run in `npm test`; CI does not yet run the audit. See `docs/NEW_LAB_CHECKLIST.md`.
- **Cowork: from insights to action** (`_labs/cowork-zava-sales.md` + `labs/cowork-zava-sales/README.md`) replaces the Cowork design POC with a real Zava Sales training scenario. Four guided core missions have a 30-minute working budget: ground a call brief, delegate and steer a three-slide review with Outlook drafts, approve linked CRM records, then save and schedule a reusable skill. Two optional extensions retain the full Friday feedback loop and Zava Sales plugin scenarios. All supplied prompts remain verbatim. The server-rendered, opt-in `lab_format: missions` experience retains the site header and event navigation, works without JavaScript, and adds local progress, copyable prompts, screenshots, reveal explanations and knowledge checks. Its scoped assets now live under `assets/`; the standalone prototype and POC lab are retired. Only Bootcamp Latest's Cowork lab slot switches to the new lab; classic lab content remains available.
- **Unlisted preview support and a mixed-format comparison event.** An event or lab with `unlisted: true` is excluded from discovery lists, neighbouring lab navigation and feed listings, and receives `noindex, nofollow`; preview pages also set `search: false` and `sitemap: false`. The URL is public, not access-controlled. `_events/bootcamp-preview.md` and its agenda mix classic labs with the new Zava Sales lab. Their preview rail appears only with `?event=bootcamp-preview`, never from remembered session context. Unlisted per-item feed documents still support deployment. See `docs/NEW_LAB_CHECKLIST.md`, `docs/FILTERING.md`, `docs/PUBLISHING_FEEDS.md` and `docs/feed/FEED_FORMAT.md`.
- **GHCP in a Day workshop titles and module links aligned.** Modules 1-3 now have dedicated workshop pages using the workshop decks and matching agenda titles. The Cowork module's associated lab card opens **Cowork + Plugins Hands-On Lab**; shared modules retain their existing lab associations. Agenda labels, module titles, lab headers, GitHub README headings, and the main lab catalog are synchronized, including **Skills and Skill Authoring** and **Deep Dive: Knowledge and Tools**. Regression tests cover title consistency, module/lab links, workshop lab ordering, and deck references.
- **Hooks and Knowledge lab (`mcs-hooks`) authored** (`labs/mcs-hooks/README.md` + `_labs/mcs-hooks.md`). *Hooks and Knowledge: Travel Policy Agent* is a level-200 lab on Copilot Studio **hooks** (GitHub Copilot harness, preview) and SharePoint metadata-filtered retrieval, with **30 minutes of core exercises plus a 15-minute optional extra**. **Use Case #1** creates the Travel Policy Agent and adds a **Start (pre-loop)** hook that supplies the signed-in user's `userAadObjectId` and a simulated office location through `additionalContext`. **Use Case #2** adds a **User prompt submitted** hook: a **Classify** node identifies personal data, and an **inline agent** replaces it with typed placeholders before returning `modifiedPrompt`. **Use Case #3** grounds answers in a **Travel Policies** SharePoint folder using its **Location** metadata, including country, regional and Global fallbacks and the location supplied by the session-start hook. The **optional extra** adds a simulated **Book flight** workflow tool and a **Pre tool use** hook that denies unapproved airlines and offers approved alternatives; the lab also explains that hooks fail open and production rules must be enforced by the backend. Includes screenshots and test prompts. Attached to *Deep dive in modern agents* as **Lab 5**, with **Deep Dive: Knowledge and Tools** (`metadata-and-hooks-deep-dive`) as its parent module. Based on the [Hooks in Copilot Studio](https://microsoft.github.io/mcscatblog/posts/hooks-in-copilot-studio/) blog post.
- **The custom MCP servers now ship with the three labs that need them** (`labs/mcs-workflows/`, `labs/mcs-orchestration/`, `labs/mcs-skills/`, each under `assets/mcp-servers/`). **Warehouse MCP** (used by `mcs-workflows` Use Case #4) and **Order Management MCP** (used alongside it by `mcs-orchestration` Use Case #4 and `mcs-skills` Use Case #5) are custom connectors, not platform tools — but all three labs asserted they were available without shipping them, naming a version, or offering a way to check. A learner in a tenant where nobody had pre-provisioned them discovered this only at the **Add tool** step, with nothing to select and no way forward. Each lab now carries the unmanaged `EnhancedTaskCompletion_1_0_0_2.zip` package, plus a **Custom MCP servers** section in Prerequisites that names the solution display name, unique name and version, lists the tools each server exposes, gives a procedure for **checking whether it is already loaded**, and gives the **import** steps — including the post-import **Custom connectors → Create connection** step, which is required and was documented nowhere. The consuming use case now opens with a callout linking straight to those checks. Follows the pattern established for `mcs-github-harness`.
- **Fixed a dead link in this changelog.** The *Enhanced Task Completion* sample was cited as `microsoft.github.io/enhanced-task-completion/`, which now returns 404 — the repository was renamed to `microsoft/new-copilot-studio-tech-guide` and the sample moved under `sample/archive/`. The citation now points at the archive path that actually holds the solution.
- **`mcs-github-harness` Use Case #1 now opens with a prerequisites callout.** The lab depends on four MCP servers and four SharePoint knowledge documents that are not set up from inside it, and a learner who skipped the Prerequisites did not find out until Use Case #2, when the tool they are told to add is not in the picker. Use Case #1 now leads with an IMPORTANT block linking straight to the two checks — [are the servers loaded](#check-whether-they-are-already-loaded) and [are the documents in SharePoint](#knowledge-documents) — plus the import procedure for anything missing.
- **The four `mcs-github-harness` MCP servers now ship with the lab** (`labs/mcs-github-harness/assets/mcp-servers/`). *Asset Telemetry*, *Work Orders*, *Policy Lookup* and *Claims History* are added as unmanaged Dataverse solution packages, alongside a Prerequisites procedure for **checking whether they are already loaded** in the target environment and **importing the ones that are not**. Previously the lab asserted the four servers had to be present but shipped neither the packages nor a way to verify or obtain them, so it could only be run inside a tenant where someone had already provisioned them by hand. The check names each solution's display name, unique name and version, and calls out the environment-picker mismatch that is the usual cause of "the tool is not in the Add a tool list".
- **New event: *Architecture Bootcamp - V3* (`_events/bootcamp-latest.md` + `_data/agendas/bootcamp-latest.yml`).** A net-new 3-day event that rebuilds the Architecture Bootcamp around the three **agent harnesses** — Copilot, Standard, and GitHub Copilot — and the **component model** each exposes, rather than the feature tour used by V2.1. Day 1 frames agents and workflows, covers Microsoft 365 Copilot and Cowork, then opens the harness/orchestration overview and the Copilot harness. Day 2 runs the Standard and GitHub Copilot harnesses, agent creation from the GitHub harness, Workflows, and closes on consumption management. Day 3 is deep dives on knowledge & tools, instructions & descriptions, and skills, closing with multi-agent, coding agents, ALM + reporting/analytics/evals, and governance + Agent 365. **17 modules, 9 labs, 09:00–16:30/17:45/17:00.** V2.1 (`_events/bootcamp.md`) is untouched and continues to render exactly as before.
- **GitHub Copilot harness lab (`mcs-github-harness`) authored — Bootcamp V3 Lab 5 placeholder replaced with full content (`labs/mcs-github-harness/README.md` + `_labs/mcs-github-harness.md`).** *GitHub Copilot Harness - Component Model* is the 60-minute companion to Module 7 and the deepest hands-on pass over the harness. Learners assemble an agent from the component rail and enable **Memory** (UC1); ground it with two SharePoint knowledge documents and two MCP tools, then watch the orchestrator route between them from their descriptions alone (UC2); read the reasoning trace while the loop **recovers from a failing tool call** by splitting an over-long query window, and while it reaches for the **Agent Sandbox** to compute a correlation and render a chart (UC3); then build a second agent in a different industry and author a **Skill from blank** that provably loads only when a request matches its description (UC4). Two verticals: **Northgate Energy** — a wind-turbine investigation across an equipment manual, operator dispatch standards, and live telemetry and work-order MCP servers — and **Meridian Mutual**, a property insurer with policy and claims MCP servers plus MSN Weather. This is the **first repo lab to cover code execution**, resolving the open design question recorded on the module. 14 screenshots. Authored by driving the live product end to end, including the failure path. Attached to *Architecture Bootcamp - V3* as **Lab 5**, which completes the event — all nine labs are now authored and no placeholder `session` rows remain on the V3 agenda.
- **Instructions & Descriptions lab (`mcs-instructions`) authored — Bootcamp V3 Lab 8 placeholder replaced with full content (`labs/mcs-instructions/README.md` + `_labs/mcs-instructions.md`).** *Deep Dive: Instructions & Descriptions* is a level-300 lab about the text the generative orchestration planner actually acts on. **Use Case #1** verifies and publishes the prebuilt **Account Data Lookup Agent** (Dataverse Search on, Account/Contact tables indexed). **Use Case #2** walks the four levels the planner reads — agent Instructions, child agent Name + Description, tool Name + Description, and input Description — then runs a multi-turn conversation where each turn exposes one decision, including the input-description rule that turns a user's *"Texas"* into the `TX` the connector requires, and closes on **Get rationale** as a debugger trace for descriptions. **Use Case #3** builds a new-type **Sales Account Assistant** with an MSN Weather tool (Maker authentication) and the **Microsoft Dataverse MCP Server**, adds SharePoint knowledge via Work IQ, and exercises the **New Orchestrator**'s Agentic Reasoning Loop. Content is ported from `mcs-orchestration` Use Cases #1–#3, which is **left fully intact** — it remains Lab 2 of *Advanced Agent in a Day*, Lab 4 of *Agent in a Day*, and Lab 8 of *Architecture Bootcamp* V2.1. 31 screenshots, renamed from the source lab's generic `image-NN.png` to descriptive `uc<N>-*.png`. Attached to *Architecture Bootcamp - V3* as **Lab 8**; the `instructions-and-descriptions` module now links it.
- **Skills lab gains Use Case #5 — *Leveraging a Skill inside a new-type agent*** (`labs/mcs-skills/README.md`). The *Leveraging Skills* use case moves out of `mcs-orchestration` and into the Skills lab where it belongs: authoring an **Order Resolution Concierge** Skill from blank, attaching the **Order Management** and **Warehouse** custom MCP servers plus a customer-facing knowledge source, and running a seven-prompt demonstration that shows the New Orchestrator loading the Skill and chaining MCP tools, knowledge, and weather — including a policy-grounded refusal and a won't-guess clarifying question. It builds on the Sales Account Assistant from Use Case #3 of the new `mcs-instructions` lab, which the section states as a prerequisite. 14 further screenshots.
- **Skills lab (`mcs-skills`) authored — Bootcamp V3 Lab 9 placeholder replaced with full content (`labs/mcs-skills/README.md` + `_labs/mcs-skills.md`).** *Deep Dive: Skills* is a level-300 / 30-minute hands-on lab built around a single authored Skill — an `rfp-response` bundle (`SKILL.md`, `references/`, `assets/`, `scripts/`) that drafts proposals for a fictional vendor — run across four surfaces to show that one Skill is authored once and reused everywhere. **Use Case #1** builds an **RFP Response Agent** in Copilot Studio, attaches the Work IQ tool and the skill `.zip`, inspects the uploaded bundle, publishes, and watches the orchestrator load the skill *unprompted* from its description alone. **Use Case #2** builds a modern **workflow** — Office 365 Outlook trigger → **Classify** → **Agent** → **Draft an email message** — establishing that a workflow cannot call a Skill directly but reaches one through an agent, and pairing the workflow's deterministic half with the agent's non-deterministic half. **Use Case #3** installs the same skill packaged as a **plugin** in **Copilot Cowork** and runs a second solicitation through it. **Use Case #4** is a screenshot-only demonstration of the identical skill in **Claude Code** and the **GitHub Copilot app** — no hands-on, since coding agents are not part of the lab environment. The lab's throughline is that the Skill behaves consistently everywhere while the **surface** decides what can be collected: chat attaches files, the workflow can only carry text because the Agent node returns strings, Cowork hands back an Output folder, and a coding agent writes to the filesystem. 33 walkthrough screenshots under `labs/mcs-skills/images/`. Authored by driving the live product end-to-end, then re-run from the published instructions in a wiped tenant. Attached to *Architecture Bootcamp - V3* as **Lab 9**; the `agent-skills` **module** page (the slide deck) remains a placeholder for a follow-up.
- **15 module entities for V3** (`_modules/`): a dedicated `m365-copilot` entity for Module 2 plus 14 scaffolded entities — `agents-workflows-making-them-real`, `cowork`, `harnesses-and-component-models`, `copilot-harness`, `standard-harness`, `github-copilot-harness`, `creation-github-harness`, `consumption-management`, `knowledge-and-tools-deep-dive`, `instructions-and-descriptions`, `agent-skills`, `coding-agents`, `alm-and-analytics`, `governance-and-agent-365`. The scaffolded entities carry `placeholder: true` and a note naming the source material they will be assembled from, following the existing `workflows` placeholder convention. V3 reuses two existing entities unchanged — `workflows` (M9) and `multi-agent` (M14). Lab 5 does not exist yet and is carried as a `session` row so the timeline stays complete and correctly timed; each names the seed material and converts to a `type: lab` row as the lab lands.
- **V3 slide decks are now in-repo source** (`presentations/bootcamp-latest/`, Git LFS — 17 decks, ~481 MB). Sixteen of V3's 17 modules now link to a deck; only M10 *Consumption Management* is net-new and has none yet. The agenda and module pages render a **Slides** / **Download Slides** button only where a deck is linked, matching how `presentations/bootcamp/` backs the V2.1 event. Fourteen of the 15 V3 module entities carry `slides:` in front matter; the two reused entities (`workflows`, `multi-agent`) get their V3 deck via a per-row `slides:` override in `bootcamp-latest.yml`, so their other events keep pointing at the original decks.
- **`slides_base_url` is now configurable** (`_config.yml`), replacing the URL that was hardcoded in three places across `_layouts/event.html` and `_layouts/module.html`. The default is unchanged. `_config.local.yml` sets it to `""`, which links decks relative to the site so a **local review build serves the real files out of the working tree** — previously every Slides button on a local build pointed at `github.com/microsoft/mcs-labs/raw/main/` and 404'd for any deck not yet merged. `serve-local.sh` runs the site in Docker on Ruby 3.3 (matching CI) with that override applied.
- **`description:` is now overridable per module row on an event agenda**, joining the existing `title:`, `duration:` and `slides:` overrides. This lets an event reuse a module entity whose own description does not fit that event's framing.
- **`lab: false` on a module row** suppresses that module's companion lab from an event's hero stats. Used by V3's Module 14, which reuses the `multi-agent` module but drops the `mcs-multi-agent` lab.

### Changed
- **Lab skills now cover prompt wraps and download links.** The shared writing rules, `lab-create`, `lab-update`, `lab-review` (including its rubric), `lab-runthrough` and `docs/NEW_LAB_CHECKLIST.md` now say not to hard-wrap copyable prompts mid-sentence (`scripts/prompt-wrap.test.js` checks mission prompts) and to link files learners download or upload to the file itself (GitHub `/raw/` URL), not a `/blob/` preview page. These capture the fixes from #605 and #608. No lab content changes.
- **Lab-maintenance guidance reconciled across all four skills.** Shared authoring rules, review criteria and creation templates now agree on creator order, trailing optional extensions, prepared-account setup, learner-only instructions, contextual cleanup and step-relevant images. Run-through and PR templates distinguish reused evidence, expected boundary refusals and provisioning blockers, honor browser/scope constraints, and keep runner duties out of learner pages. New `scripts/lab-skills.test.js` checks scaffold parity, pinned mission identity, prompt order, setup disclosures and handoff contracts. No lab, module, presentation or runtime-helper changes.
- **Guided lab site copies now start with `mission-`.** The 11 `lab_format: missions` labs moved from `_labs/<slug>.md` to `_labs/mission-<slug>.md`, so guided and classic labs are easy to tell apart in the folder. Each file pins `slug` and `permalink` in front matter, so URLs, `labs/<slug>/` README folders, modules, agendas and the content feed keep the unprefixed slug. `scripts/lab-files.js` resolves either name for the scripts and tests, and the date plugin follows the renamed file. The audit (`copy-duplicate`, `fm-invalid`) and the feed build reject an unpinned `mission-` file or a lab with both copies, and `npm test` checks that exactly the guided labs carry the prefix. See `docs/NEW_LAB_CHECKLIST.md`.
- **Event and workshop visibility.** The deprecated Architecture Bootcamp and both Agent Buildathon events are unlisted, as are all internal workshops except Deep dive in modern agents. External Agent Academy cards remain visible. The homepage and Workshops index now exclude unlisted workshops; direct URLs remain public.
- **Agent Academy cards refreshed.** Recruit and Operative now describe their standard and Microsoft Copilot harness paths and use the Academy short links; Commander links to the third rank. New Special Ops and Cowork Collective cards link to standalone missions outside the rank progression.
- **Zava Sales Cowork lab: help open, a PDF download, current product names and the CRM up front** (`_labs/cowork-zava-sales.md` + `labs/cowork-zava-sales/README.md`). Click-by-click help now starts open on every step. The page states that checkmarks, quiz answers and the "I could delegate…" note are kept only in this browser's local storage, and the finish offers **Download my lab PDF**: it downloads a light, paginated PDF directly in the browser without opening the print dialog, with the learner's note, a dated progress line and every step with help and sources expanded. PDF pages are images rather than selectable/searchable text. A self-hosted PDF library is loaded only when requested; the note is never uploaded. Without JavaScript the button stays hidden. "Notice this" callouts in missions labs now render at reading size in the lab font instead of the theme's forced 0.75em. The lab follows the 2026 taxonomy (**Microsoft Copilot** replaces Copilot Home and Microsoft 365 Copilot) and asks learners to open [Zava Sales Hub](https://aka.ms/ZavaSalesHub), the scenario's CRM, in another tab. `scripts/lab-audit-terms.json` now flags Microsoft 365 Copilot, Microsoft 365 Copilot Chat and GitHub Copilot harness (license SKU names excepted), and the lab skills, templates and `docs/NEW_LAB_CHECKLIST.md` carry these conventions for future labs.
- **Zava Sales Dataverse setup screenshot now shows the connection URL.** Both theme variants show the real **Connect Microsoft Dataverse** dialog with `https://zavasalesdemo.crm.dynamics.com/` entered, replacing the connected-state view. Both lab copies and the screenshot caption match the URL-entry step.
- **Zava Sales Cowork lab: theme-matched screenshots, no prompt download, stronger progress markers** (`_labs/cowork-zava-sales.md` + `labs/cowork-zava-sales/README.md`). All nine product UI screenshots were recaptured from the training tenant as light/dark pairs, including the connected Dataverse plugin and the original task's approved CRM actions. The latter is explicitly labeled as an after-approval view; no additional CRM writes are needed for the capture. A step `screenshot` may now declare `src_dark`; the mission page shows the capture that matches the site theme, and the hidden variant is never downloaded. Dark, high contrast and no-JavaScript rendering use the dark capture. The readable copies use `<picture>`, so GitHub follows the reader's theme. Only the theme-neutral slide crop stays single, including its eager hero use. The *Download prompts* and *Take my prompts with me* buttons are removed because prompts are copied in place. Completed missions now show a solid success-coloured check marker that remains visible in Windows high contrast. The feed producer and consumer now rewrite every `srcset` candidate, and both variants are packaged in `images`. Tests cover complete product UI pairing, the rewrite, a round trip through both scripts, file presence and declared WebP dimensions. See `docs/NEW_LAB_CHECKLIST.md`.
- **Architecture Bootcamp V3 — Day 2 module timings rebalanced.** *Creation — GitHub harness (from UX, from Chat)* (Module 8) drops **45 → 30 minutes** and *Workflows* (Module 9) rises **30 → 45**. The two changes cancel, so Day 2 still totals **525 minutes**, content still closes at **16:45** and the social hour still ends at 17:45. Only two rows move — the afternoon coffee break (14:30 → 14:15) and M9's start (14:45 → 14:30); **Lab 6 onward is unchanged**. `_modules/creation-github-harness.md` is V3-only and its own `duration:` follows to 30. `_modules/workflows.md` is **not** touched — it is shared with *Advanced Agent in a Day*, which inherits its 30-minute value, so V3's 45 is a row-level override. Days 1 and 3 are untouched.
- **Architecture Bootcamp V3 Module 8 deck replaced with the authored version** (`presentations/bootcamp-latest/M08. Creation GitHub Harness from UX and from Chat.pptx`, Git LFS). The copy in the repo was an early **4-slide, 424 KB** cut that predated the rest of the V3 deck set — it was the one deck the Aug re-sync left alone, because at that point it was byte-identical to the maintainers' working folder. The authored deck is **9 slides, 38 MB**, of which **36.6 MB is a single embedded MP4** walking the two creation paths end to end. Filename is unchanged, so `_modules/creation-github-harness.md` and every `slides:` link keep resolving with no edit.
- **Copilot Harness — Agent Builder lab refreshed for the current declarative-agent experience.** Updated both lab copies and screenshots for the current Microsoft 365 Copilot UI; moved advanced capabilities to Knowledge settings; added default response-mode guidance for Auto, Quick response, and Think deeper; expanded data analysis with in-chat charts and generated workbooks; and added an extra-credit SharePoint List workflow with direct, cross-source, and three-source validation prompts. The learning summaries now cover instructions versus grounding, citations, non-deterministic outputs, artifact validation, current product limits, and the boundary between declarative agents and other harnesses.
- **Architecture Bootcamp V3 — Day 3 lab timings rebalanced.** *Deep Dive: Knowledge & Tools* (Lab 7) drops **60 → 30 minutes**; *Deep Dive: Instructions & Descriptions* (Lab 8) and *Deep Dive: Skills* (Lab 9) each rise **30 → 45 minutes**. The three changes cancel, so Day 3 still runs **480 minutes with 120 minutes hands-on and still ends at 17:00** — but every row between Lab 7 and Lab 9 moved earlier, and lunch then moved back one slot to sit after Lab 8 rather than before it — **Day 3 lunch now runs 12:00–13:00** (it was 11:45), and Module 12 leads straight into its own Lab 8. Days 1 and 2 are untouched. Each lab's front matter, *Lab Details* table and per-use-case effort budget were brought into line with its new slot: Lab 7 trims the MCP Server use case 20 → 15 so its two core use cases sum to 30 (Custom Prompts and CUA remain Extra Credit, as restructured in #47); Lab 8 trims UC3 *New Orchestrator* 30 → 15; Lab 9 trims UC5 *Skill inside a new-type agent* 30 → 15. `_data/agendas/bootcamp-latest.yml` gained a convention note stating that a row's `duration:` is the slot and that a lab's declared duration and core use-case sum must both match it. `_labs/mcs-tools.md` also had a stale `duration: 60` in front matter that disagreed with its own 35-minute Lab Details table; both now read 30.
- **Every V3 lab's use-case estimates now reconcile with its agenda slot.** Three labs were out of line and have been rebased. *Cowork hands-on* (Lab 2) held 25 minutes of exercises in a 45-minute slot — raised to 10/20/15 across its three use cases, weighting the increase toward the two involving multi-surface agent execution. *Copilot harness — Agent Builder* (Lab 3) declared **45 minutes against a 30-minute slot** while its content ran 20 — the declared duration now reads 30 and its two use cases rise to 15 each. *Workflows* (Lab 6) summed to 70 in a 60-minute slot because Use Case #5, titled "(Bonus)" throughout the lab, was still counted as core; it is now marked `EC`, which lands core on 60 **with no estimate changed**. All eight authored labs now satisfy slot = declared duration = core use-case sum.
- **V3 slide decks re-synced from the maintainers' working folder** (`presentations/bootcamp-latest/`, Git LFS). Fifteen decks updated to their current authored versions, including the **net-new M10 deck — *Copilot Credit Consumption Management*** — which closes the last gap in the V3 deck set: **all 17 modules now link to a deck**. `_modules/consumption-management.md` gains the `slides:` link. M02 and M08 were already byte-identical and were left alone.

### Fixed
- **`tools/run.ps1` now starts on Windows.** The script failed before launching Jekyll: `-Host` (`-H`) and `-Help` (`-h`) declared the same alias because PowerShell aliases are case-insensitive (`The alias "h" is declared multiple times`), and a parameter named `$Host` also collides with PowerShell's read-only `$Host` variable. The parameter is now `-HostName` (still `-H`), the `-h` alias is dropped (use `-Help`), and Jekyll's exit code is passed through.
- **Six `mcs-github-harness` screenshots are cropped to their subject; the eight conversation captures remain full-viewport.** All 14 walkthrough images were 1263 px full-viewport captures including the left navigation, page header and unrelated chrome, which left the actual subject a small region in the middle. The six that frame a bounded piece of UI are re-captured tight: the component rail (400 px), the SharePoint and skill dialogs (801 and 881 px), and the two agent-designer views (1216 px). Cropping the eight conversation captures was attempted and **reverted** — an element screenshot of a response taller than the viewport comes back broken inside the chat pane's virtualized scroll container, with the unpainted region blank, the sticky toolbar composited into the middle of the frame, edges clipped mid-word, and the substantive part of the answer missing entirely. Doing those properly needs a re-run against a live environment with a viewport tall enough to paint each response in one pass, and remains outstanding.
- **`mcs-github-harness` no longer quotes the reasoning trace verbatim or fixes the retry count.** A cold run of the finished lab reproduced every documented *outcome* but not the exact wording: Use Case #3 quoted *"I should split the date range into two 90-day windows instead of one long span"* and stated the tool is called *"twice"* (the re-run split differently and called it four times), and Use Case #4 quoted the line that opens the skill trace. Trace prose is model-generated and varies per run, so the lab now describes the decision and leaves the deterministic parts — the `range_too_large` payload, `Loading skill: fnol-intake` — quoted. Use Case #3's wind-speed **TIP** was rewritten for the same reason: it directed learners to *look for* a third telemetry series that the re-run did not pull, and now frames the confound check as one of the behaviours the loop may produce, which is the point it was making anyway.
- **`mcs-github-harness` Use Case #1 warns that the Memory toggle can be missing after the first save.** On a freshly created agent the component rail renders **Memory** before saving, drops it entirely on the first save, and restores it on refresh — exactly the window in which the lab tells the learner to switch it on. The step now carries a NOTE. The MSN Weather **WARNING** in Use Case #4 was also softened: the Ambee action it warns about did not sort above the MSN Weather one when searching the term the lab specifies, so the warning now says ordering is unstable rather than asserting a fixed result order.
- **Standard Harness lab use-case sequencing is now consistent** (`labs/standard-harness-component-model/README.md` + `_labs/standard-harness-component-model.md`). Corrected completion banners for Use Cases 2-5 and both extra-credit sections, repaired stale cross-references, normalized ordered-list numbering, and aligned the Tools use-case effort with the 45-minute lab schedule.
- **Architecture Bootcamp V3 module pages no longer display scaffold placeholder content.** Removed the placeholder flags and body copy from Modules 1, 3-13, and 15-17; linked the scheduled companion labs directly from Modules 3, 5, 6, 9, and 11-13. Modules without a scheduled lab now remain clean frontmatter-only pages, while Module 14's event-level `lab: false` behavior remains unchanged.
- **Architecture Bootcamp V3 Module 2 now opens the correct M365 Copilot module.** Added a dedicated `m365-copilot` module entity, linked it to the existing `m365-copilot-frontier-agents` lab and final M02 deck, and updated the V3 agenda and lab metadata. The shared `agent-builder` module remains unchanged for other events.
- **`mcs-tools` was missing from every event agenda.** `_labs/mcs-tools.md` had four stray leading spaces before its opening `---`, so Jekyll never parsed the front matter and `site.labs | where: "slug", "mcs-tools"` matched nothing. The lab row was silently skipped by the agenda renderer — the *Architecture Bootcamp* event listed **10 labs instead of 11** and Lab 7 (Tools) was absent from its timeline, with `~13.8h` of content reported instead of `~14.8h`. Stripping the indent restores the row and the stats. Introduced in #486.
- **Module pages silently dropped their markdown body.** `_layouts/module.html` defines a `.mod-content` rule in its `<style>` block but never emitted the wrapper, so the body of every module file was discarded — including the placeholder note on `_modules/workflows.md`. The layout now renders the body in a `.mod-content` wrapper when one is present, and emits nothing for the 35 modules that are header-card only.

- **Workflows module deck now available for download** (`presentations/bootcamp/10. Workflows_CB.pptx`, Git LFS). Added the slide deck for the `workflows` module (Module 4 of *Advanced Agent in a Day*) and wired it into `_modules/workflows.md` via a `slides:` front-matter path, so the module page renders a **Download Slides** button. The module's placeholder note was updated to point at the now-available deck; the hands-on lab remains scaffolded for a follow-up.
- Added a `Lab Doc Sync` pull-request check (`scripts/check-lab-sync.js` + `.github/workflows/lab-doc-sync.yml`) that fails when `labs/<slug>/README.md` changes without the rendered `_labs/<slug>.md` — the file the site actually builds from. Prevents lab content updates from silently not appearing on the live portal.
- The portal can now render from the consumed feed (feed-as-source-of-truth). `scripts/consume-feed.js` reads `_data/feed_subscriptions.yml` (self by default, optional external instances, `exclude` filters), merges (own wins), and materializes collection docs into a git-ignored `.feed-build/` that Jekyll renders via `_config.feed.yml` (`collections_dir`). Own content round-trips identically (verified gate); committed sources and the lab auditor are untouched.
- **Content syndication feed (Phase 1, producer).** Build-time `scripts/build-feed.js` emits config-driven JSON feeds (`feed/<name>.json` + `feed/index.json`) of modules/events/workshops/labs with raw markdown, metadata, and absolute image URLs. Configured via `_data/feeds.yml`.
- Content feed now publishes a scalable layout (schema 1.1): a lightweight per-feed `manifest.json` (no markdown) plus deduplicated per-item documents at `feed/items/<collection>/<slug>.json`, so consumers sync incrementally. The full inline `feed/<name>.json` bundle remains (toggle per feed via `bundle:` in `_data/feeds.yml`).
- **Workflows lab (`mcs-workflows`) authored — placeholder replaced with full content (`labs/mcs-workflows/README.md` + `_labs/mcs-workflows.md`).** Lab 3 of *Advanced Agent in a Day* is now a complete, level-300 / 45-minute hands-on lab: **Use Case #1 — Automate Task Time-Blocking with a Workflow and an Inline Agent**. Learners build the **To Do Time Block** Workflow with a **Microsoft To-Do (Business)** connector trigger (*When a new to-do in a specific folder is created*) feeding a **non-deterministic inline agent** (agent node, Claude Sonnet 4.6) whose instructions reference the trigger's **Title** via the `/` dynamic-content token. The agent is equipped with the **Work IQ Calendar** MCP tool, the **Update to-do** action, and **web search**, and is constrained to book within 8:00 AM–5:00 PM working hours. The lab covers publishing (required before the trigger is live), triggering via a real task, monitoring the run in the **Activity** view, inspecting the **Agent** node's run details, and verifying the enriched to-do and the calendar time-block in Outlook. Includes 12 walkthrough screenshots under `labs/mcs-workflows/images/`. Authored by driving the live product end-to-end. The `workflows` **module** page (`_modules/workflows.md`, the slide deck) remains a placeholder for a follow-up.
- **New "Advanced Agent in a Day" (300-level) workshop (`_workshops/advanced-agent-in-a-day.md` + `_data/agendas/advanced-agent-in-a-day.yml`).** Full-day, hands-on 300-level workshop for builders who already know the Copilot Studio basics. Based on the *Advanced Agent in a Day (300)* outline. Agenda: Welcome + Introductions, then five module slots interleaved with three labs — Module 1 *Copilot Studio Core Concepts Overview* (`copilot-studio-core-concepts-overview`, level 200, no lab), Module 2 *Tools* (`tools-overview`) → Lab 1 *Tools* (`mcs-tools`), Module 3 *Orchestration & Dynamic Chaining* (`orchestration`) → Lab 2 *Orchestration* (`mcs-orchestration`), Module 4 *Workflows* (placeholder) → Lab 3 *Workflows* (`mcs-workflows`, placeholder), and Module 5 *Copilot Studio Skills* (`copilot-studio-plugin`), with coffee and lunch breaks (09:00–16:15). Existing modules and labs are reused by slug; only the net-new Workflows content is scaffolded. Optional take-home labs (`mcs-multi-agent`, `mcs-governance`, `component-collections`, `mcs-alm`) are noted in the workshop description. Listed on `/workshops/` at `order: 5`, immediately after *Agent in a Day*.
- **Module 1 — *Copilot Studio Core Concepts Overview* (`_modules/copilot-studio-core-concepts-overview.md`).** A level-200 instructor-led overview of the **components of Copilot Studio, covering both the classic authoring model and the new generative orchestration** — agents, topics, knowledge sources, tools, variables, and channels. Ships with its own deck `presentations/advanced-agent-in-a-day/02. Copilot Studio Core Concepts_AIAD.pptx` (Git LFS). No associated lab. Replaces the earlier *Core Concepts & Multi-Agent* placeholder.
- **Placeholder entities for net-new content (to be connected later).** `_modules/workflows.md` (Module 4 — frames **Workflows as the next generation of autonomous agents**: inline agent connections plus scheduled & event-driven triggers), and the `mcs-workflows` lab (`labs/mcs-workflows/README.md` + `_labs/mcs-workflows.md`, the Module 4 companion). Each carries a clear placeholder note; slide deck and full lab steps will be linked in a follow-up.
- **Orchestration lab — new Use Case #4: *Leveraging Skills* (`_labs/mcs-orchestration.md`).** Extends the Use Case #3 *Sales Account Assistant* (new-type agent) into a focused order-resolution agent to demonstrate **Skills**. Adds: a second, customer-facing knowledge source (`Contoso-Customer-Care-Policies.pdf` from the SharePoint **Customer** folder, alongside the UC#3 internal HR policy); the **Order Management MCP** and **Warehouse MCP** custom connectors (from the [Enhanced Task Completion](https://github.com/microsoft/new-copilot-studio-tech-guide/tree/main/sample/archive) sample) attached as tools; an **order-resolution-concierge** Skill authored via **Add skill → Create from blank** (Name / Description / Instructions, no YAML front matter); and shorter, Skill-aware agent instructions that draw an internal-vs-customer policy line. Includes a temporary-workaround callout for creating the MCP connections via a throwaway **classic** agent (the new-type agent's inline connection step can't mint them yet in preview), an MCP-filter + Enter search tip, and a 7-prompt Demonstration (account fan-out, Skill-loaded bundle dilemma, restock, size/color exchange, weather→delivery-risk cross-domain synthesis, a policy-grounded return *refusal* citing the 30-day window §1.1, and a won't-guess clarifying question) with copy-paste prompts and a reset-the-conversation-between-personas note. 17 new `images/uc4-*.png` screenshots. TOC, Use Cases Covered, Summary of Targets, Core Concepts (new **Skill** row), and Summary of Learnings updated; lab stays 60 minutes / level 300.
- **New "Agent in a Day" workshop (`_workshops/agent-in-a-day.md` + `_data/agendas/agent-in-a-day.yml`).** Full-day, hands-on workshop composed entirely from existing module and lab entities — no new lab content. Agenda: Welcome + Kickoff, Intro to Hands-On Labs, then four module→lab pairs — Module 1 / Lab 1 *M365 Agent Builder* (`agent-builder` → `agent-builder-m365`), Module 2 / Lab 2 *Core Concepts Part 1 → Creation, Topics, Knowledge, and Tools* (`core-concepts-part1` → `core-concepts-agent-knowledge-tools`), Module 3 / Lab 3 *Core Concepts Part 2 → Variables, Agents, and Channels* (`core-concepts-part2` → `core-concepts-variables-agents-channels`), and Module 4 / Lab 4 *Orchestration & Dynamic Chaining → Orchestration with Copilot Studio* (`orchestration` → `mcs-orchestration`), with coffee and lunch breaks. Module slide decks resolve automatically from each module's own `slides:` front matter. Listed on `/workshops/` at `order: 4`, immediately after *MCS in a Day*.
- **Module pages now participate in event navigation.** When a module page is reached from an event/workshop agenda (via `?event=`, or a sticky in-session context), it shows the same in-event chrome labs already had: the blue **event rail** (event name, "Module X of N", Prev/Next across the event's modules, and an expandable agenda popover) plus an event-aware **breadcrumb** that points back to the originating agenda instead of "All Modules". The previously lab-only event-nav engine (`_includes/event-nav/script.html`) was generalized to be item-type aware (lab *or* module), driven by a new `type` field on the page context; `_layouts/module.html` now includes the rail, nav-pair, and script. Standalone module pages (no event context) are unchanged.
- **Backlog Tracker at `/tracker/`.** New static page surfacing GitHub issues across 5 categories (Bugs, New Labs, Content Updates, Portal Enhancements, Bootcamp Features). Two tabs: **Insights** (default — KPI tiles, donut by category, opened-vs-closed trend line with date/count axes, per-category aging breakdown with stacked bucket bars + named oldest issues, top-15 oldest open issues table) and **Board** (Kanban with Triage / Backlog / In Progress / Done columns, filter chips per category, smart "+ New item" button that picks the right GitHub issue template based on the active filter). 100% public — any deeper interaction (assignees, comments, history) deep-links to the corresponding GitHub issue. **Data is fetched live from the public GitHub Issues REST API in the browser on each page load** (no scheduled workflow, no committed snapshot in the hot path) — the page shapes raw issues client-side into the five categories and lifecycle states. A manual **Refresh** button re-fetches on demand; tab switches / filter clicks / time-range changes do NOT re-fetch (they re-render from the already-loaded dataset). Time-range selector (7d / 14d / 30d / 60d / 90d) drives the Closed KPI, trend chart x-axis, and Done column window. If the live API call fails (network, 5xx, or anonymous-rate-limited at 60/hr/IP), the page falls back to a committed seed JSON at `assets/data/issues.json` and surfaces the degraded state in the header ("⚠ Cached snapshot · N min old (live API unavailable)"). Linked from the home-page footer only — not site-wide nav. Inherits `layout: single` so masthead, footer, and theme switcher are consistent with the rest of the site. Lab Assistant + "Request an account" CTA are suppressed on this page. Module split: `tracker.md` (page shell), `assets/css/tracker.css`, `assets/js/tracker/{data,insights,board,main}.js`, `_data/tracker.yml` (repo config + stale threshold), `scripts/build-tracker-data.js` (standalone Node script for occasionally regenerating the seed JSON, with Node 20 built-in test runner unit tests).
- **`Bootcamp Feature` issue template.** New `.github/ISSUE_TEMPLATE/bootcamp_feature.yml` for bootcamp process, tooling, and management work — auto-applies `type: bootcamp-feature` and `status: triage` so new submissions land in a reviewable state.
- **Labels: `type: bootcamp-feature`, `status: triage`, `status: backlog`, `status: in-progress`.** Support the Backlog Tracker's Triage → Backlog → In Progress → Done lifecycle.

### Changed
- **V3 agenda: M8 is presentation-only and Lab 6 is dropped.** *Creation — GitHub harness (from UX, from Chat)* now runs **45 minutes** instead of 30; its 30-minute placeholder lab was removed and 15 of those minutes went to the module, which demonstrates both creation paths live rather than handing off. The remaining 15 minutes shortened Day 2 — everything after M8 moved 15 minutes earlier.
- **V3 agenda: new M10 *Consumption Management* closes Day 2** (`_modules/consumption-management.md`). A net-new 30-minute, presentation-only module on the credit and message model, licensing paths, capacity planning, and where to watch spend once agents are live. It carries `placeholder: true` and has no deck yet. Day 2 teaching now ends **16:45**, with the networking hour running to 17:45.
- **V3 modules renumbered M10–M16 → M11–M17** to make room for *Consumption Management* in agenda order. The seven decks in `presentations/bootcamp-latest/` were renamed to match (`M10. Deep Dive - Knowledge and Tools.pptx` → `M11. …`, through `M16. Governance …` → `M17. …`), along with every `slides:` path, agenda `label:`, and the take-home `link` rows that name their parent module.
- **V3 labs resequenced to run 1–9 with no gaps.** Dropping Lab 6 left a hole in the numbering; the labs after it moved down one, so the former Labs 7–10 are now **Labs 6–9**. Labs 1–5 are unchanged. Updated across `_data/agendas/bootcamp-latest.yml`, `_events/bootcamp-latest.md`, and the three module bodies that name their companion lab.
- **Copilot Studio Core Concepts Overview deck refreshed to the latest version** (`presentations/advanced-agent-in-a-day/02. Copilot Studio Core Concepts_AIAD.pptx`, Git LFS). Updated the slide deck backing the `copilot-studio-core-concepts-overview` module (used by the *Advanced Agent in a Day* workshop). Filename and module `slides:` path are unchanged, so no references needed updating.
- **Orchestration & Dynamic Chaining deck refreshed to the latest version** (`presentations/bootcamp/09. Orchestration and Dynamic Chaining Concepts_CB.pptx`, Git LFS). Updated the slide deck backing the shared `orchestration` module — used by both the *Advanced Agent in a Day* workshop and the *Architecture Bootcamp*. Filename and module `slides:` path are unchanged, so no references needed updating.
- **Agenda rows now show a Level pill consistently on modules *and* labs.** In `_layouts/event.html`, `type: module` agenda rows previously rendered only a duration pill, while lab rows rendered both a Level and a duration pill — so on every event/workshop agenda the level looked sporadic (present on labs, absent on modules). Module rows now render a `Level {{ mod.difficulty }}` pill alongside duration, matching lab rows. Applies to all agendas (Advanced Agent in a Day, Bootcamp, MCS in a Day, Agent in a Day). All `_modules/*.md` already carry a numeric `difficulty`, so every module row now shows its level.
- **Tools module (`tools-overview`) promoted to level 300** (was 200), aligning it with its already-300 companion lab (`mcs-tools`). Affects every agenda that uses the module — the new *Advanced Agent in a Day* workshop and the *Architecture Bootcamp*.
- **Copilot Studio Plugin / Skills module (`copilot-studio-plugin`) promoted to level 300** (was 200). Affects every agenda that uses the module — the new *Advanced Agent in a Day* workshop and the *Architecture Bootcamp*.
- **Orchestration & Dynamic Chaining deck updated** (`presentations/bootcamp/09. Orchestration and Dynamic Chaining Concepts_CB.pptx`, Git LFS). New version of the slide deck backing the shared `orchestration` module — used by both the new *Advanced Agent in a Day* workshop and the *Architecture Bootcamp*. Module `slides:` path is unchanged.
- **CI: GitHub Actions bumped off the deprecated Node 20 runtime (#395).** All first-party actions across `build-and-deploy.yml`, `a11y.yml`, and `lighthouse.yml` now run on Node 24: `actions/checkout@v5`, `actions/setup-node@v5`, `actions/configure-pages@v5`, `actions/upload-pages-artifact@v5`, and `actions/deploy-pages@v5`. Clears the "Node.js 20 actions are deprecated" annotation ahead of GitHub forcing Node 24 on 2026-06-16 and removing Node 20 from runners on 2026-09-16. The deprecation concerns the **action** runtimes only; the pa11y-ci / Lighthouse browser test tools deliberately keep running on Node `20` (`setup-node`'s `node-version`), because pa11y-ci's bundled Puppeteer 9 cannot launch Chromium on Node 24 — the tool's Node is independent of the action's own runtime. Standard usage only — no action inputs changed.
- **Agenda module rows now render as accented cards.** On every event/workshop agenda, `type: module` rows are styled like lab rows (boxed card, prominent title, hover) but with a distinct **purple** left accent rail (`--color-journey-purple`) versus the lab rows' blue rail — surfacing that modules are clickable links to their module page and visually separating modules from labs in the timeline. Previously module rows reused the plain, unboxed `--session` styling. New `.ws-agenda-row--module` rules in `_layouts/event.html`; the module `<li>` now carries `ws-agenda-row--module`.
- **Issue template rename: "Redesign feedback" → "Portal Enhancements".** The air-theme redesign is now just "the site," so the template covering site-wide bugs/suggestions has been renamed and broadened. File renamed `.github/ISSUE_TEMPLATE/redesign-feedback.yml` → `portal_enhancement.yml`; label `redesign` → `portal-enhancement`. The "Which page?" dropdown now includes `Backlog tracker (/tracker/)`.
- **Label rename: `feedback` → `discussion`.** Distinguishes open-ended threads from the existing `question` label (which implies a specific answer is wanted).

### Fixed
- **Orchestration: Account Quick Find column names + "Connected agents" toggle location (#405).** In `_labs/mcs-orchestration.md`, Use Case #1's "Ensure indexes are in place" step listed `Address1: Postal Code` / `Address1: City`, which don't match the live Dataverse column display names — corrected to `Address 1: ZIP/Postal Code` and `Address 1: City`. Also clarified the "Test and Publish" step: the **Let other agents connect to and use this one** toggle lives in the **Connected agents** *section of the Generative AI settings page*, not the separate **Connected Agents** item in the Settings left navigation (which manages inputs/outputs), with a note so learners don't land on the wrong page.
- **Core Concepts Part 2: variables-during-testing step, topic name, and a low-value test prompt (#404).** In `_labs/core-concepts-variables-agents-channels.md` and `labs/core-concepts-variables-agents-channels/README.md`: (1) "Observe Variables During Testing" now tells learners to turn **off** *Show activity map when testing* from the test panel's **…** menu before opening **Variables** (the variables view is otherwise hidden behind the activity map), with a new screenshot `images/variables-show-activity-map-toggle.png`; (2) corrected the topic name **Join Copilot Mailing List → Join Copilot Studio Mailing List**; (3) replaced the rote "What does the A stand for in CARE?" child-agent test prompt with an applied one ("Use the CARE framework to improve this weak prompt…") that actually exercises the agent's grounded guidance.
- **Core Concepts Part 1: licensing guide updated to the June 2026 edition (#403).** The prerequisites note and the Use Case #2 download step in `_labs/core-concepts-agent-knowledge-tools.md` and `labs/core-concepts-agent-knowledge-tools/README.md` pointed at the **April 2026** Copilot Studio Licensing Guide on the old `…/en-us/microsoft-365/…` CDN path. Both now link the **June 2026 (PUB)** edition at the current `…/en-us/bizapps/…Licensing-Guide-June-2026-PUB.pdf` path (verified live, `application/pdf`), so learners ground the agent in the latest licensing content.

### Added
- **New Orchestration with Copilot Studio lab (`_labs/mcs-orchestration.md`).** 60-minute, level-300 lab structured around three Use Cases: (1) verify the prebuilt Account Data Lookup connected agent is configured for the environment, (2) walk through where Instructions and Descriptions live across the agent (parent / child agent / tool / input) and run six demonstration prompts that surface the planner's behavior in the activity tracker, (3) build a new Sales Account Assistant, enable Enhanced Task Completion, attach Weather + Work IQ Mail + Microsoft Dataverse MCP Server tools and a `company_policies_sample.pdf` knowledge file, and run seven test prompts that exercise the Reasoning Loop (multi-tool reasoning, dynamic chaining, code-execution via Bash, train-of-thought inspection). Lab cross-references UC #1 with the Multi-Agent lab's verification UC via reciprocal skip callouts. Registered in `_events/bootcamp.md` (Lab 8) and `_data/lab-config.yml` (`bootcamp_lab_orders` key 8) and listed in the main `README.md` labs table.
- **Module 9 deck — *Lab: Orchestration* intro slide bullets rewritten** to match the lab's *What You Will Learn*: Instructions/Descriptions priority order, Activity Tracker / Get rationale as a debugger trace, Enhanced Task Completion's Reasoning Loop, and choosing between standard orchestration and ETC. Replaced the older "Compose a parent agent / Configure dynamic chaining / Verify orchestration behavior" bullets that pre-dated the V2.1 content scope. Slide 27 of `presentations/bootcamp/09. Orchestration and Dynamic Chaining Concepts_CB.pptx`.
- **`assets/js/copy-trim.js`** — wraps `navigator.clipboard.writeText` to strip trailing newlines before the OS clipboard write, fixing inadvertent Enter / form-submit when participants paste fenced-block content into chat composers. Loaded from `_includes/footer/custom.html`.

### Changed
- **Multi-Agent lab UC #3 split into UC #3 + UC #4.** UC #3 now covers verification only (Dataverse Search, table indexes, publish the Account Data Lookup Agent) and UC #4 covers wiring the connected agent into the parent. The verification half is the same content as the Orchestration lab's UC #1; both labs carry reciprocal *"skip this if you completed it in the other lab"* callouts so V2.1 attendees who run the bootcamp in agenda order don't repeat the setup.
- **Bootcamp Day 2 agenda — Tools before Orchestration.** Module 8 = *Tools* and Module 9 = *Orchestration and Dynamic Chaining Concepts* (was Module 8 = Orchestration, Module 9 = Tools). PPTX files renamed via `git mv` (`08. Orchestration… → 09.`; `09. Copilot Studio Tools… → 08.`). Lab labels and slug mappings flipped to match across `_data/agendas/bootcamp.yml`, `_events/bootcamp.md`, `_data/lab-config.yml`, and `_labs/{mcs-tools,mcs-orchestration}.md` (`bootcamp_order`). Body cross-references in the Orchestration lab updated from *Module 8* to *Module 9* (three occurrences).
- **Orchestration lab promoted to level 300 and 60 minutes** (was 200 / 45). UC effort reallocated to 10 / 20 / 30 minutes across the three Use Cases. Day 2 15:30 coffee break removed so Lab 8 (Orchestration) gets the full hour from 15:30 to 16:30; Networking & Happy Hour still starts at 16:30.
- **Multi-Agent UC #2 "Set the X to:" lines standardized.** US version was bold (`**US Product Information Agent**`); UK was inline code; both now use fenced ` ```text ``` ` blocks so the values render with a Copy button consistent with the rest of the lab. Removed a stray trailing backtick on line 362 (UK instructions block) that would have copied with the literal value.

### Fixed
- **`core-concepts-variables-agents-channels` UC#1 — clarify the lab runs in the new experience.** With Copilot Studio's **New experience** on by default, added a note that this lab continues with the **Copilot Studio Assistant** classic agent from the previous lab and that classic agents reopen with their full Overview/Knowledge/Tools/Agents/Topics/Channels canvas under the new experience — so Variables, child agents, and channel deployment are all done in the new UX (no need to switch back to the previous experience here).
- **`core-concepts-agent-knowledge-tools` UC#1 — reworked the creation flow to demonstrate moving between Copilot Studio's two experiences, with authentic screenshots.** Copilot Studio's default-on **New experience** replaces the Home "What would you like to build?" describe textbox with **Agent / Workflow** cards. Rather than framing this as a blocker, UC#1 now presents switching as a skill: a NOTE explains Copilot Studio has two experiences you can move between at will, then the learner turns the **New experience** toggle **off** (the **Switch back to the previous experience?** dialog — reason optional, just select **Switch back**) to reach the describe-driven creation, enters the agent description, waits for provisioning, names the agent **Copilot Studio Assistant**, and **Saves** it — and then switches **back to the new experience** (via the **Try now** banner or the toggle) to do all remaining authoring (knowledge, tools, topics). Creating in the previous experience yields a **classic agent that retains Topics** (used in UC#4) plus auto-generated instructions, and the round trip is framed as the intended workflow rather than a workaround. Adds six screenshots — new-experience Home (Agent/Workflow cards), the switch-back dialog, the previous-experience describe Home, the description being entered, the provisioned agent, and the **Try now** banner that returns you to the new experience — under a new `labs/core-concepts-agent-knowledge-tools/images/` folder (the lab previously had no images).
- **`mcs-orchestration` UC#3 revamped to "New Orchestrator – Agentic Reasoning Loop" (New experience).** Under Copilot Studio's default-on **New experience**, UC#3 no longer builds a *classic* agent with the experimental **Enhanced Task Completion** toggle. It now builds a **new-type agent** (whose native orchestrator **is** the Agentic Reasoning Loop that ETC previewed) via the **New Agent** button, attaches the gifting-policy knowledge (SharePoint / Work IQ) plus the **Weather** (Maker auth) and **Microsoft Dataverse MCP Server** tools, and runs the weather / Texas-accounts / **gift-recommendation-within-policy** prompt set against the **Preview** pane's inline train of thought. The section is renamed and reframed throughout the lab (TOC, overview, concepts table, summary), the per-tool **Maker vs User authentication** step is called out (Weather must be Maker or it returns a "Connection Required" card). The email-draft step and the Work IQ Mail tool were dropped (Work IQ Mail Preview is not reliably working), so the use case now culminates in the multi-tool gift recommendation that stays within the gifting policy. Adds authentic `new-orch-*` screenshots; the classic/ETC UC#3 screenshots (image-44…image-60) are no longer referenced.
- **`mcs-orchestration` UC#3 — new-UX procedural detail filled in from a live run.** Documents the exact New-experience mechanics validated end-to-end against a fresh workshop user: a tool is configured by **clicking its name** in the right-rail Tools list (no separate settings button — the name opens Details / Inputs / Outputs); the Weather tool's **Units** input is switched from **AI** to a bound **Value** variable via the picker's **+ Add variable** → chevron (the lab uses **`I`** / Imperial, with a note that users may choose **`C`** / Celsius for their preference); the Dataverse MCP **connection** is reused when one already exists from an earlier lab, and on **Review capabilities** you keep the default selection and **Confirm** (the lab only ever exercises `read_query` and `search`); and the train-of-thought **inspection** step is reworded so it's clear **any** trace step is expandable — the `read_query` SQL shown is just one example. UC#3 is also reordered so the **tools** are attached **before** the **knowledge** source, and the tools intro's stale "three tools" is corrected to "two" (Work IQ Mail having been dropped); and a placeholder `new-orch-03b` image reference (no file behind it) is removed from the Units step.
- **Module rows no longer render blank in the in-lab agenda popover.** The event-nav manifest (`_includes/event-nav/manifest.html`) only emitted `item.title` for non-lab schedule rows, so any `type: module` row whose agenda omitted an explicit title (i.e. relied on the module entity's own title) appeared as a time with no label in the rail's expandable agenda. The manifest now resolves module rows against the `_modules` collection — emitting the module's `title`, `slug`, `url`, and `duration` — mirroring how lab rows are enriched, so the full agenda renders and module rows are clickable.
- **Table CSS in `assets/css/main.scss` — three site-wide rendering bugs.** (1) Header `th` horizontal padding now uses `1.25em` to compensate for `font-size: 0.8em` so cells line up with `tbody td` (was 11.264px header / 14.08px body — now both 14.08px). (2) Row separators switched from `var(--color-bg-elevated)` to `var(--color-divider)` for better dark-theme contrast (the elevated tone was nearly invisible against the dark page bg). (3) Tables now declare `display: table; width: 100%` to override the upstream minimal-mistakes `display: block` so cells stretch to fill the content column instead of shrinking to the longest line and visually stopping short of the heading rule.

### Fixed
- **Inline `code` is now readable in Dark / High-Contrast themes site-wide.** Minimal-mistakes' `_page.scss` hardcodes `.page__content :not(pre) > code { background: $code-background-color }` (≈ #fafafa) at SCSS compile time, so inline-code pills stayed near-white in non-light themes — most visibly the `US` / `UK` chips on the Multi-Agent lab UC#2 rendered as invisible white boxes in Dark mode. Added a same-specificity override in `assets/css/main.scss` that routes both background and text through `--color-bg-elevated` and `--color-fg-strong` (plus a subtle border) so the pills stay legible across Light, Dark, and HC.
- **Site-wide ordered-list numbering — only headings reset numbering.** Across 22 lab files (361 line edits) flush-left or under-indented (0–2 space) images, blockquotes (incl. `> [!IMPORTANT]`/`[!TIP]`/`[!NOTE]`), code fences, and bullet lists between two `1.` ordered-list items in the same heading scope were re-indented to 4 spaces so they nest under the preceding step. Kramdown auto-numbering now flows continuously within each `####` section. Notable: Multi-Agent UC#3 (Ensure indexes are in place) had a missing period on `1 In the left menu...`, multiple flush-left images, and a section-leading IMPORTANT block at 4-space indent (rendered as a code block) — all corrected.

### Added
- **GitHub-flavored alert callouts (`> [!IMPORTANT]` / `[!TIP]` / `[!NOTE]` / `[!WARNING]` / `[!CAUTION]`) now render as styled callouts site-wide.** Kramdown leaves these as plain blockquotes with the literal `[!TYPE]` marker text, which had been showing as raw text inside an unstyled blockquote across every lab. New `assets/js/github-alerts.js` (loaded from `_includes/footer/custom.html`) walks `.page__content blockquote`s on page load, strips the marker, tags the element with `github-alert github-alert--<variant>`, and inserts a `.github-alert__header` label. Matching CSS in `main.scss` paints each variant with its own accent (Note = brand blue, Tip = success green, Important = purple, Warning = amber, Caution = red), routes through theme tokens for Light / Dark / HC compatibility, and bumps accent intensity in Dark mode for legibility on `--color-bg-elevated`.

### Changed
- **Lab-intro slide overviews + timer alignment across all lab decks.** Every lab-intro slide now carries a 3-bullet "what you'll learn" overview text box at a uniform position (L=2.84", T=4.39", W=8.80", Segoe UI 24pt, auto-fit, gold-standard from Agent Builder Lab 1), and the timer chip group (Timer label + duration text + background) sits in the same top-right anchor (`Timer` at L=10.20"/T=0.45", duration at L=9.44"/T=1.01"). Durations match each lab's actual length per `_data/lab-config.yml` — fixed Labs 3, 6, 9, 11 which previously displayed the wrong minute count. The Orchestration deck (Module 8) and Multi-Agent deck (Module 13) gained brand-new `Lab: …` intro slides inserted before their existing recap slides; both reuse the layout of an adjacent slide so they blend with the deck. Applied to bootcamp decks 01, 02-04, 06, 07, 08, 09, 11, 13, 14 and the duplicates in mcs-in-a-day (01, 02-04).
- **Bootcamp Host Deck — V2.1 schedule + cleanup.** Day 1 / Day 2 / Day 3 agenda tables (slides 6, 7, 8) rewritten to match `_data/agendas/bootcamp.yml`, replacing the stale schedule that still referenced Module 12 SDK and the old "Azure Integration" slot for Module 15. Six duplicate / outdated schedule slides removed (slides 21, 24, 36, 39, 42, 43), shrinking the deck from 43 to 37 slides. Theme, master and template untouched — only table cell content updated.
- **MCS-in-a-day Host Deck — single-day agenda.** Slide 6 retitled "Day 1 Agenda" → "Agenda" since this is a one-day event, and the eight schedule slides irrelevant for a single-day flow removed (Day 2, Day 3, plus six duplicates). Deck shrank from 43 to 35 slides; the kept agenda's table content already matched `_data/agendas/mcs-in-a-day.yml` so cells were left as-is.
- **Module 8 Orchestration — Enhanced Task Completion section recolor.** The cyan/teal accent palette in slides 20–28 (the new *Enhanced Task Completion* section) was remapped to the bootcamp brand pink/blue: `#4CCBED` → `#C83FB2` (vivid pink) and `#0B556A` → `#0078D4` (Microsoft blue), matching the recolor rules used on the Module 15 deck. Slides 1–19 and 29–30 untouched. Card fills, body grays, yellow/purple/orange accents, and the template/master are all preserved.
- **Per-event presentation folders.** Decks now live under `presentations/<event_id>/` instead of a single flat `presentations/` directory. Each event folder is self-contained — decks shared between events are duplicated in each so the agendas can list the same deck at different slot numbers without collisions. The Host Deck is shared across `bootcamp/` and `mcs-in-a-day/` and is renamed from the bootcamp-specific *"00. Host Deck - Copilot Studio Architecture Bootcamp.pptx"* to a generic *"00. Host Deck.pptx"*. All `slides:` paths in `_data/agendas/bootcamp.yml` and `_data/agendas/mcs-in-a-day.yml` were updated to point into the new subfolders. The slides URL-rewrite block in `_layouts/event.html` is path-prefix-agnostic so it picks up the nested structure unchanged. Resolves the V2.1 collision where bootcamp's *15. Skills for Copilot Studio* and mcs-in-a-day's *15. Licensing* both lived as `15.`-prefixed siblings in the flat folder.
- **Archived decks no longer in any agenda.** `12. SDK_CB.pptx` (dropped from the V2.1 bootcamp agenda — Module 12 is no longer a session) moved to `presentations/archived/SDK_CB.pptx`. Archived decks lose their leading order numbers since they no longer correspond to an agenda slot.

### Fixed
- Bootcamp Day 2 evening event title corrected: *Networking HH* → *Networking and Happy Hour* in `_data/agendas/bootcamp.yml` so the rendered agenda no longer abbreviates the social-hour label.

### Added
- **Lab Assistant discoverability boost.** The right-edge pull tag now paints in the brand accent color (was muted gray on white) and pulses once per session on first appearance — a one-time visual cue that fades away after the user has seen the assistant. A speech-bubble nudge balloon also fades in next to the tag on the first visit per browser session, introducing what the assistant can help with: *"Hi! I can help you get your account, find labs, or troubleshoot setup."* The nudge is dismissable via × or by clicking its body (which also opens the chat); clicking the tag itself dismisses the nudge too, since the user has now found the assistant. Both the pulse and the nudge gate on `sessionStorage['mcs-labs.assistant-pulse.v1']` and `['mcs-labs.assistant-nudge.v1']` so returning visitors aren't nagged. The pull tag is now reachable on phones too — the previous `@media (max-width: 480px) { .wc-tag { display: none; } }` rule has been dropped.
- **"Request account" CTAs.** A small accent-colored pill in the masthead and a distinct success-green button in the home hero (next to *Browse all events* / *Browse all labs*), each opens the chat panel via `data-wc-account-cta` so users on the home or any page can reach the assistant directly when they're trying to get a Microsoft 365 account. The masthead pill is hidden below 480 px to keep the nav compact; the hero button goes full-width on mobile.
- **Back-to-top button on lab pages.** A floating accent-colored button at the bottom-right of the viewport appears once the user has scrolled past 400 px and smooth-scrolls to the top on click. Hides while the chat panel is open so it doesn't fight the panel for the bottom-right corner. Sized at 44×44 on desktop, bumped to 48×48 with 16 px inset on mobile (≤ 640 px) for a comfortable tap target. Lab layout only.
- **Design tokens for success-color text and hover.** New `--color-on-success` and `--color-success-hover` tokens in `_tokens.scss` across all four palettes (Light / Dark / HC / system) so success-themed surfaces (currently the hero "Request an account" button) follow the active theme instead of hardcoding white-on-dark-green.
- **Event-aware navigation.** Labs opened from an event page now show an in-lab rail below the header with the event name, `Lab X of Y` position, Previous / Next lab buttons, and an expandable agenda popover. A matching pair of Previous / Next cards renders at the bottom of the lab. Breadcrumbs override to `Home / Events / <Event> / <Lab>` when an event context is active. Event context sticks via `sessionStorage['mcs-labs.event-context.v1']` so the user keeps in-event navigation even when they click internal links that don't carry `?event=`.
- **Event agenda data model (`_data/agendas/<event_id>.yml`).** Each event can now declare a full schedule with labs, sessions, breaks, and external links. The event detail page renders this as a timeline; non-lab items (welcome, Q&A, lunch, etc.) display inline. Events without an agenda file fall back to the existing `labs:` array — no migration required.
- **Slides download chips on session rows.** Session entries in an agenda can declare `slides:` pointing to a file in `/presentations/`; the event timeline renders a small accent-tint "Slides" chip below the session title that downloads the deck when tapped. Wired to all Bootcamp + MCS in a Day modules.
- Homepage "Browse all labs →" link replacing the Learning paths grid.

- Accessibility settings menu in the masthead: theme switcher (Light, Dark, High contrast, Match system) and 3-step text size (A−, A, A+). Preferences persist in `localStorage` under `mcs-labs.prefs.v1`. A pre-paint inline script applies the stored theme before CSS loads, preventing any flash of wrong theme on reload.
- Dark-mode Rouge syntax highlighting (Monokai-like palette) and high-contrast code blocks under `[data-theme="hc"]`.
- Design-token layer (`assets/css/_tokens.scss`): all site colors now resolve through CSS custom properties with Light, Dark, and High contrast palettes plus a `System` option that follows `prefers-color-scheme`.
- Global `prefers-reduced-motion` block that neutralizes panel slide, typing-dot pulse, and send-button transitions for motion-sensitive users.
- Continuous a11y coverage on pull requests: `pa11y-ci` at WCAG 2.1 AA (`.github/workflows/a11y.yml`, `.pa11yci.json`) and Lighthouse CI requiring an accessibility score ≥ 95 (`.github/workflows/lighthouse.yml`, `lighthouserc.json`).

### Changed
- **Event-rail repainted with the brand accent + theme-aware text.** The in-lab event navigation rail (event name, *Lab X of Y* pill, Prev / Next / agenda buttons) now uses `var(--color-accent)` as the background and `var(--color-accent-on)` for every text and tint, so it recolors automatically under Light / Dark / HC. Translucent surfaces (hover background, position pill, expanded-agenda toggle) use `color-mix(in srgb, var(--color-accent-on) X%, transparent)` so they stay tinted relative to the foreground. Bolder labels (font-weight 700) and `stroke-width: 2.5` on chevrons for legibility against the lighter dark-theme accent. Disabled buttons (e.g. *Prev* on Lab 1) drop saturation but keep the hue via `color-mix` instead of blanket `opacity: 0.4`, so they read as part of the same surface.
- **Event navigation is now sticky.** The × button that exited the event context has been removed (CSS `display: none`; the JS handler reference stays intact). Once a learner enters via `?event=`, the rail and breadcrumb stay through the lab path until the session ends or they navigate away from event-linked pages.
- **Masthead stays full-width when the Lab Assistant is open.** Previously the body's `padding-right: 480px` (applied at ≥ 1024 px when the panel is open) also squeezed the masthead, triggering the greedy-nav to collapse links into the *More* overflow menu. The masthead now gets a compensating `margin-right: -480px` so the nav links stay visible. Page content below still shifts left for the panel as before.
- Lab Assistant chat persists across in-tab page navigation using `sessionStorage` (no cookies). Token, Direct Line conversation, and transcript are preserved; state clears when the tab closes. Open/closed panel state also survives navigation.
- Lab Assistant panel no longer overlaps the site masthead on small screens — panel top now tracks the masthead's live height.
- Lab Assistant now shifts main content instead of overlaying it at viewports ≥ 1024 px. Below 1024 px the panel continues to overlay; at 1440 px+ both the TOC and the panel stay on-screen. The TOC collapses when the panel is open between 1024–1440 px to keep the content column readable.
- Lab Assistant pull-handle is now a native `<button>`; gains automatic keyboard activation and focus semantics.
- Pinned `minimal-mistakes-jekyll` to `= 4.27.3` to protect the new `_includes/masthead.html` shadow from silent upstream drift.

### Fixed
- **Duplicate title + description block hidden at the top of every lab.** Lab markdown files repeat `# <Title>` and the description right after the front matter — between two `---` rules — which produces a leading `<hr><h1><p><hr>` quartet inside `.page__content`. The colorful `.lab-header` above already renders `page.title` + `page.description`, so this prefix was duplicate content. A `:has()`-based CSS rule in `_layouts/lab.html` hides the four elements when the pattern matches; labs that don't follow the convention are untouched. Markdown content is unchanged.
- **Inline "## Table of Contents" section hidden in labs.** The right-sidebar *On this page* nav already provides the same navigation, so the inline TOC was duplicate scaffolding. Hidden via CSS targeting `h2#table-of-contents` plus the list and trailing `<hr>`. The corresponding *Table of Contents* entry in the sidebar nav is also hidden via `.toc__menu li:has(> a[href="#table-of-contents"])` so the auto-built sidebar doesn't surface it either.
- Cross-lab prerequisite links across `_labs/*.md` were rendered as `../<slug>/README.md`, which 404s on the deployed Jekyll site (`labs/*/README.md` is excluded from the build per `_config.yml`). Replaced with Jekyll-canonical `{% link _labs/<slug>.md %}` form so they resolve to the live lab page URL. Touched `_labs/agent-builder-sharepoint.md`, `_labs/core-concepts-analytics-evaluations.md` (two links), and `_labs/core-concepts-variables-agents-channels.md` (#274).
- `core-concepts-analytics-evaluations` lab: standardized terminology to **"test method"** to match the *Edit test case* panel in the current Copilot Studio UI. Renamed the Core Concepts entry from *Evaluation Methods* → *Test Methods* with a note that older docs use the prior name. Updated five inline references (Summary of Targets, Use Cases table, UC#2 sub-table, *General Quality* description in UC#3 results, *Choose Test Methods Wisely* and *Test Methods Matter* lessons-learned bullets). Left the *Evaluation Test Sets* concept and headings unchanged — those still match Copilot Studio's "evaluation" / "evaluations" labels (#174).
- `agent-builder-m365` lab Use Case #3 *Deep analysis with the Researcher agent*: corrected the Researcher panel location from *"right-side panel"* to *"left-side panel"* (line 567); converted hardcoded list markers (`2.`, `3.`, `4.`, `5.`, `6.`, `7.`, `8.`) to Markdown's auto-numbered `1.` so each sub-section's list renders cleanly instead of restarting awkwardly across `####` headings (#238); added a NOTE under Prompt 1 warning learners that Researcher may ask a follow-up about report length and that replying `go ahead` accepts the default (#236); added a step under Prompt 2 calling out the **Convert to** menu (Infographic / HTML / YAML / C# / etc.) so learners discover that capability.
- `autonomous-account-news` lab UC#4: renamed the global variables from `searchResults` and `relevantNewsForOpportunities` (which collided with same-named topic input variables and tripped Copilot Studio's *"variable name already exists"* validation) to `globalSearchResults` and `globalRelevantNewsForOpportunities`. Updated the YAML snippets and all later `Global.*` references throughout the lab. Tightened the *"select Formula, then type Topic.Formula"* set-variable wording (which implied a non-existent `Topic.Formula` variable) to *"click the **fx** (formula) option and enter `Topic.<name>`."* — and added a TIP explaining the global/topic same-name validation rule (#216, #217).
- `agent-builder-m365` lab Use Case #1: removed the *"If the proposed agent has a name other than Copilot Teacher…"* conditional. Beginners had no way to check the proposed name yet (the Configure tab where the name is visible isn't introduced until later in the lab), so the conditional was unanswerable. Step is now unconditional — applying the prompt is harmless if the proposed name was already correct (#284).
- `agent-builder-m365` lab Use Case #1: split the dual-URL knowledge-source prompt (*"Use … and … as knowledge sources"*) into two sequential single-URL prompts. Agent Builder was observed to register only one of the URLs when both appeared in a single prompt; splitting them is reliable per the reporter (#283).
- `core-concepts-variables-agents-channels` lab UC3: the Channels page entry was renamed from *"Teams and Microsoft 365 Copilot"* to **"Microsoft 365 and Microsoft Teams"**, and the *"Turn on Teams" / "Enable"* control was replaced with a *"Make agent available in Microsoft 365 Copilot"* checkbox. Updated the Channels page reference, replaced the obsolete activation step with the checkbox action, and inserted the previously-missing step to re-select the channel after the in-panel publish so the activation flow makes sense (#285).
- `core-concepts-analytics-evaluations` lab: prerequisites previously claimed *"even test conversations count for analytics data"* — they don't. Rewrote the prereq to require a **published** agent used through a **deployed channel**, and added a NOTE clarifying that test-canvas conversations may not populate analytics so learners can prep their data before Use Case #1 (#287).
- `core-concepts-analytics-evaluations` lab: Use Case #2 *Manually Create Test Cases from Test Canvas* — removed the obsolete *"Select New evaluation"* and *"In More ways to start, select Use your test chat conversation"* steps that no longer match the current UI (Copilot Studio now jumps straight from **Evaluate** to the new test-set view). Renumbered the surviving "Change the test set name" step from a leftover hardcoded `21.` to a continuous `1.` so the rendered list flows cleanly. Added a NOTE explaining the UI change for learners following older instructions (#286).
- `mcs-tools` lab: replaced four occurrences of *"Turn off / disable **Use general knowledge**"* with *"Turn off / disable **Allow ungrounded responses**"* to match the renamed Copilot Studio toggle. Updated surrounding NOTE / "Lessons learned" lines to use the new toggle name; left a brief historical reference to the prior label in one NOTE so existing learners can match what they remember (#288).
- `mcs-governance` lab: Yellow Zone (Part 2) and Red Zone agent-creation flows previously told learners to "double-check that the correct **Solution** is selected" before any Solution had been created in the `Bootcamp Yellow` / `Bootcamp Red` environments — Solutions are environment-scoped, so the Green Zone Solution was not available. Mirrored the Green Zone pattern by inserting a **Create a Solution** sub-section in each zone (using the same `<username>` naming convention) and rewording the agent-creation step to "select the Solution you just created" (#289).
- Lab Assistant greeting-card "topic starter" tiles (Product / Pricing / How-To) were unreadable in Dark and High-contrast themes — Adaptive Card SDK baked a near-white inline `background-color` on the tile while the site's `.ac-textBlock` override forced the label to white, producing white text on white. Repaint the tile with `--color-bg-elevated` in Dark / HC / system-dark and invert the bundled monochrome tile icons so they stay visible.
- Restore lab content overwritten by the redesign merge (PR #265). The `_labs/*.md` collection was frozen at 2026-03-06 and missed subsequent content PRs (#215, #224, #225, #234, #242, #244, #245, #248, #249, #250, #251, #252, #253, #254, #255, #256, #257, #258). Rewrote every lab body from the authoritative `labs/*/README.md` source.
- Re-apply PR #246 orphan-lab removal: delete `public-website-agent` and `ask-me-anything-30-mins` (lab files and navigation entries) that returned after the redesign merge.
- Secondary-gray text tokens (TOC titles, timestamps, placeholders, hints) darkened to pass WCAG 2.1 AA contrast; previously several fell between 1.8:1 and 3.3:1.
- Visible keyboard focus ring on the Lab Assistant send input; previously `outline: none !important` stripped it with no fallback.
- Lab Assistant decorative SVG icons now carry `aria-hidden="true" focusable="false"` so screen readers skip them.
- Lab Assistant send input is now associated with a `<label>` (`Message Lab Assistant`) — placeholder alone was not sufficient for assistive tech.
- Lab Assistant panel announces with `role="dialog"` + `aria-labelledby` and exposes `aria-expanded` on its trigger; previously announced as a generic complementary region with no expanded state.

## 3.2.0 - 2026-03-20

### Added
- Presentation decks added to presentations folder (#227)
- Presentations folder structure (#205)

## 3.1.0 - 2026-02-26

### Added
- Optional Work tab experience steps to agent-builder-m365 lab (#190)
- Bug Bash guide for reporting lab issues (#151)
- Report Issue button to site navigation (#152)
- mcs-governance lab, mcs-in-a-day-v2 event (#149, #150)
- Required solution files for labs (#145)
- New ALM consolidated lab combining setup-for-success and pipelines (#143)
- Copilot Studio Tools lab (#142)
- Dataverse MCP Connector lab (#140)
- New Component Collections lab (#139)
- Dataverse search steps (#137)
- Copilot Studio bootcamp labs (#129)

### Changed
- Use README as source of truth for lab durations (#161)
- Update BUG-BASH.md portal link to point to bootcamp event page (#160)
- Refine instructions for Copilot Studio agent creation (#157)
- Updates from testing (#155, #156)
- Update component collection name and contents in Component Collections lab (#147)
- Update root README with all labs (#146)
- Update core-concepts-variables-agents-channels from testing (#144)
- Update multi-agent lab copy (#128)
- Update licensing guide and file size (#130)
- Refactor core concepts into three focused labs (#131)

### Fixed
- Fix note callout formatting in governance lab (#199)
- Revise prompt for visual sales chart in README (#169)
- Refine summary of prompt in README (#170)
- Update governance lab agent URLs and fix Dockerfile multi-arch support (#197)
- Add missing mcs-governance lab to README table (#154)
- Fix mcs-ALM 404 by renaming folder to lowercase mcs-alm (#153)
- Fix grammar and spelling throughout multi-agent lab (#138)
- Restore multi-agent indexing (#136)

## 3.0.0 - 2026-01-28

### Added
- New multi-agent lab (#122)
- Human-in-the-loop lab — expense claims with approvals (#118)
- Setup-for-success added to buildathon 1-month journey (#113)
- Workflow concurrency controls (#112)

### Changed
- Update top-level docs for multi-agent lab (#124)
- Multi-agent lab: Remove indexing instructions (#123)
- Update bootcamp docs (#119)
- Update AI builder labs (#111)

### Fixed
- Add .gitignore for data config (#121)
- Fix typo in lab instructions (#120)
- Add tip to Ask Me Anything lab (#116)
- Fix minor typos (#110)

## Unreleased

### Added
- Simplified single-source configuration format (ADR-012)
  - Labs now defined once in `labs:` section with all properties (title, difficulty, duration, section, order, journeys, events)
  - Adding a new lab requires ONE entry instead of 3-6
  - Automatic conversion layer maintains backward compatibility with Jekyll templates
- Enhanced configuration audit in Check-LabConfigs.ps1
  - Duplicate lab ID detection
  - Journey card vs left navigation count validation
  - Multi-line YAML array parsing support
- Agent Academy external lab integration
  - Links to microsoft/agent-academy Recruit Level curriculum
  - 13-lesson curriculum covering agents, LLMs, and deployment
- YAML export function in Generate-Labs.ps1
  - Serializes converted config to `_data/` for Jekyll templates
  - Handles PowerShell hashtables, arrays, and List types

### Changed
- **Rebranded "Copilot Studio Lite" to "Agent Builder in Microsoft 365"**
  - Renamed lab folder `copilot-studio-lite` → `agent-builder-m365`
  - Updated all lab titles, descriptions, and references across the codebase
  - Updated Microsoft docs links to new URL slugs
- Generate-Labs.ps1 now calls Check-LabConfigs.ps1 directly instead of embedding audit logic
- Order numbering scheme updated to 100-699 range (all 3-digit)
- NEW_LAB_CHECKLIST.md simplified to reflect single-entry workflow

### Fixed
- Duplicate lab counting in card vs nav validation (reset currentLab after section exit)
- List type serialization in YAML export (handles System.Collections.Generic.List)
- External lab order not being applied (was always 999, now reads from config)

## 2.6.0 - 2025-11-19

### Added
- Events dropdown navigation system for improved scalability (#89)
  - Replaced flat event links with collapsible dropdown in header
  - Added support for 5 events: Bootcamp, Azure AI Workshop, MCS in a Day, Agent Build-A-Thon (1 day), Agent Build-A-Thon (1 month)
  - Implemented JavaScript toggle behavior (click, outside click, ESC key)
  - Added ARIA attributes for accessibility
- Two new Build-A-Thon event pages (#89)
  - Agent Build-A-Thon (1 day) with 2 labs
  - Agent Build-A-Thon (1 month) with 8 labs including autonomous AI agents
- Event context banner system (#89)
  - Dynamic banner shows current event context when viewing labs with `?event=` parameter
  - Left navigation title changes to "Event Navigation" in event context
- Comprehensive CHANGELOG.md documenting project history from June 2025 to present (#90)

### Changed
- Improved button styling across all theme variants (#89)
  - Added `--text-on-accent` CSS variable to Rich and Minimal themes
  - Fixed text contrast issues in all 4 theme combinations

### Fixed
- Button text contrast issues across all 4 theme variants (#89)
- Duplicate emoji display in event context banner (#89)

## 2.5.0 - 2025-10-27

### Added
- Guild Hall Custom MCP lab with Windows curl syntax (#54, #78, #81, #86)
- PR merge verification step in workflow documentation (#76)

### Changed
- Updated BYOM lab to focus on Chit Chat Generator with grok-3-mini (#80)
- Switched Azure AI Workshop lab order - Data Fabric Agent now Lab 4, Guild Hall MCP now Lab 5 (#79)
- Enhanced Dataverse MCP connector lab content (#77)

### Fixed
- TOC regex capturing all content after horizontal rules (#85)
- TOC anchors with emoji headings preserving leading dashes (#84)
- Minor formatting and clarification improvements (#83)
- Broken image references and Azure region updates (#82)
- Standardized lab resource placeholders in contract-alerts-azure-ai (#87)

## 2.4.0 - 2025-10-26

### Added
- MCS in a Day event page with unified event system (#67)
- Automated lab configuration auditing system (#74)
- Copilot Studio Lite progressive learning lab (#63)

### Changed
- Enhanced BYOM lab with screenshots and improved instructions (#75)

### Fixed
- Consistent header layout between rich and minimal themes (#75)
- Correct image filename reference in dataverse-mcp-connector lab (#75)

## 2.3.0 - 2025-10-25

### Added
- Bring Your Own Model (BYOM) lab (#65)
- Contract Alerts Azure AI lab with Azure setup reference and accessibility improvements (#64)
- Automated H2-only TOC generation with truncation bug fix (#66)

## 2.2.0 - 2025-10-24

### Added
- Data Fabric Agent lab with CSS improvements (#55)

### Fixed
- Removed duplicate script block causing redundant function definitions (#56)
- Escaped pipes in markdown link text to prevent table parsing (#59)
- Added missing HTML comment opening tag in default layout (#60)
- Updated callout wording in dataverse-mcp-connector lab (#61)

## 2.1.0 - 2025-10-23

### Added
- Guild Hall MCP lab (#54)

## 2.0.0 - 2025-10-17

### Added
- Markdown detection feature and improved fenced code block formatting (#52)

### Changed
- Complete apostrophe spacing resolution with Kramdown configuration (#50)

### Fixed
- Apostrophe spacing issues in HTML rendering (#48)

## 1.9.0 - 2025-10-16

### Added
- Comprehensive bootcamp navigation system with section filtering (#45)

### Changed
- Enhanced lab instructions for Lab 4 and other bootcamp labs (#46, #47, #49)

## 1.8.0 - 2025-10-15

### Added
- Scroll-to-top button on lab pages (#42)
- Web portal link to README for better user experience (#43)

### Changed
- Complete theme system overhaul with major infrastructure cleanup (#41)

### Fixed
- Hide lab numbers from both lab cards and left navigation (#44)

## 1.7.0 - 2025-10-13

### Fixed
- Major navigation fixes and UX improvements for lab browser (#39)

## 1.6.0 - 2025-10-06

### Added
- Comprehensive documentation pipeline for GitHub Pages enhancement (#37)

### Fixed
- Markdown formatting issues in autonomous-account-news lab (#38)

## 1.5.0 - 2025-10-03

### Changed
- Revised Dataverse connector configuration (#36)
- Updated autonomous lab instructions (#34, #35)
- Revised topic addition steps in README (#33)

## 1.4.0 - 2025-10-02

### Added
- 30-minute version of Ask Me Anything lab (#33)

### Changed
- Updated labs to add tips and place Teams chat as extra challenge (#32)

## 1.3.0 - 2025-10-01

### Changed
- Revised Nova AI setup and interaction instructions (#28)
- Clarified connector names and commit message examples (#27)
- Updated agent configuration and file handling instructions (#26, #25)

### Fixed
- Fixed URLs and improved step instructions (#29)

## 1.2.0 - 2025-09-29

### Changed
- Updated CUA lab to use hosted browser instead of hosted machine (#24)
- Renamed "Agent Builder" to "Copilot Studio Lite" (#23)

## 1.1.0 - 2025-09-22

### Changed
- Modified Excel knowledge to file upload in contract alerts lab (#22)
- August retrospective updates for workshop agent (#21)

## 1.0.0 - 2025-08-18

### Changed
- Replaced poem by city in lab content (#15)

## 0.4.0 - 2025-07-24

### Fixed
- Documentation updates and README improvements (#13, #14)

## 0.3.0 - 2025-07-15

### Added
- Autonomous agents with CUA lab (#12)
- MCP Qualify Lead lab (#11)

## 0.2.0 - 2025-06-30

### Added
- Standard Orchestration lab (#9)

## 0.1.0 - 2025-06-20

### Added
- MBR prep SharePoint agent lab (#7)
- Account news autonomous agent lab (#4)

### Fixed
- Blockquote formatting (#5)

### Security
- Added Microsoft SECURITY.MD (#2)

## 0.0.1 - 2025-06-11

### Added
- Initial repository setup with Microsoft mandatory files
- Agent Builder Web lab
- Ask Me Anything lab
- Setup for Success lab
- Lab template for contributors
- Journey-based navigation (Quick Start, Business User, Developer, Autonomous AI)
- Multi-theme system (Rich/Minimal × Light/Dark)
- Automated PDF generation from markdown
- Docker-based development environment
- PowerShell automation scripts for lab generation
- README with project overview and setup instructions
- LICENSE file
