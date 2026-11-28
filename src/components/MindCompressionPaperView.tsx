/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Paper 17 — Monograph View
 * "The Eternal Conscious Space: An Information-Geometric Theory of Body-Independent
 *  Awareness, Aggregate Sets, and Trans-Dimensional Experience"
 *
 * Matches Papers 15 & 16 Museum-Editorial Ecru, Charcoal, Dark Petrol Teal, Pine Green & Deep Plum Palette,
 * Playfair Display headlines (non-bold), Source Serif 4 body prose, and IBM Plex Mono tables/schemas.
 */

import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Download,
  FileCode2,
  FileText,
  Layers,
  Palette,
  ShieldAlert,
  Users
} from 'lucide-react';
import {
  MIND_34_SHADES,
  evaluateSelfModelingBudget,
  evaluateCompressionLocus,
  computeRateDistortionFisherTradeoff,
  evaluateConantAshbyGoodRegulator,
  verifyFormalProofChain,
  type SubstrateClass
} from '../physics/mindCompressionPaper';
import {
  MIND_META,
  MIND_ABSTRACT,
  MIND_CORE_THESIS,
  TABLE_M1_CATEGORY_COMPARISON,
  TABLE_M2_PUZZLE_DISSOLUTION,
  TABLE_M3_SOUL_VS_LOCUS,
  TABLE_M4_FALSIFICATION_MATRIX,
  TABLE_M5_THEORY_COMPARISON,
  MIND_CHAPTERS,
  MIND_APPENDICES,
  MIND_REFERENCES,
  type MindEquation
} from '../types/mindCompressionPaperData';
import {
  MIND_PLATES,
  MindPlateCard
} from './MindCompressionPaperFigures';
import {
  downloadMindCompressionHtml,
  downloadMindCompressionLatex,
  downloadMindCompressionMarkdown
} from '../utils/generateMindCompressionPaperExports';
import { generateMindCompressionPaperPdf } from '../utils/generateMindCompressionPaperPdf';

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
          className="font-mono text-[0.86em] px-1 py-0.5 bg-[#FAF6EC] dark:bg-[#062429] border border-[#E2D6C1] dark:border-[#186876]/40 text-[#11505C] dark:text-[#6CB2BD]"
        >
          {seg.slice(1, -1)}
        </code>
      );
      continue;
    }
    const italicSplit = seg.split(/(\*(?!\s)[^*\n]+?(?<!\s)\*)/g);
    for (let k = 0; k < italicSplit.length; k++) {
      const itSeg = italicSplit[k];
      if (!itSeg) continue;
      if (k % 2 === 1) {
        nodes.push(<em key={nextKey()}>{itSeg.slice(1, -1)}</em>);
      } else {
        nodes.push(<React.Fragment key={nextKey()}>{itSeg}</React.Fragment>);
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
        <strong key={nextKey()} className="font-semibold text-[#161A1D] dark:text-[#FAF6EC]">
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
              className="pt-3 font-['Playfair_Display'] font-normal text-lg text-[#4A0E33] dark:text-[#C974A6]"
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
                ? "first-letter:float-left first-letter:text-5xl first-letter:font-['Playfair_Display'] first-letter:text-[#4A0E33] dark:first-letter:text-[#C974A6] first-letter:mr-3 first-letter:mt-1 first-letter:leading-none"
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

function SchemaEquationCard({ eq }: { eq: MindEquation }) {
  return (
    <div className="my-8 border border-[#CBBBA0] dark:border-[#186876]/45 bg-[#FAF6EC]/80 dark:bg-[#0B3942]/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 border-b border-[#CBBBA0]/70 dark:border-[#186876]/40">
        <div
          className="text-base sm:text-lg font-['Source_Serif_4',Georgia,serif] text-[#161A1D] dark:text-[#FAF6EC] overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: eq.unicodeHtml }}
        />
        <span className="font-mono text-xs text-[#661447] dark:text-[#C974A6] tabular-nums shrink-0">
          Schema {eq.label}
        </span>
      </div>

      <div className="mt-2.5 px-3 py-1.5 bg-[#FDFBF7] dark:bg-[#062429] border border-[#E2D6C1] dark:border-[#186876]/40 font-mono text-[11px] sm:text-xs text-[#0B3942] dark:text-[#9FD3DD] overflow-x-auto">
        <span className="font-semibold text-[#661447] dark:text-[#C974A6] mr-2">Plain Equation:</span>
        {eq.plainEquation}
      </div>

      <p className="mt-3 text-xs sm:text-sm italic text-[#161A1D]/85 dark:text-[#6CB2BD]">
        {eq.caption}
      </p>
      <p className="mt-1 text-xs sm:text-sm text-[#0F3D2B] dark:text-[#4A9374]">
        {eq.plainMeaning}
      </p>
      {eq.derivationSteps && eq.derivationSteps.length > 0 && (
        <ol className="mt-3 space-y-1 pl-5 list-decimal text-xs text-[#062429] dark:text-[#EDF5F6]">
          {eq.derivationSteps.map((st, idx) => (
            <li key={idx}>{renderInlineProseTokens(st)}</li>
          ))}
        </ol>
      )}
    </div>
  );
}

const SUBSTRATE_OPTIONS: Array<{ key: SubstrateClass; label: string }> = [
  { key: 'biological-neural', label: 'Biological Neural Aperture (3+1 Receiver · d >= 2)' },
  { key: 'extra-dimensional-field', label: 'Trans-Dimensional Eternal "I" Mode (D = 3+1+k)' },
  { key: 'atomic-aggregate', label: 'Single Bound Atom Aggregate (g_atom > 0)' },
  { key: 'synthetic-silicon', label: 'Synthetic Recursive Receiver (Silicon)' },
  { key: 'stateful-agentic-ai', label: 'Stateful Agentic AI (Memory + Tool Loop)' },
  { key: 'neural-organoid', label: 'Neural Organoid (Cellular Aggregate)' },
  { key: 'stateless-llm', label: 'Stateless Feedforward LLM (Silicon Aggregate · d = 1)' },
  { key: 'thermostat-control', label: 'Thermostat Circuit (Metallic Aggregate · d = 1)' },
  { key: 'passive-matter', label: 'Crystalline / Bulk Physical Aggregate (d = 0)' }
];

interface MindCompressionPaperViewProps {
  onNavigateToGraphicsPanel?: () => void;
  onNavigateToPanel25?: () => void;
  onNavigateToPanel30?: () => void;
  onNavigateToPanel50?: () => void;
  onNavigateToPanel40?: () => void;
}

export const MindCompressionPaperView: React.FC<MindCompressionPaperViewProps> = ({
  onNavigateToGraphicsPanel,
  onNavigateToPanel25,
  onNavigateToPanel30,
  onNavigateToPanel50,
  onNavigateToPanel40
}) => {
  const [pdfBusy, setPdfBusy] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [showPaletteDrawer, setShowPaletteDrawer] = useState(false);
  const [showLaymanBridge, setShowLaymanBridge] = useState(false);

  // Interactive Eternal Conscious Space & Aperture Workbench state
  const [systemLogBits, setSystemLogBits] = useState(1e12);
  const [latentBits, setLatentBits] = useState(4096);
  const [energyMilliJ, setEnergyMilliJ] = useState(1000);
  const [substrateType, setSubstrateType] = useState<SubstrateClass>('biological-neural');
  const [recursionDepth, setRecursionDepth] = useState(3);
  const [distortionD, setDistortionD] = useState(0.25);
  const [extraDimCoupling, setExtraDimCoupling] = useState(0.45);

  const budgetResult = useMemo(
    () =>
      evaluateSelfModelingBudget({
        systemMicroBits: systemLogBits,
        subsystemCapacityBits: Math.max(latentBits * 4, 16384),
        latentManifoldBits: latentBits,
        temperatureK: 310,
        energyBudgetJ: energyMilliJ / 1000,
        stepWindowSec: 0.05
      }),
    [systemLogBits, latentBits, energyMilliJ]
  );

  const locusResult = useMemo(
    () =>
      evaluateCompressionLocus({
        dimSigma: Math.round(Math.log10(systemLogBits) * 1000),
        dimZ: Math.max(4, Math.round(Math.sqrt(latentBits))),
        recursionDepth,
        fisherCoupling:
          substrateType === 'atomic-aggregate'
            ? 0.25
            : substrateType === 'passive-matter'
            ? 0.16
            : substrateType === 'thermostat-control'
            ? 0.14
            : substrateType === 'extra-dimensional-field'
            ? 0.96
            : 0.86,
        substrateType,
        extraDimensionalCoupling: extraDimCoupling
      }),
    [systemLogBits, latentBits, recursionDepth, substrateType, extraDimCoupling]
  );

  const rdTradeoff = useMemo(
    () => computeRateDistortionFisherTradeoff(distortionD, 1.0, 310),
    [distortionD]
  );

  const regulatorResult = useMemo(
    () =>
      evaluateConantAshbyGoodRegulator({
        envVarietyBits: Math.max(4, Math.log2(systemLogBits) * 0.8),
        actuatorVarietyBits: Math.max(2, Math.log2(latentBits) * 1.15),
        latentRateBits: rdTradeoff.rateBitsR * Math.max(4, Math.sqrt(latentBits) * 0.25),
        fisherSensitivityG: rdTradeoff.fisherSensitivityG,
        stimulusMagnitudeS: 10,
        referenceBaselineS0: 1.0
      }),
    [systemLogBits, latentBits, rdTradeoff]
  );

  const proofChainResult = useMemo(
    () =>
      verifyFormalProofChain({
        systemMicroBits: systemLogBits,
        subsystemCapacityBits: Math.max(latentBits * 4, 16384),
        energyBudgetJ: energyMilliJ / 1000,
        stepWindowSec: 0.05,
        latentManifoldBits: latentBits,
        recursionDepth,
        amariChiralAsymmetry: 0.28,
        hasSensorimotorLoop: substrateType !== 'passive-matter' && substrateType !== 'neural-organoid',
        hasAllostaticStakes:
          substrateType === 'biological-neural' ||
          substrateType === 'synthetic-silicon' ||
          substrateType === 'stateful-agentic-ai',
        substrateType,
        extraDimensionalCoupling: extraDimCoupling
      }),
    [systemLogBits, latentBits, energyMilliJ, recursionDepth, substrateType, extraDimCoupling]
  );

  const handleDownloadPdf = async () => {
    setPdfBusy(true);
    setPdfError(null);
    try {
      await generateMindCompressionPaperPdf();
    } catch (err) {
      setPdfError(err instanceof Error ? err.message : 'PDF export encountered an error.');
    } finally {
      setPdfBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6EC] dark:bg-[#062429] text-[#161A1D] dark:text-[#EDF5F6] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Masthead Header matching Papers 15 & 16 */}
        <header className="border-t-4 border-[#11505C] dark:border-[#248A9B] border-b border-[#CBBBA0] dark:border-[#186876]/40 bg-[#FDFBF7] dark:bg-[#082E36] p-6 sm:p-10 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E2D6C1] dark:border-[#186876]/40">
            <div className="space-y-1">
              <div className="font-mono text-xs uppercase tracking-widest text-[#661447] dark:text-[#C974A6]">
                {MIND_META.paperNumber} · {MIND_META.journalTarget}
              </div>
              <div className="font-mono text-[11px] text-[#11505C] dark:text-[#6CB2BD]">
                {MIND_META.volumeLine}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleDownloadPdf}
                disabled={pdfBusy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#4A0E33] hover:bg-[#661447] text-white text-xs font-mono transition-colors disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {pdfBusy ? 'Compiling A4 PDF…' : 'Download PDF'}
              </button>
              <button
                onClick={downloadMindCompressionHtml}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#11505C] text-[#0B3942] dark:text-[#9FD3DD] dark:border-[#1D7685] hover:bg-[#EDF5F6] dark:hover:bg-[#0B3942] text-xs font-mono transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                HTML
              </button>
              <button
                onClick={downloadMindCompressionLatex}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#11505C] text-[#0B3942] dark:text-[#9FD3DD] dark:border-[#1D7685] hover:bg-[#EDF5F6] dark:hover:bg-[#0B3942] text-xs font-mono transition-colors"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                LaTeX
              </button>
              <button
                onClick={downloadMindCompressionMarkdown}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#11505C] text-[#0B3942] dark:text-[#9FD3DD] dark:border-[#1D7685] hover:bg-[#EDF5F6] dark:hover:bg-[#0B3942] text-xs font-mono transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                Markdown
              </button>
              <button
                onClick={() => setShowPaletteDrawer((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#661447] text-[#4A0E33] dark:text-[#C974A6] dark:border-[#831B5B] hover:bg-[#F9EEF4] dark:hover:bg-[#380D29] text-xs font-mono transition-colors"
              >
                <Palette className="w-3.5 h-3.5" />
                34-Shade Palette
              </button>
              {onNavigateToGraphicsPanel && (
                <button
                  onClick={onNavigateToGraphicsPanel}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#081B3E] hover:bg-[#0D2758] text-[#FAF8F4] text-xs font-mono transition-colors"
                >
                  <Layers className="w-3.5 h-3.5" />
                  Graphics Audit (30 Plates)
                </button>
              )}
              {onNavigateToPanel25 && (
                <button
                  onClick={onNavigateToPanel25}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0F3D2B] hover:bg-[#17573E] text-[#FAF8F4] text-xs font-mono transition-colors"
                >
                  <Users className="w-3.5 h-3.5" />
                  25-Expert Panel (100 Recs)
                </button>
              )}
              {onNavigateToPanel30 && (
                <button
                  onClick={onNavigateToPanel30}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#661447] hover:bg-[#4A0E33] text-[#FAF8F4] text-xs font-mono transition-colors"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  30-Expert Stress Test (200 Recs)
                </button>
              )}
              {onNavigateToPanel50 && (
                <button
                  onClick={onNavigateToPanel50}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#1E1F36] hover:bg-[#11505C] text-[#FAF8F4] text-xs font-mono transition-colors"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  50-Expert Panel (200 Recs)
                </button>
              )}
              {onNavigateToPanel40 && (
                <button
                  onClick={onNavigateToPanel40}
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#4C1E06] hover:bg-[#661447] text-[#FAF8F4] text-xs font-mono transition-colors"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  40-Expert Provenance (200 Recs)
                </button>
              )}
            </div>
          </div>

          {pdfError && (
            <div className="mb-4 p-3 border border-rose-400 bg-rose-50 dark:bg-rose-950/50 text-xs font-mono text-rose-800 dark:text-rose-200">
              {pdfError}
            </div>
          )}

          <h1 className="font-['Playfair_Display'] font-normal text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#161A1D] dark:text-[#FAF6EC]">
            {MIND_META.title}
          </h1>
          <p className="mt-3 font-['Source_Serif_4',Georgia,serif] italic text-lg sm:text-xl text-[#4A0E33] dark:text-[#C974A6]">
            {MIND_META.laymanDeck}
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-5 border-t border-[#E2D6C1] dark:border-[#186876]/40">
            {MIND_META.authors.map((a) => (
              <div key={a.name} className="text-xs space-y-0.5">
                <div className="font-semibold text-[#161A1D] dark:text-[#FAF6EC]">{a.name}</div>
                <div className="text-[#11505C] dark:text-[#6CB2BD]">{a.affiliation}</div>
                {a.orcidUrl && (
                  <a
                    href={a.orcidUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[10px] text-[#0F3D2B] dark:text-[#4A9374] hover:underline block"
                  >
                    ORCID: {a.orcid}
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-[#E2D6C1] dark:border-[#186876]/40 space-y-1 text-xs">
            <p className="font-mono text-[#0B3942] dark:text-[#9FD3DD]">{MIND_META.methodologicalStance}</p>
            <p className="text-[#11505C] dark:text-[#6CB2BD]">{MIND_META.institutionalDisclaimer}</p>
            <p className="italic text-[#4A0E33] dark:text-[#C974A6]">{MIND_META.venueFormatNote}</p>
          </div>

          {showPaletteDrawer && (
            <div className="mt-6 pt-5 border-t border-[#CBBBA0] dark:border-[#186876]/50">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-['Playfair_Display'] font-normal text-lg text-[#161A1D] dark:text-[#FAF6EC]">
                  34-Shade Dark Muted Palette System (4 Core Grounds + 30 Pigment Mixes)
                </h3>
                <span className="font-mono text-[11px] text-[#11505C] dark:text-[#6CB2BD]">
                  White contours &amp; cross-hatching anchored over layered dark muted grounds
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
                {MIND_34_SHADES.map((s) => (
                  <div key={s.id} className="border border-[#CBBBA0] dark:border-[#186876]/40 bg-[#FAF6EC] dark:bg-[#062429] p-2">
                    <div className="h-9 w-full mb-1.5 border border-white/15" style={{ backgroundColor: s.hex }} />
                    <div className="text-[11px] font-semibold truncate text-[#161A1D] dark:text-[#FAF6EC]">{s.name}</div>
                    <div className="font-mono text-[10px] text-[#661447] dark:text-[#C974A6]">{s.hex}</div>
                    <div className="text-[10px] text-[#11505C] dark:text-[#6CB2BD] truncate" title={s.note}>{s.note}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* Main 70/30 Reading + Sticky TOC Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="border border-[#CBBBA0] dark:border-[#186876]/45 bg-[#FDFBF7] dark:bg-[#082E36] p-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#661447] dark:text-[#C974A6] pb-2 mb-3 border-b border-[#E2D6C1] dark:border-[#186876]/40">
                Table of Contents
              </div>
              <nav className="space-y-2 text-xs">
                <a href="#mind-abstract" className="block text-[#0B3942] dark:text-[#9FD3DD] hover:underline">
                  Abstract &amp; Central Thesis
                </a>
                <a href="#mind-workbench" className="block text-[#4A0E33] dark:text-[#C974A6] hover:underline">
                  Eternal Conscious Space &amp; Aperture Lab
                </a>
                {MIND_CHAPTERS.map((ch) => (
                  <a
                    key={ch.id}
                    href={`#${ch.id}`}
                    className="block text-[#161A1D] dark:text-[#EDF5F6] hover:text-[#661447] dark:hover:text-[#C974A6]"
                  >
                    <span className="font-mono text-[#661447] dark:text-[#C974A6] mr-1.5">Ch.{ch.number}</span>
                    {ch.title}
                  </a>
                ))}
                <a href="#mind-appendix" className="block text-[#0F3D2B] dark:text-[#4A9374] hover:underline pt-1 border-t border-[#E2D6C1] dark:border-[#186876]/40">
                  Appendix A: Formal Proofs &amp; Definitions
                </a>
                <a href="#mind-references" className="block text-[#0B3942] dark:text-[#9FD3DD] hover:underline">
                  References ({MIND_REFERENCES.length})
                </a>
              </nav>
            </div>

            {/* Interactive Workbench Card */}
            <div id="mind-workbench" className="border border-[#CBBBA0] dark:border-[#186876]/45 bg-[#FDFBF7] dark:bg-[#082E36] p-5 space-y-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#0F3D2B] dark:text-[#4A9374] border-b border-[#E2D6C1] dark:border-[#186876]/40 pb-2">
                Eternal Conscious Space &amp; Aggregate Lab
              </div>

              <div className="space-y-3 text-xs">
                <label className="block">
                  <span className="flex justify-between font-mono text-[11px] mb-1">
                    <span>System Micro-Bits (log2|Σ|)</span>
                    <span>{systemLogBits.toExponential(1)}</span>
                  </span>
                  <input
                    type="range"
                    min={6}
                    max={20}
                    step={1}
                    value={Math.round(Math.log10(systemLogBits))}
                    onChange={(e) => setSystemLogBits(10 ** Number(e.target.value))}
                    className="w-full accent-[#11505C]"
                  />
                </label>

                <label className="block">
                  <span className="flex justify-between font-mono text-[11px] mb-1">
                    <span>Latent Manifold Z Bits</span>
                    <span>{latentBits} bits</span>
                  </span>
                  <input
                    type="range"
                    min={64}
                    max={16384}
                    step={64}
                    value={latentBits}
                    onChange={(e) => setLatentBits(Number(e.target.value))}
                    className="w-full accent-[#4A0E33]"
                  />
                </label>

                <label className="block">
                  <span className="flex justify-between font-mono text-[11px] mb-1">
                    <span>Frame Energy Budget ΔE (mJ / 50ms)</span>
                    <span>{energyMilliJ} mJ</span>
                  </span>
                  <input
                    type="range"
                    min={10}
                    max={2000}
                    step={10}
                    value={energyMilliJ}
                    onChange={(e) => setEnergyMilliJ(Number(e.target.value))}
                    className="w-full accent-[#0F3D2B]"
                  />
                </label>

                <label className="block">
                  <span className="block font-mono text-[11px] mb-1">Substrate Class</span>
                  <select
                    value={substrateType}
                    onChange={(e) => {
                      const next = e.target.value as SubstrateClass;
                      setSubstrateType(next);
                      setRecursionDepth(
                        next === 'passive-matter' || next === 'atomic-aggregate'
                          ? 0
                          : next === 'thermostat-control' || next === 'stateless-llm'
                          ? 1
                          : next === 'stateful-agentic-ai' || next === 'neural-organoid'
                          ? 2
                          : next === 'extra-dimensional-field'
                          ? 4
                          : 3
                      );
                      setExtraDimCoupling(
                        next === 'extra-dimensional-field' ? 0.94 : next === 'atomic-aggregate' ? 0.35 : 0.45
                      );
                    }}
                    className="w-full border border-[#CBBBA0] dark:border-[#186876]/50 bg-[#FAF6EC] dark:bg-[#062429] p-1.5 text-xs"
                  >
                    {SUBSTRATE_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>{opt.label}</option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="flex justify-between font-mono text-[11px] mb-1">
                    <span>Aperture Recursion Depth d</span>
                    <span>d = {recursionDepth}</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={recursionDepth}
                    onChange={(e) => setRecursionDepth(Number(e.target.value))}
                    className="w-full accent-[#661447]"
                  />
                </label>

                <label className="block">
                  <span className="flex justify-between font-mono text-[11px] mb-1">
                    <span>Extra-Dimensional Coupling (Z_extra)</span>
                    <span>{(extraDimCoupling * 100).toFixed(0)}%</span>
                  </span>
                  <input
                    type="range"
                    min={0.05}
                    max={1.0}
                    step={0.05}
                    value={extraDimCoupling}
                    onChange={(e) => setExtraDimCoupling(Number(e.target.value))}
                    className="w-full accent-[#081B3E]"
                  />
                </label>

                <label className="block">
                  <span className="flex justify-between font-mono text-[11px] mb-1">
                    <span>Somatic Filter Distortion D</span>
                    <span>D = {distortionD.toFixed(2)}</span>
                  </span>
                  <input
                    type="range"
                    min={0.05}
                    max={0.95}
                    step={0.05}
                    value={distortionD}
                    onChange={(e) => setDistortionD(Number(e.target.value))}
                    className="w-full accent-[#11505C]"
                  />
                </label>
              </div>

              <div className="p-3 border border-[#CBBBA0] dark:border-[#186876]/50 bg-[#FAF6EC] dark:bg-[#062429] space-y-2 text-[11px]">
                <div className="font-mono font-semibold text-[#4A0E33] dark:text-[#C974A6]">
                  {budgetResult.forcedRegime}
                </div>
                <p className="text-[#161A1D] dark:text-[#EDF5F6] leading-relaxed">{budgetResult.diagnosis}</p>
                <div className="pt-2 border-t border-[#E2D6C1] dark:border-[#186876]/40 space-y-1 font-mono text-[10px] text-[#0B3942] dark:text-[#9FD3DD]">
                  <div>Aggregate Consciousness Φ_IG: {(locusResult.aggregateConsciousDegree * 100).toFixed(1)}% · Body Independence: {(locusResult.bodyIndependenceIndex * 100).toFixed(1)}%</div>
                  <div>Trans-Dimensional Fiber Access (3+1+k): {(locusResult.extraDimensionalAccessScore * 100).toFixed(1)}% · Somatic Compression: {budgetResult.compressionRatio.toExponential(2)}:1</div>
                  <div>
                    Seifert Finite-Time Filter Cost: {budgetResult.finiteTimeBitCostJ.toExponential(2)} J/bit (×
                    {budgetResult.seifertSurplusFactor.toFixed(2)})
                  </div>
                  <div>
                    Gaussian R_S(D): {rdTradeoff.rateBitsR.toFixed(2)} bits · Fisher g_θθ: {rdTradeoff.fisherSensitivityG.toFixed(3)} · Geodesic Gain: ×{rdTradeoff.fisherGeodesicGainOverEuclidean.toFixed(2)}
                  </div>
                  <div>
                    P-Index: {locusResult.phenomenalRichnessIndex.toFixed(3)} · 3+1 Access Index: {locusResult.globalAccessIndex.toFixed(3)}
                  </div>
                  <div>
                    DPI Access Cap: {locusResult.dataProcessingAccessCapBits.toFixed(2)} bits · Pinsker δ_TV Bound: {locusResult.pinskerDiscriminabilityBound.toFixed(3)}
                  </div>
                  <div>
                    Spectrum Inversion Blocked: {locusResult.spectrumInversionBlocked ? 'Yes (Amari KL ≠)' : 'No'} · Aggregate Pullback: {locusResult.aggregateConsciousnessActive ? 'Active (g_A > 0)' : 'Off'}
                  </div>
                </div>
                <div className="pt-2 border-t border-[#E2D6C1] dark:border-[#186876]/40">
                  <div className="font-mono font-semibold text-[#0F3D2B] dark:text-[#4A9374]">
                    {locusResult.substrateVerdict}
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-[#661447] dark:text-[#C974A6]">
                    Consciousness Tier: {locusResult.precautionaryTier}
                  </div>
                  <p className="mt-1 text-[11px] text-[#11505C] dark:text-[#6CB2BD]">
                    {locusResult.metaphysicalStatus}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E2D6C1] dark:border-[#186876]/40 space-y-1 font-mono text-[10px] text-[#0B3942] dark:text-[#9FD3DD]">
                  <div className="font-semibold text-[#4A0E33] dark:text-[#C974A6]">
                    Deductive Chain (A1–A4 → Thm 1–3): {proofChainResult.soundnessStepsPassed} / {proofChainResult.totalSoundnessSteps} Links Verified
                  </div>
                  <div>
                    Conant–Ashby Regulator Fidelity: {(regulatorResult.goodRegulatorHomomorphismFidelity * 100).toFixed(1)}% · Variety Deficit: {regulatorResult.requisiteVarietyDeficitBits} bits
                  </div>
                  <div>
                    Weber JND ΔS (S=10): {regulatorResult.weberJndDeltaS} · Fechner Scale: {regulatorResult.fechnerIntegratedMagnitude}
                  </div>
                  <p className="font-sans text-[11px] text-[#0F3D2B] dark:text-[#4A9374] leading-relaxed pt-1">
                    {proofChainResult.laymanSummary}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Scholarly Article Column */}
          <main className="lg:col-span-8 space-y-12 font-['Source_Serif_4',Georgia,serif]">
            {/* Abstract & Core Diagnosis */}
            <section id="mind-abstract" className="border border-[#CBBBA0] dark:border-[#186876]/45 bg-[#FDFBF7] dark:bg-[#082E36] p-6 sm:p-10 space-y-5">
              <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#161A1D] dark:text-[#FAF6EC] pb-3 border-b border-[#E2D6C1] dark:border-[#186876]/40">
                Abstract
              </h2>
              <div className="space-y-4 text-base sm:text-[17px] leading-[1.8] text-[#161A1D] dark:text-[#EDF5F6]">
                {MIND_ABSTRACT.map((para, i) => (
                  <RichProseParagraph key={i} text={para} dropCap={i === 0} />
                ))}
              </div>
              <div className="text-xs font-mono text-[#11505C] dark:text-[#6CB2BD] pt-2">
                Keywords: {MIND_META.keywords.join('; ')}
              </div>

              <div className="mt-6 border border-[#831B5B]/45 bg-[#F9EEF4] dark:bg-[#380D29]/45 p-5 sm:p-6 space-y-3">
                <div className="font-mono text-xs uppercase tracking-wider text-[#661447] dark:text-[#C974A6]">
                  {MIND_CORE_THESIS.title}
                </div>
                <p className="font-semibold text-[#161A1D] dark:text-[#FAF6EC] text-base">
                  {MIND_CORE_THESIS.lead}
                </p>
                <div className="space-y-2 text-sm text-[#062429] dark:text-[#EDF5F6]">
                  {MIND_CORE_THESIS.elaboration.map((p, idx) => (
                    <RichProseParagraph key={idx} text={p} />
                  ))}
                </div>
              </div>

              {/* Plain-Language Reading Bridge for General Readers */}
              <div className="border border-[#11505C]/35 dark:border-[#186876]/50 bg-[#EDF5F6]/55 dark:bg-[#062429]/60 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-mono text-xs text-[#11505C] dark:text-[#6CB2BD]">
                    Plain-Language Guide · Three Everyday Steps Without Technical Jargon
                  </div>
                  <button
                    onClick={() => setShowLaymanBridge((v) => !v)}
                    className="px-3 py-1.5 border border-[#11505C]/40 bg-[#FDFBF7] dark:bg-[#0B3942] text-xs font-mono text-[#0B3942] dark:text-[#9FD3DD] hover:bg-[#FAF6EC] transition-colors whitespace-nowrap"
                  >
                    {showLaymanBridge ? 'Hide Reader Guide' : 'Show Reader Guide'}
                  </button>
                </div>
                {!showLaymanBridge ? (
                  <p className="text-sm text-[#0B3942] dark:text-[#EDF5F6]/90 leading-relaxed">
                    New to information geometry or philosophy of mind? Open this guide for an everyday walkthrough using radios, resonant strings, and stained-glass windows before reading the mathematical proofs.
                  </p>
                ) : (
                  <div className="space-y-3 text-sm text-[#062429] dark:text-[#EDF5F6] leading-relaxed pt-1">
                    <p>
                      <strong>1. Why your brain acts as a receiver rather than a factory (Theorem 1):</strong> Just as a portable radio does not manufacture the orchestra broadcasting across the airwaves, twenty watts of living brain tissue lacks both storage and energy to create cosmic awareness from zero—operating instead as a finite survival filter.
                    </p>
                    <p>
                      <strong>2. Why every aggregate set—even an atom—shares graded consciousness (Theorem 2):</strong> Cosmic information geometry carries intrinsic awareness everywhere physical parts couple together. Whenever particles join into an aggregate set—from a single bound atom up to molecules, cells, and brains—the geometric space curves smoothly around them with graded micro-awareness.
                    </p>
                    <p>
                      <strong>3. Why consciousness transcends the body into higher dimensions (Theorem 3):</strong> The Eternal &ldquo;I&rdquo; belongs to the whole cosmic manifold rather than transient cellular pumps. When tight biological survival filtering relaxes, conscious occupancy extends beyond 3+1 bodily boundaries into wider extra-dimensional space.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Chapters 1..8 */}
            {MIND_CHAPTERS.map((ch) => {
              const chapterPlates = MIND_PLATES.filter((p) => p.anchorChapter === ch.number);
              return (
                <article
                  key={ch.id}
                  id={ch.id}
                  className="border border-[#CBBBA0] dark:border-[#186876]/45 bg-[#FDFBF7] dark:bg-[#082E36] p-6 sm:p-10 space-y-7"
                >
                  <div className="space-y-3 border-b border-[#E2D6C1] dark:border-[#186876]/40 pb-6">
                    <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#161A1D] dark:text-[#FAF6EC]">
                      {ch.number}. {ch.title}
                    </h2>
                    {ch.epigraph && (
                      <blockquote className="pl-4 border-l-2 border-[#661447] dark:border-[#C974A6] italic text-sm text-[#11505C] dark:text-[#6CB2BD]">
                        {ch.epigraph}
                      </blockquote>
                    )}
                  </div>

                  <div className="space-y-4 text-base sm:text-[17px] leading-[1.82] bg-[#FAF6EC]/60 dark:bg-[#062429]/50 p-5 border-y border-[#E2D6C1] dark:border-[#186876]/40">
                    {ch.chapterIntro.map((para, idx) => (
                      <RichProseParagraph key={idx} text={para} dropCap={idx === 0} />
                    ))}
                  </div>

                  {ch.subsections.map((sub) => (
                    <section key={sub.number} className="space-y-4 pt-2">
                      <div className="border-b border-[#E2D6C1]/70 dark:border-[#186876]/30 pb-2">
                        <h3 className="font-['Playfair_Display'] font-normal text-xl sm:text-2xl text-[#0B3942] dark:text-[#9FD3DD]">
                          §{sub.number} · {sub.title}
                        </h3>
                      </div>

                      <div className="space-y-4 text-base sm:text-[17px] leading-[1.82]">
                        {sub.paragraphs.map((p, pi) => (
                          <RichProseParagraph key={pi} text={p} />
                        ))}
                      </div>

                      {sub.equation && <SchemaEquationCard eq={sub.equation} />}

                      {sub.theoremBox && (
                        <div className="my-7 border border-[#831B5B] bg-[#F9EEF4] dark:bg-[#380D29]/55 p-5 sm:p-6 space-y-3">
                          <div className="font-mono text-xs uppercase tracking-wider text-[#661447] dark:text-[#C974A6]">
                            {sub.theoremBox.kind} {sub.theoremBox.number} · {sub.theoremBox.title}
                          </div>
                          <div className="text-sm sm:text-base text-[#161A1D] dark:text-[#FAF6EC]">
                            <RichProseParagraph text={sub.theoremBox.statement} />
                          </div>
                          <ol className="pl-5 list-decimal space-y-1.5 text-sm text-[#0B3942] dark:text-[#EDF5F6]">
                            {sub.theoremBox.proofSteps.map((step, si) => (
                              <li key={si}>{renderInlineProseTokens(step)}</li>
                            ))}
                          </ol>
                          <div className="text-xs italic text-[#4A0E33] dark:text-[#C974A6]">
                            {sub.theoremBox.sourceNote}
                          </div>
                        </div>
                      )}

                      {sub.workedExample && (
                        <div className="my-7 border border-[#11505C]/50 bg-[#FAF6EC] dark:bg-[#0B3942]/45 p-5 sm:p-6 space-y-3">
                          <div className="font-mono text-xs uppercase tracking-wider text-[#11505C] dark:text-[#6CB2BD]">
                            {sub.workedExample.title}
                          </div>
                          <p className="text-sm italic text-[#0B3942] dark:text-[#9FD3DD]">
                            {renderInlineProseTokens(sub.workedExample.setup)}
                          </p>
                          <ol className="pl-5 list-decimal space-y-1.5 text-sm">
                            {sub.workedExample.steps.map((st, si) => (
                              <li key={si}>{renderInlineProseTokens(st)}</li>
                            ))}
                          </ol>
                          <SchemaEquationCard eq={sub.workedExample.resultEquation} />
                          <p className="text-sm text-[#0F3D2B] dark:text-[#4A9374]">
                            <strong>Takeaway:</strong> {renderInlineProseTokens(sub.workedExample.takeaway)}
                          </p>
                        </div>
                      )}
                    </section>
                  ))}

                  {/* Chapter-specific analytical tables */}
                  {ch.number === 1 && (
                    <div className="overflow-x-auto my-6">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#4A0E33] dark:text-[#C974A6] mb-2">
                        Table 1.1 · Classical Hard-Problem Framing vs. Eternal Conscious Space Model
                      </h4>
                      <table className="w-full border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#EDF5F6] dark:bg-[#0B3942] text-[#0B3942] dark:text-[#FAF6EC]">
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Analytical Axis</th>
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Standard Physicalist / Dualist Model</th>
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Eternal Conscious Space</th>
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Philosophical Gain</th>
                          </tr>
                        </thead>
                        <tbody>
                          {TABLE_M1_CATEGORY_COMPARISON.map((row) => (
                            <tr key={row.axis} className="even:bg-[#FAF6EC] dark:even:bg-[#062429]/50">
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5 font-semibold">{row.axis}</td>
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.standardHardProblem}</td>
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.compressionFramework}</td>
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.philosophicalGain}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {ch.number === 5 && (
                    <div className="overflow-x-auto my-6">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#4A0E33] dark:text-[#C974A6] mb-2">
                        Table 5.1 · Brain-Generator / Isolated Ghost vs. Body-Independent Eternal &ldquo;I&rdquo; (Z_U)
                      </h4>
                      <table className="w-full border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#EDF5F6] dark:bg-[#0B3942] text-[#0B3942] dark:text-[#FAF6EC]">
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Dimension</th>
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Brain-Generator / Ghost View</th>
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Eternal &ldquo;I&rdquo; &amp; Somatic Aperture (Z_U → Z_S)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {TABLE_M3_SOUL_VS_LOCUS.map((row) => (
                            <tr key={row.dimension} className="even:bg-[#FAF6EC] dark:even:bg-[#062429]/50">
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5 font-semibold">{row.dimension}</td>
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.classicalSoul}</td>
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.localizedLocus}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {ch.number === 6 && (
                    <>
                      <div className="overflow-x-auto my-6">
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[#4A0E33] dark:text-[#C974A6] mb-2">
                          Table 6.1 · Matrix of Dissolved Classical Consciousness Puzzles
                        </h4>
                        <table className="w-full border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-[#EDF5F6] dark:bg-[#0B3942] text-[#0B3942] dark:text-[#FAF6EC]">
                              <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Puzzle</th>
                              <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Classical Premise</th>
                              <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Category Error</th>
                              <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Dissolution Under Theorems 1–3</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_M2_PUZZLE_DISSOLUTION.map((row) => (
                              <tr key={row.puzzle} className="even:bg-[#FAF6EC] dark:even:bg-[#062429]/50">
                                <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5 font-semibold">{row.puzzle}</td>
                                <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.classicalPremise}</td>
                                <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.categoryError}</td>
                                <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.dissolution}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="overflow-x-auto my-6">
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[#4A0E33] dark:text-[#C974A6] mb-2">
                          Table 6.2 · Comparative Matrix: Eternal Conscious Space vs. Rival Consciousness Theories
                        </h4>
                        <table className="w-full border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-[#EDF5F6] dark:bg-[#0B3942] text-[#0B3942] dark:text-[#FAF6EC]">
                              <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Framework</th>
                              <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Core Mechanism</th>
                              <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Key Structural Limitation</th>
                              <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Eternal-Space Resolution</th>
                            </tr>
                          </thead>
                          <tbody>
                            {TABLE_M5_THEORY_COMPARISON.map((row) => (
                              <tr key={row.theory} className="even:bg-[#FAF6EC] dark:even:bg-[#062429]/50">
                                <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5 font-semibold">{row.theory}</td>
                                <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.coreMechanism}</td>
                                <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.keyLimitation}</td>
                                <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.compressionResolution}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}

                  {ch.number === 8 && (
                    <div className="overflow-x-auto my-6">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#4A0E33] dark:text-[#C974A6] mb-2">
                        Table 8.1 · Popperian Falsification Conditions (FC1–FC4) &amp; Experimental Paradigms
                      </h4>
                      <table className="w-full border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-[#EDF5F6] dark:bg-[#0B3942] text-[#0B3942] dark:text-[#FAF6EC]">
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Gate</th>
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Prediction</th>
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Refuting Observation</th>
                            <th className="border border-[#CBBBA0] dark:border-[#186876]/50 p-2.5 text-left">Primary Venue</th>
                          </tr>
                        </thead>
                        <tbody>
                          {TABLE_M4_FALSIFICATION_MATRIX.map((row) => (
                            <tr key={row.condition} className="even:bg-[#FAF6EC] dark:even:bg-[#062429]/50">
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5 font-semibold">{row.condition}</td>
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.predictionOfFramework}</td>
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.refutingObservation}</td>
                              <td className="border border-[#CBBBA0] dark:border-[#186876]/40 p-2.5">{row.experimentalVenue}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Full-page A4 Illustrations anchored in this chapter */}
                  {chapterPlates.map((plate) => (
                    <MindPlateCard key={plate.id} plate={plate} />
                  ))}
                </article>
              );
            })}

            {/* Appendix A */}
            <section id="mind-appendix" className="border border-[#CBBBA0] dark:border-[#186876]/45 bg-[#FDFBF7] dark:bg-[#082E36] p-6 sm:p-10 space-y-6">
              <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#161A1D] dark:text-[#FAF6EC] pb-3 border-b border-[#E2D6C1] dark:border-[#186876]/40">
                Appendix A: Formal Proofs and Mathematical Definitions
              </h2>
              {MIND_APPENDICES.map((app) => (
                <div key={app.id} className="space-y-4 pt-2 border-b border-[#E2D6C1]/60 dark:border-[#186876]/30 pb-6 last:border-none">
                  <h3 className="font-['Playfair_Display'] font-normal text-xl text-[#0B3942] dark:text-[#9FD3DD]">
                    {app.letter}. {app.title}
                  </h3>
                  <p className="text-sm italic text-[#11505C] dark:text-[#6CB2BD]">{app.summary}</p>
                  <div className="space-y-3 text-base leading-[1.8]">
                    {app.paragraphs.map((p, idx) => (
                      <RichProseParagraph key={idx} text={p} />
                    ))}
                  </div>
                  {app.equations.map((eq) => (
                    <SchemaEquationCard key={eq.label} eq={eq} />
                  ))}
                </div>
              ))}
            </section>

            {/* References */}
            <section id="mind-references" className="border border-[#CBBBA0] dark:border-[#186876]/45 bg-[#FDFBF7] dark:bg-[#082E36] p-6 sm:p-10 space-y-6">
              <h2 className="font-['Playfair_Display'] font-normal text-2xl sm:text-3xl text-[#161A1D] dark:text-[#FAF6EC] pb-3 border-b border-[#E2D6C1] dark:border-[#186876]/40">
                References
              </h2>

              <ol className="space-y-2.5 text-sm pl-5 list-decimal">
                {MIND_REFERENCES.map((r) => (
                  <li key={r.id}>{r.citation}</li>
                ))}
              </ol>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};
