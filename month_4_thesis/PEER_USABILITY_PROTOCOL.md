# Peer Usability & UX Evaluation Protocol: Stakeholder Comprehension & Progressive-Disclosure Audit

**Thesis:** *AI Transparency in the Wild: Bridging Technical Provenance and Legal Compliance under the EU AI Act on Social Media Platforms*  
**Author:** Pratyay Mondal · M.Sc. Artificial Intelligence  
**Institution:** Faculty of Applied Computer Sciences and Humanities, Technical University of Applied Sciences Würzburg-Schweinfurt (THWS)  
**Supervisors:** Prof. Dr. Markus Oermann (Primary Supervisor), Prof. Dr. Ivan Yamshchikov (Secondary Supervisor)  
**Evaluation Track:** Qualitative UX & Human-Factors Validation (`FR-04` / EU AI Act Art. 50(5))  
**License:** Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)  

---

## 1. Purpose & Empirical Scope Separation

Following primary supervisor feedback (Prof. Dr. Markus Oermann), this protocol establishes a standardized, defense-ready methodology to collect qualitative usability and comprehension feedback from peers and colleagues on the **AI Transparency & Provenance Validator** browser extension (`<ai-transparency-badge>` pills and `<ai-audit-drawer>` top-layer panel).

> [!IMPORTANT]
> **Strict Separation from Frozen Quantitative Audit (`v1.0-thesis`):**  
> This qualitative UX study evaluates **human comprehension, visual ergonomics, and EU AI Act Article 50(5) clarity** (`FR-04`). It is strictly separated from—and never alters—the frozen `v1.0-thesis` quantitative empirical benchmark ($N = 12$ mock ground-truth items, $F_1 = 1.0000$; $N = 144$ in-the-wild Meta ecosystem field audit). Any subsequent UI refinements driven by this protocol are tracked cleanly as **`v1.1-ux`** iterations in [`documentation/PEER_FEEDBACK_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/PEER_FEEDBACK_DOCUMENTATION.md).

---

## 2. Stratified Participant Cohort ($n = 6\text{ to }8$)

Participants are recruited via convenience/purposive sampling and stratified evenly into two stakeholder cohorts to test whether the reversed-hierarchy progressive-disclosure UI serves both everyday consumers and technical auditors:

1. **Cohort A — Technical / AI Peers ($n = 3\text{ to }4$, IDs `P1`–`P4`):**  
   M.Sc. AI students, software engineers, or ML researchers familiar with LLMs, confidence scores, or cryptographic signatures.
2. **Cohort B — Non-Technical / Legal-Business Peers ($n = 3\text{ to }4$, IDs `P5`–`P8`):**  
   Law, business, social science, or humanities peers representing non-technical end-users, policymakers, and regulators with zero background in watermarking or JUMBF cryptography.

---

## 3. Standardized 15-Minute Testing Protocol

**Environment Setup (Completed Before Session):**
- Chromium browser with the unpacked `month_2_engineering/` extension active.
- Local HTTP server running: `python3 -m http.server 8080 --directory month_2_engineering/tests/mock_pages/`
- Browser tabs pre-loaded: `facebook_mock.html`, `instagram_mock.html`, `whatsapp_mock.html`, plus one live public feed (`facebook.com` or `instagram.com`) on a clean researcher test profile.
- Moderator uses a neutral think-aloud script without prompting technical answers.

| Phase | Duration | Activity |
|:---|:---:|:---|
| **1. Briefing & Consent** | 2 min | Read anonymized GDPR notice (Section 6); explain *"We are testing the interface, not you."* Confirm verbal/written consent (`P#`). |
| **2. Hands-On Tasks 1–4** | 8 min | Participant completes the 4 structured inspection tasks using think-aloud narration while the moderator notes confusion, hesitation, or layout friction. |
| **3. Quantitative Likert Rating** | 3 min | Participant completes the 5-item Likert questionnaire (1–5 scale). |
| **4. Open-Ended UX Prompts** | 2 min | Moderator asks the 3 structured follow-up prompts and records verbatim suggestions. |

---

## 4. Hands-On Usability Tasks (Tasks 1–4)

### Task 1 — Feed Scanning & Visual Pill Discrimination (`facebook_mock.html` & `instagram_mock.html`)
- **Instruction:** *"Scroll slowly through these two social media feeds. Without clicking any badges yet, tell me in your own words what each of the four colored pills (`🟢 Verified AI`, `🟡 Platform Tagged`, `🔴 Undisclosed AI`, `⚪ Unverifiable`) is telling you about the post."*
- **Observation Target:** Immediate comprehension of the 4 badge labels at first exposure (Article 50(5)) and verification that users do **not** misinterpret `⚪ Unverifiable` as *"Confirmed Human."*

### Task 2 — Legal Verdict Comprehension in `<ai-audit-drawer>` (`instagram_mock.html` Post #2 & #3)
- **Instruction:** *"Click the amber `🟡 Platform Tagged` badge and the red `🔴 Undisclosed AI` badge to open the transparency check box. Read the top section ('Legal Compliance Verdicts') and explain why each post passed or failed Article 50(2) and Article 50(4)."*
- **Observation Target:** Whether non-technical peers understand the plain-English distinction between upstream AI creator marking (Art. 50(2)) vs. publisher disclosure (Art. 50(4)) without needing technical explanations.

### Task 3 — Progressive Disclosure & Technical Diagnostics Rollover (`facebook_mock.html` Post #1 & `whatsapp_mock.html`)
- **Instruction:** *"Now inspect the WhatsApp Web mock conversation (`whatsapp_mock.html`). Open any badge, hover over or click '⚙️ Technical Diagnostics · For AI Engineers' at the bottom of the panel, and locate the C2PA status, token count, and SynthID z-score."*
- **Observation Target:** Discoverability and ergonomics of hover-rollover vs. click-to-pin behavior; check badge alignment inside WhatsApp chat bubbles (`message-in` / `message-out`) and Instagram headers (`✨ AI info` pill).

### Task 4 — Live Feed Ergonomics & Intrusiveness Audit (1 Live Social Feed)
- **Instruction:** *"Browse this live feed for 60 seconds as you normally would. Open one live audit drawer, inspect why the post received its verdict, and dismiss the panel."*
- **Observation Target:** Viewport clipping, visual clutter/intrusiveness during real scrolling, Top-Layer Popover dismissal ergonomics (clicking outside vs. `✕`), and epistemic comfort with real-world `⚪ Unverifiable` prevalence.

---

## 5. Assessment Instruments

### 5.1 Five-Item Likert Questionnaire (1 = Strongly Disagree, 5 = Strongly Agree)

| Item ID | Evaluation Construct | Statement Presented to Participant | Target Requirement |
|:---:|:---|:---|:---:|
| **Q1** | **Plain-English Legal Clarity** | *"The top 'Legal Compliance Verdicts' section clearly explains in plain language why a post passed or failed transparency rules."* | Art. 50(5) / `FR-04` |
| **Q2** | **Epistemic Discrimination** | *"The difference between `⚪ Unverifiable` (not enough data to tell) and `🔴 Undisclosed AI` (AI detected without a label) was immediately clear without guessing."* | Art. 50(5) / Epistemic Safety |
| **Q3** | **Visual Non-Intrusiveness** | *"The transparency badges integrate cleanly into Facebook, Instagram, and WhatsApp feeds without overlapping content or disrupting normal browsing."* | `NFR-04` / Feed UX |
| **Q4** | **Progressive Disclosure Ergonomics** | *"Keeping technical details (C2PA, tokens, entropy, z-score) collapsed at the bottom while showing plain-English verdicts first felt natural and easy to explore."* | Reversed Hierarchy (`FR-04`) |
| **Q5** | **Perceived Trust & Usefulness** | *"Having this transparency tool active while browsing social media would help me evaluate synthetic content more reliably."* | Thesis Impact |

### 5.2 Three Open-Ended UX Tweak Prompts
1. **Confusing Terms or Icons:** *"Was there any phrase, label, icon, or color—either on the badge pill or inside the popup box—that felt unclear, overly technical, or ambiguous?"*
2. **Layout, Positioning & Interaction Friction:** *"Did the badge placement, popup width (`440px`), hover/click behavior for Technical Diagnostics, or closing the popup feel awkward on any specific platform?"*
3. **Single Highest-Impact Improvement:** *"If you could change one thing about the visual design or wording before everyday users install this extension, what would it be?"*

---

## 6. GDPR-Compliant Anonymized Consent & Logging Template

In strict alignment with **GDPR Article 5(1)(c)** (*Data Minimisation*) and the thesis's zero-PII evaluation commitment (`NFR-01`):
- **No names, email addresses, student IDs, audio/video recordings, or browser histories** are collected or stored.
- Participants are identified strictly via sequential pseudonymous codes **`P1`–`P8`** in [`documentation/PEER_FEEDBACK_DOCUMENTATION.md`](file:///Users/pratyay/Documents/THWS/thesis/documentation/PEER_FEEDBACK_DOCUMENTATION.md).

### Verbal / Written Pre-Test Consent Script & Record Check
```text
ANONYMIZED PARTICIPANT CONSENT RECORD (ZERO PII)
Participant Code : [P1 .. P8]
Cohort Stratum   : [ ] Technical / AI   [ ] Non-Technical / Legal-Business
Session Date     : YYYY-MM-DD

Consent Checklist (Confirmed prior to Task 1):
[ ] Participant informed that participation is voluntary and may stop at any time.
[ ] Participant informed that only anonymized ratings (Q1–Q5), domain cohort,
    and paraphrased UX observations are recorded under Participant Code P#.
[ ] Participant informed that zero personal data, names, or recordings are kept.
```
