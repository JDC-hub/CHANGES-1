import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Lock,
  Map as MapIcon,
  Play,
  RotateCcw,
  X,
} from './PixelUiIcons';
import { GameState, StageDef } from '../types/game';
import {
  STAGES,
  hasAetherisUnlocked,
  hasTerravoraUnlocked,
  isPrologueCleared,
} from '../data/gameData';
import { AETHERIS_CAMPAIGN } from '../data/worldMapData';
import { PowerBadge, getLevelReadinessClass } from './PowerBadge';

export type MapExplorationActKey = 'prologue' | 'act1' | 'act2' | 'act3';

export interface ExplorationChapterItem {
  key: string;
  actKey: MapExplorationActKey;
  actName: string;
  orderLabel: string;
  title: string;
  bossName: string;
  enemyLevel: number;
  recommendedCp: number;
  status: 'cleared' | 'ongoing' | 'locked';
  stageId?: number;
  aetherisStepId?: string;
  aetherisSettlementId?: string;
}

interface ActCardMeta {
  key: MapExplorationActKey;
  title: string;
  regionLabel: string;
  levelRange: string;
  borderHover: string;
  accentText: string;
  progressBarClass: string;
  lockHint?: string;
  unlocked: boolean;
  chapters: ExplorationChapterItem[];
  clearedCount: number;
  hasOngoing: boolean;
  allCleared: boolean;
}

interface MapExplorationPanelProps {
  state: GameState;
  heroPower: number;
  highestStage: number;
  actArt: Record<MapExplorationActKey, React.ReactNode>;
  onPlayStage?: (stageId: number) => void;
  onPlayAetherisStep?: (stepId: string, settlementId: string) => void;
  onOpenWorldMap?: () => void;
  onOpenTerravoraMap?: () => void;
  onOpenAetherisMap?: () => void;
}

function buildGroupedStageChapters(
  stages: StageDef[],
  actKey: 'prologue' | 'act1' | 'act2',
  actName: string,
  actUnlocked: boolean,
  actAllCleared: boolean,
  highestStage: number,
  state: GameState
): ExplorationChapterItem[] {
  const groups: Array<{
    chapterTitle: string;
    name: string;
    firstStage: StageDef;
    lastStage: StageDef;
  }> = [];

  stages.forEach((st) => {
    const title = st.chapterTitle ?? st.code;
    const existing = groups.find((g) => g.chapterTitle === title);
    if (existing) {
      existing.lastStage = st;
    } else {
      groups.push({
        chapterTitle: title,
        name: st.name,
        firstStage: st,
        lastStage: st,
      });
    }
  });

  let assignedOngoing = false;
  return groups.map((g, idx) => {
    const isCleared =
      actAllCleared ||
      highestStage > g.lastStage.id ||
      (actKey === 'prologue' && idx === groups.length - 1 && isPrologueCleared(state)) ||
      (actKey === 'act1' && idx === groups.length - 1 && state.reclaimedContinents.includes('water')) ||
      (actKey === 'act2' &&
        idx === groups.length - 1 &&
        (state.reclaimedContinents.includes('earth') ||
          state.liberatedNodes.includes('earth_harbinger')));

    let status: ExplorationChapterItem['status'] = 'locked';
    if (isCleared) {
      status = 'cleared';
    } else if (
      actUnlocked &&
      !assignedOngoing &&
      (idx === 0 || highestStage >= g.firstStage.id || g.firstStage.id <= highestStage)
    ) {
      status = 'ongoing';
      assignedOngoing = true;
    } else if (actUnlocked && !assignedOngoing) {
      status = 'ongoing';
      assignedOngoing = true;
    }

    const orderLabel = g.chapterTitle
      .replace(/^Pelagos\s+/i, '')
      .replace(/^Terravora\s+/i, '');

    return {
      key: `${actKey}:${g.chapterTitle}`,
      actKey,
      actName,
      orderLabel,
      title: g.name,
      bossName: g.lastStage.bossName,
      enemyLevel: g.lastStage.enemyLevel ?? 1,
      recommendedCp: g.lastStage.recommendedCp,
      status,
      stageId: g.firstStage.id,
    };
  });
}

export const MapExplorationPanel: React.FC<MapExplorationPanelProps> = ({
  state,
  heroPower,
  highestStage,
  actArt,
  onPlayStage,
  onPlayAetherisStep,
  onOpenWorldMap,
  onOpenTerravoraMap,
  onOpenAetherisMap,
}) => {
  const [selectedAct, setSelectedAct] = useState<MapExplorationActKey | null>(null);
  const [chapterFilter, setChapterFilter] = useState<'all' | 'ongoing' | 'cleared'>('all');

  const terravoraUnlocked = hasTerravoraUnlocked(state);
  const aetherisUnlocked = hasAetherisUnlocked(state);
  const prologueCleared = isPrologueCleared(state);

  const acts = useMemo<ActCardMeta[]>(() => {
    const prologueStages = STAGES.filter((s) => s.id < 18);
    const act1Stages = STAGES.filter((s) => s.continentId !== 'earth' && s.id >= 18);
    const act2Stages = STAGES.filter((s) => s.continentId === 'earth');

    const prologueChapters = buildGroupedStageChapters(
      prologueStages,
      'prologue',
      'Prologue · Valenport',
      true,
      prologueCleared,
      highestStage,
      state
    );

    const act1Chapters = buildGroupedStageChapters(
      act1Stages,
      'act1',
      'Act I · Pelagos',
      prologueCleared || highestStage >= 18,
      state.reclaimedContinents.includes('water'),
      highestStage,
      state
    );

    const act2Chapters = buildGroupedStageChapters(
      act2Stages,
      'act2',
      'Act II · Terravora',
      terravoraUnlocked,
      state.reclaimedContinents.includes('earth') ||
        state.liberatedNodes.includes('earth_harbinger'),
      highestStage,
      state
    );

    let airAssignedOngoing = false;
    const act3Chapters: ExplorationChapterItem[] = AETHERIS_CAMPAIGN.map((step) => {
      const isCleared =
        state.liberatedNodes.includes(step.id) ||
        state.liberatedNodes.includes(step.settlementId) ||
        state.clearedOutposts.includes(step.id) ||
        (step.id === 'fallen_aether_crown' && state.reclaimedContinents.includes('air'));

      let status: ExplorationChapterItem['status'] = 'locked';
      if (isCleared) {
        status = 'cleared';
      } else if (aetherisUnlocked && !airAssignedOngoing) {
        status = 'ongoing';
        airAssignedOngoing = true;
      }

      return {
        key: `act3:${step.id}`,
        actKey: 'act3',
        actName: 'Act III · Aetheris',
        orderLabel: step.orderLabel,
        title: step.title,
        bossName: step.bossName,
        enemyLevel: step.enemyLevel,
        recommendedCp: step.recommendedCp,
        status,
        aetherisStepId: step.id,
        aetherisSettlementId: step.settlementId,
      };
    });

    const rawActs: Array<{
      key: MapExplorationActKey;
      title: string;
      regionLabel: string;
      levelRange: string;
      borderHover: string;
      accentText: string;
      progressBarClass: string;
      lockHint?: string;
      unlocked: boolean;
      chapters: ExplorationChapterItem[];
    }> = [
      {
        key: 'prologue',
        title: 'Prologue',
        regionLabel: 'Valenport · The Last Harbor',
        levelRange: 'Lv.1–15',
        borderHover: 'hover:border-amber-300',
        accentText: 'text-amber-200',
        progressBarClass: 'bg-amber-400',
        unlocked: true,
        chapters: prologueChapters,
      },
      {
        key: 'act1',
        title: 'Act I · Pelagos',
        regionLabel: 'The Fallen Shores',
        levelRange: 'Lv.12–30',
        borderHover: 'hover:border-emerald-400',
        accentText: 'text-emerald-200',
        progressBarClass: 'bg-emerald-400',
        lockHint: 'Clear Prologue V',
        unlocked: prologueCleared || highestStage >= 18,
        chapters: act1Chapters,
      },
      {
        key: 'act2',
        title: 'Act II · Terravora',
        regionLabel: 'The Heart Beneath the Stone',
        levelRange: 'Lv.31–75',
        borderHover: 'hover:border-amber-400',
        accentText: 'text-amber-200',
        progressBarClass: 'bg-amber-500',
        lockHint: 'Clear Pelagos (I-13)',
        unlocked: terravoraUnlocked,
        chapters: act2Chapters,
      },
      {
        key: 'act3',
        title: 'Act III · Aetheris',
        regionLabel: 'The Kingdom Beyond the Clouds',
        levelRange: 'Lv.76–110',
        borderHover: 'hover:border-sky-300',
        accentText: 'text-sky-200',
        progressBarClass: 'bg-sky-400',
        lockHint: 'Reclaim Terravora (II-25)',
        unlocked: aetherisUnlocked,
        chapters: act3Chapters,
      },
    ];

    // Ensure only the single global current chapter across all acts is marked as "ongoing"
    let foundGlobalOngoing = false;
    return rawActs.map((a) => {
      const normalizedChapters = a.chapters.map((ch) => {
        if (ch.status === 'ongoing') {
          if (!foundGlobalOngoing) {
            foundGlobalOngoing = true;
            return ch;
          }
          return { ...ch, status: 'locked' as const };
        }
        return ch;
      });
      const clearedCount = normalizedChapters.filter((c) => c.status === 'cleared').length;
      const hasOngoing = normalizedChapters.some((c) => c.status === 'ongoing');
      const allCleared =
        normalizedChapters.length > 0 && clearedCount === normalizedChapters.length;
      return {
        ...a,
        chapters: normalizedChapters,
        clearedCount,
        hasOngoing,
        allCleared,
      };
    });
  }, [aetherisUnlocked, highestStage, prologueCleared, state, terravoraUnlocked]);

  const ongoingChapter = useMemo(() => {
    for (const act of acts) {
      const ch = act.chapters.find((c) => c.status === 'ongoing');
      if (ch) return ch;
    }
    return null;
  }, [acts]);

  const activePopupAct = useMemo(
    () => (selectedAct ? acts.find((a) => a.key === selectedAct) ?? null : null),
    [acts, selectedAct]
  );

  const visibleChapters = useMemo(() => {
    if (!activePopupAct) return [];
    if (chapterFilter === 'ongoing') {
      return activePopupAct.chapters.filter((c) => c.status === 'ongoing');
    }
    if (chapterFilter === 'cleared') {
      return activePopupAct.chapters.filter((c) => c.status === 'cleared');
    }
    return activePopupAct.chapters;
  }, [activePopupAct, chapterFilter]);

  const openContinentMap = (actKey: MapExplorationActKey) => {
    if (actKey === 'act3') {
      onOpenAetherisMap?.();
    } else if (actKey === 'act2') {
      onOpenTerravoraMap?.();
    } else {
      onOpenWorldMap?.();
    }
  };

  const launchChapter = (ch: ExplorationChapterItem) => {
    setSelectedAct(null);
    if (ch.stageId !== undefined && onPlayStage) {
      onPlayStage(ch.stageId);
      return;
    }
    if (ch.aetherisStepId && ch.aetherisSettlementId && onPlayAetherisStep) {
      onPlayAetherisStep(ch.aetherisStepId, ch.aetherisSettlementId);
      return;
    }
    openContinentMap(ch.actKey);
  };

  return (
    <div className="space-y-3">
      {/* Current Ongoing Chapter Banner + Quick-Play Button */}
      {ongoingChapter && (
        <div className="rounded-2xl bg-[#141A28] border-2 border-amber-400/75 pixel-panel p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="relative w-10 h-10 rounded-xl bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-amber-300 animate-pulse" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-pixel font-extrabold uppercase tracking-wider text-amber-300">
                  Ongoing Chapter
                </span>
                <span className="text-[10px] font-mono-num text-slate-400">
                  {ongoingChapter.actName}
                </span>
              </div>
              <div className="text-sm font-extrabold font-pixel text-white truncate">
                {ongoingChapter.orderLabel} · {ongoingChapter.title}
              </div>
              <div className="text-[11px] text-slate-300 truncate">
                Boss: <span className="text-amber-200 font-semibold">{ongoingChapter.bossName}</span> · Lv.{ongoingChapter.enemyLevel}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setChapterFilter('all');
                setSelectedAct(ongoingChapter.actKey);
              }}
              className="px-3 py-2 rounded-xl bg-[#0E131D] hover:bg-slate-800 border border-slate-600 text-slate-200 text-xs font-bold font-pixel inline-flex items-center gap-1.5 transition"
            >
              <span>Chapters</span>
            </button>
            <button
              type="button"
              onClick={() => launchChapter(ongoingChapter)}
              className="pixel-btn px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold font-pixel inline-flex items-center gap-1.5 transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play Ongoing</span>
            </button>
          </div>
        </div>
      )}

      {/* 4 Act Selection Cards (Prologue to Act III) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {acts.map((act) => {
          const pct =
            act.chapters.length > 0
              ? Math.round((act.clearedCount / act.chapters.length) * 100)
              : 0;

          return (
            <button
              key={act.key}
              type="button"
              disabled={!act.unlocked}
              onClick={() => {
                setChapterFilter('all');
                setSelectedAct(act.key);
              }}
              className={`group relative h-[210px] sm:h-[235px] rounded-2xl overflow-hidden border-2 pixel-panel text-left transition-all disabled:opacity-60 disabled:cursor-not-allowed ${
                act.hasOngoing
                  ? 'border-amber-400 ring-2 ring-amber-400/35'
                  : `border-[#0B0E14] ${act.borderHover}`
              }`}
            >
              {actArt[act.key]}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/95 via-[#070B14]/35 to-[#070B14]/55" />

              {/* Top Row: Level Range + Status Symbol */}
              <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                <span className={`text-[10px] font-mono-num font-bold ${act.accentText}`}>
                  {act.levelRange}
                </span>

                {!act.unlocked ? (
                  <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-slate-600 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-slate-400" />
                  </span>
                ) : act.hasOngoing ? (
                  <span className="px-2 py-1 rounded-lg bg-amber-400 text-[#0B0E14] border border-[#0B0E14] text-[10px] font-extrabold font-pixel inline-flex items-center gap-1 shadow">
                    <Compass className="w-3.5 h-3.5 animate-pulse" />
                    <span>Ongoing</span>
                  </span>
                ) : act.allCleared ? (
                  <span className="px-2 py-1 rounded-lg bg-emerald-500/90 text-[#05110A] border border-[#0B0E14] text-[10px] font-extrabold font-pixel inline-flex items-center gap-1 shadow">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Cleared</span>
                  </span>
                ) : null}
              </div>

              {/* Bottom Info: Title, Subtitle, Progress */}
              <div className="absolute bottom-3 left-3 right-3 space-y-1.5">
                <div>
                  <div className="text-sm sm:text-base font-extrabold font-pixel text-white drop-shadow">
                    {act.title}
                  </div>
                  <div className={`text-[11px] font-semibold mt-0.5 ${act.accentText}`}>
                    {act.unlocked ? act.regionLabel : act.lockHint ?? 'Locked'}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono-num text-slate-200 font-bold">
                    <span>
                      {act.clearedCount}/{act.chapters.length} Chapters
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-black/60 border border-white/10 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${act.progressBarClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Chapter Picker Pop-up Modal */}
      {activePopupAct && (
        <div
          className="fixed inset-0 z-[85] bg-black/80 flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelectedAct(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[86vh] rounded-2xl bg-[#101521] border-2 border-[#05070B] pixel-panel text-white overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="shrink-0 px-4 py-3 bg-[#161D2D] border-b-2 border-[#0B0E14] flex items-center justify-between gap-2 flex-wrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base font-extrabold font-pixel text-white">
                    {activePopupAct.title}
                  </h3>
                  <span className="text-xs font-mono-num text-slate-300">
                    {activePopupAct.clearedCount}/{activePopupAct.chapters.length} Cleared
                  </span>
                </div>
                <div className={`text-xs ${activePopupAct.accentText}`}>
                  {activePopupAct.regionLabel} · {activePopupAct.levelRange}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const key = activePopupAct.key;
                    setSelectedAct(null);
                    openContinentMap(key);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-[#0D1320] hover:bg-slate-800 border border-slate-600 text-xs font-bold text-slate-200 inline-flex items-center gap-1.5 transition"
                >
                  <MapIcon className="w-3.5 h-3.5 text-emerald-300" />
                  <span>World Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedAct(null)}
                  aria-label="Close chapters"
                  className="w-8 h-8 rounded-lg bg-[#0B0E14] border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="shrink-0 px-4 py-2 bg-[#0B0E17] border-b border-slate-800 flex items-center justify-between gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#141A29] border border-slate-800">
                {(['all', 'ongoing', 'cleared'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setChapterFilter(tab)}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold font-pixel capitalize transition ${
                      chapterFilter === tab
                        ? 'bg-amber-400 text-[#0B0E14]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              {activePopupAct.hasOngoing && (
                <button
                  type="button"
                  onClick={() => {
                    const current = activePopupAct.chapters.find((c) => c.status === 'ongoing');
                    if (current) launchChapter(current);
                  }}
                  className="px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#0B0E14] text-[11px] font-extrabold font-pixel inline-flex items-center gap-1 transition"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Jump to Ongoing</span>
                </button>
              )}
            </div>

            {/* Scrollable Chapter List */}
            <div className="p-3 sm:p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {visibleChapters.length === 0 ? (
                <div className="col-span-full py-10 text-center text-sm text-slate-400">
                  No chapters match this filter yet.
                </div>
              ) : (
                visibleChapters.map((ch) => {
                  const isOngoing = ch.status === 'ongoing';
                  const isCleared = ch.status === 'cleared';
                  const isLocked = ch.status === 'locked';

                  return (
                    <div
                      key={ch.key}
                      className={`rounded-xl border-2 p-3 flex items-center justify-between gap-3 transition ${
                        isOngoing
                          ? 'bg-[#1F1C14] border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.18)]'
                          : isCleared
                          ? 'bg-[#141E1C] border-emerald-500/45'
                          : 'bg-[#0C1019] border-slate-800 opacity-65'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0 flex-1">
                        <span
                          className={`mt-0.5 w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                            isOngoing
                              ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                              : isCleared
                              ? 'bg-emerald-500/20 border-emerald-400/70 text-emerald-300'
                              : 'bg-slate-900 border-slate-700 text-slate-500'
                          }`}
                        >
                          {isOngoing ? (
                            <Compass className="w-4 h-4 animate-pulse" />
                          ) : isCleared ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Lock className="w-4 h-4" />
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={`text-[10px] font-mono-num font-extrabold ${
                                isOngoing
                                  ? 'text-amber-300'
                                  : isCleared
                                  ? 'text-emerald-300'
                                  : 'text-slate-400'
                              }`}
                            >
                              {ch.orderLabel}
                            </span>
                            {isOngoing && (
                              <span className="text-[9px] font-pixel font-extrabold uppercase tracking-wider text-amber-300">
                                · Ongoing
                              </span>
                            )}
                          </div>
                          <div className="text-sm font-extrabold font-pixel text-white truncate">
                            {ch.title}
                          </div>
                          <div className="text-[11px] text-slate-300 truncate">
                            {ch.bossName}
                          </div>
                          <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                            <span
                              className={`px-1.5 py-0.5 rounded border text-[9px] font-mono-num font-extrabold ${getLevelReadinessClass(
                                state.level,
                                ch.enemyLevel
                              )}`}
                            >
                              Lv.{ch.enemyLevel}
                            </span>
                            <PowerBadge
                              power={ch.recommendedCp}
                              heroPower={heroPower}
                              iconSize={11}
                              label="Recommended Power"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {isOngoing ? (
                          <button
                            type="button"
                            onClick={() => launchChapter(ch)}
                            className="pixel-btn px-3 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold font-pixel inline-flex items-center gap-1 transition"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Play</span>
                          </button>
                        ) : isCleared ? (
                          <button
                            type="button"
                            onClick={() => launchChapter(ch)}
                            className="pixel-btn px-3 py-2 rounded-lg bg-[#222E2C] hover:bg-[#2C3C39] border border-emerald-400/70 text-emerald-200 text-xs font-extrabold font-pixel inline-flex items-center gap-1 transition"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Replay</span>
                          </button>
                        ) : (
                          <span className="text-[10px] font-mono-num text-slate-500 font-bold">
                            Locked
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
