# Expense Tracker

Real-time expense tracking app. Vue.js + Nuxt + Firebase.

## Tech Stack

- **Vue.js 3** — Reactive framework. Data changes → UI auto-updates
- **Nuxt** — Vue meta-framework. Handles routing, rendering, dev server
- **Firebase** — Backend. Auth, Firestore (database), real-time sync across devices

## Architecture

```
app.vue          → Main layout
pages/           → Routes (pages/ auto-routes to /pages, /index → /)
composables/     → Logic (useExpenses = Firestore hooks)
```

## Setup

### 1. Create Firebase Project

1. Go to [firebase.google.com](https://firebase.google.com)
2. Create project → enable Firestore + Auth
3. Copy config to `composables/useExpenses.ts`

### 2. Install & Run

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`

### 3. Use

- Add expense (title, amount, category, date auto-filled)
- View list (filtered to your user, real-time)
- Delete expense (removes from Firestore instantly)

## Flow

```
User adds expense
→ addExpense() calls Firestore
→ Firestore triggers real-time listener
→ Other devices see update instantly
→ View re-renders (Vue reactivity)
```

## Deploy

```bash
pnpm generate  # Static site
# Upload dist/ to Firebase Hosting
firebase deploy
```

---

Next steps:
1. Set up Firebase config
2. Add authentication (Google/Email)
3. Add expense filters (date, category)
4. Add charts (spending by category)
