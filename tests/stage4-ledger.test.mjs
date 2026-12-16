import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import test from 'node:test';

const read = name => readFileSync(new URL('../editorial/' + name, import.meta.url), 'utf8');
const audit = fileURLToPath(new URL('../scripts/audit-review-completion.mjs', import.meta.url));
const ledger = read('review-completion.tsv').trimEnd().split('\n');

test('Stage 4 checkpoints agree', () => {
  const a = read('lgbtq-audit-checkpoint.json');
  const b = read('review-completion-checkpoint.json');
  assert.ok(a === b, 'Refresh both Stage 4 checkpoints in the same commit');
});

test('Every saved Stage 4 row is reproducible from the audit', () => {
  const generated = execFileSync(process.execPath, [audit, '--stage4'], {encoding:'utf8'}).trimEnd().split('\n');
  assert.equal(ledger.length, generated.length);
  assert.equal(new Set(ledger.slice(1).map(line => line.split('\t')[0])).size, 315);
  for (const [index, line] of generated.entries()) {
    assert.equal(ledger[index], line, 'Stale ledger row for ' + line.split('\t')[0]);
  }
});

test('Stage 4 audit counts match the saved ledger', () => {
  const [header, ...lines] = ledger;
  const keys = header.split('\t');
  const rows = lines.map(line => Object.fromEntries(line.split('\t').map((value, i) => [keys[i], value])));
  const summary = read('review-completion.md').split('\n');
  function check(label, count) {
    const entry = summary.find(line => line.startsWith('| ' + label + ' |'));
    assert.equal(entry, '| ' + label + ' | ' + count + ' |', 'Stale audit total for ' + label);
  }
  check('Unique catalog entries', rows.length);
  check('Entries without a numeric LGBTQ score in audited files', rows.filter(r => r.lgbtq_score === 'unverified').length);
  check('Entries with unresolved release screening', rows.filter(r => r.open_checks.includes('independent_screening_review_open')).length);
  check('Records passing every repository checklist item', rows.filter(r => !r.open_checks).length);
});
