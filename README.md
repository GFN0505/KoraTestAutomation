# AlphaPay QA Engineer Technical Assessment

**Author:** Gods Favour Nwoko  
**Email:** nwokogodsfavour2@gmail.com  
**Date:** 2026-05-14  

---

## Project Overview

This repository is a complete QA Engineer Technical Assessment submission for AlphaPay. It contains two **independent** testing layers and a manual testing artefact — all clearly separated:

| Layer | Tool | Target |
|-------|------|--------|
| **API Tests** | Postman + Newman | `https://qa-test-api.korapay.com` |
| **Web UI Tests** | Cypress | `http://alphapay.netlify.app` |
| **Manual Test Cases & Bug Reports** | CSV | Web application (`http://alphapay.netlify.app`) only |

> **Note on API Availability — 502 Bad Gateway**  
> The assessment API at `https://qa-test-api.korapay.com` is currently returning **502 Bad Gateway** on all endpoints. Investigation confirmed this is a **server-side issue** (Cloudflare edge is reachable, origin server is down) and is **not caused by our test scripts**. All request formats match the original Postman collection exactly. See [`postman/API_TEST_SUMMARY.md`](postman/API_TEST_SUMMARY.md) for the full investigation details.  
> The Postman collection and all 80+ assertions remain valid and will execute correctly when the API is restored.

---

## Scope of Assessment

| Task | Tool | Coverage |
|------|------|----------|
| 1 – API Tests (Postman) | Postman / Newman | Auth, Wallet, Transfer — 80+ assertions, positive + negative + security scenarios |
| 2 – Web UI Automation | Cypress | Signup, Sign In, Update Profile (Full Name + Username), Change Password, Logout |
| 3 – Manual Test Cases | CSV | Transaction Search on the Merchant Dashboard — 40 test cases (positive, negative, boundary, UI, security) |
| 4 – Bug Reports | CSV | Web application only — 8 bugs with full reproduction steps |
| 5 – Nice-to-Have Suggestions | CSV | 15 UX and functional improvements for the web application |

---

## Tools Used

| Tool | Version | Purpose |
|------|---------|---------|
| Cypress | 13.x | Web UI End-to-End Automation |
| Postman | Latest GUI | API Test Design & Documentation |
| Newman | Latest CLI | API Test Execution from Terminal |
| newman-reporter-htmlextra | Latest | HTML Report Generation |
| Node.js | 18+ | Runtime for Cypress and Newman |
| npm | 9+ | Package Management |

---

## Folder Structure

```
KoraTestAutomation/
├── README.md                          ← You are here
├── package.json                       ← npm scripts and dependencies
├── cypress.config.js                  ← Cypress configuration
├── .env.example                       ← Environment variables template
├── .gitignore                         ← Excludes secrets and generated files
│
├── postman/
│   ├── QAEngineerAssessment.postman_collection.json   ← Enhanced collection
│   ├── QAEngineerAssessment.postman_environment.json  ← Environment variables
│   └── API_TEST_SUMMARY.md            ← API test coverage documentation
│
├── cypress/
│   ├── e2e/
│   │   └── auth-flow.cy.js            ← Signup, Login, Update Profile, Change Password, Logout
│   ├── fixtures/
│   │   └── test-users.json            ← Test data (non-sensitive)
│   └── support/
│       ├── commands.js                ← Custom Cypress commands
│       └── e2e.js                     ← Global hooks
│
├── test-cases/
│   └── merchant-dashboard-transaction-search-test-cases.md   ← 40 manual TCs
│
├── bug-reports/
│   └── bug-report.md                  ← 11 bugs + nice-to-have improvements
│
└── docs/
    ├── automation-architecture.md     ← Design decisions and conventions
    └── video-demonstration-guide.md   ← How to record the submission video
```

---

## Setup Instructions

### Prerequisites

- Node.js 18 or later ([nodejs.org](https://nodejs.org))
- npm 9 or later
- Google Chrome (for headed Cypress runs)
- Postman Desktop App (for GUI use) — optional if using Newman only

### 1. Clone / Navigate to the Project

```bash
cd /path/to/KoraTestAutomation
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Open `.env` and fill in your test credentials:

```env
CYPRESS_BASE_URL=http://alphapay.netlify.app
CYPRESS_API_BASE_URL=https://qa-test-api.korapay.com
CYPRESS_TEST_EMAIL=your_test_email@example.com
CYPRESS_TEST_PASSWORD=YourTestPassword1***
CYPRESS_TEST_USERNAME=testuser123
CYPRESS_TEST_PHONE=08012345678
CYPRESS_TEST_FULL_NAME=Test User
CYPRESS_NEW_PASSWORD=YourNewPassword2***
```

> **Security:** Never commit `.env`. It is listed in `.gitignore`.

---

## How to Run Cypress Tests

### Headless (CI mode)

Run all specs:
```bash
npm run cy:run
```

Run the auth flow spec (only spec in this project):
```bash
npm run test:auth
```

### Headed (Interactive)

Watch tests execute in a real browser:
```bash
npm run test:headed
```

### Interactive (Cypress App)

Open the Cypress UI to select and run individual specs:
```bash
npm run cy:open
```

---

## How to Import and Run the Postman Collection

### In Postman GUI

1. Open Postman Desktop.
2. Click **Import** → drag and drop:
   - `postman/QAEngineerAssessment.postman_collection.json`
   - `postman/QAEngineerAssessment.postman_environment.json`
3. Select the **QAEngineerAssessment – Environment** from the environment dropdown (top right).
4. Open the collection, click the **Run** button → **Collection Runner**.
5. Run with: Iterations = 1, Delay = 200ms.

> **Recommended run order:** Signup (valid) → Login → 2FA → PIN → User Profile → Wallet → Transfer

---

## How to Run API Tests via Newman (CLI)

### Install Newman and Reporter

```bash
npm run newman:install
```

Or manually:
```bash
npm install -g newman newman-reporter-htmlextra
```

### Run the Collection

```bash
npm run newman:run
```

This generates:
- Terminal output with pass/fail per test
- HTML report at `reports/api-test-report.html`

Open the HTML report:
```bash
open reports/api-test-report.html   # macOS
# or
start reports/api-test-report.html  # Windows
```

---

## Test Data Strategy

| Scenario | Approach |
|----------|----------|
| Signup (new user) | Dynamic: `email = cypress_${Date.now()}@mailtest.com` to prevent duplicates |
| Login (existing user) | Fixture data from `cypress/fixtures/test-users.json` |
| Profile Update | Dynamic suffix using `Date.now()` to avoid username collisions |
| Postman Auth | Tokens auto-saved to environment variables after signup/login |
| Sensitive credentials | Stored in `.env` only; not hardcoded in specs or collection |

---

## Security Considerations

- All credentials are stored in `.env` which is excluded from git via `.gitignore`.
- `.env.example` contains only placeholder values — no real secrets.
- `access_token` and `refresh_token` are stored in Postman environment variables (not hardcoded in request bodies or collection JSON).
- Cypress environment variables use `CYPRESS_` prefix to be picked up automatically without exposing them in `cypress.config.js`.
- XSS and SQL injection test cases (TC-030, TC-031) verify that the application handles malicious input safely.
- No production credentials or real user PII appear in any committed file.

---

## Automation Architecture

See [docs/automation-architecture.md](docs/automation-architecture.md) for:
- Tool selection rationale (Cypress vs Playwright vs Selenium)
- Custom command design
- Selector strategy
- Network interception patterns
- CI/CD integration guidance
- Known limitations

---

## Known Limitations

| Limitation | Detail |
|-----------|--------|
| API returns 502 (server down) | The assessment API at `qa-test-api.korapay.com` is unreachable. This is a server-side issue — not caused by the test scripts. All Postman assertions will run correctly when the API is restored. |
| Selector fragility (Cypress) | AlphaPay web app lacks `data-testid` attributes. Text-based and `name` attribute selectors are used as fallbacks. |
| 2FA / Transaction Search | Not automated — covered by Postman collection and manual test cases (CSV) respectively. |

---

## Video Demonstration Guide

See [docs/video-demonstration-guide.md](docs/video-demonstration-guide.md) for the full guide on what your submission video must include.

**Summary of required video content:**
1. Show project folder structure and README
2. Run Newman API tests in the terminal (or Postman Collection Runner)
3. Run Cypress in headless mode (`npm run test`) — show terminal output
4. Run Cypress in headed mode (`npm run test:headed`) — show browser execution
5. Walk through manual test cases document (40 TCs)
6. Walk through bug report document (11 bugs)

**Video must be:**
- Unedited
- Uploaded to Google Drive (unlisted), Loom, or YouTube (unlisted)
- Link submitted with the assessment

---

## Submission Checklist

**API Testing (Postman) — independent of UI tests**
- [x] Postman collection with 80+ assertions — request names have no emoji prefixes
- [x] Postman environment file with all required variables
- [x] `postman/API_TEST_SUMMARY.md` — covers 502 investigation (server-side issue, not our fault), all endpoint test tables, and observations from saved example responses

**Web UI Automation (Cypress) — independent of API tests**
- [x] `auth-flow.cy.js` — Signup, Sign In, Update Profile (Full Name + Username), Change Password, Logout
- [x] Custom commands in `cypress/support/commands.js`
- [x] Fixture data in `cypress/fixtures/test-users.json`
- [x] Cypress config and `package.json` with all required scripts

**Manual Test Cases — Web Application Only**
- [x] 40 manual test cases for Transaction Search in CSV format (`test-cases/`)

**Bug Reports — Web Application Only**
- [x] 8 web application bugs with full reproduction steps in CSV format (`bug-reports/bug-report.csv`)
- [x] 15 nice-to-have improvements in CSV format (`bug-reports/nice-to-have-improvements.csv`)

**Supporting Documents**
- [x] Automation architecture document (`docs/automation-architecture.md`)
- [x] Video demonstration guide (`docs/video-demonstration-guide.md`)
- [x] `.env.example` — no real credentials committed
- [x] `.gitignore` — excludes `.env`, screenshots, videos, `node_modules`

**Final Steps**
- [ ] `npm install` runs without errors
- [ ] `npm run cy:run` completes
- [ ] `npm run newman:run` runs (expects 502 until API is restored — collection and all assertions remain valid)
- [ ] Video recorded and link added to submission
