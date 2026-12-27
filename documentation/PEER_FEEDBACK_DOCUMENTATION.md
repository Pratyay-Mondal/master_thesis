# Peer Usability & UX Evaluation Documentation: Stakeholder Feedback and `v1.2-ux` Iteration Log

**Thesis Title:** *AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms*  
**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence  
**Institution:** Faculty of Applied Computer Sciences and Humanities, Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)  
**Supervisors:** Prof. Dr. Markus Oermann (Primary Supervisor), Prof. Dr. Ivan Yamshchikov (Secondary Supervisor)  
**Evaluation Track:** Qualitative Peer Usability & UX Validation (`FR-04` / EU AI Act Article 50(5)) · Release **`v1.2-ux`** (`1.2.0`)  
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

## 1. Evaluation Overview, Privacy Audit & Scope Boundary

Upon supervisor recommendation (Prof. Dr. Markus Oermann), this document compiles exploratory usability and comprehension feedback from **$n = 8$ anonymized student and peer participants (`P1`–`P8`)** evaluating the **AI Transparency & Provenance Validator** browser extension, together with the resulting presentation-layer refinements shipped in **`v1.2-ux`**.

- **Governing Protocol:** [`month_4_thesis/PEER_USABILITY_PROTOCOL.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/PEER_USABILITY_PROTOCOL.md)
- **Raw Session Notes:** [`month_4_thesis/peer_feedback/raw_peer_feedback_P1_P8.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/peer_feedback/raw_peer_feedback_P1_P8.md)
- **Structured Dataset & Reproducible Script:** [`peer_feedback_structured.json`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/peer_feedback/peer_feedback_structured.json) · [`analyze_peer_feedback.py`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/peer_feedback/analyze_peer_feedback.py) · [`fig4_peer_usability_summary.png`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/peer_feedback/fig4_peer_usability_summary.png)
- **Privacy / GDPR Audit:** Zero direct PII (no names, emails, phone numbers, matriculation IDs, or personal usernames) appears in the raw or compiled records. Participants are identified solely as `P1`–`P8`.
- **Frozen Research Boundary:** Internal compliance enums (`VERIFIED`, `PLATFORM_TAGGED`, `UNDISCLOSED_AI`, `NO_SIGNAL`), EU AI Act rule logic, entropy thresholds, telemetry schemas, and all empirical feed logs—Wave 1 `v1.0-thesis` (`N = 12` mock, `N = 144` live; [`results/EMPIRICAL_SUMMARY.md`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/EMPIRICAL_SUMMARY.md)) and Wave 2 `v1.1-detection` (`N = 1,272` live; [`WAVE_2_EMPIRICAL_ADDENDUM.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/WAVE_2_EMPIRICAL_ADDENDUM.md))—remain strictly unaltered.

> [!IMPORTANT]
> **Qualitative Verbal Assessments (No Fabricated Numeric Likert Scores):**  
> Although the session template prompted for 1–5 ratings, `raw_peer_feedback_P1_P8.md` recorded **qualitative verbal assessments** (e.g., `"Yes, easy."`, `"Average."`, `"Not quite."`) rather than numeric integers. No numeric Mean, SD, or IQR scores are fabricated from text; Table 2 reports transparent counts out of `n = 8` via [`analyze_peer_feedback.py`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/peer_feedback/analyze_peer_feedback.py).

---

## 2. Table 1: Anonymized Participant Cohort (`P1`–`P8`) & Verbatim Responses

*(Actual cohort composition: **Technical AI/CS (`n = 3`):** `P1`, `P2`, `P4`; **Interdisciplinary / Non-CS (`n = 5`):** `P3`, `P5`, `P6`, `P7`, `P8`. Session dates and written consent checkboxes were `[Not Recorded]` in the raw notes.)*

| ID | Domain / Degree | Cohort | OS / Browser | Comprehension Check (Verbatim) | Q1: Verdict Clarity | Q2: `⚪` vs. `🔴` Clarity | Q3: Non-Intrusive | Q4: Layout (Legal Top, Tech Below) | Q5: Trust & Usefulness |
|:---:|:---|:---:|:---|:---|:---|:---|:---|:---|:---|
| **`P1`** | PhD in AI (Completed Master in AI) | Technical AI/CS | Chrome on Linux | `Almost Yes` | Yes, easy. | Yes, clear. | Not a problem, but he can ignore it while seeing the posts. | Yes, ok, no problem. | Yes, I would like to use if you detect precisely. |
| **`P2`** | Master in AI | Technical AI/CS | Chrome on macOS | `Completely distinguished` | Yes. | Yes, perfectly. | Fine for me. | Yes, it is good. | If the system gives good result then he will use it. However, it has only 2 types of badges and these are redundant, so he will lose believe and would not use it. |
| **`P3`** | Full-time Civil Engineer | Interdisciplinary / Non-CS | Chrome on Windows | `Needed hint` | Average. | Not quite. | When we don't have any idea about the badges, then it could be a distraction while scrolling. | Yes, good. | Yes, if it is available for everyone and helps. |
| **`P4`** | Full-time Full-Stack Developer (B.Eng. CS) | Technical AI/CS | Chrome on Linux | `Needed hint, confusing at the first glance` | Average clear when read 2 times. | Yes. | Not a problem. | Yes, fine. | He would try to see how this works, if works well then he will use. |
| **`P5`** | Digitale Gesellschaft (B.Sc.) | Interdisciplinary / Non-CS | Chrome on Windows | `Mostly Yes` | Yes, almost perfect. | Average clear. | Not really a problem while scrolling. | Yes, fine. | Yes, to catch AI generated images. |
| **`P6`** | Nachhaltige Energiesysteme (B.Eng.) | Interdisciplinary / Non-CS | Chrome on macOS | `Little bit only` | Yes | Clear after explaining both terms. | Okay, no problem. | Yes, good for non-technical users. | If the Government approves, then yes. |
| **`P7`** | Bachelor in Chemistry | Interdisciplinary / Non-CS | Chrome on Windows | `Moderately but mostly not` | Yes, easy. | When explained, then it became easy. | The grey badge is fine but the other badges are little problematic. | Yes, makes sense. | Yes, to detect the AI contents, especially when the publisher did not disclose the content made with AI. |
| **`P8`** | PhD Law student | Interdisciplinary / Non-CS | Chrome on macOS | `Mostly Yes` | Yes, Very clear. | After reading the pop up, it is clear but not before. | Ok, no problem. | Yes, very good especially for old people. | Yes, it is important to detect as after AI made significant progress it is difficult to understand in bare eyes. |

---

## 3. Table 2: Qualitative Sentiment Coding Summary (Counts / `n = 8`)

| Construct | Technical AI/CS (`n = 3`)<br>Pos / Cond / Uncl | Interdisciplinary / Non-CS (`n = 5`)<br>Pos / Cond / Uncl | Overall (`n = 8`)<br>Positive / Clear | Overall (`n = 8`)<br>Conditional / After Explanation | Overall (`n = 8`)<br>Unclear / Needs Improvement |
|:---|:---:|:---:|:---:|:---:|:---:|
| **First-Glance Distinction (`⚪` vs. `🔴`, no hint)** | 1 Full, 1 Mostly, 1 Hint | 0 Full, 2 Mostly, 3 Hint | **1/8 (12.5%)** Completely | **3/8 (37.5%)** Mostly / Almost | **4/8 (50.0%)** Needed hint / unclear |
| **Q1: Legal Verdicts Easy to Understand** | 2 / 1 / 0 | 4 / 1 / 0 | **6/8 (75.0%)** | 2/8 (25.0%) | 0/8 (0.0%) |
| **Q2: `⚪ Unverifiable` vs. `🔴 Unlabeled AI` Clear** | 3 / 0 / 0 | 0 / 4 / 1 | **3/8 (37.5%)** | 4/8 (50.0%) | 1/8 (12.5%) |
| **Q3: Feed Badges Non-Intrusive While Scrolling** | 3 / 0 / 0 | 3 / 2 / 0 | **6/8 (75.0%)** | 2/8 (25.0%) | 0/8 (0.0%) |
| **Q4: Top-to-Bottom Drawer Layout** | 3 / 0 / 0 | 5 / 0 / 0 | **8/8 (100.0%)** | 0/8 (0.0%) | 0/8 (0.0%) |
| **Q5: Trust & Willingness to Use** | 0 / 3 / 0 | 3 / 2 / 0 | **3/8 (37.5%)** | 5/8 (62.5%) | 0/8 (0.0%) |

**Key Quantitative Takeaways from `n = 8`:**
- **Q4 Layout Validation (`8/8`, 100.0% Positive):** Every participant across both cohorts endorsed putting plain-English legal verdicts above collapsed technical diagnostics.
- **First-Glance Terminology Gap (`1/8` completely, `3/8` mostly/almost, `4/8` needed hint/unclear):** Confirmed the need to replace `"Platform Tagged"` and `"Undisclosed AI"` with clearer user-facing labels and native hover tooltips (`v1.2-ux`).

---

## 4. Table 3: Feedback-to-Action Traceability Matrix (`v1.2-ux`)

| ID | Participant(s) | UI / System Area | Feedback / Observation | Status | Engineering / Legal Rationale |
|:---:|:---:|:---|:---|:---:|:---|
| **UX-01** | `P1`, `P2`, `P4`, `P5`, `P6`, `P8` *(+ `P7`)* | Feed Pills (`badge_component.js`) | **6/8** criticized `"Platform Tagged"` (e.g., `P2`: *"Marked as AI, but no Metadata found"*); **4/8** flagged `"Undisclosed AI"`; `P7` asked for simpler names across all badges. | **`Implemented in v1.2-ux`** | Renamed user-facing labels only (internal enums unchanged): `PLATFORM_TAGGED` → **`AI Label (No Proof)`**, `UNDISCLOSED_AI` → **`Unlabeled AI`**, `VERIFIED` → **`Verified AI`**, `NO_SIGNAL` → **`Unverifiable`**, each with plain-English drawer subtitles. |
| **UX-02** | `P3`, `P4`, `P6`, `P7`, `P8` | Feed Pills (`badge_component.js`) | First-time distraction / ambiguity before learning badge meanings. | **`Implemented in v1.2-ux`** | Added concise native `title` (and `aria-label`) hover tooltips explaining every state immediately without adding extra screen clutter. |
| **UX-03** | `P4` | Drawer (`drawer_component.js`) | Popup font could be improved using clean sans-serif typography. | **`Implemented in v1.2-ux`** | Applied explicit `font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;` inside Shadow DOM. |
| **UX-04** | `P1` | Drawer (`drawer_component.js`) | Add emojis/icons beside the 3 EU AI Act articles for faster comprehension. | **`Implemented in v1.2-ux`** | Added inline icons without external image files: `🔐 Art. 50(2)`, `🏷️ Art. 50(4)`, `👁️ Art. 50(5)`. |
| **UX-05** | `P5` | Technical Toggle (`drawer_component.js`) | Right-align the expandable breakdown toggle like a `"Play"` button. | **`Implemented in v1.2-ux`** | Right-aligned `▶` chevron (`margin-left: auto`), rotating cleanly to `▼` (90°) when expanded. |
| **UX-06** | `P2` | Drawer (`drawer_component.js`) | Observing only 2 badge types on live feeds reduced perceived credibility (*"only 2 types of badges and these are redundant"*). | **`Implemented in v1.2-ux`** *(UI)* / **Ch. 4 Finding** | Reflects real-world C2PA stripping (`515/515` live images stripped across Waves 1–2; `16.95%` public FB+IG labels in Wave 2), **not** a bug. Added collapsible **All 4 Badge States (Legend)** inside the drawer so users see all four states exist. |
| **UX-07** | `P2` | Drawer Footer (`drawer_component.js`) | Place clickable EU AI Act article numbers at bottom-right linking to official text. | **`Implemented in v1.2-ux`** | Added `Art. 50(2)`, `Art. 50(4)`, `Art. 50(5)` links (`target="_blank" rel="noopener noreferrer"`) to EUR-Lex (`CELEX:02024R1689-20260727`). |
| **UX-08** | `P2` | Idle Viewport Scan (`content_script.js`) | Extension sometimes stayed idle / stopped scanning above-the-fold posts if user did not scroll. | **`Implemented in v1.2-ux`** | Added lightweight throttled viewport checks (`1000ms`, `2500ms`, `4000ms`) that queue and inspect visible unscanned containers with zero duplicate badges and automatic timer cleanup on teardown. |
| **UX-09** | `P6` | Trust & Governance | *"If the Government approves, then yes."* | **`Deferred to Ch. 6 Future Work`** *(Analyzed in Ch. 5)* | Highlights an institutional trust gap relevant to EU AI Act governance: end-user adoption depends on certified/audited oversight (Chapter 5 Stakeholder Framework). |
| **UX-10** | `P2` | Epistemic Classification | Add a `"Human Content"` badge (*"as there are real contents too"*). | **`Rejected (Epistemic / Legal Rationale)`** | Provenance absence is **not** proof of human authorship. Labeling unverifiable media `"Human Content"` creates false epistemic reassurance and contradicts C2PA UX best practices. |
| **UX-11** | `P1` | Badge Placement | Move badges below Like / Share buttons instead of post header. | **`Rejected (Epistemic / Legal Rationale)`** | Violates **Art. 50(5)** first-exposure clarity on tall social posts where footer buttons fall below the fold before viewers consume the media. |
| **UX-12** | `P2` | Detection Scope | Train/add an ML AI-content classifier & extend auditing to AI-generated video. | **`Deferred to Ch. 6 Future Work`** | Art. 50(2) mandates deterministic creator marking/watermarking rather than probabilistic black-box guessing; ML classifiers and video frame pipelines belong in future work. |
| **UX-13** | `P7` | Localization (i18n) | Support multiple languages for non-English readers. | **`Deferred to Ch. 6 Future Work`** | Valid EU-wide accessibility enhancement; outside single-semester prototype scope. |

---

## 5. Response to `P2`'s Epistemic Question: *"Why Bother With AI-Generated Content in an Era of AI Floods?"*

Participant `P2` raised a foundational defense question: ***"Why bothered with AI generated content? There are many AI contents and we are living with AI floods."***

The thesis addresses this directly through EU statutory law, platform accountability, and epistemic realism:
1. **Statutory Mandate & Risk Context (EU AI Act, `Regulation (EU) 2024/1689`):** Ubiquity of synthetic media is precisely *why* **Article 50** establishes baseline transparency duties across the EU—not to ban AI content or censor benign memes, but to mitigate deception, impersonation, deepfake manipulation, and erosion of public discourse (see **Recitals 120, 132–134, and 136**).
2. **Enforceable Multi-Actor Obligations:**
   - **Art. 50(2) (Providers):** Must embed machine-readable, effective, interoperable, robust, and reliable markings in synthetic outputs (general application **2 August 2026**; transitional deadline **2 December 2026** for pre-existing generative systems under `Regulation (EU) 2026/1744`).
   - **Art. 50(4) (Deployers):** Must visibly disclose deepfakes and public-interest AI text—even when upstream metadata is missing—and **interacts with platform duties under the Digital Services Act (`Regulation (EU) 2022/2065`)** for Very Large Online Platforms (VLOPs).
   - **Art. 50(5) (First-Exposure Visibility):** Information must be provided clearly and distinguishably at the moment of first exposure.
3. **Material Non-Compliance Penalties:** Violations of Article 50 transparency obligations carry administrative fines of up to **€15 million or 3% of global annual turnover** (Art. 99(4), whichever is higher).
4. **Scope Nuance — Art. 2(10) Personal Non-Professional Exclusion vs. Continuing Provider Duty (`OJ C/2026/6005`):** Under **Article 2(10)**, everyday private individuals sharing AI content for purely *personal, non-professional* activity are excluded from **Art. 50(4)** deployer obligations—yet as clarified in the European Commission's Article 50 Guidelines (`C(2026) 5054 final`, published in the Official Journal as **`OJ C/2026/6005`**, 12 November 2026), **the upstream Art. 50(2) provider marking duty continues unabated**. Measuring whether those statutory signals survive real-world social feeds is therefore a concrete legal-compliance audit, not an attempt to police ordinary human speech.

---

## 6. Exploratory Limitations (Colloquium Q&A)

- **Small convenience sample (`n = 8`):** Exploratory qualitative UX evaluation—not a statistically powered HCI trial.
- **Verbal vs. numeric ratings:** Raw notes captured descriptive verbal responses rather than numeric 1–5 Likert integers.
- **Cohort imbalance (`3` Technical / `5` Interdisciplinary):** Reflects actual participant backgrounds (`P3` Civil Engineer, `P4` Full-Stack Developer).

---

```
Document updated for release v1.2-ux · documentation/PEER_FEEDBACK_DOCUMENTATION.md
THWS Master's Thesis Qualitative UX Evaluation Workspace · CC BY-NC 4.0
```
