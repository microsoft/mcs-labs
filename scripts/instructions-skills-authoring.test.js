const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');
const { labSourcePath } = require('./lab-files');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const page = matter(read(labSourcePath(root, 'instructions-skills-authoring')));
const readme = read(path.join(root, 'labs', 'instructions-skills-authoring', 'README.md'));
const mission = id => page.data.mission_lab.missions.find(item => item.id === id);
const step = (id, index) => mission(id).steps.find(item => item.id === `${id}-${index}`);
const copies = instruction => [instruction, page.content, readme];

test('skills lab names the RFP consistently and describes the attachment button without an invented label', () => {
  const asset = 'assets/01-westbrook-permitting-portal.md';
  const downloads = [`(${asset}?raw=true)`, `(../instructions-skills-authoring/${asset}?raw=true)`];
  assert.ok(fs.existsSync(path.join(root, 'labs', 'instructions-skills-authoring', asset)));
  assert.equal(step('test', 2).title, 'Attach the RFP and request a proposal');
  const bodies = [
    page.content, readme,
    read(path.join(root, '_labs', 'mcs-skills-authoring.md')),
    read(path.join(root, 'labs', 'mcs-skills-authoring', 'README.md')),
  ];
  for (const copy of [JSON.stringify(page.data.mission_lab), ...bodies]) {
    assert.doesNotMatch(copy, /sollic?itation|Upload images and files|More options|composer/i);
    assert.match(copy, /\*\*\+\*\* button/);
  }
  for (const copy of [step('test', 2).instruction, ...bodies]) {
    assert.ok(downloads.some(link => copy.includes(link)));
  }
});

test('skills lab groups related clicks without merging conversation turns or renumbering retained progress', () => {
  const expected = {
    configure: [2, 4, 5], inspect: [2, 4], test: [2, 3, 4], verify: [1, 3],
    author: [2, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    explore: [1, 2, 4, 5, 7],
  };
  assert.equal(page.data.mission_lab.missions.reduce((sum, item) => sum + item.steps.length, 0), 27);
  for (const [id, indexes] of Object.entries(expected)) {
    assert.deepEqual(mission(id).steps.map(item => item.id), indexes.map(index => `${id}-${index}`));
  }
  assert.match(step('test', 2).instruction, /attach it.*then send/);
  assert.match(step('author', 4).instruction, /attach only.*then send the full block/);
  const template = read(path.join(root, '_includes', 'lab-missions.html'));
  assert.match(template, /assign step_id = step\.id \| default: step_id/);
});

test('skills lab preserves exact prompts in both readable copies', () => {
  const prompts = page.data.mission_lab.missions.flatMap(item => item.steps.filter(step => step.prompt).map(step => step.prompt));
  assert.equal(prompts.length, 18);
  for (const prompt of prompts) {
    for (const copy of [page.content, readme]) {
      assert.ok(copy.includes('```text\n' + prompt + '\n```'), `Missing exact prompt: ${prompt.slice(0, 70)}`);
    }
  }
});

test('skills lab connects Work IQ only when it is not already connected', () => {
  for (const copy of copies(step('configure', 4).instruction)) {
    assert.match(copy, /a green check with the connection name means it's already connected/);
    assert.match(copy, /If there's no green check, open \*\*Connection\*\*, sign in with your lab account and select \*\*Done\*\*/);
    assert.doesNotMatch(copy, /\*\*Done\*\* stays disabled/);
  }
});

test('skills lab separates skill upload, saving, and publication', () => {
  for (const copy of copies(step('inspect', 2).notice)) {
    assert.match(copy, /Draft\*\* badge can remain on a saved, unpublished agent/);
  }
});

test('skills lab waits for first save, then attaches the process in a new Preview chat', () => {
  for (const copy of copies(step('author', 2).instruction)) {
    assert.match(copy, /first save finish/);
    assert.match(copy, /return you to \*\*Build\*\*/);
  }
  assert.match(step('author', 2).instruction, /Instructions empty/);
  // Keep the attachment visible with its dependent prompt, never only in collapsed help.
  assert.equal(step('author', 4).title, 'Attach the process and generate the Skill package');
  for (const copy of copies(step('author', 4).instruction)) {
    assert.match(copy, /open \*\*Preview\*\* and select \*\*New chat\*\*/i);
    assert.match(copy, /attach only `project-intake-process-v2\.docx`/);
  }
});

test('skills lab uses a shared package and checks actual proposal artifacts in both editions', () => {
  const download = /\]\((?:\.\.\/instructions-skills-authoring\/)?assets\/rfp-response\.zip\?raw=true\)/;
  assert.match(step('inspect', 2).instruction, download);
  const bodies = [
    page.content, readme,
    read(path.join(root, '_labs', 'mcs-skills-authoring.md')),
    read(path.join(root, 'labs', 'mcs-skills-authoring', 'README.md')),
  ];
  const trace = /`skill: rfp-response` under \*\*Input\*\*\. It shows which skill the agent selected\./;
  assert.match(step('test', 3).instruction, trace);
  assert.doesNotMatch(JSON.stringify(step('test', 3)), /Skill incomplete/);
  for (const copy of bodies) {
    assert.match(copy, download);
    assert.match(copy.replace(/\s+/g, ' '), trace);
    assert.doesNotMatch(copy, /Skill incomplete/);
    assert.doesNotMatch(copy, /\*\*Used skill: rfp-response\*\*/);
  }
  for (const text of [step('test', 4).instruction, ...bodies]) {
    const copy = text.replace(/\s+/g, ' ');
    assert.match(copy, /Download and open the Markdown proposal, the PDF, and `proposal-checks\.csv`/);
    assert.match(copy, /Check that the proposed fee is the same in the PDF and the Markdown/);
    assert.doesNotMatch(copy, /If execution details are shown/);
  }
  for (const text of [step('test', 4).instruction, page.content, readme]) {
    const copy = text.replace(/\s+/g, ' ');
    assert.match(copy, /Each row in `proposal-checks\.csv` is a gap the agent left for you to fill, such as `Marker: \[Insert submission date\]`/);
    assert.match(copy, /Pick one fact in the proposal.*check that it appears in \*\*references\/answer-library\.md\*\*/);
  }
  for (const text of bodies.slice(2)) {
    const copy = text.replace(/\s+/g, ' ');
    assert.match(copy, /If the CSV lists a line number, find that line in the Markdown/);
    assert.match(copy, /Pick one claim in the Markdown.*check it against the approved references/);
    assert.match(copy, /doesn't verify claims/);
  }
  for (const copy of copies(step('test', 4).notice)) {
    assert.match(copy, /It doesn't check whether claims are true/);
  }
});

test('proposal skill uses its bundled checker for CSV and host generation for PDF', () => {
  const skill = path.join(root, 'labs', 'instructions-skills-authoring', 'assets', 'rfp-response');
  const instructions = read(path.join(skill, 'SKILL.md')).replace(/\s+/g, ' ');
  assert.match(instructions, /python scripts\/check_proposal\.py proposal\.md -o proposal-checks\.csv/);
  assert.match(instructions, /Use the host's built-in PDF generation to render that same saved Markdown as a PDF/);
  assert.match(instructions, /Attach the Markdown proposal, PDF proposal, and `proposal-checks\.csv`/);
  assert.doesNotMatch(instructions, /\b(?:md_to_pdf\.py|playwright|chromium)\b/i);
  assert.deepEqual(fs.readdirSync(path.join(skill, 'scripts')), ['check_proposal.py']);
});

test('skills lab distinguishes artifact verification from hidden execution', () => {
  for (const copy of copies(step('verify', 3).instruction)) {
    assert.match(copy, /Compare it with \*\*4\. Evaluation criteria\*\* in the \*\*City of Westbrook RFP\*\* you attached/);
  }
  assert.match(step('explore', 5).notice, /Not visible does not mean unsupported/);
});

test('skills lab explicitly requests both snapshot formats and verifies durable files', () => {
  assert.equal(step('explore', 7).prompt, 'Export the latest snapshot as JSON and Markdown.');
  for (const copy of copies(step('explore', 7).notice)) {
    assert.match(copy, /now; the agent may not remember the snapshot later/);
  }
});

test('skills lab retains pacing and safety boundaries', () => {
  const missions = page.data.mission_lab.missions;
  assert.deepEqual(missions.map(item => item.id), ['configure', 'inspect', 'test', 'verify', 'author', 'explore']);
  assert.equal(missions.filter(item => !item.optional).reduce((sum, item) => sum + item.minutes, 0), 30);
  assert.equal(page.data.duration, 30);
  for (const item of missions) assert.equal(item.check.options.filter(option => option.correct).length, 1);
  assert.match(step('explore', 4).prompt, /Do not install packages, make network requests, run active-safe probes/);
  assert.match(page.data.mission_lab.finish.cleanup, /No publishing, scheduled jobs, or customer sends/);
});
