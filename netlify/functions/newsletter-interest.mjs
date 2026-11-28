import {environment,insert} from './_shared/core.mjs';
export const config={path:'/api/newsletter-interest',rateLimit:{windowLimit:5,windowSize:60,aggregateBy:['ip','domain']}};
const result=(message,status=200)=>new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Newsletter interest | The Orthodox Lens</title><link rel="stylesheet" href="/styles.css"><main class="section"><div class="container"><div class="paper-panel"><div class="eyebrow">The Orthodox Lens</div><h1>Newsletter interest</h1><p>'+message+'</p><a href="/" class="btn gold">Return to website</a></div></div></main></html>',{status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; frame-ancestors 'none'; base-uri 'none'"}});
const success=()=>new Response(null,{status:303,headers:{Location:'/newsletter-thanks/','Cache-Control':'no-store'}});
// Transactional receipt only. Never creates a marketing contact or campaign.
export function createInterestReceipt(env=process.env,send=globalThis.fetch){
 return async email=>{
  if(!env.BREVO_API_KEY)throw Error('Receipt configuration missing');
  const sender=(env.NEWSLETTER_INTEREST_SENDER||'newsletter@theorthodoxlens.org').trim();
  const reply=(env.NEWSLETTER_REPLY_TO||'').trim();
  const response=await send('https://api.brevo.com/v3/smtp/email',{
   method:'POST',headers:{'api-key':env.BREVO_API_KEY,'Content-Type':'application/json','Accept':'application/json'},signal:AbortSignal.timeout(8000),
   body:JSON.stringify({sender:{name:'The Orthodox Lens',email:sender},to:[{email}],...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply)?{replyTo:{email:reply}}:{}),
    subject:'Your interest has been registered | The Orthodox Lens',
    textContent:'Thank you for your interest in The Orthodox Lens. Your interest in our future newsletter has been registered. The newsletter has not launched yet. No recurring emails are being sent. If you did not request this, you can disregard this message. The Orthodox Lens.',
    htmlContent:'<!doctype html><html lang="en"><body style="margin:0;background:#f4f2ed;color:#172b26;font-family:Arial,sans-serif"><div style="max-width:560px;margin:24px auto;padding:24px"><div style="background:#fffdf8;border:1px solid #e3e5dd;border-radius:12px;padding:32px"><p style="font-size:13px;letter-spacing:2px;color:#286450;font-weight:bold">✣ THE ORTHODOX LENS</p><h1 style="font:32px Georgia,serif;line-height:1.2">Thank you for your interest.</h1><p style="line-height:1.7">Your interest in our future newsletter has been registered. We are grateful for your support as we continue to grow.</p><p style="line-height:1.7">The newsletter has not launched yet, and no recurring emails are being sent.</p><p style="font-size:13px;color:#63736b;line-height:1.6">If you did not request this, you can disregard this message.</p><p style="border-top:1px solid #e3e5dd;padding-top:18px;font-size:13px;color:#286450">The Orthodox Lens · Watch with discernment.</p></div></div></body></html>'})
  });
  if(!response.ok)throw Error('Receipt provider rejected request');
 };
}
export function createInterestHandler({ready=()=>environment().ready,save=email=>insert('newsletter_interest',{email},{ignore:true}),receipt=createInterestReceipt()}={}){
 return async req=>{
  if(req.method!=='POST')return result('Please use our interest form.',405);
  if(!['https://theorthodoxlens.org','https://www.theorthodoxlens.org',new URL(req.url).origin].includes(req.headers.get('origin')))return result('Please submit directly from our website.',403);
  if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(req.headers.get('content-type')||''))return result('Please use our interest form.',415);
  let raw;try{raw=await req.text();}catch{return result('Invalid request.',400);}
  if(raw.length>4096)return result('Request too large.',413);
  const f=new URLSearchParams(raw);if(f.get('bot-field'))return success();
  const email=(f.get('email')||'').trim().toLowerCase();
  if(f.get('consent')!=='yes'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return result('A valid email and your permission are required.',400);
  if(!ready())return result('Interest registration is temporarily unavailable. Please try again later.',503);
  let saved;try{saved=await save(email);}catch{console.warn('[newsletter-interest] storage unavailable');return result('Interest registration is temporarily unavailable. Please try again later.',503);}
  // INSERT ON CONFLICT DO NOTHING returns no rows for duplicate addresses, even concurrently.
  // Never retry ambiguous provider failures automatically; registration remains saved.
  if(Array.isArray(saved)&&saved.length===1){try{await receipt(email);}catch{console.warn('[newsletter-interest] confirmation email unavailable');}}
  return success();
 };
}
export default createInterestHandler();
