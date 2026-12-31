# Wave 2 Empirical Addendum: Post-2 December 2026 Audit (`v1.1-detection`)

**Thesis Title:** *AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms*  
**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence  
**Institution:** Faculty of Applied Computer Sciences and Humanities, Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)  
**Supervisors:** Prof. Dr. Markus Oermann (Primary Supervisor), Prof. Dr. Ivan Yamshchikov (Secondary Supervisor)  
**Addendum Date:** 23 December 2026  
**Baseline Preservation:** Frozen `v1.0-thesis` Wave 1 logs (`month_3_evaluation/raw_logs/`, $N = 144$) and baseline summary (`month_3_evaluation/results/EMPIRICAL_SUMMARY.md`) remain completely unaltered.  

---

### Intellectual Property & Open Access License Notice

```
Copyright (c) 2026 Pratyay Mondal. All rights reserved.
Technical University of Applied Sciences Würzburg-Schweinfurt (THWS).

This documentation and the underlying empirical evaluation artifacts are licensed
under the Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0).
You are free to share (copy and redistribute the material in any medium or format) and
adapt (remix, transform, and build upon the material) under the following terms:
1. Attribution — You must give appropriate credit, provide a link to the license, and
   indicate if changes were made. You may do so in any reasonable manner.
2. NonCommercial — You may not use the material for commercial purposes.
Full License Legal Code: https://creativecommons.org/licenses/by-nc/4.0/legalcode
```

---

## 1. Purpose & Data Isolation

This addendum documents the **Wave 2 in-the-wild empirical audit** conducted on **21–23 December 2026** using release **`v1.1-detection`** of the *AI Transparency & Provenance Validator* across **1,272 live items** (221 Facebook, 251 Instagram, 800 WhatsApp Web).

All Wave 2 telemetry and outputs are isolated from Wave 1:
- **Wave 1 (Frozen Baseline, `v1.0-thesis`):** `month_3_evaluation/raw_logs/` → `month_3_evaluation/results/` ($N = 144$ live; plus Experiment A ground-truth benchmark $N = 12$, Macro $F_1 = 1.0000$)
- **Wave 2 (Expanded Post-Dec 2 Audit, `v1.1-detection`):** `month_3_evaluation/raw_logs_v1_1_post_dec2/` → `month_3_evaluation/results_v1_1_post_dec2/` ($N = 1,272$ live)

Detailed per-platform Wave 2 tables and 300-DPI figures are compiled in:
- [`EMPIRICAL_SUMMARY.md`](../month_3_evaluation/results_v1_1_post_dec2/EMPIRICAL_SUMMARY.md)
- [`fig1_verdict_distribution.png`](../month_3_evaluation/results_v1_1_post_dec2/fig1_verdict_distribution.png)
- [`fig2_token_length_deadzone.png`](../month_3_evaluation/results_v1_1_post_dec2/fig2_token_length_deadzone.png)
- [`fig3_processing_latency.png`](../month_3_evaluation/results_v1_1_post_dec2/fig3_processing_latency.png)

---

## 2. Wave 1 (`v1.0-thesis`) vs. Wave 2 (`v1.1-detection`) Comparison

| Metric | Wave 1 (`v1.0-thesis`, Nov 2026) | Wave 2 (`v1.1-detection`, Dec 2026) | Combined Cross-Wave Total |
|:---|:---:|:---:|:---:|
| **Session Collection Dates** | 23 Nov 2026 | 21–23 Dec 2026 | Nov–Dec 2026 |
| **Extension Version** | `v1.0-thesis` (`0.1.0`) | `v1.1-detection` (`1.1.0`) | — |
| **Experiment A Ground-Truth ($N$)** | $N = 12$ (Macro $F_1 = 1.0000$) | *(Reused frozen `v1.0` baseline)* | $N = 12$ (Macro $F_1 = 1.0000$) |
| **Live Items Audited ($N$)** | **144** | **1,272** | **1,416** |
| — Facebook | 32 | 221 | 253 |
| — Instagram | 38 | 251 | 289 |
| — WhatsApp Web | 74 | 800 | 874 |
| **Live Images Inspected** | **46** (0 FB, 38 IG, 8 WA) | **469** (176 FB, 250 IG, 43 WA) | **515** (176 FB, 288 IG, 51 WA) |
| **C2PA Valid (Surviving)** | 0 / 46 (0.0%) | 0 / 469 (0.0%) | **0 / 515 (0.0%)** |
| **C2PA Stripped (of Images)** | 46 / 46 (**100.0%**) | 469 / 469 (**100.0%**) | **515 / 515 (100.0%)** |
| **C2PA None (Non-Image Items)** | 98 / 144 (68.06%) | 803 / 1,272 (63.13%) | 901 / 1,416 (63.63%) |
| **`🟡 Platform Tagged` (All Platforms)** | 0 / 144 (0.0%) | 80 / 1,272 (6.29%) | 80 / 1,416 (5.65%) |
| **`🟡 Platform Tagged` (Public FB + IG)** | 0 / 70 (**0.0%**) | 80 / 472 (**16.95%**) | 80 / 542 (14.76%) |
| — Facebook | 0 / 32 (0.0%) | 34 / 221 (**15.38%**) | 34 / 253 (13.44%) |
| — Instagram | 0 / 38 (0.0%) | 46 / 251 (**18.33%**) | 46 / 289 (15.92%) |
| — WhatsApp Web (E2EE) | 0 / 74 (0.0%) | 0 / 800 (**0.0%**) | 0 / 874 (0.0%) |
| **`⚪ Unverifiable` Verdict** | 144 / 144 (100.0%) | 1,192 / 1,272 (93.71%) | 1,336 / 1,416 (94.35%) |
| **Dead Zone ($T < 50$ Tokens)** | 109 / 144 (75.69%) | 1,190 / 1,272 (93.55%) | **1,299 / 1,416 (91.74%)** |
| — Facebook Median (Dead Zone) | 60 tokens (37.5%) | 18 tokens (99.1%) | — |
| — Instagram Median (Dead Zone) | 16 tokens (100.0%) | 16 tokens (100.0%) | — |
| — WhatsApp Median (Dead Zone) | 26 tokens (79.73%) | 13 tokens (90.0%) | — |
| **Overall Median Token Length (IQR)** | 27 tokens (15–45) | 14 tokens (9–24) | — |
| **Eligible $T \ge 50$ Spans (`zScore` Eval.)** | 35 (35 evaluated) | 82 (81 evaluated; 1 entropy-gated) | 117 (116 evaluated) |
| **Latency Mean / Median (ms)** | 50.86 ms / 6 ms | 24.64 ms / 3 ms | — |
| **Latency $p_{95}$ / Max (ms)** | 187 ms / 192 ms | 184 ms / 370 ms | — |
| **`NFR-02` Latency SLA ($<200$ ms)** | `< 200 ms (100% Met)` | `p95 < 200 ms (Met); max > 200 ms` (9 outliers) | — |

### 2.1 Ultra-Short Caption & Entropy Gating Verification (Wave 2)
Direct inspection of `month_3_evaluation/raw_logs_v1_1_post_dec2/*.json` confirms **zero empty-text captures** across all 1,272 records:
- **`tokenCount == 0`:** `0` on Facebook, `0` on Instagram, `0` on WhatsApp Web.
- **`tokenCount <= 1` (`tokenCount == 1`):** `25` total (`4` FB, `6` IG, `15` WA). Because `TextAnalyzer.estimateTokenCount()` clamps non-empty strings to a minimum of `1`, all 25 entries represent genuine ultra-short posts, single words, or emoji messages (`H2` ranged `2.281–2.807` bits on FB, `1.585–3.17` bits on IG, and `0–2.522` bits on WA, with the three `H2 = 0` WhatsApp items reflecting single/repeated-character or emoji-only messages).
- **`entropyGated == true`:** `1,191 / 1,272` (`93.63%`) total — `220 / 221` FB (`99.55%`), `251 / 251` IG (`100.0%`), `720 / 800` WA (`90.0%`). Exactly **1** Facebook post exceeded 50 tokens (`postIndex = 3`, `189` tokens, `H2 = 6.057` bits) yet was appropriately entropy-gated (`zScore = null`).
- **Latency Tail Outliers ($>200$ ms):** `9 / 1,272` (`0.71%`) — `4` FB (`219, 276, 278, 301 ms`), `2` IG (`201, 370 ms`), `3` WA (`202, 227, 248 ms`), while $p_{95}$ remained compliant (`184 ms` overall; `106 ms` FB, `31 ms` IG, `185 ms` WA).
- **Detector Implementation Note:** The `515/515` lacking-C2PA finding comes directly from the **real `jumbf_scanner.js` binary APP11/`caBX` header pre-scan** (`c2pa_wasm` is uncompiled in `month_2_engineering/`). See [`DETECTOR_CAPABILITY_AUDIT.md`](DETECTOR_CAPABILITY_AUDIT.md) for the full capability scorecard.

---

## 3. Manual Precision Spot-Check (`🟡 Platform Tagged`)

To verify that the expanded `v1.1-detection` regex (`META_AI_LABEL_REGEX`) and sub-header DOM inspection did not introduce false positives (e.g., matching ordinary captions or lookalike strings such as `"Hawaii info"`), a **live visual precision spot-check** was performed directly in Chrome across **>20 `🟡 Platform Tagged` posts** spanning both **Facebook** and **Instagram**.

- **Result:** **100% of spot-checked `🟡 Platform Tagged` posts** displayed genuine native Meta header or sub-header disclosure labels (`"AI info"`, `"AI content"`, `"KI-Info"`, and related localized variants).
- **Observed False Positives:** **0** across the inspected sample.
- **Note on Recall & Selector Scope:** While observed precision on the spot-check was 100%, recall cannot be bounded purely from passive auditing because Meta may render disclosures inside shadowed UI states, off-screen modals, or newly introduced label phrasings outside the current regex dictionary. Additionally, `platform_adapters.js` (`detectPlatformNativeLabel`) scans the full `postNode.innerText` rather than header nodes alone (so organic body text containing phrases like `"AI info policy"` can trigger a false positive in principle; **0 false positives** were observed across the `>20` manually spot-checked posts).

---

## 4. Methodological Note: Confounding & Regime Shift (2 December 2026)

> [!IMPORTANT]
> The increase in public Facebook and Instagram disclosure detection from **`0.0%` ($0/70$) in Wave 1** to **`16.95%` ($80/472$) in Wave 2** must **not** be attributed exclusively to either platform policy change or detector updates in isolation.

Two concurrent changes occurred between Wave 1 (23 November 2026) and Wave 2 (21–23 December 2026):
1. **Measurement Instrumentation Update (`v1.0` → `v1.1-detection`):** Wave 2 expanded `META_AI_LABEL_REGEX` to capture `"AI content"`, `"AI-generated"`, `"KI-Inhalt(e)"`, and `"AI label"` in post sub-header spans directly beneath usernames, fixing a known blind spot for Meta's newer phrasing.
2. **Regulatory & Platform Regime Shift (2 December 2026):** Wave 2 was collected *after* the **2 December 2026** Article 111(4) / Digital Omnibus (`Regulation (EU) 2026/1744`) transitional deadline for pre-existing generative AI systems and coincided with Meta's expanded rollout of photorealistic AI-image labeling in European feeds.

Accordingly, the `0.0% → 16.95%` jump represents a **combined instrumentation + regime-shift effect**. Reporting both waves separately preserves strict scientific transparency and ensures the frozen `v1.0-thesis` baseline remains directly reproducible.

---

## 5. Cross-Wave Takeaway Paragraph (Ready for `thesis_manuscript/04_empirical_evaluation.md`)

> Across two temporally distinct field-audit waves spanning **1,416 live items** on Facebook ($n = 253$), Instagram ($n = 289$), and WhatsApp Web ($n = 874$) between November and December 2026—comprising the frozen `v1.0-thesis` baseline ($N = 144$) and the expanded post-2 December 2026 `v1.1-detection` audit ($N = 1,272$)—**every single audited media image lacked a surviving C2PA JUMBF manifest (`515/515` live images stripped; `0.0%` survival)**. The remaining `901/1,416` (`63.63%`) items recorded `C2PA None` solely because they were text-only or non-image items. On public feeds, native platform AI disclosure labels rose from `0.0%` ($0/70$) in Wave 1 to `16.95%` ($80/472$: `15.38%` on Facebook, `18.33%` on Instagram) in Wave 2—a shift jointly attributable to the expanded `v1.1-detection` `"AI content"` matcher (confirmed with 0 false positives in a manual spot-check of $>20$ live posts) and Meta's post-2 December 2026 labeling rollout aligned with the EU AI Act's transitional deadline under `Regulation (EU) 2026/1744`—whereas end-to-end encrypted WhatsApp Web exhibited `0.0%` ($0/874$) platform labels in both waves. Simultaneously, **91.74% (`1,299/1,416`)** of all captions and messages fell below the $50$-token statistical watermarking threshold (`75.69%` in Wave 1; `93.55%` in Wave 2), leaving only `116` spans evaluated for SynthID $z$-scores across the combined corpus (via the local deterministic mock SynthID gateway; live proprietary Gemini/Claude detection requires vendor keys/APIs). Client-side auditing remained responsive throughout, maintaining `p95` latencies below the `200 ms` `NFR-02` target (`187 ms` in Wave 1, `184 ms` in Wave 2), with nine tail outliers (`0.71%`, max `370 ms`) observed during high-volume scrolling in Wave 2. Together, these cross-wave results confirm that despite emerging deployer-level labeling on public feeds, the structural gap between upstream cryptographic marking (Art. 50(2)), platform distribution, and client-side verifiability (Art. 50(5)) persists at scale.

---

```
Addendum compiled alongside month_3_evaluation/results_v1_1_post_dec2/EMPIRICAL_SUMMARY.md
THWS Master's Thesis Evaluation Workspace · CC BY-NC 4.0
```
