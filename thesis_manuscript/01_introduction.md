# Chapter 1: Introduction

> **Source Mapping:** [`documentation/MONTH_1_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/MONTH_1_DOCUMENTATION.md) (§1), [`documentation/MONTH_3_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/MONTH_3_DOCUMENTATION.md) (§1.1), [`month_4_thesis/THESIS_STRUCTURE_AND_MAPPING.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/THESIS_STRUCTURE_AND_MAPPING.md) (§2).  
> **Citations:** See [`bibliography.bib`](file:///Users/pratyay/Documents/THWS/thesis/thesis_manuscript/bibliography.bib).

---

## 1.1 The Proliferation of Generative AI and the Epistemic Crisis on Social Media
- Context: Rapid saturation of consumer social media feeds (Facebook, Instagram, WhatsApp) with synthetic diffusion imagery and LLM-generated commentary.
- Epistemic threat to democratic discourse, consumer autonomy, and public trust.

## 1.2 The De Jure vs. De Facto Transparency Gap
- Post-August 2026 EU AI Act (Regulation (EU) 2024/1689) context:
  - **June 2026:** EU AI Office published the final *Code of Practice on Transparency of AI-Generated Content* (Section 1: Providers; Section 2: Deployers).
  - **20 July 2026:** European Commission adopted *Guidelines on the implementation of the transparency obligations under Article 50 of Regulation (EU) 2024/1689* (`C(2026) 5054 final`).
  - **2 August 2026:** General date of application of Article 50 transparency obligations and national/EU enforcement powers.
  - **2 December 2026:** Transitional deadline under the *Digital Omnibus on AI* (`Regulation (EU) 2026/1744`) for providers of generative AI systems placed on the market before 2 August 2026 to comply with Article 50(2) machine-readable marking.
- *The Core Contradiction:* Legislation presumes an intact end-to-end provenance chain from upstream provider (Art. 50(2)) to downstream deployer (Art. 50(4)) to end user at first exposure (Art. 50(5)). In reality, commercial platforms act as lossy transcoding intermediaries that strip cryptographic metadata, rely on bypassed voluntary disclosure toggles, and host short-form captions that break statistical watermarking.

## 1.3 Problem Statement & Core Thesis
- Platform self-regulation and server-side heuristics fail to provide verifiable, auditable transparency.
- Closing the gap requires decentralized, client-side provenance auditing operating directly in the user's browser viewport under strict GDPR data minimization (Art. 5(1)(c)).

## 1.4 Research Questions (RQ1–RQ3)
1. **RQ1 (Technical Feasibility):** Can a client-side Manifest V3 browser extension verify multimodal AI provenance (C2PA JUMBF containers and SynthID-Text statistical watermarks) in real time ($< 200\text{ ms/post}$) without degrading scrolling performance or violating GDPR data minimization?
2. **RQ2 (Empirical Reality):** To what extent do current social media platform pipelines (Facebook, Instagram, WhatsApp Web) preserve or destroy technical provenance signals and surface Article 50 disclosures in the wild?
3. **RQ3 (Legal-Technical Synthesis):** How must statutory terms under Article 50 ("machine-readable", "detectable", "effective, interoperable, robust and reliable", "first exposure") be operationalized into concrete technical standards and regulatory policies?

## 1.5 Methodological Triangulation & Meta Ecosystem Scope Expansion
- **Doctrinal Legal Analysis (50%):** Statutory deconstruction of Regulation (EU) 2024/1689 Art. 50(2), 50(4a/b), 50(5), Recitals 131–134, Commission Guidelines `C(2026) 5054 final`, the June 2026 Code of Practice, and `Regulation (EU) 2026/1744`.
- **Design Science & Software Engineering (25%):** Manifest V3 browser extension (`month_2_engineering/`, 75/75 passing unit tests).
- **Empirical Benchmarking & Field Auditing (25%):** Controlled ground-truth evaluation ($N = 12$) and in-the-wild Meta ecosystem audit ($N = 144$).
- **Justification of Multi-Platform Scope Expansion:** While the initial research proposal anchored on Facebook alone, supervisor-approved refinement (Colloquium 1) expanded the empirical perimeter across **three complementary Meta architectures**: **Facebook** and **Instagram** (evaluating shared server-side CDN transcoding and JPEG/WebP downscaling alongside native `"AI info"` / `"KI-Info"` labels) and **WhatsApp Web** (evaluating a comparative end-to-end encrypted channel where image compression and metadata stripping happen client-side prior to transmission, eliminating server-side labeling).

## 1.6 Summary of Contributions & Thesis Structure
- **Contribution 1:** Empirical proof of $0/8$ synthetic C2PA survival and $46/46$ ($100.0\%$) live image C2PA stripping across Meta pipelines.
- **Contribution 2:** Quantification of the in-the-wild $<50$-token watermarking dead zone ($75.69\%$, $109/144$ captions).
- **Contribution 3:** Open-source, GDPR-compliant Manifest V3 client-side auditor (`AI Transparency & Provenance Validator`) achieving $F_1 = 1.0000$ in controlled tests and $50.86\text{ ms}$ mean latency in the wild.
- **Contribution 4:** Tripartite policy advisory framework for AI providers, VLOPs, and independent auditors.
