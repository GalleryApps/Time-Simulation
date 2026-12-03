/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Paper 15 — Philosophical Treatise Editorial View for *Synthese*
 * 40-Shade Dark Blue, Slate Gray Blue, Muted Blue-Green & Frost Mist Palette
 */

import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Download,
  EyeOff,
  FileCode2,
  FileText,
  Palette,
  Search
} from 'lucide-react';
import {
  PALETTE_40_SHADES,
  evaluatePhilosophicalConsistency,
  evaluateCrossTraditionBridge,
  evaluateAllenThickPresent,
  evaluateSitFunctor,
  evaluateNoGoTheorem51,
  evaluateTheorem1MultiBuffer,
  verifyMultiLevelProofArchitecture,
  computeMatrixSummary,
  verifyS4CountermodelsAndBarcan,
  type PhilosophicalAxiomSet,
  type TraditionKey,
  type SitSourceCategory
} from '../physics/synthesePhilosophyPaper';
import {
  SYNTHESE_META,
  SYNTHESE_DECLARATIONS,
  SYNTHESE_SUBMISSION_PROFILE,
  SYNTHESE_AXIOM_TABLE,
  SYNTHESE_SORT_SIGNATURE,
  SYNTHESE_INDEPENDENCE_MODELS,
  SYNTHESE_NOTATION_TABLE,
  SYNTHESE_32_MATRIX,
  SYNTHESE_CHAPTERS,
  TABLE_1_1_OBSERVER_TAXONOMY,
  TABLE_2_1_PHENOMENOLOGY,
  TABLE_3_0_RUPTURE_TYPES,
  TABLE_4_0_CUT_TAXONOMY,
  TABLE_4_1_QUANTUM,
  TABLE_5_1_SYSTEMS,
  TABLE_6_1_RESOLUTION,
  TABLE_6_2_MODEL_DISCRIMINATION,
  TABLE_7_1_IDENTITY_SYNTHESIS,
  TABLE_8_1_TESTABLE_CORRELATION,
  TABLE_8_4_AUXILIARY_ASSUMPTIONS,
  SYNTHESE_SYMBOL_GLOSSARY,
  SYNTHESE_GLOSSARY,
  SYNTHESE_APPENDICES,
  type SyntheseEquation,
  type SyntheseMatrixRow
} from '../types/synthesePaperData';
import {
  getPaperReferences,
  PAPER_15_COMPANION_PAPERS,
  type SynthesePaperId
} from '../types/syntheseCompanionPapers';
import {
  SYNTHESE_FIGURES,
  SyntheseFigureCard
} from './SynthesePaperFigures';
import { MathText } from './MathText';
import {
  getPaperExportMetadata,
  downloadSyntheseHtml,
  downloadSyntheseLatex,
  downloadSyntheseMarkdown
} from '../utils/generateSynthesePaperExports';
import {
  generateSyntheseBlindReviewPdf,
  generateSynthesePaperPdf,
  generateSyntheseTitlePagePdf
} from '../utils/generateSynthesePaperPdf';

function parseIllustrationNum(label: string): number {
  const m = label.match(/(\d+)/);
  return m ? Number(m[1]) : 9999;
}

const PAPER_SWITCHER_TABS: Array<{ id: SynthesePaperId; label: string; scope: string }> = [
  { id: 'paper-1', label: 'Article 1 · Standalone Synthese Study', scope: 'Sections 1–6 (§§1–14) · Standalone Article' },
  { id: 'paper-2', label: 'Paper II · Formal & Physical Apparatus', scope: 'S4H-TI, AQFT Collars & Categories' },
  { id: 'paper-3', label: 'Paper III · Experimental-Design Note', scope: 'Prospective Protocols E1–E4' }
];

const TRADITION_OPTIONS: Array<{ key: TraditionKey; label: string }> = [
  { key: 'phenomenology', label: 'Phenomenology & Self-Models (§§2, 4–5)' },
  { key: 'deconstruction', label: 'Post-Structuralism & Saturations (§6)' },
  { key: 'quantum-foundations', label: 'Quantum Foundations & Inference Limits (§§9–10)' },
  { key: 'systems-enaction', label: 'Systems Theory & Enaction (§§11–12)' }
];

const AXIOM_CONTROLS: Array<{
  key: keyof PhilosophicalAxiomSet;
  code: string;
  name: string;
  formula: string;
  summary: string;
}> = [
  {
    key: 'perspectivalImmanence',
    code: 'A1',
    name: 'Situated Horizon Postulate',
    formula: 'Obs_ep(o)  ⇒  ∃H_o [Situated(o, H_o) ∧ ¬GlobalView(o)]',
    summary: 'Explicit Tier-(ii) horizon condition motivated by Theorem 1 (NSOE) finite-capacity bounds.'
  },
  {
    key: 'relationalParity',
    code: 'A2',
    name: 'Intersubjective Frame Parity',
    formula: 'Overlap(o, o′)  ⇒  Compat(o, o′) ∧ Equiv_inv(o, o′)',
    summary: 'Covariant calibration across peer stations required for public epistemic observation (beyond solitary Def. 1).'
  },
  {
    key: 'operationalBoundary',
    code: 'A3',
    name: 'Demarcated Dissipative Registration',
    formula: 'TemporalObs(o)  ⇒  Cut(B_o) ∧ Reset(Σ_o) ∧ τ_⊥ > 0 ∧ ⟨Σ_tot⟩ ≥ 0',
    summary: 'Separates active cyclic observers from passive fossils (Trace_phys) and [t, t] slices across distinct timescales.'
  }
];

function renderNonBoldProseTokens(text: string, nextKey: () => number): React.ReactNode[] {
  const codeSplit = text.split(/(`[^`]+`)/g);
  const nodes: React.ReactNode[] = [];
  for (let i = 0; i < codeSplit.length; i++) {
    const seg = codeSplit[i];
    if (!seg) continue;
    if (i % 2 === 1) {
      nodes.push(
        <code
          key={nextKey()}
          className="font-mono text-[0.86em] px-1 py-0.5 bg-[#E5EFF5] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 text-[#14335A] dark:text-[#87B9B2]"
        >
          <MathText text={seg.slice(1, -1)} />
        </code>
      );
      continue;
    }
    const italicSplit = seg.split(/(\*(?!\s)[^*\n]+?(?<!\s)\*)/g);
    for (let k = 0; k < italicSplit.length; k++) {
      const itSeg = italicSplit[k];
      if (!itSeg) continue;
      if (k % 2 === 1) {
        nodes.push(
          <em key={nextKey()}>
            <MathText text={itSeg.slice(1, -1)} />
          </em>
        );
      } else {
        nodes.push(<MathText key={nextKey()} text={itSeg} />);
      }
    }
  }
  return nodes;
}

function renderInlineProseTokens(text: string): React.ReactNode[] {
  let keyCounter = 0;
  const nextKey = () => keyCounter++;
  const boldSplit = text.split(/(\*\*[^\n]+?\*\*)/g);
  const nodes: React.ReactNode[] = [];
  for (let j = 0; j < boldSplit.length; j++) {
    const bSeg = boldSplit[j];
    if (!bSeg) continue;
    if (j % 2 === 1) {
      nodes.push(
        <strong key={nextKey()} className="font-semibold text-[#0F294A] dark:text-[#F0F6FA]">
          {renderNonBoldProseTokens(bSeg.slice(2, -2), nextKey)}
        </strong>
      );
    } else {
      nodes.push(...renderNonBoldProseTokens(bSeg, nextKey));
    }
  }
  return nodes;
}

function RichProseParagraph({ text, dropCap = false }: { text: string; dropCap?: boolean }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-3">
      {lines.map((line, idx) => {
        if (line.startsWith('### ')) {
          return (
            <h4
              key={idx}
              className="pt-3 font-['Playfair_Display'] font-normal text-lg text-[#14335A] dark:text-[#87B9B2]"
            >
              {renderInlineProseTokens(line.slice(4))}
            </h4>
          );
        }
        return (
          <p
            key={idx}
            className={
              dropCap && idx === 0
                ? "first-letter:float-left first-letter:text-5xl first-letter:font-['Playfair_Display'] first-letter:text-[#14335A] dark:first-letter:text-[#87B9B2] first-letter:mr-3 first-letter:mt-1 first-letter:leading-none"
                : ''
            }
          >
            {renderInlineProseTokens(line)}
          </p>
        );
      })}
    </div>
  );
}

function LogicalSchemaCard({ eq }: { eq: SyntheseEquation }) {
  return (
    <div className="my-8 border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#E5EFF5]/70 dark:bg-[#08182E]/80 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
        <div
          className="text-xs sm:text-sm font-['Source_Serif_4',Georgia,serif] text-[#1E3A54] dark:text-[#BFD0DA] overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: eq.unicodeHtml }}
        />
        <span className="font-mono text-[11px] text-[#51677B] dark:text-[#87B9B2] tabular-nums shrink-0">
          Schema {eq.label}
        </span>
      </div>

      <p className="mt-3 text-xs sm:text-sm italic text-[#1E3A54] dark:text-[#BFD0DA]">
        <MathText text={eq.caption} />
      </p>
      <p className="mt-1 text-xs sm:text-sm text-[#2E6966] dark:text-[#7DA39D]">
        {renderInlineProseTokens(eq.plainMeaning)}
      </p>
      {eq.derivationSteps && eq.derivationSteps.length > 0 && (
        <ol className="mt-3 space-y-1 pl-5 list-decimal text-xs text-[#0B203B] dark:text-[#E5EFF5]">
          {eq.derivationSteps.map((st, idx) => (
            <li key={idx}>{renderInlineProseTokens(st)}</li>
          ))}
        </ol>
      )}
    </div>
  );
}

export const SynthesePaperView: React.FC = () => {
  const [activePaperId, setActivePaperId] = useState<SynthesePaperId>('paper-1');
  const [pdfModeBusy, setPdfModeBusy] = useState<'full' | 'blind' | 'title' | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [showPaletteDrawer, setShowPaletteDrawer] = useState(false);
  const [glossaryFilter, setGlossaryFilter] = useState('');
  const pdfBusy = pdfModeBusy !== null;

  const meta = useMemo(() => getPaperExportMetadata(activePaperId), [activePaperId]);
  const companion = activePaperId === 'paper-1' ? undefined : PAPER_15_COMPANION_PAPERS[activePaperId];
  const activeChapters = activePaperId === 'paper-1' ? SYNTHESE_CHAPTERS : companion!.chapters;
  const activePaperFigs = useMemo(
    () => SYNTHESE_FIGURES.filter((f) => f.paperId === activePaperId),
    [activePaperId]
  );
  const activeReferences = useMemo(
    () => getPaperReferences(activePaperId),
    [activePaperId]
  );
  const activeWordCount =
    activePaperId === 'paper-1'
      ? SYNTHESE_SUBMISSION_PROFILE.estimatedWordCount
      : companion!.estimatedWordCount;

  // Interactive Philosophical Logic & Dialectical Consistency Evaluator state
  const [axioms, setAxioms] = useState<PhilosophicalAxiomSet>({
    perspectivalImmanence: true,
    relationalParity: true,
    operationalBoundary: true
  });
  const [selectedTradition, setSelectedTradition] = useState<TraditionKey>('phenomenology');
  const [bridgeTarget, setBridgeTarget] = useState<TraditionKey>('quantum-foundations');

  const [workbenchTab, setWorkbenchTab] = useState<'axioms' | 'allen' | 'functors' | 'nogo51'>('axioms');
  const [retentionOverlapMs, setRetentionOverlapMs] = useState(120);
  const [impressionNowMs, setImpressionNowMs] = useState(320);
  const [protentionSpanMs, setProtentionSpanMs] = useState(530);
  const [sitSource, setSitSource] = useState<SitSourceCategory>('Phen');
  const [nogoFidelity, setNogoFidelity] = useState(0.85);
  const [nogoVisibility, setNogoVisibility] = useState(0.714);
  const [matrixTraditionFilter, setMatrixTraditionFilter] = useState<'ALL' | SyntheseMatrixRow['tradition']>('ALL');
  const [bufferRegisters, setBufferRegisters] = useState<1 | 2>(2);

  const consistencyAudit = useMemo(
    () => evaluatePhilosophicalConsistency(axioms, selectedTradition),
    [axioms, selectedTradition]
  );

  const traditionBridge = useMemo(
    () => evaluateCrossTraditionBridge(selectedTradition, bridgeTarget),
    [selectedTradition, bridgeTarget]
  );

  const allenEvaluation = useMemo(
    () => evaluateAllenThickPresent(retentionOverlapMs, impressionNowMs, protentionSpanMs),
    [retentionOverlapMs, impressionNowMs, protentionSpanMs]
  );

  const sitFunctorAudit = useMemo(
    () => evaluateSitFunctor(sitSource),
    [sitSource]
  );

  const nogo51Audit = useMemo(
    () => evaluateNoGoTheorem51(nogoFidelity, nogoVisibility),
    [nogoFidelity, nogoVisibility]
  );

  const multiBufferAudit = useMemo(
    () => evaluateTheorem1MultiBuffer({ registers: bufferRegisters }),
    [bufferRegisters]
  );

  const multiLevelProof = useMemo(() => verifyMultiLevelProofArchitecture(), []);

  const s4Verification = useMemo(() => verifyS4CountermodelsAndBarcan(), []);

  const filteredMatrixRows = useMemo(
    () =>
      matrixTraditionFilter === 'ALL'
        ? SYNTHESE_32_MATRIX
        : SYNTHESE_32_MATRIX.filter((r) => r.tradition === matrixTraditionFilter),
    [matrixTraditionFilter]
  );

  const matrixSummary = useMemo(
    () => computeMatrixSummary(filteredMatrixRows),
    [filteredMatrixRows]
  );

  const toggleAxiom = (key: keyof PhilosophicalAxiomSet) => {
    setAxioms((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const restoreAllAxioms = () => {
    setAxioms({
      perspectivalImmanence: true,
      relationalParity: true,
      operationalBoundary: true
    });
  };

  const filteredGlossary = useMemo(() => {
    const q = glossaryFilter.trim().toLowerCase();
    if (!q) return SYNTHESE_GLOSSARY;
    return SYNTHESE_GLOSSARY.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        (g.acronym && g.acronym.toLowerCase().includes(q)) ||
        g.definition.toLowerCase().includes(q)
    );
  }, [glossaryFilter]);

  const handleDownloadPdf = async () => {
    setPdfModeBusy('full');
    setPdfError(null);
    try {
      await generateSynthesePaperPdf({ paperId: activePaperId });
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'Unable to generate PDF export');
    } finally {
      setPdfModeBusy(null);
    }
  };

  const handleDownloadBlindPdf = async () => {
    setPdfModeBusy('blind');
    setPdfError(null);
    try {
      await generateSyntheseBlindReviewPdf(activePaperId);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'Unable to generate blind peer review PDF export');
    } finally {
      setPdfModeBusy(null);
    }
  };

  const handleDownloadTitlePagePdf = async () => {
    setPdfModeBusy('title');
    setPdfError(null);
    try {
      await generateSyntheseTitlePagePdf(activePaperId);
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'Unable to generate Title Page PDF');
    } finally {
      setPdfModeBusy(null);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <article className="bg-[#F0F6FA] dark:bg-[#08182E] text-[#0B203B] dark:text-[#F0F6FA] min-h-screen transition-colors">
      {/* Quiet Dual Editorial Top Hairline */}
      <div className="w-full h-1 bg-[#14335A]" />

      <div className="max-w-[1340px] mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
        {/* Three-Paper Programme Switcher */}
        <nav
          aria-label="Split Three-Paper Programme Switcher"
          className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          {PAPER_SWITCHER_TABS.map((tab) => {
            const isSelected = activePaperId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActivePaperId(tab.id)}
                className={`text-left p-4 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#14335A] text-[#F7FAFC] border-[#08182E]'
                    : 'bg-[#F7FAFC] dark:bg-[#0B203B] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8] dark:border-[#51677B]/60 hover:bg-[#E5EFF5] dark:hover:bg-[#16263A]'
                }`}
              >
                <div className="font-mono text-xs font-semibold">{tab.label}</div>
                <div className={`mt-1 text-[11px] ${isSelected ? 'text-[#BFD0DA]' : 'text-[#28676A] dark:text-[#87B9B2]'}`}>
                  {tab.scope}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Dignified Treatise Masthead */}
        <header className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10 lg:p-12">
          <div className="mb-4 pb-3 border-b border-[#BFD0DA] dark:border-[#51677B]/50 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-[#14335A] dark:text-[#87B9B2] font-semibold">
              {meta.journalTarget}
            </span>
            <span className="text-[#28676A] dark:text-[#7DA39D]">
              {meta.paperNumber} · {activeWordCount} · Running Head: {meta.runningTitle}
            </span>
          </div>

          <h1 className="font-['Playfair_Display'] font-normal text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.15] text-[#0B203B] dark:text-[#F0F6FA] text-balance max-w-5xl">
            {meta.title}
          </h1>

          <p className="mt-4 font-['Source_Serif_4',Georgia,serif] italic text-lg sm:text-xl text-[#1B3F6C] dark:text-[#BFD0DA] max-w-4xl leading-relaxed">
            {meta.subtitle}
          </p>

          {/* Author Masthead Grid */}
          <div className="mt-8 pt-6 border-t border-[#BFD0DA] dark:border-[#51677B]/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {SYNTHESE_META.authors.map((a) => (
              <div key={a.name} className="text-xs space-y-0.5">
                <div className="font-semibold text-[#0B203B] dark:text-[#F0F6FA]">{a.name}</div>
                <div className="text-[#35485B] dark:text-[#A9B7C4]">{a.affiliation}</div>
                {a.orcidUrl ? (
                  <div>
                    <a
                      href={a.orcidUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[#28676A] dark:text-[#87B9B2] hover:underline"
                    >
                      ORCID: {a.orcid ?? a.orcidUrl}
                    </a>
                  </div>
                ) : (
                  a.orcidNote && (
                    <div className="font-mono text-[11px] text-[#51677B] dark:text-[#8B9FAF]">
                      {a.orcidNote}
                    </div>
                  )
                )}
                {a.email && (
                  <div className="font-mono text-[11px] text-[#28676A] dark:text-[#87B9B2]">
                    Email: {a.email} (Corresponding Author)
                  </div>
                )}
                <div className="text-[#14335A] dark:text-[#7DA39D] italic">{a.creditRoles}</div>
              </div>
            ))}
          </div>

          {/* Action Toolbar */}
          <div className="mt-8 pt-6 border-t border-[#BFD0DA] dark:border-[#51677B]/50 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={pdfBusy}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F294A] hover:bg-[#14335A] text-[#F7FAFC] text-xs font-mono tracking-wide border border-[#08182E] transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>{pdfModeBusy === 'full' ? 'Compiling A4 PDF...' : `Download Full A4 PDF (${activePaperId === 'paper-1' ? 'SYNTHESE' : activePaperId.toUpperCase()})`}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadBlindPdf}
              disabled={pdfBusy}
              title="Download anonymized Synthese A4 PDF for double-blind peer review"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#28676A] hover:bg-[#1E5255] text-[#F7FAFC] text-xs font-mono tracking-wide border border-[#14335A] transition-colors cursor-pointer disabled:opacity-60"
            >
              <EyeOff className="w-4 h-4" />
              <span>
                {pdfModeBusy === 'blind'
                  ? 'Compiling Blind Review PDF...'
                  : activePaperId === 'paper-1'
                  ? 'Download Blind Review PDF (Synthese)'
                  : 'Download Blind Review PDF'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTitlePagePdf}
              disabled={pdfBusy}
              title="Download separate 2-page Synthese Title Page and Declarations PDF for double-blind review"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B3F6C] hover:bg-[#14335A] text-[#F7FAFC] text-xs font-mono tracking-wide border border-[#08182E] transition-colors cursor-pointer disabled:opacity-60"
            >
              <FileText className="w-4 h-4" />
              <span>
                {pdfModeBusy === 'title'
                  ? 'Compiling Title Page PDF...'
                  : activePaperId === 'paper-1'
                  ? 'Download Title Page PDF (2-Page Synthese)'
                  : 'Download Title Page PDF'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => downloadSyntheseHtml(activePaperId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F7FAFC] dark:bg-[#08182E] hover:bg-[#E5EFF5] dark:hover:bg-[#16263A] text-[#0F294A] dark:text-[#E5EFF5] text-xs font-mono border border-[#A6BCC8] dark:border-[#51677B] transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#1B3F6C] dark:text-[#87B9B2]" />
              <span>Editorial HTML</span>
            </button>

            <button
              type="button"
              onClick={() => downloadSyntheseLatex(activePaperId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F7FAFC] dark:bg-[#08182E] hover:bg-[#E5EFF5] dark:hover:bg-[#16263A] text-[#0F294A] dark:text-[#E5EFF5] text-xs font-mono border border-[#A6BCC8] dark:border-[#48827E] transition-colors cursor-pointer"
            >
              <FileCode2 className="w-4 h-4 text-[#28676A] dark:text-[#87B9B2]" />
              <span>LaTeX (.tex)</span>
            </button>

            <button
              type="button"
              onClick={() => downloadSyntheseMarkdown(activePaperId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F7FAFC] dark:bg-[#08182E] hover:bg-[#E5EFF5] dark:hover:bg-[#16263A] text-[#0F294A] dark:text-[#E5EFF5] text-xs font-mono border border-[#A6BCC8] dark:border-[#51677B] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#35485B] dark:text-[#BFD0DA]" />
              <span>Markdown (.md)</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPaletteDrawer((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E5EFF5] dark:bg-[#08182E] hover:bg-[#D5E2EA] dark:hover:bg-[#16263A] text-[#14335A] dark:text-[#87B9B2] text-xs font-mono border border-[#A6BCC8] dark:border-[#51677B]/70 transition-colors cursor-pointer ml-auto"
            >
              <Palette className="w-4 h-4" />
              <span>{showPaletteDrawer ? 'Hide Palette System' : 'Tonal System'}</span>
            </button>
          </div>

          {pdfError && (
            <p className="mt-3 text-xs font-mono text-[#14335A] dark:text-[#87B9B2]">
              PDF Export Notice: {pdfError}
            </p>
          )}

          {showPaletteDrawer && (
            <div className="mt-6 pt-6 border-t border-[#BFD0DA] dark:border-[#51677B]/50">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-['Playfair_Display'] text-lg text-[#0B203B] dark:text-[#F0F6FA] font-normal">
                  40-Shade Dark Blue, Slate Gray Blue &amp; Muted Blue-Green Registry
                </h2>
                <span className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2]">
                  {PALETTE_40_SHADES.length} calibrated tokens
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-2.5">
                {PALETTE_40_SHADES.map((shade) => (
                  <div
                    key={shade.id}
                    className="border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] p-2 text-[11px]"
                  >
                    <div
                      className="h-7 w-full border border-black/10 mb-1.5"
                      style={{ backgroundColor: shade.hex }}
                    />
                    <div className="font-mono font-semibold text-[#0B203B] dark:text-[#F0F6FA] tabular-nums">
                      #{shade.id} · {shade.hex}
                    </div>
                    <div className="text-[#35485B] dark:text-[#BFD0DA] truncate" title={shade.name}>
                      {shade.name}
                    </div>
                    <div className="text-[10px] text-[#28676A] dark:text-[#87B9B2]">
                      {shade.family}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* 70 / 30 Reading Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-10 items-start">
          {/* Primary Reading Column */}
          <div className="space-y-12 min-w-0">
            {/* Abstract Section */}
            <section
              id="abstract"
              className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10"
            >
              <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#0B203B] dark:text-[#F0F6FA] font-normal pb-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                Abstract
              </h2>
              <div className="mt-6 space-y-4 font-['Source_Serif_4',Georgia,serif] text-base sm:text-[17px] leading-[1.78] text-[#0B203B] dark:text-[#E5EFF5] max-w-[70ch]">
                {meta.abstract.map((p, i) => (
                  <RichProseParagraph key={i} text={p} dropCap={i === 0} />
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-[#BFD0DA] dark:border-[#51677B]/50 text-xs font-mono text-[#28676A] dark:text-[#87B9B2]">
                Keywords: {meta.keywords.join(' · ')}
              </div>
            </section>

            {/* Scope & Architecture (Companion Papers II-III only) */}
            {activePaperId !== 'paper-1' && (
              <section
                id="plain-summary"
                className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10 space-y-6"
              >
                <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#0B203B] dark:text-[#F0F6FA] font-normal pb-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                  Scope &amp; Architecture
                </h2>
                <div className="space-y-4 font-['Source_Serif_4',Georgia,serif] text-base sm:text-[17px] leading-[1.78] text-[#0B203B] dark:text-[#E5EFF5] max-w-[70ch]">
                  {meta.scopeNotes.map((p, i) => (
                    <RichProseParagraph key={i} text={p} />
                  ))}
                </div>
              </section>
            )}

            {/* Interactive Philosophical Logic & Dialectical Consistency Evaluator */}
            <section
              id="workbench"
              className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                <h2 className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#0B203B] dark:text-[#F0F6FA] font-normal">
                  Philosophical Logic &amp; Finite-Witness Sanity Evaluator
                </h2>
                <button
                  type="button"
                  onClick={restoreAllAxioms}
                  className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2] hover:underline cursor-pointer"
                >
                  Restore All Three Conditions
                </button>
              </div>

              {/* Interactive Workbench Mode Tabs */}
              <div className="mt-5 flex flex-wrap gap-2 border-b border-[#BFD0DA] dark:border-[#51677B]/50 pb-4">
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('axioms')}
                  className={`px-3.5 py-2 text-xs font-mono border transition-colors cursor-pointer ${
                    workbenchTab === 'axioms'
                      ? 'bg-[#14335A] text-[#F7FAFC] border-[#08182E]'
                      : 'bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8] dark:border-[#51677B]/50'
                  }`}
                >
                  1. Condition &amp; Bridge Consistency (A1–A3)
                </button>
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('allen')}
                  className={`px-3.5 py-2 text-xs font-mono border transition-colors cursor-pointer ${
                    workbenchTab === 'allen'
                      ? 'bg-[#35485B] text-[#F7FAFC] border-[#08182E]'
                      : 'bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8] dark:border-[#51677B]/50'
                  }`}
                >
                  2. Allen Thick-Present Calculator (§§4, 11)
                </button>
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('functors')}
                  className={`px-3.5 py-2 text-xs font-mono border transition-colors cursor-pointer ${
                    workbenchTab === 'functors'
                      ? 'bg-[#28676A] text-[#F7FAFC] border-[#13383B]'
                      : 'bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8] dark:border-[#51677B]/50'
                  }`}
                >
                  3. Functorial Embeddings (§12 · Σ_Obs)
                </button>
                <button
                  type="button"
                  onClick={() => setWorkbenchTab('nogo51')}
                  className={`px-3.5 py-2 text-xs font-mono border transition-colors cursor-pointer ${
                    workbenchTab === 'nogo51'
                      ? 'bg-[#1B3F6C] text-[#F7FAFC] border-[#08182E]'
                      : 'bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8] dark:border-[#51677B]/50'
                  }`}
                >
                  4. Binary (d=2) Helstrom–Englert Duality (D² + V² ≤ 1)
                </button>
              </div>

              {workbenchTab === 'axioms' && (
                <>
                  <p className="mt-4 text-sm font-['Source_Serif_4',Georgia,serif] text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed max-w-[72ch]">
                    Inspect conditional profiles and three separating models (§13, Table 10; Appendix A) across partial-order varying-domain S4 semantics. Under three consolidated Tier-(ii) conditions <strong>{'{A1, A2, A3}'}</strong>, all three conditions are mutually independent.
                  </p>
                  <div className="mt-3 p-3 bg-[#E5EFF5]/70 dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 font-mono text-[11px] flex flex-wrap gap-3 text-[#14335A] dark:text-[#87B9B2]">
                    <span>Finite-Witness S4 Frame Check: {String(s4Verification.partialOrderChecksPassed)}</span>
                    <span>BF Blocked: {String(s4Verification.barcanFormulaBlocked)}</span>
                    <span>CBF Blocked (Actualist): {String(s4Verification.converseBarcanFormulaBlocked)}</span>
                    <span>Three-Condition Independence ({'{A1,A2,A3}'}): {String(s4Verification.threeAxiomIndependenceVerified)}</span>
                    <span>Four-Level Proof Matrix: {String(multiLevelProof.allFourLevelsVerified)}</span>
                  </div>

                  {/* Four-Level Philosophical & Logical Verification Matrix + Multi-Buffer Check */}
                  <div className="mt-4 border border-[#A6BCC8] dark:border-[#51677B]/60 bg-[#F0F6FA] dark:bg-[#08182E] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                      <span className="font-mono text-xs font-semibold text-[#14335A] dark:text-[#87B9B2]">
                        {multiLevelProof.architectureTitle}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="text-[#35485B] dark:text-[#BFD0DA]">NSOE Hardware:</span>
                        <button
                          type="button"
                          onClick={() => setBufferRegisters(1)}
                          className={`px-2 py-0.5 border cursor-pointer ${
                            bufferRegisters === 1
                              ? 'bg-[#14335A] text-[#F7FAFC] border-[#08182E]'
                              : 'bg-[#F7FAFC] dark:bg-[#0B203B] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8]'
                          }`}
                        >
                          1 Buffer
                        </button>
                        <button
                          type="button"
                          onClick={() => setBufferRegisters(2)}
                          className={`px-2 py-0.5 border cursor-pointer ${
                            bufferRegisters === 2
                              ? 'bg-[#28676A] text-[#F7FAFC] border-[#12373A]'
                              : 'bg-[#F7FAFC] dark:bg-[#0B203B] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8]'
                          }`}
                        >
                          2 Buffers (Ping-Pong)
                        </button>
                      </div>
                    </div>

                    <div className="text-xs font-mono text-[#0F294A] dark:text-[#BFD0DA]">
                      {multiBufferAudit.summary}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {multiLevelProof.levels.map((lvl) => (
                        <div
                          key={lvl.levelId}
                          className="p-3 bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#BFD0DA] dark:border-[#51677B]/50 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span className="font-semibold text-[#14335A] dark:text-[#87B9B2]">
                              {lvl.levelId} · [{lvl.epistemicStatus}]
                            </span>
                            <span className="text-[#28676A] dark:text-[#7DA39D]">
                              {lvl.passed ? 'Verified' : 'Unverified'}
                            </span>
                          </div>
                          <div className="font-semibold text-[#0B203B] dark:text-[#F0F6FA]">{lvl.title}</div>
                          <div className="text-[#35485B] dark:text-[#BFD0DA] leading-snug">{lvl.detail}</div>
                          <div className="font-mono text-[10px] text-[#28676A] dark:text-[#87B9B2] pt-0.5">
                            {lvl.formalWitness}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Axiom Toggles */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {AXIOM_CONTROLS.map((ctrl) => {
                      const active = axioms[ctrl.key];
                      return (
                        <button
                          key={ctrl.key}
                          type="button"
                          onClick={() => toggleAxiom(ctrl.key)}
                          aria-pressed={active}
                          className={`text-left p-4 border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#F0F6FA] dark:bg-[#08182E] border-[#28676A] dark:border-[#48827E]'
                              : 'bg-[#D5E2EA]/60 dark:bg-[#16263A]/80 border-[#1B3F6C] dark:border-[#87B9B2]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-semibold text-[#0B203B] dark:text-[#F0F6FA]">
                              {ctrl.code} · {ctrl.name}
                            </span>
                            <span className={active ? 'text-[#28676A] dark:text-[#87B9B2]' : 'text-[#1B3F6C] dark:text-[#BFD0DA]'}>
                              {active ? 'Affirmed' : 'Suspended'}
                            </span>
                          </div>
                          <div className="mt-1.5 font-mono text-[11px] text-[#14335A] dark:text-[#87B9B2]">
                            {ctrl.formula}
                          </div>
                          <p className="mt-1.5 text-xs text-[#0B203B]/85 dark:text-[#E5EFF5]/85 leading-relaxed">
                            {ctrl.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tradition & Bridge Selectors */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] p-4 space-y-3">
                      <div className="text-xs font-mono text-[#14335A] dark:text-[#87B9B2]">
                        Primary Tradition Under Evaluation
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {TRADITION_OPTIONS.map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setSelectedTradition(opt.key)}
                            className={`text-left px-3 py-2 text-xs border transition-colors cursor-pointer ${
                              selectedTradition === opt.key
                                ? 'bg-[#14335A] text-[#F7FAFC] border-[#0B203B]'
                                : 'bg-[#F7FAFC] dark:bg-[#0B203B] text-[#0B203B] dark:text-[#F0F6FA] border-[#A6BCC8] dark:border-[#51677B]/50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] p-4 space-y-3">
                      <div className="text-xs font-mono text-[#28676A] dark:text-[#87B9B2]">
                        Cross-Tradition Bridge Target
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {TRADITION_OPTIONS.map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setBridgeTarget(opt.key)}
                            className={`text-left px-3 py-2 text-xs border transition-colors cursor-pointer ${
                              bridgeTarget === opt.key
                                ? 'bg-[#28676A] text-[#F7FAFC] border-[#12373A]'
                                : 'bg-[#F7FAFC] dark:bg-[#0B203B] text-[#0B203B] dark:text-[#F0F6FA] border-[#A6BCC8] dark:border-[#51677B]/50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Deductive Proof Output */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div
                      className={`p-5 border ${
                        consistencyAudit.consistentSynthesis
                          ? 'bg-[#E5EFF5]/85 dark:bg-[#12373A]/60 border-[#28676A]/60'
                          : 'bg-[#D5E2EA]/85 dark:bg-[#16263A]/85 border-[#1B3F6C]/70'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#A6BCC8]/70 dark:border-[#51677B]/50">
                        <span className="font-mono text-xs font-semibold text-[#0B203B] dark:text-[#F0F6FA]">
                          {consistencyAudit.paradoxStatus}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#28676A] dark:text-[#87B9B2]">
                          {consistencyAudit.axiomsSatisfiedCount}/3 Conditions
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-mono">
                        <span className="px-2 py-0.5 border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F7FAFC] dark:bg-[#08182E] text-[#14335A] dark:text-[#87B9B2]">
                          Model: <MathText text={consistencyAudit.matchingCountermodel} />
                        </span>
                      </div>

                      {consistencyAudit.triggeredReductios.length > 0 && (
                        <div className="mt-3 space-y-1.5">
                          {consistencyAudit.triggeredReductios.map((r) => (
                            <div
                              key={r.axiom}
                              className="p-2 border border-[#1B3F6C]/35 bg-[#F7FAFC]/90 dark:bg-[#08182E] text-[11px]"
                            >
                              <div className="font-mono font-semibold text-[#1B3F6C] dark:text-[#87B9B2]">
                                {r.axiom} · {r.paradoxName}
                              </div>
                              <div className="font-mono text-[#0B203B] dark:text-[#E5EFF5] mt-0.5">
                                <MathText text={r.reductioFormula} />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <ol className="mt-3 space-y-1.5 pl-4 list-decimal text-xs text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">
                        {consistencyAudit.formalInferenceChain.map((step, i) => (
                          <li key={i}><MathText text={step} /></li>
                        ))}
                      </ol>
                      <p className="mt-3 pt-2 border-t border-[#A6BCC8]/60 dark:border-[#51677B]/50 text-xs font-mono text-[#14335A] dark:text-[#E5EFF5]">
                        <MathText text={consistencyAudit.stratificationNote} />
                      </p>
                      <p className="mt-2 pt-2 border-t border-[#A6BCC8]/60 dark:border-[#51677B]/50 text-xs italic text-[#28676A] dark:text-[#87B9B2]">
                        <MathText text={consistencyAudit.traditionResolution} />
                      </p>
                    </div>

                    <div className="p-5 border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] flex flex-col justify-between">
                      <div>
                        <div className="font-mono text-xs font-semibold text-[#14335A] dark:text-[#87B9B2] pb-2 border-b border-[#A6BCC8]/70 dark:border-[#51677B]/50">
                          Cross-Tradition Deductive Entailment
                        </div>
                        <p className="mt-3 text-xs font-semibold text-[#0B203B] dark:text-[#F0F6FA]">
                          Shared Problem: <MathText text={traditionBridge.sharedProblem} />
                        </p>
                        <div className="mt-2.5 p-2.5 bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#BFD0DA] dark:border-[#51677B]/50 font-mono text-[11px] text-[#14335A] dark:text-[#87B9B2]">
                          <MathText text={traditionBridge.deductiveBridge} />
                        </div>
                        <p className="mt-3 text-xs text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">
                          {traditionBridge.unifiedThesis}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {workbenchTab === 'allen' && (
                <div className="mt-5 space-y-5">
                  <p className="text-sm font-['Source_Serif_4',Georgia,serif] text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed max-w-[72ch]">
                    Interactive numerical model of Allen’s interval temporal relations (§§4, 11): inspect how <code>Overlaps(I_ret, I_now)</code> and <code>Meets(I_now, I_prot)</code> track cortical TBW (~100–300 ms) vs. the ~2–3 s Varela–Pöppel window and collapse into <code>[t, t]</code> freeze when <code>|I_now| = 0</code>.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setRetentionOverlapMs(120);
                        setImpressionNowMs(320);
                        setProtentionSpanMs(530);
                      }}
                      className="px-3 py-1.5 text-xs font-mono border border-[#14335A] bg-[#F0F6FA] dark:bg-[#08182E] text-[#14335A] dark:text-[#87B9B2] cursor-pointer"
                    >
                      Canonical Varela Window (120 / 320 / 530 ms)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRetentionOverlapMs(0);
                        setImpressionNowMs(0);
                        setProtentionSpanMs(0);
                      }}
                      className="px-3 py-1.5 text-xs font-mono border border-[#1B3F6C] bg-[#D5E2EA] dark:bg-[#16263A] text-[#1B3F6C] dark:text-[#BFD0DA] cursor-pointer"
                    >
                      Zero-Width Slice [t, t] (0 / 0 / 0 ms)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRetentionOverlapMs(20);
                        setImpressionNowMs(25);
                        setProtentionSpanMs(20);
                      }}
                      className="px-3 py-1.5 text-xs font-mono border border-[#A6BCC8] bg-[#F0F6FA] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5] cursor-pointer"
                    >
                      Sub-Threshold Micro-Switch (20 / 25 / 20 ms)
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="p-4 border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] text-xs space-y-2">
                      <div className="flex justify-between font-mono">
                        <span>Retention Overlap</span>
                        <span className="text-[#14335A] dark:text-[#87B9B2] tabular-nums">{retentionOverlapMs} ms</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={1000}
                        step={10}
                        value={retentionOverlapMs}
                        onChange={(e) => setRetentionOverlapMs(Number(e.target.value))}
                        className="w-full accent-[#14335A]"
                      />
                    </label>

                    <label className="p-4 border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] text-xs space-y-2">
                      <div className="flex justify-between font-mono">
                        <span>Impression |I_now|</span>
                        <span className="text-[#28676A] dark:text-[#87B9B2] tabular-nums">{impressionNowMs} ms</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={1500}
                        step={10}
                        value={impressionNowMs}
                        onChange={(e) => setImpressionNowMs(Number(e.target.value))}
                        className="w-full accent-[#28676A]"
                      />
                    </label>

                    <label className="p-4 border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] text-xs space-y-2">
                      <div className="flex justify-between font-mono">
                        <span>Protention Horizon</span>
                        <span className="text-[#35485B] dark:text-[#7DA39D] tabular-nums">{protentionSpanMs} ms</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={1500}
                        step={10}
                        value={protentionSpanMs}
                        onChange={(e) => setProtentionSpanMs(Number(e.target.value))}
                        className="w-full accent-[#35485B]"
                      />
                    </label>
                  </div>

                  <div
                    className={`p-5 border ${
                      allenEvaluation.isCoherentTemporalObservation
                        ? 'bg-[#E5EFF5]/85 dark:bg-[#12373A]/60 border-[#28676A]/60'
                        : 'bg-[#D5E2EA]/85 dark:bg-[#16263A]/85 border-[#1B3F6C]/70'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#A6BCC8]/70 dark:border-[#51677B]/50">
                      <span className="font-mono text-xs font-semibold text-[#0B203B] dark:text-[#F0F6FA]">
                        {allenEvaluation.bandClassification}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#28676A] dark:text-[#87B9B2]">
                        Total Horizon: {allenEvaluation.totalHorizonMs.toFixed(0)} ms
                      </span>
                    </div>
                    <div className="mt-3 p-2.5 bg-[#F7FAFC] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 font-mono text-xs text-[#14335A] dark:text-[#87B9B2]">
                      {allenEvaluation.intervalNotation}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs">
                      <span className={allenEvaluation.overlapsHolds ? 'text-[#28676A] dark:text-[#87B9B2]' : 'text-[#1B3F6C] dark:text-[#BFD0DA]'}>
                        Overlaps(I_ret, I_now): {String(allenEvaluation.overlapsHolds)} ({allenEvaluation.overlapMs} ms)
                      </span>
                      <span className={allenEvaluation.meetsHolds ? 'text-[#28676A] dark:text-[#87B9B2]' : 'text-[#1B3F6C] dark:text-[#BFD0DA]'}>
                        Meets(I_now, I_prot): {String(allenEvaluation.meetsHolds)}
                      </span>
                    </div>
                    <p className="mt-3 text-xs text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">
                      {allenEvaluation.diagnosis}
                    </p>
                  </div>
                </div>
              )}

              {workbenchTab === 'functors' && (
                <div className="mt-5 space-y-5">
                  <p className="text-sm font-['Source_Serif_4',Georgia,serif] text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed max-w-[72ch]">
                    Inspect the structural-labelling functors (§12 &amp; App. A) mapping Phenomenology (<code>Phen</code>), Quantum Foundations (<code>Quant</code>), and Systems Biology &amp; Enaction (<code>Sys</code>) onto the invariant signature <code>Σ_Obs</code> (faithful on invariant morphisms, non-full).
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {(['Phen', 'Quant', 'Sys'] as const).map((src) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setSitSource(src)}
                        className={`px-4 py-2 text-xs font-mono border cursor-pointer transition-colors ${
                          sitSource === src
                            ? 'bg-[#28676A] text-[#F7FAFC] border-[#12373A]'
                            : 'bg-[#F0F6FA] dark:bg-[#08182E] text-[#0B203B] dark:text-[#F0F6FA] border-[#A6BCC8] dark:border-[#51677B]/50'
                        }`}
                      >
                        {src === 'Phen' && 'F_Phen : Phen → Σ_Obs (§§4–7)'}
                        {src === 'Quant' && 'F_Quant : Quant → Σ_Obs (§§8–10)'}
                        {src === 'Sys' && 'F_Sys : Sys → Σ_Obs (§§11–12)'}
                      </button>
                    ))}
                  </div>

                  <div className="border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#F0F6FA] dark:bg-[#08182E] p-5 space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                      <span className="font-mono text-sm font-semibold text-[#14335A] dark:text-[#87B9B2]">
                        {sitFunctorAudit.functorName}
                      </span>
                      <span className="font-mono text-xs text-[#28676A] dark:text-[#7DA39D]">
                        Target: {sitFunctorAudit.targetSignature}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#BFD0DA] dark:border-[#51677B]/50">
                        <div className="font-mono text-[#14335A] dark:text-[#87B9B2]">Objects Ob({sitFunctorAudit.sourceCategory})</div>
                        <div className="mt-1 font-mono text-[11px] text-[#0B203B] dark:text-[#F0F6FA]">{sitFunctorAudit.objectsDefinition}</div>
                      </div>
                      <div className="p-3 bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#BFD0DA] dark:border-[#51677B]/50">
                        <div className="font-mono text-[#14335A] dark:text-[#87B9B2]">Morphisms Hom({sitFunctorAudit.sourceCategory})</div>
                        <div className="mt-1 text-[#0B203B] dark:text-[#F0F6FA]">{sitFunctorAudit.morphismsDefinition}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      {sitFunctorAudit.axiomMappings.map((am) => (
                        <div key={am.axiom} className="p-2.5 bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/50">
                          <span className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">{am.axiom}: </span>
                          <span className="text-[#0B203B] dark:text-[#E5EFF5]">{am.imageText}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="font-mono text-[#28676A] dark:text-[#7DA39D]">Functor Coherence Laws:</div>
                      {sitFunctorAudit.functorLaws.map((law, idx) => (
                        <div key={idx} className="font-mono text-[11px] text-[#0B203B] dark:text-[#E5EFF5]">
                          • {law}
                        </div>
                      ))}
                    </div>
                    <p className="pt-2 border-t border-[#BFD0DA] dark:border-[#51677B]/50 text-xs italic text-[#28676A] dark:text-[#87B9B2]">
                      Boundary Anomalies: {sitFunctorAudit.anomalousBoundaryNotes}
                    </p>
                  </div>
                </div>
              )}

              {workbenchTab === 'nogo51' && (
                <div className="mt-5 space-y-5">
                  <p className="text-sm font-['Source_Serif_4',Georgia,serif] text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed max-w-[72ch]">
                    Interactive witness evaluator for <strong>Binary (d=2) Helstrom–Englert Which-Way Trade-Off across Cut B_o (§10 / App. A)</strong>: inspect how optimal Helstrom readout probability <code>P_succ = ½(1 + D)</code> determines distinguishability <code>D = 2P_succ − 1</code> and caps two-path visibility at <code>V_coh ≤ √(1 − D²) = 2√(P_succ(1 − P_succ))</code>.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setNogoFidelity(0.85);
                        setNogoVisibility(0.714);
                      }}
                      className="px-3 py-1.5 text-xs font-mono border border-[#1B3F6C] bg-[#E5EFF5] dark:bg-[#08182E] text-[#14335A] dark:text-[#87B9B2] cursor-pointer"
                    >
                      Binary (d=2) Witness (P_succ = 0.85 ⇒ D = 0.70, V_max = 0.714)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNogoFidelity(1.0);
                        setNogoVisibility(0.0);
                      }}
                      className="px-3 py-1.5 text-xs font-mono border border-[#28676A] bg-[#D7ECE9]/60 dark:bg-[#13383B]/60 text-[#28676A] dark:text-[#87B9B2] cursor-pointer"
                    >
                      Orthogonal Pointer Readout (P_succ = 1.00, V = 0.000)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNogoFidelity(0.5);
                        setNogoVisibility(1.0);
                      }}
                      className="px-3 py-1.5 text-xs font-mono border border-[#51677B] bg-[#E5EFF5] dark:bg-[#08182E] text-[#35485B] dark:text-[#BFD0DA] cursor-pointer"
                    >
                      Coherent Pass-Through (P_succ = 0.50 ⇒ D = 0.00, V_max = 1.000)
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="p-4 border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#E5EFF5]/60 dark:bg-[#08182E] text-xs space-y-2">
                      <div className="flex justify-between font-mono">
                        <span>Helstrom Readout Match Probability P_succ</span>
                        <span className="text-[#14335A] dark:text-[#87B9B2] tabular-nums">{nogoFidelity.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min={0.5}
                        max={1.0}
                        step={0.01}
                        value={nogoFidelity}
                        onChange={(e) => setNogoFidelity(Number(e.target.value))}
                        className="w-full accent-[#14335A]"
                      />
                    </label>
                    <label className="p-4 border border-[#A6BCC8] dark:border-[#51677B]/50 bg-[#E5EFF5]/60 dark:bg-[#08182E] text-xs space-y-2">
                      <div className="flex justify-between font-mono">
                        <span>Cross-Cut Coherence Visibility V_coh</span>
                        <span className="text-[#28676A] dark:text-[#87B9B2] tabular-nums">{nogoVisibility.toFixed(3)}</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        value={nogoVisibility}
                        onChange={(e) => setNogoVisibility(Number(e.target.value))}
                        className="w-full accent-[#28676A]"
                      />
                    </label>
                  </div>

                  <div className="p-5 border border-[#51677B] bg-[#E5EFF5]/70 dark:bg-[#08182E] space-y-3 text-xs">
                    <div className="flex flex-wrap justify-between gap-2 pb-2 border-b border-[#BFD0DA] dark:border-[#51677B]/50 font-mono">
                      <span className="font-semibold text-[#14335A] dark:text-[#F0F6FA]">
                        Distinguishability D = 2P_succ − 1 = {nogo51Audit.statisticalLowerBound.toFixed(3)}
                      </span>
                      <span className="text-[#28676A] dark:text-[#87B9B2]">
                        Englert Visibility Cap V_max = {nogo51Audit.englertVisibilityCap.toFixed(3)} · D² + V² = {nogo51Audit.dualitySum.toFixed(3)}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-3 font-mono text-[11px]">
                      <span className="px-2 py-0.5 border border-[#A6BCC8] dark:border-[#51677B]/50">
                        Non-Zero Which-Way Signal (P_succ &gt; 0.50): {String(nogo51Audit.statisticalClauseTriggered)}
                      </span>
                      <span className="px-2 py-0.5 border border-[#A6BCC8] dark:border-[#51677B]/50">
                        Trace Distance ½‖ρ₀ − ρ₁‖₁: {nogo51Audit.twoQubitTraceDistance.toFixed(3)}
                      </span>
                      <span className="px-2 py-0.5 border border-[#A6BCC8] dark:border-[#51677B]/50">
                        Duality Bound D² + V² ≤ 1 Satisfied: {String(nogo51Audit.dualitySum <= 1.0001)}
                      </span>
                    </div>
                    <p className="text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">{nogo51Audit.verdict}</p>
                  </div>
                </div>
              )}
            </section>

            {/* Active Paper Chapters */}
            {activeChapters.map((ch) => {
              const sortedIllustrations = [...activePaperFigs]
                .filter((f) => f.anchorChapter === ch.number)
                .sort((a, b) => parseIllustrationNum(a.figureNumber) - parseIllustrationNum(b.figureNumber));

              return (
                <section
                  key={ch.id}
                  id={ch.id}
                  className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10"
                >
                  <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#0B203B] dark:text-[#F0F6FA] text-balance leading-tight">
                    {activePaperId === 'paper-1' ? `Section ${ch.number} · ${ch.title}` : `Chapter ${ch.number} · ${ch.title}`}
                  </h2>

                  <p className="mt-4 font-['Source_Serif_4',Georgia,serif] italic text-sm sm:text-base text-[#28676A] dark:text-[#87B9B2]">
                    {ch.epigraph}
                  </p>

                  {/* Drop-Cap Chapter Opening Prose */}
                  {ch.chapterIntro.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-[#BFD0DA] dark:border-[#51677B]/50 space-y-4 font-['Source_Serif_4',Georgia,serif] text-base sm:text-[17px] leading-[1.78] text-[#0B203B] dark:text-[#E5EFF5] max-w-[70ch]">
                      {ch.chapterIntro.map((para, idx) => (
                        <RichProseParagraph key={idx} text={para} dropCap={idx === 0} />
                      ))}
                    </div>
                  )}

                  {/* Sections */}
                  <div className="mt-8 space-y-10">
                    {ch.subsections.map((sub) => (
                      <div
                        key={sub.number}
                        id={`sub-${sub.number.replace(/[^a-z0-9]/gi, '-')}`}
                        className="pt-6 border-t border-[#BFD0DA] dark:border-[#51677B]/50"
                      >
                        <h3 className="font-['Playfair_Display'] font-normal text-xl sm:text-2xl text-[#0F294A] dark:text-[#F0F6FA] mb-1.5">
                          §{sub.number} · <MathText text={sub.title} />
                        </h3>
                        {sub.epistemicFocus && (
                          <p className="mb-4 text-xs font-mono text-[#28676A] dark:text-[#87B9B2] leading-relaxed">
                            <span className="font-semibold">Focus:</span> <MathText text={sub.epistemicFocus} />
                          </p>
                        )}

                        <div className="space-y-4 font-['Source_Serif_4',Georgia,serif] text-base sm:text-[17px] leading-[1.78] text-[#0B203B] dark:text-[#E5EFF5] max-w-[70ch]">
                          {sub.paragraphs.map((para, pIdx) => (
                            <RichProseParagraph key={pIdx} text={para} />
                          ))}
                        </div>

                        {sub.equation && <LogicalSchemaCard eq={sub.equation} />}

                        {sub.theoremBox && (
                          <div
                            id={`thm-${sub.theoremBox.number.replace(/[^a-z0-9]/gi, '-')}`}
                            className="my-8 border border-[#1B3F6C]/50 dark:border-[#87B9B2]/50 bg-[#E5EFF5]/65 dark:bg-[#16263A]/60 p-5 sm:p-6"
                          >
                            <div className="pb-2.5 mb-3 border-b border-[#A6BCC8]/70 flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-mono text-xs font-semibold text-[#14335A] dark:text-[#E5EFF5] tabular-nums">
                                {sub.theoremBox.kind} {sub.theoremBox.number} · <MathText text={sub.theoremBox.title} />
                              </span>
                            </div>
                            <p className="font-['Source_Serif_4',Georgia,serif] text-sm sm:text-base leading-relaxed text-[#0B203B] dark:text-[#F0F6FA]">
                              {renderInlineProseTokens(sub.theoremBox.statement)}
                            </p>
                            <ol className="mt-4 space-y-1.5 pl-5 list-decimal text-xs sm:text-sm text-[#08182E] dark:text-[#E5EFF5]">
                              {sub.theoremBox.proofSteps.map((st, sIdx) => (
                                <li key={sIdx}>{renderInlineProseTokens(st)}</li>
                              ))}
                            </ol>
                            <div className="mt-3 pt-2.5 border-t border-[#A6BCC8]/60 font-mono text-[11px] text-[#28676A] dark:text-[#87B9B2]">
                              <MathText text={sub.theoremBox.sourceNote} />
                            </div>
                          </div>
                        )}

                        {'workedExample' in sub && sub.workedExample && (
                          <div className="my-8 border border-[#28676A]/50 dark:border-[#48827E]/50 bg-[#F0F6FA] dark:bg-[#08182E]/70 p-5 sm:p-6">
                            <div className="pb-2.5 mb-3 border-b border-[#A6BCC8]/70 font-mono text-xs font-semibold text-[#14335A] dark:text-[#87B9B2]">
                              {sub.workedExample.title}
                            </div>
                            <p className="font-['Source_Serif_4',Georgia,serif] italic text-sm text-[#0F294A] dark:text-[#87B9B2]">
                              {renderInlineProseTokens(sub.workedExample.setup)}
                            </p>
                            <ol className="mt-3 space-y-1.5 pl-5 list-decimal text-xs sm:text-sm text-[#0B203B] dark:text-[#E5EFF5]">
                              {sub.workedExample.steps.map((st, idx) => (
                                <li key={idx}>{renderInlineProseTokens(st)}</li>
                              ))}
                            </ol>
                            <LogicalSchemaCard eq={sub.workedExample.resultEquation} />
                            <p className="text-sm font-['Source_Serif_4',Georgia,serif] italic text-[#28676A] dark:text-[#7DA39D]">
                              Conclusion: {renderInlineProseTokens(sub.workedExample.takeaway)}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Comparative Tables (Sequential per active paper: Paper I Tables 1–15, Paper II Tables 1–7, Paper III Tables 1–4) */}
                  {activePaperId === 'paper-1' && ch.number === 1 && (
                    <div id="table-a0" className="mt-10 overflow-x-auto">
                      <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                        Table 1 · Three Tier-(ii) Conditions A1–A3, Status &amp; Operational Criteria (§3, §11)
                      </h4>
                      <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                        <thead className="bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#F0F6FA]">
                          <tr>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Condition</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Canonical S4H-TI Formula</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Logical, Constitutive &amp; Empirical Status</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Reductio on Denial</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Operational Criterion</th>
                          </tr>
                        </thead>
                        <tbody>
                          {SYNTHESE_AXIOM_TABLE.map((ax) => (
                            <tr key={ax.code} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                              <td className="p-2.5 font-semibold text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">
                                {ax.code} · {ax.name}
                              </td>
                              <td className="p-2.5 font-mono text-[11px] text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">
                                <MathText text={ax.canonicalFormula} />
                              </td>
                              <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">
                                <div><strong className="text-[#14335A] dark:text-[#F0F6FA]">Logical:</strong> <MathText text={ax.logicalStatus} /></div>
                                <div className="mt-1.5 pt-1.5 border-t border-[#BFD0DA]/70 dark:border-[#51677B]/40 text-[11px] text-[#14335A] dark:text-[#87B9B2]">
                                  <strong>Constitutive:</strong> <MathText text={ax.constitutiveStatus} />
                                </div>
                                <div className="mt-1.5 pt-1.5 border-t border-[#BFD0DA]/70 dark:border-[#51677B]/40 text-[11px] text-[#2E6966] dark:text-[#BFD0DA]">
                                  <strong>Empirical:</strong> <MathText text={ax.empiricalStatus} />
                                </div>
                              </td>
                              <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50 align-top"><MathText text={ax.reductioOnDenial} /></td>
                              <td className="p-2.5 text-[#2E6966] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50 align-top">
                                <div><MathText text={ax.falsificationTrigger} /></div>
                                <div className="mt-1.5 pt-1.5 border-t border-[#BFD0DA]/70 dark:border-[#51677B]/40 text-[11px] text-[#14335A] dark:text-[#BFD0DA]">
                                  <MathText text={ax.operationalFalsifierSpec} />
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activePaperId === 'paper-1' && ch.number === 2 && (
                    <div className="mt-10 space-y-8">
                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Table 2 · Phenomenological Genealogy &amp; Exclusion Boundary Matrix (§§4–6)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#F0F6FA]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Theory (§)</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Core Structural Claim</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Paradox Encountered</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Logical Counterpart</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_2_1_PHENOMENOLOGY.map((r) => (
                              <tr key={r.theory} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50">{r.theory}</td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.coreClaim} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.paradoxEncountered} /></td>
                                <td className="p-2.5 font-mono text-[#28676A] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.bundleCounterpart} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2] mb-2">
                          Table 3 · Post-Structuralist &amp; Saturation Ruptures (§6)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">§</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Thinker</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Rupture Type</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Mechanism</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Axiom Stress</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_3_0_RUPTURE_TYPES.map((r) => (
                              <tr key={r.thinker} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-mono border border-[#A6BCC8] dark:border-[#51677B]/50">{r.section}</td>
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50">{r.thinker}</td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.ruptureType} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.mechanism} /></td>
                                <td className="p-2.5 font-mono text-[#28676A] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.axiomStress} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activePaperId === 'paper-1' && ch.number === 3 && (
                    <div className="mt-10 space-y-10">
                      <div className="overflow-x-auto space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2]">
                            Table 4 · Author-Coded Qualitative Comparison Matrix ({SYNTHESE_32_MATRIX.length} Unmerged Accounts × A1–A3, §8 — Non-Statistical Index)
                          </h4>
                          <span className="font-mono text-[11px] text-[#28676A] dark:text-[#7DA39D] tabular-nums">
                            {matrixSummary.totalPositions} Unmerged Accounts · {matrixSummary.traditionList.length} Tradition Groups
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                          {(
                            [
                              'ALL',
                              'Phenomenology',
                              'Post-Structuralism',
                              'Orthodox Quantum',
                              'Relational Quantum',
                              'Systems & Enaction'
                            ] as const
                          ).map((tr) => (
                            <button
                              key={tr}
                              type="button"
                              onClick={() => setMatrixTraditionFilter(tr)}
                              className={`px-2.5 py-1 border cursor-pointer transition-colors ${
                                matrixTraditionFilter === tr
                                  ? 'bg-[#14335A] text-[#F7FAFC] border-[#0B203B]'
                                  : 'bg-[#F0F6FA] dark:bg-[#08182E] text-[#0B203B] dark:text-[#E5EFF5] border-[#A6BCC8] dark:border-[#51677B]/50'
                              }`}
                            >
                              {tr === 'ALL' ? `All Frameworks (${SYNTHESE_32_MATRIX.length})` : tr}
                            </button>
                          ))}
                        </div>

                        <div className="px-3 py-2 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 text-[11px] text-[#14335A] dark:text-[#87B9B2]">
                          {matrixSummary.qualitativeNote}
                        </div>

                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">§</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Framework</th>
                              <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A1</th>
                              <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A2</th>
                              <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A3</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Author-Coded Interpretive Note</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredMatrixRows.map((r) => {
                              const cellClass = (v: '✓' | '✗' | 'partial') =>
                                v === '✓'
                                  ? 'text-[#28676A] dark:text-[#7DA39D] font-bold'
                                  : v === '✗'
                                  ? 'text-[#1B3F6C] dark:text-[#BFD0DA] font-bold'
                                  : 'text-[#14335A] dark:text-[#87B9B2] italic';
                              return (
                                <tr key={`${r.section}-${r.framework}`} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                  <td className="p-2 font-mono border border-[#A6BCC8] dark:border-[#51677B]/50">{r.section}</td>
                                  <td className="p-2 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50">{r.framework}</td>
                                  <td className={`p-2 text-center font-mono border border-[#A6BCC8] dark:border-[#51677B]/50 ${cellClass(r.a1)}`}>{r.a1}</td>
                                  <td className={`p-2 text-center font-mono border border-[#A6BCC8] dark:border-[#51677B]/50 ${cellClass(r.a2)}`}>{r.a2}</td>
                                  <td className={`p-2 text-center font-mono border border-[#A6BCC8] dark:border-[#51677B]/50 ${cellClass(r.a3)}`}>{r.a3}</td>
                                  <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.statusNote} /></td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Table 5 · Six-Tradition Observer Typology Summary (§§1–12)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#F0F6FA]">
                            <tr>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Tradition</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Key Thinkers</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Observer Seat</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Observation Episteme</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Derived Philosophies</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Axiom Profile</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_1_1_OBSERVER_TAXONOMY.map((r) => (
                              <tr key={r.school} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50">{r.school}</td>
                                <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.keyThinkers} /></td>
                                <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.observerOntology} /></td>
                                <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.observationEpisteme} /></td>
                                <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.derivedPhilosophies} /></td>
                                <td className="p-2 font-mono text-[#28676A] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.axiomProfile} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activePaperId === 'paper-1' && ch.number === 4 && (
                    <div className="mt-10 space-y-8">
                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Table 6 · Conceptual Summary of Physical Measurement Cuts &amp; Models (§10)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Framework</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Observer Seat</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Cut / Decoherence Status</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Axiomatic Mapping</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_4_1_QUANTUM.map((r) => (
                              <tr key={r.theory} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50">{r.theory}</td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.observerSeat} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.cutStatus} /></td>
                                <td className="p-2.5 font-mono text-[#28676A] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.bundleMapping} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Table 7 · Quantum Model-Discrimination Summary: QM/RQM vs. Bohm &amp; Everett (§11)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Proposed Protocol</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Standard QM &amp; RQM</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Bohmian Mechanics</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Everettian Branching</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Discrimination Limit</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_6_2_MODEL_DISCRIMINATION.map((row) => (
                              <tr key={row.crucible} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.crucible} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.standardQmAndRqm} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.bohmianMechanics} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.everettianBranching} /></td>
                                <td className="p-2.5 text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.discriminatingSignal} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activePaperId === 'paper-1' && ch.number === 5 && (
                    <div className="mt-10 space-y-8">
                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Table 8 · Systems Closure, Autopoiesis &amp; Markov Blankets (§12)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Theory</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Core Claim</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Closure Mechanism</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Logical Counterpart</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_5_1_SYSTEMS.map((r) => (
                              <tr key={r.theory} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50">{r.theory}</td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.coreClaim} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.closureMechanism} /></td>
                                <td className="p-2.5 font-mono text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.bundleCounterpart} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Table 9 · Cross-Tradition Structural Invariant Mapping into Σ_Obs (§12)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Invariant Criterion</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Husserl (Phen)</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Rovelli RQM</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Autopoiesis (Sys)</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Tier-(ii) Structure</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_7_1_IDENTITY_SYNTHESIS.map((r) => (
                              <tr key={r.structuralCriterion} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.structuralCriterion} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.husserlPhenom} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.rovelliRqm} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.autopoiesisBio} /></td>
                                <td className="p-2.5 font-mono text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.fiberBundleFormal} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2] mb-2">
                          Table 10 · Audited Three-Condition Separating Models &amp; S4 Frame Checks (M_~A1..M_~A3, §13)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Model</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Semantic Domain &amp; Structure</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">S4 Frame Check</th>
                              <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A1</th>
                              <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A2</th>
                              <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A3</th>
                              <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Independence Witness Proof</th>
                            </tr>
                          </thead>
                          <tbody>
                            {SYNTHESE_INDEPENDENCE_MODELS.map((m) => (
                              <tr key={m.model} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2 font-mono font-semibold text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={m.model} /></td>
                                <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={m.domainAndStructure} /></td>
                                <td className="p-2 font-mono text-[11px] text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50">{m.s4OrderCheck}</td>
                                {([m.a1, m.a2, m.a3] as const).map((val, idx) => (
                                  <td
                                    key={idx}
                                    className={`p-2 text-center font-mono font-bold border border-[#A6BCC8] dark:border-[#51677B]/50 ${
                                      val === 'T' ? 'text-[#28676A] dark:text-[#7DA39D]' : 'text-[#1B3F6C] dark:text-[#BFD0DA]'
                                    }`}
                                  >
                                    {val}
                                  </td>
                                ))}
                                <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={m.diagnosticProof} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activePaperId === 'paper-2' && companion && ch.number === 1 && (
                    <div id="table-a0" className="mt-10 space-y-8">
                      {companion.typedNotation && (
                        <div className="overflow-x-auto">
                          <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                            Table 1 · Typed Non-Duplicated Signature of S4H-TI (§1)
                          </h4>
                          <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                            <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                              <tr>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Symbol</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Sort &amp; Arity</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Semantic Role</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Defined</th>
                              </tr>
                            </thead>
                            <tbody>
                              {companion.typedNotation.map((n) => (
                                <tr key={n.symbol} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                  <td className="p-2.5 font-mono font-semibold text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={n.symbol} /></td>
                                  <td className="p-2.5 font-mono border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={n.sortAndArity} /></td>
                                  <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={n.semanticRole} /></td>
                                  <td className="p-2.5 font-mono text-[#28676A] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50">{n.firstDefined}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      {companion.freeLogicAxioms && (
                        <div className="overflow-x-auto">
                          <h4 className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2] mb-2">
                            Table 2 · Actualist Free-Logic &amp; Hybrid Antisymmetry Rules (§2)
                          </h4>
                          <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                            <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                              <tr>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Rule / Axiom</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Schema or Clause</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Domain Condition</th>
                              </tr>
                            </thead>
                            <tbody>
                              {companion.freeLogicAxioms.map((r) => (
                                <tr key={r.ruleName} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                  <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.ruleName} /></td>
                                  <td className="p-2.5 font-mono text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.schemaOrClause} /></td>
                                  <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.domainCondition} /></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {activePaperId === 'paper-2' && ch.number === 2 && (
                    <div className="mt-10 space-y-8">
                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Table 3 · Structural Resolution Summary Across Theorems 1–3 (§§4–6)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Principle</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Formal Mechanism</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Phenomenological Link</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Obstruction Addressed</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_6_1_RESOLUTION.map((r) => (
                              <tr key={r.formalObject} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.formalObject} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.mathematicalRole} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.phenomenologicalCorrelate} /></td>
                                <td className="p-2.5 font-mono text-[#28676A] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.obstructionResolved} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2] mb-2">
                          Table 4 · Measurement-Cut Taxonomy in Algebraic &amp; Standard Quantum Mechanics (§5)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Scope</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Cut Type</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Formal Seat</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Mathematical Status</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">A3 Role</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_4_0_CUT_TAXONOMY.map((r) => (
                              <tr key={r.cutType} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-mono border border-[#A6BCC8] dark:border-[#51677B]/50">{r.section}</td>
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50">{r.cutType}</td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.formalSeat} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.mathematicalStatus} /></td>
                                <td className="p-2.5 font-mono text-[#28676A] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.a3Mapping} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activePaperId === 'paper-2' && companion?.post2021QuantumTable && ch.number === 3 && (
                    <div className="mt-10 overflow-x-auto">
                      <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                        Table 5 · Extended Wigner’s Friend, Post-2021 RQM &amp; Rival Programmes (§§7–8)
                      </h4>
                      <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                        <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                          <tr>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Programme</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Dropped / Modified</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Status of Cuts &amp; Facts</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Open Cost / Challenge</th>
                          </tr>
                        </thead>
                        <tbody>
                          {companion.post2021QuantumTable.map((r) => (
                            <tr key={r.programme} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                              <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.programme} /></td>
                              <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.droppedOrModified} /></td>
                              <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.statusOfCutsAndFacts} /></td>
                              <td className="p-2.5 text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.openCostOrChallenge} /></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activePaperId === 'paper-2' && ch.number === 4 && (
                    <div className="mt-10 overflow-x-auto">
                      <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                        Table 6 · Functorial Structural-Labelling Audit into Σ_Obs (§§9–10)
                      </h4>
                      <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                        <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                          <tr>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Invariant</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Phen</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Quant (CPU)</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Sys</th>
                            <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Σ_Obs</th>
                          </tr>
                        </thead>
                        <tbody>
                          {TABLE_7_1_IDENTITY_SYNTHESIS.map((r) => (
                            <tr key={r.structuralCriterion} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                              <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.structuralCriterion} /></td>
                              <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.husserlPhenom} /></td>
                              <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.rovelliRqm} /></td>
                              <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.autopoiesisBio} /></td>
                              <td className="p-2.5 font-mono text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.fiberBundleFormal} /></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activePaperId === 'paper-2' && ch.number === 5 && (
                    <div className="mt-10 overflow-x-auto">
                      <h4 className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2] mb-2">
                        Table 7 · Audited Partial-Order Separating Countermodels (M_~A1..M_~A3, §11)
                      </h4>
                      <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                        <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                          <tr>
                            <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Model</th>
                            <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Semantic Domain</th>
                            <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">S4 Check</th>
                            <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A1</th>
                            <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A2</th>
                            <th className="p-2 text-center border border-[#A6BCC8] dark:border-[#51677B]/50">A3</th>
                            <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Proof Summary</th>
                          </tr>
                        </thead>
                        <tbody>
                          {SYNTHESE_INDEPENDENCE_MODELS.map((m) => (
                            <tr key={m.model} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                              <td className="p-2 font-mono font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={m.model} /></td>
                              <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={m.domainAndStructure} /></td>
                              <td className="p-2 font-mono border border-[#A6BCC8] dark:border-[#51677B]/50">{m.s4OrderCheck}</td>
                              <td className="p-2 text-center font-mono border border-[#A6BCC8] dark:border-[#51677B]/50">{m.a1}</td>
                              <td className="p-2 text-center font-mono border border-[#A6BCC8] dark:border-[#51677B]/50">{m.a2}</td>
                              <td className="p-2 text-center font-mono border border-[#A6BCC8] dark:border-[#51677B]/50">{m.a3}</td>
                              <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={m.diagnosticProof} /></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {activePaperId === 'paper-3' && companion && ch.number === 1 && (
                    <div id="table-a0" className="mt-10 space-y-8">
                      {companion.experimentSpecs && (
                        <div className="overflow-x-auto">
                          <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                            Table 1 · Prospective Experiments E1–E4 Specifications (§§1–2)
                          </h4>
                          <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                            <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                              <tr>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Protocol</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Platform</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Observables</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Quantitative Threshold</th>
                                <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Scope &amp; Null Trigger</th>
                              </tr>
                            </thead>
                            <tbody>
                              {companion.experimentSpecs.map((e) => (
                                <tr key={e.id} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                  <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={e.title} /></td>
                                  <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={e.platform} /></td>
                                  <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={e.measuredObservables} /></td>
                                  <td className="p-2.5 font-mono text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={e.quantitativeThreshold} /></td>
                                  <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={`${e.interpretiveScope} / ${e.falsificationOrNull}`} /></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2] mb-2">
                          Table 2 · Quantum Interpretation Comparison Across Proposed E1–E4 (§1)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Protocol</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Standard QM &amp; RQM</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Bohmian Mechanics</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Everettian Branching</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Discrimination</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_6_2_MODEL_DISCRIMINATION.map((row) => (
                              <tr key={row.crucible} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.crucible} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.standardQmAndRqm} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.bohmianMechanics} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.everettianBranching} /></td>
                                <td className="p-2.5 text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.discriminatingSignal} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {activePaperId === 'paper-3' && ch.number === 2 && (
                    <div className="mt-10 space-y-8">
                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Table 3 · Auxiliary Assumptions &amp; Calibration Controls Across E1–E4 (§§3–4)
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Protocol</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Target Axiom</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Isolated Auxiliaries</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Decoupling Guard</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Scope Note</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_8_4_AUXILIARY_ASSUMPTIONS.map((row) => (
                              <tr key={row.crucible} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.crucible} /></td>
                                <td className="p-2.5 font-mono text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.targetAxiom} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.isolatedAuxiliaries} /></td>
                                <td className="p-2.5 text-[#2E6966] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.decouplingGuard} /></td>
                                <td className="p-2.5 text-[#14335A] dark:text-[#BFD0DA] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={row.interdependenceNote} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#28676A] dark:text-[#87B9B2] mb-2">
                          Table 4 · Quantitative Thresholds &amp; Explicit Falsification Triggers
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Protocol</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Target Observable</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Theoretical Prediction</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Refutation / Null Trigger</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_8_1_TESTABLE_CORRELATION.map((r) => (
                              <tr key={r.channel} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.channel} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.targetObservable} /></td>
                                <td className="p-2.5 font-mono text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.predictedSignal} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.nullConsequence} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {sortedIllustrations.map((fig) => (
                    <SyntheseFigureCard key={fig.id} fig={fig} />
                  ))}
                </section>
              );
            })}

            {/* Appendices */}
            {activePaperId === 'paper-1' && (
              <section
                id="appendices"
                className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10 space-y-10"
              >
                <div className="pb-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                  <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#0B203B] dark:text-[#F0F6FA]">
                    Supplementary Appendices A–{SYNTHESE_APPENDICES[SYNTHESE_APPENDICES.length - 1]?.letter ?? 'B'}
                  </h2>
                </div>

                {SYNTHESE_APPENDICES.map((app) => (
                  <div key={app.letter} className="pt-4 border-t border-[#BFD0DA] dark:border-[#51677B]/50">
                    <h3 className="font-['Playfair_Display'] font-normal text-xl text-[#0F294A] dark:text-[#F0F6FA]">
                      Appendix {app.letter} · <MathText text={app.title} />
                    </h3>
                    <p className="mt-1 text-sm italic text-[#28676A] dark:text-[#87B9B2]">
                      {renderInlineProseTokens(app.summary)}
                    </p>
                    <div className="mt-4 space-y-3 font-['Source_Serif_4',Georgia,serif] text-sm sm:text-base leading-relaxed text-[#0B203B] dark:text-[#E5EFF5] max-w-[70ch]">
                      {app.paragraphs.map((p, i) => (
                        <RichProseParagraph key={i} text={p} />
                      ))}
                    </div>

                    {app.equations.map((eq) => (
                      <LogicalSchemaCard key={eq.label} eq={eq} />
                    ))}

                    {app.theoremBoxes?.map((tb) => (
                      <div
                        key={tb.number}
                        id={`thm-${tb.number.replace(/[^a-z0-9]/gi, '-')}`}
                        className="my-6 border border-[#1B3F6C]/50 dark:border-[#87B9B2]/50 bg-[#E5EFF5]/65 dark:bg-[#16263A]/60 p-5 sm:p-6"
                      >
                        <div className="pb-2.5 mb-3 border-b border-[#A6BCC8]/70 flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#14335A] dark:text-[#E5EFF5] tabular-nums">
                            {tb.kind} {tb.number} · <MathText text={tb.title} />
                          </span>
                        </div>
                        <p className="font-['Source_Serif_4',Georgia,serif] text-sm sm:text-base leading-relaxed text-[#0B203B] dark:text-[#F0F6FA]">
                          {renderInlineProseTokens(tb.statement)}
                        </p>
                        <ol className="mt-4 space-y-1.5 pl-5 list-decimal text-xs sm:text-sm text-[#08182E] dark:text-[#E5EFF5]">
                          {tb.proofSteps.map((st, sIdx) => (
                            <li key={sIdx}>{renderInlineProseTokens(st)}</li>
                          ))}
                        </ol>
                        <div className="mt-3 pt-2.5 border-t border-[#A6BCC8]/60 font-mono text-[11px] text-[#28676A] dark:text-[#87B9B2]">
                          <MathText text={tb.sourceNote} />
                        </div>
                      </div>
                    ))}

                    {app.fitchProofLines && app.fitchProofLines.length > 0 && (
                      <div className="mt-6">
                        <div className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          Theorem 1 Proof Outline: Finite-Capacity &amp; Multi-Buffer Arbiter Lag
                        </div>
                        <pre className="p-4 bg-[#E5EFF5]/80 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/60 font-mono text-[11px] leading-relaxed overflow-x-auto text-[#0B203B] dark:text-[#E5EFF5]">
                          {app.fitchProofLines.join('\n')}
                        </pre>
                      </div>
                    )}

                    {app.reproducibilityLedger && (
                      <div className="mt-6 overflow-x-auto">
                        <h4 className="font-mono text-xs text-[#14335A] dark:text-[#87B9B2] mb-2">
                          {app.letter === 'A'
                            ? 'Table 11 · Formal & Stratification Summary (Appendix A)'
                            : 'Table 12 · Epistemic Status & Verification Scope Registry (Appendix B)'}
                        </h4>
                        <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                          <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                            <tr>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Item</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Rule / Scope</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Basis</th>
                              <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Status</th>
                            </tr>
                          </thead>
                          <tbody className="font-mono tabular-nums">
                            {app.reproducibilityLedger.map((r) => (
                              <tr key={r.checkpoint} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                <td className="p-2.5 font-sans font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.checkpoint} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.formula} /></td>
                                <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.referenceConstants} /></td>
                                <td className="p-2.5 text-[#28676A] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={r.computedOutput} /></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {app.refereeObjections && (
                      <div className="mt-6 space-y-4">
                        {app.refereeObjections.map((obj, idx) => (
                          <div
                            key={idx}
                            className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/60"
                          >
                            <div className="font-semibold text-xs font-mono text-[#14335A] dark:text-[#87B9B2]">
                              <MathText text={obj.objection} />
                            </div>
                            <p className="mt-2 text-sm text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">
                              <MathText text={obj.reply} />
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {app.letter === 'B' && (
                      <div id="glossary" className="mt-8 pt-6 border-t border-[#BFD0DA] dark:border-[#51677B]/50 space-y-8">
                        <div>
                          <h4 className="font-['Playfair_Display'] font-normal text-lg text-[#0F294A] dark:text-[#F0F6FA] mb-3">
                            Table 13 · Standardized Notation Index
                          </h4>
                          <div className="overflow-x-auto">
                            <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                              <thead className="bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#F0F6FA]">
                                <tr>
                                  <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Symbol</th>
                                  <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Formal Meaning</th>
                                  <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">First Defined</th>
                                </tr>
                              </thead>
                              <tbody>
                                {SYNTHESE_NOTATION_TABLE.map((n) => (
                                  <tr key={n.symbol} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                    <td className="p-2 font-mono font-semibold text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={n.symbol} /></td>
                                    <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={n.role} /></td>
                                    <td className="p-2 font-mono text-[#28676A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50">{n.firstDefined}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-['Playfair_Display'] font-normal text-lg text-[#0F294A] dark:text-[#F0F6FA] mb-3">
                            Table 14 · Observer Typology &amp; Domain Sorts
                          </h4>
                          <div className="overflow-x-auto">
                            <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                              <thead className="bg-[#E5EFF5] dark:bg-[#08182E] text-[#0B203B] dark:text-[#F0F6FA]">
                                <tr>
                                  <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Sort Symbol</th>
                                  <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Sort Name</th>
                                  <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Domain &amp; Quantification</th>
                                  <th className="p-2 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Axiomatic Role</th>
                                </tr>
                              </thead>
                              <tbody>
                                {SYNTHESE_SORT_SIGNATURE.map((s) => (
                                  <tr key={s.sortSymbol} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                    <td className="p-2 font-mono font-semibold text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={s.sortSymbol} /></td>
                                    <td className="p-2 font-semibold border border-[#A6BCC8] dark:border-[#51677B]/50">{s.sortName}</td>
                                    <td className="p-2 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={s.domainAndQuantification} /></td>
                                    <td className="p-2 text-[#2E6966] dark:text-[#7DA39D] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={s.axiomaticRole} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                            <h4 className="font-['Playfair_Display'] font-normal text-lg text-[#0F294A] dark:text-[#F0F6FA]">
                              Glossary of Concepts &amp; Logical Notation
                            </h4>
                            <div className="relative">
                              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#14335A] dark:text-[#87B9B2]" />
                              <input
                                type="text"
                                value={glossaryFilter}
                                onChange={(e) => setGlossaryFilter(e.target.value)}
                                placeholder="Filter glossary terms..."
                                className="pl-8 pr-3 py-1.5 text-xs bg-[#F0F6FA] dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/60 text-[#0B203B] dark:text-[#F0F6FA] focus:outline-none focus:border-[#14335A]"
                              />
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            {filteredGlossary.map((g) => (
                              <div
                                key={g.term}
                                className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50"
                              >
                                <div className="font-['Playfair_Display'] text-base text-[#14335A] dark:text-[#87B9B2]">
                                  {g.term}
                                  {g.acronym ? ` (${g.acronym})` : ''}
                                </div>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#0B203B] dark:text-[#E5EFF5]">
                                  <MathText text={g.definition} />
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-['Playfair_Display'] font-normal text-lg text-[#0F294A] dark:text-[#F0F6FA] mb-3">
                            Table 15 · Core Philosophical &amp; Structural Symbols
                          </h4>
                          <div className="overflow-x-auto">
                            <table className="w-full text-xs border-collapse border border-[#A6BCC8] dark:border-[#51677B]/60">
                              <thead className="bg-[#E5EFF5] dark:bg-[#08182E]">
                                <tr>
                                  <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Symbol</th>
                                  <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Concept</th>
                                  <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Domain</th>
                                  <th className="p-2.5 text-left border border-[#A6BCC8] dark:border-[#51677B]/50">Logical Definition</th>
                                </tr>
                              </thead>
                              <tbody>
                                {SYNTHESE_SYMBOL_GLOSSARY.map((s) => (
                                  <tr key={s.symbol} className="odd:bg-[#F7FAFC] even:bg-[#E5EFF5]/60 dark:odd:bg-[#0B203B] dark:even:bg-[#08182E]">
                                    <td className="p-2.5 font-mono font-semibold text-[#14335A] dark:text-[#87B9B2] border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={s.symbol} /></td>
                                    <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50">{s.name}</td>
                                    <td className="p-2.5 font-mono border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={s.domain} /></td>
                                    <td className="p-2.5 border border-[#A6BCC8] dark:border-[#51677B]/50"><MathText text={s.definition} /></td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </section>
            )}

            {activePaperId === 'paper-2' && companion?.fitchProofLines && companion.fitchProofLines.length > 0 && (
              <section
                id="appendices"
                className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10 space-y-6"
              >
                <div className="pb-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                  <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#0B203B] dark:text-[#F0F6FA]">
                    Appendix A · Fitch-Style Natural-Deduction Proof Tree &amp; Soundness Outline
                  </h2>
                </div>
                <pre className="p-4 bg-[#E5EFF5]/80 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/60 font-mono text-[11px] leading-relaxed overflow-x-auto text-[#0B203B] dark:text-[#E5EFF5]">
                  {companion.fitchProofLines.join('\n')}
                </pre>
              </section>
            )}

            {/* Declarations */}
            <section
              id="declarations"
              className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10 space-y-4"
            >
              <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#0B203B] dark:text-[#F0F6FA] pb-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                Declarations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                <div className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 space-y-1 md:col-span-2">
                  <div className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">Verification &amp; Reproducibility</div>
                  <p className="text-[#0B203B] dark:text-[#E5EFF5]">{SYNTHESE_DECLARATIONS.verificationAndReproducibility}</p>
                </div>
                <div className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 space-y-1">
                  <div className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">Funding</div>
                  <p className="text-[#0B203B] dark:text-[#E5EFF5]">{SYNTHESE_DECLARATIONS.funding}</p>
                </div>
                <div className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 space-y-1">
                  <div className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">Competing Interests</div>
                  <p className="text-[#0B203B] dark:text-[#E5EFF5]">{SYNTHESE_DECLARATIONS.competingInterests}</p>
                </div>
                <div className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 space-y-1">
                  <div className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">Ethics Approval</div>
                  <p className="text-[#0B203B] dark:text-[#E5EFF5]">{SYNTHESE_DECLARATIONS.ethicsApproval}</p>
                </div>
                <div className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 space-y-1">
                  <div className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">Data &amp; Code Availability</div>
                  <p className="text-[#0B203B] dark:text-[#E5EFF5]">{SYNTHESE_DECLARATIONS.dataAndCodeAvailability}</p>
                </div>
                <div className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 space-y-1 md:col-span-2">
                  <div className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">Software &amp; AI Assistance Disclosure</div>
                  <p className="text-[#0B203B] dark:text-[#E5EFF5]">{SYNTHESE_DECLARATIONS.llmAssistance}</p>
                </div>
                <div className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 space-y-1 md:col-span-2">
                  <div className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">Author Contributions (CRediT)</div>
                  <p className="text-[#0B203B] dark:text-[#E5EFF5]">{SYNTHESE_DECLARATIONS.authorContributions}</p>
                </div>
                <div className="p-4 bg-[#F0F6FA] dark:bg-[#08182E] border border-[#BFD0DA] dark:border-[#51677B]/50 space-y-1 md:col-span-2">
                  <div className="font-mono font-semibold text-[#14335A] dark:text-[#87B9B2]">Acknowledgements</div>
                  <p className="text-[#0B203B] dark:text-[#E5EFF5]">{SYNTHESE_DECLARATIONS.acknowledgements}</p>
                </div>
              </div>
            </section>

            {/* References */}
            <section
              id="references"
              className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-6 sm:p-10"
            >
              <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#0B203B] dark:text-[#F0F6FA] pb-4 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                References ({activeReferences.length} Entries)
              </h2>
              {activePaperId === 'paper-1' ? (
                <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed list-none pl-0">
                  {activeReferences.map((r) => (
                    <li key={r.id} className="pl-6 -indent-6">
                      {r.citation}
                    </li>
                  ))}
                </ul>
              ) : (
                <ol className="mt-6 space-y-2.5 text-xs sm:text-sm text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">
                  {activeReferences.map((r) => (
                    <li key={r.id} className="flex gap-3">
                      <span className="font-mono text-[#28676A] dark:text-[#87B9B2] tabular-nums shrink-0">
                        [{r.id}]
                      </span>
                      <span>{r.citation}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>

          </div>

          {/* Right 30% Sticky Navigation Rail */}
          <aside className="lg:sticky lg:top-24 space-y-6">
            <div className="bg-[#F7FAFC] dark:bg-[#0B203B] border border-[#A6BCC8] dark:border-[#51677B]/60 p-5">
              <div className="text-[11px] font-mono text-[#14335A] dark:text-[#87B9B2] pb-2 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                Contents
              </div>
              <nav className="mt-3 space-y-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => scrollToSection('abstract')}
                  className="block w-full text-left py-1 text-[#0B203B] dark:text-[#E5EFF5] hover:text-[#28676A] cursor-pointer"
                >
                  Abstract
                </button>
                {activePaperId !== 'paper-1' && (
                  <button
                    type="button"
                    onClick={() => scrollToSection('plain-summary')}
                    className="block w-full text-left py-1 text-[#0B203B] dark:text-[#E5EFF5] hover:text-[#28676A] cursor-pointer"
                  >
                    Scope &amp; Architecture
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => scrollToSection('table-a0')}
                  className="block w-full text-left py-1 text-[#0B203B] dark:text-[#E5EFF5] hover:text-[#28676A] cursor-pointer"
                >
                  {activePaperId === 'paper-1' ? 'Table 1 (Conditions A1–A3) · §3' : 'Table 1 · Formal / Protocol Specs'}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('workbench')}
                  className="block w-full text-left py-1 font-medium text-[#28676A] dark:text-[#87B9B2] hover:underline cursor-pointer"
                >
                  Philosophical Logic Evaluator
                </button>
                {activeChapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => scrollToSection(ch.id)}
                    className="block w-full text-left py-1 text-[#14335A] dark:text-[#87B9B2] hover:text-[#28676A] dark:hover:text-[#F0F6FA] truncate cursor-pointer"
                    title={ch.title}
                  >
                    {activePaperId === 'paper-1' ? `Section ${ch.number} · ${ch.title}` : `Chapter ${ch.number} · ${ch.title}`}
                  </button>
                ))}
                {activePaperId !== 'paper-3' && (
                  <button
                    type="button"
                    onClick={() => scrollToSection('appendices')}
                    className="block w-full text-left py-1 text-[#0B203B] dark:text-[#E5EFF5] hover:text-[#28676A] cursor-pointer"
                  >
                    {activePaperId === 'paper-1'
                      ? `Appendices A–${SYNTHESE_APPENDICES[SYNTHESE_APPENDICES.length - 1]?.letter ?? 'B'}`
                      : 'Appendix A · Fitch Proof Outline'}
                  </button>
                )}
                {activePaperId === 'paper-1' && (
                  <button
                    type="button"
                    onClick={() => scrollToSection('glossary')}
                    className="block w-full text-left py-1 text-[#0B203B] dark:text-[#E5EFF5] hover:text-[#28676A] cursor-pointer"
                  >
                    Appendix B · Glossary &amp; Notation
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => scrollToSection('declarations')}
                  className="block w-full text-left py-1 text-[#0B203B] dark:text-[#E5EFF5] hover:text-[#28676A] cursor-pointer"
                >
                  Declarations
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('references')}
                  className="block w-full text-left py-1 text-[#0B203B] dark:text-[#E5EFF5] hover:text-[#28676A] cursor-pointer"
                >
                  References ({activeReferences.length})
                </button>
              </nav>
            </div>

            <div className="bg-[#E5EFF5]/80 dark:bg-[#08182E] border border-[#A6BCC8] dark:border-[#51677B]/60 p-5 space-y-3 text-xs">
              <div className="text-[11px] font-mono text-[#28676A] dark:text-[#87B9B2] pb-2 border-b border-[#BFD0DA] dark:border-[#51677B]/50">
                Three Tier-(ii) Conditions (A1–A3)
              </div>
              <div className="space-y-2 text-[#0B203B] dark:text-[#E5EFF5] leading-relaxed">
                <p>
                  <strong className="text-[#14335A] dark:text-[#87B9B2]">1. Situated Horizon Postulate (A1):</strong>{' '}
                  Explicit Tier-(ii) horizon condition grounded physically in Theorem 1 (NSOE) across single and multi-buffered observers.
                </p>
                <p>
                  <strong className="text-[#1B3F6C] dark:text-[#BFD0DA]">2. Intersubjective Frame Parity (A2):</strong>{' '}
                  Public co-observation across overlapping stations calibrates viewpoints covariantly without privileging any frame (solitary Def. 1 does not require it).
                </p>
                <p>
                  <strong className="text-[#28676A] dark:text-[#7DA39D]">3. Demarcated Dissipative Registration (A3):</strong>{' '}
                  Closed-loop boundary screening (B_o, Reset) plus finite speed-limit duration (&tau;<sub>&perp;</sub> &gt; 0) and cycle-averaged entropy (&langle;&Sigma;<sub>tot</sub>&rangle; &ge; 0), separating active observers from passive fossils and zero-width slices.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
