/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Multi-Paper Scientific Magazine HTML, Markdown, and Pure-ASCII LaTeX Exporters
 * for the Split Paper 15 Programme:
 * - Paper I (paper-1): Synthese Philosophical Article (§§1–14 + Appendices A–B)
 * - Paper II (paper-2): Formal S4H-TI Logic, AQFT Split Collars, Helstrom–Englert & Categories
 * - Paper III (paper-3): Prospective Experimental-Design Note (Proposed Experiments E1–E4)
 */

import {
  SYNTHESE_META,
  SYNTHESE_DECLARATIONS,
  SYNTHESE_ABSTRACT,
  SYNTHESE_PLAIN_SUMMARY,
  SYNTHESE_AXIOM_TABLE,
  SYNTHESE_SORT_SIGNATURE,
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
  SYNTHESE_INDEPENDENCE_MODELS,
  SYNTHESE_SYMBOL_GLOSSARY,
  SYNTHESE_GLOSSARY,
  SYNTHESE_APPENDICES,
  type SyntheseEquation,
  type SyntheseWorkedExample
} from '../types/synthesePaperData';
import {
  getPaperReferences,
  PAPER_15_COMPANION_PAPERS,
  type CompanionPaperSpec,
  type SynthesePaperId
} from '../types/syntheseCompanionPapers';
import { SYNTHESE_FIGURES } from '../types/synthesePaperFigures';
import { formatMathToHtml, formatSvgMathMarkup } from './formatMathUnicode';

function parseIllustrationNum(label: string): number {
  const m = label.match(/(\d+)/);
  return m ? Number(m[1]) : 9999;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function htmlEquationToText(unicodeHtml: string): string {
  return unicodeHtml
    .replace(/<sup>(.*?)<\/sup>/gi, '^($1)')
    .replace(/<sub>(.*?)<\/sub>/gi, '_$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/[ ]{2,}/g, ' ')
    .trim();
}

function renderHtmlNonBoldTokens(raw: string): string {
  const codeSplit = raw.split(/(`[^`]+`)/g);
  return codeSplit
    .map((seg, i) => {
      if (!seg) return '';
      if (i % 2 === 1) {
        return `<code>${formatMathToHtml(seg.slice(1, -1))}</code>`;
      }
      const italicSplit = seg.split(/(\*(?!\s)[^*\n]+?(?<!\s)\*)/g);
      return italicSplit
        .map((itSeg, k) => {
          if (!itSeg) return '';
          if (k % 2 === 1) return `<em>${formatMathToHtml(itSeg.slice(1, -1))}</em>`;
          return formatMathToHtml(itSeg);
        })
        .join('');
    })
    .join('');
}

function renderHtmlInlineTokens(raw: string): string {
  const boldSplit = raw.split(/(\*\*[^\n]+?\*\*)/g);
  return boldSplit
    .map((bSeg, j) => {
      if (!bSeg) return '';
      if (j % 2 === 1) {
        return `<strong>${renderHtmlNonBoldTokens(bSeg.slice(2, -2))}</strong>`;
      }
      return renderHtmlNonBoldTokens(bSeg);
    })
    .join('');
}

function renderHtmlRichParagraph(raw: string): string {
  return raw
    .split('\n')
    .map((line) => {
      if (line.startsWith('### ')) {
        return `<h4 class="sub-head">${renderHtmlInlineTokens(line.slice(4))}</h4>`;
      }
      return `<p>${renderHtmlInlineTokens(line)}</p>`;
    })
    .join('');
}

function renderHtmlEquation(eq: Pick<SyntheseEquation, 'label' | 'unicodeHtml' | 'caption' | 'plainMeaning' | 'derivationSteps'>): string {
  return `<div class="eq-box">
    <div class="eq-math">${eq.unicodeHtml} <span class="eq-num">Schema ${escapeHtml(eq.label)}</span></div>
    <div class="eq-cap">${formatMathToHtml(eq.caption)}</div>
    <div class="eq-meaning">${formatMathToHtml(eq.plainMeaning)}</div>
    ${
      eq.derivationSteps?.length
        ? `<ol class="deriv-list">${eq.derivationSteps.map((s) => `<li>${renderHtmlInlineTokens(s)}</li>`).join('')}</ol>`
        : ''
    }
  </div>`;
}

function renderHtmlTheorem(tb: {
  kind: string;
  number: string;
  title: string;
  statement: string;
  proofSteps: string[];
  sourceNote: string;
}): string {
  return `<div class="theorem-box">
    <div class="box-title">${escapeHtml(tb.kind)} ${escapeHtml(tb.number)} · ${formatMathToHtml(tb.title)}</div>
    <p>${renderHtmlInlineTokens(tb.statement)}</p>
    <ol>${tb.proofSteps.map((s) => `<li>${renderHtmlInlineTokens(s)}</li>`).join('')}</ol>
    <div class="box-note">${formatMathToHtml(tb.sourceNote)}</div>
  </div>`;
}

function renderHtmlWorkedExample(wx: SyntheseWorkedExample): string {
  return `<div class="worked-box">
    <div class="box-title">${formatMathToHtml(wx.title)}</div>
    <p class="epigraph">${renderHtmlInlineTokens(wx.setup)}</p>
    <ol>${wx.steps.map((s) => `<li>${renderHtmlInlineTokens(s)}</li>`).join('')}</ol>
    ${renderHtmlEquation(wx.resultEquation)}
    <p class="lead"><strong>Conclusion:</strong> ${renderHtmlInlineTokens(wx.takeaway)}</p>
  </div>`;
}

function renderHtmlChapterTable(paperId: SynthesePaperId, chapterNum: number, companion?: CompanionPaperSpec): string {
  if (paperId === 'paper-1') {
    if (chapterNum === 1) {
      return `
        <h3>Table 1 · Three Tier-(ii) Conditions A1–A3, Status &amp; Operational Criteria (§3, §11)</h3>
        <table>
          <thead><tr><th>Condition</th><th>Canonical Formula</th><th>Logical, Constitutive &amp; Empirical Status</th><th>Reductio on Denial</th><th>Operational Criterion</th></tr></thead>
          <tbody>${SYNTHESE_AXIOM_TABLE.map(
            (ax) =>
              `<tr><td>${escapeHtml(ax.code)} · ${escapeHtml(ax.name)}</td><td><code>${formatMathToHtml(ax.canonicalFormula)}</code></td><td><strong>Logical:</strong> ${formatMathToHtml(ax.logicalStatus)}<br/><small><strong>Constitutive:</strong> ${formatMathToHtml(ax.constitutiveStatus)}<br/><strong>Empirical:</strong> ${formatMathToHtml(ax.empiricalStatus)}</small></td><td>${formatMathToHtml(ax.reductioOnDenial)}</td><td>${formatMathToHtml(ax.falsificationTrigger)}<br/><small>${formatMathToHtml(ax.operationalFalsifierSpec)}</small></td></tr>`
          ).join('')}</tbody>
        </table>`;
    }
    if (chapterNum === 2) {
      return `
        <h3>Table 2 · Phenomenological Genealogy &amp; Exclusion Boundary Matrix (§§4–6)</h3>
        <table>
          <thead><tr><th>Theory</th><th>Core Structural Claim</th><th>Paradox Encountered</th><th>Logical Counterpart</th></tr></thead>
          <tbody>${TABLE_2_1_PHENOMENOLOGY.map((r) => `<tr><td>${formatMathToHtml(r.theory)}</td><td>${formatMathToHtml(r.coreClaim)}</td><td>${formatMathToHtml(r.paradoxEncountered)}</td><td>${formatMathToHtml(r.bundleCounterpart)}</td></tr>`).join('')}</tbody>
        </table>
        <h3>Table 3 · Post-Structuralist &amp; Saturation Ruptures (§6)</h3>
        <table>
          <thead><tr><th>§</th><th>Thinker</th><th>Rupture Type</th><th>Mechanism</th><th>Axiom Stress</th></tr></thead>
          <tbody>${TABLE_3_0_RUPTURE_TYPES.map((r) => `<tr><td>${escapeHtml(r.section)}</td><td>${escapeHtml(r.thinker)}</td><td>${formatMathToHtml(r.ruptureType)}</td><td>${formatMathToHtml(r.mechanism)}</td><td>${formatMathToHtml(r.axiomStress)}</td></tr>`).join('')}</tbody>
        </table>`;
    }
    if (chapterNum === 3) {
      return `
        <h3>Table 4 · Unmerged Author-Coded Qualitative Matrix (${SYNTHESE_32_MATRIX.length} Accounts × A1–A3, §8)</h3>
        <table>
          <thead><tr><th>§</th><th>Framework</th><th>A1</th><th>A2</th><th>A3</th><th>Author-Coded Interpretive Note</th></tr></thead>
          <tbody>${SYNTHESE_32_MATRIX.map((r) => `<tr><td>${escapeHtml(r.section)}</td><td>${escapeHtml(r.framework)}</td><td>${escapeHtml(r.a1)}</td><td>${escapeHtml(r.a2)}</td><td>${escapeHtml(r.a3)}</td><td>${formatMathToHtml(r.statusNote)}</td></tr>`).join('')}</tbody>
        </table>
        <h3>Table 5 · Six-Tradition Observer Typology Summary (§§1–12)</h3>
        <table>
          <thead><tr><th>Tradition</th><th>Key Thinkers</th><th>Observer Seat</th><th>Observation Episteme</th><th>Axiom Profile</th></tr></thead>
          <tbody>${TABLE_1_1_OBSERVER_TAXONOMY.map((r) => `<tr><td>${formatMathToHtml(r.school)}</td><td>${formatMathToHtml(r.keyThinkers)}</td><td>${formatMathToHtml(r.observerOntology)}</td><td>${formatMathToHtml(r.observationEpisteme)}</td><td>${formatMathToHtml(r.axiomProfile)}</td></tr>`).join('')}</tbody>
        </table>`;
    }
    if (chapterNum === 4) {
      return `
        <h3>Table 6 · Conceptual Summary of Physical Measurement Cuts &amp; Models (§10)</h3>
        <table>
          <thead><tr><th>Framework</th><th>Where Observer Sits</th><th>Cut / Decoherence Status</th><th>Axiomatic Mapping</th></tr></thead>
          <tbody>${TABLE_4_1_QUANTUM.map((r) => `<tr><td>${formatMathToHtml(r.theory)}</td><td>${formatMathToHtml(r.observerSeat)}</td><td>${formatMathToHtml(r.cutStatus)}</td><td>${formatMathToHtml(r.bundleMapping)}</td></tr>`).join('')}</tbody>
        </table>
        <h3>Table 7 · Quantum Model-Discrimination Summary: QM/RQM vs. Bohm &amp; Everett (§11)</h3>
        <table>
          <thead><tr><th>Proposed Protocol</th><th>Standard QM / RQM</th><th>Bohmian Mechanics</th><th>Everettian Branching</th><th>Discrimination Limit</th></tr></thead>
          <tbody>${TABLE_6_2_MODEL_DISCRIMINATION.map((r) => `<tr><td>${formatMathToHtml(r.crucible)}</td><td>${formatMathToHtml(r.standardQmAndRqm)}</td><td>${formatMathToHtml(r.bohmianMechanics)}</td><td>${formatMathToHtml(r.everettianBranching)}</td><td>${formatMathToHtml(r.discriminatingSignal)}</td></tr>`).join('')}</tbody>
        </table>`;
    }
    if (chapterNum === 5) {
      return `
        <h3>Table 8 · Systems Closure, Autopoiesis &amp; Markov Blankets (§12)</h3>
        <table>
          <thead><tr><th>Theory</th><th>Core Claim</th><th>Closure Mechanism</th><th>Logical Counterpart</th></tr></thead>
          <tbody>${TABLE_5_1_SYSTEMS.map((r) => `<tr><td>${formatMathToHtml(r.theory)}</td><td>${formatMathToHtml(r.coreClaim)}</td><td>${formatMathToHtml(r.closureMechanism)}</td><td>${formatMathToHtml(r.bundleCounterpart)}</td></tr>`).join('')}</tbody>
        </table>
        <h3>Table 9 · Cross-Tradition Structural Invariant Mapping into Σ<sub>Obs</sub> (§12)</h3>
        <table>
          <thead><tr><th>Criterion</th><th>Husserl</th><th>Rovelli RQM</th><th>Autopoiesis</th><th>Tier-(ii) Structure</th></tr></thead>
          <tbody>${TABLE_7_1_IDENTITY_SYNTHESIS.map((r) => `<tr><td>${formatMathToHtml(r.structuralCriterion)}</td><td>${formatMathToHtml(r.husserlPhenom)}</td><td>${formatMathToHtml(r.rovelliRqm)}</td><td>${formatMathToHtml(r.autopoiesisBio)}</td><td>${formatMathToHtml(r.fiberBundleFormal)}</td></tr>`).join('')}</tbody>
        </table>
        <h3>Table 10 · Audited Three-Condition Separating Models (M<sub>~A1</sub>..M<sub>~A3</sub>, §13)</h3>
        <table>
          <thead><tr><th>Model</th><th>Semantic Domain &amp; Structure</th><th>A1</th><th>A2</th><th>A3</th><th>S4 Check</th><th>Independence Proof</th></tr></thead>
          <tbody>${SYNTHESE_INDEPENDENCE_MODELS.map((m) => `<tr><td>${formatMathToHtml(m.model)}</td><td>${formatMathToHtml(m.domainAndStructure)}</td><td>${escapeHtml(m.a1)}</td><td>${escapeHtml(m.a2)}</td><td>${escapeHtml(m.a3)}</td><td>${formatMathToHtml(m.s4OrderCheck)}</td><td>${formatMathToHtml(m.diagnosticProof)}</td></tr>`).join('')}</tbody>
        </table>`;
    }
    return '';
  }

  if (paperId === 'paper-2' && companion) {
    if (chapterNum === 1) {
      return `
        ${companion.typedNotation?.length ? `<h3>Table 1 · Typed Non-Duplicated Signature of S4H-TI (§1)</h3>
        <table><thead><tr><th>Symbol</th><th>Sort &amp; Arity</th><th>Semantic Role</th><th>Defined</th></tr></thead>
        <tbody>${companion.typedNotation.map((n) => `<tr><td><code>${formatMathToHtml(n.symbol)}</code></td><td>${formatMathToHtml(n.sortAndArity)}</td><td>${formatMathToHtml(n.semanticRole)}</td><td>${escapeHtml(n.firstDefined)}</td></tr>`).join('')}</tbody></table>` : ''}
        ${companion.freeLogicAxioms?.length ? `<h3>Table 2 · Actualist Free-Logic &amp; Hybrid Antisymmetry Rules (§2)</h3>
        <table><thead><tr><th>Rule / Axiom</th><th>Schema or Clause</th><th>Domain Condition</th></tr></thead>
        <tbody>${companion.freeLogicAxioms.map((r) => `<tr><td>${formatMathToHtml(r.ruleName)}</td><td><code>${formatMathToHtml(r.schemaOrClause)}</code></td><td>${formatMathToHtml(r.domainCondition)}</td></tr>`).join('')}</tbody></table>` : ''}`;
    }
    if (chapterNum === 2) {
      return `
        <h3>Table 3 · Structural Resolution Summary Across Theorems 1–3 (§§4–6)</h3>
        <table><thead><tr><th>Principle</th><th>Formal Mechanism</th><th>Phenomenological Link</th><th>Obstruction Addressed</th></tr></thead>
        <tbody>${TABLE_6_1_RESOLUTION.map((r) => `<tr><td>${formatMathToHtml(r.formalObject)}</td><td>${formatMathToHtml(r.mathematicalRole)}</td><td>${formatMathToHtml(r.phenomenologicalCorrelate)}</td><td>${formatMathToHtml(r.obstructionResolved)}</td></tr>`).join('')}</tbody></table>
        <h3>Table 4 · Measurement-Cut Taxonomy in Algebraic &amp; Standard Quantum Mechanics (§5)</h3>
        <table><thead><tr><th>Scope</th><th>Cut Type</th><th>Formal Seat</th><th>Mathematical Status</th><th>A3 Role</th></tr></thead>
        <tbody>${TABLE_4_0_CUT_TAXONOMY.map((r) => `<tr><td>${escapeHtml(r.section)}</td><td>${escapeHtml(r.cutType)}</td><td>${formatMathToHtml(r.formalSeat)}</td><td>${formatMathToHtml(r.mathematicalStatus)}</td><td>${formatMathToHtml(r.a3Mapping)}</td></tr>`).join('')}</tbody></table>`;
    }
    if (chapterNum === 3 && companion.post2021QuantumTable?.length) {
      return `
        <h3>Table 5 · Extended Wigner’s Friend, Post-2021 RQM &amp; Rival Programmes (§§7–8)</h3>
        <table><thead><tr><th>Programme</th><th>Dropped / Modified</th><th>Status of Cuts &amp; Facts</th><th>Open Cost</th></tr></thead>
        <tbody>${companion.post2021QuantumTable.map((r) => `<tr><td>${formatMathToHtml(r.programme)}</td><td>${formatMathToHtml(r.droppedOrModified)}</td><td>${formatMathToHtml(r.statusOfCutsAndFacts)}</td><td>${formatMathToHtml(r.openCostOrChallenge)}</td></tr>`).join('')}</tbody></table>`;
    }
    if (chapterNum === 4) {
      return `
        <h3>Table 6 · Functorial Structural-Labelling Audit into Σ<sub>Obs</sub> (§§9–10)</h3>
        <table><thead><tr><th>Invariant</th><th>Phen</th><th>Quant (CPU)</th><th>Sys</th><th>Σ_Obs</th></tr></thead>
        <tbody>${TABLE_7_1_IDENTITY_SYNTHESIS.map((r) => `<tr><td>${formatMathToHtml(r.structuralCriterion)}</td><td>${formatMathToHtml(r.husserlPhenom)}</td><td>${formatMathToHtml(r.rovelliRqm)}</td><td>${formatMathToHtml(r.autopoiesisBio)}</td><td>${formatMathToHtml(r.fiberBundleFormal)}</td></tr>`).join('')}</tbody></table>`;
    }
    if (chapterNum === 5) {
      return `
        <h3>Table 7 · Audited Partial-Order Separating Countermodels (M<sub>~A1</sub>..M<sub>~A3</sub>, §11)</h3>
        <table><thead><tr><th>Model</th><th>Semantic Domain</th><th>A1</th><th>A2</th><th>A3</th><th>S4 Check</th><th>Proof</th></tr></thead>
        <tbody>${SYNTHESE_INDEPENDENCE_MODELS.map((m) => `<tr><td>${formatMathToHtml(m.model)}</td><td>${formatMathToHtml(m.domainAndStructure)}</td><td>${escapeHtml(m.a1)}</td><td>${escapeHtml(m.a2)}</td><td>${escapeHtml(m.a3)}</td><td>${formatMathToHtml(m.s4OrderCheck)}</td><td>${formatMathToHtml(m.diagnosticProof)}</td></tr>`).join('')}</tbody></table>`;
    }
    return '';
  }

  if (paperId === 'paper-3' && companion) {
    if (chapterNum === 1) {
      return `
        ${companion.experimentSpecs?.length ? `<h3>Table 1 · Prospective Experiments E1–E4 Specifications (§§1–2)</h3>
        <table><thead><tr><th>ID &amp; Protocol</th><th>Platform</th><th>Observables</th><th>Quantitative Threshold</th><th>Scope &amp; Null</th></tr></thead>
        <tbody>${companion.experimentSpecs.map((e) => `<tr><td>${formatMathToHtml(e.title)}</td><td>${formatMathToHtml(e.platform)}</td><td>${formatMathToHtml(e.measuredObservables)}</td><td>${formatMathToHtml(e.quantitativeThreshold)}</td><td>${formatMathToHtml(e.interpretiveScope)} / ${formatMathToHtml(e.falsificationOrNull)}</td></tr>`).join('')}</tbody></table>` : ''}
        <h3>Table 2 · Quantum Interpretation Comparison Across Proposed E1–E4 (§1)</h3>
        <table><thead><tr><th>Protocol</th><th>Standard QM / RQM</th><th>Bohmian Mechanics</th><th>Everettian Branching</th><th>Discrimination</th></tr></thead>
        <tbody>${TABLE_6_2_MODEL_DISCRIMINATION.map((r) => `<tr><td>${formatMathToHtml(r.crucible)}</td><td>${formatMathToHtml(r.standardQmAndRqm)}</td><td>${formatMathToHtml(r.bohmianMechanics)}</td><td>${formatMathToHtml(r.everettianBranching)}</td><td>${formatMathToHtml(r.discriminatingSignal)}</td></tr>`).join('')}</tbody></table>`;
    }
    if (chapterNum === 2) {
      return `
        <h3>Table 3 · Auxiliary Assumptions &amp; Calibration Controls Across E1–E4 (§§3–4)</h3>
        <table><thead><tr><th>Protocol</th><th>Target Axiom</th><th>Isolated Auxiliaries</th><th>Decoupling Guard</th><th>Scope Note</th></tr></thead>
        <tbody>${TABLE_8_4_AUXILIARY_ASSUMPTIONS.map((r) => `<tr><td>${formatMathToHtml(r.crucible)}</td><td>${formatMathToHtml(r.targetAxiom)}</td><td>${formatMathToHtml(r.isolatedAuxiliaries)}</td><td>${formatMathToHtml(r.decouplingGuard)}</td><td>${formatMathToHtml(r.interdependenceNote)}</td></tr>`).join('')}</tbody></table>
        <h3>Table 4 · Quantitative Thresholds &amp; Explicit Falsification Triggers</h3>
        <table><thead><tr><th>Protocol</th><th>Target Observable</th><th>Theoretical Prediction</th><th>Refutation / Null Trigger</th></tr></thead>
        <tbody>${TABLE_8_1_TESTABLE_CORRELATION.map((r) => `<tr><td>${formatMathToHtml(r.channel)}</td><td>${formatMathToHtml(r.targetObservable)}</td><td>${formatMathToHtml(r.predictedSignal)}</td><td>${formatMathToHtml(r.nullConsequence)}</td></tr>`).join('')}</tbody></table>`;
    }
  }
  return '';
}

export function getPaperExportMetadata(paperId: SynthesePaperId) {
  if (paperId === 'paper-1') {
    return {
      paperNumber: SYNTHESE_META.paperNumber,
      journalTarget: SYNTHESE_META.journalTarget,
      title: SYNTHESE_META.title,
      runningTitle: SYNTHESE_META.runningTitle,
      subtitle: SYNTHESE_META.laymanDeck,
      keywords: SYNTHESE_META.keywords,
      abstract: SYNTHESE_ABSTRACT,
      scopeNotes: SYNTHESE_PLAIN_SUMMARY
    };
  }
  const comp = PAPER_15_COMPANION_PAPERS[paperId];
  return {
    paperNumber: comp.shortLabel,
    journalTarget: comp.targetVenue,
    title: comp.title,
    runningTitle: comp.runningTitle,
    subtitle: comp.subtitle,
    keywords: comp.keywords,
    abstract: comp.abstract,
    scopeNotes: [comp.scopeNote]
  };
}

export function buildSyntheseSelfContainedHtml(paperId: SynthesePaperId = 'paper-1'): string {
  const meta = getPaperExportMetadata(paperId);
  const companion = paperId === 'paper-1' ? undefined : PAPER_15_COMPANION_PAPERS[paperId];
  const chapters = paperId === 'paper-1' ? SYNTHESE_CHAPTERS : companion!.chapters;
  const paperFigs = SYNTHESE_FIGURES.filter((f) => f.paperId === paperId);

  const chaptersHtml = chapters
    .map((ch) => {
      const figs = [...paperFigs]
        .filter((f) => f.anchorChapter === ch.number)
        .sort((a, b) => parseIllustrationNum(a.figureNumber) - parseIllustrationNum(b.figureNumber));

      return `
      <section class="chapter" id="${escapeHtml(ch.id)}">
        <h2>${paperId === 'paper-1' ? `Section ${ch.number}: ${formatMathToHtml(ch.title)}` : `Chapter ${ch.number}: ${formatMathToHtml(ch.title)}`}</h2>
        <p class="epigraph">${formatMathToHtml(ch.epigraph)}</p>
        ${ch.chapterIntro.length ? `<div class="chapter-intro">${ch.chapterIntro.map((p) => renderHtmlRichParagraph(p)).join('')}</div>` : ''}
        ${ch.subsections
          .map(
            (sub) => `
          <div class="subsec" id="sub-${escapeHtml(sub.number.replace(/[^a-z0-9]/gi, '-'))}">
            <div class="subsec-head-group">
              <h3>§${escapeHtml(sub.number)} · ${formatMathToHtml(sub.title)}</h3>
              ${sub.epistemicFocus ? `<p class="sub-focus"><strong>Focus:</strong> ${formatMathToHtml(sub.epistemicFocus)}</p>` : ''}
            </div>
            ${sub.paragraphs.map((p) => renderHtmlRichParagraph(p)).join('')}
            ${sub.equation ? renderHtmlEquation(sub.equation) : ''}
            ${sub.theoremBox ? `<div id="thm-${escapeHtml(sub.theoremBox.number.replace(/[^a-z0-9]/gi, '-'))}">${renderHtmlTheorem(sub.theoremBox)}</div>` : ''}
            ${'workedExample' in sub && sub.workedExample ? renderHtmlWorkedExample(sub.workedExample) : ''}
          </div>`
          )
          .join('')}
        ${renderHtmlChapterTable(paperId, ch.number, companion)}
        ${figs
          .map(
            (fg) => `
          <figure class="${fg.theme === 'light-scientific' ? 'fig-light' : ''}">
            <div class="fig-meta">${escapeHtml(fg.figureNumber)} · ${formatMathToHtml(fg.title)}</div>
            ${formatSvgMathMarkup(fg.svgMarkup)}
            <figcaption>${formatMathToHtml(fg.caption)}</figcaption>
          </figure>`
          )
          .join('')}
      </section>`;
    })
    .join('\n');

  const backmatterHtml =
    paperId === 'paper-1'
      ? `<h2 id="appendices">Supplementary Appendices A–B</h2>
      ${SYNTHESE_APPENDICES.map(
        (a) => `
        <h3 id="app-${escapeHtml(a.letter)}">Appendix ${escapeHtml(a.letter)}: ${formatMathToHtml(a.title)}</h3>
        <p><em>${formatMathToHtml(a.summary)}</em></p>
        ${a.paragraphs.map((p) => renderHtmlRichParagraph(p)).join('')}
        ${a.equations.map(renderHtmlEquation).join('')}
        ${a.theoremBoxes ? a.theoremBoxes.map((tb) => renderHtmlTheorem(tb)).join('') : ''}
        ${
          a.fitchProofLines?.length
            ? `<h4>Theorem 1 Proof Outline: Finite-Capacity &amp; Multi-Buffer Arbiter Lag</h4><pre>${escapeHtml(a.fitchProofLines.join('\n'))}</pre>`
            : ''
        }
        ${
          a.reproducibilityLedger?.length
            ? `<h4>${a.letter === 'A' ? 'Table 11 · Formal &amp; Stratification Summary (Appendix A)' : 'Table 12 · Epistemic Status &amp; Verification Scope Registry (Appendix B)'}</h4>
               <table><thead><tr><th>Item</th><th>Rule / Scope</th><th>Basis</th><th>Status</th></tr></thead>
               <tbody>${a.reproducibilityLedger.map((r) => `<tr><td>${formatMathToHtml(r.checkpoint)}</td><td>${formatMathToHtml(r.formula)}</td><td>${formatMathToHtml(r.referenceConstants)}</td><td>${formatMathToHtml(r.computedOutput)}</td></tr>`).join('')}</tbody></table>`
            : ''
        }
        ${
          a.letter === 'B'
            ? `<div id="glossary">
                 <h4>Table 13 · Standardized Notation Index</h4>
                 <table><thead><tr><th>Symbol</th><th>Formal Meaning</th><th>First Defined</th></tr></thead>
                 <tbody>${SYNTHESE_NOTATION_TABLE.map((n) => `<tr><td><code>${formatMathToHtml(n.symbol)}</code></td><td>${formatMathToHtml(n.role)}</td><td>${escapeHtml(n.firstDefined)}</td></tr>`).join('')}</tbody></table>
                 <h4>Table 14 · Observer Typology &amp; Sorts</h4>
                 <table><thead><tr><th>Sort</th><th>Name</th><th>Domain</th><th>Role</th></tr></thead>
                 <tbody>${SYNTHESE_SORT_SIGNATURE.map((s) => `<tr><td><code>${formatMathToHtml(s.sortSymbol)}</code></td><td>${escapeHtml(s.sortName)}</td><td>${formatMathToHtml(s.domainAndQuantification)}</td><td>${formatMathToHtml(s.axiomaticRole)}</td></tr>`).join('')}</tbody></table>
                 <h4>Glossary</h4>
                 ${SYNTHESE_GLOSSARY.map((g) => `<p><strong>${escapeHtml(g.term)}${g.acronym ? ` (${escapeHtml(g.acronym)})` : ''}:</strong> ${formatMathToHtml(g.definition)}</p>`).join('')}
                 <h4>Table 15 · Core Philosophical &amp; Structural Symbols</h4>
                 <table><thead><tr><th>Symbol</th><th>Concept</th><th>Domain</th><th>Definition</th></tr></thead>
                 <tbody>${SYNTHESE_SYMBOL_GLOSSARY.map((s) => `<tr><td>${formatMathToHtml(s.symbol)}</td><td>${escapeHtml(s.name)}</td><td>${formatMathToHtml(s.domain)}</td><td>${formatMathToHtml(s.definition)}</td></tr>`).join('')}</tbody></table>
               </div>`
            : ''
        }`
      ).join('\n')}`
      : paperId === 'paper-2' && companion?.fitchProofLines?.length
      ? `<h2 id="appendices">Appendix A · Fitch-Style Natural-Deduction Proof Tree &amp; Soundness Outline</h2>
         <pre>${escapeHtml(companion.fitchProofLines.join('\n'))}</pre>`
      : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(meta.title)}</title>
<style>
  body { font-family: Georgia, "Times New Roman", serif; color: #0B203B; background: #F0F6FA; margin: 0; padding: 3rem 1.5rem; line-height: 1.78; }
  main { max-width: 860px; margin: 0 auto; background: #F7FAFC; padding: 3.5rem; border: 1px solid #A6BCC8; }
  h1, h2, h3, h4 { font-weight: 400; color: #0B203B; }
  h1 { font-size: 2.15rem; line-height: 1.18; margin: 0.4rem 0 0.75rem; }
  h2 { font-size: 1.55rem; border-bottom: 1px solid #A6BCC8; padding-bottom: 0.45rem; margin-top: 2.8rem; }
  h3 { font-size: 1.16rem; color: #0F294A; margin-top: 1.9rem; }
  h4.sub-head { font-size: 1.02rem; color: #14335A; margin: 1.1rem 0 0.4rem; }
  code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.86em; background: #F0F6FA; border: 1px solid #BFD0DA; padding: 0.08rem 0.3rem; color: #14335A; }
  pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.78rem; line-height: 1.55; background: #E5EFF5; border: 1px solid #A6BCC8; padding: 0.9rem 1.1rem; overflow-x: auto; color: #0B203B; white-space: pre-wrap; }
  .masthead-rule { border-top: 3px solid #14335A; border-bottom: 1px solid #28676A; height: 4px; margin-bottom: 1.8rem; }
  .layman-deck { font-size: 1.1rem; color: #14335A; font-style: italic; margin: 0.5rem 0 1.2rem; }
  .epigraph { font-style: italic; color: #28676A; }
  .lead { color: #28676A; font-style: italic; }
  .sub-focus { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.78rem; color: #28676A; margin: -0.25rem 0 1.15rem; }
  .toc-nav { background: #F0F6FA; border: 1px solid #A6BCC8; padding: 1rem 1.35rem; margin: 1.5rem 0 2rem; font-size: 0.84rem; }
  .toc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.35rem 1rem; margin-top: 0.6rem; }
  .toc-nav a { color: #14335A; text-decoration: none; }
  .chapter-intro { border-top: 1px solid #A6BCC8; border-bottom: 1px solid #A6BCC8; background: #F0F6FA; padding: 1rem 1.35rem; margin: 1.4rem 0 2rem; }
  .eq-box { background: #F0F6FA; border: 1px solid #A6BCC8; padding: 1rem 1.25rem; margin: 1.4rem 0; }
  .eq-math { text-align: center; font-size: 0.92rem; color: #14335A; overflow-wrap: anywhere; }
  .eq-num { float: right; font-family: monospace; font-size: 0.80rem; color: #1B3F6C; }
  .eq-cap { font-size: 0.86rem; color: #0F294A; margin-top: 0.5rem; text-align: center; font-style: italic; }
  .eq-meaning { font-size: 0.82rem; color: #28676A; margin-top: 0.25rem; text-align: center; }
  .theorem-box { background: #E5EFF5; border: 1px solid #1B3F6C; padding: 1.1rem 1.35rem; margin: 1.4rem 0; }
  .worked-box { background: #F0F6FA; border: 1px solid #28676A; padding: 1.1rem 1.35rem; margin: 1.4rem 0; }
  .box-title { color: #14335A; margin-bottom: 0.5rem; font-weight: bold; }
  .box-note { font-family: monospace; font-size: 0.78rem; color: #28676A; margin-top: 0.5rem; }
  table { width: 100%; table-layout: fixed; border-collapse: collapse; margin: 1.6rem 0; font-size: 0.80rem; }
  th { background: #E5EFF5; color: #0B203B; text-align: left; padding: 0.48rem; border: 1px solid #51677B; overflow-wrap: anywhere; }
  td { padding: 0.42rem; border: 1px solid #A6BCC8; vertical-align: top; overflow-wrap: anywhere; }
  tr:nth-child(even) td { background: #E5EFF5; }
  figure { margin: 2rem 0; padding: 1.5rem; border: 1px solid #51677B; background: #08182E; color: #F0F6FA; }
  figure svg { width: 100%; aspect-ratio: 210 / 297; height: auto; display: block; margin: 0 auto; background: #08182E; }
  .fig-meta { font-family: monospace; font-size: 0.82rem; color: #E5EFF5; letter-spacing: 0.08em; text-transform: uppercase; border-bottom: 1px solid #51677B; padding-bottom: 0.5rem; margin-bottom: 0.85rem; }
  figcaption { font-size: 0.88rem; color: #BFD0DA; border-top: 1px solid #51677B; padding-top: 0.65rem; margin-top: 0.85rem; }
  figure.fig-light { background: #FFFFFF; color: #000000; border: 1px solid #14335A; }
  figure.fig-light svg { background: #FFFFFF; }
  figure.fig-light .fig-meta { color: #14335A; border-bottom: 1px solid #14335A; font-weight: 600; }
  figure.fig-light figcaption { color: #1E293B; border-top: 1px solid #CBD5E1; }
</style>
</head>
<body>
<main>
  <div class="masthead-rule"></div>
  <p style="font-family:monospace;font-size:0.78rem;color:#28676A;margin:0 0 0.4rem;">${escapeHtml(meta.journalTarget)} &middot; ${escapeHtml(meta.paperNumber)} &middot; Running Head: ${escapeHtml(meta.runningTitle)}</p>
  <h1>${escapeHtml(meta.title)}</h1>
  <p class="layman-deck">${escapeHtml(meta.subtitle)}</p>
  <p><strong>Authors:</strong> ${SYNTHESE_META.authors
    .map(
      (a) =>
        `${escapeHtml(a.name)} (${escapeHtml(a.affiliation)}${
          a.orcidUrl
            ? `; ORCID: <a href="${escapeHtml(a.orcidUrl)}">${escapeHtml(a.orcid ?? a.orcidUrl)}</a>`
            : a.orcidNote
            ? `; ${escapeHtml(a.orcidNote)}`
            : ''
        }${a.email ? `; Email: ${escapeHtml(a.email)} (Corresponding Author)` : ''})`
    )
    .join('; ')}</p>
  <p><strong>Keywords:</strong> ${meta.keywords.map((k) => escapeHtml(k)).join(', ')}</p>
  <h2>Abstract</h2>
  ${meta.abstract.map((p) => renderHtmlRichParagraph(p)).join('')}
  ${
    paperId !== 'paper-1'
      ? `<nav class="toc-nav" aria-label="Contents">
    <strong>Contents</strong>
    <div class="toc-grid">
      <a href="#overview">Scope &amp; Architecture</a>
      ${chapters.map((c) => `<a href="#${escapeHtml(c.id)}">Ch. ${c.number}: ${formatMathToHtml(c.title)}</a>`).join('')}
      ${paperId !== 'paper-3' ? '<a href="#appendices">Appendices &amp; Formal Aids</a>' : ''}
      <a href="#declarations">Declarations &amp; References (${getPaperReferences(paperId).length})</a>
    </div>
  </nav>
  <h2 id="overview">Scope &amp; Architecture</h2>
  ${meta.scopeNotes.map((p) => renderHtmlRichParagraph(p)).join('')}`
      : ''
  }
  ${chaptersHtml}
  ${backmatterHtml}
  <section id="declarations" class="declarations-box">
  <h2>Declarations</h2>
  <p><strong>Verification &amp; Reproducibility:</strong> ${escapeHtml(SYNTHESE_DECLARATIONS.verificationAndReproducibility)}</p>
  <p><strong>Funding:</strong> ${escapeHtml(SYNTHESE_DECLARATIONS.funding)}</p>
  <p><strong>Competing Interests:</strong> ${escapeHtml(SYNTHESE_DECLARATIONS.competingInterests)}</p>
  <p><strong>Ethics Approval:</strong> ${escapeHtml(SYNTHESE_DECLARATIONS.ethicsApproval)}</p>
  <p><strong>Data &amp; Code Availability:</strong> ${escapeHtml(SYNTHESE_DECLARATIONS.dataAndCodeAvailability)}</p>
  <p><strong>Software &amp; AI Assistance Disclosure:</strong> ${escapeHtml(SYNTHESE_DECLARATIONS.llmAssistance)}</p>
  <p><strong>Author Contributions (CRediT):</strong> ${escapeHtml(SYNTHESE_DECLARATIONS.authorContributions)}</p>
  <p><strong>Acknowledgements:</strong> ${escapeHtml(SYNTHESE_DECLARATIONS.acknowledgements)}</p>
  </section>
  <h2>References</h2>
  ${
    paperId === 'paper-1'
      ? `<ul style="list-style:none;padding-left:0;">${getPaperReferences(paperId)
          .map((r) => `<li style="margin-bottom:0.55rem;padding-left:1.5rem;text-indent:-1.5rem;">${escapeHtml(r.citation)}</li>`)
          .join('')}</ul>`
      : getPaperReferences(paperId)
          .map((r) => `<p>[${r.id}] ${escapeHtml(r.citation)}</p>`)
          .join('')
  }
</main>
</body>
</html>`;
}

export function buildSyntheseMarkdown(paperId: SynthesePaperId = 'paper-1'): string {
  const meta = getPaperExportMetadata(paperId);
  const companion = paperId === 'paper-1' ? undefined : PAPER_15_COMPANION_PAPERS[paperId];
  const chapters = paperId === 'paper-1' ? SYNTHESE_CHAPTERS : companion!.chapters;

  const lines: string[] = [];
  lines.push(`# ${meta.title}`);
  lines.push(`**Target Venue:** ${meta.journalTarget} (${meta.paperNumber})`);
  lines.push(`**Running Head:** ${meta.runningTitle}`);
  lines.push(`*${meta.subtitle}*`);
  lines.push('');
  lines.push(
    `**Authors:** ${SYNTHESE_META.authors
      .map(
        (a) =>
          `${a.name} (${a.affiliation}${a.orcid ? `; ORCID ${a.orcid}` : a.orcidNote ? `; ${a.orcidNote}` : ''}${a.email ? `; Email ${a.email} (Corresponding Author)` : ''})`
      )
      .join('; ')}`
  );
  lines.push(`**Keywords:** ${meta.keywords.join(', ')}`);
  lines.push('');
  lines.push('## Abstract');
  meta.abstract.forEach((p) => lines.push(p, ''));

  const paperRefs = getPaperReferences(paperId);
  if (paperId !== 'paper-1') {
    lines.push('## Scope & Architecture');
    meta.scopeNotes.forEach((p) => lines.push(p, ''));

    lines.push('## Contents');
    chapters.forEach((ch) => lines.push(`- Chapter ${ch.number}: ${ch.title}`));
    lines.push(`- Declarations & References (${paperRefs.length})`);
    lines.push('');
  }

  chapters.forEach((ch) => {
    lines.push(paperId === 'paper-1' ? `## Section ${ch.number}: ${ch.title}` : `## Chapter ${ch.number}: ${ch.title}`);
    lines.push(`> *${ch.epigraph}*`, '');
    ch.chapterIntro.forEach((p) => lines.push(p, ''));
    ch.subsections.forEach((sub) => {
      lines.push(`### §${sub.number} ${sub.title}`);
      if (sub.epistemicFocus) lines.push(`*Focus:* ${sub.epistemicFocus}`, '');
      sub.paragraphs.forEach((p) => lines.push(p, ''));
      if (sub.equation) {
        lines.push(`**Schema ${sub.equation.label}:** \`${htmlEquationToText(sub.equation.unicodeHtml)}\``);
        lines.push(`*${sub.equation.caption}* — ${sub.equation.plainMeaning}`, '');
      }
      if (sub.theoremBox) {
        lines.push(`**${sub.theoremBox.kind} ${sub.theoremBox.number} (${sub.theoremBox.title}):** ${sub.theoremBox.statement}`);
        sub.theoremBox.proofSteps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
        lines.push('');
      }
      if ('workedExample' in sub && sub.workedExample) {
        lines.push(`**${sub.workedExample.title}:** ${sub.workedExample.setup}`);
        sub.workedExample.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
        lines.push(`*Schema ${sub.workedExample.resultEquation.label}:* \`${htmlEquationToText(sub.workedExample.resultEquation.unicodeHtml)}\``, '');
      }
    });

    if (paperId === 'paper-1') {
      if (ch.number === 1) {
        lines.push('### Table 1 · Three Tier-(ii) Conditions A1–A3 (§3)');
        SYNTHESE_AXIOM_TABLE.forEach((ax) => lines.push(`- **${ax.code} · ${ax.name}:** \`${ax.canonicalFormula}\` — ${ax.logicalStatus} | ${ax.constitutiveStatus}`));
        lines.push('');
      }
      if (ch.number === 2) {
        lines.push('### Table 2 · Phenomenological Genealogy (§§4–6)', '| Theory | Core Claim | Paradox | Counterpart |', '|---|---|---|---|');
        TABLE_2_1_PHENOMENOLOGY.forEach((r) => lines.push(`| ${r.theory} | ${r.coreClaim} | ${r.paradoxEncountered} | ${r.bundleCounterpart} |`));
        lines.push('', '### Table 3 · Post-Structuralist & Saturation Ruptures (§6)', '| § | Thinker | Rupture Type | Mechanism | Axiom Stress |', '|---|---|---|---|---|');
        TABLE_3_0_RUPTURE_TYPES.forEach((r) => lines.push(`| ${r.section} | ${r.thinker} | ${r.ruptureType} | ${r.mechanism} | ${r.axiomStress} |`));
        lines.push('');
      }
      if (ch.number === 3) {
        lines.push(`### Table 4 · Unmerged Author-Coded Qualitative Matrix (${SYNTHESE_32_MATRIX.length} Accounts × A1–A3, §8)`, '| § | Framework | A1 | A2 | A3 | Note |', '|---|---|---|---|---|---|');
        SYNTHESE_32_MATRIX.forEach((r) => lines.push(`| ${r.section} | ${r.framework} | ${r.a1} | ${r.a2} | ${r.a3} | ${r.statusNote} |`));
        lines.push('', '### Table 5 · Six-Tradition Observer Typology (§§1–12)', '| Tradition | Thinkers | Seat | Episteme | Profile |', '|---|---|---|---|---|');
        TABLE_1_1_OBSERVER_TAXONOMY.forEach((r) => lines.push(`| ${r.school} | ${r.keyThinkers} | ${r.observerOntology} | ${r.observationEpisteme} | ${r.axiomProfile} |`));
        lines.push('');
      }
      if (ch.number === 4) {
        lines.push('### Table 6 · Conceptual Summary of Physical Measurement Cuts (§10)', '| Framework | Observer Seat | Status | Mapping |', '|---|---|---|---|');
        TABLE_4_1_QUANTUM.forEach((r) => lines.push(`| ${r.theory} | ${r.observerSeat} | ${r.cutStatus} | ${r.bundleMapping} |`));
        lines.push('', '### Table 7 · Quantum Model-Discrimination Summary (§11)', '| Protocol | QM/RQM | Bohm | Everett | Discrimination |', '|---|---|---|---|---|');
        TABLE_6_2_MODEL_DISCRIMINATION.forEach((r) => lines.push(`| ${r.crucible} | ${r.standardQmAndRqm} | ${r.bohmianMechanics} | ${r.everettianBranching} | ${r.discriminatingSignal} |`));
        lines.push('');
      }
      if (ch.number === 5) {
        lines.push('### Table 8 · Systems Closure & Markov Blankets (§12)', '| Theory | Claim | Mechanism | Counterpart |', '|---|---|---|---|');
        TABLE_5_1_SYSTEMS.forEach((r) => lines.push(`| ${r.theory} | ${r.coreClaim} | ${r.closureMechanism} | ${r.bundleCounterpart} |`));
        lines.push('', '### Table 9 · Cross-Tradition Mapping into Σ_Obs (§12)', '| Criterion | Husserl | RQM | Autopoiesis | Structure |', '|---|---|---|---|---|');
        TABLE_7_1_IDENTITY_SYNTHESIS.forEach((r) => lines.push(`| ${r.structuralCriterion} | ${r.husserlPhenom} | ${r.rovelliRqm} | ${r.autopoiesisBio} | ${r.fiberBundleFormal} |`));
        lines.push('', '### Table 10 · Audited Three-Condition Separating Models (M_~A1..M_~A3, §13)', '| Model | Structure | A1 | A2 | A3 | Check | Proof |', '|---|---|---|---|---|---|---|');
        SYNTHESE_INDEPENDENCE_MODELS.forEach((m) => lines.push(`| ${m.model} | ${m.domainAndStructure} | ${m.a1} | ${m.a2} | ${m.a3} | ${m.s4OrderCheck} | ${m.diagnosticProof} |`));
        lines.push('');
      }
    } else if (paperId === 'paper-2' && companion) {
      if (ch.number === 1) {
        lines.push('### Table 1 · Typed S4H-TI Signature', '| Symbol | Sort & Arity | Role | Defined |', '|---|---|---|---|');
        companion.typedNotation?.forEach((n) => lines.push(`| ${n.symbol} | ${n.sortAndArity} | ${n.semanticRole} | ${n.firstDefined} |`));
        lines.push('', '### Table 2 · Free-Logic & Hybrid Rules', '| Rule | Schema | Condition |', '|---|---|---|');
        companion.freeLogicAxioms?.forEach((r) => lines.push(`| ${r.ruleName} | ${r.schemaOrClause} | ${r.domainCondition} |`));
        lines.push('');
      }
      if (ch.number === 2) {
        lines.push('### Table 3 · Structural Resolution Summary', '| Principle | Formal Role | Link | Obstruction |', '|---|---|---|---|');
        TABLE_6_1_RESOLUTION.forEach((r) => lines.push(`| ${r.formalObject} | ${r.mathematicalRole} | ${r.phenomenologicalCorrelate} | ${r.obstructionResolved} |`));
        lines.push('', '### Table 4 · Measurement-Cut Taxonomy', '| Scope | Cut | Seat | Status | A3 |', '|---|---|---|---|---|');
        TABLE_4_0_CUT_TAXONOMY.forEach((r) => lines.push(`| ${r.section} | ${r.cutType} | ${r.formalSeat} | ${r.mathematicalStatus} | ${r.a3Mapping} |`));
        lines.push('');
      }
      if (ch.number === 3 && companion.post2021QuantumTable?.length) {
        lines.push('### Table 5 · Extended Wigner’s Friend & Post-2021 RQM', '| Programme | Dropped | Cuts & Facts | Open Cost |', '|---|---|---|---|');
        companion.post2021QuantumTable.forEach((r) => lines.push(`| ${r.programme} | ${r.droppedOrModified} | ${r.statusOfCutsAndFacts} | ${r.openCostOrChallenge} |`));
        lines.push('');
      }
      if (ch.number === 4) {
        lines.push('### Table 6 · Functorial Labelling into Σ_Obs', '| Criterion | Phen | Quant | Sys | Σ_Obs |', '|---|---|---|---|---|');
        TABLE_7_1_IDENTITY_SYNTHESIS.forEach((r) => lines.push(`| ${r.structuralCriterion} | ${r.husserlPhenom} | ${r.rovelliRqm} | ${r.autopoiesisBio} | ${r.fiberBundleFormal} |`));
        lines.push('');
      }
      if (ch.number === 5) {
        lines.push('### Table 7 · Audited Countermodels', '| Model | Structure | A1 | A2 | A3 | Check | Proof |', '|---|---|---|---|---|---|---|');
        SYNTHESE_INDEPENDENCE_MODELS.forEach((m) => lines.push(`| ${m.model} | ${m.domainAndStructure} | ${m.a1} | ${m.a2} | ${m.a3} | ${m.s4OrderCheck} | ${m.diagnosticProof} |`));
        lines.push('');
      }
    } else if (paperId === 'paper-3' && companion) {
      if (ch.number === 1) {
        lines.push('### Table 1 · Proposed Experiments E1–E4', '| Protocol | Platform | Observables | Threshold | Scope |', '|---|---|---|---|---|');
        companion.experimentSpecs?.forEach((e) => lines.push(`| ${e.title} | ${e.platform} | ${e.measuredObservables} | ${e.quantitativeThreshold} | ${e.interpretiveScope} |`));
        lines.push('', '### Table 2 · Model Discrimination Matrix', '| Protocol | QM/RQM | Bohm | Everett | Signal |', '|---|---|---|---|---|');
        TABLE_6_2_MODEL_DISCRIMINATION.forEach((r) => lines.push(`| ${r.crucible} | ${r.standardQmAndRqm} | ${r.bohmianMechanics} | ${r.everettianBranching} | ${r.discriminatingSignal} |`));
        lines.push('');
      }
      if (ch.number === 2) {
        lines.push('### Table 3 · Auxiliary Assumptions Across E1–E4', '| Protocol | Axiom | Auxiliaries | Guard | Note |', '|---|---|---|---|---|');
        TABLE_8_4_AUXILIARY_ASSUMPTIONS.forEach((r) => lines.push(`| ${r.crucible} | ${r.targetAxiom} | ${r.isolatedAuxiliaries} | ${r.decouplingGuard} | ${r.interdependenceNote} |`));
        lines.push('', '### Table 4 · Quantitative Thresholds & Triggers', '| Protocol | Observable | Prediction | Refutation |', '|---|---|---|---|');
        TABLE_8_1_TESTABLE_CORRELATION.forEach((r) => lines.push(`| ${r.channel} | ${r.targetObservable} | ${r.predictedSignal} | ${r.nullConsequence} |`));
        lines.push('');
      }
    }
  });

  if (paperId === 'paper-1') {
    SYNTHESE_APPENDICES.forEach((a) => {
      lines.push(`## Appendix ${a.letter}: ${a.title}`, `*${a.summary}*`, '');
      a.paragraphs.forEach((p) => lines.push(p, ''));
      a.equations.forEach((eq) => lines.push(`**Schema ${eq.label}:** \`${htmlEquationToText(eq.unicodeHtml)}\` — ${eq.caption}`, ''));
      a.theoremBoxes?.forEach((tb) => {
        lines.push(`**${tb.kind} ${tb.number} (${tb.title}):** ${tb.statement}`);
        tb.proofSteps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
        lines.push('');
      });
      if (a.fitchProofLines?.length) {
        lines.push('### Theorem 1 Proof Outline: Finite-Capacity & Multi-Buffer Arbiter Lag', '```text', ...a.fitchProofLines, '```', '');
      }
      if (a.reproducibilityLedger?.length) {
        lines.push(a.letter === 'A' ? '### Table 11 · Stratification Checkpoints (Appendix A)' : '### Table 12 · Epistemic Status & Verification Scope Registry (Appendix B)', '| Item | Rule | Basis | Output |', '|---|---|---|---|');
        a.reproducibilityLedger.forEach((r) => lines.push(`| ${r.checkpoint} | ${r.formula} | ${r.referenceConstants} | ${r.computedOutput} |`));
        lines.push('');
      }
      if (a.letter === 'B') {
        lines.push('### Table 13 · Standardized Notation Index');
        SYNTHESE_NOTATION_TABLE.forEach((n) => lines.push(`- \`${n.symbol}\` — ${n.role} (${n.firstDefined})`));
        lines.push('', '### Table 14 · Observer Typology & Sorts');
        SYNTHESE_SORT_SIGNATURE.forEach((s) => lines.push(`- \`${s.sortSymbol}\` (**${s.sortName}**): ${s.domainAndQuantification} — ${s.axiomaticRole}`));
        lines.push('', '### Glossary');
        SYNTHESE_GLOSSARY.forEach((g) => lines.push(`- **${g.term}${g.acronym ? ` (${g.acronym})` : ''}:** ${g.definition}`));
        lines.push('', '### Table 15 · Core Philosophical & Structural Symbols', '| Symbol | Concept | Domain | Definition |', '|---|---|---|---|');
        SYNTHESE_SYMBOL_GLOSSARY.forEach((s) => lines.push(`| ${s.symbol} | ${s.name} | ${s.domain} | ${s.definition} |`));
        lines.push('');
      }
    });
  } else if (paperId === 'paper-2' && companion?.fitchProofLines?.length) {
    lines.push('## Appendix A: Fitch-Style Natural-Deduction Proof Tree & Soundness Outline', '```text', ...companion.fitchProofLines, '```', '');
  }

  lines.push('## Declarations');
  lines.push(`- **Verification & Reproducibility:** ${SYNTHESE_DECLARATIONS.verificationAndReproducibility}`);
  lines.push(`- **Funding:** ${SYNTHESE_DECLARATIONS.funding}`);
  lines.push(`- **Competing Interests:** ${SYNTHESE_DECLARATIONS.competingInterests}`);
  lines.push(`- **Ethics Approval:** ${SYNTHESE_DECLARATIONS.ethicsApproval}`);
  lines.push(`- **Data & Code Availability:** ${SYNTHESE_DECLARATIONS.dataAndCodeAvailability}`);
  lines.push(`- **Software & AI Assistance Disclosure:** ${SYNTHESE_DECLARATIONS.llmAssistance}`);
  lines.push(`- **Author Contributions (CRediT):** ${SYNTHESE_DECLARATIONS.authorContributions}`);
  lines.push(`- **Acknowledgements:** ${SYNTHESE_DECLARATIONS.acknowledgements}`);
  lines.push('', '## References');
  if (paperId === 'paper-1') {
    paperRefs.forEach((r) => lines.push(`- ${r.citation}`));
  } else {
    paperRefs.forEach((r) => lines.push(`${r.id}. ${r.citation}`));
  }
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Pure 7-bit ASCII LaTeX Translator (Hardened)
// ---------------------------------------------------------------------------

const UNICODE_SUP_TO_TEX: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁺': '+', '⁻': '-', 'ⁿ': 'n', 'ʳ': 'r', 'ⁱ': 'i', 'ʲ': 'j'
};

const UNICODE_SUB_TO_TEX: Record<string, string> = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
  '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
  '₊': '+', '₋': '-', 'ᵢ': 'i', '⊥': '\\bot'
};

const SUP_CHAR_RE = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿʳⁱʲ]/;
const SUB_CHAR_RE = /[₀₁₂₃₄₅₆₇₈₉₊₋ᵢ]/;
const SUP_RUN_RE = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿʳⁱʲ]+/g;
const SUB_RUN_RE = /[₀₁₂₃₄₅₆₇₈₉₊₋ᵢ]+/g;

const TEXT_LATIN_ACCENTS: Record<string, string> = {
  'à': '\\`{a}', 'á': "\\'{a}", 'â': '\\^{a}', 'ä': '\\"{a}', 'é': "\\'{e}",
  'è': '\\`{e}', 'ê': '\\^{e}', 'ë': '\\"{e}', 'Ê': '\\^{E}', 'í': "\\'{i}", 'î': '\\^{i}',
  'ï': '\\"{i}', 'ñ': '\\~{n}', 'ó': "\\'{o}", 'ô': '\\^{o}', 'ö': '\\"{o}',
  'ú': "\\'{u}", 'û': '\\^{u}', 'ü': '\\"{u}', 'ç': '\\c{c}', 'É': "\\'{E}",
  'Ä': '\\"{A}', 'Ö': '\\"{O}', 'Ü': '\\"{U}', 'ß': '\\ss{}',
  'Č': '\\v{C}', 'č': '\\v{c}', 'š': '\\v{s}', 'ž': '\\v{z}', 'ł': '\\l{}',
  'ā': '\\={a}', 'ī': '\\={i}', 'ū': '\\={u}', 'ṃ': '\\d{m}', 'ṇ': '\\d{n}',
  'Ś': "\\'{S}", 'ś': "\\'{s}", 'ṣ': '\\d{s}', 'ṛ': '\\d{r}',
  'Œ': '\\OE{}', 'œ': '\\oe{}'
};

const TEXT_PUNCT_MAP: Record<string, string> = {
  '§': '\\S{}',
  '–': '--',
  '—': '---',
  '─': '--',
  '’': "'",
  '‘': '`',
  '“': '``',
  '”': "''",
  '…': '\\ldots{}',
  '•': '\\textbullet{} ',
  '✓': '$\\checkmark$',
  '✗': '$\\times$'
};

const MATH_UNICODE_MAP: Record<string, string> = {
  'Γ': '\\Gamma ', 'Δ': '\\Delta ', 'Θ': '\\Theta ', 'Λ': '\\Lambda ',
  'Φ': '\\Phi ', 'Ω': '\\Omega ', 'Π': '\\Pi ', 'Ψ': '\\Psi ', 'Σ': '\\Sigma ',
  'α': '\\alpha ', 'β': '\\beta ', 'γ': '\\gamma ', 'δ': '\\delta ',
  'ε': '\\varepsilon ', 'ζ': '\\zeta ', 'η': '\\eta ', 'θ': '\\theta ', 'κ': '\\kappa ', 'λ': '\\lambda ',
  'μ': '\\mu ', 'ν': '\\nu ', 'ξ': '\\xi ', 'π': '\\pi ',
  'ρ': '\\rho ', 'σ': '\\sigma ', 'τ': '\\tau ', 'φ': '\\varphi ',
  'χ': '\\chi ', 'ψ': '\\psi ', 'ω': '\\omega ',
  'ℱ': '\\mathcal{F}', '𝒢': '\\mathcal{G}', 'ℐ': '\\mathcal{I}', 'ℒ': '\\mathcal{L}',
  'ℳ': '\\mathcal{M}', '𝒪': '\\mathcal{O}', '𝒥': '\\mathcal{J}',
  'ℂ': '\\mathbb{C}', 'ℝ': '\\mathbb{R}', '♮': '\\natural ',
  '∀': '\\forall ', '∃': '\\exists ', '∄': '\\nexists ', '¬': '\\neg ',
  '∅': '\\emptyset ', '∈': '\\in ', '∉': '\\notin ', '⊂': '\\subset ',
  '⊆': '\\subseteq ', '⊈': '\\not\\subseteq ', '⊊': '\\subsetneq ', '⊃': '\\supset ', '∩': '\\cap ', '∪': '\\cup ', '⋃': '\\bigcup ', '∖': '\\setminus ',
  '≺': '\\prec ', '≻': '\\succ ',
  '≅': '\\cong ', '⟨': '\\langle ', '⟩': '\\rangle ', '┐': '\\urcorner ',
  '∧': '\\wedge ', '∨': '\\vee ', '⊕': '\\oplus ', '⊗': '\\otimes ', '∮': '\\oint ',
  '⊢': '\\vdash ', '⊬': '\\nvdash ', '⊨': '\\models ', '⊭': '\\not\\models ', '⊥': '\\bot ', '□': '\\Box ', '◇': '\\Diamond ', '▶': '\\triangleright ',
  '†': '^\\dagger ', '↦': '\\mapsto ', '↪': '\\hookrightarrow ', '⊣': '\\dashv ', '∝': '\\propto ', '∑': '\\sum ',
  'ℓ': '\\ell ', '∇': '\\nabla ', '∂': '\\partial ', '∫': '\\int ', 'ħ': '\\hbar ',
  '∞': '\\infty ', '×': '\\times ', '·': '\\cdot ', '±': '\\pm ',
  '≈': '\\approx ', '≤': '\\le ', '≥': '\\ge ', '≪': '\\ll ', '≫': '\\gg ',
  '≠': '\\neq ', '≡': '\\equiv ', '≢': '\\not\\equiv ', '⇔': '\\iff ', '⇄': '\\leftrightarrow ', '↔': '\\leftrightarrow ',
  '→': '\\rightarrow ', '↛': '\\nrightarrow ', '←': '\\leftarrow ', '↑': '\\uparrow ', '↓': '\\downarrow ', '⇒': '\\Rightarrow ', '⇏': '\\not\\Rightarrow ', '−': '-', '‖': '\\|',
  '⊔': '\\sqcup ', '∘': '\\circ ', '⊙': '\\odot ', '☉': '\\odot ',
  '¼': '\\frac{1}{4}', '½': '\\frac{1}{2}', '′': '\\prime ', '″': '^{\\prime\\prime}',
  '✓': '\\checkmark ', '✗': '\\times ', 'ß': 'ss', '§': '\\text{\\S}'
};

const ROMAN_WORDS = new Set([
  'upd', 'obs', 'loc', 'eff', 'core', 'ext', 'int', 'sing', 'reg', 'phys', 'sim', 'succ', 'id',
  'KMS', 'PTA', 'clk', 'aut', 'min', 'global', 'now', 'delay', 'instant', 'tot', 'env', 'sys', 'coh',
  'Cut', 'ego', 'Kant', 'obj', 'mod', 'diag', 'Tr', 'det', 'ln', 'log', 'lim', 'ep', 'bio',
  'split', 'present', 'inv', 'ret', 'prot', 'FOH', 'context', 'ordinary', 'CPU', 'NSOE', 'AOE',
  'Passive', 'herald', 'LF', 'mem', 'RBW', 'Obs', 'Phen', 'RQM', 'Quant', 'Sys', 'FFE', 'SA',
  'ms', 'KL', 'TV', 'PM', 'HV', 'QM', 'Op', 'Ob', 'Eq', 'Pr', 'Id', 'Ex', 'vs', 'if',
  'in', 'or', 'of', 'to', 'by', 'at', 'as', 'is', 'no', 'so'
]);

const MATH_TOKEN_UNICODE_RE =
  /[ΓΔΘΛΦΩΠΨΣαβγδεζηθκλμνξπρστυφχψωℱ𝒢ℐℒℳ𝒪𝒥ℂℝ♮∀∃∄¬∅∈∉⊂⊆⊈⊊⊃∩∪⋃∖≺≻≅⟨⟩┐∧∨⊕⊗∮⊢⊬⊨⊭⊥□◇▶†↦↪⊣∝∑ℓ∇∂∫ħ∞×·±≈≤≥≪≫≠≡≢⇔⇄↔→↛←↑↓⇒⇏−‖⊔∘⊙☉¼½′″√ß§⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿʳⁱʲ₀₁₂₃₄₅₆₇₈₉₊₋ᵢ]/u;

function escapeTextChar(ch: string): string {
  if (ch in TEXT_LATIN_ACCENTS) return TEXT_LATIN_ACCENTS[ch];
  if (ch in TEXT_PUNCT_MAP) return TEXT_PUNCT_MAP[ch];
  switch (ch) {
    case '\\': return '\\textbackslash{}';
    case '{': return '\\{';
    case '}': return '\\}';
    case '$': return '\\$';
    case '&': return '\\&';
    case '#': return '\\#';
    case '%': return '\\%';
    case '_': return '\\_';
    case '^': return '\\textasciicircum{}';
    case '~': return '\\textasciitilde{}';
    case '<': return '\\textless{}';
    case '>': return '\\textgreater{}';
    case '|': return '\\textbar{}';
    default:
      if (ch in MATH_UNICODE_MAP) return `$${MATH_UNICODE_MAP[ch].trim()}$`;
      if (ch.charCodeAt(0) > 127) return '';
      return ch;
  }
}

function escapeRawText(s: string): string {
  let out = '';
  for (const ch of s) out += escapeTextChar(ch);
  return out;
}

function escapeCodeText(s: string): string {
  return [...s]
    .map((ch) => {
      if (ch === '\\') return '\\textbackslash{}';
      if (ch === '{') return '\\{';
      if (ch === '}') return '\\}';
      if (ch === '$') return '\\$';
      if (ch === '&') return '\\&';
      if (ch === '#') return '\\#';
      if (ch === '%') return '\\%';
      if (ch === '_') return '\\_';
      if (ch === '^') return '\\textasciicircum{}';
      if (ch === '~') return '\\textasciitilde{}';
      if (ch === '–' || ch === '−') return '-';
      if (ch === '—') return '--';
      if (ch in TEXT_LATIN_ACCENTS) return TEXT_LATIN_ACCENTS[ch];
      if (ch.charCodeAt(0) > 127) return '';
      return ch;
    })
    .join('');
}

function toAsciiVerbatimCode(s: string): string {
  return s
    .replace(/Σ/g, 'Sigma')
    .replace(/ε/g, 'eps')
    .replace(/∀/g, 'forall ')
    .replace(/∃/g, 'exists ')
    .replace(/→/g, '->')
    .replace(/∧/g, '/\\')
    .replace(/¬/g, 'not ')
    .replace(/⊥/g, 'False')
    .replace(/□/g, '[]')
    .replace(/◇/g, '<>')
    .replace(/≺/g, '<')
    .replace(/⟨/g, '<|')
    .replace(/⟩/g, '|>')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/·/g, '.')
    .replace(/⊢/g, '|-')
    .replace(/⊨/g, '|=')
    .replace(/‖/g, '||')
    .replace(/⊊/g, ' subsetneq ')
    .replace(/⊆/g, ' subseteq ')
    .replace(/∪/g, ' cup ')
    .replace(/∩/g, ' cap ')
    .replace(/∉/g, ' notin ')
    .replace(/∈/g, ' in ')
    .replace(/₀/g, '0')
    .replace(/₁/g, '1')
    .replace(/₂/g, '2')
    .replace(/₃/g, '3')
    .replace(/₄/g, '4')
    .replace(/₅/g, '5')
    .replace(/₆/g, '6')
    .replace(/₇/g, '7')
    .replace(/₈/g, '8')
    .replace(/₉/g, '9')
    .replace(/′/g, "'")
    .replace(/[–—−]/g, '-')
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, '');
}

function balanceSqrt(tex: string): string {
  let out = '';
  let i = 0;
  while (i < tex.length) {
    if (tex.startsWith('\\sqrt', i) && !/[A-Za-z]/.test(tex[i + 5] ?? '')) {
      let j = i + 5;
      while (j < tex.length && tex[j] === ' ') j++;
      if (tex[j] === '{') {
        out += '\\sqrt{';
        i = j + 1;
        continue;
      }
      if (tex[j] === '(' || tex[j] === '[') {
        const openCh = tex[j];
        const closeCh = openCh === '(' ? ')' : ']';
        let depth = 1;
        let k = j + 1;
        while (k < tex.length && depth > 0) {
          if (tex[k] === openCh) depth++;
          else if (tex[k] === closeCh) depth--;
          k++;
        }
        const inner = balanceSqrt(tex.slice(j + 1, k - (depth === 0 ? 1 : 0)));
        out += `\\sqrt{${inner}}`;
        i = k;
        continue;
      }
      const matchAtom = tex.slice(j).match(/^(\\[A-Za-z]+|[A-Za-z0-9])/);
      if (matchAtom) {
        out += `\\sqrt{${matchAtom[1]}}`;
        i = j + matchAtom[1].length;
        continue;
      }
      out += '\\sqrt{\\,}';
      i = j;
      continue;
    }
    out += tex[i];
    i++;
  }
  return out;
}

function balanceLiteralBracesInMath(s: string): string {
  let depth = 0;
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\\' && (s[i + 1] === '{' || s[i + 1] === '}')) {
      out += ch + s[i + 1];
      i++;
      continue;
    }
    if (ch === '{') {
      depth++;
      out += ch;
    } else if (ch === '}') {
      if (depth > 0) {
        depth--;
        out += ch;
      } else {
        out += '\\}';
      }
    } else {
      out += ch;
    }
  }
  while (depth > 0) {
    out += '}';
    depth--;
  }
  return out;
}

function renderMathBodyToLatex(rawMath: string): string {
  const withScripts = rawMath
    .replace(SUP_RUN_RE, (run) => `^{${[...run].map((c) => UNICODE_SUP_TO_TEX[c] ?? c).join('')}}`)
    .replace(SUB_RUN_RE, (run) => `_{${[...run].map((c) => UNICODE_SUB_TO_TEX[c] ?? c).join('')}}`);
  let s = '';
  for (const ch of withScripts) {
    if (ch in MATH_UNICODE_MAP) s += MATH_UNICODE_MAP[ch];
    else if (ch === '–' || ch === '—') s += '-';
    else if (ch === '’') s += "'";
    else if (ch === '√') s += '\\sqrt';
    else if (ch === '&') s += '\\&';
    else if (ch === '%') s += '\\%';
    else if (ch === '#') s += '\\#';
    else if (ch.charCodeAt(0) > 127) s += '';
    else s += ch;
  }
  s = s.replace(/\^([+-]\d+|\d{2,}|-[A-Za-z])/g, (_, exp) => `^{${exp}}`);
  s = s.replace(/_([A-Za-z0-9]+)/g, (full, word) =>
    ROMAN_WORDS.has(word) || word.length >= 2 ? `_{\\mathrm{${word}}}` : full
  );
  s = s.replace(/_{([A-Za-z]{2,})}/g, (full, word) =>
    ROMAN_WORDS.has(word) || word.length >= 2 ? `_{\\mathrm{${word}}}` : full
  );
  s = s.replace(/\\in\s*\{([^}]+)\}/g, '\\in \\{$1\\}');
  s = s.replace(
    /\\(?:mathrm|text|mathcal|mathbb|operatorname)\{[^}]*\}|\\[A-Za-z]+|(?<![A-Za-z\\])([A-Za-z]{2,}[0-9]*)(?![A-Za-z0-9])/g,
    (full, word: string | undefined) => {
      if (!word) return full;
      if (word === 'dx' || word === 'dt' || word === 'dy' || word === 'ds' || /^d[A-Z]$/.test(word)) {
        return full;
      }
      if (ROMAN_WORDS.has(word) || word.length >= 3) {
        return `\\mathrm{${word}}`;
      }
      return full;
    }
  );
  s = balanceSqrt(s);
  s = balanceLiteralBracesInMath(s);
  return s.replace(/[ ]{2,}/g, ' ').trim();
}

function texInlineSegment(segment: string): string {
  return segment
    .split(/(\s+)/)
    .map((tok) => {
      if (!tok) return '';
      if (/^\s+$/.test(tok)) return tok;
      if (MATH_TOKEN_UNICODE_RE.test(tok) || (/[_^]/.test(tok) && !tok.includes('http'))) {
        let core = tok;
        let lead = '';
        let trail = '';
        while (core.length > 1 && /[.,;:!?]$/.test(core)) {
          trail = core[core.length - 1] + trail;
          core = core.slice(0, -1);
        }
        if ((core.match(/\(/g) || []).length > (core.match(/\)/g) || []).length && core.startsWith('(')) {
          lead += '(';
          core = core.slice(1);
        } else if ((core.match(/\)/g) || []).length > (core.match(/\(/g) || []).length && core.endsWith(')')) {
          trail = ')' + trail;
          core = core.slice(0, -1);
        }
        if ((core.match(/\{/g) || []).length > (core.match(/\}/g) || []).length && core.startsWith('{')) {
          lead += '{';
          core = core.slice(1);
        } else if ((core.match(/\}/g) || []).length > (core.match(/\{/g) || []).length && core.endsWith('}')) {
          trail = '}' + trail;
          core = core.slice(0, -1);
        }
        if (core && !SUP_CHAR_RE.test(lead) && !SUB_CHAR_RE.test(trail)) {
          return `${escapeRawText(lead)}$${renderMathBodyToLatex(core)}$${escapeRawText(trail)}`;
        }
      }
      return escapeRawText(tok);
    })
    .join('');
}

function texNonBoldLine(content: string): string {
  const chunks = content.split(/(\bBulaqueña\b|`[^`]+`|\*(?!\s)[^*\n]+?(?<!\s)\*)/g);
  return chunks
    .map((chunk) => {
      if (!chunk) return '';
      if (chunk === 'Bulaqueña') return 'Bulaque\\~{n}a';
      if (chunk.startsWith('`') && chunk.endsWith('`') && chunk.length >= 2) {
        const inner = chunk.slice(1, -1);
        if (MATH_TOKEN_UNICODE_RE.test(inner) || /[_^]/.test(inner)) {
          return `$${renderMathBodyToLatex(inner)}$`;
        }
        return `\\texttt{${escapeCodeText(inner)}}`;
      }
      if (chunk.startsWith('*') && chunk.endsWith('*') && chunk.length >= 2) {
        return `\\textit{${texInlineSegment(chunk.slice(1, -1))}}`;
      }
      return texInlineSegment(chunk);
    })
    .join('');
}

function texProse(input: string): string {
  if (!input) return '';
  const lines = input.replace(/\r\n/g, '\n').split('\n');
  return lines
    .map((line) => {
      let headingPrefix = '';
      let content = line;
      if (content.startsWith('### ')) {
        headingPrefix = '\\paragraph{';
        content = content.slice(4);
      }
      const boldSplit = content.split(/(\*\*[^\n]+?\*\*)/g);
      const rendered = boldSplit
        .map((chunk, j) => {
          if (!chunk) return '';
          if (j % 2 === 1) {
            return `\\textbf{${texNonBoldLine(chunk.slice(2, -2))}}`;
          }
          return texNonBoldLine(chunk);
        })
        .join('');
      return headingPrefix ? `${headingPrefix}${rendered}}` : rendered;
    })
    .join('\n\n');
}

function renderTexEquation(eq: Pick<SyntheseEquation, 'label' | 'unicodeHtml' | 'caption' | 'plainMeaning' | 'derivationSteps'>): string {
  const cleanHtml = eq.unicodeHtml
    .replace(/<sup>(.*?)<\/sup>/gi, '^{$1}')
    .replace(/<sub>(.*?)<\/sub>/gi, '_{$1}')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, '; ')
    .replace(/&approx;/g, '\\approx ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

  const body = renderMathBodyToLatex(cleanHtml);
  const cleanTag = eq.label.replace(/^\(|\)$/g, '').trim();
  const safeLabel = cleanTag.replace(/[^A-Za-z0-9.\-]/g, '-').toLowerCase();
  const parts: string[] = [
    `\\begin{equation}\\label{eq:${safeLabel}}\\tag{${cleanTag}}\n  ${body}\n\\end{equation}`,
    `\\noindent{\\small\\textit{${texProse(eq.caption)}}} \\\\ {\\small ${texProse(eq.plainMeaning)}}`
  ];
  if (eq.derivationSteps?.length) {
    parts.push(`\\begin{enumerate}\n${eq.derivationSteps.map((s) => `\\item ${texProse(s)}`).join('\n')}\n\\end{enumerate}`);
  }
  return parts.join('\n\n');
}

function makeLongTable(caption: string, colSpec: string, headers: string[], rows: string[][]): string {
  const headerLine = `${headers.map((h) => `\\textbf{${texProse(h)}}`).join(' & ')} \\\\`;
  const rowLines = rows.map((r) => `${r.map((c) => texProse(c)).join(' & ')} \\\\`).join('\n\\midrule\n');
  return `{\\footnotesize\\setlength{\\tabcolsep}{4pt}
\\begin{longtable}{@{} ${colSpec} @{}}
\\caption{${texProse(caption)}} \\\\
\\toprule
${headerLine}
\\midrule
\\endfirsthead
\\multicolumn{${headers.length}}{@{}l}{\\textit{${texProse(caption)} (continued)}} \\\\
\\toprule
${headerLine}
\\midrule
\\endhead
\\bottomrule
\\endfoot
${rowLines}
\\end{longtable}}`;
}

function renderTexChapterTables(paperId: SynthesePaperId, chapterNum: number, companion?: CompanionPaperSpec): string {
  if (paperId === 'paper-1') {
    if (chapterNum === 1) {
      return makeLongTable(
        'Table 1: Three Tier-(ii) Conditions A1-A3, Status, and Operational Criteria (Sections 3 and 11)',
        'L{0.12} L{0.18} L{0.20} L{0.16} L{0.22}',
        ['Condition', 'Canonical Formula', 'Logical, Constitutive & Empirical Status', 'Reductio on Denial', 'Operational Criterion'],
        SYNTHESE_AXIOM_TABLE.map((ax) => [
          `${ax.code} ${ax.name}`,
          ax.canonicalFormula,
          `Logical: ${ax.logicalStatus} Constitutive: ${ax.constitutiveStatus} Empirical: ${ax.empiricalStatus}`,
          ax.reductioOnDenial,
          `${ax.falsificationTrigger} (${ax.operationalFalsifierSpec})`
        ])
      );
    }
    if (chapterNum === 2) {
      return [
        makeLongTable(
          'Table 2: Phenomenological Genealogy and Exclusion Boundary Matrix (Sections 4-6)',
          'L{0.20} L{0.22} L{0.24} L{0.22}',
          ['Theory', 'Core Claim', 'Paradox Encountered', 'Counterpart'],
          TABLE_2_1_PHENOMENOLOGY.map((r) => [r.theory, r.coreClaim, r.paradoxEncountered, r.bundleCounterpart])
        ),
        makeLongTable(
          'Table 3: Post-Structuralist and Saturation Ruptures (Section 6)',
          'L{0.06} L{0.16} L{0.18} L{0.26} L{0.22}',
          ['Sec.', 'Thinker', 'Rupture Type', 'Mechanism', 'Axiom Stress'],
          TABLE_3_0_RUPTURE_TYPES.map((r) => [r.section, r.thinker, r.ruptureType, r.mechanism, r.axiomStress])
        )
      ].join('\n\n');
    }
    if (chapterNum === 3) {
      return [
        makeLongTable(
          `Table 4: Unmerged Author-Coded Qualitative Matrix (${SYNTHESE_32_MATRIX.length} Accounts x A1-A3, Section 8)`,
          'L{0.06} L{0.24} L{0.07} L{0.07} L{0.07} L{0.35}',
          ['Sec.', 'Framework', 'A1', 'A2', 'A3', 'Author-Coded Note'],
          SYNTHESE_32_MATRIX.map((r) => [r.section, r.framework, r.a1, r.a2, r.a3, r.statusNote])
        ),
        makeLongTable(
          'Table 5: Six-Tradition Observer Typology Summary (Sections 1-12)',
          'L{0.16} L{0.18} L{0.18} L{0.18} L{0.18}',
          ['Tradition', 'Thinkers', 'Seat', 'Episteme', 'Profile'],
          TABLE_1_1_OBSERVER_TAXONOMY.map((r) => [r.school, r.keyThinkers, r.observerOntology, r.observationEpisteme, r.axiomProfile])
        )
      ].join('\n\n');
    }
    if (chapterNum === 4) {
      return [
        makeLongTable(
          'Table 6: Conceptual Summary of Physical Measurement Cuts and Models (Section 10)',
          'L{0.20} L{0.22} L{0.22} L{0.24}',
          ['Framework', 'Observer Seat', 'Status', 'Mapping'],
          TABLE_4_1_QUANTUM.map((r) => [r.theory, r.observerSeat, r.cutStatus, r.bundleMapping])
        ),
        makeLongTable(
          'Table 7: Quantum Model-Discrimination Summary (Section 11)',
          'L{0.16} L{0.18} L{0.18} L{0.18} L{0.18}',
          ['Protocol', 'Standard QM/RQM', 'Bohm', 'Everett', 'Discrimination'],
          TABLE_6_2_MODEL_DISCRIMINATION.map((r) => [r.crucible, r.standardQmAndRqm, r.bohmianMechanics, r.everettianBranching, r.discriminatingSignal])
        )
      ].join('\n\n');
    }
    if (chapterNum === 5) {
      return [
        makeLongTable(
          'Table 8: Systems Closure, Autopoiesis and Markov Blankets (Section 12)',
          'L{0.20} L{0.22} L{0.24} L{0.22}',
          ['Theory', 'Core Claim', 'Mechanism', 'Counterpart'],
          TABLE_5_1_SYSTEMS.map((r) => [r.theory, r.coreClaim, r.closureMechanism, r.bundleCounterpart])
        ),
        makeLongTable(
          'Table 9: Cross-Tradition Structural Invariant Mapping into Sigma_Obs (Section 12)',
          'L{0.16} L{0.18} L{0.18} L{0.18} L{0.18}',
          ['Criterion', 'Husserl', 'Rovelli RQM', 'Autopoiesis', 'Tier-(ii) Structure'],
          TABLE_7_1_IDENTITY_SYNTHESIS.map((r) => [r.structuralCriterion, r.husserlPhenom, r.rovelliRqm, r.autopoiesisBio, r.fiberBundleFormal])
        ),
        makeLongTable(
          'Table 10: Audited Three-Condition Separating Models (M_~A1..M_~A3, Section 13)',
          'L{0.12} L{0.22} L{0.05} L{0.05} L{0.05} L{0.18} L{0.22}',
          ['Model', 'Domain & Structure', 'A1', 'A2', 'A3', 'S4 Check', 'Independence Proof'],
          SYNTHESE_INDEPENDENCE_MODELS.map((m) => [m.model, m.domainAndStructure, m.a1, m.a2, m.a3, m.s4OrderCheck, m.diagnosticProof])
        )
      ].join('\n\n');
    }
    return '';
  }

  if (paperId === 'paper-2' && companion) {
    if (chapterNum === 1) {
      return [
        companion.typedNotation?.length
          ? makeLongTable(
              'Table 1: Typed Non-Duplicated Signature of S4H-TI',
              'L{0.18} L{0.24} L{0.32} L{0.14}',
              ['Symbol', 'Sort & Arity', 'Role', 'Defined'],
              companion.typedNotation.map((n) => [n.symbol, n.sortAndArity, n.semanticRole, n.firstDefined])
            )
          : '',
        companion.freeLogicAxioms?.length
          ? makeLongTable(
              'Table 2: Actualist Free-Logic and Hybrid Antisymmetry Rules',
              'L{0.22} L{0.34} L{0.32}',
              ['Rule / Axiom', 'Schema', 'Condition'],
              companion.freeLogicAxioms.map((r) => [r.ruleName, r.schemaOrClause, r.domainCondition])
            )
          : ''
      ]
        .filter(Boolean)
        .join('\n\n');
    }
    if (chapterNum === 2) {
      return [
        makeLongTable(
          'Table 3: Structural Resolution Summary Across Theorems 1-3',
          'L{0.20} L{0.24} L{0.22} L{0.22}',
          ['Principle', 'Formal Role', 'Link', 'Obstruction'],
          TABLE_6_1_RESOLUTION.map((r) => [r.formalObject, r.mathematicalRole, r.phenomenologicalCorrelate, r.obstructionResolved])
        ),
        makeLongTable(
          'Table 4: Measurement-Cut Taxonomy Across QFT and Quantum Mechanics',
          'L{0.08} L{0.18} L{0.20} L{0.22} L{0.20}',
          ['Scope', 'Cut Type', 'Seat', 'Status', 'A3 Role'],
          TABLE_4_0_CUT_TAXONOMY.map((r) => [r.section, r.cutType, r.formalSeat, r.mathematicalStatus, r.a3Mapping])
        )
      ].join('\n\n');
    }
    if (chapterNum === 3 && companion.post2021QuantumTable?.length) {
      return makeLongTable(
        'Table 5: Extended Wigner Friend and Post-2021 Foundations Comparison',
        'L{0.22} L{0.20} L{0.24} L{0.22}',
        ['Programme', 'Dropped / Modified', 'Cuts & Facts', 'Open Cost'],
        companion.post2021QuantumTable.map((r) => [r.programme, r.droppedOrModified, r.statusOfCutsAndFacts, r.openCostOrChallenge])
      );
    }
    if (chapterNum === 4) {
      return makeLongTable(
        'Table 6: Functorial Labelling into Sigma_Obs',
        'L{0.16} L{0.18} L{0.18} L{0.18} L{0.18}',
        ['Criterion', 'Phen', 'Quant', 'Sys', 'Sigma_Obs'],
        TABLE_7_1_IDENTITY_SYNTHESIS.map((r) => [r.structuralCriterion, r.husserlPhenom, r.rovelliRqm, r.autopoiesisBio, r.fiberBundleFormal])
      );
    }
    if (chapterNum === 5) {
      return makeLongTable(
        'Table 7: Audited Partial-Order Countermodels',
        'L{0.12} L{0.22} L{0.05} L{0.05} L{0.05} L{0.18} L{0.22}',
        ['Model', 'Domain', 'A1', 'A2', 'A3', 'Check', 'Proof'],
        SYNTHESE_INDEPENDENCE_MODELS.map((m) => [m.model, m.domainAndStructure, m.a1, m.a2, m.a3, m.s4OrderCheck, m.diagnosticProof])
      );
    }
  }

  if (paperId === 'paper-3' && companion) {
    if (chapterNum === 1) {
      return [
        companion.experimentSpecs?.length
          ? makeLongTable(
              'Table 1: Prospective Experiments E1-E4 Specifications',
              'L{0.16} L{0.18} L{0.18} L{0.20} L{0.18}',
              ['Protocol', 'Platform', 'Observables', 'Threshold', 'Scope'],
              companion.experimentSpecs.map((e) => [e.title, e.platform, e.measuredObservables, e.quantitativeThreshold, e.interpretiveScope])
            )
          : '',
        makeLongTable(
          'Table 2: Quantum Model Discrimination Matrix',
          'L{0.16} L{0.18} L{0.18} L{0.18} L{0.18}',
          ['Protocol', 'QM/RQM', 'Bohm', 'Everett', 'Discrimination'],
          TABLE_6_2_MODEL_DISCRIMINATION.map((r) => [r.crucible, r.standardQmAndRqm, r.bohmianMechanics, r.everettianBranching, r.discriminatingSignal])
        )
      ]
        .filter(Boolean)
        .join('\n\n');
    }
    if (chapterNum === 2) {
      return [
        makeLongTable(
          'Table 3: Auxiliary Assumptions Isolated Across E1-E4',
          'L{0.16} L{0.12} L{0.20} L{0.20} L{0.20}',
          ['Protocol', 'Axiom', 'Auxiliaries', 'Guard', 'Note'],
          TABLE_8_4_AUXILIARY_ASSUMPTIONS.map((r) => [r.crucible, r.targetAxiom, r.isolatedAuxiliaries, r.decouplingGuard, r.interdependenceNote])
        ),
        makeLongTable(
          'Table 4: Quantitative Thresholds and Falsification Triggers',
          'L{0.20} L{0.22} L{0.24} L{0.22}',
          ['Protocol', 'Observable', 'Prediction', 'Refutation'],
          TABLE_8_1_TESTABLE_CORRELATION.map((r) => [r.channel, r.targetObservable, r.predictedSignal, r.nullConsequence])
        )
      ].join('\n\n');
    }
  }
  return '';
}

export function buildSyntheseLatex(paperId: SynthesePaperId = 'paper-1'): string {
  const meta = getPaperExportMetadata(paperId);
  const companion = paperId === 'paper-1' ? undefined : PAPER_15_COMPANION_PAPERS[paperId];
  const chapters = paperId === 'paper-1' ? SYNTHESE_CHAPTERS : companion!.chapters;

  const backmatterTex =
    paperId === 'paper-1'
      ? `\\appendix
${SYNTHESE_APPENDICES.map(
  (a) => `\\clearpage
\\section{${texProse(a.title)}}
\\textit{${texProse(a.summary)}}

${a.paragraphs.map((p) => texProse(p)).join('\n\n')}

${a.equations.map((eq) => renderTexEquation(eq)).join('\n\n')}

${
  a.theoremBoxes?.length
    ? a.theoremBoxes
        .map(
          (tb) =>
            `\\begin{quote}\n\\textbf{${texProse(tb.kind)} ${texProse(tb.number)} (${texProse(tb.title)}).} ${texProse(tb.statement)}\n\\begin{enumerate}\n${tb.proofSteps.map((s) => `\\item ${texProse(s)}`).join('\n')}\n\\end{enumerate}\n\\end{quote}`
        )
        .join('\n\n')
    : ''
}

${
  a.fitchProofLines?.length
    ? `\\subsection*{Theorem 1 Proof Outline: Finite-Capacity and Multi-Buffer Arbiter Lag}
\\begin{verbatim}
${toAsciiVerbatimCode(a.fitchProofLines.join('\n'))}
\\end{verbatim}`
    : ''
}

${
  a.reproducibilityLedger?.length
    ? makeLongTable(
        a.letter === 'A'
          ? 'Table 11: Formal and Stratification Summary (Appendix A)'
          : 'Table 12: Epistemic Status and Verification Scope Registry (Appendix B)',
        'L{0.20} L{0.22} L{0.22} L{0.24}',
        ['Item', 'Rule / Scope', 'Basis', 'Status'],
        a.reproducibilityLedger.map((r) => [r.checkpoint, r.formula, r.referenceConstants, r.computedOutput])
      )
    : ''
}

${
  a.letter === 'B'
    ? `\\subsection*{Standardized Notation Index}
${makeLongTable(
  'Table 13: Standardized Notation Index',
  'L{0.20} L{0.50} L{0.18}',
  ['Symbol', 'Formal Meaning', 'First Defined'],
  SYNTHESE_NOTATION_TABLE.map((n) => [n.symbol, n.role, n.firstDefined])
)}

${makeLongTable(
  'Table 14: Observer Typology and Sorts',
  'L{0.18} L{0.20} L{0.28} L{0.22}',
  ['Sort Symbol', 'Sort Name', 'Domain & Quantification', 'Axiomatic Role'],
  SYNTHESE_SORT_SIGNATURE.map((s) => [s.sortSymbol, s.sortName, s.domainAndQuantification, s.axiomaticRole])
)}

\\subsection*{Glossary}
\\begin{description}
${SYNTHESE_GLOSSARY.map((g) => `  \\item[${texProse(g.term)}] ${texProse(g.definition)}`).join('\n')}
\\end{description}

${makeLongTable(
  'Table 15: Core Philosophical and Structural Symbols',
  'L{0.16} L{0.20} L{0.18} L{0.34}',
  ['Symbol', 'Concept', 'Domain', 'Definition'],
  SYNTHESE_SYMBOL_GLOSSARY.map((s) => [s.symbol, s.name, s.domain, s.definition])
)}`
    : ''
}`
).join('\n\n')}`
      : paperId === 'paper-2' && companion?.fitchProofLines?.length
      ? `\\appendix
\\section{Fitch-Style Natural-Deduction Proof Tree and Soundness Outline}
\\begin{verbatim}
${toAsciiVerbatimCode(companion.fitchProofLines.join('\n'))}
\\end{verbatim}`
      : '';

  const raw = `\\documentclass[11pt,a4paper]{article}
\\usepackage[a4paper,margin=22mm]{geometry}
\\usepackage[T1]{fontenc}
\\usepackage[utf8]{inputenc}
\\usepackage{lmodern}
\\usepackage{amsmath,amssymb,array,booktabs,longtable,ragged2e,xurl,microtype,fancyhdr}
\\usepackage{amsthm}
\\usepackage[hidelinks,breaklinks=true]{hyperref}
\\emergencystretch=1.5em
\\newcolumntype{L}[1]{>{\\RaggedRight\\arraybackslash}p{#1\\textwidth}}
\\theoremstyle{definition}
\\newenvironment{syntheseresult}[1]{\\par\\medskip\\noindent\\textbf{#1.} \\ignorespaces}{\\par\\medskip}
\\pagestyle{fancy}
\\fancyhf{}
\\lhead{\\small\\textit{${texProse(meta.runningTitle)}}}
\\rhead{\\small\\textit{${texProse(meta.paperNumber)}}}
\\cfoot{\\thepage}

\\hypersetup{
  pdftitle={${escapeRawText(meta.title)}},
  pdfauthor={${escapeRawText(SYNTHESE_META.authors.map((a) => a.name).join(', '))}}
}

\\title{${texProse(meta.title)} \\\\ \\large\\textit{${texProse(meta.subtitle)}}}
\\author{${SYNTHESE_META.authors
    .map(
      (a) =>
        `${texProse(a.name)} (${texProse(a.affiliation)}${
          a.orcid ? `; ORCID ${a.orcid}` : a.orcidNote ? `; ${texProse(a.orcidNote)}` : ''
        }${a.email ? `; Email ${texProse(a.email)} (Corresponding Author)` : ''})`
    )
    .join(' \\and ')}}
\\date{2026}

\\begin{document}
\\sloppy
\\maketitle

\\begin{center}
\\small\\textbf{${texProse(meta.journalTarget)}}
\\end{center}

\\begin{abstract}
${meta.abstract.map((p) => texProse(p)).join('\n\n')}
\\end{abstract}

\\noindent\\textbf{Keywords:} ${meta.keywords.map((k) => texProse(k)).join('; ')}.

${
  paperId !== 'paper-1'
    ? `\\section*{Scope and Architecture}\n${meta.scopeNotes.map((p) => texProse(p)).join('\n\n')}\n\n\\tableofcontents\n`
    : ''
}
${chapters
  .map(
    (ch) => `\\clearpage
\\section{${paperId === 'paper-1' ? `Section ${ch.number}: ${texProse(ch.title)}` : `Chapter ${ch.number}: ${texProse(ch.title)}`}}
\\noindent\\textit{${texProse(ch.epigraph)}}

${ch.chapterIntro.map((p) => texProse(p)).join('\n\n')}

${ch.subsections
  .map(
    (sub) => `\\subsection{${texProse(sub.title)}}
${sub.epistemicFocus ? `\\noindent{\\small\\textit{Focus: ${texProse(sub.epistemicFocus)}}}\\par\\medskip\n` : ''}${sub.paragraphs.map((p) => texProse(p)).join('\n\n')}${
      sub.equation ? `\n\n${renderTexEquation(sub.equation)}` : ''
    }${
      sub.theoremBox
        ? `\n\n\\begin{syntheseresult}{${texProse(sub.theoremBox.kind)} ${texProse(sub.theoremBox.number)} (${texProse(sub.theoremBox.title)})}\n${texProse(sub.theoremBox.statement)}\n\\begin{enumerate}\n${sub.theoremBox.proofSteps.map((s) => `\\item ${texProse(s)}`).join('\n')}\n\\end{enumerate}\n\\textit{${texProse(sub.theoremBox.sourceNote)}}\n\\end{syntheseresult}`
        : ''
    }${
      'workedExample' in sub && sub.workedExample
        ? `\n\n\\noindent\\textbf{${texProse(sub.workedExample.title)}.} \\textit{${texProse(sub.workedExample.setup)}}\n\\begin{enumerate}\n${sub.workedExample.steps.map((s) => `\\item ${texProse(s)}`).join('\n')}\n\\end{enumerate}\n${renderTexEquation(sub.workedExample.resultEquation)}\n\\textit{Conclusion:} ${texProse(sub.workedExample.takeaway)}`
        : ''
    }`
  )
  .join('\n\n')}

${renderTexChapterTables(paperId, ch.number, companion)}`
  )
  .join('\n\n')}

${backmatterTex}

\\clearpage
\\section*{Declarations}
\\paragraph{Verification and Reproducibility.} ${texProse(SYNTHESE_DECLARATIONS.verificationAndReproducibility)}
\\paragraph{Funding.} ${texProse(SYNTHESE_DECLARATIONS.funding)}
\\paragraph{Competing Interests.} ${texProse(SYNTHESE_DECLARATIONS.competingInterests)}
\\paragraph{Ethics Approval.} ${texProse(SYNTHESE_DECLARATIONS.ethicsApproval)}
\\paragraph{Data and Code Availability.} ${texProse(SYNTHESE_DECLARATIONS.dataAndCodeAvailability)}
\\paragraph{Software and AI Assistance Disclosure.} ${texProse(SYNTHESE_DECLARATIONS.llmAssistance)}
\\paragraph{Author Contributions (CRediT).} ${texProse(SYNTHESE_DECLARATIONS.authorContributions)}
\\paragraph{Acknowledgements.} ${texProse(SYNTHESE_DECLARATIONS.acknowledgements)}

\\clearpage
${
  paperId === 'paper-1'
    ? `\\section*{References}
\\begin{list}{}{\\setlength{\\leftmargin}{1.5em}\\setlength{\\itemindent}{-1.5em}\\setlength{\\itemsep}{0.35em}}
${getPaperReferences(paperId).map((r) => `\\item ${texProse(r.citation)}`).join('\n')}
\\end{list}`
    : `\\begin{thebibliography}{99}
${getPaperReferences(paperId).map((r) => `\\bibitem{ref${r.id}} ${texProse(r.citation)}`).join('\n')}
\\end{thebibliography}`
}

\\end{document}
`;
  return raw.replace(/[^\x00-\x7F]/g, '');
}

function filePrefix(paperId: SynthesePaperId): string {
  if (paperId === 'paper-1') return 'Synthese_Where_Is_The_Observer';
  if (paperId === 'paper-2') return 'Paper_15_II_Formal_Logic_And_AQFT_Apparatus';
  return 'Paper_15_III_Experimental_Design_Note';
}

export function downloadSyntheseHtml(paperId: SynthesePaperId = 'paper-1'): void {
  const blob = new Blob([buildSyntheseSelfContainedHtml(paperId)], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filePrefix(paperId)}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadSyntheseMarkdown(paperId: SynthesePaperId = 'paper-1'): void {
  const blob = new Blob([buildSyntheseMarkdown(paperId)], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filePrefix(paperId)}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadSyntheseLatex(paperId: SynthesePaperId = 'paper-1'): void {
  const blob = new Blob([buildSyntheseLatex(paperId)], { type: 'application/x-tex;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filePrefix(paperId)}.tex`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
