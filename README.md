# 🛡️ MP CM Helpline 181 — SevaAI Grievance Root-Cause Intelligence Portal

**Track:** P1 — Best Software-Only Flagship (PromptWars x DevLinkHub)  
**Proposed Owner:** Public Service Management Department; CM Helpline 181; Line Departments (Madhya Pradesh)  
**Live Deployed Portal:** `https://rv6224673.github.io/seva.ai/`

---

## 🎯 Core Objective & Problem Alignment
Existing grievance tools stop at ticket-level tagging. **SevaAI** delivers a **6-page government-grade root-cause intelligence and repeat-complaint prevention portal** built for Madhya Pradesh's CM Helpline 181.

It transforms raw bilingual complaints into:
- **Systemic Root-Cause Clusters** grouped across districts, nagars/wards, and 6 MP line departments
- **Resolution-Quality Diagnostics** flagging premature and unsatisfied closures (`Reopened` / `Closed - Unsatisfied`)
- **Rolling 7-Day Surge Alerts** surfacing emerging infrastructure/service failures early
- **Preventive Officer Playbooks & Closed-Loop Review Tracking** updating live Acceptance and Action Closure KPIs

---

## 🏛️ 6-Page Multi-Module Government Architecture
1. **Command Center & Map (`#command`):** Live Area Geo Search Engine (city/tehsil/nagar/pincode discovery), Satellite/Hybrid/Street/Dark map switcher, Department Repeat vs Reopened diagnostic, interactive 30-day SVG volume chart, offline MP hotspot map, and 7-day surge alerts.
2. **Root-Cause Clusters (`#clusters`):** Priority-scored root-cause action cards, analytical priority table, adjustable near-duplicate threshold slider, human-in-the-loop officer review modal, and de-identified ticket explorer.
3. **Department Categories (`#categories`):** Dedicated workspaces for all **6 MP Line Departments** (PHE, MPMKVVCL Energy, Food & Civil Supplies PDS, Urban Admin ULB, PWD, Revenue), each with **4 nested sub-options**: Topic Overview, Sub-Issues & Failure Modes, SLA Rules & Preventive SOP, and Category Tickets.
4. **Multi-Mode AI Hub (`#ai-hub`):**
   - *Mode 1:* Bilingual Citizen Triage, Urgency Scorer (0–100), O(k) Inverted-Index Duplicate Matcher, Consented Voice STT gate, and Auditable JSON output.
   - *Mode 2:* PIN-gated Officer Preventive Action Brief Generator (English & Hinglish, copy & print ready).
   - *Mode 3:* Interactive AI Area Analyst Chat (Offline Local AI + optional RAM-only Live Gemini LLM).
5. **CSV Data & MP Pilot (`#data-pilot`):** Formula-safe CSV upload/export, 8–12 week Madhya Pradesh Shadow-Mode Pilot roadmap (1 department, 3–5 districts), and Live Success Measures Scorecard.
6. **Security & Audit Center (`#security`):** SHA-256 tamper-evident audit chain with 1-click integrity verification, PII redaction proof table, live in-browser test runner, and GIGW 3.0 governance matrix.

---

## 🔒 Security Hardening
- **Strict Content Security Policy (CSP):** Enforces `script-src 'self'` and `style-src 'self'` with **zero `'unsafe-inline'`**, zero `innerHTML`, and zero `eval`.
- **Deep Indian PII Redaction (7 Categories):** Automatically masks Phone numbers, Aadhaar/12-digit IDs, PAN cards, Emails, UPI IDs, House/Flat numbers, and self-introduced Citizen Names (English, Hinglish, Devanagari Hindi).
- **Prompt-Injection & Governance Firewall:** Blocks jailbreak attempts, script payloads, and any request for automated adverse/disciplinary action against officers or citizens.
- **Brute-Force Protected RBAC & RAM-Only Secrets:** Officer PIN verified via salted SHA-256 with 3-attempt lockout; optional Gemini API key stored strictly in volatile RAM and zeroized on tab close.
- **Sandboxed Iframes & CSV Neutralization:** Map iframes are sandboxed with validated India coordinate bounds; CSV imports/exports neutralize spreadsheet formula injection (`=`, `+`, `-`, `@`).

---

## ⚡ Algorithmic Efficiency
- **O(k) Inverted N-gram Index (`js/core.js`):** Replaces O(N²) pairwise scans with inverted-index candidate lookup for bilingual near-duplicate detection across Hindi, Hinglish, and English.
- **LRU Memoization Caches:** Caches character n-gram vectors (512 entries) and geo-search results (32 entries) to eliminate redundant computation and network calls.
- **Batched DOM Rendering (`js/dom.js`):** Uses `DocumentFragment` (`replaceChildren`) for single-reflow updates.

---

## ♿ Accessibility (GIGW 3.0 & WCAG 2.1 AA)
- **Skip-to-Main-Content** link, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), and ARIA `role="tablist"` with full Left/Right arrow-key navigation.
- **Utility Accessibility Bar:** `A- / A / A+` font scaling, **WCAG AAA High Contrast** mode toggle, and 4 visual themes (default: Executive Light Skin & Warm Gray).
- **Assistive Technology Support:** Screen-reader `aria-live="polite"` announcements, native `<progress>` meters, keyboard-focusable SVG chart columns, and `<caption class="sr-only">` + `scope="col"` on every table.

---

## 🧪 Automated Testing
Zero external dependencies — runs directly with Node.js built-in test runner:
```bash
npm test
