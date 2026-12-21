import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {collectionMatches,franchiseMatches} from '../public/editorial-discovery.js';
import {isHumanReviewed} from '../public/discovery.js';
import {isChristmasMovie} from '../public/christmas.js';
import {scriptureUrl} from '../public/scripture-quotes.js';
for(const [file,names] of [['seed-reviews','seedReviews'],['movie-catalog','movieCatalog'],['poster-manifest','posterManifest'],['content-evidence','contentEvidenceById'],['family-advisories','familyAdvisoryLabels,getFamilyAdvisories']]){
 vm.runInThisContext(fs.readFileSync(new URL('../public/'+file+'.js',import.meta.url),'utf8')+'\n;Object.assign(globalThis,{'+names+'});');
}
const {allMovies,reviewedDetail}=await import('../public/app.js');
const movies=allMovies(), klaus=movies.find(m=>m.title==='Klaus');
test('Klaus review clearly distinguishes provisional status, actual source names and thematic patristic scope',()=>{
 const html=reviewedDetail(klaus), sources=html.slice(html.indexOf('<h2>Sources'));
 assert.match(html,/Provisional assessment/);assert.doesNotMatch(html,/Independently Verified|verification-tag/);
 assert.match(html,/Thematic connection.*Matthew 14:13–21.*Matthew 6:3–4/);
 for(const domain of ['commonsensemedia.org','bbfc.co.uk','pluggedin.com','catenabible.com'])assert.ok(sources.includes(domain),domain);
 assert.match(sources,/Plugged In/);
});
test('Reviewed only reflects authentic publication flags, not verification overrides or partial approvals',()=>{
 assert.equal(isHumanReviewed(klaus),false);
 const complete={...klaus,reviewType:'published',theologicalApproval:'approved',contentVerification:'editor_checked',editorialStatus:'published'};
 assert.equal(isHumanReviewed(complete),true);
 assert.match(reviewedDetail(complete),/class="tag reviewed-tier">Reviewed/);
 assert.equal(isHumanReviewed({...complete,contentVerification:'pending'}),false);
});
test('franchises and curated collections use catalog films and do not silently confer approval',()=>{
 assert.equal(franchiseMatches(movies.find(m=>m.title==='Toy Story'),'pixar'),true);
 assert.equal(franchiseMatches(klaus,'pixar'),false);
 assert.equal(franchiseMatches(movies.find(m=>m.title==='Iron Man'),'marvel',true),true);
 for(const key of ['family','young','lent','christmas','saints'])assert.ok(movies.some(m=>collectionMatches(m,key,isChristmasMovie)),key);
 assert.equal(collectionMatches({title:'Klaus',age:'13+',verdict:'edifying'},'young',isChristmasMovie),false);
 assert.match(scriptureUrl('Matthew 6:3–4',false,'NKJV'),/version=NKJV$/);
});
test('no primary Wrapped links, archive preserved in footer',()=>{
 const index=fs.readFileSync(new URL('../public/index.html',import.meta.url),'utf8');
 const app=fs.readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
 assert.doesNotMatch(index.match(/<nav class="desktop-nav"[\s\S]*?<\/nav>/)[0],/Wrapped/);
 assert.doesNotMatch(app.match(/nav\.innerHTML='[^']+'/)[0],/Wrapped/);
 assert.match(index.match(/<footer[\s\S]*?<\/footer>/)[0],/wrapped\/2026/);
 const queue=fs.readFileSync(new URL('../editorial/core-human-review-queue.md',import.meta.url),'utf8');
 assert.equal((queue.match(/\| Pending human review \|/g)||[]).length,25);
});
