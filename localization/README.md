# Website localization

The production website supports 41 language editions. Each includes the introductory narrative, shared navigation and four technical reference documents.

## Source organization

- `releases.json`: available language editions and review status.
- `<locale>.json`: narrative and educational models for languages other than English and Turkish; the base English and Turkish narrative is in `../narrative.js`.
- `<locale>/`: localized shared UI and reference documents.
- `v2/<locale>.json`: current introductory research narrative, with English as the translation reference.
- `v2/releases.json`: completion and activation status for the current narrative.
- `v2/security-diagram.json`: localized labels for the interactive security comparison.

All 41 current narrative catalogs are active. Source identifiers, mathematical notation, placeholder tokens, names, reference links and the distinction between proposed engineering and established results must be preserved.

## Build and verification

From the repository root:

```sh
node scripts/localization-audit.mjs
node scripts/package-preview.mjs "$PWD" ../otpphone-local-preview local
```

The packager validates catalog shapes and produces the language-aware website and reference pages. The browser regression workflow tests responsive layout, language selection, directionality, and theme behavior in Chromium, Firefox and WebKit. Automated checks do not substitute for independent linguistic review or hardware security validation.
