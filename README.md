<p align="center">
  <a href="https://tugrateng.com/otpphone/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/brand/otpphone-lockup-dark.svg">
      <img src="assets/brand/otpphone-lockup-light.svg" width="360" alt="otpphone">
    </picture>
  </a>
</p>

<h1 align="center">Privacy should not depend on an adversary's power.</h1>

<p align="center">Independent, noncommercial research into one-time pads and physically separated communication hardware.</p>

<p align="center">
  <a href="https://tugrateng.com/otpphone/"><strong>Explore the research</strong></a> ·
  <a href="WHITEPAPER.md">Whitepaper</a> ·
  <a href="REPRODUCIBILITY.md">Verification plan</a> ·
  <a href="https://github.com/tugra/otpphone/actions/workflows/verify-website.yml">Website tests</a>
</p>

<p align="center">
  <a href="https://tugrateng.com/otpphone/#device"><img src="assets/readme-device.svg" width="720" alt="Exploded concept of the touchscreen, RED board, optical boundary and BLACK board"></a>
</p>

<p align="center"><sub>Exploded view of the proposed enclosure and hardware architecture. Illustration, not a prototype or manufacturing drawing.</sub></p>

> [!IMPORTANT]
> **Research and design stage.** There is no validated physical device, production firmware or independent security audit. Do not rely on this project to protect sensitive communications.

## The research question

**Can private human communication survive an adversary with superhuman computational and cyber capabilities?**

End-to-end encryption protects data in transit, but a compromised endpoint may expose the message before encryption or after decryption. otpphone investigates a narrow, dedicated communication device with two different security boundaries: an information-theoretic cryptographic model and physically separated plaintext and network processing.

Advanced AI motivates the study of confidentiality under unrestricted adversary computation.

## How the proposed system works

| RED · trusted sensitive domain | BLACK · untrusted network domain |
| :--- | :--- |
| Touchscreen, wired audio and plaintext processing | Network connectivity and opaque frame transport |
| Physical entropy acquisition and local key storage | No intended direct access to plaintext or secret pads |
| OTP encryption and information-theoretic authentication research | Separate processor, memory and power supply |
| Offline physical pairing with compatible peers | Two directional optical data paths to/from RED |

RED and BLACK have independent electrical domains in the proposed design. The optical interfaces carry data and therefore remain attack surfaces; they do not constitute a strict air gap. Isolation, the RED parser, firmware, power, side channels and supply chain all require verification.

### The cryptographic model

For an equal-length message and pad:

```text
C = M XOR K
M = C XOR K
```

Under Shannon's perfect-secrecy model, a uniform, independent, secret, sufficient-length and never-reused pad reveals no additional information about the fixed-length message through its ciphertext:

**P(M = m | C = c) = P(M = m)** whenever the conditional probability is defined.

OTP does not authenticate messages. The proposed design investigates Wegman–Carter authentication with separate material, explicit forgery bounds and replay protection. The whitepaper develops an independent per-frame authentication candidate with an explicit idealized forgery budget. Selecting a production construction, specifying its wire format and independently reviewing the implementation remain open.

### Key lifecycle

1. Generate secret material offline from a characterized RED-local physical entropy source.
2. Prepare independent directional reserves and separate authentication material.
3. Meet a compatible peer and transfer matching material through a dedicated RED-only physical interface.
4. Reserve material before use, prevent reuse after interruption or rollback, and replenish when the finite reserve is exhausted.

No deterministic expansion can create additional OTP entropy. The physical source, extraction assumptions, net rate, provisioning and durable state require separate validation.

### Optional trusted key distribution

Direct pairing remains the primary design. A future optional key distribution center could provision remote peers after separate physical enrollment, without carrying their calls or messages. The center knows the distributed material and must be trusted at provisioning; users may choose independent direct pairing instead. Finite reserves, authentication, endpoint containment and no computational fallback remain mandatory research constraints. See the [proposal and FAQ](PROVISIONING.md#optional-trusted-key-distribution). No KDC protocol has been implemented or validated.

## Research library

| Document | Scope |
| :--- | :--- |
| **[Scientific whitepaper](WHITEPAPER.md)** · [Web](https://tugrateng.com/otpphone/whitepaper/) | Mathematical assumptions, threat model, architecture and engineering budgets |
| **[Security model](https://tugrateng.com/otpphone/research/en/)** · [Research direction](RESEARCH-DIRECTION.md) | Adversary scenarios, trusted boundary, remaining exposure and long-term objectives |
| **[Offline provisioning](PROVISIONING.md)** · [Web](https://tugrateng.com/otpphone/provisioning/en/) | Entropy, physical pairing, finite reserves and future smartphone research |
| **[Technical register](TECHNICAL-REGISTER.md)** · [Web](https://tugrateng.com/otpphone/technical-register/) | 176 records: 13 requirements, 17 hardware entries, 10 interfaces, 19 incidents and 117 sources |
| **[Reproducibility plan](REPRODUCIBILITY.md)** · [Web](https://tugrateng.com/otpphone/research/en/#verification-plan) | Evidence and rejection criteria for six physical verification gates |

The website opens with a seven-part research narrative, an interactive assembled/exploded device illustration, a panopticon diagram and a comparison of computational security with information-theoretic secrecy. Its educational OTP experiments and separate engineering view cover paper-and-pencil OTP, binary XOR, authentication, entropy, directional key reserves and capacity models for seven communication types. A historical QR-based concept and a source timeline are also available. Voice is the first proposed prototype scope; other media are research extensions.

## Research status

| Area | Evidence available |
| :--- | :--- |
| Perfect secrecy | Established mathematical theorem under its assumptions |
| Educational models and website | Source and automated regression tests |
| Architecture, components and budgets | Conceptual design and illustrative calculations |
| Physical entropy, authentication, pairing and reserve consumption | Requirements and validation plan |
| Integrated hardware and firmware | Not validated |
| Independent security review | Not completed |

All six physical verification gates remain open. Website tests do not qualify hardware. The design makes no guarantee of anonymity, availability, metadata protection or resistance to compromised RED, physical access, coercion or implementation defects.

## Run the research website

Requires Node.js and Python 3. No production credentials or real secret material are needed.

```sh
git clone https://github.com/tugra/otpphone.git
cd otpphone
node tests/verify.mjs
node tests/verify-narrative.mjs
node scripts/localization-audit.mjs
node scripts/generate-register.mjs --check
node scripts/package-preview.mjs "$PWD" ../otpphone-local-preview local
python3 -m http.server 8080 --bind 127.0.0.1 --directory ../otpphone-local-preview
```

Open [localhost:8080](http://localhost:8080/). The [GitHub Actions workflow](.github/workflows/verify-website.yml) also checks the packaged runtime in Chromium, Firefox and WebKit, without deployment.

The production package activates the current narrative in all 41 language editions and includes four localized reference documents per language (164 reference routes). The source checkout must be packaged to inject the complete locale catalogs; serving the raw checkout alone is not equivalent to the production website. Automated tests check the website and packaged references; they do not establish hardware security or independent human translation quality. See [changelog](CHANGELOG.md) for development history.

## Visual identity

[Brand assets and usage guide](assets/brand/README.md) · [Primary SVG icon](assets/brand/otpphone-icon.svg)

## Foundations and contribution

- Claude E. Shannon, *Communication Theory of Secrecy Systems* (1949), [DOI](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x).
- Mark N. Wegman and J. Lawrence Carter, *New Hash Functions and Their Use in Authentication and Set Equality* (1981), [DOI](https://doi.org/10.1016/0022-0000(81)90033-7).
- Additional primary literature, standards, hardware documentation and documented incidents are indexed in the [technical register](TECHNICAL-REGISTER.md).

Critical technical feedback, reproducible evidence and corrections are welcome. See the [research contribution guide](AGENTS.md). Distinguish mathematical results, design hypotheses and measured evidence. Use synthetic fixtures; never include real keys or private communications in public issues. A software or hardware redistribution license has not yet been selected.

**Suggested citation:** Tengilimoğlu, Tuğra. *otpphone: One-time pad voice communication and physically separated endpoints*. Independent research, 2026. https://tugrateng.com/otpphone/research/en/

<p align="center"><a href="https://tugrateng.com/otpphone/">tugrateng.com/otpphone</a></p>
