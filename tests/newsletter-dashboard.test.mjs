import test from 'node:test';
import assert from 'node:assert/strict';
import {newsletterSnapshot} from '../netlify/functions/_shared/newsletter-dashboard.mjs';
const db=async()=>[{email:'interest@example.com',created_at:'2026-11-30'},{email:'confirmed@example.com',created_at:'2026-11-29'}];
test('interest is not confirmation; merge list membership without duplicate rows',async()=>{
 const send=async url=>Response.json(url.includes('emailCampaigns')?{campaigns:[]}:{contacts:[{email:'confirmed@example.com',emailBlacklisted:false},{email:'blocked@example.com',emailBlacklisted:true}]});
 const d=await newsletterSnapshot({BREVO_API_KEY:'test',BREVO_LIST_ID:'1'},send,db);
 assert.equal(d.total_registrations,2);assert.equal(d.confirmed,1);assert.equal(d.unsubscribed,1);assert.equal(d.pending_confirmation,null);assert.equal(d.records.length,3);
});
test('missing provider configuration does not fabricate zero subscribers',async()=>{
 const d=await newsletterSnapshot({},async()=>{throw Error('Unexpected request')},db);
 assert.equal(d.confirmed,null);assert.equal(d.records.length,2);assert.ok(d.providerError);
});
