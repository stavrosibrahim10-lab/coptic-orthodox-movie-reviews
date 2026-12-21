// Curated groups are editorial discovery aids, not safety guarantees or approvals.
export const collections=Object.freeze({
 family:'Family movie night', young:'First movie night with young kids', lent:'Great Lent', christmas:'Nativity & Christmas', saints:'Saints & biblical lives'
});
export const franchises=Object.freeze({marvel:'Marvel',pixar:'Pixar',disney:'Disney Animation',narnia:'Narnia',middleearth:'Middle-earth',harrypotter:'Harry Potter'});
const title=m=>String(m.title||'').toLowerCase();
const pixar=new Set(['toy story','toy story 2','toy story 3','toy story 4','toy story 5','a bug’s life',"a bug's life",'monsters, inc.','monsters inc.','finding nemo','the incredibles','cars','ratatouille','wall-e','up','cars 2','brave','monsters university','inside out','the good dinosaur','finding dory','cars 3','coco','incredibles 2','onward','soul','luca','turning red','lightyear','elemental','inside out 2','elio','hoppers']);
const disney=new Set(['snow white and the seven dwarfs','pinocchio','fantasia','cinderella','alice in wonderland','sleeping beauty','the jungle book','the rescuers','the rescuers down under','the little mermaid','beauty and the beast','aladdin','the lion king','pocahontas','the hunchback of notre dame','hercules','mulan','tarzan','the emperor’s new groove',"the emperor's new groove",'atlantis: the lost empire','treasure planet','brother bear','meet the robinsons','bolt','tangled','frozen','frozen ii','big hero 6','zootopia','zootopia 2','moana','moana 2','ralph breaks the internet','raya and the last dragon','encanto','strange world','wish']);
export function franchiseMatches(movie,key,isMarvel=false){
 const t=title(movie);
 switch(key){
  case 'all':return true;
  case 'marvel':return isMarvel;
  case 'pixar':return pixar.has(t);
  case 'disney':return disney.has(t)&&!(['pinocchio','the little mermaid','the lion king','mulan','beauty and the beast','aladdin'].includes(t)&&Number(movie.year)>2010);
  case 'narnia':return t.startsWith('the chronicles of narnia');
  case 'middleearth':return /^(the lord of the rings|the hobbit)/.test(t);
  case 'harrypotter':return t.startsWith('harry potter');
  default:return false;
 }
}
const lent=new Set(['the prince of egypt','the forge','the king of kings','the chronicles of narnia: the lion, the witch and the wardrobe','the best christmas pageant ever','the iron giant','wonder','the wild robot','david']);
const biblical=new Set(['the prince of egypt','the king of kings','david','the star','zero a.d.: the birth of christ','the journey to bethlehem']);
export function collectionMatches(movie,key,isChristmasMovie){
 const t=title(movie);
 switch(key){
  case 'all':return true;
  case 'christmas':return isChristmasMovie(movie);
  case 'family':return movie.verdict==='edifying'&&['All Ages','7+','10+'].includes(movie.age);
  case 'young':return movie.verdict==='edifying'&&['All Ages','7+'].includes(movie.age);
  case 'lent':return lent.has(t)&&!!movie.verdict;
  case 'saints':return biblical.has(t)&&!!movie.verdict;
  default:return false;
 }
}
// Include cited sources, not generic search links posing as evidence. Preserve exact URLs.
export function collectReviewSources(review,record,advisories,...rendered){
 const sources=new Map();
 function add(source){
  if(!source||typeof source.url!=='string'||!/^https:\/\//i.test(source.url))return;
  let host;try{host=new URL(source.url).hostname;}catch{return;}
  const label=source.label||source.provider||source.name||host;
  if(!sources.has(source.url))sources.set(source.url,{url:source.url,label});
 }
 for(const source of review.sources||[])add(source);
 for(const theme of review.themes||[])for(const source of theme.references||[])add(source);
 for(const item of Object.values(advisories||{}))add(item);
 for(const cell of Object.values(record?.content_categories||{}))for(const source of cell.evidence||[])add(source);
 for(const note of record?.special_advisories||[])for(const source of note.sources||[note.evidence])add(source);
 for(const p of review.biblicalParallels||[])add({url:p.sourceUrl,label:p.sourceUrl?.includes('pluggedin.com')?'Plugged In — film-specific supporting source':'Film-specific supporting source'});
 // Capture the actual rendered Scripture and patristic destinations (including transformed Catena links).
 const decode=s=>s.replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
 for(const html of rendered)for(const match of String(html||'').matchAll(/<a\b[^>]*href="(https:\/\/[^"]+)"[^>]*>([^<]+)<\/a>/g))add({url:decode(match[1]),label:decode(match[2])});
 return [...sources.values()];
}
