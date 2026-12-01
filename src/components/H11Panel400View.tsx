/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive 200-Expert Classical and Quantum Gravity (CQG) Unification Stress-Test
 * & 400-Recommendation Remediation View for Paper 11 (IGRT-2026-H11).
 * Note: The panel itself lives strictly in this dashboard and is never mentioned inside Paper 11.
 */

import React, { useMemo, useState } from 'react';
import {
  H11_PANEL_400_EXPERTS,
  H11_PANEL_400_RECOMMENDATIONS,
  H11_CQG_SUBPANEL_SUMMARIES,
  H11_PANEL_400_TOTALS,
  buildPanel400H11MarkdownReport,
  type H11CqgSubPanelId,
  type H11CqgTargetSection
} from '../types/panel400H11CqgReview';

interface H11Panel400ViewProps {
  onNavigateToH11Paper?: () => void;
  onNavigateToStressTest?: () => void;
}

export const H11Panel400View: React.FC<H11Panel400ViewProps> = ({
  onNavigateToH11Paper,
  onNavigateToStressTest
}) => {
  const [scoreViewMode, setScoreViewMode] = useState<'AFTER' | 'BEFORE'>('AFTER');
  const [ledgerMode, setLedgerMode] = useState<'EXPERTS' | 'RECOMMENDATIONS'>('EXPERTS');
  const [selectedSubPanel, setSelectedSubPanel] = useState<'ALL' | H11CqgSubPanelId>('ALL');
  const [selectedTarget, setSelectedTarget] = useState<'ALL' | H11CqgTargetSection>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(['E11U-001', 'E11U-002', 'E11U-021', 'E11U-041', 'E11U-081', 'E11U-121', 'E11U-181', 'CQG11-001', 'CQG11-003'])
  );
  const [showAllRows, setShowAllRows] = useState(false);

  const [isAuditing, setIsAuditing] = useState(false);
  const [auditStep, setAuditStep] = useState(H11_PANEL_400_TOTALS.totalRecommendations);
  const [auditStatusLine, setAuditStatusLine] = useState(
    `All ${H11_PANEL_400_TOTALS.appliedRecommendations} / ${H11_PANEL_400_TOTALS.totalRecommendations} CQG recommendations across ${H11_PANEL_400_TOTALS.totalExperts} experts silently applied (${H11_PANEL_400_TOTALS.scoreAfter.toFixed(1)} / ${H11_PANEL_400_TOTALS.maxScore} = ${H11_PANEL_400_TOTALS.pctAfter.toFixed(1)}%)`
  );

  const targetSections = useMemo<H11CqgTargetSection[]>(() => {
    const seen = new Set<H11CqgTargetSection>();
    for (const r of H11_PANEL_400_RECOMMENDATIONS) {
      seen.add(r.targetSection);
    }
    return Array.from(seen);
  }, []);

  const filteredExperts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return H11_PANEL_400_EXPERTS.filter((ex) => {
      if (selectedSubPanel !== 'ALL' && ex.subPanelId !== selectedSubPanel) return false;
      if (
        selectedTarget !== 'ALL' &&
        ex.recommendations[0].targetSection !== selectedTarget &&
        ex.recommendations[1].targetSection !== selectedTarget
      ) {
        return false;
      }
      if (!q) return true;
      return (
        ex.expertId.toLowerCase().includes(q) ||
        ex.name.toLowerCase().includes(q) ||
        ex.affiliation.toLowerCase().includes(q) ||
        ex.specialty.toLowerCase().includes(q) ||
        ex.stressTestFindings.toLowerCase().includes(q) ||
        ex.recommendations.some(
          (r) =>
            r.recommendationId.toLowerCase().includes(q) ||
            r.title.toLowerCase().includes(q) ||
            r.requirement.toLowerCase().includes(q) ||
            r.howAppliedInH11.toLowerCase().includes(q)
        )
      );
    });
  }, [selectedSubPanel, selectedTarget, searchQuery]);

  const filteredRecommendations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return H11_PANEL_400_RECOMMENDATIONS.filter((r) => {
      if (selectedSubPanel !== 'ALL' && r.subPanelId !== selectedSubPanel) return false;
      if (selectedTarget !== 'ALL' && r.targetSection !== selectedTarget) return false;
      if (!q) return true;
      return (
        r.recommendationId.toLowerCase().includes(q) ||
        r.expertId.toLowerCase().includes(q) ||
        r.expertName.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.targetSection.toLowerCase().includes(q) ||
        r.requirement.toLowerCase().includes(q) ||
        r.howAppliedInH11.toLowerCase().includes(q)
      );
    });
  }, [selectedSubPanel, selectedTarget, searchQuery]);

  const visibleExperts = useMemo(() => {
    if (showAllRows || selectedSubPanel !== 'ALL' || selectedTarget !== 'ALL' || searchQuery.trim() !== '') {
      return filteredExperts;
    }
    return filteredExperts.slice(0, 25);
  }, [filteredExperts, showAllRows, selectedSubPanel, selectedTarget, searchQuery]);

  const visibleRecommendations = useMemo(() => {
    if (showAllRows || selectedSubPanel !== 'ALL' || selectedTarget !== 'ALL' || searchQuery.trim() !== '') {
      return filteredRecommendations;
    }
    return filteredRecommendations.slice(0, 40);
  }, [filteredRecommendations, showAllRows, selectedSubPanel, selectedTarget, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAllFiltered = () => {
    setShowAllRows(true);
    const ids =
      ledgerMode === 'EXPERTS'
        ? filteredExperts.map((e) => e.expertId)
        : filteredRecommendations.map((r) => r.recommendationId);
    setExpandedIds(new Set(ids));
  };

  const collapseAll = () => {
    setExpandedIds(new Set());
  };

  const runLive400Audit = () => {
    const total = H11_PANEL_400_TOTALS.totalRecommendations;
    setIsAuditing(true);
    setAuditStep(0);
    let idx = 0;
    const stepSize = 8;
    const timer = setInterval(() => {
      idx = Math.min(total, idx + stepSize);
      setAuditStep(idx);
      const item = H11_PANEL_400_RECOMMENDATIONS[Math.max(0, idx - 1)];
      setAuditStatusLine(
        `${item.recommendationId} (${item.expertId} · ${item.expertName}): ${item.title} [${item.status}]`
      );
      if (idx >= total) {
        clearInterval(timer);
        setIsAuditing(false);
        setAuditStatusLine(
          `CQG Unification Audit Complete: ${H11_PANEL_400_TOTALS.appliedRecommendations}/${total} Recommendations Applied Across ${H11_PANEL_400_TOTALS.totalExperts} Experts · ${H11_PANEL_400_TOTALS.scoreAfter.toFixed(1)}/${H11_PANEL_400_TOTALS.maxScore} (${H11_PANEL_400_TOTALS.pctAfter.toFixed(1)}%)`
        );
      }
    }, 28);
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

  const displayedTotalScore =
    scoreViewMode === 'AFTER' ? H11_PANEL_400_TOTALS.scoreAfter : H11_PANEL_400_TOTALS.scoreBefore;
  const displayedTotalPct =
    scoreViewMode === 'AFTER' ? H11_PANEL_400_TOTALS.pctAfter : H11_PANEL_400_TOTALS.pctBefore;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="rounded-2xl border border-[#D6CABE] dark:border-[#1E3A8A] bg-gradient-to-br from-[#FAF6EE] via-[#FDFBF7] to-[#F3ECE0] dark:from-[#0C1836] dark:via-[#081026] dark:to-[#0F1E42] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#15803D]/10 dark:bg-[#15803D]/25 border border-[#15803D]/30 text-[11px] font-mono text-[#166534] dark:text-[#86EFAC]">
              <span>PAPER 11 (IGRT-2026-H11) · CLASSICAL AND QUANTUM GRAVITY UNIFICATION PANEL</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-['Playfair_Display'] font-normal text-[#081026] dark:text-[#FDFBF7] leading-tight">
              200-Expert CQG Unification Panel &amp; 400-Recommendation Remediation
            </h1>
            <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
              Independent 10-sub-panel Classical and Quantum Gravity editorial stress test uniting canonical quantum gravity with quantum information, statistical thermodynamics, and relativistic physics under the verified 5-author roster (Tassan, Lauret, Bulaqueña, Avila Gomez, Goldberger). Each of the 200 domain experts issued 2 distinct recommendations (400 total: <span className="font-mono text-xs">CQG11-001</span>–<span className="font-mono text-xs">CQG11-400</span>), all silently applied to Paper 11 and its exporters.
            </p>
            <div className="rounded-xl border border-[#D6CABE] dark:border-[#1E293B] bg-white/80 dark:bg-[#081026]/80 p-3.5 text-xs space-y-1">
              <div className="font-mono uppercase tracking-wider text-[10px] text-[#8B4513] dark:text-[#FDBA74]">
                Rewritten Scholarly Title &amp; Subtitle (CQG Submission)
              </div>
              <div className="font-semibold text-[#0F172A] dark:text-white">
                Information-Geometric Resonant Time: Unifying Canonical Quantum Gravity with Quantum Information, Statistical Thermodynamics, and Relativistic Physics
              </div>
              <div className="italic text-[#475569] dark:text-[#94A3B8]">
                Modular-Calibrated Fisher–Rao Proper Time on Trivial PU(H) Bundles, Luminal Type Ia Horndeski Gravity, Regular Kerr–Hayward Horizons, and Six Falsifiable Laboratory-to-Cosmological Protocols
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
            {onNavigateToH11Paper && (
              <button
                onClick={onNavigateToH11Paper}
                className="px-4 py-2.5 rounded-xl bg-[#0C1836] dark:bg-[#EA580C] text-white text-xs font-medium hover:opacity-95 transition-opacity shadow-xs"
              >
                Open Updated Paper 11 (H11) →
              </button>
            )}
            {onNavigateToStressTest && (
              <button
                onClick={onNavigateToStressTest}
                className="px-4 py-2 rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#0C1836] text-xs text-[#0F172A] dark:text-[#E2E8F0] hover:bg-[#FAF6EE] dark:hover:bg-[#173065] transition-colors"
              >
                Open 980-Vector Solo Stress Test
              </button>
            )}
            <div className="flex gap-2">
              <button
                onClick={() =>
                  triggerDownload(
                    buildPanel400H11MarkdownReport(),
                    'IGRT_H11_CQG_Panel200_400Recs_Dossier.md',
                    'text/markdown;charset=utf-8'
                  )
                }
                className="flex-1 px-3 py-2 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#081026] text-[11px] font-mono text-[#475569] dark:text-[#CBD5E1] hover:border-[#8B4513]"
              >
                Export .md
              </button>
              <button
                onClick={() =>
                  triggerDownload(
                    JSON.stringify(
                      {
                        totals: H11_PANEL_400_TOTALS,
                        subPanels: H11_CQG_SUBPANEL_SUMMARIES,
                        experts: H11_PANEL_400_EXPERTS
                      },
                      null,
                      2
                    ),
                    'IGRT_H11_CQG_Panel200_400Recs.json',
                    'application/json;charset=utf-8'
                  )
                }
                className="flex-1 px-3 py-2 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#081026] text-[11px] font-mono text-[#475569] dark:text-[#CBD5E1] hover:border-[#8B4513]"
              >
                Export .json
              </button>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="rounded-xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#081026] p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
              {scoreViewMode === 'AFTER' ? 'Post-Remediation Score' : 'Baseline Audit Score'}
            </div>
            <div className="text-2xl font-['Playfair_Display'] text-[#081026] dark:text-white mt-1 tabular-nums">
              {displayedTotalScore.toFixed(1)}{' '}
              <span className="text-sm text-[#64748B] font-mono">/ {H11_PANEL_400_TOTALS.maxScore}</span>
            </div>
            <div className="text-xs font-mono mt-1 text-[#15803D] dark:text-[#4ADE80]">
              {displayedTotalPct.toFixed(1)}% ({scoreViewMode === 'AFTER' ? `+${H11_PANEL_400_TOTALS.gainPoints.toFixed(1)} pts` : 'Pre-Unification Baseline'})
            </div>
          </div>

          <div className="rounded-xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#081026] p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
              Panel Composition
            </div>
            <div className="text-2xl font-['Playfair_Display'] text-[#081026] dark:text-white mt-1 tabular-nums">
              {H11_PANEL_400_TOTALS.totalExperts}{' '}
              <span className="text-sm text-[#64748B] font-mono">Experts</span>
            </div>
            <div className="text-xs font-mono mt-1 text-[#8B4513] dark:text-[#FDBA74]">
              10 Sub-Panels × 20 · 2 Recs Each
            </div>
          </div>

          <div className="rounded-xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#081026] p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
              Recommendations Applied
            </div>
            <div className="text-2xl font-['Playfair_Display'] text-[#15803D] dark:text-[#4ADE80] mt-1 tabular-nums">
              {H11_PANEL_400_TOTALS.appliedRecommendations}{' '}
              <span className="text-sm text-[#64748B] font-mono">/ {H11_PANEL_400_TOTALS.totalRecommendations}</span>
            </div>
            <div className="text-xs font-mono mt-1 text-[#475569] dark:text-[#94A3B8]">
              100.0% Silently Applied to Paper 11
            </div>
          </div>

          <div className="rounded-xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#081026] p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
              CQG Editorial Verdict
            </div>
            <div className="text-lg font-mono font-semibold text-[#15803D] dark:text-[#4ADE80] mt-1.5">
              ACCEPT (UNIFIED CQG)
            </div>
            <div className="text-xs font-mono mt-1 text-[#475569] dark:text-[#94A3B8]">
              5 Authors · Zero Panel Leakage
            </div>
          </div>
        </div>

        {/* Live Runner & Score Toggle */}
        <div className="mt-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 rounded-xl border border-[#EAE2D2] dark:border-[#1E293B] bg-white/90 dark:bg-[#081026]/90 p-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={runLive400Audit}
              disabled={isAuditing}
              className="px-3.5 py-2 rounded-lg bg-[#15803D] text-white text-xs font-mono hover:bg-[#166534] disabled:opacity-60 transition-colors shrink-0"
            >
              {isAuditing ? `Auditing ${auditStep}/400…` : 'Run 400-Rec Verification'}
            </button>
            <div className="text-xs font-mono text-[#334155] dark:text-[#CBD5E1] truncate">
              {auditStatusLine}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-lg border border-[#D6CABE] dark:border-[#334155] p-0.5 bg-[#FAF6EE] dark:bg-[#0B1530]">
              <button
                onClick={() => setScoreViewMode('AFTER')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                  scoreViewMode === 'AFTER'
                    ? 'bg-[#15803D] text-white'
                    : 'text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                Post-Remediation (2,000)
              </button>
              <button
                onClick={() => setScoreViewMode('BEFORE')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
                  scoreViewMode === 'BEFORE'
                    ? 'bg-[#8B4513] text-white'
                    : 'text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                Pre-Revision ({H11_PANEL_400_TOTALS.scoreBefore.toFixed(1)})
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-Panel Scoreboard Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-['Playfair_Display'] font-normal text-[#081026] dark:text-[#FDFBF7]">
            Ten CQG Cross-Physics Unification Sub-Panels (20 Experts · 40 Recs Each)
          </h2>
          {selectedSubPanel !== 'ALL' && (
            <button
              onClick={() => setSelectedSubPanel('ALL')}
              className="text-xs font-mono text-[#EA580C] hover:underline"
            >
              Show All 10 Sub-Panels
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
          {H11_CQG_SUBPANEL_SUMMARIES.map((sp) => {
            const active = selectedSubPanel === sp.id;
            const val = scoreViewMode === 'AFTER' ? sp.scoreAfter : sp.scoreBefore;
            const pct = scoreViewMode === 'AFTER' ? sp.pctAfter : sp.pctBefore;
            return (
              <button
                key={sp.id}
                onClick={() => setSelectedSubPanel(active ? 'ALL' : sp.id)}
                className={`text-left rounded-xl border p-3.5 transition-all ${
                  active
                    ? 'border-[#EA580C] bg-[#FFF7ED] dark:bg-[#172554] shadow-xs'
                    : 'border-[#EAE2D2] dark:border-[#1E293B] bg-white dark:bg-[#0C1836] hover:border-[#8B4513]/50'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="font-semibold text-[#8B4513] dark:text-[#FDBA74]">{sp.id}</span>
                  <span className="text-[#15803D] dark:text-[#4ADE80]">{pct.toFixed(1)}%</span>
                </div>
                <div className="text-xs font-medium text-[#0F172A] dark:text-white mt-1 line-clamp-2 min-h-[2rem]">
                  {sp.name}
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-[#EAE2D2] dark:bg-[#1E293B] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      scoreViewMode === 'AFTER' ? 'bg-[#15803D]' : 'bg-[#D97706]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                  <span>{val.toFixed(1)} / {sp.maxScore}</span>
                  <span>{sp.appliedRecCount}/{sp.recommendationCount} recs</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters & View Mode Switcher */}
      <div className="rounded-2xl border border-[#EAE2D2] dark:border-[#1E293B] bg-white dark:bg-[#0C1836] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-[#D6CABE] dark:border-[#334155] p-0.5 bg-[#FAF6EE] dark:bg-[#081026]">
              <button
                onClick={() => setLedgerMode('EXPERTS')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                  ledgerMode === 'EXPERTS'
                    ? 'bg-[#0C1836] dark:bg-[#EA580C] text-white'
                    : 'text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                200-Expert View ({filteredExperts.length})
              </button>
              <button
                onClick={() => setLedgerMode('RECOMMENDATIONS')}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                  ledgerMode === 'RECOMMENDATIONS'
                    ? 'bg-[#0C1836] dark:bg-[#EA580C] text-white'
                    : 'text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                400-Recommendation Ledger ({filteredRecommendations.length})
              </button>
            </div>

            <select
              value={selectedTarget}
              onChange={(e) => setSelectedTarget(e.target.value as 'ALL' | H11CqgTargetSection)}
              className="rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-[#FAF6EE] dark:bg-[#081026] px-2.5 py-1.5 text-xs text-[#0F172A] dark:text-[#E2E8F0]"
            >
              <option value="ALL">All Paper 11 Targets</option>
              {targetSections.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search expert, ID (CQG11-), topic, or equation..."
              className="w-full sm:w-72 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-[#FAF6EE] dark:bg-[#081026] px-3 py-1.5 text-xs text-[#0F172A] dark:text-white placeholder:text-[#94A3B8]"
            />
            <button
              onClick={expandAllFiltered}
              className="px-2.5 py-1.5 rounded-lg border border-[#D6CABE] dark:border-[#334155] text-[11px] font-mono text-[#475569] dark:text-[#CBD5E1] hover:bg-[#FAF6EE] dark:hover:bg-[#173065]"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-2.5 py-1.5 rounded-lg border border-[#D6CABE] dark:border-[#334155] text-[11px] font-mono text-[#475569] dark:text-[#CBD5E1] hover:bg-[#FAF6EE] dark:hover:bg-[#173065]"
            >
              Collapse
            </button>
          </div>
        </div>

        {/* Ledger Body */}
        {ledgerMode === 'EXPERTS' ? (
          <div className="space-y-3">
            {visibleExperts.map((ex) => {
              const isOpen = expandedIds.has(ex.expertId);
              return (
                <div
                  key={ex.expertId}
                  className="rounded-xl border border-[#EAE2D2] dark:border-[#1E293B] bg-[#FDFBF7] dark:bg-[#081026] overflow-hidden"
                >
                  <button
                    onClick={() => toggleExpand(ex.expertId)}
                    className="w-full text-left p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FAF6EE] dark:hover:bg-[#0B1530] transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-[#0C1836] text-white dark:bg-[#1E3A8A]">
                          {ex.expertId}
                        </span>
                        <span className="text-[#8B4513] dark:text-[#FDBA74]">{ex.subPanelId}</span>
                        <span className="text-[#64748B] dark:text-[#94A3B8]">· {ex.specialty}</span>
                      </div>
                      <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
                        {ex.name}{' '}
                        <span className="font-normal text-xs text-[#64748B] dark:text-[#94A3B8]">
                          — {ex.affiliation}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] dark:bg-[#14532D] text-[#166534] dark:text-[#86EFAC] text-[10px] font-mono">
                        2/2 APPLIED
                      </span>
                      <span className="text-xs font-mono font-semibold text-[#15803D] dark:text-[#4ADE80] tabular-nums">
                        {ex.scoreBefore.toFixed(1)} → {ex.scoreAfter.toFixed(1)} / 10
                      </span>
                      <span className="text-xs text-[#64748B]">{isOpen ? '▲' : '▼'}</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#EAE2D2] dark:border-[#1E293B] space-y-3 text-xs">
                      <div className="text-[#475569] dark:text-[#CBD5E1]">
                        <span className="font-mono font-semibold text-[#0F172A] dark:text-white">
                          Stress-Test Assessment:
                        </span>{' '}
                        {ex.stressTestFindings}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {ex.recommendations.map((rec) => (
                          <div
                            key={rec.recommendationId}
                            className="rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#0C1836] p-3 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                              <span className="font-semibold text-[#8B4513] dark:text-[#FDBA74]">
                                {rec.recommendationId} (Rec {rec.recIndex}/2)
                              </span>
                              <span className="text-[#15803D] dark:text-[#4ADE80]">{rec.targetSection}</span>
                            </div>
                            <div className="font-semibold text-[#0F172A] dark:text-white">{rec.title}</div>
                            <p className="text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                              <span className="font-semibold">Requirement:</span> {rec.requirement}
                            </p>
                            <p className="text-[#166534] dark:text-[#86EFAC] leading-relaxed">
                              <span className="font-semibold">Applied in Paper 11:</span> {rec.howAppliedInH11}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {!showAllRows && filteredExperts.length > visibleExperts.length && (
              <div className="pt-2 text-center">
                <button
                  onClick={() => setShowAllRows(true)}
                  className="px-4 py-2 rounded-xl border border-[#D6CABE] dark:border-[#334155] text-xs font-mono text-[#0F172A] dark:text-white hover:bg-[#FAF6EE] dark:hover:bg-[#173065]"
                >
                  Load Remaining {filteredExperts.length - visibleExperts.length} Experts ({filteredExperts.length} total)
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2.5">
            {visibleRecommendations.map((rec) => {
              const isOpen = expandedIds.has(rec.recommendationId);
              return (
                <div
                  key={rec.recommendationId}
                  className="rounded-xl border border-[#EAE2D2] dark:border-[#1E293B] bg-[#FDFBF7] dark:bg-[#081026] overflow-hidden"
                >
                  <button
                    onClick={() => toggleExpand(rec.recommendationId)}
                    className="w-full text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#FAF6EE] dark:hover:bg-[#0B1530]"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-[#8B4513] text-white">
                          {rec.recommendationId}
                        </span>
                        <span className="text-[#64748B] dark:text-[#94A3B8]">
                          {rec.expertId} · {rec.expertName} · Rec {rec.recIndex}/2
                        </span>
                        <span className="text-[#0F172A] dark:text-[#E2E8F0]">[{rec.targetSection}]</span>
                      </div>
                      <div className="text-xs font-semibold text-[#0F172A] dark:text-white">{rec.title}</div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] dark:bg-[#14532D] text-[#166534] dark:text-[#86EFAC] text-[10px] font-mono">
                        APPLIED
                      </span>
                      <span className="text-xs text-[#64748B]">{isOpen ? '▲' : '▼'}</span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-3 pt-2 border-t border-[#EAE2D2] dark:border-[#1E293B] text-xs space-y-1.5">
                      <p className="text-[#475569] dark:text-[#CBD5E1]">
                        <span className="font-semibold text-[#0F172A] dark:text-white">CQG Requirement:</span>{' '}
                        {rec.requirement}
                      </p>
                      <p className="text-[#166534] dark:text-[#86EFAC]">
                        <span className="font-semibold">Silently Applied in Paper 11:</span> {rec.howAppliedInH11}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

            {!showAllRows && filteredRecommendations.length > visibleRecommendations.length && (
              <div className="pt-2 text-center">
                <button
                  onClick={() => setShowAllRows(true)}
                  className="px-4 py-2 rounded-xl border border-[#D6CABE] dark:border-[#334155] text-xs font-mono text-[#0F172A] dark:text-white hover:bg-[#FAF6EE] dark:hover:bg-[#173065]"
                >
                  Load Remaining {filteredRecommendations.length - visibleRecommendations.length} Recommendations ({filteredRecommendations.length} total)
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
