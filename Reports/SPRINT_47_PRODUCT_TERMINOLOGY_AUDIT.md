# Sprint 47 — Product Terminology & Semantic Consistency Audit

## 1. Terminology Standardization

To eliminate cognitive friction across all 23 domains and operational tools, LifeOS standardizes user-facing concepts:

| Standard Concept | Approved Term | Deprecated / Disallowed Terms | Scope & Context |
| :--- | :--- | :--- | :--- |
| **Tenant Container** | `Workspace` | Organization, Team, Vault, Profile | Multi-tenant boundary |
| **Audit Stream** | `Activity` | Event Log, Audit Trail, Timeline item | User interaction history |
| **Pinned Entity** | `Favorite` | Bookmark, Star, Liked | Quick-access list |
| **History Log** | `Recently Viewed` | Last Seen, Recent Items | Temporal access cache |
| **Soft Archival** | `Archive` | Hide, Cold Storage | Reversible long-term archival |
| **Soft Deletion** | `Recently Deleted` / `Trash` | Recycle Bin, Bin, Soft Dead | 30-day recoverable staging |
| **Recovery** | `Restore` | Undelete, Re-activate | Returning entity to active feed |
| **Proactive Intelligence**| `Insight` | Tip, Hint, AI Note | Detected behavioral pattern |
| **Actionable Proposal** | `Recommendation` | Suggestion, Advice | Step proposed by intelligence |
| **Automated Flow** | `Workflow` | Recipe, Bot, Rule, Script | Multi-step execution definition |
| **Workflow Run** | `Execution` | Job, Trigger Run, Process | Single instance run of a workflow |
| **Human Gate** | `Confirmation` | User Gate, Prompt Approval | Human-in-the-loop review |
| **Sync State Clash** | `Sync Conflict` | Collision, Divergence | Concurrent mutation resolution |
| **Morning Synthesis** | `Daily Brief` | Daily Digest, Morning Summary | Command Center temporal summary |
| **Primary Dashboard** | `Command Center` | Dashboard, Main Screen, Control Panel| Central operational hub |

---

## 2. Invariant Compliance
- All backend response JSON fields and frontend screen headings comply with standard terminology definitions.
