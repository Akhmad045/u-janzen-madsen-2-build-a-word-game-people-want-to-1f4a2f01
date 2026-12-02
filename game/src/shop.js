// The between-days shop: five upgrades, bought with coins earned at the forge.
// Each upgrade has a level cap; buying past it is refused.
export const UPGRADES = [
  {
    id: 'rack',
    name: 'Wider Rack',
    desc: '+1 letter tile in hand',
    cost: 40,
    max: 2,
    apply: (u) => { u.rackBonus += 1; },
  },
  {
    id: 'reforge',
    name: 'Cheap Reforge',
    desc: 'reforging letters costs 40% less ink',
    cost: 50,
    max: 1,
    apply: (u) => { u.reforgeDiscount = true; },
  },
  {
    id: 'wild',
    name: 'Wild Tile',
    desc: 'start each day with a ★ wild tile',
    cost: 60,
    max: 1,
    apply: (u) => { u.wildsPerDay += 1; },
  },
  {
    id: 'calm',
    name: 'Calm Customers',
    desc: 'customers wait +15s longer',
    cost: 45,
    max: 1,
    apply: (u) => { u.patienceBonus += 15; },
  },
  {
    id: 'heart',
    name: 'Spare Heart',
    desc: '+1 heart (max 5)',
    cost: 70,
    max: 2,
    apply: (u) => { u.extraHearts += 1; },
  },
];

export function freshUpgrades() {
  return { rackBonus: 0, reforgeDiscount: false, wildsPerDay: 0, patienceBonus: 0, extraHearts: 0 };
}

export function freshLevels() {
  const levels = {};
  for (const u of UPGRADES) levels[u.id] = 0;
  return levels;
}

/** Can `state` buy upgrade `id`? Returns { ok } or { ok: false, reason }. */
export function canBuy(state, id) {
  const def = UPGRADES.find((u) => u.id === id);
  if (!def) return { ok: false, reason: 'No such upgrade.' };
  if (state.levels[id] >= def.max) return { ok: false, reason: `${def.name} is already at its best.` };
  if (state.coins < def.cost) return { ok: false, reason: `Need ${def.cost} coins — you hold ${state.coins}.` };
  return { ok: true, def };
}

/** Buy upgrade `id`: deduct coins, raise the level, apply the effect. */
export function buyUpgrade(state, id) {
  const check = canBuy(state, id);
  if (!check.ok) return check;
  state.coins -= check.def.cost;
  state.levels[id] += 1;
  check.def.apply(state.upgrades);
  return { ok: true, def: check.def };
}
