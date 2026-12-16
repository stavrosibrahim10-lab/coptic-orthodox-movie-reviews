# Stage 4 — December 11 independent source handoff and CI verification

Baseline commit: `3798deb876f0f5c5ae3d59b171d5d53cc2f02d56`. Draft PR #25 only. No approval, publication or release reconciliation is implied.

## Technical checks
The GitHub Actions [Verify TOL job](https://github.com/stavrosibrahim10-lab/coptic-orthodox-movie-reviews/actions/runs/48892594586/job/150362752670) on commit `3798deb876f0f5c5ae3d59b171d5d53cc2f02d56` completed successfully: 82 tests, 82 passes, zero failures; production build passed. This supersedes the earlier 27/30 agent-local report for that CI snapshot, but does not prove that different local fixtures or environments now pass. The build emitted 317 unique movie pages and 205 indexable URLs, whereas the fixed Stage 4 audit includes 315 titles. Reconcile the two additional page IDs against the catalog scope before claiming live-catalog-wide coverage; do not silently change the agreed PR scope.

## Canonical queue at baseline
- 315 ledger rows; 315 with source-linked entries in six content categories.
- 221 numerical records; 94 unverified.
- Odd non-Marvel: 37; even non-Marvel: 22; Marvel additions: 35.
- 315 independent release clearances remain open.

## Source research handoff
These observations are factual context for family content guidance, not a judgment about any identity or relationship. Transcript pages were accessible in the browser, but only displayed excerpts were examined; do not treat them as independently reviewed complete captions. No score or absence assertion is authorized from this note.

| Catalog ID | Edition and verified scene context | Sources and remaining work |
| --- | --- | --- |
| review-thepolarexpress-2004 | 2004 feature. The train dialogue centers on Santa and a child's friendships, including Billy's new friends. Common Sense Media explicitly marks its sex/romance/nudity category not present. | [BBFC](https://www.bbfc.co.uk/release/the-polar-express-q29sbgvjdglvbjpwwc0znty5ode), [dialogue](https://www.transcripts.foreverdreaming.org/viewtopic.php?t=32440), [Common Sense Media](https://www.commonsensemedia.org/movie-reviews/the-polar-express). BBFC lists 99m50s 2D and 100m54s 3D submissions while CSM lists 92m; identify the feature-only master and review the complete visuals. |
| review-theprincessbride-1987 | 1987 theatrical film. The story depicts Westley and Buttercup's romance, coerced wedding preparations, Miracle Max and his wife, and a grandfather telling his grandson a story. | [BBFC](https://www.bbfc.co.uk/release/the-princess-bride-q29sbgvjdglvbjpwwc0yotq4nzi), [dialogue](https://transcripts.foreverdreaming.org/viewtopic.php?t=35126), [Common Sense Media](https://www.commonsensemedia.org/movie-reviews/the-princess-bride). Match the 98m06s cinema master and check all captions and visuals. |
| catalog-2006-akeelah-and-the-bee | 2006 feature. Dialogue confirms Akeelah's mentor discussing the death of his daughter and separation from his wife; parental guidance identifies grief and family/community support. | [BBFC](https://www.bbfc.co.uk/release/akeelah-and-the-bee-q29sbgvjdglvbjpwwc0znzi4nzg), [AFI](https://watch.afi.com/movie/akeelah-and-the-bee), [dialogue](https://transcripts.foreverdreaming.org/viewtopic.php?t=131854), [guide](https://www.commonsensemedia.org/movie-reviews/akeelah-and-the-bee). BBFC lists 112m47s; Kids-In-Mind full page was inaccessible. Review the exact released version and all visuals. |
| catalog-1998-thetrumanshow | 1998 theatrical feature. The posted dialogue depicts Truman's marriage to Meryl, and the manufactured domestic relationships used by the television production. | [Paramount](https://www.paramount.com/movies/the-truman-show), [BBFC](https://www.bbfc.co.uk/release/the-truman-show-q29sbgvjdglvbjpwwc0zmzq1mjq), [dialogue](https://transcripts.foreverdreaming.org/viewtopic.php?t=162901), [guide](https://www.commonsensemedia.org/movie-reviews/the-truman-show). BBFC lists 102m54s; Kids-In-Mind full page inaccessible. Review complete captions and visual master. |

## Remaining queue by assigned worker
### Oversight — odd non-Marvel (37)
- `film-toy-story-5` — Toy Story 5 (2026)
- `film-king-of-kings` — The King of Kings (2025)
- `batch1-2019-klaus` — Klaus (2019)
- `film-david-2025` — David (2025)
- `film-dora-and-the-search-for-sol-dorado-2025` — Dora and the Search for Sol Dorado (2025)
- `film-guardians-of-the-galapagos-2025` — Guardians of the Galapagos (2025)
- `film-pets-2025` — Pets (2025)
- `film-the-colors-within-2025` — The Colors Within (2025)
- `film-paw-patrol-the-dino-movie-2026` — PAW Patrol: The Dino Movie (2026)
- `film-minions-monsters-2026` — Minions & Monsters (2026)
- `film-not-my-dog-2026` — Not My Dog (2026)
- `film-before-the-ice-melts-2026` — Before the Ice Melts (2026)
- `review-theprincessbride-1987` — The Princess Bride (1987)
- `review-thepolarexpress-2004` — The Polar Express (2004)
- `catalog-2026-thesheepdetectives` — The Sheep Detectives (2026)
- `catalog-2006-akeelah-and-the-bee` — Akeelah and the Bee (2006)
- `catalog-2002-harrypotterandthechamberofsecrets` — Harry Potter and the Chamber of Secrets (2002)
- `catalog-2025-thefantasticfourfirststeps` — The Fantastic Four: First Steps (2025)
- `catalog-2022-guillermodeltorospinocchio` — Guillermo del Toro’s Pinocchio (2022)
- `catalog-1998-thetrumanshow` — The Truman Show (1998)
- `catalog-2002-thelordoftheringsthetwotowers` — The Lord of the Rings: The Two Towers (2002)
- `catalog-2003-thelordoftheringsthereturnoftheking` — The Lord of the Rings: The Return of the King (2003)
- `catalog-1998-mulan` — Mulan (1998)
- `catalog-2001-monstersinc` — Monsters, Inc. (2001)
- `catalog-1940-pinocchio` — Pinocchio (1940)
- `catalog-1964-marypoppins` — Mary Poppins (1964)
- `catalog-2020-overthemoon` — Over the Moon (2020)
- `catalog-1995-pocahontas` — Pocahontas (1995)
- `catalog-1967-thejunglebook` — The Jungle Book (1967)
- `catalog-1950-cinderella` — Cinderella (1950)
- `catalog-1937-snowwhiteandthesevendwarfs` — Snow White and the Seven Dwarfs (1937)
- `catalog-1990-therescuersdownunder` — The Rescuers Down Under (1990)
- `catalog-1999-tarzan` — Tarzan (1999)
- `catalog-2001-atlantisthelostempire` — Atlantis: The Lost Empire (2001)
- `catalog-2007-meettherobinsons` — Meet the Robinsons (2007)
- `catalog-1993-thesandlot` — The Sandlot (1993)
- `catalog-2020-hamilton` — Hamilton (2020)

### Evidence resolution — even non-Marvel (22)
- `film-hoppers` — Hoppers (2026)
- `film-paddington-peru` — Paddington in Peru (2024)
- `film-hola-frida-2025` — Hola Frida (2025)
- `film-arco-2025` — Arco (2025)
- `film-pangolin-kulu-s-journey-2025` — Pangolin: Kulu’s Journey (2025)
- `film-a-tooth-fairy-tale-2025` — A Tooth Fairy Tale (2025)
- `film-grow-2025` — Grow (2025)
- `film-monster-mia-2026` — Monster Mia (2026)
- `film-the-cat-in-the-hat-2026` — The Cat in the Hat (2026)
- `film-tom-and-jerry-forbidden-compass-2026` — Tom and Jerry: Forbidden Compass (2026)
- `film-coyote-vs-acme-2026` — Coyote vs. Acme (2026)
- `film-forgotten-island-2026` — Forgotten Island (2026)
- `film-the-magic-faraway-tree-2026` — The Magic Faraway Tree (2026)
- `film-super-charlie-2026` — Super-Charlie (2026)
- `film-chickenhare-and-the-secret-of-the-groundhog-2026` — Chickenhare and the Secret of the Groundhog (2026)
- `review-theboyandtheheron-2023` — The Boy and the Heron (2023)
- `review-thesupermariogalaxymovie-2026` — The Super Mario Galaxy Movie (2026)
- `catalog-2026-goat` — GOAT (2026)
- `catalog-2022-theseabeast` — The Sea Beast (2022)
- `catalog-1940-fantasia` — Fantasia (1940)
- `catalog-2020-wolfwalkers` — Wolfwalkers (2020)
- `catalog-2022-thechosenseasonthreefinale` — The Chosen: Season Three Finale (2023)

### Assessment completion — Marvel (35)
- `marvel-1978-dr-strange` — Dr. Strange (1978)
- `marvel-1979-captain-america` — Captain America (1979)
- `marvel-1979-captain-america-ii-death-too-soon` — Captain America II: Death Too Soon (1979)
- `marvel-1980-dracula-sovereign-of-the-damned` — Dracula: Sovereign of the Damned (1980)
- `marvel-1981-the-monster-of-frankenstein` — The Monster of Frankenstein (1981)
- `marvel-1986-howard-the-duck` — Howard the Duck (1986)
- `marvel-1988-the-incredible-hulk-returns` — The Incredible Hulk Returns (1988)
- `marvel-1989-the-punisher` — The Punisher (1989)
- `marvel-1989-the-trial-of-the-incredible-hulk` — The Trial of the Incredible Hulk (1989)
- `marvel-1990-captain-america` — Captain America (1990)
- `marvel-1990-the-death-of-the-incredible-hulk` — The Death of the Incredible Hulk (1990)
- `marvel-1996-generation-x` — Generation X (1996)
- `marvel-1998-blade` — Blade (1998)
- `marvel-1998-nick-fury-agent-of-s-h-i-e-l-d` — Nick Fury: Agent of S.H.I.E.L.D. (1998)
- `marvel-2002-blade-ii` — Blade II (2002)
- `marvel-2005-man-thing` — Man-Thing (2005)
- `marvel-2006-ultimate-avengers` — Ultimate Avengers (2006)
- `marvel-2006-ultimate-avengers-2-rise-of-the-panther` — Ultimate Avengers 2: Rise of the Panther (2006)
- `marvel-2006-x-men-the-last-stand` — X-Men: The Last Stand (2006)
- `marvel-2007-doctor-strange-the-sorcerer-supreme` — Doctor Strange: The Sorcerer Supreme (2007)
- `marvel-2007-ghost-rider` — Ghost Rider (2007)
- `marvel-2007-the-invincible-iron-man` — The Invincible Iron Man (2007)
- `marvel-2008-next-avengers-heroes-of-tomorrow` — Next Avengers: Heroes of Tomorrow (2008)
- `marvel-2008-punisher-war-zone` — Punisher: War Zone (2008)
- `marvel-2009-hulk-vs` — Hulk Vs. (2009)
- `marvel-2010-planet-hulk` — Planet Hulk (2010)
- `marvel-2011-thor-tales-of-asgard` — Thor: Tales of Asgard (2011)
- `marvel-2011-x-men-first-class` — X-Men: First Class (2011)
- `marvel-2013-iron-man-hulk-heroes-united` — Iron Man & Hulk: Heroes United (2013)
- `marvel-2013-iron-man-rise-of-technovore` — Iron Man: Rise of Technovore (2013)
- `marvel-2014-avengers-confidential-black-widow-punisher` — Avengers Confidential: Black Widow & Punisher (2014)
- `marvel-2014-iron-man-captain-america-heroes-united` — Iron Man & Captain America: Heroes United (2014)
- `marvel-2015-marvel-super-hero-adventures-frost-fight` — Marvel Super Hero Adventures: Frost Fight! (2015)
- `marvel-2016-hulk-where-monsters-dwell` — Hulk: Where Monsters Dwell (2016)
- `marvel-2026-spider-man-brand-new-day` — Spider-Man: Brand New Day (2026)

The scheduled workers must refresh the canonical ledger before claiming or committing any title; this is a snapshot rather than a second canonical queue. Preserve evidence standards and all independent clearance gates.
