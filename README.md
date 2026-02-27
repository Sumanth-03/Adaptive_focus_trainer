# ⬡ Adaptive Focus Trainer

> A stunning brain-training game dashboard built with Vite + React + Tailwind CSS + Framer Motion

---

## 📁 Final Project Structure

```
adaptive-focus-trainer/
├── public/
│   └── images/
│       ├── robot-head.png          ← AXIOM robot character
│       ├── focus-trainer-card.png  ← Game card image
│       ├── memory-matrix-card.png
│       ├── reaction-chain-card.png
│       ├── bias-detector-card.png
│       ├── flow-state-card.png
│       ├── dual-task-card.png
│       └── logo.png                ← Favicon
├── src/
│   ├── game/
│   │   └── config.js       ← ALL game values (easy to edit)
│   ├── store/
│   │   └── useStore.js     ← Zustand global state
│   ├── hooks/
│   │   ├── useCursor.js    ← Custom cursor animation
│   │   └── useParticles.js ← Ambient particle canvas
│   ├── utils/
│   │   └── helpers.js      ← Confetti, floating points, ripple
│   ├── components/
│   │   └── GameCard.jsx    ← Dashboard game card
│   ├── pages/
│   │   ├── LoadingScreen.jsx    ← 3s loading with robot
│   │   ├── OnboardingScreen.jsx ← 5-step guided tour
│   │   ├── DashboardScreen.jsx  ← Main hub
│   │   ├── RobotScreen.jsx      ← AXIOM robot rules intro
│   │   ├── GameScreen.jsx       ← The actual game
│   │   └── ResultScreen.jsx     ← Result + confetti
│   ├── App.jsx             ← Screen router
│   ├── main.jsx
│   └── index.css           ← Global styles + Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

---

## 🚀 Setup Instructions

### Step 1 — Prerequisites

Make sure you have **Node.js 18+** installed:
```bash
node --version   # should be v18 or higher
```

### Step 2 — Create the project folder

```bash
mkdir adaptive-focus-trainer
cd adaptive-focus-trainer
```

### Step 3 — Copy all files

Copy every file into its exact location as shown in the structure above.

> **Important:** Make sure to copy ALL files including `vite.config.js`, `tailwind.config.js`, and `postcss.config.js` — these are required for the build.

### Step 4 — Place the PNG images

Copy all 8 PNG image files into:
```
public/images/
```

The images are:
- `robot-head.png`
- `focus-trainer-card.png`
- `memory-matrix-card.png`
- `reaction-chain-card.png`
- `bias-detector-card.png`
- `flow-state-card.png`
- `dual-task-card.png`
- `logo.png`

### Step 5 — Install dependencies

```bash
npm install
```

This installs:
- `react` + `react-dom` (UI framework)
- `framer-motion` (animations)
- `zustand` (state management)
- `vite` (build tool)
- `tailwindcss` + `autoprefixer` + `postcss` (styles)

### Step 6 — Run the dev server

```bash
npm run dev
```

Open your browser at **http://localhost:5173**

---

## 🎮 Game Flow

1. **Loading Screen** (3s) — Robot animates with progress bar
2. **Onboarding** (first visit only) — 5 guided cards with blur background
3. **Dashboard** — Profile, coins, game grid with 6 cards (1 live, rest placeholders)
4. **AXIOM Robot Intro** — Robot enters via wave path, types rules with animation
5. **Game** — 60s arena with shapes, rule mutations, streak tracking, confidence meter
6. **Result Card** — Floats up from bottom, confetti on win, coin reward shown

---

## ⚙️ Easy Customization

All game values are in one place: **`src/game/config.js`**

```js
const CONFIG = {
  GAME_DURATION:          60,     // seconds
  INITIAL_SPAWN_INTERVAL: 1400,   // ms between spawns
  SPEED_INCREASE_EVERY:   15,     // seconds before speed bump
  SPEED_MULTIPLIER:       0.78,   // how much faster each level
  MAX_SHAPES_ON_SCREEN:   12,
  SHAPE_LIFETIME:         3500,   // ms before shape disappears
  LIVES:                  3,
  COINS_WIN:              80,     // coins on win
  COINS_LOSE:             12,     // coins on loss
  RULE_CHANGE_INTERVAL:   14,     // seconds between rule mutations
  DISTRACTOR_CHANCE:      0.18,   // 0–1 chance of distractor
  TRAP_CHANCE:            0.10,   // 0–1 chance of color trap
}
```

---

## ➕ Adding New Games

1. Add entry to `GAME_CARDS` in `src/game/config.js` with `status: 'live'`
2. Create `src/pages/YourGameScreen.jsx`
3. Add to `SCREENS` map in `src/App.jsx`
4. Add card image to `public/images/`

---

## 🏗️ Build for Production

```bash
npm run build
npm run preview   # preview production build locally
```

Output goes to the `dist/` folder — ready to deploy to Vercel, Netlify, or any static host.

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| Vite | Dev server + bundler |
| React 18 | UI components |
| Tailwind CSS | Utility styling |
| Framer Motion | Animations |
| Zustand | Global state |
| localStorage | Persistent player data |
| sessionStorage | Passing result data between screens |
