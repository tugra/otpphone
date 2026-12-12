# Narrative V2 release checkpoint — 2026-12-12

Owner approved the final Turkish design from private branch redesign/narrative-v2-tr, then explicitly requested full production integration and all 41 locale editions. Do not change the approved visual direction unnecessarily. Do not deploy until all release gates pass and the owner receives the existing manual deployment command.

Canonical public base: d424550c113c91a7ffc74786be6f469ea08039ba. All work is isolated on redesign/narrative-v2-release. Private preview remains untouched. No private notes, CV, deployment scripts or historical repository data transferred.

## Current milestone
- V2 shared CSS, geometry with original public RTL SVG anchoring, locale-aware renderer and lesson runtime staged.
- Existing 41-locale dictionary, technical reference data, original mathematical tools and documentation remain unchanged.
- localization/v2/{en,tr}.json: 203 new/changed units in 12 groups; explicit placeholders. Reuse x.otp, x.learning, x.library, x.visual, x.nav and shared UI translations for unchanged labels. The V2 release manifest lists en, tr, de, fr, es (5/41).
- Production packaging rejects incomplete V2 language coverage; review packaging can render the five admitted V2 locales and the existing V1 for remaining locales. No production candidate yet.
- App renders original chapters and binds original tools, then V2 mounts; the engineering view retains all original technical chapters and their bound tools; dialog retained. Query views use canonical root, no preview paths.
- Focused mock DOM lesson tests passed 90 checks (EN/TR, all 41 alphabets, cipher, key exposure, XOR). Shape/token checks and deliberate incomplete-production rejection passed. JavaScript syntax checked. Real browser, complete source/packaging suite and all reference routes not yet checked.
- Current news source URLs are transferred from approved preview; independently reverify publication dates, primary-source wording and URLs before release, correct both source catalogs and all affected translations if needed.

## Next
1. Translate only localization/v2/en.json units into remaining 36 locale files, in batches, preserving keys, placeholders, numbers and scientific terminology. Validate every file before adding code to completion manifest; never claim independent human review.
2. Check every catalog key is used or intentionally shared, repair any semantic discrepancy; validate all 41 alphabets, locale persistence, browser language aliases, RTL and no unintended Turkish/English leakage. Keep existing reference content byte-identical.
3. Update actual browser test expectations for new seven-section order and engineering view; do not weaken previous math/source/reference checks. Test first paint, no-JS/failure fallback, theme, deep links, footer/header, all 164 reference routes, viewport overflow and assembled/exploded geometry. Verify private deploy wrapper readback manifest includes new runtime assets. Run exact-head CI in Chromium, Firefox and WebKit, inspect real screenshots, fix demonstrated failures.
4. Review coverage against archived 52-post research thread and latest sources; no technical content deletion. Verify canonical main and expected lease before promotion. Only then fast-forward approved public candidate and give owner manual deploy command. No automatic deployment.

This checkpoint is a technical staging note, not a claim of release readiness.

## Translation batch 1 — 2026-12-12
German, French and Spanish (609 new translated units) committed; existing dictionaries retained. Exact readback passed V2 catalog shape/token checks and 146 focused mock-DOM/runtime checks across all three languages, including all 41 alphabets, ciphertext, key reveal/hide, XOR and incomplete-production rejection. Five locales admitted (1,015/8,323 total units); 36 outstanding. No native human review or real-browser validation. Next batch: it, pt, nl, then pl, ru, uk. Source/news verification remains open; the translated news copy is not newly independently fact-checked.

## Owner-authorized phased rollout — 2026-12-12
Owner now wants English and Turkish V2 published first if release checks pass; the remaining locales must stay accessible as their current V1 editions. The phase manifest explicitly separates completed (en,tr,de,fr,es) from active (en,tr). Production catalog returns only active; review returns completed. All 41 base locale editions remain in releaseCodes. Verified exact 5-catalog schema/token validation and 2 production / 5 review / 39 legacy locale separation in memory. Commits a2c909fc7a69125ef93d25b5bc2e84185bc0953c and c8f97916d1d0469ade78dafecc86bb7d65d29045. Do not promote DE/FR/ES automatically. No main merge or deployment performed. No branch CI found at preceding head b2eb523de49dbab0d0098942ea0b63498806b1b5. Next: prioritize exact-head production and review package, source tests, genuine browser validation of EN/TR V2 and V1 fallback, source link verification, legacy anchors and manual deploy readback. Once passes, promote reviewed phase to main and provide manual wrapper command; then finish remaining 36 translation packs separately. Do not claim full 41-language V2 until all independently validated packs activated.
