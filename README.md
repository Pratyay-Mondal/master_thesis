# AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms

[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)
[![Unit Tests: 78/78 Passing](https://img.shields.io/badge/Unit%20Tests-78%2F78%20Passing-brightgreen.svg)](#reproduction--verification)
[![EU AI Act: Article 50](https://img.shields.io/badge/EU%20AI%20Act-Article%2050-blue.svg)](#key-empirical-findings)

**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence  
**Institution:** Faculty of Applied Computer Sciences and Humanities, Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)  
**Supervisors:** Prof. Dr. Markus Oermann (Primary Supervisor), Prof. Dr. Ivan Yamshchikov (Secondary Supervisor)

---

## Repository Directory Map

| Directory | Purpose | Status |
|:---|:---|:---:|
| [`docs/proposal/`](docs/proposal/) | Archived thesis proposal (`proposal.md`, PDF, and byte-identical `proposal.docx` copies kept without deletion). | Archived |
| [`docs/colloquium/`](docs/colloquium/) | Colloquium speaking scripts and progress notes. | Archived |
| [`docs/month_1/`](docs/month_1/) | Research plan, legal doctrinal analysis (EU AI Act Art. 50), C2PA & SynthID-Text survival/perturbation scripts (`scripts/legacy_root_wrappers/` holds former root shims), bibliography, and `tool_requirements_v01.md`. | Frozen (`v1.0-thesis`) |
| [`references/`](references/) | Organized reference index ([`references/README.md`](references/README.md)), Git-tracked official EU PDFs (`eu_official/`), and gitignored third-party copyrighted PDFs (`local_pdfs/`). | Curated |
| [`month_2_engineering/`](month_2_engineering/) | Manifest V3 Chrome extension (**AI Transparency & Provenance Validator**): `FR-01`–`FR-04`, GDPR `NFR-01` proxy, 4-state mock testbeds, and 78 unit tests (`v1.2.1-ux`). | `v1.2.1-ux` |
| [`month_3_evaluation/`](month_3_evaluation/) | Empirical evaluation workspace: Wave 1 (`raw_logs/`, $N = 12$ mock + $N = 144$ live), Wave 2 (`raw_logs_v1_1_post_dec2/`, $N = 1,272$ live), `analyze_audit_logs.py`, 300-DPI figures, and [`detector_verification/`](month_3_evaluation/detector_verification/). | Waves 1 & 2 Frozen |
| [`month_4_thesis/`](month_4_thesis/) | Legal-technical synthesis, chapter mapping, tripartite policy framework, defense outline, usability protocol, and anonymized peer feedback (`P1`–`P8`). | Active |
| [`documentation/`](documentation/) | Standalone CC BY-NC 4.0 manuals (`MONTH_1`–`MONTH_4`), [`WAVE_2_EMPIRICAL_ADDENDUM.md`](documentation/WAVE_2_EMPIRICAL_ADDENDUM.md), [`PEER_FEEDBACK_DOCUMENTATION.md`](documentation/PEER_FEEDBACK_DOCUMENTATION.md), and [`DETECTOR_CAPABILITY_AUDIT.md`](documentation/DETECTOR_CAPABILITY_AUDIT.md). | Active |
| [`thesis_manuscript/`](thesis_manuscript/) | Clean manuscript drafting workspace (`00_frontmatter.md` – `06_conclusion_future_work.md`, `bibliography.bib`). | Active Writing |

---

## Key Empirical Findings

Across **two live audit waves ($N = 1,416$ items total: Wave 1 `v1.0-thesis` $N = 144$ + Wave 2 `v1.1-detection` $N = 1,272$)** plus a **controlled ground-truth benchmark ($N = 12$, Macro $F_1 = 1.0000$)**:

1. **100% In-the-Wild C2PA Stripping:** **$515/515$ ($100.0\%$)** of audited live media images (`46/46` Wave 1; `469/469` Wave 2) lacked surviving C2PA JUMBF manifests.
2. **Partial Public-Feed Disclosure Shift:** Native Meta AI labels rose from **`0.0%` ($0/70$)** in Wave 1 to **`16.95%` ($80/472$)** on public Facebook/Instagram feeds in Wave 2 (joint `v1.1` `"AI content"` regex + post-2 Dec 2026 rollout effect), while WhatsApp Web remained **`0.0%` ($0/874$)**.
3. **91.74% Micro-Span Watermarking Dead Zone:** **$1,299/1,416$** items (`75.69%` Wave 1; `93.55%` Wave 2) fell below the $50$-token threshold.
4. **Client-Side Latency (`NFR-02`):** `p95` remained below `200 ms` in both waves (`187 ms` Wave 1, max `192 ms`; `184 ms` Wave 2, 9 tail outliers up to `370 ms`).

---

## Reproduction & Verification

```bash
# 1. Run all 78 extension unit tests (Node.js built-in test runner)
npm --prefix month_2_engineering test

# 2. Run the honest detector capability verification suite
node month_3_evaluation/detector_verification/verify_all_techniques.mjs

# 3. Recompute Wave 1 baseline tables and 300-DPI figures
python3 month_3_evaluation/scripts/analyze_audit_logs.py

# 4. Recompute Wave 2 post-2 Dec 2026 tables and 300-DPI figures
python3 month_3_evaluation/scripts/analyze_audit_logs.py \
  --input-dir month_3_evaluation/raw_logs_v1_1_post_dec2 \
  --output-dir month_3_evaluation/results_v1_1_post_dec2
```

- Detector Capability Audit: [`documentation/DETECTOR_CAPABILITY_AUDIT.md`](documentation/DETECTOR_CAPABILITY_AUDIT.md)
- Wave 1 Summary: [`month_3_evaluation/results/EMPIRICAL_SUMMARY.md`](month_3_evaluation/results/EMPIRICAL_SUMMARY.md)
- Wave 2 Addendum: [`documentation/WAVE_2_EMPIRICAL_ADDENDUM.md`](documentation/WAVE_2_EMPIRICAL_ADDENDUM.md)
- Peer UX Evaluation & `v1.2.1-ux` Log: [`documentation/PEER_FEEDBACK_DOCUMENTATION.md`](documentation/PEER_FEEDBACK_DOCUMENTATION.md)

---

## License & Attribution

```text
Copyright (c) 2026 Pratyay Mondal. All rights reserved.
Technical University of Applied Sciences Würzburg-Schweinfurt (THWS).

This repository and its documentation are licensed under the
Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0).
You are free to share (copy and redistribute) and adapt (remix, transform, and build upon)
the material under the following terms:
1. Attribution — Give appropriate credit, provide a link to the license, and indicate changes.
2. NonCommercial — Do not use the material for commercial purposes.
Full License Legal Code: https://creativecommons.org/licenses/by-nc/4.0/legalcode
```
