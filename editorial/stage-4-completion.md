# Stage 4 completion report

Status: in progress. The opening catalog has 315 films, including an original 59-film first-review queue; all 315 now have a Stage 4 evidence audit. Release screening and owner acceptance remain open. The table below fixes the original 59-film scope. The generated review-completion.tsv records current per-film progress.

## December 10 fifth direct theatrical survey batch

December 10 fifth direct batch: Monsters University, The Amazing Spider-Man 2, X-Men: Days of Future Past, The Amazing Spider-Man, Men in Black 3 received provisional descriptive representation assessments supported by systematic 2012–2014 released-film surveys and title-specific evidence. Coverage 114 → 119/315, leaving 196 open. All 315 final independent release-screening entries remain unresolved. No moral verdict changes; no full-film absence certification. Reconciled affected TSV rows directly; generator and full tests not executed here.

## December 10 fourth direct family-feature batch

December 10 fourth direct batch: Spider-Man: Into the Spider-Verse, The Grinch, Smallfoot, The LEGO Movie 2: The Second Part, Abominable, The Peanuts Movie, Minions received provisional descriptive representation assessments supported by the systematic 2015, 2018 and 2019 released-family-film surveys and existing title-specific evidence. Coverage 107 → 114/315, leaving 201 open. All 315 final independent release-screening entries remain unresolved. Ralph Breaks the Internet and Shaun the Sheep Movie were deferred for specific contextual scene review rather than assuming their survey tally resolves incidental content. No moral verdict changes. TSV affected rows reconciled directly; full generator and test suite not run in this environment.

## December 10 third direct family-feature batch

December 10 third direct batch: The Super Mario Bros. Movie, Wonka, Migration, The Magician's Elephant, The Little Mermaid, Wish, Trolls Band Together, Chicken Run: Dawn of the Nugget, Leo, Peter Pan & Wendy, Luca, Elio received provisional descriptive assessments based on the published 2023 family-feature survey or explicit released-film storyline evidence and existing title-specific notes. Coverage 95 → 107/315, leaving 208 open. All 315 independent release-screening entries remain unresolved. Contextual and ambiguous scenes are retained without identity inference. These numbers are scoped representation proposals, not moral verdicts or complete caption/visual clearance. Reconciled affected TSV rows directly; generator and full suite not executed in this environment.

## December 10 second direct accelerated survey batch

December 10 second direct batch: Brave, Thor: The Dark World, X-Men: Apocalypse, Hidden Figures, Logan, Ferdinand, The Star, The Emoji Movie, Spider-Man: Homecoming received provisional 0/5 descriptive representation assessments from systematic released-slate evidence and existing title-specific notes. Coverage 86 → 95/315, leaving 220 open; all 315 final release-screening entries remain unresolved. No moral verdict changes or final clearance. TSV rows reconciled directly; generator and test suite not run in this environment.

## December 10 direct accelerated Disney survey batch

December 10 direct batch: Inside Out, The Good Dinosaur, Ant-Man, Avengers: Age of Ultron, Moana, Finding Dory, Captain America: Civil War, Doctor Strange, Big Hero 6, Captain America: The Winter Soldier, Guardians of the Galaxy received provisional 0/5 descriptive representation assessments based on systematic released-slate studies and existing title-specific evidence. Coverage is 86/315, 229 open. Final independent clearance remains unresolved for all 315. No final moral verdict was changed; no absence was inferred from a limited parental guide. This pass reconciled the affected TSV rows directly according to the generator logic; the generator and test suite were not executed in this environment.

## December 10 non-Marvel numerical reconciliation, fifth pass

Five genuinely open non-Marvel records received provisional descriptive prominence scores. *Coco*, *Cars 3*, *Incredibles 2* and *Frozen II* are 0/5 based on GLAAD's systematic or film-specific review of the released features, not silence in a limited guide. *Toy Story 4* is 1/5 for two women briefly shown with their arms around each other before hugging their child goodbye during the kindergarten sequence; the scene is background material without an extended storyline.

The checkpoint distinguishes on-screen facts from biography, audience interpretation and inference. *Coco* does not transfer Frida Kahlo's off-screen biography to a fictional rendering the cited released-film review found unconfirmed. *Frozen II* does not convert fan readings, a campfire conversation or an invitation to remain in the forest into an identity or relationship. *Incredibles 2* does not convert Voyd's admiration of Elastigirl into attraction. *Toy Story 4* records the visible family scene without treating the relationship or identity as harmful or changing the overall moral verdict.

Official Disney and BBFC records preserve edition limits. The records distinguish US reference runtimes from UK cinema and home measurements for *Coco*, *Incredibles 2* and *Toy Story 4*; *Incredibles 2* also separates the standalone feature from a cinema package containing *Bao*. Exact-master comparison, complete captions and released-cut visuals remain open for final independent clearance. All five remain `release_reconciled: false`.

Numerical coverage moves from 70/315 to 75/315, leaving 240 open. All 315 final independent release-screening entries remain unresolved. This run adds 5 supported assessments, 45 short of this worker's 50-per-day target. Completing 240 additional numerical assessments plus final independent reconciliation by the end of December 11 is not achievable at the current evidence-supported rate; the December 12 owner-review target remains at severe evidence risk.

Validation: the generator produced the 315-row ledger identically twice; all IDs are unique; the five changed rows read back as four 0/5 and one 1/5 `rolling_proposal` entries; and the checkpoint contains no duplicate numerical IDs. The available suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No open field is represented as complete.

## December 10 Marvel numerical reconciliation, fifth pass

Four genuinely open Marvel records received provisional descriptive prominence scores of 0/5: *Ant-Man and the Wasp*, *Avengers: Infinity War*, *Captain Marvel* and *Dark Phoenix*. GLAAD's systematic 2018 major-studio survey includes Marvel Studios under Disney's official imprints and reports zero inclusive films among Disney's ten releases. Its systematic 2019 survey identifies Disney's four counted inclusive releases and discusses *Avengers: Endgame* as the counted inclusion among that year's three MCU releases; *Captain Marvel* and *Dark Phoenix* are not among the four.

The checkpoint preserves the existing film-specific scene context instead of treating affection, friendship, body appraisal, performer identity or fan interpretation as proof of identity. Official Disney and BBFC records pin the target releases and expose remaining edition differences: *Infinity War* has 149m09s cinema and 143m03s home references; *Captain Marvel* has a 118m32s UK home reference; and *Dark Phoenix* has 113m45s cinema and 109m11s home references. Each number describes prominence only, does not classify identity as harmful, does not alter an overall moral verdict and remains `release_reconciled: false`.

Numerical coverage moves from 66/315 to 70/315, leaving 245 open. All 315 final independent release-screening entries remain unresolved. This run adds 4 supported assessments, 46 short of the worker's 50-per-day target. Completing 245 additional numerical assessments plus independent release reconciliation by the end of December 11 is not achievable at the current evidence-supported rate; the December 12 owner-review target remains at severe evidence risk.

Validation: the generator produced the 315-row ledger identically twice; all IDs are unique; the four changed rows read back as 0/5 `rolling_proposal` entries; and the checkpoint contains no duplicate numerical IDs. The available suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No open field is represented as complete.

## December 10 non-Marvel numerical reconciliation, fourth pass

Nine genuinely open 2024 family-film records received provisional descriptive prominence scores of 0/5: *Moana 2*, *Mufasa: The Lion King*, *Transformers One*, *The Garfield Movie*, *Despicable Me 4*, *Kung Fu Panda 4*, *IF*, *Wallace & Gromit: Vengeance Most Fowl*, and *Orion and the Dark*. GLAAD's systematic 2024 survey reviewed every eligible major-distributor feature for on-screen identity, relationships and attraction, and identifies *Thelma the Unicorn* and *No Time to Spy: A Loud House Movie* as the only two LGBTQ-inclusive family films among the 26 reviewed. None of the nine catalog titles is one of those two.

Each record also preserves its film-specific classification, guide or studio evidence. Ambiguous material—including Moni's fan drawing, Mufasa and Taka's brotherhood, a dog dance lift, the Kung Fu Panda fathers' shared concern for Po, an interrupted kiss and unspecified crushes—remains factual context and is not converted into identity. The zeroes do not classify identity as harmful or change an overall moral verdict.

Numerical coverage moves from 57/315 to 66/315, leaving 249 open. All nine remain `release_reconciled: false`; complete-caption/visual comparison and localized-version checks remain required for final independent clearance. All 315 final release-screening entries remain unresolved. This run adds 9 supported assessments, 41 short of the worker's 50-per-day target, so the December 11 completion and December 12 owner-review targets remain at severe evidence risk.

Validation: the generator produced the 315-row ledger identically twice; all IDs are unique; the nine changed rows read back as 0/5 `rolling_proposal` entries; and the checkpoint contains no duplicate numerical IDs. The available suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No open field is represented as complete.

## December 10 Marvel numerical reconciliation, fourth pass

Three genuinely open Marvel records received provisional descriptive prominence scores of 0/5. GLAAD's systematic released-film review expressly found no discernible LGBTQ content in *Guardians of the Galaxy Vol. 2*. Its systematic 2018 survey includes *Black Panther* among Disney's ten releases and found no LGBTQ representation in any of them; film-specific reporting independently confirms that the previewed Ayo-Okoye exchange was removed. Its film-specific *Spider-Man: Far From Home* entry evaluates the public casting claims, finds neither student's identity established on screen and counts no character in the feature as LGBTQ.

Each record is pinned to a standard UK 2D theatrical edition and distinguishes other runtimes. These zeroes rely on affirmative systematic findings, not guide silence. They do not assign identity, classify identity as harmful, change any overall moral verdict or constitute final independent clearance. All three remain `release_reconciled: false`.

Numerical coverage moves from 54/315 to 57/315, leaving 258 open. All 315 final independent release-screening entries remain unresolved. This run adds 3 supported assessments, 47 short of the worker's 50-per-day target. The December 11 completion target and December 12 owner-review target are therefore at severe evidence risk.

Validation: the generator produced the 315-row ledger identically twice; all IDs are unique; the three changed rows read back as 0/5 `rolling_proposal` entries; and the checkpoint contains no duplicate numerical IDs. The available suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No open field is represented as complete.

## December 10 Marvel numerical reconciliation, third pass

Three genuinely open Marvel records received source-supported provisional descriptive prominence assessments. *Argylle* (2024) is 1/5 for one brief implication about Elly and Saba's forgotten past, with no identity assigned. *Kingsman: The Golden Circle* (2017) is 2/5 because Elton John appears as himself in repeated, plot-useful but secondary scenes. *Thor: Ragnarok* (2017) is 0/5 because GLAAD's systematic released-film review expressly reports no in-film references to Valkyrie or Korg's identities or love interests; source-comic identities, performer interpretation and deleted bedroom material are excluded.

Each record is pinned to an exact UK edition and distinguishes the theatrical or home master from alternate runtimes. The numbers describe narrative prominence only, do not classify identity as harmful, do not change any overall moral verdict and remain `release_reconciled: false`. The zero is based on an express released-feature finding rather than guide silence.

Numerical coverage moves from 51/315 to 54/315, leaving 261 open. All 315 final independent release-screening entries remain unresolved. This run adds 3 supported assessments, 47 short of the worker's 50-per-day target. Completing 261 further numerical assessments by the end of December 11, before final independent clearance, is not achievable at the current evidence-supported rate.

Validation: the generator produced the 315-row ledger identically twice; all IDs are unique; the three changed rows read back as 1/5, 2/5 and 0/5 `rolling_proposal` entries; and the checkpoint contains no duplicate numerical IDs. The available suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No open field is represented as complete.

## December 10 non-Marvel numerical reconciliation, third pass

Two genuinely unscored non-Marvel records received source-supported provisional descriptive prominence assessments. *Inside Out 2* (2024) is 0/5 because GLAAD's film-specific review expressly states that the released feature contains no LGBTQ content; this zero relies on an authoritative review of the finished release rather than silence in a limited guide. *Sonic the Hedgehog 3* (2024) is 1/5 for Robotnik's single “all possible genders” remark. The checkpoint records the line without inferring an orientation that the film does not establish.

The completed 315 proposal audits, earlier evidence reconciliation and prior numerical snapshots were not repeated. Eight apparent candidates were rejected before saving because the generator showed that their numbers already existed in prior Studio snapshots. Ambiguous companionship, performer identity, fan readings and guide silence remained unscored. Neither number treats identity as harmful or changes an overall moral verdict, and both remain `release_reconciled: false`.

Numerical coverage moves from 49/315 to 51/315, leaving 264 open. All 315 independent release-screening entries remain unresolved. This run adds 2 supported assessments, 48 short of the worker's 50-per-day target. Completing the numerical queue by the end of December 11 would require 264 additional evidence-supported assessments before final independent clearance, which is not achievable at the current evidence-supported rate.

Validation: the generator produced the 315-row ledger identically twice; all IDs are unique; the two changed rows read back as 0/5 and 1/5 `rolling_proposal` entries; and the checkpoint has no duplicate numerical IDs. The available suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No open field is represented as complete.

## December 10 non-Marvel numerical reconciliation, second pass

Five additional non-Marvel baseline records received source-supported provisional descriptive prominence assessments of 1/5: *The Goonies* (1985), *Toy Story* (1995), *The Emperor’s New Groove* (2000), *Shrek 2* (2004), and *How to Train Your Dragon: The Hidden World* (2019). The saved evidence covers a mistaken-identity kiss, a child-assigned pretend-play role, rescue breaths mislabeled as a kiss, one underwear-and-gender-role joke, and an ambiguous compliment plus bouquet sight gag.

Each number describes a brief reference rather than a character identity. The checkpoint does not infer orientation from mistaken identity, clothing, medical assistance, a compliment or a sight gag; it does not treat identity as harmful or change any overall moral verdict. Exact edition scope, source URLs, remaining checks and the distinction between released content and external commentary are explicit. All five remain `release_reconciled: false`, and final independent clearance remains separate.

Numerical coverage moves from 44/315 to 49/315, leaving 266 open. All 315 independent release-screening entries remain unresolved. This run supplies five supported assessments, leaving a 45-assessment shortfall against the worker’s 50-per-day target. Completing the remaining numerical queue by the end of December 11 would require about 133 supported assessments per day across December 10–11, before independent clearance.

Validation: the generator reproduced the 315-row ledger identically; all IDs are unique; the five changed rows read back as 1/5 `rolling_proposal` entries; and the checkpoint has no duplicate numerical IDs. The available suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No open field is represented as complete.

## December 10 Marvel numerical reconciliation, second pass

Three additional Marvel records received source-supported provisional descriptive prominence assessments of 1/5: *Blade: Trinity* (2004), *Ant-Man and the Wasp: Quantumania* (2023), and *The Marvels* (2023). *Blade: Trinity* contains two brief released-dialogue references, one in a hostile psychiatric interview and one expressly identified as a joke. The two 2023 films each contain one sub-one-minute appearance of an established character. The checkpoint separates what is visible or spoken in each feature from identity established in prior franchise material.

These numbers describe narrative prominence only. They do not classify identity as harmful, do not establish a relationship from a cheek kiss, do not infer an orientation from a joke, and do not change an overall moral verdict. The *The Marvels* deleted VOD scene and the *Blade: Trinity* unrated edition are outside the stated editions. All three remain `release_reconciled: false`; final independent screening clearance remains separate.

Numerical coverage moves from 41/315 to 44/315, leaving 271 open. All 315 independent release-screening entries remain unresolved. The Friday target remains at severe risk: the open numerical queue requires about 136 supported assessments per day over December 10–11, before independent clearance, and most remaining Marvel records need exact-cut playback or complete captions rather than another limited-source search.

Validation: the generator produced the same 315-row ledger twice; all IDs are unique; the three changed rows read back as 1/5 `rolling_proposal` entries; and the checkpoint parses with no duplicate numerical IDs. The available suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No open item is represented as complete.

## December 10 non-Marvel numerical reconciliation

Seven unscored baseline titles received source-supported provisional descriptive prominence assessments of 1/5: *Home Alone 2: Lost in New York* (1992), *A Bug’s Life* (1998), *Zootopia* (2016), *Turning Red* (2022), *Harold and the Purple Crayon* (2024), *Freakier Friday* (2025), and *Zootopia 2* (2025). Six are recorded in numerical batch 5. The earlier null-score *Zootopia 2* context entry was completed in place so the checkpoint retains one record for that title.

The scores cover only brief, documented material: comic dialogue, a party dance, background Pride flags and minor background-couple appearances. The checkpoint separates on-screen facts from creator or reviewer context, preserves exact-edition limits and records what released-cut evidence is still needed. It does not infer identity from a gesture or symbol, treat identity as harmful, change an overall moral verdict, claim absence from silence or represent these proposals as final clearance.

Numerical coverage moves from 34/315 to 41/315, leaving 274 open. All seven remain `release_reconciled: false`, and all 315 independent release-screening entries remain unresolved. The accelerated Friday target is therefore at severe risk: even at the combined 100-per-day goal, the remaining numerical queue and independent clearance cannot be completed by December 11 without substantially more exact-version evidence.

Validation: the generator produced the 315-row ledger identically twice; all 315 IDs are unique; all seven changed rows read back as 1/5 `rolling_proposal` entries; and *Zootopia 2* occurs once in the numerical batches. The available test suite remains at 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. These later workflow failures are not represented as Stage 4 passes, and the release gate remains closed.

## December 10 accelerated provisional prominence reconciliation

Three previously unscored Marvel records now have source-supported provisional descriptive prominence assessments: *Elektra* (2005) is 1/5 for one brief kiss presented as an attack; *Deadpool* (2016) is 2/5 for occasional throwaway references documented across the theatrical feature; and *Deadpool & Wolverine* (2024) is 2/5 for a minor supporting couple appearing near the beginning and end. The checkpoint preserves exact-edition scope, source URLs, factual observations, rationale and the remaining released-cut check for each record.

These assessments describe presence and narrative prominence. They do not classify identity or a same-sex relationship as harmful, do not change any overall moral verdict, do not claim a full screening and do not constitute independent release clearance. All three remain `release_reconciled: false`. The numerical ledger moves from 31/315 recorded and 284 open to 34/315 recorded and 281 open; all 315 independent release-screening entries remain unresolved.

Nine other evidence-supported Marvel observations examined in the same pass already had numeric values in validated proposals, so they were not added again. *Marvel Rising: Secret Warriors* remains blocked because the direct scene clip was inaccessible during the independent source check; the exact 81-minute broadcast or complete captions are still needed to confirm the flashback and any further references. Ambiguous records, production-only context and source silence remain unscored.

Validation: the generator produced the 315-row ledger identically twice; all 315 IDs are unique; the three changed rows read back with their proposed scores and `rolling_proposal` provenance; and JSON parsing succeeded. The available test suite passes 27/30. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. These failures are later workflow checks, not represented as Stage 4 passes. The release gate remains closed.

## December 4 screening reconciliation, 262 records

Ten newly saved screening records were independently source-checked and reconciled for *Spider-Man 2* (2004), *Fantastic Four* (2005), *Spider-Man 3* (2007), *The Incredible Hulk* (2008), *Iron Man 2* (2010), *Thor* (2011), *Captain America: The First Avenger* (2011), *The Avengers* (2012), *The Amazing Spider-Man* (2012), and *Ant-Man* (2015). The checkpoint pins each evidence file and blob, preserves its factual scene observations, states the independently checked source scope, and records the exact next action.

All ten remain limited-scope records. Classification, official distribution and detailed film-guide sources establish the targeted features and support observations involving kissing, flirting, romance, nudity, innuendo, objectification, consent context and body presentation. None supplies complete captions or a full-feature visual inventory, none supports a numerical prominence score, and none establishes film-wide absence. Attraction, affection, clothing, performer identity and relationship status are not converted into identity, advocacy or harm claims; the same factual standard is applied across relationships.

Exact-version questions remain explicit. *Spider-Man 2* is limited to the original theatrical feature and excludes *Spider-Man 2.1*; *Spider-Man 3* excludes the Editor's Cut. *The Incredible Hulk*, *Iron Man 2*, *Thor*, *Captain America*, *The Avengers*, and *The Amazing Spider-Man* retain cinema/home, IMAX or 2D/3D master questions where classified runtimes differ. The MPA record identifies the 2005 *Fantastic Four*, but an authoritative runtime for the catalog master is still needed. Disney+ identifies the 2015 *Ant-Man*, while the detailed guide's 117-minute listing still must be pinned to the catalog master.

Stage 4 proposal-audit coverage remains 315/315, so the actual newly audited proposal count is 0. The original 59-film queue remains complete with no duplicate or omitted IDs. The checkpoint now links 262/315 unique screening evidence files, leaving 53 catalog titles without a separate file. All 315 independent release screenings remain unresolved and 290 records still lack a numerical assessment. The December 3 Eastern recovery target is missed; release remains blocked by missing evidence, exact-version and full-release coverage gaps, independent reconciliation, repository checks and owner acceptance. Release acceptance is not requested.

Validation: the generator reports 315 review records, zero missing records, zero draft-validation failures, 315 Stage 4 audits and 262 linked screening notes. The regenerated 315-row ledger matches the generator byte-for-byte; all ledger, audit, screening-note, recheck and original-queue IDs are unique, and all 59 queue IDs occur in the ledger. The ten new checkpoint blobs match the saved evidence files. The available suite passes 27/30 tests. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No unresolved result is represented as passing.

## December 4 proposal quality recheck, ten Marvel titles

Ten existing Stage 4 proposals were rechecked without creating duplicate audit IDs: *Spider-Man 2* (2004), *Fantastic Four* (2005), *Spider-Man 3* (2007), *The Incredible Hulk* (2008), *Iron Man 2* (2010), *Thor* (2011), *Captain America: The First Avenger* (2011), *The Avengers* (2012), *The Amazing Spider-Man* (2012), and *Ant-Man* (2015). Each retains an exact release scope, film-specific scene evidence, a proposed spiritual verdict that explains what the story admires and how wrongdoing is treated, individually justified 0–5 theme ratings, and separate age guidance. The checkpoint now records the recheck and the remaining exact-cut or screening input for each title.

The quality pass did not convert classification-guide silence into absence or infer identity, advocacy or harm from affection, flirting, clothing, performer identity or relationship status. *Spider-Man 2* remains limited to the 2004 theatrical film rather than *Spider-Man 2.1*; *Spider-Man 3* excludes the Editor's Cut; and the 2008–2012 Marvel titles retain explicit cinema/home or 2D/3D master questions where classification runtimes differ. *Fantastic Four* (2005) and *Ant-Man* still need authoritative runtime records pinned to the catalog masters. Full captions and released-cut visuals remain necessary before any film-wide screening conclusion.

No new screening notes arrived after the 252-record reconciliation, and no unaudited proposal remains. Actual newly audited count is therefore 0; quality-rechecked count is 10. Stage 4 proposal coverage remains 315/315, the original 59 IDs remain complete with no duplicates or omissions, and the screening checkpoint remains 252/315 with 63 titles lacking separate evidence files. All 315 independent release screenings remain unresolved and 290 records lack numerical assessments. The December 3 Eastern recovery target remains missed; release acceptance is not requested.

Validation: the generator reproduced the existing 315-row ledger byte-for-byte and all 315 repository records passed the draft validator. The checkpoint parses with 315 unique Stage 4 IDs, 252 unique screening-note IDs and ten unique quality-recheck IDs. The available suite passes 27/30 tests. The unchanged failures are Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. These are repository workflow checks, not additional Stage 4 proposal-audit omissions.

## December 4 screening reconciliation, 252 records

Ten newly saved screening records were independently source-checked and reconciled for *Before the Ice Melts*, *Dora and the Search for Sol Dorado*, *Forgotten Island*, *Guardians of the Galapagos*, *Minions & Monsters*, *Not My Dog*, *Pets*, *Super-Charlie*, *The Cat in the Hat*, and *Tom and Jerry: Forbidden Compass*. The checkpoint pins each evidence file and blob, records the targeted edition, preserves the worker's factual observations, states the independently checked source scope, and gives a film-specific next action.

All ten records remain limited-scope evidence. None includes complete captions or full-feature screening, none supports a numerical prominence score, and none establishes film-wide absence. Guide-scoped “not present” results for *Before the Ice Melts*, *Not My Dog*, and *Super-Charlie* remain guide-scoped. Material edition questions remain explicit: *The Cat in the Hat* has 107- versus 113m29s records; *Tom and Jerry: Forbidden Compass* has 99m25s versus 104-minute records and unresolved Mandarin/English track coverage; *Super-Charlie* has 2025 classification and 2026 English-dub distribution labels; and *Forgotten Island* is limited to the finished cut PG submissions after stronger material was removed. Visual presentation, friendship language, performer voice and broad demographic descriptions are not converted into identity or advocacy claims. Marital affection, dating, flirting and other relationships are described consistently as factual context rather than harm.

Stage 4 proposal-audit coverage remains 315/315, with no unaudited proposals available for a new audit batch. The original 59-film queue remains complete with no duplicate or omitted IDs. The screening checkpoint now links 252/315 unique evidence files, leaving 63 catalog titles without a separate file. All 315 independent release screenings remain unresolved and 290 records still lack a numerical assessment. The December 3 Eastern recovery target is missed; release remains blocked by missing evidence, exact-version and full-release coverage gaps, independent reconciliation, repository checks and owner acceptance.

Validation: the checkpoint parses with 54 audit batches, 315 unique Stage 4 IDs and 252 unique screening-note IDs. The generator reports 315 review records, zero missing records and zero draft-validation failures. The 315-row ledger has unique IDs and regenerates deterministically. The available suite passes 27/30 tests; the existing failures remain Studio registration returning 119 instead of 1, the legacy library fixture returning 202 instead of 201, and the interpretation-display position assertion. No Studio save, live publication, final approval or release acceptance is claimed.

## December 4, batch 54 and screening reconciliation, 242 records

The final seven previously unaudited catalog records received source-linked Stage 4 proposals: *The Cat in the Hat* (2026), *Tom and Jerry: Forbidden Compass* (2026), *Minions & Monsters* (2026), *Forgotten Island* (2026), *Not My Dog* (2026), *Super-Charlie* (2026), and *Before the Ice Melts* (2026). Current classification records and detailed film-specific guides now establish released versions and scene-level evidence. Material edition questions remain explicit: *The Cat in the Hat* has 107- versus 113-minute listings; *Tom and Jerry* has 99- versus 104-minute records; and *Super-Charlie* is an earlier production distributed in an English dub during 2026. The *Forgotten Island* proposal is limited to the finished PG submissions after BBFC-requested cuts, not the stronger unfinished version.

Each audit distinguishes on-screen facts from editorial interpretation, states what the story admires and how wrongdoing is treated, proposes a spiritual verdict with rationale, gives separate age guidance, and justifies positive and concerning 0–5 theme scores from cited evidence. Friendship, family sacrifice, responsibility, compassion, perseverance, courage and integrity are credited only where the guides document them. Violence, bullying, jealousy, deception, escapism, dangerous ambition, rude humor, language and fantasy-spiritual material are scored only to the supported degree. Close friendship is not converted into a romance or identity claim, and affection is not treated as intrinsically harmful. No complete playback, complete-caption review, authenticated Studio save or final approval is claimed.

Ten incoming screening records were independently source-checked and reconciled for *GOAT*, *The Sheep Detectives*, *Arco*, *Chickenhare and the Secret of the Groundhog*, *Coyote vs. Acme*, *Hola Frida*, *Hoppers*, *The Magic Faraway Tree*, *Spider-Man: Brand New Day*, and *The Super Mario Galaxy Movie*. The checkpoint pins each file and blob, preserves version conflicts and states a film-specific next action. The *Hola Frida* guide conflict remains open; *Arco* and *GOAT* retain runtime conflicts; and the *Spider-Man* note does not extend theatrical findings to the extended cut. None supports a numerical prominence score, complete-film coverage or a film-wide absence finding.

Stage 4 proposal-audit coverage is now 315/315, adding 7 in this run and leaving 0 unaudited proposals. The original 59-film queue remains complete with no duplicate or omitted IDs. The screening checkpoint links 242/315 unique evidence files, leaving 73 catalog titles without a separate file. All 315 independent release screenings remain unresolved and 290 records still lack a numerical assessment. The December 3 Eastern recovery target is missed; the release gate remains closed pending complete screening evidence, independent reconciliation, repository checks and owner acceptance.

Validation: the checkpoint parses with 54 audit batches, 315 unique Stage 4 IDs and 242 unique screening-note IDs. The generator reports 315 review records, zero missing records and zero draft-validation failures. The 315-row ledger has unique IDs and regenerates deterministically. The available suite passed 27/30 tests. The same three workflow failures remain: Studio registration returned 119 instead of 1, the legacy library fixture returned 202 instead of 201, and the interpretation-display position assertion failed. Later-stage checks remain separate: 27 records have at least one open content category, 214 need a film-specific biblical parallel, 214 need an exact or otherwise verified patristic quotation, and no record passes every repository checklist item. Release acceptance is not requested.

## December 4, batch 53 and screening reconciliation, 232 records

Seven released 2026 titles received source-linked Stage 4 audits: *Coyote vs. Acme*, *The Magic Faraway Tree*, *The Sheep Detectives*, *Spider-Man: Brand New Day*, *GOAT*, *The Super Mario Galaxy Movie*, and *Chickenhare and the Secret of the Groundhog*. The records identify the theatrical, home or streaming editions supported by the available classification and detailed-guide evidence, preserve material runtime conflicts for *GOAT* and *Spider-Man: Brand New Day*, and explicitly limit the latter audit to the theatrical cut rather than the separately reported extended cut. Each proposal distinguishes documented scenes from editorial interpretation, explains what the story admires and how wrongdoing is treated, supplies a spiritual verdict with rationale, provides separate age guidance, and justifies only source-supported positive and concerning 0–5 scores. No complete playback, complete-caption review, authenticated Studio save or final approval is claimed.

The audits treat perseverance, friendship, family responsibility, sacrificial care, justice, courage and teamwork as constructive only where the cited scenes support them. Corporate exploitation, greed, prejudice, isolation, deceit, violent retaliation and destructive ambition are recorded as problems where the stories oppose them. Kissing, attraction, marital affection and relationship references are described factually and are not classified as harmful by identity. Independent release screening remains open for all seven.

Ten incoming screening records were also independently source-checked and reconciled for *Toy Story 5*, *The King of Kings*, *Dog Man*, *David*, *In Your Dreams*, *Monster Mia*, *PAW Patrol: The Dino Movie*, *Smurfs*, *Gabby's Dollhouse: The Movie*, and *The SpongeBob Movie: Search for SquarePants*. The checkpoint pins each evidence file and blob, preserves runtime and cut conflicts, states source scope, and gives a film-specific next action. None includes complete-caption or full-feature screening, supports a numerical prominence score, or justifies a film-wide absence finding. Guide-scoped “not present” results for *David* and *PAW Patrol* remain guide-scoped; source silence was not converted into absence.

Stage 4 audit coverage is now 308/315, leaving 7. This run adds 7 substantive audits and integrates 10 screening records. December 3 ended with 31 new audits, 29 below the 60-per-day target; the shortfall reflects the exact-version evidence constraint rather than lowered standards. The checkpoint now links 232 unique screening files, leaving 83 catalog titles without a separate evidence file. All 315 release screenings remain unresolved and 290 records still lack a numerical assessment. The December 3 Eastern recovery target is missed, and the release gate remains closed.

Validation: the checkpoint parses with 53 audit batches, 308 unique audited IDs, no duplicate audited IDs, and 232 unique screening-note IDs. The generator completed with 315 review records, zero missing records and zero draft-validation failures. The 315-row ledger has 315 unique IDs and regenerates identically. The available suite passed 27/30 tests. The same three workflow failures remain: Studio registration returned 119 instead of 1, the legacy library fixture returned 202 instead of 201, and the interpretation-display position assertion failed. The original 59-film queue remains preserved. No unresolved check is represented as passing, and release acceptance is not requested.

## December 3, batch 52 and screening reconciliation, 222 records

Four 2026 releases previously left under a stale “unreleased” assumption received source-linked Stage 4 audits: *Toy Story 5*, *Shaun the Sheep: The Beast of Mossy Bottom*, *Monster Mia*, and *PAW Patrol: The Dino Movie*. Official listings, classification records and detailed film-specific guides now establish released versions and scene-level content for each. The checkpoint distinguishes those observations from the proposed spiritual verdicts, supplies separate age guidance, and justifies positive and concerning 0–5 scores under the existing rubric. No complete playback, complete-caption review or authenticated Studio save is claimed.

The four proposals treat responsibility, friendship, courage, service and opposition to prejudice as constructive where the cited stories support them. Technology displacement, mob panic, bullying, greed, peril and rude humor are scored only to the degree established by the cited guides. Mild flirting, affection or a character relationship is recorded factually and is not treated as harmful by identity. Independent release screening remains open for all four; the prior numerical snapshot for *Shaun the Sheep* is preserved but not treated as independently reconciled.

Ten newly saved screening evidence records were also independently source-checked and reconciled for *The Magician's Elephant* (2023), *The Best Christmas Pageant Ever* (2024), *The Boy and the Heron* (2023), *Orion and the Dark* (2024), *Minions: The Rise of Gru* (2022), *Sonic the Hedgehog 2* (2022), *Vivo* (2021), *Over the Moon* (2020), *Abominable* (2019), and *The Grinch* (2018). Each remains limited-scope evidence: runtime/cut differences, source coverage and a film-specific next action are explicit. The guide characterization of Agent Stone does not supply an accessible exact scene basis, so no identity or relationship inference was added. None of these ten records supports a numerical prominence score or a film-wide absence finding.

Stage 4 audit coverage is now 301/315, leaving 14. This run adds 4 substantive audits and integrates 10 screening records. The checkpoint links 222 unique screening notes, leaving 93 catalog titles without a separate evidence file. All 315 release screenings remain unresolved and 290 records still lack a numerical assessment. The December 3 Eastern recovery target is missed; the release gate remains blocked by missing evidence files, incomplete full-release reconciliation, 14 proposal audits, repository checks and owner acceptance.

Validation: the checkpoint parses with 52 audit batches, 301 unique audited IDs and 222 unique screening-note IDs. The generator reports 315 review records, zero missing records and zero draft-validation failures. The 315-row ledger has unique IDs and regenerates deterministically. The available suite passed 27/30 tests. The same three workflow failures remain: Studio registration returned 119 instead of 1, the legacy library fixture returned 202 instead of 201, and the interpretation-display position assertion failed. No unresolved check is represented as passing. Release acceptance is not requested.

## December 3 screening reconciliation, 212 records

Ten newly saved screening records were independently source-checked and reconciled for *Wallace & Gromit: Vengeance Most Fowl* (2024), *Harry Potter and the Chamber of Secrets* (2002), *The Chronicles of Narnia: Prince Caspian* (2008), *The Lord of the Rings: The Two Towers* (2002), *Despicable Me 4* (2024), *Kung Fu Panda 4* (2024), *The Lord of the Rings: The War of the Rohirrim* (2024), *Harold and the Purple Crayon* (2024), *Chicken Run: Dawn of the Nugget* (2023), and *Leo* (2023). The checkpoint pins each worker file and blob and records the targeted edition, factual observations, source scope, independent check and next action.

All ten records remain limited-scope evidence. None includes complete captions or full-feature screening, and none supports a numerical prominence score or a film-wide absence finding. Material edition questions remain explicit: *Chamber of Secrets* has theatrical, home and extended runtimes; *The Two Towers* has distinct theatrical records; *War of the Rohirrim* has multiple approximately 134-minute submissions; and *Leo* and *Chicken Run: Dawn of the Nugget* have guide/runtime discrepancies. The *Prince Caspian* record still lacks an authoritative classification/runtime source. Ambiguous companionship in *War of the Rohirrim* and the two men at the parent-teacher meeting in *Leo* are not converted into identity or romance claims. The brief background flag in *Harold and the Purple Crayon* is recorded as representation, not harm.

The checkpoint now links 212 unique screening files, leaving 103 catalog titles without a separate evidence file. All 315 release screenings remain unresolved and 290 records still lack a numerical assessment. Stage 4 proposal coverage remains 297/315. No new proposal audit was added because the remaining 18 records are unreleased 2026 films without exact released versions and scene evidence.

Validation: the checkpoint parses with 212 unique note IDs and all ten new blob references match the saved worker files. The generator reports 315 review records, zero missing records and zero draft-validation failures. The 315-row ledger has unique IDs and regenerates deterministically. The available test suite still has three workflow failures described in the prior reconciliation; no failure is represented as passing. Release acceptance is not requested.

## December 3 screening reconciliation, 202 records

Ten newly saved screening records were independently source-checked and reconciled for *Snow White and the Seven Dwarfs* (1937), *The Rescuers* (1977), *The Rescuers Down Under* (1990), *Atlantis: The Lost Empire* (2001), *Treasure Planet* (2002), *Meet the Robinsons* (2007), *Minions* (2015), *Kubo and the Two Strings* (2016), *Sing* (2016), and *Smallfoot* (2018). The checkpoint records the worker file and blob, targeted edition, observed scenes, source scope, independent check and exact next action.

All ten files remain limited-scope evidence. None documents a complete-caption or full-feature screening, and none supports a numerical prominence score or film-wide absence finding. The 116-minute listing for *The Rescuers Down Under* conflicts with commonly listed 77-minute metadata; *Snow White* and *Atlantis* also have materially different classified versions. Those edition conflicts remain explicit. The observations apply the same factual standards to marital, romantic, family and friendship relationships and do not classify identity or relationship status as harm.

The checkpoint now links 202 unique screening files, leaving 113 catalog titles without a separate evidence file. All 315 release screenings remain unresolved and 290 records still lack a numerical assessment. Stage 4 proposal coverage remains 297/315. This run adds no proposal audits because the remaining 18 records are unreleased 2026 films without exact released versions or scene evidence; unsupported future-version judgments were not substituted.

Validation: the checkpoint parses with 202 unique note IDs; all ten worker blobs match their saved files; the generator reports 315 review records, zero missing records and zero draft-validation failures; and the 315-row ledger has no duplicate IDs and regenerated identically twice. The available suite passed 27/30 tests. The same three workflow failures remain: Studio registration returned 119 instead of 1, the legacy library fixture returned 202 instead of 201, and the interpretation-display position assertion failed. Release acceptance is not requested.

## December 3 checkpoint recovery and screening reconciliation

The canonical checkpoint on the branch contained an embedded transport-truncation marker that removed 375,918 bytes and made the JSON invalid at line 9,524. The exact intact checkpoint from the immediately preceding validated batch was restored byte-for-byte before any reconciliation. It parses successfully with 297 Stage 4 film audits and 182 prior screening-note links preserved.

Ten newly saved screening records were independently checked and linked for *Pinocchio* (1940), *Alice in Wonderland* (1951), *Mary Poppins* (1964), *The Jungle Book* (1967), *E.T. the Extra-Terrestrial* (1982), *The Karate Kid* (1984), *The NeverEnding Story* (1984), *Brother Bear* (2003), *Bolt* (2008), and *The Good Dinosaur* (2015). The edition records and limited scene observations are substantiated, but none includes full-film or complete-caption screening. All ten therefore retain null prominence, limited-scope review status and a film-specific next action. Source silence was not converted into absence, and depicted relationships were not classified as harmful by identity.

The checkpoint now links 192 unique screening files, leaving 123 catalog titles without a separate evidence file. Stage 4 proposal coverage remains 297/315 because the remaining 18 films are unreleased 2026 titles without exact released versions. All 315 release screenings remain unresolved and 290 records lack a numerical assessment. Release acceptance is not requested.

Validation: the repaired checkpoint parses, all 192 note IDs are unique, and the generator reports 315 review records, zero missing records and zero draft-validation failures. The 315-row ledger has no duplicate IDs and regenerated identically twice. The suite passed 27/30 tests; the same three workflow failures remain (Studio registration 119 versus 1, library fixture 202 versus 201, and the interpretation-display position assertion).

## December 3, batch 51

Eight existing reviews received source-linked Stage 4 audits: *Guardians of the Galapagos* (2025), *Pets* (2025), *A Tooth Fairy Tale* (2025), *Grow* (2025), *Dracula: Sovereign of the Damned* (1980), *The Monster of Frankenstein* (1981), *Generation X* (1996), and *Nick Fury: Agent of S.H.I.E.L.D.* (1998). Each record identifies the targeted release or preserves a cut/runtime conflict, distinguishes documented scenes from editorial interpretation, proposes a spiritual verdict with rationale, gives separate age guidance, and assigns only source-supported positive and concerning theme scores. No full-feature playback or authenticated Studio save was verified.

Twenty newly saved screening evidence files were source-checked within their stated limits and reconciled. The checkpoint now links 182 distinct records, leaving 133 catalog titles without a separate screening file. All twenty additions remain partial guide/classification coverage: none supports complete-film or complete-caption screening, a numerical prominence score, or an absence finding. Relationship observations are recorded factually and are not treated as harm by identity.

Stage 4 audit coverage is 297/315, leaving 18. This run adds 8 substantive audits. The remaining unaudited records are unreleased 2026 titles for which exact released versions and scene evidence are not yet available. All 315 independent release screenings remain unresolved and 290 records lack a numerical assessment. The December 3 Eastern recovery target is therefore not achievable on current evidence; release remains blocked by 133 missing screening files, incomplete exact-release coverage for all 315 entries, repository checks and owner acceptance.

Validation: the generator completed with 315 review records, zero missing records and zero draft-validation failures. It recorded 297 unique Stage 4 audits and 182 linked screening notes. The ledger regenerated identically twice. The available suite passed 27/30 tests; the three pre-existing workflow failures remain: Studio registration returned 119 instead of 1, the library fixture returned 202 instead of 201, and the interpretation-display position assertion failed. No release acceptance is requested.

## December 3, batch 50

Four existing reviews received source-linked Stage 4 audits: *Hola Frida* (2025), *Arco* (2025), *Dora and the Search for Sol Dorado* (2025), and *The SpongeBob Movie: Search for SquarePants* (2025). Each checkpoint record identifies the targeted release, distinguishes documented action from editorial interpretation, proposes a spiritual verdict with rationale, provides separate age guidance, and assigns only source-supported positive and concerning theme scores. The *Arco* and *SpongeBob* runtime discrepancies remain explicit. Brief affection in *Arco* and *Dora* is described factually and is not classified as harm. No full-feature playback or authenticated Studio save was verified.

Ten new screening evidence files were independently source-checked within their stated limits and reconciled. The checkpoint now links 162 distinct records, leaving 153 catalog titles without a separate screening file. Edition conflicts remain open for *Soul* and *Migration*, and the separately labeled extended *Harry Potter* record was not conflated with the 152-minute US feature. None of the ten notes supports a complete-film or caption-screening claim, so no numerical prominence score or absence finding was added.

Stage 4 audit coverage is 289/315, leaving 26. This run adds 4 substantive audits. All 315 independent release screenings remain unresolved and 290 records lack a numerical assessment. The December 3 Eastern target is therefore a severe deadline risk: even if the remaining proposal audits are completed, the release gate cannot close without 153 missing evidence records plus complete, independently reconciled release coverage for the entire catalog.

Validation: the generator completed and produced a 315-row ledger with 315 unique catalog IDs, 289 unique Stage 4 audits, and 162 unique screening-note links. It reported 315 review records, zero missing records and zero draft-validation failures. The ledger regenerated identically twice. The original 59-film queue remains preserved in the report and ledger. `npm test` executed in the available workspace snapshot but discovered zero test files, so it does not establish repository-wide integration success and no prior test failure is represented as passing. No release acceptance is requested.

## December 3, batch 49

Four existing reviews received source-linked Stage 4 audits: The Smurfs (2025), Gabby’s Dollhouse: The Movie (2025), The Chosen: Season Three Finale (2023), and Hamilton (2020). The checkpoint identifies the targeted editions and preserves material runtime or cut differences. Each audit separates documented events from the proposed spiritual judgment, supplies separate age guidance, and justifies only the theme scores supported by the cited sources. No full-feature playback or authenticated Studio save was verified.

Ten new screening evidence files were reconciled. The checkpoint now links 152 distinct evidence records, leaving 163 catalog titles without a separate record. The new notes remain source-limited and unscored; no source silence was converted into an absence finding. Relationship observations are recorded descriptively and are not treated as harmful by identity. All 315 independent release screenings remain unresolved, and 290 records still lack a numerical assessment.

Stage 4 audit coverage is 285/315, leaving 30. This run adds 4 substantive audits. The December 3 Eastern recovery target remains at severe risk because the release gate additionally requires independently reconciled full-release screening for every title; current evidence does not support closing those entries.

Validation: the generator completed and produced a 315-row ledger; it linked 152 screening notes and recorded 285 Stage 4 audits. The ledger regenerated identically twice. All 315 catalog records remain present and draft validation reports zero failures. Repository-wide tests were not rerun in this content-only batch, so prior failures are not represented as passing. No release acceptance is requested.

## December 3, batch 48

Four existing Marvel drafts received Stage 4 audits: Hulk Vs. (2009), Hulk: Where Monsters Dwell (2016), Deadpool 2 (2018), and Deadpool & Wolverine (2024). The checkpoint identifies exact editions where classification records permit, documented scenes, proposed spiritual verdicts, supported positive and concerning scores, and separate age guidance. Deadpool 2 retains the BBFC distinction between the 119m12 cinema and 114m22 home versions. Hulk Vs. remains a two-segment 100-minute release. No full-feature playback or authenticated Studio save was verified.

Twenty new screening notes and two revised notes were reconciled. The checkpoint now links 142 distinct evidence records; 173 catalog titles still lack a separate note. Elemental and DC League of Super-Pets retain proposed prominence 1 from their revised evidence records, but neither is release-cleared: full-film or caption review and independent reconciliation remain open. All other new records remain unscored. Source silence was not treated as absence, and relationship or identity alone was not classified as harm.

Stage 4 audit coverage is now 281/315, leaving 34. This batch adds 4 substantive audits. The missed November targets remain historical; completing 34 audits and resolving 315 independent screenings by the end of December 3 Eastern is a severe deadline risk and depends on accessible evidence. The release gate remains closed.

Validation: the generator completed and produced a 315-row ledger; all IDs were unique, all original 59 queue IDs remained present once, 142 screening notes were linked, and 281 Stage 4 audits were recorded. The ledger regenerated identically twice. Repository-wide test failures documented in the prior batch remain separate from this content-only commit and were not represented as passing.

## December 2, batch 47

Three existing drafts received Stage 4 audits: Fantasia (1940), The Emoji Movie (2017), and The Lord of the Rings: The War of the Rohirrim (2024). The checkpoint identifies scenes, supported theme scores, proposed verdicts and separate age guidance. Fantasia’s audit applies to the named musical sequences; it leaves release-specific edits open. The Emoji Movie retains the existing destructive proposal and distinguishes the editorial interpretation of commercial promotion from the events on screen. The Rohirrim audit distinguishes the execution implied by framing from visible injury. The proposals are repository drafts. Studio readback and full-feature viewing remain unverified.

Ten new screening notes from 214ab27 have independent, scene-limited source checks. Each checkpoint entry identifies the exact claim checked and the next action for its edition. Some primary URLs returned “not accessible via this tool”; indexed passages and alternative accounts are identified in the checks. The Logan passenger account is user-contributed and needs release confirmation. Casting commentary, a disguise and family contact supply no independent identity inference. The ledger now links 122 notes; 193 films lack one, 290 have no numerical assessment and all 315 independent screening entries remain open.

There are 277 audited proposals and 38 left. December 2 has 70 newly audited proposals. About 1.4 new proposal audits per hour are needed through the end of December 3 Eastern; screening needs roughly 12 independently resolved entries per hour. The December 3 release target remains at risk. The catalog has 315 distinct IDs and every original queue ID occurs once. All 315 drafts pass repository draft validation and the ledger regenerated identically twice. The available test suite again passed 27 of 30. Studio registration returned 119 versus 1, the library count returned 202 versus 201, and the interpretation-display position assertion failed. Later-stage gaps include 214 biblical parallels and 214 patristic verifications.

## December 2, batch 46

Seven existing proposals gained source-linked Stage 4 audits: Despicable Me 4, Harold and the Purple Crayon, Wish, Teenage Mutant Ninja Turtles: Mutant Mayhem, Leo, Peter Pan & Wendy, and Minions (2015). The checkpoint records the specific release and scene, proposed spiritual verdict, three supported theme scores per film, and age guidance. The Despicable Me 4 age note identifies the crying baby reaching for his father during the kidnapping. The Leo audit ties its listening score to Summer’s conversation and the subsequent pupil visits. No authenticated Studio save or full-film playback was verified.

All ten new note revisions in 065e5de were independently checked within their stated scope and linked in the ledger. In The Hidden World the film-specific GLAAD report treats Gobber’s remark as ambiguous. In Far From Home the report explicitly addresses two casting claims. Neither finding settles all content in the release. Direct IMDb page access for Shaun the Sheep Movie, Ferdinand and Thor: The Dark World returned “not accessible via this tool”; indexed passages supplied narrower scene evidence. The Ferdinand excerpts may share one transcription. Each note retains its own next action. Current coverage is 112 linked notes, 203 films without a linked note, 290 without a numerical assessment, and 315 independent screenings still open. No score or screening clearance was added.

Stage 4 now has 274/315 audited proposals, including 67 new audits on December 2. Completing the remaining 41 by the end of December 3 Eastern requires about 1.4 audits per hour. Screening would require over ten independent clearances per hour and remains the release bottleneck. The previously documented automatic verdict behavior remains an open workflow issue.

The generator reproduced the prior ledger and the new ledger regenerated identically twice. All 315 distinct catalog IDs passed repository draft validation. Each of the original 59 queue IDs occurs once. The available tests passed 27/30: Studio registration returned 119 instead of 1, the library count returned 202 instead of 201, and the interpretation-display test failed its start/end position assertion. Other outstanding checks are 27 incomplete source-category sets, 214 biblical parallels and 214 patristic verifications.

## December 2, batch 45

Six new audits bring Stage 4 proposal coverage to 267/315, with 48 remaining. The films are Pangolin: Kulu’s Journey (2025), Kung Fu Panda 4 (2024), Trolls Band Together (2023), DC League of Super-Pets (2022), The LEGO Movie 2: The Second Part (2019) and Shaun the Sheep Movie (2015). The checkpoint links the baseline review and sources to each proposed verdict, supported theme score and separate age recommendation. For Kulu, the BBFC identifies the English Netflix 2D version at 89m 55s. It lists upsetting scenes and language but does not establish their frequency. Those numerical estimates remain open. Private Studio saves and full-feature playback are unverified.

Ten screening file revisions from ca5193a were reconciled (eight new, two updated). There are now 102 distinct notes and 213 titles without notes. All 315 independent screenings remain open, including 25 with historical numbers. The checkpoint distinguishes the imagined boyfriend’s two appearances in the Inside Out screenplay, Don’s planned marriage in Monsters University, and the father–son reunion after the Big Hero 6 credits. The Encanto synopsis and GKIDS title page returned “not accessible via this tool” on direct open. Indexed or alternative accounts were used only for the limited findings recorded. Fantasia still requires identification of the catalog edition before comparing visual sequences across releases.

The 315 ledger IDs are unique, the original 59 are each present once, and all 315 repository records pass draft validation. The current generator reproduced the parent ledger byte-for-byte before changes and generated the updated ledger identically twice. The available test suite passed 27/30. Studio registration returned 119 instead of 1, the library fixture returned 202 instead of 201, and the interpretation-display assertion failed. A separate passing workflow test confirms that a descriptive LGBTQ prominence score of 2 can automatically force a destructive verdict. This conflicts with the owner’s instruction to assess harm independently of identity or relationship prominence. Keep proposed prominence out of that automatic verdict path pending a workflow correction. Later-stage checks remain separate: 214 biblical parallels and 214 patristic checks are outstanding; 27 titles also lack a link for at least one content category.

Sixty new Stage 4 audits have been recorded today. With about 31.6 hours left through December 3 Eastern, the remaining 48 audits require roughly 1.5 per hour and the 315 screenings require about 10 independent clearances per hour. No screening was cleared in this batch. Exact-release visual or dialogue coverage and independent reconciliation remain the deadline risk.

## December 2, batch 44

The checkpoint now contains 261 distinct audited proposals. This batch adds Chicken Run: Dawn of the Nugget (2023), Minions: The Rise of Gru (2022), Sonic the Hedgehog 2 (2022), Vivo (2021), The Croods: A New Age (2020), Over the Moon (2020), Abominable (2019), The Grinch (2018), Smallfoot (2018), Sing (2016). It records sourced scenes, proposed verdicts, three supported theme ratings per title and separate age guidance. Sources identify the released features; direct viewing and Studio saves are unverified.

Ten evidence file revisions were reconciled, comprising seven first notes and three updated estimates. Onward’s traffic-stop reference supports 1, Lightyear’s first-act family milestones support 2, and Strange World’s recurring romance supports 3 on the prominence scale. These estimates describe narrative frequency. Release reconciliation remains open pending edition and coverage checks. The checkpoint records film-specific next steps, including comparison of Onward’s original US audio with localized dialogue. Of 315 titles, 94 have linked notes, 221 lack a linked note, 290 lack a numerical assessment, and 315 have unresolved release screening.

There have been 54 new audits today, six short of the daily target. Completing the remaining 54 by the end of December 3 Eastern requires about 1.7 per hour. Clearing screening would require close to ten independent reconciliations per hour. Evidence coverage remains the release bottleneck.

The ledger generated identically twice. All 315 unique catalog IDs passed draft validation, including the original 59 exactly once. The workflow suite passed 27 of 30 tests: Studio registration returned 119 versus 1 expected, the library had 202 versus 201 expected, and the interpretation-display assertion failed. Other outstanding checks include 27 titles missing a source-linked content category, 214 biblical parallels and 214 patristic checks.

## December 2, batch 43

Ten new source-linked draft audits bring coverage to 251 of 315. The films are Kubo and the Two Strings (2016), Pocahontas (1995), Cinderella (1950), Snow White and the Seven Dwarfs (1937), Sleeping Beauty (1959), Alice in Wonderland (1951), The Rescuers Down Under (1990), Hercules (1997), Tarzan (1999), Atlantis: The Lost Empire (2001). Each entry records the documented action, proposed verdict, age guidance and three individually justified theme scores. Additional baseline ratings remain outside this batch’s verification. For Pocahontas, the checkpoint distinguishes Disney’s dramatization from the historical account.

All ten screening files added in commit 021fb5b were reconciled. There are now 87 source-checked notes and 228 titles without a linked note. The notes distinguish recorded dialogue, depicted actions and critical interpretation. Direct access to some screenplay, IMDb and review pages returned “not accessible via this tool”; indexed passages, alternate transcripts or published accounts support only the observations identified in the checkpoint. Each note retains its film-specific follow-up. The ledger still records 315 unresolved release screenings and 290 without a numerical assessment.

Today’s 44 new audits leave 16 to reach 60. The remaining 64 proposals require roughly 1.8 per hour through December 3 Eastern. Screening clearance requires independent review at over eight titles per hour and remains at risk. Repository draft validation passed for all 315 IDs, including the original 59 exactly once. The ledger regenerated identically twice. Workflow tests: 27 passed, three failed (Studio registration 119 versus 1, library fixture 202 versus 201, interpretation-display locator missing). Separate checks remain open for 27 content-category records, 214 biblical parallels and 214 patristic quotations. No Studio save was verified.

## December 2, batch 42

Ten existing reviews received Stage 4 proposals: Pinocchio, The NeverEnding Story, E.T. the Extra-Terrestrial, Mary Poppins, Wolfwalkers, How to Train Your Dragon: The Hidden World, Treasure Planet, The Jungle Book, The Rescuers, Meet the Robinsons. The checkpoint identifies the original features, distinguishes documented scenes from proposed judgments, and records age guidance and supported theme ratings. These are repository drafts. Coverage is 241 of 315, with 74 still to audit. Today’s 34 additions leave 26 to reach the daily target. Finishing the remaining audits by the end of December 3 Eastern requires about two per hour.

Ten additional screening notes received independent source checks, bringing the total to 77. All remain partial. The wolf’s costume in Shrek is documented separately from dialogue attributed to its sequel. Merida’s archery challenge in Brave is corroborated by posted dialogue. A screenplay or selective parental guide cannot establish film-wide absence or prominence. Each note records the required follow-up. All 315 release screenings remain unresolved; 290 lack a recorded numerical assessment. Closing them by the deadline would require over eight independently supported screenings per hour.

The regenerated ledger contains 315 unique IDs, including every original queue ID exactly once. Repository draft validation passes for all 315. The ledger regenerates identically. Workflow tests: 27 passed, three failed (Studio registration count 119 versus 1, library count 202 versus 201, and the interpretation-display locator). Separately, 27 records have an open content category; 214 each have outstanding biblical-parallel and patristic checks. Owner acceptance remains pending.

## December 2, batch 41

Nine additional existing reviews have Stage 4 proposals. Each entry identifies the feature, links scene sources, distinguishes the proposed verdict from the depicted action, and gives age guidance and reasons for individual rubric scores. Titles: The Sound of Music; The Hunchback of Notre Dame; The Boy and the Heron; Guillermo del Toro’s Pinocchio; The Chronicles of Narnia: Prince Caspian; The Chronicles of Narnia: The Voyage of the Dawn Treader; The Lord of the Rings: The Two Towers; The Lord of the Rings: The Return of the King; Ron’s Gone Wrong. Only the scores listed in the batch were assessed. There are 231 distinct audited proposals, 84 still to audit, and 24 added on December 2 so far. Meeting the 60-per-day goal requires 36 more today; reaching 315 by the end of December 3 requires roughly 49 per 24 hours from this run.

Ten newly saved screening files were reconciled by catalog ID and file revision, bringing linked notes to 67. All ten have partial source coverage. For Frozen II the DOI lookup failed (“not accessible via this tool”); an alternate university source documents the discussion of the fifth spirit. For Ralph Breaks the Internet the frog’s identity comes from a secondary account of the awakening scene. For Venom the transcript confirms Anne attributes the kiss to Eddie’s companion. Verify the released visual sequences and review the full relevant edition before assigning film-wide prominence. The ledger still has 315 open release screenings, including 25 historical numerical scores. No new film-wide score or private Studio save was verified.

Validation: the generator produced identical ledgers twice; all 315 IDs are unique and the original 59 queue IDs each occur once. All 315 review records pass draft validation. The branch’s full Node test suite passed 27/30 before this batch. Three workflow assertions require investigation: Studio initialization returned 119 where the fixture expected 1, the legacy rating fixture contained 202 entries where it expected 201, and the UI test could not locate its advisory-renderer source boundaries. These failures keep integration validation open.

## December 2, batch 40

Six existing reviews received source-linked audits: The Sandlot (1993), The Goonies (1985), Home Alone 2: Lost in New York (1992), Brother Bear (2003), The Peanuts Movie (2015) and The Good Dinosaur (2015). Each checkpoint entry records scene evidence, interpretation, age guidance and reasons for two existing theme scores. Remaining baseline scores were outside this pass. Audit coverage is 222/315 with 93 remaining. Across batches 38–40, 15 proposals were added December 2. The December 3 Eastern target requires about 53 audits per 24 hours from this run.

The checkpoint and ledger now include 57 screening notes, up 20. Release reconciliation remains open on all 315 films: 290 have no historical numerical assessment and 25 have a number without independent release clearance. Flow and The Wild Robot require visual and contextual review before their historical zeros can be relied on. For Marvel Rising: Secret Warriors the linked scene clip was inaccessible; confirm the flashback against the released TV feature. The alternate Kick-Ass 2 quotation page supports Insect Man’s dialogue. For Spider-Man (2002), specify original or edited UK broadcast before assigning prominence. For Across the Spider-Verse the bedroom poster says “Protect Trans Kids”; it establishes the text of a prop only. The checkpoint records per-title source scope and next steps. No Studio save has been verified.

## December 2, batch 39

Six new Stage 4 proposals cover The Sea Beast, Toy Story 4, Onward, Nimona, Lightyear and Strange World. The checkpoint ties each proposed verdict to choices in the released feature, gives separate age guidance, and justifies two selected theme ratings per title. Other baseline ratings were not revalidated in this batch. This brings audit proposal coverage to 216/315; 99 remain, or about 50 per day across December 2–3. The original 59 queue IDs remain present.

Ten incoming screening notes were linked to the ledger. Four corroborate previously recorded estimates; six preserve scope or edition limits. For Black Panther (2018), the Yahoo report returned HTTP 429; Metro Weekly supports only preview context. For The Mitchells vs. the Machines the hosted screenplay failed to load; the final family-call dialogue was checked in a scene transcript. The 2018 Black Panther preview cannot establish theatrical content, and the 2022 sequel’s brief exchange is edition-dependent. All 290 missing numerical scores remain open. Confirm exact-cut footage or equally comprehensive edition-specific records before making film-wide absence claims. No Studio save or owner acceptance verified.

## December 2, batch 38

Batch 38 reconciles three previously prepared proposals missing from the branch: Iron Man: Rise of Technovore (2013), Avengers Confidential: Black Widow & Punisher (2014), and The Colors Within (2024 Japanese feature, 2025 US release). Each records cited scenes, separate interpretation, justified draft ratings and age guidance. The full generator processed 315 unique titles and 113 separate draft proposals, with zero draft-validator failures. All original 59 queue titles have records. 210 Stage 4 audits are recorded and 105 remain. At least 53 audits per day across December 2 and 3 are needed for audit coverage.

The ledger now tracks 27 screening notes by catalog ID and the checkpoint pins their source revisions. Independent source review corroborated the girlfriend introduction and affectionate gesture in Deadpool 2 and the dialogue and dinner sequence in The King’s Man. Both notes suggest prominence 2; the ledger keeps those estimates separate from settled scores. The other 25 notes await substantive source adjudication. 290 titles have no recorded numerical score; the other 25 historical numbers still require release-level provenance review. For the two checked sequences, verify frequency across the specified release, including visual context, before accepting a film-wide score. 27 films also have open content-category evidence. Later-stage parallel and patristic checks remain separate (214 each). No private Studio save or full-film screening was verified in this run.

## Current Stage 4 audit

The catalog contains 315 distinct IDs. All 59 original queue titles now have first drafts, and all 315 catalog titles have review records with ledger-recorded validation passes. The rolling checkpoint contains Stage 4 proposals for 261 films, leaving 54 existing records awaiting this audit. All original queue IDs occur exactly once in the catalog. Full screening and editorial approval remain outstanding.

Batch 11 independently checked the seven new queue drafts. Their saved draft files contain the proposed assessments. The checkpoint records scene evidence, the reason for each theme score, age guidance and outstanding screening fields. Six film-wide LGBTQ prominence scores remain open in this batch. The New Mutants carries a documented proposal of 4. Private Studio saves are unverified. Human acceptance is pending.

Batch 12 checked Ghost Rider (2007), Ghost Rider: Spirit of Vengeance (2011 catalog entry, 2012 US theatrical release) and Daredevil (2003 theatrical cut). Each has four justified numerical theme scores and separate age guidance. Film-wide LGBTQ prominence remains unknown for each. The checkpoint links the exact draft revision, scene evidence and proposed judgments. Studio saves remain unverified.

Batch 13 checked both Venom sequels and the existing review of The Forge (2024). The Last Dance assessment uses “several men” because two classification boards differ on the count in the dog-fighting sequence. The checkpoint records both sources and the outstanding count check. All three film-wide LGBTQ prominence scores remain open. Each assessment includes a proposed verdict, scored themes with reasons and separate age guidance.

Batch 14 audited The King of Kings, A Minecraft Movie, Dog Man and the live-action How to Train Your Dragon (all 2025). Dog Man has a proposed verdict change from Neutral to Edifying based on Petey’s decision to protect the kitten he abandoned. Four film-wide screening scores and five other theme scores await the specific evidence listed in the checkpoint. Existing public reviews retain their editorial status.

Batch 15 audited The Punisher (2004 theatrical feature), Punisher: War Zone (2008 theatrical feature) and The Star (2017 animated feature). The checkpoint links each proposal to its source record and documents the scene evidence, score rationales and separate family age guidance. The 2004 film has a supported prominence proposal of 2. The other two films need full-cut screening for that field. Studio saves remain unverified.

Batch 16 checked the R-rated theatrical versions of Blade II (2002) and Blade: Trinity (2004). Both drafts propose Destructive and 18+ with separate reasons. The audit records two positive and two concerning scores per film. Film-wide LGBTQ prominence remains open for both. Private Studio saves are unverified.

Batch 17 audited Argylle (2024, Neutral, 13+) and Kraven the Hunter (2024, Destructive, 18+). The checkpoint links the theatrical versions and separates seven numerical theme judgments from scene observations. Both film-wide LGBTQ scores await screening. The reported remark in Argylle is ambiguous. Neither private Studio save has been verified.

Batch 18 checked both 2006 Ultimate Avengers DVD films and the existing Elio (2025) review. The Elio proposal retains Edifying and 7+, raises Family and responsibility from 3 to 4, and raises Violence and cruelty from 1 to 2. Both DVD drafts retain their proposed verdicts and ages. Original DVD audio or captions are needed to resolve the sequel’s disputed language finding. Film-wide LGBTQ scores remain unknown for all three. Private Studio saves are unverified.

Batch 19 checked Next Avengers: Heroes of Tomorrow (2008), Planet Hulk (2010) and the live-action Lilo & Stitch (2025). The two DVD proposals retain their verdicts and ages. The Lilo & Stitch proposal retains Edifying and 7+, raises Love and self-sacrifice to 5, and proposes Violence and cruelty at 2 and Profanity and blasphemy at 1. All three film-wide LGBTQ scores still need screening. Studio saves remain unverified.

Batch 20 checked Thor: Tales of Asgard (2011 animated DVD), The Invincible Iron Man (2007 animated DVD) and The Fellowship of the Ring (2001 theatrical edition). The Fellowship proposal retains Edifying and 13+ and moves Humility and repentance from 5 to 4. All three film-wide LGBTQ scores await screening. Iron Man also needs scene evidence for language and substance use. Thor’s US classification needs confirmation. Studio saves remain unverified.

Batch 21 checked both animated Heroes United features (2013 and 2014) and Zootopia 2 (2025). The two Marvel assessments retain their draft verdicts and age guidance. For Zootopia 2 the proposal retains Edifying and 10+ and raises Truthfulness and integrity from 4 to 5 for the investigation that restores credit to the patent’s author. Each film’s LGBTQ prominence score awaits screening. The checkpoint lists remaining film-specific content checks. Private Studio saves are unverified.

Batch 22 checked Frost Fight! (2015 Disney+ edition, Neutral, 7+) and Marvel Rising: Secret Warriors (2018 television feature, Edifying, 10+). The Frost Fight! prominence score remains unknown. America's brief recollection of her mothers supports a provisional 1 for Secret Warriors, with full-broadcast coverage outstanding. The checkpoint records separate age rationales and the sources for all six positive and concerning theme scores. Private Studio saves remain unverified.

Batch 23 checked the 2010 and 2013 theatrical Kick-Ass films and the three live-action Hulk television reunions (1988–1990). All five have sourced verdict proposals, separate age guidance and numerical theme rationales. The two theatrical films have provisional LGBTQ prominence scores of 2 and 1 respectively. The three television films need full-version screening for that field. The 1990 finale’s dialogue about freedom does not establish a specific teaching about an afterlife. Individual source references and open fields are in the checkpoint. Private Studio saves remain unverified.

Batch 24 audited four releases: the two 1979 Captain America television films (both Edifying, 10+), Hoppers (2026, Edifying, 7+) and Harry Potter and the Sorcerer’s Stone (2001 theatrical, Neutral, 10+). The sequel’s transcript supplies a specific mild swear. The ledger now incorporates sourced checkpoint findings for open categories. Hoppers has a proposed increase in Violence and cruelty from 1 to 3 for a death and pursuit for revenge. All four film-wide LGBTQ scores await screening. Repository proposals are verified; private Studio saves are unverified.

Batch 25 checked the 1978 Dr. Strange television pilot, the 2007 animated DVD and the 2022 Multiverse of Madness theatrical film. Each retains a proposed Neutral verdict. The proposed ages are 13+, 13+ and 16+, respectively. The checkpoint adds a sourced finding about Morgan’s attempted seduction in the pilot. Film-wide LGBTQ prominence remains open for the first two releases. The 2022 memory of America’s two mothers supports a provisional score of 1. Private Studio saves remain unverified.

Batch 26 audited Howard the Duck (1986, Neutral, 13+), the 1990 Captain America standard release (Neutral, 13+) and Freakier Friday (2025, Neutral, 10+). Sharon’s transcribed dialogue supports a specific language finding in Captain America. The Freakier Friday proposal raises sexual content and immodesty from 1 to 2 for recurring body-swap jokes. A reported flag needs scene context before scoring. All three film-wide LGBTQ scores remain open. Private Studio saves are unverified.

Batch 27 audited the theatrical releases of The Iron Giant (1999), Wonder (2017), Home Alone (1990), The Truman Show (1998) and Monsters, Inc. (2001). The Iron Giant’s sustained armed confrontation supports a proposed increase in violence and cruelty from 2 to 3. Each record documents four scene-supported theme judgments and separate age guidance. All five film-wide LGBTQ prominence scores remain open pending screening. Private Studio saves are unverified.

Batch 28 audited The Punisher (1989), Man-Thing (2005), Cars 3, Ferdinand, the 1998 animated Mulan, Big Hero 6 and Bolt. A released-film transcript supports a language finding for Castle’s confrontation with Berkowitz. The 1989 cut’s substance-use field and all seven film-wide LGBTQ prominence scores remain open. Individual evidence and separate age guidance are in the checkpoint. Private Studio saves remain unverified.

Batch 29 audited The Secret Life of Pets, Shrek, Shrek 2, The Lego Batman Movie, The Princess Bride, The Polar Express, The Emperor’s New Groove and the 1984 Karate Kid. The checkpoint records separate age guidance and 31 numerical theme proposals. The Polar Express spiritual-material score and all eight film-wide LGBTQ prominence scores await further evidence. Private Studio saves are unverified.

Batch 30 audited the UK cinema cut of Kingsman: The Secret Service, the UK home release of Kingsman: The Golden Circle and the 2021 feature The King’s Man. The checkpoint links the exact draft revision and gives reasons for eleven numerical theme ratings. All three film-wide LGBTQ prominence scores require the specific screening checks recorded there. Studio access and saves remain unverified.

November 27 closed with 51 newly audited films, nine below the daily target. This first November 28 batch adds three, bringing the cumulative total to 176. Another 24 reach the November 28 milestone of 200. Another 57 reach the independent target of 60 audits today, requiring 19 more three-film batches or fewer larger batches. At the cumulative milestone pace, 60 more on November 29 reach 260 and 55 on November 30 reach 315. Fourteen first drafts remain outstanding.

The full repository checklist passes for ten titles and includes later-stage fields. Stage 4 progress above counts audited proposals, independently of that checklist.


## November 30 recovery checkpoint

All 59 original queue IDs now have saved first-review proposals. Batches 32–34 cover the 14 previously stale/missing ledger rows: 2 previously saved and 12 newly saved. The 315-row ledger now records 315 review records, zero missing first drafts, and 315 draft-validation passes (301 previously recorded; 14 revalidated with the repository validator). The repository generator was executed for the 14 changed rows in an isolated in-memory environment; the remaining 301 existing rows were preserved. A full Node.js generator run and application build remain outstanding. Stage 4 audit coverage remains 176 proposals, 139 still awaiting audit; unresolved film-wide screening, theological evidence and human acceptance are not complete. No publication or Studio saves verified. The newer drafts intentionally leave Stage 5-specific Scripture and patristic fields pending.

Batch 31 (November 30) independently reviewed the theatrical releases of Deadpool (2016), Eternals (2021) and Thor: Love and Thunder (2022). Twelve scene-supported theme proposals and separate age guidance are saved in the checkpoint. Four previously open category fields have source-linked findings. Film-wide LGBTQ prominence remains open for all three; the Eternals and Thor records describe documented representation without inferring harm. No private Studio save or full-cut screening was verified. The ledger was reconciled incrementally against the generator's documented projection; the full Node audit and build were not executed in this run. The former daily deadlines were missed; 136 audit proposals remain and 290 screening scores are unresolved.

Batch 32 (November 30): independently examined eight released family films using film-specific content guides: The Mitchells vs. the Machines, Elemental, Spider-Man: Across the Spider-Verse, The Garfield Movie, The Magician’s Elephant, Sing 2, The Little Mermaid (2023), and KPop Demon Hunters. The checkpoint records 32 provisional theme rationales, proposed verdicts and age guidance. Exact runtime/cut and full-film screening were not independently verified; no new numeric screening score was asserted. The eight proposal IDs were reconciled in the ledger using the generator’s audit projection. All 315 first-review records are present; 187 have recorded audit proposals and 128 await audit. 290 screening scores remain open. Full Node regeneration/build, Studio verification and editorial approval remain outstanding.

## December 1 incremental audit

Batch 33 adds 4 source-linked provisional proposals: Akeelah and the Bee; Hidden Figures; The Best Christmas Pageant Ever; How to Train Your Dragon. 191 of 315 have recorded audit proposals; 124 await proposals. 290 screening scores remain unresolved. The audit flags were projected incrementally from the checkpoint; full Node generation and integration tests were not run. No full-cut screening or Studio save was verified.

Batch 34 (December 1): Wicked; Raya and the Last Dragon; Orion and the Dark; Spider-Man: Into the Spider-Verse. 4 new source-linked provisional assessments, 195/315 proposal coverage, 290 screening scores still open. Incremental ledger update only; no full Node generation or integration test executed. No full-cut or Studio verification.

Batch 35 (December 1): Wallace & Gromit: Vengeance Most Fowl; Mufasa: The Lion King; Harry Potter and the Chamber of Secrets; Interstellar. 4 new provisional source-linked proposals, 199/315 proposal coverage, 290 screening scores still open. Incremental ledger update only; full generator, integration tests, full-cut screening and Studio verification not executed.

Batch 36 (December 1): David; In Your Dreams; Superman; The Fantastic Four: First Steps. 4 new provisional source-linked proposals, 203/315 proposal coverage, 290 screening scores still open. Incremental ledger update only; full generator, integration tests, full-cut screening and Studio verification not executed.

Batch 37 (December 1): IF; The Journey to Bethlehem; Jesus Revolution; Matilda the Musical. 4 provisional source-linked proposals, 207/315 proposal coverage, 290 screening scores still open. Incremental ledger update only; full generator, integration tests, full-cut screening and Studio verification not executed.

## Recovery schedule

The original November 30 completion deadline was missed. The remaining 18 audit proposals are unreleased 2026 titles and require exact released versions plus scene evidence before responsible Stage 4 scoring. Report unresolved evidence separately and escalate repeated nonproductive runs. The December 3 recovery target is missed on current evidence because 315 independent release screenings remain unresolved and 113 titles still lack a separate screening record. The December 7/14/21/31 catalog goals remain conditional on Stage 4 acceptance, technical checks and verified downstream capacity; no later stage is deemed complete merely because a draft exists.

## Release decision

Before requesting Stage 4 acceptance, account for every original queue ID and audit the whole catalog for a sourced spiritual verdict, rationale, justified 0–5 theme scores and separate evidence-based age guidance. List insufficient evidence by film and field with the reason and next action. Show complete, explicitly pending and missing totals. Record human acceptance separately. Stages 5–9 have their own milestones.

## Original first-review queue

| Film | Year | Catalog ID |
| --- | --- | --- |
| Dr. Strange | 1978 | marvel-1978-dr-strange |
| Captain America | 1979 | marvel-1979-captain-america |
| Captain America II: Death Too Soon | 1979 | marvel-1979-captain-america-ii-death-too-soon |
| Dracula: Sovereign of the Damned | 1980 | marvel-1980-dracula-sovereign-of-the-damned |
| The Monster of Frankenstein | 1981 | marvel-1981-the-monster-of-frankenstein |
| Howard the Duck | 1986 | marvel-1986-howard-the-duck |
| The Incredible Hulk Returns | 1988 | marvel-1988-the-incredible-hulk-returns |
| The Punisher | 1989 | marvel-1989-the-punisher |
| The Trial of the Incredible Hulk | 1989 | marvel-1989-the-trial-of-the-incredible-hulk |
| Captain America | 1990 | marvel-1990-captain-america |
| The Death of the Incredible Hulk | 1990 | marvel-1990-the-death-of-the-incredible-hulk |
| Generation X | 1996 | marvel-1996-generation-x |
| Blade | 1998 | marvel-1998-blade |
| Nick Fury: Agent of S.H.I.E.L.D. | 1998 | marvel-1998-nick-fury-agent-of-s-h-i-e-l-d |
| Blade II | 2002 | marvel-2002-blade-ii |
| Daredevil | 2003 | marvel-2003-daredevil |
| Hulk | 2003 | marvel-2003-hulk |
| Blade: Trinity | 2004 | marvel-2004-blade-trinity |
| The Punisher | 2004 | marvel-2004-the-punisher |
| Elektra | 2005 | marvel-2005-elektra |
| Man-Thing | 2005 | marvel-2005-man-thing |
| Ultimate Avengers | 2006 | marvel-2006-ultimate-avengers |
| Ultimate Avengers 2: Rise of the Panther | 2006 | marvel-2006-ultimate-avengers-2-rise-of-the-panther |
| Doctor Strange: The Sorcerer Supreme | 2007 | marvel-2007-doctor-strange-the-sorcerer-supreme |
| Ghost Rider | 2007 | marvel-2007-ghost-rider |
| The Invincible Iron Man | 2007 | marvel-2007-the-invincible-iron-man |
| Next Avengers: Heroes of Tomorrow | 2008 | marvel-2008-next-avengers-heroes-of-tomorrow |
| Punisher: War Zone | 2008 | marvel-2008-punisher-war-zone |
| Hulk Vs. | 2009 | marvel-2009-hulk-vs |
| X-Men Origins: Wolverine | 2009 | marvel-2009-x-men-origins-wolverine |
| Kick-Ass | 2010 | marvel-2010-kick-ass |
| Planet Hulk | 2010 | marvel-2010-planet-hulk |
| Ghost Rider: Spirit of Vengeance | 2011 | marvel-2011-ghost-rider-spirit-of-vengeance |
| Thor: Tales of Asgard | 2011 | marvel-2011-thor-tales-of-asgard |
| X-Men: First Class | 2011 | marvel-2011-x-men-first-class |
| Iron Man & Hulk: Heroes United | 2013 | marvel-2013-iron-man-hulk-heroes-united |
| Iron Man: Rise of Technovore | 2013 | marvel-2013-iron-man-rise-of-technovore |
| Kick-Ass 2 | 2013 | marvel-2013-kick-ass-2 |
| Avengers Confidential: Black Widow & Punisher | 2014 | marvel-2014-avengers-confidential-black-widow-punisher |
| Iron Man & Captain America: Heroes United | 2014 | marvel-2014-iron-man-captain-america-heroes-united |
| Kingsman: The Secret Service | 2014 | marvel-2014-kingsman-the-secret-service |
| Marvel Super Hero Adventures: Frost Fight! | 2015 | marvel-2015-marvel-super-hero-adventures-frost-fight |
| Deadpool | 2016 | marvel-2016-deadpool |
| Hulk: Where Monsters Dwell | 2016 | marvel-2016-hulk-where-monsters-dwell |
| Kingsman: The Golden Circle | 2017 | marvel-2017-kingsman-the-golden-circle |
| Deadpool 2 | 2018 | marvel-2018-deadpool-2 |
| Marvel Rising: Secret Warriors | 2018 | marvel-2018-marvel-rising-secret-warriors |
| Dark Phoenix | 2019 | marvel-2019-dark-phoenix |
| The New Mutants | 2020 | marvel-2020-the-new-mutants |
| Eternals | 2021 | marvel-2021-eternals |
| The King's Man | 2021 | marvel-2021-the-king-s-man |
| Venom: Let There Be Carnage | 2021 | marvel-2021-venom-let-there-be-carnage |
| Doctor Strange in the Multiverse of Madness | 2022 | marvel-2022-doctor-strange-in-the-multiverse-of-madness |
| Thor: Love and Thunder | 2022 | marvel-2022-thor-love-and-thunder |
| Argylle | 2024 | marvel-2024-argylle |
| Deadpool & Wolverine | 2024 | marvel-2024-deadpool-wolverine |
| Kraven the Hunter | 2024 | marvel-2024-kraven-the-hunter |
| Venom: The Last Dance | 2024 | marvel-2024-venom-the-last-dance |
| Spider-Man: Brand New Day | 2026 | marvel-2026-spider-man-brand-new-day |
