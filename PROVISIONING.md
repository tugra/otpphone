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

## Optional trusted key distribution

**Research extension, not an implemented protocol.** Direct physical provisioning remains the primary and mandatory-to-support model. A second, optional trust model could serve organizations and independently operated networks whose members accept a common trusted key distribution center (KDC). Neither the research project nor the device requires a central operator. The same device could maintain different associations under different trust models, with an authenticated RED-owned indication of the active association.

### Architecture and trust boundary

A KDC is a logical key-provisioning authority, not a telephone switch. Its sensitive vault would have no direct Internet, radio or general-purpose network interface. Physical access controls, exclusion of uncontrolled recording and network-capable equipment, independent power and electromagnetic shielding are candidate requirements, not proof of isolation. A separate online directory and request service could resolve usernames to enrolled identities, route requests and carry opaque delivery packages. Controlled, narrowly specified ingress and egress (for example, batch transfer through a separately reviewed optical interface or removable media) are necessary for dynamic remote provisioning. Any data crossing this boundary is an attack surface; do not claim a strict air gap merely because the vault has no network interface. Bidirectional provisioning needs a defined workflow; a single outbound data diode cannot receive requests. Physical access, trusted firmware, parser constraints, supply chain, operator governance, side channels and recovery must be evaluated independently.

The directory is untrusted for secret content and cannot by itself prove a user's identity. Enrollment must bind a verified identity or explicitly chosen pseudonym and device to its secret association; directory names alone are not cryptographic identity evidence. Both peers must authorize an unambiguous request through trusted interfaces. The design must bind requests and deliveries to the authority, recipient, peer, direction, purpose, unique request ID, allocation identifiers and lifecycle state. Independent information-theoretic authentication material is needed on each enrolled link. No final wire format, identity scheme, operator policy or authentication construction for this extension has been selected.

### Illustrative key delivery (not a protocol specification)

Alice and the KDC share an independently generated finite reserve, as do Bob and the KDC. These are established through secure physical provisioning, not a public-key exchange. Let K denote m fresh independent uniformly distributed secret bits for one requested pair, with separately accounted directional payload and authentication material. Let W_A and W_B denote two independent, uniformly random, unused m-bit wrapping allocations on the respective enrollment links, independent of K and of one another. For illustration:

```text
C_A = K XOR W_A
C_B = K XOR W_B
K   = C_A XOR W_A = C_B XOR W_B
```

An external passive observer of both ciphertexts learns no additional information about K under these ideal assumptions: for any fixed K, the pair (C_A, C_B) is uniformly distributed because the wrapping pads are independent. This observation alone is not a complete security proof. An active adversary requires authenticated, replay-resistant request and delivery frames, explicit key confirmation, durable reservation before emission, independent per-direction allocations and fail-closed recovery. Authentication keys and masks must be separate from both wrapping and payload reserves, with an explicit total forgery budget. Actual entropy extraction must satisfy the statistical secrecy budget rather than be assumed exactly uniform.

This delivery of m bits consumes at least m pre-shared wrapping bits at each enrollment link (2m across the two links), plus authentication and request overhead. Fresh pairwise material must be generated or securely allocated. Enrollment reserves cannot be expanded by a deterministic generator while retaining information-theoretic guarantees. Reserving uncertain material after crashes, rejecting duplicated or rolled-back state, managing cancellation and safely retiring expired or revoked associations are mandatory research targets. No global pad may be reused across pairs or directions. No automatic computational fallback is proposed.

### Frequently asked questions

**Do calls and messages transit the KDC?** No. After authenticated delivery and activation, the two RED domains process plaintext, apply OTP and authenticate the frames. The BLACK domains carry only the permitted encrypted frames over a separate communication network. Direct transport or an unrelated relay may carry ciphertext; this does not change the key authority. The KDC need not operate during a call as long as valid reserves and an available transport remain. Voice is the first prototype target; text, images and files remain future scope. Metadata such as timing, endpoints, volume and directory relationships can still be exposed.

**Could the KDC read a conversation?** Yes, if it retains or recovers the relevant keys and has access to ciphertext. OTP provides perfect secrecy against a party without the secret under its ideal assumptions, not against a party that knows the key. The KDC is inside the trusted provisioning boundary. This is a change in trust assumptions, not a change from OTP to computational encryption. A KDC can also undermine authentication or identity binding. A claim of center-independent end-to-end confidentiality would therefore be misleading for this mode. Verified retirement of all recoverable copies, including wrapping material that can reconstruct delivered keys from recorded transfers, backups, caches and transient memory, may limit later compromise. Users cannot infer honest erasure from a promise or from physical isolation alone; the center must be trusted at provisioning. A compromised RED, physical environment or peer remains outside OTP's guarantee.

**Can the endpoints replace the center's keys remotely and escape its trust?** Suppose Alice generates independent random L of length n and sends T = L XOR K_old using an unused n-bit shared pad. Bob can recover L. If the center knows K_old and observes T, it can recover L as well. If the old pad is genuinely secret from the observer, L may remain secret from that observer, but n existing shared secret bits have been consumed to transfer n fresh ones, before authentication costs. There is no net expansion of shared secret capacity by this method. A party that knows all pre-shared secrets and sees the public transcript cannot be excluded merely by rewrapping those secrets. Independent secret input or an additional trusted physical/channel assumption is needed for information-theoretic recovery. A computational key exchange would introduce a different security assumption and is outside the proposed OTP mode.

**Can peers later become independent of the center?** Yes, by meeting in a controlled physical environment, verifying identity and transferring entirely new, independent secret material directly between the RED domains. Direct reserves and center-derived reserves must remain distinct. Retire the center-derived association for that peer; do not silently fall back to it. The trust transition must be authorized and visible in RED. This does not revoke any other central associations and does not retroactively protect earlier ciphertext against a center that retained its old keys.

**Does this solve scaling?** It reduces the need for all-pairs physical meetings: N users can enroll individually instead of up to N(N−1)/2 possible direct pairings. These are counts of initial encounters or registrations under a single-center model, not claims about storage complexity, usable capacity, latency or actual social graphs. Active pairs still consume finite directional and authentication reserves, and finite enrollment stock must be replenished. No unlimited remote replenishment or anonymity is implied. An institution can choose to operate its own center; a user can instead use direct pairing only. Cross-center provisioning and distributed trust are possible research questions, not features of this proposal.

### Related literature and status

- [Shannon (1949), Communication Theory of Secrecy Systems](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x): ideal secrecy and finite shared-secret requirements.
- [ITU-T Y.3802 (2020), Amendment 1 (2023)](https://www.itu.int/epublications/publication/itu-t-y-3802-2020-amd-1-2023-11): an analogous trusted-node key relay in quantum key distribution networks, recommending OTP for information-theoretically secure relay. This is not a claim that otpphone uses QKD or conforms to that standard.
- [NIST SP 800-88 Rev. 2](https://csrc.nist.gov/pubs/sp/800/88/r2/final): media sanitization guidance; actual residual-data claims require validation.

The [verification plan](REPRODUCIBILITY.md#optional-kdc-extension-qualification) lists additional research conditions without changing the existing six physical-device gates. The [localized FAQ](https://tugrateng.com/otpphone/provisioning/en/#trusted-key-distribution) is part of the existing provisioning page. No implemented KDC, deployed directory, formal end-to-end proof, entropy measurement or independently validated operational protocol is claimed.

### Expanded educational guide

The [expanded provisioning guide](https://tugrateng.com/otpphone/provisioning/en/#trusted-key-distribution) explains the optional architecture in nine chapters with synthetic interactive examples. It includes electromagnetic shielding limits and the independent-component XOR observation for a possible distributed-trust extension. The latter requires independently secure enrollment and authenticated delivery, and is not a selected or validated protocol. The expanded guide is available in all 41 website languages, with the same nine chapters, visual models, mathematical examples and research limitations in each edition. The educational examples do not constitute security evidence.
