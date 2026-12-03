# Private communication in an age of superhuman adversaries

Research direction, December 2026. No validated device, prediction or claim of ASI resistance.

## The question

Can private human communication survive an adversary with superhuman computational and cyber capabilities? Artificial general intelligence (AGI) and artificial superintelligence (ASI) are possible future scenarios, not predictions. The question is which guarantees remain meaningful when computation is no longer a reliable limiting assumption.

## The digital panopticon

Orwell’s Big Brother and the panopticon are cultural metaphors for how the possibility of observation can constrain freedom. They are not evidence of an inevitable future. Automated surveillance and more capable cyberattacks motivate research into independent communication.

Controlled evaluations by the UK AI Security Institute document advances in AI cyber capabilities. These evaluations neither establish an ASI timeline nor predict the outcome of real attacks. Article 17 of the International Covenant on Civil and Political Rights protects privacy and correspondence against arbitrary or unlawful interference.

## Documented surveillance and uncertain computational capabilities

George Orwell's Nineteen Eighty-Four describes the chilling effect of possible constant observation. In 2013, Edward Snowden's disclosures brought real surveillance programs into public debate. The US PCLOB investigated bulk telephone records and separate surveillance authorities. Call metadata can reveal relationships and habits without revealing what was said.

Attackers' capabilities can remain hidden. In 2017, EternalBlue was used in WannaCry after Microsoft had released a patch. In 2021, Citizen Lab documented FORCEDENTRY, an iMessage zero-click exploit used in the wild. A zero-day can exist before a vendor or the public learns of it. These cases establish real risk, not universal compromise.

AI is changing cryptanalysis. In July 2026 Anthropic reported advances against the HAWK candidate signature scheme and reduced-round AES. Its late-November work addressed lattice assumptions underlying post-quantum cryptography. On 1 December the UK NCSC assessed the theoretical advance as not threatening deployed ML-KEM and ML-DSA. This is a reason to study long-term uncertainty, not evidence that current banking encryption is broken.

METR measures AI agents on selected tasks, not universal intelligence. Dario Amodei's essays discuss both the promise and risks of powerful AI; the 2023 Future of Life Institute letter called for a pause in giant AI experiments. These are measurements, perspectives and policy proposals of different kinds. Competition among companies and states raises questions about disclosure and control.

What if a future artificial superintelligence, a state or a laboratory discovers much stronger algorithms? The unresolved P versus NP problem illustrates why computational assumptions matter. A practical breakthrough might not be made public immediately; this is a scenario, not evidence of a secret solution. Which confidentiality guarantee would survive unlimited computation?

Imagine calling a friend. Your phone processes your voice before encrypting it; the other device decrypts it before playing it. end-to-end encryption protects content in transit, but plaintext exists on both devices. This is the central problem of endpoint security.

Android, iOS, Windows, macOS and Linux offer valuable security controls. Signal, SimpleX and Session protect communication in different ways; Qubes OS uses compartmentalization, while Tails and Tor Browser pursue privacy and anonymity. These are not interchangeable tools. None can guarantee secrecy when the environment processing readable data is fully compromised.

A compromised microphone, firmware or privileged process can expose a conversation without breaking encryption. Updates and isolation reduce risk; absence of a known flaw is not proof of absence. A strict air gap reduces remote exposure but does not eliminate physical or supply-chain compromise.

otpphone investigates a separate trusted RED domain for readable data and keys, and a network-facing BLACK domain for protected frames. Two directional optical links cross an electrically isolated boundary; this is not a strict air gap. RED must remain trustworthy, and isolation and parsing require verification.

### A secure channel does not secure the room

A secure channel does not secure the room. Nearby phones, watches, laptops and microphones can capture speech outside the device's trust boundary. A compromised powered device could record while disconnected and upload later. Radio shielding is not acoustic isolation and does not erase recordings.

In 2022, researchers studied wireless chips that remain powered in the low-power mode of certain iPhones after user shutdown. This is evidence that a shutdown indicator is not always proof of electrical disconnection, not evidence of arbitrary internet access or microphone recording while off. A physically unpowered transmitter cannot transmit.

For a private conversation, the environment and both participants' devices matter. Keeping unnecessary recording-capable devices away from the conversation reduces this exposure. A radio-shielding container must be tested for its intended frequencies; it cannot guarantee acoustic privacy. otpphone does not certify a room or the behavior of a peer.

### Evidence and sources

Sources reviewed 3 December 2026. Scope and limitations:

- [PCLOB · US surveillance oversight](https://www.pclob.gov/Oversight): Official oversight reports distinguish telephone records from other surveillance programs.
- [Citizen Lab · FORCEDENTRY (2021)](https://citizenlab.ca/research/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/): Forensic evidence of a real zero-click compromise, not evidence that every iPhone is compromised.
- [Microsoft · WannaCrypt guidance (2017)](https://www.microsoft.com/en-us/msrc/blog/2017/05/customer-guidance-for-wannacrypt-attacks): A documented outbreak after a patch was available; not proof that all zero-days are discovered.
- [Anthropic · Cryptographic weaknesses (July 2026)](https://www.anthropic.com/research/discovering-cryptographic-weaknesses): Candidate HAWK and a reduced-round AES variant; neither result breaks production cryptography.
- [NCSC · Post-quantum research assessment (1 Dec 2026)](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research): Independent government assessment: theoretical lattice advance, not a practical attack against deployed ML-KEM or ML-DSA.
- [Clay Mathematics Institute · P versus NP](https://www.claymath.org/millennium/p-vs-np/): Unresolved mathematical question; no claim that P=NP has been proved.
- [METR · Task time horizons](https://metr.org/time-horizons/): Benchmark-specific task success; not a general measure of intelligence or a timeline for ASI.
- [Dario Amodei · The Adolescence of Technology](https://darioamodei.com/essay/the-adolescence-of-technology): A company leader's perspective on risks and opportunities, not an experimental finding.
- [Future of Life Institute · Pause letter (2023)](https://futureoflife.org/open-letter/pause-giant-ai-experiments/): A policy appeal for a pause, not evidence that laboratories actually paused.
- [Qubes OS · Security goals](https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html): Compartmentalization is a security design with an explicit domain boundary.
- [Tails · Limitations](https://tails.net/doc/about/warnings/index.en.html): The project describes limits including untrusted hardware and network anonymity.
- [Tor Project · Safe use](https://support.torproject.org/tor-browser/security/using-tb-safely/): Best practices and anonymity limitations; not a guarantee against endpoint compromise.
- [Shannon · Perfect secrecy (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x): Mathematical foundation for conditional perfect secrecy, not whole-device security.
- [Citizen Lab · Graphite forensic confirmation (June 2025)](https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/): Independent forensic finding of Graphite infection on a journalist's device, not universal compromise.
- [Classen et al. · Evil Never Sleeps (2022)](https://arxiv.org/abs/2205.06114): Research on particular low-power wireless behavior, not proof of arbitrary recording or networking after shutdown.
- [SimpleX · Security audit and process (21 November 2026)](https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html): Vendor report on an external audit; review does not prove absence of future flaws.

### Firmware, future scenarios and human control

- [ESET · LoJax (27 September 2018)](https://www.eset.com/us/about/newsroom/corporate-blog/what-you-need-to-know-about-lojax-the-new-stealthy-malware-from-fancy-bear-1/): ESET documented a UEFI rootkit used in real attacks. Persistence below the operating system can survive ordinary OS reinstallation; this does not establish that every device is compromised.
- [Kokotajlo et al. · AI 2027 (2025)](https://ai-2027.com/): Daniel Kokotajlo and coauthors describe hypothetical rapid AI progress and competing outcomes. This is a forecast to evaluate, not an observation of superintelligence or a guaranteed timeline.
- [United Nations · Security Council debate on AI (19 December 2024)](https://www.un.org/sg/en/content/sg/statements/2024-12-19/secretary-generals-remarks-the-security-council-artificial-intelligence-bilingual-delivered): The Secretary-General discussed surveillance, human rights and human control of force, and called for restrictions on lethal autonomous weapons. A policy position, not a cryptographic test or evidence of a particular covert operation.

## Communication tools: scope and trust boundaries

Reviewed 3 December 2026. This is not a ranking or an independent audit of deployed clients.

- [Signal](https://signal.org/blog/spqr/): Personal messaging: end-to-end encryption; PQXDH and SPQR describe hybrid quantum-resistant key establishment and ongoing key evolution. These are computational protocol guarantees, not protection against an attacker controlling the plaintext environment.
- [SimpleX](https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html): Quantum-resistant ratcheting and privacy-oriented routing; November 2026 vendor report describes an external audit covering multiple protocol areas. An audit has a defined scope and version. It does not establish that a compromised phone cannot expose content.
- [Session](https://sessionapp.zendesk.com/hc/en-us/articles/4416528570265-What-type-of-encryption-does-Session-use): End-to-end encryption; the project's documentation describes post-quantum support as a V2 development objective. A planned upgrade is not an already deployed guarantee. Endpoint trust remains necessary.
- [WhatsApp](https://www.whatsapp.com/privacy?lang=en): Default end-to-end encryption for personal messages and calls; encrypted cloud backups are a separate setting. Published protocol information does not make the entire client independently inspectable. Backups, recipients and compromised endpoints require separate assessment.
- [Telegram](https://core.telegram.org/techfaq): Ordinary cloud chats use client-server encryption; one-to-one Secret Chats use end-to-end encryption. Open client code and published protocol do not turn cloud chats into end-to-end encrypted conversations.
- [Instagram](https://www.theregister.com/security/2026/05/08/meta-u-turns-on-encryption-push-for-instagram-dms-go-plaintext/5235705): Contemporaneous reporting of Meta's removal of optional encrypted direct messaging on 8 May 2026. Transport encryption is distinct from end-to-end encryption. This entry is secondary reporting, not an independent protocol inspection.
- [Qubes OS](https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html): Compartmentalization reduces exposure between security domains. Isolation has assumptions and implementation boundaries; it is not a messaging encryption algorithm.
- [Tails / Tor Browser](https://support.torproject.org/tor-browser/security/using-tb-safely/): Privacy and network anonymity tools with specific usage assumptions. Anonymity does not prevent a compromised endpoint or nearby microphone from capturing plaintext.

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

Humanity’s ability to communicate privately should not depend solely on the computational limitations of its adversaries. This is a research motivation, not an assertion of universal physical security.

## References

- [AI Security Institute: Frontier AI Trends Report](https://www.aisi.gov.uk/frontier-ai-trends-report)
- [International Covenant on Civil and Political Rights, Article 17](https://www.mfa.gov.tr/international-covenant-on-civil-and-political-rights.en.mfa)
- [Shannon (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x)
- [Whitepaper](WHITEPAPER.md), [provisioning](PROVISIONING.md), [verification register](TECHNICAL-REGISTER.md)
