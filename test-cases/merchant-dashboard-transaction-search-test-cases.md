# Manual Test Cases – Merchant Dashboard Transaction Search

**User Story:**  
_"As a user of the Merchant Dashboard, I want to be able to search for all my transactions."_

**Author:** Gods Favour Nwoko  
**Date:** 2026-05-14  
**Version:** 1.0  

---

## Acceptance Criteria

1. Merchant can log in to the Merchant Dashboard.
2. Merchant can locate the search panel on the Transaction History page.
3. Merchant can search using: Transaction Reference, Transaction Status, Amount, Currency, Date From, Date To.
4. Search is triggered only after clicking the Search button.
5. Page displays 10 results by default.
6. More results load when the user scrolls to the end of the page until all results are displayed.
7. User can view transaction details.
8. When user goes back, the search result is maintained.
9. Date To cannot be less than Date From.

---

## Test Case Format

| Field | Description |
|-------|-------------|
| **TC ID** | Unique test case identifier |
| **Test Scenario** | High-level description of what is being tested |
| **Precondition** | State required before the test begins |
| **Test Steps** | Step-by-step actions |
| **Test Data** | Input values used |
| **Expected Result** | What should happen |
| **Priority** | High / Medium / Low |
| **Type** | Positive / Negative / Boundary / UI / Regression |

---

## Test Cases

---

### TC-001 – Successful Login to Merchant Dashboard

| Field | Detail |
|-------|--------|
| **Test Scenario** | Merchant can log in successfully |
| **Precondition** | Merchant has a valid registered account |
| **Test Steps** | 1. Navigate to the Merchant Dashboard login page. 2. Enter valid email. 3. Enter valid password. 4. Click Login. |
| **Test Data** | Email: `polo@gmail.com`, Password: `Polo1***` |
| **Expected Result** | Merchant is redirected to the dashboard home page. No error messages shown. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-002 – Transaction History Page Accessible After Login

| Field | Detail |
|-------|--------|
| **Test Scenario** | Merchant can navigate to the Transaction History page |
| **Precondition** | Merchant is logged in |
| **Test Steps** | 1. From the dashboard, click "Transactions" or navigate to `/transactions`. |
| **Test Data** | N/A |
| **Expected Result** | Transaction History page loads. A list of transactions and a search panel are visible. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-003 – Default Display of 10 Transactions

| Field | Detail |
|-------|--------|
| **Test Scenario** | Page shows exactly 10 transaction records by default |
| **Precondition** | Merchant is on the Transaction History page and has more than 10 transactions |
| **Test Steps** | 1. Navigate to Transaction History. 2. Do not apply any filter. 3. Count transaction rows. |
| **Test Data** | N/A |
| **Expected Result** | Exactly 10 transaction rows are displayed. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-004 – Search Panel is Visible

| Field | Detail |
|-------|--------|
| **Test Scenario** | All search fields are visible on the Transaction History page |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Navigate to Transaction History. 2. Inspect the search panel. |
| **Test Data** | N/A |
| **Expected Result** | The following fields are visible: Transaction Reference, Status, Amount, Currency, Date From, Date To. A Search button is also visible. |
| **Priority** | High |
| **Type** | UI |

---

### TC-005 – Search Is Not Auto-Triggered on Typing

| Field | Detail |
|-------|--------|
| **Test Scenario** | Typing in a search field does not trigger a search until the Search button is clicked |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Type a reference number in the Reference field. 2. Observe the results without clicking Search. |
| **Test Data** | Reference: `TXN-001` |
| **Expected Result** | Transaction list does not change. No API call is made. Search is not triggered. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-006 – Search by Valid Transaction Reference

| Field | Detail |
|-------|--------|
| **Test Scenario** | Searching with an exact transaction reference returns the correct result |
| **Precondition** | A transaction with reference `TXN-2024-00123` exists |
| **Test Steps** | 1. Enter `TXN-2024-00123` in the Reference field. 2. Click Search. |
| **Test Data** | Reference: `TXN-2024-00123` |
| **Expected Result** | One transaction matching the reference is displayed with correct details. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-007 – Search by Non-Existent Reference

| Field | Detail |
|-------|--------|
| **Test Scenario** | Searching with a reference that does not exist shows an empty state |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Enter `FAKEREFERENCE-99999` in the Reference field. 2. Click Search. |
| **Test Data** | Reference: `FAKEREFERENCE-99999` |
| **Expected Result** | An empty state message such as "No transactions found" is displayed. |
| **Priority** | High |
| **Type** | Negative |

---

### TC-008 – Search by Status: Successful

| Field | Detail |
|-------|--------|
| **Test Scenario** | Filtering by "Successful" status returns only successful transactions |
| **Precondition** | Merchant has at least one successful transaction |
| **Test Steps** | 1. Select "Successful" from the Status dropdown. 2. Click Search. |
| **Test Data** | Status: Successful |
| **Expected Result** | All displayed transactions show "Successful" as their status. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-009 – Search by Status: Failed

| Field | Detail |
|-------|--------|
| **Test Scenario** | Filtering by "Failed" status returns only failed transactions |
| **Precondition** | Merchant has at least one failed transaction |
| **Test Steps** | 1. Select "Failed" from the Status dropdown. 2. Click Search. |
| **Test Data** | Status: Failed |
| **Expected Result** | All displayed transactions show "Failed" as their status. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-010 – Search by Status: Pending

| Field | Detail |
|-------|--------|
| **Test Scenario** | Filtering by "Pending" returns only pending transactions |
| **Precondition** | Merchant has at least one pending transaction |
| **Test Steps** | 1. Select "Pending" from Status. 2. Click Search. |
| **Test Data** | Status: Pending |
| **Expected Result** | All displayed transactions show "Pending" status. |
| **Priority** | Medium |
| **Type** | Positive |

---

### TC-011 – Search by Amount: Exact Match

| Field | Detail |
|-------|--------|
| **Test Scenario** | Searching by a specific amount filters correctly |
| **Precondition** | Merchant has a transaction for ₦5,000 |
| **Test Steps** | 1. Enter `5000` in the Amount field. 2. Click Search. |
| **Test Data** | Amount: 5000 |
| **Expected Result** | Transactions with amount ₦5,000 are shown. |
| **Priority** | Medium |
| **Type** | Positive |

---

### TC-012 – Amount Field Rejects Alphabetic Input

| Field | Detail |
|-------|--------|
| **Test Scenario** | Entering letters in the Amount field shows an error |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Enter `abc` in the Amount field. 2. Click Search. |
| **Test Data** | Amount: abc |
| **Expected Result** | Validation error message: "Please enter a valid amount" or the field does not accept letters. |
| **Priority** | Medium |
| **Type** | Negative |

---

### TC-013 – Amount Field Rejects Negative Values

| Field | Detail |
|-------|--------|
| **Test Scenario** | Entering a negative amount triggers a validation error |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Enter `-500` in the Amount field. 2. Click Search. |
| **Test Data** | Amount: -500 |
| **Expected Result** | Error message displayed: "Amount must be a positive number." |
| **Priority** | Medium |
| **Type** | Negative |

---

### TC-014 – Amount of Zero Returns Appropriate Result

| Field | Detail |
|-------|--------|
| **Test Scenario** | Searching for amount = 0 is handled |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Enter `0` in the Amount field. 2. Click Search. |
| **Test Data** | Amount: 0 |
| **Expected Result** | Either transactions with zero amount are shown, or a validation message indicates zero is not allowed. |
| **Priority** | Low |
| **Type** | Boundary |

---

### TC-015 – Search by Currency: NGN

| Field | Detail |
|-------|--------|
| **Test Scenario** | Selecting NGN as currency filters results to NGN transactions |
| **Precondition** | Merchant has NGN transactions |
| **Test Steps** | 1. Select `NGN` from the Currency dropdown. 2. Click Search. |
| **Test Data** | Currency: NGN |
| **Expected Result** | All displayed transactions are in NGN. |
| **Priority** | Medium |
| **Type** | Positive |

---

### TC-016 – Valid Date Range Search

| Field | Detail |
|-------|--------|
| **Test Scenario** | Searching within a valid date range returns transactions in that range |
| **Precondition** | Transactions exist between 2024-01-01 and 2024-12-31 |
| **Test Steps** | 1. Set Date From: `2024-01-01`. 2. Set Date To: `2024-12-31`. 3. Click Search. |
| **Test Data** | Date From: 2024-01-01, Date To: 2024-12-31 |
| **Expected Result** | All displayed transactions have a date between Jan 1 and Dec 31, 2024. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-017 – Date To Cannot Be Earlier Than Date From

| Field | Detail |
|-------|--------|
| **Test Scenario** | Entering a Date To earlier than Date From shows a validation error |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Set Date From: `2024-12-31`. 2. Set Date To: `2024-01-01`. 3. Click Search. |
| **Test Data** | Date From: 2024-12-31, Date To: 2024-01-01 |
| **Expected Result** | Validation error: "End date cannot be earlier than start date." Search is not executed. |
| **Priority** | High |
| **Type** | Negative |

---

### TC-018 – Same Day Date Range (Boundary)

| Field | Detail |
|-------|--------|
| **Test Scenario** | Date From equals Date To returns transactions for that single day |
| **Precondition** | Merchant has at least one transaction on 2024-06-15 |
| **Test Steps** | 1. Set Date From: `2024-06-15`. 2. Set Date To: `2024-06-15`. 3. Click Search. |
| **Test Data** | Date From: 2024-06-15, Date To: 2024-06-15 |
| **Expected Result** | Only transactions from June 15, 2024 are shown. |
| **Priority** | Medium |
| **Type** | Boundary |

---

### TC-019 – Future Date Range Returns No Results

| Field | Detail |
|-------|--------|
| **Test Scenario** | Searching a future date range shows empty state |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Set Date From: `2099-01-01`. 2. Set Date To: `2099-12-31`. 3. Click Search. |
| **Test Data** | Date From: 2099-01-01, Date To: 2099-12-31 |
| **Expected Result** | Empty state message shown. No transactions returned. No server error. |
| **Priority** | Medium |
| **Type** | Negative |

---

### TC-020 – Search with Only Date From Set

| Field | Detail |
|-------|--------|
| **Test Scenario** | Searching with only Date From filters from that date to present |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Set Date From: `2024-01-01`. 2. Leave Date To empty. 3. Click Search. |
| **Test Data** | Date From: 2024-01-01 |
| **Expected Result** | Transactions on or after 2024-01-01 are returned. |
| **Priority** | Medium |
| **Type** | Positive |

---

### TC-021 – Combined Filter: Status + Date Range

| Field | Detail |
|-------|--------|
| **Test Scenario** | Combining Status and Date Range returns filtered results |
| **Precondition** | Merchant has successful transactions in 2024 |
| **Test Steps** | 1. Select Status: `Successful`. 2. Set Date From: `2024-01-01`. 3. Set Date To: `2024-12-31`. 4. Click Search. |
| **Test Data** | Status: Successful, Date From: 2024-01-01, Date To: 2024-12-31 |
| **Expected Result** | Only successful transactions dated in 2024 are displayed. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-022 – Combined Filter: Amount + Currency + Status

| Field | Detail |
|-------|--------|
| **Test Scenario** | Three filters combined return narrowed results |
| **Precondition** | Merchant has NGN transactions of ₦10,000 that are successful |
| **Test Steps** | 1. Enter Amount: `10000`. 2. Select Currency: `NGN`. 3. Select Status: `Successful`. 4. Click Search. |
| **Test Data** | Amount: 10000, Currency: NGN, Status: Successful |
| **Expected Result** | Only NGN successful transactions of ₦10,000 are shown. |
| **Priority** | Medium |
| **Type** | Positive |

---

### TC-023 – All Search Fields Filled Simultaneously

| Field | Detail |
|-------|--------|
| **Test Scenario** | All 6 search fields filled at once returns correct filtered result |
| **Precondition** | A known transaction exists matching all criteria |
| **Test Steps** | 1. Fill all 6 fields with valid data. 2. Click Search. |
| **Test Data** | Reference: TXN-001, Status: Successful, Amount: 5000, Currency: NGN, Date From: 2024-01-01, Date To: 2024-12-31 |
| **Expected Result** | One matching transaction is returned (or empty state if none match all criteria). |
| **Priority** | High |
| **Type** | Positive |

---

### TC-024 – Infinite Scroll Loads More Results

| Field | Detail |
|-------|--------|
| **Test Scenario** | Scrolling to the bottom of the results loads additional transactions |
| **Precondition** | Merchant has more than 10 transactions |
| **Test Steps** | 1. Navigate to Transaction History (10 results shown). 2. Scroll to the bottom of the page. 3. Wait for new results to load. |
| **Test Data** | N/A |
| **Expected Result** | Additional transactions are loaded (total visible count increases beyond 10). A loading indicator is briefly shown. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-025 – All Results Loaded – End Message Shown

| Field | Detail |
|-------|--------|
| **Test Scenario** | When all transactions are loaded, an end-of-list indicator is shown |
| **Precondition** | Merchant has 25 total transactions (finite data set) |
| **Test Steps** | 1. Scroll to load all results until no more load. |
| **Test Data** | N/A |
| **Expected Result** | A message like "All results loaded" or end-of-list indicator is shown after the last record. |
| **Priority** | Medium |
| **Type** | Positive |

---

### TC-026 – Transaction Detail View

| Field | Detail |
|-------|--------|
| **Test Scenario** | Clicking a transaction row opens its detail view |
| **Precondition** | At least one transaction is visible on the list |
| **Test Steps** | 1. Click the first transaction row. |
| **Test Data** | N/A |
| **Expected Result** | A detail view is opened showing: Reference, Amount, Status, Date, Currency, and any other relevant fields. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-027 – Back Navigation Preserves Search State

| Field | Detail |
|-------|--------|
| **Test Scenario** | Navigating back from detail view retains the previous search results and filters |
| **Precondition** | Merchant has applied filters and opened a transaction detail |
| **Test Steps** | 1. Search with Reference = `TXN-001`. 2. Click the returned transaction to open detail. 3. Click the browser Back button. |
| **Test Data** | Reference: TXN-001 |
| **Expected Result** | The transaction list is shown with the previous search results and the Reference field still containing `TXN-001`. |
| **Priority** | High |
| **Type** | Positive |

---

### TC-028 – Empty Search Returns Default 10 Transactions

| Field | Detail |
|-------|--------|
| **Test Scenario** | Clicking Search with no filters applied returns the default list |
| **Precondition** | All search fields are empty |
| **Test Steps** | 1. Click Search without entering any value. |
| **Test Data** | All fields empty |
| **Expected Result** | 10 most recent transactions are displayed. |
| **Priority** | Medium |
| **Type** | Positive |

---

### TC-029 – Very Long Reference String

| Field | Detail |
|-------|--------|
| **Test Scenario** | Extremely long reference string is handled gracefully |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Paste 500 characters into the Reference field. 2. Click Search. |
| **Test Data** | Reference: `AAAAAA...` (500 chars) |
| **Expected Result** | Either a character limit is enforced (with a clear message), or the search returns empty state. The page does not crash. |
| **Priority** | Low |
| **Type** | Boundary |

---

### TC-030 – XSS Injection Attempt in Search Field

| Field | Detail |
|-------|--------|
| **Test Scenario** | Malicious script input in Reference field is rejected safely |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Enter `<script>alert('xss')</script>` in the Reference field. 2. Click Search. |
| **Test Data** | Reference: `<script>alert('xss')</script>` |
| **Expected Result** | The script is not executed. Input is either sanitised or rejected. No alert box appears. |
| **Priority** | High |
| **Type** | Negative |

---

### TC-031 – SQL Injection Attempt in Reference Field

| Field | Detail |
|-------|--------|
| **Test Scenario** | SQL injection string in Reference field is handled safely |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Enter `' OR 1=1; DROP TABLE transactions;--` in the Reference field. 2. Click Search. |
| **Test Data** | Reference: `' OR 1=1; DROP TABLE transactions;--` |
| **Expected Result** | Empty results are shown. No server error (500). No data is exposed. |
| **Priority** | High |
| **Type** | Negative |

---

### TC-032 – Mobile Responsiveness of Search Panel

| Field | Detail |
|-------|--------|
| **Test Scenario** | Transaction search panel is usable on a mobile viewport |
| **Precondition** | Dashboard is opened on a mobile device or responsive viewport (375×812) |
| **Test Steps** | 1. Resize browser to 375×812. 2. Navigate to Transaction History. 3. Verify all search fields and Search button are accessible. |
| **Test Data** | Viewport: 375×812 |
| **Expected Result** | All search fields are visible and usable. No horizontal overflow. Search button is tappable. |
| **Priority** | Medium |
| **Type** | UI |

---

### TC-033 – Tablet Responsiveness of Search Panel

| Field | Detail |
|-------|--------|
| **Test Scenario** | Transaction search panel is usable on a tablet viewport |
| **Precondition** | Dashboard is opened at a tablet viewport (768×1024) |
| **Test Steps** | 1. Resize browser to 768×1024. 2. Navigate to Transaction History. 3. Verify search panel layout. |
| **Test Data** | Viewport: 768×1024 |
| **Expected Result** | Search panel is correctly laid out. All fields are visible. No overlapping elements. |
| **Priority** | Medium |
| **Type** | UI |

---

### TC-034 – Search Fields are Keyboard Accessible

| Field | Detail |
|-------|--------|
| **Test Scenario** | User can navigate between all search fields using Tab key |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Click into the first field. 2. Press Tab repeatedly. 3. Verify focus moves to each field in logical order. 4. Tab to Search button and press Enter. |
| **Test Data** | N/A |
| **Expected Result** | All fields receive focus in order. Pressing Enter on the Search button triggers the search. |
| **Priority** | Medium |
| **Type** | UI |

---

### TC-035 – Session Timeout Redirects to Login

| Field | Detail |
|-------|--------|
| **Test Scenario** | Session expiry while on Transaction History redirects to login |
| **Precondition** | Merchant is logged in and on Transaction History. Auth token expires or is invalidated. |
| **Test Steps** | 1. Invalidate the auth token (e.g., wait for expiry or manually clear). 2. Attempt to perform a search. |
| **Test Data** | Expired token |
| **Expected Result** | User is redirected to the login page with a message like "Session expired. Please log in again." |
| **Priority** | High |
| **Type** | Negative |

---

### TC-036 – Unauthenticated Access to Transaction History

| Field | Detail |
|-------|--------|
| **Test Scenario** | Accessing Transaction History without logging in redirects to login |
| **Precondition** | User is not logged in |
| **Test Steps** | 1. Navigate directly to `/transactions` without logging in. |
| **Test Data** | N/A |
| **Expected Result** | User is redirected to the login page. |
| **Priority** | High |
| **Type** | Negative |

---

### TC-037 – Loading Indicator Shown During Search

| Field | Detail |
|-------|--------|
| **Test Scenario** | A loading spinner or skeleton is shown while search results are being fetched |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Click Search. 2. Observe the UI immediately after clicking. |
| **Test Data** | N/A |
| **Expected Result** | A loading indicator (spinner, shimmer, or "Loading..." text) is visible briefly while data is fetched, then disappears when results appear. |
| **Priority** | Medium |
| **Type** | UI |

---

### TC-038 – Search Results Show Total Count

| Field | Detail |
|-------|--------|
| **Test Scenario** | A count of total matching results is displayed |
| **Precondition** | A search has been performed |
| **Test Steps** | 1. Apply a search filter. 2. Observe the results area for a count indicator. |
| **Test Data** | N/A |
| **Expected Result** | A message like "Showing 10 of 45 results" is visible. |
| **Priority** | Low |
| **Type** | UI |

---

### TC-039 – Currency Filter Shows Correct Options

| Field | Detail |
|-------|--------|
| **Test Scenario** | Currency dropdown contains all expected currency options |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Click the Currency dropdown. 2. Observe the list of options. |
| **Test Data** | N/A |
| **Expected Result** | At minimum: NGN, USD, GHS, KES (or the currencies supported by the platform). |
| **Priority** | Low |
| **Type** | UI |

---

### TC-040 – Decimal Amount Search (Boundary)

| Field | Detail |
|-------|--------|
| **Test Scenario** | Decimal amount input is accepted or handled with a clear message |
| **Precondition** | Merchant is on the Transaction History page |
| **Test Steps** | 1. Enter `5000.50` in the Amount field. 2. Click Search. |
| **Test Data** | Amount: 5000.50 |
| **Expected Result** | Either matching transactions are returned, or a validation message clarifies whether decimals are supported. No crash. |
| **Priority** | Low |
| **Type** | Boundary |

---

## Summary

| Category | Count |
|----------|-------|
| Positive | 18 |
| Negative | 11 |
| Boundary | 5 |
| UI / Accessibility | 6 |
| **Total** | **40** |
