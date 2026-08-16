# Dosage — Medicine Info Checker

A React + TypeScript + Tailwind web app for looking up FDA-approved drug
labels: purpose, dosage, warnings, drug interactions, side effects, and any
active recalls — pulled live from the U.S. FDA's free, public **openFDA**
API (no API key required for normal use).

## Why this exists

People reach for the internet constantly to answer questions like *"is it
safe to take this with that?"* or *"has this medicine been recalled?"* —
and mostly land on inconsistent forums or ad-heavy sites. This app puts the
FDA's own structured label data (the same data printed on the box) in one
clean, searchable place, plus a live recall check most people never think
to run.

## Features

- 🔍 **AI-style search bar** — pill-shaped, debounced type-ahead, keyboard navigable
- 🩺 **Browse by symptom** — headache, fever, allergies, cold and flu, cough,
  heartburn, pain, sore throat — surfaces OTC options whose FDA label
  indications actually mention that symptom (not a personalized recommendation,
  just what the label says the product is for)
- 📋 **Full label breakdown** — purpose, dosage, warnings, boxed warnings,
  drug interactions, side effects, contraindications, overdose info,
  pregnancy notes, active ingredients, and storage instructions
- 🚨 **Live recall check** against the FDA enforcement database
- ⚖️ **Compare up to 2 medicines** side by side in a table (dosage, warnings,
  interactions, side effects)
- 🔗 **Interaction cross-checker** — type a second medicine and it checks
  whether either FDA label text mentions the other in its warnings or
  interactions section (a lightweight heuristic, not exhaustive — always
  confirm with a pharmacist)
- 💾 **Save medicines** for quick re-lookup later (stored locally in your
  browser — nothing is sent to a server)
- 🌗 **Light and dark mode**, with preference remembered
- 📈 **Trending / commonly searched** quick-access on the home screen
- ♿ Accessible: keyboard-navigable search, visible focus states, reduced-motion support
- 📱 Fully responsive

## Tech stack

- React 18 + TypeScript
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- Vite
- [openFDA](https://open.fda.gov) `/drug/label` and `/drug/enforcement` endpoints — no API key needed for light usage (240 requests/min, 1000/day per IP; get a free key at open.fda.gov/apis/authentication for higher limits)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview   # serve the production build locally
```

The production files land in `dist/` — deployable to Vercel, Netlify,
GitHub Pages, or any static host.

## Project structure

```
src/
  api/openfda.ts         openFDA fetch logic (label search, recalls, suggestions)
  types/openfda.ts        TypeScript types for API responses
  lib/format.ts            text-cleaning helpers for raw FDA label copy
  hooks/useDebounce.ts     debounce hook for the search box
  hooks/useSavedMedicines.ts  localStorage-backed "saved" list
  components/              UI components (SearchBar, LabelCard, RecallBanner, ...)
  App.tsx                  page state machine (idle / loading / error / success)
```

## Adding a real API key (optional)

The app works without a key at a lower rate limit. To raise it, request a
free key at https://open.fda.gov/apis/authentication/, then append
`&api_key=YOUR_KEY` to the request URLs in `src/api/openfda.ts`.

## Disclaimer

This app surfaces publicly available FDA label data as-is. It is **not**
medical advice and is not a substitute for consulting a doctor or
pharmacist. See the in-app footer for the full disclaimer.
