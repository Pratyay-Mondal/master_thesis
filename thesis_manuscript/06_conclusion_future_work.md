# Chapter 6: Conclusion, Limitations & Future Work

> **Source Mapping:** [`month_4_thesis/THESIS_STRUCTURE_AND_MAPPING.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/THESIS_STRUCTURE_AND_MAPPING.md) (§2), [`month_4_thesis/DEFENSE_OUTLINE.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/DEFENSE_OUTLINE.md).

---

## 6.1 Summary of Legal, Technical, and Empirical Contributions
- **Legal:** Operationalized EU AI Act Article 50(2), 50(4a/b), and 50(5) into a deterministic three-valued legal-technical crosswalk.
- **Technical:** Engineered and unit-tested (75/75 passing) a GDPR-compliant Manifest V3 client-side validator combining binary JUMBF pre-scanning, Shannon conditional entropy gating, and Shadow DOM progressive-disclosure UI.
- **Empirical:** Quantified the real-world Meta ecosystem transparency gap ($N = 144$ live posts, $46/46$ images stripped, $0\%$ platform labels, $75.69\%$ sub-50-token dead zone, $50.86\text{ ms}$ mean latency).

## 6.2 Methodological & Technical Limitations
- **Proprietary Watermark Key Access:** Production SynthID-Text keys remain server-side; live text evaluation relied on token/entropy gating while end-to-end $z$-score classification was validated against a deterministic simulator in controlled mock testbeds.
- **Platform Scope & DOM Volatility:** Live field auditing focused on the Meta ecosystem (Facebook, Instagram, WhatsApp Web); selector adapters require ongoing maintenance against obfuscated React/SPA class churn.
- **Modality Scope:** Video and audio streams (e.g., Reels, voice notes) were excluded from live runtime scanning in `v1.0-thesis`.

## 6.3 Future Research Directions
- **Federated Zero-Knowledge Watermark Verification:** Cryptographic protocols allowing client-side extensions to verify LLM watermarks without exposing private PRF seeds or leaking user-viewed text.
- **Client-Side WebAssembly / WebGPU Verification:** Extending `FR-01` and `FR-02` to audiovisual deepfake provenance and multi-provider C2PA trust-list resolution directly in the browser.
- **Cross-Platform DSA Watchdog Telemetry:** Expanding automated compliance auditing to TikTok, X, and YouTube Shorts to generate longitudinal regulatory evidence for the European AI Office.
