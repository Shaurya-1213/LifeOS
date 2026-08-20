# Sprint 47 — Authentication & Onboarding Journey Audit

## 1. Journey Architecture

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant App as Frontend (AuthStack/Onboarding)
    participant Auth as Auth Controller
    participant WS as Workspace Controller
    participant CC as Command Center

    User->>App: Register (Email, Name, Password)
    App->>Auth: POST /auth/register
    Auth-->>App: 201 Created (JWT Token + User Profile)
    App->>WS: GET /workspaces
    WS-->>App: 200 OK (Default Personal Workspace Assigned)
    App->>Auth: GET /auth/me
    Auth-->>App: 200 OK (Validated Identity & Permissions)
    App->>CC: Navigate to MainTabs / Home
```

---

## 2. Test Verification Matrix (`ONBOARD-01` to `ONBOARD-06`)

| Test ID | Scenario | Tested Route | Invariant Verified | Status |
| :--- | :--- | :--- | :--- | :--- |
| **ONBOARD-01** | User Registration | `POST /auth/register` | Establishes authenticated session and issues JWT token | **PASS** |
| **ONBOARD-02** | Default Workspace Provisioning | `GET /workspaces` | Automatically provisions default personal workspace with `OWNER` role | **PASS** |
| **ONBOARD-03** | Session Validation | `GET /auth/me` | Validates session token and restores user identity profile | **PASS** |
| **ONBOARD-04** | Invalid Credentials | `POST /auth/login` | Returns 401 Unauthorized without leaking internal stack details | **PASS** |
| **ONBOARD-05** | Corrupted / Tampered JWT | `GET /auth/me` | Rejects invalid bearer header with 401 Unauthorized | **PASS** |
| **ONBOARD-06** | User Logout | `POST /auth/logout` | Terminates active session and cleans client storage token | **PASS** |

---

## 3. Storage & StorageAdapter Integration
- The frontend `StorageAdapter` (`core/storage/StorageAdapter.ts`) stores `lifeos_access_token` and `lifeos_active_workspace_id`.
- On 401 response from any protected API, `apiClient` interceptor automatically clears cached credentials and notifies `authErrorListeners` to return the user cleanly to the login screen without application crash.
