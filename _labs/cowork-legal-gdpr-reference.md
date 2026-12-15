---
title: "Build a GDPR audit reference grid"
description: "Separate a fictional processing-schedule review from an independent official-source GDPR and EDPB reference grid."
module: cowork-activation
order: 408
duration: 45
difficulty: 200
lab_type: local
section: intermediate_labs
journeys: ["business-user"]
unlisted: true
search: false
sitemap: false
---

# Build a GDPR audit reference grid

## Goal

Build a source-verifiable GDPR audit reference grid while keeping legal research separate from a fictional company's processing-schedule review.

## Lab Details

- **Role:** Privacy counsel support analyst.
- **Duration:** 45 minutes estimated, including official-source retrieval and citation checking.
- **Output:** A draft preparation review and an independent reference grid of at most 15 rows.
- **Source adaptation:** The original Word preparation and Juridique France plugin research become two Cowork tasks with a seeded context note and explicit official-source browsing. No installed legal plugin, Word-to-Cowork transfer or live application is assumed.
- **Data boundary:** The contract and wearable pilot are fictional. The pack contains no official legal quotations. The exercise produces research for qualified review, never a compliance verdict or legal advice.

## Prerequisites and files

Use an account with the Microsoft 365 Copilot (add-on) license, Cowork access and the required Cowork usage-based billing enabled. Official-source browsing must be available to complete the reference research. If it cannot retrieve the sources, the honest output is a retrieval-blocked register, not quotations from memory.

Download and extract [the lab files](assets/lab-files.zip). For preparation use `Contract_v4_2026-11-03.docx`, `Contract_v5_2026-11-24.docx`, `Annex_1_Service_Scope.docx`, `Annex_6_Processing_v5.docx`, `Initial_Privacy_Review_Context.md` and `official-source-register.md`. The self-contained pack also includes supporting offer, terms, pricing/service-level annexes and internal playbook. Annex 9 is deliberately missing.

## Demo

### Prepare the fictional processing-schedule review

Open [Microsoft Copilot](https://copilot.cloud.microsoft), then select **Cowork** in the top toggle and start a task. Select **Add attachments** > **Upload images and files**, attach the six preparation inputs named above, and wait for uploads to finish. Send this prompt.

```text
Prepare a review of fictional matter JUR-CTR-2026-041, focusing on Contract_v5_2026-11-24.docx article 12.1 and Annex_6_Processing_v5.docx, with the supplied v4, Annex 1 and Initial_Privacy_Review_Context.md. The context note replaces a prior Word preparation step; verify it rather than treating it as a legal finding.
Before making legal statements, retrieve the adopted official GDPR text, CELEX 32016R0679, at https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng and record the retrieval date. Assess the proposed schedule against Article 28(2), Article 28(3)(a)–(h) and its unlawful-instructions sentence, Article 28(4), Article 32, Article 33(2) and Article 35. Cite precise provisions and short verified quotations; do not quote memory or use a proposal as adopted law.
Consider whether stress/fatigue indicators inferred from heart-rate variability may reveal health information under Article 9, which facts are missing, and whether a DPIA analysis is needed under Article 35. Do not assume a final classification, lawful basis or employee consent. Preserve the unresolved retention conflict: body 10.3 says 90 days, Annex 1 says 24 months and Annex 6 proposes 180 days after exit with indefinite backups. Identify a counsel decision, not an automatic resolution.
Return a draft anchored review register with filename/clause, observed wording, precise official reference, gap/question, proposed review comment, owner and missing evidence. Distinguish the existing genuine v5 revisions from your suggested edits; do not accept them or invent existing reviewer comments. If you can create genuine Word comments/tracked revisions, put proposed edits only in a clearly named separate review copy and identify it; otherwise provide the anchored register and proposed wording without claiming Word markup exists. Keep original files unchanged.
Do not issue a compliance verdict, send, publish, deploy or create real records. If official text cannot be retrieved, mark legal-reference retrieval blocked, do not provide legal conclusions or remembered quotes, and limit preparation to observed wording, contradictions and questions for counsel.
```

Download the preparation register. Check that the actual retention clauses remain separate and unresolved, and that any claimed Word comments or revisions are genuinely present in a separate review copy. Keep this output as context for later human work; do not attach it to the independent research task below.

### Build the independent official-source grid

Start a **new Cowork task**. Attach only `official-source-register.md`; do not attach Caldova contracts, the context note or the preparation output. This keeps the reference stage independent rather than turning it into another company-document analysis.

```text
Build an independent English GDPR audit reference grid with at most 15 rows. Follow official-source-register.md as a retrieval list, not as a legal analysis. Do not analyze, map, score or reach conclusions about Caldova or any company contract at this stage.
Retrieve the adopted official GDPR text (CELEX 32016R0679) from https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng and the EDPB Guidelines 07/2020 final version 2.0 adopted 7 July 2021 from the final English PDF linked at https://www.edpb.europa.eu/documents/guideline/guidelines-072020-on-the-concepts-of-controller-and-processor-in-the-gdpr_en . Do not invoke Juridique France or claim an installed plugin. Use only retrieved official sources and show retrieval dates.
Cover Article 28 mandatory processor-contract clauses: 28(2) authorization and change information; 28(3) processing description/controller rights and obligations; (a) documented instructions including transfers; (b) confidentiality; (c) security; (d) subprocessors; (e) rights assistance; (f) security/breach/DPIA assistance; (g) return/deletion and lawful storage; (h) information, audits/inspections; and the unlawful-instructions sentence. Include 28(4) equivalent subprocessor obligations and initial processor responsibility.
Use guidance to explain general authorization/notice/objection and the limits of contractual audit arrangements without treating guidance as binding law. Include Article 32 security, Article 33(2) processor awareness-based notification, Article 9 possible health information inferred from HRV-derived stress/fatigue, and Article 35 DPIA considerations. Combine related topics to stay at or below 15 rows without losing the subparagraph references. Distinguish a fact-dependent issue from a categorical rule.
For every row provide audit question, binding provision, exact article/subparagraph, separate EDPB paragraph/page where applicable, one short verbatim quote from each source actually relied on, official URL, source type (binding regulation or non-binding guidance), retrieval date, evidence a reviewer would request and interpretation limits. Cite paragraph numbers from the retrieved final PDF, not guesses. Keep quotes short and references exact.
Deliver a downloadable Excel or Markdown reference grid and a compact source register. Do not yet apply the grid to any company document and do not produce a compliance verdict. If a source or passage cannot be retrieved, mark that reference retrieval blocked, leave its quote/interpretation unfilled and explain what must be retrieved; never substitute remembered or fabricated legal text. Keep all outputs local/draft and do not transmit anything.
```

Open the grid and follow one Article 28 reference and one EDPB paragraph to the official text. Check the quotes directly and confirm guidance is not labeled binding regulation. If retrieval is blocked, retain that status instead of treating an incomplete grid as completed legal research.

## Result and value

You have a company-specific preparation record and a separate, reusable research grid with inspectable sources—or an explicit list of blocked references. The separation prevents a draft contract from becoming its own legal authority. The grid supports later counsel review; it does not establish that the fictional pilot, data classification or retention terms comply with law.

## Sources

- [Original Cowork lab scenarios](https://vibehub.microsoft.com/app/elpie-copilotlabs) — Word preparation followed by independent reference research.
- [Get started with Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/get-started).
- [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork).
- [GDPR adopted official text, CELEX 32016R0679](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) — retrieve and verify exact provisions.
- [EDPB Guidelines 07/2020, final version adopted 7 July 2021](https://www.edpb.europa.eu/documents/guideline/guidelines-072020-on-the-concepts-of-controller-and-processor-in-the-gdpr_en) — official publication page linking the final English PDF; guidance, not binding legislation.
