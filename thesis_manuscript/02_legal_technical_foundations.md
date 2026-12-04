# Chapter 2: Legal Foundations and Technical State of the Art

> **Source Mapping:** [`documentation/MONTH_1_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/MONTH_1_DOCUMENTATION.md) (§2–§5), [`docs/month_1/art50_compliance_matrix.md`](file:///Users/pratyay/Documents/THWS/thesis/docs/month_1/art50_compliance_matrix.md), [`docs/month_1/c2pa_vs_synthid_comparison.md`](file:///Users/pratyay/Documents/THWS/thesis/docs/month_1/c2pa_vs_synthid_comparison.md), [`docs/month_1/legal_technical_crosswalk.md`](file:///Users/pratyay/Documents/THWS/thesis/docs/month_1/legal_technical_crosswalk.md).

---

## 2.1 Doctrinal Analysis of EU AI Act Article 50 (Regulation (EU) 2024/1689)
- **Risk-Based Positioning & Fundamental Rights:** Recitals 131–134; EU Charter of Fundamental Rights (Arts. 8, 11, 38).
- **Article 50(2) — Upstream Provider Marking Duty:** Machine-readable marking and detectability at generation; the composite quality standard (*"effective, interoperable, robust and reliable to the extent technically feasible"*).
- **Article 50(4a) — Deployer Audiovisual Disclosure:** Mandatory disclosure of synthetic image, audio, or video deepfakes; interaction with intermediary platform tags (*"AI info"*, *"KI-Info"*, *"Made with AI"*).
- **Article 50(4b) — Deployer Text Disclosure & The Editorial Exemption Paradox:** Public-interest synthetic text disclosure vs. human editorial review exemption; light human editing simultaneously extinguishes legal duty and erodes statistical watermarks ($z < 3.0$).
- **Article 50(5) — First-Exposure Presentation Mandate:** Clear, distinguishable, accessible presentation at first interaction.
- **Enacted 2026 Governance & Enforcement Timeline:**
  - **June 2026:** EU AI Office *Code of Practice on Transparency of AI-Generated Content* (`@eu_code_of_practice_transparency_2026`: Section 1: Providers; Section 2: Deployers).
  - **20 July 2026:** European Commission *Guidelines on the implementation of the transparency obligations under Article 50 of Regulation (EU) 2024/1689* (`C(2026) 5054 final`, `@ec_guidelines_art50_2026`).
  - **2 August 2026:** General date of application of Article 50 transparency obligations and national/EU enforcement powers.
  - **2 December 2026:** Transitional deadline under the *Digital Omnibus on AI* (`Regulation (EU) 2026/1744`, `@eu_digital_omnibus_2026`) for providers of generative AI systems placed on the market before 2 August 2026 to comply with Article 50(2) machine-readable marking.

## 2.2 Cryptographic Container Provenance: C2PA v2.1 & JUMBF
- **Architecture:** Coalition for Content Provenance and Authenticity (C2PA) v2.1; ISO/IEC 19566-5 JUMBF boxes (`APP11` markers `0xFF 0xEB` in JPEG; `caBX` chunks in PNG/WebP).
- **Hard Cryptographic Binding:** SHA-256 payload hashing (`c2pa.hash.data`) and ECDSA ES256 X.509 signatures.
- **Controlled Meta Pipeline Compression Stress Test (`0/8` Survival):**
  - Baseline asset: `signed_test_image.jpg` ($3000 \times 2000\text{ px}$, $1,506,131$ bytes), inspected via `c2pa-python` v0.38.1 / `c2pa-rs` v0.91.3.
  - Insert **Table 2.1** from `MONTH_1_DOCUMENTATION.md` §3.3 (`CTRL-01` to `WA-02`): $100\%$ manifest destruction across all 8 simulated Facebook, Instagram, and WhatsApp pipelines (`FB-01`–`WA-02`, $0/8$ survival), including WhatsApp client-side pre-E2EE stripping.

## 2.3 Generative Statistical Watermarking: SynthID-Text & Green-List PRF
- **Generative Mechanics:** Kirchenbauer et al. (ICML 2023) HMAC-SHA256 keyed green/red vocabulary partitioning ($\gamma = 0.5$, logit bias $\delta = 2.5$) and Google DeepMind SynthID-Text tournament sampling.
- **Zero-Shot Hypothesis Testing:** One-proportion $z$-score statistic ($z = \frac{2|s|_G - T}{\sqrt{T}}$) with decision rule $z > 3.00$ ($p < 1.35 \times 10^{-3}$).
- **13-Perturbation Social Media Robustness Battery:**
  - Insert **Table 2.2** from `MONTH_1_DOCUMENTATION.md` §4.3 (`text_robustness_test.py`): Strong survival on `verbatim` ($z = +13.59$), `emoji_hashtag_noise` ($z = +13.04$), and `paraphrase` ($z = +6.70$); complete erasure on `translation_es` ($z = +2.83$), `full_shuffle` ($z = +1.61$), `other_lm_rewrite` ($z = +0.99$), and `translation_de` ($z = -1.24$).
- **Asymptotic Length & Entropy Bounds:** Square-root power law ($z \propto \sqrt{T}$) creating the $<50$-token dead zone, plus Shannon conditional entropy dependency.

## 2.4 Cross-Modal Provenance Comparison & The Legal-Technical Crosswalk
- **The Adjective Incompatibility Trap:** C2PA is interoperable but not robust to transcoding; SynthID-Text is robust to copy-paste/noise but lacks cross-provider interoperability and fails on micro-spans.
- Insert **Table 2.3** (Legal-Technical Cross-Walk Matrix from `MONTH_1_DOCUMENTATION.md` §5).
