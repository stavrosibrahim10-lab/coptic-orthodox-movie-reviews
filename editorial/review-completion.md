# Review completion audit

Snapshot refreshed December 7, 2026 on `editorial/stage-4-completion` for draft PR #25.

| Check | Films |
| --- | ---: |
| Unique catalog entries | 315 |
| Newly added Marvel entries | 113 |
| Existing review records in the repository | 315 |
| New Marvel review drafts attached to this audit | 113 |
| Catalog titles still missing a review record | 0 |
| Records passing the Studio draft validator | 315 |
| Records with a source-linked entry in each of six content categories | 288 |
| Records with one or more open content categories | 27 |
| Entries without a numeric LGBTQ score in audited files | 290 |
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

[Film-by-film results](review-completion.tsv) · [Marvel draft batch 1](review-drafts-marvel-batch-01.json) · [Marvel draft batch 2](review-drafts-marvel-batch-02.json) · [Marvel draft batch 3](review-drafts-marvel-batch-03.json) · [Marvel draft batch 4](review-drafts-marvel-batch-04.json) · [Marvel draft batch 5](review-drafts-marvel-batch-05.json) · [Marvel draft batch 6](review-drafts-marvel-batch-06.json) · [Marvel draft batch 7](review-drafts-marvel-batch-07.json) · [Marvel draft batch 8](review-drafts-marvel-batch-08.json) · [Marvel draft batch 9](review-drafts-marvel-batch-09.json) · [Marvel draft batch 10](review-drafts-marvel-batch-10.json) · [Marvel draft batch 11](review-drafts-marvel-batch-11.json) · [Marvel draft batch 12](review-drafts-marvel-batch-12.json)

Canonical reconciliation counts linked evidence records. All 315 have an initial source-scope review recorded in the checkpoint; the December 7 refresh synchronizes the 20 stale ledger statuses with those existing records. This is not full-film verification or final clearance.

The Studio draft validator checks required fields and rubric constraints. The content columns show whether the repository links an observation or an explicitly scoped absence in the six categories. They do not certify that reviewers watched every scene. All 315 release-screening entries remain unresolved; linked notes are limited-scope evidence unless exact full-release coverage is separately established.

The numeric-score column distinguishes the new draft, the prior Studio snapshots in PRs [#13](https://github.com/stavrosibrahim10-lab/coptic-orthodox-movie-reviews/pull/13) and [#14](https://github.com/stavrosibrahim10-lab/coptic-orthodox-movie-reviews/pull/14), and the [rolling audit](https://github.com/stavrosibrahim10-lab/coptic-orthodox-movie-reviews/blob/editorial/lgbtq-audit-rolling/editorial/lgbtq-audit-checkpoint.json). Open scores stay open. Earlier Studio saves were recorded by those audits and did not constitute editorial approval.

The Stage 4 column links these rows to the rolling checkpoint on this branch by batch number. It records a saved proposal and leaves the original draft and verified-score columns intact. All 315 catalog records now have a Stage 4 evidence audit proposal; independent release screening and owner acceptance remain separate gates.

Batch 7 of the rolling checkpoint also contains seven new Stage 5 proposals for baseline reviews. Their Scripture, patristic texts and discussion questions are available there for editorial review. The corresponding quotation and parallel counts above refer to records on this completion branch.

Batch 8 adds seven Stage 5 proposals for baseline reviews and verifies the existing Scripture, patristic texts and questions for three Marvel drafts. Its ten stage-and-film records include source URLs, scene observations, theme ratings and separate age rationales.

Batch 9 adds four Stage 5 proposals and checks Scripture quotations, patristic quotations and family questions in six existing Marvel drafts. Each film’s checkpoint record links the edition, observations and proposed guidance. Private Studio access timed out on this run.

## Live evidence

The connected public `/api/reviews` endpoint returned HTTP 200 and zero Studio-published reviews. Legacy reviews can still display from the bundled public catalog. Current private Studio drafts and approval flags require an authorized Studio session or owner export. The 54 proposals are stored in this branch and have no live-save or sign-off claim.

## Reproduce

Run `node scripts/audit-review-completion.mjs --summary` from a checkout of this branch. To include the rolling branch’s checkpoint in the count, pass `--rolling=/path/to/lgbtq-audit-checkpoint.json`. Omit `--summary` to generate the TSV. Each subsequent draft batch belongs in `editorial/review-drafts-*.json` so the same audit includes it and rejects duplicate film proposals.
