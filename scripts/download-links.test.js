const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { labSlugFromSource } = require('./lab-files.js');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'assets', 'js', 'download-links.js'), 'utf8');
const origin = 'https://microsoft.github.io';
const labsBase = `${origin}/mcs-labs/labs/`;
const page = `${labsBase}instructions-skills-authoring/?event=copilot-agents-iad#inspect`;

function anchor(href, attributes = {}) {
  const attrs = { href, ...attributes };
  return {
    attrs,
    getAttribute: (name) => (name in attrs ? attrs[name] : null),
    hasAttribute: (name) => name in attrs,
    setAttribute: (name, value) => { attrs[name] = value; },
  };
}

// Runs the browser script against a fake page and returns which anchors it marked.
function run(hrefs, location = page) {
  const anchors = hrefs.map((href) => (typeof href === 'string' ? anchor(href) : href));
  vm.runInNewContext(source, {
    URL,
    location: { href: location, origin: new URL(location).origin },
    document: { readyState: 'complete', querySelectorAll: () => anchors },
  });
  return anchors.map((a) => 'download' in a.attrs);
}

test('lab material links save instead of opening', () => {
  const links = [
    'assets/01-westbrook-permitting-portal.md?raw=true',
    'assets/rfp-response.zip?raw=true',
    '../instructions-skills-authoring/assets/01-westbrook-permitting-portal.md?raw=true',
    'assets/skill-generation/skill-generation-materials-v3.zip',
    '/mcs-labs/labs/mcs-github-harness/assets/knowledge-documents/Manual.PDF',
    `${labsBase}mcs-agent-integration/assets/zava-stock-policy.zip`,
    'EvaluationAlwaysFail.csv',
    '../agent-builder-m365/Contoso_Grand_Hotel_Performance_Report.pdf#page=2',
  ];
  assert.deepEqual(run(links), links.map(() => true));
});

test('other links keep their normal behaviour', () => {
  const links = [
    // Browsers ignore `download` across origins, so these are left as they are.
    'https://github.com/microsoft/mcs-labs/raw/refs/heads/main/labs/x/assets/pack.zip',
    'https://raw.githubusercontent.com/microsoft/mcs-labs/main/labs/x/Report.pdf',
    'https://example.com/mcs-labs/labs/x/assets/pack.zip',
    // Pages, lab text files outside assets/, images and files outside a lab folder.
    '../other-lab/README.md',
    'notes.md',
    'assets/diagram.png',
    '/mcs-labs/presentations/overview.pptx',
    '/mcs-labs/labs/other-lab/',
    '#inspect',
    'mailto:labs@example.com',
    'http://[bad',
  ];
  assert.deepEqual(run(links), links.map(() => false));
});

test('an author-chosen download attribute is not overwritten', () => {
  const custom = anchor('assets/rfp-response.zip', { download: 'my-skill.zip' });
  run([custom]);
  assert.equal(custom.attrs.download, 'my-skill.zip');
});

// Links in the labs' site copies that point at a file the site publishes from labs/.
function hostedFileLinks() {
  const prefix = '/mcs-labs/labs/';
  const links = [];
  for (const name of fs.readdirSync(path.join(root, '_labs')).filter((f) => f.endsWith('.md'))) {
    const slug = labSlugFromSource(name);
    const text = fs.readFileSync(path.join(root, '_labs', name), 'utf8');
    const targets = [...text.matchAll(/\]\(\s*<?([^)\s>]+)/g), ...text.matchAll(/\bhref="([^"]+)"/g)]
      .map((m) => m[1]);
    for (const target of new Set(targets)) {
      let file;
      try {
        const url = new URL(target, `${labsBase}${slug}/`);
        if (url.origin !== origin || !url.pathname.startsWith(prefix)) continue;
        file = path.join(root, 'labs', decodeURIComponent(url.pathname.slice(prefix.length)));
      } catch (e) {
        continue;
      }
      if (fs.existsSync(file) && fs.statSync(file).isFile()) links.push({ slug, target, file });
    }
  }
  return links;
}

test('every file a lab links from its own site is covered', () => {
  // Images render in the page and another lab's README is a page link; every other file is material.
  const material = hostedFileLinks()
    .filter(({ file }) => !/\.(?:png|jpe?g|gif|webp|svg|ico)$/i.test(file) && !/(?:README|index)\.(?:md|html?)$/i.test(file));
  assert.ok(material.length > 20, 'expected the labs to link downloadable files');
  const missed = material
    .filter(({ slug, target }) => !run([target], `${labsBase}${slug}/`)[0])
    .map(({ slug, target }) => `${slug}: ${target}`);
  assert.deepEqual(missed, [], 'these lab links open in the tab; extend assets/js/download-links.js');
});
