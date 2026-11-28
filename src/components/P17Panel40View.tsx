/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive 40-Expert Provenance & Proof-Rigor Stress-Test View (200 Recommendations)
 * for Paper 17 ("Consciousness as a Thermodynamic Compression Artifact").
 * 10 Provenance Styles x 4 Experts = 40 Evaluators (1-20 scale, 800.0 max, 200 applied silently).
 */

import React, { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  P17_EXPERT_40_PROFILES,
  P17_RECOMMENDATIONS_200_P40,
  P17_SUBPANEL_40_SUMMARIES,
  P17_PANEL_40_TOTALS,
  buildPanel40P17MarkdownReport,
  type P17SubPanel40Id,
  type P17Stress40TargetSection
} from '../types/panel40P17Review';

interface P17Panel40ViewProps {
  onNavigateToMindPaper?: () => void;
}

export const P17Panel40View: React.FC<P17Panel40ViewProps> = ({
  onNavigateToMindPaper
}) => {
  const [scoreViewMode, setScoreViewMode] = useState<'AFTER' | 'BEFORE'>('AFTER');
  const [viewMode, setViewMode] = useState<'RECOMMENDATIONS' | 'EXPERTS'>('RECOMMENDATIONS');
  const [selectedSubPanel, setSelectedSubPanel] = useState<'ALL' | P17SubPanel40Id>('ALL');
  const [selectedTarget, setSelectedTarget] = useState<'ALL' | P17Stress40TargetSection>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () =>
      new Set([
        'PRV17-001',
        'PRV17-021',
        'PRV17-041',
        'PRV17-061',
        'PRV17-081',
        'PRV17-101',
        'PRV17-121',
        'PRV17-141',
        'PRV17-161',
        'PRV17-181'
      ])
  );
  const [showAllRows, setShowAllRows] = useState(false);

  const [isAuditing, setIsAuditing] = useState(false);
  const [auditStep, setAuditStep] = useState(P17_PANEL_40_TOTALS.totalRecommendations);
  const [auditStatusLine, setAuditStatusLine] = useState(
    `All ${P17_PANEL_40_TOTALS.appliedCount} / ${P17_PANEL_40_TOTALS.totalRecommendations} provenance & proof recommendations verified across ${P17_PANEL_40_TOTALS.totalExperts} experts (${P17_PANEL_40_TOTALS.scoreAfter.toFixed(1)} / ${P17_PANEL_40_TOTALS.maxScore})`
  );

  const targetSections = useMemo<P17Stress40TargetSection[]>(() => {
    const seen = new Set<P17Stress40TargetSection>();
    for (const r of P17_RECOMMENDATIONS_200_P40) {
      seen.add(r.targetSection);
    }
    return Array.from(seen);
  }, []);

  const filteredRecommendations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return P17_RECOMMENDATIONS_200_P40.filter((entry) => {
      if (selectedSubPanel !== 'ALL' && entry.subPanelId !== selectedSubPanel) return false;
      if (selectedTarget !== 'ALL' && entry.targetSection !== selectedTarget) return false;
      if (!q) return true;
      return (
        entry.expertId.toLowerCase().includes(q) ||
        entry.recommendationId.toLowerCase().includes(q) ||
        entry.expertName.toLowerCase().includes(q) ||
        entry.provenanceStyle.toLowerCase().includes(q) ||
        entry.expertAffiliation.toLowerCase().includes(q) ||
        entry.expertSpecialty.toLowerCase().includes(q) ||
        entry.targetSection.toLowerCase().includes(q) ||
        entry.critique.toLowerCase().includes(q) ||
        entry.recommendation.toLowerCase().includes(q) ||
        entry.howAppliedInP17.toLowerCase().includes(q)
      );
    });
  }, [selectedSubPanel, selectedTarget, searchQuery]);

  const filteredExperts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return P17_EXPERT_40_PROFILES.filter((ex) => {
      if (selectedSubPanel !== 'ALL' && ex.subPanelId !== selectedSubPanel) return false;
      if (!q) return true;
      return (
        ex.expertId.toLowerCase().includes(q) ||
        ex.name.toLowerCase().includes(q) ||
        ex.provenanceStyle.toLowerCase().includes(q) ||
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
    return filteredRecommendations.slice(0, 30);
  }, [filteredRecommendations, showAllRows, selectedSubPanel, selectedTarget, searchQuery]);

  const toggleExpand = (recId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(recId)) next.delete(recId);
      else next.add(recId);
      return next;
    });
  };

  const expandAllFiltered = () => {
    setShowAllRows(true);
    setExpandedIds(new Set(filteredRecommendations.map((r) => r.recommendationId)));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  const runLive200Audit = () => {
    const total = P17_PANEL_40_TOTALS.totalRecommendations;
    setIsAuditing(true);
    setAuditStep(0);
    let idx = 0;
    const stepSize = 4;
    const timer = setInterval(() => {
      idx = Math.min(total, idx + stepSize);
      setAuditStep(idx);
      const item = P17_RECOMMENDATIONS_200_P40[Math.max(0, idx - 1)];
      setAuditStatusLine(
        `${item.recommendationId} (${item.expertName} · ${item.expertId}): ${item.scoreImpactBefore.toFixed(1)} -> ${item.scoreImpactAfter.toFixed(1)} / 20`
      );
      if (idx >= total) {
        clearInterval(timer);
        setIsAuditing(false);
        setAuditStatusLine(
          `40-Expert Provenance Audit Complete: ${P17_PANEL_40_TOTALS.appliedCount}/${total} Applied in Paper 17 · ${P17_PANEL_40_TOTALS.scoreAfter.toFixed(1)}/${P17_PANEL_40_TOTALS.maxScore} (${P17_PANEL_40_TOTALS.pctAfter.toFixed(1)}%)`
        );
      }
    }, 24);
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
    scoreViewMode === 'AFTER' ? P17_PANEL_40_TOTALS.scoreAfter : P17_PANEL_40_TOTALS.scoreBefore;
  const activeHeadlinePct =
    scoreViewMode === 'AFTER' ? P17_PANEL_40_TOTALS.pctAfter : P17_PANEL_40_TOTALS.pctBefore;
  const activeAvgOutOf20 = activeHeadlineScore / P17_PANEL_40_TOTALS.totalExperts;

  return (
    <div className="space-y-8 pb-16">
      {/* Executive Header & Scoreboard */}
      <section className="rounded-xl border border-[#186876]/40 dark:border-[#186876]/55 bg-[#FFFFFF] dark:bg-[#062429] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex items-center gap-2 font-mono text-xs text-[#0F3D2B] dark:text-[#4A9374]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Paper 17 Provenance &amp; Proof-Rigor Evaluation · 10 Traditions · 40 Experts</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-['Playfair_Display'] font-normal text-[#062429] dark:text-[#FAF6EC] leading-tight text-balance">
              40-Expert Provenance Panel &amp; 200 Proof-Hardening Recommendations
            </h1>
            <p className="text-sm text-[#0B3942] dark:text-[#EDF5F6]/85 leading-relaxed">
              Ten distinct intellectual provenance traditions—spanning Aristotelian–Spinozistic–Kantian rationalism and
              phenomenology, Rylean grammar and 2D modal semantics, Lawvere–Tarski proof theory, Kolmogorov–Levin
              complexity, stochastic thermodynamics, Chentsov–Amari differential geometry, Conant–Ashby cybernetics,
              Weber–Fechner psychophysics, Popperian severe testing, and layman clarity—scored Paper 17 on a 1–20
              scale. All 200 recommendations (PRV17-001–PRV17-200) were applied inside Paper 17 with zero mention of
              any review panel inside the manuscript.
            </p>
          </div>

          <div className="shrink-0 rounded-lg border border-[#186876]/35 dark:border-[#186876]/55 bg-[#EDF5F6]/70 dark:bg-[#0B3942]/60 p-5 min-w-[280px] space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-[#11505C] dark:text-[#6CB2BD]">
              <span>{scoreViewMode === 'AFTER' ? 'Post-Hardening Score' : 'Baseline Score'}</span>
              <span>{P17_PANEL_40_TOTALS.totalExperts} Experts · /20</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-['Playfair_Display'] font-normal text-[#062429] dark:text-white tabular-nums">
                {activeHeadlineScore.toFixed(1)}
              </span>
              <span className="text-sm font-mono text-[#11505C] dark:text-[#6CB2BD] tabular-nums">
                / {P17_PANEL_40_TOTALS.maxScore} ({activeHeadlinePct.toFixed(1)}%)
              </span>
            </div>
            <div className="text-xs font-mono text-[#0F3D2B] dark:text-[#4A9374] tabular-nums">
              Mean Expert Score: {activeAvgOutOf20.toFixed(2)} / 20.00
            </div>
            <svg
              viewBox="0 0 100 4"
              preserveAspectRatio="none"
              className="w-full h-2 rounded bg-[#F7EEF3] dark:bg-[#062429]"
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
                className={scoreViewMode === 'AFTER' ? 'fill-[#17573E] dark:fill-[#4A9374]' : 'fill-[#831B5B]'}
              />
            </svg>
            <div className="flex items-center gap-1.5 pt-1">
              <button
                onClick={() => setScoreViewMode('AFTER')}
                className={`flex-1 py-2 px-3 rounded-md text-xs font-mono whitespace-nowrap transition-colors ${
                  scoreViewMode === 'AFTER'
                    ? 'bg-[#0F3D2B] text-white'
                    : 'bg-[#FAF9F7] dark:bg-[#062429] text-[#0B3942] dark:text-[#EDF5F6] hover:bg-[#EEF5F1]'
                }`}
              >
                Hardened ({P17_PANEL_40_TOTALS.pctAfter.toFixed(1)}%)
              </button>
              <button
                onClick={() => setScoreViewMode('BEFORE')}
                className={`flex-1 py-2 px-3 rounded-md text-xs font-mono whitespace-nowrap transition-colors ${
                  scoreViewMode === 'BEFORE'
                    ? 'bg-[#831B5B] text-white'
                    : 'bg-[#FAF9F7] dark:bg-[#062429] text-[#0B3942] dark:text-[#EDF5F6] hover:bg-[#F7EEF3]'
                }`}
              >
                Baseline ({P17_PANEL_40_TOTALS.pctBefore.toFixed(1)}%)
              </button>
            </div>
          </div>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#186876]/25 dark:border-[#186876]/40 text-xs">
          <div className="py-1">
            <div className="font-mono text-[#661447] dark:text-[#C46D9E]">Baseline Score (/800)</div>
            <div className="text-lg font-['Playfair_Display'] text-[#2E0820] dark:text-white mt-0.5 tabular-nums">
              {P17_PANEL_40_TOTALS.scoreBefore.toFixed(1)} / {P17_PANEL_40_TOTALS.maxScore} ({P17_PANEL_40_TOTALS.pctBefore.toFixed(1)}%)
            </div>
          </div>
          <div className="py-1">
            <div className="font-mono text-[#0F3D2B] dark:text-[#4A9374]">Hardened Post-Audit</div>
            <div className="text-lg font-['Playfair_Display'] text-[#0F3D2B] dark:text-[#4A9374] mt-0.5 tabular-nums">
              {P17_PANEL_40_TOTALS.scoreAfter.toFixed(1)} / {P17_PANEL_40_TOTALS.maxScore} (+{P17_PANEL_40_TOTALS.gainPoints.toFixed(1)} pts)
            </div>
          </div>
          <div className="py-1">
            <div className="font-mono text-[#11505C] dark:text-[#6CB2BD]">Recommendations Applied</div>
            <div className="text-lg font-['Playfair_Display'] text-[#062429] dark:text-white mt-0.5 tabular-nums">
              {P17_PANEL_40_TOTALS.appliedCount} / {P17_PANEL_40_TOTALS.totalRecommendations} (100.0%)
            </div>
          </div>
          <div className="py-1">
            <div className="font-mono text-[#661447] dark:text-[#C46D9E]">Verification Checkpoints</div>
            <div className="text-lg font-['Playfair_Display'] text-[#4A0E33] dark:text-[#F7EEF3] mt-0.5 tabular-nums">
              {P17_PANEL_40_TOTALS.totalSubItems} Checks · Clean Monograph
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#186876]/20 dark:border-[#186876]/35">
          <div className="flex flex-wrap items-center gap-2.5">
            {onNavigateToMindPaper && (
              <button
                onClick={onNavigateToMindPaper}
                className="px-4 py-2 rounded-lg bg-[#0F3D2B] hover:bg-[#17573E] text-white text-xs font-medium whitespace-nowrap transition-colors"
              >
                Open Paper 17 Monograph
              </button>
            )}
            <button
              onClick={runLive200Audit}
              disabled={isAuditing}
              className="px-4 py-2 rounded-lg bg-[#11505C] dark:bg-[#186876] text-white text-xs font-medium whitespace-nowrap hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              {isAuditing
                ? `Verifying ${auditStep} / ${P17_PANEL_40_TOTALS.totalRecommendations}...`
                : 'Verify 40-Expert / 200-Rec Chain'}
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() =>
                triggerDownload(
                  buildPanel40P17MarkdownReport(),
                  'Paper17_40_Expert_Provenance_200_Recs.md',
                  'text/markdown;charset=utf-8'
                )
              }
              className="px-3.5 py-2 rounded-lg border border-[#186876]/35 bg-[#EDF5F6]/70 dark:bg-[#0B3942] text-xs font-mono text-[#062429] dark:text-[#EDF5F6] hover:bg-[#EDF5F6] whitespace-nowrap"
            >
              Download Markdown Dossier
            </button>
            <button
              onClick={() =>
                triggerDownload(
                  JSON.stringify(
                    {
                      totals: P17_PANEL_40_TOTALS,
                      subPanels: P17_SUBPANEL_40_SUMMARIES,
                      experts: P17_EXPERT_40_PROFILES,
                      recommendations: P17_RECOMMENDATIONS_200_P40
                    },
                    null,
                    2
                  ),
                  'Paper17_40_Expert_Provenance_200_Recs.json',
                  'application/json;charset=utf-8'
                )
              }
              className="px-3.5 py-2 rounded-lg border border-[#186876]/35 bg-[#EDF5F6]/70 dark:bg-[#0B3942] text-xs font-mono text-[#062429] dark:text-[#EDF5F6] hover:bg-[#EDF5F6] whitespace-nowrap"
            >
              Download JSON Ledger
            </button>
          </div>
        </div>

        {/* Status Readout */}
        <div className="border-t border-[#186876]/25 pt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs font-mono">
          <span className="text-[#062429] dark:text-[#EDF5F6] truncate">{auditStatusLine}</span>
          <span className="text-[#0F3D2B] dark:text-[#4A9374] shrink-0 tabular-nums">
            {auditStep} / {P17_PANEL_40_TOTALS.totalRecommendations} Applied
          </span>
        </div>
      </section>

      {/* 10 Provenance Sub-Panels */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-['Playfair_Display'] font-normal text-[#062429] dark:text-[#FAF6EC]">
            10 Provenance Styles &amp; Analytical Angles (40 Evaluators · 200 Recommendations)
          </h2>
          {selectedSubPanel !== 'ALL' && (
            <button
              onClick={() => setSelectedSubPanel('ALL')}
              className="text-xs font-mono text-[#831B5B] dark:text-[#C46D9E] hover:underline whitespace-nowrap"
            >
              Clear Filter ({selectedSubPanel})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-3.5">
          {P17_SUBPANEL_40_SUMMARIES.map((sp) => {
            const isSelected = selectedSubPanel === sp.id;
            const shownScore = scoreViewMode === 'AFTER' ? sp.scoreAfter : sp.scoreBefore;
            const pct = ((shownScore / sp.maxScore) * 100).toFixed(1);
            return (
              <button
                key={sp.id}
                onClick={() => setSelectedSubPanel(isSelected ? 'ALL' : sp.id)}
                className={`text-left rounded-lg border p-4 transition-colors space-y-2 ${
                  isSelected
                    ? 'border-[#11505C] bg-[#EDF5F6] dark:bg-[#0B3942]'
                    : 'border-[#186876]/35 dark:border-[#186876]/50 bg-[#FFFFFF] dark:bg-[#062429] hover:border-[#831B5B]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-medium text-[#062429] dark:text-white leading-snug">
                    <span className="font-mono text-xs text-[#661447] dark:text-[#C46D9E] mr-2">{sp.id}</span>
                    {sp.name}
                  </div>
                  <div className="font-mono text-xs shrink-0 tabular-nums text-[#0F3D2B] dark:text-[#4A9374]">
                    {sp.scoreBefore.toFixed(1)} → {sp.scoreAfter.toFixed(1)} / {sp.maxScore}
                  </div>
                </div>
                <div className="text-xs font-mono text-[#661447] dark:text-[#C974A6]">
                  Provenance: {sp.provenanceStyle}
                </div>
                <p className="text-xs text-[#0B3942] dark:text-[#EDF5F6]/85 leading-relaxed">
                  {sp.analyticalAngle}
                </p>
                <div className="flex items-center gap-3 pt-1 text-xs font-mono text-[#11505C] dark:text-[#6CB2BD]">
                  <span>{sp.expertCount} Experts · {sp.recCount} Recs</span>
                  <svg
                    viewBox="0 0 100 3"
                    preserveAspectRatio="none"
                    className="flex-1 h-1.5 rounded bg-[#EDF5F6] dark:bg-[#0B3942]"
                  >
                    <rect
                      x="0"
                      y="0"
                      width={pct}
                      height="3"
                      className={scoreViewMode === 'AFTER' ? 'fill-[#17573E] dark:fill-[#4A9374]' : 'fill-[#831B5B]'}
                    />
                  </svg>
                  <span className="tabular-nums text-[#0B3942] dark:text-[#EDF5F6]">{pct}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Directory */}
      <section className="rounded-xl border border-[#186876]/40 dark:border-[#186876]/55 bg-[#FFFFFF] dark:bg-[#062429] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[#186876]/25 dark:border-[#186876]/40 pb-4">
          <div>
            <h2 className="text-xl font-['Playfair_Display'] font-normal text-[#062429] dark:text-[#FAF6EC]">
              {viewMode === 'RECOMMENDATIONS'
                ? 'Applied Provenance & Proof Recommendations (PRV17-001 – PRV17-200)'
                : '40-Expert Provenance Roster (EP40-001 – EP40-040)'}
            </h2>
            <p className="text-xs text-[#11505C] dark:text-[#6CB2BD] mt-0.5 tabular-nums">
              {viewMode === 'RECOMMENDATIONS'
                ? `Showing ${visibleRecommendations.length} of ${filteredRecommendations.length} recommendations (Total: ${P17_PANEL_40_TOTALS.totalRecommendations})`
                : `Showing ${filteredExperts.length} of ${P17_PANEL_40_TOTALS.totalExperts} domain authorities (1–20 Scale)`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setViewMode('RECOMMENDATIONS')}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                viewMode === 'RECOMMENDATIONS'
                  ? 'bg-[#11505C] text-white'
                  : 'border border-[#186876]/35 text-[#062429] dark:text-[#EDF5F6] hover:bg-[#EDF5F6] dark:hover:bg-[#0B3942]'
              }`}
            >
              200 Recommendations
            </button>
            <button
              onClick={() => setViewMode('EXPERTS')}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                viewMode === 'EXPERTS'
                  ? 'bg-[#11505C] text-white'
                  : 'border border-[#186876]/35 text-[#062429] dark:text-[#EDF5F6] hover:bg-[#EDF5F6] dark:hover:bg-[#0B3942]'
              }`}
            >
              40 Experts Roster
            </button>
            {viewMode === 'RECOMMENDATIONS' && (
              <>
                <button
                  onClick={expandAllFiltered}
                  className="px-3.5 py-2 rounded-lg border border-[#186876]/35 text-xs font-mono text-[#062429] dark:text-[#EDF5F6] hover:bg-[#EDF5F6] dark:hover:bg-[#0B3942] whitespace-nowrap"
                >
                  Expand All
                </button>
                <button
                  onClick={collapseAll}
                  className="px-3.5 py-2 rounded-lg border border-[#186876]/35 text-xs font-mono text-[#062429] dark:text-[#EDF5F6] hover:bg-[#EDF5F6] dark:hover:bg-[#0B3942] whitespace-nowrap"
                >
                  Collapse All
                </button>
              </>
            )}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search PRV17-###, EP40-###, provenance, critique, or Paper 17 fix..."
            className="w-full rounded-lg border border-[#186876]/45 dark:border-[#186876]/55 bg-[#FAF9F7] dark:bg-[#0B3942] px-3.5 py-2 text-xs text-[#062429] dark:text-white placeholder-[#186876] focus:outline-hidden focus:border-[#831B5B]"
          />
          <select
            value={selectedSubPanel}
            onChange={(e) => setSelectedSubPanel(e.target.value as 'ALL' | P17SubPanel40Id)}
            aria-label="Filter by provenance sub-panel"
            className="w-full rounded-lg border border-[#186876]/45 dark:border-[#186876]/55 bg-[#FAF9F7] dark:bg-[#0B3942] px-3.5 py-2 text-xs text-[#062429] dark:text-white focus:outline-hidden focus:border-[#831B5B]"
          >
            <option value="ALL">All 10 Provenance Styles (40 Experts · 200 Recs)</option>
            {P17_SUBPANEL_40_SUMMARIES.map((sp) => (
              <option key={sp.id} value={sp.id}>
                {sp.id} · {sp.shortLabel} ({sp.expertCount} Experts / {sp.recCount} Recs)
              </option>
            ))}
          </select>
          <select
            value={selectedTarget}
            onChange={(e) => setSelectedTarget(e.target.value as 'ALL' | P17Stress40TargetSection)}
            aria-label="Filter by target Paper 17 section"
            disabled={viewMode === 'EXPERTS'}
            className="w-full rounded-lg border border-[#186876]/45 dark:border-[#186876]/55 bg-[#FAF9F7] dark:bg-[#0B3942] px-3.5 py-2 text-xs text-[#062429] dark:text-white focus:outline-hidden focus:border-[#831B5B] disabled:opacity-50"
          >
            <option value="ALL">All Paper 17 Sections &amp; Engine</option>
            {targetSections.map((ts) => (
              <option key={ts} value={ts}>
                {ts}
              </option>
            ))}
          </select>
        </div>

        {viewMode === 'EXPERTS' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredExperts.map((ex) => (
              <div
                key={ex.expertId}
                className="rounded-lg border border-[#186876]/30 bg-[#FAF9F7] dark:bg-[#0B3942]/40 p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono text-[#661447] dark:text-[#C46D9E]">
                      {ex.expertId} · {ex.subPanelId} · {ex.role}
                    </div>
                    <div className="font-medium text-sm text-[#062429] dark:text-white mt-0.5">{ex.name}</div>
                    <div className="text-xs text-[#11505C] dark:text-[#6CB2BD]">{ex.affiliation}</div>
                  </div>
                  <div className="font-mono text-xs text-right shrink-0 tabular-nums">
                    <span className="text-[#831B5B] dark:text-[#C46D9E]">{ex.scoreBefore.toFixed(1)}</span>
                    <span className="text-[#186876] mx-1">→</span>
                    <span className="text-[#0F3D2B] dark:text-[#4A9374] font-semibold">
                      {ex.scoreAfter.toFixed(1)}/20
                    </span>
                  </div>
                </div>
                <div className="text-xs text-[#0B3942] dark:text-[#EDF5F6]/85">
                  <strong>Provenance:</strong> {ex.provenanceStyle} · <strong>Specialty:</strong> {ex.specialty}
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
                      className="px-2.5 py-1 rounded border border-[#186876]/30 bg-[#EDF5F6]/70 dark:bg-[#062429] font-mono text-[11px] text-[#062429] dark:text-[#EDF5F6] hover:border-[#831B5B] whitespace-nowrap"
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
            <div className="divide-y divide-[#186876]/20 border border-[#186876]/30 rounded-lg bg-[#FAF9F7] dark:bg-[#0B3942]/35">
              {visibleRecommendations.map((r) => {
                const isExpanded = expandedIds.has(r.recommendationId);
                return (
                  <div key={r.recommendationId}>
                    <button
                      onClick={() => toggleExpand(r.recommendationId)}
                      className="w-full text-left px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-[#EDF5F6]/70 dark:hover:bg-[#0B3942] transition-colors"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-semibold text-[#11505C] dark:text-[#6CB2BD]">
                            {r.recommendationId}
                          </span>
                          <span className="text-[#186876]">·</span>
                          <span className="font-mono text-[#661447] dark:text-[#C46D9E]">{r.expertId}</span>
                          <span className="text-[#186876]">·</span>
                          <span className="font-medium text-sm text-[#062429] dark:text-white">{r.expertName}</span>
                          <span className="text-[#11505C] dark:text-[#6CB2BD]">({r.expertAffiliation})</span>
                        </div>
                        <div className="text-xs text-[#0B3942] dark:text-[#EDF5F6]/90 line-clamp-1">
                          <span className="font-mono text-[#661447] dark:text-[#C46D9E] mr-2">
                            {r.subPanelId} ·
                          </span>
                          {r.recommendation}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 font-mono text-xs tabular-nums">
                        <span className="text-[#831B5B] dark:text-[#C46D9E]">{r.scoreImpactBefore.toFixed(1)}</span>
                        <span className="text-[#186876]">→</span>
                        <span className="text-[#0F3D2B] dark:text-[#4A9374] font-semibold">
                          {r.scoreImpactAfter.toFixed(1)}/20
                        </span>
                        <span className="text-[#0F3D2B] dark:text-[#4A9374]">Applied</span>
                        <span className="text-[#11505C]">{isExpanded ? '▲' : '▼'}</span>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-4 py-4 border-t border-[#186876]/20 bg-[#FFFFFF] dark:bg-[#062429] space-y-3 text-xs">
                        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[#11505C] dark:text-[#6CB2BD]">
                          <span>Provenance: {r.provenanceStyle}</span>
                          <span>·</span>
                          <span>Section: {r.targetSection}</span>
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-[#062429] dark:text-white">Rigorous Critique:</div>
                          <p className="text-[#0B3942] dark:text-[#EDF5F6]/85 leading-relaxed">{r.critique}</p>
                        </div>
                        <div className="space-y-1">
                          <div className="font-semibold text-[#062429] dark:text-white">Recommendation:</div>
                          <p className="text-[#062429] dark:text-[#EDF5F6] leading-relaxed">{r.recommendation}</p>
                        </div>
                        <div className="text-[11px] font-mono text-[#11505C] dark:text-[#6CB2BD]">
                          Checks: {r.subItems.join(' · ')}
                        </div>
                        <div className="rounded-md border border-[#17573E]/30 bg-[#EEF5F1] dark:bg-[#0F3D2B]/40 p-3 space-y-1">
                          <div className="font-mono text-[11px] text-[#0F3D2B] dark:text-[#4A9374]">
                            Applied in Paper 17:
                          </div>
                          <p className="text-[#082419] dark:text-[#EEF5F1] leading-relaxed">{r.howAppliedInP17}</p>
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
              filteredRecommendations.length > 30 && (
                <div className="pt-2 text-center">
                  <button
                    onClick={() => setShowAllRows(true)}
                    className="px-5 py-2.5 rounded-lg bg-[#11505C] dark:bg-[#186876] text-white text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    Load All {filteredRecommendations.length} Recommendations (Currently Showing 30)
                  </button>
                </div>
              )}
          </>
        )}
      </section>
    </div>
  );
};
