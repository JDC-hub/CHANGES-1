import React, { useEffect, useState } from 'react';
import {
  GAME_DAILY_RESET_LABEL,
  getMsUntilNextDailyReset,
} from '../data/game/dailyTime';
import {
  GEAR_DUNGEON_EXTRA_CLAIM_COSTS,
  getGearDungeonClaimStatus,
} from '../data/gearDungeonClaims';
import type { GameState } from '../types/game';
import { ResourceSprite } from './ResourceArt';
import { Clock, Lock, PackageCheck, Sparkles } from './PixelUiIcons';
import { sound } from '../utils/sound';

const INK = '#0B0E14';

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Crisp pixel-art Mystery Chest with pulsing '?' seal (unopened -> shaking -> burst open) */
export const PixelMysteryChest: React.FC<{
  phase: 'closed' | 'opening' | 'opened';
  size?: number;
}> = ({ phase, size = 112 }) => {
  const isOpen = phase === 'opened';
  const isOpening = phase === 'opening';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 select-none overflow-visible ${
        isOpening
          ? 'animate-gacha-shake'
          : !isOpen
          ? 'animate-float-slow'
          : ''
      }`}
      aria-hidden="true"
    >
      {/* Radiance glow behind open chest */}
      {isOpen && (
        <g>
          <rect x="6" y="1" width="16" height="12" fill="#FDE047" opacity="0.28" />
          <rect x="9" y="3" width="10" height="9" fill="#FEF9C3" opacity="0.52" />
          <rect x="4" y="4" width="2" height="2" fill="#FEF08A" />
          <rect x="22" y="3" width="2" height="2" fill="#FEF08A" />
          <rect x="13" y="0" width="2" height="3" fill="#FFFFFF" />
        </g>
      )}

      {/* Ground shadow */}
      <rect x="4" y="24" width="20" height="2" fill="#000000" opacity="0.45" />

      {/* Chest Base */}
      <rect x="3" y="14" width="22" height="11" fill={INK} />
      <rect x="4" y="15" width="20" height="9" fill="#78350F" />
      <rect x="4" y="19" width="20" height="5" fill="#451A03" />
      {/* Gold iron straps */}
      <rect x="6" y="14" width="3" height="11" fill="#D97706" />
      <rect x="7" y="14" width="1" height="11" fill="#FDE047" />
      <rect x="19" y="14" width="3" height="11" fill="#D97706" />
      <rect x="20" y="14" width="1" height="11" fill="#FDE047" />
      <rect x="3" y="23" width="22" height="2" fill="#92400E" />
      <rect x="4" y="14" width="20" height="1" fill="#F59E0B" />

      {/* Interior dark/gold glow when open */}
      {isOpen && (
        <>
          <rect x="4" y="11" width="20" height="4" fill="#0B0E14" />
          <rect x="5" y="12" width="18" height="3" fill="#FDE047" />
          <rect x="7" y="11" width="14" height="2" fill="#FEF9C3" />
        </>
      )}

      {/* Chest Lid */}
      <g className={isOpen ? 'animate-mystery-lid-open' : ''}>
        <rect x="5" y="6" width="18" height="1" fill={INK} />
        <rect x="4" y="7" width="20" height="1" fill={INK} />
        <rect x="3" y="8" width="22" height="6" fill={INK} />
        <rect x="5" y="7" width="18" height="2" fill="#B45309" />
        <rect x="4" y="9" width="20" height="5" fill="#92400E" />
        <rect x="5" y="7" width="18" height="1" fill="#D97706" />
        {/* Lid Gold Straps */}
        <rect x="6" y="7" width="3" height="7" fill="#F59E0B" />
        <rect x="7" y="7" width="1" height="7" fill="#FEF08A" />
        <rect x="19" y="7" width="3" height="7" fill="#F59E0B" />
        <rect x="20" y="7" width="1" height="7" fill="#FEF08A" />
        {/* Front Rim Trim */}
        <rect x="3" y="13" width="22" height="1" fill="#F59E0B" />
        {/* Center Lock Plate */}
        <rect x="11" y="12" width="6" height="5" fill={INK} />
        <rect x="12" y="13" width="4" height="3" fill="#FDE047" />
        <rect x="13" y="14" width="2" height="1" fill={INK} />
      </g>

      {/* Big Glowing Pixel '?' Badge over unopened chest */}
      {!isOpen && (
        <g>
          <rect x="9" y="1" width="10" height="10" fill={INK} opacity="0.88" />
          <rect x="10" y="2" width="8" height="8" fill="#1E293B" />
          <rect x="10" y="2" width="8" height="1" fill="#FDE047" />
          <rect x="10" y="9" width="8" height="1" fill="#F59E0B" />
          {/* Pixel '?' glyph */}
          <rect x="12" y="3" width="4" height="1" fill="#FEF08A" />
          <rect x="15" y="4" width="1" height="2" fill="#FEF08A" />
          <rect x="13" y="5" width="2" height="1" fill="#FEF08A" />
          <rect x="13" y="6" width="1" height="1" fill="#FEF08A" />
          <rect x="13" y="8" width="1" height="1" fill="#FEF08A" />
        </g>
      )}
    </svg>
  );
};

interface DungeonMysteryChestPanelProps {
  state: GameState;
  title?: string;
  subtitle?: string;
  onAttemptClaim: () => boolean;
  onRevealComplete: () => void;
  onLeave: () => void;
  leaveLabel?: string;
}

export const DungeonMysteryChestPanel: React.FC<DungeonMysteryChestPanelProps> = ({
  state,
  title = 'Mystery Reward Chest',
  subtitle = 'Rewards are sealed inside until claimed.',
  onAttemptClaim,
  onRevealComplete,
  onLeave,
  leaveLabel = 'Leave Unopened',
}) => {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'opened'>('closed');
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const status = getGearDungeonClaimStatus(state);
  const msRemaining = getMsUntilNextDailyReset(state, nowMs);

  const handleClaimClick = () => {
    if (phase !== 'closed') return;
    if (!status.canAffordNext || status.nextMode === 'exhausted') return;
    const ok = onAttemptClaim();
    if (!ok) return;

    setPhase('opening');
    sound.playEggCrack(2);

    window.setTimeout(() => {
      setPhase('opened');
      sound.playChestFanfare();
      window.setTimeout(() => {
        onRevealComplete();
      }, 650);
    }, 680);
  };

  return (
    <div className="shrink-0 w-full rounded-none bg-[#0D121D] border-[3px] border-amber-400/80 shadow-[5px_5px_0_#000000] p-4 sm:p-5 relative">
      {/* Opening flash burst */}
      {phase === 'opened' && (
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden animate-gacha-burst z-20"
          style={{
            background: 'radial-gradient(circle, #FFFFFF 0%, rgba(253,224,71,0.55) 40%, transparent 72%)',
          }}
        />
      )}

      <div className="flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-7 relative z-10">
        {/* Left: Mystery Chest Animation Stage */}
        <div className="shrink-0 py-3.5 px-7 rounded-none bg-[#070A12] border-2 border-[#253147] flex flex-col items-center justify-center gap-2 min-w-[184px]">
          <PixelMysteryChest phase={phase} size={108} />
          {phase === 'closed' && (
            <div className="flex items-center gap-1.5 text-xs font-mono-num text-amber-200/90 bg-[#141B29] border border-amber-500/40 px-2.5 py-0.5">
              <span>Spoils:</span>
              <span className="font-extrabold text-amber-300">? ? ?</span>
            </div>
          )}
        </div>

        {/* Right: Title, Daily Claims & Action Buttons */}
        <div className="flex-1 min-w-0 w-full max-w-lg flex flex-col items-center md:items-start text-center md:text-left gap-3">
          <div className="space-y-0.5">
            <div className="text-base sm:text-lg font-extrabold font-pixel text-amber-300 flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{phase === 'opening' ? 'Unlocking Chest...' : phase === 'opened' ? 'Chest Opened!' : title}</span>
            </div>
            <p className="text-xs sm:text-sm font-pixel text-slate-300">
              {phase === 'closed' ? subtitle : 'Revealing your dungeon spoils...'}
            </p>
          </div>

          {/* Daily Claim Quota Readout */}
          <div className="w-full grid grid-cols-3 gap-2 text-xs font-mono-num">
            <div className="px-2.5 py-2 bg-[#121826] border-2 border-[#0B0E14] text-slate-200 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-pixel">Free</div>
              <div className="font-extrabold text-emerald-300 text-sm">
                {status.freeRemaining}/{status.freeMax}
              </div>
            </div>
            <div className="px-2.5 py-2 bg-[#121826] border-2 border-[#0B0E14] text-slate-200 text-center">
              <div className="text-[10px] text-slate-400 uppercase font-pixel">Extra</div>
              <div className="font-extrabold text-cyan-300 text-sm">
                {status.extraRemaining}/{status.extraMax}
              </div>
            </div>
            <div className="px-2.5 py-2 bg-[#121826] border-2 border-[#0B0E14] text-slate-200 text-center flex flex-col items-center justify-center">
              <div className="text-[10px] text-slate-400 uppercase font-pixel inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>Reset</span>
              </div>
              <div className="font-extrabold text-amber-200 text-xs sm:text-sm">{formatCountdown(msRemaining)}</div>
            </div>
          </div>

          {/* Incremental Extra Claim Cost Strip */}
          {status.nextMode === 'paid' && (
            <div className="flex items-center gap-2 text-xs font-mono-num text-slate-300 flex-wrap justify-center md:justify-start">
              <span>Extra Costs:</span>
              {GEAR_DUNGEON_EXTRA_CLAIM_COSTS.map((cost, idx) => {
                const isNext = idx === status.extraUsed;
                const isSpent = idx < status.extraUsed;
                return (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 border inline-flex items-center gap-1 ${
                      isNext
                        ? 'bg-amber-400/20 border-amber-400 text-amber-200 font-extrabold'
                        : isSpent
                        ? 'bg-slate-900 border-slate-800 text-slate-500 line-through'
                        : 'bg-[#121826] border-slate-700 text-slate-400'
                    }`}
                  >
                    <ResourceSprite kind="rerollCrystal" size={12} interactive={false} />
                    <span>{cost}</span>
                  </span>
                );
              })}
              <span className="text-cyan-300 font-bold">(You: {status.crystals})</span>
            </div>
          )}

          <div className="text-[11px] font-pixel text-slate-400">
            Daily reset: {GAME_DAILY_RESET_LABEL}
          </div>

          {/* Action Buttons */}
          {phase === 'closed' && (
            <div className="flex items-center justify-center md:justify-start gap-2.5 flex-wrap w-full pt-1">
              {status.nextMode === 'free' ? (
                <button
                  type="button"
                  onClick={handleClaimClick}
                  className="pixel-btn px-5 py-2.5 rounded-none bg-[#B9D86A] hover:brightness-105 border-2 border-[#0B0E14] text-[#0B0E14] text-sm font-extrabold font-pixel inline-flex items-center gap-2 cursor-pointer"
                >
                  <PackageCheck className="w-4 h-4" />
                  <span>Claim Chest (Free)</span>
                </button>
              ) : status.nextMode === 'paid' ? (
                <button
                  type="button"
                  disabled={!status.canAffordNext}
                  onClick={handleClaimClick}
                  className="pixel-btn px-5 py-2.5 rounded-none bg-amber-400 hover:brightness-105 disabled:opacity-45 border-2 border-[#0B0E14] text-[#0B0E14] text-sm font-extrabold font-pixel inline-flex items-center gap-2 cursor-pointer"
                >
                  <ResourceSprite kind="rerollCrystal" size={14} interactive={false} />
                  <span>Open Extra Claim ({status.nextExtraCost} Crystals)</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="px-5 py-2.5 rounded-none bg-slate-800 border-2 border-[#0B0E14] text-slate-400 text-sm font-extrabold font-pixel inline-flex items-center gap-2 opacity-80"
                >
                  <Lock className="w-4 h-4" />
                  <span>Daily Limit Reached ({status.totalUsed}/{status.totalMax})</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onLeave();
                }}
                className="pixel-btn px-4 py-2.5 rounded-none bg-[#1E2536] hover:bg-[#2B364F] border-2 border-[#0B0E14] text-slate-100 text-xs sm:text-sm font-extrabold font-pixel cursor-pointer"
              >
                {leaveLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
