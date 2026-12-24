import type { GameState } from '../types/game';
import { getEffectiveDailyKey } from './game/dailyTime';

export const GEAR_DUNGEON_FREE_DAILY_CLAIMS = 5;
export const GEAR_DUNGEON_MAX_EXTRA_CLAIMS = 3;
export const GEAR_DUNGEON_TOTAL_DAILY_CLAIMS =
  GEAR_DUNGEON_FREE_DAILY_CLAIMS + GEAR_DUNGEON_MAX_EXTRA_CLAIMS;

/** Incremental Crystal cost for each additional paid Gear Dungeon reward claim (1st, 2nd, 3rd). */
export const GEAR_DUNGEON_EXTRA_CLAIM_COSTS: readonly [number, number, number] = [3, 6, 12];

export type GearDungeonClaimMode = 'free' | 'paid' | 'exhausted';

export interface GearDungeonClaimStatus {
  dayKey: string;
  freeUsed: number;
  freeRemaining: number;
  freeMax: number;
  extraUsed: number;
  extraRemaining: number;
  extraMax: number;
  totalUsed: number;
  totalRemaining: number;
  totalMax: number;
  nextMode: GearDungeonClaimMode;
  nextExtraCost: number | null;
  canAffordNext: boolean;
  crystals: number;
}

export function getGearDungeonClaimStatus(
  state: Pick<
    GameState,
    'dailyRefreshSeed' | 'dungeonClaimsDay' | 'dungeonFreeClaimsUsed' | 'dungeonExtraClaimsUsed' | 'rerollTokens'
  >
): GearDungeonClaimStatus {
  const dayKey = getEffectiveDailyKey(state);
  const sameDay = state.dungeonClaimsDay === dayKey;
  const freeUsed = sameDay
    ? Math.max(0, Math.min(GEAR_DUNGEON_FREE_DAILY_CLAIMS, Math.floor(state.dungeonFreeClaimsUsed ?? 0)))
    : 0;
  const extraUsed = sameDay
    ? Math.max(0, Math.min(GEAR_DUNGEON_MAX_EXTRA_CLAIMS, Math.floor(state.dungeonExtraClaimsUsed ?? 0)))
    : 0;

  const freeRemaining = Math.max(0, GEAR_DUNGEON_FREE_DAILY_CLAIMS - freeUsed);
  const extraRemaining = Math.max(0, GEAR_DUNGEON_MAX_EXTRA_CLAIMS - extraUsed);
  const totalUsed = freeUsed + extraUsed;
  const totalRemaining = freeRemaining + extraRemaining;
  const crystals = Math.max(0, Math.floor(state.rerollTokens ?? 0));

  let nextMode: GearDungeonClaimMode = 'exhausted';
  let nextExtraCost: number | null = null;
  let canAffordNext = false;

  if (freeRemaining > 0) {
    nextMode = 'free';
    canAffordNext = true;
  } else if (extraRemaining > 0) {
    nextMode = 'paid';
    nextExtraCost = GEAR_DUNGEON_EXTRA_CLAIM_COSTS[extraUsed] ?? GEAR_DUNGEON_EXTRA_CLAIM_COSTS[2];
    canAffordNext = crystals >= nextExtraCost;
  }

  return {
    dayKey,
    freeUsed,
    freeRemaining,
    freeMax: GEAR_DUNGEON_FREE_DAILY_CLAIMS,
    extraUsed,
    extraRemaining,
    extraMax: GEAR_DUNGEON_MAX_EXTRA_CLAIMS,
    totalUsed,
    totalRemaining,
    totalMax: GEAR_DUNGEON_TOTAL_DAILY_CLAIMS,
    nextMode,
    nextExtraCost,
    canAffordNext,
    crystals,
  };
}

export type ConsumeDungeonClaimResult =
  | {
      ok: true;
      mode: 'free' | 'paid';
      paidCrystals: number;
      patch: Partial<GameState>;
    }
  | {
      ok: false;
      reason: 'exhausted' | 'insufficient_crystals';
      requiredCrystals?: number;
    };

/** Pure helper that validates and computes the state patch for opening 1 Gear Dungeon reward chest. */
export function computeGearDungeonClaimPatch(state: GameState): ConsumeDungeonClaimResult {
  const status = getGearDungeonClaimStatus(state);
  if (status.nextMode === 'exhausted') {
    return { ok: false, reason: 'exhausted' };
  }
  if (status.nextMode === 'paid') {
    const cost = status.nextExtraCost ?? 0;
    if (status.crystals < cost) {
      return { ok: false, reason: 'insufficient_crystals', requiredCrystals: cost };
    }
    return {
      ok: true,
      mode: 'paid',
      paidCrystals: cost,
      patch: {
        dungeonClaimsDay: status.dayKey,
        dungeonFreeClaimsUsed: status.freeUsed,
        dungeonExtraClaimsUsed: status.extraUsed + 1,
        rerollTokens: status.crystals - cost,
      },
    };
  }
  return {
    ok: true,
    mode: 'free',
    paidCrystals: 0,
    patch: {
      dungeonClaimsDay: status.dayKey,
      dungeonFreeClaimsUsed: status.freeUsed + 1,
      dungeonExtraClaimsUsed: status.extraUsed,
    },
  };
}
