import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {aboutPage} from '../public/about.js';

test('About is a single cohesive page with mission, framework, editorial standards and family guidance',()=>{
  const html=aboutPage('<blockquote>Scripture fixture</blockquote>');
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.equal((html.match(/id="review-approach"/g)||[]).length,1);
  const headings=['About The Orthodox Lens','Faith, film &amp; discernment','How we review films','Editorial standards &amp; accountability','Make movie night meaningful'];
  const positions=headings.map(title=>html.indexOf(title));
  assert.ok(positions.every((position,i)=>position>=0&&(i===0||position>positions[i-1])));
  assert.match(html,/Philippians 4:8/);
  assert.match(html,/Scripture fixture/);
  assert.match(html,/href="\/#browse"/);
});

test('the consolidated framework retains the full scoring rubric, verdicts and safeguards',()=>{
  const html=aboutPage('');
  for(const score of ['0/5','1/5','2/5','3/5','4/5','5/5','N/V'])assert.ok(html.includes(`scope="row">${score}<`));
  for(const word of ['Edifying','Neutral','Destructive','35%','30%','25%','10%','Not Recommended','not a clergy-approved review','father of confession','Missing evidence is not proof of absence','TMDB API'])assert.ok(html.includes(word),word);
  assert.match(html,/Age guidance is separate from the verdict/);
});

test('the desktop and mobile menus have one About entry and old methodology links resolve',()=>{
  const app=readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
  const index=readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
  const desktop=index.match(/<nav class="desktop-nav"[\s\S]*?<\/nav>/)[0];
  const mobile=app.match(/nav\.innerHTML='[^']+'/)[0];
  for(const nav of [desktop,mobile]){
    assert.equal((nav.match(/href="\/#about"/g)||[]).length,1);
    assert.doesNotMatch(nav,/href="\/#(?:method|about\/approach)"/);
  }
  assert.match(app,/route==='method'\?'about\/approach':route/);
  assert.match(app,/hash==='about'\|\|hash==='about\/approach'\)\?about\(\)/);
  assert.match(app,/getElementById\('review-approach'\)\.scrollIntoView\(\)/);
});
