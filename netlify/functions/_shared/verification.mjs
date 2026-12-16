import {supabase, insert, ApiError} from './core.mjs';
import {badges} from '../../../public/verification.js';

const action = 'movie_verification';
const valid = value => typeof value === 'string' && (value === 'none' || Object.hasOwn(badges,value));

// Use the existing private, append-only Studio activity log. Newest event wins,
// including explicit removals. Never expose actor details or free-form notes.
export async function verificationOverrides(movieId) {
  const result = Object.create(null);
  const limit = movieId ? 1 : 500;
  let before;
  for (;;) {
    const query = new URLSearchParams({
      select:'id,movie_id,detail', action:'eq.'+action, order:'id.desc', limit:String(limit)
    });
    if (movieId) query.set('movie_id','eq.'+movieId);
    if (before) query.set('id','lt.'+before);
    const page = await supabase('/rest/v1/studio_activity',{query:'?'+query});
    if (!Array.isArray(page)) throw new ApiError('Badge history unavailable',502);
    for (const row of page) {
      if (valid(row.detail) && !Object.hasOwn(result,row.movie_id)) result[row.movie_id]=row.detail;
    }
    if (movieId || page.length < limit) return result;
    const next = page.at(-1).id;
    if (!Number.isSafeInteger(next) || (before && next >= before)) throw new ApiError('Invalid badge history',502);
    before = next;
  }
}

export async function setVerification(movieId,level,actor) {
  if (!valid(level)) throw new ApiError('Choose a verification badge or remove the badge');
  await insert('studio_activity',{movie_id:movieId,actor_id:actor,action,detail:level});
  return {movie_id:movieId,level};
}
