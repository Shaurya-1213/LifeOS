# LifeOS Structure Migration Plan

## 1. Current Repository Structure

```
LifeOS/
├── .claude/
├── .eslintrc.js
├── .expo/
├── .git/
├── .gitignore
├── .prettierrc
├── AGENTS.md
├── App.tsx
├── CLAUDE.md
├── LICENSE
├── SPRINT_27A_IMPLEMENTATION_REPORT.md
├── SPRINT_27A_PLACEHOLDER_AUDIT.md
├── SPRINT_27B_IMPLEMENTATION_REPORT.md
├── SPRINT_27B_PLACEHOLDER_AUDIT.md
├── app.json
├── assets/
├── babel.config.js
├── backend/
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   └── nodemon.json (if present)
├── index.ts
├── metro.config.js
├── nativewind-env.d.ts
├── node_modules/
├── package.json
├── package-lock.json
├── src/
├── tailwind.config.js
└── tsconfig.json
```

---

## 2. Proposed Structure

```
LifeOS/
├── backend/                     # Node.js / Express / MongoDB Backend
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   └── ...
│
├── frontend/                    # React Native / Expo Application
│   ├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── index.ts
│   ├── app.json
│   ├── babel.config.js
│   ├── metro.config.js
│   ├── nativewind-env.d.ts
│   ├── tailwind.config.js
│   ├── .eslintrc.js
│   ├── .prettierrc
│   ├── tsconfig.json
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore                   # Root gitignore updated for backend & frontend
├── README.md                    # Project documentation with dual development instructions
├── LICENSE
├── AGENTS.md
├── CLAUDE.md
├── SPRINT_27A_IMPLEMENTATION_REPORT.md
├── SPRINT_27A_PLACEHOLDER_AUDIT.md
├── SPRINT_27B_IMPLEMENTATION_REPORT.md
├── SPRINT_27B_PLACEHOLDER_AUDIT.md
└── STRUCTURE_MIGRATION_PLAN.md
```

---

## 3. Files Moving to `frontend/`

- `src/` -> `frontend/src/`
- `assets/` -> `frontend/assets/`
- `App.tsx` -> `frontend/App.tsx`
- `index.ts` -> `frontend/index.ts`
- `app.json` -> `frontend/app.json`
- `babel.config.js` -> `frontend/babel.config.js`
- `metro.config.js` -> `frontend/metro.config.js`
- `tailwind.config.js` -> `frontend/tailwind.config.js`
- `nativewind-env.d.ts` -> `frontend/nativewind-env.d.ts`
- `package.json` -> `frontend/package.json`
- `package-lock.json` -> `frontend/package-lock.json`
- `tsconfig.json` -> `frontend/tsconfig.json`
- `.eslintrc.js` -> `frontend/.eslintrc.js`
- `.prettierrc` -> `frontend/.prettierrc`

---

## 4. Files Remaining at Root

- `.git/`
- `.gitignore`
- `README.md`
- `LICENSE`
- `AGENTS.md`
- `CLAUDE.md`
- Sprint reports and audits (`SPRINT_27A_*.md`, `SPRINT_27B_*.md`, etc.)

---

## 5. Configuration & Import Changes Required

- `frontend/tsconfig.json`: `"baseUrl": "."`, `"paths": { "@/*": ["src/*"] }` remains intact relative to `frontend/`.
- `frontend/metro.config.js`: `input: "./src/global.css"` remains intact relative to `frontend/`.
- `frontend/app.json`: Asset paths `./assets/...` remain intact relative to `frontend/`.
- `frontend/tailwind.config.js`: Content paths `"./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"` remain intact relative to `frontend/`.
- Root `.gitignore`: Add `frontend/node_modules/`, `backend/node_modules/`, `frontend/.expo/`, `frontend/dist/`, `backend/dist/`.

---

## 6. Risks & Mitigation

- **Git history preservation**: Use `git mv` to move directories and files so git history is tracked.
- **Dependency isolation**: Frontend dependencies and lockfile reside purely in `frontend/`. Backend dependencies reside purely in `backend/`.
- **Zero business logic changes**: Verify both TypeScript projects compile with 0 errors after moving.
