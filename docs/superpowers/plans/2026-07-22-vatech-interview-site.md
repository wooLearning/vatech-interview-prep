# Vatech Interview Prep Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers-subagent-driven-development (recommended) or superpowers-executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Consolidate six local interview-preparation Markdown documents into one privacy-safe, Apple-inspired static page and publish it through GitHub Pages.

**Architecture:** The public repository is the existing `면접준비/_site` nested Git repository. A single `index.html` loads structured interview content from `assets/content.js`; `assets/app.js` renders navigation, accordion answers, progress state, and search. A Node validation script scans every public file for personal information and verifies local references before deployment.

**Tech Stack:** Semantic HTML5, CSS custom properties, vanilla JavaScript, Node.js validation, Git, GitHub CLI, GitHub Pages

---

## File map

- Create `index.html`: semantic shell, navigation, search, hero, content mount point
- Create `assets/content.js`: deduplicated public interview content grouped by purpose
- Create `assets/app.js`: rendering, search, accordion, section navigation, local completion state
- Create `assets/style.css`: Apple-inspired responsive and print presentation
- Create `scripts/validate-site.mjs`: privacy, structure, and link validation
- Create `.nojekyll`: disable Jekyll processing
- Create `README.md`: temporary site purpose, local preview, deletion note
- Modify `docs/superpowers/specs/2026-07-22-vatech-interview-site-design.md`: keep as approved design record

### Task 1: Add a failing publication-safety validator

**Files:**
- Create: `scripts/validate-site.mjs`

- [ ] **Step 1: Implement checks that fail before the public files exist**

The validator will require `index.html`, `assets/content.js`, `assets/app.js`, `assets/style.css`, and `.nojekyll`; scan HTML, CSS, JS, Markdown, and JSON for phone numbers, email addresses, detailed addresses, registration-number labels, Windows paths, and known private source values; parse local `href` and `src` targets from HTML; and reject duplicate question IDs.

```js
const required = ['index.html', 'assets/content.js', 'assets/app.js', 'assets/style.css', '.nojekyll'];
const forbidden = [
  /010[-\s]?\d{3,4}[-\s]?\d{4}/,
  /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/,
  /상세주소|등록번호|생년월일|우편번호/,
  /[A-Za-z]:\\Users\\/i,
  /독막로\s*288|101동\s*1001호/,
];
```

- [ ] **Step 2: Run the validator and confirm the expected failure**

Run: `node scripts/validate-site.mjs`  
Expected: non-zero exit with missing public files listed.

- [ ] **Step 3: Commit the validator**

```powershell
git add scripts/validate-site.mjs
git commit -m "Add public site safety validation"
```

### Task 2: Build the deduplicated content model and semantic shell

**Files:**
- Create: `index.html`
- Create: `assets/content.js`
- Create: `.nojekyll`

- [ ] **Step 1: Create five user-oriented sections**

Use the section IDs `today`, `core`, `projects`, `technical`, and `company`. Combine repeated answers under one canonical question. Preserve important distinctions: STM32/AVR device integration is the primary fit, FPGA is timing and verification evidence, PCB is educational experience, and SMPS/EMC/Safety are acknowledged gaps.

```js
window.INTERVIEW_CONTENT = [
  { id: 'today', title: '오늘 볼 것', eyebrow: 'Interview Day', items: [] },
  { id: 'core', title: '핵심 답변', eyebrow: 'Core Answers', items: [] },
  { id: 'projects', title: '프로젝트', eyebrow: 'Project Stories', items: [] },
  { id: 'technical', title: '기술 질문', eyebrow: 'HW Fundamentals', items: [] },
  { id: 'company', title: '회사·직무', eyebrow: 'Vatech Fit', items: [] },
];
```

- [ ] **Step 2: Keep public job content limited to role information**

Include only responsibilities, required capabilities, preferred firmware experience, interview logistics, and public official-source links. Do not copy application-form tables or personal input values.

- [ ] **Step 3: Create semantic HTML landmarks**

Use `header`, `nav`, `main`, `section`, `button`, and `footer`; include a search label, skip link, viewport metadata, and the three local scripts/styles only.

- [ ] **Step 4: Run the validator**

Run: `node scripts/validate-site.mjs`  
Expected: remaining failures are limited to not-yet-created style and behavior files.

- [ ] **Step 5: Commit the content and shell**

```powershell
git add index.html assets/content.js .nojekyll
git commit -m "Add consolidated interview content"
```

### Task 3: Implement the Apple-inspired responsive presentation

**Files:**
- Create: `assets/style.css`

- [ ] **Step 1: Define the visual system**

Use system fonts, `#f5f5f7` page background, white translucent surfaces, `#1d1d1f` text, `#0071e3` accent, 20–32 px rounded cards, light borders, restrained shadows, and generous spacing. Respect `prefers-reduced-motion` and high-contrast focus rings.

```css
:root {
  --page: #f5f5f7;
  --surface: rgba(255, 255, 255, 0.86);
  --ink: #1d1d1f;
  --muted: #6e6e73;
  --accent: #0071e3;
  --line: rgba(0, 0, 0, 0.08);
  --radius-xl: 32px;
}
```

- [ ] **Step 2: Add desktop, mobile, and print layouts**

Desktop uses a sticky 250 px sidebar and centered reading column. Below 860 px the sidebar becomes a horizontally scrollable top menu. Print hides controls and expands all answer content.

- [ ] **Step 3: Run the validator and commit**

Run: `node scripts/validate-site.mjs`  
Expected: only `assets/app.js` is missing.

```powershell
git add assets/style.css
git commit -m "Style the interview guide"
```

### Task 4: Implement navigation, search, accordions, and progress

**Files:**
- Create: `assets/app.js`

- [ ] **Step 1: Render sections and answer cards from the content model**

Create stable question IDs, escaped text output, one primary expanded answer per section, and keyword chips. Use native button semantics with `aria-expanded` and `aria-controls`.

- [ ] **Step 2: Add instant search**

Normalize Korean and English text to lowercase, filter question, answer, keywords, and section title, and show an empty-state message when nothing matches.

- [ ] **Step 3: Add section navigation and local completion state**

Use `IntersectionObserver` to highlight the visible section. Store checked question IDs in `localStorage` under `vatech-interview-progress-v1`; provide one reset button.

- [ ] **Step 4: Run the full validator**

Run: `node scripts/validate-site.mjs`  
Expected: `PASS` with zero privacy, duplicate-ID, missing-file, and broken-reference findings.

- [ ] **Step 5: Commit behavior**

```powershell
git add assets/app.js
git commit -m "Add interview guide interactions"
```

### Task 5: Preview and visually verify the site

**Files:**
- Create: `README.md`

- [ ] **Step 1: Start a local static server**

Run: `python -m http.server 4173 --directory .`  
Expected: server listens on `http://127.0.0.1:4173/`.

- [ ] **Step 2: Verify desktop and mobile behavior**

Open the site at 1440×900 and 390×844. Confirm sidebar/top navigation, search, accordion state, Korean line wrapping, no horizontal overflow, visible focus style, and readable contrast.

- [ ] **Step 3: Verify print layout**

Emulate print media and confirm controls disappear and all answer bodies are visible.

- [ ] **Step 4: Add usage and deletion instructions**

Document the public URL pattern, local preview command, privacy rule, and post-interview repository deletion command in `README.md`.

- [ ] **Step 5: Run validation and commit**

```powershell
node scripts/validate-site.mjs
git add README.md
git commit -m "Document temporary interview site"
```

### Task 6: Publish through GitHub Pages and verify the public URL

**Files:**
- No additional source files

- [ ] **Step 1: Confirm intended diff and authentication**

Run: `git status -sb`, `git log --oneline --decorate -8`, and `gh auth status`.  
Expected: clean `main` branch and authenticated `wooLearning` account.

- [ ] **Step 2: Create and push the public repository**

```powershell
gh repo create wooLearning/vatech-interview-prep --public --source=. --remote=origin --push
```

Expected: `origin` points to `https://github.com/wooLearning/vatech-interview-prep.git` and `main` is pushed.

- [ ] **Step 3: Enable GitHub Pages from the main branch root**

```powershell
gh api -X POST repos/wooLearning/vatech-interview-prep/pages -f 'source[branch]=main' -f 'source[path]=/'
```

If Pages already exists, use `gh api -X PUT repos/wooLearning/vatech-interview-prep/pages -f 'source[branch]=main' -f 'source[path]=/'`.

- [ ] **Step 4: Wait for deployment without blocking longer than 60 seconds per check**

Poll `gh api repos/wooLearning/vatech-interview-prep/pages` and `gh api repos/wooLearning/vatech-interview-prep/pages/builds/latest` until the build status is `built` or an actionable failure is returned.

- [ ] **Step 5: Verify the public result**

Request `https://woolearning.github.io/vatech-interview-prep/`; require HTTP 200, the title `바텍 HW 개발 면접 가이드`, and absence of every forbidden private pattern.

- [ ] **Step 6: Report the URL and deletion command**

Return the public Pages link and repository link. Provide `gh repo delete wooLearning/vatech-interview-prep --yes` for post-interview deletion without running it automatically.
