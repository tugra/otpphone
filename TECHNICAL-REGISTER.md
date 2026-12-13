# Technical evidence and verification register

Generated from the website's public data records. [Web edition](https://tugrateng.com/otpphone/technical-register/) · [Whitepaper](WHITEPAPER.md).

The optional trusted key distribution proposal has additional [qualification conditions](REPRODUCIBILITY.md#optional-kdc-extension-qualification); it does not add a validated record or alter the core register counts. See [provisioning research](PROVISIONING.md#optional-trusted-key-distribution).

## Proposed verification requirements

All requirements are awaiting verification on a physical prototype. This is a plan, not a test report.

### HW-01 · Independent electrical domains

- **Requirement:** No unintended conductive connection in the declared operating, debug and charging configurations.
- **Verification method:** Review the schematic and mechanical assembly; an appropriately qualified lab checks isolation across all supported states.
- **Required evidence:** Isolation report with fixtures, instrument calibration, test states and measured limits.
- **Related design section:** build-wiring

### HW-02 · Peripheral inventory

- **Requirement:** RED has no populated network interface. BLACK has no direct access to sensitive audio, key media or unauthorized radios/sensors.
- **Verification method:** Audit schematic, BOM, board revisions and physical interfaces against the allowed-peripheral inventory. Bench boards are explicitly excluded from production approval.
- **Required evidence:** Reviewed peripheral inventory, annotated board images and signed review record.
- **Related design section:** build-parts

### HW-03 · Independent power and safe shutdown

- **Requirement:** Loss of either supply stops sensitive communication without introducing an electrical bridge or unsafe key reuse.
- **Verification method:** Measure independent loads and brownouts using public test data. Verify restart behavior and battery safety separately.
- **Required evidence:** Power traces, fault logs, reviewed charging and protection design.
- **Related design section:** physical-budget

### HW-04 · Physical and environmental feasibility

- **Requirement:** The actual component assembly satisfies declared clearances and safe operating conditions; the current enclosure dimensions are only targets.
- **Verification method:** Create dimensional CAD from measured components and review thermal, mechanical, acoustic and electromagnetic coupling under a defined test plan.
- **Required evidence:** Versioned CAD, clearance report, environmental test report and documented remaining risks.
- **Related design section:** footprint-study

### CR-01 · Independent secret key material

- **Requirement:** Each direction and authentication purpose has disjoint secret material. RED generates local material from a characterized physical source; no deterministic expansion or computational fallback. Source or storage failure blocks approval of new material.
- **Verification method:** Review raw-source characterization, adversarial side information, entropy bounds, extractor and independent seed supply, cumulative statistical error, and key separation. Test startup and continuous health checks, storage failures and interrupted writes; verify no unapproved material becomes usable.
- **Required evidence:** Raw-source assessment and reproducible measurements; extractor/seed review and statistical-security budget; source and storage fault logs; provisioning threat model and reviewed key inventory.
- **Related design section:** math

### CR-02 · No reuse after interruption

- **Requirement:** Uncertain secret ranges are not allocated again after interruption. Rollback of durable state is detected or the device refuses sensitive operation.
- **Verification method:** Run fault injection against a real allocator with public test pads, including interrupted updates and restored storage snapshots. The existing teaching ledger is not evidence of physical protection.
- **Required evidence:** Allocator invariants, reproducible fault-test logs and independent review of rollback assumptions.
- **Related design section:** allocator-lab

### CR-03 · Authentication before sensitive decoding

- **Requirement:** The chosen reviewed authentication construction binds the intended headers and ciphertext; invalid or replayed frames are rejected before sensitive decoding.
- **Verification method:** Review the construction, tag/key schedule and cumulative forgery bound; use independent known-answer and invalid-input tests. A tag size alone is not a bound.
- **Required evidence:** Cryptographic review, explicit security assumptions, test vectors and verification records.
- **Related design section:** link-budget

### SW-01 · Bounded RED input processing

- **Requirement:** Untrusted optical input cannot exceed declared parsing, buffer and processing limits; malformed data fails safely.
- **Verification method:** Use reviewed parser code, static analysis, coverage-guided testing and resource-bound checks on public synthetic input.
- **Required evidence:** Versioned parser specification, coverage results and resource-use measurements.
- **Related design section:** build-software

### SW-02 · Independent firmware lifecycle

- **Requirement:** RED and BLACK have separate release/update workflows. RED firmware changes require an explicit reviewed offline authorization path.
- **Verification method:** Review boot trust, update authorization, reproducibility, downgrade behavior and disabled production debug interfaces.
- **Required evidence:** Build manifests, release hashes, boot/update test records and documented root-of-trust assumptions.
- **Related design section:** build-software

### SW-03 · Transport and audio resource budget

- **Requirement:** The two-device synthetic call operates inside measured latency, memory, throughput and queue limits established before testing.
- **Verification method:** Benchmark codec and link, inspect linker map and DMA regions, measure loss/jitter and resource high-water marks. Define acceptance limits before trials.
- **Required evidence:** Benchmark configuration, raw traces and versioned test report; current calculators are estimates.
- **Related design section:** voice-validation

### OP-01 · Understand the remaining exposure

- **Requirement:** Users understand that OTP payload secrecy does not conceal metadata, guarantee availability or defeat compromised endpoints.
- **Verification method:** Review threat model, interface wording and user documentation; test comprehension with representative readers without collecting sensitive information.
- **Required evidence:** Threat-model review, documented limitations and usability findings.
- **Related design section:** threat

### OP-02 · Independent review before reliance

- **Requirement:** A prototype must not be represented as a certified secure communication device merely because its mathematical principle is sound.
- **Verification method:** Collect hardware, firmware, entropy, authentication and operational reviews; track unresolved findings and define release criteria explicitly.
- **Required evidence:** Independent review reports, reproducible test artifacts, risk register and explicit release decision.
- **Related design section:** research-status

### HW-05 · Emergency protection and media sanitization

- **Requirement:** A guarded local control stops sensitive communication and prevents further use of retired reserves. Local key-media sanitization must be verified against a declared recovery threat.
- **Verification method:** Review the media inventory, memory and residual copies, fail-closed behavior, accidental activation and physical safety. Commission independent recovery testing with non-secret samples.
- **Required evidence:** Media-specific assessment, independent verification of residual-data risk, safety review and peer-reserve handling.
- **Related design section:** whitepaper · keys and lifecycle
- [Original documentation](https://csrc.nist.gov/pubs/sp/800/88/r2/final)

## Candidate hardware and interfaces

Quantities and interfaces are conceptual; alternatives are not additive. No component is certified for the final device.

### NUCLEO-H743ZI2 · MCU

- **Domain:** red
- **Per device / pair:** 1 / 2
- **Status:** lab
- **Role and caveats:** STM32H743 development board for isolated firmware, audio and UI tests. The Nucleo board exposes Ethernet and debug hardware; it is not the final RED board.
- **Interface:** SAI / SPI / SDMMC / UART
- **Before integration:** Consult UM2407 Rev 6, especially the board layout and Ethernet/I2S pin conflict. Verify MB1364 pin multiplexing and use no Ethernet, USB networking or shared debug host during isolation tests.
- [Original documentation](https://www.st.com/resource/en/user_manual/um2407-stm32h7-nucleo144-board-stmicroelectronics.pdf)

### STM32H743ZI · MCU

- **Domain:** red
- **Per device / pair:** 1 / 2
- **Status:** target
- **Role and caveats:** Candidate MCU for a dedicated RED PCB without an Ethernet PHY, antenna, network connector or exposed data port. An internal MAC peripheral is not a populated network interface.
- **Interface:** Cortex-M7 / SAI / SDMMC
- **Before integration:** Review schematic, clock/power design, memory, boot and peripheral pin assignments before manufacture.
- [Original documentation](https://www.st.com/en/microcontrollers-microprocessors/stm32h743zi.html)

### Waveshare 3.5inch Capacitive Touch LCD · LCD

- **Domain:** red
- **Per device / pair:** 1 / 2
- **Status:** candidate
- **Role and caveats:** 320 × 480 IPS display, ST7796S controller and FT6336U touch controller. The screen and touch bus belong exclusively to RED.
- **Interface:** SPI + I²C
- **Before integration:** Confirm module revision, voltage levels, display bandwidth, UI memory and connector pinout.
- [Original documentation](https://www.waveshare.com/wiki/3.5inch_Capacitive_Touch_LCD)

### Waveshare WM8960 Audio Board · AUDIO

- **Domain:** red
- **Per device / pair:** 1 / 2
- **Status:** candidate
- **Role and caveats:** Audio codec module for microphone input and headphone output. Use wired headphones; microphone and audio buses never connect to BLACK.
- **Interface:** I²S/SAI + I²C
- **Before integration:** Measure clock compatibility, full-duplex operation, noise and latency; qualify a wired headset.
- [Original documentation](https://www.waveshare.com/wiki/WM8960_Audio_Board)

### 128 GB microSD + socket · KEY

- **Domain:** red
- **Per device / pair:** 1 / 2
- **Status:** candidate
- **Role and caveats:** Removable local pad storage for bench tests. The card is not a secure element and is not proven resistant to rollback or forensic recovery.
- **Interface:** SDMMC
- **Before integration:** Select industrial-grade media after interruption, retention and key lifecycle tests. No real secrets in early prototypes.

### Guarded controls + wired headset · IO

- **Domain:** red
- **Per device / pair:** 1 set / 2 sets
- **Status:** candidate
- **Role and caveats:** Touchscreen handles calls and navigation. Physical controls are limited to power and guarded emergency protection; wired audio remains RED-only.
- **Interface:** GPIO / analog audio
- **Before integration:** Review audio interface, accidental activation, safe shutdown and the separate HW-05 protection requirement.

### Broadcom AFBR-1624Z · TX

- **Domain:** optical
- **Per device / pair:** 2 / 4
- **Status:** candidate
- **Role and caveats:** Separate optical transmitter in each domain, never a copper data connection across the partition.
- **Interface:** 650 nm / 1 mm POF
- **Before integration:** Confirm availability, supply voltage, logic thresholds, coupling and link timing from the exact datasheet.
- [Original documentation](https://www.broadcom.com/products/fiber-optic-modules-components/industrial/industrial-control-general-purpose/650nm/afbr-1624z)

### Broadcom AFBR-2624Z · RX

- **Domain:** optical
- **Per device / pair:** 2 / 4
- **Status:** candidate
- **Role and caveats:** A matching optical receiver in each domain. Each path has a separate transmitter and receiver, pointing in opposite directions.
- **Interface:** 650 nm / 1 mm POF
- **Before integration:** Measure error rate, receiver idle state, malformed frames and electrical isolation; check exact module revision.
- [Original documentation](https://www.broadcom.com/products/fiber-optic-modules-components/industrial/industrial-control-general-purpose/650nm/afbr-2624z)

### 1 mm plastic optical fiber · FIBER

- **Domain:** optical
- **Per device / pair:** 2 / 4
- **Status:** candidate
- **Role and caveats:** Two independent short fiber runs inside the enclosure. No shared electrical ground across the barrier.
- **Interface:** POF / compatible connectors
- **Before integration:** Confirm bend radius, mechanical retention and optical budget.

### Raspberry Pi Zero 2 W · CPU

- **Domain:** black
- **Per device / pair:** 1 / 2
- **Status:** lab
- **Role and caveats:** Convenient Linux transport test board with integrated Wi-Fi and Bluetooth. Bluetooth and CSI hardware conflict with the stricter target; disabling services is not physical removal.
- **Interface:** Linux / UART / Wi-Fi
- **Before integration:** For synthetic data only. Production candidate must have a reviewed peripheral inventory.
- [Original documentation](https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/)

### Raspberry Pi Zero (non-W) · CPU

- **Domain:** black
- **Per device / pair:** 1 / 2
- **Status:** target
- **Role and caveats:** Alternative bench platform without integrated wireless; needs a separately qualified Wi-Fi adapter or other transport. CSI and other unused interfaces remain present, so not final hardware.
- **Interface:** Linux / USB / UART
- **Before integration:** Choose a custom BLACK board without unwanted sensors/radios; benchmark transport and review modem peripherals.
- [Original documentation](https://www.raspberrypi.com/products/raspberry-pi-zero/)

### SIM7600E-H · LTE

- **Domain:** black
- **Per device / pair:** 0–1 / 0–2
- **Status:** deferred
- **Role and caveats:** Earlier cellular candidate includes GNSS. Defer cellular integration until a compliant modem is selected; Wi-Fi-only synthetic transport first.
- **Interface:** LTE / USB / UART
- **Before integration:** Check regional bands, peak power, antenna and GNSS/audio capability. Do not claim disabling GNSS removes hardware.
- [Original documentation](https://www.simcom.com/product/SIM7600.html)

### microSD for Linux boot · BOOT

- **Domain:** black
- **Per device / pair:** 1 / 2
- **Status:** candidate
- **Role and caveats:** Independent BLACK operating-system storage, containing no RED pads or plaintext.
- **Interface:** SD / Linux
- **Before integration:** Use reproducible images and minimize persistent traffic logs.

### Independent protected power assemblies · PWR

- **Domain:** power
- **Per device / pair:** 2 / 4
- **Status:** candidate
- **Role and caveats:** Two independently protected power supplies, regulators and charging paths. No common ground or shared charger during validation.
- **Interface:** RED power / BLACK power
- **Before integration:** Begin with independent certified bench supplies or power banks; professionally review battery integration, current and thermal protection.

### Nonconductive partition + enclosure · CASE

- **Domain:** power
- **Per device / pair:** 1 / 2
- **Status:** candidate
- **Role and caveats:** Insulating mechanical partition, separate mounts and protected cable routing. Final dimensions require real component layout.
- **Interface:** Mechanical / thermal
- **Before integration:** Verify no conductive bridges via fasteners, shields, connectors or accessories. Test thermal and electromagnetic coupling.

### Physical entropy module · ENT-01

- **Domain:** RED
- **Per device / pair:** 1 / 2
- **Status:** Research candidate; not a selected production part
- **Role and caveats:** Auditable physical entropy acquisition. Avalanche-noise research is a starting point, not evidence of the required net secret-bit rate.
- **Interface:** Dedicated RED-local acquisition; no network path
- **Before integration:** Characterize raw samples, source model, environmental limits, adversarial side information, extraction and independent seed supply. Measure net output and energy under declared assumptions.
- [Original documentation](https://sing.stanford.edu/site/assets/publications/rng-sensys16.pdf)

### Dedicated physical pairing interface · PAIR-01

- **Domain:** RED
- **Per device / pair:** 1 / 2
- **Status:** Interface research; connector not selected
- **Role and caveats:** Local transfer of matching directional reserves and separate authentication material between physically present trusted devices.
- **Interface:** RED-only physical link; optical candidate
- **Before integration:** Specify peer identity verification, transfer integrity, interrupted-transfer recovery and duplicate-copy handling. Measure sustained throughput and verify isolation.

## Interface allocation

Functional allocation, not a pin assignment or validated schematic.

### RED · STM32 ↔ LCD

- **Interface:** SPI
- **Design rule:** Display commands and pixels; touch control is separate.

### RED · STM32 ↔ touch / WM8960

- **Interface:** I²C
- **Design rule:** Control bus, separate device addresses and compatible logic levels.

### RED · STM32 ↔ WM8960

- **Interface:** SAI / I²S
- **Design rule:** Clocked full-duplex digital audio. Check MCLK, bit clock and frame timing.

### RED · STM32 ↔ microSD

- **Interface:** SDMMC
- **Design rule:** Test-pad access and reservation state stay on RED. Keep media physically separate from BLACK boot storage.

### RED · Buttons → STM32

- **Interface:** GPIO
- **Design rule:** Local call, navigation and lock controls only.

### RED → BLACK · RED TX → POF → BLACK RX

- **Interface:** Optical
- **Design rule:** Outbound path. No copper data wire or common ground crosses the boundary.

### BLACK → RED · BLACK TX → POF → RED RX

- **Interface:** Optical
- **Design rule:** Inbound path; assume hostile data and enforce bounded parsing on RED.

### BLACK · Linux ↔ optical interface

- **Interface:** UART / logic
- **Design rule:** Candidate byte transport within BLACK; verify line coding, voltage and timing before selecting drivers.

### BLACK · Linux ↔ network

- **Interface:** Wi-Fi
- **Design rule:** Synthetic frame forwarding only; cellular integration deferred.

### POWER · Power A / Power B

- **Interface:** Independent
- **Design rule:** Two separate regulated supplies, returns and charging paths. No shared electrical connection.

## Documented endpoint incidents

These records are selected summaries of published reports, not an exhaustive dataset or proof that otpphone resists the incidents. Consult the original reports; dates of incidents and publication are distinct.

### The Million Dollar Dissident

- **Institution:** Citizen Lab
- **Incident / discovery:** August 2016
- **Publication:** 2016-08-24
- **Finding:** Researchers analyzed an attempted Pegasus intrusion targeting a human rights defender in the UAE and reproduced the attack on a test device.
- **Affected layer:** Mobile endpoint
- **Lesson:** A device can be the target, rather than the encrypted channel.
- **Limitation:** The report documents an attempted intrusion, not a confirmed infection of the targeted person's phone.
- [Original documentation](https://citizenlab.ca/research/million-dollar-dissident-iphone-zero-day-nso-group-uae/)

### Hide and Seek

- **Institution:** Citizen Lab
- **Incident / discovery:** Aug 2016–Aug 2018
- **Publication:** 2018-09-18
- **Finding:** Internet measurements identified suspected Pegasus infrastructure and operations associated with 45 countries.
- **Affected layer:** Surveillance infrastructure
- **Lesson:** Commercial spyware can operate across national borders.
- **Limitation:** Infrastructure observations do not count individual victims or prove infection in every country.
- [Original documentation](https://citizenlab.ca/research/hide-and-seek-tracking-nso-groups-pegasus-spyware-to-operations-in-45-countries/)

### WhatsApp targeting

- **Institution:** Citizen Lab
- **Incident / discovery:** May 2019
- **Publication:** 2019-10-29
- **Finding:** Researchers identified more than 100 civil-society members targeted in the WhatsApp spyware campaign.
- **Affected layer:** Messaging endpoint
- **Lesson:** Incoming calls can expose vulnerable software without an answered call.
- **Limitation:** Targeting does not establish successful infection of every identified person.
- [Original documentation](https://citizenlab.ca/research/nso-q-cyber-technologies-100-new-abuse-cases/)

### The Great iPwn

- **Institution:** Citizen Lab
- **Incident / discovery:** Jul–Aug 2020
- **Publication:** 2020-12-20
- **Finding:** Researchers documented Pegasus infections affecting 36 phones belonging to Al Jazeera staff. The reported delivery mechanism was a suspected zero-click chain.
- **Affected layer:** Compromised endpoint
- **Lesson:** Protecting transport does not by itself protect a compromised phone.
- **Limitation:** The report is not a measure of worldwide infection prevalence.
- [Original documentation](https://citizenlab.ca/research/the-great-ipwn-journalists-hacked-with-suspected-nso-group-imessage-zero-click-exploit/)

### From Pearl to Pegasus

- **Institution:** Citizen Lab
- **Incident / discovery:** Jun 2020–Feb 2021
- **Publication:** 2021-08-24
- **Finding:** Forensic analysis identified nine Bahraini activists whose iPhones were compromised; some cases involved zero-click exploits.
- **Affected layer:** Mobile endpoint
- **Lesson:** Persistent targeted surveillance can span multiple software generations.
- **Limitation:** Not every infection was attributed to a specific exploit chain.
- [Original documentation](https://citizenlab.ca/research/bahrain-hacks-activists-with-nso-group-zero-click-iphone-exploits/)

### FORCEDENTRY

- **Institution:** Citizen Lab
- **Incident / discovery:** At least Feb 2021
- **Publication:** 2021-09-13
- **Finding:** Citizen Lab recovered evidence of a zero-click exploit used against a Saudi activist. Apple assigned CVE-2021-30860.
- **Affected layer:** Incoming data parsing
- **Lesson:** An apparently harmless incoming message can expose an endpoint through a software flaw.
- **Limitation:** This finding does not establish that E2EE algorithms were broken.
- [Original documentation](https://citizenlab.ca/research/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/)

### Pegasus vs. Predator

- **Institution:** Citizen Lab
- **Incident / discovery:** June 2021
- **Publication:** 2021-12-16
- **Finding:** Forensic analysis confirmed Predator infections in two devices; one was also infected with Pegasus.
- **Affected layer:** Mobile endpoint
- **Lesson:** Different spyware systems can target the same endpoint.
- **Limitation:** These were documented cases, not evidence of universal compromise.
- [Original documentation](https://citizenlab.ca/research/pegasus-vs-predator-dissidents-doubly-infected-iphone-reveals-cytrox-mercenary-spyware/)

### Android Predator campaigns

- **Institution:** Google TAG
- **Incident / discovery:** 2021
- **Publication:** 2022-05-19
- **Finding:** Google documented three campaigns targeting Android users and assessed with high confidence that Cytrox packaged the exploits.
- **Affected layer:** Browser and operating system
- **Lesson:** Commercial surveillance targets multiple mobile ecosystems.
- **Limitation:** The report does not establish a successful infection count for all targets.
- [Original documentation](https://blog.google/threat-analysis-group/protecting-android-users-from-0-day-attacks/)

### Sweet QuaDreams

- **Institution:** Citizen Lab
- **Incident / discovery:** 2019–2021; suspected chain in 2021
- **Publication:** 2023-04-11
- **Finding:** Investigators identified at least five civil-society victims and evidence of a suspected iOS zero-click mechanism associated with QuaDream.
- **Affected layer:** Mobile endpoint
- **Lesson:** Mercenary spyware risks extend beyond a single vendor.
- **Limitation:** The suspected ENDOFDAYS mechanism is not FORCEDENTRY; evidence confidence varies by victim.
- [Original documentation](https://citizenlab.ca/research/spyware-vendor-quadream-exploits-victims-customers/)

### Triple Threat

- **Institution:** Citizen Lab
- **Incident / discovery:** 2022
- **Publication:** 2023-04-18
- **Finding:** Forensic analysis identified three Pegasus zero-click chains used during 2022 against civil-society targets.
- **Affected layer:** Complex software surface
- **Lesson:** Multiple ordinary phone features can contribute to an attack surface; hardening and updates remain valuable.
- **Limitation:** The findings do not prove that every phone or operating system can be compromised at will.
- [Original documentation](https://citizenlab.ca/research/nso-groups-pegasus-spyware-returns-in-2022/)

### BLASTPASS

- **Institution:** Citizen Lab
- **Incident / discovery:** Late Aug 2023 (discovery)
- **Publication:** 2023-09-07
- **Finding:** Citizen Lab reported an actively exploited zero-click vulnerability discovered while examining a civil-society worker’s device.
- **Affected layer:** Compromised endpoint
- **Lesson:** User caution alone cannot prevent attacks that require no user action.
- **Limitation:** This is a documented attack and subsequent mitigation, not proof that current patched devices remain vulnerable.
- [Original documentation](https://citizenlab.ca/blastpass-nso-group-iphone-zero-click-zero-day-exploit-captured-in-the-wild/)

### Predator in the Wires

- **Institution:** Citizen Lab
- **Incident / discovery:** May–Sep 2023
- **Publication:** 2023-09-22
- **Finding:** Researchers documented repeated targeting of a former Egyptian MP, including network injection. They attributed the network injection to the Egyptian government with high confidence.
- **Affected layer:** Network-facing software
- **Lesson:** Network control can create additional opportunities to target a device.
- **Limitation:** The 2023 report distinguishes targeting attempts from an earlier confirmed infection.
- [Original documentation](https://citizenlab.ca/research/predator-in-the-wires-ahmed-eltantawy-targeted-with-predator-spyware-after-announcing-presidential-ambitions/)

### Watering-hole campaigns

- **Institution:** Google TAG
- **Incident / discovery:** Nov 2023–Jul 2024
- **Publication:** 2024-08-29
- **Finding:** Google reported campaigns on compromised Mongolian government websites that targeted older mobile software with already-patched vulnerabilities.
- **Affected layer:** Browser and session security
- **Lesson:** Browsers and network-facing software require continual maintenance. This case also demonstrates the value of timely updates.
- **Limitation:** The attribution to APT29 was assessed at moderate confidence; this is not a report of a cryptographic break.
- [Original documentation](https://blog.google/threat-analysis-group/state-backed-attackers-and-commercial-surveillance-vendors-repeatedly-use-the-same-exploits/)

### Virtue or Vice?

- **Institution:** Citizen Lab
- **Incident / discovery:** 2024–2025
- **Publication:** 2025-03-19
- **Finding:** Researchers examined Paragon infrastructure and forensic evidence; WhatsApp notified approximately 90 accounts of suspected targeting.
- **Affected layer:** Mobile endpoint
- **Lesson:** Notifications and forensic confirmation are distinct forms of evidence.
- **Limitation:** The notification count is not a confirmed infection count.
- [Original documentation](https://citizenlab.ca/research/a-first-look-at-paragons-proliferating-spyware-operations/)

### Graphite Caught

- **Institution:** Citizen Lab
- **Incident / discovery:** Jan–Feb 2025 (one confirmed infection)
- **Publication:** 2025-06-12
- **Finding:** Forensic findings linked two journalists to Paragon’s Graphite targeting; one device had a confirmed compromise in January and early February.
- **Affected layer:** Compromised endpoint
- **Lesson:** Endpoint threats are not limited to a single spyware vendor. Reducing network-facing trusted code is a meaningful research objective.
- **Limitation:** Targeting and confirmed infection are distinct; the report does not establish universal compromise.
- [Original documentation](https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/)

### Espionage for Repression

- **Institution:** Access Now
- **Incident / discovery:** Oct 2023 and Jan 2024
- **Publication:** 2026-04-08
- **Finding:** Access Now reported attempts to compromise the online accounts of two Egyptian civil-society figures. Neither account was ultimately compromised in those attempts.
- **Affected layer:** Account security
- **Lesson:** Social engineering can target people and accounts rather than cryptography.
- **Limitation:** The researchers could not confidently identify the government behind the campaign.
- [Original documentation](https://www.accessnow.org/mena-phishing-2026/)

### European Parliament espionage

- **Institution:** Citizen Lab
- **Incident / discovery:** During PEGA committee activity
- **Publication:** 2026-07-03
- **Finding:** Citizen Lab confirmed repeated Pegasus infections of a former European Parliament member while serving on its spyware inquiry committee.
- **Affected layer:** Mobile endpoint
- **Lesson:** Sensitive institutional communications can be exposed through personal endpoints.
- **Limitation:** The investigators did not attribute the infections to a particular government.
- [Original documentation](https://citizenlab.ca/research/member-of-committee-investigating-spyware-hacked-with-pegasus/)

### Serbian student activist

- **Institution:** Citizen Lab
- **Incident / discovery:** Dec 2025–Jan 2026
- **Publication:** 2026-09-02
- **Finding:** Citizen Lab and SHARE Foundation reported high-confidence forensic indicators of Pegasus infection through an iMessage zero-click exploit.
- **Affected layer:** Mobile endpoint
- **Lesson:** Advanced surveillance also targets participants in civic movements.
- **Limitation:** The observed infection period does not rule out other infections.
- [Original documentation](https://citizenlab.ca/research/pegasus-spyware-infection-of-serbian-activist/)

### AdFection

- **Institution:** Citizen Lab
- **Incident / discovery:** 2024–2025
- **Publication:** 2026-10-15
- **Finding:** Investigators linked targeted advertising to Candiru infections at Al Jazeera; at least 45 devices were targeted during the campaigns.
- **Affected layer:** Advertising and endpoint
- **Lesson:** Ordinary web content can expose a network-facing computer even without a click.
- **Limitation:** The number of targeted devices is not the number confirmed infected; the incidents occurred before the 2026 report.
- [Original documentation](https://citizenlab.ca/research/how-discover-tech-turned-targeted-ads-into-a-pipeline-for-spyware/)

## Source library

Bibliographic and short source descriptions from the interactive edition. Sources are references for evaluation; their inclusion does not constitute endorsement or independent validation of this project.

### Google GTIG · AI-assisted exploitation

- **Category:** incident
- **Date:** 2026-05-11
- **Description:** GTIG reports an observed zero-day it assesses was developed with AI; this is an assessment, not a general claim.
- [Original documentation](https://cloud.google.com/blog/topics/threat-intelligence/ai-vulnerability-exploitation-initial-access)

### Google GTIG · DarkSword

- **Category:** incident
- **Date:** 2026-03-18
- **Description:** Report on a full-chain iOS exploit using multiple zero-days.
- [Original documentation](https://cloud.google.com/blog/topics/threat-intelligence/darksword-ios-exploit-chain)

### Citizen Lab · BLASTPASS

- **Category:** incident
- **Date:** 2023-09-07
- **Description:** A zero-click, zero-day iPhone exploit; publication September 2023.
- [Original documentation](https://citizenlab.ca/blastpass-nso-group-iphone-zero-click-zero-day-exploit-captured-in-the-wild/)

### Citizen Lab · FORCEDENTRY

- **Category:** incident
- **Date:** 2021-09-13
- **Description:** A zero-click spyware exploit documented in the wild.
- [Original documentation](https://citizenlab.ca/research/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/)

### Wegman & Carter · New Hash Functions and Their Use in Authentication and Set Equality

- **Category:** foundation
- **Date:** 1981
- **Description:** Universal hashing and authentication.
- [Original documentation](https://doi.org/10.1016/0022-0000(81)90033-7)

### Claude E. Shannon · Communication Theory of Secrecy Systems

- **Category:** foundation
- **Date:** 1949
- **Description:** Mathematical foundation of perfect secrecy.
- [Original documentation](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x)

### NIST · IR 8547

- **Category:** standard
- **Date:** 2026-10-27
- **Description:** Final transition roadmap from quantum-vulnerable public-key standards to PQC; this does not establish a practical break of PQC.
- [Original documentation](https://csrc.nist.gov/pubs/ir/8547/final)

### NIST · SP 800-88 Rev. 2

- **Category:** standard
- **Date:** 2025
- **Description:** Media sanitization guidance; flash storage requires careful verification.
- [Original documentation](https://csrc.nist.gov/pubs/sp/800/88/r2/final)

### NIST · FIPS 203

- **Category:** standard
- **Date:** 2024
- **Description:** ML-KEM: standardized post-quantum key encapsulation under computational assumptions.
- [Original documentation](https://csrc.nist.gov/pubs/fips/203/final)

### NIST · SP 800-90B

- **Category:** standard
- **Date:** 2018
- **Description:** Entropy source design and validation; not an automatic proof of OTP quality.
- [Original documentation](https://csrc.nist.gov/pubs/sp/800/90/b/final)

### IETF · RFC 4949

- **Category:** standard
- **Date:** 2007
- **Description:** Established RED/BLACK security terminology.
- [Original documentation](https://datatracker.ietf.org/doc/html/rfc4949)

### Tails · Using untrusted computers

- **Category:** tool
- **Date:** n.d.
- **Description:** Official English documentation strings explain firmware and physical hardware compromises.
- [Original documentation](https://translate.tails.net/projects/tails/wikisrcdocaboutwarningscomputerpo/en/)

### Signal · Post-Quantum Ratchets

- **Category:** tool
- **Date:** 2025
- **Description:** Official SPQR announcement: quantum resilience with forward secrecy and post-compromise recovery goals.
- [Original documentation](https://signal.org/blog/spqr/)

### Qubes OS · Security design goals

- **Category:** tool
- **Date:** —
- **Description:** Security by compartmentalization, documented by the project.
- [Original documentation](https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html)

### Tor Project · Browser safety

- **Category:** tool
- **Date:** —
- **Description:** Official guidance describes limits of anonymity protections.
- [Original documentation](https://support.torproject.org/tor-browser/security/using-tb-safely/)

### SimpleX · Security policy

- **Category:** tool
- **Date:** —
- **Description:** Project threat model and vulnerability scope.
- [Original documentation](https://simplex.chat/security/)

### Citizen Lab · The Great iPwn

- **Category:** incident
- **Date:** 2020-12-20
- **Description:** Incident: July-August 2020. Citizen Lab documented Pegasus infections on 36 Al Jazeera staff phones; the report identifies the suspected zero-click chain.
- [Original documentation](https://citizenlab.ca/research/the-great-ipwn-journalists-hacked-with-suspected-nso-group-imessage-zero-click-exploit/)

### Citizen Lab · Triple Threat

- **Category:** incident
- **Date:** 2023-04-18
- **Description:** Forensic analysis identified three Pegasus zero-click chains used during 2022 against civil-society targets.
- [Original documentation](https://citizenlab.ca/research/nso-groups-pegasus-spyware-returns-in-2022/)

### Google TAG · Watering-hole campaigns

- **Category:** incident
- **Date:** 2024-08-29
- **Description:** Google reported campaigns on compromised Mongolian government websites that targeted older mobile software with already-patched vulnerabilities.
- [Original documentation](https://blog.google/threat-analysis-group/state-backed-attackers-and-commercial-surveillance-vendors-repeatedly-use-the-same-exploits/)

### Citizen Lab · Graphite Caught

- **Category:** incident
- **Date:** 2025-06-12
- **Description:** Forensic findings linked two journalists to Paragon’s Graphite targeting; one device had a confirmed compromise in January and early February.
- [Original documentation](https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/)

### NIST · What is post-quantum cryptography?

- **Category:** standard
- **Date:** 2024
- **Description:** Overview of quantum risk and harvest-now-decrypt-later.
- [Original documentation](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)

### Citizen Lab · The Million Dollar Dissident

- **Category:** incident
- **Date:** 2016-08-24
- **Description:** Researchers analyzed an attempted Pegasus intrusion targeting a human rights defender in the UAE and reproduced the attack on a test device.
- [Original documentation](https://citizenlab.ca/research/million-dollar-dissident-iphone-zero-day-nso-group-uae/)

### Citizen Lab · Hide and Seek

- **Category:** incident
- **Date:** 2018-09-18
- **Description:** Internet measurements identified suspected Pegasus infrastructure and operations associated with 45 countries.
- [Original documentation](https://citizenlab.ca/research/hide-and-seek-tracking-nso-groups-pegasus-spyware-to-operations-in-45-countries/)

### Citizen Lab · Pegasus vs. Predator

- **Category:** incident
- **Date:** 2021-12-16
- **Description:** Forensic analysis confirmed Predator infections in two devices; one was also infected with Pegasus.
- [Original documentation](https://citizenlab.ca/research/pegasus-vs-predator-dissidents-doubly-infected-iphone-reveals-cytrox-mercenary-spyware/)

### Citizen Lab · Predator in the Wires

- **Category:** incident
- **Date:** 2023-09-22
- **Description:** Researchers documented repeated targeting of a former Egyptian MP, including network injection. They attributed the network injection to the Egyptian government with high confidence.
- [Original documentation](https://citizenlab.ca/research/predator-in-the-wires-ahmed-eltantawy-targeted-with-predator-spyware-after-announcing-presidential-ambitions/)

### Access Now · Espionage for Repression

- **Category:** incident
- **Date:** 2026-04-08
- **Description:** Access Now reported attempts to compromise the online accounts of two Egyptian civil-society figures. Neither account was ultimately compromised in those attempts.
- [Original documentation](https://www.accessnow.org/mena-phishing-2026/)

### Amnesty International · Pegasus forensic methodology

- **Category:** incident
- **Date:** 2021-07-18
- **Description:** Mobile forensic research and methodology for detecting traces of Pegasus.
- [Original documentation](https://www.amnesty.org/en/documents/doc10/4487/2021/en/)

### IETF · RFC 4086

- **Category:** foundation
- **Date:** 2005
- **Description:** Randomness requirements for security and pitfalls of insufficient entropy.
- [Original documentation](https://www.rfc-editor.org/info/rfc4086/)

### NIST · FIPS 204

- **Category:** standard
- **Date:** 2024-08-13
- **Description:** ML-DSA digital signature standard.
- [Original documentation](https://csrc.nist.gov/pubs/fips/204/final)

### NIST · FIPS 205

- **Category:** standard
- **Date:** 2024-08-13
- **Description:** SLH-DSA stateless hash-based signature standard.
- [Original documentation](https://csrc.nist.gov/pubs/fips/205/final)

### Signal · Double Ratchet specification

- **Category:** tool
- **Date:** n.d.
- **Description:** Ratchet protocol design and protection against later key compromise.
- [Original documentation](https://signal.org/docs/specifications/doubleratchet/)

### SimpleX · Chat protocol

- **Category:** tool
- **Date:** n.d.
- **Description:** Technical message formats and protocol definitions.
- [Original documentation](https://simplex.chat/docs/protocol/simplex-chat.html)

### Tor · Remaining attacks on onion routing

- **Category:** tool
- **Date:** n.d.
- **Description:** Official discussion of traffic correlation and timing limitations.
- [Original documentation](https://support.torproject.org//about-tor/security/attacks-on-onion-routing/)

### Qubes OS · FAQ

- **Category:** tool
- **Date:** n.d.
- **Description:** Compartmentalization and the role of the hypervisor.
- [Original documentation](https://doc.qubes-os.org/en/latest/introduction/faq.html)

### Citizen Lab · WhatsApp targeting

- **Category:** incident
- **Date:** 2019-10-29
- **Description:** Researchers identified more than 100 civil-society members targeted in the WhatsApp spyware campaign.
- [Original documentation](https://citizenlab.ca/research/nso-q-cyber-technologies-100-new-abuse-cases/)

### Citizen Lab · From Pearl to Pegasus

- **Category:** incident
- **Date:** 2021-08-24
- **Description:** Forensic analysis identified nine Bahraini activists whose iPhones were compromised; some cases involved zero-click exploits.
- [Original documentation](https://citizenlab.ca/research/bahrain-hacks-activists-with-nso-group-zero-click-iphone-exploits/)

### Google TAG · Android Predator campaigns

- **Category:** incident
- **Date:** 2022-05-19
- **Description:** Google documented three campaigns targeting Android users and assessed with high confidence that Cytrox packaged the exploits.
- [Original documentation](https://blog.google/threat-analysis-group/protecting-android-users-from-0-day-attacks/)

### Citizen Lab · Sweet QuaDreams

- **Category:** incident
- **Date:** 2023-04-11
- **Description:** Investigators identified at least five civil-society victims and evidence of a suspected iOS zero-click mechanism associated with QuaDream.
- [Original documentation](https://citizenlab.ca/research/spyware-vendor-quadream-exploits-victims-customers/)

### Citizen Lab · Virtue or Vice?

- **Category:** incident
- **Date:** 2025-03-19
- **Description:** Researchers examined Paragon infrastructure and forensic evidence; WhatsApp notified approximately 90 accounts of suspected targeting.
- [Original documentation](https://citizenlab.ca/research/a-first-look-at-paragons-proliferating-spyware-operations/)

### Citizen Lab · European Parliament espionage

- **Category:** incident
- **Date:** 2026-07-03
- **Description:** Citizen Lab confirmed repeated Pegasus infections of a former European Parliament member while serving on its spyware inquiry committee.
- [Original documentation](https://citizenlab.ca/research/member-of-committee-investigating-spyware-hacked-with-pegasus/)

### Citizen Lab · Serbian student activist

- **Category:** incident
- **Date:** 2026-09-02
- **Description:** Citizen Lab and SHARE Foundation reported high-confidence forensic indicators of Pegasus infection through an iMessage zero-click exploit.
- [Original documentation](https://citizenlab.ca/research/pegasus-spyware-infection-of-serbian-activist/)

### Citizen Lab · AdFection

- **Category:** incident
- **Date:** 2026-10-15
- **Description:** Investigators linked targeted advertising to Candiru infections at Al Jazeera; at least 45 devices were targeted during the campaigns.
- [Original documentation](https://citizenlab.ca/research/how-discover-tech-turned-targeted-ads-into-a-pipeline-for-spyware/)

### NIST · SP 800-90C

- **Category:** standard
- **Date:** 2025
- **Description:** Random bit generator constructions combining entropy sources with generator mechanisms. A deterministic expansion alone does not supply fresh OTP entropy.
- [Original documentation](https://csrc.nist.gov/pubs/sp/800/90/c/final)

### NIST · SP 800-193

- **Category:** standard
- **Date:** 2018
- **Description:** Guidelines for protecting, detecting unauthorized changes to and recovering platform firmware.
- [Original documentation](https://csrc.nist.gov/pubs/sp/800/193/final)

### Signal · PQXDH specification

- **Category:** tool
- **Date:** 2023
- **Description:** Post-quantum key agreement specification and its security assumptions.
- [Original documentation](https://signal.org/docs/specifications/pqxdh/)

### Signal · Sealed sender

- **Category:** tool
- **Date:** 2018-10-29
- **Description:** Design intended to reduce sender metadata available to the service.
- [Original documentation](https://signal.org/blog/sealed-sender/)

### Google TAG · Buying Spying

- **Category:** incident
- **Date:** 2024
- **Description:** Research into the commercial surveillance vendor ecosystem, rather than a count of all victims.
- [Original documentation](https://blog.google/threat-analysis-group/commercial-surveillance-vendors-google-tag-report/)

### Google TAG · Spyware vendors use 0-days and n-days

- **Category:** incident
- **Date:** 2023
- **Description:** Reported campaigns targeting mobile platforms using both newly discovered and previously patched vulnerabilities.
- [Original documentation](https://blog.google/threat-analysis-group/spyware-vendors-use-0-days-and-n-days-against-popular-platforms/)

### Google TAG · Efforts to counter spyware

- **Category:** incident
- **Date:** 2022-07-27
- **Description:** Congressional testimony on the commercial spyware market and defensive efforts.
- [Original documentation](https://blog.google/threat-analysis-group/googles-efforts-to-identify-and-counter-spyware/)

### STMicroelectronics · STM32H743ZI

- **Category:** tool
- **Date:** n.d.
- **Description:** Manufacturer specifications for the candidate RED MCU; hardware and firmware must still be reviewed.
- [Original documentation](https://www.st.com/en/microcontrollers-microprocessors/stm32h743zi.html)

### STMicroelectronics · UM2407 Rev 6 (MB1364)

- **Category:** tool
- **Date:** 2026-04
- **Description:** Development board includes network and debug interfaces, so it is not the final RED platform.
- [Original documentation](https://www.st.com/resource/en/user_manual/um2407-stm32h7-nucleo144-board-stmicroelectronics.pdf)

### Raspberry Pi · Zero 2 W

- **Category:** tool
- **Date:** n.d.
- **Description:** Development board with wireless LAN and Bluetooth; not the restricted production BLACK design.
- [Original documentation](https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/)

### Raspberry Pi · Zero

- **Category:** tool
- **Date:** n.d.
- **Description:** Alternative bench board; no integrated wireless, still includes unused interfaces.
- [Original documentation](https://www.raspberrypi.com/products/raspberry-pi-zero/)

### SIMCom · SIM7600 family

- **Category:** tool
- **Date:** n.d.
- **Description:** Cellular module family with GNSS; deferred under the stricter component requirements.
- [Original documentation](https://www.simcom.com/product/SIM7600.html)

### Broadcom · AFBR-1624Z

- **Category:** tool
- **Date:** n.d.
- **Description:** 650 nm optical transmitter candidate for independent short fiber paths.
- [Original documentation](https://www.broadcom.com/products/fiber-optic-modules-components/industrial/industrial-control-general-purpose/650nm/afbr-1624z)

### Broadcom · AFBR-2624Z

- **Category:** tool
- **Date:** n.d.
- **Description:** Matching optical receiver candidate; integration requires electrical and optical validation.
- [Original documentation](https://www.broadcom.com/products/fiber-optic-modules-components/industrial/industrial-control-general-purpose/650nm/afbr-2624z)

### Waveshare · WM8960 Audio Board

- **Category:** tool
- **Date:** n.d.
- **Description:** Audio codec module documentation, including local audio control and data interfaces.
- [Original documentation](https://www.waveshare.com/wiki/WM8960_Audio_Board)

### Waveshare · 3.5inch Capacitive Touch LCD

- **Category:** tool
- **Date:** n.d.
- **Description:** Candidate 320 × 480 display with separate display and touch interfaces.
- [Original documentation](https://www.waveshare.com/wiki/3.5inch_Capacitive_Touch_LCD)

### STMicroelectronics · STM32CubeH7

- **Category:** tool
- **Date:** n.d.
- **Description:** MCU firmware package, proposed only as a minimal reviewed subset without networking in RED.
- [Original documentation](https://www.st.com/en/embedded-software/stm32cubeh7.html)

### IETF · RFC 6716: Opus audio codec

- **Category:** standard
- **Date:** 2012-09
- **Description:** Candidate voice codec reference: frame duration, bit rate and coding tradeoffs. Embedded performance must be measured.
- [Original documentation](https://www.rfc-editor.org/info/rfc6716/)

### Microchip · Getting Started with USART

- **Category:** tool
- **Date:** n.d.
- **Description:** An 8N1 serial character consists of ten line bits per eight data bits. This is a framing assumption, not a measured optical link.
- [Original documentation](https://onlinedocs.microchip.com/oxy/GUID-78D70ED6-D060-4984-8F25-B119A2A89ABB-en-US-3/GUID-BA123D56-04C4-40CB-93D5-644DF3FD9C1D.html)

### STMicroelectronics · STM32H743/753 memory architecture

- **Category:** tool
- **Date:** n.d.
- **Description:** Manufacturer overview: Cortex-M7, up to 480 MHz, split SRAM banks and 1–2 MB flash in the family.
- [Original documentation](https://www.st.com/en/microcontrollers-microprocessors/stm32h743-753.html)

### Raspberry Pi · Zero board documentation

- **Category:** tool
- **Date:** n.d.
- **Description:** Published Zero 2 W board dimensions and memory; dimensions exclude installation clearance.
- [Original documentation](https://www.raspberrypi.com/documentation/computers/zero.html)

### Waveshare · 3.5inch Capacitive Touch LCD dimensions

- **Category:** tool
- **Date:** n.d.
- **Description:** Manufacturer lists the 61 × 92.44 mm module and 48.96 × 73.44 mm display area.
- [Original documentation](https://www.waveshare.com/product/3.5inch-capacitive-touch-lcd.htm)

### Lampert et al. · Robust, Low-Cost, Auditable Random Number Generation for Embedded System Security

- **Category:** Physical entropy research
- **Date:** 2016
- **Description:** Discrete avalanche-noise entropy generator for embedded devices. Relevant to inspectable source design; the otpphone output rate and security assumptions require separate evaluation.
- [Original documentation](https://sing.stanford.edu/site/assets/publications/rng-sensys16.pdf)

### Barak et al. · Leftover Hash Lemma, Revisited

- **Category:** Randomness extraction
- **Date:** 2011
- **Description:** Universal-hash extraction, entropy loss and seed length. Use only results with explicitly satisfied information-theoretic assumptions; deterministic expansion does not create new pad entropy.
- [Original documentation](https://eprint.iacr.org/2011/088)

### PCLOB · US surveillance oversight

- **Category:** Oversight archive
- **Date:** 2013 onward (oversight archive)
- **Description:** Official oversight reports distinguish telephone records from other surveillance programs.
- [Original documentation](https://www.pclob.gov/Oversight)

### Microsoft · WannaCrypt guidance (2017)

- **Category:** Vendor incident response
- **Date:** 2017-05-13
- **Description:** Documentation of the outbreak and the availability of a security patch.
- [Original documentation](https://www.microsoft.com/en-us/msrc/blog/2017/05/customer-guidance-for-wannacrypt-attacks)

### Anthropic · Cryptographic weaknesses (July 2026)

- **Category:** Cryptanalysis research
- **Date:** 2026-07-28
- **Description:** Research on the HAWK signature candidate and a reduced-round AES variant.
- [Original documentation](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)

### NCSC · Post-quantum research assessment (1 Dec 2026)

- **Category:** Government technical assessment
- **Date:** 2026-12-01
- **Description:** Government technical assessment of the lattice result and its implications for deployed ML-KEM and ML-DSA.
- [Original documentation](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)

### Clay Mathematics Institute · P versus NP

- **Category:** Open mathematical problem
- **Date:** Undated
- **Description:** Open mathematical problem concerning the complexity of solving and verifying problems.
- [Original documentation](https://www.claymath.org/millennium/p-vs-np/)

### METR · Task time horizons

- **Category:** Capability benchmark
- **Date:** Live dataset
- **Description:** Measurement of AI agent task completion horizons under specified benchmark conditions.
- [Original documentation](https://metr.org/time-horizons/)

### Dario Amodei · The Adolescence of Technology

- **Category:** Expert perspective
- **Date:** 2026-01
- **Description:** An essay on the risks and opportunities of powerful AI by Anthropic's chief executive.
- [Original documentation](https://darioamodei.com/essay/the-adolescence-of-technology)

### Future of Life Institute · Pause letter (2023)

- **Category:** Policy appeal
- **Date:** 2023-03-22
- **Description:** An open letter calling for a temporary pause in giant AI experiments.
- [Original documentation](https://futureoflife.org/open-letter/pause-giant-ai-experiments/)

### Tails · Limitations

- **Category:** Security documentation
- **Date:** Undated
- **Description:** The project describes limits including untrusted hardware and network anonymity.
- [Original documentation](https://tails.net/doc/about/warnings/index.en.html)

### Classen et al. · Evil Never Sleeps (2022)

- **Category:** Peer-reviewed research
- **Date:** 2022-05-12
- **Description:** Research on low-power wireless chip behavior in selected iPhones after user shutdown.
- [Original documentation](https://arxiv.org/abs/2205.06114)

### SimpleX · Security audit and process (24 November 2026)

- **Category:** Vendor audit report
- **Date:** 2026-11-24
- **Description:** Vendor report on an external audit; review does not prove absence of future flaws.
- [Original documentation](https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html)

### ESET · LoJax (27 September 2018)

- **Category:** Observed firmware compromise
- **Date:** 2018-09-27
- **Description:** ESET documented a UEFI rootkit used in real attacks. Persistence below the operating system can survive ordinary OS reinstallation; this does not establish that every device is compromised.
- [Original documentation](https://www.eset.com/us/about/newsroom/corporate-blog/what-you-need-to-know-about-lojax-the-new-stealthy-malware-from-fancy-bear-1/)

### Kokotajlo et al. · AI 2027 (2025)

- **Category:** Conditional scenario
- **Date:** 2025
- **Description:** Daniel Kokotajlo and coauthors describe hypothetical rapid AI progress and competing outcomes. The scenario's assumptions and timeline are available for critical evaluation.
- [Original documentation](https://ai-2027.com/)

### United Nations · Security Council debate on AI (19 December 2024)

- **Category:** Governance and human rights
- **Date:** 2024-12-19
- **Description:** The Secretary-General discussed surveillance, human rights and human control of force, and called for restrictions on lethal autonomous weapons. The speech documents a governance and human-rights position.
- [Original documentation](https://www.un.org/sg/en/content/sg/statements/2024-12-19/secretary-generals-remarks-the-security-council-artificial-intelligence-bilingual-delivered)

### Session · Communication security scope

- **Category:** Protocol documentation
- **Date:** Reviewed 2026-12-03
- **Description:** End-to-end encryption; the project's documentation describes post-quantum support as a V2 development objective. The V2 upgrade is a development objective. Endpoint trust remains necessary.
- [Original documentation](https://sessionapp.zendesk.com/hc/en-us/articles/4416528570265-What-type-of-encryption-does-Session-use)

### WhatsApp · Communication security scope

- **Category:** Vendor documentation
- **Date:** Reviewed 2026-12-03
- **Description:** Default end-to-end encryption for personal messages and calls; encrypted cloud backups are a separate setting. Published protocol information does not make the entire client independently inspectable. Backups, recipients and compromised endpoints require separate assessment.
- [Original documentation](https://www.whatsapp.com/privacy?lang=en)

### Telegram · Communication security scope

- **Category:** Protocol documentation
- **Date:** Reviewed 2026-12-03
- **Description:** Ordinary cloud chats use client-server encryption; one-to-one Secret Chats use end-to-end encryption. Open client code and published protocol do not turn cloud chats into end-to-end encrypted conversations.
- [Original documentation](https://core.telegram.org/techfaq)

### Instagram · Communication security scope

- **Category:** Contemporaneous reporting
- **Date:** 2026-05-08
- **Description:** Contemporaneous reporting of Meta's removal of optional encrypted direct messaging on 8 May 2026. Transport encryption is distinct from end-to-end encryption. Source: contemporaneous news reporting.
- [Original documentation](https://www.theregister.com/security/2026/05/08/meta-u-turns-on-encryption-push-for-instagram-dms-go-plaintext/5235705)

### NSA · Immediate transition to post-quantum cryptography

- **Category:** Official statement
- **Date:** 2026-12-02
- **Description:** NSA reports disclosures by frontier AI companies affecting some cryptographic systems in use and urges national security system operators to accelerate CNSA 2.0 migration. Firmware signatures and hardware roots of trust are also priorities.
- [Original documentation](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

### ONCD, NSA and CISA · Joint cryptographic security statement

- **Category:** Official statement
- **Date:** 2026-12-02
- **Description:** The agencies describe recent AI-assisted mathematical discoveries and coordinated infrastructure modernization. Their current assessment places the disclosed advances below an immediate, widespread threat to the cryptography concerned; specific discoveries are not detailed in the statement.
- [Original documentation](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

### Eight technology companies · Joint PQC transition statement

- **Category:** Official statement
- **Date:** 2026-12-02
- **Description:** Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle jointly support accelerating adoption of NIST post-quantum standards across the internet.
- [Original documentation](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)

### Christopher Portmann · Key Recycling in Authentication

- **Category:** Scientific foundation
- **Date:** 2014
- **Description:** Composable analysis of authentication with reused hash keys, fresh masks and verification feedback. Relevant to comparing key consumption and cumulative security.
- [Original documentation](https://doi.org/10.1109/TIT.2014.2317312)

### Tomamichel, Schaffner, Smith & Renner · Leftover Hashing Against Quantum Side Information

- **Category:** Scientific foundation
- **Date:** 2011
- **Description:** Extends the leftover hash lemma to quantum side information, using conditional quantum min-entropy and trace distance. Physical source assumptions remain necessary.
- [Original documentation](https://doi.org/10.1109/TIT.2011.2158473)

### Saltzer & Schroeder · The Protection of Information in Computer Systems

- **Category:** Scientific foundation
- **Date:** 1975
- **Description:** Foundational security design principles, including economy of mechanism, fail-safe defaults, complete mediation and least privilege. Applied here as design-review criteria.
- [Original documentation](https://doi.org/10.1109/PROC.1975.9939)

### Bruce Schneier · The NSA Is Breaking Most Encryption on the Internet

- **Category:** Expert commentary
- **Date:** 2013-09-05
- **Description:** Commentary on the Snowden disclosures emphasizing attacks on the systems and institutions around cryptography. Historical expert interpretation.
- [Original documentation](https://www.schneier.com/blog/archives/2013/09/the_nsa_is_brea.html)

### Joanna Rutkowska · Introducing Qubes 1.0!

- **Category:** Expert commentary
- **Date:** 2012-09-03
- **Description:** The Qubes founder explains isolation between Xen virtual machines, minimizing trusted code and the role of user-defined security domains.
- [Original documentation](https://blog.invisiblethings.org/2012/09/03/introducing-qubes-10.html)

### Matthew Green · WhatsApp Encryption, a Lawsuit, and a Lot of Noise

- **Category:** Expert commentary
- **Date:** 2026-02-02
- **Description:** Technical commentary on end-to-end encryption, client trust, backups and metadata. Green considers the sweeping lawsuit allegations unsupported by the evidence presented.
- [Original documentation](https://blog.cryptographyengineering.com/2026/02/02/whatsapp-encryption-a-lawsuit-and-a-lot-of-noise/)

### International AI Safety Report 2026

- **Category:** Scientific assessment
- **Date:** 2026-02
- **Description:** Independent synthesis of research on general-purpose AI capabilities, misuse and loss-of-control risks. Documents cyber capability gains and reported misuse; severe future loss of control depends on capabilities, behavior and deployment conditions.
- [Original documentation](https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026)

### Bletchley Declaration

- **Category:** Intergovernmental declaration
- **Date:** 2023-11-01
- **Description:** International statement recognizing frontier AI safety risks and the importance of research, cooperation and responsible development.
- [Original documentation](https://www.gov.uk/government/publications/ai-safety-summit-2023-the-bletchley-declaration/the-bletchley-declaration-by-countries-attending-the-ai-safety-summit-1-2-november-2023)

### Center for AI Safety · Statement on AI Extinction Risk

- **Category:** Public expert statement
- **Date:** 2023-05-30
- **Description:** Signatories including Geoffrey Hinton and Yoshua Bengio call for mitigating AI extinction risk as a global priority. A statement of concern and priorities.
- [Original documentation](https://safe.ai/work/statement-on-ai-extinction-risk)

### Three Lessons From Threema: Analysis of a Secure Messenger

- **Category:** Peer-reviewed research
- **Date:** 2023
- **Description:** Peer-reviewed analysis of seven attacks against the earlier protocol under three threat models; secure primitives alone do not establish protocol security.
- [Original documentation](https://www.usenix.org/conference/usenixsecurity23/presentation/paterson)

### Threema · Security of Ibex

- **Category:** Protocol documentation
- **Date:** 2023-07
- **Description:** Ibex targets forward secrecy and has undergone formal security analysis.
- [Original documentation](https://threema.com/en/blog/security-proof-ibex)

### Threema and IBM Research: Collaboration for a Quantum-Secure Future

- **Category:** Vendor documentation
- **Date:** 2026-02-24
- **Description:** The IBM Research collaboration aims to integrate post-quantum cryptography; this is not evidence of deployment in every client.
- [Original documentation](https://threema.com/en/blog/quantum-secure-future)

### Threema Apps Shine in External Audit

- **Category:** Vendor audit report
- **Date:** 2026-11-20
- **Description:** External Android and iOS application audit by Assured Security Consultants; findings are limited to the reviewed scope and versions.
- [Original documentation](https://threema.com/en/blog/app-audit-2026)

### Threema · Cryptography Whitepaper

- **Category:** Protocol documentation
- **Date:** 2026-06-26
- **Description:** Documentation of cryptographic algorithms, protocol design and security assumptions.
- [Original documentation](https://threema.com/assets/documents/threema-cryptography-whitepaper.pdf)

### Threema · Open Source

- **Category:** Vendor documentation
- **Date:** n.d.
- **Description:** Open-source clients, end-to-end encryption and identity without a mandatory phone number.
- [Original documentation](https://threema.com/en/why-threema/open-source)

### Matrix · End-to-End Encryption implementation guide

- **Category:** Protocol documentation
- **Date:** n.d.
- **Description:** Federated Matrix communication with Element clients, self-hosting and Olm/Megolm end-to-end encryption in encrypted rooms.
- [Original documentation](https://matrix.org/docs/matrix-concepts/end-to-end-encryption/)

### Matrix · Server-Server API (v1.19)

- **Category:** Protocol documentation
- **Date:** n.d.
- **Description:** Federated Matrix communication with Element clients, self-hosting and Olm/Megolm end-to-end encryption in encrypted rooms.
- [Original documentation](https://spec.matrix.org/v1.19/server-server-api/)

### Matrix · Independent public audit of Vodozemac

- **Category:** Vendor audit report
- **Date:** 2022-05-16
- **Description:** Independent cryptographic and implementation analyses concern the evaluated protocols and versions, not all future releases.
- [Original documentation](https://matrix.org/blog/2022/05/16/independent-public-audit-of-vodozemac-a-native-rust-reference-implementation-of-matrix-end-to-end-encryption/)

### Practically-exploitable Cryptographic Vulnerabilities in Matrix

- **Category:** Peer-reviewed research
- **Date:** 2023
- **Description:** Independent cryptographic and implementation analyses concern the evaluated protocols and versions, not all future releases.
- [Original documentation](https://kclpure.kcl.ac.uk/portal/en/publications/practically-exploitable-cryptographic-vulnerabilities-in-matrix/)

### Briar · How it works and threat model

- **Category:** Security documentation
- **Date:** n.d.
- **Description:** Peer-to-peer encrypted messaging over Tor or local Bluetooth and Wi-Fi, without a mandatory central server.
- [Original documentation](https://briarproject.org/how-it-works/)

### OTF · Briar Security Audit

- **Category:** Security documentation
- **Date:** 2024
- **Description:** Security reviews and subsequent fixes concern specific Briar protocols and client versions.
- [Original documentation](https://www.opentech.fund/security-safety-audits/briar-security-audit/)

### Briar · Three security issues found and fixed

- **Category:** Vendor incident response
- **Date:** 2023-05-24
- **Description:** Security reviews and subsequent fixes concern specific Briar protocols and client versions.
- [Original documentation](https://briarproject.org/news/2023-three-security-issues-found-and-fixed/)

### Briar · Maintenance mode

- **Category:** Vendor documentation
- **Date:** 2026-07-09
- **Description:** The project announced maintenance mode in July 2026, focusing on essential fixes.
- [Original documentation](https://www.briarproject.org/news/2026-maintenance-mode/)

### Delta Chat · Technical FAQ

- **Category:** Vendor documentation
- **Date:** n.d.
- **Description:** OpenPGP encryption, SecureJoin contact verification and decentralized chatmail relays.
- [Original documentation](https://delta.chat/en/help)

### SecureJoin · Protecting chat messaging against network adversaries

- **Category:** Protocol documentation
- **Date:** n.d.
- **Description:** OpenPGP encryption, SecureJoin contact verification and decentralized chatmail relays.
- [Original documentation](https://securejoin.delta.chat/en/latest/index.html)

### Cryptographic Analysis of Delta Chat

- **Category:** Peer-reviewed research
- **Date:** 2024
- **Description:** Research on SecureJoin and related implementations identified security issues; the project reported fixes.
- [Original documentation](https://www.usenix.org/conference/usenixsecurity24/presentation/song-yuanming)

### Delta Chat · Hardening Guaranteed End-to-End encryption

- **Category:** Vendor incident response
- **Date:** 2024-03-25
- **Description:** Research on SecureJoin and related implementations identified security issues; the project reported fixes.
- [Original documentation](https://delta.chat/en/2024-03-25-crypto-analysis-securejoin)

### Delta Chat · Security hardening and Autocrypt v2

- **Category:** Vendor documentation
- **Date:** 2026-11-07
- **Description:** In November 2026 the project reported PQC support but not yet active sending with it.
- [Original documentation](https://delta.chat/en/2026-11-07-pin-messages-and-multi-relay-onboarding)

### GrapheneOS · Features overview

- **Category:** Security documentation
- **Date:** Undated
- **Description:** GrapheneOS hardens Android through exploit mitigations, application isolation and hardware-backed protections on supported devices.
- [Original documentation](https://grapheneos.org/features)

### GrapheneOS · Frequently asked questions

- **Category:** Security documentation
- **Date:** Undated
- **Description:** The project documents verified boot, storage encryption and hardware-backed attestation; these mechanisms have specific trust assumptions.
- [Original documentation](https://grapheneos.org/faq)
