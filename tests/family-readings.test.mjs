import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {withFamilyReading} from '../public/family-readings.js';
import {scriptureQuotes,isCatenaUrl} from '../public/scripture-quotes.js';

const seed = readFileSync(new URL('../public/seed-reviews.js',import.meta.url),'utf8');
const library = vm.runInNewContext(seed+'\n;seedReviews');
const ids = [
  'batch1-1998-the-prince-of-egypt',
  'batch1-1994-the-lion-king',
  'batch1-2003-finding-nemo',
  'batch1-1995-toy-story',
  'batch1-2010-toy-story-3',
  'batch1-2019-frozen-ii',
  'batch1-2021-encanto',
  'batch1-2017-coco',
  'batch1-2015-inside-out',
  'batch1-2016-zootopia',
  'batch1-2016-moana',
  'batch1-2004-the-incredibles',
  'batch1-2010-tangled',
  'batch1-2008-wall-e',
  'batch1-1991-beauty-and-the-beast'
];

test('family batch 3 has 15 distinct sourced scenes and complete readings',()=>{
  const sources=new Set();
  for(const id of ids){
    const film=library.find(m=>m.id===id);
    assert.ok(film,id);
    const next=withFamilyReading(Object.freeze(film));
    const [p]=next.biblicalParallels;
    assert.equal(p.scriptureReference,film.themeScripture.reference);
    assert.ok(scriptureQuotes[p.scriptureReference.replaceAll('–','-')],id);
    assert.ok(p.filmMoment.length>40 && p.reflection.length>100 && p.reflection.includes('?'),id);
    assert.match(p.sourceUrl,/^https:\/\/(www\.pluggedin\.com\/movie-reviews|video\.disney\.com\/watch)\//);
    sources.add(p.sourceUrl);
    assert.ok(isCatenaUrl(next.patristic.url),id);
    if(!film.patristic) assert.equal(next.patristic.type,'verified_quote');
    for(const key of Object.keys(film)) assert.equal(next[key],film[key],id+' '+key);
  }
  assert.equal(sources.size,15);
});

test('published IDs, explicit removals, custom readings and unrelated films survive',()=>{
  for(const contentEvidenceId of ids){
    const film={id:'published',contentEvidenceId};
    const enriched=withFamilyReading(film);
    assert.ok(enriched.biblicalParallels[0].title);
    assert.deepEqual(withFamilyReading(enriched),enriched);
    for(const biblicalParallels of [[],[{title:'Edited'}]]){
      const edited={...film,biblicalParallels,patristic:null};
      assert.deepEqual(withFamilyReading(edited),edited);
    }
  }
  const unrelated={id:'other'};
  assert.equal(withFamilyReading(unrelated),unrelated);
});
