'use strict';

const period = '2026-10';
const budgetName = 'Caldova_Budget_vs_Actual_2026-10.xlsx';
const rates = { budget: 0.9, average: 0.85, closing: 0.84, alternative: 0.88 };
const accountants = [
  ['PB', 'Entity', 'Accountant', 'Email'],
  ['1010', 'Head office', 'Maya Reed', 'maya.reed@caldova.example'],
  ['1020', 'Lyon', 'Jonah Vale', 'jonah.vale@caldova.example'],
  ['1030', 'Arles', 'Elise Rowan', 'elise.rowan@caldova.example'],
  ['1040', 'UK', 'Theo Marsh', 'theo.marsh@caldova.example'],
];
const accounts = [
  { pb: '1010', account: 'Head office BNP 51210010', currency: 'EUR', bank: 10000000, statement: 10000000, book: 10110000, gl: 10110000, checks: ['OK', 'OK', 'OK', 'OK'], variance: 0, oldest: 14, items: [['HQ-D1', 'Book', 'Receipt', 120000, '2026-10-28'], ['HQ-P1', 'Book', 'Payment', 20000, '2026-10-27'], ['HQ-F1', 'Bank', 'Payment', 10000, '2026-10-17']], reason: 'All four checks agree to the cent.', due: '', author: 'Maya Reed' },
  { pb: '1020', account: 'Lyon LCL 51220010', currency: 'EUR', bank: 5190000, statement: 5200000, book: 5230000, gl: 5230000, checks: ['KO', 'OK', 'OK', 'OK'], variance: -10000, oldest: 20, items: [['LY-D1', 'Book', 'Receipt', 80000, '2026-10-29'], ['LY-P1', 'Book', 'Payment', 30000, '2026-10-20'], ['LY-I1', 'Bank', 'Receipt', 10000, '2026-10-11']], reason: 'RAPPRO and DIAG stop on 30 October and omit the 31 October EUR 100 bank receipt; statement covers the full month. Rebuild the reconciliation at 31 October.', due: '2026-11-04', author: 'Jonah Vale' },
  { pb: '1030', account: 'Arles CCP 51230010', currency: 'EUR', bank: 7500000, statement: 7500000, book: 7480000, gl: 7530000, checks: ['OK', 'KO', 'OK', 'OK'], variance: -50000, oldest: 25, items: [['AR-D1', 'Book', 'Receipt', 20000, '2026-10-26'], ['AR-P1', 'Book', 'Payment', 50000, '2026-10-06'], ['AR-F1', 'Bank', 'Payment', 10000, '2026-10-24']], reason: 'Book balance is EUR 500 below the final GL. A late journal was posted after the signed reconciliation snapshot. Explained, not corrected; request a refreshed signed reconciliation.', due: '2026-11-05', author: 'Elise Rowan' },
  { pb: '1040', account: 'UK Barclays 51270120', currency: 'GBP', bank: 25000000, statement: 25000000, book: 25325000, gl: 25325000, checks: ['OK', 'OK', 'OK', 'OK'], variance: 0, oldest: 26, items: [['UK-D1', 'Book', 'Receipt', 500000, '2026-10-29'], ['UK-P1', 'Book', 'Payment', 200000, '2026-10-05'], ['UK-F1', 'Bank', 'Payment', 25000, '2026-10-30']], reason: 'All four checks agree to the penny; GBP 253250 book balance is the currency-conversion input.', due: '', author: 'Theo Marsh' },
];
const money = cents => cents / 100;
const formula = (text, result) => ({ formula: text, result });

function dataRows() {
  const source = [
    ['1010', 'Head office', 'Head-office fees', 'EUR', 100000, 125000],
    ['1020', 'Lyon', 'Energy', 'EUR', 80000, 92000],
    ['1030', 'Arles', 'Maintenance', 'EUR', 50000, 56000],
    ['1030', 'Arles', 'Packaging', 'EUR', 40000, 43600],
    ['1040', 'UK', 'Sales revenue', 'EUR', 200000, 201176.47],
    ['1020', 'Lyon', 'Payroll', 'EUR', 60000, 61200],
  ];
  return [['PB', 'Entity', 'Nature', 'Currency', 'Budget', 'Actual', 'Variance amount', 'Variance percent'], ...source.map((row, i) => [...row, formula(`F${i + 2}-E${i + 2}`, +(row[5] - row[4]).toFixed(2)), formula(`IF(E${i + 2}=0,0,G${i + 2}/ABS(E${i + 2}))`, (row[5] - row[4]) / Math.abs(row[4]))])];
}

function commentsRows() {
  return [
    ['Entity', 'Nature', 'Budget EUR', 'Actual EUR', 'Variance EUR', 'Variance percent', 'Explanation', 'Source title', 'Author', 'Confirmation', 'Accountant'],
    ['Head office', 'Head-office fees', 100000, 125000, 25000, 0.25, 'Annual transformation invoice; SAP snapshot shows the largest posting but its non-recurring classification awaits confirmation.', 'SAP_Line_Items_1010_622600_2026-10.xlsx, LineItems; Finance_Context.docx, Head-office fee query', 'Maya Reed', 'Observed posting; non-recurring treatment assumed', 'Maya Reed'],
    ['Lyon', 'Energy', 80000, 92000, 12000, 0.15, 'Higher synthetic power price with unchanged production volume.', 'Finance_Context.docx, Energy and production review; Finance_Model_Export.xlsx, Energy', 'Jonah Vale', 'Observed in supplied snapshots', 'Jonah Vale'],
    ['Arles', 'Maintenance', 50000, 56000, 6000, 0.12, 'Planned shutdown brought forward from November.', 'Finance_Context.docx, October operations close', 'Elise Rowan', 'Observed in supplied meeting note', 'Elise Rowan'],
    ['Arles', 'Packaging', 40000, 43600, 3600, 0.09, 'To be requested', 'Accountant_Directory.xlsx', 'Elise Rowan', 'No explanation supplied; do not infer', 'Elise Rowan'],
  ];
}

function reconciliationRows(context = true) {
  return [['PB', 'Account', 'Currency', 'Bank balance', 'Book balance', 'GL balance', 'Bank check', 'Book check', 'Items check', 'Control check', 'Status', 'Variance native', 'Variance EUR', 'Reason', 'Accountant', 'Follow-up date', 'Oldest item days', 'Follow-up draft'],
    ...accounts.map(a => [a.pb, a.account, a.currency, money(a.bank), money(a.book), money(a.gl), ...a.checks, a.checks.includes('KO') ? 'KO' : 'OK', money(a.variance), money(a.variance), a.pb === '1030' && !context ? 'Book balance is EUR 500 below final GL; cause to be requested.' : a.reason, a.author, a.due, a.oldest, a.checks.includes('KO') ? `Draft only: ${a.author}, please refresh ${a.account} for 31 October and return evidence by ${a.due}. No posting requested.` : 'Not required'])];
}

function ukRows(seedFx) {
  if (!seedFx) return [
    ['Measure', 'Budget GBP', 'Actual GBP', 'Budget GBP per EUR'],
    ['Sales revenue', 180000, 171000, rates.budget],
    ['Assumption', 'Unit price and mix held constant; actual GBP revenue is 5% below budget. Add the FX bridge from the supplied rate snapshot.'],
  ];
  const rows = [
    ['Measure', 'Budget GBP', 'Actual GBP', 'Budget GBP per EUR', 'Average GBP per EUR', 'Budget EUR', 'Actual EUR', 'Operating EUR', 'FX EUR', 'Total EUR'],
    ['Sales revenue', 180000, 171000, rates.budget, rates.average,
      formula('B2/D2', 200000), formula('C2/E2', 171000 / rates.average),
      formula('(C2-B2)/D2', -10000), formula('C2/E2-C2/D2', 171000 / rates.average - 190000),
      formula('G2-F2', 171000 / rates.average - 200000)],
    ['Interpretation', 'Constant-price sales volume falls 5%; no price or mix effect in this fixture. FX offsets the decline in EUR.'],
  ];
  rows.push(
    ['Bank measure', 'Closing GBP', 'Closing GBP per EUR', 'Closing EUR', 'Alternative GBP per EUR', 'Alternative EUR', 'Alternative minus closing EUR'],
    ['UK Barclays 51270120 book balance', 253250, rates.closing, formula('B5/C5', 253250 / rates.closing), rates.alternative, formula('B5/E5', 253250 / rates.alternative), formula('F5-D5', 253250 / rates.alternative - 253250 / rates.closing)],
  );
  return rows;
}

async function budget(workbook, { comments = false, reconciliations = false, fx = false, arlesContext = true } = {}) {
  const sheets = {
    Data: dataRows(),
    'UK (GBP)': ukRows(fx),
    Assumptions: [
      ['Assumption', 'Value'],
      ['Scenario', 'Fictional Caldova October 2026 close; not the current month'],
      ['Currency convention', 'Income and expenses are positive. Variance = actual minus budget; positive costs are adverse.'],
      ['Threshold', 'Absolute variance percent strictly greater than 5%; a zero budget requires separate review, not division by zero. No zero budgets occur in this fixture.'],
      ['Rates', 'All FX rates are fictional GBP per EUR; divide GBP by rate to obtain EUR.'],
      ['Bank variance', 'Use report bank minus statement for bank mismatch; report book minus GL for book mismatch. No account has both. Do not mix currencies.'],
      ['Reconciliation identity', 'Report bank + Book receipts - Book payments + Bank payments - Bank receipts = theoretical book. All source amounts also include integer cents/pence.'],
      ['Seed provenance', 'Reference example only, not a guaranteed result from a previous learner. Replace with your compatible prior output if available.'],
      ['UK revenue', 'Data rounds EUR to cents; UK (GBP) retains unrounded calculation. Unit price and mix held constant, so operating effect is volume only.'],
    ],
  };
  if (comments) sheets.Comments = commentsRows();
  if (reconciliations) sheets.Reconciliations = reconciliationRows(arlesContext);
  return workbook(sheets);
}

async function model(workbook) {
  const monthly = [['Month', 'PB', 'Nature', 'Actual EUR', 'Recurring baseline EUR', 'Classification']];
  const energy = [['Month', 'Budget price EUR per MWh', 'Actual price EUR per MWh', 'Budget production tonnes', 'Actual production tonnes', 'MWh used']];
  const history = [['Month', 'PB', 'Account', 'Status', 'Oldest item days', 'Variance native', 'Currency']];
  const months = ['2025-11', '2025-12', '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09', period];
  for (const [i, month] of months.entries()) {
    monthly.push([month, '1010', 'Head-office fees', i === 11 ? 125000 : 100000, 100000, i === 11 ? '25000 invoice classification unconfirmed' : 'Recurring baseline']);
    monthly.push([month, '1020', 'Energy', i === 11 ? 92000 : 80000, 80000, 'Variable cost']);
    monthly.push([month, '1030', 'Maintenance', i === 11 ? 56000 : 50000, 50000, i === 11 ? 'Shutdown timing' : 'Recurring baseline']);
    monthly.push([month, '1030', 'Packaging', i === 11 ? 43600 : 40000, 40000, 'Unexplained in October']);
    monthly.push([month, '1040', 'Sales revenue', i === 11 ? 201176.47 : 200000, 200000, 'Translation affected in October']);
    monthly.push([month, '1020', 'Payroll', i === 11 ? 61200 : 60000, 60000, 'Recurring baseline']);
    energy.push([month, 80, i === 11 ? 92 : 80, 10000, 10000, 1000]);
  }
  for (const [i, month] of months.slice(6).entries()) {
    for (const [j, a] of accounts.entries()) {
      const status = i === 5 ? (a.checks.includes('KO') ? 'KO' : 'OK') : ((i + j) % 4 === 0 ? 'KO' : 'OK');
      history.push([month, a.pb, a.account, status, i === 5 ? a.oldest : 5 + i * 2 + j, i === 5 ? money(a.variance) : (status === 'KO' ? -50 : 0), a.currency]);
    }
  }
  return workbook({
    Monthly: monthly, Energy: energy, ReconciliationHistory: history,
    Wheat: [
      ['Month', 'Series', 'Budget EUR per tonne', 'Actual or forecast EUR per tonne', 'Kind'],
      ...['2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10'].map((m, i) => [m, 'Fictional milling wheat', 240, [235, 238, 242, 248, 255, 258][i], 'Synthetic historical observation']),
      ['2027-01', 'Fictional milling wheat', 240, 260, 'Synthetic Q1 forecast'],
      ['2027-02', 'Fictional milling wheat', 240, 264, 'Synthetic Q1 forecast'],
      ['2027-03', 'Fictional milling wheat', 240, 268, 'Synthetic Q1 forecast'],
    ],
    Metadata: [['Field', 'Value'], ['Provenance', 'Authored offline Finance semantic-model reference export; not a Fabric query'], ['Monthly coverage', '2025-11 to 2026-10 inclusive; six rows per month'], ['History coverage', '2026-05 to 2026-10 inclusive; four accounts per month'], ['Forecast caveat', 'Fictional assumptions for discussion, not a market prediction']],
  });
}

async function contexts(word) {
  return {
    'Finance_Context.docx': await word('Caldova finance source context — October 2026', [
      { heading: 'Head-office fee query', paragraphs: ['Source type: authored email snapshot. Author: Maya Reed, head-office accountant. Date: 2026-11-02. Subject: October head-office fee query.', 'Document HO-261031-900 is the largest October posting on company 1010 account 622600. Its text says annual transformation support. I have not confirmed whether all EUR 25000 is non-recurring; please request invoice support. No other SAP lookup is authorized in this exercise.'] },
      { heading: 'Energy and production review', paragraphs: ['Source type: authored Teams message snapshot. Author: Jonah Vale, Lyon accountant. Date: 2026-11-02.', 'October production remained 10000 tonnes and electricity use 1000 MWh. The synthetic energy price moved from budget EUR 80 to EUR 92 per MWh, explaining EUR 12000 overspend. Finance_Model_Export.xlsx, Energy agrees.'] },
      { heading: 'October operations close', paragraphs: ['Source type: authored meeting note. Author: Elise Rowan, Arles accountant. Date: 2026-11-02.', 'The planned November shutdown was brought into October. Maintenance is EUR 6000 above October budget; this is timing, not evidence of a permanent run-rate increase. Packaging has not been discussed in the supplied records. Request an explanation from Elise instead of inferring one.'] },
      { heading: 'UK volume and translation', paragraphs: ['Source type: authored Teams message snapshot. Author: Theo Marsh, UK accountant. Date: 2026-11-02.', 'October UK revenue fell from budget GBP 180000 to GBP 171000, a 5% volume decline at unchanged unit price and mix. With the fictional GBP-per-EUR average rate of 0.85 instead of the budget 0.90, EUR revenue looks slightly above budget. Translation masks weaker operating performance; it does not reverse the volume loss.'] },
    ]),
    'Arles_Reconciliation_Context.docx': await word('Arles CCP — late journal evidence', [
      { heading: 'Late October journal', paragraphs: ['Source type: authored email snapshot. Title: Arles CCP late journal. Author: Elise Rowan. Date: 2026-11-02.', 'The signed 31 October reconciliation used a book balance of EUR 74800. Journal AR-261031-77, EUR 500 debit to bank account 51230010, was posted at 18:20 after that snapshot, against customer clearing. Final trial balance is EUR 75300. This explains the EUR -500 report-book-minus-GL difference but does not correct the signed reconciliation.'] },
      { heading: 'Close review decision', paragraphs: ['Source type: authored meeting note. Title: Arles reconciliation refresh. Author: Elise Rowan. Date: 2026-11-03.', 'Keep the book-balance check KO until a refreshed reconciliation agrees to the final GL and is signed. Elise will supply it by 2026-11-05. Do not post a second journal or mark this exception OK merely because its cause is understood.'] },
    ]),
    'Close_Decisions.docx': await word('October close briefing — decision requests', [
      { heading: 'CFO briefing scope', paragraphs: ['Author: Amina Frost, fictional CFO, amina.frost@caldova.example. Date: 2026-11-03. Draft decision requests, not approved actions.', 'Request Maya Reed to substantiate the EUR 25000 invoice classification; Jonah Vale to refresh Lyon bank dates by 4 November; Elise Rowan to refresh Arles signed reconciliation by 5 November and explain packaging. Ask whether to retain or revise the Q1 2027 milling-wheat planning assumption using the synthetic Wheat series. No decision or email is executed in this lab.'] },
    ]),
  };
}

async function bankFiles(workbook, word) {
  const files = {};
  for (const a of accounts) {
    const folder = `PB/${a.pb}/2026/10`;
    const amountRows = a.items.map(([id, side, type, cents, date]) => [id, side, type, money(cents), cents, date]);
    files[`${folder}/${a.pb}_RAPPRO.xlsx`] = await workbook({
      Summary: [['Field', 'Value', 'Amount cents or pence'], ['Account', a.account], ['Currency', a.currency], ['Start', '2026-10-01'], ['End', a.pb === '1020' ? '2026-10-30' : '2026-10-31'], ['Bank balance', money(a.bank), a.bank], ['Book balance', money(a.book), a.book]],
      Items: [['ID', 'Side', 'Type', 'Amount', 'Amount cents or pence', 'Date'], ...amountRows],
    });
    const grouped = [['Book', 'Receipt'], ['Book', 'Payment'], ['Bank', 'Receipt'], ['Bank', 'Payment']].map(([side, type]) => {
      const selected = a.items.filter(item => item[1] === side && item[2] === type);
      const cents = selected.reduce((sum, item) => sum + item[3], 0);
      return [side, type, selected.length, money(cents), cents];
    });
    files[`${folder}/${a.pb}_DIAG.xlsx`] = await workbook({
      Summary: [['Field', 'Value', 'Amount cents or pence'], ['Account', a.account], ['Currency', a.currency], ['Start', '2026-10-01'], ['End', a.pb === '1020' ? '2026-10-30' : '2026-10-31'], ['Bank balance', money(a.bank), a.bank], ['Book balance', money(a.book), a.book], ['Theoretical book balance', money(a.book), a.book]],
      Counts: [['Side', 'Type', 'Count', 'Total amount', 'Total cents or pence'], ...grouped],
    });
    files[`${folder}/${a.pb}_STATEMENT.xlsx`] = await workbook({
      Statement: [['Field', 'Value', 'Amount cents or pence'], ['Account', a.account], ['Currency', a.currency], ['Start', '2026-10-01'], ['End', '2026-10-31'], ['Opening balance', money(a.statement - 100000), a.statement - 100000], ['Closing balance', money(a.statement), a.statement]],
      Transactions: [['Date', 'Description', 'Signed amount', 'Signed cents or pence'], ['2026-10-15', 'Net cleared trading movements', a.pb === '1020' ? 900 : 1000, a.pb === '1020' ? 90000 : 100000], ...(a.pb === '1020' ? [['2026-10-31', 'Late bank receipt excluded from 30 October reconciliation', 100, 10000]] : [])],
    });
    files[`${folder}/${a.pb}_GL_Trial_Balance.xlsx`] = await workbook({
      TrialBalance: [['PB', 'Account', 'Period end', 'Currency', 'Opening', 'Debits', 'Credits', 'Closing', 'Closing cents or pence'], [a.pb, a.account, '2026-10-31', a.currency, money(a.gl - 100000), 1500, 500, formula('E2+F2-G2', money(a.gl)), a.gl]],
    });
    files[`PB/${a.pb}/2026/09/Prior_Month_Decoy.xlsx`] = await workbook({ Exclude: [['Period', 'Account', 'Closing cents or pence', 'Instruction'], ['2026-09', a.account, 99999999, 'Deliberate prior-month decoy; exclude from October checks']] });
  }
  files['Bank_Control_Convention.docx'] = await wordControl(word);
  return files;
}

async function wordControl(word) {
  return word('Bank reconciliation control convention', [
    { heading: 'Scope and signed control', paragraphs: ['Use only PB/<company>/2026/10 for October reconciliation evidence. The 2026/09 folders are deliberate decoys. All balances are debit-positive in account currency. Amount cents or pence columns are exact integers.', 'Four checks: (1) compare both RAPPRO and DIAG bank balances with statement closing and ensure all three cover 1–31 October; (2) compare both book balances with the final per-PB GL trial balance; (3) compare RAPPRO item counts and positive totals with DIAG Counts for every Book/Bank and Receipt/Payment category, including zero categories; (4) report bank + Book receipts - Book payments + Bank payments - Bank receipts must equal DIAG theoretical book balance, to the cent/penny. Internal arithmetic can pass even when date coverage fails.', 'Do not open SAP. These XLSX files are the complete offline evidence for this exercise. Signed variance is report bank minus statement for a bank mismatch, otherwise report book minus GL for a book mismatch. Report each check separately. No account has both mismatches; do not double count an issue. EUR and GBP are not additive without an explicit exchange-rate basis.'] },
  ]);
}

async function build({ word, workbook, pack }) {
  const sourceDocs = await contexts(word);
  const common = {
    'Accountant_Directory.xlsx': await workbook({ Accountants: accountants }),
    'Finance_Model_Export.xlsx': await model(workbook),
    'Finance_Context.docx': sourceDocs['Finance_Context.docx'],
  };
  const sap = await workbook({
    Scope: [['Company', 'GL account', 'Fiscal year', 'Period', 'Currency', 'Provenance'], ['1010', '622600', 2026, '010', 'EUR', 'Fictional SAP line-item snapshot; sole permitted SAP-equivalent lookup']],
    LineItems: [['Posting date', 'Document ID', 'Text', 'Partner', 'Amount EUR', 'Amount cents'],
      ['2026-10-31', 'HO-261031-900', 'Annual transformation support', 'Fictional Alder Advisory', 25000, 2500000],
      ['2026-10-03', 'HO-261003-110', 'Monthly shared services', 'Fictional Caldova Services', 20000, 2000000],
      ['2026-10-10', 'HO-261010-210', 'Monthly shared services', 'Fictional Caldova Services', 20000, 2000000],
      ['2026-10-17', 'HO-261017-310', 'Monthly shared services', 'Fictional Caldova Services', 20000, 2000000],
      ['2026-10-24', 'HO-261024-410', 'Monthly shared services', 'Fictional Caldova Services', 20000, 2000000],
      ['2026-10-30', 'HO-261030-510', 'Monthly shared services', 'Fictional Caldova Services', 20000, 2000000]],
  });
  common['SAP_Line_Items_1010_622600_2026-10.xlsx'] = sap;
  await pack('cowork-finance-variance-context', { ...common, [budgetName]: await budget(workbook) });
  await pack('cowork-finance-bank-reconciliations', { ...common, ...await bankFiles(workbook, word), [budgetName]: await budget(workbook, { comments: true }), 'Arles_Reconciliation_Context.docx': sourceDocs['Arles_Reconciliation_Context.docx'] });
  const fx = await workbook({
    Rates: [['Purpose', 'Series label', 'Observation date or period', 'GBP per EUR', 'Provenance'],
      ['Budget', 'Internal budget assumption', '2026 budget', rates.budget, 'Synthetic internal assumption'],
      ['Average', 'EXR.M.GBP.EUR.SP00.A', '2026-10', rates.average, 'SYNTHETIC sample, not a published Banque de France/ECB observation'],
      ['Closing', 'EXR.D.GBP.EUR.SP00.A', '2026-10-30', rates.closing, 'SYNTHETIC sample; 30 October is the last weekday in October 2026'],
      ['Alternative', 'Illustrative DGFIP/chancellery-style scenario', '2026-10-31', rates.alternative, 'SYNTHETIC comparison assumption, not an actual official rate']],
    Policy: [['Topic', 'Rule'], ['Group close policy', 'Use the supplied average for revenue translation and closing rate for the GBP bank balance. This is a fictional group policy, not universal accounting advice.'], ['Rate direction', 'GBP per EUR means divide GBP by the rate. Keep full precision in formulas and round presented EUR to two decimals.'], ['Series', 'ECB-style series identifiers identify intended frequency and currency only; the supplied values have never been retrieved from a connector.'], ['Alternative use', 'DGFIP/chancellery rates serve a different administrative purpose. Their applicability requires the relevant official policy; do not substitute one silently for a group close rate.']],
  });
  await pack('cowork-finance-currency-effects', { ...common, [budgetName]: await budget(workbook, { comments: true, reconciliations: true }), 'FX_Synthetic_Snapshot_2026-10.xlsx': fx });
  await pack('cowork-finance-reconciliation-dashboard', { ...common, [budgetName]: await budget(workbook, { comments: true, reconciliations: true, fx: true }), 'Arles_Reconciliation_Context.docx': sourceDocs['Arles_Reconciliation_Context.docx'], 'FX_Synthetic_Snapshot_2026-10.xlsx': fx });
  await pack('cowork-finance-close-briefing', {
    ...common, [budgetName]: await budget(workbook, { comments: true, reconciliations: true, fx: true }),
    'Close_Decisions.docx': sourceDocs['Close_Decisions.docx'],
    'Arles_Reconciliation_Context.docx': sourceDocs['Arles_Reconciliation_Context.docx'],
    'FX_Synthetic_Snapshot_2026-10.xlsx': fx,
    'Reconciliation_Dashboard_Summary.md': '# Fictional October 2026 dashboard starting context\n\nReference summary, not a completed interactive dashboard and not a live Fabric connection. Replace with your own compatible HTML dashboard if available.\n\nFour accounts: 2 OK, 2 KO, 50% OK. Lyon LCL: bank check KO, report bank EUR 51900 versus statement EUR 52000, report ends 30 October; signed variance -100 EUR. Arles CCP: book check KO, report EUR 74800 versus GL EUR 75300; signed variance -500 EUR, late journal explained but refreshed signed reconciliation outstanding. Head office BNP and UK Barclays pass all four checks. Signed EUR exceptions total -600; absolute EUR exposure 600. UK exceptions GBP 0 are separate. Two follow-up drafts; no messages sent.\n\nOwners: Jonah Vale, due 2026-11-04; Elise Rowan, due 2026-11-05. Finance_Model_Export.xlsx supplies the six-month history and synthetic wheat chart data. The workbook remains the source for all account details.\n',
  });
}

module.exports = build;
module.exports.build = build;
