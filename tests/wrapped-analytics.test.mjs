import test from 'node:test';
import assert from 'node:assert/strict';
import {eventPayload} from '../netlify/functions/events.mjs';
test('annual Wrapped pageviews use existing audience event schema',()=>{
 for(const year of [2026,2027,2028]){const e=eventPayload({kind:'page_view',page:'wrapped-'+year});assert.equal(e.kind,'page_view');assert.equal(e.page,'wrapped-'+year);assert.equal(e.movie_id,null);}
 for(const page of ['wrapped','wrapped-2026/extra','wrapped-hello','wrapped-9999'])assert.throws(()=>eventPayload({kind:'page_view',page}));
});
