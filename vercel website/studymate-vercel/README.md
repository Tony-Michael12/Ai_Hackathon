# StudyMate

AI study companion frontend (React + Vite + Tailwind). This is a standalone,
Replit-free copy ready to deploy on Vercel.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deploy on Vercel

1. Push this folder to its own GitHub repository.
2. In Vercel: "Add New Project" -> import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. `vercel.json` is already included to handle client-side routing.

## Connecting a backend

All data currently comes from an in-memory mock store at `src/lib/store.ts`.
Replace those functions with real API calls (e.g. `fetch`/`axios` to your
backend) once it's ready.
