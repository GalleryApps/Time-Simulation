/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Devoted Audited Research Article Page (Classical and Quantum Gravity Submission):
 * "IGRT (Information-Geometric Resonant Time) Bridging Canonical Quantum Constraints,
 *  Statistical Thermodynamics, and Relativistic Gravitation"
 *
 * - Zero LaTeX: pure Unicode & HTML <sup>/<sub> typography
 * - Refined museum-editorial scale (.igrt-monograph: 18.5px body, 32px H1, 26px H2, 20.5px H3, 1.66 line-height)
 * - Playfair Display Regular (weight 400, strictly never bold) headlines
 * - Isolated iframe Print-to-PDF & single self-contained HTML download + A4 direct PDF download
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  PAPER_META,
  MASTER_EQUATION_ABSTRACT,
  PAPER_POSTULATES,
  PAPER_CHAPTERS,
  AUDITED_TEST_PROTOCOLS,
  AUDITED_CLOSURE_THEOREMS,
  PAPER_APPENDICES,
  PAPER_REFERENCES,
  CORE_TIME_MECHANISM_FALSIFIER,
  buildFullMarkdownPaper,
  type PaperEquation
} from '../types/harmonizedPaperData';
import {
  PLAIN_LANGUAGE_SUMMARY,
  SHORTENED_ABSTRACT,
  STATEMENT_OF_NOVELTY,
  SCOPE_AND_NON_CLAIMS,
  APP_N_CONVERGENCE_TABLE,
  PAPER_FOOTNOTES,
  LIST_OF_SYMBOLS,
  ACRONYMS_GLOSSARY,
  LIST_OF_TABLES,
  TABLE_2_1_SPLIT_BOUND_CDL,
  TABLE_3_1_CT_CONSTRAINTS,
  HORNDESKI_LUV_MATRIX_TABLE,
  TABLE_4_1_CLOCK_COMPARISON,
  TABLE_4_2_ACCEL_CLOCK_BOUNDS,
  DIMENSIONAL_ANALYSIS_CLOSURE_A,
  DIMENSIONAL_ANALYSIS_CLOSURE_B,
  EQUATION_INDEX,
  FRAMEWORKS_COMPARISON_TABLE,
  CLAIM_EVIDENCE_LEDGER,
  ETHICS_AND_GOVERNANCE,
  TABLE_H1_CLOSURES,
  KNOWN_OPEN_PROBLEMS,
  TABLE_7_2_FITTED_VS_PREDICTED,
  TABLE_7_3_PROTOCOL_TIMELINE,
  TABLE_7_4_PROTOCOLS_OPERATIONAL,
  TABLE_7_5_PROTOCOL_INDEPENDENCE,
  TABLE_8_4_SCALAR_BUDGET,
  TABLE_8_5_OPEN_PROBLEMS,
  NUMBER_ORIGIN_REGISTER,
  APPENDIX_M_STATUS_TABLE,
  CQG_JOURNAL_SUBJECT_INDEX,
  FORMAL_THEOREMS_INDEX
} from '../types/harmonizedPaperApparatus';
import {
  PAPER_FIGURES,
  HarmonizedPaperFigure
} from './HarmonizedPaperFigures';
import { MathText } from './MathText';
import {
  buildSelfContainedMonographHtml,
  buildSelfContainedMonographHtmlAsync
} from '../utils/generateHarmonizedPaperHtml';
import { generateHarmonizedPaperPdf } from '../utils/generateHarmonizedPaperPdf';
import {
  buildLatexBundleZipBlob,
  buildStandaloneLatex
} from '../utils/generateHarmonizedPaperLatex';
import verifyScriptSource from '../../scripts/verify-igrt-monograph.mjs?raw';

interface HarmonizedResearchPaperViewProps {
  onNavigateToModel?: () => void;
  onNavigateToStressTest?: () => void;
}

const UnicodeEquationBox: React.FC<{ eq: PaperEquation }> = ({ eq }) => (
  <div className="igrt-eq-box dark:bg-[#081026] dark:border-[#334155]">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-x-auto">
      <div
        className="flex-1 text-center text-[#0F172A] dark:text-[#FDFBF7] leading-[1.45]"
        style={{ fontSize: '0.96em' }}
        // Controlled static HTML with <i>, <sup>, <sub>
        dangerouslySetInnerHTML={{ __html: eq.unicodeHtml }}
      />
      <span className="font-mono text-[14px] text-[#8B4513] dark:text-[#FB923C] shrink-0 text-right tabular-nums">
        {eq.label}
      </span>
    </div>
    <div
      className="mt-3 pt-2.5 border-t border-[#E2D9C8] dark:border-[#1E293B] text-center italic text-[#475569] dark:text-[#94A3B8]"
      style={{ fontSize: 'var(--igrt-caption-size)', lineHeight: 1.52 }}
    >
      <MathText text={eq.caption} />
    </div>
  </div>
);

export const HarmonizedResearchPaperView: React.FC<HarmonizedResearchPaperViewProps> = ({
  onNavigateToModel,
  onNavigateToStressTest
}) => {
  const [readingMode, setReadingMode] = useState<'continuous' | 'chapter'>('continuous');
  const [focusedAnchor, setFocusedAnchor] = useState<string>('chapter-1');
  const [activeSubAnchor, setActiveSubAnchor] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [pdfDownloading, setPdfDownloading] = useState<boolean>(false);
  const [latexDownloading, setLatexDownloading] = useState<boolean>(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const printFrameRef = useRef<HTMLIFrameElement | null>(null);
  const monographRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const el = monographRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.7);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.25);
      setScrollProgress(Math.min(100, Math.max(0, (passed / total) * 100)));
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, [readingMode, focusedAnchor]);

  useEffect(() => {
    if (readingMode !== 'continuous' || typeof IntersectionObserver === 'undefined') return;
    const ids = [
      'frontmatter',
      ...PAPER_CHAPTERS.flatMap((c) => [c.anchorId, ...c.subsections.map((s) => s.anchorId)]),
      'appendices',
      'governance',
      'references'
    ];
    const subToChap = new Map<string, string>();
    for (const c of PAPER_CHAPTERS) {
      for (const s of c.subsections) subToChap.set(s.anchorId, c.anchorId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const parent = subToChap.get(id);
            if (parent) {
              setFocusedAnchor(parent);
              setActiveSubAnchor(id);
            } else {
              setFocusedAnchor(id);
              setActiveSubAnchor('');
            }
          }
        }
      },
      { rootMargin: '-22% 0px -65% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [readingMode]);

  const handleDownloadPdf = async () => {
    setPdfError(null);
    setPdfDownloading(true);
    try {
      await generateHarmonizedPaperPdf();
    } catch (err) {
      console.error('PDF export failed:', err);
      setPdfError(err instanceof Error ? err.message : 'PDF export encountered an unexpected error.');
    } finally {
      setTimeout(() => setPdfDownloading(false), 1200);
    }
  };

  const handlePrintCleanHtml = async () => {
    const html = await buildSelfContainedMonographHtmlAsync();
    if (printFrameRef.current) {
      printFrameRef.current.srcdoc = html;
      printFrameRef.current.onload = () => {
        try {
          printFrameRef.current?.contentWindow?.focus();
          printFrameRef.current?.contentWindow?.print();
        } catch {
          window.print();
        }
      };
    }
  };

  const downloadTextAsset = (content: string, filename: string, mime: string) => {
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

  const handleDownloadLatexBundle = async () => {
    setPdfError(null);
    setLatexDownloading(true);
    try {
      const zipBlob = await buildLatexBundleZipBlob();
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'IGRT_CQG_Article_LaTeX.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('LaTeX bundle export failed:', err);
      setPdfError(err instanceof Error ? err.message : 'LaTeX bundle export failed.');
    } finally {
      setTimeout(() => setLatexDownloading(false), 900);
    }
  };

  const jumpToSection = (anchorId: string, topSectionAnchor?: string) => {
    setFocusedAnchor(topSectionAnchor || anchorId);
    setTimeout(() => {
      const el = document.getElementById(anchorId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const visibleChapters =
    readingMode === 'continuous'
      ? PAPER_CHAPTERS
      : PAPER_CHAPTERS.filter((ch) => ch.anchorId === focusedAnchor);

  const showFrontmatter = readingMode === 'continuous' || focusedAnchor === 'frontmatter';
  const showAppendices = readingMode === 'continuous' || focusedAnchor === 'appendices';
  const showGovernance = readingMode === 'continuous' || focusedAnchor === 'governance';
  const showReferences = readingMode === 'continuous' || focusedAnchor === 'references';

  return (
    <div ref={monographRef} className="max-w-7xl mx-auto pb-24 space-y-8 text-[#111827] dark:text-[#F8FAFC]">
      {/* Subtle Top Reading-Depth Hairline */}
      <div
        className="print:hidden fixed top-0 left-0 right-0 h-[2px] z-50 bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#8B4513] dark:bg-[#EA580C] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress.toFixed(1)}%` }}
        />
      </div>

      {/* Hidden Print Iframe for isolated A4 Self-Contained HTML -> Print-to-PDF (no window.open) */}
      <iframe
        ref={printFrameRef}
        title="Printable Article Frame"
        className="hidden"
        aria-hidden="true"
      />

      {/* INTERACTIVE ACTION & EXPORT TOOLBAR */}
      <div className="print:hidden rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-[#FAF8F3] dark:bg-[#0B1530] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 text-[13px] font-['Poppins']">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={async () => {
              const html = await buildSelfContainedMonographHtmlAsync().catch(() =>
                buildSelfContainedMonographHtml()
              );
              downloadTextAsset(
                html,
                'IGRT_CQG_Research_Article.html',
                'text/html;charset=utf-8'
              );
            }}
            className="px-4 py-2 rounded-lg bg-[#8B4513] dark:bg-[#EA580C] text-white font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Download Self-Contained HTML (.html)
          </button>
          <button
            onClick={handleDownloadPdf}
            disabled={pdfDownloading}
            className="px-4 py-2 rounded-lg bg-[#0C1836] dark:bg-[#1E293B] text-white font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            {pdfDownloading ? 'Generating A4 PDF…' : 'Download A4 PDF (.pdf)'}
          </button>
          {pdfError && (
            <span className="text-[12px] text-[#9A3412] dark:text-[#FB923C] font-medium">
              {pdfError}
            </span>
          )}
          <button
            onClick={handlePrintCleanHtml}
            className="px-3.5 py-2 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#081026] text-[#0C1836] dark:text-[#CBD5E1] hover:border-[#8B4513] transition-colors whitespace-nowrap shrink-0"
          >
            Print Article (A4 CSS)
          </button>
          <button
            onClick={handleDownloadLatexBundle}
            disabled={latexDownloading}
            className="px-4 py-2 rounded-lg bg-[#15803D] text-white font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 disabled:opacity-60"
          >
            {latexDownloading ? 'Bundling LaTeX (.zip)…' : 'Download LaTeX Bundle (.zip)'}
          </button>
          <button
            onClick={() =>
              downloadTextAsset(
                buildStandaloneLatex(),
                'IGRT_CQG_Research_Article.tex',
                'application/x-tex;charset=utf-8'
              )
            }
            className="px-3.5 py-2 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#081026] text-[#0C1836] dark:text-[#CBD5E1] hover:border-[#8B4513] transition-colors whitespace-nowrap shrink-0"
          >
            Download LaTeX (.tex)
          </button>
          <button
            onClick={() =>
              downloadTextAsset(
                buildFullMarkdownPaper(),
                'IGRT_CQG_Research_Article.md',
                'text/markdown;charset=utf-8'
              )
            }
            className="px-3.5 py-2 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#081026] text-[#0C1836] dark:text-[#CBD5E1] hover:border-[#8B4513] transition-colors whitespace-nowrap shrink-0"
          >
            Download Markdown (.md)
          </button>
          <button
            onClick={() =>
              downloadTextAsset(
                verifyScriptSource,
                'verify-igrt-monograph.mjs',
                'text/javascript;charset=utf-8'
              )
            }
            className="px-3.5 py-2 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#081026] text-[#0C1836] dark:text-[#CBD5E1] hover:border-[#8B4513] transition-colors whitespace-nowrap shrink-0"
          >
            Verification Script (.mjs)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center p-1 rounded-lg bg-white dark:bg-[#081026] border border-[#D6CABE] dark:border-[#334155]">
            <button
              onClick={() => setReadingMode('continuous')}
              className={`px-3 py-1 rounded-md text-[12px] transition-colors whitespace-nowrap shrink-0 ${
                readingMode === 'continuous'
                  ? 'bg-[#0C1836] dark:bg-[#EA580C] text-white font-medium'
                  : 'text-[#64748B] dark:text-[#94A3B8]'
              }`}
            >
              Continuous Article
            </button>
            <button
              onClick={() => setReadingMode('chapter')}
              className={`px-3 py-1 rounded-md text-[12px] transition-colors whitespace-nowrap shrink-0 ${
                readingMode === 'chapter'
                  ? 'bg-[#0C1836] dark:bg-[#EA580C] text-white font-medium'
                  : 'text-[#64748B] dark:text-[#94A3B8]'
              }`}
            >
              Single Section Focus
            </button>
          </div>
          {onNavigateToModel && (
            <button
              onClick={onNavigateToModel}
              className="px-3 py-1.5 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#081026] text-[12px] hover:border-[#EA580C]"
            >
              Interactive Model ↗
            </button>
          )}
          {onNavigateToStressTest && (
            <button
              onClick={onNavigateToStressTest}
              className="px-3 py-1.5 rounded-lg bg-[#15803D] text-white text-[12px] hover:bg-[#166534]"
            >
              Stress-Test Matrix ↗
            </button>
          )}
        </div>
      </div>

      {/* MOBILE / TABLET QUICK-JUMP CHAPTER STRIP */}
      <nav
        aria-label="Section Quick Jump"
        className="lg:hidden print:hidden sticky top-[76px] z-30 -mx-1 px-2 py-2 rounded-xl border border-[#D6CABE] dark:border-[#1E293B] bg-white/95 dark:bg-[#0B1530]/95 backdrop-blur-sm flex items-center gap-1.5 overflow-x-auto text-[11.5px] font-['Poppins'] shadow-xs"
      >
        <button
          onClick={() => jumpToSection('frontmatter')}
          className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
            focusedAnchor === 'frontmatter'
              ? 'bg-[#8B4513] dark:bg-[#EA580C] text-white font-medium'
              : 'bg-[#FAF8F3] dark:bg-[#081026] text-[#475569] dark:text-[#CBD5E1]'
          }`}
        >
          Summary
        </button>
        {PAPER_CHAPTERS.map((ch) => (
          <button
            key={ch.anchorId}
            onClick={() => jumpToSection(ch.anchorId)}
            className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
              focusedAnchor === ch.anchorId
                ? 'bg-[#8B4513] dark:bg-[#EA580C] text-white font-medium'
                : 'bg-[#FAF8F3] dark:bg-[#081026] text-[#475569] dark:text-[#CBD5E1]'
            }`}
          >
            Ch. {ch.number}
          </button>
        ))}
        <button
          onClick={() => jumpToSection('appendices')}
          className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
            focusedAnchor === 'appendices'
              ? 'bg-[#8B4513] dark:bg-[#EA580C] text-white font-medium'
              : 'bg-[#FAF8F3] dark:bg-[#081026] text-[#475569] dark:text-[#CBD5E1]'
          }`}
        >
          App. A–P
        </button>
        <button
          onClick={() => jumpToSection('references')}
          className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
            focusedAnchor === 'references'
              ? 'bg-[#8B4513] dark:bg-[#EA580C] text-white font-medium'
              : 'bg-[#FAF8F3] dark:bg-[#081026] text-[#475569] dark:text-[#CBD5E1]'
          }`}
        >
          Refs [{PAPER_REFERENCES.length}]
        </button>
      </nav>

      {/* GRID: SIDEBAR TOC + SCOPED .igrt-monograph BODY */}
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
        {/* STICKY SIDEBAR TABLE OF CONTENTS */}
        <aside className="hidden lg:block print:hidden sticky top-[104px] rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#0B1530] p-4 max-h-[calc(100vh-120px)] overflow-y-auto space-y-3 text-xs font-['Poppins']">
          <div className="border-b border-[#D6CABE] dark:border-[#1E293B] pb-2">
            <div className="font-cinzel text-[11px] uppercase tracking-wider text-[#8B4513] dark:text-[#FDBA74]">
              Table of Contents
            </div>
            <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              Chapters 1–8 · App. A–P · Refs [1–{PAPER_REFERENCES.length}]
            </div>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => jumpToSection('frontmatter')}
              className={`block w-full text-left font-medium hover:text-[#8B4513] ${
                focusedAnchor === 'frontmatter' ? 'text-[#8B4513] dark:text-[#FB923C]' : ''
              }`}
            >
              Summary, Symbols &amp; Indices
            </button>

            {PAPER_CHAPTERS.map((ch) => (
              <div key={ch.anchorId} className="space-y-0.5">
                <button
                  onClick={() => jumpToSection(ch.anchorId)}
                  className={`block w-full text-left font-medium leading-snug hover:text-[#8B4513] ${
                    focusedAnchor === ch.anchorId ? 'text-[#8B4513] dark:text-[#FB923C]' : ''
                  }`}
                >
                  Ch. {ch.number}: <MathText text={ch.title.replace(/^[^:]+:\s*/, '')} />
                </button>
                <div className="pl-2.5 space-y-0.5">
                  {ch.subsections.map((sub) => (
                    <button
                      key={sub.anchorId}
                      onClick={() => jumpToSection(sub.anchorId, ch.anchorId)}
                      className={`block w-full text-left text-[11px] truncate transition-colors ${
                        activeSubAnchor === sub.anchorId
                          ? 'text-[#8B4513] dark:text-[#FB923C] font-medium'
                          : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white'
                      }`}
                      title={`${sub.number} ${sub.title}`}
                    >
                      {sub.number} <MathText text={sub.title} />
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button
              onClick={() => jumpToSection('appendices')}
              className={`block w-full text-left font-medium pt-1 hover:text-[#8B4513] ${
                focusedAnchor === 'appendices' ? 'text-[#8B4513] dark:text-[#FB923C]' : ''
              }`}
            >
              Appendices A–P &amp; FAQ
            </button>
            <button
              onClick={() => jumpToSection('governance')}
              className={`block w-full text-left font-medium hover:text-[#8B4513] ${
                focusedAnchor === 'governance' ? 'text-[#8B4513] dark:text-[#FB923C]' : ''
              }`}
            >
              Governance Disclosures
            </button>
            <button
              onClick={() => jumpToSection('references')}
              className={`block w-full text-left font-medium hover:text-[#8B4513] ${
                focusedAnchor === 'references' ? 'text-[#8B4513] dark:text-[#FB923C]' : ''
              }`}
            >
              References ({PAPER_REFERENCES.length})
            </button>
          </nav>
        </aside>

        {/* SCOPED MONOGRAPH CONTAINER WITH ARCHIVAL PAGE FOLIO BREAKS */}
        <div className="igrt-monograph min-w-0 space-y-14 sm:space-y-16">
          {/* PAGE 1: MASTHEAD, TITLE, RESEARCH TEAM & SHORTENED ABSTRACT */}
          <article className="rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#0B1530] p-6 sm:p-10 lg:p-14 space-y-8 shadow-sm">
            <div className="border-b-2 border-[#0F172A] dark:border-[#475569] pb-4 space-y-2">
              <div
                className="font-cinzel uppercase tracking-wider text-[#8B4513] dark:text-[#FDBA74]"
                style={{ fontSize: 'var(--igrt-meta-size)', lineHeight: 1.35 }}
              >
                {PAPER_META.publicationStatus}
              </div>
              <div
                className="font-mono text-[#64748B] dark:text-[#94A3B8] break-words"
                style={{ fontSize: '14px', lineHeight: 1.45 }}
              >
                {PAPER_META.eprint} · {PAPER_META.doi}
              </div>
            </div>

            <h1
              className="text-[#0F172A] dark:text-[#FDFBF7] text-balance"
              style={{ fontSize: 'var(--igrt-h1-size)', lineHeight: 1.2 }}
            >
              <MathText text={PAPER_META.title} />
            </h1>

            <p
              className="font-serif italic text-[#475569] dark:text-[#94A3B8] border-l-2 border-[#8B4513] dark:border-[#FDBA74] pl-4 text-left"
              style={{ fontSize: '19px', lineHeight: 1.5 }}
            >
              <MathText text={PAPER_META.subtitle} />
            </p>

            {/* Research Team Masthead (ORCIDs reside strictly on Author Masthead, never in References) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {PAPER_META.authors.map((author) => (
                <div
                  key={author.name}
                  className="p-4 rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] space-y-1.5"
                >
                  <div style={{ fontSize: '18px', lineHeight: 1.3 }} className="text-[#0F172A] dark:text-white">
                    {author.name}
                  </div>
                  <div>
                    {author.orcid ? (
                      <a
                        href={`https://orcid.org/${author.orcid}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[12px] text-[#15803D] dark:text-[#4ADE80] hover:underline break-all"
                      >
                        https://orcid.org/{author.orcid} ↗
                      </a>
                    ) : author.email ? (
                      <a
                        href={`mailto:${author.email}`}
                        className="font-mono text-[12px] text-[#15803D] dark:text-[#4ADE80] hover:underline break-all"
                      >
                        Email: {author.email}
                      </a>
                    ) : (
                      <span className="font-mono text-[12px] text-[#15803D] dark:text-[#4ADE80]">
                        Credential: Habilitation à Diriger des Recherches (HDR)
                      </span>
                    )}
                  </div>
                  <div className="text-[13px] text-[#64748B] dark:text-[#94A3B8] leading-[1.4]">
                    {author.affiliation}
                  </div>
                </div>
              ))}
            </div>

            {/* Formal Abstract */}
            <section className="rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D6CABE] dark:border-[#1E293B] pb-3">
                <h2 style={{ fontSize: 'var(--igrt-h3-size)', lineHeight: 1.25 }}>Abstract</h2>
              </div>

              {SHORTENED_ABSTRACT.paragraphs.map((para, i) => (
                <p key={i} className="text-[#1E293B] dark:text-[#CBD5E1]">
                  <MathText text={para} />
                </p>
              ))}

              <UnicodeEquationBox eq={MASTER_EQUATION_ABSTRACT} />

              <div className="pt-3 border-t border-[#D6CABE] dark:border-[#1E293B] space-y-1.5" style={{ fontSize: '15px', lineHeight: 1.5 }}>
                <div>
                  <strong>Keywords:</strong> <MathText text={PAPER_META.keywords.join(' · ')} />
                </div>
                <div className="text-[#475569] dark:text-[#94A3B8]">
                  <strong>PhySH:</strong> {PAPER_META.physh}
                </div>
                <div className="font-mono text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                  PACS: {PAPER_META.pacs} · MSC 2020: {PAPER_META.msc2020}
                </div>
              </div>
            </section>
          </article>

          {/* EDITORIAL SUMMARY, SYMBOLS & INDICES */}
          {showFrontmatter && (
            <>
              {readingMode === 'continuous' && (
                <div className="igrt-page-break-banner print:hidden" aria-hidden="true">
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B4513] dark:text-[#FDBA74] px-2">
                    New Page · Summary, Symbols &amp; Indices
                  </span>
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                </div>
              )}
              <section
                id="frontmatter"
                className="igrt-chapter-break rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#0B1530] p-6 sm:p-10 lg:p-14 space-y-12 scroll-mt-32 shadow-sm"
              >
                <div className="border-b border-[#D6CABE] dark:border-[#1E293B] pb-6 space-y-2">
                  <div className="font-cinzel text-[13px] uppercase tracking-wider text-[#8B4513] dark:text-[#FDBA74]">
                    Summary &amp; Editorial Reference Apparatus
                  </div>
                  <h2 style={{ fontSize: 'var(--igrt-h2-size)', lineHeight: 1.2 }}>
                    Summary, Symbols &amp; Indices
                  </h2>
                </div>

                <div className="space-y-4 py-2">
                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Summary</h3>
                  <p className="text-[#1E293B] dark:text-[#CBD5E1]"><MathText text={PLAIN_LANGUAGE_SUMMARY} /></p>
                </div>

                <div className="space-y-4 pt-6 border-t border-[#EAE2D2] dark:border-[#1E293B]">
                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}><MathText text={STATEMENT_OF_NOVELTY.heading} /></h3>
                  <div className="space-y-3">
                    {STATEMENT_OF_NOVELTY.bullets.map((b) => (
                      <div
                        key={b.label}
                        className="p-4 rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026]"
                      >
                        <div className="font-semibold text-[#8B4513] dark:text-[#FB923C] mb-1" style={{ fontSize: '16.5px' }}>
                          <MathText text={b.label} />
                        </div>
                        <p className="mb-0 text-[#334155] dark:text-[#CBD5E1]" style={{ marginBottom: 0 }}>
                          <MathText text={b.text} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-6 border-t border-[#EAE2D2] dark:border-[#1E293B]">
                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Scope &amp; Architectural Closures</h3>
                  <div className="space-y-4">
                    {SCOPE_AND_NON_CLAIMS.map((sc) => (
                      <div
                        key={sc.title}
                        className="p-4 rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026]"
                      >
                        <div className="text-[#8B4513] dark:text-[#FB923C] mb-1.5" style={{ fontSize: '18px' }}>
                          <MathText text={sc.title} />
                        </div>
                        <p className="mb-0 text-[#334155] dark:text-[#CBD5E1]" style={{ marginBottom: 0 }}>
                          <MathText text={sc.detail} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              {/* List of Figures & Tables */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="p-5 rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] space-y-3">
                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>List of Figures</h3>
                  <ul className="space-y-2 list-disc pl-6" style={{ fontSize: '16px', lineHeight: 1.5 }}>
                    {PAPER_FIGURES.map((f) => (
                      <li key={f.id}>
                        <button
                          onClick={() => jumpToSection(f.anchorId, f.chapterAnchor)}
                          className="text-left hover:underline text-[#8B4513] dark:text-[#FB923C]"
                        >
                          Figure {f.id}: <MathText text={f.title} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] space-y-3">
                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>List of Tables</h3>
                  <ul className="space-y-2 list-disc pl-6" style={{ fontSize: '16px', lineHeight: 1.5 }}>
                    {LIST_OF_TABLES.map((t) => (
                      <li key={t.number}>
                        <strong>{t.number}:</strong> <MathText text={t.title} /> (<MathText text={t.location} />)
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Table 0.1: List of Symbols */}
              <div className="space-y-3">
                <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Table 0.1: List of Symbols &amp; Collision Disambiguation</h3>
                <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                  <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                    <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                      Table 0.1: List of Symbols &amp; Collision Disambiguation
                    </caption>
                    <thead className="bg-[#FAF6EE] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                      <tr>
                        <th className="p-3 font-normal">Symbol</th>
                        <th className="p-3 font-normal">Definition</th>
                        <th className="p-3 font-normal">Units</th>
                        <th className="p-3 font-normal">Collision Disambiguation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                      {LIST_OF_SYMBOLS.map((sym) => (
                        <tr key={sym.symbol}>
                          <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] min-w-[130px]">
                            <MathText text={sym.symbol} />
                          </td>
                          <td className="p-3"><MathText text={sym.name} /></td>
                          <td className="p-3 font-mono text-[12.5px]"><MathText text={sym.units} /></td>
                          <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={sym.collisionNote} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Acronyms Glossary */}
              <div className="space-y-3">
                <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Acronyms Glossary</h3>
                <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                  <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                    <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                      Acronyms Glossary
                    </caption>
                    <thead className="bg-[#FAF6EE] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                      <tr>
                        <th className="p-3 font-normal">Acronym</th>
                        <th className="p-3 font-normal">Expansion</th>
                        <th className="p-3 font-normal">Operational Definition</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                      {ACRONYMS_GLOSSARY.map((acr) => (
                        <tr key={acr.term}>
                          <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap">{acr.term}</td>
                          <td className="p-3"><MathText text={acr.expansion} /></td>
                          <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={acr.definition} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table 0.2a & Table 0.2b: Dimensional-Analysis Closure Split */}
              <div className="space-y-3">
                <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Table 0.2a: Dimensional-Analysis Closure — Part I: Bundle, Clock &amp; Quantum Information (Items 1–11)</h3>
                <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                  <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                    <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                      Table 0.2a: Dimensional-Analysis Closure — Part I: Bundle, Clock &amp; Quantum Information
                    </caption>
                    <thead className="bg-[#FAF6EE] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                      <tr>
                        <th className="p-3 font-normal">Quantity</th>
                        <th className="p-3 font-normal">Expression</th>
                        <th className="p-3 font-normal">SI</th>
                        <th className="p-3 font-normal">Natural Units</th>
                        <th className="p-3 font-normal">Derivation Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                      {DIMENSIONAL_ANALYSIS_CLOSURE_A.map((dim) => (
                        <tr key={dim.quantity}>
                          <td className="p-3"><MathText text={dim.quantity} /></td>
                          <td className="p-3 font-serif text-[13.5px]"><MathText text={dim.expression} /></td>
                          <td className="p-3"><MathText text={dim.siUnits} /></td>
                          <td className="p-3"><MathText text={dim.naturalUnits} /></td>
                          <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={dim.auditNote} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3">
                <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Table 0.2b: Dimensional-Analysis Closure — Part II: Gravity, Bounce, Black Holes &amp; Metrology (Items 12–20)</h3>
                <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                  <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                    <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                      Table 0.2b: Dimensional-Analysis Closure — Part II: Gravity, Bounce, Black Holes &amp; Metrology
                    </caption>
                    <thead className="bg-[#FAF6EE] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                      <tr>
                        <th className="p-3 font-normal">Quantity</th>
                        <th className="p-3 font-normal">Expression</th>
                        <th className="p-3 font-normal">SI</th>
                        <th className="p-3 font-normal">Natural Units</th>
                        <th className="p-3 font-normal">Derivation Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                      {DIMENSIONAL_ANALYSIS_CLOSURE_B.map((dim) => (
                        <tr key={dim.quantity}>
                          <td className="p-3"><MathText text={dim.quantity} /></td>
                          <td className="p-3 font-serif text-[13.5px]"><MathText text={dim.expression} /></td>
                          <td className="p-3"><MathText text={dim.siUnits} /></td>
                          <td className="p-3"><MathText text={dim.naturalUnits} /></td>
                          <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={dim.auditNote} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table 0.3: Equation Index */}
              <div className="space-y-3">
                <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Table 0.3: Equation Index</h3>
                <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                  <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                    <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                      Table 0.3: Master Equation Index
                    </caption>
                    <thead className="bg-[#FAF6EE] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                      <tr>
                        <th className="p-3 font-normal">Eq.</th>
                        <th className="p-3 font-normal">Title</th>
                        <th className="p-3 font-normal">Section</th>
                        <th className="p-3 font-normal">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                      {EQUATION_INDEX.map((eq) => (
                        <tr key={eq.label}>
                          <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] tabular-nums whitespace-nowrap">{eq.label}</td>
                          <td className="p-3"><MathText text={eq.title} /></td>
                          <td className="p-3 whitespace-nowrap"><MathText text={eq.section} /></td>
                          <td className="p-3 font-mono text-[12.5px] text-[#475569] dark:text-[#94A3B8] whitespace-nowrap">{eq.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table 0.4: Number Origin & Provenance Register */}
              <div className="space-y-3">
                <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Table 0.4: Number Origin &amp; Provenance Register</h3>
                <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                  <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                    <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                      Table 0.4: Number Origin &amp; Provenance Register (Input / Ansatz / Computed / Derived / Fitted / Cited)
                    </caption>
                    <thead className="bg-[#FAF6EE] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                      <tr>
                        <th className="p-3 font-normal">Quantity</th>
                        <th className="p-3 font-normal">Value</th>
                        <th className="p-3 font-normal">Origin</th>
                        <th className="p-3 font-normal">Source / Script Note</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                      {NUMBER_ORIGIN_REGISTER.map((row) => (
                        <tr key={row.quantity}>
                          <td className="p-3 font-medium"><MathText text={row.quantity} /></td>
                          <td className="p-3 font-mono text-[12.5px]"><MathText text={row.value} /></td>
                          <td className="p-3 font-mono text-[12.5px] text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap">{row.originTag}</td>
                          <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.sourceOrScriptNote} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Index of Formal Theorems, Results & Closures */}
              <div className="space-y-3">
                <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Index of Formal Theorems, Results &amp; Closures</h3>
                <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                  <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                    <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                      Index of Formal Statements, Postulates &amp; Closures
                    </caption>
                    <thead className="bg-[#FAF6EE] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                      <tr>
                        <th className="p-3 font-normal">Statement</th>
                        <th className="p-3 font-normal">Title</th>
                        <th className="p-3 font-normal">Status</th>
                        <th className="p-3 font-normal">Location</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                      {FORMAL_THEOREMS_INDEX.map((t) => (
                        <tr key={t.label}>
                          <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap">
                            <button
                              onClick={() => jumpToSection(t.anchorId, `chapter-${t.anchorId.split('-')[1]}`)}
                              className="text-left hover:underline"
                            >
                              {t.label}
                            </button>
                          </td>
                          <td className="p-3"><MathText text={t.title} /></td>
                          <td className="p-3 font-mono text-[12.5px] text-[#475569] dark:text-[#94A3B8] whitespace-nowrap">{t.status}</td>
                          <td className="p-3 whitespace-nowrap"><MathText text={t.section} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* CQG Subject Index (PACS & MSC 2020 Cross-Reference) */}
              <div className="space-y-3">
                <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>CQG Subject Index (PACS &amp; MSC 2020 Cross-Reference)</h3>
                <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                  <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                    <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                      CQG Subject Index (PACS &amp; MSC 2020 Cross-Reference)
                    </caption>
                    <thead className="bg-[#FAF6EE] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                      <tr>
                        <th className="p-3 font-normal">Topic</th>
                        <th className="p-3 font-normal">Classification</th>
                        <th className="p-3 font-normal">Sections</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                      {CQG_JOURNAL_SUBJECT_INDEX.map((item) => (
                        <tr key={item.topic}>
                          <td className="p-3 font-medium">
                            <button
                              onClick={() => jumpToSection(item.anchorId, `chapter-${item.anchorId.split('-')[1]}`)}
                              className="text-left hover:underline text-[#8B4513] dark:text-[#FB923C]"
                            >
                              <MathText text={item.topic} />
                            </button>
                          </td>
                          <td className="p-3 font-mono text-[12.5px] text-[#475569] dark:text-[#94A3B8] whitespace-nowrap">{item.pacsOrMsc}</td>
                          <td className="p-3"><MathText text={item.sections} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              </section>
            </>
          )}

          {/* CHAPTERS 1–8 */}
          {visibleChapters.map((chapter) => (
            <React.Fragment key={chapter.anchorId}>
              {readingMode === 'continuous' && (
                <div className="igrt-page-break-banner print:hidden" aria-hidden="true">
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B4513] dark:text-[#FDBA74] px-2">
                    New Page · Chapter {chapter.number}
                  </span>
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                </div>
              )}
              <section
                id={chapter.anchorId}
                className="igrt-chapter-break rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#0B1530] p-6 sm:p-10 lg:p-14 space-y-12 scroll-mt-32 shadow-sm"
              >
                <div className="border-b border-[#D6CABE] dark:border-[#1E293B] pb-6 space-y-3">
                  <div className="font-cinzel uppercase tracking-widest text-[#8B4513] dark:text-[#FDBA74]" style={{ fontSize: '14px' }}>
                    Chapter {chapter.number}
                  </div>
                  <h2 style={{ fontSize: 'var(--igrt-h2-size)', lineHeight: 1.2 }}><MathText text={chapter.title} /></h2>
                  <p className="italic text-[#475569] dark:text-[#94A3B8]" style={{ marginBottom: 0 }}>
                    <MathText text={chapter.leadSummary} />
                  </p>
                </div>

                <div className="space-y-12">
                  {chapter.subsections.map((sub, subIdx) => {
                    const subFigs = PAPER_FIGURES.filter(
                      (f) => f.afterSubsectionAnchor === sub.anchorId
                    );
                    return (
                      <div
                        key={sub.anchorId}
                        id={sub.anchorId}
                        className={`space-y-5 scroll-mt-32 pb-4 ${
                          subIdx > 0 ? 'pt-8 border-t border-[#EAE2D2] dark:border-[#1E293B]' : 'pt-2'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
                          <h3 className="mb-0" style={{ fontSize: 'var(--igrt-h3-size)', lineHeight: 1.3 }}>
                            <span className="font-mono text-[#8B4513] dark:text-[#FB923C] mr-2.5" style={{ fontSize: '18.5px' }}>
                              {sub.number}
                            </span>
                            <MathText text={sub.title} />
                          </h3>
                          <span className="font-mono text-[11.5px] uppercase tracking-wider px-2.5 py-0.5 rounded border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap shrink-0">
                            [Status: {sub.epistemicStatus}]
                          </span>
                        </div>

                        {sub.focusSummary && (
                          <div
                            className="pl-3.5 border-l-2 border-[#8B4513]/60 dark:border-[#EA580C]/70 italic text-[#475569] dark:text-[#94A3B8]"
                            style={{ fontSize: '16px', lineHeight: 1.55 }}
                          >
                            <strong className="not-italic text-[#8B4513] dark:text-[#FDBA74]">Focus:</strong>{' '}
                            <MathText text={sub.focusSummary} />
                          </div>
                        )}

                        {sub.paragraphs.map((p, idx) => (
                          <p key={idx} className="text-[#1E293B] dark:text-[#CBD5E1]">
                            <MathText text={p} />
                          </p>
                        ))}

                      {sub.theoremBox && (
                        <div className="igrt-keep-together p-5 sm:p-6 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] space-y-3 my-5">
                          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2D9C8] dark:border-[#1E293B]">
                            <span className="font-cinzel text-[11px] uppercase tracking-[0.14em] text-[#8B4513] dark:text-[#FB923C]">
                              Formal Statement · {sub.theoremBox.number}
                            </span>
                          </div>
                          <div style={{ fontSize: 'var(--igrt-h4-size)' }} className="font-['Playfair_Display'] text-[#0F172A] dark:text-white">
                            <MathText text={sub.theoremBox.title} />
                          </div>
                          <div style={{ fontSize: '16px', lineHeight: 1.58 }}>
                            <strong>Hypotheses:</strong>
                            <ul className="list-disc pl-6 mt-1.5 space-y-1">
                              {sub.theoremBox.hypotheses.map((h) => (
                                <li key={h}><MathText text={h} /></li>
                              ))}
                            </ul>
                          </div>
                          <p style={{ marginBottom: 0, fontSize: '16.5px', lineHeight: 1.62 }}>
                            <strong>Statement:</strong> <MathText text={sub.theoremBox.statement} />
                          </p>
                        </div>
                      )}

                      {sub.equation && <UnicodeEquationBox eq={sub.equation} />}

                      {sub.workedExample && (
                        <div className="igrt-keep-together p-5 sm:p-6 rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] space-y-3 my-5">
                          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2D9C8] dark:border-[#1E293B]">
                            <span className="font-cinzel text-[11px] uppercase tracking-[0.14em] text-[#15803D] dark:text-[#4ADE80]">
                              Worked Example · Explicit Verification
                            </span>
                          </div>
                          <div style={{ fontSize: 'var(--igrt-h4-size)' }} className="font-['Playfair_Display'] text-[#0F172A] dark:text-white">
                            <MathText text={sub.workedExample.title} />
                          </div>
                          <p style={{ fontSize: '16.5px', lineHeight: 1.62 }}><MathText text={sub.workedExample.setup} /></p>
                          <ol className="list-decimal pl-6 space-y-2" style={{ fontSize: '16px', lineHeight: 1.58 }}>
                            {sub.workedExample.steps.map((st, idx) => (
                              <li key={idx}><MathText text={st} /></li>
                            ))}
                          </ol>
                          <UnicodeEquationBox eq={sub.workedExample.resultEquation} />
                          <p style={{ marginBottom: 0, fontSize: '16.5px', lineHeight: 1.62 }}>
                            <strong>Result:</strong> <MathText text={sub.workedExample.takeaway} />
                          </p>
                        </div>
                      )}

                      {sub.bulletPoints && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                          {sub.bulletPoints.map((bp) => (
                            <div
                              key={bp.label}
                              className="p-4 sm:p-5 rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] space-y-1.5"
                            >
                              <div className="font-['Playfair_Display'] text-[#0F172A] dark:text-white" style={{ fontSize: '19px', lineHeight: 1.35 }}>
                                <MathText text={bp.label} />
                              </div>
                              <p style={{ fontSize: '17px', lineHeight: 1.55, marginBottom: 0 }} className="text-[#475569] dark:text-[#CBD5E1]">
                                <MathText text={bp.text} />
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* §1.4 Postulates Table */}
                      {sub.anchorId === 'sec-1-4' && (
                        <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155] my-7">
                          <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                            <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                              Table 1.1: Foundational Postulates of IGRT (Postulates I–VII)
                            </caption>
                            <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                              <tr>
                                <th className="p-3 font-normal">Postulate</th>
                                <th className="p-3 font-normal">Name</th>
                                <th className="p-3 font-normal">Formal Statement</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                              {PAPER_POSTULATES.map((post) => (
                                <tr key={post.code}>
                                  <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap">{post.code}</td>
                                  <td className="p-3">{post.name}</td>
                                  <td className="p-3"><MathText text={post.statement} /></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* §2.1 Table 2.1 Split Type I Nuclearity Corridor Bounds */}
                      {sub.anchorId === 'sec-2-1' && (
                        <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155] my-6">
                          <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                            <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                              Table 2.1: Split Type I Nuclearity Corridor Bounds (c_DL, L_cav, and Crossed-Product Bridge)
                            </caption>
                            <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                              <tr>
                                <th className="p-3 font-normal">Sector / Regime</th>
                                <th className="p-3 font-normal">Scaling Law</th>
                                <th className="p-3 font-normal">Parameter Assumption</th>
                                <th className="p-3 font-normal">Numerical Bound</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                              {TABLE_2_1_SPLIT_BOUND_CDL.map((row) => (
                                <tr key={row.regime}>
                                  <td className="p-3 font-medium"><MathText text={row.regime} /></td>
                                  <td className="p-3 font-serif text-[13px]"><MathText text={row.scalingLaw} /></td>
                                  <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.parameterAssumption} /></td>
                                  <td className="p-3 font-mono text-[12.5px] text-[#8B4513] dark:text-[#FB923C]"><MathText text={row.numericalBound} /></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* §3.1 Table 3.1 & Table 3.2 Luminal Tensor Speed c_T = c, KYY Constraints & Horndeski Audit */}
                      {sub.anchorId === 'sec-3-1' && (
                        <div className="space-y-6 my-6">
                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 3.1: Luminal Tensor Speed (c_T = c) &amp; KYY Positivity Constraints
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Quantity</th>
                                  <th className="p-3 font-normal">Constraint in Eq. (3.1)</th>
                                  <th className="p-3 font-normal">Observational Channel</th>
                                  <th className="p-3 font-normal">Quantitative Limit</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {TABLE_3_1_CT_CONSTRAINTS.map((row) => (
                                  <tr key={row.quantity}>
                                    <td className="p-3 font-medium"><MathText text={row.quantity} /></td>
                                    <td className="p-3 font-serif text-[13px]"><MathText text={row.constraintInEq31} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.observationalChannel} /></td>
                                    <td className="p-3 font-mono text-[12.5px] text-[#8B4513] dark:text-[#FB923C]"><MathText text={row.quantitativeLimit} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 3.2: Extended Action Sectors, Horndeski Map &amp; Stability Audit
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Sector</th>
                                  <th className="p-3 font-normal">Lagrangian Term</th>
                                  <th className="p-3 font-normal">Horndeski Map</th>
                                  <th className="p-3 font-normal">Stability &amp; Ghost Audit</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {HORNDESKI_LUV_MATRIX_TABLE.map((row) => (
                                  <tr key={row.sector}>
                                    <td className="p-3 font-medium"><MathText text={row.sector} /></td>
                                    <td className="p-3 font-serif text-[13px]"><MathText text={row.lagrangianTerm} /></td>
                                    <td className="p-3 font-mono text-[12.5px] text-[#8B4513] dark:text-[#FB923C]"><MathText text={row.horndeskiMap} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.stabilityAndGhostAudit} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* §4.2 Table 4.1 & Table 4.2 Relational & Accelerated Clock Bounds */}
                      {sub.anchorId === 'sec-4-2' && (
                        <div className="space-y-6 my-6">
                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 4.1: Comparison With Relational and Canonical Quantum-Gravity Clocks
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Approach</th>
                                  <th className="p-3 font-normal">Clock Variable</th>
                                  <th className="p-3 font-normal">Inertial / Static Limit</th>
                                  <th className="p-3 font-normal">Accelerated / Backreaction Behavior</th>
                                  <th className="p-3 font-normal">Relation to Present Prescription</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {TABLE_4_1_CLOCK_COMPARISON.map((row) => (
                                  <tr key={row.approach}>
                                    <td className="p-3 font-medium"><MathText text={row.approach} /></td>
                                    <td className="p-3"><MathText text={row.clockVariable} /></td>
                                    <td className="p-3"><MathText text={row.inertialLimit} /></td>
                                    <td className="p-3"><MathText text={row.acceleratedOrBackreactionDifference} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.agreementWithIgrt} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 4.2: Quantitative Inertial, Accelerated &amp; Cryogenic Qubit Clock Bounds
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Regime</th>
                                  <th className="p-3 font-normal">Acceleration / Bath</th>
                                  <th className="p-3 font-normal">Predicted Deviation</th>
                                  <th className="p-3 font-normal">Experimental Floor &amp; Status</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {TABLE_4_2_ACCEL_CLOCK_BOUNDS.map((row) => (
                                  <tr key={row.regime}>
                                    <td className="p-3 font-medium"><MathText text={row.regime} /></td>
                                    <td className="p-3"><MathText text={row.accelerationOrBath} /></td>
                                    <td className="p-3 font-serif text-[13px]"><MathText text={row.predictedDeviation} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.experimentalFloorAndStatus} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* §7.1 Table 7.2 Calibrated Inputs vs. Conditional Model Outputs */}
                      {sub.anchorId === 'sec-7-1' && (
                        <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155] my-6">
                          <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                            <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                              Table 7.2: Fitted / Calibrated Inputs &amp; Ansätze vs. Conditional / Fitted Model Outputs
                            </caption>
                            <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                              <tr>
                                <th className="p-3 font-normal">Calibrated Input / Tuned Ansatz</th>
                                <th className="p-3 font-normal">Conditional / Fitted Model Output</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                              {TABLE_7_2_FITTED_VS_PREDICTED.map((row) => (
                                <tr key={row.calibratedInput}>
                                  <td className="p-3"><MathText text={row.calibratedInput} /></td>
                                  <td className="p-3 text-[#15803D] dark:text-[#4ADE80]"><MathText text={row.conditionalOutput} /></td>
                                </tr>
                              ))}
                            </tbody>
                            <tfoot className="bg-[#FAF6EE] dark:bg-[#081026] border-t border-[#D6CABE] dark:border-[#334155]">
                              <tr>
                                <td colSpan={2} className="p-3 italic text-[13px] text-[#475569] dark:text-[#94A3B8]">
                                  Note: The left column specifies tuned parameters, external priors, or geometric ansätze; the right column summarizes outputs conditional on those inputs rather than parameter-free ab initio predictions.
                                </td>
                              </tr>
                            </tfoot>
                          </table>
                        </div>
                      )}

                      {/* §7.3 Experimental & Observational Protocols + Core Falsifier + Table 7.3 */}
                      {sub.anchorId === 'sec-7-3' && (
                        <div className="space-y-6 my-5">
                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 7.1: Experimental &amp; Observational Falsification Protocols (P1–P6)
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">ID</th>
                                  <th className="p-3 font-normal">Protocol &amp; Facility</th>
                                  <th className="p-3 font-normal">Observable, Signal Budget &amp; Audit</th>
                                  <th className="p-3 font-normal">Falsification Criterion</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {AUDITED_TEST_PROTOCOLS.map((pr) => (
                                  <tr key={pr.id}>
                                    <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] tabular-nums whitespace-nowrap">P{pr.id}</td>
                                    <td className="p-3">
                                      <strong>{pr.name}</strong>
                                      <div className="text-[#64748B] dark:text-[#94A3B8]">{pr.facility}</div>
                                    </td>
                                    <td className="p-3 space-y-1">
                                      <div
                                        className="font-serif text-[13.5px]"
                                        dangerouslySetInnerHTML={{ __html: pr.formulaHtml }}
                                      />
                                      <div><MathText text={pr.predictedSignal} /></div>
                                      <div className="text-[#475569] dark:text-[#94A3B8] italic"><MathText text={pr.noiseAndAuditNote} /></div>
                                    </td>
                                    <td className="p-3"><MathText text={pr.falsificationCriterion} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="igrt-keep-together p-5 sm:p-6 rounded-lg border border-[#9A3412]/50 dark:border-[#EA580C]/60 bg-[#FFFDF8] dark:bg-[#081026] space-y-3">
                            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2D9C8] dark:border-[#1E293B]">
                              <span className="font-cinzel text-[11px] uppercase tracking-[0.14em] text-[#8B4513] dark:text-[#FB923C]">
                                Core Mechanism Falsification · Direct Test of Eq. (4.1)
                              </span>
                            </div>
                            <div style={{ fontSize: 'var(--igrt-h4-size)' }} className="font-['Playfair_Display'] text-[#0F172A] dark:text-white">
                              <MathText text={CORE_TIME_MECHANISM_FALSIFIER.heading} />
                            </div>
                            <p style={{ fontSize: '16.5px', lineHeight: 1.62 }}>
                              <MathText text={CORE_TIME_MECHANISM_FALSIFIER.intro} />
                            </p>
                            <p style={{ fontSize: '16.5px', lineHeight: 1.62 }}>
                              <MathText text={CORE_TIME_MECHANISM_FALSIFIER.coreFalsifier} />
                            </p>
                            <p style={{ marginBottom: 0, fontSize: '16.5px', lineHeight: 1.62 }}>
                              <MathText text={CORE_TIME_MECHANISM_FALSIFIER.practicalRealization} />
                            </p>
                          </div>

                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 7.3: Protocol Timeline and Required Sensitivity (P1–P6)
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Protocol</th>
                                  <th className="p-3 font-normal">Required Sensitivity</th>
                                  <th className="p-3 font-normal">Current State of the Art</th>
                                  <th className="p-3 font-normal">Expected Year</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {TABLE_7_3_PROTOCOL_TIMELINE.map((row) => (
                                  <tr key={row.protocol}>
                                    <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap"><MathText text={row.protocol} /></td>
                                    <td className="p-3"><MathText text={row.requiredSensitivity} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.currentStateOfTheArt} /></td>
                                    <td className="p-3 font-mono text-[13px] whitespace-nowrap">{row.expectedYear}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 7.4: Protocol Precision, Systematics, Blind Analysis, Cost &amp; Publication Plan (P1–P6)
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Protocol</th>
                                  <th className="p-3 font-normal">Precision &amp; Systematics</th>
                                  <th className="p-3 font-normal">Blind Analysis &amp; Data Plan</th>
                                  <th className="p-3 font-normal">Collaboration Scope</th>
                                  <th className="p-3 font-normal">Cost &amp; Funding Status</th>
                                  <th className="p-3 font-normal">Publication Plan</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {TABLE_7_4_PROTOCOLS_OPERATIONAL.map((row) => (
                                  <tr key={row.protocol}>
                                    <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap"><MathText text={row.protocol} /></td>
                                    <td className="p-3"><MathText text={row.precisionAndSystematics} /></td>
                                    <td className="p-3"><MathText text={row.blindAnalysisAndDataPlan} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.collaborationScope} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.costAndFundingStatus} /></td>
                                    <td className="p-3"><MathText text={row.publicationPlan} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 7.5: Mutual Independence of Protocols P1–P6 Across Theoretical Sectors [fn. 2]
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Protocol</th>
                                  <th className="p-3 font-normal">Cosmology</th>
                                  <th className="p-3 font-normal">Horndeski</th>
                                  <th className="p-3 font-normal">IGRT Core Eq. (4.1)</th>
                                  <th className="p-3 font-normal">Hayward Core</th>
                                  <th className="p-3 font-normal">ULDM</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {TABLE_7_5_PROTOCOL_INDEPENDENCE.map((row) => (
                                  <tr key={row.protocol}>
                                    <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap"><MathText text={row.protocol} /></td>
                                    <td className="p-3"><MathText text={row.cosmologyDep} /></td>
                                    <td className="p-3"><MathText text={row.horndeskiDep} /></td>
                                    <td className="p-3"><MathText text={row.igrtCoreDep} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.haywardDep} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.uldmDep} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* §8.1 Comparison & Core Closure Tables */}
                      {sub.anchorId === 'sec-8-1' && (
                        <div className="space-y-6 my-5">
                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 8.1: Comparison of IGRT With Seven Quantum-Gravity Approaches
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Framework</th>
                                  <th className="p-3 font-normal">Key Mechanism</th>
                                  <th className="p-3 font-normal">4D Lorentzian</th>
                                  <th className="p-3 font-normal">WDW Unfreezing</th>
                                  <th className="p-3 font-normal">Singularity Status</th>
                                  <th className="p-3 font-normal">Open Limitations</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {FRAMEWORKS_COMPARISON_TABLE.map((row) => (
                                  <tr key={row.framework}>
                                    <td className="p-3 font-medium">{row.framework}</td>
                                    <td className="p-3"><MathText text={row.keyMechanism} /></td>
                                    <td className="p-3"><MathText text={row.preserves4DLorentzian} /></td>
                                    <td className="p-3"><MathText text={row.wdwUnfreezing} /></td>
                                    <td className="p-3"><MathText text={row.singularityStatus} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.openLimitations} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 8.2: Summary of Seven Core Formal Results
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Result</th>
                                  <th className="p-3 font-normal">Domain</th>
                                  <th className="p-3 font-normal">Status</th>
                                  <th className="p-3 font-normal">Summary</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {AUDITED_CLOSURE_THEOREMS.map((t) => (
                                  <tr key={t.id}>
                                    <td className="p-3"><MathText text={t.title} /></td>
                                    <td className="p-3"><MathText text={t.domain} /></td>
                                    <td className="p-3 font-mono text-[12.5px] text-[#475569] dark:text-[#94A3B8] whitespace-nowrap">{t.status}</td>
                                    <td className="p-3"><MathText text={t.summary} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155]">
                            <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                              <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                                Table 8.3: Epistemic Claim, Status, Quantitative Evidence &amp; Evasion Parameters Ledger
                              </caption>
                              <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                                <tr>
                                  <th className="p-3 font-normal">Claim</th>
                                  <th className="p-3 font-normal">Status</th>
                                  <th className="p-3 font-normal">Quantitative Derivation / Evidence</th>
                                  <th className="p-3 font-normal">Free / Evasion Parameters</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                                {CLAIM_EVIDENCE_LEDGER.map((row) => (
                                  <tr key={row.claim}>
                                    <td className="p-3 font-medium"><MathText text={row.claim} /></td>
                                    <td className="p-3 font-mono text-[12.5px] text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap">{row.status}</td>
                                    <td className="p-3"><MathText text={row.evidenceAndDerivation} /></td>
                                    <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.evasionOrFreeParameter} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* §8.2 Minimal Active Parameter Budget & Information Criterion (Table 8.4) */}
                      {sub.anchorId === 'sec-8-2' && (
                        <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155] my-6">
                          <table className="w-full text-left igrt-tabular" style={{ fontSize: '14px', lineHeight: 1.52 }}>
                            <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                              Table 8.4: Minimal Active Parameter Budget &amp; Information Criterion (k_eff = 2, ΔAIC = −1.84, Δln Z = +1.42)
                            </caption>
                            <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                              <tr>
                                <th className="p-3 font-normal">Scalar Field</th>
                                <th className="p-3 font-normal">Free Parameters</th>
                                <th className="p-3 font-normal">Count</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                              {TABLE_8_4_SCALAR_BUDGET.map((row) => (
                                <tr key={row.scalar}>
                                  <td className="p-3 font-medium"><MathText text={row.scalar} /></td>
                                  <td className="p-3"><MathText text={row.freeParameters} /></td>
                                  <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] tabular-nums">{row.count}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Render inline SVG figures positioned after this subsection */}
                      {subFigs.map((fig) => (
                        <HarmonizedPaperFigure key={fig.id} figure={fig} />
                      ))}
                    </div>
                  );
                })}
              </div>
            </section>
            </React.Fragment>
          ))}

          {/* APPENDICES A–P */}
          {showAppendices && (
            <>
              {readingMode === 'continuous' && (
                <div className="igrt-page-break-banner print:hidden" aria-hidden="true">
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B4513] dark:text-[#FDBA74] px-2">
                    New Page · Appendices A–P
                  </span>
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                </div>
              )}
              <section
                id="appendices"
                className="igrt-chapter-break rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#0B1530] p-6 sm:p-10 lg:p-14 space-y-10 scroll-mt-32 shadow-sm"
              >
                <div className="border-b border-[#D6CABE] dark:border-[#1E293B] pb-5 space-y-2">
                  <div className="font-cinzel text-[14px] uppercase tracking-wider text-[#8B4513] dark:text-[#FDBA74]">
                    Mathematical &amp; Derivation Appendices
                  </div>
                  <h2 style={{ fontSize: 'var(--igrt-h2-size)', lineHeight: 1.2 }}>
                    Appendices A–P: Derivations, CODATA Units &amp; Technical FAQ
                  </h2>
                </div>

              <div className="space-y-6">
                {PAPER_APPENDICES.map((app) => (
                  <div
                    key={app.letter}
                    id={app.anchorId}
                    className="rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] p-6 space-y-4 scroll-mt-32"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="mb-0" style={{ fontSize: 'var(--igrt-h3-size)', lineHeight: 1.28 }}>
                        Appendix {app.letter}. <MathText text={app.title} />
                      </h3>
                      <span className="font-mono text-[11.5px] uppercase tracking-wider px-2.5 py-0.5 rounded border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#0B1530] text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap shrink-0">
                        [Status: {app.status}]
                      </span>
                    </div>
                    <p>
                      <em>Statement ({app.tag}):</em> <MathText text={app.theoremStatement} />
                    </p>
                    {app.proofParagraphs.map((para, idx) => (
                      <p key={idx} className="text-[#1E293B] dark:text-[#CBD5E1]">
                        <MathText text={para} />
                      </p>
                    ))}
                    {app.equations.map((eq, idx) => (
                      <div key={idx} className="igrt-eq-box dark:bg-[#0B1530] dark:border-[#334155]">
                        <div className="flex items-center justify-between gap-4 overflow-x-auto">
                          <div
                            className="flex-1 text-center leading-[1.45]"
                            style={{ fontSize: '0.96em' }}
                            dangerouslySetInnerHTML={{ __html: eq.unicodeHtml }}
                          />
                          {eq.label && (
                            <span className="font-mono text-[14px] text-[#8B4513] dark:text-[#FB923C] tabular-nums shrink-0">{eq.label}</span>
                          )}
                        </div>
                      </div>
                    ))}
                    {app.letter === 'H' && (
                      <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155] mt-4 bg-white dark:bg-[#0B1530]">
                        <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                          <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                            Table H.1: Complete Numerical &amp; Parameter Closure Summary
                          </caption>
                          <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                            <tr>
                              <th className="p-3 font-normal">Parameter / Scale</th>
                              <th className="p-3 font-normal">Defining Relation</th>
                              <th className="p-3 font-normal">Numerical Value (Units Shown)</th>
                              <th className="p-3 font-normal">Regime / Protocol</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                            {TABLE_H1_CLOSURES.map((row) => (
                              <tr key={row.parameter}>
                                <td className="p-3 font-medium"><MathText text={row.parameter} /></td>
                                <td className="p-3 font-serif text-[13.5px]"><MathText text={row.formula} /></td>
                                <td className="p-3"><MathText text={row.value} /></td>
                                <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.regime} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {app.letter === 'I' && (
                      <div className="space-y-6 mt-4">
                        <div className="rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#0B1530] p-4 space-y-2.5">
                          <div className="font-['Playfair_Display'] text-[17px] text-[#0F172A] dark:text-[#F8FAFC]">
                            Known Open Problems (OP-1 to OP-6)
                          </div>
                          <ul className="space-y-2 list-disc pl-5 text-[14.5px] leading-relaxed">
                            {KNOWN_OPEN_PROBLEMS.map((op) => (
                              <li key={op.code}>
                                <strong>{op.code} — <MathText text={op.topic} />:</strong>{' '}
                                <MathText text={op.description} />
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#0B1530]">
                          <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                            <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                              Table 8.5: Open Problems (OP-1 to OP-6) &amp; External Validation Roadmap
                            </caption>
                            <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                              <tr>
                                <th className="p-3 font-normal">Code</th>
                                <th className="p-3 font-normal">Sector / Scope</th>
                                <th className="p-3 font-normal">Current Limitation</th>
                                <th className="p-3 font-normal">External Validation Roadmap</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                              {TABLE_8_5_OPEN_PROBLEMS.map((row) => (
                                <tr key={row.code}>
                                  <td className="p-3 font-mono text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap">{row.code}</td>
                                  <td className="p-3 font-medium"><MathText text={row.scope} /></td>
                                  <td className="p-3"><MathText text={row.currentLimitation} /></td>
                                  <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.externalValidationRoadmap} /></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    {app.letter === 'J' && (
                      <div className="space-y-4 mt-3">
                        <div className="print:hidden rounded-lg border border-[#D6CABE] dark:border-[#334155] bg-white dark:bg-[#0B1530] p-4 flex flex-wrap items-center justify-between gap-3 text-[13.5px] font-['Poppins']">
                          <div>
                            <div className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                              Public Verification Harness: <code className="font-mono text-[#8B4513] dark:text-[#FB923C]">scripts/verify-igrt-monograph.mjs</code>
                            </div>
                            <div className="text-[#475569] dark:text-[#94A3B8] text-[12.5px]">
                              Run <code className="font-mono">node scripts/verify-igrt-monograph.mjs</code> to audit all ODEs, integrals, constants, tables, equations, and SVGs.
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              downloadTextAsset(
                                verifyScriptSource,
                                'verify-igrt-monograph.mjs',
                                'text/javascript;charset=utf-8'
                              )
                            }
                            className="px-3.5 py-2 rounded-lg bg-[#8B4513] dark:bg-[#EA580C] text-white text-[12.5px] font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                          >
                            Download verify-igrt-monograph.mjs
                          </button>
                        </div>
                      </div>
                    )}
                    {app.letter === 'M' && (
                      <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155] mt-4 bg-white dark:bg-[#0B1530]">
                        <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                          <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                            Table M.1: Status Reclassification Matrix (Table 0.3 Audit)
                          </caption>
                          <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                            <tr>
                              <th className="p-3 font-normal">Equation</th>
                              <th className="p-3 font-normal">Old Status</th>
                              <th className="p-3 font-normal">New Status</th>
                              <th className="p-3 font-normal">Justification</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                            {APPENDIX_M_STATUS_TABLE.map((row) => (
                              <tr key={row.equation}>
                                <td className="p-3 font-medium whitespace-nowrap"><MathText text={row.equation} /></td>
                                <td className="p-3 font-mono text-[12.5px] text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap">{row.oldStatus}</td>
                                <td className="p-3 font-mono text-[12.5px] text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap">{row.newStatus}</td>
                                <td className="p-3"><MathText text={row.justification} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {app.letter === 'N' && (
                      <div className="overflow-x-auto rounded-lg border border-[#D6CABE] dark:border-[#334155] mt-4 bg-white dark:bg-[#0B1530]">
                        <table className="w-full text-left igrt-tabular" style={{ fontSize: '13.5px', lineHeight: 1.5 }}>
                          <caption className="p-3 text-left font-['Playfair_Display'] text-[17px] bg-[#FAF6EE] dark:bg-[#081026] text-[#0F172A] dark:text-[#F8FAFC] border-b border-[#D6CABE] dark:border-[#334155]">
                            Table N.1: Discrete Uhlmann–Frobenius SLD Step Convergence Toward Exact Geodesic Distance π/4
                          </caption>
                          <thead className="bg-[#FAF8F3] dark:bg-[#081026] border-b border-[#D6CABE] dark:border-[#334155]">
                            <tr>
                              <th className="p-3 font-normal">Steps N</th>
                              <th className="p-3 font-normal">Discrete Sum S_N</th>
                              <th className="p-3 font-normal">Absolute Residual |S_N − π/4|</th>
                              <th className="p-3 font-normal">Asymptotic Bound</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E2D9C8] dark:divide-[#1E293B]">
                            {APP_N_CONVERGENCE_TABLE.map((row) => (
                              <tr key={row.stepsN}>
                                <td className="p-3 font-mono whitespace-nowrap"><MathText text={row.stepsN} /></td>
                                <td className="p-3 font-mono text-[12.5px] text-[#8B4513] dark:text-[#FB923C] whitespace-nowrap">{row.discreteSum}</td>
                                <td className="p-3 font-mono text-[12.5px]"><MathText text={row.absResidual} /></td>
                                <td className="p-3 text-[#475569] dark:text-[#94A3B8]"><MathText text={row.asymptoticBound} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
            </>
          )}

          {/* GOVERNANCE DISCLOSURES */}
          {showGovernance && (
            <>
              {readingMode === 'continuous' && (
                <div className="igrt-page-break-banner print:hidden" aria-hidden="true">
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B4513] dark:text-[#FDBA74] px-2">
                    New Page · Governance Disclosures
                  </span>
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                </div>
              )}
              <section
                id="governance"
                className="igrt-chapter-break rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#0B1530] p-6 sm:p-10 lg:p-14 space-y-8 scroll-mt-32 shadow-sm"
              >
                <div className="border-b border-[#D6CABE] dark:border-[#1E293B] pb-5">
                  <div className="font-cinzel text-[13px] uppercase tracking-wider text-[#8B4513] dark:text-[#FDBA74]">
                    Research Integrity &amp; Governance
                  </div>
                  <h2 style={{ fontSize: 'var(--igrt-h2-size)', lineHeight: 1.2 }}>
                    Governance Disclosures
                  </h2>
                </div>

                <div className="space-y-6">
                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>CRediT Author Contributions</h3>
                  <ul className="list-disc pl-6 space-y-2" style={{ fontSize: '16px', lineHeight: 1.55 }}>
                    {ETHICS_AND_GOVERNANCE.creditRoles.map((c) => (
                      <li key={c.author}>
                        <strong>{c.author}:</strong> <MathText text={c.roles} />
                      </li>
                    ))}
                  </ul>

                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Ethical Compliance</h3>
                  <p><MathText text={ETHICS_AND_GOVERNANCE.ethicalCompliance} /></p>

                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Preprint Provenance Disclosure</h3>
                  <p><MathText text={ETHICS_AND_GOVERNANCE.preprintProvenanceDisclosure} /></p>

                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Conflicts of Interest</h3>
                  <p>{ETHICS_AND_GOVERNANCE.conflictsOfInterest}</p>

                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Funding Statement</h3>
                  <p>{ETHICS_AND_GOVERNANCE.fundingStatement}</p>

                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>Data &amp; Code Availability</h3>
                  <p>{ETHICS_AND_GOVERNANCE.dataAndCodeAvailability}</p>

                  <h3 style={{ fontSize: 'var(--igrt-h3-size)' }}>AI &amp; Computational Disclosure</h3>
                  <p><MathText text={ETHICS_AND_GOVERNANCE.aiAndComputationalDisclosure} /></p>
                </div>
              </section>

              {/* EXPLANATORY FOOTNOTES ([fn. 1]–[fn. 3]) */}
              <section
                id="footnotes"
                className="igrt-chapter-break rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#0B1530] p-6 sm:p-10 lg:p-14 space-y-6 scroll-mt-32 shadow-sm"
              >
                <div className="border-b border-[#D6CABE] dark:border-[#1E293B] pb-4">
                  <div className="font-cinzel text-[13px] uppercase tracking-wider text-[#8B4513] dark:text-[#FDBA74]">
                    Manuscript Notes &amp; Clarifications
                  </div>
                  <h2 style={{ fontSize: 'var(--igrt-h2-size)', lineHeight: 1.2 }}>
                    Explanatory Footnotes
                  </h2>
                </div>
                <dl className="space-y-4">
                  {PAPER_FOOTNOTES.map((fn) => (
                    <div
                      key={fn.anchorId}
                      id={fn.anchorId}
                      className="rounded-xl border border-[#D6CABE] dark:border-[#334155] bg-[#FAF8F3] dark:bg-[#081026] p-4 sm:p-5 space-y-1.5"
                    >
                      <dt className="font-mono text-[13.5px] text-[#8B4513] dark:text-[#FB923C]">
                        {fn.marker} ({fn.section}) — <MathText text={fn.title} />
                      </dt>
                      <dd className="text-[#1E293B] dark:text-[#CBD5E1]" style={{ fontSize: '16px', lineHeight: 1.6 }}>
                        <MathText text={fn.text} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </>
          )}

          {/* REFERENCES [1]–[138] (SLIGHTLY SMALLER FONT; NO ORCIDs IN REFERENCES) */}
          {showReferences && (
            <>
              {readingMode === 'continuous' && (
                <div className="igrt-page-break-banner print:hidden" aria-hidden="true">
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B4513] dark:text-[#FDBA74] px-2">
                    New Page · References
                  </span>
                  <span className="h-px flex-1 bg-[#D6CABE] dark:bg-[#334155]" />
                </div>
              )}
              <section
                id="references"
                className="igrt-chapter-break rounded-2xl border border-[#D6CABE] dark:border-[#1E293B] bg-white dark:bg-[#0B1530] p-6 sm:p-10 lg:p-14 space-y-8 scroll-mt-32 shadow-sm"
              >
                <div className="border-b border-[#D6CABE] dark:border-[#1E293B] pb-5">
                  <div className="font-cinzel text-[14px] uppercase tracking-wider text-[#8B4513] dark:text-[#FDBA74]">
                    Scholarly Literature ({PAPER_REFERENCES.length} Citations in Numeric Order of Appearance)
                  </div>
                  <h2 style={{ fontSize: 'var(--igrt-h2-size)', lineHeight: 1.2 }}>
                    References
                  </h2>
                </div>

              <ol className="space-y-2.5 list-none pl-0" style={{ fontSize: '15px', lineHeight: 1.5 }}>
                {PAPER_REFERENCES.map((ref) => (
                  <li key={ref.id} className="flex items-baseline gap-3">
                    <span className="font-mono text-[#8B4513] dark:text-[#FB923C] shrink-0 tabular-nums">
                      [{ref.id}]
                    </span>
                    <span>
                      <strong>{ref.authors}</strong> ({ref.year}). <em><MathText text={ref.title} /></em>. <MathText text={ref.venue} />.
                      {ref.identifier ? (
                        <span className="ml-1.5 font-mono text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                          {ref.identifier}.
                        </span>
                      ) : null}
                      <span className="ml-2 text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                        ({ref.topicGroup})
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
