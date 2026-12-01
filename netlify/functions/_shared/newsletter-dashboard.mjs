import {supabase,ApiError} from './core.mjs';
// Read-only, owner-only caller. Never sends or enrolls contacts.
export async function newsletterSnapshot(env=process.env,send=fetch,db=supabase){
 const interests=[];
 for(let offset=0;;offset+=500){
  const page=await db('/rest/v1/newsletter_interest',{query:'?select=email,created_at&order=email.asc&limit=500&offset='+offset});
  if(!Array.isArray(page))throw new ApiError('Interest records unavailable',502);
  interests.push(...page);if(page.length<500)break;
  if(offset>=49500)throw new ApiError('Interest directory exceeds dashboard limit',503);
 }
 const records=new Map(interests.map(x=>[x.email.toLowerCase(),{email:x.email,registered_at:x.created_at,status:'Interest registered'}]));
 let providerError=null,campaignError=null,campaigns=null,confirmed=null,unsubscribed=null;
 const list=Number(env.BREVO_LIST_ID);
 async function get(path){
  const response=await send('https://api.brevo.com/v3/'+path,{headers:{'api-key':env.BREVO_API_KEY,Accept:'application/json'},signal:AbortSignal.timeout(8000)});
  if(!response.ok)throw Error('Brevo unavailable');return response.json();
 }
 if(!env.BREVO_API_KEY||!Number.isSafeInteger(list)||list<1)providerError='Brevo list is not configured.';
 else {
  try{
   const contacts=[];
   for(let offset=0;;offset+=500){
    const page=await get('contacts/lists/'+list+'/contacts?limit=500&offset='+offset);
    if(!Array.isArray(page.contacts))throw Error('Invalid contacts');
    contacts.push(...page.contacts);if(page.contacts.length<500)break;
    if(offset>=49500)throw Error('Directory limit');
   }
   confirmed=0;unsubscribed=0;
   for(const c of contacts){
    if(!c.email||typeof c.emailBlacklisted!=='boolean')throw Error('Invalid contact');
    const key=c.email.toLowerCase(),previous=records.get(key);
    const optedOut=c.emailBlacklisted||c.listUnsubscribed?.includes(list);
    records.set(key,{...previous,email:c.email,subscriber_created_at:c.createdAt,status:optedOut?'Opted out / blocked':'Confirmed subscriber'});
   }
   confirmed=[...records.values()].filter(x=>x.status==='Confirmed subscriber').length;
   unsubscribed=[...records.values()].filter(x=>x.status==='Opted out / blocked').length;
  }catch{providerError='Brevo membership could not be verified.';confirmed=null;unsubscribed=null;records.clear();for(const x of interests)records.set(x.email.toLowerCase(),{email:x.email,registered_at:x.created_at,status:'Interest registered'});}
  try{
   const data=await get('emailCampaigns?status=sent&limit=50&sort=desc');
   if(!Array.isArray(data.campaigns))throw Error('Invalid campaigns');
   campaigns=data.campaigns.filter(c=>c.recipients?.lists?.includes(list)).map(c=>{
    const s=c.statistics?.globalStats||{};return {name:c.name,sent_at:c.sentDate,delivered:s.delivered??null,opens:s.uniqueViews??null,clicks:s.uniqueClicks??null};
   });
  }catch{campaignError='Campaign statistics unavailable.';}
 }
 return {total_registrations:interests.length,confirmed,unsubscribed,pending_confirmation:null,providerError,campaignError,campaigns,records:[...records.values()],as_of:new Date().toISOString()};
}
