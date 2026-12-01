import test from 'node:test';
import assert from 'node:assert/strict';
import {scriptureUrl,isCatenaUrl} from '../public/scripture-quotes.js';
test('NKJV Catena links preserve passage start and chapter',()=>{
 assert.equal(scriptureUrl('Philippians 4:8'),'https://catenabible.com/bible/nkjv/phil/4/8/patristics');
 assert.equal(scriptureUrl('1 Samuel 16:7'),'https://catenabible.com/bible/nkjv/1sm/16/7/patristics');
 assert.equal(scriptureUrl('John 19'),'https://catenabible.com/bible/nkjv/jn/19');
 assert.equal(scriptureUrl('Ephesians 6:1–3',true),'https://catenabible.com/bible/nkjv/eph/6/1/patristics');
 assert.equal(scriptureUrl('Joshua 1:9'),'https://catenabible.com/bible/nkjv/jo/1/9/patristics');
 assert.equal(isCatenaUrl('https://catenabible.com/com/example'),true);
 assert.equal(isCatenaUrl('https://example.org/com/example'),false);
});
