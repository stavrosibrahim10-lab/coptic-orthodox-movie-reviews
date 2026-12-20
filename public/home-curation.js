// Shared browser/build curation. Only explicitly published, approved reviews qualify.
export const curationDefaults=Object.freeze({rotation:'daily',seasonal:true,weekly:true,trending:true,automatic:true,pins:[]});
const dayMs=86400000;
const key=m=>String(m.id);
const dateValue=v=>{const n=Date.parse(v||'');return Number.isFinite(n)?n:0};
function hash(s){let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return h>>>0}
export function eligible(m){return m.reviewType==='published'&&m.editorialStatus==='published'&&m.theologicalApproval==='approved'&&['edifying','neutral','destructive'].includes(m.verdict)}
function easternDay(now){const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);const get=k=>Number(parts.find(p=>p.type===k).value);return Date.UTC(get('year'),get('month')-1,get('day'))/dayMs}
function orthodoxEaster(y){const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7;const n=d+e+114;return Date.UTC(y,Math.floor(n/31)-1,n%31+1+13)/dayMs}
// The Christmas directory and Browse promotion share the same Eastern cutoff.
export function showChristmasPromotion(now=new Date()){
 const day=easternDay(now);
 return day<=Date.UTC(2027,0,10)/dayMs && now>=new Date('2026-12-15T00:00:00Z');
}
export function seasonFor(now=new Date()){
 const day=easternDay(now),y=new Date(day*dayMs).getUTCFullYear(),date=(m,d)=>Date.UTC(y,m-1,d)/dayMs,easter=orthodoxEaster(y);
 if(day>=date(11,25)||day<date(1,7))return {title:'Stories for the Nativity Fast',themes:/humility|generosity|incarnation|charity|giving|hope/i};
 if(day>=date(1,7)&&day<=date(1,10))return {title:'Stories of Nativity and hope',themes:/hope|joy|family|faith/i};
 if(day>=easter-7&&day<easter)return {title:'Stories for Holy Week',themes:/sacrifice|love|redemption|forgiveness/i};
 if(day>=easter-55&&day<easter-7)return {title:'Stories for Great Lent',themes:/repentance|forgiveness|self.control|humility/i};
 if(day>=easter&&day<easter+50)return {title:'Stories for the Holy Fifty Days',themes:/resurrection|hope|new life|joy/i};
 if(day>=easter+50&&day<date(7,12))return {title:"Stories for the Apostles’ Fast",themes:/courage|service|discipleship|faith/i};
 if(day>=date(8,7)&&day<date(8,22))return {title:"Stories for St. Mary’s Fast",themes:/obedience|faith|humility/i};
 const themes=[/kindness|compassion|mercy/i,/courage|perseverance/i,/forgiveness|reconciliation/i,/service|generosity/i];
 return {title:'Stories of Christian virtue',themes:themes[Math.floor(day/7)%themes.length]};
}
const positives=m=>(m.themes||[]).filter(t=>t.type==='positive'&&Number(t.score)>0);
const suitable=m=>m.verdict==='edifying'&&/^(all ages|7\+|10\+|13\+)$/i.test(String(m.age||''));
export function curateHome(movies,now=new Date(),options={}){
 const cfg={...curationDefaults,...options},day=easternDay(now),week=Math.floor((day+3)/7),tick=cfg.automatic===false?0:cfg.rotation==='weekly'?week:day,season=seasonFor(now);
 const unique=new Map();for(const m of movies)if(eligible(m)&&m.id&&!unique.has(key(m)))unique.set(key(m),m);
 const pool=[...unique.values()],used=new Set();
 const quality=m=>{const p=positives(m);return p.length?p.reduce((s,t)=>s+Math.min(5,Number(t.score)),0)/p.length/5:0};
 const score=(m,seed)=>35*quality(m)+20*(suitable(m)?1:0)+15*(positives(m).some(t=>season.themes.test(t.name))?1:0)+10*(dateValue(m.publishedAt)>(day-30)*dayMs?1:0)+20*(hash(seed+'|'+key(m))/4294967296);
 function pick(list,n,seed,rank=(m)=>score(m,seed),pins=[]){
  const ordered=[...list].sort((a,b)=>Number(pins.includes(key(b)))-Number(pins.includes(key(a)))||rank(b)-rank(a)||key(a).localeCompare(key(b)));
  const out=[];const genres=new Set();
  for(const diverse of [true,false])for(const m of ordered){if(out.length>=n)break;if(used.has(key(m)))continue;const genre=String(m.genre||'Film').split('·')[0].trim();if(diverse&&genres.has(genre)&&!pins.includes(key(m)))continue;used.add(key(m));genres.add(genre);out.push(m)}
  return out;
 }
 const family=pool.filter(suitable);
 const weekly=cfg.weekly?pick(family.filter(m=>!cfg.pins.includes(key(m))),1,'week'+week,m=>35*quality(m)+20*(hash('week'+week+'|'+key(m))/4294967296)):[];
 const featured=pick(family,4,'day'+tick,undefined,Array.isArray(cfg.pins)?cfg.pins:[]);
 const trendOrder=Array.isArray(cfg.trendingIds)?cfg.trendingIds:[];
 const trending=cfg.trending?pick(pool.filter(m=>m.verdict!=='destructive'&&trendOrder.includes(key(m))),4,'trend',m=>-trendOrder.indexOf(key(m))):[];
 // Fill unused reader-discovery slots with editorial picks, not invented popularity.
 const discoveryFallback=cfg.trending?pick(family,Math.max(0,4-trending.length),'reader-baseline'+tick,m=>hash('reader-baseline|'+tick+'|'+key(m))):[];
 const seasonal=cfg.seasonal?pick(family.filter(m=>positives(m).some(t=>season.themes.test(t.name))),3,'season'+tick):[];
 const recent=pick(pool.filter(m=>m.verdict!=='destructive'&&(m.releaseDate?dateValue(m.releaseDate)>now.getTime()-365*dayMs&&dateValue(m.releaseDate)<=now.getTime():Number(m.year)===now.getUTCFullYear())),6,'recent'+tick,m=>score(m,'recent'+tick)+10*(m.verdict==='edifying'));
 const latest=pick(pool.filter(m=>dateValue(m.publishedAt)>0),4,'latest',m=>dateValue(m.publishedAt));
 const library=pick(pool,8,'library'+tick);
 return {weekly,featured,seasonal,recent,trending,discoveryFallback,latest,library,seasonTitle:season.title};
}

// US release dates for catalog entries with only a year. Keep the year to distinguish remakes.
const releases = new Map([
  ["Avengers: Doomsday|2026", '2026-12-18'], // https://movies.disney.com/avengers-doomsday
  ["Zero A.D.: The Birth of Christ|2026", '2026-12-11'], // https://support.angel.com/hc/en-us/articles/44609429754647-Zero-A-D-The-Birth-of-Christ-FAQ
  ["The Man with the Bag|2026", '2026-12-02'], // https://www.aboutamazon.com/news/entertainment/the-man-with-the-bag-arnold-schwarzenegger-christmas-movie-prime-video
  ["The Cat in the Hat|2026", '2026-11-06'], // https://www.youtube.com/watch?v=Vuv0kqGWjno
  ["Forgotten Island|2026", '2026-09-25'], // https://www.nbcuniversal.com/article/dreamworks-forgotten-island-releases-september-25
  ["Shaun the Sheep: The Beast of Mossy Bottom|2026", '2026-09-18'], // https://gkids.com/2026/08/26/tickets-are-now-on-sale-and-new-trailer-for-shaun-the-sheep-the-beast-of-mossy-bottom-coming-to-us-theatres-september-18th/
  ["Coyote vs. Acme|2026", '2026-08-28'], // https://www.amctheatres.com/movies/coyote-vs-acme-65798
  ["PAW Patrol: The Dino Movie|2026", '2026-08-14'], // https://paramountglobalcontent.com/title/paw-patrol-the-dino-movie
  ["Minions & Monsters|2026", '2026-07-01'], // https://www.fandango.com/minions-and-monsters-2026-244409/movie-overview
  ["Toy Story 5|2026", '2026-06-19'], // https://movies.disney.com/toy-story-5
]);

export function newestReleases(movies, now = new Date()) {
  const today = easternDay(now) * dayMs;
  const dated = new Map();
  for (const film of movies) {
    if (!film.verdict || !(eligible(film) || film.reviewType === 'seed')) continue;
    const id = film.title + '|' + film.year;
    const date = film.releaseDate || releases.get(id);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    const time = Date.parse(date);
    if (!Number.isFinite(time) || time > today || new Date(time).toISOString().slice(0,10) !== date) continue;
    if (!dated.has(id) || eligible(film)) dated.set(id, {film, time});
  }
  return [...dated.values()].sort((a,b) => b.time - a.time || a.film.title.localeCompare(b.film.title))
    .slice(0,4).map(item => item.film);
}
