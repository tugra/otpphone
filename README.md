<div align="center">

# otpphone

**Privacy. Proven by math.**

Independent, noncommercial research into private voice communication.

[Research website](https://tugrateng.com/otpphone/) · [Technical reference](https://tugrateng.com/otpphone/research/en/) · [Research status](#research-status)

</div>

> **Research concept, not a secure product.** No operational hardware, production firmware, independent security audit or certification is claimed. Do not rely on this project to protect sensitive communications.

## Research whitepaper and source

**[Read the full research whitepaper v0.1](WHITEPAPER.md)** · [Web edition](https://tugrateng.com/otpphone/whitepaper/) · [Technical reference](https://tugrateng.com/otpphone/research/en/)

The whitepaper specifies the mathematical assumptions, trust model, candidate architecture, illustrative engineering budgets and verification gaps. It is a research whitepaper, not a finalized protocol specification or audit report. OTP means **one-time pad**, not one-time password or an SMS verification service.

[Technical register](TECHNICAL-REGISTER.md) · [Readable web edition](https://tugrateng.com/otpphone/technical-register/): 13 proposed verification requirements, 17 candidate hardware records, 10 interfaces, 19 incident records and 66 source descriptions.

## Offline pairing and future smartphone vision

[Provisioning and smartphone architecture](PROVISIONING.md) · [Web reference](https://tugrateng.com/otpphone/provisioning/en/)

The primary research design proposes one-touch physical entropy generation within RED and in-person provisioning between two compatible devices; a separate offline station remains an alternative research setup. A single meeting provisions a finite reserve, not a lifetime guarantee. The future smartphone concept keeps Android-like apps outside the trusted RED subsystem; private communication requires independent trusted input/output and matching peer keys. This is a proposed extension, not current device functionality.

## Research direction

**Can private human communication survive an adversary with superhuman computational and cyber capabilities?**

[Research direction and threat model](RESEARCH-DIRECTION.md). The investigation treats advanced AI as a possible capability scenario, not a forecast. Conditional perfect secrecy does not rely on computational hardness; it does not protect a compromised trusted endpoint. Dedicated devices, practical hardware and interoperable communication form three evidence-gated research horizons.

## Why otpphone?

Modern encrypted messaging is valuable, but an encrypted channel alone cannot protect plaintext on a compromised endpoint. otpphone investigates whether a deliberately narrow, physically separated communication architecture can reduce this exposure while using a cryptographic model that does not depend on computational hardness for payload confidentiality.

This is an investigation, not a claim that existing secure messaging tools are broken.

## The mathematical principle

A one-time pad (OTP) encrypts an equal-length message and key using XOR:

```text
C = M XOR K
M = C XOR K
```

If the secret key is uniformly random, independent of the message, as long as the message, shared securely and never reused, the ciphertext reveals no additional information about the plaintext under the perfect-secrecy model. This mathematical property does not establish the security of a complete device.

OTP alone does not authenticate messages. The research also considers information-theoretic authentication, including Wegman–Carter constructions, with explicit key separation and a quantified failure bound. The final construction and implementation remain open for review.

## What makes this a distinct security model?

| Property | Conventional network encryption | otpphone research objective |
| --- | --- | --- |
| Payload confidentiality | Strong practical security under computational assumptions | Shannon perfect secrecy, conditional on correctly used OTP |
| Plaintext processing | Depends on the endpoint's trusted execution environment | Separate RED hardware domain, intended to stay outside the network computer |
| Network compromise | E2EE can protect intercepted traffic; endpoint compromise is a distinct problem | BLACK treated as untrusted; authenticated frames are the intended boundary |
| Authentication | Established protocol constructions | Information-theoretic authentication research with explicit forgery bounds |
| Engineering assurance | Varies by implementation and independent audit | Conceptual design, verification pending |

A correctly used OTP reaches the mathematical limit for payload confidentiality: zero additional information about the message under the perfect-secrecy model. No cipher can improve on that precise property. This does **not** establish unconditional security of a real device. Hardware separation introduces a different trust boundary, not immunity to compromised firmware, malformed optical input, side channels or physical access. Signal, SimpleX and Qubes OS are not interchangeable products, and their actual security must be evaluated against their own threat models.

For a detailed, directly readable account, see the [technical reference](https://tugrateng.com/otpphone/research/en/).

## Proposed architecture

```mermaid
flowchart LR
  subgraph R["RED · sensitive domain"]
    A["Microphone / headphones"]
    B["Audio processing"]
    C["Cryptographic processing"]
    A --- B --- C
  end
  subgraph K["BLACK · network domain"]
    D["Opaque frame transport"]
    E["Network interface"]
    D --- E
  end
  C -->|"Optical outbound"| D
  D -->|"Optical inbound"| C
  E --- F["Untrusted network"]
```

RED would contain plaintext audio, cryptographic operations and secret material. BLACK would handle opaque transport and network connectivity without direct access to plaintext or pads. The proposed boundary uses two directional optical paths and independent power domains.

The physical boundary, parser, power supplies, provisioning, update path and remaining side channels must all be independently evaluated. Physical separation alone is not proof of endpoint security.

## Research status

| Area | Status |
| --- | --- |
| Mathematical model and educational demonstrations | Documented |
| Threat model and RED / BLACK separation | Conceptual |
| Hardware selection and assembly plan | Candidate components; qualification pending |
| Voice, storage, power and memory budgets | Illustrative calculations |
| Key generation, provisioning and rollback-safe consumption | Open research and validation |
| Integrated hardware, firmware and independent review | Not yet validated |

The main website contains the fuller threat model, interactive mathematical exercises, conceptual hardware illustrations, engineering workbenches, primary-source evidence and references.

**[Explore the research at tugrateng.com/otpphone](https://tugrateng.com/otpphone/)**

## Limitations and responsible use

Perfect secrecy requires strict assumptions. It does not establish authenticity, availability, anonymity, resistance to traffic analysis, protection against physical compromise or freedom from implementation defects. Key distribution and reliable non-reuse are major engineering challenges. The published material is not a recommendation to replace established, audited communication tools.

## Foundations

- Claude E. Shannon, *Communication Theory of Secrecy Systems* (1949), [DOI](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x).
- Mark N. Wegman and J. Lawrence Carter, *New Hash Functions and Their Use in Authentication and Set Equality* (1981), [DOI](https://doi.org/10.1016/0022-0000(81)90033-7).
- Further literature and documented endpoint-compromise cases are indexed in the [technical register](https://tugrateng.com/otpphone/technical-register/). The [reproducibility plan](REPRODUCIBILITY.md) maps proposed requirements to required physical test evidence.

## Cite and evaluate

- [Security model, assumptions and research status](https://tugrateng.com/otpphone/research/en/) (static HTML; no JavaScript required)
- [Interactive research](https://tugrateng.com/otpphone/)
- [Plain-text research index](https://tugrateng.com/otpphone/llms.txt)

Suggested citation: Tengilimoğlu, Tuğra. *otpphone: One-time pad voice communication and physically separated endpoints*. Independent research, 2026. https://tugrateng.com/otpphone/research/en/

Please cite the primary scientific literature for mathematical results and this project for its own design proposals. Distinguish intended properties from measured results.

## Contributions

Critical technical feedback, reproducible evidence and corrections are welcome. Please distinguish mathematical results, design hypotheses and measured results. Do not include secret material, private communications or personal data in public issues.

This repository is the canonical public source for the research website, educational models, technical documentation and localization drafts. It does not contain working production device firmware. A software or hardware license has not yet been selected.

## Run the website locally

```sh
node tests/verify.mjs
node tests/verify-narrative.mjs
node scripts/localization-audit.mjs
node scripts/generate-register.mjs --check
python3 -m http.server 8080
```

Open http://localhost:8080/. The site requires no production credentials, network APIs or actual pad material. Website code is publicly inspectable; a redistribution license has not been selected. Public main is the source of truth. 

## Localization status (R2.4)
English and Turkish are the established interactive editions. German is an explicitly labeled interactive beta, with all 1,059 structured translation units populated; remaining inline and diagram copy and browser/linguistic review are pending. Nine other languages currently have translated overviews. The target is 41 full editions, not machine-translated fallback pages.

## Localization update (R2.6)
French and German are interactive betas with all structured translation groups populated. English and Turkish remain established editions. Browser, diagram, inline and linguistic review remain separate quality gates.

## R3.2 research edition

The main page presents a sequential English/Turkish introduction with paper-and-pencil OTP, XOR, a one-use authentication example, entropy, pairwise provisioning, multimedia capacity and battery estimates. All 41 language choices are available; unfinished narrative languages explicitly fall back to English. The earlier source edition retains the previous interactive engineering studies and language editions. These are educational models, not validated hardware or production communication software.

## R3.3 design update

The main narrative detects browser language when no explicit preference is set. The centered editorial layout restores the interactive layered assembly study and subtle viewport motion. The scientific paper and 125-record register now also have Turkish web editions; technical identifiers and original publication titles retain their original form.

## R3.4 layout and reference navigation

Main chapters, instruments and reference pages share a common content rail. The original red wordmark, shared language and theme preferences, and research footer are restored. The technical register supports category filtering and text search without removing its source records. The historical source edition is retained for reference, not linked from the deployed site.

## R3.7

The current narrative uses a touch-first layered device illustration, optional detailed experiments and a paginated technical register. The earlier source edition remains available in repository history; its former website URL leads to the current research navigation.

## Website verification

The GitHub Actions verification workflow tests the public runtime package locally on a runner, without publishing or using deployment secrets. It runs mathematical/source checks and Chromium, Firefox and WebKit browser checks for English and Turkish, both themes and multiple viewport sizes. Screenshots are retained as test evidence. Browser engine checks do not substitute for testing physical devices, independent accessibility/linguistic review or hardware security validation.
