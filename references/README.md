# References & Source Document Inventory

**Thesis:** *AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms*  
**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence · THWS  
**Access Date (All Web Sources):** `2026-12-30`  

---

## 1. Core Regulatory & Technical Reference Index

| # | Official Title | Source / URL | Version / Update Date | Local File | BibTeX Key | License / Tracking Status |
|:---:|:---|:---|:---|:---|:---|:---|
| **1** | Regulation (EU) 2024/1689 (*Artificial Intelligence Act*, Consolidated Text) | [EUR-Lex CELEX:02024R1689-20260727](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02024R1689-20260727) · ELI: `http://data.europa.eu/eli/reg/2024/1689/2026-07-27` | Consolidated 27 Jul 2026 | *(Online reference)* | `eu_ai_act_consolidated_2026` *(original: `eu_ai_act_2024`)* | EU public legislation (no local PDF) |
| **2** | Article 50: Transparency Obligations — AI Act Service Desk Explorer *(non-binding summary)* | [EC AI Act Service Desk](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) | Accessed 30 Dec 2026 | [`eu_official/Article 50_ Transparency obligations for providers and deployers of certain AI systems _ AI Act Service Desk.pdf`](eu_official/Article%2050_%20Transparency%20obligations%20for%20providers%20and%20deployers%20of%20certain%20AI%20systems%20_%20AI%20Act%20Service%20Desk.pdf) (`285 KB`) | *(Supplementary non-binding summary — EUR-Lex authoritative)* | **Git-tracked** (CC BY 4.0, EC Decision 2011/833/EU) |
| **3** | Guidelines on the Implementation of the Transparency Obligations under Article 50 (`C(2026) 5054 final`; `C(2026) 7702`; `OJ C/2026/6005`) | [EC Guidelines Portal](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations) · [OP EU `caabe0cd`](https://op.europa.eu/en/publication-detail/-/publication/caabe0cd-de39-11f1-ba80-01aa75ed71a1/language-en) | Adopted 20 Jul 2026; OJ 12 Nov 2026; portal updated 1 Dec 2026 | [`eu_official/node_17077_printable_pdf.pdf`](eu_official/node_17077_printable_pdf.pdf) (`90 KB`) | `ec_guidelines_art50_2026` | **Git-tracked** (CC BY 4.0, EC Decision 2011/833/EU) |
| **4** | Code of Practice on Transparency of AI-generated Content | [EC Code of Practice Portal](https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content) | Final 10 Jun 2026; page updated 25 Nov 2026 | [`eu_official/node_14729_printable_pdf.pdf`](eu_official/node_14729_printable_pdf.pdf) (`120 KB`) | `eu_code_of_practice_transparency_2026` | **Git-tracked** (CC BY 4.0, EC Decision 2011/833/EU) |
| **5** | European AI Office | [EC AI Office Portal](https://digital-strategy.ec.europa.eu/en/policies/ai-office) | Page updated 25 Nov 2026 | [`eu_official/node_12445_printable_pdf.pdf`](eu_official/node_12445_printable_pdf.pdf) (`255 KB`) | `eu_ai_office_2026` | **Git-tracked** (CC BY 4.0, EC Decision 2011/833/EU) |
| **6** | Market Surveillance Authorities under the AI Act *(Germany SPoC: Bundesnetzagentur)* | [EC Market Surveillance Portal](https://digital-strategy.ec.europa.eu/en/policies/market-surveillance-authorities-under-ai-act) | Page updated 25 Nov 2026 | [`eu_official/node_14020_printable_pdf.pdf`](eu_official/node_14020_printable_pdf.pdf) (`138 KB`) | `eu_market_surveillance_ai_act_2026` | **Git-tracked** (CC BY 4.0, EC Decision 2011/833/EU) |
| **7** | *How Claude's text watermarking works* (SynthID-Text variant, no hidden characters, private-preview Detection API, C2PA for `.png`/`.jpg`/`.svg`) | [Anthropic News](https://www.anthropic.com/news/claude-text-watermark) | Published 14 Aug 2026; updated 1 Sep 2026 | `local_pdfs/How Claude's text watermarking works _ Anthropic.pdf` (`380 KB`) | `anthropic_claude_watermark_2026` | **Local only — copyrighted** (gitignored; see note below) |
| **8** | Dathathri et al. (2024), *Scalable watermarking for identifying large language model outputs*, *Nature* 634(8035), 818–823 | `doi:10.1038/s41586-024-08025-4` | Published Oct 2024 | *(Online / institutional access)* | `dathathri2024synthid` | Already cited in `.bib` |

> **Git History Note for Item #7 (`How Claude's text watermarking works _ Anthropic.pdf`):**  
> This third-party copyrighted PDF was untracked via `git rm --cached` and moved into `references/local_pdfs/` (added to `.gitignore`). It remains in historical initial commit `19396fe`; history was **not** rewritten per repository safety rules.

---

## 2. Thesis Proposal Documents (`docs/proposal/`)

| File | Size | SHA-256 (prefix) | Status |
|:---|:---:|:---:|:---|
| [`docs/proposal/Master_Thesis_Proposal_Pratyay_Mondal.pdf`](../docs/proposal/Master_Thesis_Proposal_Pratyay_Mondal.pdf) | `75 KB` | — | **Git-tracked** (no emails/phone/matriculation IDs detected) |
| [`docs/proposal/Master’s Thesis Proposal- Pratyay Mondal.docx`](../docs/proposal/Master%E2%80%99s%20Thesis%20Proposal-%20Pratyay%20Mondal.docx) | `13 KB` | `c5ae19557d80e62b` | **Git-tracked** (byte-identical duplicate of `proposal.docx`; no PII in `core.xml`) |
| [`docs/proposal/proposal.docx`](../docs/proposal/proposal.docx) | `13 KB` | `c5ae19557d80e62b` | **Git-tracked** (byte-identical duplicate kept without deletion) |

*(Note: No official EU PDF exceeds the 15 MB Git size threshold; total size of `references/eu_official/` is ~0.89 MB.)*
