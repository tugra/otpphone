# Private communication in an age of superhuman adversaries

Research direction, December 2026. No validated device, prediction or claim of ASI resistance.

## The question

Can private human communication survive an adversary with superhuman computational and cyber capabilities? Artificial general intelligence (AGI) and artificial superintelligence (ASI) are possible future scenarios, not predictions. The question is which guarantees remain meaningful when computation is no longer a reliable limiting assumption.

## The digital panopticon

Orwell’s Big Brother and the panopticon are cultural metaphors for how the possibility of observation can constrain freedom. They are not evidence of an inevitable future. Automated surveillance and more capable cyberattacks motivate research into independent communication.

Controlled evaluations by the UK AI Security Institute document advances in AI cyber capabilities. These evaluations neither establish an ASI timeline nor predict the outcome of real attacks. Article 17 of the International Covenant on Civil and Political Rights protects privacy and correspondence against arbitrary or unlawful interference.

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
