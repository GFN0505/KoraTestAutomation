# Bug Report – AlphaPay Web Application & API

**Project:** AlphaPay QA Engineer Technical Assessment  
**Tester:** Gods Favour Nwoko  
**Date:** 2026-05-14  
**Application Under Test:** http://alphapay.netlify.app  
**API Under Test:** https://qa-test-api.korapay.com  

---

## Bug Report Template

```
Bug ID     : BUG-###
Title      : Short, specific description
Module     : Auth / Wallet / Transfer / UI / API
Severity   : Critical / High / Medium / Low
Priority   : P1 / P2 / P3 / P4
Environment: Web – http://alphapay.netlify.app | API – https://qa-test-api.korapay.com
Browser    : Chrome 124 / Firefox 125 / Safari 17 (where applicable)
Preconditions : What must be true before the test
Steps to Reproduce:
  1.
  2.
  3.
Expected Result : What should happen
Actual Result   : What actually happens
Evidence        : [Screenshot / Video / Network Log placeholder]
Status     : Open / In Progress / Resolved / Won't Fix
```

---

## Reported Bugs

---

### BUG-001 – Password Change Endpoint Returns 403 Even with Valid Token

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-001 |
| **Title** | PATCH /auth/password returns 403 Forbidden for authenticated users |
| **Module** | API – Auth |
| **Severity** | High |
| **Priority** | P1 |
| **Environment** | API – `https://qa-test-api.korapay.com` |
| **Preconditions** | User is signed up and has a valid `access_token` from login. |
| **Steps to Reproduce** | 1. Log in successfully via `POST /auth/login` and copy the `access_token`. 2. Send a `PATCH` request to `/auth/password` with `Authorization: Bearer <access_token>`. 3. Body: `{ "password": "June1***", "new_password": "NewJune2***" }` |
| **Expected Result** | HTTP 200 OK with body `{ "success": true, "message": "Password Update Successful" }` |
| **Actual Result** | HTTP 403 Forbidden with `{ "status": false, "error": "not_authorized", "message": "Invalid credentials", "data": null }` |
| **Evidence** | `[screenshot: postman-password-change-403.png]` |
| **Status** | Open |

---

### BUG-002 – Generic Error Message Does Not Identify Which Duplicate Field Caused Conflict

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-002 |
| **Title** | Signup returns the same vague error for duplicate email, username, or phone |
| **Module** | API – Auth / Signup |
| **Severity** | Medium |
| **Priority** | P2 |
| **Environment** | API – `https://qa-test-api.korapay.com` |
| **Preconditions** | A user with email `test@gmail.com`, username `Test`, and phone `08024110355` already exists. |
| **Steps to Reproduce** | 1. Send `POST /auth/signup` with only the email duplicated. 2. Note the error message. 3. Repeat with only the username duplicated. 4. Note the error message. |
| **Expected Result** | Distinct messages for each case: _"A user with this email already exists"_, _"A user with this username already exists"_, _"A user with this phone number already exists"_ |
| **Actual Result** | All three cases return: _"A user with that phone number or email or username already exists"_ — making it impossible for the client to identify which field is the problem. |
| **Evidence** | `[postman-collection-runner-log.json]` |
| **Status** | Open |

---

### BUG-003 – Inconsistent Response Key: `success` vs `status`

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-003 |
| **Title** | API uses `success` key on success responses but `status` key on error responses |
| **Module** | API – All Endpoints |
| **Severity** | Low |
| **Priority** | P3 |
| **Environment** | API – `https://qa-test-api.korapay.com` |
| **Preconditions** | N/A |
| **Steps to Reproduce** | 1. Make a successful `POST /auth/signup` → response body has `"success": true`. 2. Make a failed `POST /auth/signup` (e.g. duplicate email) → response body has `"status": false`. |
| **Expected Result** | Consistent key naming across all responses. Either always use `"success"` (boolean) or always use `"status"` (boolean). |
| **Actual Result** | Success responses use `"success"`, error responses use `"status"`. This breaks generic error-handling code that checks one key. |
| **Evidence** | `[postman-test-results-inconsistency.png]` |
| **Status** | Open |

---

### BUG-004 – Signup Form Does Not Show Field-Level Validation Before Submit (Web UI)

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-004 |
| **Title** | No real-time field validation on the signup form |
| **Module** | Web UI – Signup |
| **Severity** | Medium |
| **Priority** | P2 |
| **Environment** | Web – http://alphapay.netlify.app, Chrome 124, macOS |
| **Browser** | Chrome 124 |
| **Preconditions** | User is on the signup/register page. |
| **Steps to Reproduce** | 1. Navigate to `/register`. 2. Enter an invalid email format (e.g. `notanemail`). 3. Move focus to the next field without submitting. |
| **Expected Result** | An inline validation message appears immediately (e.g. "Please enter a valid email address") when the user leaves the email field. |
| **Actual Result** | No validation feedback is shown. The error only appears after the full form is submitted. |
| **Evidence** | `[screenshot: no-inline-validation-signup.png]` |
| **Status** | Open |

---

### BUG-005 – Login Page Has No "Forgot Password" Link

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-005 |
| **Title** | No "Forgot Password" / password reset option on the login page |
| **Module** | Web UI – Login |
| **Severity** | Medium |
| **Priority** | P2 |
| **Environment** | Web – http://alphapay.netlify.app |
| **Browser** | Chrome 124 |
| **Preconditions** | User is on the login page. |
| **Steps to Reproduce** | 1. Navigate to `/login`. 2. Look for a "Forgot Password?" link or button. |
| **Expected Result** | A "Forgot Password?" link is visible and leads to a password reset flow. |
| **Actual Result** | No such link exists. Users who forget their password have no self-service recovery path. |
| **Evidence** | `[screenshot: login-page-no-forgot-password.png]` |
| **Status** | Open |

---

### BUG-006 – Password Field Does Not Have a "Show/Hide" Toggle

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-006 |
| **Title** | Password fields on signup and login have no visibility toggle |
| **Module** | Web UI – Auth |
| **Severity** | Low |
| **Priority** | P3 |
| **Environment** | Web – http://alphapay.netlify.app |
| **Browser** | Chrome 124 |
| **Preconditions** | User is on the signup or login page. |
| **Steps to Reproduce** | 1. Navigate to `/register` or `/login`. 2. Enter a password in the password field. 3. Look for an eye icon or "Show" button. |
| **Expected Result** | An eye icon toggles the password visibility between masked and visible text. |
| **Actual Result** | No toggle exists. Password is always hidden with no way for the user to verify what they typed. |
| **Evidence** | `[screenshot: no-password-toggle.png]` |
| **Status** | Open |

---

### BUG-007 – Wallet Page Shows Balance as 0 Without Indicating Whether Data Loaded

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-007 |
| **Title** | Wallet shows balance of 0 without distinguishing between "zero balance" and "data not loaded" |
| **Module** | Web UI – Wallet |
| **Severity** | Medium |
| **Priority** | P2 |
| **Environment** | Web – http://alphapay.netlify.app, API – `https://qa-test-api.korapay.com` |
| **Browser** | Chrome 124 |
| **Preconditions** | User is logged in and navigates to the wallet page. |
| **Steps to Reproduce** | 1. Log in. 2. Navigate to the wallet page. 3. Note the balance displayed immediately. |
| **Expected Result** | A loading state (spinner) is shown while the API call is in flight. Once loaded, the balance is shown. If balance is genuinely 0, display it clearly with a label. |
| **Actual Result** | A static "0" is shown immediately before the API response arrives, causing confusion about whether the user actually has no funds or whether data is still loading. |
| **Evidence** | `[network-waterfall-wallet-page.png]` |
| **Status** | Open |

---

### BUG-008 – 2FA QR Code Page Has No Instructions

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-008 |
| **Title** | 2FA setup page shows a QR code with no accompanying user instructions |
| **Module** | Web UI – 2FA |
| **Severity** | Low |
| **Priority** | P3 |
| **Environment** | Web – http://alphapay.netlify.app |
| **Browser** | Chrome 124 |
| **Preconditions** | User is logged in and navigates to 2FA setup. |
| **Steps to Reproduce** | 1. Log in. 2. Navigate to 2FA setup / security settings. 3. Observe the QR code page. |
| **Expected Result** | The page includes step-by-step instructions: "1. Open your authenticator app (e.g. Google Authenticator). 2. Scan this QR code. 3. Enter the 6-digit code below to confirm." |
| **Actual Result** | Only a QR code image is shown with no instructions or next steps. Users unfamiliar with 2FA may not know what to do. |
| **Evidence** | `[screenshot: 2fa-no-instructions.png]` |
| **Status** | Open |

---

### BUG-009 – Mobile PIN Accepts Non-Numeric Characters Without Client Validation

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-009 |
| **Title** | Mobile PIN field on the web app allows typing letters before form submission |
| **Module** | Web UI – PIN Setup |
| **Severity** | Medium |
| **Priority** | P2 |
| **Environment** | Web – http://alphapay.netlify.app |
| **Browser** | Chrome 124 |
| **Preconditions** | User is on the mobile PIN setup page. |
| **Steps to Reproduce** | 1. Navigate to the mobile PIN setup page. 2. Type `abcd` in the PIN field. 3. Observe whether client-side validation blocks the input. |
| **Expected Result** | The PIN field should only accept numeric digits (0–9), either by using `type="number"` or client-side input masking. |
| **Actual Result** | Letters can be typed into the field. The error is only surfaced after submission via the API (422 response). |
| **Evidence** | `[screenshot: pin-field-accepts-letters.png]` |
| **Status** | Open |

---

### BUG-010 – Transaction History Page Has No Empty State Illustration

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-010 |
| **Title** | Searching for a non-existent transaction shows a blank area with no helpful message |
| **Module** | Web UI – Transaction History |
| **Severity** | Low |
| **Priority** | P4 |
| **Environment** | Web – http://alphapay.netlify.app |
| **Browser** | Chrome 124 |
| **Preconditions** | Merchant is on the Transaction History page. |
| **Steps to Reproduce** | 1. Search with a reference that does not exist (e.g. `FAKEREFERENCE`). 2. Observe the results area. |
| **Expected Result** | An empty state message such as "No transactions found for your search. Try adjusting your filters." with a suitable illustration. |
| **Actual Result** | The table body is empty with no message, leaving users unsure whether the search ran or not. |
| **Evidence** | `[screenshot: empty-state-no-message.png]` |
| **Status** | Open |

---

### BUG-011 – Search Does Not Show Count of Matched Results

| Field | Detail |
|-------|--------|
| **Bug ID** | BUG-011 |
| **Title** | No result count shown after performing a transaction search |
| **Module** | Web UI – Transaction History |
| **Severity** | Low |
| **Priority** | P4 |
| **Environment** | Web – http://alphapay.netlify.app |
| **Browser** | Chrome 124 |
| **Preconditions** | Merchant has performed a search that returns results. |
| **Steps to Reproduce** | 1. Search by Status: Successful. 2. Observe area above or below the results table. |
| **Expected Result** | A label such as "Showing 10 of 47 results" is shown. |
| **Actual Result** | No count is displayed. Users cannot tell how many total results matched their search. |
| **Evidence** | `[screenshot: no-result-count.png]` |
| **Status** | Open |

---

## Summary

| Bug ID | Title | Module | Severity | Status |
|--------|-------|--------|----------|--------|
| BUG-001 | Password change returns 403 with valid token | API | High | Open |
| BUG-002 | Generic duplicate-field error message | API | Medium | Open |
| BUG-003 | Inconsistent `success` vs `status` response key | API | Low | Open |
| BUG-004 | No inline field validation on signup form | Web UI | Medium | Open |
| BUG-005 | No "Forgot Password" link on login page | Web UI | Medium | Open |
| BUG-006 | No password visibility toggle | Web UI | Low | Open |
| BUG-007 | Wallet balance shows 0 without loading state | Web UI | Medium | Open |
| BUG-008 | 2FA page has no user instructions | Web UI | Low | Open |
| BUG-009 | Mobile PIN field accepts non-numeric input | Web UI | Medium | Open |
| BUG-010 | Empty state has no helpful message | Web UI | Low | Open |
| BUG-011 | No result count after transaction search | Web UI | Low | Open |

---

## Nice to Have Improvements

The following are not bugs but practical enhancements that would improve user experience significantly.

### UX Enhancements

1. **Export Transaction Results** – Add a button to download the current search results as CSV or PDF. This is standard for merchant dashboards and enables reporting workflows.

2. **Save Frequently Used Filters** – Allow merchants to save a set of search filters as a named preset (e.g. "Weekly NGN Successful"). One click applies all saved criteria.

3. **Quick Date Presets** – Add shortcut buttons for common date ranges: "Today", "Last 7 Days", "Last 30 Days", "This Month", "Last Month". This significantly reduces friction for repeated reporting.

4. **Clear All Filters Button** – A single "Clear All" or "Reset" button that empties all search fields and reloads the default 10 results. Currently, fields must be cleared individually.

5. **Search Result Count** – Display "Showing X of Y results" above the table so merchants always know the scope of their filtered view.

6. **Loading / Skeleton State** – Show a skeleton placeholder or spinner while search results are being fetched, especially useful on slower connections. Currently, a blank area appears briefly before results load.

7. **Improved Empty State** – Show a friendly illustration and actionable message when no results match the search criteria (e.g. "No transactions match your search. Try adjusting your filters or expanding the date range.").

8. **Better Form Validation Messages** – Replace generic API error messages with field-specific, human-readable messages directly beside the offending input (e.g. under the email field: "Please enter a valid email address like name@example.com").

9. **Column Sorting on Transaction Table** – Allow merchants to click table column headers (Date, Amount, Status) to sort results ascending or descending.

10. **Bulk Actions on Transactions** – Allow merchants to select multiple transactions and perform batch actions such as export or flag for review.

11. **Transaction Search History** – Show the last 5 searches the merchant performed, making it easy to re-run a recent query.

12. **Inline Status Colour Coding** – Use distinct colour badges for Successful (green), Failed (red), and Pending (amber) statuses in the transaction table for at-a-glance scanning.

13. **Keyboard Shortcut for Search** – Allow pressing `Enter` anywhere in the search form to trigger the search, rather than requiring a mouse click on the Search button.

14. **Two-Factor Authentication (2FA) Improvement** – Add step-by-step instructions on the 2FA setup page (see BUG-008) and a manual code entry option as a fallback when QR scanning is not possible.

15. **Accessibility (a11y) Improvements** – Ensure all form inputs have associated `<label>` elements, colour contrast meets WCAG AA, and focus states are clearly visible for keyboard users.
