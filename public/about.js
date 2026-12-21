// One public page for the mission, review methodology and editorial standards.
const ratings=[
  ['0/5','Absent','Verified as not present in adequate evidence'],
  ['1/5','Minimal','Brief or incidental'],
  ['2/5','Limited','Noticeable but secondary'],
  ['3/5','Significant','Repeated or influential'],
  ['4/5','Strong','Prominent or especially impactful'],
  ['5/5','Defining','Central or extraordinarily intense'],
  ['N/V','Not verified','Cannot determine from available evidence']
];

export function aboutPage(guidingScripture){
  return `<div class="about-page">
    <section class="page-hero about-hero"><div class="container">
      <h1>About The Orthodox Lens</h1>
      <p class="about-lede">Helping families watch with discernment, recognize virtue, and talk about the stories that shape us.</p>
      <p>We are an independent movie-review resource for families, informed by Scripture and the historic Coptic Orthodox Christian tradition. Our goal is not to forbid entertainment, but to help parents and viewers make thoughtful choices.</p>
      <a class="text-link" href="/#about/approach">Explore our review framework →</a>
    </div></section>
    <div class="container about-body">
      <div class="about-foundation">
        <div><h2>Faith, film &amp; discernment</h2><p>We consider not only what a movie shows, but what it celebrates, what it challenges, and how its messages may shape our spiritual lives. Our reflections draw on Scripture and the Church Fathers where relevant, and we welcome Christians from different traditions.</p><p>We are not an official publication or representative of any Orthodox Church, bishop, synod, or religious institution. Our evaluations are independent editorial opinions.</p></div>
        <aside class="paper-panel about-scripture"><h3>Our guiding Scripture</h3><p class="about-scripture-ref">Philippians 4:8</p>${guidingScripture}</aside>
      </div>

      <section class="about-section" id="review-approach" aria-labelledby="review-approach-title">
        <h2 id="review-approach-title">How we review films</h2>
        <p class="about-intro">Every review brings together a spiritual verdict, theme ratings, age guidance, and evidence. These answer different questions and should be read together.</p>
        <h3>Spiritual verdicts</h3>
        <div class="about-verdicts">
          <article class="about-verdict edifying"><h4><span aria-hidden="true">✦</span> Edifying</h4><p>Encourages Christian virtue and spiritual reflection.</p></article>
          <article class="about-verdict neutral"><h4><span aria-hidden="true">◌</span> Neutral</h4><p>Mostly recreational or morally mixed; watch with thoughtful discernment.</p></article>
          <article class="about-verdict destructive"><h4><span aria-hidden="true">⚑</span> Destructive</h4><p>Substantially glorifies sin, undermines virtue, or contains severe harmful material outweighing its positive moral value.</p></article>
        </div>
        <div class="about-rating-layout">
          <div class="paper-panel about-scale">
            <h3>Theme ratings: 0–5</h3><p>The score indicates how prominent a theme is. The portrayal explains whether the film affirms, criticizes, or simply depicts it. Presence is not the same as endorsement.</p>
            <div class="about-table-wrap"><table class="rubric"><caption class="about-table-caption">Theme score definitions</caption><thead><tr><th scope="col">Score</th><th scope="col">Definition</th><th scope="col">Meaning</th></tr></thead><tbody>${ratings.map(([score,label,meaning])=>`<tr><th scope="row">${score}</th><td>${label}</td><td>${meaning}</td></tr>`).join('')}</tbody></table></div>
          </div>
          <div class="paper-panel about-weight">
            <h3>What shapes the verdict?</h3>
            <dl class="about-weights">
              <div><dt>Overall moral message</dt><dd>35%</dd></div>
              <div><dt>Portrayal of virtue and sin</dt><dd>30%</dd></div>
              <div><dt>Severity and exposure</dt><dd>25%</dd></div>
              <div><dt>Spiritual reflection potential</dt><dd>10%</dd></div>
            </dl>
            <p>These weights guide discussion rather than mechanically decide a verdict. Severe content triggers closer human review.</p>
          </div>
        </div>
        <div class="two-col about-guidance">
          <article class="paper-panel"><h3>Age guidance</h3><p class="about-age">All Ages · 7+ · 10+ · 13+ · 16+ · 18+ · Not Recommended</p><p>Age guidance is separate from the verdict. A story can be edifying for a mature teenager while unsuitable for a younger child. Parents make the final decision.</p></article>
          <article class="paper-panel"><h3>Content and family advisories</h3><p>We consider relationships, parental authority, father figures, mature coming-of-age topics and advocacy alongside other virtues and concerns. Theme ratings link to available scene evidence; the Before you watch panel groups additional content findings. Interpretations of subtext and creative inspiration are attributed to sources.</p></article>
        </div>
      </section>

      <section class="about-section" aria-labelledby="editorial-standards-title">
        <h2 id="editorial-standards-title">Editorial standards &amp; accountability</h2>
        <p class="about-intro">An honest review distinguishes what can be verified about a film from our interpretation of its spiritual message.</p>
        <div class="two-col">
          <article class="paper-panel"><h3>Evidence and sources</h3><p>We consult film-specific references such as BBFC, IMDb parental guides, Common Sense Media and Plugged In where available. We retain source links and distinguish documented findings from interpretation. Missing evidence is not proof of absence; uncertain findings remain unverified.</p></article>
          <article class="paper-panel"><h3>AI assistance and human approval</h3><p>AI assists research and drafting; final approval requires independent human editorial verification of film facts, citations, and theological interpretation. Named reviewer and theological reviewer credits will be added when participation and consent are confirmed. A provisional assessment is not a clergy-approved review.</p></article>
        </div>
        <p class="about-source-note">Inline Scripture quotations use the King James Version (KJV); passage links offer the NKJV at Bible Gateway without reproducing its copyrighted text. Church Fathers commentary is sourced from Catena when verified, or from the cited original work. We do not fabricate quotations or present personal interpretations as official doctrine. Check each movie page for its editorial status.</p>
      </section>

      <section class="about-section" id="editorial-team" aria-labelledby="editorial-team-title"><h2 id="editorial-team-title">Editorial team &amp; review process</h2><p>The Orthodox Lens is an independent project. AI assists source research and draft writing. Human editors verify film facts and age guidance, and theological reviewers evaluate Scripture, patristic context and spiritual conclusions before a review is published.</p><p><strong>Reviewed</strong> means the required human sign-offs are complete. <strong>Provisional</strong> means they are not. A personal screening describes viewing, not theological approval.</p><p>Reviewer names and credentials will be published only after their participation and consent are confirmed. No church endorsement is implied.</p><a class="text-link" href="/#suggest">Send an editorial correction →</a></section>
      <section class="about-section about-family" aria-labelledby="about-family-title">
        <h2 id="about-family-title">Make movie night meaningful</h2>
        <p>Our post-viewing questions help families discuss truthfulness, humility, courage, relationships, and the difference between depicting wrongdoing and endorsing it. Neutral films in particular can open meaningful conversations.</p>
        <p><strong>A pastoral reminder:</strong> Reviews and age recommendations are suggestions, not spiritual direction or a replacement for a family's judgment. Seek personal guidance from your father of confession or parish priest.</p>
        <a class="btn" href="/#browse">Explore movie reviews →</a>
      </section>

      <aside class="about-credits" aria-label="Artwork attribution"><h3>Movie artwork</h3><p>Movie covers are loaded from <a class="text-link" href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer">The Movie Database (TMDB)</a> when a film can be reliably matched. This product uses the TMDB API but is not endorsed or certified by TMDB.</p></aside>
    </div>
  </div>`;
}
