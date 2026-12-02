const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');
const yaml = require('js-yaml');
const { labSourcePath } = require('./lab-files');

const root = path.resolve(__dirname, '..');
const agenda = yaml.load(fs.readFileSync(path.join(root, '_data', 'agendas', 'ghcp-in-a-day.yml'), 'utf8'));
const workshop = readDocument('_workshops', 'ghcp-in-a-day');

function readDocument(folder, slug) {
  const file = folder === '_labs' ? labSourcePath(root, slug) : path.join(root, folder, `${slug}.md`);
  return matter(fs.readFileSync(file, 'utf8'));
}

test('the two workshop editions retain separate agendas and route to their own labs', () => {
  const successor = workshop.data.superseded_by;
  assert.equal(successor, 'copilot-agents-iad');
  assert.equal(workshop.data.deprecated_label, 'ARCHIVED');
  assert.equal(workshop.data.deprecated, true);
  assert.notEqual(workshop.data.unlisted, true);
  const current = readDocument('_workshops', successor).data;
  const modern = yaml.load(fs.readFileSync(path.join(root, '_data', 'agendas', `${successor}.yml`), 'utf8'));
  assert.equal(current.event_id, modern.event_id);
  assert.ok(current.order < workshop.data.order);
  const slots = schedule => schedule.map(({ type, time, duration }) => [type, time, duration]);
  assert.deepEqual(slots(modern.schedule), [
    ['session', '09:30', 30],
    ['session', '10:00', 15],
    ['module', '10:15', 15],
    ['module', '10:30', 15],
    ['lab', '10:45', 30],
    ['break', '11:15', 15],
    ['module', '11:30', 15],
    ['lab', '11:45', 45],
    ['break', '12:30', 60],
    ['module', '13:30', 15],
    ['lab', '13:45', 45],
    ['break', '14:30', 15],
    ['module', '14:45', 15],
    ['lab', '15:00', 30],
    ['module', '15:30', 15],
    ['lab', '15:45', 30],
    ['session', '16:15', 45],
  ]);
  const originalModules = new Map(agenda.schedule
    .filter(row => row.type === 'module')
    .map(row => [row.slug, row]));
  assert.deepEqual(
    modern.schedule.filter(row => row.type === 'module').map(row => row.slug),
    [...originalModules.keys()],
  );
  assert.deepEqual(current.labs, modern.schedule.filter(row => row.type === 'lab').map(({ slug, label }) => ({ slug, label })));
  for (const [index, row] of modern.schedule.entries()) {
    if (row.type === 'module') {
      const original = originalModules.get(row.slug);
      assert.equal(row.slides || readDocument('_modules', row.slug).data.slides, original.slides);
    }
    if (row.type !== 'lab') continue;
    assert.equal(readDocument('_labs', row.slug).data.lab_format, 'missions');
    assert.equal(modern.schedule[index - 1].lab, false);
    assert.equal(modern.schedule[index - 1].companion_lab, row.slug);
  }
});

test('GHCP workshop agenda titles match module pages and both lab copies', () => {
  for (const item of agenda.schedule.filter((entry) => ['module', 'lab'].includes(entry.type))) {
    const document = readDocument(item.type === 'module' ? '_modules' : '_labs', item.slug);
    assert.equal(item.title, document.data.title, `${item.label}: agenda and page title`);
    if (item.type !== 'lab') continue;

    const readme = fs.readFileSync(path.join(root, 'labs', item.slug, 'README.md'), 'utf8');
    assert.equal(document.content.match(/^# (.+)$/m)?.[1], item.title, `${item.label}: site heading`);
    assert.equal(readme.match(/^# (.+)$/m)?.[1], item.title, `${item.label}: GitHub heading`);
  }
});

test('GHCP workshop module lab cards, decks, and lab list match its agenda', () => {
  for (const [index, item] of agenda.schedule.entries()) {
    if (item.type !== 'module') continue;
    const module = readDocument('_modules', item.slug).data;
    const next = agenda.schedule[index + 1];
    if (next?.type === 'lab') {
      assert.equal(module.lab, next.slug, `${item.label}: associated lab`);
    }
    if (item.slug !== 'workflows') {
      assert.equal(item.slides, module.slides, `${item.label}: dedicated workshop slide deck`);
    }
    if (item.slides.startsWith('https://')) {
      assert.ok(new URL(item.slides).hostname, `${item.label}: external slide deck URL is valid`);
    } else {
      assert.ok(fs.existsSync(path.join(root, decodeURIComponent(item.slides).replace(/^\//, ''))),
        `${item.label}: slide deck exists`);
    }
  }

  assert.deepEqual(workshop.data.labs, agenda.schedule
    .filter((item) => item.type === 'lab')
    .map(({ slug, label }) => ({ slug, label })));
});

test('dedicated workshop modules preserve shared module and lab associations', () => {
  for (const [slug, lab] of [
    ['cowork', 'cowork-hands-on'],
    ['github-copilot-harness', 'mcs-github-harness'],
    ['instructions-and-descriptions', 'mcs-instructions'],
    ['agent-skills', 'mcs-skills'],
  ]) {
    assert.equal(readDocument('_modules', slug).data.lab, lab);
  }

  assert.equal(readDocument('_labs', 'mcs-github-harness').data.module, 'github-copilot-harness');
  for (const [slug, module] of [
    ['cowork-plugins-hands-on', 'ghcp-in-a-day-cowork'],
    ['mcs-skills-authoring', 'instructions-skills-runtime-and-sandbox'],
    ['mcs-hooks', 'metadata-and-hooks-deep-dive'],
  ]) {
    assert.equal(readDocument('_labs', slug).data.module, module);
    assert.equal(readDocument('_modules', module).data.lab, slug);
  }
});

test('Skills Authoring keeps one core use case and optional Skill-creation extra credit', () => {
  const document = readDocument('_labs', 'mcs-skills-authoring');
  const readme = fs.readFileSync(path.join(root, 'labs', 'mcs-skills-authoring', 'README.md'), 'utf8');
  assert.equal(document.data.duration, 30);

  for (const [source, content] of [['site', document.content], ['GitHub', readme]]) {
    const headings = [...content.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
    const core = headings.filter((heading) => heading.includes('Use Case #'));
    assert.equal(core.length, 1, `${source}: only one core use case`);
    assert.ok(core[0].endsWith('Use Case #1: Leveraging Skills in Copilot Studio agents'));
    const conclusions = headings.findIndex((heading) => heading.endsWith('Conclusions and recommendations'));
    const authoring = headings.findIndex((heading) =>
      heading.endsWith('Extra Credit: Create and test a Skill with Copilot Studio'));
    assert.ok(conclusions >= 0 && authoring > conclusions, `${source}: authoring follows conclusions`);
    assert.doesNotMatch(content, /Use Cases? #[234]|Use Case #\d.*workflows|Cowork|60.minute/i,
      `${source}: removed routes and outdated pacing are absent`);
    assert.match(content, /\| 300 \| Maker \| 30 minutes \|/, `${source}: core duration`);
    assert.match(content, /Extra-credit exercises are outside the 30-minute duration/);
    assert.match(content, /Optional extra credit\. Timebox: 25 minutes, outside the core lab/);
    assert.match(content, /westbrook-evaluation-weights\.png/, `${source}: core sandbox exercise retained`);
    assert.match(content, /##### Test 1: Complete missing intake details/);
    assert.match(content, /##### Test 2: Correct a complete intake summary/);
    assert.ok(headings.some((heading) => heading.endsWith('Extra Credit: Explore the agent harness')));
    assert.ok(headings.every((heading) => !heading.endsWith('Extra Credit: Generate with AI')));
  }
});
