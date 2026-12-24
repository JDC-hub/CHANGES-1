import type { MaterialBag, OutpostDispatchMission } from '../types/game';

/**
 * Upside-Down realm and map flip interactions are intentionally disabled
 * since that realm is not part of the current Act I–II campaign.
 */
export const UPSIDE_DOWN_ENABLED = false;

// ============================================================
// Roving Map Encounters & Supply Convoys (Pelagos, Terravora & Aetheris)
// ============================================================
export interface RovingEncounterDef {
  id: string;
  title: string;
  region: 'pelagos' | 'terravora' | 'aetheris';
  kind: 'corsair' | 'shipwreck' | 'caravan' | 'sky_skiff';
  rewardGold: number;
  rewardOre: number;
  rewardDust: number;
  rewardKeys: number;
  description: string;
}

export const ROVING_ENCOUNTERS: RovingEncounterDef[] = [
  {
    id: 'pelagos_corsair_skiff',
    title: 'Corsair Supply Skiff',
    region: 'pelagos',
    kind: 'corsair',
    rewardGold: 420,
    rewardOre: 12,
    rewardDust: 18,
    rewardKeys: 1,
    description: 'Intercept a smuggler vessel drifting off Valenport shoals.',
  },
  {
    id: 'pelagos_sunken_wreck',
    title: 'Gilded Shipwreck Salvage',
    region: 'pelagos',
    kind: 'shipwreck',
    rewardGold: 360,
    rewardOre: 18,
    rewardDust: 24,
    rewardKeys: 1,
    description: 'Dive a tide-exposed hull before the next squall seals it.',
  },
  {
    id: 'terravora_sand_caravan',
    title: 'Sand-Caravan Ambush',
    region: 'terravora',
    kind: 'caravan',
    rewardGold: 780,
    rewardOre: 28,
    rewardDust: 36,
    rewardKeys: 2,
    description: 'Escort a Terravora ore wagon through Sunforge canyon raiders.',
  },
  {
    id: 'aetheris_storm_skiff',
    title: 'Storm-Sail Smuggler Skiff',
    region: 'aetheris',
    kind: 'sky_skiff',
    rewardGold: 1850,
    rewardOre: 45,
    rewardDust: 68,
    rewardKeys: 2,
    description: 'Board a rogue brass air-skiff drifting along the Zephyr slipstream.',
  },
  {
    id: 'aetheris_fallen_convoy',
    title: 'Cloudspire Relic Convoy',
    region: 'aetheris',
    kind: 'sky_skiff',
    rewardGold: 2400,
    rewardOre: 58,
    rewardDust: 85,
    rewardKeys: 3,
    description: 'Defend a Halcyon chime-barge crossing the Cloudspire aqueduct gap.',
  },
];

// ============================================================
// Outpost Dispatch Missions (Idle Mercenaries, Troops & Familiars)
// ============================================================
export interface OutpostDispatchTemplate {
  id: string;
  townId: string;
  title: string;
  durationSec: number;
  rewardGold: number;
  rewardDust: number;
  rewardReroll: number;
  rewardMineral?: keyof MaterialBag;
  rewardMineralAmt?: number;
  mineralLabel?: string;
}

export const OUTPOST_DISPATCH_TEMPLATES: OutpostDispatchTemplate[] = [
  {
    id: 'valenport_reef_run',
    townId: 'valenport',
    title: 'Pelagos Reef Sweep',
    durationSec: 120,
    rewardGold: 480,
    rewardDust: 20,
    rewardReroll: 1,
    rewardMineral: 'seaGlass',
    rewardMineralAmt: 3,
    mineralLabel: 'Sea Glass',
  },
  {
    id: 'terravora_ochre_patrol',
    townId: 'terravora',
    title: 'Ochre Canyon Convoy',
    durationSec: 180,
    rewardGold: 850,
    rewardDust: 35,
    rewardReroll: 2,
    rewardMineral: 'ochreShard',
    rewardMineralAmt: 3,
    mineralLabel: 'Ochre Shard',
  },
  {
    id: 'terravora_slag_expedition',
    townId: 'terravora',
    title: 'Slag Vein Survey',
    durationSec: 240,
    rewardGold: 1120,
    rewardDust: 48,
    rewardReroll: 2,
    rewardMineral: 'slagQuartz',
    rewardMineralAmt: 2,
    mineralLabel: 'Slag Quartz',
  },
  {
    id: 'aetheris_zephyr_patrol',
    townId: 'zephyr_haven',
    title: 'Zephyr Slipstream Patrol',
    durationSec: 240,
    rewardGold: 2200,
    rewardDust: 75,
    rewardReroll: 3,
    rewardMineral: 'refinedOre',
    rewardMineralAmt: 6,
    mineralLabel: 'Refined Ore',
  },
  {
    id: 'aetheris_cloudspire_salvage',
    townId: 'cloudspire_citadel',
    title: 'Cloudspire Belfry Salvage',
    durationSec: 300,
    rewardGold: 3100,
    rewardDust: 105,
    rewardReroll: 4,
    rewardMineral: 'basaltCore',
    rewardMineralAmt: 2,
    mineralLabel: 'Basalt Core',
  },
];

export function getScaledRovingEncounterRewards(
  enc: RovingEncounterDef,
  heroLevel = 1
): { gold: number; ore: number; dust: number; keys: number } {
  const lv = Math.max(1, Math.floor(heroLevel));
  const actMult = lv >= 76 ? 3.2 : lv >= 31 ? 1.85 : 1.0;
  const lvMult = 1 + Math.max(0, lv - (lv >= 76 ? 75 : lv >= 31 ? 30 : 1)) * 0.03;
  const mult = actMult * lvMult;
  return {
    gold: Math.round(enc.rewardGold * mult),
    ore: Math.round(enc.rewardOre * (1 + Math.max(0, lv - 1) * 0.025)),
    dust: Math.round(enc.rewardDust * (lv >= 76 ? 2.4 : lv >= 31 ? 1.55 : 1.0)),
    keys: Math.min(6, enc.rewardKeys + (lv >= 76 ? 2 : lv >= 31 ? 1 : 0)),
  };
}

export function createOutpostDispatch(
  template: OutpostDispatchTemplate,
  assignedLabel: string,
  now = Date.now(),
  heroLevel = 1
): OutpostDispatchMission {
  const lv = Math.max(1, Math.floor(heroLevel));
  const goldMult = lv >= 76 ? 3.2 : lv >= 31 ? 1.85 : 1.0;
  const dustMult = lv >= 76 ? 2.3 : lv >= 31 ? 1.5 : 1.0;
  const rerollBonus = lv >= 76 ? 2 : lv >= 31 ? 1 : 0;
  const mineralMult = lv >= 76 ? 2.0 : lv >= 31 ? 1.4 : 1.0;
  return {
    id: `disp_${template.id}_${now}`,
    townId: template.townId,
    title: template.title,
    durationSec: template.durationSec,
    startedAt: now,
    completesAt: now + template.durationSec * 1000,
    rewardGold: Math.round(template.rewardGold * goldMult),
    rewardDust: Math.round(template.rewardDust * dustMult),
    rewardReroll: template.rewardReroll + rerollBonus,
    rewardMineral: template.rewardMineral,
    rewardMineralAmt: template.rewardMineralAmt
      ? Math.round(template.rewardMineralAmt * mineralMult)
      : undefined,
    assignedLabel,
  };
}

// ============================================================
// Town Siege / Caravan Defense Regional Passive Bonus
// ============================================================
export function getTownSiegeBonusPct(wins: number): number {
  return Math.min(35, Math.max(0, wins) * 3);
}
