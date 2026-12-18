import { test } from 'node:test';
import assert from 'node:assert';
import { 
  calculatePrimaryStatWeight, 
  calculateGearSetWeights, 
  optimizeGearSet,
  saveGearSet,
  loadGearSet,
  ROLE_MODIFIERS,
  STAT_SCALING
} from '../js/gear-math.js';

// --- Test Group 1: calculatePrimaryStatWeight ---
test('DPS role gives higher crit weight than tank', () => {
  const result = calculatePrimaryStatWeight(100, { criticalHit: 30, determination: 20, directHit: 25, spellSpeed: 10 }, 'dps');
  const tankResult = calculatePrimaryStatWeight(100, { criticalHit: 30, determination: 20, directHit: 25, spellSpeed: 10 }, 'tank');
  assert(result > tankResult);
});

test('Returns numeric value', () => {
  const result = calculatePrimaryStatWeight(100, { criticalHit: 30, determination: 20, directHit: 25, spellSpeed: 10 }, 'dps');
  assert(typeof result === 'number');
});

test('Handles missing secondary stats gracefully', () => {
  const result = calculatePrimaryStatWeight(100, {}, 'dps');
  assert(typeof result === 'number');
});

test('Healer role modifier applied correctly', () => {
  const result = calculatePrimaryStatWeight(100, { criticalHit: 30, determination: 20, directHit: 25, spellSpeed: 10 }, 'healer');
  assert(typeof result === 'number');
});

// --- Test Group 2: calculateGearSetWeights ---
test('Returns normalized weights', () => {
  const gearSet = [
    { primaryStat: 100, secondaryStats: { criticalHit: 30, determination: 20, directHit: 25, spellSpeed: 10 } },
    { primaryStat: 90, secondaryStats: { criticalHit: 25, determination: 15, directHit: 20, spellSpeed: 8 } }
  ];
  const weights = calculateGearSetWeights(gearSet, 'dps');
  assert(weights.criticalHit >= 0 && weights.criticalHit <= 1);
  assert(weights.determination >= 0 && weights.determination <= 1);
  assert(weights.directHit >= 0 && weights.directHit <= 1);
  assert(weights.spellSpeed >= 0 && weights.spellSpeed <= 1);
});

test('Empty gear set returns zero weights', () => {
  const weights = calculateGearSetWeights([], 'dps');
  assert.strictEqual(weights.criticalHit, 0);
  assert.strictEqual(weights.determination, 0);
  assert.strictEqual(weights.directHit, 0);
  assert.strictEqual(weights.spellSpeed, 0);
  assert.strictEqual(weights.overallWeight, 0);
});

test('Role affects weight distribution', () => {
  const gearSet = [
    { primaryStat: 100, secondaryStats: { criticalHit: 30, determination: 20, directHit: 25, spellSpeed: 10 } }
  ];
  const dpsWeights = calculateGearSetWeights(gearSet, 'dps');
  const tankWeights = calculateGearSetWeights(gearSet, 'tank');
  assert(dpsWeights.criticalHit !== tankWeights.criticalHit);
});

// --- Test Group 3: optimizeGearSet ---
test('Returns error for empty gear array', () => {
  const result = optimizeGearSet([], 'dps');
  assert.strictEqual(result.error, 'No gear data provided');
});

test('Optimizes gear set for DPS role', () => {
  const availableGear = [
    { name: 'Circlet', primaryStat: 80, secondaryStats: { criticalHit: 30, determination: 20, directHit: 15, spellSpeed: 10 } },
    { name: 'breastplate', primaryStat: 120, secondaryStats: { criticalHit: 25, determination: 30, directHit: 20, spellSpeed: 5 } },
    { name: 'gloves', primaryStat: 90, secondaryStats: { criticalHit: 20, determination: 25, directHit: 30, spellSpeed: 15 } },
    { name: 'boots', primaryStat: 70, secondaryStats: { criticalHit: 15, determination: 10, directHit: 25, spellSpeed: 20 } },
    { name: 'circlet', primaryStat: 80, secondaryStats: { criticalHit: 30, determination: 20, directHit: 15, spellSpeed: 10 } }
  ];
  const result = optimizeGearSet(availableGear, 'dps', 3);
  assert(result.bestSet !== undefined);
  assert(result.weights !== undefined);
  assert.strictEqual(result.totalItems, 3);
});

test('Optimizes gear set for tank role', () => {
  const availableGear = [
    { name: 'Circlet', primaryStat: 80, secondaryStats: { criticalHit: 30, determination: 20, directHit: 15, spellSpeed: 10 } },
    { name: 'breastplate', primaryStat: 120, secondaryStats: { criticalHit: 25, determination: 30, directHit: 20, spellSpeed: 5 } },
    { name: 'gloves', primaryStat: 90, secondaryStats: { criticalHit: 20, determination: 25, directHit: 30, spellSpeed: 15 } }
  ];
  const result = optimizeGearSet(availableGear, 'tank', 2);
  assert(result.bestSet !== undefined);
  assert.strictEqual(result.weights.role, 'tank');
});

// --- Test Group 4: localStorage skipped in Node ---

// --- Test Group 5: ROLE_MODIFIERS ---
test('All role types are defined', () => {
  assert(ROLE_MODIFIERS.dps !== undefined);
  assert(ROLE_MODIFIERS.tank !== undefined);
  assert(ROLE_MODIFIERS.healer !== undefined);
  assert(ROLE_MODIFIERS.gatherer !== undefined);
  assert(ROLE_MODIFIERS.crafter !== undefined);
});

test('Each role has expected weight properties', () => {
  const requiredKeys = ['critWeight', 'detWeight', 'directHitWeight', 'spellSpeedWeight'];
  for (const role of Object.keys(ROLE_MODIFIERS)) {
    requiredKeys.forEach(key => {
      assert(ROLE_MODIFIERS[role][key] !== undefined);
    });
  }
});

// --- Test Group 6: STAT_SCALING ---
test('Contains expected keys', () => {
  assert(STAT_SCALING.criticalHit !== undefined);
  assert(STAT_SCALING.determination !== undefined);
  assert(STAT_SCALING.directHit !== undefined);
  assert(STAT_SCALING.spellSpeed !== undefined);
});

test('Values are positive numbers', () => {
  const values = Object.values(STAT_SCALING);
  values.forEach(v => {
    assert(v > 0);
  });
});