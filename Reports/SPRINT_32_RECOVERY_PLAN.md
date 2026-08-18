# LifeOS Sprint 32 — Production Disaster Recovery & Rollback Plan

## 1. Executive Summary
This document outlines the backup, disaster recovery, secret rotation, and deployment rollback strategies for the LifeOS production infrastructure.

---

## 2. Database Backup & Disaster Recovery Strategy

### A. Backup Frequency & Retention
- **Automated Snapshots:** Daily full database snapshot retention for 30 days (AWS DocumentDB / MongoDB Atlas automated backups).
- **Continuous Oplog Archival:** Point-in-time recovery (PITR) enabled with 7-day retention window.
- **Manual Backups:** Pre-migration `mongodump` archive creation prior to executing any schema maintenance.

```bash
# Manual MongoDB Backup Command
mongodump --uri="$MONGO_URI" --archive="lifeos_backup_$(date +%Y%m%d_%H%M%S).gz" --gzip
```

### B. Recovery & Restore Verification Protocol
- **Quarterly Drill:** Execute simulated restoration of the latest snapshot to an isolated staging database.
- **RTO (Recovery Time Objective):** < 30 minutes from incident declaration.
- **RPO (Recovery Point Objective):** < 5 minutes of data loss.

---

## 3. Secret Rotation & Security Incident Response

### A. JWT Secret Compromise / Rotation
1. Deploy new `JWT_SECRET` and `JWT_REFRESH_SECRET` to production environment variables.
2. Restart backend container tasks.
3. Existing client sessions will receive `401 Unauthorized` and automatically prompt re-authentication via `AuthProvider`.

### B. AI API Key Rotation
1. Revoke compromised key in the provider console (OpenAI/Anthropic).
2. Update `AI_API_KEY` in production environment secrets.
3. Trigger rolling restart of backend services.

---

## 4. Deployment Rollback Strategies

### A. Backend Rollback
- **Container Infrastructure:** If a deployment fails health checks (`GET /health/ready`), deployment orchestrator (Kubernetes/ECS) automatically maintains the previous task definition revision.
- **Manual Emergency Revert:**
  ```bash
  # Revert latest commit and trigger CI/CD
  git revert HEAD --no-edit
  git push origin main
  ```

### B. Frontend / Mobile Rollback
- **Web App:** CDN deployment rollback to previous static bundle commit.
- **Mobile (Expo / EAS):** Instant over-the-air (OTA) rollback using EAS Update:
  ```bash
  # Rollback channel to previous working update group
  eas update:republish --group <PREVIOUS_WORKING_GROUP_ID>
  ```
