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

test('pins take precedence and trending is based on supplied aggregate rankings',()=>{
 const a=curateHome(movies,now,{pins:['m0','m1','m2','m3'],trendingIds:['m39','m38','m37','m36','m35','m34','m33']});
 assert.deepEqual(new Set(a.featured.map(m=>m.id)),new Set(['m0','m1','m2','m3']));
 assert.ok(a.trending.length>0);
 assert.ok(a.trending.every(m=>['m39','m38','m37','m36','m35','m34','m33'].includes(m.id)));
 assert.equal(curateHome(movies,now,{trending:false,trendingIds:['m39']}).trending.length,0);
});

test('editorial baseline fills missing trending slots without fabricating popularity',()=>{
 const noData=curateHome(movies,now);
 assert.equal(noData.trending.length,0);
 assert.equal(noData.discoveryFallback.length,4);
 const remaining=movies.filter(m=>![...noData.weekly,...noData.featured].some(x=>x.id===m.id));
 const mixed=curateHome(movies,now,{trendingIds:[remaining[0].id,remaining[1].id]});
 assert.equal(mixed.trending.length,2);
 assert.equal(mixed.discoveryFallback.length,2);
 const ids=Object.values(mixed).filter(Array.isArray).flat().map(m=>m.id);
 assert.equal(ids.length,new Set(ids).size);
 assert.equal(curateHome(movies,now,{trending:false}).discoveryFallback.length,0);
 assert.equal(curateHome([],now).discoveryFallback.length,0);
});

test('low engagement discovery picks rotate across dates without quality ranking',()=>{
 const a=curateHome(movies,now),b=curateHome(movies,new Date('2026-12-05T18:00:00Z'));
 assert.notDeepEqual(a.discoveryFallback.map(m=>m.id),b.discoveryFallback.map(m=>m.id));
 assert.deepEqual(a.discoveryFallback,curateHome(movies,new Date('2026-12-04T23:00:00Z')).discoveryFallback);
});

import {newestReleases} from '../public/home-curation.js';
test('release dates use Eastern days, preserve status and exclude future films and drafts',()=>{
 const film={...movies[0],title:'Avengers: Doomsday',reviewType:'seed'};
 const earlier={...film,title:'Zero A.D.: The Birth of Christ'};
 const invalid=[{...film,title:'Unknown'}, {...film,title:'Impossible',releaseDate:'2026-02-30'},
   {...film,reviewType:'published',theologicalApproval:'pending',title:'Draft',releaseDate:'2026-12-16'}];
 assert.deepEqual(newestReleases([film,...invalid,earlier],new Date('2026-12-18T04:59Z')),[earlier]);
 const approved={...film,reviewType:'published'};
 assert.deepEqual(newestReleases([earlier,film,...invalid,approved],new Date('2026-12-18T05:00Z')),[approved,earlier]);
});


test('homepage latest releases are limited to the four newest dated films, regardless of verdict',()=>{
 const dates=['2026-11-06','2026-12-02','2026-12-11','2026-12-18','2026-09-25','2026-12-21'];
 const films=dates.map((releaseDate,i)=>({...movies[i],title:'Film '+i,releaseDate,reviewType:'seed',verdict:i===3?'destructive':'neutral'}));
 assert.deepEqual(newestReleases(films,new Date('2026-12-20T18:00Z')).map(f=>f.id),['m3','m2','m1','m0']);
});
