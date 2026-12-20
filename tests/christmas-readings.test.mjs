import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {isChristmasMovie,withChristmasReading} from '../public/christmas.js';
import {scriptureQuotes,isCatenaUrl} from '../public/scripture-quotes.js';
const library=vm.runInNewContext(readFileSync(new URL('../public/seed-reviews.js',import.meta.url),'utf8')+'\n;seedReviews');
const films=library.filter(isChristmasMovie);
test('ten Christmas reviews have distinct sourced scenes, Scripture and Catena readings',()=>{
  assert.equal(films.length,10);
  const titles=new Set();
  for(const film of films){
    const next=withChristmasReading(film,library);
    const [p]=next.biblicalParallels;
    titles.add(p.title);
    assert.ok(scriptureQuotes[p.scriptureReference.replaceAll('–','-')],film.title);
    assert.ok(isCatenaUrl(next.patristic.url),film.title);
    assert.ok(p.filmMoment.length>15 && p.reflection.length>100);
    assert.equal(new URL(p.sourceUrl).protocol,'https:');
    assert.equal(next.verdict,film.verdict);
    assert.equal(next.age,film.age);
  }
  assert.equal(titles.size,10);
});
test('preserve edits, intentional removals and published movie IDs',()=>{
  const id=films[0].id;
  const edited={id:'legacy',contentEvidenceId:id,biblicalParallels:[{title:'Editor text'}],patristic:null};
  assert.ok(isChristmasMovie(edited));
  assert.deepEqual(withChristmasReading(edited,library),edited);
  const removed={...edited,biblicalParallels:[]};
  assert.deepEqual(withChristmasReading(removed,library),removed);
  const unrelated={id:'other'};
  assert.equal(withChristmasReading(unrelated,library),unrelated);
});

test('both seasonal additions have a family question and the correct film source',()=>{
  for(const [id,ref,slug] of [
    ['film-david-2025','1 Samuel 16:7','david-2025'],
    ['film-king-of-kings','Luke 2:7','king-of-kings-2025']
  ]){
    const film=films.find(m=>m.id===id);
    const {biblicalParallels:[reading],patristic}=withChristmasReading(film,library);
    assert.equal(patristic.type,'verified_quote');
    assert.match(patristic.author,id==='film-david-2025'?/Gregory/:/Athanasius/);
    assert.equal(withChristmasReading({...film,patristic:null},library).patristic,null);
    assert.equal(reading.scriptureReference,ref);
    assert.match(reading.reflection,/\?$/);
    assert.equal(reading.sourceUrl,'https://www.pluggedin.com/movie-reviews/'+slug+'/');
  }
});

test('The Man with the Bag is in the Christmas collection without replacing its full review',async()=>{
 const {supplementalReviews}=await import('../public/family-review-ratings.js');
 const review=supplementalReviews.find(r=>r.id==='film-the-man-with-the-bag-2026');
 assert.ok(review);
 assert.ok(isChristmasMovie(review));
 assert.deepEqual(withChristmasReading(review,library),review);
});
