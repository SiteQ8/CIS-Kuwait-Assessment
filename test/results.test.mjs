// Runs the script of docs/index.html without a browser, on a few stand-ins for the parts of the page it writes to.
// node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
const from = html.indexOf('const cisControls');
const script = html.slice(from, html.indexOf('</script>', from));

function open() {
  const parts = {};
  const part = () => ({ style: {}, dataset: {}, classList: { toggle() {} }, addEventListener() {}, value: '', textContent: '', innerHTML: '' });
  let click;
  const document = {
    documentElement: part(),
    getElementById: (id) => (parts[id] ||= part()),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: (type, fn) => { if (type === 'click') click = fn; }
  };
  const sheets = [];
  const XLSX = { utils: { book_new: () => ({}), aoa_to_sheet: (rows) => sheets.push(rows), book_append_sheet() {} }, writeFile() {} };
  const world = vm.createContext({ document, XLSX, window: { XLSX }, scrollTo() {} });
  vm.runInContext(`${script}\nthis.tool = { state, cisControls, calculate, nextControl, exportExcel };`, world);
  const { tool } = world;
  tool.state.answers = {};
  tool.cisControls.forEach((c) => { tool.state.answers[c.id] = { questions: {}, notes: '', completed: false }; });
  const answer = (id, values) => {
    values.forEach((v, n) => { tool.state.answers[id].questions[`q${id}_${n}`] = v; });
    tool.state.answers[id].completed = values.length === 4;
  };
  const press = (where) => click({ target: { closest: (q) => (q === '[data-go]' ? { dataset: { go: where } } : null) } });
  return { ...tool, parts, sheets, answer, press };
}

test('eighteen controls with four questions each, in both languages', () => {
  const { cisControls } = open();
  assert.equal(cisControls.length, 18);
  assert.equal(cisControls.reduce((n, c) => n + c.safeguards, 0), 153);
  for (const c of cisControls) {
    assert.equal(c.questions.length, 4, `control ${c.id}`);
    for (const q of c.questions) assert.ok(q.ar.endsWith('؟') && q.en.endsWith('?'), q.en);
  }
});

test('in place counts 100, partly 50, not in place 0, and what does not apply is left out', () => {
  const t = open();
  t.answer(11, ['100', '50', '0', '0']);
  t.answer(16, ['na', '50', 'na', '0']);
  t.answer(18, ['na', 'na', 'na', 'na']);
  const { scores, overall, completed } = t.calculate();
  assert.equal(scores[10].score, 38);
  assert.equal(scores[15].score, 25);
  assert.equal(scores[17].score, null);
  assert.equal(completed, 3);
  assert.equal(overall, 33);                    // 200 over the six answers that count
});

test('a control with a question left does not enter the overall score', () => {
  const t = open();
  t.answer(1, ['100', '100', '100', '100']);
  t.answer(2, ['0', '0']);
  assert.equal(t.calculate().overall, 100);
});

test('the results follow an answer that changes after the last control', () => {
  const t = open();
  t.cisControls.forEach((c) => t.answer(c.id, ['0', '0', '0', '0']));
  t.state.current = 17;
  t.nextControl();
  assert.equal(t.parts.overallScore.textContent, '0%');
  t.answer(15, ['100', '100', '100', '100']);
  t.press('results');
  assert.equal(t.parts.overallScore.textContent, '6%');
});

test('the Excel file has a line for each control, with its score and the notes', () => {
  const t = open();
  t.answer(11, ['100', '50', '0', '0']);
  t.state.answers[11].notes = 'Last restore test two years ago';
  t.exportExcel();
  const rows = t.sheets[0];
  assert.equal(rows.length, 19);
  assert.deepEqual([...rows[11]].slice(2), ['38%', 'مكتمل', 'Last restore test two years ago']);
});
