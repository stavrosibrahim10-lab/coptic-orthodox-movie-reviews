import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createInterestHandler,createInterestReceipt} from '../netlify/functions/newsletter-interest.mjs';
import {eventPayload} from '../netlify/functions/events.mjs';
const req=(email=' Reader@Example.com ',consent='yes',origin='https://theorthodoxlens.org',bot='')=>new Request('https://theorthodoxlens.org/api/newsletter-interest',{method:'POST',headers:{origin,'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({email,consent,'bot-field':bot})});
test('interest normalizes addresses and sends one receipt even for concurrent duplicates',async()=>{const saved=new Set(),sent=[];const run=createInterestHandler({ready:()=>true,save:async x=>{if(saved.has(x))return [];saved.add(x);return [{email:x}];},receipt:async x=>sent.push(x)});const results=await Promise.all([run(req()),run(req('reader@example.com'))]);assert.equal(saved.size,1);assert.deepEqual(sent,['reader@example.com']);for(const x of results){assert.equal(x.status,303);assert.equal(x.headers.get('location'),'/newsletter-thanks/');}});
test('receipt uses transactional Brevo endpoint independently of newsletter mode',async()=>{const send=createInterestReceipt({BREVO_API_KEY:'fake',NEWSLETTER_MODE:'off'},async(url,o)=>{assert.equal(url,'https://api.brevo.com/v3/smtp/email');assert.equal(o.headers['api-key'],'fake');const b=JSON.parse(o.body);assert.deepEqual(b.to,[{email:'reader@example.com'}]);assert.match(b.subject,/interest has been registered/);assert.equal(b.sender.email,'newsletter@theorthodoxlens.org');assert.equal(b.recipients,undefined);return new Response(null,{status:201});});await send('reader@example.com');});
test('provider failure does not lose registration or trigger retries for duplicates',async()=>{let saved=false,attempts=0;const run=createInterestHandler({ready:()=>true,save:async()=>{if(saved)return [];saved=true;return [{}];},receipt:async()=>{attempts++;throw Error('provider unavailable');}});assert.equal((await run(req())).status,303);assert.equal((await run(req())).status,303);assert.equal(attempts,1);});
test('storage failure never sends confirmation',async()=>{const run=createInterestHandler({ready:()=>true,save:async()=>{throw Error('db');},receipt:async()=>assert.fail('unexpected receipt')});assert.equal((await run(req())).status,503);});
test('interest validates consent, origin, honeypot, and fails closed',async()=>{const run=createInterestHandler({ready:()=>true,save:async()=>assert.fail('unexpected insert')});assert.equal((await run(req('bad'))).status,400);assert.equal((await run(req('a@b.com','no'))).status,400);assert.equal((await run(req('a@b.com','yes','https://evil.test'))).status,403);assert.equal((await run(req('a@b.com','yes','https://theorthodoxlens.org','bot'))).status,303);assert.equal((await createInterestHandler({ready:()=>false})(req())).status,503);});
test('analytics validates dimensions, rejects obvious contact details and omits extra data',()=>{const id='12345678-1234-4234-8234-123456789abc';const v=eventPayload({kind:'page_view',page:'home',visitor_id:id,session_id:'invalid',source:'direct',device:'mobile',email:'test@example.com',ip:'1.2.3.4'});assert.equal(v.visitor_id,id);assert.equal(v.session_id,null);assert.equal(v.page,'home');assert.equal(v.email,undefined);assert.equal(v.ip,undefined);assert.throws(()=>eventPayload({kind:'search',query_term:'a@b.com'}));assert.throws(()=>eventPayload({kind:'page_view',page:'bad'}));});
test('public signup explicitly says no current mailing, and database is private',async()=>{const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');assert.match(await read('public/index.html'),/Register interest/);assert.match(await read('public/index.html'),/No recurring newsletter emails are being sent/);assert.match(await read('supabase/migrations/20261127_interest_audience.sql'),/revoke all on public.newsletter_interest from public,anon,authenticated/);assert.doesNotMatch(await read('public/app.js'),/Find a film for the occasion/);});

import {renderInterestReceipt,interestFeatures} from '../netlify/functions/_shared/interest-receipt.mjs';
test('branded receipt introduces five future features in both email formats and does not promise launch',()=>{const {htmlContent,textContent}=renderInterestReceipt();assert.equal(interestFeatures.length,5);for(const [name] of interestFeatures){assert.ok(htmlContent.includes(name));assert.ok(textContent.includes(name));}for(const s of ['THE ORTHODOX LENS','WATCH WITH DISCERNMENT','Stories shape us.','The newsletter has not launched yet','https://theorthodoxlens.org/#browse']){assert.ok(htmlContent.includes(s));assert.ok(textContent.includes(s));}assert.match(htmlContent,/bgcolor="#101d1f"/);assert.match(htmlContent,/#cda86b/);assert.doesNotMatch(htmlContent,/\{\{\s*unsubscribe\s*\}\}/);assert.doesNotMatch(htmlContent,/<script|<form/i);});


async function popupHarness({pathname='/',hash='',cooldown=0,focused=false,hidden=false,otherDialog=false}={}){
 const source=await readFile(new URL('../public/newsletter-popup.js',import.meta.url),'utf8');
 const vm=await import('node:vm');
 const handlers={},formHandlers={},windowHandlers={},documentHandlers={},events=[];
 let deadline=cooldown,delay,scheduled,opens=0;
 const now=Date.UTC(2026,11,20),hour=3600000;
 const button={};
 const form={addEventListener:(k,v)=>formHandlers[k]=v,querySelector:()=>button};
 const dialog={open:false,showModal(){this.open=true;opens++;},close(){this.open=false;handlers.close();},querySelectorAll:()=>[],querySelector:()=>form,addEventListener:(k,v)=>handlers[k]=v};
 const document={getElementById:()=>dialog,addEventListener:(k,v)=>documentHandlers[k]=v,querySelector:()=>otherDialog?{}:null,visibilityState:hidden?'hidden':'visible',activeElement:{matches:()=>focused}};
 const location={pathname,hash};
 const context={document,window:{addEventListener:(k,v)=>windowHandlers[k]=v},location,localStorage:{getItem:()=>String(deadline),setItem:(k,v)=>{deadline=Number(v);}},Date:{now:()=>now},setTimeout:(fn,ms)=>{scheduled=fn;delay=ms;return 1;},clearTimeout:()=>{scheduled=undefined;},trackAudience:({kind})=>events.push(kind)};
 vm.runInNewContext(source.replace(/^import .*$/m,''),context);
 return {get opens(){return opens;},get delay(){return delay;},get deadline(){return deadline;},set deadline(v){deadline=v;},now,hour,dialog,formHandlers,windowHandlers,documentHandlers,document,location,events,button,setFocused(v){focused=v;},setOtherDialog(v){otherDialog=v;},tick(){const fn=scheduled;scheduled=undefined;fn?.();},get scheduled(){return Boolean(scheduled);}};
}

test('interest popup is earlier on home, browse and direct or hash movie reviews',async()=>{
 for(const [pathname,hash,delay] of [['/','',4000],['/','#home',4000],['/','#browse',4000],['/','#browse/christmas',4000],['/movies/film-2026/','',6000],['/','#review/film',6000]]){
  const h=await popupHarness({pathname,hash});assert.equal(h.delay,delay);h.tick();assert.equal(h.opens,1);assert.deepEqual(h.events,['interest_prompt']);
 }
 for(const [pathname,hash] of [['/','#suggest'],['/','#suggest/film'],['/','#about'],['/movies/film/','#suggest'],['/studio/',''],['/newsletter-signup/',''],['/newsletter-thanks/','']]){
  const h=await popupHarness({pathname,hash});assert.equal(h.scheduled,false);assert.equal(h.opens,0);
 }
});
test('interest popup dismisses for 12 hours, never repeats on the same document, and preserves submission cooldown',async()=>{
 const h=await popupHarness();h.tick();
 assert.equal(h.deadline,h.now+12*h.hour);
 h.formHandlers.submit();assert.equal(h.button.disabled,true);assert.equal(h.deadline,h.now+30*24*h.hour);
 assert.deepEqual(h.events,['interest_prompt','interest_submit']);
 h.dialog.close();assert.equal(h.deadline,h.now+30*24*h.hour);
 h.location.hash='#browse';h.windowHandlers.hashchange();h.tick();assert.equal(h.opens,1);
 const dismissed=await popupHarness();dismissed.tick();dismissed.dialog.close();assert.equal(dismissed.deadline,dismissed.now+12*dismissed.hour);
});
test('interest popup defers when a reader is typing, the tab is hidden or another dialog is open',async()=>{
 const h=await popupHarness({focused:true});h.tick();assert.equal(h.opens,0);assert.equal(h.delay,2000);
 h.setFocused(false);h.document.visibilityState='hidden';h.tick();assert.equal(h.opens,0);
 h.document.visibilityState='visible';h.setOtherDialog(true);h.tick();assert.equal(h.opens,0);
 h.setOtherDialog(false);h.tick();assert.equal(h.opens,1);
});
test('interest popup respects existing cooldowns and route changes but leaves manual signup available',async()=>{
 const h=await popupHarness();
 h.deadline=h.now+3*24*h.hour;h.tick();assert.equal(h.opens,0);
 h.documentHandlers.click({target:{closest:()=>({})},button:0,preventDefault(){}});
 assert.equal(h.opens,1);h.dialog.close();assert.equal(h.deadline,h.now+3*24*h.hour);
 const route=await popupHarness();route.location.hash='#suggest';route.windowHandlers.hashchange();assert.equal(route.scheduled,false);
 route.location.hash='#browse';route.windowHandlers.hashchange();assert.equal(route.delay,4000);route.tick();assert.equal(route.opens,1);
});
