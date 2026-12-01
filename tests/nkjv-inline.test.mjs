import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {nkjvQuote,NKJV_COPYRIGHT} from '../public/nkjv-licensed-quotes.js';
test('actual NKJV text is available only for approved exact passage keys',()=>{
 assert.equal(nkjvQuote('John 15:13'),"Greater love has no one than this, than to lay down one's life for his friends.");
 assert.match(nkjvQuote('Philippians 4:8'),/meditate on these things\.$/);
 assert.equal(nkjvQuote('John 15:13–14'),null);
 assert.equal(nkjvQuote('__proto__'),null);
 assert.match(NKJV_COPYRIGHT,/Thomas Nelson/);
});
test('homepage and Scripture renderer use shared inline text inventory and keep Catena links',()=>{
 const app=fs.readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
 assert.ok(app.includes('const text=nkjvQuote(reference)'));
 assert.ok(app.includes('esc(text)'));
 assert.ok(app.includes('scriptureQuotation("Philippians 4:8")'));
 assert.ok(app.includes('scriptureUrl(reference)'));
});
