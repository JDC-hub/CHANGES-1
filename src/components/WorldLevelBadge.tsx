import React, { useEffect, useState } from 'react';
import {
  PixelCloseGlyph,
  PixelIcon,
  PixelQuestionGlyph,
} from './PixelGuideButton';
import {
  WORLD_LEVEL_ORDER,
  getWorldLevelDisplay,
  getWorldLevelTierMeta,
  type WorldLevelTier,
} from '../data/worldLevelData';
import { sound } from '../utils/sound';

interface WorldLevelCrestProps {
  tier: WorldLevelTier;
  roman: string;
  size?: number;
}

const TIER_PALETTE: Record<
  WorldLevelTier,
  { outer: string; inner: string; core: string; glow: string; rim: string; text: string }
> = {
  1: {
    outer: '#0ea5e9',
    inner: '#0c4a6e',
    core: '#38bdf8',
    glow: 'rgba(56,189,248,0.45)',
    rim: '#bae6fd',
    text: '#f0f9ff',
  },
  2: {
    outer: '#06b6d4',
    inner: '#164e63',
    core: '#22d3ee',
    glow: 'rgba(34,211,238,0.5)',
    rim: '#a5f3fc',
    text: '#ecfeff',
  },
  3: {
    outer: '#f59e0b',
    inner: '#78350f',
    core: '#fbbf24',
    glow: 'rgba(245,158,11,0.5)',
    rim: '#fde68a',
    text: '#fffbeb',
  },
  4: {
    outer: '#f97316',
    inner: '#7c2d12',
    core: '#fb923c',
    glow: 'rgba(249,115,22,0.55)',
    rim: '#fed7aa',
    text: '#fff7ed',
  },
  5: {
    outer: '#8b5cf6',
    inner: '#4c1d95',
    core: '#a78bfa',
    glow: 'rgba(167,139,250,0.55)',
    rim: '#ddd6fe',
    text: '#f5f3ff',
  },
  6: {
    outer: '#e11d48',
    inner: '#881337',
    core: '#fb7185',
    glow: 'rgba(244,63,94,0.6)',
    rim: '#fecdd3',
    text: '#fff1f2',
  },
};

// 9-row crisp pixel Roman numerals rendered on a 48x48 pixel grid (2px-thick stems, distinct gaps)
const PIXEL_ROMAN: Record<string, readonly string[]> = {
  I: [
    '111111',
    '001100',
    '001100',
    '001100',
    '001100',
    '001100',
    '001100',
    '001100',
    '111111',
  ],
  II: [
    '1111001111',
    '0110000110',
    '0110000110',
    '0110000110',
    '0110000110',
    '0110000110',
    '0110000110',
    '0110000110',
    '1111001111',
  ],
  III: [
    '11110111101111',
    '01100011000110',
    '01100011000110',
    '01100011000110',
    '01100011000110',
    '01100011000110',
    '01100011000110',
    '01100011000110',
    '11110111101111',
  ],
  IV: [
    '111100110000011',
    '011000110000011',
    '011000011000110',
    '011000011000110',
    '011000011000110',
    '011000001101100',
    '011000001101100',
    '011000000111000',
    '111100000010000',
  ],
  V: [
    '110000011',
    '110000011',
    '011000110',
    '011000110',
    '011000110',
    '001101100',
    '001101100',
    '000111000',
    '000010000',
  ],
  VI: [
    '110000011001111',
    '110000011000110',
    '011000110000110',
    '011000110000110',
    '011000110000110',
    '001101100000110',
    '001101100000110',
    '000111000000110',
    '000010000001111',
  ],
};

const PixelRomanGlyph: React.FC<{ roman: string; fill: string }> = ({ roman, fill }) => {
  const rows = PIXEL_ROMAN[roman] ?? PIXEL_ROMAN.I;
  const w = rows[0].length;
  const h = rows.length;
  const startX = Math.round((48 - w) / 2);
  const startY = Math.round((48 - h) / 2);
  return (
    <g>
      {rows.map((row, ry) =>
        row.split('').map((ch, rx) =>
          ch === '1' ? (
            <React.Fragment key={`${ry}-${rx}`}>
              <rect x={startX + rx + 1} y={startY + ry + 1} width="1" height="1" fill="#0B0E14" />
              <rect x={startX + rx} y={startY + ry + 1} width="1" height="1" fill="#0B0E14" />
              <rect x={startX + rx} y={startY + ry} width="1" height="1" fill={fill} />
            </React.Fragment>
          ) : null,
        ),
      )}
    </g>
  );
};

/**
 * Crisp pixel-art heraldic crest for World Level Tiers I–VI.
 * Distinct silhouette flourishes escalate from Tier I up to Tier VI.
 */
export const WorldLevelCrest: React.FC<WorldLevelCrestProps> = ({
  tier,
  roman,
  size = 44,
}) => {
  const pal = TIER_PALETTE[tier];
  const glowStyle = { filter: `drop-shadow(0 0 6px ${pal.glow})` };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      shapeRendering="crispEdges"
      style={glowStyle}
      className="pixelated shrink-0 select-none"
      aria-hidden="true"
    >
      <g transform="scale(2)">
        {/* Escalating pixel wings for Tiers V–VI */}
        {tier >= 5 && (
          <>
            <rect x="0" y="9" width="3" height="2" fill={pal.outer} />
            <rect x="1" y="11" width="3" height="2" fill={pal.rim} />
            <rect x="2" y="13" width="2" height="2" fill={pal.outer} />
            <rect x="21" y="9" width="3" height="2" fill={pal.outer} />
            <rect x="20" y="11" width="3" height="2" fill={pal.rim} />
            <rect x="20" y="13" width="2" height="2" fill={pal.outer} />
          </>
        )}

        {/* Pixel cardinal rays for Tiers II–VI */}
        {tier >= 2 && (
          <>
            <rect x="11" y="1" width="2" height="2" fill={pal.rim} />
            <rect x="11" y="21" width="2" height="2" fill={pal.rim} />
            <rect x="1" y="11" width="2" height="2" fill={pal.rim} />
            <rect x="21" y="11" width="2" height="2" fill={pal.rim} />
          </>
        )}

        {/* Diagonal starburst spikes for Tiers III–VI */}
        {tier >= 3 && (
          <>
            <rect x="3" y="4" width="2" height="2" fill={pal.outer} />
            <rect x="19" y="4" width="2" height="2" fill={pal.outer} />
            <rect x="3" y="18" width="2" height="2" fill={pal.outer} />
            <rect x="19" y="18" width="2" height="2" fill={pal.outer} />
          </>
        )}

        {/* Crown spikes for Tiers IV–VI */}
        {tier >= 4 && (
          <>
            <rect x="7" y="2" width="2" height="3" fill={tier === 6 ? '#FDE047' : pal.rim} />
            <rect x="11" y="0" width="2" height="5" fill={tier === 6 ? '#FDE047' : pal.rim} />
            <rect x="15" y="2" width="2" height="3" fill={tier === 6 ? '#FDE047' : pal.rim} />
            <rect x="7" y="4" width="10" height="1" fill="#0B0E14" />
          </>
        )}

        {/* Outer ink border octagon */}
        <rect x="7" y="4" width="10" height="16" fill="#0B0E14" />
        <rect x="5" y="6" width="14" height="12" fill="#0B0E14" />
        <rect x="4" y="8" width="16" height="8" fill="#0B0E14" />

        {/* Outer metallic rim */}
        <rect x="8" y="5" width="8" height="14" fill={pal.rim} />
        <rect x="6" y="7" width="12" height="10" fill={pal.rim} />
        <rect x="5" y="9" width="14" height="6" fill={pal.rim} />

        {/* Main shield color */}
        <rect x="8" y="6" width="8" height="12" fill={pal.outer} />
        <rect x="6" y="8" width="12" height="8" fill={pal.outer} />

        {/* Inner deep jewel recess (slightly wider to give VI & IV clean padding) */}
        <rect x="8" y="7" width="8" height="10" fill={pal.inner} />
        <rect x="6.5" y="8" width="11" height="8" fill={pal.inner} />
        <rect x="9" y="7" width="4" height="2" fill={pal.core} opacity="0.5" />

        {/* Tier VI golden corner jewels */}
        {tier === 6 && (
          <>
            <rect x="11" y="5" width="2" height="2" fill="#FDE047" />
            <rect x="5" y="11" width="2" height="2" fill="#FDE047" />
            <rect x="17" y="11" width="2" height="2" fill="#FDE047" />
          </>
        )}
      </g>

      <PixelRomanGlyph roman={roman} fill={pal.text} />
    </svg>
  );
};

interface WorldLevelBadgeProps {
  heroLevel: number;
  worldLevelOffset?: number;
  onToggleWorldLevel?: () => void;
}

export const WorldLevelBadge: React.FC<WorldLevelBadgeProps> = ({
  heroLevel,
  worldLevelOffset = 0,
  onToggleWorldLevel,
}) => {
  const [infoOpen, setInfoOpen] = useState(false);
  const info = getWorldLevelDisplay(heroLevel, worldLevelOffset);
  const pal = TIER_PALETTE[info.tier];

  useEffect(() => {
    if (!infoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInfoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [infoOpen]);

  return (
    <>
      <div
        className="px-2.5 py-1.5 rounded-none bg-[#0D121B]/95 border-[3px] text-white flex items-center gap-2"
        style={{
          borderColor: pal.outer,
          boxShadow: `4px 4px 0 #000000, inset 0 0 0 1px rgba(255,255,255,0.14)`,
        }}
      >
        <WorldLevelCrest tier={info.tier} roman={info.roman} size={42} />

        <div className="min-w-0 leading-tight flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] sm:text-xs font-extrabold font-pixel tracking-wide text-slate-50 whitespace-nowrap">
              World Level {info.tier}
            </span>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setInfoOpen(true);
              }}
              aria-label="About World Level System"
              title="About World Level"
              className="w-5 h-5 rounded-none bg-[#1B2436] hover:bg-[#27344E] border-2 border-[#0B0E14] text-slate-100 inline-flex items-center justify-center shrink-0 shadow-[2px_2px_0_#0B0E14,inset_1px_1px_0_rgba(255,255,255,0.22)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_#0B0E14] transition-colors cursor-pointer"
            >
              <PixelQuestionGlyph size={9} color={pal.rim} />
            </button>
          </div>
          <div className="text-[10px] text-slate-400 font-mono-num whitespace-nowrap mt-0.5">
            {info.levelRange}
            {info.isLowered ? ' · Lowered' : ''}
          </div>
          {info.canLower && onToggleWorldLevel && (
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onToggleWorldLevel();
              }}
              className="mt-1 px-1.5 py-0.5 rounded-none bg-[#1B2436] hover:bg-[#27344E] border-2 border-[#0B0E14] shadow-[2px_2px_0_#000,inset_1px_1px_0_rgba(255,255,255,0.16)] text-[9px] font-bold font-pixel text-slate-100 transition-colors inline-flex items-center gap-1 cursor-pointer"
              title={
                info.isLowered
                  ? `Restore World Level ${info.maxTier}`
                  : `Lower World Level to ${info.maxTier - 1}`
              }
            >
              {info.isLowered ? `↑ WL ${info.maxTier}` : `↓ WL ${info.maxTier - 1}`}
            </button>
          )}
        </div>
      </div>

      {infoOpen && (
        <div
          className="fixed inset-0 z-[120] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setInfoOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="World Level System Guide"
        >
          <div
            className="w-full max-w-md rounded-none bg-[#101622] border-[3px] border-[#0B0E14] shadow-[6px_6px_0_#000000,inset_0_0_0_2px_rgba(255,255,255,0.08)] overflow-hidden text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="px-4 py-3 bg-[#0B0F18] border-b-[3px] border-[#0B0E14] flex items-center justify-between gap-3"
              style={{ boxShadow: `inset 0 -2px 0 ${pal.outer}88` }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <WorldLevelCrest tier={info.tier} roman={info.roman} size={38} />
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-extrabold font-pixel text-white tracking-wide">
                    World Level System
                  </h2>
                  <p className="text-[10px] font-pixel text-slate-400">
                    Current: World Level {info.tier} ({info.levelRange})
                    {info.isLowered ? ' · Lowered' : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                className="w-7 h-7 rounded-none bg-[#1E2738] hover:bg-[#2C3952] border-2 border-[#0B0E14] inline-flex items-center justify-center shrink-0 shadow-[2px_2px_0_#000] cursor-pointer"
                aria-label="Close World Level guide"
              >
                <PixelCloseGlyph size={10} color="#e2e8f0" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3 max-h-[75vh] overflow-y-auto">
              <p className="text-xs font-pixel text-slate-200 leading-relaxed">
                Your <strong className="text-white">World Level</strong> rises automatically as
                your hero grows stronger, keeping battles, raids, and earlier continents like
                Pelagos engaging instead of trivial.
              </p>

              <div className="grid grid-cols-1 gap-2 text-xs">
                <div className="flex items-start gap-2.5 p-2.5 rounded-none bg-[#0B101A] border-2 border-[#253147] shadow-[inset_1px_1px_0_rgba(255,255,255,0.05)]">
                  <div className="w-6 h-6 rounded-none bg-[#151D2D] border-2 border-[#0B0E14] flex items-center justify-center shrink-0 mt-0.5">
                    <PixelIcon kind="sword" color="#fb7185" size={14} />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold font-pixel text-white tracking-wide">
                      Dynamic Challenge
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug mt-0.5">
                      Enemies across Story Mode, older regions, Mercenaries, and Faction Wars adapt
                      to your World Level tier. Higher Mercenary Seals remain even fiercer than lower
                      ones. Solo Towers, Gear Dungeons, and Chaos Ascent use their own fixed or
                      selected difficulties instead.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2.5 rounded-none bg-[#0B101A] border-2 border-[#253147] shadow-[inset_1px_1px_0_rgba(255,255,255,0.05)]">
                  <div className="w-6 h-6 rounded-none bg-[#151D2D] border-2 border-[#0B0E14] flex items-center justify-center shrink-0 mt-0.5">
                    <PixelIcon kind="star" color="#fcd34d" size={14} />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold font-pixel text-white tracking-wide">
                      Greater Spoils
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug mt-0.5">
                      Higher World Levels yield richer Gold, Experience, and Star Shards across
                      victories so revisiting past lands stays worthwhile.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2.5 rounded-none bg-[#0B101A] border-2 border-[#253147] shadow-[inset_1px_1px_0_rgba(255,255,255,0.05)]">
                  <div className="w-6 h-6 rounded-none bg-[#151D2D] border-2 border-[#0B0E14] flex items-center justify-center shrink-0 mt-0.5">
                    <PixelIcon kind="shield" color="#38bdf8" size={14} />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold font-pixel text-white tracking-wide">
                      Optional Tier Step-Down
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug mt-0.5">
                      Once you reach World Level 2 or higher, you may lower your active World Level
                      by one tier at any time using the <span className="text-white font-bold font-pixel">↓ WL</span> button, and restore it whenever you are ready.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2.5 rounded-none bg-[#0B101A] border-2 border-[#253147] shadow-[inset_1px_1px_0_rgba(255,255,255,0.05)]">
                  <div className="w-6 h-6 rounded-none bg-[#151D2D] border-2 border-[#0B0E14] flex items-center justify-center shrink-0 mt-0.5">
                    <PixelIcon kind="users" color="#34d399" size={14} />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold font-pixel text-white tracking-wide">
                      Solo &amp; Squad Play
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug mt-0.5">
                      Towers are pure solo trials, while Gear Dungeons, Chaos Ascent, and Faction
                      Wars can be tackled solo or with 2–4 allies in Co-op.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tier Ladder (strictly no multipliers or titles) */}
              <div className="pt-1">
                <div className="text-[10px] font-extrabold font-pixel uppercase tracking-wider text-slate-400 mb-2">
                  World Level Tiers
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {WORLD_LEVEL_ORDER.map((t) => {
                    const meta = getWorldLevelTierMeta(t);
                    const isCurrent = meta.tier === info.tier;
                    const isUnlocked = meta.tier <= info.maxTier;
                    return (
                      <div
                        key={meta.tier}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded-none border-2 ${
                          isCurrent
                            ? 'bg-[#1A2438] border-white/80 shadow-[2px_2px_0_#000]'
                            : isUnlocked
                            ? 'bg-[#0B101A] border-[#2C3A52]'
                            : 'bg-[#070A10] border-[#1A2233] opacity-60'
                        }`}
                      >
                        <WorldLevelCrest tier={meta.tier} roman={meta.roman} size={30} />
                        <div className="min-w-0 leading-tight">
                          <div className="text-[11px] font-extrabold font-pixel text-slate-100">
                            World Level {meta.tier}
                          </div>
                          <div className="text-[9px] text-slate-400 font-mono-num truncate">
                            {meta.levelRange}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="px-4 py-2.5 bg-[#0B0F18] border-t-[3px] border-[#0B0E14] flex justify-end">
              <button
                type="button"
                onClick={() => setInfoOpen(false)}
                className="pixel-btn px-4 py-1.5 rounded-none bg-[#23304A] hover:bg-[#314264] border-2 border-[#0B0E14] text-xs font-extrabold font-pixel text-white shadow-[2px_2px_0_#000,inset_1px_1px_0_rgba(255,255,255,0.2)] cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
