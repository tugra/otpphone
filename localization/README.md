# Localization reset · R3.35

Frozen sources: R3.34 (8491b851636dca5375ad3f411a269423f3d96712), English and Turkish. Owner approved localization on 3 December 2026. All previous translated drafts and beta editions are superseded. New packs target the active narrative. Site selector exposes available editions; all 41 teaching alphabets remain available.

Use `node scripts/localization-audit.mjs --catalog` for current narrative, `--json` for progress. Coverage counts string leaves including identifiers, not words. A full language requires all narrative groups, shared UI and inline labels, all four reference documents (including 155 register records), metadata, accessibility and browser/language QA. Drafts stay inactive. Preserve proper names, glossary tokens, formulas, identifiers, numeric values and source URLs. Route strings in drafts remain source routes until localized destinations are implemented. Do not modify frozen EN/TR content without documenting a necessary correction.

German is the first new draft: opening copy, eight chapters, glossary, endpoint labels and library navigation translated anew. No prior pack reused.

## R3.37
German narrative 657/657; complete translated main content of whitepaper (78 text leaves) and provisioning (31), plus shared UI labels and overview. Stored as inactive drafts under localization/de/; source markup preserved. Research and technical register remain, plus runtime integration and review.

## R3.39
German security model and research reference: all 306 text leaves translated and structurally checked. The partial draft is superseded. Remaining reference: technical register; runtime integration and linguistic/browser review still required.

## R3.40 — owner-approved source amendment
R3.34 remains the frozen technical-reference baseline. R3.40 replaces the first-screen introduction and layer explanations in EN, TR and the staged DE dictionary together, and adds a translated rotation label. All future translations must use the current narrative catalog (658 string leaves). No superseded hero copy is to be reused. Technical references remain unchanged.

## R3.41
German register: 59/155 records staged in `localization/de/register-partial.json` (13 requirements, 17 hardware, 10 interfaces, 19 incident records). Remaining: 96 source records, then assemble the full reference, integrate and review. All original source titles, field order, URLs and source record snapshots retained. R3.40 first-screen and device regression CI succeeded.

## R3.42
German technical register complete: 155/155 records, including all 96 source records. Full reference main generated with exact source tag and text-leaf parity. Superseded partial removed. All German narrative and reference drafts now exist; reusable runtime integration, inline-string review, accessibility, metadata and browser/linguistic QA remain before activation.

## R3.43
Reusable locale packaging with an explicit active/review manifest. `node scripts/package-preview.mjs SOURCE DESTINATION review --review` generates non-indexable German review pages and runtime data from staged translations. Default packaging excludes German and draft JSON. CI tests the separate review package. Review is not release approval; remaining semantic and accessibility checks must pass before promotion from review to active.
