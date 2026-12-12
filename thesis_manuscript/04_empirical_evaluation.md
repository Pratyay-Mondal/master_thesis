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

## 4.5 Qualitative Peer Usability & UX Evaluation
- **Methodological Role (`FR-04` / Article 50(5)):** Complements the frozen `v1.0-thesis` quantitative audit ($N = 144$) with a dedicated human-factors evaluation assessing badge comprehension, visual non-intrusiveness, and progressive-disclosure drawer ergonomics across Technical (`P1`–`P4`) and Non-Technical (`P5`–`P8`) stakeholder cohorts ($n = 6\text{ to }8$).
- **Testing Protocol:** Standardized 15-minute think-aloud session covering 4 hands-on feed tasks, a 5-item Likert instrument (1–5 scale), and 3 open-ended UX prompts under strict GDPR data minimization (zero PII); see [`month_4_thesis/PEER_USABILITY_PROTOCOL.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/PEER_USABILITY_PROTOCOL.md).
- **Results & Design Iteration Log (`v1.1-ux`):** Cohort scores (Mean, Median, IQR) and concrete UI refinements are recorded in [`documentation/PEER_FEEDBACK_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/PEER_FEEDBACK_DOCUMENTATION.md), preserving strict separation from the frozen detection logic and `v1.0-thesis` telemetry.
