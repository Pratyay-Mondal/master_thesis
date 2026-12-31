# Chapter 3: System Architecture & Implementation: The AI Transparency & Provenance Validator

> **Source Mapping:** [`documentation/MONTH_2_DOCUMENTATION.md`](../documentation/MONTH_2_DOCUMENTATION.md) (§1–§5), [`documentation/DETECTOR_CAPABILITY_AUDIT.md`](../documentation/DETECTOR_CAPABILITY_AUDIT.md), [`month_2_engineering/manifest.json`](../month_2_engineering/manifest.json).

---

## 3.1 Architectural Philosophy: Local Autonomy & GDPR Privacy-by-Design
- **Zero Platform Trust:** Client-side verification directly in the browser DOM without relying on platform-supplied verification APIs.
- **GDPR Article 5(1)(c) Data Minimization (`NFR-01`):** No PII, usernames, profile pictures, cookies, or URLs are ever transmitted. Outbound text verification payloads are strictly minimized to `{ text }` (`buildMinimizedSynthIdPayload`, `credentials: 'omit'`, `referrerPolicy: 'no-referrer'`).

## 3.2 Manifest V3 Topology & Dual-Observer DOM Pipeline
- **Three-Tier Architecture:** Content Scripts (`content_script.js`, `platform_adapters.js`, `ui_injector.js`), Background Service Worker (`background.js` CORS bypass & verification gateway), and Isolated Shadow DOM Web Components (`badge_component.js`, `drawer_component.js`).
- **Dual-Observer Throttling (`NFR-02`):** `MutationObserver` captures dynamically mounted React/SPA feed nodes; `IntersectionObserver` defers cryptographic and statistical auditing until posts enter the active viewport.
- **Platform Adapters:** `FacebookAdapter`, `InstagramAdapter`, and `WhatsAppAdapter` (including `div[role="row"]` vs. inner message bubble deduplication and native label detection). In `v1.1-detection`, `META_AI_LABEL_REGEX` was expanded to include `"AI content"`, `"AI-generated"`, and `"KI-Inhalt(e)"`. Note that `detectPlatformNativeLabel()` scans the full `postNode.innerText` rather than header nodes alone, so organic caption text mentioning `"AI info policy"` can trigger a false positive in principle (`DETECTOR_CAPABILITY_AUDIT.md`).

## 3.3 Binary Image Provenance Engine (`FR-01`)
- **Binary JUMBF Header Pre-Scanner (`jumbf_scanner.js`):** Real in-memory scanner checking the first 64 KB of `Uint8Array` image buffers for JPEG `APP11` (`0xFF 0xEB ... JP\0\0`), PNG/WebP `caBX`, and BMFF `uuid` boxes.
- **Presence-Only Fallback & Uncompiled WASM Crate (`wasm_loader.js`, `c2pa_wasm/src/lib.rs`):** Although Rust/C2PA crate source exists in `month_2_engineering/c2pa_wasm/`, no compiled `public/wasm/c2pa_wasm_bg.wasm` binary is packaged, `WasmLoader.initWasm()` is never called in `content_script.js`, `readWasmString()` is undefined (`wasm_loader.js:117`), and `lib.rs:51` does not check `reader.validation_status()`. Runtime checks therefore execute `WasmLoader.fallbackVerify()`, which performs **presence-only marker detection and claim-string regex extraction without ECDSA/COSE/X.509/SHA-256 signature verification** (returning `VALID` even on corrupted APP11 payloads). Legacy metadata parsers (IPTC `DigitalSourceType`, XMP, EXIF, PNG `tEXt`/`iTXt`, MP4 `udta`) and video/audio auditing are not implemented.

## 3.4 Statistical Text Provenance & Entropy Gating (`FR-02`)
- **Boilerplate Filtering (`text_extractor.js`):** Strips UI chrome, timestamps, and nested virtual DOM duplicates. Normalizes text by stripping `\u200B–\u200D`, `\uFEFF`, and `\u00AD` only (does **not** flag zero-width characters as steganography; Unicode Tag Block `U+E0000–U+E007F` passes through untouched).
- **Two-Stage Gatekeeper (`text_analyzer.js`):**
  1. Subword BPE-calibrated token estimator (`estimateTokenCount`, ~1.3 tokens/word + Unicode/emoji weighting) enforcing $T \ge 50$ tokens.
  2. Unicode-safe character $n$-gram Shannon entropy ($H_2 \ge 4.5$ bits) and conditional entropy ($H_2 - H_1 \ge 1.9$ bits/char) gating.
- **Text Provenance Coordinator (`text_provenance.js`) & Mock SynthID Gateway (`background.js`):** Dispatches eligible spans through `VERIFY_TEXT_WATERMARK` to a **local deterministic mock simulation** (`evaluateMockSynthIdResponse`: 32-bit FNV-1a hash + keyword regex such as `"synthid"` / `"large language model"`). Live detection of proprietary **Google Gemini SynthID-Text** or **Anthropic Claude text watermarks** is cryptographically impossible client-side without vendor keys/APIs.

## 3.5 Deterministic Statutory Compliance Engine (`FR-03`)
- **Three-Valued Logic (`compliance_engine.js`):** Evaluates `art50_2`, `art50_4`, and `art50_5` across `{COMPLIANT, NON_COMPLIANT, UNKNOWN}` and maps them deterministically to four internal states (with `v1.2.1-ux` display-only user labels shown in parentheses):
  - 🟢 `VERIFIED` (**`Verified AI`** — Valid C2PA marker or mock SynthID $z > 3.0$ + Platform Disclosure)
  - 🟡 `PLATFORM_TAGGED` (**`AI Label · No Proof`** — Platform Disclosure present, but C2PA stripped by CDN — Art. 50(2) non-compliant in distribution)
  - 🔴 `UNDISCLOSED_AI` (**`AI Found · No Label`** — Valid C2PA marker or mock SynthID $z > 3.0$, but Deployer omitted disclosure — Art. 50(4) non-compliant)
  - ⚪ `NO_SIGNAL` (**`Unverifiable`** — Micro-span $<50$ tokens, low entropy, or no detectable provenance — epistemic honesty)

## 3.6 Progressive-Disclosure Shadow DOM UI (`FR-04`)
- **Shadow DOM & Event Isolation (`badge_component.js`, `drawer_component.js`, `ui_injector.js`):** Encapsulated Web Components immune to host platform CSS; `composedPath()` click dismissal; viewport-clamped Top-Layer positioning (440px × 420px).
- **Reversed Information Hierarchy:** Plain-English legal compliance verdicts at the top for non-technical users, with collapsible technical diagnostics (C2PA status, token count, $H_2$, $z$-score, $p$-value) tucked below, plus one-click anonymized **"📥 Export Session JSON"**.

## 3.7 Verification & Unit Test Suite
- Insert **Table 3.1**: Summary of `npm --prefix month_2_engineering test` — **`78/78` passing unit tests** across 15 suites in 5 unit test files (`compliance_engine.test.js`, `drawer_top_layer.test.js`, `jumbf_scanner.test.js`, `platform_adapters.test.js`, `text_provenance.test.js`; `75/75` at the initial Month 2 `v1.0` baseline).
- **Adversarial Capability Audit ([`DETECTOR_CAPABILITY_AUDIT.md`](../documentation/DETECTOR_CAPABILITY_AUDIT.md)):** The read-only verification harness [`verify_all_techniques.mjs`](../month_3_evaluation/detector_verification/verify_all_techniques.mjs) passes **`25/29` vectors**; its 4 intentional failures expose presence-only C2PA fallback validation, mock SynthID keyword false positives, unhandled Unicode Tag Block (`U+E0000`) characters, and full-`postNode` label scanning.
