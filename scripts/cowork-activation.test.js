'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const matter = require('gray-matter');
const { unzipSync } = require('fflate');
const ExcelJS = require('exceljs');
const { comparableLines, bodyStartIndex, fencedPrompts } = require('./lab-audit');
const { pack } = require('./cowork-activation/files');

const root = path.resolve(__dirname, '..');
const program = matter(fs.readFileSync(path.join(root, '_workshops', 'cowork.md'), 'utf8'));
const retainedPlatformSlugs = [
  'cowork-platform-sales-week', 'cowork-platform-marketing-event', 'cowork-platform-supplier-orders',
];
const slugs = [...retainedPlatformSlugs, ...program.data.labs.map(({ slug }) => slug)];
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const originalScenarioReference = /vibehub\.microsoft\.com|elpie-copilotlabs|Adopt AI|Original Cowork lab|Source adaptation|reference demo(?:nstration)?|source (?:scenario|track|workflow|managed app)|Juridique France|prior Word review/i;

async function workbookWithSheets(slug, names) {
  const directory = path.join(root, 'labs', slug, 'assets');
  const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json'), 'utf8'));
  for (const { file } of manifest.files.filter(entry => entry.file.endsWith('.xlsx'))) {
    const book = new ExcelJS.Workbook();
    await book.xlsx.readFile(path.join(directory, file));
    if (names.every(name => book.getWorksheet(name))) return book;
  }
  assert.fail(`${slug}: no workbook contains ${names.join(', ')}`);
}

function cellValue(cell) {
  return cell.type === ExcelJS.ValueType.Formula ? cell.result : cell.value;
}

test('all 18 program labs have paired, standalone English content with one Tell-Show-Tell sequence', () => {
  assert.equal(slugs.length, 18);
  assert.equal(new Set(slugs).size, 18);
  for (const slug of slugs) {
    const source = read(`_labs/${slug}.md`);
    const site = matter(source);
    const readme = read(`labs/${slug}/README.md`);
    assert.doesNotMatch(site.content, originalScenarioReference, `${slug}: standalone site copy`);
    assert.doesNotMatch(readme, originalScenarioReference, `${slug}: standalone README`);
    assert.equal(site.data.module, 'cowork-activation', slug);
    assert.equal(site.data.unlisted, true, slug);
    assert.equal(site.data.search, false, slug);
    assert.equal(site.data.sitemap, false, slug);
    assert.notEqual(site.data.lab_format, 'missions', slug);
    const siteLines = source.split(/\r?\n/);
    const readmeLines = readme.split(/\r?\n/);
    assert.deepEqual(comparableLines(siteLines, bodyStartIndex(siteLines)).map(line => line.text),
      comparableLines(readmeLines, bodyStartIndex(readmeLines)).map(line => line.text), `${slug}: readable copies`);
    const headings = [...site.content.matchAll(/^## (.+)$/gm)].map(match => match[1]);
    assert.equal(headings.filter(h => h === 'Goal').length, 1, slug);
    assert.equal(headings.filter(h => h === 'Demo').length, 1, slug);
    assert.equal(headings.filter(h => h === 'Result and value').length, 1, slug);
    assert.equal(headings[0], 'Goal', slug);
    assert.ok(headings.indexOf('Demo') < headings.indexOf('Result and value'), slug);
    const middle = site.content.split(/^## Demo\s*$/m)[1].split(/^## Result and value\s*$/m)[0];
    assert.doesNotMatch(middle, /^#{1,6}.*(?:reveal|knowledge check|quiz|tell:)/im, slug);
    assert.ok(fencedPrompts(siteLines).length > 0, `${slug}: copyable prompts`);
    assert.match(site.content, /assets\/lab-files\.zip/, `${slug}: file pack download`);
  }
});

test('the workshop selects 15 labs in four persona sections without removing the retained Platform fixtures', () => {
  assert.deepEqual(program.data.personas.map(({ id }) => id), ['hr', 'legal', 'sales', 'finance']);
  assert.equal(program.data.labs.length, 15);
  for (const { id } of program.data.personas) {
    const entries = program.data.labs.filter(({ persona }) => persona === id);
    assert.ok(entries.length > 0, `${id}: populated section`);
    entries.forEach(({ slug }) => assert.ok(slug.startsWith(`cowork-${id}-`), `${slug}: correct persona`));
  }
  assert.ok(program.data.labs.every(({ persona }) => program.data.personas.some(({ id }) => id === persona)));
  assert.ok(program.data.labs.every(({ slug }) => !retainedPlatformSlugs.includes(slug)));
  assert.doesNotMatch(program.content, /vibehub\.microsoft\.com|Adopt AI|Ops & IT|Copilot Platform/);
});

test('every pack contains its manifest, exact input bytes, usable Office files, and no formula errors', async () => {
  const books = new Map();
  for (const slug of slugs) {
    const directory = path.join(root, 'labs', slug, 'assets');
    const manifestBytes = fs.readFileSync(path.join(directory, 'manifest.json'));
    const manifest = JSON.parse(manifestBytes);
    const archive = unzipSync(fs.readFileSync(path.join(directory, 'lab-files.zip')));
    assert.equal(manifest.synthetic, true, slug);
    assert.deepEqual(Buffer.from(archive['manifest.json']), manifestBytes, `${slug}: archived manifest`);
    assert.ok(manifest.files.length >= 2, `${slug}: meaningful inputs`);
    assert.deepEqual(Object.keys(archive).sort(), [...manifest.files.map(f => f.file), 'manifest.json'].sort(), slug);
    for (const entry of manifest.files) {
      const bytes = fs.readFileSync(path.join(directory, ...entry.file.split('/')));
      assert.equal(bytes.length, entry.bytes, `${slug}/${entry.file}: size`);
      assert.equal(createHash('sha256').update(bytes).digest('hex'), entry.sha256, `${slug}/${entry.file}: hash`);
      assert.deepEqual(Buffer.from(archive[entry.file]), bytes, `${slug}/${entry.file}: ZIP bytes`);
      if (/\.(md|txt|csv|json)$/i.test(entry.file)) {
        assert.doesNotMatch(bytes.toString('utf8'), originalScenarioReference, `${slug}/${entry.file}: standalone input`);
      }
      if (/\.(docx|xlsx)$/i.test(entry.file)) {
        for (const [part, xml] of Object.entries(unzipSync(bytes))) {
          if (/\.(xml|rels)$/i.test(part)) {
            assert.doesNotMatch(Buffer.from(xml).toString('utf8'), originalScenarioReference,
              `${slug}/${entry.file}/${part}: standalone Office content`);
          }
        }
      }
      if (entry.file.endsWith('.docx')) {
        const document = unzipSync(bytes);
        assert.ok(document['[Content_Types].xml'], entry.file);
        assert.match(Buffer.from(document['word/document.xml']).toString(), /FICTITIOUS TRAINING DATA/, entry.file);
      }
      if (entry.file.endsWith('.xlsx') && !books.has(entry.sha256)) {
        const book = new ExcelJS.Workbook();
        await book.xlsx.load(bytes);
        assert.ok(book.worksheets.length > 0, entry.file);
        book.eachSheet(sheet => sheet.eachRow(row => row.eachCell(cell => {
          assert.notEqual(cell.type, ExcelJS.ValueType.Error, `${entry.file}/${sheet.name}!${cell.address}`);
          if (cell.type === ExcelJS.ValueType.Formula) {
            assert.notEqual(cell.result, undefined, `${entry.file}/${sheet.name}!${cell.address}: missing formula cache`);
            assert.doesNotMatch(String(cell.result), /^#(?:REF!|DIV\/0!|VALUE!|N\/A|NAME\?|NUM!|SPILL!)/, entry.file);
          }
        })));
        books.set(entry.sha256, book);
      }
    }
  }
});

test('sales fixture controls reconcile the actual rows, not only the displayed totals', async () => {
  const book = new ExcelJS.Workbook();
  await book.xlsx.readFile(path.join(root, 'labs', 'cowork-sales-pipeline-review', 'assets', 'CRM_Opportunities.xlsx'));
  const data = book.getWorksheet('CRM opportunities');
  assert.equal(data.rowCount - 1, 66);
  let gross = 0;
  let weighted = 0;
  let reviewed = 0;
  data.eachRow((row, index) => {
    if (index === 1) return;
    const amount = row.getCell(3).value;
    const probability = row.getCell(4).value;
    assert.ok(probability >= 0 && probability <= 1);
    const calculated = amount * probability;
    assert.ok(Math.abs(row.getCell(6).result - calculated) < 0.000001);
    gross += amount;
    weighted += calculated;
    if (index <= 7) reviewed += calculated;
  });
  assert.equal(gross, 46695000);
  assert.ok(Math.abs(weighted - 29957700) < 0.000001);
  assert.equal(reviewed, 6373500);
  const starter = new ExcelJS.Workbook();
  await starter.xlsx.readFile(path.join(root, 'labs', 'cowork-sales-credit-check', 'assets', 'Pipeline_Review_Starter.xlsx'));
  const forecast = starter.getWorksheet('Forecast');
  let reconciled = 0;
  forecast.eachRow((row, index) => {
    if (index === 1) return;
    const value = row.getCell(3).value * row.getCell(4).value * row.getCell(5).value;
    assert.ok(Math.abs(row.getCell(7).result - value) < 0.000001);
    reconciled += value;
  });
  assert.equal(reconciled, 3458500);
  assert.equal(starter.getWorksheet('Controls').getCell('B5').result, 27042700);
});

test('fictional legal redline inputs contain actual tracked changes', () => {
  const manifest = JSON.parse(read('labs/cowork-legal-contract-handoff/assets/manifest.json'));
  const revisionFiles = manifest.files.filter(entry => entry.file.endsWith('.docx')).filter(entry => {
    const archive = unzipSync(fs.readFileSync(path.join(root, 'labs', 'cowork-legal-contract-handoff', 'assets', ...entry.file.split('/'))));
    const xml = Buffer.from(archive['word/document.xml']).toString();
    return /<w:ins\b/.test(xml) && /<w:del\b/.test(xml);
  });
  assert.ok(revisionFiles.length > 0, 'at least one real inserted/deleted contract revision');
});

test('finance starters preserve unresolved exceptions and the GBP-per-EUR rate direction', async () => {
  const dashboard = await workbookWithSheets('cowork-finance-reconciliation-dashboard', ['Reconciliations', 'UK (GBP)']);
  const reconciliations = dashboard.getWorksheet('Reconciliations');
  const differences = [2, 3, 4, 5].map(row => cellValue(reconciliations.getCell(`L${row}`)));
  assert.deepEqual(differences, [0, -100, -500, 0]);
  assert.equal(differences.reduce((sum, value) => sum + Math.abs(value), 0), 600);
  assert.equal(cellValue(reconciliations.getCell('G3')), 'KO');
  assert.equal(cellValue(reconciliations.getCell('H4')), 'KO');
  const fx = await workbookWithSheets('cowork-finance-currency-effects', ['Rates']);
  const currentRate = cellValue(fx.getWorksheet('Rates').getCell('D4'));
  assert.equal(currentRate, 0.84);
  const sterling = cellValue(reconciliations.getCell('E5'));
  const translated = cellValue(dashboard.getWorksheet('UK (GBP)').getCell('D5'));
  assert.ok(Math.abs(translated - sterling / currentRate) < 1e-7);
  const uk = dashboard.getWorksheet('UK (GBP)');
  assert.ok(Math.abs(cellValue(uk.getCell('H2')) + cellValue(uk.getCell('I2')) - cellValue(uk.getCell('J2'))) < 1e-7);
});

test('HR mobility inputs are populated and retain the inconsistencies learners must investigate', async () => {
  const mobility = await workbookWithSheets('cowork-hr-career-paths', ['Roles', 'Bridges', 'Employee interests']);
  const roles = mobility.getWorksheet('Roles');
  assert.equal(roles.rowCount - 1, 18);
  const roleIds = new Set(roles.getColumn(1).values.slice(2));
  assert.equal(roleIds.size, 18);
  assert.equal(roles.getCell('G19').value, 0, 'a zero-capacity option must not become an opening');
  assert.equal(mobility.getWorksheet('Bridges').getCell('D25').value, -2, 'seeded inconsistent duration remains visible');
  assert.equal(mobility.getWorksheet('Employee interests').rowCount - 1, 14);
});

test('asset generation rejects paths outside its named lab pack', async () => {
  await assert.rejects(pack('../outside', {}), /Invalid lab slug/);
  await assert.rejects(pack('cowork-test-fixture', { '../outside.txt': 'no write' }), /Invalid pack entry/);
});
