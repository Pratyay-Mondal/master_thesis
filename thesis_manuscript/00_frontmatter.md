# Frontmatter — Master's Thesis

<!-- 
  THWS Master's Thesis Manuscript Workspace
  Title: AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms
  Author: Pratyay Mondal · M.Sc. Artificial Intelligence · THWS
  License: CC BY-NC 4.0
-->

## Title Page Metadata

- **Title:** AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms
- **Degree:** Master of Science (M.Sc.) in Artificial Intelligence
- **Faculty:** Faculty of Applied Computer Sciences and Humanities (FIW)
- **Institution:** Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)
- **Author:** Pratyay Mondal
- **Primary Supervisor:** Prof. Dr. Markus Oermann
- **Secondary Supervisor:** Prof. Dr. Ivan Yamshchikov
- **Submission Date:** 07 April 2027 *(Official THWS Registration: 07 October 2026)*
- **License:** Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)

---

## Abstract (English)

> *[Draft Placeholder — ~250–300 words]*
>
> The European Union Artificial Intelligence Act (Regulation (EU) 2024/1689) introduces binding transparency obligations under Article 50, requiring upstream AI providers to mark synthetic outputs in a machine-readable format (Art. 50(2)) and downstream deployers to disclose deepfakes and public-interest synthetic text at first exposure (Art. 50(4)–(5)). However, a fundamental *de jure* versus *de facto* gap persists on consumer social media platforms.
>
> This thesis investigates the technical and legal feasibility of bridging this gap at the point of consumption. First, controlled stress tests demonstrate that C2PA v2.1 cryptographic container manifests suffer a $0/8$ ($0.0\%$) survival rate across simulated Meta CDN pipelines, while statistical text watermarking (SynthID-Text / Kirchenbauer green-list) collapses below detection thresholds ($z < 3.0$) on short captions and cross-lingual translations across a 13-perturbation robustness battery. Second, we engineer the **AI Transparency & Provenance Validator**, a privacy-preserving Manifest V3 Chrome extension implementing binary JUMBF pre-scanning (`FR-01`), sub-50-token and Shannon conditional entropy gating (`FR-02`), deterministic Article 50 compliance logic (`FR-03`), and an isolated Shadow DOM progressive-disclosure UI (`FR-04`), verified by 75/75 passing unit tests.
>
> Empirical evaluation across a controlled ground-truth benchmark ($N = 12$, Macro $F_1 = 1.0000$) and an in-the-wild field audit of $N = 144$ live posts/messages across Facebook ($n = 32$), Instagram ($n = 38$), and WhatsApp Web ($n = 74$) reveals $100.0\%$ C2PA stripping across all $46/46$ audited media images, $0.0\%$ native platform AI disclosures, and a $75.69\%$ ($109/144$) prevalence of captions falling into the $<50$-token watermarking dead zone, all audited at a real-time mean latency of $50.86\text{ ms}$ (median $6.0\text{ ms}$, $p_{95} = 187.0\text{ ms}$). Finally, we synthesize these findings into a tripartite legal-technical advisory framework for AI providers, Very Large Online Platforms (VLOPs), and independent client-side auditors framed around the enacted **June 2026** *Code of Practice on Transparency of AI-Generated Content*, the **20 July 2026** Commission Guidelines (`C(2026) 5054 final`), the **2 August 2026** general application of Article 50, and the **2 December 2026** transitional deadline under the *Digital Omnibus on AI* (`Regulation (EU) 2026/1744`).

---

## Zusammenfassung (Deutsch)

> *[Entwurf Platzhalter — ~250–300 Wörter]*
>
> Die Verordnung (EU) 2024/1689 (EU AI Act) verpflichtet Anbieter generativer KI-Systeme gemäß Artikel 50(2) zur maschinenlesbaren Kennzeichnung synthetischer Inhalte sowie Betreiber gemäß Artikel 50(4)–(5) zur transparenten Offenlegung gegenüber Endnutzern. Diese Masterarbeit untersucht die empirische Diskrepanz zwischen gesetzlichem Anspruch und technischer Realität auf sozialen Plattformen (Facebook, Instagram, WhatsApp Web) und entwickelt eine clientseitige Manifest-V3-Browsererweiterung zur Echtzeit-Verifikation von C2PA-Containern und statistischen Textwasserzeichen (SynthID-Text) unter strikter Einhaltung der DSGVO-Datenminimierung (Art. 5 Abs. 1 lit. c DSGVO).

---

## Table of Contents

1. Chapter 1: Introduction (`01_introduction.md`)
2. Chapter 2: Legal Foundations and Technical State of the Art (`02_legal_technical_foundations.md`)
3. Chapter 3: System Architecture & Implementation (`03_system_architecture.md`)
4. Chapter 4: Empirical Evaluation & In-the-Wild Benchmarking (`04_empirical_evaluation.md`)
5. Chapter 5: Legal-Technical Synthesis & Policy Recommendations (`05_legal_technical_synthesis.md`)
6. Chapter 6: Conclusion, Limitations & Future Work (`06_conclusion_future_work.md`)

---

## List of Figures

- **Figure 4.1:** Article 50 Verdict Distribution Across Meta Platforms ($N = 144$) — [`month_3_evaluation/results/fig1_verdict_distribution.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/fig1_verdict_distribution.png)
- **Figure 4.2:** Caption Token Length Distribution & Watermarking Dead Zone by Platform — [`month_3_evaluation/results/fig2_token_length_deadzone.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/fig2_token_length_deadzone.png)
- **Figure 4.3:** Client-Side Processing Latency by Platform vs. 200 ms Budget (`NFR-02`) — [`month_3_evaluation/results/fig3_processing_latency.png`](file:///Users/pratyay/Documents/THWS/thesis/month_3_evaluation/results/fig3_processing_latency.png)

---

## List of Tables

- **Table 2.1:** Meta Pipeline C2PA Compression Stress Test Results (`CTRL-01` to `WA-02`, 0/8 survival)
- **Table 2.2:** SynthID-Text Robustness Battery Across 13 Social Media Transformations
- **Table 2.3:** Legal-Technical Cross-Walk Matrix (EU AI Act Art. 50 vs. C2PA & SynthID-Text)
- **Table 3.1:** Unit Test Suite Verification Matrix (75/75 passing across 15 suites in 5 unit test files)
- **Table 4.1:** Experiment A Controlled Ground-Truth Confusion Matrix ($N = 12$, Macro $F_1 = 1.0000$)
- **Table 4.2:** Experiment B In-the-Wild Meta Ecosystem Provenance & Compliance Breakdown ($N = 144$)
- **Table 4.3:** Experiment B Caption Token Length & Client-Side Latency Quantiles
- **Table 5.1:** Enacted 2026 Regulatory Timeline & Post-2026 Standardization Roadmap

---

## Eigenständigkeitserklärung (Declaration of Authorship)

> Ich erkläre hiermit ehrenwörtlich, dass ich die vorliegende Masterarbeit selbstständig verfasst und keine anderen als die angegebenen Quellen und Hilfsmittel benutzt habe. Alle wörtlich oder sinngemäß übernommenen Stellen habe ich als solche kenntlich gemacht. Die Arbeit wurde bisher in gleicher oder ähnlicher Form keiner anderen Prüfungsbehörde vorgelegt und auch noch nicht veröffentlicht.
>
> Würzburg, den [Datum]
>
> ___________________________  
> Pratyay Mondal
