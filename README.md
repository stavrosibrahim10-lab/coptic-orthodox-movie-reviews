# The Orthodox Lens — V12

A Netlify-ready independent Christian film-review site informed by the historic Orthodox tradition, **not** an official publication or endorsement of any Church or synod.

See [V12_RELEASE_NOTES.md](V12_RELEASE_NOTES.md) for audited counts and important publication limitations.

- Movie catalog entries with authentic poster lookup via TMDB
- Provisional, source-linked review pages with Scripture, ratings, age suggestions, warnings, and five discussion questions
- Film research pages without an assigned spiritual verdict or age rating; no unverified absence claims
- St. Basil patristic paraphrase with source for selected films
- About page, Philippians 4:8, pastoral direction, and preservation of existing visual design

## Deployment
Link the project root to the existing Netlify GitHub repository, with `netlify.toml` in the repository root. The public website files are in `public`; the poster endpoint is `netlify/functions/poster.mjs`. The TMDB v3 key must be defined in Netlify's server environment as `TMDB_API_KEY`, not committed to code.

## Preview
Standalone HTML preview of this build is distributed separately. It displays the real reviews and styled fallback covers. Dynamic poster lookup is available on Netlify because it requires the server-side TMDB function and configured secret.

## Editorial review
All verdicts remain preliminary. IMDb, Common Sense Media, and Dove are useful starting points but do not grant permission to reproduce full reviews. Only use authorized summaries and source-specific factual observations. Full theological sign-off, cross-checking of content warnings, and production AI editorial workflows are additional work.

## Scripture and patristic editorial standard
All current and future Scripture references must use NKJV and link to Catena. Do not reproduce full copyrighted verse text without permission; link to the passage instead. Church Fathers quotations must be checked against the exact Catena commentary, with author and work recorded. Use a verified original work only where Catena lacks the passage, and clearly label paraphrases. Never label merely related commentary as the source of a quotation. Applies to Editorial Studio, review drafts, Stage 5 and newsletters.

### Inline NKJV text
The shared `public/nkjv-licensed-quotes.js` inventory renders exact quotations directly on the homepage, About page, movie reviews, biblical parallels and the newsletter, with Catena reference links. It initially contains two limited quotations. Before expanding this inventory, confirm that the publisher's quotation policy covers the intended website use or obtain written permission and supply verified text. See https://www.harpercollinschristian.com/sales-and-rights/permissions/. Missing passages remain links, never substituted KJV or generated wording. Patristic quotations continue using the existing renderer and verified source citations.

Run `npm run scripture:audit` to obtain the deduplicated reference list, Catena links and missing text counts, including stored draft reviews. To load a text file supplied under a suitable license, use `npm run scripture:import -- /path/to/authorized.json --authorized --require-complete`. The file must contain translation (NKJV), permissionBasis (a record of the applicable authorization), and quotations (an array of reference, exact text and corresponding Catena sourceUrl). Keep the input and license paperwork outside the public repository. The importer validates structure and matching citation, not textual authenticity or legal permission; these require independent verification. `npm run scripture:audit -- --require-complete` is the completeness gate. Whole chapters require special attention. No scraping, guessed verses or credentials in browser code. If permissions limit chapter or email use, do not include restricted content. 
