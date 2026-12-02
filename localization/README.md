# Full-edition localization work

Target: all 41 languages supported by the personal landing site.

Do not treat the ten R2.0 research overviews as fully localized interactive editions. German and French are interactive betas. English and Turkish are established interactive editions. Incomplete drafts, including Spanish, are not loaded by the runtime.

Run `node scripts/localization-audit.mjs` to inspect structured coverage, `--json` for a report and `--catalog` to extract the current English source catalog. The catalog covers module dictionaries and bilingual record descriptions. Shapes, missing keys, and empty strings are checked; proper names, technical identifiers, formulas and fixed ASCII teaching tokens may legitimately remain unchanged. Counts include structural strings, so they are not word counts or linguistic quality ratings.

Before enabling a full edition:
1. Complete all structured groups and review every security assertion, number, unit, and formula against English.
2. Extract all remaining inline English/Turkish branches (pagination, date formatting, accessibility labels, menu actions, SVG diagram text, metadata, no-JS reference pages, and search behavior). The structured audit is not a complete inventory of those strings.
3. Integrate localized records and dictionaries without fallback copy. Keep source URLs, canonical IDs, numeric test vectors and computations unchanged.
4. Verify native browser layouts, navigation, interactive calculations, screen-reader labels, local search, right-to-left languages and CJK typography. Independently review translations.
5. Mark a language as a full interactive edition only after these gates; never auto-publish a draft or call structural checks perfect translation.

Translation drafts are public in this repository but deliberately excluded from the deployed runtime until verified.

## R2.2 status
German has 726 of 1,019 structured string leaves staged across all 16 interface dictionary groups. Six record-description groups, inline text, diagram labels, metadata, static references, runtime integration and browser/language review remain. This does not count as a full language. Structured translation drafts are retained for review.

## R2.4 — 2026-12-02
German: all 23 structured groups (1,059 strings) populated and wired into the interactive preview. Explicit beta label, not a completed linguistic/browser review. English and Turkish stay established editions. The generated runtime dictionary is checked against de.json. German static research/provisioning references added. Remaining work: SVG/asset labels, remaining inline copy, linguistic and browser validation; next language French. No claim of perfect translation.

## R2.5
New OTPMission dictionary (45 structured strings) in English and Turkish, German beta and French draft. German dictionary remains synchronized with its runtime copy. French is not a full edition. Inline/asset copy and browser review remain separate quality gates.

## R2.5.1 — 2026-12-02
French draft: 777/1104 structured units, 20/24 groups. Remaining COPY (177), OTPBuild (72), PartDescriptions (30), RequirementDescriptions (48). Draft is not an interactive edition; runtime integration and linguistic/visual/accessibility review remain. Existing EN/TR and DE beta unchanged. Structural catalog audit passed. The owner's R2.5 deployment log confirms native logic checks and live publication of R2.5.

## R2.6
French: all 1,104 structured units across 24 groups, connected to the same shared runtime as German. Both are interactive betas, not linguistically or visually certified editions. French static security and provisioning pages and reciprocal hreflang links added. Browser execution remains a review requirement. New languages require full structured packs, localized inline text and reference pages before activation.

## R2.7 Spanish draft
Spanish: 296/1104 structured strings across 12/24 groups. Includes the research motivation, offline provisioning, voice validation, core narrative, themes, interface and topic records. Shape and nonempty checks against the existing French pack passed. This is a draft; Spanish is not enabled as an interactive edition. Remaining groups, English-source comparison, inline/static integration and independent language/browser review are pending.

## R2.7.1 Spanish draft expansion
Spanish: 696/1104 structured strings, 20/24 groups (+400). Added cryptographic models, engineering workbenches, threat explorer, evidence interface, candidate parts and verification requirements. Remaining: SourceDescriptions, CaseDescriptions, COPY, OTPBuild. Draft remains inactive. Shape and nonempty checks against French pack passed; full English comparison, native audit and browser/linguistic QA pending.

## R2.7.2 Spanish evidence records
Spanish: 855/1104 structured strings, 22/24 groups. Added all 64 source descriptions and 19 incident records (159 strings). Source identifiers, URLs, numeric computations and runtime untouched. Existing French pack used as translation source; shape/nonempty checks passed, English and original-source review pending. Remaining: COPY, OTPBuild. Spanish remains inactive.

## R3.2 narrative edition
The main narrative is available in English and Turkish; all 41 selectors are offered with explicit English fallback for unfinished translations. The earlier interactive research explorer and its language packs are retained separately. Structured coverage figures for that explorer are not coverage figures for the new narrative.
