import {createPosterCache} from './poster-cache.js';
import {aboutPage} from './about.js';
import {withFamilyReading,hasFamilyReading} from './family-readings.js';
import {isChristmasMovie,withChristmasReading} from './christmas.js';
import {marvelReviews, marvelEvidenceById} from './marvel-reviews.js';
import {collectReviewSources,collections,collectionMatches,franchiseMatches,franchises} from './editorial-discovery.js';
import {badges,verificationLevel} from './verification.js';
import {newestReleases,showChristmasPromotion} from './home-curation.js';
import {trackAudience} from "./audience.js";
import {movieSearchMatches,movieSlug,moviePath,publicSynopsis,reviewStatus,isHumanReviewed,warningCategories,warningFinding,inCollection,guidanceKey,faithPrompts,newsletter,shareLinks} from './discovery.js';
import {catalogFilmKey, marvelCatalog} from './marvel-catalog.js';
import {scriptureQuotes,scriptureUrl,isCatenaUrl} from './scripture-quotes.js';
import {applyFamilyReviewRecommendation, supplementalReviews, supplementalContentEvidenceById} from './family-review-ratings.js';
import {LGBTQ_THEME_NAME,withLgbtqTheme,lgbtqImpact,starterLgbtqTheme,getLgbtqTheme,isLgbtqRelatedAdvisory} from './lgbtq-audit.js';

const provisionalReviews = [...seedReviews, ...supplementalReviews, ...marvelReviews].map(applyFamilyReviewRecommendation).map(r=>withLgbtqTheme(r,{proposeVerdict:true}));
const catalogEntries=[...movieCatalog, ...marvelCatalog];
const marvelKeys=new Set(marvelCatalog.map(catalogFilmKey));
let published=[];
let adminReviews=[];
let currentDraft=null;
let currentSearch='';
let currentVerdict='all';
let currentAge='all';
let currentGenre='all';
let currentTheme='all',currentWarning='all',currentCollection='all';
let currentFranchise='all', currentReviewStatus='all';
let mobileOpen=false;

const browser=typeof document!=='undefined';
const app=browser?document.getElementById('content'):null;
if(browser)document.getElementById('year').textContent=new Date().getFullYear();

const esc=(x)=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const verdictLabel=(x)=>({edifying:'Edifying',neutral:'Neutral',destructive:'Destructive to Spiritual Wellness'})[x]||'Review Pending';
const icon=(v)=>({edifying:'✦',neutral:'◌',destructive:'⚑'})[v]||'○';
const pill=(v)=>`<span class="pill ${esc(v||'pending')}">${icon(v)} ${esc(verdictLabel(v))}</span>`;
const routeLink=moviePath;
const reviewAliases=new Map([['catalog-2025-theminecraftmovie','film-minecraft-movie']]);
const coverClass=(r,i=0)=>r.posterClass||`p${(i%6)+1}`;
let posterStorage;
if(browser){try{posterStorage=window.localStorage}catch{}}
const posterCache=createPosterCache({storage:posterStorage});
let posterObserver;
const loadingPosters=new WeakSet();
const officialAges=['All Ages','7+','10+','13+','16+','18+','Not Recommended'];

function sourceSearchLinks(r){
  const q=encodeURIComponent(`${r.title} ${r.year||''}`.trim());
  return [
    {label:'IMDb',url:`https://www.imdb.com/find/?q=${q}`},
    {label:'Common Sense Media',url:`https://www.commonsensemedia.org/search/${encodeURIComponent(r.title)}`},
    {label:'Dove',url:`https://dove.org/?s=${encodeURIComponent(r.title)}`}
  ];
}

function normalizedCatalog(){
  return catalogEntries.map((m,i)=>({
    ...m,
    genre:m.genre||'Film',
    posterClass:coverClass(m,i),
    status:m.status||'awaiting_research',
    sourceLinks:m.sourceLinks||sourceSearchLinks(m)
  }));
}

function reviewedItems(){
  const catalogIds = new Map([...provisionalReviews, ...catalogEntries].map(movie => [filmKey(movie), movie.id]));
  const pub=(published||[]).map((r,i)=>({...((getLgbtqTheme(r)||!Array.isArray(r.themes))?r:{...r,themes:[starterLgbtqTheme('unreviewed-published'),...r.themes]}),contentEvidenceId:catalogIds.get(filmKey(r)),posterClass:coverClass(r,i),sourceLinks:r.sourceLinks||sourceSearchLinks(r),reviewType:'published'}));
  const seeded=provisionalReviews
    .filter(r=>!pub.some(p=>filmKey(p)===filmKey(r)))
    .map((r,i)=>({...r,posterClass:coverClass(r,i),sourceLinks:r.sourceLinks||sourceSearchLinks(r),reviewType:'seed'}));
  return [...pub,...seeded].map(movie=>withFamilyReading(withChristmasReading(movie,seedReviews)));
}

function filmKey(movie) {
  return catalogFilmKey(movie);
}

function allMovies(){
  const reviewed=reviewedItems();
  const catalog=normalizedCatalog().filter(c=>!reviewed.some(r=>filmKey(r)===filmKey(c)));
  return [...reviewed,...catalog];
}

function pendingCount(){return normalizedCatalog().filter(c=>!reviewedItems().some(r=>filmKey(r)===filmKey(c))).length;}

function renderCover(r,{large=false,priority=false}={}){
  const sizeClass=large?' large':'';
  const cls=coverClass(r);
  const genre=((r.genre||'Film').split('·')[0]||'Film').trim();
  const statusBadge=r.verdict?verdictLabel(r.verdict):'';
  const imageUrl=r.posterUrl||((typeof posterManifest!=='undefined')?posterManifest[`${r.title}|${r.year}`]:null)||posterCache.get(r.title,r.year);
  return `<div data-poster-title="${esc(r.title)}" data-poster-year="${esc(r.year)}" class="poster ${cls}${sizeClass}${imageUrl?' poster-image':''}">
    ${imageUrl?`<img loading="${priority||large?'eager':'lazy'}" ${priority||large?'fetchpriority="high"':''} decoding="async" referrerpolicy="no-referrer" src="${esc(imageUrl)}" alt="${esc(r.title)} published movie poster" onerror="this.parentNode.classList.remove('poster-image');this.remove()">`: ''}
    <div class="poster-meta"><small>${esc(r.year||'')}</small><span>${esc(r.title)}</span><em>${esc(genre)}${statusBadge?' · '+esc(statusBadge):''}</em></div>
  </div>`;
}

let verificationOverrides={};
function verificationBadge(movie){
  const level=verificationLevel(movie.id,verificationOverrides);
  if(level==='none'||(level==='independent'&&!isHumanReviewed(movie)))return '';
  const description=level==='personal'
    ? 'A reviewer watched the full film.'
    : 'An evidence-check designation; human editorial approval is indicated separately by Reviewed.';
  const mark=level==='personal'
    ? '<path d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6Z"/><circle cx="12" cy="12" r="2.6"/>'
    : '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>';
  return `<span class="verification-tag verification-${level}" title="${description}"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${mark}</svg>${level==='independent'?'Evidence checked':badges[level]}</span>`;
}

function card(r,showStatus=false,priority=false){
  const reviewed=!!r.verdict;
  return `<a class="movie-card" href="${routeLink(r)}">
    ${renderCover(r,{priority})}
    <div class="movie-card-body">
      ${reviewed?'<div class="card-topline">'+pill(r.verdict)+(r.age?'<span class="age-chip">'+esc(r.age)+'</span>':'')+'</div>':''}
      <h3>${esc(r.title)}</h3>${showStatus===true?`<p class="review-status">${esc(reviewStatus(r))}</p>`:''}
      <p>${esc(r.year)} · ${esc(r.genre||'Film')}</p>
    </div>
  </a>`;
}

function curatedSection(title,description,movies,eyebrow='Discover more',showStatus=false){
 if(!movies.length)return '';
 return `<section class="section"><div class="container"><div class="section-header"><div><div class="eyebrow">${esc(eyebrow)}</div><h2>${esc(title)}</h2><p>${esc(description)}</p></div><a href="/#browse" class="text-link">Browse movies →</a></div><div class="movie-grid">${movies.map(movie=>card(movie,showStatus,showStatus)).join('')}</div></div></section>`;
}

function summaryStrip(){
  return `<section class="summary-strip">
    <article class="summary-card edifying"><div class="summary-icon">✦</div><div><h4>Edifying</h4><p>Stories that inspire virtue, faith, love, and spiritual growth.</p></div></article>
    <article class="summary-card neutral"><div class="summary-icon">◌</div><div><h4>Neutral</h4><p>Entertainment best approached with thoughtful discernment.</p></div></article>
    <article class="summary-card destructive"><div class="summary-icon">⚑</div><div><h4>Destructive to Spiritual Wellness</h4><p>Content or messages that raise serious spiritual concerns.</p></div></article>
  </section>`;
}

function howToUse(){
  return `<section class="quickstart-section section" aria-labelledby="quickstart-title"><div class="container"><div class="section-header"><div><div class="eyebrow">New here? Start here</div><h2 id="quickstart-title">How to use The Orthodox Lens</h2><p>Find a film and learn how to read its review.</p></div></div>
  <div class="quickstart-grid"><article class="quickstart-step"><span>01</span><h3>Find your movie</h3><p>Search above or browse the library to open a movie review.</p><a href="/#browse" class="text-link">Browse movies →</a></article>
  <article class="quickstart-step"><span>02</span><h3>Read the verdict and scores</h3><p>Edifying, Neutral, or Destructive describes the site's spiritual judgment. A 0–5 theme score describes how prominent that theme is—not a vote from visitors.</p><a href="/#about/approach" class="text-link">How we evaluate films →</a></article>
  <article class="quickstart-step"><span>03</span><h3>Check the details and discuss</h3><p>Review age guidance, “Before you watch,” Bible connections, and family questions.</p></article></div></div></section>`;
}

function christmasReviewDirectory(now=new Date()){
  // Seasonal navigation only: never turns a draft into an approved review.
  if(!showChristmasPromotion(now)) return '';
  const titles=[['Klaus',2019],['The Polar Express',2004],['David',2025],['The King of Kings',2025],['The Best Christmas Pageant Ever',2024],['Home Alone',1990]];
  const movies=allMovies();
  const entries=titles.map(([title,year])=>movies.find(m=>m.title===title&&Number(m.year)===year)).filter(Boolean);
  if(!entries.length)return '';
  const status=m=>isHumanReviewed(m)?'Reviewed':m.verdict?'Provisional review':'Research pending';
  return `<section class="section" aria-labelledby="christmas-directory-title"><div class="container"><div class="section-header"><div><div class="eyebrow">Christmas season</div><h2 id="christmas-directory-title">Christmas film review directory</h2><a class="text-link" href="/#browse/christmas">Browse Christmas movies by age and verdict →</a><p>Explore existing movie pages for the season. Review status is shown below; inclusion is not a recommendation or an assurance that screening is complete.</p></div></div><ul class="film-directory">${entries.map(m=>`<li><a href="${esc(moviePath(m))}">${esc(m.title)} (${esc(m.year)})</a> — ${esc(status(m))}</li>`).join('')}</ul></div></section>`;
}

function home(now=new Date()){
  const recent=newestReleases(reviewedItems(),now);
  return `<section class="hero"><div class="hero-inner"><div class="eyebrow">✣ &nbsp; Faithful discernment for the whole family</div><h1>Stories shape us.<br><em>Choose them wisely.</em></h1><p class="hero-lede">The Orthodox Lens is an independent movie review site for families, written from a Coptic Orthodox Christian perspective. Each review helps parents explore a film’s content, reflect on Scripture, and start a conversation after watching.</p><div class="theme-verse"><span class="theme-verse-ref">PHILIPPIANS 4:8</span><span>${esc(scriptureQuotes["Philippians 4:8"])}</span><small><a href="${esc(scriptureUrl("Philippians 4:8"))}" target="_blank" rel="noopener noreferrer">King James Version (KJV)</a> · <a href="${esc(scriptureUrl("Philippians 4:8",false,"NKJV"))}" target="_blank" rel="noopener noreferrer">Read NKJV</a></small></div><form class="hero-search" id="heroSearch"><span class="search-ico">⌕</span><input id="heroInput" placeholder="Search movies, genres, and themes..." aria-label="Search movies" autocomplete="off"><button class="btn gold" type="submit">Explore movies →</button></form><div class="hero-note"><span class="dot"></span> Independent guidance for Christian families</div></div></section>
  ${curatedSection('Latest releases','Find guidance for recently released movies, newest first.',recent,'New in theaters and streaming',true)}
  ${christmasReviewDirectory(now)}
  ${howToUse()}
  ${summaryStrip()}
  ${guidanceKey()}
  ${faithPrompts()}${newsletter()}
  <section class="section"><div class="container"><h2>All movie pages</h2><p>Use the searchable directory to narrow by age, verdict, genre, franchise or collection.</p><a class="btn" href="/#browse">Search and filter movies</a><details><summary>Open the full alphabetical movie directory (${allMovies().length})</summary><ul class="film-directory">${[...allMovies()].sort((a,b)=>a.title.localeCompare(b.title)||a.year-b.year).map(m=>`<li><a href="${esc(moviePath(m))}">${esc(m.title)} (${esc(m.year)})</a></li>`).join('')}</ul></details></div></section>
  `;
}

function browse(){
  const genres=[...new Set(allMovies().flatMap(x=>(x.genre||'Film').split('·').map(g=>g.trim()).filter(Boolean)))].sort();
  const themes=[...new Set(allMovies().flatMap(r=>(r.themes||[]).filter(t=>t.type==='positive'&&t.score>0).map(t=>t.name)))].sort();
  return `<section class="page-hero"><div class="container"><div class="eyebrow">Search the catalog</div><h1>Browse movies</h1><p>Find a film by title, age guidance, verdict, genre, or collection.</p></div></section><section class="section"><div class="container"><div class="collection-links" aria-label="Curated collections">${Object.entries(collections).filter(([key])=>key!=='christmas'||showChristmasPromotion()||currentCollection==='christmas').map(([key,label])=>`<a class="small-btn" href="/#browse/${key}">${esc(label)}</a>`).join('')}</div><div class="filters"><input id="searchFilter" aria-label="Search movie catalog" class="field" placeholder="Search title or genre..." value="${esc(currentSearch)}"><select id="verdictFilter" aria-label="Spiritual verdict"><option value="all">All verdicts</option><option value="edifying" ${currentVerdict==='edifying'?'selected':''}>Edifying</option><option value="neutral" ${currentVerdict==='neutral'?'selected':''}>Neutral</option><option value="destructive" ${currentVerdict==='destructive'?'selected':''}>Destructive</option><option value="pending" ${currentVerdict==='pending'?'selected':''}>No verdict</option></select><select id="ageFilter" aria-label="Suggested age"><option value="all">All ages</option>${officialAges.map(a=>`<option value="${esc(a)}" ${currentAge===a?'selected':''}>${esc(a)}</option>`).join('')}</select><select id="genreFilter" aria-label="Genre"><option value="all">All genres</option>${genres.map(g=>`<option value="${esc(g)}" ${currentGenre===g?'selected':''}>${esc(g)}</option>`).join('')}</select><select id="themeFilter" aria-label="Positive theme"><option value="all">All positive themes</option>${themes.map(t=>`<option ${currentTheme===t?'selected':''} value="${esc(t)}">${esc(t)}</option>`).join('')}</select><select id="warningFilter" aria-label="Documented content advisory"><option value="all">All content advisories</option>${Object.entries(warningCategories).map(([k,v])=>`<option ${currentWarning===k?'selected':''} value="${esc(k)}">Contains: ${esc(v)}</option>`).join('')}</select><select id="franchiseFilter" aria-label="Franchise or studio"><option value="all">All franchises / studios</option>${Object.entries(franchises).map(([key,label])=>`<option value="${key}" ${currentFranchise===key?'selected':''}>${esc(label)}</option>`).join('')}</select><select id="reviewFilter" aria-label="Editorial status"><option value="all">All review statuses</option><option value="reviewed" ${currentReviewStatus==='reviewed'?'selected':''}>Reviewed</option><option value="provisional" ${currentReviewStatus==='provisional'?'selected':''}>Provisional</option></select><select id="collectionFilter" aria-label="Collection"><option value="all">All collections</option>${Object.entries(collections).filter(([key])=>key!=='christmas'||showChristmasPromotion()||currentCollection==='christmas').map(([key,label])=>`<option value="${key}" ${currentCollection===key?'selected':''}>${esc(label)}</option>`).join('')}</select><button type="button" class="small-btn" id="resetFilters">Clear filters</button></div><p class="muted">Advisory filters show documented findings, not proof of absence. Collections include provisional assessments. Saints &amp; biblical lives currently focuses on biblical figures; dedicated saint biographies will be added as reviewed.</p><div id="filteredResults" aria-live="polite"></div></div></section>`;
}

function matchesFilters(r){
  const alternateTitle=r.id==='film-minecraft-movie'?'The Minecraft Movie':'';
  const hay=`${isChristmasMovie(r)?'Christmas ':''}${r.title} ${alternateTitle} ${r.genre||''} ${r.synopsis||''} ${(r.themes||[]).map(t=>t.name).join(' ')} ${marvelKeys.has(filmKey(r))?'Marvel':''}`.toLowerCase();
  const genre=((r.genre||'Film').split('·')[0]||'Film').trim();
  const isMarvel=marvelKeys.has(filmKey(r));
  if(!collectionMatches(r,currentCollection,isChristmasMovie))return false;
  if(!franchiseMatches(r,currentFranchise,isMarvel))return false;
  if(currentReviewStatus==='reviewed'&&!isHumanReviewed(r))return false;
  if(currentReviewStatus==='provisional'&&(!r.verdict||isHumanReviewed(r)))return false;
  if(currentTheme!=='all'&&!(r.themes||[]).some(t=>t.name===currentTheme&&t.type==='positive'&&t.score>0))return false;
  if(currentWarning!=='all'&&!warningFinding(r,currentWarning,marvelEvidenceById[r.contentEvidenceId||r.id]||supplementalContentEvidenceById[r.contentEvidenceId||r.id]||contentEvidenceById[r.contentEvidenceId||r.id]))return false;
  if(currentSearch && !movieSearchMatches(hay,currentSearch)) return false;
  if(currentVerdict==='pending' && r.verdict) return false;
  if(currentVerdict!=='all' && currentVerdict!=='pending' && r.verdict!==currentVerdict) return false;
  if(currentAge!=='all' && (r.age||'')!==currentAge) return false;
  if(currentGenre==='Marvel' ? !isMarvel : currentGenre!=='all' && !(r.genre||'Film').split('·').map(g=>g.trim()).includes(currentGenre)) return false;
  return true;
}

function drawFiltered(){
  const target=document.getElementById('filteredResults'); if(!target) return;
  const movies=allMovies();
  const items=movies.filter(matchesFilters).sort((a,b)=>Number(b.year)-Number(a.year)||a.title.localeCompare(b.title));
  // Keep existing card nodes (and their already loaded images) during filtering.
  const existing=new Map([...target.querySelectorAll('.movie-card')].map(el=>[el.getAttribute('href'),el]));
  const template=document.createElement('template');
  template.innerHTML=`<div class="result-count">Showing ${items.length} of ${movies.length} movie pages</div>${items.length?`<div class="movie-grid">${items.map(r=>card(r,true)).join('')}</div>`:`<div class="nothing"><h3>No movies matched your filters</h3><p>Try removing a filter or searching with fewer keywords.</p></div>`}`;
  for(const el of template.content.querySelectorAll('.movie-card')){
    const previous=existing.get(el.getAttribute('href'));
    if(previous)el.replaceWith(previous);
  }
  target.replaceChildren(template.content);
  loadPosters();
}

const advisoryTypesByTheme = new Map([
  ['Family responsibility and father figures', 'familyPortrayal'],
  ['Family and responsibility', 'familyPortrayal'],
  ['Parental authority, obedience and trust', 'parentalAuthority'],
  ['Hidden identity and acceptance', 'interpretation'],
  ['Self-expression and belonging', 'interpretation'],
  ['Self-acceptance and belonging', 'interpretation'],
  ['Puberty, crushes and romantic humor', 'comingOfAge'],
  ['Same-sex marriage and affection', 'representation'],
  ['Same-sex relationship reference', 'representation'],
  ['Same-sex romance', 'representation'],
  ['Explicit advocacy for Christian discipleship', 'advocacy'],
  ['Explicit advocacy for habitat protection', 'advocacy']
]);

function renderLgbtqContextNotes(remainingAdvisories,sources){
  return ['representation','interpretation','advocacy'].map(type=>{
    const note=remainingAdvisories.get(type);
    if(!isLgbtqRelatedAdvisory(type,note))return '';
    remainingAdvisories.delete(type);
    const label=familyAdvisoryLabels[type];
    const qualifier=type==='interpretation'
      ? '<small>Attributed interpretation or creator background, not a verified on-screen LGBTQ depiction. This note does not set the 0–5 score.</small>'
      : '';
    return `<div class="rating-note"><strong>${esc(label)}</strong>${renderAdvisoryText(note,label,sources)}${qualifier}</div>`;
  }).join('');
}

function isVisibleRating(theme){
  return Number.isFinite(theme.score) && (theme.name !== LGBTQ_THEME_NAME || theme.score > 0);
}

function renderRatings(r,type,remainingAdvisories){
  const list=(r.themes||[]).filter(t=>t.type===type&&isVisibleRating(t));
  if(!list.length) return '';
  return list.map(t=>{
    const score=`${t.score}/5`;
    const fill=(typeof t.score==='number'&&t.score>=0)?(t.score/5)*100:0;
    const sources = (t.references || []).filter(source => /^https:\/\//i.test(source?.url));
    const refs = sources
      .map(source => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.label)}</a>`)
      .join(' · ');
    const impact=t.name===LGBTQ_THEME_NAME?lgbtqImpact(t.score):null;
    const impactNote=t.name!==LGBTQ_THEME_NAME?null:(impact==='not_applicable'?'N/A for this category':impact==='neutral'?'Neutral under this criterion':'Destructive under site policy');
    const advisoryType = advisoryTypesByTheme.get(t.name);
    const candidate = remainingAdvisories.get(advisoryType);
    const groupUnderLgbtq = (r.themes||[]).some(theme=>theme.name===LGBTQ_THEME_NAME&&isVisibleRating(theme))
      && isLgbtqRelatedAdvisory(advisoryType,candidate);
    const advisory = groupUnderLgbtq ? null : candidate;
    const label = familyAdvisoryLabels[advisoryType];
    if (advisory) remainingAdvisories.delete(advisoryType);
    const lgbtqNotes=t.name===LGBTQ_THEME_NAME?renderLgbtqContextNotes(remainingAdvisories,sources):'';
    return `<div class="rating-row"><div><strong>${esc(t.name)}</strong><small>${esc(t.portrayal||'unverified')} · ${esc(t.evidence||'')}${refs ? `<br>${refs}` : ''}</small></div><div class="rating-track"><div class="rating-fill ${esc(type)}" style="width:${fill}%"></div></div><div class="score">${esc(score)}</div>
      ${impactNote?`<div class="rating-note"><strong>Editorial category: ${esc(impactNote)}</strong><small>Prominence score and source note above; other content is assessed separately.</small></div>`:''}
      ${lgbtqNotes}
      ${advisory ? `<div class="rating-note"><strong>${esc(label)}</strong>${renderAdvisoryText(advisory, label, sources)}</div>` : ''}</div>`;
  }).join('');
}

function reviewGuidance(review){
  const advisories = new Map(Object.entries(getFamilyAdvisories(review))
    .filter(([type, note]) => Object.hasOwn(familyAdvisoryLabels, type) && note?.details));
  const ratingCount=(review.themes||[]).filter(isVisibleRating).length;
  const ratings = ratingCount ? `
    <p class="muted">Scores show prominence, not moral worth. Portrayal describes how the film treats a theme.</p>
    ${[['positive','Virtues & positive themes'],['harmful','Content & harmful themes'],['context','Family and cultural themes']]
      .map(([type,label])=>{
        const rows=renderRatings(review,type,advisories);
        return rows?`<div class="rating-header">${label}</div>${rows}`:'';
      }).join('')}` : '';
  const otherNotes = [...advisories].map(([type, note]) => {
    const label = familyAdvisoryLabels[type];
    return `<div class="evidence-category"><strong>${esc(label)}</strong>${renderAdvisoryText(note,label)}</div>`;
  }).join('');
  const {details:evidence, highlights}=renderContentEvidence(review);
  const showWarnings = review.reviewType === 'published' || !!marvelEvidenceById[review.id];
  const warnings = showWarnings && Array.isArray(review.warnings)
    ? review.warnings.filter(warning => warning?.name).map(warning => `
      <div class="warning-item">
        <div class="warning-name"><span>${esc(warning.name)}</span><span>${esc(warning.severity)}</span></div>
        ${warning.details ? `<p>${esc(warning.details)}</p>` : ''}
      </div>`).join('')
    : '';
  const warningHighlights=(showWarnings?review.warnings||[]:[])
    .filter(warning=>warning?.name).slice(0,3).map(warning=>({
      label:warning.name, finding:warning.details||warning.severity
    }));
  const highlightsToShow=warningHighlights.length?warningHighlights:highlights;
  const before=(otherNotes||warnings||evidence||review.age)?`<section id="before-watch" class="paper-panel detail-section review-target" tabindex="-1">
    <h2>Before you watch</h2>
    ${highlightsToShow.length?`<ul class="review-highlights">${highlightsToShow.map(({label,finding})=>
      `<li><strong>${esc(label)}</strong>${finding?' · '+esc(finding):''}</li>`).join('')}</ul>`:''}
    ${otherNotes||warnings||evidence?`<details class="review-details"><summary>Content details and sources</summary>
      ${otherNotes}${warnings ? `<div class="content-evidence"><h3>Editorial content notes</h3>${warnings}</div>` : ''}${evidence}
    </details>`:''}
    ${review.age?'<p class="muted viewing-age-note">Consider your child’s individual sensitivities alongside the suggested age.</p>':''}
    <div class="pastoral-guidance">For personal spiritual discernment, seek the guidance of your father of confession or parish priest.</div>
  </section>`:'';
  const themes=ratings?`<section id="theme-ratings" class="paper-panel detail-section review-target" tabindex="-1">
    <details class="review-details theme-breakdown"><summary>All spiritual theme ratings (${ratingCount})<span class="theme-chevron" aria-hidden="true"></span></summary>${ratings}</details>
  </section>`:'';
  return {before,themes};
}

function researchLinksBlock(r){
  const links=r.sourceLinks||sourceSearchLinks(r);
  return `<div class="source-buttons">${links.map(s=>`<a class="small-btn" target="_blank" rel="noopener noreferrer" href="${esc(s.url)}">${esc(s.label)}</a>`).join('')}</div>`;
}

function reviewBanner(r){
  const metadata=[r.year,r.genre||'Film',r.runtime,r.officialRating].filter(value=>value&&!/unverified/i.test(String(value)));
  const synopsis=publicSynopsis(r);
  return `<div class="paper-panel"><div class="review-banner">${renderCover(r,{large:true})}<div class="review-banner-info">
    <div class="review-title-row"><h1>${esc(r.title)}</h1>${shareLinks(r)}</div>
    <p class="meta">${metadata.map(esc).join(' · ')} ${verificationBadge(r)}</p>
    ${r.verdict?`<div class="review-badges">${isHumanReviewed(r)?'<span class="tag reviewed-tier">Reviewed</span>':''}${pill(r.verdict)}${r.age?`<span class="tag">Suggested age: ${esc(r.age)}</span>`:''}</div>`:`<p class="review-status">${esc(reviewStatus(r))}</p>`}
    ${synopsis?`<p class="movie-synopsis">${esc(synopsis)}</p>`:''}
  </div></div>${r.verdict ? themeRatingPreview(r) : ''}</div>`;
}

function pendingDetail(r){
  return `<div class="container review-back"><a class="back-link" href="/#browse">← Back to movies</a>
    <div class="review-layout"><div>${reviewBanner(r)}${reviewGuidance(r).before}</div>
    <aside>${reviewSources(r)}</aside></div>
  </div>`;
}

const verifiedCatenaSources = {
  "www.tertullian.org/fathers/basil_litterature01.htm": "https://catenabible.com/commentary/66c318e032c4b479af91c4c38cafe360019edf2700c293d1c6453cea7db99a46/4",
  "ccel.org/ccel/athanasius/incarnation/incarnation.iv.html": "https://catenabible.com/commentary/f5adf3bae2e389d608ac097936aef1a7888b22d88ea6f8812a93f2e142c0817a/19",
  "www.newadvent.org/fathers/230111.htm": "https://catenabible.com/commentary/53c39f5abac5c52c79e0b07084c67fa50ed85be13c3814970449ee0f609da59a/455?p=57558dcd3c6effa740dddab3",
  "www.newadvent.org/fathers/230117.htm": "https://catenabible.com/com/5843434325973d7a18c669d4",
  "www.newadvent.org/fathers/200179.htm": "https://catenabible.com/commentary/53c39f5abac5c52c79e0b07084c67fa50ed85be13c3814970449ee0f609da59a/310?p=82a0a7cc099f5522128d04685a1d5b6a2715ea01f88093d0fd1c1ab45eeb646d",
  "www.newadvent.org/fathers/230121.htm": "https://catenabible.com/com/57558dcd3c6effa740dddae6",
  "www.newadvent.org/fathers/200149.htm": "https://catenabible.com/com/585b63219ac03ecd4b8e6f93"
};
const patristicQuotes = {
  "www.tertullian.org/fathers/basil_litterature01.htm": "So we, if wise, shall take from heathen books whatever befits us and is allied to the truth, and shall pass over the rest.",
  "www.newadvent.org/fathers/200179.htm": "For the covering of a roof, for a garment, for bread, for cold water, for visiting, for going into the prison.",
  "www.newadvent.org/fathers/230121.htm": "as many do by disinheriting them, and disowning them, and treating them overbearingly, not as free, but as slaves.",
  "www.newadvent.org/fathers/200149.htm": "He was teaching them humility, and temperance, and charity, and to be of like mind one towards another, and to account all things common.",
  "www.newadvent.org/fathers/230111.htm": "Each one edifies, each one perfects, each one ministers.",
  "ccel.org/ccel/athanasius/incarnation/incarnation.iv.html": "from the works He did in the body He made Himself known to be Son of God."
};

function scriptureQuotation(reference){
  const translations=reference?`<p class="translation-links">Read in: <a href="${esc(scriptureUrl(reference))}" target="_blank" rel="noopener noreferrer">KJV</a> · <a href="${esc(scriptureUrl(reference,false,'NKJV'))}" target="_blank" rel="noopener noreferrer">NKJV</a></p>`:'';
  const text=scriptureQuotes[reference?.replaceAll('–','-')];
  if(!text)return translations;
  const quote=`<blockquote><p>${esc(text)}</p><cite>King James Version (KJV)</cite></blockquote>`;
  return (text.length>700?`<details><summary>Read ${esc(reference)}</summary>${quote}</details>`:quote)+translations;
}

function faithReferences(r){
  const verse=r.themeScripture;
  const fathers=r.patristic;
  const rawPatristicKey=fathers?.url?.replace(/^https:\/\//i,'');
  const patristicKey=Object.keys(verifiedCatenaSources).find(key=>verifiedCatenaSources[key]===fathers?.url)||rawPatristicKey;
  const patristicQuote=isCatenaUrl(fathers?.url) && fathers?.type==='verified_quote' ? fathers.text : patristicQuotes[patristicKey];
  const patristicUrl=verifiedCatenaSources[patristicKey] || (patristicKey==='ccel.org/ccel/athanasius/incarnation/incarnation.iv.html'
    ?'https://ccel.org/ccel/athanasius/incarnation/formats/On_the_Incarnation.pdf':fathers?.url);
  return `${verse?`<div class="faith-panel"><div class="eyebrow">Guiding Scripture</div><h3><a href="${esc(scriptureUrl(verse.reference))}" target="_blank" rel="noopener noreferrer">${esc(verse.reference)}</a></h3>${scriptureQuotation(verse.reference)}<p>${esc(verse.connection||'Read this passage in context and consider how it relates to the film.')}</p></div>`:''}
  ${fathers && (patristicQuote||fathers.text)?`<div class="faith-panel patristic"><div class="eyebrow">Wisdom from the Church Fathers</div>${(r.contentEvidenceId||r.id)==='batch1-2019-klaus'&&fathers.work==='Homily 49 on Matthew'?'<p class="muted"><strong>Thematic connection:</strong> This homily discusses shared charity in Matthew 14:13–21, not secret almsgiving in Matthew 6:3–4.</p>':'<p class="muted">Patristic reflection on a related theme; consult the cited work in its own context.</p>'}<h3>${esc(fathers.author)}</h3>${patristicQuote?`<blockquote><p>${esc(patristicQuote)}</p></blockquote>`:`<p>${esc(fathers.text)} <small>(Editorial paraphrase)</small></p>`}<cite><a href="${esc(patristicUrl)}" rel="noopener noreferrer" target="_blank">${esc(fathers.work)}${fathers.section?' ('+esc(fathers.section)+')':''}</a></cite>${verse?.reference?`<p><a class="text-link" href="${esc(scriptureUrl(verse.reference,true))}" target="_blank" rel="noopener noreferrer">Explore related Church Fathers commentary on Catena</a></p>`:''}</div>`:''}`;
}

function renderContentEvidence(r){
  const id = r.contentEvidenceId || r.id;
  const rec = marvelEvidenceById[id] || supplementalContentEvidenceById[id] || contentEvidenceById[id];
  if(!rec)return {details:'',highlights:[]};
  const labels={sexual_content:'Sexual content',language:'Language & blasphemy',violence:'Violence & peril',spiritual_material:'Occult / spiritual material',substance_use:'Alcohol, drugs & smoking',moral_themes:'Moral themes'};
  const renderSources = (sources = []) => [...new Map(sources
    .filter(source => /^https:\/\//i.test(source?.url))
    .map(source => [source.url, source])).values()]
    .map(source => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">Source: ${esc(source.provider)}</a>`)
    .join(' · ');
  const advisories = (rec.special_advisories || []).map(advisory =>
    `<div class="evidence-category"><strong>${esc(advisory.name)}</strong><small>Source-checked advisory</small><p>${esc(advisory.details)}</p>${renderSources(advisory.sources || [advisory.evidence])}</div>`).join('');
  const highlights=[];
  const cells = Object.entries(labels).map(([key, label]) => {
    const cell = rec.content_categories[key];
    if(!cell || cell.status==='not_verified')return '';
    if(cell.status!=='source_reports_not_present'&&cell.findings?.[0])highlights.push({label,finding:cell.findings[0]});
    const labelText = cell.status === 'source_reports_not_present'
      ? 'Guide reports no flagged content in its scope' : 'Specific findings checked';
    const categorySources = renderSources(cell.evidence.filter(source => !source.supports));
    const findings = cell.findings.map(finding => {
      const sources = cell.evidence.filter(source => source.supports === finding);
      return `<li>${esc(finding)}${sources.length ? `<br>${renderSources(sources)}` : ''}</li>`;
    }).join('');
    return `<div class="evidence-category"><strong>${esc(label)}</strong><small>${labelText}</small><ul>${findings}</ul>${categorySources}</div>`;
  }).join('');
  const details=advisories||cells?`<div class="content-evidence"><h3>Content findings</h3><p class="muted">Findings reflect the scenes and dialogue covered by the cited guides.</p>${advisories}${cells}</div>`:'';
  return {details,highlights:highlights.slice(0,3)};
}
function renderAdvisoryText(note,label,listedSources=[]){
  const source = /^https:\/\//i.test(note.url || '') && !listedSources.some(item=>item.url===note.url)
    ? `<a href="${esc(note.url)}" target="_blank" rel="noopener noreferrer" aria-label="Supporting source for ${esc(label)}">Supporting source</a>` : '';
  return `<p>${esc(note.details)}</p>${source}`;
}

function renderBiblicalParallels(r){
  const proposed=Array.isArray(r.biblicalParallels)?r.biblicalParallels.filter(p=>p?.title&&p?.reflection):[];
  const material=proposed.length?proposed:(r.themeScripture?.connection ? [{
    title:'A Scripture connection', filmMoment:'Reflect on the film’s choices and main message.',
    scriptureReference:r.themeScripture.reference,reflection:r.themeScripture.connection,
    scriptureUrl:r.themeScripture.url
  }] : []);
  const items=material.map(p=>`<article class="gospel-parallel"><h3>${esc(p.title)}</h3>
    ${p.filmMoment?`<p><strong>In the story:</strong> ${esc(p.filmMoment)}</p>`:''}
    <p><strong>Biblical connection:</strong> <a href="${esc(scriptureUrl(p.scriptureReference))}" target="_blank" rel="noopener noreferrer">${esc(p.scriptureReference)}</a></p>
    ${(isChristmasMovie(r)||hasFamilyReading(r))&&p.scriptureReference===r.themeScripture?.reference?'':scriptureQuotation(p.scriptureReference)}<p>${esc(p.reflection)}</p>${/^https:\/\//i.test(p.sourceUrl||'')?`<small><a href="${esc(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">Film-specific supporting source</a></small>`:''}
  </article>`).join('');
  if(!items)return '';
  return `<section id="gospel-parallels" class="paper-panel detail-section gospel-parallels review-target" tabindex="-1" aria-labelledby="gospel-parallels-title"><h2 id="gospel-parallels-title">Biblical Parallels &amp; Gospel Reflections</h2><p class="muted">These are editorial comparisons for family discussion, not claims that the filmmakers intended to teach the Gospel. Read passages in context.</p>
    ${items}
  </section>`;
}
function renderCommunityIdeas(items){
  if(!items.length)return '';
  return `<section class="paper-panel detail-section" aria-labelledby="reader-ideas-title"><h2 id="reader-ideas-title">Reader Contributions</h2><p class="muted">Ideas shared by readers and approved by the editorial team.</p>`+
    items.map(s=>`<article class="reader-idea"><strong>${esc(({biblical_parallel:'Biblical parallel',gospel_reflection:'Gospel reflection',review_correction:'Review suggestion',general_feedback:'Family observation'})[s.kind]||'Reader suggestion')}</strong>${s.scripture_reference?`<small>Scripture: ${esc(s.scripture_reference)}</small>`:''}<p>${esc(s.details)}</p>${/^https:\/\//i.test(s.source_url||'')?`<a href="${esc(s.source_url)}" target="_blank" rel="noopener noreferrer">Supporting source</a>`:''}</article>`).join('')+'</section>';
}
async function loadCommunityIdeas(id){
  const place=document.querySelector('#communityIdeas[data-movie]');if(!place||place.dataset.movie!==id)return;
  try{
    const response=await fetch('/api/suggestions?action=approved&movie_id='+encodeURIComponent(id),{cache:'no-store'});
    if(!response.ok)return; // Migration may not be applied yet; main site remains usable.
    const data=await response.json();
    if(place.isConnected&&place.dataset.movie===id)place.innerHTML=renderCommunityIdeas(data.suggestions||[]);
  }catch{} // Optional feature must not break movie reviews.
}
function suggestionPage(preselectedId=''){
  const available=allMovies().filter(m=>m.title&&m.id).sort((a,b)=>a.title.localeCompare(b.title));
  return `<section class="page-hero"><div class="container"><h1>Reader Suggestions</h1><p>Share a film to review, a biblical parallel, a content correction, or a family discussion idea. Every submission goes to our private editorial queue first.</p></div></section>
  <section class="section"><div class="container suggestion-layout"><div class="paper-panel"><h2>Submit a suggestion</h2><p>To request a review, choose “A movie for us to review” and enter the film title. Everything else is optional.</p><p class="muted">You do not need an account. Please do not include private contact information. If approved, your suggestion may appear publicly without a name.</p>
   <form id="suggestionForm" class="suggestion-form">
    <label for="ideaKind">What are you suggesting?</label><select id="ideaKind" required><option value="film_request">A movie for us to review</option><option value="biblical_parallel">A biblical parallel</option><option value="gospel_reflection">A Gospel reflection</option><option value="review_correction">A review correction or content warning</option><option value="general_feedback">Other website feedback</option></select>
    <label for="ideaMovie">Movie already in our library (optional)</label><select id="ideaMovie"><option value="">Choose a movie, or enter a title below</option>${available.map(m=>`<option value="${esc(m.id)}" ${m.id===preselectedId?'selected':''}>${esc(m.title)} (${esc(m.year)})</option>`).join('')}</select>
    <label for="ideaTitle">Movie title (for a film not listed)</label><input id="ideaTitle" maxlength="160" placeholder="Movie title if not in our library">
    <label for="ideaScripture">Bible passage (for a biblical parallel or Gospel reflection)</label><input id="ideaScripture" maxlength="140" placeholder="e.g., Luke 15:11–32">
    <label for="ideaDetails">Details <span id="ideaDetailsOptional">(optional for film requests)</span></label><textarea id="ideaDetails" maxlength="1800" rows="7" placeholder="Describe the scene, your suggested connection, or the correction. Please be specific."></textarea>
    <label for="ideaSource">Supporting source URL (optional, HTTPS)</label><input id="ideaSource" type="url" placeholder="https://…" maxlength="1000">
    <div class="form-trap" aria-hidden="true"><label for="ideaWebsite">Leave this blank</label><input id="ideaWebsite" tabindex="-1" autocomplete="off"></div>
    <button class="btn gold" type="submit">Send for review →</button><p id="suggestionStatus" class="suggestion-status" role="status" aria-live="polite"></p>
   </form></div><aside class="paper-panel"><div class="eyebrow">How suggestions work</div><h2>Reviewed before publication</h2><p><strong>1.</strong> You send your idea.</p><p><strong>2.</strong> The editorial team checks evidence, Scripture context, and the review's existing findings.</p><p><strong>3.</strong> Editors approve or decline it. Approved ideas may be shared with readers, separately labeled from the site's own assessments.</p><p class="muted">Submitting does not change a film's rating or verdict. Editorial sign-offs remain separate.</p></aside></div></section>`;
}

function reviewSources(r){
  const record=marvelEvidenceById[r.contentEvidenceId||r.id]||supplementalContentEvidenceById[r.contentEvidenceId||r.id]||contentEvidenceById[r.contentEvidenceId||r.id];
  const links=collectReviewSources(r,record,getFamilyAdvisories(r),faithReferences(r),renderBiblicalParallels(r));
  return `<section id="review-sources" class="paper-panel detail-section review-target" tabindex="-1">
    <h2>Sources</h2>
    ${r.verdict?`<p class="review-status source-review-status">${esc(reviewStatus(r))}</p>`:''}
    ${links.length?`<ul class="source-list">${links.map(source=>
      `<li><a href="${esc(source.url)}" rel="noopener noreferrer" target="_blank">${esc(source.label||source.url)}</a></li>`).join('')}</ul>`:''}
    ${r.verdict?'':'<h3>Research starting points</h3>'}${r.verdict?'':researchLinksBlock(r)}
  </section>`;
}

function publicReviewText(value){
  return String(value||'')
    .replace(/^Provisional(?: Coptic Orthodox interpretation)?:\s*/i,'')
    .replace(/^Conservative provisional site suggestion/i,'Conservative age suggestion')
    .replace(/\s*This classification is based on the documented premise and major themes, not a full scene-by-scene verification; further content research could change it\./g,
      ' The assessment draws on the documented premise and major themes.')
    .replace(/\s*Complete content verification may require a different age recommendation\./g,'')
    .trimStart()
    .replace(/^[a-z]/, letter => letter.toUpperCase());
}

function themeRatingPreview(review){
  const themes = (review.themes || []).filter(isVisibleRating);
  const leaders = ['positive', 'harmful', 'context'].map(type =>
    themes.filter(theme => theme.type === type && theme.score > 0).sort((a, b) => b.score - a.score)[0]
  ).filter(Boolean);
  const ordered = [...new Set([...leaders, ...themes])];
  if (!ordered.length) return '';
  const arrow = (direction, label) => `<button type="button" class="theme-arrow" data-step="${direction}"
    aria-label="${label}" aria-controls="theme-track" hidden><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${direction < 0 ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'}"/></svg></button>`;
  return `<section class="theme-preview" aria-labelledby="theme-preview-heading">
    <header class="theme-preview-header">
      <h2 id="theme-preview-heading">Spiritual theme ratings</h2>
      <button type="button" data-review-jump="theme-ratings" aria-label="View all spiritual theme ratings">View all <span aria-hidden="true">↓</span></button>
    </header>
    <div class="theme-slider">
      ${arrow(-1, 'Previous theme ratings')}
      <ul id="theme-track" class="theme-preview-list" aria-label="Spiritual theme scores">${ordered.map(theme =>
        `<li><div><strong>${esc(theme.name)}</strong>${theme.portrayal ? `<small>${esc(theme.portrayal)}</small>` : ''}</div>
          <b class="theme-preview-score">${esc(theme.score)}<small>/5</small></b></li>`
      ).join('')}</ul>
      ${arrow(1, 'Next theme ratings')}
    </div>
    <small class="theme-position" aria-live="polite" aria-atomic="true"></small>
  </section>`;
}

function wireThemeSlider(track){
  const panel = track.closest('.theme-preview');
  const items = Array.from(track.children);
  const arrows = panel.querySelectorAll('.theme-arrow');
  const position = panel.querySelector('.theme-position');
  function layout(){
    const perPage = getComputedStyle(track).getPropertyValue('--themes-per-page').trim() === '1' ? 1 : 2;
    const last = Math.max(0, items.length - perPage);
    const stride = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft : 1;
    const first = Math.min(last, Math.max(0, Math.round(track.scrollLeft / (stride || 1))));
    return {first, last, perPage, stride};
  }
  function update(){
    const {first, last, perPage} = layout();
    for (const arrow of arrows){
      arrow.hidden = last === 0;
      arrow.setAttribute('aria-disabled', String(Number(arrow.dataset.step) < 0 ? first === 0 : first === last));
    }
    track.tabIndex = last ? 0 : -1;
    const range = perPage === 1 ? String(first + 1) : `${first + 1}–${first + perPage}`;
    const label = last ? `${range} of ${items.length}` : '';
    if (position.textContent !== label) position.textContent = label;
  }
  function move(step){
    const {first, last, perPage, stride} = layout();
    const next = Math.max(0, Math.min(last, first + step * perPage));
    track.scrollTo({left: next * stride, behavior: 'instant'});
    update();
  }
  for (const arrow of arrows) arrow.addEventListener('click', () => move(Number(arrow.dataset.step)));
  track.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  track.addEventListener('scroll', update, {passive: true});
  if('ResizeObserver' in window)new ResizeObserver(update).observe(track);
  update();
}

function reviewedDetail(r){
  const {before,themes}=reviewGuidance(r);
  const parallels=renderBiblicalParallels(r);
  const reflection=r.reflection||r.themeScripture||r.patristic?`<section id="spiritual-reflection" class="paper-panel detail-section review-target" tabindex="-1">
    <h2>Orthodox spiritual reflection</h2>
    ${r.reflection?`<p>${esc(publicReviewText(r.reflection))}</p>`:''}
    ${faithReferences(r)}
  </section>`:'';
  const discussion=r.questions?.length?`<section id="family-discussion" class="paper-panel detail-section review-target" tabindex="-1">
    <h2>After watching: Discuss as a family</h2>
    <ol class="review-questions">${r.questions.map(question=>`<li>${esc(question)}</li>`).join('')}</ol>
  </section>`:'';
  const destinations=[
    [before,'before-watch','Before you watch'],[reflection,'spiritual-reflection','Spiritual reflection'],
    [parallels,'gospel-parallels','Biblical parallels'],[discussion,'family-discussion','Family discussion'],
    [themes,'theme-ratings','Theme ratings'],[true,'review-sources','Sources']
  ];
  return `<div class="container review-back">
    <a href="/#browse" class="back-link">← Back to all movies</a>
    <div class="review-layout review-page"><div>
      ${reviewBanner(r)}
      <nav class="review-jump" aria-label="Jump to a review section">
        <span>Jump to</span>
        ${destinations.filter(([exists])=>exists).map(([,id,label])=>
          `<button type="button" class="small-btn" data-review-jump="${id}">${label}</button>`).join('')}
      </nav>
      <section class="paper-panel detail-section">
        <h2>Our independent Christian verdict</h2>
        ${r.verdictRationale?`<p>${esc(publicReviewText(r.verdictRationale))}</p>`:''}
        ${r.ageRationale?`<h3>Why this age guidance?</h3><p>${esc(publicReviewText(r.ageRationale))}</p>`:''}
      </section>
      ${reflection}${parallels}${discussion}${themes}
      <div id="communityIdeas" data-movie="${esc(r.id)}" aria-live="polite"></div>
    </div><aside class="review-sidebar">${before}${reviewSources(r)}</aside></div>
  </div>`;
}

function detail(id){
  const canonicalId=reviewAliases.get(id)??id;
  const r=allMovies().find(x=>x.id===canonicalId || x.contentEvidenceId===canonicalId);
  if(!r) return `<div class="container section"><h1>Review not found</h1><p><a class="text-link" href="/#browse">Browse movies →</a></p></div>`;
  return r.verdict ? reviewedDetail(r) : pendingDetail(r);
}

function about(){return aboutPage(scriptureQuotation("Philippians 4:8"));}

// Private approval backend lives at /studio/. The old client-side password editor was retired.
async function api(url){
 const r=await fetch(url,{cache:'no-store'});
 const data=await r.json().catch(()=>({error:'Invalid API response'}));
 if(!r.ok)throw Error(data.error||'Unable to fetch published reviews');
 return data;
}
async function refreshPublished(){
 try{
  const data=await api('/api/reviews');
  verificationOverrides=data.verification===undefined?{}:data.verification;
  published=(data.reviews||[]).map((r,i)=>({...r,posterClass:coverClass(r,i),sourceLinks:r.sourceLinks||sourceSearchLinks(r)}));
 }catch(e){verificationOverrides=null;published=[];console.warn('Published reviews unavailable',e.message);}
}
let metricTimer;
function trackPublicEvent(evt){trackAudience(evt);}
let lastTrackedRoute='';
function updateNav(hash){
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',hash.split('/')[0]===a.dataset.nav));
}

async function sendSuggestion(event){
  event.preventDefault();
  const button=event.target.querySelector('button[type="submit"]');
  const status=document.getElementById('suggestionStatus');
  button.disabled=true;status.textContent='Submitting your suggestion…';status.className='suggestion-status';
  const payload={action:'submit',kind:document.getElementById('ideaKind').value,movie_id:document.getElementById('ideaMovie').value,
    movie_title:document.getElementById('ideaTitle').value.trim(),scripture_reference:document.getElementById('ideaScripture').value.trim(),
    details:document.getElementById('ideaDetails').value.trim(),source_url:document.getElementById('ideaSource').value.trim(),website:document.getElementById('ideaWebsite').value};
  try{
    const response=await fetch('/api/suggestions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),credentials:'omit'});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw Error(data.error||'Unable to send the suggestion.');
    status.textContent='Thank you! Your idea was received and is awaiting editorial review. It has not been published.';
    status.classList.add('good');trackAudience({kind:'suggestion'});event.target.reset();
  }catch(error){status.textContent=error.message;status.classList.add('bad')}
  finally{button.disabled=false}
}
function wire(){
  app.querySelectorAll('[data-share-url]').forEach(button=>button.addEventListener('click',async()=>{
    const status=button.parentElement.querySelector('.share-status');
    clearTimeout(button.shareReset);
    status.textContent='';
    try{
      if(navigator.share){await navigator.share({title:button.dataset.shareTitle,url:button.dataset.shareUrl});trackAudience({kind:'share'});}
      else{
        await navigator.clipboard.writeText(button.dataset.shareUrl);trackAudience({kind:'share'});
        status.textContent='Link copied.';
        button.shareReset=setTimeout(()=>{status.textContent='';},2500);
      }
    }catch(error){
      if(error.name!=='AbortError')status.textContent='Copy this URL: '+button.dataset.shareUrl;
    }
  }));
  const track = document.getElementById('theme-track');
  if (track) wireThemeSlider(track);
  app.querySelectorAll('[data-review-jump]').forEach(button=>button.addEventListener('click',()=>{
    const section=document.getElementById(button.dataset.reviewJump);
    if(!section)return;
    if (section.id === 'theme-ratings') section.querySelector('details').open = true;
    section.focus({preventScroll:true});
    section.scrollIntoView({block:'start'});
  }));
  const suggestionForm=document.getElementById('suggestionForm');
  if(suggestionForm){
    const kind=document.getElementById('ideaKind');
    const details=document.getElementById('ideaDetails');
    const scripture=document.getElementById('ideaScripture');
    const configureFields=()=>{
      const filmRequest=kind.value==='film_request';
      details.required=!filmRequest;
      document.getElementById('ideaDetailsOptional').hidden=!filmRequest;
      details.minLength=filmRequest?0:25;
      scripture.required=['biblical_parallel','gospel_reflection'].includes(kind.value);
      const scriptureVisible=scripture.required;
      scripture.hidden=!scriptureVisible;
      suggestionForm.querySelector('label[for="ideaScripture"]').hidden=!scriptureVisible;
    };
    kind.addEventListener('change',configureFields);
    suggestionForm.addEventListener('reset',()=>queueMicrotask(configureFields));
    suggestionForm.addEventListener('submit',sendSuggestion);
    configureFields();
  }
  document.getElementById('heroSearch')?.addEventListener('submit',e=>{e.preventDefault();currentSearch=document.getElementById('heroInput').value;if(location.hash==='#browse')render();else location.hash='#browse';const q=currentSearch.trim();if(q.length>=2&&q.length<=60)trackPublicEvent({kind:'search',query_term:q,result_count:allMovies().filter(matchesFilters).length});});
  if(document.getElementById('filteredResults')){
    for(const [id,setter] of [['searchFilter',v=>currentSearch=v],['verdictFilter',v=>currentVerdict=v],['ageFilter',v=>currentAge=v],['genreFilter',v=>currentGenre=v],['themeFilter',v=>currentTheme=v],['warningFilter',v=>currentWarning=v],['collectionFilter',v=>currentCollection=v],['franchiseFilter',v=>currentFranchise=v],['reviewFilter',v=>currentReviewStatus=v]]){
      document.getElementById(id).addEventListener(id==='searchFilter'?'input':'change',e=>{setter(e.target.value);drawFiltered();});
    }
    document.getElementById('resetFilters')?.addEventListener('click',()=>{currentSearch='';currentVerdict=currentAge=currentGenre=currentTheme=currentWarning=currentCollection=currentFranchise=currentReviewStatus='all';if(location.hash==='#browse')render();else location.hash='#browse';});
    drawFiltered();
  }
  // Public app has no editing capability. The dedicated Studio is in /studio/.
  const search=document.getElementById('searchFilter');
  if(search)search.addEventListener('input',()=>{
    clearTimeout(metricTimer);
    metricTimer=setTimeout(()=>{
      const q=search.value.trim();if(q.length>=2&&q.length<=60){
       const count=allMovies().filter(matchesFilters).length;
       trackPublicEvent({kind:'search',query_term:q,result_count:count});
      }
    },1300);
  });
}

function loadPosters(){
  if(location.protocol==='file:')return;
  posterObserver?.disconnect();
  const elems=Array.from(app.querySelectorAll('.poster[data-poster-title]:not(.poster-image)'));
  function resolve(el){
    if(loadingPosters.has(el)||el.classList.contains('poster-image'))return;
    loadingPosters.add(el);
    const {posterTitle:title,posterYear:year}=el.dataset;
    posterCache.lookup(title,year).then(url=>{
      if(!url||!el.isConnected||el.classList.contains('poster-image')){loadingPosters.delete(el);return;}
      const img=document.createElement('img');
      img.decoding='async';img.alt=title+' movie poster';img.referrerPolicy='no-referrer';
      // Keep the branded cover until the real image is ready to paint.
      img.hidden=true;
      img.onload=()=>{loadingPosters.delete(el);el.classList.add('poster-image');img.hidden=false;};
      img.onerror=()=>{loadingPosters.delete(el);img.remove();el.classList.remove('poster-image');};
      el.prepend(img);img.src=url;
    }).catch(()=>loadingPosters.delete(el));
  }
  if(!('IntersectionObserver' in window)){elems.forEach(resolve);return;}
  posterObserver=new IntersectionObserver((entries,observer)=>{
    for(const entry of entries)if(entry.isIntersecting){
      observer.unobserve(entry.target);
      resolve(entry.target);
    }
  },{rootMargin:'700px'});
  elems.forEach(el=>posterObserver.observe(el));
}

function render(){
  if(location.hash==='#content'){app.focus();return;}
  const slug=location.pathname.match(/^\/movies\/([^/]+)\/?$/)?.[1];
  const routeMovie=slug?allMovies().find(m=>movieSlug(m)===slug):null;
  let route=location.hash.slice(1)||(slug?(routeMovie?'review/'+routeMovie.id:'review/not-found'):'home');
  try{route=decodeURIComponent(route)}catch{route='review/not-found'}
  if(route==='browse/collections')currentCollection='all';
  else if(route.startsWith('browse/'))currentCollection=Object.hasOwn(collections,route.slice(7))?route.slice(7):'all';
  else if(route==='browse')currentCollection='all';
  const hash=route==='method'?'about/approach':route;
  if(hash==='admin'){location.replace('/studio/');return;}
  if(slug&&!routeMovie&&!location.hash&&app.querySelector('.review-back')){wire();loadPosters();return;}
  app.innerHTML=hash==='home'?home():(hash==='browse'||hash.startsWith('browse/'))?browse():(hash==='about'||hash==='about/approach')?about():hash==='about/team'?about():hash==='suggest'?suggestionPage():hash.startsWith('suggest/')?suggestionPage(hash.slice(8)):hash.startsWith('review/')?detail(hash.slice(7)):home();
  const routeChanged=lastTrackedRoute!==hash;
  if(routeChanged){
    lastTrackedRoute=hash;
    trackAudience({kind:'page_view',page:hash.startsWith('review/')?'movie':hash.startsWith('browse')?'browse':hash.startsWith('about')?'about':hash.startsWith('suggest')?'suggestions':'home'});
  }
  if(hash.startsWith('review/')){
    const id=hash.slice(7);const movie=allMovies().find(x=>x.id===id||x.contentEvidenceId===id);
    if(movie){if(routeChanged)trackPublicEvent({kind:'movie_view',movie_id:movie.id,movie_title:movie.title});loadCommunityIdeas(movie.id)}
  }
  updateNav(hash);
  wire();
  loadPosters();
  if(hash==='about/approach') document.getElementById('review-approach').scrollIntoView();
  else if(hash==='about/team') document.getElementById('editorial-team').scrollIntoView();
  else window.scrollTo(0,0);
}

if(browser){
document.getElementById('mobileNav').onclick=()=>{
  mobileOpen=!mobileOpen;
  document.getElementById('mobileNav').setAttribute('aria-expanded',String(mobileOpen));
  let nav=document.getElementById('mobileMenu');
  if(!nav){
    nav=document.createElement('div');
    nav.id='mobileMenu';
    nav.className='mobile-menu';
    nav.innerHTML='<a href="/#home">Home</a><a href="/#browse">Browse movies</a><a href="/#about">About</a><a href="/#suggest">Reader Suggestions</a><a href="/#browse/collections">Collections</a>';
    document.querySelector('.nav').append(nav);
  }
  
  nav.style.display=mobileOpen?'flex':'none';
};

window.addEventListener('hashchange',()=>{mobileOpen=false;document.getElementById('mobileNav').setAttribute('aria-expanded','false');document.getElementById('mobileMenu')?.remove();render();});
await refreshPublished();
render();
}
export {allMovies,home,reviewedDetail,pendingDetail};
export function setPublishedForBuild(reviews,curation={},overrides={}){verificationOverrides=overrides;published=reviews||[];}
