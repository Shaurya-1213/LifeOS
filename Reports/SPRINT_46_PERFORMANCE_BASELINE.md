# LifeOS Sprint 46 — Performance Baseline Report

## Benchmark Methodology
All measurements were recorded directly against the running LifeOS backend service (`http://127.0.0.1:5000/api/v1`) using deterministic synthetic requests authenticated with valid JWT bearer tokens. Each scenario was executed for 20–25 iterations.

---

## 1. Measured Baseline Performance

| Surface | Method & Endpoint | Samples | P50 (ms) | P95 (ms) | P99 (ms) | Min (ms) | Max (ms) | Mean (ms) | Throughput (req/s) | Error Rate (%) | Payload Size (Bytes) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Authentication** | `POST /auth/login` | 20 | 5 | 8 | 8 | 3 | 8 | 4.70 | 212.8 | 0% | 722 |
| **Workspace Resolution** | `GET /workspaces` | 25 | 27 | 32 | 36 | 23 | 36 | 27.56 | 36.2 | 0% | 6,949 |
| **Domain GET** | `GET /travel/trip` | 25 | 4 | 5 | 5 | 3 | 5 | 4.20 | 235.8 | 0% | 110 |
| **Domain POST** | `POST /productivity/tasks` | 20 | 5 | 7 | 7 | 4 | 7 | 5.25 | 190.5 | 0% | 528 |
| **Global Search** | `GET /search?q=Task` | 25 | 8 | 9 | 11 | 6 | 11 | 7.92 | 126.3 | 0% | 246 |
| **Activity Feed** | `GET /activity` | 25 | 7 | 10 | 11 | 6 | 11 | 7.80 | 128.2 | 0% | 27,064 |
| **Favorites** | `GET /favorites` | 25 | 5 | 6 | 6 | 3 | 6 | 5.12 | 195.3 | 0% | 120 |
| **Recently Viewed** | `GET /activity?action=VIEW` | 25 | 5 | 7 | 7 | 4 | 7 | 5.00 | 200.0 | 0% | 124 |
| **Lifecycle Trash** | `GET /lifecycle/recently-deleted` | 25 | 23 | 27 | 45 | 19 | 45 | 24.24 | 41.3 | 0% | 3,555 |
| **Intelligence** | `GET /intelligence/dashboard` | 25 | 4 | 5 | 5 | 3 | 5 | 4.40 | 227.3 | 0% | 95 |
| **Daily Brief** | `GET /intelligence/daily-brief` | 25 | 7 | 9 | 9 | 6 | 9 | 7.48 | 133.7 | 0% | 319 |
| **Workflow Creation** | `POST /workflows` | 20 | 5 | 7 | 7 | 4 | 7 | 5.30 | 188.7 | 0% | 829 |
| **Workflow History** | `GET /workflows/executions` | 25 | 10 | 11 | 12 | 8 | 12 | 9.64 | 100.8 | 0% | 70,820 |
| **Sync Status** | `GET /sync/status` | 25 | 5 | 5 | 6 | 4 | 6 | 4.72 | 210.1 | 0% | 132 |
| **Notifications** | `GET /notifications` | 25 | 8 | 10 | 10 | 6 | 10 | 7.80 | 126.3 | 0% | 25,744 |
| **AI Assistant** | `POST /assistant/chat` | 20 | 14 | 17 | 17 | 12 | 17 | 13.75 | 72.7 | 0% | 662 |
| **AI Context Gen** | `POST /assistant/chat` | 20 | 13 | 17 | 17 | 12 | 17 | 13.50 | 74.1 | 0% | 662 |
| **Workflow Execution**| `POST /workflows/:id/execute` | 20 | 12 | 18 | 18 | 10 | 18 | 12.50 | 80.0 | 0% | 1,551 |

---

## 2. Baseline Analysis & Key Findings

1. **Fastest Operations**: Domain GET (P95: 5ms), Intelligence dashboard (P95: 5ms), and Sync status (P95: 5ms).
2. **Slower Operations**:
   - `GET /workspaces`: P95: 32ms (computes domain summary aggregations across available workspaces).
   - `GET /lifecycle/recently-deleted`: P95: 27ms (queries multiple entity collections across the active workspace).
   - `POST /assistant/chat`: P95: 17ms (assembles multi-source context before generating tool plans).
3. **Payload Characteristics**:
   - `GET /workflows/executions`: ~70.8 KB average payload (returns complete execution history without pagination).
   - `GET /activity`: ~27.1 KB average payload.
   - `GET /notifications`: ~25.7 KB average payload.
4. **All 18 surfaces operated with 0% error rate** under baseline concurrency.
