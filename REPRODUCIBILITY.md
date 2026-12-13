# Reproducibility and verification plan

The [technical register](TECHNICAL-REGISTER.md) defines proposed requirements and candidate parts. This crosswalk identifies evidence needed to qualify a physical implementation. Use synthetic test vectors and non-secret media. No gate below has been completed.

| Gate | Register records | Required evidence | Reject if |
| --- | --- | --- | --- |
| G1: Physical boundary | HW-01, HW-02, HW-03, HW-04 | Versioned schematics, component inventory, mechanical drawings, isolation and power measurements across operating and service states | Unintended conductive path, unapproved peripheral or unsafe power state |
| G2: Entropy | CR-01, ENT-01 | Raw-sample acquisition, source model, environmental characterization, justified conditional min-entropy bound, extractor and seed assumptions, net secret-bit rate and fault behavior | Source assumptions or output bound unjustified; detected failure permits new reserve use |
| G3: Authentication and framing | CR-03, SW-01 | Frame format, authenticated field list, construction-specific forgery bound including cumulative attempts, independent vectors, malformed-input and replay rejection tests | Unauthenticated payload reaches sensitive decoder; claimed bound omits attempts or key use |
| G4: Reservation and pairing | CR-01, CR-02, PAIR-01 | Reserve-state format; direction and purpose separation; interrupted-transfer, rollback and duplicate-transfer traces; peer identity and transfer evidence | Any pad position or single-use authentication mask is reused, including after recovery; peer disagreement does not fail closed |
| G5: Local retirement | HW-05 | Media inventory, residual-copy assessment, independent recovery and safety review with non-secret samples, remote peer retirement policy | Retired material can be reused; declared sanitization objective unverified or control creates unacceptable hazard |
| G6: Firmware lifecycle, voice and integration | SW-02, SW-03, OP-01, OP-02 | Separate firmware build and release manifests, offline RED update authorization and rollback tests, codec configuration, sustained throughput, latency/loss distributions, power and thermal measurements, attack-surface review, user comprehension and independent review | Unapproved RED update accepted, declared budgets missed or earlier security gate undermined |

## Concrete qualification scenarios

These are proposed experiment families. Declare numerical thresholds and equipment before testing. All inputs used during development must be non-secret.

| Scenario | Experiment | Reject if |
| --- | --- | --- |
| G1-A: Boundary states | Inspect independent power, charging, service and fault states; measure isolation with suitable calibrated equipment. Compare against the versioned schematic and interface inventory. | An unintended conductive or peripheral path exists. |
| G2-A: Entropy failure | Use synthetic input fixtures for stuck, repeated and interrupted source output; independently characterize the physical source across its declared operating envelope. | New secret reserve is approved after a detected failure, or the entropy bound lacks justification. |
| G3-A: Frame rejection | With synthetic keys, test truncated, duplicated, out-of-order and invalid-tag frames. Instrument the boundary between authentication and sensitive decoding; track failed attempts against the chosen construction's budget. | Unauthenticated payload reaches sensitive decoding, replay is accepted or attempt accounting can be bypassed. |
| G4-A: Interrupted reservations | Interrupt before and after persistent reservation, encryption and transmission. Restore an earlier storage snapshot and test duplicate provisioning. Record every allocated range using synthetic identifiers. | Any previously reserved range becomes available again, or unverified state allows communication to resume. |
| G5-A: Retirement and recovery | Use non-secret sample media, inventory all copies and inspect retirement across reboot, recovery and peer re-pairing. Independently evaluate residual data and safe handling. | Retired material becomes eligible for use or the declared residual-data objective is unverified. |
| G6-A: Firmware lifecycle | Test unauthorized, corrupted, older and interrupted RED update candidates with non-secret fixtures. Verify independent release authorization, recovery state and preservation of key retirement. Treat boot code, debug interfaces and update tooling as part of RED trust. | Unauthorized code executes, uncertain reserve state is reused or recovery bypasses authorization. |

### Crash consistency and rollback resistance

A journal on the same replaceable medium can help recover from a power loss. If an attacker restores every state input to an earlier snapshot, software reading only those inputs cannot distinguish that snapshot from the original state. For this threat model, continued use requires an independent trustworthy freshness anchor or retirement of the affected reserve. The anchor, its endurance and its recovery behavior remain design questions.

### Firmware trust across generations

A firmware signature scheme has its own assumptions. The RED update path must be isolated, explicitly authorized and reviewed independently from payload confidentiality. NIST SP 800-193 organizes firmware resilience around protection, detection and recovery. We adopt those categories as research guidance; the device-specific trust root and update policy remain open. [NIST SP 800-193](https://csrc.nist.gov/pubs/sp/800/193/final).

## Measurement record

Retain the requirement identifier, device and board revisions, firmware and test-harness commits, configuration, equipment and calibration, predeclared acceptance criteria, raw non-secret observations, analysis script, result, deviations and reviewer. Report failed runs and exclusions as well as successful runs.

## Composition and evidence limits

Perfect secrecy is an ideal mathematical theorem. The physical entropy source requires justified distribution and side-information assumptions; authentication requires a separate bound. Account for both and for declared leakage in the combined protocol. Electrical isolation alone does not establish parser integrity or resistance to physical and side-channel attacks. A passing website test is not physical security evidence.

All six physical-device gates remain open. The final protocol, schematic, firmware, entropy module and validated integration are not yet available.


## Authentication candidate checks

The [independent per-frame candidate](WHITEPAPER.md#independent-per-frame-authentication-candidate) separates the fresh hash key and tag mask from each other and from the pad. G3/G4 qualification must check injective framing, index-to-key allocation, a single authorized verification per index, atomic retirement of rejected attempts, and the absence of state reuse after interruption. Loss/reordering behavior must be specified before selecting a production protocol. A small-field exhaustive polynomial-root test checks the mathematical model, not a GF(2^128) implementation or device.

## Optional KDC extension qualification

This is a separate, proposed qualification scope. The existing six device gates and thirteen core requirements remain unchanged and open; these additional experiments do not imply a new implemented protocol.

| Proposed test | Evidence / rejection condition |
| --- | --- |
| Enrollment and authorization | Test synthetic identities, colliding names, malicious directory substitution and mismatched peer/authority bindings. Reject if a username alone, an unauthenticated request or a single party's consent can activate a pair. |
| Distribution and state | Track synthetic per-link and per-pair allocations and authentication material; exercise retries, replays, cancellation, interruptions and restored snapshots. Reject any allocation reuse, inconsistent activation, ambiguous direction or silent retry with an exhausted reserve. |
| Vault boundary | Review physical access, radio/network hardware, controlled data paths, trusted firmware, parsing, shielding and all maintenance/recovery states. Reject any unapproved path to secret material or unsupported isolation claim. |
| Retirement | Inventory recoverable copies of delivered keys and wrapping material, including backups, caches and transient state. Independently assess residual data with non-secret fixtures; reject any unverified erasure claim. |
| Trust transition | Exercise direct and center-derived associations on the same synthetic device. Verify independent reserves, RED-owned indication, explicit authorization and irreversible retirement of the old association; reject a silent downgrade. |
| Confidentiality and capacity | Specify the adversary's view (including a malicious or later-compromised center), entropy and forgery bounds, fixed-length payload scope and resource accounting. Reject unsupported center-independent secrecy, unlimited key expansion or hidden computational fallback claims. |

Formal protocol analysis, implementation review, measured isolation, operational governance and independent hardware testing are required before any use with sensitive communications. No results are claimed.
