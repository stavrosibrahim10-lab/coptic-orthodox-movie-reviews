import {verificationOverrides} from './_shared/verification.mjs';
import {readSettings,trendingIds} from './_shared/home-curation.mjs';
import {environment,rows,reply,publicReview} from './_shared/core.mjs';
export const config={path:'/api/reviews'};
export default async function handler(req){
  if(req.method!=='GET')return reply({error:'Method not allowed'},405);
  if(!environment().ready)return reply({reviews:[],connected:false});
  try{
    const all=await rows('studio_reviews',{select:'movie_id,published,published_at',where:{published:'not.is.null'},limit:1000});
    const [settings,trending,badges]=await Promise.allSettled([readSettings(),trendingIds(),verificationOverrides()]);
    return reply({reviews:all.map(publicReview),connected:true,verification:badges.status==='fulfilled'?badges.value:null,curation:{...(settings.status==='fulfilled'?settings.value:{}),trendingIds:trending.status==='fulfilled'?trending.value:[]}});
  }catch{return reply({reviews:[],connected:false},503)}
}
