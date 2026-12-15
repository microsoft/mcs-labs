'use strict';

const accounts = [
  ['Solace Medical Group', 2090000, 0.7, '2026-11-26', 890000, true, 'Lucas Bernard', 1500000, 410000, 38400, 47, 'Split deal; committee on December 10. Phase 2 is 11 clinics, about 1200000 USD, budget vote February 2027.'],
  ['Redwood Pharmacy Alliance', 1347000, 0.5, '2026-12-23', 1347000, true, 'Manon Leroy', 2000000, 120000, 0, 0, 'Final proposal on December 2; budget expires December 10. Separate Purview project about 610000 USD in Q1 2027.'],
  ['Veyra Hospital Group', 1417000, 0.9, '2026-11-24', 1640000, true, 'Hugo Lefevre', 1200000, 300000, 0, 0, 'Expanded scope includes Nantes and Angers; written intent to sign December 9, subject to credit approval.'],
  ['Lutece University Hospital', 1732000, 0.6, '2026-11-27', 1732000, false, 'Ines Rocher', 2500000, 0, 0, 0, 'Procurement confirms tender cannot complete before February 2027; no 2026 signature commitment.'],
  ['Toulouse-Capitole Hospital', 1291000, 0.8, '2026-11-26', 1291000, false, 'Ines Rocher', 1800000, 650000, 94100, 62, 'No executive sponsor or written decision timeline. Signature not expected in 2026.'],
  ['Alpine Ski House', 1271000, 0.7, '2026-11-26', 980000, true, 'Thomas Girard', 1500000, 250000, 12600, 12, 'Customer removed equipment from scope; signature planned December 8, deployment plan before Christmas.'],
];

const pipelineProcedure = `# Caldova pipeline review procedure
FICTITIOUS TRAINING DATA. Follow this procedure as an attached document; it is not an installed plugin.
1. Review only MS-001 to MS-006 against the six business-review minutes. Leave the other 60 opportunities unchanged.
2. Record CRM amount/date, customer-confirmed scope, commitment and source. Do not equate intention with a signed order.
3. Use CRM probability for comparable weighted values. A deal not expected to sign in 2026 contributes zero to reconciled Q4.
4. Keep 2027 projects outside Q4 and list them separately; do not create CRM records.
5. Control totals: all 66 CRM opportunities 46695000 USD gross and 29957700 USD weighted; reviewed six 6373500 USD weighted; unreviewed 60 remain 23584200 USD weighted. Reconciled six Q4 weighted value is 3458500 USD.
6. Apply the credit policy only to deals expected in 2026. Prepare requests for review, never claim a draft is a filed request.
7. Leave all recipient fields empty in email drafts. Finish with the gross and weighted controls, reconciled forecast, credit exceptions, unrecorded deals and next decisions. Cite files and record IDs.
`;

const creditPolicy = `# Caldova fictional credit policy
Scenario date: November 27, 2026. USD throughout. This is training policy, not financial advice.
Apply only to opportunities expected to sign in 2026.
R1: if current outstanding plus the reconciled deal amount exceeds the credit limit, request a credit-limit increase.
R2: if any invoice is more than 30 days overdue, request a payment waiver before commitment.
Both rules may apply. Overdue amounts are already included in outstanding; do not add them twice.
No request is needed for opportunities excluded from 2026. One draft per customer and request type; reuse an existing open request instead of duplicating it.
The supplied workbook is a snapshot, not a portal. A draft request has no real reference; mark reference Not filed. Only a connected Finance portal can issue one.
`;

async function salesSources(word, workbook) {
  const opportunityRows = [['ID', 'Customer', 'Amount USD', 'Probability', 'Close date', 'Weighted USD']];
  accounts.forEach((a, index) => opportunityRows.push([
    `MS-00${index + 1}`, a[0], a[1], a[2], a[3],
    { formula: `C${index + 2}*D${index + 2}`, result: a[1] * a[2] },
  ]));
  for (let index = 0; index < 60; index++) {
    const row = index + 8;
    const amount = index === 59 ? 2147000 : 600000;
    const weighted = index === 59 ? 1282200 : 378000;
    opportunityRows.push([
      `MS-${String(index + 7).padStart(3, '0')}`, `Background account ${index + 1}`,
      amount, weighted / amount, '2026-12-18',
      { formula: `C${row}*D${row}`, result: weighted },
    ]);
  }
  const files = {
    'CRM_Opportunities.xlsx': await workbook({
      'CRM opportunities': opportunityRows,
      'Control totals': [
        ['Control', 'Value USD'],
        ['Gross pipeline', { formula: "'CRM opportunities'!C2+SUM('CRM opportunities'!C3:C67)", result: 46695000 }],
        ['Weighted pipeline', { formula: "SUM('CRM opportunities'!F2:F67)", result: 29957700 }],
        ['Reviewed six weighted', { formula: "SUM('CRM opportunities'!F2:F7)", result: 6373500 }],
        ['Unreviewed weighted', { formula: "SUM('CRM opportunities'!F8:F67)", result: 23584200 }],
      ],
    }),
    'Credit_Snapshot.xlsx': await workbook({
      'Customer credit': [
        ['Customer', 'Limit USD', 'Outstanding USD', 'Overdue USD', 'Maximum delay days'],
        ...accounts.map(a => [a[0], a[7], a[8], a[9], a[10]]),
      ],
      'Existing requests': [['Customer', 'Type', 'Reference', 'Status'], ['Example account outside review', 'Limit increase', 'DEMO-OLD-001', 'Closed']],
    }),
    'Pipeline_Review_Procedure.md': pipelineProcedure,
    'Credit_Policy.md': creditPolicy,
  };
  for (const [index, account] of accounts.entries()) {
    files[`Business_Reviews/BR_MS-00${index + 1}.docx`] = await word(
      `${account[0]} - business review minutes`, [
        { heading: 'Meeting record', paragraphs: [`November 26, 2026. Author: ${account[6]}, fictional account executive. Reference MS-00${index + 1}. Customer statement recorded for the forecast review, not a signed contract.`] },
        { heading: 'Customer commitment', paragraphs: [
          account[11], `The reviewed scope is ${account[4]} USD. Signature expected in 2026: ${account[5] ? 'yes, subject to the conditions above' : 'no'}.`,
          'Use this dated meeting record to challenge stale CRM values. Keep conflicting evidence visible rather than silently updating the CRM.',
        ] },
      ],
    );
  }
  return files;
}

async function pipelineStarter(workbook, withCredit) {
  const forecast = [['Customer', 'CRM amount USD', 'Probability', 'Reconciled amount USD', 'Counts in Q4', 'CRM weighted USD', 'Reconciled Q4 USD', 'Source']];
  accounts.forEach((a, index) => {
    const row = index + 2;
    forecast.push([a[0], a[1], a[2], a[4], a[5] ? 1 : 0,
      { formula: `B${row}*C${row}`, result: a[1] * a[2] },
      { formula: `D${row}*C${row}*E${row}`, result: a[4] * a[2] * (a[5] ? 1 : 0) },
      `Business_Reviews/BR_MS-00${index + 1}.docx`,
    ]);
  });
  const sheets = {
    Gaps: [['Customer', 'CRM close date', 'Customer evidence', 'Source'], ...accounts.map((a, i) => [a[0], a[3], a[11], `BR_MS-00${i + 1}.docx`])],
    Forecast: forecast,
    'Outside CRM': [['Customer', 'Project', 'Estimate USD', 'Timing'], [accounts[0][0], 'Phase 2, eleven clinics', 1200000, 'February 2027 budget vote'], [accounts[1][0], 'Purview governance', 610000, 'Q1 2027']],
    Controls: [['Control', 'USD'], ['CRM reviewed six', { formula: 'SUM(Forecast!F2:F7)', result: 6373500 }], ['Reconciled six', { formula: 'SUM(Forecast!G2:G7)', result: 3458500 }], ['Unreviewed snapshot', 23584200], ['Reconciled total', { formula: 'B3+B4', result: 27042700 }]],
  };
  if (withCredit) sheets.Credit = [
    ['Customer', 'Limit USD', 'Outstanding USD', 'Overdue USD', 'Maximum delay days', 'Rule', 'Request type', 'Reference'],
    ...accounts.map(a => [a[0], a[7], a[8], a[9], a[10],
      !a[5] ? 'Outside Q4' : a[10] > 30 ? 'R2' : a[8] + a[4] > a[7] ? 'R1' : 'None',
      !a[5] ? 'Not required' : a[10] > 30 ? 'Payment waiver' : a[8] + a[4] > a[7] ? 'Limit increase' : 'None',
      a[5] && (a[10] > 30 || a[8] + a[4] > a[7]) ? 'Not filed - draft only' : 'Not applicable']),
  ];
  return workbook(sheets);
}

module.exports = async function build({ word, workbook, pack }) {
  const sales = await salesSources(word, workbook);
  const weeklyFiles = {
    'Salesforce_Weekly_Snapshot.xlsx': await workbook({
      Opportunities: [['ID', 'Customer', 'Stage', 'Value USD', 'Deadline', 'Owner'], ['SF-101', 'Solace Medical Group', 'Negotiation', 890000, '2026-12-10', 'Lucas Bernard'], ['SF-102', 'Redwood Pharmacy Alliance', 'Proposal', 1347000, '2026-12-10', 'Manon Leroy'], ['SF-103', 'Veyra Hospital Group', 'Negotiation', 1640000, '2026-12-09', 'Hugo Lefevre']],
      Exchanges: [['ID', 'Customer', 'Date', 'Customer statement'], ['MAIL-101', 'Solace Medical Group', '2026-11-26', 'Committee meets December 10. Phase 2 is not approved.'], ['MAIL-102', 'Redwood Pharmacy Alliance', '2026-11-27', 'Need final proposal December 2 to use this year budget.'], ['MAIL-103', 'Veyra Hospital Group', '2026-11-27', 'Expanded site scope; credit approval is a condition of signature.']],
    }),
    'Jira_Roadmap_Snapshot.xlsx': await workbook({
      Roadmap: [['Issue', 'Change', 'Target', 'Status', 'Affected customer'], ['MX-42', 'Clinical export integration delayed', '2027-01-20', 'Delayed from December 5', 'Redwood Pharmacy Alliance'], ['MX-51', 'Multi-site rollout tooling', '2026-12-04', 'Ready for pilot, not generally released', 'Veyra Hospital Group'], ['MX-63', 'Clinic migration automation', '2027-02-01', 'Planned, not committed', 'Solace Medical Group']],
    }),
    'Client_Commitments.docx': await word('Customer commitments and watch points', [
      { heading: 'Redwood - November 27, owner Manon Leroy', paragraphs: ['The December 2 proposal must not promise the clinical export integration before January 20. The customer needs written clarification before approving the December 10 budget.'] },
      { heading: 'Veyra - November 27, owner Hugo Lefevre', paragraphs: ['An increase to the credit limit must be approved before accepting the expanded scope. The pilot readiness note is not a general release commitment.'] },
      { heading: 'Solace - November 27, owner Lucas Bernard', paragraphs: ['Prepare the phase 1 commitment committee. Phase 2 is a separate opportunity, subject to a February 2027 budget decision.'] },
    ]),
    'Weekly_Preparation_Procedure.md': '# Weekly preparation\nFICTITIOUS TRAINING DATA.\nRead the three dated source snapshots. Rank evidence by urgency and impact, separate customer commitments from planned roadmap items, assign an owner and cite record IDs. Never modify CRM or Jira. Do not claim that these snapshots are live connections.\n',
  };
  await pack('cowork-platform-sales-week', weeklyFiles);

  await pack('cowork-platform-marketing-event', {
    'FABRIKA_2025_Raw.xlsx': await workbook({
      Leads: [
        ['Lead ID', 'Date', 'Company', 'Sector', 'Status', 'Estimated value EUR', 'Meeting booked'],
        ['L001', '2025-11-12', 'Fabrikam', 'Health', 'Qualified', 120000, 'Yes'],
        ['L002', '2025-11-12', 'Northwind', 'Manufacturing', 'New', 30000, 'No'],
        ['L001', '2025-11-12', 'Fabrikam ', 'health ', 'qualified', 120000, 'Yes'],
        ['L003', '2025-11-13', 'Contoso', 'Health', 'Won', 80000, 'Yes'],
        ['L004', '2025-11-13', 'Alpine', 'Services', 'Lost', 25000, 'No'],
        ['L005', '2025-11-14', 'Woodgrove', 'Manufacturing', 'Qualified', 65000, 'Yes'],
        ['L006', '2025-11-14', 'Trey', 'Services', 'New', '', 'No'],
        ['L007', '2025-11-14', 'Proseware', 'Health', 'Won', 45000, 'Yes'],
        ['L008', '2025-11-14', 'Adventure', 'Services', 'Qualified', 40000, 'Yes'],
      ],
      Costs: [['Cost type', 'Amount EUR'], ['Stand', 35000], ['Travel', 12000], ['Campaign', 8000], ['Hosting', 5000]],
    }),
    'FABRIKA_2025_Lessons.docx': await word('FABRIKA 2025 lessons learned', [
      { heading: 'What worked', paragraphs: ['Two customer demos per hour attracted qualified visitors. Five of eight unique leads booked meetings. Duplicate badge scans inflated the raw lead count; missing deal values were not zero-value deals.'] },
      { heading: 'What to change', paragraphs: ['Assign lead ownership before the show. Use one badge scan per lead ID. Separate influenced pipeline from closed revenue; do not describe all estimated lead value as return on investment.'] },
    ]),
    'FABRIKA_2027_Brief.docx': await word('FABRIKA 2027 executive decision brief', [
      { heading: 'Objectives and decisions', paragraphs: ['Scenario: December 8, 2026 executive committee deciding participation in FABRIKA 2027. Proposed objectives: twelve qualified meetings, three pilots, and lead assignment within two working days. No 2027 revenue is guaranteed.'] },
      { heading: 'Budget assumptions', rows: [['Item', 'EUR'], ['Stand option A', 40000], ['Stand option B', 52000], ['Travel', 14000], ['Campaign', 10000], ['Hosting', 6000], ['Maximum proposed budget', 85000]] },
      { heading: 'Show-day schedule', paragraphs: ['08:00 setup; 09:00 opening; 10:00 and 14:00 customer demonstrations; 16:00 partner meeting; 18:00 close. Ask the committee to choose the stand, approve a spending cap, and appoint a lead owner.'] },
    ]),
    'Board_Export/Stand_Options.md': '# Fictional Miro board export\nThis is an exported design brief, not a live Miro board or plugin.\nOption A: 6m x 4m, two demo desks, accessible 1.5m aisle, cost 40000 EUR.\nOption B: 8m x 4m, three demo desks and a meeting area, cost 52000 EUR.\nHall: main entrance south; emergency exit east; neither may be blocked. Both options have the same planned demonstrations. The supplied SVG is a schematic, not a venue-approved floor plan.\n',
    'Board_Export/Hall_and_Stand.svg': '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="0 0 1000 600"><title>Fictional FABRIKA hall and stand options</title><rect x="10" y="10" width="980" height="580" fill="#EEF0FB" stroke="#1B1F5E"/><g fill="#12122E" font-family="Arial" font-size="24"><text x="40" y="55">FICTITIOUS TRAINING SCHEMATIC - NOT A VENUE PLAN</text><text x="100" y="120">Option A: 6m x 4m</text><text x="520" y="120">Option B: 8m x 4m</text><text x="300" y="550">Main entrance - SOUTH</text><text x="770" y="480">Exit - EAST</text></g><rect x="100" y="150" width="300" height="200" fill="#FFFFFF" stroke="#2F5BEA" stroke-width="4"/><rect x="520" y="150" width="400" height="200" fill="#FFFFFF" stroke="#7C3AED" stroke-width="4"/><g fill="#4CC9F0" stroke="#12122E"><rect x="120" y="170" width="70" height="50"/><rect x="310" y="170" width="70" height="50"/><rect x="540" y="170" width="70" height="50"/><rect x="650" y="170" width="70" height="50"/><rect x="760" y="170" width="70" height="50"/></g></svg>',
  });

  const poRows = [
    ['PO', 'Supplier', 'Owner', 'Days', 'Rate EUR', 'Expenses EUR', 'PO amount EUR', 'Acceptance', 'Contract', 'Chorus reference', 'Work date', 'Type'],
    ['PO-1001', 'Aster Consulting', 'Alex Morgan', 20, 800, 200, 16200, 'Signed', 'C-ASTER', 'CH-1001', '2026-11-20', 'Consulting'],
    ['PO-1002', 'Aster Consulting', 'Karim Haddad', 15, 800, 600, 12600, 'Missing', 'C-ASTER', 'CH-1002', '2026-11-22', 'Consulting'],
    ['PO-1003', 'Birch Services', 'Alex Morgan', 15, 1000, 0, 15000, 'Signed', 'C-BIRCH', 'CH-1003', '2026-11-20', 'Consulting'],
    ['PO-1004', 'Cedar Engineering', 'Jo Taylor', 12, 900, 300, 11100, 'Signed', 'C-CEDAR', 'CH-1004', '2026-11-21', 'Engineering'],
    ['PO-1005', 'Delta Support', 'Jo Taylor', 6, 750, 0, 4500, 'Signed', 'C-DELTA', 'CH-1005', '2026-11-21', 'Consulting'],
    ['PO-1006', 'Aster Consulting', 'Karim Haddad', 5, 800, 0, 4000, 'Signed', 'C-ASTER', '', '2026-11-22', 'Consulting'],
  ];
  await pack('cowork-platform-supplier-orders', {
    'Open_Purchase_Orders.xlsx': await workbook({ Orders: poRows }),
    'Supplier_Contracts.docx': await word('Supplier contract register', [{
      heading: 'Agreed terms', rows: [
        ['Contract', 'Rate EUR/day', 'Cap EUR', 'Expense limit EUR/PO', 'Valid through'],
        ['C-ASTER', 800, 30000, 500, '2026-12-31'],
        ['C-BIRCH', 1000, 12000, 0, '2026-12-31'],
        ['C-CEDAR', 900, 20000, 500, '2026-12-31'],
        ['C-DELTA', 750, 10000, 0, '2026-10-31'],
      ],
    }, { heading: 'Required evidence', paragraphs: ['All orders require a signed acceptance report and a non-empty Chorus reference. A contract cap is per order in this training register, not cumulative. Expenses above the agreed limit block the entire PO pending clarification.'] }]),
    'FIN-07_Recharging.docx': await word('FIN-07 - fictional supplier recharging procedure', [
      { heading: 'Control before calculation', paragraphs: ['Compare rate, cap, expenses, signed acceptance, service date against validity and Chorus reference. Any failed control means Follow up; do not partially recharge an order.'] },
      { heading: 'Coefficients', rows: [['Service type', 'Coefficient'], ['Consulting', '1.10'], ['Engineering', '1.15']] },
      { heading: 'Approval and posting', paragraphs: ['Recharge excluding VAT = complete approved PO amount times service coefficient, rounded to cents. Prepare one draft row per eligible order. Only an authorized operator in an approved live SAP environment can post it. A workbook row is not a posting. Copy the fictional finance coordinator on Karim follow-up drafts; leave actual recipient fields empty.'] },
    ]),
    'Acceptance_Register.xlsx': await workbook({ Evidence: [['PO', 'Evidence ID', 'Status'], ['PO-1001', 'ACC-1001', 'Signed 2026-11-21'], ['PO-1002', 'None', 'Missing'], ['PO-1003', 'ACC-1003', 'Signed 2026-11-21'], ['PO-1004', 'ACC-1004', 'Signed 2026-11-22'], ['PO-1005', 'ACC-1005', 'Signed 2026-11-22'], ['PO-1006', 'ACC-1006', 'Signed 2026-11-23']] }),
    'Recharge_Draft_Template.xlsx': await workbook({ 'Draft entries': [['PO', 'Service type', 'Approved base EUR', 'Coefficient', 'Recharge excl VAT EUR', 'Approval status', 'SAP reference']] }),
  });

  await pack('cowork-sales-pipeline-review', sales);
  await pack('cowork-sales-credit-check', { ...sales, 'Pipeline_Review_Starter.xlsx': await pipelineStarter(workbook, false) });
  await pack('cowork-sales-committee-followup', { ...sales, 'Pipeline_Review_Starter.xlsx': await pipelineStarter(workbook, true) });
  await pack('cowork-sales-weekly-routine', {
    ...sales, 'Pipeline_Review_Starter.xlsx': await pipelineStarter(workbook, true),
    'Routine_Brief.md': '# Weekly review brief\nFICTITIOUS TRAINING DATA.\nOwner: workshop participant. Time zone: Europe/Paris. Every Monday at 08:00.\nInputs are fixed November2026 training snapshots, NOT current CRM records. A scheduled run must label them as dated snapshots and must not invent fresh events.\nAllowed output: a review document and an unsent email draft, blank recipients. No CRM changes, credit requests, posting or sending.\nBefore activation, replace static training inputs with approved current sources and confirm the owner, access, timezone and deletion path. A written schedule specification is not an active task.\n',
  });
};
