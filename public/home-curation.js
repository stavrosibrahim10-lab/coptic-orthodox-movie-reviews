// Homepage spotlight selection driven by recent, privacy-conscious reader activity.
const dayMs=86400000;
const filmKey=movie=>String(movie?.id??'');
const dateValue=value=>{const time=Date.parse(value||'');return Number.isFinite(time)?time:0};

export function eligible(movie){
  return movie?.reviewType==='published'
    && movie?.editorialStatus==='published'
    && movie?.theologicalApproval==='approved'
    && ['edifying','neutral','destructive'].includes(movie?.verdict);
}

function easternDay(now){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const get=key=>Number(parts.find(part=>part.type===key).value);
  return Date.UTC(get('year'),get('month')-1,get('day'))/dayMs;
}

// The Christmas directory and Browse promotion share the same Eastern cutoff.
// Seasonal collection label used by the Christmas directory. Keep this
// independent of homepage spotlight curation so the seasonal route can expire
// on Eastern time without restoring any manual homepage curation.
export function seasonFor(now=new Date()){
  const day=easternDay(now);
  const christmasStart=Date.UTC(2026,11,15)/dayMs;
  const christmasEnd=Date.UTC(2027,0,10)/dayMs;
  const holyWeekStart=Date.UTC(2027,3,25)/dayMs;
  const holyWeekEnd=Date.UTC(2027,4,2)/dayMs;
  if(day>=christmasStart&&day<=christmasEnd)return {title:'The Nativity'};
  if(day>=holyWeekStart&&day<=holyWeekEnd)return {title:'Holy Week'};
  return {title:'Stories of Christian virtue'};
}

export function showChristmasPromotion(now=new Date()){
  const day=easternDay(now);
  return day<=Date.UTC(2027,0,10)/dayMs && now>=new Date('2026-12-15T00:00:00Z');
}

// US release dates for catalog entries with only a year. Keep the year to distinguish remakes.
const releases=new Map([
  ["Avengers: Doomsday|2026",'2026-12-18'],
  ["Zero A.D.: The Birth of Christ|2026",'2026-12-11'],
  ["The Man with the Bag|2026",'2026-12-02'],
  ["The Cat in the Hat|2026",'2026-11-06'],
  ["Forgotten Island|2026",'2026-09-25'],
  ["Shaun the Sheep: The Beast of Mossy Bottom|2026",'2026-09-18'],
  ["Coyote vs. Acme|2026",'2026-08-28'],
  ["PAW Patrol: The Dino Movie|2026",'2026-08-14'],
  ["Minions & Monsters|2026",'2026-07-01'],
  ["Toy Story 5|2026",'2026-06-19']
]);

export function newestReleases(movies,now=new Date()){
  const today=easternDay(now)*dayMs;
  const dated=new Map();
  for(const film of movies||[]){
    if(!film.verdict||!(eligible(film)||film.reviewType==='seed'))continue;
    const id=film.title+'|'+film.year;
    const date=film.releaseDate||releases.get(id);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date||''))continue;
    const time=Date.parse(date);
    if(!Number.isFinite(time)||time>today||new Date(time).toISOString().slice(0,10)!==date)continue;
    if(!dated.has(id)||eligible(film))dated.set(id,{film,time});
  }
  return [...dated.values()]
    .sort((a,b)=>b.time-a.time||a.film.title.localeCompare(b.film.title))
    .slice(0,4)
    .map(item=>item.film);
}

/**
 * Pick the most-read film among reviews published in the last 90 days.
 * Popularity is a rolling seven-day count of distinct readers; the database
 * withholds films with fewer than three readers. When no recent film clears
 * that threshold, fall back to the newest approved published review.
 */
export function mostPopularRecentMovie(movies,popularity=[],now=new Date(),windowDays=90){
  const currentTime=now.getTime();
  const approved=[...new Map((movies||[])
    .filter(eligible)
    .filter(movie=>{
      const published=dateValue(movie.publishedAt);
      return published>0&&published<=currentTime;
    })
    .map(movie=>[filmKey(movie),movie])).values()];
  if(!approved.length)return null;

  const cutoff=currentTime-Math.max(1,Number(windowDays)||90)*dayMs;
  const recent=approved.filter(movie=>dateValue(movie.publishedAt)>=cutoff);
  const candidates=recent.length?recent:[...approved].sort((a,b)=>dateValue(b.publishedAt)-dateValue(a.publishedAt)).slice(0,1);
  const readersByMovie=new Map();
  for(const item of Array.isArray(popularity)?popularity:[]){
    const id=String(item?.movieId??item?.movie_id??'');
    const readers=Number(item?.readers??item?.views??0);
    if(id&&Number.isFinite(readers)&&readers>=3){
      readersByMovie.set(id,Math.max(readersByMovie.get(id)||0,readers));
    }
  }

  const selected=[...candidates].sort((a,b)=>
    (readersByMovie.get(filmKey(b))||0)-(readersByMovie.get(filmKey(a))||0)
    ||dateValue(b.publishedAt)-dateValue(a.publishedAt)
    ||String(a.title||'').localeCompare(String(b.title||''))
  )[0];
  const readers=readersByMovie.get(filmKey(selected))||0;
  return {movie:selected,basis:readers>=3?'popular':'latest',readers,windowDays:recent.length?Math.max(1,Number(windowDays)||90):null};
}
