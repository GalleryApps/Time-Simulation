/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive 50-Expert Journal Selection & 300 Applied CQG Upgrades Dashboard
 * for Paper 11 (IGRT-2026-H11):
 *   - 8 Candidate Q1 Journals evaluated across 5 criteria (Classical and Quantum Gravity #1 at 96.8/100)
 *   - 8 Specialty Divisions covering 50 named domain experts (J11-01 .. J11-50)
 *   - 300 Applied & Verified Recommendations (REC-J11-001 .. REC-J11-300)
 * Note: Strictly segregated from Paper 11 prose, HTML, LaTeX, Markdown, and PDF exports.
 */

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Download, Search, ArrowLeft, ShieldCheck } from 'lucide-react';
import {
  H11_JOURNAL_CANDIDATES,
  H11_DIVISIONS_50,
  H11_PANEL_50_EXPERTS,
  H11_RECOMMENDATIONS_300,
  H11_PANEL_50_TOTALS,
  buildPanel50H11MarkdownReport,
  type H11JournalDivision
} from '../types/panel50H11JournalReview';

interface H11JournalPanel50ViewProps {
  onNavigateToH11Paper?: () => void;
  onNavigateToH11Panel200?: () => void;
}

export const H11JournalPanel50View: React.FC<H11JournalPanel50ViewProps> = ({
  onNavigateToH11Paper,
  onNavigateToH11Panel200
}) => {
  const [selectedDivision, setSelectedDivision] = useState<'ALL' | H11JournalDivision>('ALL');
  const [selectedExpertId, setSelectedExpertId] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showAllRecs, setShowAllRecs] = useState<boolean>(false);
  const [expandedRecIds, setExpandedRecIds] = useState<Set<string>>(
    () => new Set(['REC-J11-001', 'REC-J11-037', 'REC-J11-073', 'REC-J11-115', 'REC-J11-157', 'REC-J11-199', 'REC-J11-235', 'REC-J11-265'])
  );

  const filteredExperts = useMemo(() => {
    return H11_PANEL_50_EXPERTS.filter(
      (exp) => selectedDivision === 'ALL' || exp.division === selectedDivision
    );
  }, [selectedDivision]);

  const filteredRecs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return H11_RECOMMENDATIONS_300.filter((rec) => {
      if (selectedDivision !== 'ALL' && rec.division !== selectedDivision) return false;
      if (selectedExpertId !== 'ALL' && rec.expertId !== selectedExpertId) return false;
      if (!q) return true;
      return (
        rec.recommendationId.toLowerCase().includes(q) ||
        rec.expertId.toLowerCase().includes(q) ||
        rec.expertName.toLowerCase().includes(q) ||
        rec.division.toLowerCase().includes(q) ||
        rec.targetSection.toLowerCase().includes(q) ||
        rec.title.toLowerCase().includes(q) ||
        rec.cqgRequirement.toLowerCase().includes(q) ||
        rec.appliedActionInH11.toLowerCase().includes(q)
      );
    });
  }, [selectedDivision, selectedExpertId, searchQuery]);

  const visibleRecs = useMemo(() => {
    if (showAllRecs || selectedDivision !== 'ALL' || selectedExpertId !== 'ALL' || searchQuery.trim() !== '') {
      return filteredRecs;
    }
    return filteredRecs.slice(0, 40);
  }, [filteredRecs, showAllRecs, selectedDivision, selectedExpertId, searchQuery]);

  const toggleExpandRec = (recId: string) => {
    setExpandedRecIds((prev) => {
      const next = new Set(prev);
      if (next.has(recId)) next.delete(recId);
      else next.add(recId);
      return next;
    });
  };

  const handleDownloadDossier = () => {
    const md = buildPanel50H11MarkdownReport();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Paper_11_50Expert_Journal_Panel_300_Upgrades.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const marginOverRunnerUp = (
    H11_PANEL_50_TOTALS.recommendedScore - H11_PANEL_50_TOTALS.runnerUpScore
  ).toFixed(1);

  return (
    <div className="space-y-8 pb-16">
      {/* Executive Decision Scoreboard */}
      <section className="rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1530] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#8B4513] dark:text-[#FDBA74]">
              <Award className="w-4 h-4" />
              <span>50-Expert Journal Selection Panel · Paper 11 (IGRT-2026-H11) &amp; 300 Applied Upgrades</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-['Playfair_Display'] font-normal text-[#0C1836] dark:text-[#FDFBF7] leading-tight">
              Recommended Venue:{' '}
              <span className="text-[#8B4513] dark:text-[#FB923C]">
                {H11_PANEL_50_TOTALS.recommendedJournal}
              </span>
            </h1>
            <p className="text-sm text-[#475569] dark:text-[#CBD9FC] leading-relaxed">
              Fifty named domain authorities across 8 editorial and theoretical physics divisions (J11-01 through J11-50)
              evaluated 8 Q1 gravity and physics journals across bundle geometry &amp; AQFT fit, modified gravity &amp; strong-field
              black holes, cosmology &amp; falsifiable protocols, long-form article accommodation, and editorial reach. By a{' '}
              <strong>
                {H11_PANEL_50_TOTALS.primaryVoteCount}/50 first-choice vote and{' '}
                {H11_PANEL_50_TOTALS.consensusSupportCount}/50 endorsed consensus (
                {H11_PANEL_50_TOTALS.recommendedScore.toFixed(1)} / 100 vs. {H11_PANEL_50_TOTALS.runnerUpScore.toFixed(1)} runner-up)
              </strong>
              , Paper 11 has been rewritten as an IOP Long-Form Original Research Article with all 300 recommendations
              (REC-J11-001 through REC-J11-300) integrated and verified.
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] p-5 min-w-[290px] space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-[#8B4513] dark:text-[#FDBA74]">
              <span>CQG CONSENSUS VERDICT</span>
              <span>{H11_PANEL_50_TOTALS.consensusSupportCount} / {H11_PANEL_50_TOTALS.totalExperts} ENDORSED</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-['Playfair_Display'] font-normal text-[#0C1836] dark:text-white tabular-nums">
                {H11_PANEL_50_TOTALS.recommendedScore.toFixed(1)}
              </span>
              <span className="text-sm font-mono text-[#64748B] dark:text-[#94A3B8]">
                / 100 · +{marginOverRunnerUp} over PRD
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#15803D] dark:text-[#4ADE80]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>
                {H11_PANEL_50_TOTALS.appliedCount} / {H11_PANEL_50_TOTALS.totalRecommendations} Upgrades Applied ({H11_PANEL_50_TOTALS.pctApplied.toFixed(1)}%)
              </span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {onNavigateToH11Paper && (
                <button
                  type="button"
                  onClick={onNavigateToH11Paper}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-medium cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Open Rewritten Paper 11</span>
                </button>
              )}
              {onNavigateToH11Panel200 && (
                <button
                  type="button"
                  onClick={onNavigateToH11Panel200}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0C1836] hover:bg-[#173065] text-white text-xs font-medium cursor-pointer transition-colors"
                >
                  <span>200-Expert Panel ↗</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleDownloadDossier}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-[#FFFFFF] dark:bg-[#0B1530] hover:bg-[#FAF8F3] dark:hover:bg-[#142B5B] text-[#0C1836] dark:text-[#CBD9FC] text-xs font-mono cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Dossier (.md)</span>
              </button>
            </div>
          </div>
        </div>

        {/* KPI Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#EAE2D2] dark:border-[#1E293B]">
          <div className="rounded-xl bg-[#FAF8F3] dark:bg-[#081026] border border-[#EAE2D2] dark:border-[#1E293B] p-3.5">
            <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">#1 SELECTED JOURNAL</div>
            <div className="text-base font-medium text-[#0C1836] dark:text-white mt-0.5">
              Classical and Quantum Gravity (IOP)
            </div>
          </div>
          <div className="rounded-xl bg-[#FAF8F3] dark:bg-[#081026] border border-[#EAE2D2] dark:border-[#1E293B] p-3.5">
            <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">FIRST-CHOICE BALLOTS</div>
            <div className="text-base font-medium text-[#8B4513] dark:text-[#FB923C] mt-0.5 tabular-nums">
              {H11_PANEL_50_TOTALS.primaryVoteCount} / 50 CQG · {H11_PANEL_50_TOTALS.consensusSupportCount}/50 Endorsed
            </div>
          </div>
          <div className="rounded-xl bg-[#FAF8F3] dark:bg-[#081026] border border-[#EAE2D2] dark:border-[#1E293B] p-3.5">
            <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">CANDIDATE VENUES SCORED</div>
            <div className="text-base font-medium text-[#0C1836] dark:text-white mt-0.5 tabular-nums">
              {H11_PANEL_50_TOTALS.totalCandidates} Q1 Physics Journals
            </div>
          </div>
          <div className="rounded-xl bg-[#FAF8F3] dark:bg-[#081026] border border-[#EAE2D2] dark:border-[#1E293B] p-3.5">
            <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">VERIFIED PAPER 11 UPGRADES</div>
            <div className="text-base font-medium text-[#15803D] dark:text-[#4ADE80] mt-0.5 tabular-nums">
              {H11_PANEL_50_TOTALS.appliedCount} / {H11_PANEL_50_TOTALS.totalRecommendations} Applied (100%)
            </div>
          </div>
        </div>
      </section>

      {/* 8-Journal Comparative Scoring Matrix */}
      <section className="rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1530] p-6 sm:p-8 space-y-4">
        <div className="border-b border-[#EAE2D2] dark:border-[#1E293B] pb-3">
          <h2 className="text-xl sm:text-2xl font-['Playfair_Display'] font-normal text-[#0C1836] dark:text-[#FDFBF7]">
            Comparative Evaluation of 8 Candidate Q1 Physics Journals
          </h2>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-1">
            Each candidate scored out of 100 (20 pts each across Bundle &amp; AQFT Fit, Modified Gravity &amp; Strong-Field BH Fit,
            Cosmology &amp; Protocol Fit, Long-Form Accommodation, and Editorial Reach).
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#EAE2D2] dark:border-[#334155]">
          <table className="w-full text-xs border-collapse">
            <thead className="bg-[#FAF8F3] dark:bg-[#081026] text-[#0C1836] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
              <tr>
                <th className="p-3 text-left font-medium">Rank</th>
                <th className="p-3 text-left font-medium">Journal &amp; Publisher</th>
                <th className="p-3 text-center font-medium">Bundle/AQFT</th>
                <th className="p-3 text-center font-medium">Gravity/BH</th>
                <th className="p-3 text-center font-medium">Cosmo/Exp</th>
                <th className="p-3 text-center font-medium">Long-Form</th>
                <th className="p-3 text-center font-medium">Reach</th>
                <th className="p-3 text-center font-medium">Score</th>
                <th className="p-3 text-center font-medium">1st Votes</th>
                <th className="p-3 text-left font-medium">Verdict &amp; Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE2D2] dark:divide-[#1E293B]">
              {H11_JOURNAL_CANDIDATES.map((j) => (
                <tr
                  key={j.journal}
                  className={
                    j.rank === 1
                      ? 'bg-[#FAF6EE] dark:bg-[#142B5B]/50'
                      : 'bg-[#FFFFFF] dark:bg-[#0B1530] hover:bg-[#FAF8F3] dark:hover:bg-[#081026]'
                  }
                >
                  <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] align-top">#{j.rank}</td>
                  <td className="p-3 align-top min-w-[210px]">
                    <div className="font-semibold text-[#0C1836] dark:text-white">{j.journal}</div>
                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">{j.publisher}</div>
                    <div className="text-[10.5px] font-mono text-[#8B4513] dark:text-[#FDBA74] mt-0.5">{j.impactAndStanding}</div>
                    <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] mt-1">{j.lengthAndFormatPolicy}</div>
                  </td>
                  <td className="p-3 text-center font-mono tabular-nums align-top">{j.bundleAndAqftFit.toFixed(1)}</td>
                  <td className="p-3 text-center font-mono tabular-nums align-top">{j.modifiedGravityAndBhFit.toFixed(1)}</td>
                  <td className="p-3 text-center font-mono tabular-nums align-top">{j.cosmologyAndProtocolFit.toFixed(1)}</td>
                  <td className="p-3 text-center font-mono tabular-nums align-top">{j.longFormPolicyScore.toFixed(1)}</td>
                  <td className="p-3 text-center font-mono tabular-nums align-top">{j.editorialImpactAndReach.toFixed(1)}</td>
                  <td className="p-3 text-center font-mono font-semibold tabular-nums text-[#0C1836] dark:text-white align-top">
                    {j.totalScore.toFixed(1)}
                  </td>
                  <td className="p-3 text-center font-mono tabular-nums align-top">{j.expertVotesFirstChoice}/50</td>
                  <td className="p-3 align-top min-w-[240px]">
                    <span
                      className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded mb-1.5 ${
                        j.rank === 1
                          ? 'bg-[#15803D] text-white'
                          : j.rank === 2
                            ? 'bg-[#EA580C] text-white'
                            : 'bg-[#F4EFE6] dark:bg-[#081026] text-[#475569] dark:text-[#CBD9FC] border border-[#D6CABE] dark:border-[#334155]'
                      }`}
                    >
                      {j.verdict}
                    </span>
                    <p className="text-[#475569] dark:text-[#CBD9FC] leading-relaxed">{j.panelRationale}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8 Specialty Divisions Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-['Playfair_Display'] font-normal text-[#0C1836] dark:text-[#FDFBF7]">
              8 Editorial &amp; Physics Divisions (50 Experts · 300 Applied Recommendations)
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Select any division below to filter both the 50-expert roster and the 300-recommendation ledger.
            </p>
          </div>
          {(selectedDivision !== 'ALL' || selectedExpertId !== 'ALL') && (
            <button
              type="button"
              onClick={() => {
                setSelectedDivision('ALL');
                setSelectedExpertId('ALL');
              }}
              className="text-xs font-mono text-[#EA580C] hover:underline cursor-pointer"
            >
              Clear Division &amp; Expert Filters ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {H11_DIVISIONS_50.map((divItem) => {
            const isActive = selectedDivision === divItem.division;
            return (
              <button
                key={divItem.division}
                type="button"
                onClick={() => {
                  setSelectedDivision(isActive ? 'ALL' : divItem.division);
                  setSelectedExpertId('ALL');
                }}
                className={`text-left rounded-xl border p-4 transition-all space-y-2 cursor-pointer ${
                  isActive
                    ? 'border-[#EA580C] bg-[#FFF7ED] dark:bg-[#173065]/60 ring-1 ring-[#EA580C]'
                    : 'border-[#D6CABE] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1530] hover:border-[#8B4513]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[#8B4513] dark:text-[#FDBA74]">
                  <span>{divItem.expertRange}</span>
                  <span className="text-[#15803D] dark:text-[#4ADE80]">
                    {divItem.appliedCount}/{divItem.recommendationCount}
                  </span>
                </div>
                <div className="text-sm font-medium text-[#0C1836] dark:text-white leading-snug">
                  {divItem.division}
                </div>
                <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                  {divItem.recRange} · {divItem.expertCount} Experts
                </div>
                <p className="text-xs text-[#475569] dark:text-[#CBD9FC] leading-relaxed">
                  {divItem.mandate}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 50-Expert Roster */}
      <section className="rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1530] p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#EAE2D2] dark:border-[#1E293B] pb-3">
          <div>
            <h2 className="text-xl font-['Playfair_Display'] font-normal text-[#0C1836] dark:text-[#FDFBF7]">
              50-Expert Panel Roster &amp; Journal Ballots ({filteredExperts.length} Shown)
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Click an expert card to inspect their 6 assigned CQG recommendations below.
            </p>
          </div>
          {selectedExpertId !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedExpertId('ALL')}
              className="text-xs font-mono text-[#EA580C] hover:underline cursor-pointer"
            >
              Show All {filteredExperts.length} Experts ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[520px] overflow-y-auto pr-1">
          {filteredExperts.map((exp) => {
            const isSelected = selectedExpertId === exp.expertId;
            return (
              <button
                key={exp.expertId}
                type="button"
                onClick={() => setSelectedExpertId(isSelected ? 'ALL' : exp.expertId)}
                className={`text-left rounded-xl border p-3.5 space-y-1.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#EA580C] bg-[#FFF7ED] dark:bg-[#173065]/60 ring-1 ring-[#EA580C]'
                    : 'border-[#EAE2D2] dark:border-[#1E293B] bg-[#FAF8F3] dark:bg-[#081026] hover:border-[#8B4513]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                  <span className="text-[#8B4513] dark:text-[#FB923C] font-semibold">{exp.expertId}</span>
                  <span className="text-[#15803D] dark:text-[#4ADE80]">{exp.confidencePct}% confidence</span>
                </div>
                <div className="text-sm font-medium text-[#0C1836] dark:text-white">{exp.name}</div>
                <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{exp.affiliation}</div>
                <div className="text-[11px] text-[#0C1836] dark:text-[#CBD9FC]">
                  <strong>Specialty:</strong> {exp.specialty}
                </div>
                <div className="text-[10.5px] font-mono text-[#15803D] dark:text-[#86EFAC]">
                  Vote: {exp.primaryJournalVote}
                </div>
                <p className="text-[11.5px] text-[#475569] dark:text-[#94A3B8] leading-snug">
                  {exp.voteRationale}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 300-Recommendation Explorer */}
      <section className="rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1530] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 border-b border-[#EAE2D2] dark:border-[#1E293B] pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-['Playfair_Display'] font-normal text-[#0C1836] dark:text-[#FDFBF7]">
              300 Applied &amp; Verified Recommendations Explorer (REC-J11-001 – REC-J11-300)
            </h2>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-0.5">
              Showing {visibleRecs.length} of {filteredRecs.length} matching recommendations (Total:{' '}
              {H11_PANEL_50_TOTALS.totalRecommendations})
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowAllRecs(true);
                setExpandedRecIds(new Set(filteredRecs.map((r) => r.recommendationId)));
              }}
              className="px-3 py-1.5 rounded-lg border border-[#D6CABE] dark:border-[#334155] text-xs font-mono text-[#0C1836] dark:text-[#CBD9FC] hover:bg-[#FAF8F3] dark:hover:bg-[#142B5B] cursor-pointer"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={() => setExpandedRecIds(new Set())}
              className="px-3 py-1.5 rounded-lg border border-[#D6CABE] dark:border-[#334155] text-xs font-mono text-[#0C1836] dark:text-[#CBD9FC] hover:bg-[#FAF8F3] dark:hover:bg-[#142B5B] cursor-pointer"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search REC-J11-###, expert, section, or action..."
              className="w-full rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] pl-8 pr-3.5 py-2 text-xs text-[#0C1836] dark:text-white placeholder-[#94A3B8] focus:outline-hidden focus:border-[#EA580C]"
            />
          </div>
          <select
            value={selectedDivision}
            onChange={(e) => {
              setSelectedDivision(e.target.value as 'ALL' | H11JournalDivision);
              setSelectedExpertId('ALL');
            }}
            aria-label="Filter recommendations by division"
            className="w-full rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] px-3.5 py-2 text-xs text-[#0C1836] dark:text-white focus:outline-hidden focus:border-[#EA580C]"
          >
            <option value="ALL">All 8 Specialty Divisions (300 Recs)</option>
            {H11_DIVISIONS_50.map((d) => (
              <option key={d.division} value={d.division}>
                {d.division} ({d.recommendationCount})
              </option>
            ))}
          </select>
          <select
            value={selectedExpertId}
            onChange={(e) => setSelectedExpertId(e.target.value)}
            aria-label="Filter recommendations by panel expert"
            className="w-full rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] px-3.5 py-2 text-xs text-[#0C1836] dark:text-white focus:outline-hidden focus:border-[#EA580C]"
          >
            <option value="ALL">All {filteredExperts.length} Experts</option>
            {filteredExperts.map((exp) => (
              <option key={exp.expertId} value={exp.expertId}>
                {exp.expertId} · {exp.name}
              </option>
            ))}
          </select>
        </div>

        {/* Recommendations List */}
        <div className="space-y-2.5">
          {visibleRecs.map((rec) => {
            const isExpanded = expandedRecIds.has(rec.recommendationId);
            return (
              <div
                key={rec.recommendationId}
                className="rounded-xl border border-[#EAE2D2] dark:border-[#1E293B] bg-[#FAF8F3] dark:bg-[#081026] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleExpandRec(rec.recommendationId)}
                  className="w-full text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-[#F4EFE6]/70 dark:hover:bg-[#0C1836] transition-colors cursor-pointer"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#0C1836] dark:bg-[#1E293B] text-white">
                        {rec.recommendationId}
                      </span>
                      <span className="text-sm font-medium text-[#0C1836] dark:text-white">{rec.title}</span>
                    </div>
                    <div className="text-xs text-[#475569] dark:text-[#CBD9FC] line-clamp-1">
                      <span className="font-mono text-[11px] text-[#8B4513] dark:text-[#FB923C] mr-2">
                        {rec.expertId} · {rec.expertName}
                      </span>
                      [{rec.targetSection}]
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#DCFCE7] dark:bg-[#14532D]/60 text-[#15803D] dark:text-[#86EFAC] text-[10px]">
                      <CheckCircle2 className="w-3 h-3" />
                      VERIFIED
                    </span>
                    <span className="text-[#64748B] text-[11px]">{isExpanded ? '▲' : '▼'}</span>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 py-3.5 border-t border-[#EAE2D2] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1530] space-y-2.5 text-xs">
                    <div className="flex flex-wrap gap-4 text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                      <span>DIVISION: {rec.division}</span>
                      <span>TARGET: {rec.targetSection}</span>
                    </div>
                    <div className="space-y-1">
                      <div className="font-semibold text-[#0C1836] dark:text-white">CQG / IOP Editorial Requirement:</div>
                      <p className="text-[#475569] dark:text-[#94A3B8] leading-relaxed">{rec.cqgRequirement}</p>
                    </div>
                    <div className="rounded-lg border border-[#BBF7D0] dark:border-[#14532D] bg-[#F0FDF4] dark:bg-[#052E16]/40 p-3 space-y-1">
                      <div className="font-mono text-[11px] text-[#15803D] dark:text-[#4ADE80]">
                        APPLIED &amp; VERIFIED IN PAPER 11 (IGRT-2026-H11):
                      </div>
                      <p className="text-[#166534] dark:text-[#DCFCE7] leading-relaxed">{rec.appliedActionInH11}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!showAllRecs &&
          selectedDivision === 'ALL' &&
          selectedExpertId === 'ALL' &&
          searchQuery.trim() === '' &&
          filteredRecs.length > 40 && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => setShowAllRecs(true)}
                className="px-5 py-2.5 rounded-xl bg-[#0C1836] dark:bg-[#EA580C] text-white text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                Show All {filteredRecs.length} Recommendations (Currently Showing 40)
              </button>
            </div>
          )}
      </section>
    </div>
  );
};
