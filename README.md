# ExLink — Digital Internship Verification Infrastructure

**Target market:** Western Region, Ghana (Mining Enclave)  
**Status:** Prototype / Pre-Pilot (UI-only, no auth or backend)

**Repository:** [https://github.com/SolomonAgyire/ExLink](https://github.com/SolomonAgyire/ExLink)

One codebase, three deployable portals:

| App | Role | Port | Routes |
|-----|------|------|--------|
| **Student** | Students | 3000 | `/` (Dashboard), `/profile`, `/opportunities`, `/companies`, `/interviews`, `/resume-review` |
| **HOD** | Heads of Department | 3001 | `/` (Dashboard), `/clearance`, `/students`, `/companies`, `/settings` |
| **HR** | Corporate (e.g. Gold Fields) | 3002 | `/` (Inbox), `/applications`, `/interviews`, `/history` |

Student Dashboard and Profile are in the same app. HOD and HR are separate apps with separate URLs.

---

## Quick start

1. **Install dependencies** (once per app, or all at once):
   ```bash
   npm run install:all
   ```
   Or per app: `npm run install:student`, `npm run install:hod`, `npm run install:hr`.

2. **Run one app** (from repo root):
   ```bash
   npm run student   # → http://localhost:3000
   npm run hod       # → http://localhost:3001
   npm run hr        # → http://localhost:3002
   ```

3. Or run from the app directory:
   ```bash
   cd apps/student && npm install && npm run dev
   ```

---

## Structure

```
ExLink/
├── apps/
│   ├── student/       # Student Portal
│   │   ├── app/       # Next.js App Router pages & layouts
│   │   ├── components/
│   │   ├── hooks/     # useApplications, useOpportunities, useCompanies, useMobile, useToast
│   │   ├── lib/       # utils, types, resume-review constants
│   │   └── services/  # applications, opportunities, companies (data layer)
│   ├── hod/           # HOD Dashboard
│   │   ├── app/
│   │   ├── components/
│   │   ├── hooks/     # useStudents, useRecentClearanceRequests, useMobile, useToast
│   │   ├── lib/       # utils, types
│   │   └── services/  # students, clearance
│   └── hr/            # HR / Recruitment Portal
│       ├── app/
│       ├── components/
│       ├── hooks/     # useCandidates, useMobile, useToast
│       ├── lib/       # utils, types
│       └── services/  # candidates
├── package.json       # Root scripts: student, hod, hr, install:all
├── .gitignore
└── README.md
```

Each app follows the same pattern: **types** in `lib/types.ts`, **services** for data/API calls (mock data for now), **hooks** for loading state and reuse, and **components** for UI. No login or API yet — UIs only for demo and walkthrough.
