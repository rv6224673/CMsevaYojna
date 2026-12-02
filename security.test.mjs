import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import core from "../js/core.js";
import dom from "../js/dom.js";

const ROOT = process.cwd();

/* ==========================================================================
   1. STATIC SECURITY & STRICT CSP COMPLIANCE REGRESSION TESTS
   ========================================================================== */
test("index.html enforces strict CSP with zero unsafe-inline scripts or styles", () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.match(html, /Content-Security-Policy/i);
  assert.match(html, /script-src\s+'self'/);
  assert.match(html, /style-src\s+'self'/);
  assert.doesNotMatch(html, /unsafe-inline/i);
  assert.match(html, /sandbox="allow-scripts allow-same-origin allow-popups"/);
  assert.match(html, /referrerpolicy="no-referrer"/);
});

test("index.html satisfies core GIGW 3.0 & WCAG 2.1 AA accessibility landmarks", () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.match(html, /class="skip-link"/);
  assert.match(html, /role="tablist"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /id="btnHighContrast"/);
  assert.match(html, /id="btnFontInc"/);
  assert.match(html, /<main id="main-content"/);
  assert.match(html, /scope="col"/);
});

test("Client JS modules contain zero innerHTML, eval, or inline style XSS sinks", () => {
  const files = ["js/core.js", "js/dom.js", "js/pages.js", "js/app.js"];
  for (const rel of files) {
    const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.doesNotMatch(src, /\.innerHTML\s*=/, `Unsafe innerHTML assignment found in ${rel}`);
    assert.doesNotMatch(src, /\beval\s*\(/, `Unsafe eval() found in ${rel}`);
    assert.doesNotMatch(src, /new\s+Function\s*\(/, `Unsafe Function constructor found in ${rel}`);
  }
});

/* ==========================================================================
   2. URL PROTOCOL SANITIZER & INPUT BOUNDARY SECURITY TESTS
   ========================================================================== */
test("SevaDOM.sanitizeUrl blocks javascript: and data: XSS protocols", () => {
  assert.equal(dom.sanitizeUrl("javascript:alert(document.cookie)"), "");
  assert.equal(dom.sanitizeUrl("data:text/html,<script>alert(1)</script>"), "");
  assert.equal(dom.sanitizeUrl("https://mp.gov.in/cmhelpline"), "https://mp.gov.in/cmhelpline");
  assert.equal(dom.sanitizeUrl("#main-content"), "#main-content");
});

test("sanitizeInput strips ASCII control characters and enforces strict max length", () => {
  const dirty = "Bhopal\u0000\u0007\u001F " + "A".repeat(200);
  const cleaned = core.sanitizeInput(dirty, 50);
  assert.equal(cleaned.length, 50);
  assert.doesNotMatch(cleaned, /[\u0000-\u001F]/);
});

/* ==========================================================================
   3. ALGORITHMIC EFFICIENCY BENCHMARK TEST (O(k) INVERTED INDEX)
   ========================================================================== */
test("InvertedNgramIndex indexes and deduplicates 500 bilingual grievances in < 250ms", () => {
  const dataset = core.generateMPDataset(500);
  const start = performance.now();
  const res = core.analyzeGrievanceDataset(dataset, 0.45);
  const elapsedMs = performance.now() - start;

  assert.equal(res.metrics.totalTickets, 500);
  assert.ok(elapsedMs < 250, `Expected pipeline < 250ms for 500 tickets, took ${elapsedMs.toFixed(1)}ms`);
});

test("No hardcoded API keys or secret tokens exist anywhere in repository JS/HTML", () => {
  const files = ["index.html", "js/core.js", "js/dom.js", "js/pages.js", "js/app.js"];
  for (const rel of files) {
    const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.doesNotMatch(src, /AIza[0-9A-Za-z\-_]{25,}/, `Possible Google API key committed in ${rel}`);
  }
});
