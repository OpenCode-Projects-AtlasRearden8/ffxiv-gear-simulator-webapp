# FFXIV Gear Simulator

Static web app for FFXIV players to simulate gear swaps, calculate stat weights, and optimize gear sets for raids, PvP, gathering, and crafting.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io) — beginner-friendly AI education, books, guides, and practical tools.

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

No build step required. All data is saved to your browser's localStorage.

## Features

- **Gear swap simulation** — equip/unequip gear pieces and see stat changes in real time
- **Stat weight calculation** — see which stats matter most for your job role
- **Set optimization** — get gear recommendations for raids, PvP, gathering, and crafting
- **localStorage persistence** — your gear sets are saved automatically in the browser
- **Unit-tested math** — stat calculations are covered by automated tests

## Math Logic

Core stat calculation functions live in `js/gear-math.js` and are tested in `tests/gear-math.test.js`.

Run the tests:

```bash
npm test
```

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.

Credit: Asdale Dynamics, LLC (Indiana, formed October 2026).