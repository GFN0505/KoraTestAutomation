# Video Demonstration Guide

**Project:** AlphaPay QA Engineer Technical Assessment  
**Author:** Gods Favour Nwoko  

---

## Purpose

This guide outlines what the final video submission must demonstrate to satisfy the technical assessment requirements.

---

## Recording Requirements

| Requirement | Detail |
|-------------|--------|
| **Format** | MP4 or compatible web format |
| **Duration** | Recommended: 5–15 minutes |
| **Editing** | Unedited — show the full execution as-is |
| **Audio** | Optional narration recommended |
| **Resolution** | Minimum 720p (1080p preferred) |
| **Hosting** | Google Drive (unlisted share link), Loom, or YouTube (unlisted) |
| **Submission** | Paste the video link in the final submission document |

---

## Required Sections

### Part 1 – Project Structure Walkthrough (1–2 min)
1. Open the `KoraTestAutomation/` folder in your terminal or IDE.
2. Show the top-level structure:
   ```
   KoraTestAutomation/
   ├── README.md
   ├── package.json
   ├── cypress.config.js
   ├── .env.example
   ├── postman/
   ├── cypress/
   ├── test-cases/
   ├── bug-reports/
   └── docs/
   ```
3. Open `README.md` briefly to show it is complete and professional.

---

### Part 2 – Postman / Newman API Test Execution (2–4 min)

#### Option A – Postman GUI
1. Open Postman.
2. Show the imported collection: **QAEngineerAssessment – Enhanced**.
3. Show the imported environment: **QAEngineerAssessment – Environment**.
4. Open the Collection Runner.
5. Run the full collection (all folders) with the environment selected.
6. Show the test results: pass/fail counts per request.
7. Point out one test that saves the `access_token` to the environment variable.

#### Option B – Newman CLI (recommended for credibility)
1. Open a terminal in the `KoraTestAutomation/` directory.
2. Run:
   ```bash
   npm run newman:run
   ```
3. Show the CLI output with test pass/fail counts.
4. Open the generated `reports/api-test-report.html` in a browser to show the HTML report.

---

### Part 3 – Cypress UI Automation (3–6 min)

#### Headless Run (CI mode — show this first)
1. In a terminal, run:
   ```bash
   npm run test
   ```
   or for a specific spec:
   ```bash
   npm run test:auth
   ```
2. Allow the run to complete fully.
3. Show the final summary output in the terminal (tests passed / failed count).
4. Navigate to `cypress/videos/` and play back the recorded video of the run.

#### Headed Run (visual — show this second)
1. Run:
   ```bash
   npm run test:headed
   ```
   or open the interactive runner:
   ```bash
   npm run cy:open
   ```
2. Select `auth-flow.cy.js` from the Cypress test runner.
3. Watch the browser open and run through:
   - Signup with a dynamically generated user
   - Login with existing credentials
   - Update Profile (full name + username)
   - Change Password
   - Logout
4. Show that assertions pass in the Cypress panel (green checkmarks).
5. Optionally run `transaction-search.cy.js` to show the search tests.

---

### Part 4 – Manual Test Cases Walkthrough (1–2 min)
1. Open `test-cases/merchant-dashboard-transaction-search-test-cases.md`.
2. Scroll through to highlight:
   - The 40 test cases covering positive, negative, boundary, UI, and security scenarios.
   - TC-017 (Date To < Date From validation).
   - TC-030 / TC-031 (XSS and SQL injection checks).
   - TC-035 (Session timeout).

---

### Part 5 – Bug Report Review (1 min)
1. Open `bug-reports/bug-report.md`.
2. Briefly highlight:
   - BUG-001 (Password Change 403 – the most critical API bug).
   - BUG-004 (No inline form validation – UI quality bug).
   - BUG-005 (No Forgot Password link – missing feature/UX bug).
3. Mention the "Nice to Have Improvements" section at the bottom.

---

## Recommended Screen Layout

```
┌─────────────────────────────────┐
│                                 │
│     Terminal / Browser          │
│     (Full screen or large)      │
│                                 │
└─────────────────────────────────┘
```

Keep the terminal or browser window as the primary focus. Avoid switching windows too quickly.

---

## Narration Tips

- State the name of each test file before running it.
- When a test passes, say "this test verifies that…".
- If a test fails (e.g. due to the known BUG-001), explain it is a known documented bug.
- End with a summary: "All X tests passed / Y failed due to a known API bug documented in BUG-001."

---

## Upload Checklist

- [ ] Video is at least 720p resolution
- [ ] All five parts are covered
- [ ] Terminal command is visible when tests run
- [ ] Cypress test results (pass/fail) are visible
- [ ] Newman/Postman API test results are visible
- [ ] Video is uploaded and the share link is set to "Anyone with link can view"
- [ ] Video link is included in the submission email / document

---

## Example Video Description

> "AlphaPay QA Engineer Assessment – Full Automation Demo"
>
> This video demonstrates:
> - Newman API test execution (80+ assertions across 10 endpoints)
> - Cypress E2E automation for Signup, Login, Update Profile, Change Password, and Logout
> - Manual test case coverage for Merchant Dashboard Transaction Search (40 test cases)
> - 11 bug reports identified during exploratory testing
