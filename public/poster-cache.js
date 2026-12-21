// Reuse successful TMDB lookups across renders and visits. Storage is optional.
const DAY = 86400000;
const PREFIX = 'tol-poster-v1:';
export const posterKey = (title, year) => String(title).trim().toLowerCase()+'|'+year;
export const isTmdbPoster = url => typeof url==='string' && /^https:\/\/image\.tmdb\.org\/t\/p\/[a-z0-9]+\/[a-z0-9_.-]+\.(jpg|jpeg|png|webp)$/i.test(url);
export function createPosterCache({fetcher=globalThis.fetch,storage,now=Date.now}={}){
  const values=new Map(), pending=new Map(), misses=new Map();
  function get(title,year){
    const key=posterKey(title,year);
    if(!values.has(key)){
      try{const saved=JSON.parse(storage?.getItem(PREFIX+key)||'null');if(saved&&isTmdbPoster(saved.url))values.set(key,saved);}catch{}
    }
    const item=values.get(key);
    if(item&&item.until>now())return item.url;
    values.delete(key);
    return null;
  }
  function lookup(title,year){
    const key=posterKey(title,year), cached=get(title,year);
    if(cached)return Promise.resolve(cached);
    if(pending.has(key))return pending.get(key);
    if((misses.get(key)||0)>now())return Promise.resolve(null);
    const task=Promise.resolve().then(async()=>{
      const response=await fetcher('/api/poster?title='+encodeURIComponent(title)+'&year='+encodeURIComponent(year));
      if(!response.ok)return null; // Do not permanently cache transient failures.
      const data=await response.json();
      if(!isTmdbPoster(data.posterUrl)){misses.set(key,now()+5*60*1000);return null;}
      const item={url:data.posterUrl,until:now()+7*DAY};
      values.set(key,item);
      try{storage?.setItem(PREFIX+key,JSON.stringify(item));}catch{}
      return item.url;
    }).catch(()=>null).finally(()=>pending.delete(key));
    pending.set(key,task);
    return task;
  }
  return {get,lookup};
}
