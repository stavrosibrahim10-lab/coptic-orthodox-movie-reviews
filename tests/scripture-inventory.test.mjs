import test from 'node:test';
import assert from 'node:assert/strict';
import {collectReferences,scriptureCoverage} from '../scripts/audit-scripture-quotes.mjs';
import {validateAuthorizedInventory,serializeInventory} from '../scripts/import-nkjv-quotes.mjs';
import {scriptureUrl} from '../public/scripture-quotes.js';
test('auditor collects and deduplicates all Scripture fields',()=>{
  const refs=collectReferences([{id:'a',themeScripture:{reference:'Luke 15:11–32'},scripture:['Luke 15:11-32']},{id:'b',biblicalParallels:[{scriptureReference:'Luke 15:11-32'}]}]);
  assert.equal(refs.size,1);
  assert.equal(refs.get('Luke 15:11-32').size,2);
  const rows=scriptureCoverage();
  assert.ok(rows.length>=120);
  assert.ok(rows.every(row=>row.catenaUrl.startsWith('https://catenabible.com/bible/nkjv/')));
  assert.ok(rows.some(row=>row.reference==='Philippians 4:8'&&row.hasText));
  assert.ok(rows.some(row=>row.reference==='Luke 23'&&row.wholeChapter));
  console.log('NKJV coverage: '+rows.filter(row=>row.hasText).length+'/'+rows.length);
});
test('authorized import rejects mislabeled translations, duplicate references and wrong links',()=>{
  const row={reference:'John 15:13',text:'Synthetic test fixture, not a Scripture quotation.',sourceUrl:scriptureUrl('John 15:13')};
  const doc={translation:'NKJV',permissionBasis:'Synthetic test fixture',quotations:[row]};
  assert.equal(validateAuthorizedInventory(doc,['John 15:13'])['John 15:13'],row.text);
  assert.throws(()=>validateAuthorizedInventory({...doc,translation:'KJV'},['John 15:13']));
  assert.throws(()=>validateAuthorizedInventory({...doc,permissionBasis:''},['John 15:13']));
  assert.throws(()=>validateAuthorizedInventory({...doc,quotations:[row,row]},['John 15:13']));
  assert.throws(()=>validateAuthorizedInventory({...doc,quotations:[{...row,sourceUrl:'https://example.com'}]},['John 15:13']));
  assert.throws(()=>validateAuthorizedInventory(doc,['John 3:16']));
  assert.match(serializeInventory({'John 15:13':row.text}),/Synthetic test fixture/);
});
