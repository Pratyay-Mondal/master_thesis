# Detector Capability & Honesty Audit (`month_2_engineering/` · `v1.2.1-ux`)

**Thesis Title:** *AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms*  
**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence · THWS  
**Audit Date:** 31 December 2026  
**Verification Harness:** [`month_3_evaluation/detector_verification/verify_all_techniques.mjs`](../month_3_evaluation/detector_verification/verify_all_techniques.mjs)  
**License:** Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)  

> [!IMPORTANT]
> This forensic audit inspects every detection, extraction, and compliance module in `month_2_engineering/` **read-only** (zero production code modified). It classifies each capability strictly by what the executing code *actually does* at runtime—never by aspirations or comments.

---

## 1. Master Detector Capability Scorecard

| Technique | Module / File | Actual Implementation Type | Test Vectors Passed / Total | Can Verify Live Third-Party Content Offline? | Known Limitations / Overclaim Risks in Docs |
|:---|:---|:---|:---:|:---:|:---|
| **C2PA / JUMBF Container Pre-Scan** | `src/modules/jumbf_scanner.js` | **Presence-Only (No Signature Verify)** | **4 / 4** *(marker check)* | Partial — detects surviving APP11 / `caBX` / UUID markers only | First 64 KB only; does not verify hashes, certs, or signatures. |
| **C2PA Cryptographic Verification (WASM)** | `src/modules/wasm_loader.js`, `c2pa_wasm/src/lib.rs` | **Presence-Only (No Signature Verify)** *(uncompiled Rust crate)* | **1 / 2** *(tampered APP11 returned `VALID`!)* | **No** *(binary missing; fallback is regex/presence-only)* | `public/wasm/c2pa_wasm_bg.wasm` does **not** exist; `initWasm()` is never called in `content_script.js`; `readWasmString()` is undefined; `lib.rs` ignores `reader.validation_status()`. |
| **C2PA Image Fetch / CORS Bypass** | `src/background/background.js`, `src/modules/image_provenance.js` | **Real Verified (Heuristic/DOM)** *(browser fetch)* | *(covered by unit tests)* | Yes (cookie-free `credentials: 'omit'` fetch) | Fails gracefully (`FETCH_FAILED`) if host blocks unauthenticated requests or context reloads. |
| **Google DeepMind SynthID-Text** | `src/background/background.js` (`evaluateMockSynthIdResponse`) | **Local Test-Key / Mock Only** *(regex simulation)* | **3 / 4** *(false-positive on `"large language model"`)* | **Cryptographically Impossible Client-Side Without Vendor Key/API** | Uses deterministic 32-bit FNV-1a hash + keyword regex (`synthid`, `large language model`, etc.), **NOT** keyed PRF/g-value tournament sampling or Google API. |
| **Anthropic Claude Text Watermark** | *(None in `month_2_engineering/`)* | **Cryptographically Impossible Client-Side Without Vendor Key/API** | **Not Implemented** | **No** | Per Anthropic (14 Aug 2026 / upd. 1 Sep 2026): SynthID-Text variant, zero hidden chars, private-preview Detection API; Claude `.png`/`.jpg`/`.svg` carry C2PA. |
| **Unicode Zero-Width Normalization** | `src/modules/text_extractor.js` (`normalizeText`) | **Real Verified (Heuristic/DOM)** *(normalization only)* | **2 / 3** *(Tag Block `U+E0000` untouched)* | N/A *(strips chars, does NOT detect stego)* | Strips `\u200B–\u200D`, `\uFEFF`, `\u00AD` to clean text; does **not** flag steganography or strip Unicode Tag Block (`U+E0000–U+E007F`). |
| **Legacy Metadata (IPTC / XMP / EXIF / PNG `tEXt`,`iTXt` / MP4 `udta`)** | *(None)* | **Not Implemented** | N/A | **No** | No parser for IPTC `DigitalSourceType`, XMP, EXIF, PNG `tEXt`/`iTXt`, or MP4 `udta` atoms. |
| **Platform DOM / Native Label Detection** | `src/content/platform_adapters.js` (`detectPlatformNativeLabel`) | **Real Verified (Heuristic/DOM)** | **6 / 7** *(body mention false-positive)* | Yes (visible DOM labels EN/DE/ES/FR) | Scans entire `postNode.innerText` — an organic caption containing `"AI info policy"` triggers `true`. |
| **Token & Entropy Gating Heuristics** | `src/modules/text_analyzer.js` (`analyzeText`) | **Real Verified (Heuristic/DOM)** | **5 / 5** | Yes (deterministic client-side pre-filter) | Heuristic BPE estimate (~1.3 tok/word), `T >= 50`, `H2 >= 4.5` bits, `H_cond >= 1.9` bits/char. Works on EN/DE umlauts, emojis, and code. |
| **Article 50 Decision Matrix** | `src/modules/compliance_engine.js` (`evaluateCompliance`) | **Real Verified (Heuristic/DOM)** *(rule engine)* | **4 / 4** | Yes (deterministic rule mapping) | Output accuracy depends strictly on upstream signal honesty (`VALID` vs `STRIPPED` vs `z > 3.0`). |
| **Video / Audio Provenance** | *(None; `extractMediaElements` queries `<img>` only)* | **Not Implemented** | N/A | **No** | `<video>` and `<audio>` elements are ignored (scoped to Ch. 6 Future Work). |

**Verification Suite Totals (`verify_all_techniques.mjs`):** **25 / 29 vectors passed** (4 failures accurately expose real prototype limitations above).  
**Existing Extension Unit Tests (`npm --prefix month_2_engineering test`):** **78 / 78 passing** (0 failures).

---

## 2. Concrete Bugs / Gaps Discovered (Not Modified — Reported Read-Only)

1. **Missing Compiled WASM Binary & Unimplemented String Reader (`wasm_loader.js`):**
   - `public/wasm/c2pa_wasm_bg.wasm` does not exist anywhere in `month_2_engineering/`.
   - `WasmLoader.initWasm()` is never called in `content_script.js`.
   - `wasm_loader.js:117` calls `this.readWasmString(retPtr)`, which is not defined in the class.
   - `c2pa_wasm/src/lib.rs:51` returns `status: "VALID"` whenever `c2pa::Reader::from_stream()` returns `Ok(reader)` **without** checking `reader.validation_status()` (meaning tampered/untrusted signatures would still return `VALID` even if compiled).
2. **Fallback Marker-Only C2PA Returns `VALID` on Corrupted Payloads (`wasm_loader.js:169`):**
   - Demonstrated in `verify_all_techniques.mjs`: a JPEG containing an APP11 + `JP\0\0` marker filled with `CORRUPTED_BYTES_ZZZZ_INVALID_SIGNATURE_PAYLOAD` returns `{ status: 'VALID', valid: true }`.
3. **Mock SynthID Regex False-Positive (`background.js:189`):**
   - Demonstrated in `verify_all_techniques.mjs`: clean human prose containing `"large language model"` returns `z = 4.0281, isWatermarked = true`. *(Note: in live Wave 1/2 logs, 0/116 evaluated real captions hit those phrases, so no false positives occurred in Waves 1–2, but the limitation must be disclosed explicitly.)*
4. **Full-Post Text Scan in `detectPlatformNativeLabel()` (`platform_adapters.js:351`):**
   - Concatenates the entire `postNode.innerText`, so organic caption text like `"AI info policy"` returns `true`. *(Note: Wave 2's manual spot-check of `>20` `Platform Tagged` posts confirmed 0 false positives in that sample.)*
5. **No Unicode Tag Block (`U+E0000`) Handling (`text_extractor.js:205`):**
   - `normalizeText()` strips `\u200B–\u200D`, `\uFEFF`, `\u00AD` only; Tag Block characters pass through unchanged.

---

## 3. Documentation & Manuscript Overclaim Risks (Exact Line Numbers)

Review and tighten these lines **before** final manuscript submission / repository freeze so no reader mistakes the prototype's fallback/mock layers for live cryptographic verification or proprietary vendor watermark detection:

| File & Line | Current Wording / Risk | Recommended Honest Tightening |
|:---|:---|:---|
| [`documentation/MONTH_2_DOCUMENTATION.md:125`](MONTH_2_DOCUMENTATION.md#L125) | `c2pa_wasm/ # C2PA Rust-WebAssembly crate source` | Note explicitly that the crate is **uncompiled source** (no `.wasm` binary packaged; runtime uses `fallbackVerify()` marker scan). |
| [`documentation/MONTH_2_DOCUMENTATION.md:213`](MONTH_2_DOCUMENTATION.md#L213) | `Invoke Full C2PA WebAssembly Validator ──> Validates X.509 chain` | Clarify that **X.509 / ES256 validation was NOT executed in the unpacked prototype** — `fallbackVerify()` checks JUMBF header presence + claim strings only. |
| [`documentation/MONTH_2_DOCUMENTATION.md:250`](MONTH_2_DOCUMENTATION.md#L250) | `Evaluates the text against the simulated SynthID-Text HMAC PRF...` | Clarify that `background.js` runs a **keyword-regex + FNV-1a mock simulation**, NOT an actual HMAC PRF tournament scorer. |
| [`documentation/MONTH_2_DOCUMENTATION.md:270`](MONTH_2_DOCUMENTATION.md#L270) | `"This content includes a verified digital watermark or cryptographic signature..."` | Clarify in engineering docs that in prototype mode, this UI string reflects **mock/fallback signals** (`VALID` marker or mock `z > 3.0`). |
| [`documentation/MONTH_3_DOCUMENTATION.md:136`](MONTH_3_DOCUMENTATION.md#L136) | `c2paStatus ("VALID" \| "STRIPPED" \| "INVALID" \| "NONE"): Binary JUMBF/WASM result.` | Clarify that live `STRIPPED` / `NONE` findings come directly from the **real binary JUMBF header pre-scan** (`jumbf_scanner.js`), whereas any `VALID` test result used the fallback parser. |
| [`documentation/MONTH_3_DOCUMENTATION.md:141`](MONTH_3_DOCUMENTATION.md#L141) | `zScore (float \| null): One-proportion statistical watermark score from SynthID evaluation.` | Label explicitly as **simulated/mock gateway score** (`evaluateMockSynthIdResponse`), clarifying why real live Gemini/Claude verification requires vendor APIs. |
| [`documentation/WAVE_2_EMPIRICAL_ADDENDUM.md:111`](WAVE_2_EMPIRICAL_ADDENDUM.md#L111) | `leaving only 116 spans evaluated for SynthID z-scores` | Add parenthetical `"(via the local mock SynthID gateway; live proprietary Gemini/Claude verification requires vendor keys)"`. |
| [`thesis_manuscript/03_system_architecture.md:18`](../thesis_manuscript/03_system_architecture.md#L18) | `Attempts native Rust/WASM verification ... seamlessly falls back` | Explicitly note that `c2pa_wasm` is **uncompiled** and `fallbackVerify()` performs **presence-only marker detection without cryptographic signature verification**. |
| [`thesis_manuscript/03_system_architecture.md:25`](../thesis_manuscript/03_system_architecture.md#L25) | `Dispatches eligible spans through VERIFY_TEXT_WATERMARK and evaluates one-tailed normal p-values` | Explicitly note that the service worker runs a **deterministic local mock simulation**, NOT live Gemini/Claude watermark detection. |

---

## 4. Exact Claim Defensibility Summary (For Thesis Defense)

- **100% Defensible Live Empirical Claims:**
  - `515/515 (100.0%)` live images across Waves 1–2 lacked C2PA JUMBF markers (`jumbf_scanner.js` real binary APP11/`caBX` pre-scan).
  - `0.0% → 16.95%` public FB/IG native label rise (real DOM detection; `>20` posts manually spot-checked with 0 FP).
  - `91.74% (1,299/1,416)` items fell inside the `<50`-token dead zone (real client-side token/entropy heuristic).
  - Real-time client-side latency (`p95 < 200 ms` across both waves).
- **Must Be Explicitly Framed as Architectural Mock / Prototype Only:**
  - C2PA ECDSA/X.509 cryptographic signature verification (`c2pa_wasm` uncompiled; `fallbackVerify()` is presence-only).
  - Google DeepMind SynthID-Text detection (`background.js` deterministic mock simulation).
  - Anthropic Claude text watermark detection (not implemented; cryptographically impossible offline without private key / private-preview API).
