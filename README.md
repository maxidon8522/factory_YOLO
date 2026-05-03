# CV Count Guard

Factory CV count anomaly detection mock built with React, TypeScript, Vite, and Tailwind CSS.

## Run Locally

Prerequisite: Node.js

```bash
npm install
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:3000`.

## Demo Behavior

- Dashboard shows a camera-preview mock with a virtual count line.
- Parts move through the preview and increment `current_count` once when crossing the line.
- Each 5-second set is finalized against `expected_count = 5`.
- The demo repeats planned counts: `5 -> OK`, `4 -> MISSING`, `6 -> EXCESS`, `5 -> OK`.
- Logs are stored in memory only and are cleared by Reset.
