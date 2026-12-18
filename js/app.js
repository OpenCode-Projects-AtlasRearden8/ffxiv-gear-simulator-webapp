/*
 * FFXIV Gear Simulator — Application Logic
 * 
 * Handles UI interactions, localStorage persistence, and gear set optimization.
 * Uses original stat formulas only; no FFXIV game assets included.
 */

import { 
  calculateGearSetWeights, 
  optimizeGearSet, 
  saveGearSet, 
  loadGearSet,
  ROLE_MODIFIERS,
  STAT_SCALING
} from './gear-math.js';

// --- DOM Element References ---
const gearGrid = document.getElementById('gear-grid');
const roleSelect = document.getElementById('role-select');
const optimizeBtn = document.getElementById('optimize-btn');
const saveBtn = document.getElementById('save-btn');
const loadBtn = document.getElementById('load-btn');
const resultsPanel = document.getElementById('results');
const bestSetName = document.getElementById('best-set-name');
const critWeight = document.getElementById('crit-weight');
const detWeight = document.getElementById('det-weight');
const dhtWeight = document.getElementById('dht-weight');
const ssWeight = document.getElementById('ss-weight');
const overallWeight = document.getElementById('overall-weight');

// --- Default Gear Data (original, no FFXIV assets) ---
const defaultGear = [
  { id: '1', name: 'Hasty Summoner\'s Slacks', primaryStat: 65, secondaryStats: { criticalHit: 25, determination: 20, directHit: 18, spellSpeed: 10 } },
  { id: '2', name: 'Arcane Auroreau', primaryStat: 75, secondaryStats: { criticalHit: 22, determination: 25, directHit: 20, spellSpeed: 8 } },
  { id: '3', name: 'Fervor Coat', primaryStat: 85, secondaryStats: { criticalHit: 30, determination: 18, directHit: 22, spellSpeed: 12 } },
  { id: '4', name: 'Zealot\'s Boots', primaryStat: 55, secondaryStats: { criticalHit: 15, determination: 22, directHit: 28, spellSpeed: 18 } },
  { id: '5', name: 'Zealot\'s Gloves', primaryStat: 70, secondaryStats: { criticalHit: 28, determination: 25, directHit: 25, spellSpeed: 10 } },
  { id: '6', name: 'Academic Hat', primaryStat: 60, secondaryStats: { criticalHit: 20, determination: 28, directHit: 22, spellSpeed: 15 } },
  { id: '7', name: 'Mystic Slacks', primaryStat: 68, secondaryStats: { criticalHit: 26, determination: 22, directHit: 24, spellSpeed: 11 } },
  { id: '8', name: 'Oracular Coat', primaryStat: 82, secondaryStats: { criticalHit: 29, determination: 24, directHit: 26, spellSpeed: 9 } }
];

let currentGear = [...defaultGear];
let currentRole = 'dps';

// --- Render Gear Grid ---
function renderGearGrid() {
  gearGrid.innerHTML = '';
  
  currentGear.forEach((item, index) => {
    const gearItem = document.createElement('div');
    gearItem.className = 'gear-item';
    gearItem.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        Primary: +${item.primaryStat} <small>(${currentRole === 'healer' ? 'MND/INT' : currentRole === 'tank' ? 'VIT' : 'STR/DEX'})</small><br>
        Crit: +${item.secondaryStats.criticalHit} | Det: +${item.secondaryStats.determination} | DHT: +${item.secondaryStats.directHit} | SS: +${item.secondaryStats.spellSpeed}
      </div>
      <small><button class="remove-btn" data-index="${index}">Remove</button></small>
    `;
    gearGrid.appendChild(gearItem);
  });
  
  // Add remove button listeners
  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index);
      currentGear = currentGear.filter((_, i) => i !== index);
      renderGearGrid();
    });
  });
}

// --- Update Results Display ---
function updateResults(weights) {
  bestSetName.textContent = `Optimized for ${weights.role}`;
  critWeight.textContent = (weights.criticalHit * 100).toFixed(1);
  detWeight.textContent = (weights.determination * 100).toFixed(1);
  dhtWeight.textContent = (weights.directHit * 100).toFixed(1);
  ssWeight.textContent = (weights.spellSpeed * 100).toFixed(1);
  overallWeight.textContent = (weights.overallWeight * 100).toFixed(2);
  
  resultsPanel.style.display = 'block';
}

// --- Calculate and Display Weights ---
function calculateAndDisplayWeights() {
  const weights = calculateGearSetWeights(currentGear, currentRole);
  updateResults(weights);
}

// --- Optimize Gear Set ---
async function optimizeGearSetHandler() {
  optimizeBtn.textContent = 'Optimizing...';
  optimizeBtn.disabled = true;
  
  const result = optimizeGearSet(currentGear, currentRole, 5);
  
  if (result.error) {
    alert(result.error);
    optimizeBtn.textContent = 'Optimize Set';
    optimizeBtn.disabled = false;
    return;
  }
  
  currentGear = result.bestSet;
  const weights = result.weights;
  
  if (weights) {
    updateResults(weights);
  }
  
  optimizeBtn.textContent = 'Optimize Set';
  optimizeBtn.disabled = false;
}

// --- Save to localStorage ---
function saveHandler() {
  const success = saveGearSet('ffxiv-gear-set', {
    gear: currentGear,
    role: currentRole,
    timestamp: Date.now()
  });
  
  if (success) {
    alert('Gear set saved to localStorage!');
  } else {
    alert('Failed to save — localStorage may be full.');
  }
}

// --- Load from localStorage ---
function loadHandler() {
  const loaded = loadGearSet('ffxiv-gear-set');
  
  if (loaded && loaded.gear) {
    currentGear = [...loaded.gear];
    currentRole = loaded.role || 'dps';
    renderGearGrid();
    calculateAndDisplayWeights();
    alert('Gear set loaded from localStorage!');
  } else {
    alert('No saved gear set found.');
  }
}

// --- Event Listeners ---
roleSelect.addEventListener('change', (e) => {
  currentRole = e.target.value;
  calculateAndDisplayWeights();
});

optimizeBtn.addEventListener('click', optimizeGearSetHandler);
saveBtn.addEventListener('click', saveHandler);
loadBtn.addEventListener('click', loadHandler);

// --- Initial Render ---
renderGearGrid();
calculateAndDisplayWeights();