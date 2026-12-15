'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { zipSync } = require('fflate');
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  Table, TableRow, TableCell, WidthType, ShadingType,
  InsertedTextRun, DeletedTextRun,
} = require('docx');
const ExcelJS = require('exceljs');

const root = path.resolve(__dirname, '..', '..');
const disclaimer = 'FICTITIOUS TRAINING DATA. Created for the Cowork Activation Program. Not a real company record, legal advice, market rate, or live-system export.';

async function word(title, sections) {
  const children = [
    new Paragraph({ heading: HeadingLevel.TITLE, text: title }),
    new Paragraph(disclaimer),
  ];
  let revisionId = 0;
  for (const section of sections) {
    if (section.heading) children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, text: section.heading }));
    for (const text of section.paragraphs || []) children.push(new Paragraph(text));
    if (section.change) {
      children.push(new Paragraph({ children: [
        new DeletedTextRun({ text: section.change.before, id: ++revisionId, author: 'Claude', date: '2026-11-24T12:00:00Z' }),
        new InsertedTextRun({ text: section.change.after, id: ++revisionId, author: 'Claude', date: '2026-11-24T12:00:00Z' }),
      ] }));
    }
    if (section.rows) {
      const widths = section.rows[0].map(() => Math.floor(9360 / section.rows[0].length));
      widths[widths.length - 1] += 9360 - widths.reduce((sum, width) => sum + width, 0);
      children.push(new Table({
        width: { size: 9360, type: WidthType.DXA }, columnWidths: widths,
        rows: section.rows.map((row, index) => new TableRow({
          children: row.map((value, column) => new TableCell({
            width: { size: widths[column], type: WidthType.DXA },
            margins: { top: 80, bottom: 80, left: 100, right: 100 },
            shading: { type: ShadingType.CLEAR, fill: index === 0 ? 'EEF0FB' : 'FFFFFF' },
            children: [new Paragraph({ children: [new TextRun({ text: String(value), bold: index === 0 })] })],
          })),
        })),
      }));
    }
  }
  return Packer.toBuffer(new Document({
    creator: 'Cowork Activation Program',
    styles: {
      default: { document: { run: { font: 'Arial', size: 22 } } },
      paragraphStyles: [
        { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal',
          run: { font: 'Arial', size: 36, bold: true, color: '000000' } },
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
          run: { font: 'Arial', size: 28, bold: true, color: '000000' },
          paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 } },
      ],
    },
    sections: [{
      properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
      children,
    }],
  }));
}

async function workbook(sheets) {
  const book = new ExcelJS.Workbook();
  book.creator = 'Cowork Activation Program';
  book.created = new Date('2026-11-27T12:00:00Z');
  book.modified = book.created;
  for (const [name, rows] of Object.entries(sheets)) {
    const sheet = book.addWorksheet(name);
    sheet.addRows(rows);
    sheet.views = [{ state: 'frozen', ySplit: 1 }];
    sheet.getRow(1).font = { name: 'Arial', bold: true, color: { argb: 'FFFFFFFF' } };
    sheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1B1F5E' } };
    sheet.eachRow((row, index) => {
      if (index === 1) return;
      row.eachCell(cell => {
        const formula = cell.type === ExcelJS.ValueType.Formula;
        const color = formula ? (cell.formula.includes('!') ? 'FF008000' : 'FF000000') : 'FF0000FF';
        cell.font = { name: 'Arial', size: 11, color: { argb: color } };
        if (typeof cell.value === 'number' || cell.type === ExcelJS.ValueType.Formula) cell.numFmt = '#,##0.00;(#,##0.00);"-"';
        if (typeof cell.value === 'number' && /probability|percent|%/i.test(String(rows[0][cell.col - 1]))) {
          cell.numFmt = '0.0%;(0.0%);"-"';
        }
      });
    });
    sheet.columns.forEach(column => { column.width = 26; });
    if (rows.length > 1) sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: rows.length, column: rows[0].length } };
  }
  const about = book.addWorksheet('About this data');
  about.addRows([
    ['Source', 'Status'], ['Cowork Activation Program', disclaimer],
    ['Scenario date', '2026-11-27; use the dates in each task, not the current reporting period.'],
    ['Values', 'All records and amounts are authored fixtures. Generated formulas retain editable formulas and cached sample results.'],
  ]);
  about.eachRow(row => row.font = { name: 'Arial', size: 11 });
  return Buffer.from(await book.xlsx.writeBuffer());
}

async function pack(slug, files) {
  if (!/^cowork-[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid lab slug: ${slug}`);
  const directory = path.join(root, 'labs', slug, 'assets');
  const entries = { ...files, 'PACK-README.txt': `${disclaimer}\nExtract this archive before uploading the documents named in the lab.\nDo not treat these files as connected applications or authoritative regulations.\n` };
  const manifest = [];
  for (const [name, value] of Object.entries(entries)) {
    if (name.includes('..') || path.isAbsolute(name) || name.includes('\\')) throw new Error(`Invalid pack entry: ${name}`);
    const bytes = Buffer.isBuffer(value) ? value : Buffer.from(value, 'utf8');
    entries[name] = bytes;
    const target = path.join(directory, ...name.split('/'));
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, bytes);
    manifest.push({ file: name, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
  }
  const metadata = { program: 'Cowork Activation Program', synthetic: true, files: manifest };
  entries['manifest.json'] = Buffer.from(`${JSON.stringify(metadata, null, 2)}\n`);
  await fs.writeFile(path.join(directory, 'manifest.json'), entries['manifest.json']);
  await fs.writeFile(path.join(directory, 'lab-files.zip'), zipSync(entries, { level: 9 }));
}

module.exports = { word, workbook, pack, disclaimer };
