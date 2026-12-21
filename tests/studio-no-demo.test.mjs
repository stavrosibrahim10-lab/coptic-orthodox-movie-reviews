import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const source=readFileSync(new URL('../public/studio/studio.js',import.meta.url),'utf8');
const script=source.replace(/^import .*;\s*$/gm,'');
async function launch(connected, token=''){
  const root={innerHTML:''};
  const storage=new Map(token?[['tol_access',token]]:[]);
  const calls=[];
  const context={
    document:{getElementById:()=>root,addEventListener(){},querySelector(){return null}},
    sessionStorage:{getItem:key=>storage.get(key),setItem:(key,val)=>storage.set(key,val),removeItem:key=>storage.delete(key)},
    location:{hash:''}, URLSearchParams,
    setInterval(){},
    fetch:async (url,init)=>{
      calls.push({url,init});
      if(url.includes('action=config'))return {ok:true,status:200,json:async()=>({connected})};
      return {ok:false,status:401,json:async()=>({error:'Sign in required'})};
    }
  };
  runInNewContext(script,context);
  await new Promise(resolve=>setImmediate(resolve));
  return {root,context,calls,storage};
}
test('Studio sign-in has no unauthenticated dashboard preview',async()=>{
  const {root,context,calls}=await launch(true);
  assert.match(root.innerHTML,/Sign in securely/);
  assert.match(root.innerHTML,/Forgot password/);
  assert.doesNotMatch(root.innerHTML,/data-action="demo"|class="shell"/);
  await runInNewContext("handle('demo',{})",context);
  assert.match(root.innerHTML,/Sign in securely/);
  assert.doesNotMatch(root.innerHTML,/class="shell"/);
  assert.equal(calls.length,1);
});
test('Disconnected Studio setup offers no offline dashboard',async()=>{
  const {root}=await launch(false);
  assert.match(root.innerHTML,/Connect Editorial Studio/);
  assert.doesNotMatch(root.innerHTML,/data-action="demo"|class="shell"/);
});
test('Rejected stored credentials return to sign-in',async()=>{
  const {root,storage,calls}=await launch(true,'expired-token');
  assert.match(root.innerHTML,/Sign in securely/);
  assert.doesNotMatch(root.innerHTML,/class="shell"/);
  assert.equal(storage.has('tol_access'),false);
  assert.equal(calls.length,2);
});
test('Authenticated editor preview remains part of the source',()=>{
  assert.match(source,/Preview edits/);
  assert.match(source,/function editPreview\(/);
  assert.doesNotMatch(source,/demoBootstrap|data-action="demo"/);
});
