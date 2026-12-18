Problem: FFXIV endgame players (raiders, PvP, gatherers, crafters) must manually optimize gear sets across multiple content types, recalculating stat weights each time they swap gear or add materia; a healer switching from single-target to AoE playstyle must manually rebalance intellect, spell speed, and critical hit, often missing optimal configurations because spreadsheets cannot model FFXIV's hidden stat interactions and materia bonuses in real time. For example, a level 90 summoner unsure whether to prioritize direct hit or critical hit for single-target DPS on a specific boss must rely on outdated community guides that don't account for their current gear tier.

Who: Dedicated FFXIV players who min-max their characters for static raid clearances, high-level PvP brackets, maximum gathering efficiency, or peak crafting profitability; players who regularly consult third-party optimization tools but find them clunky or non-persistent.

Today: Players cope by using a mix of static websites (XIVD, Allakhazam), community spreadsheets, and Discord guides; this hurts because these resources are often outdated after game patches, require manual data entry that breaks immersion by leaving the game, lack automated validation of stat calculations, and provide no saved state between sessions so optimization work is lost.

Alternatives: 
1. XIVD Gear Optimizer — lacks localStorage persistence, requires account creation, and its stat calculations are not unit-tested, so changes in patch notes can silently break its recommendations without users noticing.
2. Community Excel/Google Sheets — not accessible in-game, no automated test coverage for FFXIV's unique stat system (determination, direct hit, critical hit, spell speed, mastery), and sharing sheets introduces version-control friction.

Why this wins: Fully static web app that runs entirely in-browser with localStorage save/load so players can optimize without leaving the game, unit-tested math logic ensures accurate stat weight calculations that survive patch changes, no FFXIV game assets used (original icons/labels only), MIT license with Asdale Dynamics credit, and purpose-built for FFXIV's complex nested stat system rather than generic RPG math.

VERDICT: BUILD