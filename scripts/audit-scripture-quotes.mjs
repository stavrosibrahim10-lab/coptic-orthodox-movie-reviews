import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {supplementalReviews} from '../public/family-review-ratings.js';
import {scriptureUrl} from '../public/scripture-quotes.js';
import {nkjvQuote} from '../public/nkjv-licensed-quotes.js';

const root = fileURLToPath(new URL('../',import.meta.url));
export function normalizeReference(value) {
  return typeof value==='string'?value.trim().replace(/[–—]/g,'-').replace(/\s*-\s*/g,'-').replace(/\s+/g,' '):'';
}
export function collectReferences(reviews) {
  const refs=new Map();
  function add(value,id) {
    const ref=normalizeReference(value);
    if(!ref)return;
    if(!refs.has(ref))refs.set(ref,new Set());
    refs.get(ref).add(id);
  }
  for(const review of reviews) {
    const id=review.id||review.title||'unknown';
    add(review.themeScripture?.reference,id);
    for(const ref of review.scripture||[])add(ref,id);
    for(const item of review.biblicalParallels||[])add(item.scriptureReference,id);
  }
  return refs;
}
export function repositoryReviews() {
  const seedText=fs.readFileSync(resolve(root,'public/seed-reviews.js'),'utf8');
  const match=seedText.match(/const seedReviews = (\[[\s\S]*\]);\s*$/);
  if(!match)throw Error('Seed format changed; update Scripture audit.');
  const seed=JSON.parse(match[1]);
  const dir=resolve(root,'editorial');
  const drafts=fs.readdirSync(dir).filter(n=>/^review-drafts-.*\.json$/.test(n)).sort().flatMap(n=>JSON.parse(fs.readFileSync(resolve(dir,n),'utf8')));
  return [...seed,...supplementalReviews,...drafts,{id:'site-guiding-passages',scripture:['Philippians 4:8','John 15:13','Luke 15:11-32']}];
}
export function scriptureCoverage(reviews=repositoryReviews(), lookup=nkjvQuote) {
  const refs=collectReferences(reviews);
  return [...refs].sort(([a],[b])=>a.localeCompare(b, 'en', {numeric:true})).map(([reference, ids])=>({
    reference,catenaUrl:scriptureUrl(reference),recordCount:ids.size,wholeChapter:!reference.includes(':'),hasText:!!lookup(reference)
  }));
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const rows=scriptureCoverage();
  const ready=rows.filter(r=>r.hasText).length;
  console.log(JSON.stringify({total:rows.length,withText:ready,missing:rows.length-ready,wholeChapters:rows.filter(r=>r.wholeChapter).map(r=>r.reference),passages:rows},null,2));
  if(process.argv.includes('--require-complete')&&ready!==rows.length)process.exitCode=1;
}
