# Chapter 4: Empirical Evaluation & In-the-Wild Benchmarking

> **Source Mapping:** [`documentation/MONTH_3_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/MONTH_3_DOCUMENTATION.md) (§2–§5), [`month_3_evaluation/results/EMPIRICAL_SUMMARY.md`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/EMPIRICAL_SUMMARY.md), [`month_3_evaluation/EVALUATION_PROTOCOL.md`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/EVALUATION_PROTOCOL.md).

---

## 4.1 Experimental Design & GDPR Telemetry Infrastructure
- **Two-Tier Methodology:** Experiment A (Controlled Ground-Truth Benchmark) + Experiment B (In-the-Wild Meta Ecosystem Field Audit).
- **Anonymized Telemetry Recorder (`window.__AI_VALIDATOR_AUDIT_LOG__`):** Records strictly structural and statistical variables (`timestamp`, `platform`, `isMock`, `postIndex`, `c2paStatus`, `platformLabel`, `tokenCount`, `entropyH2`, `entropyGated`, `zScore`, `badgeVerdict`, `art50_2`, `art50_4`, `art50_5`, `processingTimeMs`) with zero PII (`NFR-01`).
- **Automated Analysis Pipeline:** [`month_3_evaluation/scripts/analyze_audit_logs.py`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/scripts/analyze_audit_logs.py) deduplicates session records, partitions `isMock` vs. live feeds, and compiles statistical tables and 300-DPI figures.

## 4.2 Experiment A: Controlled Ground-Truth Benchmark ($N = 12$)
- **Testbeds:** `facebook_mock.html` ($n=4$), `instagram_mock.html` ($n=4$), `whatsapp_mock.html` ($n=4$).
- **Results (Insert Table 4.1 from `EMPIRICAL_SUMMARY.md` §2):**
  - **Overall Accuracy:** $100.0\%$ ($12/12$ correct).
  - **Macro Precision:** $1.0000$, **Macro Recall:** $1.0000$, **Macro $F_1$:** $1.0000$ across all four classes (`VERIFIED`: 3 TP, `PLATFORM_TAGGED`: 2 TP, `UNDISCLOSED_AI`: 3 TP, `NO_SIGNAL`: 4 TP; 0 FP, 0 FN).

## 4.3 Experiment B: In-the-Wild Meta Ecosystem Field Audit ($N = 144$)
- **Sample Allocation & Cross-Platform Rationale:** $N = 144$ live posts/messages audited across **Facebook** ($n = 32$), **Instagram** ($n = 38$), and **WhatsApp Web** ($n = 74$). Expanding beyond Facebook alone enables empirical comparison between server-side shared CDN re-encoding with native disclosure UI (Facebook/Instagram) and an end-to-end encrypted messaging architecture with client-side pre-transmission media compression (WhatsApp Web).
- **Provenance & Compliance Breakdown (Insert Table 4.2 from `EMPIRICAL_SUMMARY.md` §3.1–3.2):**
  - **Facebook ($n = 32$):** $0.0\%$ C2PA Valid, $100.0\%$ C2PA None (text/non-image), $0.0\%$ Platform Disclosure, $37.5\%$ ($12/32$) $<50$-token dead zone, mean latency $115.78\text{ ms}$ ($p_{95} = 188\text{ ms}$).
  - **Instagram ($n = 38$):** $100.0\%$ ($38/38$) C2PA Stripped, $0.0\%$ C2PA Valid, $0.0\%$ Platform Disclosure, $100.0\%$ ($38/38$) $<50$-token dead zone, mean latency $17.47\text{ ms}$ ($p_{95} = 41\text{ ms}$).
  - **WhatsApp Web ($n = 74$):** $10.81\%$ ($8/74$) C2PA Stripped (all 8 media images), $89.19\%$ ($66/74$) C2PA None (text messages), $0.0\%$ C2PA Valid, $0.0\%$ Platform Disclosure, $79.73\%$ ($59/74$) $<50$-token dead zone, mean latency $39.93\text{ ms}$ ($p_{95} = 189\text{ ms}$).
  - **Cohort Aggregate ($N = 144$):** $100.0\%$ ($46/46$) of audited live images stripped of C2PA; $0.0\%$ ($0/144$) native platform labels; $75.69\%$ ($109/144$) in the $<50$-token dead zone; $100.0\%$ ($144/144$) rendered `⚪ Unverifiable`.
- **Token Length & Latency Quantiles (Insert Table 4.3 from `EMPIRICAL_SUMMARY.md` §3.3):**
  - Token medians: Facebook $60$ (IQR $42$–$78$), Instagram $16$ (IQR $12$–$25$), WhatsApp $26$ (IQR $14$–$41$), Overall $27$ (IQR $15$–$45$, range $1$–$212$).
  - Latency: Overall mean **$50.86\text{ ms}$**, median **$6.0\text{ ms}$**, $p_{95} = 187.0\text{ ms}$, max **$192.0\text{ ms}$** — 100% compliant with the $< 200\text{ ms}$ SLA (`NFR-02`).

## 4.4 Empirical Figures & Visual Analysis
1. **Figure 4.1 ([`fig1_verdict_distribution.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/fig1_verdict_distribution.png)):** Stacked bar chart illustrating the universal provenance gap across all 144 live items.
2. **Figure 4.2 ([`fig2_token_length_deadzone.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/fig2_token_length_deadzone.png)):** Boxplot highlighting how 100% of Instagram and 79.73% of WhatsApp captions fall beneath the 50-token statistical threshold.
3. **Figure 4.3 ([`fig3_processing_latency.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/fig3_processing_latency.png)):** Grouped bar chart confirming mean and $p_{95}$ latencies stay well below the 200 ms `NFR-02` budget.

## 4.5 Qualitative Peer Usability & Iterative UX Validation

To evaluate whether the client-side interface satisfies **EU AI Act Article 50(5)** first-exposure clarity (`FR-04`) for both everyday users and engineers, an exploratory think-aloud usability study was conducted with **$n = 8$ anonymized student and peer participants (`P1`–`P8`)** following [`month_4_thesis/PEER_USABILITY_PROTOCOL.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/PEER_USABILITY_PROTOCOL.md). Based on actual backgrounds, the cohort comprised **3 Technical AI/CS peers** (`P1`: PhD AI, `P2`: M.Sc. AI, `P4`: Full-Stack Developer / B.Eng. CS) and **5 Interdisciplinary / Non-CS peers** (`P3`: Civil Engineer, `P5`: B.Sc. *Digitale Gesellschaft*, `P6`: B.Eng. *Nachhaltige Energiesysteme*, `P7`: B.Sc. Chemistry, `P8`: PhD Law student), evaluated on Chrome across Linux ($n = 2$), macOS ($n = 3$), and Windows ($n = 3$) with zero direct PII collected (GDPR Art. 5(1)(c)).

Because raw session notes recorded **qualitative verbal assessments** rather than numeric 1–5 Likert integers, no ordinal scores were fabricated; responses were tabulated reproducibly via [`analyze_peer_feedback.py`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/peer_feedback/analyze_peer_feedback.py) into **Positive / Clear**, **Conditional / After Explanation**, and **Unclear / Needs Improvement** counts (**Table 4.4**; [`fig4_peer_usability_summary.png`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/peer_feedback/fig4_peer_usability_summary.png)). All **8/8 (100.0%)** participants endorsed the reversed top-to-bottom drawer hierarchy (`Q4`: plain-English legal verdicts above collapsed technical diagnostics), and **6/8 (75.0%)** rated legal verdict clarity (`Q1`) and visual non-intrusiveness (`Q3`) positively. By contrast, unassisted first-glance distinction between `⚪ Unverifiable` and `🔴 Unlabeled AI` succeeded completely for **1/8 (12.5%)** (`P2`), mostly/almost for **3/8 (37.5%)** (`P1`, `P5`, `P8`), and required a hint or remained unclear initially for **4/8 (50.0%)** (`P3`, `P4`, `P6`, `P7`)—highlighting a clear gap between Technical (`3/3` positive on `Q2`) and Non-CS cohorts (`0/5` unassisted positive on `Q2`; `4/5` clear after reading the popup or explanation).

| Evaluation Construct | Technical AI/CS (`n = 3`)<br>Pos / Cond / Uncl | Non-CS (`n = 5`)<br>Pos / Cond / Uncl | Overall (`n = 8`) | Resulting Action (`v1.2-ux`) |
|:---|:---:|:---:|:---:|:---|
| **First-Glance `⚪` vs. `🔴`** | 1 Full / 1 Mostly / 1 Hint | 0 Full / 2 Mostly / 3 Hint | 1 Full · 3 Mostly · 4 Hint | Renamed labels + hover tooltips (`UX-01`, `UX-02`) |
| **Q1: Verdict Clarity** | 2 / 1 / 0 | 4 / 1 / 0 | **6/8 (75.0%) Pos** | Added inline Art. 50 icons + sans-serif stack |
| **Q2: `⚪` vs. `🔴` Clear** | 3 / 0 / 0 | 0 / 4 / 1 | **3/8 (37.5%) Pos** | Added 4-state legend + clear subtitles |
| **Q3: Non-Intrusiveness** | 3 / 0 / 0 | 3 / 2 / 0 | **6/8 (75.0%) Pos** | Retained compact header pill; kept tooltips |
| **Q4: Drawer Layout** | 3 / 0 / 0 | 5 / 0 / 0 | **8/8 (100.0%) Pos** | Validated; right-aligned `▶` toggle (`P5`) |
| **Q5: Trust & Utility** | 0 / 3 / 0 | 3 / 2 / 0 | **3/8 (37.5%) Pos** | Linked EUR-Lex + Ch. 5 oversight discussion (`P6`) |

Based on this feedback, **`v1.2-ux`** applied strictly presentation-layer refinements—renaming `"Platform Tagged"` → **`AI Label (No Proof)`** and `"Undisclosed AI"` → **`Unlabeled AI`** (keeping internal enums unchanged), adding native `title` hover tooltips, explicit sans-serif Shadow DOM typography (`P4`), inline Article 50 icons (`P1`), a right-aligned `▶` *Technical Diagnostics* toggle (`P5`), a collapsible 4-state badge legend (`P2`), clickable EUR-Lex references (`CELEX:02024R1689-20260727`), and a throttled idle viewport scan (`1s`, `2.5s`, `4s`) addressing `P2`'s no-scroll report. Two suggestions were **explicitly rejected** on epistemic and legal grounds: adding a `"Human Content"` badge (`P2`, which would falsely reassure users about unverifiable media) and moving pills below Like/Share buttons (`P1`, which undermines Art. 50(5) first-exposure visibility). Broader requests—ML classifiers, video auditing (`P2`), and multi-language localization (`P7`)—are deferred to Chapter 6 Future Work. Detailed traceability and the legal response to `P2`'s *"AI floods"* question appear in [`documentation/PEER_FEEDBACK_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/PEER_FEEDBACK_DOCUMENTATION.md).
