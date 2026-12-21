import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = path => readFileSync(new URL('../public/' + path, import.meta.url), 'utf8');

test('Wrapped remains available directly without desktop or mobile navigation links', () => {
  const html = read('index.html');
  const app = read('app.js');
  for (const source of [html, app]) {
    assert.doesNotMatch(source, /data-wrapped-nav|href\s*=\s*["'](?:https:\/\/theorthodoxlens\.org)?\/wrapped\/2026\/?["']/i);
  }
  const archive = read('wrapped/2026/index.html');
  assert.match(archive, /https:\/\/theorthodoxlens\.org\/wrapped\/2026\//);
  assert.match(archive, /Wrapped 2026/);
});
