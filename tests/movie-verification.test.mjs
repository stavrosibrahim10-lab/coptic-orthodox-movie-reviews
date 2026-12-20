import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import studio from '../netlify/functions/studio.mjs';
import reviews from '../netlify/functions/reviews.mjs';
import {verificationLevel,badges} from '../public/verification.js';

const id='batch1-2019-klaus';
test('Only owner-confirmed titles have a default, which can be removed or overridden',()=>{
  const records=readFileSync(new URL('../editorial/review-completion.tsv',import.meta.url),'utf8').trimEnd().split('\n').slice(1);
  for(const line of records) assert.equal(verificationLevel(line.split('\t')[0]),'independent');
  assert.equal(verificationLevel('film-the-cat-in-the-hat-2003'),'none');
  assert.equal(verificationLevel('film-the-cat-in-the-hat-2026'),'independent');
  assert.equal(verificationLevel('future-release'),'none');
  assert.equal(verificationLevel('marvel-2026-avengers-doomsday'),'personal');
  assert.equal(verificationLevel('marvel-2026-avengers-doomsday',{'marvel-2026-avengers-doomsday':'none'}),'none');
  assert.equal(verificationLevel('marvel-2026-avengers-doomsday',{'marvel-2026-avengers-doomsday':'independent'}),'independent');
  assert.equal(verificationLevel(id,{[id]:'none'}),'none');
  assert.equal(verificationLevel(id,null),'none');
  assert.equal(verificationLevel(id,{[id]:'personal'}),'personal');
  assert.deepEqual(Object.values(badges),['Independently Verified','Personally Screened']);
});

test('Studio badge writes require an owner, are isolated from drafts, and round-trip through public data',async t=>{
  const env={SUPABASE_URL:'https://test.supabase.co',SUPABASE_PUBLISHABLE_KEY:'test-pub',SUPABASE_SECRET_KEY:'test-secret'};
  for(const [name,value] of Object.entries(env)){
    const old=process.env[name]; process.env[name]=value;
    t.after(()=>{if(old===undefined)delete process.env[name];else process.env[name]=old});
  }
  const history=[];
  let role='editor';
  const row={movie_id:id,revision:1,draft:{title:'Private draft'},published:null};
  const writes=[];
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    const {pathname,searchParams}=new URL(url);
    const table=pathname.split('/').at(-1);
    if(options.method!=='GET'&&table!=='homepage_trending')writes.push(table);
    if(table==='user')return Response.json({id:'private-actor'});
    if(table==='studio_members')return Response.json([{active:true,role}]);
    if(table==='studio_reviews')return Response.json(searchParams.has('published')?[]:[row]);
    if(table==='studio_activity'){
      if(options.method==='POST')history.unshift({...JSON.parse(options.body),id:history.length+1});
      return Response.json(history);
    }
    return Response.json([]);
  });
  const save=level=>studio(new Request('https://example.org/api/studio',{method:'POST',
    headers:{'Content-Type':'application/json',Authorization:'Bearer test'},
    body:JSON.stringify({action:'set_verification',movie_id:id,level})}));
  const list=async()=> (await reviews(new Request('https://example.org/api/reviews'))).json();
  assert.equal((await save('personal')).status,403);
  role='owner';
  for(const invalid of ['fake','__proto__','',null,['personal']])assert.equal((await save(invalid)).status,400);
  assert.deepEqual(writes,[]);
  for(const value of ['personal','independent','none']){
    assert.equal((await save(value)).status,200);
    const response=await list();
    assert.deepEqual(response.verification,{[id]:value});
    assert.doesNotMatch(JSON.stringify(response),/private-actor|Private draft/);
    const item=await studio(new Request('https://example.org/api/studio?action=item&id='+id,{headers:{Authorization:'Bearer test'}}));
    assert.equal((await item.json()).verification,value);
  }
  assert.deepEqual(writes,Array(3).fill('studio_activity'));
});
