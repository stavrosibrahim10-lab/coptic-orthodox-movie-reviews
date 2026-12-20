import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {withFamilyReading,hasFamilyReading} from '../public/family-readings.js';
import {scriptureQuotes,isCatenaUrl} from '../public/scripture-quotes.js';

const seed=readFileSync(new URL('../public/seed-reviews.js',import.meta.url),'utf8');
const library=vm.runInNewContext(seed+'\n;seedReviews');
const ids=[
  "catalog-2017-cars3",
  "catalog-2019-toystory4",
  "catalog-1998-mulan",
  "catalog-2001-monstersinc",
  "catalog-2000-theemperorsnewgroove",
  "catalog-1940-pinocchio",
  "catalog-2014-bighero6",
  "catalog-2020-onward",
  "catalog-2018-ralphbreakstheinternet",
  "catalog-2015-thegooddinosaur",
  "catalog-2003-brotherbear",
  "catalog-1977-therescuers",
  "catalog-1990-therescuersdownunder",
  "catalog-1997-hercules",
  "catalog-1999-tarzan"
];

test('Stage 5 batch 6 has fifteen sourced scenes, Scripture references and family prompts',()=>{
  const sources=new Set();
  for(const id of ids){
    const film=library.find(m=>m.id===id);
    assert.ok(film,id);
    assert.equal(hasFamilyReading(film),true,id);
    const next=withFamilyReading(Object.freeze(film));
    const [p]=next.biblicalParallels;
    assert.equal(p.scriptureReference,film.themeScripture.reference,id);
    assert.ok(scriptureQuotes[p.scriptureReference.replaceAll('–','-')],id);
    assert.ok(p.filmMoment.length>50 && p.reflection.length>100 && p.reflection.includes('?'),id);
    assert.equal(new URL(p.sourceUrl).protocol,'https:');
    sources.add(p.sourceUrl);
    assert.ok(isCatenaUrl(next.patristic.url),id);
    if(!film.patristic) assert.equal(next.patristic.type,'verified_quote',id);
    for(const key of Object.keys(film)) assert.equal(next[key],film[key],id+' '+key);
  }
  assert.equal(sources.size,ids.length);
});

test('batch 6 preserves owner edits, explicit removals and published IDs',()=>{
  for(const id of ids){
    const published={id:'published',contentEvidenceId:id,verdict:'neutral',age:'13+'};
    const enriched=withFamilyReading(published);
    assert.equal(enriched.verdict,published.verdict);
    assert.equal(enriched.age,published.age);
    assert.ok(enriched.biblicalParallels[0].title);
    assert.deepEqual(withFamilyReading(enriched),enriched);
    for(const biblicalParallels of [[],[{title:'Custom'}]]){
      const edited={...published,biblicalParallels,patristic:null};
      assert.deepEqual(withFamilyReading(edited),edited);
    }
  }
});
