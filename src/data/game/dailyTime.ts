import type { GameState } from '../../types/game';

/** Canonical single game timezone (UTC+8, no DST) and daily reset hour (7:00 AM). */
export const GAME_TIMEZONE = 'Asia/Manila';
export const GAME_TIMEZONE_OFFSET_MS = 8 * 60 * 60 * 1000;
export const GAME_DAILY_RESET_HOUR = 7;
export const GAME_TIMEZONE_LABEL = 'UTC+8';
export const GAME_DAILY_RESET_LABEL = '7:00 AM UTC+8';

const RESET_OFFSET_MS = GAME_DAILY_RESET_HOUR * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** Returns YYYY-MM-DD for the current game day, rolling over daily at 7:00 AM UTC+8. */
export function getTodayDayKey(nowMs = Date.now()): string {
  const shifted = new Date(nowMs + GAME_TIMEZONE_OFFSET_MS - RESET_OFFSET_MS);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const d = String(shifted.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getEffectiveDailyKey(
  state?: Pick<GameState, 'dailyRefreshSeed'> | null
): string {
  const seed = Math.max(0, Math.floor(state?.dailyRefreshSeed ?? 0));
  const day = getTodayDayKey();
  return seed > 0 ? `${day}#${seed}` : day;
}

/** Returns milliseconds until the next 7:00 AM UTC+8 daily reset (or active test timer). */
export function getMsUntilNextDailyReset(
  state?: Pick<GameState, 'dailyCustomResetAt'> | null,
  nowMs = Date.now()
): number {
  const custom = state?.dailyCustomResetAt;
  if (typeof custom === 'number' && custom > 0) {
    return Math.max(0, custom - nowMs);
  }
  const shiftedMs = nowMs + GAME_TIMEZONE_OFFSET_MS;
  const shiftedDate = new Date(shiftedMs);
  const todayResetShifted = Date.UTC(
    shiftedDate.getUTCFullYear(),
    shiftedDate.getUTCMonth(),
    shiftedDate.getUTCDate(),
    GAME_DAILY_RESET_HOUR,
    0,
    0,
    0
  );
  const nextResetShifted =
    shiftedMs < todayResetShifted ? todayResetShifted : todayResetShifted + DAY_MS;
  return Math.max(0, nextResetShifted - shiftedMs);
}

export function hashDailyString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function seededPickUnique<T>(pool: T[], count: number, seedStr: string): T[] {
  if (pool.length <= count) return pool;
  let s = hashDailyString(seedStr);
  const nextRand = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}
