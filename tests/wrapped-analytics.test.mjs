import test from 'node:test';
import assert from 'node:assert/strict';
import {eventPayload} from '../netlify/functions/events.mjs';
test('annual Wrapped page views are accepted',()=>{for(const year of [2026,2027,2028])assert.equal(eventPayload({kind:'page_view',page:'wrapped-'+year}).page,'wrapped-'+year);for(const page of ['wrapped','wrapped-2026/extra','wrapped-hello','wrapped-9999'])assert.throws(()=>eventPayload({kind:'page_view',page}));});
