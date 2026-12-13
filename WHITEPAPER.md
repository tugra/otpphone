# otpphone: One-Time Pad Voice Communication with Physically Separated RED/BLACK Domains

**Research whitepaper v0.1 · 3 December 2026 · Tuğra Tengilimoğlu**

[Website](https://tugrateng.com/otpphone/) · [HTML whitepaper](https://tugrateng.com/otpphone/whitepaper/)

## Abstract

otpphone is independent, noncommercial research into a dedicated private voice communication device. It combines the proven mathematical property of one-time pad (OTP) encryption with a proposed physical separation of plaintext processing and network transport. This document describes the architecture, assumptions and planned verification, not a validated protocol, production device, security audit or claim of universal superiority. OTP here means one-time pad, not one-time password, SMS verification or a virtual telephone number.

## 1. Problem and scope

Network confidentiality and endpoint confidentiality are distinct. A network observer may be unable to decrypt intercepted traffic while a compromised endpoint can read plaintext. The project treats the network computer as potentially hostile and aims to reduce the trusted computing base for audio and secret keys. Initial scope is two-party voice; video is a later research target. Availability, anonymity and traffic-analysis resistance are not implied.

### Long-term research motivation

Can private human communication survive an adversary with superhuman computational and cyber capabilities? Artificial general intelligence (AGI) and artificial superintelligence (ASI) are possible future scenarios, not predictions. The question is which guarantees remain meaningful when computation is no longer a reliable limiting assumption. Orwell’s Big Brother and the panopticon are cultural metaphors for how the possibility of observation can constrain freedom.  Automated surveillance and more capable cyberattacks motivate research into independent communication. Controlled evaluations by the UK AI Security Institute document advances in AI cyber capabilities. These evaluations neither establish an ASI timeline nor predict the outcome of real attacks. Article 17 of the International Covenant on Civil and Political Rights protects privacy and correspondence against arbitrary or unlawful interference.

Computationally unbounded and physically unbounded adversaries are distinct. See [the research direction](RESEARCH-DIRECTION.md) for threat-model distinctions and research horizons.

## 2. Perfect secrecy

Let M and K be n-bit strings, K uniform and independent of M, secret and used once. C=M⊕K; M=C⊕K. For every fixed m,c there is exactly one matching k=m⊕c. Thus Pr(C=c|M=m)=2^(-n), and by Bayes Pr(M=m|C=c)=Pr(M=m) whenever defined. Equivalently, I(M;C)=0 for the fixed-length model. No encryption can leak less than zero mutual information; this is optimal payload confidentiality under these assumptions, not unconditional security of a physical product. Quantum computation cannot improve inference from ciphertext alone in this model. Message length, traffic timing, key exposure and implementation leaks lie outside the theorem.

### Communication roles

Throughout the examples, Alice and Bob are the communicating parties. Eve observes network traffic, while Mallory may also modify, inject, delay or suppress it. Carol and Dave denote additional legitimate peers, whose pairwise reserves are independent. These roles separate the secrecy question from the authenticity and availability questions: Eve should learn nothing additional about fixed-length payloads under ideal OTP assumptions; Mallory's forged-frame acceptance is bounded by the authentication design, and neither mechanism can force a hostile network to deliver a frame.

## 3. Authentication and protocol status

OTP is malleable and does not provide integrity. The proposed design requires a reviewed Wegman–Carter style construction with independent authentication material, explicit hash-family properties, key schedule and per-attempt and cumulative forgery bounds. Authenticate relevant headers and ciphertext before releasing plaintext. Sequence state, freshness and replay rejection are required. The final wire format, authentication construction, state machine and proof are not yet specified or independently reviewed. The website's affine tag modulo 17 is a teaching model only, not a production MAC. The 17 values are deliberately small. For an ideal uniformly unpredictable 128-bit tag, one blind guess succeeds with probability 1/2¹²⁸, about 2.94 × 10⁻³⁹. This is an illustrative comparison, not a selected device parameter or a general bound for the construction below.

### Independent per-frame authentication candidate

Consider a deliberately conservative research candidate with independent fresh authentication secrets for each permitted frame. Encode every authenticated frame injectively as a fixed-length vector of d field elements, including direction, peer/session identifiers, sequence, length and ciphertext; pad canonically and reject ambiguous encodings. In GF(2^t), choose independent uniform a and b for each frame, separate from its OTP. Evaluate h_a(x)=Σ(x_i·a^i), i=1,…,d, and transmit T=h_a(x)+b. Addition is XOR in this field. Each index permits one verification attempt; a rejected attempt retires its authentication material. No hash-key recycling is assumed.

Before a genuine tag is observed, guessing a fresh tag succeeds with probability 2^(-t). After observing one authentic pair, a different encoded frame and chosen tag difference impose a nonzero polynomial equation of degree at most d. It has at most d roots, so substitution succeeds with probability at most min(1,d·2^(-t)). The fresh mask makes the observed authentic tag independent of a. With Q attempts using independently allocated material, the probability of any successful forgery is bounded by min(1,Q·d·2^(-t)), for d≥1. This is an idealized classical-interface argument; it depends on independent secrets, injective encoding, persistent attempt accounting and no side-channel disclosure.

For example, t=128, d=16 and Q=10^9 give a bound below 2^(-94). This candidate consumes 32 secret bytes per frame for authentication rather than the illustrative 16-byte mask-only budget in section 6. With the same 40-byte voice payload and 50 frames/s per direction, combined secret consumption becomes 25.92 decimal MB/h, giving roughly 4,444 hours from 115.2 decimal GB usable storage. The public tag remains 16 bytes. These figures exclude provisioning and other protocol overheads. A reusable hash key could reduce storage but requires a separately reviewed composable security argument and explicit treatment of verification feedback.

This candidate defines an auditable mathematical comparison point. Field representation, exact wire layout, receiver behavior on loss, durable state, implementation, side-channel analysis and independent review remain open. If the joint actual secret distribution has statistical distance δ from the ideal independent keys in this classical model, the probability bound for an overall forgery event increases by at most δ; do not interpret this as a bound conditioned on arbitrary rare transcripts.

[Wegman & Carter (1981)](https://doi.org/10.1016/0022-0000(81)90033-7).

### Key recycling as an alternative

Key recycling is a separate research option. Portmann's 2014 composable analysis explains why acceptance and rejection feedback matters when a hash key is reused, even with fresh one-time tag masks. The independent per-frame candidate avoids this particular reuse dependency by consuming a fresh hash key as well as a mask. Before selecting a lower-consumption alternative, specify the authentication construction, feedback model, synchronization and cumulative security budget together.

[Portmann (2014), Key Recycling in Authentication](https://doi.org/10.1109/TIT.2014.2317312).

## 4. Physical architecture

RED contains microphone, wired audio output, display, controls, processor, memory and secret storage. No network radio is intended. BLACK contains network transport and a separate processor, memory and power supply; no plaintext audio or pad access is intended. Two directional optical links cross the boundary, with no shared conductive data path or ground in the target architecture. This is controlled electrical isolation with two explicitly defined optical data interfaces. The proposed boundary must survive charging, debugging, fault and enclosure states. The network domain can still inject malformed inputs, replay, delay, drop or observe frames. A parser or firmware defect can compromise RED.

### Security design principles

Saltzer and Schroeder's 1975 design principles provide useful review criteria for RED: minimize the trusted mechanism, deny operations on uncertain state, mediate each sensitive access, and grant each component only the authority it requires. The proposed optical boundary must be evaluated together with these software properties. A minimal parser, explicit frame authorization and narrowly scoped key access are design objectives. Review must include firmware, debug and recovery paths as well as the normal communication path.

[Saltzer & Schroeder (1975)](https://doi.org/10.1109/PROC.1975.9939).

## 5. Keys and lifecycle

Matching, independent directional secret pools must be provisioned securely offline. True entropy must be characterized; a short seed expanded deterministically is not an OTP. Reserve and durably record allocations before use; burn uncertain allocations after interruption and fail closed on exhaustion or suspected rollback. A restored persistent cursor can defeat ordinary crash safety, so rollback resistance needs independent verification. A journal on replaceable storage alone cannot establish freshness against restoration of every state input. Continued use under that threat model requires an independent trustworthy freshness anchor or retirement of the affected reserve. See the [qualification scenarios](REPRODUCIBILITY.md#concrete-qualification-scenarios). microSD is a candidate, not assumed tamper-resistant. Wear leveling and remnants make secure sanitization difficult. No actual pad material is published in this repository.

### Physical provisioning and future architecture

The primary research design proposes one-touch physical entropy generation within RED and in-person provisioning between two compatible devices; a separate offline station remains an alternative research setup. A single meeting provisions a finite reserve, not a lifetime guarantee. The future smartphone concept keeps Android-like apps outside the trusted RED subsystem; private communication requires independent trusted input/output and matching peer keys. A sound recording is not by itself a validated source of uniform entropy. The RED-local generator must characterize physical entropy, extraction, health tests and residual copies. See [the provisioning research note](PROVISIONING.md) for the full concept and constraints.

### Optional trusted key distribution

A separate, optional KDC provisioning model can reduce initial physical encounters without changing the mathematics of the payload cipher. Alice and Bob independently provision secret enrollment reserves with a trusted, physically isolated key authority. An illustrative transfer of fresh pairwise material K uses C_A = K XOR W_A and C_B = K XOR W_B, where W_A and W_B are independent unused uniform secret wrapping allocations, independent of K. For fixed K their ciphertext pair is uniform under the ideal model. Separate authentication, identity binding, replay protection and rollback-resistant allocation are required; the example is not a complete protocol. The KDC learns the distributed keys and is within the trusted boundary. If it retains relevant keys and sees ciphertext, payload confidentiality against the KDC does not hold. Its role is provisioning, not carrying calls; RED and BLACK retain their established separation. Transport and metadata remain separate threat surfaces.

Transferring n new random bits using n old pad bits cannot create net additional shared secrecy; a party that knows the old wrapping key and sees the transfer learns the new key. Verified erasure may reduce later exposure but cannot establish independence from the center at the original distribution. Direct in-person provisioning of independent new reserves remains available and can retire the KDC association for a peer; it cannot protect earlier traffic retroactively. No automatic computational fallback or pseudorandom expansion is introduced. See [provisioning research](PROVISIONING.md#optional-trusted-key-distribution) for assumptions, cost, FAQ and the ITU-T trusted-node relay analogy. This extension is not implemented or validated.

### From entropy to an explicit secrecy budget

For a finite classical source X and adversary side information Z, let k be a justified lower bound on conditional min-entropy (defined through average optimal guessing probability). With an independent uniform seed selecting a two-universal hash and an m-bit output, the strong leftover hash lemma gives statistical distance at most ½·2^((m−k)/2) from independent uniform output, including the public seed and Z in the comparison. Conservatively allocating 128 bits of entropy loss gives distance at most 2⁻⁶⁵ per extraction; this is an illustrative mathematical budget, not an entropy estimate for the proposed hardware. If each of N sequential extraction steps meets its bound conditioned on the relevant previous transcript and secret output history, a hybrid argument gives total distance at most the sum of the bounds. For example, one million steps at 2⁻⁶⁵ give a total below 2⁻⁴⁵. These bounds also constrain the change in any classical event probability when the ideal keys are replaced by the real keys. A separate quantum-side-information analysis and a validated seed supply are required for the broader adversary model. A deterministic generator cannot supply missing information-theoretic entropy.

[Leftover Hash Lemma, Revisited](https://www.microsoft.com/en-us/research/video/leftover-hash-lemma-revisited/).

### Quantum side information

Quantum side information changes the entropy model. Tomamichel, Schaffner, Smith and Renner (2011) extend privacy amplification by hashing to a setting where an adversary holds a quantum system correlated with the classical source. The appropriate comparison is trace distance from a uniform output independent of that system and the public seed. Conditional quantum min-entropy is needed to justify the extraction rate. The classical example above is retained as an illustration; a device-specific quantum bound must establish the source model, seed independence and sequential composition. No physical entropy measurements are available yet.

[Tomamichel et al. (2011)](https://doi.org/10.1109/TIT.2011.2158473).

## 6. Illustrative engineering budget

At 16 kbit/s encoded voice per direction and 20 ms frames, the payload is 40 bytes per frame. With illustrative 16-byte authentication tag and mask, 16-byte public header, and 8-byte additional overhead, the wire frame is 80 bytes; 56 secret bytes are consumed per direction per frame. At 50 frames/s, combined secret use is 20.16 decimal MB/h. An assumed 115200 bit/s 8N1 line uses 40,000 bit/s per direction (34.72%) and serializes a frame in 6.94 ms. With 128 decimal GB total secret storage and 10% reserve, the ideal balanced call budget is approximately 5,714 h. These calculations omit setup, retries, padding, real codec/transport costs and unusable storage. They are not measurements, latency predictions or a forgery bound.

This example assumes one fresh 16-byte secret authentication mask per frame; the public tag is not itself a secret-storage cost. Other authentication key material, provisioning overhead and any required key refresh are excluded. The 5,714-hour figure is a storage ceiling under these assumptions, not an operational lifetime or authentication guarantee.

## 7. Laboratory candidates versus final device

STM32 NUCLEO-H743ZI2 and Raspberry Pi Zero 2 W are laboratory candidates only. The NUCLEO board includes Ethernet/debug hardware; Pi Zero 2 W includes Bluetooth and a camera interface; candidate cellular modems may include GNSS. These do not satisfy the final peripheral inventory. A dedicated board requires schematic, pin, isolation, supply, firmware and mechanical qualification. The earlier 185 × 95 × 58 mm enclosure and 450–650 g mass are design targets only. Independent power, RAM-bank/DMA placement and actual codec costs require measurements.

## 8. Threat model and limitations

Assume a passive or active network adversary, possibly in control of BLACK. RED is a trusted domain assumption, not an established fact. Residual risks include key disclosure, malicious provisioning, compromised RED firmware, optical parser bugs, physical access, supply-chain compromise, side channels, acoustic and electromagnetic leakage, traffic metadata, denial of service and coercion. OTP does not provide post-compromise recovery by itself; disclosure of future unused pads can expose future traffic. Forward secrecy for earlier messages depends on deletion of used key material and absence of retained copies. No anonymity or immunity to targeted attacks is claimed.

## 9. Relationship to existing systems

Signal, SimpleX, Session, Threema, Element, Briar and Delta Chat offer practical encrypted communication; Qubes OS provides compartmentalization. Their threat models and assurance evidence differ. otpphone investigates information-theoretic payload confidentiality combined with a dedicated physical trust boundary. A messaging app in the same fully compromised execution environment cannot by itself guarantee that plaintext remains private. Hardware-backed secure execution may also reduce exposure and must be considered in a fair comparison. The proposed device cannot be declared more secure overall without an implementation, explicit common threat model, reproducible tests and independent audit. Established audited tools remain appropriate for real sensitive communications today. GrapheneOS hardens Android through exploit mitigations, application isolation and hardware-backed protections on supported devices. These mechanisms reduce the risk of compromise, but do not guarantee plaintext confidentiality in a fully compromised execution environment. otpphone instead investigates a separate physical trust boundary combined with ideal OTP confidentiality.

Ideal OTP confidentiality is independent of computational power; physical isolation aims to reduce trust in the network domain. Under the stated assumptions this may offer stronger content confidentiality, but overall device security requires independent experimental validation.

## 10. Verification plan

All 13 verification requirements remain proposed, not passed: HW-01–05 (hardware), CR-01–03 (cryptography), SW-01–03 (software) and OP-01–02 (operations). The six physical verification gates also cover the entropy module (ENT-01) and pairing interface (PAIR-01). Required evidence includes peripheral and schematic inventory, isolation measurements across power states, entropy characterization, protocol review and test vectors, malformed-input and replay testing, interruption and rollback tests, and measured audio/resource budgets. Preserve raw test data, equipment and firmware revisions, predeclared acceptance criteria, uncertainty and failures. Website arithmetic and simulated DOM checks are not device security tests. See the [reproducibility plan](REPRODUCIBILITY.md) for evidence and rejection criteria.

## 11. Research and publication status

Mathematical foundations are established literature. Hardware and protocol are research proposals. The public repository contains the website source, interactive educational models, candidate hardware records, source library and verification register. It does not contain independently audited device firmware or a finished hardware design. Reproducible criticism is welcome. Public documentation uses English; translated website content is clearly scoped. No software or hardware license has yet been selected.

## Public technical register

See [technical register](TECHNICAL-REGISTER.md) for the individual verification records, candidate parts, interfaces, documented cases and source library. [HTML edition](https://tugrateng.com/otpphone/technical-register/).

## References

- [Shannon (1949), Communication Theory of Secrecy Systems](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x)
- [Wegman and Carter (1981), New Hash Functions and Their Use in Authentication and Set Equality](https://doi.org/10.1016/0022-0000(81)90033-7)
- [RFC 4949, Internet Security Glossary](https://datatracker.ietf.org/doc/html/rfc4949)
- [NIST SP 800-90B, Entropy Sources](https://csrc.nist.gov/pubs/sp/800/90/b/final)
- [RFC 6716, Opus Codec](https://www.rfc-editor.org/rfc/rfc6716)
- [SimpleX security documentation](https://simplex.chat/security/)
- [Three Lessons From Threema: Analysis of a Secure Messenger](https://www.usenix.org/conference/usenixsecurity23/presentation/paterson)
- [Threema · Security of Ibex](https://threema.com/en/blog/security-proof-ibex)
- [Threema · Cryptography Whitepaper](https://threema.com/assets/documents/threema-cryptography-whitepaper.pdf)
- [Matrix · End-to-End Encryption implementation guide](https://matrix.org/docs/matrix-concepts/end-to-end-encryption/)
- [Practically-exploitable Cryptographic Vulnerabilities in Matrix](https://kclpure.kcl.ac.uk/portal/en/publications/practically-exploitable-cryptographic-vulnerabilities-in-matrix/)
- [Briar · How it works and threat model](https://briarproject.org/how-it-works/)
- [OTF · Briar Security Audit](https://www.opentech.fund/security-safety-audits/briar-security-audit/)
- [Delta Chat · Technical FAQ](https://delta.chat/en/help)
- [SecureJoin · Protecting chat messaging against network adversaries](https://securejoin.delta.chat/en/latest/index.html)
- [Cryptographic Analysis of Delta Chat](https://www.usenix.org/conference/usenixsecurity24/presentation/song-yuanming)
- [Qubes security design goals](https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html)
- [GrapheneOS · Features overview](https://grapheneos.org/features)
- [GrapheneOS · Frequently asked questions](https://grapheneos.org/faq)


## Integrated physical entropy generation

The primary design goal is one-touch offline key generation using a physical entropy module integrated into RED. Avalanche noise and quantum sources are candidates; an external station remains a research alternative only. Raw samples undergo health tests, sufficient secret min-entropy must be justified, and suitable extraction produces a bounded amount of material written to RED microSD. On source or storage failure, new reserves are not approved; no deterministic key expansion or automatic computational-cryptography fallback is allowed.

Ideal OTP requires independent, secret, uniform, single-use keys. Under suitable independent uniform seed and source assumptions, extraction using a universal hash family can bound statistical distance from ideal uniformity (leftover hash lemma). This bound need not be zero; composition across total production and adversarial side information must be considered. Health tests alone do not prove entropy or perfect secrecy. The source model, extractor, seed supply, output rate and overall security bound await independent validation.

References: [NIST SP 800-90B](https://csrc.nist.gov/pubs/sp/800/90/b/final), [Leftover Hash Lemma, Revisited](https://www.microsoft.com/en-us/research/video/leftover-hash-lemma-revisited/).


## Emergency protection requirement

Emergency protection requirement: a guarded physical control should stop communication, suspend local reserves and aim to make local secret material unrecoverable. Candidate methods, including physical destruction of microSD media, require independent validation accounting for memory and other storage copies, unintended activation, battery and user safety. Sanitization must be assessed through data-recovery testing. Peer copies are managed separately. Reference: [NIST SP 800-88 Rev. 2](https://csrc.nist.gov/pubs/sp/800/88/r2/final).
