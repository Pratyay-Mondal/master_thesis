# Peer Usability & UX Evaluation Documentation: Stakeholder Feedback and UI Iteration Log

**Thesis Title:** *AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms*  
**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence  
**Institution:** Faculty of Applied Computer Sciences and Humanities, Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)  
**Supervisors:** Prof. Dr. Markus Oermann (Primary Supervisor), Prof. Dr. Ivan Yamshchikov (Secondary Supervisor)  
**Evaluation Track:** Qualitative Peer Usability & UX Validation (`FR-04` / EU AI Act Article 50(5))  
**License:** Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)  

---

### Intellectual Property & Open Access License Notice

```
Copyright (c) 2026 Pratyay Mondal. All rights reserved.
Technical University of Applied Sciences Würzburg-Schweinfurt (THWS).

This documentation and the underlying usability evaluation records are licensed
under the Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0).
You are free to share (copy and redistribute the material in any medium or format) and
adapt (remix, transform, and build upon the material) under the following terms:
1. Attribution — You must give appropriate credit, provide a link to the license, and
   indicate if changes were made. You may do so in any reasonable manner.
2. NonCommercial — Do not use the material for commercial purposes.
Full License Legal Code: https://creativecommons.org/licenses/by-nc/4.0/legalcode
```

---

## 1. Evaluation Overview & Separation from Quantitative Empirical Audit

Upon supervisor recommendation (Prof. Dr. Markus Oermann), this document captures structured human-factors, comprehension, and usability feedback from peers and colleagues interacting with the **AI Transparency & Provenance Validator** browser extension.

- **Governing Protocol:** All sessions follow the standardized 15-minute think-aloud protocol, 4 hands-on tasks, and 5-item Likert instrument specified in [`month_4_thesis/PEER_USABILITY_PROTOCOL.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/PEER_USABILITY_PROTOCOL.md).
- **Strict Scope Boundary:** Qualitative peer usability results complement Chapter 4 (`§4.5`) by validating **Article 50(5) user-facing clarity** (`FR-04`). They are maintained separately from the frozen **`v1.0-thesis`** quantitative dataset ($N = 12$ controlled ground-truth items; $N = 144$ live Meta ecosystem feed audit in [`month_3_evaluation/results/EMPIRICAL_SUMMARY.md`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/EMPIRICAL_SUMMARY.md)). Any UI refinements motivated by participant feedback are tagged explicitly as **`v1.1-ux`**.

---

## 2. Table 1: Anonymized Participant Cohort Registry (`P1`–`P8`)

*(GDPR Article 5(1)(c) compliant: zero PII, names, or contact details stored. Populate rows as sessions are conducted.)*

| Participant ID | Domain Background | Technical Literacy | Test Environment (Mock + Live Feed) | Session Date | Consent Verified |
|:---:|:---|:---:|:---|:---:|:---:|
| **`P1`** | *e.g., M.Sc. AI / ML Engineering* | Technical | Chromium · Mocks (`FB/IG/WA`) + Live Feed | *YYYY-MM-DD* | [ ] Yes |
| **`P2`** | *e.g., Software Engineer / Web Dev* | Technical | Chromium · Mocks (`FB/IG/WA`) + Live Feed | *YYYY-MM-DD* | [ ] Yes |
| **`P3`** | *e.g., Data Science / NLP Researcher* | Technical | Chromium · Mocks (`FB/IG/WA`) + Live Feed | *YYYY-MM-DD* | [ ] Yes |
| **`P4`** | *e.g., Cybersecurity / Applied CS* | Technical | Chromium · Mocks (`FB/IG/WA`) + Live Feed | *YYYY-MM-DD* | [ ] Yes |
| **`P5`** | *e.g., Law / EU Regulatory Policy* | Non-Technical | Chromium · Mocks (`FB/IG/WA`) + Live Feed | *YYYY-MM-DD* | [ ] Yes |
| **`P6`** | *e.g., Business / Digital Marketing* | Non-Technical | Chromium · Mocks (`FB/IG/WA`) + Live Feed | *YYYY-MM-DD* | [ ] Yes |
| **`P7`** | *e.g., Humanities / Communications* | Non-Technical | Chromium · Mocks (`FB/IG/WA`) + Live Feed | *YYYY-MM-DD* | [ ] Yes |
| **`P8`** | *e.g., Everyday Social Media User* | Non-Technical | Chromium · Mocks (`FB/IG/WA`) + Live Feed | *YYYY-MM-DD* | [ ] Yes |

---

## 3. Table 2: Quantitative Likert Score Summary (1–5 Scale)

*(Scale: `1 = Strongly Disagree`, `2 = Disagree`, `3 = Neutral`, `4 = Agree`, `5 = Strongly Agree`. Populate per-cohort summary statistics after completing `P1`–`P8`.)*

| Likert Item | Evaluation Construct | Technical Peers (`P1`–`P4`)<br>Mean · Median (IQR) | Non-Technical Peers (`P5`–`P8`)<br>Mean · Median (IQR) | Overall Cohort ($n = 6\text{–}8$)<br>Mean · Median (IQR) |
|:---:|:---|:---:|:---:|:---:|
| **Q1** | Plain-English Legal Verdict Clarity | *TBD* | *TBD* | *TBD* |
| **Q2** | Comprehension of `⚪ Unverifiable` vs. `🔴 Undisclosed AI` | *TBD* | *TBD* | *TBD* |
| **Q3** | Visual Non-Intrusiveness in Feeds | *TBD* | *TBD* | *TBD* |
| **Q4** | Progressive-Disclosure Drawer Ergonomics | *TBD* | *TBD* | *TBD* |
| **Q5** | Perceived Trust & Real-World Usefulness | *TBD* | *TBD* | *TBD* |
| **Composite** | **Mean Across All 5 UX Dimensions** | ***TBD*** | ***TBD*** | ***TBD*** |

### Raw Participant Rating Matrix (Scratch Log)

| Participant ID | Stratum | Q1 (Clarity) | Q2 (`⚪` vs `🔴`) | Q3 (Non-Intrusive) | Q4 (Drawer UX) | Q5 (Trust/Utility) |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `P1` | Technical | — | — | — | — | — |
| `P2` | Technical | — | — | — | — | — |
| `P3` | Technical | — | — | — | — | — |
| `P4` | Technical | — | — | — | — | — |
| `P5` | Non-Technical | — | — | — | — | — |
| `P6` | Non-Technical | — | — | — | — | — |
| `P7` | Non-Technical | — | — | — | — | — |
| `P8` | Non-Technical | — | — | — | — | — |

---

## 4. Table 3: Qualitative Feedback & Design Iteration Log

*(Document every concrete observation from Tasks 1–4 and the 3 open-ended UX prompts, along with whether the fix was applied cleanly as `v1.1-ux` without altering detection logic or deferred to Chapter 6 Future Work.)*

| Entry ID | Participant ID | UI Component | Observation / Suggestion | Action Taken | Engineering / Thesis Rationale |
|:---:|:---:|:---|:---|:---:|:---|
| **UX-01** | *e.g., P5* | `<ai-transparency-badge>` | *Sample row — replace with live session note* | *`Implemented in v1.1-ux` / `Deferred to Future Work`* | *Document exact change (e.g., CSS contrast, copy clarity) or reason for deferral.* |
| **UX-02** | — | `<ai-audit-drawer>` | — | — | — |
| **UX-03** | — | Technical Rollover Panel | — | — | — |
| **UX-04** | — | Platform Header Fit (`FB/IG/WA`) | — | — | — |

---

## 5. Defense Q&A Talking Points: Validating Progressive-Disclosure UI (`FR-04`)

Use the structured points below when defending the UI design and qualitative methodology during the THWS colloquium:

1. **Why Split Technical vs. Non-Technical Participants?**  
   EU AI Act Article 50(5) requires transparency information to be clear and distinguishable to *natural persons* (everyday consumers), while regulatory compliance auditors and AI engineers need verifiable machine-readable evidence (`c2paStatus`, $T$, $H_2$, $z$-score). Stratifying participants into Technical (`P1`–`P4`) and Non-Technical (`P5`–`P8`) cohorts directly tests whether a single interface bridges both stakeholder groups without sacrificing comprehensibility or engineering depth.

2. **Why Did We Reverse the Drawer Hierarchy & Add Hover-Rollover Progressive Disclosure?**  
   Following supervisor review, `<ai-audit-drawer>` places plain-English legal verdicts (Art. 50(2), 50(4), 50(5)) at the top of the $440\text{px}$ panel and tucks statistical/cryptographic telemetry inside a collapsible rollover section at the bottom (`details.technical-collapsible`). Peer usability testing directly validates **Q1** (verdict clarity) and **Q4** (progressive-disclosure ergonomics), confirming that non-technical readers are not overwhelmed by jargon (`JUMBF`, `H_2`, `z-score`) while technical peers can inspect raw metrics on demand.

3. **How Was Epistemic Safety (`⚪ Unverifiable`) Validated With Users?**  
   Because $75.69\%$ ($109/144$) of live captions fall below the $50$-token watermarking threshold, mislabeling short captions as *"Human"* or *"No AI"* would create dangerous false confidence. **Q2** specifically verifies whether everyday users correctly understand `⚪ Unverifiable` as *"insufficient evidence to verify"* rather than *"confirmed human-authored"*, aligning with C2PA UX guidance.

4. **Did Any UX Tweaks (`v1.1-ux`) Invalidate the Frozen `v1.0-thesis` Empirical Benchmark?**  
   No. Any refinements logged in Table 3 (`v1.1-ux`) strictly concern **visual presentation, wording, or CSS ergonomics** inside [`badge_component.js`](file:///Users/pratyay/Documents/THWS/thesis/month_2_engineering/src/ui/badge_component.js) and [`drawer_component.js`](file:///Users/pratyay/Documents/THWS/thesis/month_2_engineering/src/ui/drawer_component.js). The underlying detection, gating, and legal-mapping modules (`jumbf_scanner.js`, `text_analyzer.js`, `compliance_engine.js`) and all $N = 12$ / $N = 144$ empirical logs remain untouched and frozen at `v1.0-thesis`.

---

```
Document maintained under documentation/PEER_FEEDBACK_DOCUMENTATION.md
THWS Master's Thesis Qualitative UX Evaluation Workspace
```
