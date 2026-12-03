# Offline provisioning and future smartphone architecture

Research proposal, not a validated device or operational security procedure.

## Meet in person. Establish trust offline.

Two compatible devices and a finite shared secret reserve. The initial design deliberately exchanges online convenience for a physically controlled key-provisioning ceremony.

### Offline generation

The proposed RED-integrated physical entropy module automatically collects raw samples, applies health checks and suitable extraction, and writes bounded output to local microSD. A dedicated disconnected station remains an alternative for research. An ordinary sound recording or a pseudorandom expansion is not sufficient evidence of uniform independent pad bits.

### Prepare matching media

Allocate pair-specific independent directional pads and separate authentication material from the local generated reserve. Matching copies are transferred through the dedicated RED-only physical interface; avoid unintended copies.

### Meet and provision

The two people meet, establish each other's identity and install their matching material directly into their RED domains. No online exchange of the secret pads. Each pair needs its own reserve.

### Communicate and replenish

The devices use each reserved secret bit once. When the reserve is exhausted, communication stops until fresh material is provisioned securely. One meeting is enough only for the lifetime of its finite reserve.

## An everyday smartphone. A separate private phone inside.

Imagine a future device with an ordinary Android-like environment for browsing, maps and apps, alongside a genuinely separate private communication subsystem. This is an extension of the research vision, not the present prototype.

### Everyday mode

Ordinary applications use the network domain. Their data and calls have the security properties of that environment, not OTP perfect secrecy.

### Private mode

A trusted RED interface would show only locally provisioned compatible peers. Private voice, messages, images, video and files would use independent, single-use secret material at both endpoints.

Independent trusted input, output, audio and storage are essential. A normal Android app cannot safely display decrypted private content through a compromised Android system. Secure mode requires RED-owned or independently isolated interfaces; a shared screen or camera cannot simply be assumed safe.

The design cannot create unlimited secret capacity, guarantee anonymity, or protect a compromised RED domain. Physical key handling, entropy, parser safety, authentication, electrical isolation and side channels must be verified. No hardware has yet passed these checks.

## Additional research constraints

- An isolated Raspberry Pi-class station is an alternative research platform, not an entropy source by itself. Remove or physically exclude network interfaces and verify the configuration. Physical noise sources require a justified min-entropy model, conditioning and continuous health tests. Sound can be correlated, externally influenced or predictable; never assume recorded bytes are uniform random bits. See [NIST SP 800-90B](https://csrc.nist.gov/pubs/sp/800/90/b/final).
- Pairwise matching keys are finite. Adding peers increases provisioning/storage demand. A future contact list identifies locally provisioned peer associations, not everyone on the internet with compatible hardware.
- A full smartphone must preserve separate trusted I/O even if its ordinary OS is completely compromised. A secure-mode indicator must not be spoofable by BLACK. A shared screen, touch controller, microphone, camera, charger or debug path is an unresolved boundary design question.
- Voice and media bitrate determine pad consumption. Higher-rate video and file transfer consume more secret material; there is no computational expansion shortcut that preserves perfect secrecy.

[Whitepaper](WHITEPAPER.md) · [Website](https://tugrateng.com/otpphone/) · [Static reference](https://tugrateng.com/otpphone/provisioning/en/)


## Integrated physical entropy generation

The primary design goal is one-touch offline key generation using a physical entropy module integrated into RED. Avalanche noise and quantum sources are candidates; an external station remains a research alternative only. Raw samples undergo health tests, sufficient secret min-entropy must be justified, and suitable extraction produces a bounded amount of material written to RED microSD. On source or storage failure, new reserves are not approved; no deterministic key expansion or automatic computational-cryptography fallback is allowed.

Ideal OTP requires independent, secret, uniform, single-use keys. Under suitable independent uniform seed and source assumptions, extraction using a universal hash family can bound statistical distance from ideal uniformity (leftover hash lemma). This bound need not be zero; composition across total production and adversarial side information must be considered. Health tests alone do not prove entropy or perfect secrecy. The source model, extractor, seed supply, output rate and overall security bound await independent validation.

References: [NIST SP 800-90B](https://csrc.nist.gov/pubs/sp/800/90/b/final), [Leftover Hash Lemma, Revisited](https://www.microsoft.com/en-us/research/video/leftover-hash-lemma-revisited/).


## Emergency protection requirement

Emergency protection requirement: a guarded physical control should stop communication, suspend local reserves and aim to make local secret material unrecoverable. Candidate methods, including physical destruction of microSD media, require independent validation accounting for memory and other storage copies, unintended activation, battery and user safety. Sanitization must be assessed through data-recovery testing. Peer copies are managed separately. Reference: [NIST SP 800-88 Rev. 2](https://csrc.nist.gov/pubs/sp/800/88/r2/final).


## Statistical secrecy budget

For a finite classical source X and adversary side information Z, let k be a justified lower bound on conditional min-entropy (defined through average optimal guessing probability). With an independent uniform seed selecting a two-universal hash and an m-bit output, the strong leftover hash lemma gives statistical distance at most ½·2^((m−k)/2) from independent uniform output, including the public seed and Z in the comparison. Conservatively allocating 128 bits of entropy loss gives distance at most 2⁻⁶⁵ per extraction; this is an illustrative mathematical budget, not an entropy estimate for the proposed hardware. If each of N sequential extraction steps meets its bound conditioned on the relevant previous transcript and secret output history, a hybrid argument gives total distance at most the sum of the bounds. For example, one million steps at 2⁻⁶⁵ give a total below 2⁻⁴⁵. These bounds also constrain the change in any classical event probability when the ideal keys are replaced by the real keys. A separate quantum-side-information analysis and a validated seed supply are required for the broader adversary model. A deterministic generator cannot supply missing information-theoretic entropy.

See the [whitepaper](WHITEPAPER.md#from-entropy-to-an-explicit-secrecy-budget) and [Leftover Hash Lemma, Revisited](https://www.microsoft.com/en-us/research/video/leftover-hash-lemma-revisited/).


## Quantum side information

Quantum side information changes the entropy model. Tomamichel, Schaffner, Smith and Renner (2011) extend privacy amplification by hashing to a setting where an adversary holds a quantum system correlated with the classical source. The appropriate comparison is trace distance from a uniform output independent of that system and the public seed. Conditional quantum min-entropy is needed to justify the extraction rate. The classical example above is retained as an illustration; a device-specific quantum bound must establish the source model, seed independence and sequential composition. No physical entropy measurements are available yet.

[Tomamichel et al. (2011)](https://doi.org/10.1109/TIT.2011.2158473).
