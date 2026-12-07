const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const matter = require('gray-matter');
const { labSourcePath } = require('./lab-files');
const { fencedPrompts } = require('./lab-audit');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const document = matter(fs.readFileSync(labSourcePath(root, 'workflows-autonomous'), 'utf8'));
const readme = read('labs/workflows-autonomous/README.md');
const missions = document.data.mission_lab.missions;
const steps = missions.flatMap(mission => mission.steps);
const instructions = JSON.stringify(document.data.mission_lab);
const modern = [instructions, document.content, readme];
const classic = matter(read('_labs/mcs-workflows-latest.md')).content;
const classicReadme = read('labs/mcs-workflows-latest/README.md');
const normalize = text => text.replace(/\r\n/g, '\n')
  .replace(/^(#{1,6})\s+[\p{Extended_Pictographic}\uFE0F\u200D]+\s+/gmu, '$1 ')
  .replace(/\]\(#[\uFE0F-]+/g, '](#').trim();
const fences = text => fencedPrompts(text.split(/\r?\n/)).map(prompt => prompt.trim());

test('workflow portable copies and every mission prompt stay synchronized', () => {
  assert.equal(document.data.lab_format, 'missions');
  assert.equal(normalize(readme), normalize(document.content));
  assert.equal(normalize(classicReadme), normalize(classic));
  const prompts = steps.filter(step => step.prompt).map(step => step.prompt.trim());
  assert.ok(prompts.length > 10);
  for (const copy of [document.content, readme]) {
    assert.deepEqual(fences(copy), prompts);
  }
});

test('prepared workflow includes required connections without runner-specific setup gates', () => {
  for (const copy of [...modern, classic, classicReadme]) {
    assert.doesNotMatch(copy, /Only the flow's owner|Create a copy|sender restriction|repeat all connection and dispatch checks/i);
  }
  const explore = missions.find(mission => mission.id === 'isolate');
  assert.equal(explore.steps.length, 2);
  assert.match(explore.steps[0].instruction, /Workflows → Order Management Workflow → Build/);
  assert.match(explore.steps[1].instruction, /Classify/);
  assert.doesNotMatch(JSON.stringify(explore), /owner|restriction/i);
  assert.match(explore.steps[0].instruction, /Select each node on the canvas, including nodes in every branch/);
  assert.match(explore.steps[0].instruction, /Human review\*\* connection may not be created by default/);
  assert.match(document.data.mission_lab.self_setup, /Import/);
});

test('email trigger and approval connections are configured before first publication', () => {
  for (const copy of [...modern, classic, classicReadme]) {
    assert.match(copy, /When a new email arrives\*\* from \*\*Office 365 Outlook\*\*, not \*\*Outlook\.com\*\*/);
    assert.match(copy, /Where a \*\*Connection\*\* field is shown/);
    const humanReview = modern.includes(copy) ? 'select **Create new connection** in **Connection**, complete the setup' : 'create its connection manually';
    assert.ok(copy.includes(humanReview), 'Explain how to create the Human review connection');
    assert.match(copy, /Resolve missing-connection warnings on all nodes before publishing/);
    assert.match(copy, /an unconnected node can block publication even if your next test uses another branch/);
    assert.match(copy, /If publishing reports a missing connection, open the named node, create or select its connection/);
    assert.ok(copy.indexOf(humanReview) < copy.indexOf('Confirm every node that requires a connection'),
      'Create the Human review connection before the first email workflow publication');
  }
});

test('model configuration, sample test and publication keep distinct controls and progress IDs', () => {
  const route = missions.find(mission => mission.id === 'route');
  const [configure, sample, publish] = route.steps;
  assert.deepEqual(route.steps.map(step => step.id), ['route-configure', 'route-1', 'route-2', 'route-3', 'route-4', 'route-5']);
  assert.equal(configure.prompt, undefined);
  assert.match(sample.prompt, /500 units of Product A/);
  assert.doesNotMatch(configure.instruction + sample.instruction, /Show me/i);
  assert.match(configure.screenshot.alt, /GPT 6 Sol.*Body token/);
  assert.match(sample.screenshot.alt, /Run node.*Body test input.*Quote Request/);
  assert.match(publish.instruction, /Save.*Publish.*Enabled/s);
  for (const copy of [configure.instruction + sample.instruction, document.content, readme, classic, classicReadme,
    read('_labs/mcs-workflows.md'), read('labs/mcs-workflows/README.md')]) {
    assert.match(copy, /Configure\*\*.*Input to classify\*\*.*GPT 6 Sol\*\*.*Leave the \*\*Body\*\* token/s);
    assert.match(copy, /Run node\*\*\. Under \*\*When a new email arrives\*\*.*paste.*\*\*Body\*\*.*\*\*Run\*\*/);
    assert.match(copy, /Output\*\*.*Quote Request\*\*.*no email was sent/);
  }
  for (const { screenshot } of [configure, sample]) {
    for (const src of [screenshot.src, screenshot.src_dark]) {
      const bytes = fs.readFileSync(path.join(root, src));
      assert.equal(bytes.toString('ascii', 12, 16), 'VP8L');
      const dimensions = bytes.readUInt32LE(21);
      assert.deepEqual([(dimensions & 0x3fff) + 1, ((dimensions >>> 14) & 0x3fff) + 1],
        [screenshot.width, screenshot.height]);
    }
  }
});

test('workflow agent and tool instructions identify the correct editing surface', () => {
  for (const copy of [...modern, classic, classicReadme]) {
    assert.doesNotMatch(copy, /inline agent|Confirm calendar writes target/i);
    assert.match(copy, modern.includes(copy) ? /choose \*\*New agent for this workflow\*\*/ : /choose the option to create a new agent in this workflow/);
    assert.match(copy, /agent's \*\*Tools\*\* (?:section|list)/);
    assert.match(copy, /not (?:add them )?as separate connector nodes/);
    assert.match(copy, /Open the \[Microsoft To Do app\]\(https:\/\/to-do\.office\.com\/\), (?:select your|go to the) \*\*Tasks\*\* list/);
  }
});

test('activity guidance separates opening a workflow run from inspecting its diagram', () => {
  for (const copy of [...modern, classic, classicReadme]) {
    assert.match(copy, /Workflows → To Do Time Block\*\*, then select \*\*Activity\*\*/);
    assert.match(copy, /open the run that started after you created the test task/);
    assert.match(copy, /run can take a few minutes to appear/);
    assert.match(copy, /In the run diagram, (?:follow|select) \*\*Trigger → Apply to each → Agent\*\*/);
    assert.match(copy, /Workflows → Order Management Workflow\*\*, then select \*\*Activity\*\*/);
    assert.match(copy, /open the run that started after you sent the test email/);
    assert.doesNotMatch(copy, /\*\*Activity → Classify/);
  }
});

test('connections are reused and approval reflects the actual Outlook card', () => {
  for (const copy of [...modern, classic, classicReadme]) {
    assert.match(copy, /connection to resolve and reuse it/);
    assert.match(copy, /Only if it is missing or incorrect/);
    assert.match(copy, /\*\*Yes\*\* under \*\*Approve\*\*/);
    assert.match(copy, /\*\*No → Submit\*\*/);
    assert.match(copy, /Reply to email\*\* is skipped/);
  }
  for (const slug of ['mcs-workflows-latest', 'mcs-workflows']) {
    for (const file of [`_labs/${slug}.md`, `labs/${slug}/README.md`]) {
      const copy = read(file);
      assert.match(copy, /\*\*Yes\*\* under \*\*Approve\*\*/);
      assert.match(copy, /Wait for operations to load before choosing \*\*Done\*\*/);
      assert.match(copy, /\*\*Send draft message\*\*/);
    }
  }
});

test('the core teaches approval and outcomes without training-environment cleanup chores', () => {
  for (const copy of modern) {
    assert.match(copy, /Subject filter/);
    assert.match(copy, /\*\*If\/Else\*\* node checks your answer: \*\*Yes\*\* leads to \*\*Reply to email\*\*/);
    assert.match(copy, /Run node/);
    assert.match(copy, /received reply/i);
    assert.doesNotMatch(copy, /Check ownership|CC\/BCC|consume.*credits|self-only|sender restriction|Workflow disabled|Disable\/reload|then disable|Running\/Waiting|Credit usage|with the workflow disabled afterwards/i);
  }
  assert.ok(!missions.some(mission => mission.id === 'stop'));
  assert.equal(document.data.mission_lab.finish.cleanup, undefined);
});

test('task planning starts the required core with pacing aligned to the classic lab', () => {
  const core = missions.filter(mission => !mission.optional);
  assert.equal(core[0].id, 'time-block');
  assert.deepEqual(core.map(mission => mission.minutes), [25, 5, 5, 10]);
  assert.equal(core.reduce((sum, mission) => sum + mission.minutes, 0), 45);
  assert.equal(document.data.duration, 45);
  assert.equal(document.data.duration, matter(read('_labs/mcs-workflows-latest.md')).data.duration);
  assert.match(document.data.mission_lab.pacing, /45 minutes/);
  assert.match(document.data.mission_lab.pacing, /up to 60 minutes if you are new to the workflow designer/);
  for (const copy of [classic, classicReadme]) {
    assert.match(copy, /45 minutes, or up to 60 minutes if you are new to the workflow designer/);
  }
  for (const copy of [document.content, readme]) {
    assert.match(copy, /\| 45 minutes core \|/);
    assert.match(copy, /take about 45 minutes/);
    const minutes = [...copy.matchAll(/^\*\*(\d+) minutes ·/gm)].map(match => Number(match[1]));
    assert.deepEqual(minutes, core.map(mission => mission.minutes));
    assert.doesNotMatch(copy, /30.minute|30 minutes/);
  }
  assert.deepEqual(missions.map(mission => mission.verb), [
    'Automate tasks', 'Inspect routing', 'Classify email', 'Review replies',
    'Handle inventory', 'Generate quotes',
  ]);
  assert.deepEqual(missions.filter(mission => mission.optional).map(mission => mission.id), ['inventory', 'specialist']);
  assert.match(core[0].check.question, /Title token/);
});

test('maintainer evidence stays out of learner-facing text', () => {
  assert.equal(document.data.mission_lab.validation, undefined);
  for (const copy of modern) {
    assert.doesNotMatch(copy, /fresh.account|What was tested|earlier.run illustrations|verified run|tested card|credit totals/i);
  }
});

test('workflow outputs require persisted records, genuine tool data and self-only dispatch', () => {
  for (const copy of modern) {
    assert.match(copy, /Next Friday/);
    assert.match(copy, /timezones/);
    assert.match(copy, /Created On/);
    assert.match(copy, /stale/i);
    assert.match(copy, /Send draft message/);
    assert.match(copy, /actual quote/);
    assert.match(copy, /read_query/);
  }
  assert.ok(fences(document.content).some(prompt => prompt.includes('Create exactly one Task row')));
});

test('mission screenshot illustrations have existing light and dark pairs', () => {
  for (const shot of steps.map(step => step.screenshot).filter(Boolean)) {
    for (const src of [shot.src, shot.src_dark]) {
      assert.ok(src, 'Every mission illustration needs both themes');
      assert.ok(fs.existsSync(path.join(root, src)), src);
    }
  }
  assert.doesNotMatch(document.content, /^#{1,6}.*\p{Extended_Pictographic}/mu);
});
