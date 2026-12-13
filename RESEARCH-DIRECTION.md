# Private communication in an age of superhuman adversaries

Research direction, December 2026. No validated device, prediction or claim of ASI resistance.

## The question

Can private human communication survive an adversary with superhuman computational and cyber capabilities? Artificial general intelligence (AGI) and artificial superintelligence (ASI) are possible future scenarios, not predictions. The question is which guarantees remain meaningful when computation is no longer a reliable limiting assumption.

## The digital panopticon

Orwell’s Big Brother and the panopticon are cultural metaphors for how the possibility of observation can constrain freedom.  Automated surveillance and more capable cyberattacks motivate research into independent communication.

Controlled evaluations by the UK AI Security Institute document advances in AI cyber capabilities. These evaluations neither establish an ASI timeline nor predict the outcome of real attacks. Article 17 of the International Covenant on Civil and Political Rights protects privacy and correspondence against arbitrary or unlawful interference.

## Documented surveillance and uncertain computational capabilities

George Orwell's Nineteen Eighty-Four describes a society in which the possibility of constant observation changes how people think and speak. Edward Snowden's disclosures in 2013 brought government surveillance programs into public debate. The US Privacy and Civil Liberties Oversight Board investigated bulk telephone records and other surveillance authorities. Even the metadata of a call can expose relationships and habits.

The most capable attacks may remain secret for years. EternalBlue became widely known in 2017 and was used in WannaCry after Microsoft released a patch. In 2021, Citizen Lab documented FORCEDENTRY, an iMessage zero-click exploit used to deliver spyware. A zero-day may be exploited long before its discovery becomes public. As long as we depend on connected devices, undiscovered vulnerabilities remain part of our threat model.

Artificial intelligence is opening new possibilities in cryptanalysis. In July 2026, Anthropic reported advances against the HAWK candidate signature scheme and reduced-round AES. Its late-November research addressed lattice assumptions underlying post-quantum cryptography. The UK NCSC assessed the theoretical result on 1 December and maintained its confidence in deployed ML-KEM and ML-DSA. Future mathematical discoveries could change the security assumptions on which financial systems and private communications depend.

METR tracks how long and complex the tasks are that AI agents can complete. Dario Amodei's essays explore the consequences of increasingly capable AI. In 2023, the Future of Life Institute's open letter called for a pause in giant AI experiments. Competition between laboratories, companies and states creates powerful incentives to keep developing these capabilities. Who will control them, and when will the rest of the world learn about new breakthroughs?

Imagine a future artificial superintelligence, a state or a research laboratory discovering a much more efficient mathematical algorithm. A practical breakthrough could be kept secret for strategic advantage. The unresolved P versus NP problem asks whether efficiently verifiable decision problems can also be solved efficiently. If P equals NP, standard computational one-way functions cannot exist in the asymptotic sense; practical impact would depend on the algorithms and their costs. Even if P differs from NP, particular cryptographic assumptions can fail. Private communication deserves a foundation that remains valid even if an adversary's computing power becomes unlimited.

When Alice calls Bob, her phone captures her voice, encrypts it and sends it across the network. Bob's phone decrypts the data and plays the sound. End-to-end encryption protects content in transit. Both devices handle plaintext, so their endpoint security matters equally. Eve observes traffic; Mallory can also alter or block it.

Android, iOS, Windows, macOS and Linux offer valuable security mechanisms. Signal, SimpleX, Session, Threema, Element, Briar and Delta Chat offer encrypted communication, Qubes OS separates security domains, and Tails and Tor Browser improve privacy and anonymity. All of these approaches depend on the integrity of the components that handle readable data. An attacker controlling that environment can capture a conversation at its source. GrapheneOS hardens Android through exploit mitigations, application isolation and hardware-backed protections on supported devices. These mechanisms reduce the risk of compromise, but do not guarantee plaintext confidentiality in a fully compromised execution environment. otpphone instead investigates a separate physical trust boundary combined with ideal OTP confidentiality.

A compromised microphone, firmware component or privileged process can capture a conversation before encryption. Updates and compartmentalization reduce exposure to known attacks. Physical separation, inspired by the air gap principle, offers a way to remove direct network access from the sensitive hardware itself.

otpphone applies this principle through an electrically isolated RED domain with its own processor, power supply, audio interfaces and secret storage. BLACK handles networking. Two dedicated directional optical links carry authenticated encrypted frames between the domains. The receiving RED validates frame structure, freshness and the Wegman–Carter authentication tag before releasing plaintext. This combination is designed to sharply restrict the network computer's access to sensitive operations; the parser, firmware and physical boundary are explicit engineering verification targets.

### A secure channel does not secure the room

The physical environment matters too. Nearby phones, watches, laptops and microphones can record speech. A compromised powered device could store recordings offline and transmit them when it reconnects. Radio-shielding bags address radio signals; acoustic privacy requires separate precautions, including keeping unnecessary recording devices away.

In 2022, researchers studied wireless chips that remain powered in the low-power mode of certain iPhones after user shutdown. The study highlights why a shutdown indicator and electrical disconnection are different physical conditions. A physically unpowered transmitter cannot transmit.

For a private conversation, the environment and both participants' devices matter. Keeping unnecessary recording-capable devices away from the conversation reduces this exposure. A radio-shielding container must be tested for its intended frequencies; it cannot guarantee acoustic privacy. otpphone does not certify a room or the behavior of a peer.

### Evidence and sources

Sources reviewed 3 December 2026. Scope and limitations:

- [PCLOB · US surveillance oversight](https://www.pclob.gov/Oversight): Official oversight reports distinguish telephone records from other surveillance programs.
- [Citizen Lab · FORCEDENTRY (2021)](https://citizenlab.ca/research/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/): Forensic documentation of a zero-click compromise involving iMessage.
- [Microsoft · WannaCrypt guidance (2017)](https://www.microsoft.com/en-us/msrc/blog/2017/05/customer-guidance-for-wannacrypt-attacks): Documentation of the outbreak and the availability of a security patch.
- [Anthropic · Cryptographic weaknesses (July 2026)](https://www.anthropic.com/research/discovering-cryptographic-weaknesses): Research on the HAWK signature candidate and a reduced-round AES variant.
- [NCSC · Post-quantum research assessment (1 Dec 2026)](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research): Government technical assessment of the lattice result and its implications for deployed ML-KEM and ML-DSA.
- [Clay Mathematics Institute · P versus NP](https://www.claymath.org/millennium/p-vs-np/): Open mathematical problem concerning the complexity of solving and verifying problems.
- [METR · Task time horizons](https://metr.org/time-horizons/): Measurement of AI agent task completion horizons under specified benchmark conditions.
- [Dario Amodei · The Adolescence of Technology](https://darioamodei.com/essay/the-adolescence-of-technology): An essay on the risks and opportunities of powerful AI by Anthropic's chief executive.
- [Future of Life Institute · Pause letter (2023)](https://futureoflife.org/open-letter/pause-giant-ai-experiments/): An open letter calling for a temporary pause in giant AI experiments.
- [Qubes OS · Security goals](https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html): Compartmentalization is a security design with an explicit domain boundary.
- [Tails · Limitations](https://tails.net/doc/about/warnings/index.en.html): The project describes limits including untrusted hardware and network anonymity.
- [Tor Project · Safe use](https://support.torproject.org/tor-browser/security/using-tb-safely/): Tor Browser usage guidance and the boundaries of network anonymity.
- [Shannon · Perfect secrecy (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x): Mathematical foundation for perfect secrecy under specified key assumptions.
- [Citizen Lab · Graphite forensic confirmation (June 2025)](https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/): Independent forensic documentation of Graphite infection on a journalist's device.
- [Classen et al. · Evil Never Sleeps (2022)](https://arxiv.org/abs/2205.06114): Research on low-power wireless chip behavior in selected iPhones after user shutdown.
- [SimpleX · Security audit and process (24 November 2026)](https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html): Vendor report on an external audit; review does not prove absence of future flaws.

### Firmware, future scenarios and human control

- [ESET · LoJax (27 September 2018)](https://www.eset.com/us/about/newsroom/corporate-blog/what-you-need-to-know-about-lojax-the-new-stealthy-malware-from-fancy-bear-1/): ESET documented a UEFI rootkit used in real attacks. Persistence below the operating system can survive ordinary OS reinstallation; this does not establish that every device is compromised.
- [Kokotajlo et al. · AI 2027 (2025)](https://ai-2027.com/): Daniel Kokotajlo and coauthors describe hypothetical rapid AI progress and competing outcomes. The scenario's assumptions and timeline are available for critical evaluation.
- [United Nations · Security Council debate on AI (19 December 2024)](https://www.un.org/sg/en/content/sg/statements/2024-12-19/secretary-generals-remarks-the-security-council-artificial-intelligence-bilingual-delivered): The Secretary-General discussed surveillance, human rights and human control of force, and called for restrictions on lethal autonomous weapons. The speech documents a governance and human-rights position.

## Communication tools: scope and trust boundaries

Reviewed 3–13 December 2026. This is not a ranking or an independent audit of deployed clients.

- [Signal](https://signal.org/blog/spqr/): Personal messaging: end-to-end encryption; PQXDH and SPQR describe hybrid quantum-resistant key establishment and ongoing key evolution. The protocol's computational guarantees depend on trustworthy plaintext processing.
- [SimpleX](https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html): Quantum-resistant ratcheting and privacy-oriented routing; November 2026 vendor report describes an external audit covering multiple protocol areas. The audit addresses specific versions and components. A compromised phone can expose content at the endpoint.
- [Session](https://sessionapp.zendesk.com/hc/en-us/articles/4416528570265-What-type-of-encryption-does-Session-use): End-to-end encryption; the project's documentation describes post-quantum support as a V2 development objective. Endpoint trust remains necessary.
- [Threema](https://threema.com/assets/documents/threema-cryptography-whitepaper.pdf): Open-source clients, end-to-end encryption and identity without a mandatory phone number. Ibex targets forward secrecy and has undergone formal security analysis. The IBM Research collaboration aims to integrate post-quantum cryptography; this is not evidence of deployment in every client. Trust in the endpoints processing plaintext remains necessary.
- [Element / Matrix](https://matrix.org/docs/matrix-concepts/end-to-end-encryption/): Federated Matrix communication with Element clients, self-hosting and Olm/Megolm end-to-end encryption in encrypted rooms. Independent cryptographic and implementation analyses concern the evaluated protocols and versions, not all future releases. Trust in the endpoints processing plaintext remains necessary.
- [Briar](https://briarproject.org/how-it-works/): Peer-to-peer encrypted messaging over Tor or local Bluetooth and Wi-Fi, without a mandatory central server. Security reviews and subsequent fixes concern specific Briar protocols and client versions. The project announced maintenance mode in July 2026, focusing on essential fixes. Trust in the endpoints processing plaintext remains necessary.
- [Delta Chat](https://delta.chat/en/help): OpenPGP encryption, SecureJoin contact verification and decentralized chatmail relays. Research on SecureJoin and related implementations identified security issues; the project reported fixes. In November 2026 the project reported PQC support but not yet active sending with it. Trust in the endpoints processing plaintext remains necessary.
- [WhatsApp](https://www.whatsapp.com/privacy?lang=en): Default end-to-end encryption for personal messages and calls; encrypted cloud backups are a separate setting. Published protocol information does not make the entire client independently inspectable. Backups, recipients and compromised endpoints require separate assessment.
- [Telegram](https://core.telegram.org/techfaq): Ordinary cloud chats use client-server encryption; one-to-one Secret Chats use end-to-end encryption. Open client code and published protocol do not turn cloud chats into end-to-end encrypted conversations.
- [Instagram](https://www.theregister.com/security/2026/05/08/meta-u-turns-on-encryption-push-for-instagram-dms-go-plaintext/5235705): Contemporaneous reporting of Meta's removal of optional encrypted direct messaging on 8 May 2026. Transport encryption is distinct from end-to-end encryption. Source: contemporaneous news reporting.
- [Qubes OS](https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html): Compartmentalization reduces exposure between security domains. Isolation has assumptions and implementation boundaries; it is not a messaging encryption algorithm.
- [GrapheneOS](https://grapheneos.org/features): GrapheneOS hardens Android through exploit mitigations, application isolation and hardware-backed protections on supported devices. The project documents verified boot, storage encryption and hardware-backed attestation; these mechanisms have specific trust assumptions. These mechanisms reduce the risk of compromise, but do not guarantee plaintext confidentiality in a fully compromised execution environment. otpphone instead investigates a separate physical trust boundary combined with ideal OTP confidentiality.
- [Tails / Tor Browser](https://support.torproject.org/tor-browser/security/using-tb-safely/): Privacy and network anonymity tools with specific usage assumptions. Anonymity does not prevent a compromised endpoint or nearby microphone from capturing plaintext.

Ideal OTP confidentiality is independent of computational power; physical isolation aims to reduce trust in the network domain. Under the stated assumptions this may offer stronger content confidentiality, but overall device security requires independent experimental validation.

## 2 December 2026: cryptographic infrastructure transition

On 2 December 2026, the NSA reported that frontier AI companies had disclosed discoveries affecting some cryptographic systems in use. It urged national security system operators to accelerate their transition to post-quantum cryptography. Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle responded with a joint endorsement of faster migration to NIST standards. The pace of mathematical discovery is now a concrete concern for governments and the technology industry. How can private communication remain secure across successive generations of computing power?

- [NSA · Immediate transition to post-quantum cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/): NSA reports disclosures by frontier AI companies affecting some cryptographic systems in use and urges national security system operators to accelerate CNSA 2.0 migration. Firmware signatures and hardware roots of trust are also priorities.
- [ONCD, NSA and CISA · Joint cryptographic security statement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/): The agencies describe recent AI-assisted mathematical discoveries and coordinated infrastructure modernization. Their current assessment places the disclosed advances below an immediate, widespread threat to the cryptography concerned; specific discoveries are not detailed in the statement.
- [Eight technology companies · Joint PQC transition statement](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography): Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle jointly support accelerating adoption of NIST post-quantum standards across the internet.

## Expert perspectives on trust and isolation

- [Bruce Schneier · The NSA Is Breaking Most Encryption on the Internet](https://www.schneier.com/blog/archives/2013/09/the_nsa_is_brea.html) (2013-09-05): In September 2013, Bruce Schneier interpreted the Snowden disclosures as a warning about the systems surrounding encryption. An adversary can seek access through implementations, infrastructure or institutional influence instead of solving the underlying mathematical problem. For otpphone, this motivates examining the whole path from Alice's microphone to Bob's speaker, including the supply chain and provisioning.
- [Joanna Rutkowska · Introducing Qubes 1.0!](https://blog.invisiblethings.org/2012/09/03/introducing-qubes-10.html) (2012-09-03): When introducing Qubes 1.0 in 2012, Joanna Rutkowska described a desktop architecture that divides activities into isolated virtual machines, minimizes trusted code and lets users define security domains. otpphone explores a dedicated physical partition for a much narrower task. In both cases, identifying the trusted components and paths between domains is essential.
- [Matthew Green · WhatsApp Encryption, a Lawsuit, and a Lot of Noise](https://blog.cryptographyengineering.com/2026/02/02/whatsapp-encryption-a-lawsuit-and-a-lot-of-noise/) (2026-02-02): In February 2026, Matthew Green explained how end-to-end encryption extends trust from the endpoints across a hostile network. His analysis of WhatsApp distinguishes content encryption from metadata, backups and client trust; he regards the sweeping lawsuit allegations as unsupported by the evidence presented. This distinction guides our review of what Alice and Bob must trust even when their ciphertext is protected by OTP.

## AI capabilities, governance and human control

The February 2026 International AI Safety Report documents improvements in cyber capabilities and reports of misuse by malicious actors, including state-associated groups. It distinguishes measured capabilities from possible future loss of control, for which advanced capabilities, harmful behavior and a permissive deployment environment would all matter. Experts disagree on the likelihood of such outcomes. This gives us a useful way to separate today's network threat from a hypothetical adversary with unlimited computation.

The 2023 Bletchley Declaration identifies frontier AI risks and calls for coordinated safety research and international cooperation. The Center for AI Safety's May 2023 statement, signed by Geoffrey Hinton, Yoshua Bengio and others, calls for treating AI extinction risk as a global priority. These statements express governance priorities; the technical evidence and probability of future outcomes require separate analysis.

For Alice and Bob, the relevant design question is which capabilities an adversary needs to compromise a particular communication layer. Faster computation, control over BLACK, access to RED, possession of pads and coercion are separate conditions. Our research therefore separates payload secrecy, physical containment, availability and human agency. A private channel can support human autonomy, while governance and broader social safeguards address risks beyond the channel.

- [International AI Safety Report 2026](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026) (2026-02): Independent synthesis of research on general-purpose AI capabilities, misuse and loss-of-control risks. Documents cyber capability gains and reported misuse; severe future loss of control depends on capabilities, behavior and deployment conditions.
- [Bletchley Declaration](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration/the-bletchley-declaration-by-countries-attending-the-ai-safety-summit-1-2-november-2023) (2023-11-01): International statement recognizing frontier AI safety risks and the importance of research, cooperation and responsible development.
- [Center for AI Safety · Statement on AI Extinction Risk](https://safe.ai/work/statement-on-ai-extinction-risk) (2023-05-30): Signatories including Geoffrey Hinton and Yoshua Bengio call for mitigating AI extinction risk as a global priority. A statement of concern and priorities.

## Three distinct adversary models

Qualitative scenarios, not a device test, forecast or security score. Each changes the assumptions.

### Unlimited computation

**Mathematical result: Conditional perfect secrecy.** With uniform, independent, secret, single-use pads of sufficient length, unlimited computation alone cannot reveal additional information about fixed-length plaintext from ciphertext.

Remaining exposure: Length, traffic metadata, key security and implementation remain outside the theorem.

### BLACK compromised

**Engineering objective: Containment by design.** A compromised BLACK network domain should have no direct access to plaintext or pads. Electrical separation and optical links do not eliminate malicious input.

Remaining exposure: The RED parser, firmware, physical boundary and side channels require independent verification.

### RED compromised

**Outside the protection model: No confidentiality guarantee.** If RED is compromised or the attacker obtains the relevant pad or plaintext, OTP cannot protect that information.

Remaining exposure: Implants, acoustic and electromagnetic leakage, coercion and compromised provisioning remain separate risks.

## From dedicated hardware to interoperable communication.

Three conditional research horizons, governed by evidence rather than a launch schedule.

### 01 / NEAR TERM: Dedicated devices

Separate voice devices for compatible peers who have provisioned finite secret reserves in person. Everyday phones remain separate. Niche use is a deliberate trade-off.

Gate: demonstrate isolation, authentication, key lifecycle and measured voice performance.

### 02 / MEDIUM TERM: Practical hardware

Investigate smaller, more usable devices and a general-purpose smartphone with a protected private subsystem. Ordinary microphones, cameras and sensors can observe private activity without an electrical bridge.

Gate: qualify shared and nearby interfaces, acoustic and electromagnetic exposure, power and trusted I/O without weakening the security model.

### 03 / LONG TERM: Open communication ecosystem

Explore documented open protocols, secure modules, auditable key management and common physical boundaries. Interoperability and decentralized transport do not solve key distribution or metadata alone.

Gate: reviewed specifications, compatible implementations and independent assessment.

Humanity deserves private communication whose confidentiality survives advances in adversary computation. The research investigates how to realize that principle in dedicated hardware.

## References

- [AI Security Institute: Frontier AI Trends Report](https://www.aisi.gov.uk/frontier-ai-trends-report)
- [International Covenant on Civil and Political Rights, Article 17](https://www.mfa.gov.tr/international-covenant-on-civil-and-political-rights.en.mfa)
- [Shannon (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x)
- [Whitepaper](WHITEPAPER.md), [provisioning](PROVISIONING.md), [verification register](TECHNICAL-REGISTER.md)

## Optional trusted key distribution: a distinct trust model

Direct physical pairing remains independent of any central key authority. An optional institution-operated or independent key distribution center could provision remote peers from separately enrolled finite reserves. A center holding the pair's keys can decrypt captured ciphertext and potentially undermine authentication; physical isolation or later erasure does not remove the need to trust its behavior at distribution. A separate online directory may be hostile and a username is not proof of identity. Content is processed at endpoints rather than routed through the key authority; network metadata, peer trust, endpoint compromise, operator coercion, malicious allocation, retained copies, physical access and controlled data-transfer paths require separate evaluation. The user must see the selected trust model in RED, and fresh direct physical provisioning must be able to retire a center-derived association without silent fallback. This is an unvalidated research extension, not a deployed service. See [the provisioning proposal](PROVISIONING.md#optional-trusted-key-distribution) and [qualification conditions](REPRODUCIBILITY.md#optional-kdc-extension-qualification).
