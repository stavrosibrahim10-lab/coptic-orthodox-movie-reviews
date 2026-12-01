// Pure, deterministic editorial recommendations. No automated publication.
export function titleKey(value){return String(value||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
export function movieOpportunities(metrics,suggestions,reviews){
 const known=new Set(reviews.map(r=>titleKey(r.title)));
 const knownIds=new Set(reviews.map(r=>r.movie_id));
 const out=new Map();
 function add(title,kind,count){
  const key=titleKey(title);
  if(key.length<2||known.has(key)||known.has(key.replace(/ (19|20)\d\d$/,'')))return;
  const x=out.get(key)||{title:String(title).slice(0,160),searches:0,requests:0};
  x[kind]+=count;out.set(key,x);
 }
 for(const x of metrics?.missing_searches||[]){if(Number(x.count)>=2)add(x.term,'searches',Number(x.count));}
 for(const x of suggestions||[]){if(x.kind==='film_request'&&x.state==='pending'&&!knownIds.has(x.movie_id))add(x.movie_title,'requests',1);}
 return [...out.values()].sort((a,b)=>(b.searches+3*b.requests)-(a.searches+3*a.requests)||a.title.localeCompare(b.title)).slice(0,6);
}
export function audienceSignals(metrics){
 if(!metrics)return [];
 const t=metrics.totals||{},p=metrics.previous||{},i=metrics.interest||{},out=[];
 if(metrics.analytics_version===2&&Number(i.added)>0)out.push({kind:'newsletter',title:'New newsletter interest',detail:Number(i.added)+' new registrations in the last 7 UTC days',weight:100});
 for(const [key,label] of [['views','Movie views'],['pageviews','Site pageviews']]){
  if(key==='pageviews'&&metrics.analytics_version!==2)continue;
  const current=Number(t[key]),prior=Number(p[key]);
  if(current>=5&&prior>=5&&current>prior&&current/prior>=1.2)out.push({kind:'analytics',title:label+' are growing',detail:'+'+Math.round((current/prior-1)*100)+'% vs previous 7-day period ('+current+' vs '+prior+')',weight:60});
 }
 const top=metrics.top_movies?.[0];
 if(Number(top?.views)>0)out.push({kind:'analytics',title:'Most viewed movie this week',detail:(top.title||top.movie_id||'Unknown title')+' · '+top.views+' recorded views',weight:40});
 return out.sort((a,b)=>b.weight-a.weight);
}
