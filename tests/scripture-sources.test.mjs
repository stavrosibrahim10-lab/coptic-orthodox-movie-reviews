import test from 'node:test';
import assert from 'node:assert/strict';
import {scriptureQuotes,scriptureUrl,isCatenaUrl} from '../public/scripture-quotes.js';
test('KJV inline quotations and passage links',()=>{
 assert.equal(scriptureQuotes['John 15:13'],'Greater love hath no man than this, that a man lay down his life for his friends.');
 assert.ok(scriptureQuotes['Philippians 4:8'].includes('whatsoever things'));
 assert.equal(scriptureUrl('Ephesians 6:1–3'),'https://www.biblegateway.com/passage/?search=Ephesians%206%3A1-3&version=KJV');
 assert.ok(Object.keys(scriptureQuotes).length>=141);
});
test('Catena commentary and patristic source links remain available',()=>{
 assert.equal(scriptureUrl('Philippians 4:8',true),'https://catenabible.com/bible/nkjv/phil/4/8/patristics');
 assert.equal(scriptureUrl('Joshua 1:9',true),'https://catenabible.com/bible/nkjv/jo/1/9/patristics');
 assert.equal(isCatenaUrl('https://catenabible.com/com/example'),true);
 assert.equal(isCatenaUrl('https://example.org/com/example'),false);
});
