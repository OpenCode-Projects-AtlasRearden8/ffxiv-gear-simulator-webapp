# FFXIV Gear Simulator

A simple, browser-based gear simulator for FFXIV players. Swap gear pieces, see how your stats change, and get optimized gear recommendations for raids, PvP, gathering, and crafting — all without leaving your browser.

Built with care by **Asdale Dynamics, LLC** (dylanasdale.github.io) — beginner-friendly AI education, books, guides, and practical tools.

Fan tool, no game assets. Not affiliated with Square Enix.

## Usage

Open `index.html` in any modern web browser:

```bash
# Option 1: open directly
open index.html

# Option 2: serve locally with Python
python3 -m http.server 8000
# Then visit http://localhost:8000

# Option 3: serve locally with Node.js
npx serve .
# Then visit http://localhost:5000
```

No build step required. All data is saved to your browser's localStorage, so your gear sets are waiting for you when you come back.

## What it does

- **Gear swap simulation** — equip or remove gear pieces and watch your stats update in real time
- **Stat weight calculation** — see which stats matter most for your job role (DPS, Tank, Healer, Gatherer, Crafter)
- **Set optimization** — get gear recommendations optimized for raids, PvP, gathering, and crafting
- **localStorage persistence** — your gear sets are saved automatically in the browser
- **Unit-tested math** — all stat calculations are covered by automated tests

## How it works

Pick your job role from the dropdown, add or remove gear pieces from your set, and click **Optimize Set** to see the best combination for your role. Save your favorite builds to your browser with **Save to Browser**, and pick them up later with **Load from Browser**.

The math behind the sim lives in `js/gear-math.js`. It uses original stat names and formulas only — no FFXIV game assets included.

## Run the tests

The stat calculation logic is tested with Node's built-in test runner:

```bash
npm test
```

All 14 tests pass. No build step or browser needed.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

Credit: Asdale Dynamics, LLC (Indiana, formed October 2026).