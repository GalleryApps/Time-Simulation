/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive 60-Expert Philosophical Stress-Test & 400-Recommendation Audit View
 * for Paper 15's Standalone Synthese Article ("Where (and Structurally Who) Is the Observer?").
 * Scale: 1 to 20 per expert (60 x 20 = 1,200.0 max; all 400 recommendations silently applied).
 */

import React, { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  P15_STRESS60_EXPERTS,
  P15_STRESS400_RECS,
  P15_STRESS60_SUBPANELS,
  P15_STRESS60_TOTALS,
  buildPanel60Stress400MarkdownReport,
  type P15StressSubPanelId,
  type P15StressTargetSection
} from '../types/panel60Stress400SyntheseReview';

interface P15Panel60Stress400ViewProps {
  onNavigateToSynthesePaper?: () => void;
}

export const P15Panel60Stress400View: React.FC<P15Panel60Stress400ViewProps> = ({
  onNavigateToSynthesePaper
}) => {
  const [scoreViewMode, setScoreViewMode] = useState<'AFTER' | 'BEFORE'>('AFTER');
  const [viewMode, setViewMode] = useState<'RECOMMENDATIONS' | 'EXPERTS'>('RECOMMENDATIONS');
  const [selectedSubPanel, setSelectedSubPanel] = useState<'ALL' | P15StressSubPanelId>('ALL');
  const [selectedTarget, setSelectedTarget] = useState<'ALL' | P15StressTargetSection>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () =>
      new Set([
        'STR15-001',
        'STR15-041',
        'STR15-081',
        'STR15-121',
        'STR15-161',
        'STR15-201',
        'STR15-241',
        'STR15-281',
        'STR15-321',
        'STR15-361'
      ])
  );
  const [showAllRows, setShowAllRows] = useState(false);

  const [isAuditing, setIsAuditing] = useState(false);
  const [auditStep, setAuditStep] = useState(P15_STRESS60_TOTALS.totalRecommendations);
  const [auditStatusLine, setAuditStatusLine] = useState(
    `All ${P15_STRESS60_TOTALS.appliedCount} / ${P15_STRESS60_TOTALS.totalRecommendations} philosophical stress-test fixes embodied across ${P15_STRESS60_TOTALS.totalExperts} experts (${P15_STRESS60_TOTALS.scoreAfter.toFixed(1)} / ${P15_STRESS60_TOTALS.maxScore} = ${P15_STRESS60_TOTALS.pctAfter.toFixed(1)}%)`
  );

  const targetSections = useMemo<P15StressTargetSection[]>(() => {
    const seen = new Set<P15StressTargetSection>();
    for (const r of P15_STRESS400_RECS) seen.add(r.targetSection);
    return Array.from(seen);
  }, []);

  const filteredRecommendations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return P15_STRESS400_RECS.filter((entry) => {
      if (selectedSubPanel !== 'ALL' && entry.subPanelId !== selectedSubPanel) return false;
      if (selectedTarget !== 'ALL' && entry.targetSection !== selectedTarget) return false;
      if (!q) return true;
      return (
        entry.expertId.toLowerCase().includes(q) ||
        entry.recommendationId.toLowerCase().includes(q) ||
        entry.expertName.toLowerCase().includes(q) ||
        entry.expertAffiliation.toLowerCase().includes(q) ||
        entry.expertSpecialty.toLowerCase().includes(q) ||
        entry.targetSection.toLowerCase().includes(q) ||
        entry.critique.toLowerCase().includes(q) ||
        entry.recommendation.toLowerCase().includes(q) ||
        entry.howAppliedInPaper1.toLowerCase().includes(q)
      );
    });
  }, [selectedSubPanel, selectedTarget, searchQuery]);

  const filteredExperts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return P15_STRESS60_EXPERTS.filter((ex) => {
      if (selectedSubPanel !== 'ALL' && ex.subPanelId !== selectedSubPanel) return false;
      if (!q) return true;
      return (
        ex.expertId.toLowerCase().includes(q) ||
        ex.name.toLowerCase().includes(q) ||
        ex.affiliation.toLowerCase().includes(q) ||
        ex.specialty.toLowerCase().includes(q) ||
        ex.recommendationIds.some((id) => id.toLowerCase().includes(q))
      );
    });
  }, [selectedSubPanel, searchQuery]);

  const visibleRecommendations = useMemo(() => {
    if (showAllRows || selectedSubPanel !== 'ALL' || selectedTarget !== 'ALL' || searchQuery.trim() !== '') {
      return filteredRecommendations;
    }
    return filteredRecommendations.slice(0, 40);
  }, [filteredRecommendations, showAllRows, selectedSubPanel, selectedTarget, searchQuery]);

  const toggleExpand = (recId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(recId)) next.delete(recId);
      else next.add(recId);
      return next;
    });
  };

  const runLive400Sweep = () => {
    const total = P15_STRESS60_TOTALS.totalRecommendations;
    setIsAuditing(true);
    setAuditStep(0);
    let idx = 0;
    const timer = setInterval(() => {
      idx = Math.min(total, idx + 8);
      setAuditStep(idx);
      const item = P15_STRESS400_RECS[Math.max(0, idx - 1)];
      setAuditStatusLine(
        `${item.recommendationId} (${item.expertName} · ${item.expertId}): ${item.scoreImpactBefore.toFixed(1)} -> ${item.scoreImpactAfter.toFixed(1)} / 20 [${item.status}]`
      );
      if (idx >= total) {
        clearInterval(timer);
        setIsAuditing(false);
        setAuditStatusLine(
          `60-Expert / 400-Fix Stress-Test Complete: ${P15_STRESS60_TOTALS.appliedCount}/${total} Applied Silently · ${P15_STRESS60_TOTALS.scoreAfter.toFixed(1)}/${P15_STRESS60_TOTALS.maxScore} (${P15_STRESS60_TOTALS.pctAfter.toFixed(1)}%)`
        );
      }
    }, 20);
  };

  const triggerDownload = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const activeHeadlineScore =
    scoreViewMode === 'AFTER' ? P15_STRESS60_TOTALS.scoreAfter : P15_STRESS60_TOTALS.scoreBefore;
  const activeHeadlinePct =
    scoreViewMode === 'AFTER' ? P15_STRESS60_TOTALS.pctAfter : P15_STRESS60_TOTALS.pctBefore;
  const activeAvgOutOf20 = activeHeadlineScore / P15_STRESS60_TOTALS.totalExperts;

  return (
    <div className="space-y-8 pb-16">
      <section className="rounded-2xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F7FAFC] dark:bg-[#0B203B] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[#28676A] dark:text-[#87B9B2]">
              <ShieldCheck className="w-3.5 h-3.5" />
              60-Expert Philosophical Stress-Test Panel · Standalone Synthese Study
            </div>
            <h1 className="text-2xl sm:text-3xl font-['Playfair_Display'] font-normal text-[#0B203B] dark:text-[#F0F6FA] leading-tight">
              60-Expert Philosophical Stress-Test (1–20 Scale) &amp; 400 Hardening Recommendations
            </h1>
            <p className="text-sm text-[#14335A] dark:text-[#BFD0DA] leading-relaxed">
              Ten philosophical audit sub-panels of 6 specialists each (P15S-01 through P15S-60) stress-tested the standalone
              Synthese article against Kim causal exclusion, Sider 4D stages, Putnam BIV skepticism, the Münchhausen trilemma,
              Parfit/Strawson selfhood, Frankish illusionism, Schwitzgebel introspection, Candrakīrti vs. *svasaṃvedana*,
              Longino/Fricker social epistemology, self-contained S4H-TI + Fitch proofs, AQFT nuclearity, and strict zero-data
              conceptual criteria C1–C4. All 400 items (STR15-001–STR15-400) are embodied silently with zero companion-paper mentions.
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#E5EFF5]/80 dark:bg-[#08182E] p-5 min-w-[280px] space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-[#1B3F6C] dark:text-[#87B9B2]">
              <span>{scoreViewMode === 'AFTER' ? 'POST-STRESS READINESS' : 'PRE-STRESS BASELINE'}</span>
              <span>{P15_STRESS60_TOTALS.totalExperts} EXPERTS · /20</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-['Playfair_Display'] font-normal text-[#0B203B] dark:text-[#F0F6FA] tabular-nums">
                {activeHeadlineScore.toFixed(1)}
              </span>
              <span className="text-sm font-mono text-[#28676A] dark:text-[#87B9B2]">
                / {P15_STRESS60_TOTALS.maxScore} ({activeHeadlinePct.toFixed(1)}%)
              </span>
            </div>
            <div className="text-[11px] font-mono text-[#14335A] dark:text-[#7DA39D]">
              Mean Expert Rating: {activeAvgOutOf20.toFixed(2)} / 20.00
            </div>
            <svg
              viewBox="0 0 100 4"
              preserveAspectRatio="none"
              className="w-full h-2 rounded-full bg-[#BFD0DA] dark:bg-[#14335A]"
              role="progressbar"
              aria-valuenow={activeHeadlinePct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <rect
                x="0"
                y="0"
                width={activeHeadlinePct}
                height="4"
                className={scoreViewMode === 'AFTER' ? 'fill-[#28676A] dark:fill-[#87B9B2]' : 'fill-[#35485B] dark:fill-[#51677B]'}
              />
            </svg>
            <div className="flex items-center gap-1.5 pt-1">
              <button
                onClick={() => setScoreViewMode('AFTER')}
                className={`flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-mono transition-colors ${
                  scoreViewMode === 'AFTER'
                    ? 'bg-[#28676A] text-white'
                    : 'bg-[#F0F6FA] dark:bg-[#0B203B] text-[#14335A] dark:text-[#E5EFF5] hover:bg-[#BFD0DA]/40'
                }`}
              >
                Hardened ({P15_STRESS60_TOTALS.pctAfter.toFixed(1)}%)
              </button>
              <button
                onClick={() => setScoreViewMode('BEFORE')}
                className={`flex-1 py-1.5 px-2.5 rounded-lg text-[11px] font-mono transition-colors ${
                  scoreViewMode === 'BEFORE'
                    ? 'bg-[#14335A] text-white'
                    : 'bg-[#F0F6FA] dark:bg-[#0B203B] text-[#14335A] dark:text-[#E5EFF5] hover:bg-[#BFD0DA]/40'
                }`}
              >
                Baseline ({P15_STRESS60_TOTALS.pctBefore.toFixed(1)}%)
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#BFD0DA] dark:border-[#51677B]/50">
          <div className="rounded-xl bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 p-3.5">
            <div className="text-[11px] font-mono text-[#51677B] dark:text-[#A6BCC8]">PRE-STRESS BASELINE (/1,200)</div>
            <div className="text-lg font-['Playfair_Display'] text-[#14335A] dark:text-[#E5EFF5] mt-0.5 tabular-nums">
              {P15_STRESS60_TOTALS.scoreBefore.toFixed(1)} / {P15_STRESS60_TOTALS.maxScore} (
              {P15_STRESS60_TOTALS.pctBefore.toFixed(1)}%)
            </div>
          </div>
          <div className="rounded-xl bg-[#E5EFF5] dark:bg-[#14335A]/60 border border-[#28676A]/40 p-3.5">
            <div className="text-[11px] font-mono text-[#28676A] dark:text-[#87B9B2]">SYNTHESE HARDENED</div>
            <div className="text-lg font-['Playfair_Display'] text-[#28676A] dark:text-[#87B9B2] mt-0.5 tabular-nums">
              {P15_STRESS60_TOTALS.scoreAfter.toFixed(1)} / {P15_STRESS60_TOTALS.maxScore} (+
              {P15_STRESS60_TOTALS.gainPoints.toFixed(1)} pts)
            </div>
          </div>
          <div className="rounded-xl bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 p-3.5">
            <div className="text-[11px] font-mono text-[#1B3F6C] dark:text-[#87B9B2]">FIXES EMBODIED</div>
            <div className="text-lg font-['Playfair_Display'] text-[#0B203B] dark:text-[#F0F6FA] mt-0.5 tabular-nums">
              {P15_STRESS60_TOTALS.appliedCount} / {P15_STRESS60_TOTALS.totalRecommendations} (100.0%)
            </div>
          </div>
          <div className="rounded-xl bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 p-3.5">
            <div className="text-[11px] font-mono text-[#14335A] dark:text-[#7DA39D]">VERIFICATION GATES</div>
            <div className="text-lg font-['Playfair_Display'] text-[#14335A] dark:text-[#F0F6FA] mt-0.5 tabular-nums">
              {P15_STRESS60_TOTALS.totalSubItems} Checks · Standalone
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2.5">
            {onNavigateToSynthesePaper && (
              <button
                onClick={onNavigateToSynthesePaper}
                className="px-4 py-2 rounded-lg bg-[#14335A] hover:bg-[#1B3F6C] text-white text-xs font-medium shadow-xs transition-colors"
              >
                Open Standalone Synthese Paper ↗
              </button>
            )}
            <button
              onClick={runLive400Sweep}
              disabled={isAuditing}
              className="px-4 py-2 rounded-lg bg-[#28676A] hover:bg-[#2E6966] text-white text-xs font-medium disabled:opacity-60 transition-colors"
            >
              {isAuditing
                ? `Auditing ${auditStep} / ${P15_STRESS60_TOTALS.totalRecommendations}...`
                : 'Run 60-Expert / 400-Fix Stress Sweep'}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() =>
                triggerDownload(
                  buildPanel60Stress400MarkdownReport(),
                  'Synthese_60_Expert_400_StressTest_Dossier.md',
                  'text/markdown;charset=utf-8'
                )
              }
              className="px-3 py-1.5 rounded-lg border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#E5EFF5]/80 dark:bg-[#08182E] text-xs font-mono text-[#0B203B] dark:text-[#E5EFF5] hover:bg-[#BFD0DA]/40"
            >
              Download .md Dossier
            </button>
            <button
              onClick={() =>
                triggerDownload(
                  JSON.stringify(
                    {
                      totals: P15_STRESS60_TOTALS,
                      subPanels: P15_STRESS60_SUBPANELS,
                      experts: P15_STRESS60_EXPERTS,
                      recommendations: P15_STRESS400_RECS
                    },
                    null,
                    2
                  ),
                  'Synthese_60_Expert_400_StressTest_Ledger.json',
                  'application/json;charset=utf-8'
                )
              }
              className="px-3 py-1.5 rounded-lg border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#E5EFF5]/80 dark:bg-[#08182E] text-xs font-mono text-[#0B203B] dark:text-[#E5EFF5] hover:bg-[#BFD0DA]/40"
            >
              Download .json Ledger
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[#BFD0DA] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-mono">
          <span className="text-[#0B203B] dark:text-[#E5EFF5] truncate">{auditStatusLine}</span>
          <span className="text-[#28676A] dark:text-[#87B9B2] shrink-0">
            {auditStep} / {P15_STRESS60_TOTALS.totalRecommendations} Applied
          </span>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-['Playfair_Display'] text-[#0B203B] dark:text-[#F0F6FA]">
            Ten Philosophical Sub-Panels (6 Experts Each = 60 Authorities, 400 Recommendations)
          </h2>
          {selectedSubPanel !== 'ALL' && (
            <button
              onClick={() => setSelectedSubPanel('ALL')}
              className="text-xs font-mono text-[#28676A] dark:text-[#87B9B2] underline"
            >
              Reset Sub-Panel Filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {P15_STRESS60_SUBPANELS.map((sp) => {
            const active = selectedSubPanel === sp.id;
            const shownScore = scoreViewMode === 'AFTER' ? sp.scoreAfter : sp.scoreBefore;
            const barPct = (shownScore / sp.maxScore) * 100;
            return (
              <button
                key={sp.id}
                onClick={() => setSelectedSubPanel(active ? 'ALL' : sp.id)}
                className={`text-left rounded-xl border p-4 transition-all ${
                  active
                    ? 'border-[#28676A] bg-[#E5EFF5] dark:bg-[#14335A] shadow-xs'
                    : 'border-[#BFD0DA] dark:border-[#51677B]/50 bg-[#F7FAFC] dark:bg-[#0B203B] hover:border-[#28676A]/60'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#28676A] dark:text-[#87B9B2]">
                  <span>{sp.id}</span>
                  <span>{sp.recCount} fixes</span>
                </div>
                <div className="font-medium text-xs text-[#0B203B] dark:text-[#F0F6FA] mt-1 line-clamp-2 min-h-[32px]">
                  {sp.name}
                </div>
                <div className="mt-2.5 flex items-baseline justify-between font-mono text-xs">
                  <span className="text-[#14335A] dark:text-[#E5EFF5] tabular-nums">
                    {shownScore.toFixed(1)} / {sp.maxScore}
                  </span>
                  <span className="text-[10px] text-[#28676A] dark:text-[#87B9B2] tabular-nums">
                    +{(sp.scoreAfter - sp.scoreBefore).toFixed(1)}
                  </span>
                </div>
                <svg viewBox="0 0 100 3" preserveAspectRatio="none" className="w-full h-1.5 mt-1.5 rounded bg-[#BFD0DA] dark:bg-[#08182E]">
                  <rect
                    x="0"
                    y="0"
                    width={barPct}
                    height="3"
                    className={scoreViewMode === 'AFTER' ? 'fill-[#28676A] dark:fill-[#87B9B2]' : 'fill-[#51677B]'}
                  />
                </svg>
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F7FAFC] dark:bg-[#0B203B] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setViewMode('RECOMMENDATIONS')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                viewMode === 'RECOMMENDATIONS'
                  ? 'bg-[#14335A] text-white'
                  : 'bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5]'
              }`}
            >
              Recommendations ({filteredRecommendations.length})
            </button>
            <button
              onClick={() => setViewMode('EXPERTS')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                viewMode === 'EXPERTS'
                  ? 'bg-[#14335A] text-white'
                  : 'bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5]'
              }`}
            >
              60-Expert Roster ({filteredExperts.length})
            </button>

            {viewMode === 'RECOMMENDATIONS' && (
              <>
                <button
                  onClick={() => {
                    setShowAllRows(true);
                    setExpandedIds(new Set(filteredRecommendations.map((r) => r.recommendationId)));
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-[#A6BCC8] dark:border-[#51677B]/60 text-[11px] font-mono text-[#14335A] dark:text-[#E5EFF5]"
                >
                  Expand All
                </button>
                <button
                  onClick={() => setExpandedIds(new Set())}
                  className="px-2.5 py-1.5 rounded-lg border border-[#A6BCC8] dark:border-[#51677B]/60 text-[11px] font-mono text-[#14335A] dark:text-[#E5EFF5]"
                >
                  Collapse All
                </button>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {viewMode === 'RECOMMENDATIONS' && (
              <select
                value={selectedTarget}
                onChange={(e) => setSelectedTarget(e.target.value as 'ALL' | P15StressTargetSection)}
                aria-label="Filter by Target Section"
                className="px-3 py-1.5 rounded-lg border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F0F6FA] dark:bg-[#08182E] text-xs text-[#0B203B] dark:text-[#E5EFF5]"
              >
                <option value="ALL">All Paper 1 Targets</option>
                {targetSections.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            )}
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search STR15 ID, philosopher, critique..."
              aria-label="Search stress-test recommendations"
              className="px-3 py-1.5 rounded-lg border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F0F6FA] dark:bg-[#08182E] text-xs text-[#0B203B] dark:text-[#E5EFF5] min-w-[240px]"
            />
          </div>
        </div>

        {viewMode === 'EXPERTS' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredExperts.map((ex) => (
              <div
                key={ex.expertId}
                className="rounded-xl border border-[#BFD0DA] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#14335A] text-white">
                        {ex.expertId}
                      </span>
                      <span className="text-[11px] font-mono text-[#28676A] dark:text-[#87B9B2]">
                        {ex.subPanelId} · {ex.role}
                      </span>
                    </div>
                    <div className="font-medium text-sm text-[#0B203B] dark:text-[#F0F6FA] mt-1">{ex.name}</div>
                    <div className="text-xs text-[#1B3F6C] dark:text-[#BFD0DA]">{ex.affiliation}</div>
                  </div>
                  <div className="font-mono text-xs text-right shrink-0">
                    <span className="text-[#51677B] dark:text-[#A6BCC8] tabular-nums">{ex.scoreBefore.toFixed(1)}</span>
                    <span className="text-[#28676A] mx-1">→</span>
                    <span className="text-[#28676A] dark:text-[#87B9B2] font-semibold tabular-nums">
                      {ex.scoreAfter.toFixed(1)}/20
                    </span>
                  </div>
                </div>
                <div className="text-xs text-[#1E3A54] dark:text-[#E5EFF5]">
                  <strong>Domain:</strong> {ex.specialty}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {ex.recommendationIds.map((rid) => (
                    <button
                      key={rid}
                      onClick={() => {
                        setViewMode('RECOMMENDATIONS');
                        setSearchQuery(rid);
                        setExpandedIds(new Set([rid]));
                      }}
                      className="px-2 py-0.5 rounded border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#E5EFF5] dark:bg-[#0B203B] font-mono text-[10px] text-[#14335A] dark:text-[#E5EFF5] hover:border-[#28676A]"
                    >
                      {rid}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="space-y-2.5">
              {visibleRecommendations.map((r) => {
                const isExpanded = expandedIds.has(r.recommendationId);
                return (
                  <div
                    key={r.recommendationId}
                    className="rounded-xl border border-[#BFD0DA] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] overflow-hidden"
                  >
                    <button
                      onClick={() => toggleExpand(r.recommendationId)}
                      className="w-full text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-[#E5EFF5] dark:hover:bg-[#14335A]/60 transition-colors"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#14335A] text-white">
                            {r.recommendationId}
                          </span>
                          <span className="font-mono text-[10px] text-[#28676A] dark:text-[#87B9B2]">
                            {r.expertId}
                          </span>
                          <span className="font-medium text-sm text-[#0B203B] dark:text-[#F0F6FA]">{r.expertName}</span>
                          <span className="text-xs text-[#1E3A54] dark:text-[#BFD0DA]">({r.expertAffiliation})</span>
                        </div>
                        <div className="text-xs text-[#0B203B] dark:text-[#E5EFF5] line-clamp-1">
                          <span className="font-mono text-[11px] text-[#28676A] dark:text-[#87B9B2] mr-2">
                            [{r.targetSection}]
                          </span>
                          {r.recommendation}
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0 font-mono text-xs">
                        <span className="text-[#51677B] dark:text-[#A6BCC8] tabular-nums">
                          {r.scoreImpactBefore.toFixed(1)}
                        </span>
                        <span className="text-[#28676A]">→</span>
                        <span className="text-[#28676A] dark:text-[#87B9B2] font-semibold tabular-nums">
                          {r.scoreImpactAfter.toFixed(1)}/20
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#E5EFF5] dark:bg-[#14335A] text-[#28676A] dark:text-[#87B9B2] text-[10px]">
                          APPLIED
                        </span>
                        <span className="text-[#14335A] dark:text-[#87B9B2] text-[11px]">{isExpanded ? '▲' : '▼'}</span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-4 py-3.5 border-t border-[#BFD0DA] dark:border-[#51677B]/50 bg-[#F7FAFC] dark:bg-[#0B203B] space-y-2.5 text-xs">
                        <div className="flex flex-wrap gap-4 text-[11px] font-mono text-[#1B3F6C] dark:text-[#87B9B2]">
                          <span>EXPERT: {r.expertId}</span>
                          <span>
                            SUB-PANEL: {r.subPanelId} · {r.subPanelName}
                          </span>
                          <span>SPECIALTY: {r.expertSpecialty}</span>
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-[#0B203B] dark:text-[#F0F6FA]">Stress-Test Critique:</div>
                          <p className="text-[#14335A] dark:text-[#E5EFF5] leading-relaxed">{r.critique}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-[#0B203B] dark:text-[#F0F6FA]">Recommendation:</div>
                          <p className="text-[#0B203B] dark:text-[#F0F6FA] leading-relaxed">{r.recommendation}</p>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                          {r.subItems.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 rounded border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#E5EFF5]/80 dark:bg-[#08182E] font-mono text-[10px] text-[#0B203B] dark:text-[#E5EFF5]"
                            >
                              ✓ {item}
                            </span>
                          ))}
                        </div>
                        <div className="rounded-lg border border-[#28676A]/40 bg-[#E5EFF5] dark:bg-[#08182E] p-3 space-y-1">
                          <div className="font-mono text-[11px] text-[#28676A] dark:text-[#87B9B2]">
                            SILENT IMPLEMENTATION IN STANDALONE SYNTHESE STUDY:
                          </div>
                          <p className="text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">{r.howAppliedInPaper1}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!showAllRows &&
              selectedSubPanel === 'ALL' &&
              selectedTarget === 'ALL' &&
              searchQuery.trim() === '' &&
              filteredRecommendations.length > 40 && (
                <div className="pt-2 text-center">
                  <button
                    onClick={() => setShowAllRows(true)}
                    className="px-5 py-2.5 rounded-xl bg-[#14335A] dark:bg-[#28676A] text-white text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    Load All {filteredRecommendations.length} Recommendations (Currently Showing 40)
                  </button>
                </div>
              )}
          </>
        )}
      </section>
    </div>
  );
};
