import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {marvelCatalog,catalogFilmKey} from '../public/marvel-catalog.js';
import {verificationLevel} from '../public/verification.js';

// Use the same browser globals and rendering path as the static site build.
for(const [file,names] of [
  ['seed-reviews','seedReviews'],['movie-catalog','movieCatalog'],
  ['poster-manifest','posterManifest'],['content-evidence','contentEvidenceById'],
  ['family-advisories','familyAdvisoryLabels,getFamilyAdvisories']
]){
  const code=readFileSync(new URL('../public/'+file+'.js',import.meta.url),'utf8');
  vm.runInThisContext(code+'\n;Object.assign(globalThis,{'+names+'});',{filename:file});
}
const {allMovies,home,reviewedDetail,setPublishedForBuild}=await import('../public/app.js');

test('each Marvel film has one complete public review and the correct verification badge',()=>{
  const movies=allMovies();
  for(const film of marvelCatalog){
    const matches=movies.filter(m=>catalogFilmKey(m)===catalogFilmKey(film));
    assert.equal(matches.length,1,film.id);
    const [review]=matches;
    assert.ok(review.verdict && review.age && review.reflection && review.questions.length,film.id);
    const html=reviewedDetail(review);
    assert.match(html,/Content findings/);
    assert.equal(html.split('verification-tag').length-1,verificationLevel(film.id)==='personal'?1:0,film.id);
    assert.doesNotMatch(html,/Research pending|\[object Object\]|\bundefined\b/);
  }
});

test('a Studio publication with a legacy ID replaces its matching seed and keeps its own edits',t=>{
  const iron=allMovies().find(m=>m.id==='marvel-2008-iron-man');
  t.after(()=>setPublishedForBuild([]));
  setPublishedForBuild([{...iron,id:'legacy-iron-man',reflection:'Edited Studio reflection'}],{}, {'legacy-iron-man':'personal'});
  const matches=allMovies().filter(m=>catalogFilmKey(m)===catalogFilmKey(iron));
  assert.equal(matches.length,1);
  const html=reviewedDetail(matches[0]);
  assert.match(html,/Edited Studio reflection/);
  assert.match(html,/Personally Screened/);
  assert.match(html,/Content findings/);
});

test('Doomsday is a single complete new release with the owner-confirmed personal screening badge',()=>{
  const matches=allMovies().filter(m=>m.id==='marvel-2026-avengers-doomsday');
  assert.equal(matches.length,1);
  const [review]=matches;
  assert.equal(review.title,'Avengers: Doomsday');
  assert.equal(review.year,2026);
  assert.equal(review.verdict,'neutral');
  assert.equal(review.age,'16+');
  assert.equal(review.officialRating,'PG-13');
  assert.equal(verificationLevel(review.id),'personal');
  assert.ok(review.biblicalParallels.length>=5);
  assert.ok(review.questions.length>=5);
  const screening=review.themes.find(theme=>theme.name==='LGBTQ Themes & Messaging');
  assert.equal(screening.score,0);
  assert.match(screening.evidence,/not a guarantee of absence/);
  assert.ok(screening.references.some(ref=>ref.url.includes('advocate.com')));
  assert.match(reviewedDetail(review),/Provisional assessment/);
  assert.match(reviewedDetail(review),/Personally Screened/);
  assert.doesNotMatch(reviewedDetail(review),/Independently Verified/);
});


test('homepage displays exactly four movie cards in newest release order',()=>{
 const html=home(new Date('2026-12-20T18:00Z'));
 const cards=[...html.matchAll(/<a class="movie-card" href="([^"]+)">/g)].map(match=>match[1]);
 assert.deepEqual(cards,[
  '/movies/avengers-doomsday-2026/',
  '/movies/zero-a-d-the-birth-of-christ-2026/',
  '/movies/the-man-with-the-bag-2026/',
  '/movies/the-cat-in-the-hat-2026/'
 ]);
 assert.match(html,/Latest releases/);
 assert.match(html,/Browse movies/);
});

test('homepage release posters are present in server-rendered HTML with eager loading',()=>{
 const html=home(new Date('2026-12-20T18:00Z'));
 const images=[...html.matchAll(/<img loading="eager" fetchpriority="high"[^>]*src="https:\/\/image\.tmdb\.org\/t\/p\/w500\/[^"]+"/g)];
 assert.equal(images.length,4);
});
