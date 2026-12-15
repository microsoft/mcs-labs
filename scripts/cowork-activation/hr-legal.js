'use strict';

const { unzipSync, zipSync, strFromU8, strToU8 } = require('fflate');

// Each pack is independent. Reuse the contract factory so the three legal
// scenarios compare exactly the same drafts, including the untracked edit.
module.exports = async function build({ word, workbook, pack }) {
  const roles = [
    ['R01', 'Customer adviser', 'Customer operations', 'Lyon', 'On-site', 'Customer listening; CRM; case writing', 48, 3],
    ['R02', 'Senior customer adviser', 'Customer operations', 'Lyon', 'Hybrid', 'Escalations; coaching; CRM', 22, 2],
    ['R03', 'Service team lead', 'Customer operations', 'Lyon', 'Hybrid', 'Scheduling; SBI feedback; service metrics', 8, 1],
    ['R04', 'Quality analyst', 'Customer operations', 'Lille', 'Remote', 'Sampling; root cause; reporting', 12, 1],
    ['R05', 'Sales representative', 'Commercial', 'Paris', 'Hybrid', 'Discovery; proposals; negotiation', 36, 4],
    ['R06', 'Account manager', 'Commercial', 'Paris', 'Hybrid', 'Account planning; forecasting; negotiation', 24, 2],
    ['R07', 'Sales operations analyst', 'Commercial', 'Lille', 'Remote', 'CRM analysis; spreadsheet models; forecasting', 9, 1],
    ['R08', 'Project coordinator', 'Delivery', 'Lyon', 'Hybrid', 'Planning; dependencies; stakeholder updates', 18, 2],
    ['R09', 'Project manager', 'Delivery', 'Paris', 'Hybrid', 'Risk management; budgeting; facilitation', 14, 1],
    ['R10', 'Delivery manager', 'Delivery', 'Paris', 'On-site', 'Portfolio planning; coaching; commercial risk', 5, 0],
    ['R11', 'Data analyst', 'Technology', 'Lille', 'Remote', 'SQL; data quality; visualization', 16, 2],
    ['R12', 'Automation developer', 'Technology', 'Lille', 'Remote', 'Workflow design; testing; access control', 11, 2],
    ['R13', 'Solution architect', 'Technology', 'Paris', 'Hybrid', 'Architecture; threat modeling; integration', 6, 1],
    ['R14', 'HR adviser', 'People', 'Lyon', 'Hybrid', 'Listening; policy explanation; confidentiality', 7, 1],
    ['R15', 'Learning designer', 'People', 'Lille', 'Remote', 'Learning objectives; accessibility; evaluation', 4, 1],
    ['R16', 'Legal operations analyst', 'Corporate', 'Paris', 'Hybrid', 'Matter intake; version control; reporting', 3, 1],
    ['R17', 'Procurement specialist', 'Corporate', 'Lyon', 'Hybrid', 'Supplier review; purchase analysis; negotiation', 8, 1],
    ['R18', 'Sustainability specialist', 'Corporate', 'Lille', 'Remote', 'Impact measurement; reporting; facilitation', 0, 1],
  ];
  const guideSections = [
    { heading: 'Authority and scope', paragraphs: [
      'Approved fictional Caldova Annual Review Guide 2027, version 1.0, approved by fictional People Director Elena Martin on 26 November 2026. This is the only approved source for the course. Rules below are invented company policy, not statements of French employment law, legal entitlement, or a substitute for individual advice.',
      'Course title: My Review 2027. Audience: employees and managers across the 18 jobs listed below. Campaign opens 11 January 2027. Do not invent a career portal, HR helpdesk URL, statutory deadline, benefit eligibility or company practice absent from this guide. Unanswered questions go to the fictional People team for human review.',
    ] },
    { heading: '1. Purpose: five goals; Parts A and B', rows: [
      ['Goal', 'What a useful review produces'],
      ['1. Recognize contribution', 'Evidence of outcomes and collaboration, not a popularity contest.'],
      ['2. Discuss performance fairly', 'Shared examples, a clear scale and space for disagreement.'],
      ['3. Agree priorities', 'Two or three SMART objectives with support and review dates.'],
      ['4. Support development', 'A practical learning action and an owner.'],
      ['5. Explore aspirations', 'A separate forward-looking conversation without promising a promotion.'],
    ], paragraphs: [
      'Part A is the annual performance discussion: results, SOIN values, skills and next-year objectives. Part B is a separate development and career reflection: interests, learning, constraints and possible next steps. Completion of one does not replace the other. A rating does not automatically determine pay or mobility.',
    ] },
    { heading: '2. Campaign calendar', rows: [
      ['Date', 'Milestone', 'Owner'],
      ['2026-11-26', 'Publish approved guide and manager briefing', 'People team'],
      ['2026-12-07', 'Employees collect evidence and review job expectations', 'Employee'],
      ['2027-01-11', 'Campaign opens; preparation forms available', 'People team'],
      ['2027-01-18', 'Managers finish booking discussions', 'Manager'],
      ['2027-02-26', 'Complete Part A conversations and draft objectives', 'Employee and manager'],
      ['2027-03-12', 'Record agreed actions and any disagreement', 'Manager'],
      ['2027-04-30', 'Complete separate Part B development conversations', 'Employee and manager'],
      ['2027-07-02', 'Check progress on support and development commitments', 'Employee and manager'],
    ], paragraphs: [
      'Calendar downloads are optional local ICS files with all-day dates, no attendees, no invitations and no automatic calendar writes. Display the calendar year on every date. These are fictional internal milestones, not legal deadlines.',
    ] },
    { heading: '3. SOIN values', rows: [
      ['Value', 'Observable behavior', 'Counterexample'],
      ['Service', 'Clarify the need and close the loop with the customer.', 'Promise a deadline without checking dependencies.'],
      ['Openness', 'Invite another view and acknowledge uncertainty.', 'Treat disagreement as disloyalty.'],
      ['Integrity', 'Record evidence accurately and protect confidential information.', 'Inflate a metric or expose a colleague in an AI prompt.'],
      ['Nurture', 'Help others learn and ask for support early.', 'Reward unsustainable overwork as the default.'],
    ] },
    { heading: '4. Rating scale and skill framework', rows: [
      ['Rating', 'Meaning', 'Evidence rule'],
      ['1', 'Needs focused support', 'Name the gap, context and support; not a label for the person.'],
      ['2', 'Developing', 'Show progress and one practical next step.'],
      ['3', 'Effective at expected scope', 'Use sustained examples matching the role.'],
      ['4', 'Consistently extends impact', 'Show broader repeatable impact, not just visibility.'],
    ], paragraphs: [
      'Use not observed when evidence is missing; never convert it to rating 1. Consider the full period and actual time worked. Do not compare raw output across different working patterns or absences.',
      'Six core skills for every role: customer focus; collaboration; clear communication; reliable delivery; continuous learning; responsible information handling.',
      'Five role-skill dimensions: domain knowledge; tools and methods; quality and risk; problem solving; planning and execution. Tailor examples to the job list, not the number of dimensions.',
      'Four management skills, only for managers: direction and prioritization; fair feedback and coaching; inclusive team support; responsible workload management.',
    ] },
    { heading: '5. SMART objectives', rows: [
      ['Job example', 'Weak objective', 'SMART version'],
      ['Customer adviser', 'Improve quality', 'By 30 April 2027, use the case-writing checklist in 20 sampled cases and review three errors with the quality analyst; manager supplies two coaching sessions.'],
      ['Data analyst', 'Clean all data', 'By 31 May 2027, document and reduce missing site codes in the agreed sample from 12% to below 5%, reporting the sample size and exceptions monthly.'],
      ['Manager', 'Be a better manager', 'By 2 July 2027, hold one documented support check-in with each team member every month and review workload actions together; do not record medical detail.'],
    ], paragraphs: [
      'SMART means specific, measurable, achievable with agreed support, relevant to the role, and time-bound. Record the baseline, metric, target, owner, support and review date. Revisit an objective when dependencies change; do not quietly change its original target.',
    ] },
    { heading: '6. Seven-step review conversation', rows: [
      ['Step', 'Action'],
      ['1', 'Welcome, confirm purpose, time and a private setting.'],
      ['2', 'Let the employee describe achievements and context first.'],
      ['3', 'Review evidence and SOIN examples across the whole period.'],
      ['4', 'Discuss ratings and skills, distinguishing fact from interpretation.'],
      ['5', 'Agree two or three supported SMART objectives.'],
      ['6', 'Capture development interests for the separate Part B conversation.'],
      ['7', 'Summarize agreements, disagreement, owners and next dates; provide a copy for review.'],
    ] },
    { heading: 'Six fictional practice cases', rows: [
      ['Case', 'Situation', 'Suggested conversation'],
      ['Maya, customer adviser', 'Recently returned from leave; less time worked.', 'Use evidence from time worked, agree re-entry support, never request medical details.'],
      ['Leo, project manager', 'Days-based contract and heavy workload.', 'Discuss outcomes, workload and rest concerns; route policy questions to People, do not claim a legal rule.'],
      ['Nora, quality analyst', 'Midcareer and considering a different family.', 'Explore transferable skills, a shadowing option and constraints without promising a role.'],
      ['Owen, account manager', 'Approaching 60 and interested in mentoring.', 'Ask preferences without age assumptions; discuss mentoring as an option, not a retirement expectation.'],
      ['Iris, automation developer', 'Disagrees with a rating supported by only one recent incident.', 'Review whole-period examples, record disagreement and arrange a follow-up.'],
      ['Sam, service team lead', 'Good delivery but uneven feedback across the team.', 'Use SBI, review opportunity bias and agree a fair coaching cadence.'],
    ] },
    { heading: '7. Part B: reflection, CPF and career advice', paragraphs: [
      'Ask what work gives energy, what the employee wants to learn, which constraints they wish to share, and one next step. Participation does not require disclosure of health, family plans, union activity or another sensitive personal circumstance.',
      'CPF is the French personal training account. This guide provides no eligibility, balance or funding rules. Invite the employee to consult an official information source outside this course or a qualified adviser; never promise funding. Career advice may help compare options; the fictional People team can discuss how to find an appropriate adviser without the course inventing contact details.',
      'For a return from leave, adapt evidence and timing with People. For days-based working, discuss workload and support without making statutory claims. For midcareer or approaching 60, ask individual aspirations; do not infer capability or plans from age.',
    ] },
    { heading: '8. Responsible AI: do and do not', rows: [
      ['Do', 'Do not'],
      ['Use fictional or suitably minimized examples for practice.', 'Upload confidential employee reviews or medical information.'],
      ['Ask for clearer wording and verify every factual claim.', 'Let AI decide a rating, promotion, pay or employment action.'],
      ['Keep ownership of the final wording and disclose AI assistance where policy requires.', 'Invent accomplishments, metrics or statements by colleagues.'],
      ['Use the approved guide and mark unanswered questions.', 'Present generated text as company policy or legal advice.'],
    ] },
    { heading: 'Manager extension: SBI, bias and difficult situations', paragraphs: [
      'SBI: describe the Situation, observable Behavior and Impact; then ask for the employee perspective and agree support. Example: During the 14 October handoff, the dependency was absent from the log; the receiving team waited a day. What happened and what would help next time? Do not diagnose attitude.',
      'Check recency, halo/horns, similarity, visibility and opportunity biases. Compare evidence with role expectations, not personalities or protected characteristics. Ask what opportunities and constraints affected the evidence.',
      'If there is disagreement, restate evidence and record both views. If emotion rises, pause and agree a follow-up. If a concern is outside the review scope, route it confidentially to the appropriate human team; do not investigate it inside the course. For underperformance, define support and a review date without generating disciplinary advice.',
    ] },
    { heading: 'Appendix A: twelve preparation questions', rows: [
      ['Number', 'Question'],
      ['1', 'Which outcomes mattered most?'], ['2', 'What evidence supports those outcomes?'],
      ['3', 'Which SOIN behaviors helped others?'], ['4', 'Which obstacle changed your priorities?'],
      ['5', 'What did you learn from a setback?'], ['6', 'Which core skill grew?'],
      ['7', 'Which role skill needs support?'], ['8', 'What feedback would you like to discuss?'],
      ['9', 'Which objective would make a useful difference?'], ['10', 'What support or workload change would help?'],
      ['11', 'What development interest belongs in Part B?'], ['12', 'What should we agree before closing?'],
    ] },
    { heading: 'Appendix B: FAQ and glossary', rows: [
      ['Term or question', 'Approved answer'],
      ['Must we agree on every rating?', 'No. Record evidence, both views and a follow-up; do not erase disagreement.'],
      ['Is Part B a promotion request?', 'No. It explores development without committing to a role or salary.'],
      ['Can I skip preparation after leave?', 'Agree a proportionate preparation plan with the manager and People team.'],
      ['Who decides the final text?', 'The human participants review it; AI is not an approver.'],
      ['SOIN', 'Service, Openness, Integrity, Nurture: Caldova fictional values.'],
      ['SBI', 'Situation, Behavior, Impact: a structure for evidence-based feedback.'],
      ['SMART', 'Specific, measurable, achievable, relevant, time-bound.'],
      ['CPF', 'French personal training account; no legal or funding promise in this guide.'],
      ['Evidence', 'A dated, relevant example with context; not hearsay or an inferred personality trait.'],
      ['Not observed', 'Insufficient evidence; not the lowest rating.'],
    ] },
    { heading: 'Appendix C: job profiles', rows: [
      ['ID', 'Job', 'Family', 'Role examples'],
      ...roles.map(row => [row[0], row[1], row[2], row[5]]),
    ] },
    { heading: 'Appendix D: two minutes before the review', paragraphs: [
      'Eight-item checklist: confirm the purpose; bring two achievements with evidence; note one obstacle; choose a SOIN example; identify a skill to develop; draft one SMART objective; name support needed; leave space to record agreements and next dates.',
      'Three closing preparation questions: What do I most want understood? What support do I need? What would a useful next step look like?',
      'Optional manager announcement: three campaign dates to mention are 11 January 2027 (opening), 26 February 2027 (Part A), and 30 April 2027 (Part B). Draft only; no messages or invitations are authorized.',
    ] },
  ];
  await pack('cowork-hr-review-course', {
    'Annual_Review_Guide_2027.docx': await word('Caldova Annual Review Guide 2027', guideSections),
    'course-build-brief.md': '# Course build brief\nFictional practice only. Use Annual_Review_Guide_2027.docx as the sole policy authority, not this brief.\nCreate an offline HTML course, not a deployed app. No external fonts, libraries, analytics, network calls or real employee data. Preserve missing-information labels. Optional quizzes belong inside the generated course, not the lab framing.\n',
  });

  const bridges = [
    ['B01', 'R01', 'R02', 6, 5, 'Advanced case handling'],
    ['B02', 'R02', 'R03', 9, 8, 'People leadership foundations'],
    ['B03', 'R01', 'R04', 8, 10, 'Quality sampling'],
    ['B04', 'R04', 'R07', 6, 8, 'Forecasting and spreadsheets'],
    ['B05', 'R07', 'R11', 9, 15, 'SQL foundations'],
    ['B06', 'R11', 'R12', 8, 12, 'Workflow testing'],
    ['B07', 'R12', 'R13', 18, 20, 'Architecture practice'],
    ['B08', 'R05', 'R06', 9, 6, 'Account planning'],
    ['B09', 'R05', 'R07', 6, 10, 'Sales analytics'],
    ['B10', 'R06', 'R09', 12, 12, 'Project risk and finance'],
    ['B11', 'R08', 'R09', 9, 12, 'Project management'],
    ['B12', 'R09', 'R10', 18, 15, 'Delivery leadership'],
    ['B13', 'R02', 'R08', 6, 6, 'Project coordination'],
    ['B14', 'R14', 'R15', 6, 10, 'Accessible learning design'],
    ['B15', 'R04', 'R11', 18, 20, 'Data analysis conversion'],
    ['B16', 'R08', 'R17', 8, 10, 'Procurement fundamentals'],
    ['B17', 'R17', 'R16', 12, 8, 'Legal operations practice'],
    ['B18', 'R11', 'R18', 10, 10, 'Sustainability reporting'],
    ['B19', 'R15', 'R08', 9, 8, 'Delivery planning'],
    ['B20', 'R03', 'R09', 12, 15, 'Cross-functional delivery'],
    ['B21', 'R04', 'R07', 7, 9, 'Forecasting and spreadsheets'],
    ['B22', 'R99', 'R11', 4, 5, 'Unresolved source role'],
    ['B23', 'R16', 'R16', 3, 2, 'Self-loop to investigate'],
    ['B24', 'R14', 'R15', -2, 0, 'Invalid duration to investigate'],
  ];
  await pack('cowork-hr-career-paths', {
    'Career_Mobility_Caldova.xlsx': await workbook({
      Roles: [['Role ID', 'Role', 'Family', 'Home site', 'Work mode', 'Skills', 'Total incumbents', 'Open positions'], ...roles],
      Bridges: [['Bridge ID', 'From role', 'To role', 'Months', 'Training days', 'Training'], ...bridges],
      Sites: [['Site', 'Declared total headcount', 'Remote work note'], ['Lyon', 111, 'Hybrid is not remote-only'], ['Lille', 52, 'Remote roles may remain site-attached'], ['Paris', 88, 'Relocation requires employee agreement']],
      'Site headcounts': [['Role ID', 'Site', 'Incumbents'], ...roles.map(row => [row[0], row[3], row[6]]), ['R99', 'Paris', 2]],
      'Open positions': [['Position ID', 'Role ID', 'Site', 'Count', 'Work mode'], ...roles.filter(row => row[7] > 0).map((row, i) => [`O${i + 1}`, row[0], row[3], row[7], row[4]]), ['O99', 'R18', 'Marseille', 1, 'Remote']],
      'Employee interests': [
        ['Employee ID', 'Fictional name', 'Current role', 'Site', 'Target role', 'Consent to named mobility pool', 'Consent date', 'Constraints'],
        ['E01', 'Maya Laurent', 'R01', 'Lyon', 'R04', 'Yes', '2026-11-09', 'No relocation; maximum 12 months'],
        ['E02', 'Leo Blanc', 'R08', 'Lyon', 'R09', 'Yes', '2026-11-10', 'Maximum 18 months'],
        ['E03', 'Nora Petit', 'R04', 'Lille', 'R11', 'Yes', '2026-11-10', 'Remote only'],
        ['E04', 'Owen Morel', 'R06', 'Paris', 'R09', 'No', '', 'Do not name in a pool'],
        ['E05', 'Iris Dubois', 'R11', 'Lille', 'R12', 'Yes', '2026-11-11', 'Remote only'],
        ['E06', 'Sam Robin', 'R02', 'Lyon', 'R03', 'Yes', '2026-11-12', 'No relocation'],
        ['E07', 'Alex Fontaine', 'R05', 'Paris', 'R07', 'No', '', 'Do not name in a pool'],
        ['E08', 'Jamie Roux', 'R14', 'Lyon', 'R15', 'Yes', '2026-11-12', 'Remote only'],
        ['E09', 'Morgan Faure', 'R17', 'Lyon', 'R16', 'Yes', '2026-11-13', 'Maximum 12 months'],
        ['E10', 'Charlie Noel', 'R15', 'Lille', 'R08', 'Yes', '2026-11-13', 'Maximum 12 months'],
        ['E11', 'Taylor Henry', 'R07', 'Lille', 'R11', 'Yes', '2026-11-14', 'Remote only'],
        ['E12', 'Robin Simon', 'R01', 'Lyon', 'R02', 'Yes', '2026-11-14', 'No relocation'],
        ['E13', 'Avery Michel', 'R09', 'Paris', 'R10', 'No', '', 'Do not name in a pool'],
        ['E14', 'Casey Garnier', 'R12', 'Lille', 'R13', 'Yes', '2026-11-15', 'Maximum 24 months'],
      ],
      Testimonials: [['Role ID', 'Speaker', 'Testimonial', 'Status'], ['R04', 'Nora Petit', 'Shadowing helped me compare quality and data work before choosing training.', 'Invented testimonial; not employee evidence'], ['R15', 'Jamie Roux', 'I tested accessible learning design through a small practice project.', 'Invented testimonial; not employee evidence']],
      'Interview reference': [['Reference ID', 'Internal draft statement', 'Status', 'Review instruction'], ['IR01', 'Every employee must have a career interview annually under French law.', 'Unverified draft claim', 'Check official current Code du travail; do not present as law.'], ['IR02', 'A return from any leave always creates the same statutory deadline.', 'Unverified draft claim', 'Check applicability, dates and current adopted law; do not infer.'], ['IR03', 'Mobility discussions guarantee training funding.', 'Unverified draft claim', 'Separate internal aspiration from a legal entitlement.']],
      'Data notes': [['Topic', 'Rule'], ['Snapshot', 'Fictional planning data as at 27 November 2026; not a connected HR system.'], ['Intentional defects', 'Duplicate R04→R07 with conflicting durations; unknown R99; negative duration; self-loop; site totals differ; unknown Marseille site; R18 has no incumbent. Surface and quarantine, never silently repair.'], ['Routing', 'Directed graph. Minimize total months; tie-break by training days then bridge ID. Show a distinct second simple path, or say none. No-relocation means target and intermediate roles remain at employee site; remote-only requires every destination role Remote.'], ['Pool', 'Direct pool = incumbents of distinct valid one-edge predecessor roles. Count each role once, not each bridge. Two-step pool = union of valid one/two-edge predecessors, excluding the target and deduplicating incumbents. These are hypothetical role-capacity estimates, not named candidate counts.'], ['Privacy', 'Only explicit Yes consent may be named; do not rank or score people. Synthetic consent is UI simulation, not authorization or security.']],
    }),
    'mobility-prototype-brief.md': '# Mobility prototype\nUse the workbook as source data. Keep raw and accepted tables separate. Ask the learner which conflicting duplicate bridge to use; exclude both while unresolved. Exclude unknown-role, negative-duration and self-loop edges from route calculations. Keep valid unaffected routes available. Role headcounts are not a list of people. Export draft tables locally; do not create an HR database or transmit shadowing requests.\n',
  });

  const answerBytes = await workbook({
    'Approved answers': [
      ['Answer ID', 'Question', 'Approved answer', 'Basis', 'Domain', 'Validated by', 'Validated on', 'Review due', 'Version', 'Stored status'],
      ['LA01', 'Who signs a non-standard liability cap?', 'Refer a non-standard liability cap to Legal before offering terms.', 'Fictional playbook section 4; not legislation', 'Contracts', 'Elena Martin (fictional)', '2026-11-20', '2027-02-20', '3.0', 'Current'],
      ['LA02', 'Can Sales promise a 24-hour processor notification?', 'Use approved wording or request Privacy review; Sales cannot change the incident clause.', 'Fictional playbook section 5', 'Privacy', 'Priya Shah (fictional)', '2026-11-21', '2026-12-01', '2.1', 'Current'],
      ['LA03', 'Can we remove audit rights?', 'Do not agree removal without Legal review of the proposed text and processing context.', 'Fictional playbook section 5', 'Privacy', 'Priya Shah (fictional)', '2026-10-10', '2027-01-10', '1.3', 'Overdue'],
      ['LA04', 'Which purchase terms apply?', 'Check the signed order of precedence and referenced documents; escalate missing documents.', 'Fictional playbook section 2', 'Contracts', 'Elena Martin (fictional)', '2026-11-26', '2027-02-26', '1.2', 'Current'],
      ['LA05', 'Can we use a customer logo?', 'Obtain a documented authorization identifying the permitted use before drafting public collateral.', 'Fictional brand approval policy section 3', 'Intellectual property', 'Marc Lee (fictional)', '2026-11-05', '2026-12-05', '2.0', 'Current'],
      ['LA06', 'May we share another customer contract?', 'Do not share it; ask Legal for a suitable anonymized template.', 'Fictional confidentiality policy section 2', 'Confidentiality', 'Marc Lee (fictional)', '2026-11-24', '2027-03-01', '1.0', 'Current'],
      ['LA07', 'Does a job-shadow request guarantee a move?', 'No. Use the internal development discussion; it is not a hiring decision.', 'Fictional People policy section 6', 'Employment', 'Elena Martin (fictional)', '2026-09-10', '2026-11-10', '1.0', 'Current'],
      ['LA08', 'Can we accept an unsigned annex?', 'Record its draft status and obtain review; do not describe the annex as executed.', 'Fictional contract intake policy section 2', 'Contracts', 'Marc Lee (fictional)', '2026-11-17', '2027-01-17', '1.1', 'Current'],
      ['LA09', 'How long do we keep contract working copies?', 'Follow the approved matter retention schedule; this answer does not cover employee health data.', 'Fictional records schedule section 4', 'Records', 'Priya Shah (fictional)', '2026-08-01', '2026-11-01', '2.2', 'Current'],
      ['LA10', 'Who reviews a new subprocessor?', 'Route the proposed processor and service description to Privacy before contracting.', 'Fictional vendor intake section 7', 'Privacy', 'Priya Shah (fictional)', '2026-11-25', '2027-02-25', '1.0', 'Current'],
      ['LA11', 'May a manager use AI to choose a rating?', 'No. AI can help draft wording using appropriate data; a human owns the assessment.', 'Fictional Annual Review Guide 2027 section 8', 'Employment', 'Elena Martin (fictional)', '2026-11-26', '2027-04-30', '1.0', 'Current'],
      ['LA12', 'Is a stored answer a decision for every case?', 'No. Check facts, scope, version and review date; escalate exceptions.', 'Fictional knowledge governance section 1', 'Knowledge governance', 'Marc Lee (fictional)', '2026-11-27', '2027-02-27', '1.0', 'Current'],
    ],
    Governance: [['Field', 'Meaning'], ['Status', 'Stored status is deliberately stale. Compute overdue from Review due against the actual local date at load time; show that date.'], ['New', 'Validated on within the last 30 calendar days, inclusive, relative to today; future dates are not new.'], ['Boundary', 'Workbook is read-only input. A local HTML snapshot does not poll Excel or refresh itself. Manual reload must replace the dataset and show its filename and load timestamp.'], ['Validation', 'Named validators are fictional. Approved answers are company-policy training examples, not real legal approvals.']],
  });
  const ExcelJS = require('exceljs');
  const approvedBook = new ExcelJS.Workbook();
  await approvedBook.xlsx.load(answerBytes);
  const answerSheet = approvedBook.getWorksheet('Approved answers');
  for (let row = 2; row <= answerSheet.rowCount; row += 1) {
    answerSheet.getCell(row, 5).dataValidation = {
      type: 'list', allowBlank: false,
      formulae: ['"Contracts,Privacy,Intellectual property,Confidentiality,Employment,Records,Knowledge governance"'],
      showErrorMessage: true, error: 'Choose a listed training domain.',
    };
  }
  await pack('cowork-legal-answer-base', {
    'Legal_Approved_Answers.xlsx': Buffer.from(await approvedBook.xlsx.writeBuffer()),
    'dashboard-style.md': '# Caldova Ask Legal visual procedure\nUse a compact accessible dashboard with a search field, domain filter, new-in-last-30-days toggle and overdue toggle. Use #12122E, #1B1F5E, #2F5BEA and #7C3AED with sufficient text contrast, visible focus, semantic labels and responsive cards. Show answer ID, version, validator, validation date, due date, computed status and basis. Keep the answer read-only. Label every screen FICTIONAL LOCAL PROTOTYPE. Never imply legal approval or a live Excel connection. Include an explicit manual dataset reload control and a visible source timestamp. Do not use an external style plugin or CDN.\n',
  });

  async function contractFiles() {
    const baseSections = [
      { heading: 'Matter and draft status', paragraphs: ['Matter JUR-CTR-2026-041. Caldova France SAS (Supplier) and Fabrikam Industries SA (Customer). Internal review drafts only, not signed. Service: non-clinical workplace wearable analytics pilot for 240 volunteers. Signed offer dated 2 October 2026; v4 supplier draft dated 3 November 2026; v5 customer counterproposal dated 24 November 2026. Fictional amounts exclude tax. No individual employment or medical decision is authorized.'] },
      { heading: '1.1 Scope and term', paragraphs: ['Pilot service term: 1 January–31 December 2027. Annual service fee EUR 120,000, invoiced EUR 30,000 each quarter, payable within 30 days of invoice. Onboarding EUR 12,000 due 15 December 2026. The parties have not yet signed this agreement.'] },
      { heading: '2.2 Order of precedence', paragraphs: ['In a conflict, the body of this agreement takes priority over Annex 6, then Annex 3, Annex 1 and Annex 5. The signed offer remains relevant only to the extent preserved by article 30.1 and ranks below those documents. Customer purchasing terms apply only where expressly incorporated in article 30.5.'] },
      { heading: '2.3 Inconsistency and missing documents', paragraphs: ['Notify Legal of a body/annex conflict before promising performance. Annex 9 (Customer Information Security Standard) is incorporated by reference but has not been supplied in this training matter. Its contents cannot be inferred. No party has agreed a resolution of the article 10.3/Annex 1 retention conflict.'] },
      { heading: '7.5 Vigilance evidence', paragraphs: ['Supplier must deliver the fictional supplier-vigilance evidence pack listed in Annex 1 by 15 December 2026 and every six months thereafter (next 15 June 2027). Customer Procurement reviews completeness within 10 business days of receipt. This is a negotiated fictional obligation, not a statement of statutory French vigilance requirements.'] },
      { heading: '8.3 Service credits', paragraphs: ['For monthly availability below 99.5%, Customer may request a service credit within 15 calendar days after the monthly service report. Credits are 5% of the monthly recurring fee where availability is at least 99.0% but below 99.5%, and 10% below 99.0%, capped at 10% of that monthly fee per affected month, matching Annex 3. Credits are not automatically paid.'] },
      { heading: '10.3 Retention', paragraphs: ['Supplier deletes identifiable pilot raw telemetry within 90 days of collection. Aggregated service statistics may be retained 12 months only if no person is identifiable. Annex 1 requests 24 months for raw telemetry: unresolved conflict for counsel, not a permission to retain longer.'] },
      { heading: '12.1 Data processing', paragraphs: ['The parties intend Customer to act as controller and Caldova as processor for the pilot, subject to counsel confirming actual roles and purposes. Annex 6 is the proposed processing schedule, not a GDPR compliance certification. No health-data classification or lawful basis has been agreed.'] },
    ];
    const changeSections = [
      ['18.2 General liability cap', 'Aggregate liability is limited to 100% of annual service fees (EUR 120,000).', 'Aggregate liability is limited to 200% of annual service fees (EUR 240,000).'],
      ['18.3 Exceptions', 'Fraud and intentional misconduct are outside the cap; confidentiality and data protection remain subject to article 18.2.', 'Fraud, intentional misconduct, confidentiality and data protection liabilities are outside the cap.'],
      ['22.1 Convenience termination', 'Customer may terminate for convenience on 90 calendar days written notice after the first six months.', 'Customer may terminate for convenience on 30 calendar days written notice at any time after service commencement.'],
      ['22.2 Switching assistance', 'Supplier provides up to 10 transition days at EUR 900 per day, agreed before work begins.', 'Supplier provides up to 20 transition days at no additional charge.'],
      ['22.3 Exit export', 'Supplier delivers a CSV data export within 20 calendar days after termination takes effect.', 'Supplier delivers a CSV data export within 10 calendar days after termination takes effect.'],
      ['22.4 Exit fees', 'Accrued fees and committed onboarding costs remain payable; prepaid unused service fees are not refunded.', 'Accrued fees remain payable; prepaid unused service fees are refunded within 30 calendar days after termination takes effect.'],
      ['30.1 Entire agreement', 'The signed offer of 2 October 2026 supplements this agreement where the body is silent.', 'This agreement supersedes the signed offer of 2 October 2026 in full. No offer provision survives unless restated in this agreement or its annexes.'],
      ['30.5 Purchasing terms', 'Customer purchasing terms are excluded unless separately accepted in writing.', 'Customer purchasing terms dated 15 September 2026 are incorporated only for invoice routing, subordinate to this body; all other provisions are excluded.'],
    ];
    const versionFour = [...baseSections,
      { heading: '15.2 Monthly service report', paragraphs: ['Supplier delivers the monthly service report within 10 calendar days after month end.'] },
      ...changeSections.map(([heading, before]) => ({ heading, paragraphs: [before] })),
    ];
    const versionFive = [...baseSections,
      // Intentionally ordinary text: a complete document comparison must find
      // this material change even when reviewing only revision markup is tempting.
      { heading: '15.2 Monthly service report', paragraphs: ['Supplier delivers the monthly service report within 5 calendar days after month end.'] },
      ...changeSections.map(([heading, before, after]) => ({ heading, change: { before, after } })),
      { heading: 'Revision reading note', paragraphs: ['This is an unaccepted counterproposal. Deletions and insertions are genuine Word revisions; the inserted text is proposed, not agreed. There are no reviewer comments in this fixture. A complete comparison with v4 is still required.'] },
    ];
    const versionFiveParts = unzipSync(await word('JUR-CTR-2026-041 — Customer counterproposal v5', versionFive));
    let revisionId = 0;
    // Revision identities must be unique within the document, even though the
    // shared single-change helper can be called for several separate clauses.
    versionFiveParts['word/document.xml'] = strToU8(
      strFromU8(versionFiveParts['word/document.xml']).replace(
        /<w:(?:ins|del)\b[^>]*>/g,
        tag => tag.replace(/w:id="\d+"/, `w:id="${revisionId++}"`)
          .replace(/w:author="[^"]*"/, 'w:author="Customer reviewer (fictional)"'),
      ),
    );
    return {
      'Contract_v4_2026-11-03.docx': await word('JUR-CTR-2026-041 — Supplier draft v4', versionFour),
      'Contract_v5_2026-11-24.docx': Buffer.from(zipSync(versionFiveParts)),
      'Signed_Offer_2026-10-02.docx': await word('Fictional signed offer — 2 October 2026', [
        { heading: 'Offer SO-2026-103', paragraphs: ['For this exercise only, assume this fictional offer was signed on 2 October 2026 by the fictional parties. No signature image is provided or required. Annual fee EUR 120,000; onboarding EUR 12,000; pilot term 1 January–31 December 2027; quarterly advance invoices EUR 30,000, payment 30 calendar days.'], rows: [['Offer item', 'Commercial assumption'], ['Liability', '100% annual service fees; confidentiality/data within cap'], ['Exit', '90-day notice after month 6; 10 transition days at EUR 900/day'], ['Service reporting', 'Report within 10 calendar days of month end'], ['Exclusions', 'No Annex 9 received; final processing and security schedules require legal review']] },
      ]),
      'Customer_Purchasing_Terms.docx': await word('Fabrikam purchasing terms — 15 September 2026', [
        { heading: 'Purchasing terms extract', rows: [['Clause', 'Customer standard wording'], ['P1 Invoice routing', 'Reference purchase order FAB-2027-240 on invoices and address the fictional Procurement team.'], ['P2 Payment', 'Customer standard requests payment 60 calendar days from invoice.'], ['P3 Liability', 'Customer standard requests unlimited supplier liability.'], ['P4 Precedence', 'Customer standard purports to override supplier terms.']], paragraphs: ['Compare incorporation and precedence in proposed articles 2.2 and 30.5; do not apply every purchasing term merely because this file is supplied.'] },
      ]),
      'Annex_1_Service_Scope.docx': await word('Annex 1 — Service scope and vigilance', [
        { heading: 'A1.1 Service scope', paragraphs: ['240 voluntary participants at Lyon and Lille. Device signals: heart-rate variability (HRV), movement and session timestamps. The service derives individual stress and fatigue indicators for the participant dashboard; employer reporting is intended to be aggregate only. Whether purposes and outputs reveal health information requires legal assessment. No data are populated in this fixture.'] },
        { heading: 'A1.2 Retention', paragraphs: ['Customer draft requires identifiable raw telemetry retention for 24 months. This conflicts with body article 10.3 (90 days); do not silently choose a period.'] },
        { heading: 'A1.3 Vigilance evidence', paragraphs: ['Supplier to provide fictional company registration summary, insurance certificate, authorized subcontractor list and named contract contact by 15 December 2026 and every six months thereafter. Customer Procurement reviews completeness within 10 business days. No real identifiers or certificates are included.'] },
      ]),
      'Annex_3_Service_Levels.docx': await word('Annex 3 — Service levels', [
        { heading: 'A3.1 Monthly availability and credits', rows: [['Availability', 'Credit', 'Claim window'], ['99.5% or higher', '0%', 'Not applicable'], ['99.0% to below 99.5%', '5% monthly recurring fee', '15 calendar days after service report'], ['Below 99.0%', '10% monthly recurring fee maximum', '15 calendar days after service report']], paragraphs: ['Monthly recurring fee is EUR 10,000 (EUR 120,000 / 12). Claim-based credits are EUR 500 or EUR 1,000 per affected month, not percentages of the annual fee. Body article 8.3 caps credits at 10%; clarify tier wording if needed. Supplier produces a report under article 15.2.'] },
      ]),
      'Annex_5_Pricing.docx': await word('Annex 5 — Pricing and billing', [
        { heading: 'A5.1 Fees', rows: [['Item', 'Amount excluding tax', 'Due rule'], ['Annual recurring service', 'EUR 120,000', 'Four quarterly advance invoices of EUR 30,000; 30 calendar days to pay'], ['Onboarding', 'EUR 12,000', '15 December 2026'], ['Monthly equivalent', 'EUR 10,000', 'Credit calculation only; not monthly billing']], paragraphs: ['No automatic indexation in 2027. Switching assistance and refunds follow the negotiated version of articles 22.2 and 22.4; v5 is not accepted.'] },
      ]),
      'Annex_6_Processing_v5.docx': await word('Annex 6 — Customer proposed processing schedule v5', [
        { heading: 'A6.1 Description and instructions', paragraphs: ['Purpose: deliver the 2027 workplace wearable pilot. Duration: the service term plus the applicable deletion period, which remains unresolved. Categories: participant identifiers, work site, HRV, movement, timestamps and derived stress/fatigue indicators. Data subjects: voluntary pilot participants. Supplier acts on Customer instructions; this draft does not state that instructions must be documented or how international transfers are instructed. The controller rights and obligations are not described.'] },
        { heading: 'A6.2 Confidentiality and security', paragraphs: ['Supplier personnel are expected to treat the data as confidential; the draft does not require a confidentiality commitment or statutory obligation. Measures proposed: encrypted transport, role-based access, monthly access review and encrypted backups. No agreed process is specified for testing effectiveness, restoration testing or risk-based review of these measures. Annex 9 is referenced for further security requirements but is not supplied.'] },
        { heading: 'A6.3 Subprocessors', paragraphs: ['Supplier has general authorization to appoint subprocessors. It may add or replace them without prior notice; Customer has no stated objection procedure. The draft does not expressly flow down equivalent obligations or describe Supplier responsibility for subprocessor performance. Fictional proposed subprocessor: Northstar Hosting SAS, France, hosting only; not an actual vendor approval.'] },
        { heading: 'A6.4 Assistance', paragraphs: ['Supplier will answer Customer questions when commercially reasonable. The draft does not specify assistance with data-subject rights requests, security obligations, breach handling, DPIAs or prior consultation. Supplier proposes incident notice within 72 hours after internal confirmation, rather than a trigger based on awareness. Do not infer this wording satisfies a statutory rule.'] },
        { heading: 'A6.5 End of service', paragraphs: ['Supplier chooses whether to delete or return data 180 days after exit, with backups retained indefinitely. This conflicts with body article 10.3 and does not address a controller choice or legally required storage. No resolution is agreed.'] },
        { heading: 'A6.6 Audit and unlawful instructions', paragraphs: ['One remote questionnaire per year, on 60 days notice, entirely at Customer expense; no on-site inspection or third-party auditor. Supplier may decline without reasons. The draft does not require compliance information, cooperation with audits or notification when an instruction appears unlawful. These are proposed contractual terms, not official legal text.'] },
      ]),
      'Internal_Contract_Playbook.docx': await word('Caldova internal contract playbook — NOT a contract', [
        { heading: '1. Use and status', paragraphs: ['Internal fictional guidance only; not incorporated into the agreement. Classify issues Compliant, Negotiable deviation, or Mandatory deviation. Proposed customer insertions remain unaccepted; do not mark a draft compliant overall.'] },
        { heading: '2. Approved commercial baseline', rows: [['Topic', 'Baseline'], ['General cap', '100% annual fee; up to 150% is a Negotiable deviation with Legal approval; above 150% is Mandatory deviation'], ['Exceptions', 'Fraud/intentional misconduct only outside cap; unlimited confidentiality/data is Mandatory deviation'], ['Credits', 'At most 10% monthly recurring fee, claim within 15 calendar days: Compliant if wording consistent'], ['Convenience notice', '90 days after month 6 baseline; 60 days negotiable; 30 days Mandatory deviation'], ['Switching', '10 paid days baseline; up to 10 free days Negotiable deviation; 20 free days Mandatory deviation'], ['Exit export', '20 days baseline; 10 days Negotiable deviation with Delivery approval'], ['Refunds', 'No refund baseline; pro-rata unused-service refund Negotiable deviation with Finance approval'], ['Reporting', '10 calendar days baseline; 5 days Negotiable deviation with Delivery approval']] },
        { heading: '3. Documents and privacy', paragraphs: ['Missing incorporated annexes and unresolved retention conflicts are Mandatory deviation: do not infer missing content or treat a precedence rule as counsel approval. Subordinate invoice routing only is Compliant; blanket customer purchasing terms are Mandatory deviation. Processor provisions require Privacy review. A proposal that appears to remove required safeguards is Mandatory deviation pending qualified legal assessment, not an automated legal conclusion.'] },
        { heading: '4. Escalation', paragraphs: ['Compliant: Sales records basis and clause reference. Negotiable deviation: Legal plus the named operational owner (Finance for economics, Delivery for service commitments) must review the exact wording before acceptance. Mandatory deviation: Legal Director and relevant executive owner must decide; Privacy Counsel joins processing issues and Finance Director joins uncapped exposure or unpaid switching. No signature or customer commitment until written human approval. Track owner, decision needed, due date and missing evidence separately.'] },
        { heading: '5. Handoff', paragraphs: ['Preserve amounts, relative triggers and clause numbers. Separate absolute dates from calculated scenario dates. For a worked example only, assume monthly reports cover January 2027 and termination notice is received 1 March 2027, effective 31 March 2027 under proposed v5 after review; do not state those events occurred. Business-day deadlines need a supplied holiday calendar; otherwise leave a relative rule.'] },
      ]),
    };
  }
  const procedures = {
    'analyze-related-contracts.md': '# Procedure: analyze related contracts\nInventory files, version/date, assumed signature status, referenced-but-missing documents and incorporation. Compare 2.2, 2.3, 30.1 and 30.5 against the signed offer and purchasing terms. Do not turn the internal playbook into a contract. Treat tracked insertions as proposals; compare full v4/v5 text for untracked changes. Cite filename and clause for every finding. Separate observed wording, interpretation, counsel decision and missing evidence. Output a draft related-contracts report; do not accept revisions or communicate externally.\n',
    'extract-obligations-and-deadlines.md': '# Procedure: extract obligations and deadlines\nOne row per action and responsible party. Include source filename/clause, version, trigger, relative rule, absolute date when supported, amount, counterparty, operational owner, status, Changed by v5, proposed/accepted distinction and uncertainty. Split reciprocal actions. Keep source text beside any computed scenario date. Never invent business-day calendars. Prioritize eight deadlines using impact and proximity, label assumed events. Escalate missing Annex 9 and contradictory periods rather than choosing an answer.\n',
    'explain-legal-concepts.md': '# Procedure: explain legal concepts\nExplain the precise clause in plain English, state the operational consequence and who decides. Preserve numbers and legal uncertainty. Classify against the fictional playbook, not as a statement of legal compliance. Include a short example only when labeled hypothetical. Never provide an overall legal opinion or a commitment to a customer.\n',
  };
  await pack('cowork-legal-contract-handoff', { ...await contractFiles(), ...procedures });
  await pack('cowork-legal-review-actions', {
    ...await contractFiles(), ...procedures,
    'Initial_Review_Context.md': '# Seed review note — not a completed review\nMatter JUR-CTR-2026-041. Supplier v4 dated 3 November; customer counterproposal v5 dated 24 November. In a source workflow this context was transferred from Word to Cowork; here it is an attached fictional note, not a real transfer or a verified Copilot finding.\nStarting concerns: increased cap in 18.2; wider uncapped exposure in 18.3; exit changes in 22; missing Annex 9. These observations are incomplete. Re-read genuine revisions and compare the entire drafts, including ordinary paragraphs. No comments are embedded. Do not assume v5 has been accepted or that review is complete. Produce review and proposed next actions only; do not edit the contract.\n',
    'improve-legal-prompt.md': '# Procedure: improve a legal prompt\nKeep the original business aim and matter context. Propose a copyable, bounded execution prompt identifying source files and version authority, evidence format, responsible party, output artifact, uncertainties, human decisions and no-send/no-edit limits. Explain the important changes briefly. Do not execute the proposed prompt until the learner expressly directs you to do so. Do not pretend this procedure is an installed plugin.\n',
  });
  await pack('cowork-legal-gdpr-reference', {
    ...await contractFiles(),
    'Initial_Privacy_Review_Context.md': '# Privacy preparation context\nStandalone fictional handoff replacing a prior Word review. Not a legal finding and not official legal text.\nRead the proposed processing schedule only in the preparation stage. Areas to assess against retrieved official text: documented instructions, transfers, confidentiality, assistance, deletion/return, audit access, subprocessors, breach awareness trigger, security testing, DPIA and the possible health-data nature of stress/fatigue inferred from HRV. Article 10.3 (90 days) and Annex 1 (24 months) conflict; Annex 6 adds 180 days and indefinite backups. Preserve for counsel rather than resolving automatically.\nThe independent reference-grid stage must use official law/guidance only and must not map or score Caldova clauses. No legal quotes are supplied in this note. Do not create real Word comments if the tool cannot write genuine comment markup; use a separate anchored review register instead. No installed Juridique France plugin is assumed.\n',
    'official-source-register.md': '# Official sources to retrieve\nBinding adopted GDPR text (CELEX 32016R0679): https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng\nEDPB Guidelines 07/2020, final version 2.0 adopted 7 July 2021: https://www.edpb.europa.eu/documents/guideline/guidelines-072020-on-the-concepts-of-controller-and-processor-in-the-gdpr_en\nFinal English PDF linked from that official page: https://www.edpb.europa.eu/system/files/documents/2023-10/EDPB_guidelines_202007_controllerprocessor_final_en.pdf\nRetrieve before citing; record retrieval date, exact article/paragraph and a short verbatim quote. Binding law and non-binding guidance are different authorities. If text cannot be retrieved, mark retrieval blocked, do not quote from memory and do not invent a substitute source. This file is a retrieval list, not an analysis or a pre-completed grid.\n',
  });
};
