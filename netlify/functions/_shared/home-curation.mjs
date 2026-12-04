import {rows,insert,supabase,ApiError} from './core.mjs';
import {curationDefaults} from '../../../public/home-curation.js';
export function cleanSettings(value={}){
 if(!value||typeof value!=='object'||Array.isArray(value))throw new ApiError('Invalid curation settings');
 const out={...curationDefaults};
 for(const k of ['seasonal','weekly','trending','automatic'])if(typeof value[k]==='boolean')out[k]=value[k];
 if(['daily','weekly'].includes(value.rotation))out.rotation=value.rotation;
 if(Array.isArray(value.pins))out.pins=[...new Set(value.pins.filter(id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,120}$/.test(id)))].slice(0,4);
 return out;
}
export async function readSettings(){
 const data=await rows('studio_home_curation',{where:{id:'eq.1'},limit:1});
 return cleanSettings(data[0]?.settings||{});
}
export async function saveSettings(value){
 const settings=cleanSettings(value);
 for(const id of settings.pins){
  const list=await rows('studio_reviews',{where:{movie_id:'eq.'+id},select:'movie_id,published',limit:1});
  const p=list[0]?.published;
  if(!p||p.verdict!=='edifying'||!/^(all ages|7\\+|10\\+|13\\+)$/i.test(p.age||''))throw new ApiError('Pinned movies must have a published edifying family review');
 }
 await insert('studio_home_curation',{id:1,settings,updated_at:new Date().toISOString()},{upsert:true});
 return settings;
}
export async function trendingIds(){
 const data=await supabase('/rest/v1/rpc/homepage_trending',{method:'POST',body:{}});
 return Array.isArray(data)?data.map(x=>x.movie_id).filter(x=>typeof x==='string'):[];
}
