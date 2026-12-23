# Empirical Evaluation & Telemetry Summary

**Thesis:** *AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms*  
**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence  
**Institution:** Faculty of Applied Computer Sciences and Humanities, Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)  
**Supervisors:** Prof. Dr. Markus Oermann (Primary Supervisor), Prof. Dr. Ivan Yamshchikov (Secondary Supervisor)  
**Generated:** 2026-12-23 11:55:38 UTC  
**Evaluation Phase:** Month 3 (Proposal Month 5: Empirical Robustness & Field Benchmarking)  
**License:** Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)  

---

## 1. Executive Evaluation Overview

This report synthesizes telemetry exported from the **AI Transparency & Provenance Validator** across **3 session log file(s)**.
The empirical evaluation is divided into two rigorous scientific investigations:
1. **Experiment A (Controlled Ground-Truth Accuracy):** Evaluates multi-modal classification precision, recall, and $F_1$ score against established ground-truth posts across local mock testbeds (`facebook_mock.html`, `instagram_mock.html`, `whatsapp_mock.html`).
2. **Experiment B (In-the-Wild Field Audit):** Audits real-world posts across live Facebook (`facebook.com`), Instagram (`instagram.com`), and WhatsApp Web (`web.whatsapp.com`) sessions, quantifying C2PA stripping prevalence, native platform label frequency, caption length distributions against the $<50$-token watermarking dead zone, and client-side processing latency.

---

## 2. Experiment A: Controlled Ground-Truth Benchmark Results

> [!NOTE]
> **Live-Only Audit Run:** No mock testbed logs were included in this input directory. Controlled ground-truth validation ($N = 12$, Macro $F_1 = 1.0000$) is recorded under the frozen **`v1.0-thesis`** baseline (`month_3_evaluation/results/EMPIRICAL_SUMMARY.md`).

---

## 3. Experiment B: In-the-Wild Meta Ecosystem Field Audit

**Total In-the-Wild Sample Size:** $N = 1272$ live posts/messages audited across Meta's consumer platforms.

### 3.1 Field Audit Provenance & Compliance Breakdown

| Platform Feed | Audited Posts ($N$) | C2PA Stripped % | C2PA None % | C2PA Valid % | Platform Disclosure % | $<50$ Token Dead Zone % | Mean Latency (ms) | p95 Latency (ms) |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Facebook** | 221 | 79.64% (176/221) | 20.36% (45/221) | 0.0% (0/221) | 15.38% (34/221) | 99.1% (219/221) | 43.35 ms | 106 ms |
| **Instagram** | 251 | 99.6% (250/251) | 0.4% (1/251) | 0.0% (0/251) | 18.33% (46/251) | 100.0% (251/251) | 20.88 ms | 31 ms |
| **WhatsApp Web** | 800 | 5.38% (43/800) | 94.62% (757/800) | 0.0% (0/800) | 0.0% (0/800) | 90.0% (720/800) | 20.66 ms | 185 ms |
| **Cohort Aggregate** | **1272** | **36.87% (469/1272)** | **63.13% (803/1272)** | **0.0% (0/1272)** | **6.29% (80/1272)** | **93.55% (1190/1272)** | **24.64 ms** | **184 ms** |

### 3.2 Visual State Distribution Across Live Feeds

| Platform Feed | Audited ($N$) | 🟢 Verified AI | 🟡 Platform Tagged | 🔴 Undisclosed AI | ⚪ Unverifiable | Primary Cause |
|:---|:---:|:---:|:---:|:---:|:---:|:---|
| **Facebook** | 221 | 0 (0.0%) | 34 (15.38%) | 0 (0.0%) | 187 (84.62%) | Stripped C2PA + Partial Platform Labels |
| **Instagram** | 251 | 0 (0.0%) | 46 (18.33%) | 0 (0.0%) | 205 (81.67%) | Stripped C2PA + Partial Platform Labels |
| **WhatsApp Web** | 800 | 0 (0.0%) | 0 (0.0%) | 0 (0.0%) | 800 (100.0%) | E2EE / No Platform Tag + Micro-Spans |
| **Cohort Total** | **1272** | **0 (0.0%)** | **80 (6.29%)** | **0 (0.0%)** | **1192 (93.71%)** | **Stripped C2PA + Partial Disclosure Gap** |

### 3.3 Caption Token Length & Client-Side Latency Distribution

| Platform Feed | Min Tokens | Median Tokens | IQR Tokens (p25–p75) | Max Tokens | Median Latency (ms) | p95 Latency (ms) | Max Latency (ms) | Latency Budget SLA |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Facebook** | 1 | 18 | 9 – 23 (IQR 14) | 189 | 36 ms | 106 ms | 301 ms | p95 < 200 ms (Met); max > 200 ms |
| **Instagram** | 1 | 16 | 11 – 24 (IQR 13) | 38 | 20 ms | 31 ms | 370 ms | p95 < 200 ms (Met); max > 200 ms |
| **WhatsApp Web** | 1 | 13 | 9 – 25 (IQR 16) | 332 | 1 ms | 185 ms | 248 ms | p95 < 200 ms (Met); max > 200 ms |
| **Overall Cohort** | **1** | **14** | **9 – 24 (IQR 15)** | **332** | **3 ms** | **184 ms** | **370 ms** | **p95 < 200 ms (Met); max > 200 ms** |

### 3.4 Text Gating & Ultra-Short Token Verification

| Platform Feed | `tokenCount == 0` | `tokenCount <= 1` | `entropyGated == true` | Eligible ($T \ge 50$) | $T \ge 50$ Entropy-Gated | `zScore` Evaluated | Latency $> 200$ ms |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **Facebook** | 0 | 4 | 220 (99.55%) | 2 | 1 | 1 | 4 |
| **Instagram** | 0 | 6 | 251 (100.0%) | 0 | 0 | 0 | 2 |
| **WhatsApp Web** | 0 | 15 | 720 (90.0%) | 80 | 0 | 80 | 3 |
| **Cohort Total** | **0** | **25** | **1191 (93.63%)** | **82** | **1** | **81** | **9** |

---

## 4. Key Empirical Takeaways for Thesis Chapter 4

1. **Container Ingestion Reality Confirmed (Zero In-the-Wild C2PA Survival):**  
   Across all $N = 1272$ real-world posts examined across Facebook, Instagram, and WhatsApp Web, exactly **0** valid C2PA JUMBF manifests survived ($0.0\%$). Here, `C2PA None` ($63.13\%$, $803/1272$) denotes text-only or non-image items where no candidate image was present to inspect. Crucially, across all items containing media images ($469$ items total: 176 on Facebook, 250 on Instagram, 43 on WhatsApp Web), exactly **$469/469$ ($100.0\%$)** of audited live images had their C2PA manifests stripped by Meta CDN transcoding and WhatsApp recompression. This confirms that relying exclusively on cryptographic container provenance creates a total blind spot on contemporary social networks.

2. **Partial Platform Self-Labeling Across Public Feeds:**  
   Across all audited items, **80/1272 (6.29%)** carried native platform AI labels—specifically **80/472 (16.95%)** across public Facebook and Instagram feeds (15.38% (34/221) on Facebook, 18.33% (46/251) on Instagram), compared to 0.0% (0/800) on WhatsApp Web under end-to-end encryption. Every platform-tagged item lacked a surviving C2PA manifest (`🟡 Platform Tagged`), reflecting partial deployer-level labeling rather than preserved cryptographic creator marking under Article 50(2).

3. **The Micro-Span Verification Gap ($93.55\%$ Dead Zone Prevalence):**  
   Overall, **$93.55\%$ ($1190 / 1272$)** of audited captions contained fewer than $50$ tokens, leaving only **82** eligible $T \ge 50$-token text spans (**81** evaluated for SynthID $z$-score; **1** additionally gated by entropy). By platform, caption lengths exhibited medians of 18 tokens on Facebook (99.1% dead zone), 16 tokens on Instagram (100.0% dead zone), 13 tokens on WhatsApp Web (90.0% dead zone). Across the cohort, `tokenCount == 0` occurred **0** times and `tokenCount == 1` occurred **25** times (real ultra-short/emoji items, not empty captures). This empirically validates enforcing length/entropy gating ($T \ge 50$ tokens, $H_2 \ge 4.5$ bits, $H_{\text{cond}} \ge 1.9$ bits/char) and displaying `⚪ Unverifiable` rather than misleading 'Human' or 'Undetectable' labels.

4. **Real-Time Performance Against `NFR-02`:**  
   Across all 1272 items, mean processing latency was **$24.64\text{ ms}$** (median $3\text{ ms}$, $p_{95} = 184\text{ ms}$, max $370\text{ ms}$). The $p_{95}$ latency ($184\text{ ms}$) met the $< 200\text{ ms}$ real-time budget (`NFR-02`), with 9 tail outlier(s) (0.71%) exceeding $200\text{ ms}$ up to a max of $370\text{ ms}$ (e.g., cold image fetches or DOM burst spikes during scrolling).

---

## 5. List of Generated Publication Figures

The following publication-grade 300-DPI figures were rendered into `month_3_evaluation/results_v1_1_post_dec2/` for Thesis Chapter 4:
1. [`fig1_verdict_distribution.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results_v1_1_post_dec2/fig1_verdict_distribution.png): Multi-platform stacked bar chart of Article 50 visual states.
2. [`fig2_token_length_deadzone.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results_v1_1_post_dec2/fig2_token_length_deadzone.png): Caption token length distribution highlighting the $<50$ token watermarking dead zone.
3. [`fig3_processing_latency.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results_v1_1_post_dec2/fig3_processing_latency.png): Grouped bar chart of Mean, $p_{95}$, and Max processing latencies vs. the $200\text{ ms}$ budget.

---

```
Report successfully compiled via month_3_evaluation/scripts/analyze_audit_logs.py
THWS Master's Thesis Evaluation Workspace · Month 3 Deliverables
```
