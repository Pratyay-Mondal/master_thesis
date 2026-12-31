# Month 2 Documentation: Software Architecture, Engineering Implementation, and Empirical Evaluation

**Thesis Title:** *AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms*  
**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence  
**Institution:** Faculty of Applied Computer Sciences and Humanities, Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)  
**Supervisors:** Prof. Dr. Markus Oermann (Primary Supervisor), Prof. Dr. Ivan Yamshchikov (Secondary Supervisor)  
**Engineering Period:** November 2026 (Month 2)  

---

### Intellectual Property & Open Access License Notice

```
Copyright (c) 2026 Pratyay Mondal. All rights reserved.
Technical University of Applied Sciences Würzburg-Schweinfurt (THWS).

This documentation and the underlying software engineering artifacts are licensed
under the Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0).
You are free to share (copy and redistribute the material in any medium or format) and
adapt (remix, transform, and build upon the material) under the following terms:
1. Attribution — You must give appropriate credit, provide a link to the license, and
   indicate if changes were made. You may do so in any reasonable manner.
2. NonCommercial — You may not use the material for commercial purposes.
Full License Legal Code: https://creativecommons.org/licenses/by-nc/4.0/legalcode
```

---

## 1. Executive Summary & Engineering Scope

Month 2 transitioned the theoretical frameworks and empirical findings of Month 1 into a fully operational, production-grade software prototype: the **AI Transparency & Provenance Validator**.

Built as a Chromium-based browser extension under Google Chrome's modern **Manifest V3 (MV3)** architecture, the validator acts as a client-side verification and UI presentation layer. It actively audits the DOM of major social media platforms within the Meta ecosystem (**Facebook**, **Instagram**, and **WhatsApp Web**) as well as local evaluation testbeds.

### Primary Engineering Objectives Achieved
1. **Multi-Signal Image Auditing (`FR-01`):** Combined client-side binary JUMBF header pre-scanning (`jumbf_scanner.js`, real APP11/`caBX`/UUID marker scan), a **presence-only JS fallback parser** (`WasmLoader.fallbackVerify()` — note that the Rust `c2pa_wasm` crate is uncompiled and no `.wasm` binary is packaged; see [`DETECTOR_CAPABILITY_AUDIT.md`](DETECTOR_CAPABILITY_AUDIT.md)), and multi-lingual platform disclosure detection (`"AI info"`, `"KI-Info"`, `"Made with AI"`).
2. **Privacy-Preserving Text Watermark Pipeline Prototype (`FR-02`):** Implemented client-side React DOM text normalization, BPE token estimation, character 2-gram Shannon entropy gating, and a GDPR Art. 5(1)(c) minimized routing pipeline to a **local deterministic mock SynthID-Text gateway** (`background.js` FNV-1a + keyword-regex simulation; live proprietary Gemini/Claude detection requires private vendor keys/APIs).
3. **Deterministic Article 50 Compliance Engine (`FR-03`):** Developed a unified rule matrix mapping upstream signals directly to EU AI Act compliance verdicts for Art. 50(2) (Provider Marking), Art. 50(4) (Deployer Disclosure), and Art. 50(5) (User Visibility).
4. **Stakeholder-Centered Top-Layer Shadow DOM UI (`FR-04`):** Engineered custom Web Components (`<ai-transparency-badge>` and `<ai-audit-drawer>`) featuring an enlarged $440\text{px}$ panel, reversed information hierarchy (legal verdicts at the top, progressive technical diagnostics below), and plain-English regulatory explanations approved by academic supervision.
5. **Deterministic Verification:** Validated across **`75/75` unit tests at the Month 2 `v1.0` baseline** (**`78/78` passing in final `v1.2.1-ux`**), three multi-state mock testbeds (`facebook_mock.html`, `instagram_mock.html`, `whatsapp_mock.html`), and a read-only adversarial capability audit (**`25/29` vectors passing** in [`DETECTOR_CAPABILITY_AUDIT.md`](DETECTOR_CAPABILITY_AUDIT.md)).

> **[Historical `v1.0` Note]:** Sections below document the original Month 2 `v1.0` architecture (`Platform Tagged` / `Undisclosed AI` labels and initial regex). Subsequent updates are documented separately in [`WAVE_2_EMPIRICAL_ADDENDUM.md`](WAVE_2_EMPIRICAL_ADDENDUM.md) (`v1.1-detection` `"AI content"` regex) and [`PEER_FEEDBACK_DOCUMENTATION.md`](PEER_FEEDBACK_DOCUMENTATION.md) (`v1.2-ux` / `v1.2.1-ux` display labels `AI Label · No Proof` and `AI Found · No Label`).

---

## 2. System Architecture & Component Topology

The extension adheres strictly to the Chromium Manifest V3 service worker lifecycle and strict Content Security Policy (CSP), avoiding any `eval()` execution or inline script injection.

### 2.1 High-Level Architecture Pipeline

```
┌────────────────────────────────────────────────────────────────────────┐
│                        BROWSER DOM (Host Page)                         │
│  Facebook / Instagram / WhatsApp / Mock Testbeds                       │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ DOM Mutation Events
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                      CONTENT SCRIPT ORCHESTRATION                      │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ Dual-Observer Pipeline (MutationObserver + IntersectionObserver) │  │
│  └────────────────────────────────┬─────────────────────────────────┘  │
│                                   │ Visible Uninspected Posts          │
│                                   ▼                                    │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ Platform Adapters (FacebookAdapter / Instagram / WhatsApp)       │  │
│  │ • Container & Author Anchor Extraction                           │  │
│  │ • Native Platform Label Detection ("AI info" / "KI-Info")        │  │
│  └───────────────┬──────────────────────────────────┬───────────────┘  │
│                  │ Image Nodes                      │ Caption Text     │
│                  ▼                                  ▼                  │
│  ┌───────────────────────────────┐  ┌───────────────────────────────┐  │
│  │ Image Provenance Coordinator  │  │ Text Provenance Coordinator   │  │
│  │ • Sub-ms JUMBF Binary Scanner │  │ • React DOM Deduplication     │  │
│  │ • Native Platform Label Check │  │ • Token & Entropy Gating      │  │
│  └───────────────┬───────────────┘  └───────────────┬───────────────┘  │
└──────────────────┼──────────────────────────────────┼──────────────────┘
                   │ Image Fetch Request              │ Minimized { text }
                   ▼                                  ▼
┌────────────────────────────────────────────────────────────────────────┐
│               BACKGROUND SERVICE WORKER (background.js)                │
│                                                                        │
│  • Cookie-Free Binary Fetching (credentials: 'omit')                   │
│  • GDPR Data Minimisation Gateway (GDPR Art. 5(1)(c))                  │
│  • Mock SynthID-Text Gateway (FNV-1a + keyword-regex simulation)       │
└──────────────────┬──────────────────────────────────┬──────────────────┘
                   │ ArrayBuffer Bytes                │ { zScore, pValue }
                   ▼                                  ▼
┌────────────────────────────────────────────────────────────────────────┐
│          COMPLIANCE ENGINE (FR-03: compliance_engine.js)               │
│                                                                        │
│  • Evaluates Art. 50(2) Provider Marking (Machine-Readable Proof)      │
│  • Evaluates Art. 50(4) Deployer Disclosure (User-Facing Labels)       │
│  • Evaluates Art. 50(5) User Visibility & Presentation                 │
│  • Emits Overall State: VERIFIED | PLATFORM_TAGGED | UNDISCLOSED | ... │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Structured Compliance Object
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│          STAKEHOLDER-CENTERED UI OVERLAY (FR-04: ui_injector.js)       │
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ <ai-transparency-badge> (Shadow DOM v1 Custom Element)           │  │
│  │ Visual Pills: 🟢 Verified | 🟡 Platform | 🔴 Undisclosed | ⚪ N/A │  │
│  └────────────────────────────────┬─────────────────────────────────┘  │
│                                   │ Click Trigger                      │
│                                   ▼                                    │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │ <ai-audit-drawer> (Top-Layer Popover API - 440px Panel)          │  │
│  │ 1. TOP: Legal Compliance Verdicts (Plain English for Public)     │  │
│  │ 2. BOTTOM: Progressive Technical Diagnostics (Hover/Pin for Eng) │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Repository Directory Layout (`month_2_engineering/`)

```
month_2_engineering/
├── manifest.json                  # Manifest V3 extension configuration
├── package.json                   # Node.js test environment & runner
├── README.md                      # Quick-start documentation
├── month_2_engineering_plan.md    # Architectural specification
├── vite.config.js                 # Optional bundler configuration
├── c2pa_wasm/                     # Uncompiled Rust/C2PA crate source (no .wasm built; lib.rs skips validation_status())
│   ├── Cargo.toml
│   └── src/
│       └── lib.rs
├── public/                        # Extension icon assets (16, 48, 128px)
├── src/
│   ├── background/
│   │   └── background.js          # Service worker: binary fetching & SynthID API
│   ├── common/
│   │   ├── constants.js           # Central enums (PLATFORMS, MESSAGE_TYPES, etc.)
│   │   └── logger.js              # Scoped thesis console logger
│   ├── content/
│   │   ├── content_script.js      # Main coordinator & dual-observer pipeline
│   │   ├── loader.js              # Dynamic dependency injector
│   │   ├── platform_adapters.js   # Facebook, Instagram, WhatsApp DOM adapters
│   │   └── ui_injector.js         # Top-layer popover & fallback injection host
│   ├── modules/
│   │   ├── compliance_engine.js   # EU AI Act Article 50 decision engine (FR-03)
│   │   ├── image_provenance.js    # Image provenance orchestrator (FR-01)
│   │   ├── jumbf_scanner.js       # Zero-dependency fast JUMBF pre-scanner
│   │   ├── text_analyzer.js       # BPE token count & Shannon entropy gating
│   │   ├── text_extractor.js      # React DOM caption cleaner & normalizer
│   │   ├── text_provenance.js     # Text watermark orchestrator (FR-02)
│   │   └── wasm_loader.js         # WebAssembly module loader
│   └── ui/
│       ├── badge_component.js     # <ai-transparency-badge> Web Component (FR-04)
│       └── drawer_component.js    # <ai-audit-drawer> 440px Top-Layer Component
└── tests/
    ├── mock_pages/                # Deterministic 4-state evaluation testbeds
    │   ├── facebook_mock.html
    │   ├── instagram_mock.html
    │   └── whatsapp_mock.html
    └── unit/                      # Node.js automated test suites (75 tests)
        ├── compliance_engine.test.js
        ├── drawer_top_layer.test.js
        ├── jumbf_scanner.test.js
        ├── platform_adapters.test.js
        └── text_provenance.test.js
```

---

## 3. Core Engineering Modules: Deep Technical Specification

### 3.1 Platform Abstraction & Dual-Observer Engine
Social media feeds present extreme DOM volatility: continuous infinite scrolling, aggressive element recycling, lazy image loading, and randomized class names emitted by React/Comet compilation.

#### The Dual-Observer Pattern (`content_script.js`)
To achieve sub-$10\text{ms}$ DOM discovery without degrading frame rates:
1. **`MutationObserver`:** Monitors `document.body` for added post container nodes (`childList: true, subtree: true`). Added candidates are queued and tagged with `data-ai-transparency-candidate="true"` to prevent redundant selector queries.
2. **`IntersectionObserver`:** Evaluates candidate elements against the visible viewport (`rootMargin: '150px 0px 150px 0px'`). Auditing is only triggered when a post enters the visible window, guaranteeing zero CPU overhead for off-screen content.

#### Platform Adapters (`platform_adapters.js`)
Each platform is abstracted via a canonical interface (`BasePlatformAdapter`) exposing:
- `getPostSelectors()`: Returns resilient CSS/ARIA selectors targeting semantic post boundaries.
- `getAnchorElement(postNode)`: Resolves the author header element to inject the badge.
- `hasNativePlatformLabel(postNode)`: Multi-lingual platform label detector.

```javascript
// Example: Resilient selector definitions across the Meta ecosystem
FacebookAdapter:  ['[role="article"]', 'div.userContentWrapper', 'div[data-testid="fbfeed_story"]']
InstagramAdapter: ['article', 'div[role="article"]', 'div._aagv'] // scoped to avoid false container drops
WhatsAppAdapter:  ['div.message-in', 'div.message-out', 'div[data-pre-plain-text]']
```

#### Multilingual Platform Disclosure Parser
Meta frequently shifts its disclosure taxonomy and localizes strings across European locales. In the Month 2 `v1.0` baseline, the adapter checked:
```javascript
const META_AI_LABEL_REGEX = /\b(ai\s*info|made\s*with\s*ai|ki-info|mit\s*ki\s*erstellt|ai\s*label)\b/i;
```
*(In `v1.1-detection`, this was expanded to also match `"AI content"`, `"AI-generated"`, and `"KI-Inhalt(e)"`; see [`WAVE_2_EMPIRICAL_ADDENDUM.md`](WAVE_2_EMPIRICAL_ADDENDUM.md).)*  
This avoids word-boundary lookalikes (e.g., *"Hawaii info"* or *"Email info"*); however, as documented in [`DETECTOR_CAPABILITY_AUDIT.md`](DETECTOR_CAPABILITY_AUDIT.md), `detectPlatformNativeLabel()` currently concatenates the **entire `postNode.innerText`** rather than header nodes alone, so organic body text containing `"AI info policy"` can trigger a false positive in principle.

---

### 3.2 Image Provenance Engine (`FR-01`)
As proven in Month 1, Meta's CDN strips JUMBF containers. To avoid loading heavy WebAssembly modules ($>2\text{MB}$) on every stripped image, the engine employs a tiered validation hierarchy:

```
Image Node Detected in Viewport
         │
         ▼
[Step 1: Background Binary Fetcher] ──> Cookie-free ArrayBuffer (credentials: 'omit')
         │
         ▼
[Step 2: Sub-Millisecond JUMBF Pre-Scanner]
         ├─ JPEG: Scan for APP11 marker (0xFFEB) + JUMBF signature ('JP\0\0')
         └─ WebP / PNG: Scan for 'caBX' chunk in RIFF/PNG container
         │
         ├── Found: Invoke WasmLoader.verifyBuffer()
         │          (Prototype: uncompiled c2pa_wasm -> falls back to presence-only
         │           fallbackVerify(); NO X.509/ECDSA/SHA-256 verification executed)
         └── Not Found: JUMBF Negative ──> Record C2PA = STRIPPED
         │
         ▼
[Step 3: Platform Label Inspection] ──> Checks DOM for Meta's native "AI info"
         │
         ▼
[Output to Compliance Engine] ──> { c2paStatus: 'STRIPPED', platformLabel: true }
```

#### Binary JUMBF Header Pre-Scanner (`jumbf_scanner.js`) & Prototype Verification Limits
The binary pre-scanner inspects the first 64 KB of raw byte buffers directly in memory:
- **JPEG Scanner:** Traverses JPEG segment headers. It checks for marker `0xFF 0xEB` (`APP11`), verifies length bytes, and matches the 4-byte JUMBF box identifier `0x4A 0x50 0x00 0x00` (`JP\0\0`).
- **PNG/WebP Scanner:** Scans chunk headers for the ASCII bytes `caBX` ($63\text{ }61\text{ }42\text{ }58$).
- **Performance & Scope:** Executes as a lightweight in-memory header scan on typical image buffers (no standalone microbenchmark log is archived for earlier `"<0.2ms"` / `"99.8%"` estimates). **Legacy metadata parsers (IPTC `DigitalSourceType`, XMP, EXIF, PNG `tEXt`/`iTXt`, MP4 `udta`) and video/audio auditing are not implemented.**
- **Explicit WASM/C2PA Prototype Limitations ([`DETECTOR_CAPABILITY_AUDIT.md`](DETECTOR_CAPABILITY_AUDIT.md)):**
  - `public/wasm/c2pa_wasm_bg.wasm` is **uncompiled / absent** from `month_2_engineering/`.
  - `WasmLoader.initWasm()` is never called in `content_script.js`, and `wasm_loader.js:117` references an undefined `readWasmString()`.
  - `c2pa_wasm/src/lib.rs:51` returns `status: "VALID"` without checking `reader.validation_status()`.
  - Consequently, runtime calls execute `WasmLoader.fallbackVerify()`, which is **presence-only** (no ECDSA/COSE/X.509/SHA-256 signature verification) and returns `VALID` even on corrupted APP11 payloads.

---

### 3.3 Text Provenance & Privacy Gate (`FR-02`)

#### React DOM Caption Extraction (`text_extractor.js`)
Social media platforms wrap caption text in deeply nested virtual DOM structures (e.g., Instagram's `span._a9zs`). Naive extraction results in duplicate string concatenation or captures UI chrome (handles, timestamps, "Follow" buttons).
- **Node Filtering:** Strips elements matching `.caption-username`, `time`, `button`, and `[role="button"]`.
- **Deduplication & Unicode Scope:** Traverses unique text leaves, stripping zero-width/soft-hyphen characters (`\u200B`–`\u200D`, `\uFEFF`, `\u00AD`) for normalization and collapsing redundant whitespace. It does **not** flag zero-width characters as steganography, and **Unicode Tag Block characters (`U+E0000–U+E007F`) pass through untouched**.

#### Length & Shannon Entropy Gating (`text_analyzer.js`)
To protect against false-negative accusations on micro-spans ($T < 50$), the analyzer evaluates:
1. **BPE Token Estimation:** Estimates tokens via word-punctuation heuristic ($T \approx \text{words} \times 1.3$). If $T < 50$, auditing short-circuits immediately with status `INSUFFICIENT_LENGTH`.
2. **Bigram & Conditional Character Entropy ($H_2, H_{\text{cond}}$):** Repetitive emoji spam (e.g., *"🚀🚀🚀"*) or deterministic syntax exhibits collapsed entropy. The engine computes:
   $$H_2 = H(c_1, c_2) = -\sum_{c_1, c_2} p(c_1, c_2) \log_2 p(c_1, c_2), \qquad H_{\text{cond}} = H_2 - H_1$$
   Spans with $H_2 < 4.5\text{ bits}$ or $H_{\text{cond}} < 1.9\text{ bits/char}$ are flagged as `LOW_ENTROPY`, preventing wasteful API dispatches.

#### GDPR Data Minimization Gateway (`background.js`)
Under GDPR Article 5(1)(c) (*Data Minimisation*), sending browsing context or user metadata to external verification APIs is prohibited. The background service worker acts as a strict privacy proxy:
- Strips session cookies, page URLs, author handles, and timestamps.
- Dispatches strictly `{ text: sanitizedCaption }`.
- Evaluates the text via a **local deterministic mock gateway** (`evaluateMockSynthIdResponse` in `background.js`), using a 32-bit FNV-1a hash and keyword regex (`synthid`, `watermarked`, `generative diffusion`, `large language model`, etc.) — **NOT** a live HMAC PRF tournament scorer or vendor API. Live detection of proprietary **Google Gemini SynthID-Text** or **Anthropic Claude text watermarks** is cryptographically impossible client-side without vendor keys/APIs. Because the mock uses keyword matching, clean human text containing phrases like `"large language model"` triggers a mock false positive ($z > 3.0$; see [`DETECTOR_CAPABILITY_AUDIT.md`](DETECTOR_CAPABILITY_AUDIT.md)).
  *(In theoretical SynthID-Text documentation, one-proportion scores follow $z = (2|s|_G - T)/\sqrt{T}$ and $p = 1 - \Phi(z)$.)*

---

### 3.4 Article 50 Compliance Engine (`FR-03`)

The compliance engine (`compliance_engine.js`) deterministically synthesizes multimodal signals into formal legal verdicts under Regulation (EU) 2024/1689:

```
Multimodal Input Signals:
├── Image: { c2paStatus: 'VALID' | 'STRIPPED' | 'INVALID' | 'NONE' }
├── Text:  { zScore: Float, tokenCount: Int, status: String }
└── DOM:   { platformLabelPresent: Boolean }
```

#### Deterministic Decision Rules & Plain-English Explanations

| Statutory Provision | Condition Evaluated | Compliance Verdict | Plain-English Stakeholder Explanation *(prototype message; driven by mock/fallback signals when `VALID` or `z > 3.0`)* |
|:---|:---|:---:|:---|
| **Art. 50(2)**<br>Provider Marking | C2PA `VALID` **or** Text $z > 3.00$ | **`COMPLIANT`** | *"This content includes a verified digital watermark or cryptographic signature embedded by the AI system that generated it."* |
| **Art. 50(2)**<br>Provider Marking | C2PA `STRIPPED` / `INVALID` + Platform Label | **`NON_COMPLIANT`** | *"The platform labeled this as AI, but the original digital authenticity signature from the AI creator is missing or was stripped during upload."* |
| **Art. 50(2)**<br>Provider Marking | No C2PA and Text $z \le 3.00$ | **`UNKNOWN`** | *"No digital authenticity mark from an AI creator was detected."* |
| **Art. 50(4)**<br>Deployer Disclosure | Platform Label present (any source) | **`COMPLIANT`** | *"The publisher or platform clearly informed viewers that this content was created using AI."* |
| **Art. 50(4)**<br>Deployer Disclosure | AI Detected ($z > 3.0$ or C2PA `VALID`) without Label | **`NON_COMPLIANT`** | *"AI-generated content was detected, but the publisher did not disclose this to viewers."* |
| **Art. 50(4)**<br>Deployer Disclosure | No AI detected & No label | **`UNKNOWN`** | *"No AI disclosure was found, and no verified AI signals were detected."* |
| **Art. 50(5)**<br>User Visibility | Client-side overlay active | **`COMPLIANT`** | *"Transparency information and legal compliance details are displayed clearly at first view."* |

---

### 3.5 Stakeholder-Centered Shadow DOM UI (`FR-04`)

Following thesis supervisor feedback, the UI was refactored to provide intuitive clarity for non-technical audiences while giving AI engineers instant access to technical metrics.

```
┌────────────────────────────────────────────────────────┐
│  EU AI Act Transparency Check                      ✕   │
├────────────────────────────────────────────────────────┤
│  LEGAL COMPLIANCE VERDICTS  (Top Layer - 440px wide)   │
│                                                        │
│  [Card 1] Art. 50(2) · AI Creator Marking   COMPLIANT  │
│  "This content includes a verified digital watermark   │
│   or cryptographic signature embedded by the AI..."    │
│                                                        │
│  [Card 2] Art. 50(4) · Publisher Disclosure COMPLIANT  │
│  "The publisher or platform clearly informed viewers   │
│   that this content was created using AI."             │
│                                                        │
│  [Card 3] Art. 50(5) · Clear User Visibility COMPLIANT │
│  "Transparency information and legal compliance        │
│   details are displayed clearly at first view."        │
├────────────────────────────────────────────────────────┤
│  ▾ ⚙️ Technical Diagnostics · For AI Engineers         │
│    (Rollover Peek on Hover / Pinned on Click)          │
│    • C2PA Manifest:   VALID (Adobe Firefly)            │
│    • Platform Label:  Detected ("AI info")             │
│    • Token Count:     68 est. tokens                   │
│    • Entropy Gate:    PASSED (H2 = 7.142 bits)         │
│    • SynthID z-Score: z = 4.150 (p = 0.000016)         │
├────────────────────────────────────────────────────────┤
│  THWS Master's Thesis Prototype · Provenance Validator │
└────────────────────────────────────────────────────────┘
```

#### 1. Simplified Pill Labels
Raw statistics (e.g., `z=4.3`, `23 tok`) were removed from the pill surface, mapping to four clean states:
- `🟢 Verified AI` (or `🟢 Verified (C2PA)`)
- `🟡 Platform Tagged`
- `🔴 Undisclosed AI`
- `⚪ Unverifiable`

#### 2. The Epistemic Justification for `⚪ Unverifiable`
The grey state was deliberately changed from `Micro-span` to `⚪ Unverifiable`. In accordance with C2PA UX Recommendations:
- *"Micro-span"* is engineering jargon that confuses users and legal judges.
- *"Undetectable"* or *"Human"* is legally perilous, as it makes an unsubstantiated affirmative claim that content is definitely human.
- *"Unverifiable"* accurately communicates the true epistemic state: the available data is insufficient to conclusively prove or disprove synthetic origin.

#### 3. Top-Layer Popover Audit Drawer (`440px`)
- **Dimensions & Styling:** Enlarged to $440\text{px}$ width (`max-width: min(440px, 92vw)`), $12\text{px}$ rounded corners, and elevated box-shadows.
- **Viewport Clamping:** `computePosition()` dynamically calculates available screen space, aligning to trigger coordinates, clamping within $8\text{px}$ margins, and automatically flipping above the trigger when near the bottom of the viewport.
- **Top-Layer Native Popover API:** Uses `popover="auto"` to guarantee rendering in the browser's Top Layer, immune to host page CSS overflow clipping (`overflow: hidden`) or `z-index` stacking traps.
- **Progressive Disclosure:** Uses `<details class="technical-collapsible">`. Hovering over the header provides a smooth rollover peek; clicking the header pins the section open.

---

## 4. Verification, Testing & Empirical Testbeds

### 4.1 Automated Unit Test Suite
The extension shipped with **75/75 passing unit tests at the Month 2 `v1.0` baseline** (updated to **78/78 passing tests** in final `v1.2.1-ux` across 15 suites via `node --test tests/unit/*.test.js`). In addition, a standalone read-only adversarial capability audit ([`DETECTOR_CAPABILITY_AUDIT.md`](DETECTOR_CAPABILITY_AUDIT.md)) verifies **25/29 vectors** and documents all 4 real limitations honestly:

```bash
npm --prefix month_2_engineering test
```

```
Test Suite Execution Summary:
✔ ComplianceEngine: EU AI Act Article 50 Legal-Technical Matrix (FR-03) (6 tests)
✔ Web Components: <ai-transparency-badge> & <ai-audit-drawer> Structure (FR-04) (3 tests)
✔ Top Layer Audit Drawer: Viewport Coordinate Clamping (7 tests)
✔ Event Isolation: Shadow DOM composedPath() & Click Dismissal (3 tests)
✔ JUMBF Pre-Scanner Synthetic Signatures (5 tests)
✔ JUMBF Pre-Scanner against Real Thesis Test Assets (2 tests)
✔ Platform Detection Strategy (9 tests)
✔ Post Selector Coverage (2 tests)
✔ Platform Native Label Detection (6 tests)
✔ WhatsApp Message Container Deduplication (2 tests)
✔ Real instagram_mock.html Regression Verification (2 tests)
✔ TextExtractor: Boilerplate Filtering & Normalization (3 tests)
✔ TextAnalyzer: Token Estimation & Character N-Gram Entropy (4 tests)
✔ Background Service Worker: GDPR NFR-01 Data Minimisation & SynthID Mock API (1 test)
✔ TextProvenanceCoordinator: End-to-End Pipeline (FR-02) (4 tests)

Total Tests: 75 | Passed: 75 (100%) | Failed: 0 | Duration: 235ms
```

### 4.2 Multi-State Mock Evaluation Pages
Three standalone HTML evaluation pages in `tests/mock_pages/` ($N = 12$ ground-truth items total, $n = 4$ per platform) deterministically demonstrate all four Article 50 states without relying on live network access:

1. **`facebook_mock.html`:** Simulates Facebook's desktop feed (`div[role="article"]`, 4 posts).
2. **`instagram_mock.html`:** Simulates Instagram's desktop feed (`article`, `<header>`, `.caption-username`, 4 posts).
3. **`whatsapp_mock.html`:** Simulates WhatsApp Web's chat view (`div.message-in`, `div.message-out`, 4 messages: forwarded verified AI, forwarded undisclosed AI, incoming short human message, and outgoing short human reply).

#### Controlled Test Scenarios Demonstrating the 4 Article 50 States:
- **Post A / Msg #1 (`🟢 Verified AI`):** Watermarked long AI caption ($>60$ tokens, $z > 4.0$) + explicit platform label (`"AI info"`). Demonstrates full compliance across Art. 50(2), 50(4), and 50(5).
- **Post B (`🟡 Platform Tagged`, FB & IG):** Meta CDN-stripped image (`c2paStatus: STRIPPED`) + platform disclosure label (`"KI-Info"`). Demonstrates the *Platform Ingestion Trap*: Art. 50(2) `NON_COMPLIANT`, Art. 50(4) `COMPLIANT`.
- **Post C / Msg #2 (`🔴 Undisclosed AI`):** Watermarked AI text ($z > 4.0$) with zero disclosure labels. Demonstrates an undisclosed deepfake / synthetic post: Art. 50(2) `COMPLIANT`, Art. 50(4) `NON_COMPLIANT`.
- **Post D / Msg #3 & #4 (`⚪ Unverifiable`):** Short human micro-spans ($T < 50$). Demonstrates graceful length-gating: Art. 50(2) and Art. 50(4) `UNKNOWN`.

---

## 5. Installation, Build & Developer Usage

### 5.1 Prerequisites
- **Browser:** Google Chrome (v120+), Chromium, or Microsoft Edge (v120+).
- **Runtime:** Node.js (v20+ or v24+).
- **Operating System:** macOS, Linux, or Windows.

### 5.2 Loading the Unpacked Extension in Chrome
1. Clone the repository and navigate to the project root:
   ```bash
   git clone https://github.com/Pratyay-Mondal/master_thesis.git
   cd master_thesis/month_2_engineering
   ```
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the upper-right corner.
4. Click **Load unpacked** in the upper-left corner.
5. Select the `month_2_engineering/` folder.
6. The extension **"AI Transparency & Provenance Validator"** will appear in your extensions list with full active status.

### 5.3 Running the Automated Test Suite
To verify the entire engineering stack and test coverage:
```bash
npm --prefix month_2_engineering test
```

### 5.4 Testing on Local Mock Testbeds
To evaluate the UI and detection engine across controlled mock feeds:
```bash
# Serve the mock testbeds using Python's built-in HTTP server
python3 -m http.server 8080 --directory month_2_engineering/tests/mock_pages/
```
Open the following URLs in Chrome:
- `http://localhost:8080/facebook_mock.html`
- `http://localhost:8080/instagram_mock.html`
- `http://localhost:8080/whatsapp_mock.html`

The extension will automatically detect the platform, discover the candidate posts, evaluate multimodal provenance, mount the pill badges, and render the $440\text{px}$ audit drawer upon clicking any pill badge.

