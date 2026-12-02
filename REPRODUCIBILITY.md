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

## Measurement record

Retain the requirement identifier, device and board revisions, firmware and test-harness commits, configuration, equipment and calibration, predeclared acceptance criteria, raw non-secret observations, analysis script, result, deviations and reviewer. Report failed runs and exclusions as well as successful runs.

## Composition and evidence limits

Perfect secrecy is an ideal mathematical theorem. The physical entropy source requires justified distribution and side-information assumptions; authentication requires a separate bound. Account for both and for declared leakage in the combined protocol. Electrical isolation alone does not establish parser integrity or resistance to physical and side-channel attacks. A passing website test is not physical security evidence.

All six physical-device gates remain open. The final protocol, schematic, firmware, entropy module and validated integration are not yet available.
