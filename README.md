# AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms

[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)
[![Unit Tests: 75/75 Passing](https://img.shields.io/badge/Unit%20Tests-75%2F75%20Passing-brightgreen.svg)](#reproduction--verification)
[![EU AI Act: Article 50](https://img.shields.io/badge/EU%20AI%20Act-Article%2050-blue.svg)](#key-empirical-findings)

**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence  
**Institution:** Faculty of Applied Computer Sciences and Humanities, Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)  
**Supervisors:** Prof. Dr. Markus Oermann (Primary Supervisor), Prof. Dr. Ivan Yamshchikov (Secondary Supervisor)

---

## Repository Directory Map

| Directory | Purpose | Status |
|:---|:---|:---:|
| [`docs/month_1/`](docs/month_1/) | Legal doctrinal analysis (EU AI Act Art. 50), C2PA & SynthID-Text survival/perturbation scripts, bibliography, and `tool_requirements_v01.md`. | Frozen (`v1.0-thesis`) |
| [`month_2_engineering/`](month_2_engineering/) | Manifest V3 Chrome extension (**AI Transparency & Provenance Validator**): `FR-01`–`FR-04`, GDPR `NFR-01` proxy, 4-state mock testbeds, and 75 unit tests. | Frozen (`v1.0-thesis`) |
| [`month_3_evaluation/`](month_3_evaluation/) | Empirical evaluation workspace: 6 raw JSON session logs ($N = 12$ mock, $N = 144$ live), `analyze_audit_logs.py`, `EMPIRICAL_SUMMARY.md`, and 300-DPI figures (`fig1`–`fig3`). | Frozen (`v1.0-thesis`) |
| [`month_4_thesis/`](month_4_thesis/) | Legal-technical synthesis, thesis chapter mapping (`THESIS_STRUCTURE_AND_MAPPING.md`), tripartite policy framework, 15-minute defense outline, and [`PEER_USABILITY_PROTOCOL.md`](month_4_thesis/PEER_USABILITY_PROTOCOL.md). | Frozen (`v1.0-thesis`) + UX Protocol |
| [`documentation/`](documentation/) | Standalone CC BY-NC 4.0 reference manuals (`MONTH_1_DOCUMENTATION.md`–`MONTH_4_DOCUMENTATION.md`) and qualitative UX log ([`PEER_FEEDBACK_DOCUMENTATION.md`](documentation/PEER_FEEDBACK_DOCUMENTATION.md)). | Frozen (`v1.0-thesis`) + UX Log |
| [`thesis_manuscript/`](thesis_manuscript/) | Clean manuscript drafting workspace (`00_frontmatter.md` – `06_conclusion_future_work.md`, `bibliography.bib`) isolated from frozen code/data. | Active Writing |

---

## Key Empirical Findings

Across a **controlled ground-truth benchmark ($N = 12$, Macro $F_1 = 1.0000$)** and an **in-the-wild Meta ecosystem field audit ($N = 144$ live items: 32 Facebook, 38 Instagram, 74 WhatsApp Web)**:

1. **100% In-the-Wild C2PA Stripping:** Exactly **$46/46$ ($100.0\%$)** of audited live media images (38 Instagram, 8 WhatsApp Web) had their C2PA JUMBF manifests stripped by CDN transcoding and compression pipelines (confirming Month 1's $0/8$ simulated survival rate).
2. **0% Native Platform Disclosure:** Exactly **$0/144$ ($0.0\%$)** of audited live posts carried native platform AI labels (`"AI info"`, `"KI-Info"`, `"Made with AI"`).
3. **75.69% Micro-Span Watermarking Dead Zone:** Overall, **$109/144$ ($75.69\%$)** of live captions fell below the $50$-token statistical watermarking threshold ($100.0\%$ on Instagram, $79.73\%$ on WhatsApp Web; medians $60$ FB, $16$ IG, $26$ WA), validating explicit `⚪ Unverifiable` epistemic gating.
4. **Real-Time Client-Side Latency (`NFR-02`):** Mean processing latency was **$50.86\text{ ms}$** (median **$6.0\text{ ms}$**, $p_{95} = 187.0\text{ ms}$, max $192.0\text{ ms}$), 100% compliant with the $< 200\text{ ms}$ real-time budget.

---

## Reproduction & Verification

```bash
# 1. Run all 75 extension unit tests (Node.js built-in test runner)
npm --prefix month_2_engineering test

# 2. Recompute empirical tables and 300-DPI figures from raw session logs
python3 month_3_evaluation/scripts/analyze_audit_logs.py
```

- View compiled empirical report: [`month_3_evaluation/results/EMPIRICAL_SUMMARY.md`](month_3_evaluation/results/EMPIRICAL_SUMMARY.md)
- View qualitative peer UX evaluation & iteration log: [`documentation/PEER_FEEDBACK_DOCUMENTATION.md`](documentation/PEER_FEEDBACK_DOCUMENTATION.md)
- View master artifact cross-reference: [`documentation/MONTH_4_DOCUMENTATION.md`](documentation/MONTH_4_DOCUMENTATION.md)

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
