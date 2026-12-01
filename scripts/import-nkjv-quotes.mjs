import fs from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {normalizeReference,scriptureCoverage} from './audit-scripture-quotes.mjs';
import {nkjvQuotes,NKJV_COPYRIGHT} from '../public/nkjv-licensed-quotes.js';
import {scriptureUrl} from '../public/scripture-quotes.js';

export function validateAuthorizedInventory(input, required) {
  if(input?.translation!=='NKJV'||typeof input.permissionBasis!=='string'||!input.permissionBasis.trim()||!Array.isArray(input.quotations))
    throw Error('Supply NKJV, the applicable permission basis, and a quotations array.');
  const allowed=new Set(required.map(normalizeReference));
  const result=Object.create(null);
  for(const row of input.quotations) {
    const reference=normalizeReference(row.reference);
    if(!allowed.has(reference)||Object.hasOwn(result,reference))throw Error('Unknown or duplicate reference: '+reference);
    if(typeof row.text!=='string'||!row.text.trim()||row.text.includes('\u0000'))throw Error('Missing exact quotation: '+reference);
    if(row.sourceUrl!==scriptureUrl(reference)||!row.sourceUrl.startsWith('https://catenabible.com/bible/nkjv/'))
      throw Error('Missing or mismatched Catena NKJV citation: '+reference);
    result[reference]=row.text.trim();
  }
  return result;
}
export function serializeInventory(quotes) {
  return '// Authorized exact NKJV text; do not include credentials or license documents.\n'
    +'export const NKJV_COPYRIGHT = '+JSON.stringify(NKJV_COPYRIGHT)+';\n'
    +'export const nkjvQuotes = Object.freeze('+JSON.stringify(quotes,null,2)+');\n'
    +'export function nkjvQuote(reference) {\n'
    +"  const key=String(reference||'').trim().replace(/[–—]/g,'-').replace(/\\s*-\\s*/g,'-').replace(/\\s+/g,' ');\n"
    +'  return Object.hasOwn(nkjvQuotes,key)?nkjvQuotes[key]:null;\n}\n';
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const [, , inputFile, ...flags]=process.argv;
  if(!inputFile||!flags.includes('--authorized'))throw Error('Usage: npm run scripture:import -- path/to/authorized.json --authorized');
  const rows=scriptureCoverage();
  const data=JSON.parse(fs.readFileSync(inputFile,'utf8'));
  const updates=validateAuthorizedInventory(data,rows.map(r=>r.reference));
  const quotes={...nkjvQuotes,...updates};
  const missing=rows.filter(r=>!Object.hasOwn(quotes,r.reference));
  if(flags.includes('--require-complete')&&missing.length)throw Error(missing.length+' references still lack text.');
  fs.writeFileSync(fileURLToPath(new URL('../public/nkjv-licensed-quotes.js',import.meta.url)),serializeInventory(quotes));
  console.log('Imported '+Object.keys(updates).length+' approved entries; '+missing.length+' catalog references remain.');
}
