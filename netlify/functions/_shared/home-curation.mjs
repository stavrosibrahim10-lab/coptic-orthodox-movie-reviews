import {supabase} from './core.mjs';

// Returns only aggregate reader counts. The RPC suppresses films with fewer
// than three distinct readers and considers movie views from the last seven days.
export async function trendingMovies(){
  const data=await supabase('/rest/v1/rpc/homepage_trending',{method:'POST',body:{}});
  if(!Array.isArray(data))return [];
  return data.map(row=>({movieId:row?.movie_id,readers:Number(row?.readers)}))
    .filter(row=>typeof row.movieId==='string'&&row.movieId.length>0&&Number.isFinite(row.readers)&&row.readers>=3);
}
