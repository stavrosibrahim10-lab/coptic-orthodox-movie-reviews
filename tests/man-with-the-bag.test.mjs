import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {moviePath,movieSearchMatches,reviewStatus,warningFinding} from '../public/discovery.js';
import {isChristmasMovie} from '../public/christmas.js';
import {supplementalContentEvidenceById} from '../public/family-review-ratings.js';
import {verificationLevel} from '../public/verification.js';
import {scriptureQuotes} from '../public/scripture-quotes.js';

for(const [file,names] of [
 ['seed-reviews','seedReviews'],['movie-catalog','movieCatalog'],
 ['poster-manifest','posterManifest'],['content-evidence','contentEvidenceById'],
 ['family-advisories','familyAdvisoryLabels,getFamilyAdvisories']
]){
 const code=readFileSync(new URL('../public/'+file+'.js',import.meta.url),'utf8');
 vm.runInThisContext(code+'\n;Object.assign(globalThis,{'+names+'});',{filename:file});
}
const {allMovies,reviewedDetail}=await import('../public/app.js');

test('new review renders once at the canonical URL and is searchable without a false verification badge',()=>{
 const movies=allMovies();
 const matches=movies.filter(m=>moviePath(m)==='/movies/the-man-with-the-bag-2026/');
 assert.equal(matches.length,1);
 const [review]=matches;
 assert.equal(review.id,'film-the-man-with-the-bag-2026');
 assert.equal(review.verdict,'neutral');
 assert.equal(review.age,'10+');
 assert.ok(movieSearchMatches(review.title,'man with the bag'));
 assert.ok(isChristmasMovie(review));
 assert.match(reviewStatus(review),/Provisional/);
 assert.equal(verificationLevel(review.id),'none');
 const html=reviewedDetail(review);
 assert.match(html,/Content findings/);
 assert.match(html,/St\. John Chrysostom/);
 assert.match(html,/Ephesians 4:28/);
 assert.match(html,/Witchcraft/);
 assert.doesNotMatch(html,/Research pending|verification-tag|\[object Object\]|\bundefined\b/);
 for(const parallel of review.biblicalParallels)assert.ok(scriptureQuotes[parallel.scriptureReference.replaceAll('–','-')]);
 for(const key of ['sexual_content','language','violence','spiritual_material','substance_use','moral_themes']){
   assert.ok(warningFinding(review,key,supplementalContentEvidenceById[review.id]));
 }
});
