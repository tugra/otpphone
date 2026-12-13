# Research contribution guide

This repository contains the public research website, mathematical teaching models and technical documentation for otpphone.

## Scientific standards

- Distinguish established mathematical results, engineering hypotheses, simulations and measured evidence.
- Preserve the assumptions of ideal one-time pad secrecy and the separate requirements for authentication, entropy, endpoint containment and physical verification.
- Cite original publications, standards and documented incidents. Distinguish incident dates from publication dates and avoid unsupported claims.
- Use synthetic examples only. Never include actual secret material, credentials, personal records or private communications.
- Use conventional cryptographic participant names: Alice and Bob for communicating parties, Eve for passive observation, Mallory for active attacks, and Carol and Dave for additional peers.

## Website and verification

The current production narrative is available in 41 languages. Maintain semantic and structural parity, accessibility, and responsive layout. Use the existing package generator and run:

```sh
node tests/verify.mjs
node tests/verify-narrative.mjs
node scripts/localization-audit.mjs
node scripts/generate-register.mjs --check
```

The browser workflow verifies packaged editions in Chromium, Firefox and WebKit. Automated checks do not replace independent linguistic, protocol or physical hardware review.

Technical feedback and reproducible corrections are welcome. No software or hardware redistribution license has been selected. See [README.md](README.md) for scope and [REPRODUCIBILITY.md](REPRODUCIBILITY.md) for the physical verification plan.
