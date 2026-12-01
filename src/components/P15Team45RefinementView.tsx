/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive 45-Expert Editorial Refinement Team & 300 Applied Upgrades
 * Dashboard for Paper 15 ("Synthese" Submission).
 * Strictly segregated outside Paper 15 manuscript prose and exports.
 */

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Download, Search, ArrowLeft, Users } from 'lucide-react';
import {
  P15_TEAM45_DIVISIONS,
  P15_TEAM45_EXPERTS,
  P15_TEAM45_RECS_300,
  P15_TEAM45_TOTALS,
  buildTeam45SyntheseMarkdownReport,
  type P15Team45Division
} from '../types/team45SyntheseRefinement';

interface P15Team45RefinementViewProps {
  onNavigateToSynthesePaper?: () => void;
}

const DIVISIONS: Array<'ALL' | P15Team45Division> = [
  'ALL',
  'Language & Academic Prose Styling',
  'Synthese Layout, Typesetting & Architecture',
  'Philosophical, Formal-Logic & Scientific Rigor'
];

export const P15Team45RefinementView: React.FC<P15Team45RefinementViewProps> = ({
  onNavigateToSynthesePaper
}) => {
  const [selectedDivision, setSelectedDivision] = useState<'ALL' | P15Team45Division>('ALL');
  const [selectedExpertId, setSelectedExpertId] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExperts = useMemo(() => {
    if (selectedDivision === 'ALL') return P15_TEAM45_EXPERTS;
    return P15_TEAM45_EXPERTS.filter((ex) => ex.division === selectedDivision);
  }, [selectedDivision]);

  const filteredRecs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return P15_TEAM45_RECS_300.filter((rec) => {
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
        rec.rationale.toLowerCase().includes(q) ||
        rec.appliedRefinement.toLowerCase().includes(q)
      );
    });
  }, [selectedDivision, selectedExpertId, searchQuery]);

  const handleDownloadReport = () => {
    const md = buildTeam45SyntheseMarkdownReport();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Paper_15_Team45_Synthese_300_Refinements.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Executive Team Banner */}
      <section className="rounded-2xl border border-[#28676A]/45 dark:border-[#48827E]/50 bg-[#F7FAFC] dark:bg-[#0B203B] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#28676A] dark:text-[#87B9B2]">
              <Award className="w-4 h-4" />
              <span>45-Expert Editorial Refinement Team · Synthese Submission Hardening</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-['Playfair_Display'] font-normal text-[#0B203B] dark:text-[#F0F6FA] leading-tight">
              Language, Typesetting &amp; Rigor Refinement:{' '}
              <span className="text-[#14335A] dark:text-[#87B9B2]">300 Applied Upgrades</span>
            </h1>
            <p className="text-sm text-[#1E3A54] dark:text-[#BFD0DA] leading-relaxed">
              Forty-five domain specialists convened across three fifteen-member divisions—<strong>Language &amp; Academic Prose Styling</strong>,{' '}
              <strong>Synthese Layout, Typesetting &amp; Architecture</strong>, and{' '}
              <strong>Philosophical, Formal-Logic &amp; Scientific Rigor</strong>—issuing 300 targeted refinements
              (REF-45-001 through REF-45-300), all applied directly across Paper 15 and its Web, HTML, Markdown, LaTeX, and A4 PDF outputs.
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#E5EFF5] dark:bg-[#08182E] p-5 min-w-[270px] space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-[#14335A] dark:text-[#87B9B2]">
              <span>EDITORIAL AUDIT LEDGER</span>
              <span>{P15_TEAM45_TOTALS.totalExperts} EXPERTS</span>
            </div>
            <div className="text-2xl font-['Playfair_Display'] text-[#0B203B] dark:text-[#F0F6FA]">
              {P15_TEAM45_TOTALS.appliedCount} / {P15_TEAM45_TOTALS.totalRecommendations} Applied
            </div>
            <div className="text-xs font-mono text-[#28676A] dark:text-[#7DA39D]">
              Target Venue: {P15_TEAM45_TOTALS.targetJournal}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {onNavigateToSynthesePaper && (
                <button
                  type="button"
                  onClick={onNavigateToSynthesePaper}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F294A] hover:bg-[#14335A] text-[#F7FAFC] text-xs font-mono cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Open Refined Paper 15</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleDownloadReport}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F7FAFC] dark:bg-[#0B203B] hover:bg-[#D5E2EA] dark:hover:bg-[#16263A] text-[#0F294A] dark:text-[#E5EFF5] text-xs font-mono border border-[#A6BCC8] dark:border-[#51677B] cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Report (.md)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-[#BFD0DA] dark:border-[#51677B]/50">
          <div className="p-3.5 bg-[#E5EFF5]/70 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/50">
            <div className="text-[11px] font-mono text-[#14335A] dark:text-[#87B9B2]">REFINEMENT TEAM</div>
            <div className="text-base font-semibold text-[#0B203B] dark:text-[#F0F6FA] mt-0.5 tabular-nums">
              {P15_TEAM45_TOTALS.totalExperts} Domain Experts
            </div>
          </div>
          <div className="p-3.5 bg-[#E5EFF5]/70 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/50">
            <div className="text-[11px] font-mono text-[#28676A] dark:text-[#7DA39D]">EDITORIAL DIVISIONS</div>
            <div className="text-base font-semibold text-[#0B203B] dark:text-[#F0F6FA] mt-0.5 tabular-nums">
              {P15_TEAM45_TOTALS.totalDivisions} × 15 Specialists
            </div>
          </div>
          <div className="p-3.5 bg-[#E5EFF5]/70 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/50">
            <div className="text-[11px] font-mono text-[#14335A] dark:text-[#87B9B2]">APPLIED REFINEMENTS</div>
            <div className="text-base font-semibold text-[#0B203B] dark:text-[#F0F6FA] mt-0.5 tabular-nums">
              {P15_TEAM45_TOTALS.appliedCount} / {P15_TEAM45_TOTALS.totalRecommendations} Verified
            </div>
          </div>
          <div className="p-3.5 bg-[#E5EFF5]/70 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/50">
            <div className="text-[11px] font-mono text-[#28676A] dark:text-[#7DA39D]">EXPORT PARITY</div>
            <div className="text-base font-semibold text-[#0B203B] dark:text-[#F0F6FA] mt-0.5">
              UI · HTML · MD · LaTeX · PDF
            </div>
          </div>
        </div>
      </section>

      {/* 3-Division Breakdown */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {P15_TEAM45_DIVISIONS.map((div) => {
          const isSelected = selectedDivision === div.division;
          return (
            <button
              key={div.division}
              type="button"
              onClick={() => {
                setSelectedDivision(isSelected ? 'ALL' : div.division);
                setSelectedExpertId('ALL');
              }}
              className={`text-left rounded-2xl border p-5 transition-colors cursor-pointer space-y-2 ${
                isSelected
                  ? 'bg-[#E5EFF5] dark:bg-[#14335A]/60 border-[#28676A] dark:border-[#87B9B2]'
                  : 'bg-[#F7FAFC] dark:bg-[#0B203B] border-[#A6BCC8] dark:border-[#51677B]/60 hover:border-[#28676A]'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-[#28676A] dark:text-[#87B9B2]">
                <span>{div.leadCodeRange}</span>
                <span>{div.recCodeRange}</span>
              </div>
              <div className="font-['Playfair_Display'] text-lg text-[#0B203B] dark:text-[#F0F6FA]">
                {div.division}
              </div>
              <p className="text-xs text-[#35485B] dark:text-[#BFD0DA] leading-relaxed">{div.mandate}</p>
              <div className="pt-1 font-mono text-[11px] text-[#14335A] dark:text-[#87B9B2] tabular-nums">
                {div.expertCount} Experts · {div.appliedCount} / {div.recommendationCount} Applied
              </div>
            </button>
          );
        })}
      </section>

      {/* 45-Expert Roster Selector */}
      <section className="rounded-2xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F7FAFC] dark:bg-[#0B203B] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#BFD0DA] dark:border-[#51677B]/50 pb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#28676A] dark:text-[#87B9B2]" />
            <h2 className="font-['Playfair_Display'] text-2xl font-normal text-[#0B203B] dark:text-[#F0F6FA]">
              45-Expert Roster ({filteredExperts.length} Shown)
            </h2>
          </div>
          <div className="flex items-center gap-3">
            {selectedExpertId !== 'ALL' && (
              <button
                type="button"
                onClick={() => setSelectedExpertId('ALL')}
                className="text-xs font-mono text-[#28676A] dark:text-[#87B9B2] hover:underline cursor-pointer"
              >
                Clear Expert Filter
              </button>
            )}
            {selectedDivision !== 'ALL' && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDivision('ALL');
                  setSelectedExpertId('ALL');
                }}
                className="text-xs font-mono text-[#14335A] dark:text-[#87B9B2] hover:underline cursor-pointer"
              >
                Show All 3 Divisions
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-1">
          {filteredExperts.map((ex) => {
            const active = selectedExpertId === ex.expertId;
            return (
              <button
                key={ex.expertId}
                type="button"
                onClick={() => setSelectedExpertId(active ? 'ALL' : ex.expertId)}
                className={`text-left p-3.5 border transition-colors cursor-pointer space-y-1 ${
                  active
                    ? 'bg-[#E5EFF5] dark:bg-[#14335A]/60 border-[#28676A] dark:border-[#87B9B2]'
                    : 'bg-[#F0F6FA] dark:bg-[#08182E] border-[#A6BCC8] dark:border-[#51677B]/50 hover:border-[#28676A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="font-semibold text-[#14335A] dark:text-[#87B9B2]">
                    {ex.expertId} · {ex.name}
                  </span>
                  <span className="text-[#28676A] dark:text-[#7DA39D] tabular-nums">
                    {ex.recommendationIds.length} Recs
                  </span>
                </div>
                <div className="text-[11px] text-[#35485B] dark:text-[#A9B7C4]">{ex.affiliation}</div>
                <div className="text-xs font-medium text-[#0B203B] dark:text-[#F0F6FA]">{ex.specialty}</div>
                <p className="text-[11px] text-[#2E6966] dark:text-[#BFD0DA] leading-snug">{ex.editorialFocus}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 300 Applied Recommendations Ledger */}
      <section className="rounded-2xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F7FAFC] dark:bg-[#0B203B] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50 pb-4">
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-normal text-[#0B203B] dark:text-[#F0F6FA]">
              300 Applied Refinements Ledger (REF-45-001 – REF-45-300)
            </h2>
            <p className="text-xs text-[#35485B] dark:text-[#BFD0DA] mt-1 tabular-nums">
              Showing {filteredRecs.length} of {P15_TEAM45_RECS_300.length} applied refinements across Paper 15 and its Web, HTML, Markdown, LaTeX, and PDF outputs.
            </p>
          </div>
          <div className="relative min-w-[260px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#14335A] dark:text-[#87B9B2]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search REF-45 ID, section, expert..."
              className="w-full pl-8 pr-3 py-2 text-xs bg-[#F0F6FA] dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/60 text-[#0B203B] dark:text-[#F0F6FA] focus:outline-none focus:border-[#14335A]"
            />
          </div>
        </div>

        {/* Division Filter Buttons */}
        <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
          {DIVISIONS.map((div) => (
            <button
              key={div}
              type="button"
              onClick={() => {
                setSelectedDivision(div);
                setSelectedExpertId('ALL');
              }}
              className={`px-2.5 py-1.5 border transition-colors cursor-pointer ${
                selectedDivision === div
                  ? 'bg-[#14335A] text-[#F7FAFC] border-[#08182E]'
                  : 'bg-[#F0F6FA] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8] dark:border-[#51677B]/50'
              }`}
            >
              {div === 'ALL' ? `All Divisions (${P15_TEAM45_RECS_300.length})` : div}
            </button>
          ))}
        </div>

        {/* Recommendations List */}
        <div className="space-y-3">
          {filteredRecs.map((rec) => (
            <div
              key={rec.recommendationId}
              className="p-4 border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F0F6FA] dark:bg-[#08182E] space-y-2 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 font-mono">
                  <span className="font-bold text-[#14335A] dark:text-[#87B9B2] tabular-nums">{rec.recommendationId}</span>
                  <span className="text-[#35485B] dark:text-[#BFD0DA]">· {rec.expertId} ({rec.expertName})</span>
                  <span className="px-2 py-0.5 bg-[#E5EFF5] dark:bg-[#0B203B] border border-[#BFD0DA] dark:border-[#51677B]/50 text-[10px] text-[#14335A] dark:text-[#87B9B2]">
                    {rec.division}
                  </span>
                  <span className="text-[11px] text-[#28676A] dark:text-[#7DA39D]">Target: {rec.targetSection}</span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#28676A] dark:text-[#87B9B2]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{rec.status}</span>
                </span>
              </div>
              <div className="text-sm font-semibold text-[#0B203B] dark:text-[#F0F6FA]">{rec.title}</div>
              <p className="text-[#35485B] dark:text-[#A9B7C4] leading-relaxed">
                <strong>Editorial Rationale:</strong> {rec.rationale}
              </p>
              <p className="text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">
                <strong className="text-[#28676A] dark:text-[#87B9B2]">Applied in Paper 15:</strong> {rec.appliedRefinement}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
