# LifeFlow

A unified **life management app** that combines three personal tools into one dashboard:

| Module | Purpose |
|--------|---------|
| **Rebuild Proof** | Track home/project renovations — milestones, budget, proof photos |
| **Rehab Tracker** | Log physical therapy exercises, pain levels, and recovery goals |
| **Diet Tracker** | Log meals, track macros, and monitor hydration |

## Architecture

```
lifeflow/
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── page.tsx          # Unified dashboard
│   │   ├── rebuild/          # Rebuild Proof module
│   │   ├── rehab/            # Rehab Tracker module
│   │   └── diet/             # Diet Tracker module
│   ├── components/
│   │   ├── layout/           # Sidebar, mobile nav, app shell
│   │   ├── dashboard/        # Home dashboard widgets
│   │   ├── rebuild/          # Rebuild-specific UI
│   │   ├── rehab/            # Rehab-specific UI
│   │   ├── diet/             # Diet-specific UI
│   │   └── ui/               # Shared Card, Badge, ProgressBar
│   ├── lib/
│   │   ├── storage.ts        # Local persistence (localStorage)
│   │   ├── firebase.ts       # Optional Firebase cloud sync
│   │   └── demo-data.ts      # Sample data for first load
│   └── types/                # Shared TypeScript types
├── firestore.rules           # Firebase security rules (when connected)
└── firebase.json
```

## Shared concepts across modules

| Concept | Rebuild Proof | Rehab Tracker | Diet Tracker |
|---------|---------------|---------------|--------------|
| Goals | Project milestones | Recovery targets | Calorie/macro targets |
| Daily log | Site visits, tasks | Exercises, pain | Meals, water |
| Progress | Budget, completion % | ROM, strength | Weight, adherence |
| Media | Proof photos | Exercise notes | Food photos (planned) |

## Getting started

```bash
cd lifeflow
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Data is stored in **localStorage** by default. To enable cloud sync with Firebase:

1. Create a Firebase project
2. Copy `.env.example` to `.env.local` and add your config
3. Enable Firestore and Authentication
4. Deploy rules: `npx -y firebase-tools@latest deploy --only firestore:rules`

## Tech stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS**
- **Lucide React** icons
- **Firebase** (optional — Auth + Firestore for cloud sync)

## Roadmap

- [ ] Firebase Auth sign-in
- [ ] Firestore sync replacing localStorage
- [ ] Photo upload for rebuild proof (Firebase Storage)
- [ ] Cross-module insights (e.g. diet adherence vs rehab completion)
- [ ] Mobile PWA support
