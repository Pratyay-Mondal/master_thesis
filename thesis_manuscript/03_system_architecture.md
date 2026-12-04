# Chapter 3: System Architecture & Implementation: The AI Transparency & Provenance Validator

> **Source Mapping:** [`documentation/MONTH_2_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/MONTH_2_DOCUMENTATION.md) (§1–§5), [`month_2_engineering/manifest.json`](file:///Users/pratyay/Documents/THWS/thesis/month_2_engineering/manifest.json).

---

## 3.1 Architectural Philosophy: Local Autonomy & GDPR Privacy-by-Design
- **Zero Platform Trust:** Client-side verification directly in the browser DOM without relying on platform-supplied verification APIs.
- **GDPR Article 5(1)(c) Data Minimization (`NFR-01`):** No PII, usernames, profile pictures, cookies, or URLs are ever transmitted. Outbound text verification payloads are strictly minimized to `{ text }` (`buildMinimizedSynthIdPayload`, `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`).

## 3.2 Manifest V3 Topology & Dual-Observer DOM Pipeline
- **Three-Tier Architecture:** Content Scripts (`content_script.js`, `platform_adapters.js`, `ui_injector.js`), Background Service Worker (`background.js` CORS bypass & verification gateway), and Isolated Shadow DOM Web Components (`badge_component.js`, `drawer_component.js`).
- **Dual-Observer Throttling (`NFR-02`):** `MutationObserver` captures dynamically mounted React/SPA feed nodes; `IntersectionObserver` defers cryptographic and statistical auditing until posts enter the active viewport.
- **Platform Adapters:** `FacebookAdapter`, `InstagramAdapter`, and `WhatsAppAdapter` (including `div[role="row"]` vs. inner message bubble deduplication and native `"AI info"` / `"KI-Info"` / `"Made with AI"` label detection).

## 3.3 Binary Image Provenance Engine (`FR-01`)
- **Sub-Millisecond JUMBF Pre-Scanner (`jumbf_scanner.js`):** Scans binary `Uint8Array` image buffers for JPEG `APP11` (`0xFF 0xEB ... JP\0\0`) and PNG/WebP `caBX` boxes without incurring WebAssembly initialization overhead on stripped CDN assets.
- **WASM Verification Bridge & Fallback (`wasm_loader.js` & `image_provenance.js`):** Attempts native Rust/WASM verification (`c2pa_wasm` crate source in `month_2_engineering/c2pa_wasm/`) only when a JUMBF container is positively detected; if no compiled `.wasm` binary is packaged in unpacked development mode, seamlessly falls back to high-speed JS header claim extraction (`WasmLoader.fallbackVerify()`), while immediately returning `STRIPPED` or `NONE` whenever JUMBF pre-scan is negative.

## 3.4 Statistical Text Provenance & Entropy Gating (`FR-02`)
- **Boilerplate Filtering (`text_extractor.js`):** Strips UI chrome, timestamps, and nested virtual DOM duplicates, normalizing zero-width joiners.
- **Two-Stage Gatekeeper (`text_analyzer.js`):**
  1. Subword BPE-calibrated token estimator (`estimateTokenCount`, ~1.3 tokens/word + Unicode/emoji weighting) enforcing $T \ge 50$ tokens.
  2. Unicode-safe character $n$-gram Shannon entropy ($H_2 \ge 4.5$ bits) and conditional entropy ($H_2 - H_1 \ge 1.9$ bits/char) gating.
- **Text Provenance Coordinator (`text_provenance.js`) & SynthID Gateway (`background.js`):** Dispatches eligible spans through `VERIFY_TEXT_WATERMARK` and evaluates one-tailed normal $p$-values (`upperTailPValue`) against $z > 3.0$.

## 3.5 Deterministic Statutory Compliance Engine (`FR-03`)
- **Three-Valued Logic (`compliance_engine.js`):** Evaluates `art50_2`, `art50_4`, and `art50_5` across `{COMPLIANT, NON_COMPLIANT, UNKNOWN}` and maps them deterministically to four visual pill states:
  - 🟢 `VERIFIED` (Valid C2PA or SynthID $z > 3.0$ + Platform Disclosure)
  - 🟡 `PLATFORM_TAGGED` (Platform Disclosure present, but C2PA stripped by CDN — Art. 50(2) non-compliant in distribution)
  - 🔴 `UNDISCLOSED_AI` (Valid C2PA or SynthID $z > 3.0$, but Deployer omitted disclosure — Art. 50(4) non-compliant)
  - ⚪ `NO_SIGNAL` (Micro-span $<50$ tokens, low entropy, or no detectable provenance — epistemic honesty)

## 3.6 Progressive-Disclosure Shadow DOM UI (`FR-04`)
- **Shadow DOM & Event Isolation (`badge_component.js`, `drawer_component.js`, `ui_injector.js`):** Encapsulated Web Components immune to host platform CSS; `composedPath()` click dismissal; viewport-clamped Top-Layer positioning (440px × 420px).
- **Reversed Information Hierarchy:** Plain-English legal compliance verdicts at the top for non-technical users, with collapsible technical diagnostics (C2PA status, token count, $H_2$, $z$-score, $p$-value) tucked below, plus one-click anonymized **"📥 Export Session JSON"**.

## 3.7 Verification & Unit Test Suite
- Insert **Table 3.1**: Summary of `npm --prefix month_2_engineering test` — **75/75 passing unit tests** across 15 suites in 5 unit test files (`compliance_engine.test.js`, `drawer_top_layer.test.js`, `jumbf_scanner.test.js`, `platform_adapters.test.js`, `text_provenance.test.js`).
