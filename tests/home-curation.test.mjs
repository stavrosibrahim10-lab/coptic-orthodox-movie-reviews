import test from 'node:test';
import assert from 'node:assert/strict';
import {curateHome,seasonFor} from '../public/home-curation.js';
const now=new Date('2026-12-04T18:00:00Z');
const movies=Array.from({length:40},(_,i)=>({id:'m'+i,reviewType:'published',editorialStatus:'published',theologicalApproval:'approved',verdict:'edifying',age:'7+',year:2026,genre:['Animation','Adventure','Drama'][i%3],publishedAt:'2026-11-28',themes:[{type:'positive',score:4,name:'Hope'}]}));
test('same day is deterministic, sections never duplicate and drafts are excluded',()=>{
 const draft={...movies[0],id:'draft',reviewType:'seed'};
 const result=curateHome([...movies,draft],now);
 assert.deepEqual(result,curateHome([...movies,draft],new Date('2026-12-04T23:00:00Z')));
 const ids=Object.values(result).filter(Array.isArray).flat().map(m=>m.id);
 assert.equal(ids.length,new Set(ids).size);assert.ok(!ids.includes('draft'));assert.equal(result.featured.length,4);
});
test('daily rotation changes and weekly film stays consistent',()=>{
 const a=curateHome(movies,now),b=curateHome(movies,new Date('2026-12-05T18:00:00Z'));
 assert.notDeepEqual(a.featured,b.featured);assert.deepEqual(a.weekly,b.weekly);
});
test('season and sparse catalog fallbacks',()=>{
 assert.match(seasonFor(now).title,/Nativity Fast/);
 assert.match(seasonFor(new Date('2027-05-01T18:00:00Z')).title,/Holy Week/);
 assert.equal(curateHome([],now).featured.length,0);
 assert.equal(curateHome([{...movies[0],theologicalApproval:'pending'}],now).weekly.length,0);
});
