# API Test Summary – QA Engineer Assessment

**Collection:** QAEngineerAssessment – Enhanced  
**Base URL:** `https://qa-test-api.korapay.com`  
**Last Updated:** 2026-05-14  
**Author:** Gods Favour Nwoko  

---

> ## Important Note — API Availability (502 Bad Gateway)
>
> During execution of this collection, **all endpoints return HTTP 502 Bad Gateway**.
>
> ### Root Cause Investigation
>
> The following steps were taken to determine whether the 502 was caused by our requests or by the server:
>
> | Check | Result |
> |-------|--------|
> | DNS resolution | Resolved correctly to Cloudflare IP `104.18.25.83` |
> | TLS/HTTPS handshake | Completed successfully (HTTP/2) |
> | Request format (method, headers, body) | Matches the original Postman collection exactly |
> | Multiple endpoints tested (signup, login, user) | All return 502 |
> | Cloudflare error message | `error code: 502` — origin server unreachable |
>
> **Conclusion:** The 502 is a **server-side infrastructure issue**. Cloudflare is reachable but the origin server behind it (the Node.js/Express application at `qa-test-api.korapay.com`) is down or has been decommissioned. This assessment API was active in April 2021 and appears to no longer be maintained. **This is not a fault of the test scripts or request format.**
>
> ### What This Means for the Collection
>
> The test scripts are correctly written against the API contract defined by the original Postman collection and its saved example responses. When the API is restored or a live environment is provided, the collection can be run as-is. All assertions are based on the documented expected responses.

---

## Separation of Concerns

This project contains **two independent testing layers**. They are completely separate and do not depend on each other:

| Layer | Tool | Target | Purpose |
|-------|------|--------|---------|
| **API Tests** | Postman / Newman | `https://qa-test-api.korapay.com` | Validate REST API contracts: status codes, response schemas, error messages, token handling |
| **UI Tests** | Cypress | `http://alphapay.netlify.app` | Validate web application flows: user journeys, form behaviour, navigation, visual feedback |

The **manual test cases** and **bug reports** in this project cover the **web application only**. API findings are documented here in this summary.

---

## Endpoints Covered

| # | Method | Endpoint | Auth Required | Test Cases |
|---|--------|----------|---------------|------------|
| 1 | POST | `/auth/signup` | No | 11 |
| 2 | POST | `/auth/login` | No | 6 |
| 3 | GET | `/auth/2fa/generate` | Yes (Bearer) | 3 |
| 4 | POST | `/auth/mobile/pin` | Yes (Bearer) | 4 |
| 5 | GET | `/auth/user` | Yes (Bearer) | 2 |
| 6 | PATCH | `/auth/update` | Yes (Bearer) | 1 |
| 7 | PATCH | `/auth/password` | Yes (Bearer) | 1 |
| 8 | GET | `/api/v1/wallet/get` | Yes (Bearer) | 2 |
| 9 | GET | `/api/v1/transfer/account` | Yes (Bearer) | 2 |
| 10 | GET | `/api/v1/transfer/account/contacts` | Yes (Bearer) | 2 |

**Total test assertions written: 80+**

---

## Token Management Strategy

After a successful **Sign Up** or **Login**, the test script automatically saves the tokens to environment variables:

```js
pm.environment.set('access_token', res.data.access_token);
pm.environment.set('refresh_token', res.data.refresh_token);
```

All protected endpoints then use `{{access_token}}` via Bearer authentication. No manual copy-paste is needed between requests.

The Sign Up pre-request script generates a unique email, username, and phone at runtime using `Date.now()` to prevent duplicate-user failures across runs:

```js
const ts = Date.now();
pm.environment.set('dynamic_email', `qatest_${ts}@mailtest.com`);
pm.environment.set('dynamic_username', `QAUser${ts}`);
pm.environment.set('dynamic_phone', `080${ts.toString().slice(-8)}`);
```

---

## Test Cases per Endpoint

### POST /auth/signup

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Valid full payload | Positive | 200 |
| Invalid email format | Negative | 422 |
| Empty email | Negative | 422 |
| Duplicate email | Negative | 400 |
| Duplicate username | Negative | 400 |
| Empty username | Negative | 422 |
| Empty phone number | Negative | 422 |
| Duplicate phone number | Negative | 400 |
| Invalid phone number format | Negative | 422 |
| Password shorter than 8 characters | Boundary/Negative | 422 |
| Empty password | Negative | 422 |

### POST /auth/login

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Valid email and password | Positive | 200 |
| Non-existent email | Negative | 404 |
| Malformed email format | Negative | 422 |
| Empty email | Negative | 422 |
| Empty password | Negative | 422 |
| Correct email, wrong password | Negative | 404 |

### GET /auth/2fa/generate

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Authenticated request | Positive | 200 |
| No Authorization header | Security | 401/403 |
| Invalid/expired token | Security | 401/403 |

### POST /auth/mobile/pin

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Exactly 4-digit PIN | Positive | 200 |
| PIN fewer than 4 digits | Boundary/Negative | 422 |
| PIN more than 4 digits | Boundary/Negative | 422 |
| Empty PIN | Negative | 422 |

### GET /auth/user

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Valid Bearer token | Positive | 200 |
| No token | Security | 401/403 |

### PATCH /auth/update

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Update username and full_name | Positive | 200 |

### GET /api/v1/wallet/get

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Authenticated request | Positive | 200 |
| No token | Security | 401/403 |

### GET /api/v1/transfer/account

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Existing phone number | Positive | 200 |
| Non-existent phone number | Negative | 404 |

### GET /api/v1/transfer/account/contacts

| Test Case | Scenario Type | Expected Status |
|-----------|---------------|-----------------|
| Multiple valid phone numbers | Positive | 200 |
| No token | Security | 401/403 |

---

## Common Assertions on Every Request

1. Response time is under 3000 ms (global test script on the collection)
2. `Content-Type` header is `application/json`
3. Response body is valid, parseable JSON
4. Status code matches the expected value for the scenario
5. `success` / `error` flags are the correct data type
6. All required fields exist in the `data` object
7. Sensitive fields (password, raw PIN) are never echoed back in the response

---

## API Observations (from Saved Example Responses)

These observations are based on the saved example responses in the original collection, since the live API is currently returning 502.

### OBS-API-01 – Inconsistent Response Key Between Success and Error Responses
- **Endpoint:** All endpoints
- **Observation:** Successful responses use `"success": true` as the top-level key. Error responses use `"status": false`. This naming inconsistency means a client cannot check a single consistent key to determine success or failure.
- **Recommendation:** Standardise on one key (e.g. `"success"`) across all response types.

### OBS-API-02 – Generic Conflict Message Does Not Identify the Duplicate Field
- **Endpoint:** `POST /auth/signup`
- **Observation:** When email, username, or phone number is already registered, all three cases return the same message: _"A user with that phone number or email or username already exists"_. The client cannot determine which field conflicts.
- **Recommendation:** Return a field-specific message such as _"A user with this email already exists"_.

### OBS-API-03 – Password Change Behaviour (from Saved Example Response)
- **Endpoint:** `PATCH /auth/password`
- **Observation:** The original collection's saved example response shows a 403 Forbidden even when authentication was completed. The success example shows 200 OK with `"Password Update Successful"`. The 403 case may indicate a token scope or middleware issue in the original API.

---

## How to Run

### In Postman
1. Import `QAEngineerAssessment.postman_collection.json`
2. Import `QAEngineerAssessment.postman_environment.json`
3. Select **QAEngineerAssessment – Environment** from the environment dropdown
4. Open Collection Runner → Run (Iterations: 1, Delay: 200 ms)

### Via Newman CLI
```bash
npm install -g newman newman-reporter-htmlextra

newman run postman/QAEngineerAssessment.postman_collection.json \
  -e postman/QAEngineerAssessment.postman_environment.json \
  --reporters cli,htmlextra \
  --reporter-htmlextra-export reports/api-test-report.html
```

### Recommended Run Order
1. Authentication → Signup (valid) — populates `access_token`
2. Authentication → Login (valid) — refreshes `access_token`
3. Authentication → 2FA
4. Authentication → Mobile PIN
5. Authentication → User Profile
6. Wallet
7. Transfer
