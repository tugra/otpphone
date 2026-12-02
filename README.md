<div align="center">

# otpphone

**Privacy. Proven by math.**

Independent, noncommercial research into private voice communication.

[Research website](https://tugrateng.com/otpphone/) · [Research status](#research-status) · [Türkçe](#türkçe)

</div>

> **Research concept, not a secure product.** No operational hardware, production firmware, independent security audit or certification is claimed. Do not rely on this project to protect sensitive communications.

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
- Further literature and documented endpoint-compromise cases are indexed on the [research website](https://tugrateng.com/otpphone/#source-library).

## Contributions

Critical technical feedback, reproducible evidence and corrections are welcome. Please distinguish mathematical results, design hypotheses and measured results. Do not include secret material, private communications or personal data in public issues.

This repository currently publishes the project overview and research direction, not a working firmware distribution. A software or hardware license has not yet been selected.

## Türkçe

otpphone, mahrem sesli iletişim için tek kullanımlık anahtar (OTP) kriptografisini ve fiziksel olarak ayrılmış donanım mimarisini inceleyen bağımsız, ticari olmayan bir araştırma projesidir.

OTP, anahtarın gerçekten rastgele, mesajdan bağımsız, mesajla aynı uzunlukta, gizli ve yalnızca bir kez kullanılması koşuluyla mükemmel gizlilik sağlar. Bu matematiksel sonuç cihazın tamamının güvenli olduğunu kanıtlamaz. Önerilen RED / BLACK mimarisi açık ses ve gizli anahtarları ağ bağlantısından ayırmayı hedefler; optik sınır, doğrulama, anahtar yönetimi, yan kanallar ve uygulama güvenliği henüz fiziksel prototip üzerinde doğrulanmamıştır.

**[Araştırma sitesini keşfet](https://tugrateng.com/otpphone/)**

