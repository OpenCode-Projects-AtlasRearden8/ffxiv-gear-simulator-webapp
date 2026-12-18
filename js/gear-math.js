/**
 * FFXIV Gear Math Logic
 * 
 * Calculates stat weights and optimizes gear sets for FFXIV jobs.
 * Designed for static web app with localStorage persistence.
 * 
 * Note: This uses original stat names and formulas only. No FFXIV game assets included.
 */

// Base stat modifiers per job role
export const ROLE_MODIFIERS = {
  dps: { critWeight: 1.0, detWeight: 0.85, directHitWeight: 0.95, spellSpeedWeight: 0.7 },
  tank: { critWeight: 0.6, detWeight: 1.2, directHitWeight: 0.7, spellSpeedWeight: 0.5 },
  healer: { critWeight: 0.85, detWeight: 1.0, directHitWeight: 0.9, spellSpeedWeight: 0.85 },
  gatherer: { critWeight: 1.1, detWeight: 0.9, directHitWeight: 0.8, spellSpeedWeight: 0.6 },
  crafter: { critWeight: 0.9, detWeight: 1.1, directHitWeight: 0.85, spellSpeedWeight: 0.7 }
};

// FFXIV stat scaling factors (approximate, based on game version 6.x+)
// These represent how much each secondary stat point contributes to final damage/healing
export const STAT_SCALING = {
  criticalHit: 0.032,    // ~3.2% damage increase per 1% crit chance
  directHit: 0.028,      // ~2.8% damage increase per 1% direct hit
  determination: 0.015,  // ~1.5% damage increase per 1% det
  spellSpeed: 0.0015,    // Reduces GCD; rough conversion
  tenacity: 0.012        // For tank mitigation
};

/**
 * Calculate effective stat weight for a given primary stat and role
 * @param {number} baseValue - The base primary stat value (e.g., STR, DEX, INT, MND)
 * @param {number} secondaryStats - Object with secondary stat values
 * @param {string} role - Job role: 'dps', 'tank', 'healer', 'gatherer', 'crafter'
 * @returns {number} Effective weighted value
 */
export function calculatePrimaryStatWeight(baseValue, secondaryStats, role = 'dps') {
  const modifier = ROLE_MODIFIERS[role] || ROLE_MODIFIERS.dps;
  // Primary stat contributes base value scaled by role modifier
  const primaryContribution = baseValue * 1.0; // 1.0 = full value
  
  // Secondary stat contributions
  const { critWeight, detWeight, directHitWeight, spellSpeedWeight } = modifier;
  const { criticalHit, directHit, determination, spellSpeed } = secondaryStats;
  
  const secondaryContribution = 
    (criticalHit * critWeight) +
    (directHit * directHitWeight) +
    (determination * detWeight) +
    (spellSpeed * spellSpeedWeight);
  
  return primaryContribution + secondaryContribution;
}

/**
 * Calculate overall stat weights for a gear set
 * @param {Object} gearSet - Array of gear items with primary and secondary stats
 * @param {string} role - Job role
 * @returns {Object} Normalized stat weights summing to 1.0
 */
export function calculateGearSetWeights(gearSet, role = 'dps') {
  let totalCrit = 0;
  let totalDet = 0;
  let totalDHT = 0;
  let totalSS = 0;
  
  const modifier = ROLE_MODIFIERS[role] || ROLE_MODIFIERS.dps;
  
  for (const item of gearSet) {
    totalCrit += (item.secondaryStats?.criticalHit ?? 0) * modifier.critWeight;
    totalDet += (item.secondaryStats?.determination ?? 0) * modifier.detWeight;
    totalDHT += (item.secondaryStats?.directHit ?? 0) * modifier.directHitWeight;
    totalSS += (item.secondaryStats?.spellSpeed ?? 0) * modifier.spellSpeedWeight;
  }
  
  const totalSecondary = totalCrit + totalDet + totalDHT + totalSS;
  
  return {
    criticalHit: totalSecondary > 0 ? totalCrit / totalSecondary : 0,
    determination: totalSecondary > 0 ? totalDet / totalSecondary : 0,
    directHit: totalSecondary > 0 ? totalDHT / totalSecondary : 0,
    spellSpeed: totalSecondary > 0 ? totalSS / totalSecondary : 0,
    overallWeight: totalSecondary > 0 ? 1 / totalSecondary : 0,
    role,
    totalSecondary,
    totalCrit,
    totalDet,
    totalDHT,
    totalSS
  };
}

/**
 * Optimize gear set for a given role by suggesting stat priorities
 * @param {Array<Object>} availableGear - Array of gear item objects
 * @param {string} role - Job role
 * @param {number} targetItemCount - Target number of items to include
 * @returns {Object} Optimization result with best set and weights
 */
export function optimizeGearSet(availableGear, role = 'dps', targetItemCount = 5) {
  if (!Array.isArray(availableGear) || availableGear.length === 0) {
    return { error: 'No gear data provided', weights: null };
  }
  
  const count = Math.min(targetItemCount, availableGear.length);
  let bestWeight = -Infinity;
  let bestSet = [];
  
  // Try all combinations of size `count` to find the optimal set
  function* combinations(arr, size) {
    if (size === 0) { yield []; return; }
    for (let i = 0; i < arr.length; i++) {
      const remaining = arr.slice(i + 1);
      for (const combo of combinations(remaining, size - 1)) {
        yield [arr[i], ...combo];
      }
    }
  }
  
  for (const combo of combinations(availableGear, count)) {
    const weights = calculateGearSetWeights(combo, role);
    const primaryStatValues = combo.reduce((sum, item) => sum + (item.primaryStat ?? 0), 0);
    const effectiveWeight = weights.overallWeight * primaryStatValues;
    
    if (effectiveWeight > bestWeight) {
      bestWeight = effectiveWeight;
      bestSet = combo;
    }
  }
  
  const finalWeights = calculateGearSetWeights(bestSet, role);
  
  return {
    bestSet,
    weights: finalWeights,
    totalItems: bestSet.length,
    optimizationMethod: 'brute-force combination search'
  };
}

/**
 * Save a gear set to localStorage
 * @param {string} key - Storage key
 * @param {Object} gearSet - Gear set object to save
 */
export function saveGearSet(key, gearSet) {
  try {
    localStorage.setItem(key, JSON.stringify(gearSet));
    return true;
  } catch (e) {
    console.error('Failed to save gear set to localStorage:', e);
    return false;
  }
}

/**
 * Load a gear set from localStorage
 * @param {string} key - Storage key
 * @returns {Object|null} Loaded gear set or null
 */
export function loadGearSet(key) {
  try {
    const data = localStorage.getItem(key);
    if (data === null) return null;
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load gear set from localStorage:', e);
    return null;
  }
}

/**
 * Export all math functions for browser global use
 */
if (typeof window !== 'undefined') {
  window.FFXIVGearMath = {
    calculatePrimaryStatWeight,
    calculateGearSetWeights,
    optimizeGearSet,
    saveGearSet,
    loadGearSet,
    ROLE_MODIFIERS,
    STAT_SCALING
  };
}