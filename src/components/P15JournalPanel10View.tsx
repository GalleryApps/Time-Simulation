/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Interactive 10-Expert Target Journal Selection Panel & 56 Journal-Fit Upgrades
 * Dashboard for Paper 15 ("Where or Who Is the Observer?").
 * Note: This dashboard module stays strictly outside Paper 15 prose and exports.
 */

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Download, Search, ArrowLeft } from 'lucide-react';
import {
  P15_JOURNAL_CANDIDATES,
  P15_JOURNAL_EXPERTS_10,
  P15_JOURNAL_RECS_56,
  P15_JOURNAL_PANEL_TOTALS,
  buildPanel10SyntheseMarkdownReport,
  type P15RecCategory
} from '../types/panel10SyntheseJournalReview';

interface P15JournalPanel10ViewProps {
  onNavigateToSynthesePaper?: () => void;
}

const CATEGORIES: Array<'ALL' | P15RecCategory> = [
  'ALL',
  'Journal Framing & Metadata',
  'Springer Compliance & Declarations',
  'Recent Synthese Literature Dialogue',
  'Analytic–Continental Bridge',
  'Quantum Foundations & AQFT Rigor',
  'Systems, Enaction & Cognitive Science',
  'Formal Logic, Category & Crucibles',
  'Publication & Export Parity'
];

export const P15JournalPanel10View: React.FC<P15JournalPanel10ViewProps> = ({
  onNavigateToSynthesePaper
}) => {
  const [selectedExpertId, setSelectedExpertId] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | P15RecCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRecs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return P15_JOURNAL_RECS_56.filter((rec) => {
      if (selectedExpertId !== 'ALL' && rec.expertId !== selectedExpertId) return false;
      if (selectedCategory !== 'ALL' && rec.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        rec.recommendationId.toLowerCase().includes(q) ||
        rec.expertId.toLowerCase().includes(q) ||
        rec.expertName.toLowerCase().includes(q) ||
        rec.category.toLowerCase().includes(q) ||
        rec.targetSection.toLowerCase().includes(q) ||
        rec.title.toLowerCase().includes(q) ||
        rec.journalRequirement.toLowerCase().includes(q) ||
        rec.appliedActionInP15.toLowerCase().includes(q)
      );
    });
  }, [selectedExpertId, selectedCategory, searchQuery]);

  const handleDownloadReport = () => {
    const md = buildPanel10SyntheseMarkdownReport();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Paper_15_10Expert_Journal_Panel_56_Upgrades.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Executive Decision Header */}
      <section className="rounded-2xl border border-[#28676A]/45 dark:border-[#48827E]/50 bg-[#F7FAFC] dark:bg-[#0B203B] p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#28676A] dark:text-[#87B9B2]">
              <Award className="w-4 h-4" />
              <span>10-Expert Editorial Selection Panel · Paper 15 Target Journal &amp; 56 Applied Upgrades</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-['Playfair_Display'] font-normal text-[#0B203B] dark:text-[#F0F6FA] leading-tight">
              Recommended Venue: <span className="text-[#14335A] dark:text-[#87B9B2]">{P15_JOURNAL_PANEL_TOTALS.recommendedJournal}</span>
            </h1>
            <p className="text-sm text-[#1E3A54] dark:text-[#BFD0DA] leading-relaxed">
              Ten cross-disciplinary editorial authorities independently scored eight candidate Q1 journals across scope fit,
              multi-tradition breadth, formal modal/physics rigor, long-form accommodation, and impact. By a unanimous{' '}
              <strong>10–0 vote (96.5 / 100 vs. 77.0 runner-up)</strong>, the panel recommends submitting Paper 15 as a{' '}
              <strong>{P15_JOURNAL_PANEL_TOTALS.recommendedCategory}</strong> to <strong>Synthese (Springer Nature)</strong>,
              accompanied by 56 targeted upgrades (REC-J15-01 through REC-J15-56) all applied silently across the manuscript and exports.
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#E5EFF5] dark:bg-[#08182E] p-5 min-w-[270px] space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-[#14335A] dark:text-[#87B9B2]">
              <span>UNANIMOUS PANEL VERDICT</span>
              <span>10 / 10 EXPERTS</span>
            </div>
            <div className="text-2xl font-['Playfair_Display'] text-[#0B203B] dark:text-[#F0F6FA]">
              Synthese · {P15_JOURNAL_PANEL_TOTALS.winningScore} / 100
            </div>
            <div className="text-xs font-mono text-[#28676A] dark:text-[#7DA39D]">
              {P15_JOURNAL_PANEL_TOTALS.appliedCount} / {P15_JOURNAL_PANEL_TOTALS.totalRecommendations} Upgrades Applied (100%)
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {onNavigateToSynthesePaper && (
                <button
                  type="button"
                  onClick={onNavigateToSynthesePaper}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F294A] hover:bg-[#14335A] text-[#F7FAFC] text-xs font-mono cursor-pointer transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>View Rewritten Paper 15</span>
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
            <div className="text-[11px] font-mono text-[#14335A] dark:text-[#87B9B2]">RECOMMENDED JOURNAL</div>
            <div className="text-base font-semibold text-[#0B203B] dark:text-[#F0F6FA] mt-0.5">Synthese (Springer Nature)</div>
          </div>
          <div className="p-3.5 bg-[#E5EFF5]/70 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/50">
            <div className="text-[11px] font-mono text-[#28676A] dark:text-[#7DA39D]">MARGIN OVER RUNNER-UP</div>
            <div className="text-base font-semibold text-[#0B203B] dark:text-[#F0F6FA] mt-0.5">
              +{(P15_JOURNAL_PANEL_TOTALS.winningScore - P15_JOURNAL_PANEL_TOTALS.runnerUpScore).toFixed(1)} pts (vs. BJPS / SHPS)
            </div>
          </div>
          <div className="p-3.5 bg-[#E5EFF5]/70 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/50">
            <div className="text-[11px] font-mono text-[#14335A] dark:text-[#87B9B2]">CANDIDATES SCORED</div>
            <div className="text-base font-semibold text-[#0B203B] dark:text-[#F0F6FA] mt-0.5">
              {P15_JOURNAL_PANEL_TOTALS.totalCandidatesEvaluated} Flagship Journals
            </div>
          </div>
          <div className="p-3.5 bg-[#E5EFF5]/70 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/50">
            <div className="text-[11px] font-mono text-[#28676A] dark:text-[#7DA39D]">JOURNAL-FIT UPGRADES</div>
            <div className="text-base font-semibold text-[#0B203B] dark:text-[#F0F6FA] mt-0.5">
              {P15_JOURNAL_PANEL_TOTALS.appliedCount} / {P15_JOURNAL_PANEL_TOTALS.totalRecommendations} Applied
            </div>
          </div>
        </div>
      </section>

      {/* 8-Journal Comparative Scoring Matrix */}
      <section className="rounded-2xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F7FAFC] dark:bg-[#0B203B] p-6 sm:p-8 space-y-4">
        <div className="border-b border-[#BFD0DA] dark:border-[#51677B]/50 pb-3">
          <h2 className="font-['Playfair_Display'] text-2xl font-normal text-[#0B203B] dark:text-[#F0F6FA]">
            Comparative Evaluation of 8 Candidate Target Journals
          </h2>
          <p className="text-xs text-[#35485B] dark:text-[#BFD0DA] mt-1">
            Each venue scored out of 100 (20 pts each across Scope Fit, Cross-Tradition Coverage, Formal Logic &amp; Physics Rigor, Long-Form Accommodation, and Editorial Reach).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
            <thead className="bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#F0F6FA]">
              <tr>
                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Rank</th>
                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Journal &amp; Publisher</th>
                <th className="p-2.5 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">Scope</th>
                <th className="p-2.5 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">Cross-Trad</th>
                <th className="p-2.5 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">Logic/Phys</th>
                <th className="p-2.5 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">Length</th>
                <th className="p-2.5 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">Reach</th>
                <th className="p-2.5 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">Total</th>
                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Verdict &amp; Panel Rationale</th>
              </tr>
            </thead>
            <tbody>
              {P15_JOURNAL_CANDIDATES.map((j) => (
                <tr
                  key={j.journal}
                  className={
                    j.rank === 1
                      ? 'bg-[#E5EFF5] dark:bg-[#14335A]/60 font-medium'
                      : 'odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/40 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]'
                  }
                >
                  <td className="p-2.5 font-mono text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">
                    #{j.rank}
                  </td>
                  <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">
                    <div className="font-semibold text-[#0B203B] dark:text-[#F0F6FA]">{j.journal}</div>
                    <div className="text-[11px] text-[#35485B] dark:text-[#A9B7C4]">{j.publisher}</div>
                    <div className="text-[10px] font-mono text-[#28676A] dark:text-[#87B9B2] mt-0.5">{j.wordLimitPolicy}</div>
                  </td>
                  <td className="p-2.5 text-center font-mono tabular-nums border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">{j.scopeFitScore}</td>
                  <td className="p-2.5 text-center font-mono tabular-nums border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">{j.crossTraditionScore}</td>
                  <td className="p-2.5 text-center font-mono tabular-nums border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">{j.formalLogicPhysicsScore}</td>
                  <td className="p-2.5 text-center font-mono tabular-nums border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">{j.longFormAccommodationScore}</td>
                  <td className="p-2.5 text-center font-mono tabular-nums border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">{j.revisionAndReachScore}</td>
                  <td className="p-2.5 text-center font-mono font-bold tabular-nums text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">
                    {j.totalScore.toFixed(1)}
                  </td>
                  <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">
                    <span
                      className={`inline-block font-mono text-[10px] px-1.5 py-0.5 border mb-1 ${
                        j.rank === 1
                          ? 'bg-[#28676A] text-white border-[#13383B]'
                          : 'bg-[#F0F6FA] dark:bg-[#08182E] text-[#14335A] dark:text-[#BFD0DA] border-[#A6BCC8] dark:border-[#51677B]'
                      }`}
                    >
                      {j.verdict}
                    </span>
                    <div className="text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">{j.panelRationale}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 10-Expert Panel Roster */}
      <section className="rounded-2xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F7FAFC] dark:bg-[#0B203B] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#BFD0DA] dark:border-[#51677B]/50 pb-3">
          <h2 className="font-['Playfair_Display'] text-2xl font-normal text-[#0B203B] dark:text-[#F0F6FA]">
            Ten-Expert Selection Panel &amp; Individual Votes
          </h2>
          {selectedExpertId !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedExpertId('ALL')}
              className="text-xs font-mono text-[#28676A] dark:text-[#87B9B2] hover:underline cursor-pointer"
            >
              Show All 10 Experts
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {P15_JOURNAL_EXPERTS_10.map((ex) => {
            const active = selectedExpertId === ex.expertId;
            return (
              <button
                key={ex.expertId}
                type="button"
                onClick={() => setSelectedExpertId(active ? 'ALL' : ex.expertId)}
                className={`text-left p-4 border transition-colors cursor-pointer space-y-1.5 ${
                  active
                    ? 'bg-[#E5EFF5] dark:bg-[#14335A]/60 border-[#28676A] dark:border-[#87B9B2]'
                    : 'bg-[#F0F6FA] dark:bg-[#08182E] border-[#A6BCC8] dark:border-[#51677B]/50 hover:border-[#28676A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-[#14335A] dark:text-[#87B9B2]">
                    {ex.expertId} · {ex.name}
                  </span>
                  <span className="text-[#28676A] dark:text-[#7DA39D]">
                    {ex.confidencePct}% · {ex.recommendationIds.length} Recs
                  </span>
                </div>
                <div className="text-[11px] text-[#35485B] dark:text-[#A9B7C4]">{ex.affiliation}</div>
                <div className="text-xs font-medium text-[#0B203B] dark:text-[#F0F6FA]">{ex.specialty}</div>
                <p className="text-xs text-[#2E6966] dark:text-[#BFD0DA] leading-relaxed">{ex.voteSummary}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 56 Applied Recommendations Explorer */}
      <section className="rounded-2xl border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F7FAFC] dark:bg-[#0B203B] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50 pb-4">
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-normal text-[#0B203B] dark:text-[#F0F6FA]">
              56 Applied Synthese Journal-Fit Upgrades (REC-J15-01 – REC-J15-56)
            </h2>
            <p className="text-xs text-[#35485B] dark:text-[#BFD0DA] mt-1">
              Showing {filteredRecs.length} of {P15_JOURNAL_RECS_56.length} applied upgrades across Paper 15 and its Web, HTML, Markdown, LaTeX, and A4 PDF outputs.
            </p>
          </div>
          <div className="relative min-w-[260px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#14335A] dark:text-[#87B9B2]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search REC-J15 ID, section, thinker..."
              className="w-full pl-8 pr-3 py-2 text-xs bg-[#F0F6FA] dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/60 text-[#0B203B] dark:text-[#F0F6FA] focus:outline-none focus:border-[#14335A]"
            />
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1.5 border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#14335A] text-[#F7FAFC] border-[#08182E]'
                  : 'bg-[#F0F6FA] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8] dark:border-[#51677B]/50'
              }`}
            >
              {cat === 'ALL' ? `All Categories (${P15_JOURNAL_RECS_56.length})` : cat}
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
                  <span className="font-bold text-[#14335A] dark:text-[#87B9B2]">{rec.recommendationId}</span>
                  <span className="text-[#35485B] dark:text-[#BFD0DA]">· {rec.expertId} ({rec.expertName})</span>
                  <span className="px-2 py-0.5 bg-[#E5EFF5] dark:bg-[#0B203B] border border-[#BFD0DA] dark:border-[#51677B]/50 text-[10px] text-[#14335A] dark:text-[#87B9B2]">
                    {rec.category}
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
                <strong>Journal Criterion:</strong> {rec.journalRequirement}
              </p>
              <p className="text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">
                <strong className="text-[#28676A] dark:text-[#87B9B2]">Applied in Paper 15:</strong> {rec.appliedActionInP15}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
