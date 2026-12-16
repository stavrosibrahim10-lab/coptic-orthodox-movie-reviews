# Review completion audit

Run `node scripts/audit-review-completion.mjs --stage4` to reproduce the fixed ledger. The command checks membership against 315 screening notes and reports additional IDs on standard error. Run `node scripts/audit-review-completion.mjs --summary` for the entire catalog.

The simulated merge at `df9792a` includes two later additions outside this cohort. *The Cat in the Hat* (2003, `film-the-cat-in-the-hat-2003`) and *Zero A.D.: The Birth of Christ* (2026, `film-zero-ad-the-birth-of-christ-2026`) both have open scores and independent checks. The combined catalog has 317 entries, four unverified scores and 317 open release checks. The 2026 animated Cat feature is a separate record inside Stage 4.

Snapshot refreshed December 15, 2026 on `editorial/stage-4-completion` for draft PR #25.

| Check | Films |
| --- | ---: |
| Unique catalog entries | 315 |
| Newly added Marvel entries | 113 |
| Existing review records in the repository | 315 |
| New Marvel review drafts attached to this audit | 113 |
| Catalog titles still missing a review record | 0 |
| Records passing the Studio draft validator | 315 |
| Records with a source-linked entry in each of six content categories | 315 |
| Records with one or more open content categories | 0 |
| Entries without a numeric LGBTQ score in audited files | 2 |
| Entries with unresolved release screening | 315 |
| Independently linked screening evidence notes | 315 |
| Catalog titles without a separate screening evidence file | 0 |
| Screening evidence files awaiting canonical reconciliation | 0 |
| Evidence records awaiting initial independent source-scope review | 0 |
| Evidence records with an initial independent source-scope review | 315 |
| Records needing a film-specific biblical parallel | 214 |
| Records needing an exact or otherwise verified Church Fathers quotation | 214 |
| Records with a Stage 4 evidence audit proposal | 315 |
| Records passing every repository checklist item | 0 |

December 11 content-evidence reconciliation: the final open category, spiritual material in the 1979 Reb Brown *Captain America* pilot, now has a source-linked finding. The dialogue and release synopsis explicitly attribute the hero's enhanced abilities to an experimental hormone rather than magic or a religious rite. The finding is scoped to the origin sequence; complete released-master dialogue/visual review remains open. See [draft batch 27](review-drafts-marvel-batch-27.json). This does not change any numerical screening scores or provide final clearance.

[Film-by-film results](review-completion.tsv) · [Marvel draft batch 1](review-drafts-marvel-batch-01.json) · [Marvel draft batch 2](review-drafts-marvel-batch-02.json) · [Marvel draft batch 3](review-drafts-marvel-batch-03.json) · [Marvel draft batch 4](review-drafts-marvel-batch-04.json) · [Marvel draft batch 5](review-drafts-marvel-batch-05.json) · [Marvel draft batch 6](review-drafts-marvel-batch-06.json) · [Marvel draft batch 7](review-drafts-marvel-batch-07.json) · [Marvel draft batch 8](review-drafts-marvel-batch-08.json) · [Marvel draft batch 9](review-drafts-marvel-batch-09.json) · [Marvel draft batch 10](review-drafts-marvel-batch-10.json) · [Marvel draft batch 11](review-drafts-marvel-batch-11.json) · [Marvel draft batch 12](review-drafts-marvel-batch-12.json)

Canonical reconciliation counts linked evidence records. All 315 have an initial source-scope review recorded in the checkpoint; the December 7 refresh synchronizes the 20 stale ledger statuses with those existing records. This is not full-film verification or final clearance.

The Studio draft validator checks required fields and rubric constraints. The content columns show whether the repository links an observation or an explicitly scoped absence in the six categories. They do not certify that reviewers watched every scene. All 315 release-screening entries remain unresolved; linked notes are limited-scope evidence unless exact full-release coverage is separately established.

The numeric-score column distinguishes the new draft, the prior Studio snapshots in PRs [#13](https://github.com/stavrosibrahim10-lab/coptic-orthodox-movie-reviews/pull/13) and [#14](https://github.com/stavrosibrahim10-lab/coptic-orthodox-movie-reviews/pull/14), and the [rolling audit](https://github.com/stavrosibrahim10-lab/coptic-orthodox-movie-reviews/blob/editorial/stage-4-completion/editorial/lgbtq-audit-checkpoint.json). Open scores stay open. Earlier Studio saves were recorded by those audits and did not constitute editorial approval.

December 11 eighth direct Marvel batch: *Ghost Rider: Spirit of Vengeance* and *Morbius* received provisional 0/5 descriptive prominence assessments. GLAAD's systematic 2012 and 2022 Sony theatrical surveys cover the complete qualifying slates and account for the inclusive titles; these two releases are outside those sets. Existing rear nudity, an implied heterosexual pickup attempt, a Michael/Martine kiss, shirtless presentation and a song lyric remain factual content without identity inference. Coverage moves 158 → 160/315, leaving 155 open; Marvel coverage moves 62 → 64/113, leaving 49 open. All 315 final release-screening entries remain unresolved.

December 11 eighth direct non-Marvel batch: *The Croods: A New Age*, *Ron's Gone Wrong*, *Vivo*, *The Lord of the Rings: The War of the Rohirrim*, and *Superman* received provisional 0/5 descriptive prominence assessments. GLAAD's systematic 2020, 2021, 2024 and 2025 released-slate surveys completely account for the relevant Universal, Disney, Sony and Warner Bros. theatrical releases and identify the inclusive titles; these five are outside those sets. Existing kisses, courtship, friendship, marriage dialogue and established heterosexual relationships remain factual context without identity inference. Coverage moves 153 → 158/315, leaving 157 open; non-Marvel coverage moves 91 → 96/202, leaving 106 open. All 315 final release-screening entries remain unresolved.

December 10 seventh direct Marvel batch: *The Avengers* and *Iron Man 3* received provisional 1/5 descriptive prominence assessments for Thomas Roberts's approximately eight-second and two-second appearances as himself in GLAAD's systematic released-film reviews. *The Wolverine* and *Fantastic Four* (2015) received provisional 0/5 assessments because GLAAD's complete 2013 and 2015 Fox slate reviews identify the inclusive titles and exclude these films. Existing flirting, kisses, sexual situations and bedroom context remain factual observations without identity inference. Coverage moves 149 → 153/315, leaving 162 open; Marvel coverage moves 58 → 62/113, leaving 51 open. All 315 final release-screening entries remain unresolved.

December 10 seventh direct non-Marvel batch: *Dog Man*, *The Bad Guys 2*, *In Your Dreams*, *KPop Demon Hunters*, *Smurfs*, *The SpongeBob Movie: Search for SquarePants*, *Lilo & Stitch*, *How to Train Your Dragon*, and *Gabby's Dollhouse: The Movie* received provisional 0/5 descriptive representation assessments. GLAAD's complete 2025 survey found zero inclusive titles among all 19 animated/family releases from its ten tracked distributors; official platform, studio, classification and guide records establish the selected titles' 2025 family/animated scope and preserve edition differences. Kisses, flirting, family structures, affection, friendship, lyrics, body humor and ambiguous jokes remain recorded without identity inference. Coverage moves 140 → 149/315, leaving 166 open; all 315 final release-screening entries remain unresolved.

December 10 sixth direct Marvel batch: *Venom*, *Men in Black: International*, *Black Widow*, *Shang-Chi and the Legend of the Ten Rings*, *Spider-Man: No Way Home*, *Kraven the Hunter*, *Madame Web*, *Venom: The Last Dance*, *Captain America: Brave New World*, and *Thunderbolts\** received provisional 0/5 descriptive representation assessments. Each zero comes from a systematic released-slate survey that fully accounts for the relevant Sony or Disney inclusive titles, combined with exact-edition or title-specific evidence; none comes from silence in a limited guide. Friendship, family ties, attraction, affection, critical interpretation, fictional possession and alien-pronoun dialogue remain recorded without identity inference. Coverage moves 130 → 140/315, leaving 175 open; Marvel coverage moves 48 → 58/113, leaving 55 open. All 315 final release-screening entries remain unresolved.

December 10 sixth direct non-Marvel batch: *The Secret Life of Pets*, *Sing*, *Kubo and the Two Strings*, *Ralph Breaks the Internet*, *Encanto*, *Raya and the Last Dragon*, *Sing 2*, *Puss in Boots: The Last Wish*, *The Bad Guys*, *Minions: The Rise of Gru*, and *Sonic the Hedgehog 2* received provisional 0/5 descriptive representation assessments. Each zero comes from a systematic released-slate survey that fully accounts for the relevant distributor's inclusive titles, combined with exact-edition or title-specific evidence; none comes from silence in a limited guide. Ambiguous subtext, disguise, jokes, performer interpretation and relationship scenes remain recorded without identity inference. Coverage moves 119 → 130/315, leaving 185 open; all 315 final release-screening entries remain unresolved.

December 10 fifth non-Marvel pass: *Coco*, *Cars 3*, *Incredibles 2* and *Frozen II* are provisionally 0/5 from affirmative systematic or film-specific released-feature findings, not guide silence. *Toy Story 4* is 1/5 for a brief background family scene. The checkpoint separates a real person's off-screen biography and audience interpretation from what the finished film establishes, records edition differences and leaves complete-caption, visual and master comparisons open. Coverage is 75/315 recorded and 240 open; all 315 final release-screening entries remain unresolved.

December 10 fifth Marvel pass: *Ant-Man and the Wasp*, *Avengers: Infinity War*, *Captain Marvel* and *Dark Phoenix* are provisionally 0/5 from GLAAD's systematic released-slate accounting, not guide silence. The checkpoint pins official or classification edition records, preserves existing scene context, and leaves cinema/home master comparisons and complete-caption/visual checks open. Coverage is 70/315 recorded and 245 open; all 315 final release-screening entries remain unresolved.

December 10 third Marvel pass: *Argylle* is 1/5 for one brief, undeveloped implication; *Kingsman: The Golden Circle* is 2/5 for Elton John's repeated, plot-useful but secondary appearance as himself; and *Thor: Ragnarok* is 0/5 because GLAAD's released-film review expressly found no in-film identity or love-interest references, excluding deleted material. Coverage is 54/315 recorded and 261 open; all 315 final release-screening entries remain unresolved.

December 10 fourth Marvel pass: *Guardians of the Galaxy Vol. 2*, *Black Panther* and *Spider-Man: Far From Home* are provisionally 0/5 based on affirmative systematic released-film findings rather than source silence. Exact standard UK 2D theatrical editions, alternate runtimes and remaining full-caption/visual checks are recorded in the checkpoint. Coverage is 57/315 recorded and 258 open; all 315 final release-screening entries remain unresolved.

December 10 fourth non-Marvel pass: *Moana 2*, *Mufasa: The Lion King*, *Transformers One*, *The Garfield Movie*, *Despicable Me 4*, *Kung Fu Panda 4*, *IF*, *Wallace & Gromit: Vengeance Most Fowl*, and *Orion and the Dark* are provisionally 0/5. GLAAD's systematic 2024 survey identifies the only two inclusive family films by name; the nine records retain exact-edition references and unresolved US/UK master comparisons. Coverage is 66/315 recorded and 249 open; all 315 final release-screening entries remain unresolved.

December 10 third non-Marvel pass: *Inside Out 2* now has a provisional score of 0/5 from GLAAD's explicit finished-release finding rather than source silence, and *Sonic the Hedgehog 3* has 1/5 for one brief “all possible genders” remark without assigning Robotnik an identity. Coverage is 51/315 recorded and 264 open; all 315 final release-screening entries remain unresolved.

December 10 second non-Marvel pass: *The Goonies*, *Toy Story*, *The Emperor’s New Groove*, *Shrek 2*, and *How to Train Your Dragon: The Hidden World* now have provisional descriptive prominence scores of 1/5. Their rationales distinguish brief scene references from identity claims. Coverage is 49/315 recorded and 266 open; all 315 final release-screening entries remain unresolved.

December 10 second Marvel pass: *Blade: Trinity*, *Ant-Man and the Wasp: Quantumania*, and *The Marvels* now have provisional descriptive prominence scores of 1/5. The saved rationales distinguish released-film content from hostile dialogue, jokes, prior-franchise identity and deleted material. Coverage is 44/315 recorded and 271 open; all 315 final release-screening entries remain unresolved.

The Stage 4 column links these rows to the rolling checkpoint on this branch by batch number. It records a saved proposal and leaves the original draft and verified-score columns intact. All 315 catalog records now have a Stage 4 evidence audit proposal; independent release screening and owner acceptance remain separate gates.

Batch 7 of the rolling checkpoint also contains seven new Stage 5 proposals for baseline reviews. Their Scripture, patristic texts and discussion questions are available there for editorial review. The corresponding quotation and parallel counts above refer to records on this completion branch.

Batch 8 adds seven Stage 5 proposals for baseline reviews and verifies the existing Scripture, patristic texts and questions for three Marvel drafts. Its ten stage-and-film records include source URLs, scene observations, theme ratings and separate age rationales.

Batch 9 adds four Stage 5 proposals and checks Scripture quotations, patristic quotations and family questions in six existing Marvel drafts. Each film’s checkpoint record links the edition, observations and proposed guidance. Private Studio access timed out on this run.

## Live evidence

The connected public `/api/reviews` endpoint returned HTTP 200 and zero Studio-published reviews. Legacy reviews can still display from the bundled public catalog. Current private Studio drafts and approval flags require an authorized Studio session or owner export. The 54 proposals are stored in this branch and have no live-save or sign-off claim.

December 10 direct batch: Inside Out, The Good Dinosaur, Ant-Man, Avengers: Age of Ultron, Moana, Finding Dory, Captain America: Civil War, Doctor Strange, Big Hero 6, Captain America: The Winter Soldier, Guardians of the Galaxy received provisional 0/5 descriptive representation assessments based on systematic released-slate studies and existing title-specific evidence. Coverage is 86/315, 229 open. Final independent clearance remains unresolved for all 315. No final moral verdict was changed; no absence was inferred from a limited parental guide. This pass reconciled the affected TSV rows directly according to the generator logic; the generator and test suite were not executed in this environment.

December 10 second direct batch: Brave, Thor: The Dark World, X-Men: Apocalypse, Hidden Figures, Logan, Ferdinand, The Star, The Emoji Movie, Spider-Man: Homecoming received provisional 0/5 descriptive representation assessments from systematic released-slate evidence and existing title-specific notes. Coverage 86 → 95/315, leaving 220 open; all 315 final release-screening entries remain unresolved. No moral verdict changes or final clearance. TSV rows reconciled directly; generator and test suite not run in this environment.

December 10 third direct batch: The Super Mario Bros. Movie, Wonka, Migration, The Magician's Elephant, The Little Mermaid, Wish, Trolls Band Together, Chicken Run: Dawn of the Nugget, Leo, Peter Pan & Wendy, Luca, Elio received provisional descriptive assessments based on the published 2023 family-feature survey or explicit released-film storyline evidence and existing title-specific notes. Coverage 95 → 107/315, leaving 208 open. All 315 independent release-screening entries remain unresolved. Contextual and ambiguous scenes are retained without identity inference. These numbers are scoped representation proposals, not moral verdicts or complete caption/visual clearance. Reconciled affected TSV rows directly; generator and full suite not executed in this environment.

December 10 fourth direct batch: Spider-Man: Into the Spider-Verse, The Grinch, Smallfoot, The LEGO Movie 2: The Second Part, Abominable, The Peanuts Movie, Minions received provisional descriptive representation assessments supported by the systematic 2015, 2018 and 2019 released-family-film surveys and existing title-specific evidence. Coverage 107 → 114/315, leaving 201 open. All 315 final independent release-screening entries remain unresolved. Ralph Breaks the Internet and Shaun the Sheep Movie were deferred for specific contextual scene review rather than assuming their survey tally resolves incidental content. No moral verdict changes. TSV affected rows reconciled directly; full generator and test suite not run in this environment.

December 10 fifth direct batch: Monsters University, The Amazing Spider-Man 2, X-Men: Days of Future Past, The Amazing Spider-Man, Men in Black 3 received provisional descriptive representation assessments supported by systematic 2012–2014 released-film surveys and title-specific evidence. Coverage 114 → 119/315, leaving 196 open. All 315 final independent release-screening entries remain unresolved. No moral verdict changes; no full-film absence certification. Reconciled affected TSV rows directly; generator and full tests not executed here.

## Reproduce

Run `node scripts/audit-review-completion.mjs --summary` from a checkout of this branch. To include the rolling branch’s checkpoint in the count, pass `--rolling=/path/to/lgbtq-audit-checkpoint.json`. Omit `--summary` to generate the TSV. Each subsequent draft batch belongs in `editorial/review-drafts-*.json` so the same audit includes it and rejects duplicate film proposals.

## December 8 content-evidence research handoff

Owner instructed that research should move on when the remaining categories cannot reasonably be resolved with available sources. The saved TSV records 306/315 titles with a source-linked entry in all six categories, leaving 9 titles and 11 open category cells. This is a research deferral, not verification, approval, release clearance, or a change to the existing release gates. The ledger was reconciled from saved draft entries; the full audit script and integration tests have not been executed in this pass.

| Title | Deferred category | Reason / next evidence needed |
| --- | --- | --- |
| Captain America (1979) | Language; spiritual material | [IMDb guide](https://www.imdb.com/title/tt0078937/parentalguide/) inaccessible beyond index; [transcript](https://transcripts.foreverdreaming.org/viewtopic.php?t=144735) does not establish comprehensive language or visual religious content. Check exact broadcast master. |
| Captain America II: Death Too Soon (1979) | Spiritual material | [Transcript](https://transcripts.foreverdreaming.org/viewtopic.php?t=144736) and [subtitle mirror](https://www.subtitlecat.com/subs/1638/captain_america_ii_-_death_too_soon_1979.html) do not establish substantive religious content or complete visual coverage; a casual exclamation is not sufficient. |
| Dracula: Sovereign of the Damned (1980) | Language | [English-dub retrospective](https://www.grimoireofhorror.com/the-yurei/dracula-sovereign-of-the-damned-1980-anime-review/) and generic anime classification do not establish exact dub dialogue. Obtain original Harmony Gold dub. |
| The Monster of Frankenstein (1981) | Language; substance use | [Blu-ray review](https://www.thedigitalbits.com//reviews/item/frankenstein-legend-of-terror-blu-ray-review) confirms the recent edition excludes the Harmony Gold dub. Obtain the exact English VHS edition or separately label and screen the Japanese edition. |
| The Trial of the Incredible Hulk (1989) | Spiritual material | [Dialogue transcript](https://www.transcripts.foreverdreaming.org/viewtopic.php?t=68448) contains a casual religious exclamation, insufficient for substantive spiritual-content assessment or absence. |
| Ultimate Avengers II (2006) | Language | [Common Sense Media](https://www.commonsensemedia.org/movie-reviews/ultimate-avengers-2-rise-of-the-panther) reports no language; [SIMKL](https://simkl.com/movies/70184/ultimate-avengers-2) reproduces a conflicting viewer report; [transcript](https://transcripts.foreverdreaming.org/viewtopic.php?t=37611) does not corroborate the disputed word. Verify exact edition audio. |
| Avengers Confidential: Black Widow & Punisher (2014) | Spiritual material | [Transcript](https://transcripts.foreverdreaming.org/viewtopic.php?t=37613) supports technological mind control, not spiritual practice. Screen exact master for visual material. |
| Iron Man & Captain America: Heroes United (2014) | Spiritual material | [Transcript](https://transcripts.foreverdreaming.org/viewtopic.php?t=144747) does not support a substantive spiritual finding or comprehensive visual absence. |
| Marvel Rising: Secret Warriors (2018) | Spiritual material | [Transcript](https://transcripts.foreverdreaming.org/viewtopic.php?t=144750) attributes powers to fictional genetics; do not infer occult content from superpowers or religious identity. Verify exact feature for other spiritual material. |

Prioritize other outstanding Stage 4 work rather than repeating the same searches. Revisit these entries if edition-specific evidence becomes available. Keep the draft PR and all release gates intact.

December 8: six source-supported provisional descriptive prominence scores were recorded in the rolling checkpoint and reconciled into the TSV. These are not final full-film screening, an overall moral verdict, or independent release clearance.

## December 10 provisional prominence batch

Three newly eligible Marvel records received source-supported provisional descriptive prominence assessments: *Elektra* (2005), *Deadpool* (2016), and *Deadpool & Wolverine* (2024). Each record identifies the release edition, factual scene or dialogue, source scope, remaining uncertainty and the 0–5 rubric rationale. The checkpoint explicitly records that the number describes prominence only and does not make identity harmful or change the overall moral verdict.

The generated ledger now records 34/315 numerical assessments, leaving 281 open. All three additions remain repository proposals and `release_reconciled: false`; all 315 final independent release-screening entries therefore remain unresolved. No absence score was inferred from source silence. Nine other Marvel candidates examined in this run already had numbers in validated proposals and were not duplicated. *Marvel Rising: Secret Warriors* remained unscored because its direct clip was inaccessible during the independent check.

The generator reports 315 catalog records, zero missing review records, zero draft-validation failures, 315 linked screening notes and 315 Stage 4 evidence audits. It currently resolves source-linked entries in all six general-content categories for 314 records and leaves one record open. The earlier December 8 nine-record/eleven-cell deferral below is retained as the historical owner handoff and is not represented as new evidence. Repository validation results for this batch are recorded in the Stage 4 report.

## December 10 non-Marvel provisional prominence batch

Seven previously unscored baseline titles now have source-supported provisional descriptive prominence assessments of 1/5: *Home Alone 2: Lost in New York* (1992), *A Bug’s Life* (1998), *Zootopia* (2016), *Turning Red* (2022), *Harold and the Purple Crayon* (2024), *Freakier Friday* (2025), and *Zootopia 2* (2025). Six are new batch-5 entries. *Zootopia 2* upgrades its earlier context-only batch-1 entry in place, preserving its original ID rather than duplicating it.

The checkpoint records the exact edition target, factual observation, source URLs, scope, 1/5 rationale and remaining uncertainty for each title. Brief jokes, background symbols, a party dance and minor background-couple appearances are described without inferring identity where the scene does not establish it. Every entry remains `release_reconciled: false`; these are repository proposals, not full-film screening or final clearance.

The generated ledger moves from 34/315 recorded and 281 open to 41/315 recorded and 274 open. All 315 final independent release-screening entries remain unresolved. Background-parent speculation, deleted material, metaphor-only readings, guide silence and ambiguous relationships were not scored. The Friday recovery target remains at severe evidence risk: 274 supported assessments plus independent release reconciliation remain before owner review can satisfy the release gate.


## December 13 direct numerical reconciliation

- `catalog-2025-thefantasticfourfirststeps`: provisional descriptive prominence 0 from the [systematic 2025 Disney slate study](https://assets.glaad.org/asset/3f0c6918-78ce-4bbd-b158-069794a94fcb/2026-Where-We-Are-in-Film.pdf#page=51), printed pages 50–51 and methodology p. 62, with existing title-specific edition evidence. All five qualifying inclusive titles are accounted for; this Marvel theatrical title is not among them. No change to moral verdict; no full-film clearance.
- Numerical coverage 276/315 → 277/315; 38 unverified. Final independent release screening remains open for all 315.
- Do not transfer the slate inference to documentaries or titles with uncertain survey eligibility, including Guardians of the Galapagos, Pets, and Dora and the Search for Sol Dorado (simultaneous linear TV release).


- December 13 additional numerical reconciliation: `catalog-2022-guillermodeltorospinocchio` has a provisional descriptive score of 0 from the [2023 Netflix theatrical slate study](https://assets.glaad.org/m/3235608fa1547fcf/original/GLAAD-2023-Studio-Responsibility-Index.pdf#page=44) and [Netflix official release record](https://media.netflix.com/en/only-on-netflix/80218455). The four qualifying inclusive theatrical titles are accounted for. Runtime and full-film independent clearance remain open. Numerical coverage 277/315 → 278/315; 37 unverified. No moral verdict changed.

## December 14 — five classic Disney provisional assessments

The 1937 *Snow White and the Seven Dwarfs*, 1940 *Pinocchio*, 1950 *Cinderella*, 1995 *Pocahontas*, and 1999 *Tarzan* are expressly included in Towbin et al.'s [published whole-feature thematic analysis](https://doi.org/10.1300/J086v15n04_02). The researchers' methods and aggregate results provide affirmative observational evidence within their relationship-representation scope. The official Disney pages identify the original films. Provisional descriptive assessments are recorded in both synchronized checkpoints; exact-master and independent visual verification remain open. No identity or ordinary affection is classified as harmful, and no moral verdict changes. Numerical coverage: 278 → 283 of 315; 32 remain unverified; all 315 final release checks remain open. PDF text reviewed; screenshot retrieval unavailable. TSV changes follow the generator's rolling-proposal logic; the full generator has not been executed in this environment.

## December 15 — Disney originals and audit reconciliation

Batch 52 adds provisional scores for *The Jungle Book* (1967), *The Rescuers Down Under* (1990) and *Mulan* (1998). [Towbin et al.](https://doi.org/10.1300/J086v15n04_02) list all three in Table 1 and report no same-sex relationships in the sample. The zeroes apply only to that measure. Page 34 separately discusses the camp joke in *Mulan*. Disney’s [D23 entry](https://d23.com/a-to-z/rescuers-down-under-the-film/) lists 74 minutes for the sequel, so its playback copy still needs identification. No verdict or final clearance changed.

The regenerated ledger has 286 numeric entries and 29 unverified scores. The audit now reads both historical batch number fields, restoring 25 missing batch labels. Independent release review remains open for all 315 films.

## December 15 — Dialogue screening and pending releases

Batch 54 adds 18 provisional numerical assessments after searches of English dialogue and targeted scene checks. The first URL on each new record identifies the transcript or subtitle text. The score describes explicit representation found in that material. Transcript editions can differ from the catalog copy and dialogue cannot resolve background images. All 315 independent release checks remain open. No verdicts changed.

Batch 54 brought the numerical count to 311. The four titles below were pending at that point.

- **Guardians of the Galapagos** — Check the Disney+ behind-the-scenes documentary, including the couple’s introduction and interview captions. The Sea Lions feature is a different work.
- **Monster Mia** — Verify the characters in the hand-holding and heart graphics, then match the English track to the 82–83 minute release.
- **The Cat in the Hat** — Check the 2026 animated release, including the rejected kiss, the flashback and the finger-puppet scene. The 2003 adaptation and television episodes cannot supply this evidence.
- **Before the Ice Melts** — Review the 75-minute feature and team and family interactions. The trailer and a guide’s romance category cannot establish the full dialogue.

Regeneration restored the original Stage 4 content audit references on seven rows where the batch 53 screening number had replaced them. Their scores and supporting screening records are unchanged.

## December 15 — Screening reconciliation

The [ledger](review-completion.tsv) reproduces 313 provisional or previously recorded scores. Batch 55 links two existing guide-only proposals to the generator. For *Monster Mia*, [Playerweb](https://www.playerweb.de/kino/monster_mia) and [LA Youth](https://www.layouth.com/monster-mia-movie-review/) describe a classroom crush and a background rat–bat romance. For *Guardians of the Galapagos*, [the guide](https://www.commonsensemedia.org/movie-reviews/guardians-of-the-galapagos) reports a married couple embracing and kissing without identifying them. Neither guide establishes an absence across the feature. All 315 independent screenings remain open.

Two scores remain unverified.

- **The Cat in the Hat (2026)** — [IFCO](https://www.ifco.ie/en/ifco/pages/35ECC21D00502359) includes *Daffy Season* in its 113m29s classification. [ICAA](https://sede.mcu.gob.es/CatalogoICAA/en-us/Peliculas/Detalle?pelicula=246426) lists the short at six minutes. Match the [107-minute feature](https://www.classification.gov.au/titles/cat-hat-4) separately before assessing dialogue and visuals.
- **Before the Ice Melts (2026)** — [Vision Films](https://visionfilms.net/film-detail?id=6b71603b-f9b1-f111-82ae-0e4a64f8a357) and [Apple TV US](https://tv.apple.com/us/movie/before-the-ice-melts/umc.cmc.14f94160mbopozx3lo963fk39) identify the 75-minute version. The listed English captions still need review alongside the picture.
