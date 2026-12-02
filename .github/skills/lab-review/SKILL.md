---
name: lab-review
description: Review an MCS Labs hands-on lab (classic README/_labs format or the guided exercise format) for broken anchors and images, README and site copies drifting apart, invalid front matter, durations that disagree with Lab Details or event agendas, retired product names, out-of-date product claims, and wordy or hard-to-follow instructions. Produces a prioritized report with file and line evidence and proposed fixes. Use when asked to review, audit, check, QA, lint or health-check a lab, an event's labs, all labs, or a lab PR, or to find what needs updating after a product change. Read-only; hand fixes to lab-update and live testing to lab-runthrough.
---

# Review a lab

Review is read-only. It ends with a report, not edits. Set the scope and exclusions
first, then use the deterministic checks allowed by that scope and add human judgment.
Apply the shared writing rules to labs and related module text. Follow
[learn from corrections](references/learning-design.md#learn-from-corrections):
flag unclear wording, AI filler and inconsistent learner-facing exercise labels, and include
any missing reusable rule in the handoff to `lab-update`. Remain read-only.

## 1. Pick the scope

| Request | Command |
| --- | --- |
| One or more labs | `npm run audit:labs -- <slug> [<slug> ...]` |
| Labs touched by a branch or PR | `npm run audit:labs -- --changed` (defaults to `origin/main`; pass `--changed=<base>`) |
| Everything | `npm run audit:labs -- --all` (warnings and errors only unless you add `--min-severity info`) |
| An event | Read `_data/agendas/<event_id>.yml` (or the event's `labs:` list), then audit those slugs |

Add `--format markdown` for a report table or `--format json` for further processing.
The exit code is 1 when there are errors (or warnings with `--strict`). A slug can also
be given as a path such as `_labs/<slug>.md` or `_labs/mission-<slug>.md`.

Explicit exclusions override this command table: named slugs still build repository-wide
audit context. For module/presentation-excluded work, use the
[scoped validation guidance](../lab-update/SKILL.md#5-validate) and disclose omitted checks.

## 2. Read the audit

`references/audit-codes.md` explains every code, why it matters and how to fix it.
Do not repeat findings that are expected:

- `anchor-broken` is real even when the link looks right. GitHub keeps U+FE0F in ids, so
  `## 🛠️ Instructions` needs `#️-instructions`.
- `copy-drift` compares the two copies after removing heading emoji, anchor prefixes and
  front matter. Some labs intentionally differ; say so instead of "fixing" them.
- Info findings (`image-orphan`, `image-shared`, `fm-order-duplicate`, `size-words`,
  `agenda-usage`) are context. Mention them only when they affect the request.

## 3. Judge what the script cannot

Work through `references/review-rubric.md`. In particular:

1. **Product truth.** For each product name, UI label, limit, license or preview claim,
   check the current Microsoft Learn page (use the Microsoft Learn MCP tools when
   available, otherwise web search). Quote the source and its date. A label that changed
   is drift; a capability that changed is a content issue for the owner.
2. **Retired terms.** The audit flags names in `scripts/lab-audit-terms.json`. When you
   confirm a new rename, propose adding it there with `since` and a Microsoft `source` URL.
   Historical mentions ("formerly …") are allowed.
3. **Learning design.** Score the lab with `references/learning-design.md`: outcome
   first, action within the first screen, verbs first, one idea per step, prompts
   copyable without mid-sentence wraps, downloads linked to the file rather than a
   preview page, reveal after the experience, checks that target misconceptions. Read the
   first visit to each product as a newcomer with help closed: flag the first place you'd
   have to guess where to go, which control to use, or whether you arrived. Recommend a
   contextual screenshot when it would resolve that specific choice. Apply its
   shared authoring rules too: creator order, trailing optional extensions, prepared-account
   setup, contextual cleanup and relevant images must not depend on which skill ran.
4. **Timing.** Compare `duration`, the Lab Details row, use-case or exercise minutes and
   every agenda slot that lists the lab (`agenda-usage`). A 45-minute lab in a 30-minute
   slot is a delivery risk unless the agenda identifies which exercises fit the session
   and which attendees finish afterward.
5. **Accessibility.** Alt text describes the state shown, not "screenshot". Link text is
   meaningful. No instruction depends on color alone.
6. **Guided labs.** Prompts verbatim across front matter, `_labs` body and README;
   reveals explain *why*; one correct option per check; only trailing extensions optional.
   Omit attendee cleanup chores for organizer-disposed environments; keep necessary
   own-tenant cleanup expandable and runner cleanup in the run log. The main `instruction`
   is independently actionable; `help` is supplementary regardless of renderer default. An action a later
   step depends on, such as attaching a file the next prompt reads, is its own visible step. Verify guidance in
   the supported rendered field, open collapsed help when checking its contents, and
   inspect the actual built page. Nothing in the lab contradicts the layout's
   note that checkmarks, answers and the reflection stay in the browser until the learner
   saves a PDF copy.
   Check prompt occurrences in order, including duplicates, sample inputs and
   expected-output fences. Check that the `mission-` filename has a pinned canonical
   `slug` and `permalink`, without changing the README folder or public URL.
7. **System of record.** When learners check results in a business app (a CRM, for
   example), the prerequisites and Lab Details link it and say what to check there.

Do not run the lab here. When a step needs proof in the product, recommend
`lab-runthrough`, and say which exercise or use case.

## 4. Report

Fill in `templates/review-report.md`. Rules:

- Lead with a one-line verdict: **ready**, **ready with fixes** or **blocked**.
- Every finding has severity, `file:line`, evidence (audit code, quote or source URL) and
  a concrete fix. No vague advice such as "improve clarity".
- Separate **drift** (product changed; fix the lab) from **defects** (the lab was wrong)
  from **suggestions** (better learning design).
- Group fixes into proposed PRs, one coherent change each, so `lab-update` can pick them up.
- Name what you could not verify.
- Separate static review from live-run evidence and identify core/optional coverage.
  Never state that all checks passed if live behavior is untested or unverified.

Save the report outside the repository, or paste it into the conversation or PR. Do not
commit review reports.
