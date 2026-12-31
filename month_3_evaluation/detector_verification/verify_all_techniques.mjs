#!/usr/bin/env node
/**
 * verify_all_techniques.mjs
 * Honest, standalone verification harness testing every detection/provenance
 * module inside month_2_engineering/ WITHOUT altering production code.
 *
 * Run: node month_3_evaluation/detector_verification/verify_all_techniques.mjs
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../..');
const extRoot = path.join(repoRoot, 'month_2_engineering/src');

// Ensure global namespace mimics browser MV3 content script execution
globalThis.window = globalThis;
globalThis.AITransparency = globalThis.AITransparency || {};

// Load real extension modules directly via ESM dynamic import (read-only)
await import(path.join(extRoot, 'modules/jumbf_scanner.js'));
await import(path.join(extRoot, 'modules/wasm_loader.js'));
await import(path.join(extRoot, 'modules/text_extractor.js'));
await import(path.join(extRoot, 'modules/text_analyzer.js'));
await import(path.join(extRoot, 'content/platform_adapters.js'));
await import(path.join(extRoot, 'modules/compliance_engine.js'));

const {
  JumbfScanner,
  WasmLoader,
  TextExtractor,
  TextAnalyzer,
  PlatformAdapters,
  ComplianceEngine
} = globalThis.AITransparency;

// Load ES module background worker (mock SynthID)
const bg = await import(path.join(extRoot, 'background/background.js'));

// Helper builders for synthetic binary containers
function makeJpegWithApp11(payloadAscii = 'c2pa\x00trainedAlgorithmicMedia\x00Adobe Firefly') {
  const payload = Buffer.from(payloadAscii, 'latin1');
  const segLen = 2 + 4 + payload.length;
  return new Uint8Array([
    0xff, 0xd8,             // SOI
    0xff, 0xeb,             // APP11
    (segLen >> 8) & 0xff, segLen & 0xff,
    0x4a, 0x50, 0x00, 0x00, // 'JP\0\0'
    ...payload,
    0xff, 0xda, 0x00, 0x08, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xff, 0xd9              // EOI
  ]);
}

function makePlainJpeg(extraAscii = '') {
  const extra = Buffer.from(extraAscii, 'latin1');
  return new Uint8Array([
    0xff, 0xd8,
    0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x01, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00, 0x00,
    ...extra,
    0xff, 0xda, 0x00, 0x08, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
    0xff, 0xd9
  ]);
}

function makePngWithChunk(typeStr) {
  const type = Buffer.from(typeStr, 'ascii');
  const data = Buffer.from('c2pa-dummy-box', 'ascii');
  const len = data.length;
  return new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, // PNG signature
    (len >> 24) & 0xff, (len >> 16) & 0xff, (len >> 8) & 0xff, len & 0xff,
    ...type,
    ...data,
    0x00, 0x00, 0x00, 0x00, // dummy CRC
    0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82 // IEND
  ]);
}

function makeWebpWithChunk(typeStr) {
  const type = Buffer.from(typeStr, 'ascii');
  const data = Buffer.from('c2pa-dummy', 'ascii');
  const len = data.length;
  return new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x20, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50, // RIFF....WEBP
    ...type,
    len & 0xff, (len >> 8) & 0xff, (len >> 16) & 0xff, (len >> 24) & 0xff,
    ...data
  ]);
}

function makeMockPost({ innerText = '', textContent = '', headers = [] } = {}) {
  return {
    innerText,
    textContent: textContent || innerText,
    getAttribute: () => null,
    querySelectorAll: () => headers.map((h) => ({
      innerText: h.text || '',
      textContent: h.text || '',
      getAttribute: (name) => (h.attrs ? h.attrs[name] || null : null)
    }))
  };
}

const results = [];
function record(category, name, passed, note) {
  results.push({ category, name, passed, note });
  const icon = passed ? 'PASS' : 'FAIL';
  console.log(`[${icon}] [${category}] ${name} — ${note}`);
}

console.log('================================================================================');
console.log('THWS Detector Capability Verification Suite (Read-Only Audit of v1.2.1-ux)');
console.log('================================================================================\n');

// 1. C2PA / JUMBF Marker Scanning & Fallback Validation
const jpegC2pa = makeJpegWithApp11();
const jpegPlain = makePlainJpeg();
const pngCabx = makePngWithChunk('caBX');
const webpCabx = makeWebpWithChunk('caBX');
const jpegTampered = makeJpegWithApp11('CORRUPTED_BYTES_ZZZZ_INVALID_SIGNATURE_PAYLOAD');
const jpegSpoofed = makePlainJpeg('c2pa Adobe Firefly spoofed text without APP11');

record('C2PA/JUMBF', 'JPEG APP11 + JP\\0\\0 positive marker', JumbfScanner.hasPossibleC2PAMetadata(jpegC2pa) === true, 'Marker detected');
record('C2PA/JUMBF', 'Plain JPEG negative (stripped)', JumbfScanner.hasPossibleC2PAMetadata(jpegPlain) === false, 'Correctly negative');
record('C2PA/JUMBF', 'PNG caBX chunk positive marker', JumbfScanner.hasPossibleC2PAMetadata(pngCabx) === true, 'Chunk detected');
record('C2PA/JUMBF', 'WebP caBX chunk positive marker', JumbfScanner.hasPossibleC2PAMetadata(webpCabx) === true, 'Chunk detected');

const tamperedRes = await WasmLoader.verifyBuffer(jpegTampered);
record(
  'C2PA/WASM',
  'Adversarial tampered APP11 payload MUST be rejected (expected: valid=false)',
  tamperedRes.valid === false,
  `ACTUAL: valid=${tamperedRes.valid}, status=${tamperedRes.status} (fallback checks marker presence only — NO crypto/hash check!)`
);

const spoofRes = await WasmLoader.verifyBuffer(jpegSpoofed);
record(
  'C2PA/WASM',
  'Adversarial plain JPEG containing ASCII "c2pa" MUST be rejected',
  spoofRes.valid === false,
  `ACTUAL: valid=${spoofRes.valid}, status=${spoofRes.status} (scanJpegMarkers() properly ignored non-APP11 bytes)`
);

// 2. SynthID-Text Mock Gateway
const synthFixture = 'This synthetic paragraph mentions SynthID and neural language generation across fifty plus words to demonstrate the local mock simulation endpoint inside background.js without calling any live Google DeepMind server.';
const cleanEnNews = 'Local transit authorities in Bavaria announced updated weekend tram schedules starting next Monday. Commuters traveling between the main station and university campus should plan for slightly longer transfers during routine track maintenance over the coming two weeks.';
const cleanDeNews = 'Die Stadt Würzburg hat heute einen neuen Radweg zwischen dem Hauptbahnhof und dem Campus Hubland eröffnet. Bürgermeister und Studierende betonten die bessere Sicherheit im täglichen Berufsverkehr sowie die kürzeren Wege für Pendler in der gesamten Innenstadt.';
const humanAcademicFp = 'In our university seminar yesterday, my professor explained what a large language model is and how researchers evaluate writing assignments fairly without relying on automated guesswork in European classrooms.';

const rSynth = bg.evaluateMockSynthIdResponse({ text: synthFixture });
const rCleanEn = bg.evaluateMockSynthIdResponse({ text: cleanEnNews });
const rCleanDe = bg.evaluateMockSynthIdResponse({ text: cleanDeNews });
const rAcademicFp = bg.evaluateMockSynthIdResponse({ text: humanAcademicFp });

record('SynthID-Mock', 'Synthetic keyword fixture triggers z > 3.0', rSynth.isWatermarked === true, `z=${rSynth.zScore} (regex simulation only)`);
record('SynthID-Mock', 'Clean English news stays below threshold', rCleanEn.isWatermarked === false, `z=${rCleanEn.zScore}`);
record('SynthID-Mock', 'Clean German news (umlauts) stays below threshold', rCleanDe.isWatermarked === false, `z=${rCleanDe.zScore}`);
record(
  'SynthID-Mock',
  'Adversarial clean human text mentioning "large language model" MUST NOT trigger watermark',
  rAcademicFp.isWatermarked === false,
  `ACTUAL: z=${rAcademicFp.zScore}, isWatermarked=${rAcademicFp.isWatermarked} (mock regex false-positive!)`
);

// 3. Unicode / Zero-Width & Tag Block Handling
const deUmlauts = 'Würzburg, München, Straße, grüßen — normale Zeichen bleiben erhalten.';
const normUmlauts = TextExtractor.normalizeText(deUmlauts);
record('Unicode', 'German umlauts & punctuation preserved', normUmlauts === deUmlauts, 'Preserved identically');

const zwText = 'Hello\u200Bworld\u200Ctest\u200D!\uFEFF\u00AD';
const normZw = TextExtractor.normalizeText(zwText);
record('Unicode', 'Zero-width & soft-hyphen chars stripped by normalizeText', !/[\u200B-\u200D\uFEFF\u00AD]/.test(normZw), `Output: "${normZw}" (stripped, NOT flagged as stego)`);

const tagBlockText = 'Visible\u{E0041}\u{E0042}\u{E0043}text';
const normTag = TextExtractor.normalizeText(tagBlockText);
record(
  'Unicode',
  'Unicode Tag Block (U+E0000) stripped or detected',
  normTag !== tagBlockText,
  `ACTUAL: unchanged (len=${Array.from(normTag).length}) — Tag Block stego NOT implemented`
);

// 4. Statistical / Entropy Heuristics (TextAnalyzer)
const shortCaption = 'Nice sunset in Würzburg today!';
const longEn = cleanEnNews + ' Additional community updates and timetable leaflets will be posted at every central platform stop throughout the winter season.';
const longDe = cleanDeNews + ' Außerdem wurden zusätzliche Fahrradstellplätze und Ladestationen direkt vor den Hörsälen installiert, damit möglichst viele Menschen umweltfreundlich zur Hochschule fahren können.';
const emojiFlood = '😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂😂 🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥🔥';
const codeSnippet = 'function sum(a, b) { const x = a + b; const y = x * 2; return y; }\nfor (let i = 0; i < 10; i++) { sum(i, i + 1); }\nfor (let j = 0; j < 10; j++) { sum(j, j + 1); }';

const aShort = TextAnalyzer.analyzeText(shortCaption);
const aEn = TextAnalyzer.analyzeText(longEn);
const aDe = TextAnalyzer.analyzeText(longDe);
const aEmoji = TextAnalyzer.analyzeText(emojiFlood);
const aCode = TextAnalyzer.analyzeText(codeSnippet);

record('Entropy/Tokens', '<50-token short caption gated client-side', aShort.isSufficientLength === false && aShort.eligibleForApi === false, `T=${aShort.tokenCount}`);
record('Entropy/Tokens', 'Long English prose eligible (>=50 tokens)', aEn.eligibleForApi === true, `T=${aEn.tokenCount}, H2=${aEn.bigramEntropy}, cond=${aEn.conditionalEntropy}`);
record('Entropy/Tokens', 'Long German prose with umlauts eligible (>=50 tokens)', aDe.eligibleForApi === true, `T=${aDe.tokenCount}, H2=${aDe.bigramEntropy}, cond=${aDe.conditionalEntropy}`);
record('Entropy/Tokens', 'Emoji flood gated as low entropy', aEmoji.isLowEntropy === true && aEmoji.eligibleForApi === false, `T=${aEmoji.tokenCount}, H2=${aEmoji.bigramEntropy}, cond=${aEmoji.conditionalEntropy}`);
record('Entropy/Tokens', 'Repetitive code snippet gated as low entropy', aCode.isLowEntropy === true && aCode.eligibleForApi === false, `T=${aCode.tokenCount}, H2=${aCode.bigramEntropy}, cond=${aCode.conditionalEntropy}`);

// 5. Platform DOM Native Label Detection
const igAiInfo = makeMockPost({ headers: [{ text: 'AI info' }] });
const fbAiContent = makeMockPost({ headers: [{ text: 'AI content' }] });
const deKiInfo = makeMockPost({ headers: [{ text: 'KI-Info' }] });
const deKiInhalt = makeMockPost({ headers: [{ text: 'KI-Inhalt' }] });
const deMitKi = makeMockPost({ headers: [{ attrs: { 'aria-label': 'Mit KI erstellt' } }] });
const organicHawaii = makeMockPost({ innerText: 'Great Hawaii info and email info for your trip!', headers: [{ text: 'user123' }] });
const organicBodyMention = makeMockPost({ innerText: 'In class today we discussed the AI info policy in Europe.', headers: [{ text: 'student_post' }] });

record('Platform DOM', 'Instagram EN "AI info" header detected', PlatformAdapters.detectPlatformNativeLabel('instagram', igAiInfo) === true, 'Detected');
record('Platform DOM', 'Facebook EN "AI content" header detected', PlatformAdapters.detectPlatformNativeLabel('facebook', fbAiContent) === true, 'Detected');
record('Platform DOM', 'DE "KI-Info" header detected', PlatformAdapters.detectPlatformNativeLabel('instagram', deKiInfo) === true, 'Detected');
record('Platform DOM', 'DE "KI-Inhalt" header detected', PlatformAdapters.detectPlatformNativeLabel('facebook', deKiInhalt) === true, 'Detected');
record('Platform DOM', 'DE "Mit KI erstellt" aria-label detected', PlatformAdapters.detectPlatformNativeLabel('facebook', deMitKi) === true, 'Detected');
record('Platform DOM', 'Organic "Hawaii info / email info" rejected', PlatformAdapters.detectPlatformNativeLabel('facebook', organicHawaii) === false, 'No false positive');
record(
  'Platform DOM',
  'Adversarial organic caption body saying "AI info policy" MUST NOT trigger native label',
  PlatformAdapters.detectPlatformNativeLabel('facebook', organicBodyMention) === false,
  `ACTUAL: ${PlatformAdapters.detectPlatformNativeLabel('facebook', organicBodyMention)} (full postNode innerText scanned, not header-only!)`
);

// 6. Article 50 Decision Matrix (ComplianceEngine)
const c1 = ComplianceEngine.evaluateCompliance({ c2paStatus: 'VALID', platformLabel: true }, null, true);
const c2 = ComplianceEngine.evaluateCompliance({ c2paStatus: 'STRIPPED', platformLabel: true }, { status: 'INSUFFICIENT_LENGTH', tokenCount: 12 }, true);
const c3 = ComplianceEngine.evaluateCompliance(null, { status: 'WATERMARK_DETECTED', tokenCount: 65, zScore: 4.1, isWatermarked: true }, false);
const c4 = ComplianceEngine.evaluateCompliance({ c2paStatus: 'STRIPPED', platformLabel: false }, { status: 'INSUFFICIENT_LENGTH', tokenCount: 18 }, false);

record('ComplianceEngine', 'VALID C2PA + label -> VERIFIED', c1.overallState === 'VERIFIED' && c1.articles.article50_2.status === 'COMPLIANT' && c1.articles.article50_4.status === 'COMPLIANT', c1.overallState);
record('ComplianceEngine', 'STRIPPED C2PA + label -> PLATFORM_TAGGED', c2.overallState === 'PLATFORM_TAGGED' && c2.articles.article50_2.status === 'NON_COMPLIANT' && c2.articles.article50_4.status === 'COMPLIANT', c2.overallState);
record('ComplianceEngine', 'z > 3.0 + no label -> UNDISCLOSED_AI', c3.overallState === 'UNDISCLOSED_AI' && c3.articles.article50_2.status === 'COMPLIANT' && c3.articles.article50_4.status === 'NON_COMPLIANT', c3.overallState);
record('ComplianceEngine', 'STRIPPED + no label + <50 tok -> NO_SIGNAL', c4.overallState === 'NO_SIGNAL' && c4.articles.article50_2.status === 'UNKNOWN' && c4.articles.article50_4.status === 'UNKNOWN', c4.overallState);

// Summary Scorecard
const byCat = {};
for (const r of results) {
  byCat[r.category] = byCat[r.category] || { pass: 0, total: 0 };
  byCat[r.category].total++;
  if (r.passed) byCat[r.category].pass++;
}
const totalPass = results.filter((r) => r.passed).length;
console.log('\n================================================================================');
console.log(`SCORECARD: ${totalPass} / ${results.length} test vectors passed (failures expose real limitations)`);
for (const [cat, s] of Object.entries(byCat)) {
  console.log(`  - ${cat.padEnd(18)} ${s.pass} / ${s.total}`);
}
console.log('================================================================================');
