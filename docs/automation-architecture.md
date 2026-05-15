# Automation Architecture – AlphaPay QA Assessment

**Author:** Gods Favour Nwoko  
**Date:** 2026-05-14  

---

## Overview

This document describes the design decisions, tool choices, and structural conventions used in the AlphaPay QA automation project.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    QA Automation Project                        │
│                                                                 │
│  ┌──────────────────────┐   ┌─────────────────────────────┐    │
│  │   API Test Layer     │   │   UI Automation Layer       │    │
│  │                      │   │                             │    │
│  │  Postman Collection  │   │  Cypress E2E Test Suite     │    │
│  │  + Environment JSON  │   │  ├── auth-flow.cy.js        │    │
│  │  + Newman CLI runner │   │  └── transaction-search.cy.js│    │
│  │                      │   │                             │    │
│  │  Covers:             │   │  Covers:                    │    │
│  │  - Auth endpoints    │   │  - Signup                   │    │
│  │  - Wallet endpoints  │   │  - Login                    │    │
│  │  - Transfer endpoints│   │  - Update Profile           │    │
│  │                      │   │  - Change Password          │    │
│  │  80+ assertions      │   │  - Logout                   │    │
│  │  Positive + Negative │   │  - Transaction Search       │    │
│  │  + Security checks   │   │                             │    │
│  └──────────────────────┘   └─────────────────────────────┘    │
│                                                                 │
│  ┌──────────────────────┐   ┌─────────────────────────────┐    │
│  │  Manual Test Cases   │   │  Bug Reports                │    │
│  │  (Markdown)          │   │  (Markdown)                 │    │
│  │  40 TC for search    │   │  11 bugs reported           │    │
│  └──────────────────────┘   └─────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Tool Selection Rationale

### Cypress (v13)

**Why Cypress?**
- All-in-one framework: runner, assertions, spies, and network mocking built in.
- Real browser execution (Chromium) — no separate WebDriver process.
- Automatic waiting eliminates most `cy.wait()` calls.
- Time-travel debugger and screenshot-on-failure are first-class features.
- Active ecosystem with extensive documentation.

**Alternatives considered:**
- **Playwright** – excellent cross-browser support, but steeper learning curve and less mature ecosystem for web-only projects.
- **Selenium WebDriver** – mature and widely supported but requires more boilerplate and is slower to set up.
- **Puppeteer** – headless Chrome only; no built-in test runner.

**Decision:** Cypress was selected because the AUT is a single-page web app targeted at modern Chromium browsers, and Cypress's developer experience and debugging tools offer the best assessment turnaround.

---

### Postman + Newman

**Why Postman?**
- Industry standard for API test documentation.
- Drag-and-drop UI for writing and organising requests.
- Inline JavaScript test scripts using `pm.test()` and `pm.expect()`.
- Collection Runner and Newman CLI enable CI integration.
- Environment variables natively decouple credentials from test logic.

**Why Newman?**
- Newman runs Postman collections from the command line.
- Supports HTML reporting via `newman-reporter-htmlextra`.
- Fits naturally into any CI pipeline (GitHub Actions, GitLab CI, Jenkins).

---

## Project Structure Conventions

```
KoraTestAutomation/
├── cypress/
│   ├── e2e/             # Spec files (one per feature domain)
│   ├── fixtures/        # Static test data (JSON)
│   └── support/
│       ├── commands.js  # Custom Cypress commands
│       └── e2e.js       # Global hooks and exception handlers
├── postman/             # Postman collection + environment
├── test-cases/          # Manual test cases (Markdown)
├── bug-reports/         # Bug report document (Markdown)
├── docs/                # Architecture and demo guide
├── cypress.config.js    # Cypress configuration
├── package.json         # npm scripts and dependencies
├── .env.example         # Environment variable template
└── .gitignore           # Excludes .env, screenshots, videos
```

**Conventions:**
- One spec file per feature domain (auth-flow, transaction-search).
- All repeated UI actions are encapsulated as custom commands in `commands.js`.
- Test data lives in `fixtures/` — no hardcoded values in spec files.
- Environment-sensitive values (email, password, URLs) use `Cypress.env()` or `.env`.
- Unique timestamps in email, username, and phone generation prevent duplicate-user failures on repeated runs.

---

## Custom Command Design

Commands follow the Page Object pattern conceptually — wrapping multi-step interactions in named, reusable commands — without requiring a formal Page Object class hierarchy.

| Command | Responsibility |
|---------|---------------|
| `cy.signup(userData)` | Fills and submits the signup form |
| `cy.login(email, password)` | Fills and submits the login form |
| `cy.updateProfile(fullName, username)` | Updates profile fields and saves |
| `cy.changePassword(current, new)` | Updates password via settings |
| `cy.logout()` | Locates and triggers the logout action |
| `cy.assertToast(message)` | Asserts toast notification text |
| `cy.generateUniqueUser()` | Returns a timestamp-based unique user object |

---

## Selector Strategy

Selector priority (most to least preferred):

1. `data-testid` attributes — stable, not affected by CSS or text changes.
2. `aria-label` / role attributes — accessible and stable.
3. `name` attributes on form inputs — stable for form-based flows.
4. Text-based selectors (`cy.contains(/pattern/i)`) — flexible fallback.
5. CSS class/ID selectors — last resort; brittle if styles change.

This strategy was necessary because the AlphaPay web app does not consistently apply `data-testid` attributes, so text-based selectors and `name` attributes were used as primary fallbacks.

---

## Test Data Strategy

### Dynamic Generation (Signup)
Signup tests generate unique credentials at runtime using `Date.now()`:
```js
const ts = Date.now();
email: `cypress_${ts}@mailtest.com`
username: `CypressQA${ts}`
phone_number: `080${ts.toString().slice(-8)}`
```
This prevents `400 – A user with that email/username already exists` failures on repeat runs.

### Fixture Data (Login, Update, Logout)
Existing-account tests use `cypress/fixtures/test-users.json`. These credentials reference accounts that must exist in the environment before the tests run.

### Environment Variables
Sensitive data (real passwords, API keys) are read from `.env` and exposed to Cypress via `cypress.config.js` → `env`. Never committed to source control.

---

## Network Interception

Key flows use `cy.intercept()` to:
1. **Assert API contract** – confirm the request reaches the correct endpoint and the response matches expectations (status code, body).
2. **Speed up tests** – avoid waiting for full page renders when the API response is sufficient to assert success.
3. **Stub responses** – stub 500/401 responses to test error-handling UI without depending on the backend state.

Example:
```js
cy.intercept('POST', '**/auth/login').as('loginRequest');
cy.get('button').contains(/login/i).click();
cy.wait('@loginRequest').then((interception) => {
  expect(interception.response.statusCode).to.eq(200);
});
```

---

## CI/CD Integration

The project is structured for straightforward CI integration:

```yaml
# GitHub Actions example
- name: Install dependencies
  run: npm install

- name: Run Cypress tests
  run: npm run test

- name: Run Newman API tests
  run: npm run newman:run
```

Artefacts (screenshots, videos, HTML reports) should be uploaded as CI artefacts for review on failure.

---

## Known Limitations

1. **BUG-001 (Password Change 403):** The `TC-PWDCHANGE-05` test explicitly handles the known 403 bug and does not fail the suite. Once the API bug is fixed, the test assertion should be updated to strictly assert 200.

2. **Selector Fragility:** Without stable `data-testid` attributes on the AlphaPay web app, text-based selectors may break if button labels or headings change. Recommend adding `data-testid` attributes during a future sprint.

3. **Infinite Scroll Timing:** The `TC-TXSEARCH-08b` scroll test uses `cy.wait(2000)` as a timing backstop. This should be replaced with a `cy.intercept()` wait once the API endpoint for paginated transactions is known.

4. **Tab Key Navigation:** `cy.tab()` requires the `cypress-plugin-tab` package. If not installed, `TC-TXSEARCH-11d` will fail. Add to `devDependencies` if keyboard accessibility testing is required.

5. **2FA Verification Flow:** The `POST /auth/2fa/verify` endpoint (if it exists) is not yet covered — only generation is tested. TOTP code generation would require a third-party library (e.g. `otplib`) and is deferred.
