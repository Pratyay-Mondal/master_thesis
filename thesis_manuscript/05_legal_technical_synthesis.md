# Chapter 5: Legal-Technical Synthesis & Policy Recommendations

> **Source Mapping:** [`month_4_thesis/POLICY_AND_ADVISORY_FRAMEWORK.md`](file:///Users/pratyay/Documents/THWS/thesis/month_4_thesis/POLICY_AND_ADVISORY_FRAMEWORK.md), [`documentation/MONTH_4_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/MONTH_4_DOCUMENTATION.md) (§2–§3).

---

## 5.1 The Tripartite Provenance Breakdown
- Synthesis of the three empirical failure modes observed in Chapter 4:
  1. **Universal Container Stripping ($46/46$ live images, $100.0\%$):** Nullifies upstream C2PA compliance under Article 50(2) during platform distribution.
  2. **Voluntary Disclosure Failure ($0/144$ native tags, $0.0\%$):** Demonstrates that self-labeling toggles fail to operationalize Article 50(4).
  3. **The Micro-Span Verification Dead Zone ($109/144$ captions $<50$ tokens, $75.69\%$):** Operationalizes Recital 133's recognition of technical limitations in short-form text.

## 5.2 Recommendations for AI Providers (Article 50(2))
- **Mandatory Dual-Layer Provenance:** Couple C2PA v2.1+ container manifests (syntactic PKI identity) with imperceptible pixel/token statistical watermarking (semantic resilience), linked via truncated assertion hashes.
- **Privacy-Preserving Public Verification APIs:** Require standardized, rate-limited verification endpoints accepting strictly minimized payloads (`{ text }` or token hashes) without exposing private watermark keys.

## 5.3 Recommendations for Social Media Platforms & VLOPs (Article 50(4))
- **CDN Metadata Box Passthrough & Re-Signing:** Reconfigure transcoding pipelines (ImageMagick/libjpeg/WebP) to preserve ISO/IEC 19566-5 `APP11` / `caBX` JUMBF boxes, and issue child C2PA claims when resizing alters pixel hashes.
- **Automated Ingestion Enforcement Gates:** Replace opt-in "AI info" toggles with automated pre-publishing provenance scanners that lock mandatory disclosure badges.
- **E2EE Client-Side Preservation:** Preserve JUMBF boxes and local forwarding provenance headers inside end-to-end encrypted clients (e.g., WhatsApp) without breaking E2EE confidentiality.

## 5.4 Empowering End-Users & Independent Auditors (Article 50(5))
- **Decentralized Client-Side Watchdogs:** Recognize independent browser extensions as essential compliance auditing infrastructure under the Digital Services Act (DSA) and EU AI Act.
- **Progressive-Disclosure UX Standards:** Mandate plain-English legal verdicts at first exposure, collapsible technical diagnostics, and explicit `⚪ Unverifiable` epistemic states for micro-spans.

## 5.5 Standardization & Enforcement Roadmap (2026–2027)
- Insert **Table 5.1** from `POLICY_AND_ADVISORY_FRAMEWORK.md` §5:
  - **Q2 2026:** CEN-CENELEC JTC 21 draft Harmonised Standards.
  - **December 2, 2026:** European AI Office Code of Practice finalization.
  - **February 2, 2027:** Full statutory enforcement of Article 50(2) & 50(4) and Article 99 administrative fines.
  - **Q3 2027:** Civil society & regulatory deployment of client-side auditing frameworks.
