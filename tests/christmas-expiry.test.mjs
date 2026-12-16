import test from 'node:test';
import assert from 'node:assert/strict';
import {seasonFor,showChristmasPromotion} from '../public/home-curation.js';

test('Christmas stays visible through January 10 in Florida',()=>{
  const last=new Date('2027-01-10T23:59:59.999-05:00');
  const after=new Date('2027-01-11T00:00:00-05:00');
  assert.equal(showChristmasPromotion(last),true);
  assert.match(seasonFor(last).title,/Nativity/);
  assert.equal(showChristmasPromotion(after),false);
  assert.equal(seasonFor(after).title,'Stories of Christian virtue');
  assert.match(seasonFor(new Date('2027-04-30T12:00:00Z')).title,/Holy Week/);
});
