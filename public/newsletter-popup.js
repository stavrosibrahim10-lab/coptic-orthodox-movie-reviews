// Progressive enhancement; the footer and home CTA link to a native fallback form.
import {trackAudience} from './audience.js';
const HOUR_MS=3600000, FAST_DELAY_MS=4000, REVIEW_DELAY_MS=6000, RETRY_DELAY_MS=2000;
const DISMISS_HOURS=12, SUBMIT_HOURS=30*24;
const dialog=document.getElementById('newsletter-dialog');
if(dialog&&typeof dialog.showModal==='function'){
  const key='tol-interest-prompt-until';
  let shown=false,timer,previousFocus;
  function postpone(hours=DISMISS_HOURS){try{const until=Date.now()+hours*HOUR_MS;localStorage.setItem(key,String(Math.max(Number(localStorage.getItem(key)||0)||0,until)));}catch{}}
  function canAuto(){try{return Number(localStorage.getItem(key)||0)<=Date.now();}catch{return true;}}
  function delayForRoute(){
    const moviePage=/^\/movies\/[^/]+\/?$/.test(location.pathname);
    if(location.pathname!=='/'&&!moviePage)return null;
    const hash=location.hash;
    if(hash==='#home'||/^#browse(?:\/|$)/.test(hash))return FAST_DELAY_MS;
    if(/^#review\/.+/.test(hash))return REVIEW_DELAY_MS;
    if(!hash)return moviePage?REVIEW_DELAY_MS:FAST_DELAY_MS;
    return null;
  }
  function open(manual=false){
    if(dialog.open)return;
    clearTimeout(timer);shown=true;previousFocus=document.activeElement;
    dialog.showModal();trackAudience({kind:'interest_prompt'});
    if(!manual)postpone();
  }
  document.addEventListener('click',event=>{
    const trigger=event.target.closest?.('[data-newsletter-open]');
    if(trigger&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey&&event.button===0){event.preventDefault();open(true);}
  });
  dialog.querySelectorAll('[data-newsletter-close]').forEach(button=>button.addEventListener('click',()=>dialog.close()));
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const bounds=dialog.getBoundingClientRect();
    if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{postpone();if(previousFocus?.isConnected)previousFocus.focus();});
  const form=dialog.querySelector('form');
  form.addEventListener('submit',()=>{postpone(SUBMIT_HOURS);trackAudience({kind:'interest_submit'});const button=form.querySelector('button[type=submit]');button.disabled=true;button.textContent='Submitting…';});
  window.addEventListener('pageshow',()=>{const button=form.querySelector('button[type=submit]');button.disabled=false;button.textContent='Register interest →';});
  function tryAuto(){
    if(shown||!canAuto()||delayForRoute()===null)return;
    if(document.visibilityState!=='visible'||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select,[contenteditable]:not([contenteditable=false])')){
      timer=setTimeout(tryAuto,RETRY_DELAY_MS);return;
    }
    open();
  }
  function schedule(){
    clearTimeout(timer);
    const delay=delayForRoute();
    if(delay!==null&&!shown&&canAuto())timer=setTimeout(tryAuto,delay);
  }
  window.addEventListener('hashchange',schedule);
  schedule();
}
