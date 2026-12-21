import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createPosterCache} from '../public/poster-cache.js';
import {readFileSync} from 'node:fs';
const url='https://image.tmdb.org/t/p/w500/test.jpg';
const ok=()=>({ok:true,json:async()=>({posterUrl:url})});
test('poster cache deduplicates concurrent lookups and shares URLs across reloads',async()=>{
 const data=new Map(),storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
 let calls=0;
 const fetcher=async()=>{calls++;return ok()};
 const cache=createPosterCache({fetcher,storage});
 assert.deepEqual(await Promise.all([cache.lookup('Klaus',2019),cache.lookup('KLAUS',2019)]),[url,url]);
 assert.equal(cache.get('Klaus',2019),url);
 assert.equal(createPosterCache({fetcher,storage}).get('Klaus',2019),url);
 assert.equal(calls,1);
});
test('temporary server/network errors do not poison poster cache',async()=>{
 let calls=0;
 const cache=createPosterCache({fetcher:async()=>{calls++;if(calls===1)throw Error('offline');if(calls===2)return {ok:false};return ok()}});
 assert.equal(await cache.lookup('Klaus',2019),null);
 assert.equal(await cache.lookup('Klaus',2019),null);
 assert.equal(await cache.lookup('Klaus',2019),url);
 assert.equal(calls,3);
});
test('poster cache works without storage and rejects untrusted URLs',async()=>{
 const storage={getItem(){throw Error('disabled')},setItem(){throw Error('disabled')}};
 const cache=createPosterCache({storage,fetcher:async()=>({ok:true,json:async()=>({posterUrl:'https://example.com/invalid.jpg'})})});
 assert.equal(await cache.lookup('Klaus',2019),null);
 assert.equal(cache.get('Klaus',2019),null);
 const available=createPosterCache({storage,fetcher:async()=>ok()});
 assert.equal(await available.lookup('Klaus',2019),url);
});
test('filter updates keep existing movie card nodes and re-observe newly rendered posters',()=>{
 const source=readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
 const filter=source.slice(source.indexOf('function drawFiltered()'),source.indexOf('const advisoryTypesByTheme'));
 assert.match(filter,/el\.replaceWith\(previous\)/);
 assert.match(filter,/target\.replaceChildren\(template\.content\);\s*loadPosters\(\)/);
});
