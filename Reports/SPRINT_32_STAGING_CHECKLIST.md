# LifeOS Sprint 32 — Staging & Production Deployment Checklist

## Deployment Pre-flight Checklist

- [x] **Git Cleanliness:** Zero untracked or unwanted files in working tree.
- [x] **Committed Secrets Scan:** Zero passwords, tokens, or private keys in repository.
- [x] **Backend TypeScript Check:** `cd backend && npx tsc --noEmit` exits with 0 errors.
- [x] **Frontend TypeScript Check:** `cd frontend && npx tsc --noEmit` exits with 0 errors.
- [x] **Backend Production Build:** `npm run build` succeeds and compiles clean `dist/` bundle.
- [x] **GitHub Actions CI:** `.github/workflows/ci.yml` configured and ready.
- [x] **Health Check Probes:** `/health`, `/health/live`, and `/health/ready` implemented.
- [x] **Graceful Shutdown:** `SIGTERM` and `SIGINT` handlers close DB and HTTP listeners safely.
- [x] **Environment Separation:** Backend `.env.example` and Frontend `.env.example` documented.
- [x] **CORS Security:** Configurable `CORS_ORIGIN` enabled for production origins.
- [x] **Mobile Identifiers:** Android package (`com.lifeos.app`), iOS bundleId (`com.lifeos.app`), and scheme configured in `app.json`.
- [x] **EAS Build Config:** `eas.json` profiles (`development`, `preview`, `production`) configured.
- [x] **Frontend API Gateway:** `apiClient` reads `EXPO_PUBLIC_API_URL` dynamically.
- [x] **Database Isolation:** Zero direct MongoDB access in frontend or AI tools.
- [x] **Error Recovery:** `AppErrorBoundary` wraps root navigation tree.
- [x] **Category A Placeholders:** 0 remaining placeholders in daily navigation paths.
