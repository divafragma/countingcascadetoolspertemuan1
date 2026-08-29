import React, { useState } from 'react';
import { 
  Sparkles, Layers, ChevronRight, Eye, CheckCircle2, 
  ArrowRight, Network, FileText, Lock, Unlock, 
  CornerDownRight, Check, Compass, HelpCircle, CheckSquare, Square
} from 'lucide-react';
import { CaseData, InformationBlock, RelationNode } from '../../types';
import { soundFX } from '../../utils/audioEffects';
import { getDisplayCaseLabel, getNaturalStepTitle } from '../../utils/caseFormatters';
import { StorageService } from '../../services/storageService';

interface CaseReadingChamberProps {
  caseData: CaseData;
  groupName: string;
  onFinishExploration: () => void;
  onBackToWelcome: () => void;
}

export const CaseReadingChamber: React.FC<CaseReadingChamberProps> = ({
  caseData,
  groupName,
  onFinishExploration,
  onBackToWelcome
}) => {
  const allCases = StorageService.getCases();
  const caseDisplayLabel = getDisplayCaseLabel(caseData.caseId, allCases);

  // Progressive reveal layers state
  const [unlockedLayers, setUnlockedLayers] = useState<number[]>([0]);
  const [activeTab, setActiveTab] = useState<'explore' | 'observe'>('explore');
  const [selectedClueId, setSelectedClueId] = useState<string | null>(null);

  // Interactive student multiple choice selection (for team discussion, without auto-grading or answers)
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);

  // Interactive diagram active/selected nodes tracking for exploration
  const [selectedNodeIds, setSelectedNodeIds] = useState<string[]>([]);

  const explorationLayers = caseData.explorationBlocks && caseData.explorationBlocks.length > 0
    ? [...caseData.explorationBlocks].sort((a, b) => a.order - b.order)
    : [];

  const clues = caseData.informationBlocks || [];

  const handleUnlockNextLayer = (layerIndex: number) => {
    if (!unlockedLayers.includes(layerIndex)) {
      soundFX.playLayerUnlock();
      setUnlockedLayers((prev) => [...prev, layerIndex]);
    }
  };

  const handleToggleClue = (id: string) => {
    soundFX.playInspectClick();
    setSelectedClueId((prev) => (prev === id ? null : id));
  };

  const handleToggleNode = (nodeId: string) => {
    soundFX.playInspectClick();
    setSelectedNodeIds((prev) =>
      prev.includes(nodeId) ? prev.filter((id) => id !== nodeId) : [...prev, nodeId]
    );
  };

  // Helper to render interactive case text with highlights connected to clues
  const renderInteractiveText = () => {
    const rawText = caseData.text;
    const highlightBlocks = clues.filter((b) => b.highlightText && b.highlightText.trim().length > 0);

    if (highlightBlocks.length === 0) {
      return <p className="text-base sm:text-lg leading-relaxed text-slate-100 font-sans">{rawText}</p>;
    }

    const sorted = [...highlightBlocks].sort(
      (a, b) => (b.highlightText?.length || 0) - (a.highlightText?.length || 0)
    );

    const fragments: { text: string; clue?: InformationBlock }[] = [];
    let remaining = rawText;

    while (remaining.length > 0) {
      let earliestMatchIndex = -1;
      let matchedClue: InformationBlock | null = null;

      for (const clue of sorted) {
        const needle = clue.highlightText!;
        const index = remaining.indexOf(needle);
        if (index !== -1 && (earliestMatchIndex === -1 || index < earliestMatchIndex)) {
          earliestMatchIndex = index;
          matchedClue = clue;
        }
      }

      if (earliestMatchIndex !== -1 && matchedClue) {
        if (earliestMatchIndex > 0) {
          fragments.push({ text: remaining.substring(0, earliestMatchIndex) });
        }
        fragments.push({
          text: matchedClue.highlightText!,
          clue: matchedClue
        });
        remaining = remaining.substring(earliestMatchIndex + matchedClue.highlightText!.length);
      } else {
        fragments.push({ text: remaining });
        remaining = '';
      }
    }

    return (
      <div className="text-base sm:text-lg leading-relaxed text-white font-sans">
        {fragments.map((frag, idx) => {
          if (!frag.clue) {
            return <span key={idx}>{frag.text}</span>;
          }
          const isSelected = selectedClueId === frag.clue.id;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleToggleClue(frag.clue!.id)}
              className={`inline mx-0.5 rounded px-1.5 py-0.5 font-medium transition-all text-left ${
                isSelected
                  ? 'bg-[#AA0235] text-white shadow-md ring-2 ring-[#fef08a]/60'
                  : 'bg-[#69021E]/40 text-[#fef08a] hover:bg-[#AA0235]/30 hover:text-white underline decoration-[#fef08a]/40 underline-offset-4'
              }`}
              title="Klik untuk membuka informasi clue"
            >
              {frag.text}
            </button>
          );
        })}
      </div>
    );
  };

  // Helper to render interactive relation/tree nodes
  const renderRelationNodes = (nodes: RelationNode[], depth = 0) => {
    return (
      <div className={`space-y-2.5 ${depth > 0 ? 'ml-4 sm:ml-8 border-l border-[#69021E]/40 pl-3 sm:pl-4 mt-2.5' : ''}`}>
        {nodes.map((node) => {
          const isSelected = selectedNodeIds.includes(node.id);
          const isRoot = node.type === 'root';

          return (
            <div key={node.id} className="relative">
              <button
                type="button"
                onClick={() => handleToggleNode(node.id)}
                className={`w-full text-left flex items-start gap-2.5 rounded-xl border p-3 sm:p-3.5 transition-all ${
                  isSelected
                    ? 'border-[#AA0235] bg-[#AA0235]/25 text-[#fef08a] shadow-md ring-1 ring-[#AA0235]/50'
                    : isRoot
                    ? 'border-[#69021E]/60 bg-[#69021E]/20 text-[#fef9c3] hover:border-[#AA0235]'
                    : 'border-[#69021E]/30 bg-[#021233]/40 text-slate-200 hover:border-[#AA0235]/40 hover:bg-[#021233]/60'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isSelected ? (
                    <CheckSquare className="h-4 w-4 text-[#fef08a]" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-400" />
                  )}
                </div>
                <div className="flex-1">
                  <span className="text-xs sm:text-sm font-semibold tracking-wide block">
                    {node.label}
                  </span>
                </div>
                {isSelected && (
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#AA0235]/30 text-[#fef08a]">
                    Diamati
                  </span>
                )}
              </button>

              {node.children && node.children.length > 0 && renderRelationNodes(node.children, depth + 1)}
            </div>
          );
        })}
      </div>
    );
  };

  const totalLayersCount = explorationLayers.length;
  const progressPercent = totalLayersCount > 0 ? Math.round((unlockedLayers.length / totalLayersCount) * 100) : 100;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#69021E]/40 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToWelcome}
            className="flex items-center gap-1.5 rounded-lg border border-[#69021E]/40 bg-[#021233]/50 px-3 py-1.5 text-xs text-slate-300 hover:bg-[#69021E]/30 hover:text-white transition"
          >
            ← Kembali
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#fef08a] tracking-wider">
                {caseDisplayLabel}
              </span>
              <span className="text-[#69021E]">•</span>
              <span className="text-xs text-slate-300 font-medium">{groupName}</span>
            </div>
            <h1 className="font-display text-lg font-bold text-white sm:text-xl">
              {caseData.title}
            </h1>
          </div>
        </div>

        {/* Progress indicator */}
        {totalLayersCount > 0 && (
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[11px] font-mono text-[#fef08a]">
                Langkah Terbuka: {unlockedLayers.length} / {totalLayersCount}
              </span>
              <div className="mt-1 h-1.5 w-28 rounded-full bg-[#021233] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#AA0235] to-[#710755] transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Grid: Left (Case & Clues) | Right (Interactive Exploration & Structure) */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: Clean Case Card & Clues (lg:col-span-5) */}
        <div className="space-y-4 lg:col-span-5">
          {/* Main Case Card */}
          <div className="rounded-2xl border border-[#AA0235]/40 bg-[#09050e] p-5 sm:p-6 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#69021E]/40 pb-3">
              <span className="font-mono text-xs font-bold tracking-wider text-[#fef08a] uppercase">
                {caseDisplayLabel}
              </span>
              <span className="text-xs font-medium text-slate-300">
                {caseData.topic}
              </span>
            </div>

            <h2 className="mt-3 font-display text-base sm:text-lg font-bold text-white">
              {caseData.title}
            </h2>

            {/* Verbatim Text Area */}
            <div className="mt-4">
              {renderInteractiveText()}
            </div>

            {/* Multiple Choice Options (Interactive for group discussion) */}
            {caseData.options && caseData.options.length > 0 && (
              <div className="mt-6 border-t border-[#69021E]/40 pt-4">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#fef9c3] mb-2.5">
                  Pilihan Jawaban
                </span>
                <div className="space-y-2">
                  {caseData.options.map((opt, idx) => {
                    const isSelected = selectedOptionIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedOptionIndex(isSelected ? null : idx)}
                        className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-sans transition flex items-center justify-between ${
                          isSelected
                            ? 'border-[#AA0235] bg-[#69021E]/40 text-[#fef08a] shadow-sm font-medium'
                            : 'border-[#69021E]/30 bg-[#021233]/40 text-slate-200 hover:border-[#AA0235]/40 hover:bg-[#021233]/70'
                        }`}
                      >
                        <span>{opt}</span>
                        {isSelected && (
                          <Check className="h-4 w-4 text-[#fef08a] shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Section: YUK, BUKA CLUE-NYA */}
          {clues.length > 0 && (
            <div className="rounded-2xl border border-[#69021E]/50 bg-[#09050e] p-5 shadow-lg space-y-3">
              <div className="flex items-center gap-2 border-b border-[#69021E]/40 pb-2.5">
                <Compass className="h-4 w-4 text-[#fef08a]" />
                <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-[#fef08a]">
                  YUK, BUKA CLUE-NYA
                </h3>
              </div>

              <div className="space-y-2.5">
                {clues.map((clue, idx) => {
                  const isOpen = selectedClueId === clue.id;
                  return (
                    <div
                      key={clue.id}
                      className={`rounded-xl border transition-all ${
                        isOpen
                          ? 'border-[#AA0235]/60 bg-[#69021E]/30'
                          : 'border-[#69021E]/30 bg-[#021233]/40 hover:border-[#AA0235]/40 hover:bg-[#021233]/70'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleClue(clue.id)}
                        className="w-full flex items-center justify-between p-3 text-left"
                      >
                        <div>
                          <span className="text-xs font-mono font-bold text-[#fef08a] mr-2">
                            CLUE {idx + 1}
                          </span>
                          <span className="text-xs font-semibold text-white">
                            {clue.label}
                          </span>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 text-slate-400 transition-transform ${
                            isOpen ? 'rotate-90 text-[#fef08a]' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-3.5 pb-3.5 pt-1 text-xs text-slate-200 border-t border-[#69021E]/40 mt-1">
                          <p className="font-medium text-white">{clue.value}</p>
                          {clue.description && (
                            <p className="mt-1 text-[11px] text-slate-300 leading-relaxed">
                              {clue.description}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Exploration Layers & Interactive Structure (lg:col-span-7) */}
        <div className="space-y-4 lg:col-span-7">
          {/* Natural Sub-Tabs */}
          <div className="flex items-center justify-between rounded-xl border border-[#69021E]/40 bg-[#09050e] p-1.5">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setActiveTab('explore')}
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  activeTab === 'explore'
                    ? 'bg-[#AA0235]/30 text-[#fef08a] border border-[#AA0235]/50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>YUK, CARI TAHU</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('observe')}
                className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  activeTab === 'observe'
                    ? 'bg-[#710755]/30 text-[#fef9c3] border border-[#710755]/50'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                <span>COBA AMATI</span>
              </button>
            </div>
          </div>

          {/* TAB 1: YUK, CARI TAHU (Progressive Exploration Steps) */}
          {activeTab === 'explore' && (
            <div className="space-y-3.5">
              {explorationLayers.map((layer, idx) => {
                const isUnlocked = unlockedLayers.includes(idx);
                const canUnlock = idx === 0 || unlockedLayers.includes(idx - 1);
                const stepTitle = getNaturalStepTitle(layer.type, idx, layer.title);

                return (
                  <div
                    key={layer.id}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isUnlocked
                        ? 'border-[#69021E]/50 bg-[#09050e] shadow-lg'
                        : canUnlock
                        ? 'border-[#AA0235]/40 bg-[#69021E]/15 hover:border-[#AA0235]/60'
                        : 'border-[#69021E]/20 bg-[#021233]/20 opacity-60'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 sm:p-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                            isUnlocked
                              ? 'border border-[#710755]/50 bg-[#710755]/30 text-[#fef08a]'
                              : canUnlock
                              ? 'border border-[#AA0235]/50 bg-[#AA0235]/20 text-[#fef08a]'
                              : 'border border-[#69021E]/40 bg-[#030206] text-slate-500'
                          }`}
                        >
                          {isUnlocked ? <CheckCircle2 className="h-4 w-4 text-[#fef08a]" /> : idx + 1}
                        </div>
                        <div>
                          <h3 className="font-display text-sm sm:text-base font-bold text-white">
                            {stepTitle}
                          </h3>
                        </div>
                      </div>

                      {/* Unlock Trigger */}
                      {!isUnlocked ? (
                        canUnlock ? (
                          <button
                            type="button"
                            onClick={() => handleUnlockNextLayer(idx)}
                            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#AA0235] to-[#69021E] px-3.5 py-2 text-xs font-bold text-white shadow hover:from-[#AA0235]/90 hover:to-[#69021E]/90 active:scale-95 transition"
                          >
                            <Unlock className="h-3.5 w-3.5 text-[#fef08a]" />
                            <span>Buka</span>
                          </button>
                        ) : (
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <Lock className="h-3.5 w-3.5" />
                            <span>Terkunci</span>
                          </div>
                        )
                      ) : (
                        <span className="rounded-full border border-[#710755]/40 bg-[#710755]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#fef08a]">
                          Terbuka
                        </span>
                      )}
                    </div>

                    {/* Unfolded Content */}
                    {isUnlocked && (
                      <div className="border-t border-[#69021E]/40 bg-[#021233]/20 p-4 sm:p-5 pt-4">
                        <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-sans">
                          {layer.content}
                        </p>

                        {/* Next Discovery Trigger */}
                        {idx < explorationLayers.length - 1 && !unlockedLayers.includes(idx + 1) && (
                          <div className="mt-4 flex justify-end">
                            <button
                              type="button"
                              onClick={() => handleUnlockNextLayer(idx + 1)}
                              className="flex items-center gap-2 rounded-xl border border-[#AA0235]/50 bg-[#69021E]/30 px-4 py-2 text-xs font-semibold text-[#fef08a] hover:bg-[#AA0235]/30 transition"
                            >
                              <span>Lihat berikutnya</span>
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: COBA AMATI (Interactive Visual Exploration Structure) */}
          {activeTab === 'observe' && (
            <div className="rounded-2xl border border-[#710755]/40 bg-[#09050e] p-5 sm:p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-[#69021E]/40 pb-3">
                <div className="flex items-center gap-2">
                  <Network className="h-4 w-4 text-[#fef08a]" />
                  <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-[#fef08a]">
                    {caseData.relationData?.title || 'Struktur Informasi'}
                  </h3>
                </div>
                {selectedNodeIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedNodeIds([])}
                    className="text-[11px] text-slate-400 hover:text-white"
                  >
                    Reset Pilihan
                  </button>
                )}
              </div>

              <p className="text-xs text-slate-300">
                Klik node atau pilihan di bawah untuk menandai dan mengamati alur relasi yang sedang kalian diskusikan.
              </p>

              {/* Render Relation Nodes */}
              <div className="mt-3 rounded-xl border border-[#69021E]/40 bg-[#021233]/30 p-4 sm:p-5">
                {caseData.relationData && caseData.relationData.nodes.length > 0 ? (
                  renderRelationNodes(caseData.relationData.nodes)
                ) : (
                  <div className="text-center py-6 text-xs text-slate-400">
                    Tidak ada diagram relasi tambahan untuk kasus ini.
                  </div>
                )}
              </div>

              {caseData.relationData?.notes && (
                <div className="rounded-xl border border-[#69021E]/40 bg-[#021233]/40 p-3.5 text-xs text-slate-200">
                  <span className="font-semibold text-[#fef08a]">Catatan: </span>
                  {caseData.relationData.notes}
                </div>
              )}
            </div>
          )}

          {/* Bottom Call to Action: Finish Exploration */}
          <div className="rounded-2xl border border-[#AA0235]/40 bg-gradient-to-r from-[#69021E]/30 via-[#09050e] to-[#021233]/40 p-5 sm:p-6 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display text-base font-bold text-white">
                  Selesai Mengeksplorasi Kasus Ini?
                </h4>
                <p className="mt-1 text-xs text-slate-300 max-w-md">
                  Kalian dapat menyelesaikan eksplorasi informasi kasus di sini dan melanjutkan pengerjaan pada LKPD fisik.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundFX.playCaseComplete();
                  onFinishExploration();
                }}
                className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#AA0235] via-[#69021E] to-[#710755] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white shadow-lg hover:from-[#AA0235]/90 hover:to-[#710755]/90 active:scale-95 transition shrink-0"
              >
                <span>Selesai Eksplorasi</span>
                <ArrowRight className="h-4 w-4 text-[#fef08a] transition group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
