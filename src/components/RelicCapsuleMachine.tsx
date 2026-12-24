import React, { useEffect, useMemo, useState } from 'react';
import {
  RELIC_SHARD_ASSEMBLY_COST,
  RelicContinentId,
  RelicDef,
  RelicRarity,
  getRelicStarUpgradeShardCost,
} from '../data/relicData';
import { RELIC_RARITY_STYLE, RelicSprite } from './RelicLogo';
import { ResourceSprite } from './ResourceArt';
import { PixelSparkleBadge } from './PixelGachaLogos';
import { RotateCcw, SkipForward, Sparkles, X } from './PixelUiIcons';
import { sound } from '../utils/sound';

const INK = '#0B0E14';

export const CAPSULE_PALETTE: Record<
  RelicRarity,
  {
    name: string;
    top: string;
    topLight: string;
    topShine: string;
    bot: string;
    botDark: string;
    rim: string;
    glow: string;
    auraBg: string;
    beam: string;
  }
> = {
  epic: {
    name: 'Violet Capsule',
    top: '#A855F7',
    topLight: '#C084FC',
    topShine: '#F3E8FF',
    bot: '#6B21A8',
    botDark: '#3B0764',
    rim: '#E9D5FF',
    glow: 'rgba(168, 85, 247, 0.72)',
    auraBg: 'rgba(88, 28, 135, 0.45)',
    beam: '#D8B4FE',
  },
  legendary: {
    name: 'Solar Gold Capsule',
    top: '#F59E0B',
    topLight: '#FCD34D',
    topShine: '#FEFCE8',
    bot: '#B45309',
    botDark: '#451A03',
    rim: '#FEF08A',
    glow: 'rgba(245, 158, 11, 0.78)',
    auraBg: 'rgba(120, 53, 15, 0.48)',
    beam: '#FDE047',
  },
  mythic: {
    name: 'Crimson Crown Capsule',
    top: '#F43F5E',
    topLight: '#FB7185',
    topShine: '#FFF1F2',
    bot: '#9F1239',
    botDark: '#4C0519',
    rim: '#FDE047',
    glow: 'rgba(244, 63, 94, 0.85)',
    auraBg: 'rgba(136, 19, 55, 0.52)',
    beam: '#FDA4AF',
  },
};

const VAULT_MACHINE_THEME: Record<
  RelicContinentId,
  {
    body: string;
    bodyDark: string;
    trim: string;
    trimLight: string;
    domeTint: string;
    chute: string;
    bulbA: string;
    bulbB: string;
  }
> = {
  water: {
    body: '#0E4A7A',
    bodyDark: '#082A47',
    trim: '#38BDF8',
    trimLight: '#BAE6FD',
    domeTint: '#E0F2FE',
    chute: '#071626',
    bulbA: '#FDE047',
    bulbB: '#38BDF8',
  },
  earth: {
    body: '#165E42',
    bodyDark: '#0C3625',
    trim: '#F59E0B',
    trimLight: '#FDE68A',
    domeTint: '#FEF3C7',
    chute: '#0A1C15',
    bulbA: '#FCD34D',
    bulbB: '#4ADE80',
  },
  air: {
    body: '#4338CA',
    bodyDark: '#231D6B',
    trim: '#E879F9',
    trimLight: '#FAE8FF',
    domeTint: '#F5F3FF',
    chute: '#141133',
    bulbA: '#FDE047',
    bulbB: '#7DD3FC',
  },
  fire: {
    body: '#9A241A',
    bodyDark: '#52110C',
    trim: '#FB923C',
    trimLight: '#FED7AA',
    domeTint: '#FFEDD5',
    chute: '#260A08',
    bulbA: '#FDE047',
    bulbB: '#FB7185',
  },
  free_city: {
    body: '#334155',
    bodyDark: '#1E293B',
    trim: '#F59E0B',
    trimLight: '#FEF08A',
    domeTint: '#E2E8F0',
    chute: '#0F172A',
    bulbA: '#FDE047',
    bulbB: '#38BDF8',
  },
  light_center: {
    body: '#78350F',
    bodyDark: '#451A03',
    trim: '#FDE047',
    trimLight: '#FEF9C3',
    domeTint: '#FEFCE8',
    chute: '#1C1917',
    bulbA: '#FFFFFF',
    bulbB: '#FDE047',
  },
};

/** Crisp pixel-art Capsule Egg (20x20 grid) colored by rarity */
export const PixelCapsuleEgg: React.FC<{
  rarity: RelicRarity;
  size?: number;
  cracked?: boolean;
  isOpen?: boolean;
  isShard?: boolean;
  className?: string;
}> = ({ rarity, size = 32, cracked = false, isOpen = false, isShard = false, className = '' }) => {
  const pal = CAPSULE_PALETTE[rarity];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 select-none overflow-visible ${className}`.trim()}
      aria-hidden="true"
    >
      {/* Top half dome */}
      <g className={isOpen ? 'animate-gacha-lid-pop' : ''}>
        <rect x="6" y="2" width="8" height="1" fill={INK} />
        <rect x="4" y="3" width="2" height="1" fill={INK} />
        <rect x="14" y="3" width="2" height="1" fill={INK} />
        <rect x="3" y="4" width="1" height="2" fill={INK} />
        <rect x="16" y="4" width="1" height="2" fill={INK} />
        <rect x="2" y="6" width="1" height="4" fill={INK} />
        <rect x="17" y="6" width="1" height="4" fill={INK} />

        {/* Dome fill */}
        <rect x="6" y="3" width="8" height="1" fill={pal.topLight} />
        <rect x="4" y="4" width="12" height="2" fill={pal.top} />
        <rect x="3" y="6" width="14" height="4" fill={pal.top} />
        <rect x="5" y="4" width="6" height="2" fill={pal.topLight} />
        <rect x="4" y="6" width="2" height="3" fill={pal.topLight} />
        {/* Glossy pixel highlight */}
        <rect x="5" y="5" width="3" height="1" fill={pal.topShine} />
        <rect x="4" y="6" width="1" height="2" fill={pal.topShine} />
        {/* Mythic crown sparkle accent on cap */}
        {rarity === 'mythic' && (
          <>
            <rect x="9" y="0" width="2" height="2" fill="#FDE047" />
            <rect x="7" y="1" width="1" height="1" fill="#FDE047" />
            <rect x="12" y="1" width="1" height="1" fill="#FDE047" />
          </>
        )}
        {/* Upper rim band */}
        <rect x="2" y="9" width="16" height="1" fill={pal.rim} />
        {isShard && (
          <rect x="12" y="5" width="2" height="3" fill="#67E8F9" />
        )}
        {cracked && !isOpen && (
          <>
            <rect x="8" y="6" width="1" height="2" fill="#FFFFFF" />
            <rect x="9" y="7" width="1" height="2" fill="#FFFFFF" />
            <rect x="10" y="5" width="1" height="2" fill="#FFFFFF" />
            <rect x="11" y="7" width="1" height="2" fill="#FFFFFF" />
          </>
        )}
      </g>

      {/* Bottom half base */}
      <g className={isOpen ? 'animate-gacha-base-drop' : ''}>
        <rect x="2" y="10" width="16" height="1" fill={INK} />
        <rect x="2" y="11" width="1" height="3" fill={INK} />
        <rect x="17" y="11" width="1" height="3" fill={INK} />
        <rect x="3" y="14" width="1" height="2" fill={INK} />
        <rect x="16" y="14" width="1" height="2" fill={INK} />
        <rect x="4" y="16" width="2" height="1" fill={INK} />
        <rect x="14" y="16" width="2" height="1" fill={INK} />
        <rect x="6" y="17" width="8" height="1" fill={INK} />

        {/* Lower shell fill */}
        <rect x="3" y="11" width="14" height="3" fill={pal.bot} />
        <rect x="4" y="14" width="12" height="2" fill={pal.bot} />
        <rect x="6" y="16" width="8" height="1" fill={pal.botDark} />
        <rect x="12" y="12" width="4" height="2" fill={pal.botDark} />
        <rect x="10" y="14" width="5" height="2" fill={pal.botDark} />
        {/* Seam center clasp */}
        <rect x="8" y="9" width="4" height="3" fill={INK} />
        <rect x="9" y="10" width="2" height="1" fill={pal.rim} />
        {cracked && !isOpen && (
          <>
            <rect x="9" y="11" width="1" height="2" fill="#FFFFFF" />
            <rect x="10" y="12" width="1" height="2" fill="#FFFFFF" />
          </>
        )}
      </g>
    </svg>
  );
};

/** Crisp pixel-art Gachapon Capsule Machine SVG */
export const PixelGachaponMachine: React.FC<{
  vaultId: RelicContinentId;
  state: 'idle' | 'cranking' | 'dispensing';
  size?: number;
  highlightRarity?: RelicRarity;
}> = ({ vaultId, state, size = 112, highlightRarity }) => {
  const theme = VAULT_MACHINE_THEME[vaultId] ?? VAULT_MACHINE_THEME.water;
  const isActive = state === 'cranking' || state === 'dispensing';
  const ballColors: { x: number; y: number; top: string; bot: string }[] = [
    { x: 14, y: 20, top: '#A855F7', bot: '#581C87' },
    { x: 21, y: 21, top: '#F59E0B', bot: '#92400E' },
    { x: 28, y: 20, top: '#F43F5E', bot: '#881337' },
    { x: 16, y: 14, top: '#F59E0B', bot: '#92400E' },
    { x: 24, y: 15, top: '#A855F7', bot: '#581C87' },
    { x: 11, y: 16, top: '#F43F5E', bot: '#881337' },
    { x: 30, y: 14, top: '#A855F7', bot: '#581C87' },
    { x: 20, y: 10, top: '#F43F5E', bot: '#881337' },
    { x: 13, y: 25, top: '#A855F7', bot: '#581C87' },
    { x: 19, y: 26, top: '#F43F5E', bot: '#881337' },
    { x: 26, y: 25, top: '#F59E0B', bot: '#92400E' },
  ];

  const dispensePal = highlightRarity ? CAPSULE_PALETTE[highlightRarity] : null;

  return (
    <svg
      width={size}
      height={Math.round(size * 1.18)}
      viewBox="0 0 48 56"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 select-none ${state === 'cranking' ? 'animate-gacha-rattle' : ''}`}
      aria-hidden="true"
    >
      {/* Top Crown Cap */}
      <rect x="13" y="1" width="22" height="2" fill={INK} />
      <rect x="11" y="3" width="26" height="4" fill={INK} />
      <rect x="14" y="2" width="20" height="2" fill={theme.trimLight} />
      <rect x="12" y="4" width="24" height="2" fill={theme.trim} />
      <rect x="16" y="4" width="16" height="1" fill={theme.trimLight} />
      {/* Marquee Bulbs */}
      <rect x="14" y="5" width="2" height="1" fill={theme.bulbA} className={isActive ? 'animate-gacha-bulb' : ''} />
      <rect x="19" y="5" width="2" height="1" fill={theme.bulbB} className={isActive ? 'animate-gacha-bulb' : ''} />
      <rect x="24" y="5" width="2" height="1" fill={theme.bulbA} className={isActive ? 'animate-gacha-bulb' : ''} />
      <rect x="29" y="5" width="2" height="1" fill={theme.bulbB} className={isActive ? 'animate-gacha-bulb' : ''} />
      <rect x="33" y="5" width="1" height="1" fill={theme.bulbA} className={isActive ? 'animate-gacha-bulb' : ''} />

      {/* Glass Dome Outer Frame */}
      <rect x="8" y="7" width="32" height="24" fill={INK} />
      <rect x="7" y="9" width="34" height="20" fill={INK} />
      <rect x="9" y="8" width="30" height="22" fill="#0F172A" />
      <rect x="8" y="10" width="32" height="18" fill="#162033" />
      {/* Subtle dome interior tint */}
      <rect x="10" y="9" width="28" height="20" fill={theme.domeTint} opacity="0.12" />

      {/* Capsules inside the glass dome */}
      <g className={state === 'cranking' ? 'animate-gacha-tumble' : ''}>
        {ballColors.map((b, idx) => (
          <g key={idx}>
            <rect x={b.x} y={b.y} width="5" height="5" fill={INK} />
            <rect x={b.x + 1} y={b.y + 1} width="3" height="2" fill={b.top} />
            <rect x={b.x + 1} y={b.y + 3} width="3" height="1" fill={b.bot} />
            <rect x={b.x + 1} y={b.y + 1} width="1" height="1" fill="#FFFFFF" opacity="0.8" />
          </g>
        ))}
      </g>

      {/* Glass Specular Reflections */}
      <rect x="10" y="10" width="2" height="7" fill="#FFFFFF" opacity="0.28" />
      <rect x="12" y="9" width="2" height="2" fill="#FFFFFF" opacity="0.32" />
      <rect x="35" y="12" width="1" height="12" fill="#FFFFFF" opacity="0.16" />

      {/* Middle Collar */}
      <rect x="6" y="30" width="36" height="4" fill={INK} />
      <rect x="7" y="31" width="34" height="2" fill={theme.trim} />
      <rect x="8" y="31" width="32" height="1" fill={theme.trimLight} />

      {/* Main Machine Housing */}
      <rect x="8" y="34" width="32" height="19" fill={INK} />
      <rect x="9" y="35" width="30" height="17" fill={theme.body} />
      <rect x="9" y="48" width="30" height="4" fill={theme.bodyDark} />
      <rect x="10" y="35" width="2" height="16" fill="#FFFFFF" opacity="0.12" />
      <rect x="36" y="35" width="2" height="16" fill={INK} opacity="0.28" />

      {/* Coin Slot Panel (Left) */}
      <rect x="12" y="37" width="8" height="8" fill={INK} />
      <rect x="13" y="38" width="6" height="6" fill="#1E293B" />
      <rect x="15" y="39" width="2" height="4" fill="#0B0E14" />
      <rect x="16" y="40" width="1" height="2" fill="#FDE047" opacity={isActive ? 1 : 0.4} />

      {/* Turn Crank Dial (Center-Right) */}
      <g className={state === 'cranking' ? 'animate-gacha-crank' : ''}>
        <rect x="24" y="37" width="10" height="10" fill={INK} />
        <rect x="25" y="38" width="8" height="8" fill="#E2E8F0" />
        <rect x="26" y="39" width="6" height="6" fill="#94A3B8" />
        {/* Horizontal crank bar */}
        <rect x="24" y="41" width="10" height="2" fill={INK} />
        <rect x="25" y="41.5" width="8" height="1" fill="#F8FAFC" />
        <rect x="28" y="40" width="2" height="4" fill={theme.trim} />
      </g>

      {/* Dispense Chute */}
      <rect x="14" y="45" width="11" height="7" fill={INK} />
      <rect x="15" y="46" width="9" height="5" fill={theme.chute} />
      <rect x="15" y="46" width="9" height="1" fill={theme.trim} opacity="0.7" />
      {/* Popped capsule peeking in chute */}
      {state === 'dispensing' && dispensePal && (
        <g>
          <rect x="17" y="46" width="5" height="5" fill={INK} />
          <rect x="18" y="47" width="3" height="2" fill={dispensePal.top} />
          <rect x="18" y="49" width="3" height="1" fill={dispensePal.bot} />
        </g>
      )}

      {/* Side Base Feet */}
      <rect x="6" y="52" width="36" height="3" fill={INK} />
      <rect x="7" y="53" width="34" height="1" fill={theme.trim} />
    </svg>
  );
};

export interface RelicCapsuleDisplayCard {
  id: string;
  relic: RelicDef;
  isNew: boolean;
  dustGained: number;
  kind?: 'whole' | 'shard';
  shardsGained?: number;
  batchCount: number;
}

interface RelicCapsuleOpeningModalProps {
  vaultId: RelicContinentId;
  bestRarity: RelicRarity;
  itemsCount: number;
  newCount: number;
  totalShardsGained: number;
  totalDustGained: number;
  cards: RelicCapsuleDisplayCard[];
  capsuleQueue: { rarity: RelicRarity; isShard: boolean }[];
  relicShards: Record<string, number>;
  relicsOwned: Record<string, number>;
  relicStars: Record<string, number>;
  onClose: () => void;
  onPullAgain?: () => void;
  pullAgainLabel?: string;
  pullAgainDisabled?: boolean;
  isAutoRolling?: boolean;
  onStopAuto?: () => void;
}

type AnimStage = 'cranking' | 'dispensing' | 'opening' | 'revealed';

export const RelicCapsuleOpeningModal: React.FC<RelicCapsuleOpeningModalProps> = ({
  vaultId,
  bestRarity,
  itemsCount,
  newCount,
  totalShardsGained,
  totalDustGained,
  cards,
  capsuleQueue,
  relicShards,
  relicsOwned,
  relicStars,
  onClose,
  onPullAgain,
  pullAgainLabel,
  pullAgainDisabled,
  isAutoRolling = false,
  onStopAuto,
}) => {
  const [stage, setStage] = useState<AnimStage>(isAutoRolling ? 'revealed' : 'cranking');
  const [runToken, setRunToken] = useState(0);
  const [cracked, setCracked] = useState(isAutoRolling);

  const pal = CAPSULE_PALETTE[bestRarity];

  const isBigReward = bestRarity === 'mythic' || bestRarity === 'legendary';

  const handleCloseModal = () => {
    if (isAutoRolling && onStopAuto) {
      onStopAuto();
    }
    onClose();
  };

  // Run crisp timed sequence: cranking -> dispensing -> opening -> revealed
  useEffect(() => {
    if (isAutoRolling) {
      setStage('revealed');
      setCracked(true);
      return;
    }
    setStage('cranking');
    setCracked(false);
    sound.playCoin();

    const t1 = window.setTimeout(() => {
      setStage('dispensing');
      sound.playClick();
    }, 620);

    const t2 = window.setTimeout(() => {
      setStage('opening');
      sound.playEggCrack(bestRarity === 'mythic' ? 2 : 1);
    }, 1260);

    const t3 = window.setTimeout(() => {
      setCracked(true);
      sound.playEggCrack(2);
    }, 1580);

    const t4 = window.setTimeout(() => {
      setStage('revealed');
      if (bestRarity === 'mythic') {
        sound.playChestFanfare();
      } else {
        sound.playEggHatch(isBigReward);
      }
    }, 1980);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [runToken, bestRarity, isBigReward, isAutoRolling]);

  const handleSkipOrReplay = () => {
    if (stage !== 'revealed') {
      sound.playClick();
      setCracked(true);
      setStage('revealed');
    } else {
      setRunToken((n) => n + 1);
    }
  };

  // Summary counts by rarity
  const rarityCounts = useMemo(() => {
    const counts: Record<RelicRarity, number> = { epic: 0, legendary: 0, mythic: 0 };
    for (const c of capsuleQueue) {
      counts[c.rarity] += 1;
    }
    return counts;
  }, [capsuleQueue]);

  return (
    <div
      className="fixed inset-0 z-[77] bg-black/82 flex items-center justify-center p-3 sm:p-4"
      onClick={() => {
        if (stage === 'revealed') handleCloseModal();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Relic Capsule Machine Reveal"
    >
      <div
        className="w-full max-w-xl max-h-[88vh] rounded-none bg-[#101521] border-[3px] p-4 flex flex-col gap-3 overflow-hidden relative"
        style={{
          borderColor: stage === 'revealed' || stage === 'opening' ? pal.top : '#F59E0B',
          boxShadow: `6px 6px 0 #000000, 0 0 28px ${stage === 'revealed' || stage === 'opening' ? pal.glow : 'rgba(245,158,11,0.3)'}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-2 border-b-2 border-[#1F293D] pb-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <PixelCapsuleEgg rarity={bestRarity} size={18} />
              <h3 className="text-sm font-extrabold font-pixel text-amber-200 tracking-wide truncate">
                {stage === 'cranking'
                  ? 'Turning Capsule Crank...'
                  : stage === 'dispensing'
                  ? 'Capsule Dropping!'
                  : stage === 'opening'
                  ? `Opening ${pal.name}!`
                  : `Capsule Vault Pull (${itemsCount})`}
              </h3>
            </div>
            {stage === 'revealed' && (
              <div className="text-[11px] font-mono-num text-slate-300 flex items-center gap-2 flex-wrap mt-0.5">
                <span className={newCount > 0 ? 'text-emerald-300 font-bold' : ''}>
                  {newCount > 0 ? `${newCount} New Whole` : '0 New Whole'}
                </span>
                {totalShardsGained > 0 && (
                  <span className="text-cyan-300 font-bold">· +{totalShardsGained} Shards</span>
                )}
                {totalDustGained > 0 && (
                  <span className="inline-flex items-center gap-1 text-amber-200 font-bold">
                    <span>·</span>
                    <ResourceSprite kind="relicDust" size={12} interactive={false} />
                    <span>+{totalDustGained} Dust</span>
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isAutoRolling && onStopAuto && (
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onStopAuto();
                }}
                className="pixel-btn px-2.5 py-1 rounded-none bg-rose-500 hover:bg-rose-400 border-2 border-[#0B0E14] text-white text-[10px] font-extrabold font-pixel inline-flex items-center gap-1 cursor-pointer animate-pulse"
              >
                <span>■ Stop Auto</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleSkipOrReplay}
              className="pixel-btn px-2.5 py-1 rounded-none bg-[#1B2436] hover:bg-[#27344E] border-2 border-[#0B0E14] text-slate-100 text-[10px] font-extrabold font-pixel inline-flex items-center gap-1 cursor-pointer"
            >
              {stage !== 'revealed' ? (
                <>
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>Skip</span>
                </>
              ) : (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close capsule reveal"
              className="pixel-btn w-7 h-7 rounded-none bg-[#1E2738] hover:bg-[#2D3B54] border-2 border-[#0B0E14] text-slate-100 inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* STAGE VIEW: Machine + Dropping/Cracking Capsule */}
        {stage !== 'revealed' ? (
          <div
            className="flex flex-col items-center justify-center py-6 px-3 rounded-none border-2 border-[#0B0E14] relative overflow-hidden min-h-[270px]"
            style={{
              background: `radial-gradient(circle at 50% 60%, ${pal.auraBg}, #090D16 74%)`,
            }}
            onClick={handleSkipOrReplay}
          >
            {/* Pixel burst flash during opening crack */}
            {stage === 'opening' && cracked && (
              <div
                className="absolute inset-0 pointer-events-none animate-gacha-burst flex items-center justify-center"
                style={{
                  background: `radial-gradient(circle, #FFFFFF 0%, ${pal.beam} 35%, transparent 72%)`,
                }}
              />
            )}

            {stage === 'cranking' && (
              <div className="flex flex-col items-center gap-3">
                <PixelGachaponMachine
                  vaultId={vaultId}
                  state="cranking"
                  size={132}
                  highlightRarity={bestRarity}
                />
                <div className="text-[11px] font-pixel text-amber-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Rolling {itemsCount} capsule{itemsCount > 1 ? 's' : ''}...</span>
                </div>
              </div>
            )}

            {stage === 'dispensing' && (
              <div className="flex flex-col items-center gap-3">
                <div className="relative flex flex-col items-center">
                  <div className="opacity-70 scale-90">
                    <PixelGachaponMachine
                      vaultId={vaultId}
                      state="dispensing"
                      size={92}
                      highlightRarity={bestRarity}
                    />
                  </div>
                  <div className="animate-gacha-drop -mt-4 relative z-10">
                    <PixelCapsuleEgg
                      rarity={bestRarity}
                      size={74}
                      isShard={capsuleQueue.length === 1 ? capsuleQueue[0].isShard : false}
                    />
                  </div>
                </div>
                <span
                  className="px-2.5 py-0.5 rounded-none border-2 border-[#0B0E14] text-[10px] font-extrabold font-pixel uppercase"
                  style={{ backgroundColor: pal.top, color: bestRarity === 'legendary' ? '#0B0E14' : '#FFFFFF' }}
                >
                  {pal.name}
                </span>
              </div>
            )}

            {stage === 'opening' && (
              <div className="flex flex-col items-center gap-3 relative z-10">
                <div className="relative flex items-center justify-center">
                  <div
                    className={`relative ${cracked ? '' : 'animate-gacha-shake'}`}
                    style={{ filter: `drop-shadow(0 0 18px ${pal.glow})` }}
                  >
                    <PixelCapsuleEgg
                      rarity={bestRarity}
                      size={112}
                      cracked
                      isOpen={cracked}
                    />
                  </div>
                  {cracked && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <PixelSparkleBadge size={54} />
                    </div>
                  )}
                </div>
                <div className="text-xs font-extrabold font-pixel tracking-wider uppercase" style={{ color: pal.topLight }}>
                  {cracked ? 'Unsealing Relics!' : `Best Drop: ${RELIC_RARITY_STYLE[bestRarity].label}`}
                </div>
              </div>
            )}

            <div className="mt-4 text-[10px] font-pixel text-slate-400">
              Tap anywhere to skip animation
            </div>
          </div>
        ) : (
          /* STAGE 4: REVEALED CAPSULE TRAY + RELIC CARDS */
          <>
            {/* Compact Capsule Color Breakdown Strip */}
            <div className="flex items-center justify-between gap-2 flex-wrap px-2.5 py-1.5 rounded-none bg-[#090D16] border-2 border-[#1F293D]">
              <div className="flex items-center gap-2.5 flex-wrap">
                {(['mythic', 'legendary', 'epic'] as RelicRarity[]).map((r) => (
                  <div
                    key={r}
                    className={`inline-flex items-center gap-1 text-[10px] font-extrabold font-mono-num ${
                      rarityCounts[r] > 0 ? RELIC_RARITY_STYLE[r].textClass : 'text-slate-600'
                    }`}
                  >
                    <PixelCapsuleEgg rarity={r} size={14} />
                    <span>
                      {RELIC_RARITY_STYLE[r].label} ×{rarityCounts[r]}
                    </span>
                  </div>
                ))}
              </div>
              {capsuleQueue.length > 1 && (
                <div className="flex items-center gap-0.5 max-w-[180px] overflow-hidden">
                  {capsuleQueue.slice(0, 12).map((cap, idx) => (
                    <PixelCapsuleEgg key={idx} rarity={cap.rarity} size={12} isShard={cap.isShard} />
                  ))}
                  {capsuleQueue.length > 12 && (
                    <span className="text-[9px] font-mono-num text-slate-400 ml-0.5">
                      +{capsuleQueue.length - 12}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Revealed Relic Grid */}
            <div className="overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2 pr-1">
              {cards.map((card, idx) => {
                const style = RELIC_RARITY_STYLE[card.relic.rarity];
                const capPal = CAPSULE_PALETTE[card.relic.rarity];
                const isWhole = (card.kind ?? 'whole') === 'whole';
                const totalShardsNow = relicShards[card.relic.id] ?? 0;
                const isOwned = (relicsOwned[card.relic.id] ?? 0) > 0;
                const curStars = isOwned ? relicStars[card.relic.id] ?? 0 : 0;
                const cost = isOwned
                  ? getRelicStarUpgradeShardCost(card.relic.rarity, curStars, card.relic.act) ??
                    RELIC_SHARD_ASSEMBLY_COST[card.relic.rarity]
                  : RELIC_SHARD_ASSEMBLY_COST[card.relic.rarity];

                return (
                  <div
                    key={`${card.id}_${card.kind ?? 'whole'}`}
                    className={`rounded-none p-2 border-2 flex items-center gap-2 relative animate-gacha-card-reveal ${
                      isWhole ? style.bgTop : 'bg-[#0E131F]'
                    } ${style.borderClass}`}
                    style={{
                      animationDelay: `${Math.min(idx * 35, 350)}ms`,
                      boxShadow: isWhole ? `0 0 10px ${capPal.glow}` : undefined,
                    }}
                  >
                    <div className="relative shrink-0">
                      <RelicSprite relicId={card.relic.id} size={30} />
                      <div className="absolute -bottom-1 -right-1">
                        <PixelCapsuleEgg rarity={card.relic.rarity} size={12} isShard={!isWhole} />
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-extrabold text-white truncate">
                        {card.relic.name}
                      </div>
                      <div className="text-[9px] font-mono-num flex items-center gap-1 flex-wrap mt-0.5">
                        {isWhole ? (
                          card.isNew ? (
                            <span className="text-emerald-300 font-extrabold">WHOLE · NEW</span>
                          ) : (card.shardsGained ?? 0) > 0 ? (
                            <span className="text-cyan-300 font-bold">
                              DUPE → +{card.shardsGained} Sh ({totalShardsNow}/{cost})
                            </span>
                          ) : (
                            <span className="text-amber-200 font-bold inline-flex items-center gap-0.5">
                              <ResourceSprite kind="relicDust" size={10} interactive={false} />
                              <span>+{card.dustGained}</span>
                            </span>
                          )
                        ) : card.dustGained > 0 ? (
                          <span className="text-amber-200 font-bold inline-flex items-center gap-0.5">
                            <ResourceSprite kind="relicDust" size={10} interactive={false} />
                            <span>+{card.dustGained} (MAX)</span>
                          </span>
                        ) : (
                          <span className="text-cyan-300 font-bold">
                            +{card.shardsGained ?? 1} Sh ({totalShardsNow}/{cost})
                          </span>
                        )}
                        {card.batchCount > 1 && (
                          <span className="text-slate-300 font-bold">×{card.batchCount}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Controls */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t-2 border-[#1F293D]">
              {isAutoRolling && onStopAuto && (
                <button
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    onStopAuto();
                  }}
                  className="pixel-btn px-3.5 py-1.5 rounded-none bg-rose-500 hover:bg-rose-400 border-2 border-[#0B0E14] text-white text-[11px] font-extrabold font-pixel cursor-pointer"
                >
                  ■ Stop Auto
                </button>
              )}
              {onPullAgain && pullAgainLabel && !isAutoRolling && (
                <button
                  type="button"
                  disabled={pullAgainDisabled}
                  onClick={() => {
                    onPullAgain();
                    setRunToken((n) => n + 1);
                  }}
                  className="pixel-btn px-3 py-1.5 rounded-none bg-amber-400 border-2 border-[#0B0E14] text-[#0B0E14] text-[11px] font-extrabold font-pixel disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <PixelCapsuleEgg rarity={bestRarity} size={14} />
                  <span>{pullAgainLabel}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleCloseModal}
                className="pixel-btn px-3.5 py-1.5 rounded-none bg-[#23304A] hover:bg-[#314264] border-2 border-[#0B0E14] text-white text-[11px] font-extrabold font-pixel cursor-pointer"
              >
                Done
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
