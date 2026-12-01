import test from 'node:test';
import assert from 'node:assert/strict';
import {movieOpportunities,audienceSignals} from '../public/studio/overview-insights.js';
test('rank demand and omit existing films and one-off misses',()=>{
 const results=movieOpportunities({missing_searches:[{term:'Existing (2025)',count:20},{term:'New Film',count:3},{term:'One off',count:1}]},[{kind:'film_request',state:'pending',movie_title:'New Film'},{kind:'film_request',state:'approved',movie_title:'Old Request'}],[{title:'Existing',movie_id:'existing'}]);
 assert.deepEqual(results,[{title:'New Film',searches:3,requests:1}]);
});
test('avoid claims with no prior baseline and distinguish interest from subscriptions',()=>{
 assert.deepEqual(audienceSignals(null),[]);
 const s=audienceSignals({analytics_version:2,interest:{added:2},totals:{views:20,pageviews:12},previous:{views:0,pageviews:6}});
 assert.equal(s[0].kind,'newsletter');assert.match(s[0].detail,/registrations/);
 assert.equal(s.some(x=>x.title==='Movie views are growing'),false);
 assert.equal(s.some(x=>x.title==='Site pageviews are growing'),true);
});
