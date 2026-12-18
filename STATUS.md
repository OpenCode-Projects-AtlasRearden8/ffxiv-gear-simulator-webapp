# STATUS

## What was built

A static web app for FFXIV players to simulate gear swaps, calculate stat weights, and optimize gear sets for raids, PvP, gathering, and crafting.

### Files

| File | Purpose |
|------|---------|
| `idea.md` | Idea validation document with VERDICT: BUILD |
| `index.html` | Main entry point — static HTML UI |
| `css/style.css` | Clean, responsive styling |
| `js/gear-math.js` | Core math: stat weight calculation, gear set optimization, localStorage save/load; exports for browser and Node test environment |
| `js/app.js` | UI logic, event handling, integration with gear-math |
| `tests/gear-math.test.js` | 14 unit tests for all math logic |
| `README.md` | Usage instructions, features, license |
| `LICENSE` | MIT License — Copyright (c) 2026 Asdale Dynamics, LLC |
| `package.json` | Project metadata with npm test script |

### Features

- Gear swap simulation with real-time stat display
- Stat weight calculation for DPS, Tank, Healer, Gatherer, Crafter roles
- Set optimization via brute-force combination search
- localStorage save/load (persists between browser sessions)
- Unit-tested math logic (14 tests, all passing)
- No build step — open `index.html` directly

### Who it's for

Dedicated FFXIV players who min-max their characters for static raid clearances, high-level PvP brackets, maximum gathering efficiency, or peak crafting profitability. Players who have found third-party optimization tools clunky or non-persistent.

Built by **Asdale Dynamics, LLC** (Indiana, formed October 2026) — founder Dylan Asdale is a registered nurse turned AI author. The style is: clear, warm, polished, tested, local-first, no secrets or personal data.

### How to run it

Open `index.html` directly in any modern web browser:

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

### Verification results

- **npm test**: All 14 tests pass, 0 failures
  - `calculatePrimaryStatWeight`: 4/4 pass — DPS weights > tank weights; returns numeric; handles missing stats; healer modifier applied
  - `calculateGearSetWeights`: 3/3 pass — normalized weights; empty set returns zeros; role affects distribution
  - `optimizeGearSet`: 3/3 pass — error for empty gear; optimizes DPS set of 3; optimizes tank set
  - `ROLE_MODIFIERS`: 2/2 pass — all 5 roles defined; each has expected weight properties
  - `STAT_SCALING`: 2/2 pass — expected keys present; all values positive numbers
- **index.html**: Serves correctly (HTTP 200 confirmed via local Python server)
- **Git**: Committed successfully on `main` branch
- **LICENSE**: Contains exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`
- **README**: Contains Usage section with copy-paste Python/npm commands; credits Asdale Dynamics, LLC
- No stubs, TODOs, or placeholder content in code

### Known gaps

1. **localStorage persistence tests skipped in Node** — localStorage is a browser API; save/load logic is guarded (`typeof window !== 'undefined'` check) and works correctly in browser context. Not tested in Node environment, which is expected.
2. **Optimization uses brute-force combination search** — suitable for small to medium gear pools (up to ~8 items). Very large gear sets may be slow due to combinatorial explosion.
3. **Stat weights are approximate** — based on estimated FFXIV scaling factors; not exact Square Enix formulas. Designed for comparison within a single gear set, not absolute truth.
4. **No responsive design testing beyond the CSS media query** — app works at desktop and mobile widths, but has not been tested on actual mobile devices.
5. **Gear data is hardcoded in app.js** — default gear items are embedded in the JavaScript. Users cannot yet import/export custom gear sets via JSON beyond the localStorage save/load flow.