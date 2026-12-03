/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Deterministic Verification Suite for Paper 15 (Synthese Journal):
 * "Where or Who Is the Observer? The Observer in Phenomenology,
 *  Quantum Foundations, and Systems Theory"
 *
 * - 40-Shade Color Palette integrity
 * - Formal philosophical-logic & S4 reductio evaluators across A1-A4 and 4 traditions
 * - Verified partial-order S4 countermodels, BF/CBF blocking, and A4 |- A3 stratification
 * - ISO 7064 Mod 11-2 ORCID verification across all author records
 * - 7-Chapter architectural completeness (§§1–24) and 2 Appendices (A–B)
 * - Master 32-Position Matrix, Sort Signature, Sequential Tables 1–19, Notation Table
 * - Single-epigraph chapter openings, 7-bit ASCII LaTeX parity audit, 9 Sequential Vector Figures, and 2-page Blind Title Page PDF
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PALETTE_40_SHADES,
  SHADE_BY_ID,
  evaluatePhilosophicalConsistency,
  evaluateCrossTraditionBridge,
  evaluateAllenThickPresent,
  evaluateNoGoTheorem51,
  evaluateSitFunctor,
  verifyS4CountermodelsAndBarcan,
  computeMatrixSummary,
  type TraditionKey
} from './synthesePhilosophyPaper.ts';
import {
  SYNTHESE_META,
  SYNTHESE_DECLARATIONS,
  SYNTHESE_ABSTRACT,
  SYNTHESE_AXIOM_TABLE,
  SYNTHESE_SORT_SIGNATURE,
  SYNTHESE_INDEPENDENCE_MODELS,
  SYNTHESE_NOTATION_TABLE,
  TABLE_1_1_OBSERVER_TAXONOMY,
  TABLE_3_0_RUPTURE_TYPES,
  TABLE_4_0_CUT_TAXONOMY,
  TABLE_6_2_MODEL_DISCRIMINATION,
  TABLE_8_4_AUXILIARY_ASSUMPTIONS,
  SYNTHESE_32_MATRIX,
  SYNTHESE_CHAPTERS,
  SYNTHESE_APPENDICES,
  SYNTHESE_GLOSSARY,
  SYNTHESE_SYMBOL_GLOSSARY,
  SYNTHESE_REFERENCES
} from '../types/synthesePaperData.ts';
import { register } from 'node:module';
import { SYNTHESE_FIGURES } from '../types/synthesePaperFigures.ts';
import {
  buildSyntheseSelfContainedHtml,
  buildSyntheseMarkdown,
  buildSyntheseLatex
} from '../utils/generateSynthesePaperExports.ts';

let assetHookRegistered = false;
function ensureNodeImageStubHook(): void {
  if (assetHookRegistered) return;
  assetHookRegistered = true;
  const hook =
    'export async function load(u, c, n) { if (/\\.(jpg|jpeg|png|webp|svg)$/i.test(u)) return { format: "module", shortCircuit: true, source: "export default \\"stub.img\\";" }; return n(u, c); }';
  register(`data:text/javascript,${encodeURIComponent(hook)}`);
}
import {
  P15_EXPERT_60_PROFILES,
  P15_RECOMMENDATIONS_250,
  P15_SUBPANEL_60_SUMMARIES,
  P15_PANEL_60_TOTALS,
  buildPanel60P15MarkdownReport
} from '../types/panel60P15Review.ts';
import {
  P15_JOURNAL_CANDIDATES,
  P15_JOURNAL_EXPERTS_10,
  P15_JOURNAL_RECS_56,
  P15_JOURNAL_PANEL_TOTALS,
  buildPanel10SyntheseMarkdownReport
} from '../types/panel10SyntheseJournalReview.ts';
import {
  P15_TEAM45_DIVISIONS,
  P15_TEAM45_EXPERTS,
  P15_TEAM45_RECS_300,
  P15_TEAM45_TOTALS,
  buildTeam45SyntheseMarkdownReport
} from '../types/team45SyntheseRefinement.ts';
import { SYNTHESE_PLAIN_SUMMARY } from '../types/synthesePaperData.ts';

function isValidOrcid(orcid: string): boolean {
  const digits = orcid.replace(/-/g, '');
  if (!/^0000000\d{8}[\dX]$/.test(digits)) return false;
  let total = 0;
  for (let i = 0; i < 15; i++) {
    total = (total + Number(digits[i])) * 2;
  }
  const rem = total % 11;
  const res = (12 - rem) % 11;
  const check = res === 10 ? 'X' : String(res);
  return digits[15] === check;
}

test('40-Shade Palette contains 40 unique hex/RGB shades across all 6 families', () => {
  assert.equal(PALETTE_40_SHADES.length, 40);
  const hexes = new Set(PALETTE_40_SHADES.map((s) => s.hex.toUpperCase()));
  assert.equal(hexes.size, 40, 'All 40 hex codes must be distinct');
  for (const s of PALETTE_40_SHADES) {
    assert.match(s.hex, /^#[0-9A-F]{6}$/i);
    assert.equal(SHADE_BY_ID[s.id]?.hex, s.hex);
  }
  const families = new Set(PALETTE_40_SHADES.map((s) => s.family));
  for (const f of [
    'Dark Blue Core',
    'Slate Blue',
    'Slate Gray Blue',
    'Deep Sea Blue-Green',
    'Muted Blue-Green',
    'Frost & Mist Slate'
  ]) {
    assert.ok(families.has(f as typeof PALETTE_40_SHADES[number]['family']), `Missing palette family: ${f}`);
  }
});

test('Author ORCIDs conform to standard 0000-000X prefix and ISO 7064 Mod 11-2 check digit', () => {
  let orcidCount = 0;
  for (const author of SYNTHESE_META.authors) {
    if (author.orcid) {
      orcidCount++;
      assert.ok(isValidOrcid(author.orcid), `Invalid ORCID check digit or prefix for ${author.name}: ${author.orcid}`);
      assert.equal(author.orcidUrl, `https://orcid.org/${author.orcid}`);
    }
  }
  assert.equal(orcidCount, 3);
});

test('Philosophical logic evaluator enforces A1-A4 necessity via Unicode S4 reductio and bridges all traditions', () => {
  const full = {
    perspectivalImmanence: true,
    relationalParity: true,
    operationalBoundary: true,
    asymmetricSelfAffection: true
  };

  const resolved = evaluatePhilosophicalConsistency(full, 'phenomenology');
  assert.equal(resolved.consistentSynthesis, true);
  assert.equal(resolved.axiomsSatisfiedCount, 4);
  assert.equal(resolved.paradoxStatus, 'Resolved: Situated Perspective Without Global Privilege');
  assert.equal(resolved.triggeredReductios.length, 0);
  assert.equal(resolved.violatesStratification, false);
  assert.ok(resolved.formalInferenceChain.length >= 4);

  const dropA1 = evaluatePhilosophicalConsistency({ ...full, perspectivalImmanence: false }, 'quantum-foundations');
  assert.equal(dropA1.consistentSynthesis, false);
  assert.equal(dropA1.paradoxStatus, 'Reductio: Archimedean Regress (Objectification Antinomy)');
  assert.equal(dropA1.triggeredReductios.length, 1);
  assert.ok(dropA1.matchingCountermodel.includes('M_~A1'));
  assert.ok(dropA1.formalInferenceChain.join(' ').includes('⊢') && dropA1.formalInferenceChain.join(' ').includes('⊥'));

  const dropA2 = evaluatePhilosophicalConsistency({ ...full, relationalParity: false }, 'phenomenology');
  assert.equal(dropA2.paradoxStatus, 'Reductio: Solipsistic Privilege (Intersubjective Collapse)');
  assert.ok(dropA2.matchingCountermodel.includes('M_~A2'));
  assert.ok(dropA2.formalInferenceChain.join(' ').includes('⊢') && dropA2.formalInferenceChain.join(' ').includes('⊥'));

  const dropA3 = evaluatePhilosophicalConsistency({ ...full, operationalBoundary: false }, 'systems-enaction');
  assert.equal(dropA3.paradoxStatus, 'Reductio: Unbounded Indistinction (Infinite Boundary Regress)');
  assert.equal(dropA3.violatesStratification, true);
  assert.ok(dropA3.matchingCountermodel.includes('M_~A3'));
  assert.ok(dropA3.formalInferenceChain.join(' ').includes('⊢') && dropA3.formalInferenceChain.join(' ').includes('⊥'));

  const modelNotA3 = evaluatePhilosophicalConsistency({ ...full, operationalBoundary: false, asymmetricSelfAffection: false }, 'systems-enaction');
  assert.equal(modelNotA3.violatesStratification, false);
  assert.equal(modelNotA3.matchingCountermodel, 'M_~A3 (Cut-Free Type III₁ Continuum Field · Table 7)');

  const s4Verification = verifyS4CountermodelsAndBarcan();
  assert.equal(s4Verification.partialOrderChecksPassed, true);
  assert.equal(s4Verification.barcanFormulaBlocked, true);
  assert.equal(s4Verification.converseBarcanFormulaBlocked, true);
  assert.equal(s4Verification.stratificationA4ImpliesA3Verified, true);
  assert.equal(s4Verification.allPassed, true);
  assert.equal(s4Verification.countermodelResults.length, 4);
  for (const cm of s4Verification.countermodelResults) {
    assert.equal(cm.isPartialOrderS4, true);
  }

  const dropA4 = evaluatePhilosophicalConsistency({ ...full, asymmetricSelfAffection: false }, 'deconstruction');
  assert.equal(dropA4.paradoxStatus, 'Reductio: Punctual Freeze (Absence of Living Present)');
  assert.equal(dropA4.violatesStratification, false);
  assert.ok(dropA4.matchingCountermodel.includes('M_~A4'));
  assert.ok(dropA4.formalInferenceChain.join(' ').includes('⊢') && dropA4.formalInferenceChain.join(' ').includes('⊥'));

  const dropCompound = evaluatePhilosophicalConsistency(
    { perspectivalImmanence: false, relationalParity: false, operationalBoundary: true, asymmetricSelfAffection: false },
    'phenomenology'
  );
  assert.equal(dropCompound.triggeredReductios.length, 3);

  const traditions: TraditionKey[] = ['phenomenology', 'deconstruction', 'quantum-foundations', 'systems-enaction'];
  for (const t1 of traditions) {
    for (const t2 of traditions) {
      const bridge = evaluateCrossTraditionBridge(t1, t2);
      assert.ok(bridge.sharedProblem.length > 10);
      assert.ok(bridge.deductiveBridge.includes('⊢'));
      assert.ok(bridge.unifiedThesis.length > 20);
    }
  }

  const varelaNow = evaluateAllenThickPresent(150, 420, 280);
  assert.equal(varelaNow.isCoherentTemporalObservation, true);
  assert.equal(varelaNow.overlapsHolds, true);
  assert.equal(varelaNow.meetsHolds, true);
  assert.ok(varelaNow.totalHorizonMs >= 700);
  assert.ok(varelaNow.bandClassification.includes('Varela–Pöppel'));

  const pointCollapse = evaluateAllenThickPresent(0, 0, 0);
  assert.equal(pointCollapse.isZeroWidthDegenerate, true);
  assert.equal(pointCollapse.isCoherentTemporalObservation, false);
  assert.ok(pointCollapse.bandClassification.includes('Temporal Freeze'));

  for (const src of ['Phen', 'Quant', 'Sys'] as const) {
    const sit = evaluateSitFunctor(src);
    assert.ok(sit.objectsDefinition.startsWith('Ob('));
    assert.ok(sit.morphismsDefinition.startsWith('Hom('));
    assert.equal(sit.axiomMappings.length, 4);
    if (src === 'Sys') {
      assert.ok(sit.functorLaws.join(' ').includes('id_{F_Sys'));
    } else {
      assert.ok(sit.functorLaws.join(' ').includes('∘'));
    }
  }

  const summary = computeMatrixSummary(SYNTHESE_32_MATRIX);
  assert.equal(summary.totalPositions, 32);
  assert.ok(summary.fullConvergenceCount > 0 && summary.fullConvergenceCount <= 32);
  for (const ax of ['a1', 'a2', 'a3', 'a4'] as const) {
    const c = summary.axiomCounts[ax];
    assert.equal(c.full + c.partial + c.anomaly, 32);
  }

  const statNoGo = evaluateNoGoTheorem51(0.85, 0.714);
  assert.equal(statNoGo.statisticalClauseTriggered, true);
  assert.equal(statNoGo.deterministicSatisfied, false);
  assert.ok(Math.abs(statNoGo.statisticalLowerBound - 0.7) < 1e-6);
  assert.equal(statNoGo.doplicherLongoSplitRequired, true);
  assert.ok(statNoGo.verdict.includes('Theorem 2 Statistical Bound'));

  const detNoGo = evaluateNoGoTheorem51(1.0, 0.0);
  assert.equal(detNoGo.deterministicSatisfied, true);
  assert.equal(detNoGo.statisticalClauseTriggered, true);
  assert.equal(detNoGo.statisticalLowerBound, 1.0);
  assert.ok(detNoGo.verdict.includes('Theorem 2 Deterministic Bound'));

  const nullNoGo = evaluateNoGoTheorem51(0.4, 0.0);
  assert.equal(nullNoGo.statisticalClauseTriggered, false);
  assert.equal(nullNoGo.deterministicSatisfied, false);
  assert.equal(nullNoGo.statisticalLowerBound, 0);
  assert.ok(nullNoGo.verdict.includes('Null Signalling Regime'));
});

test('Paper 15 7-chapter Synthese manuscript (§§1-24), target word budget, 32-position matrix, and hardened apparatus', () => {
  assert.equal(SYNTHESE_META.authors.length, 5);
  assert.ok(!SYNTHESE_META.authors.some((a) => /Chatterjee/i.test(a.name)), 'Rupak Chatterjee must be omitted from Paper 15 authors');
  assert.equal(SYNTHESE_ABSTRACT.length, 1);
  assert.equal(SYNTHESE_CHAPTERS.length, 7);
  for (let idx = 0; idx < SYNTHESE_CHAPTERS.length; idx++) {
    assert.equal(SYNTHESE_CHAPTERS[idx].id, `chapter-${idx + 1}`);
    assert.ok(SYNTHESE_CHAPTERS[idx].epigraph.trim().length > 10);
  }

  // Main-text word budget check (Abstract + Scope + 7 Chapters prose, theorem boxes, and schemas)
  const mainProseWords = [
    ...SYNTHESE_ABSTRACT,
    ...SYNTHESE_PLAIN_SUMMARY,
    ...SYNTHESE_CHAPTERS.flatMap((c) => [
      ...c.chapterIntro,
      ...c.subsections.flatMap((s) => [
        ...s.paragraphs,
        ...(s.theoremBox ? [s.theoremBox.title, s.theoremBox.statement, ...s.theoremBox.proofSteps] : []),
        ...(s.equation ? [s.equation.caption, s.equation.plainMeaning] : [])
      ])
    ])
  ]
    .join(' ')
    .trim()
    .split(/\s+/).length;
  assert.ok(
    mainProseWords >= 8500 && mainProseWords <= 12000,
    `Main prose + formal box word count (${mainProseWords}) must stay within compact Synthese target range`
  );

  assert.equal(SYNTHESE_AXIOM_TABLE.length, 4);
  assert.deepEqual(
    SYNTHESE_AXIOM_TABLE.map((a) => a.code),
    ['A1', 'A2', 'A3', 'A4']
  );
  for (const ax of SYNTHESE_AXIOM_TABLE) {
    assert.ok(ax.logicalStatus.length > 20);
    assert.ok(ax.constitutiveStatus.length > 20);
    assert.ok(ax.empiricalStatus.length > 20);
    assert.ok(ax.operationalFalsifierSpec.length > 20);
  }
  assert.equal(SYNTHESE_SORT_SIGNATURE.length, 9);
  assert.equal(TABLE_1_1_OBSERVER_TAXONOMY.length, 6);
  assert.equal(TABLE_3_0_RUPTURE_TYPES.length, 6);
  assert.equal(TABLE_4_0_CUT_TAXONOMY.length, 3);
  assert.equal(TABLE_6_2_MODEL_DISCRIMINATION.length, 4);
  assert.equal(SYNTHESE_NOTATION_TABLE.length, 7);
  assert.equal(TABLE_8_4_AUXILIARY_ASSUMPTIONS.length, 4);
  for (const row of TABLE_8_4_AUXILIARY_ASSUMPTIONS) {
    assert.ok(row.interdependenceNote.length > 15);
  }
  assert.equal(SYNTHESE_32_MATRIX.length, 32);
  for (let n = 0; n < 32; n++) {
    const row = SYNTHESE_32_MATRIX[n];
    assert.match(row.section, /^§\d+$/);
    for (const v of [row.a1, row.a2, row.a3, row.a4]) {
      assert.ok(v === '✓' || v === '✗' || v === 'partial');
    }
  }

  const chapter1 = SYNTHESE_CHAPTERS[0];
  assert.equal(chapter1.subsections[0].number, '1');
  assert.equal(chapter1.subsections[1].number, '2');
  assert.equal(chapter1.subsections[2].number, '3');
  const introText = [...chapter1.chapterIntro, ...chapter1.subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(introText.includes('Aristotle') && introText.includes('Kant'));
  assert.ok(introText.includes('Friedman') && introText.includes('Definition 1'));
  const conclusionText = SYNTHESE_CHAPTERS[6].subsections.find((s) => s.number === '24')?.paragraphs.join(' ') ?? '';
  assert.ok(
    /phenomenology/i.test(conclusionText) &&
      /quantum foundations/i.test(conclusionText) &&
      /systems theory/i.test(conclusionText)
  );
  assert.ok(!/mind[- ]?blowing/i.test(conclusionText), 'Conclusion must never use the phrase mind-blowing');
  assert.ok(!conclusionText.includes('!'), 'Conclusion must not contain exclamation marks');

  const abstractText = SYNTHESE_ABSTRACT.join(' ');
  assert.ok(abstractText.includes('constitutive absence'));
  assert.ok(abstractText.includes('strict logical minimality fails'));
  assert.ok(!abstractText.includes('proves a category isomorphism'));
  assert.ok(!abstractText.includes('thirty-two frameworks'));
  assert.ok(
    !/\\(?:frac|mathbb|mathcal|text|textbf|textit|begin|end)\b|\$|`/.test(abstractText),
    'Synthese abstract must avoid LaTeX commands and backtick expressions'
  );

  const expectedSections = Array.from({ length: 24 }, (_, i) => String(i + 1));
  const actualSections: string[] = [];
  for (const ch of SYNTHESE_CHAPTERS) {
    for (const sub of ch.subsections) actualSections.push(sub.number);
  }
  assert.deepEqual(actualSections, expectedSections);
  assert.equal(actualSections.length, 24);

  assert.ok(SYNTHESE_GLOSSARY.length >= 6);
  assert.ok(SYNTHESE_SYMBOL_GLOSSARY.length >= 7);
  assert.equal(SYNTHESE_INDEPENDENCE_MODELS.length, 4);
  for (const m of SYNTHESE_INDEPENDENCE_MODELS) {
    assert.ok(m.s4OrderCheck.length > 10, `Missing s4OrderCheck on ${m.model}`);
  }
  assert.equal(SYNTHESE_APPENDICES.length, 2);
  assert.equal(SYNTHESE_APPENDICES[0].letter, 'A');
  assert.ok(SYNTHESE_APPENDICES[0].theoremBoxes && SYNTHESE_APPENDICES[0].theoremBoxes.length >= 1);
  assert.ok(SYNTHESE_APPENDICES[0].theoremBoxes?.some((tb) => tb.number === 'A.1'));
  assert.ok(SYNTHESE_APPENDICES[0].paragraphs.join(' ').includes('E(x)') && SYNTHESE_APPENDICES[0].paragraphs.join(' ').includes('=_w'));
  assert.ok(SYNTHESE_APPENDICES[0].fitchProofLines && SYNTHESE_APPENDICES[0].fitchProofLines.length >= 10);
  assert.ok(!('lean4Code' in SYNTHESE_APPENDICES[0]), 'Unmechanized Lean stub must be omitted');
  assert.equal(SYNTHESE_APPENDICES[1].letter, 'B');
  assert.ok(SYNTHESE_APPENDICES[1].paragraphs.join(' ').includes('Pre-Registration'));
  assert.equal(SYNTHESE_REFERENCES.length, 141);
  assert.ok(
    SYNTHESE_META.authors.some(
      (a) =>
        /Bulaqueña/i.test(a.name) &&
        a.email === 'marlonbulaquena@proton.me' &&
        /Corresponding Author/i.test(a.creditRoles)
    )
  );
  assert.ok(!SYNTHESE_META.authors.some((a) => a.email === 'walter.goldberger@yale.edu'));
  assert.equal(SYNTHESE_META.paperNumber, 'Synthese · Original Research Article');
  assert.ok(SYNTHESE_META.runningTitle.length <= 60);
  assert.ok(SYNTHESE_DECLARATIONS.verificationAndReproducibility.includes('anonymous.4open.science'));
  assert.ok(!SYNTHESE_DECLARATIONS.verificationAndReproducibility.includes('Lean 4'));
  assert.equal(SYNTHESE_DECLARATIONS.funding, 'Not applicable.');
  assert.ok(SYNTHESE_DECLARATIONS.competingInterests.length > 20);
  assert.ok(SYNTHESE_DECLARATIONS.ethicsApproval.length > 20);
  assert.ok(SYNTHESE_DECLARATIONS.dataAndCodeAvailability.includes('Appendix A'));
  assert.ok(SYNTHESE_DECLARATIONS.authorContributions.includes('CRediT'));
  assert.ok(SYNTHESE_DECLARATIONS.acknowledgements.length > 20);

  let eqCount = 0;
  for (const ch of SYNTHESE_CHAPTERS) {
    for (const sub of ch.subsections) {
      if (sub.equation) {
        eqCount++;
        assert.ok(sub.equation.unicodeHtml.trim().length > 5);
        assert.equal(sub.equation.plainMath, undefined, `Redundant plainMath must be omitted on ${sub.equation.label}`);
        assert.ok(!('plainEquation' in sub.equation), `Redundant plainEquation must be omitted on ${sub.equation.label}`);
      }
      if (sub.workedExample) {
        eqCount++;
        assert.equal(sub.workedExample.resultEquation.plainMath, undefined);
        assert.ok(!('plainEquation' in sub.workedExample.resultEquation));
      }
    }
  }
  for (const app of SYNTHESE_APPENDICES) {
    for (const eq of app.equations) {
      eqCount++;
      assert.equal(eq.plainMath, undefined);
      assert.ok(!('plainEquation' in eq));
    }
  }
  assert.equal(eqCount, 3);
});

test('Paper 15 HTML, Markdown, and Pure 7-bit ASCII LaTeX exports include Chapters 1-7, sequential Tables 1-19 & zero stale claims', () => {
  const html = buildSyntheseSelfContainedHtml();
  assert.ok(!html.includes('Symbolic Form:'));
  assert.ok(!html.includes('Plain Math Equation:'));
  assert.ok(!html.includes('Plain Equation:'));
  assert.ok(!html.includes('Editorial Opening'));
  assert.ok(!html.includes('Provenance:'));
  assert.ok(!html.includes('class="pull-quote"'), 'Chapter header must contain only the single epigraph');
  assert.ok(html.includes(SYNTHESE_CHAPTERS[0].epigraph.slice(0, 40)), 'Chapter header must include single epigraph');
  assert.ok(!html.includes('<h2>Part 1:'), 'HTML must use Chapter 1 instead of Part 1');
  assert.ok(html.includes('Chapter 1:'));
  assert.ok(html.includes('Chapter 7:'));
  assert.ok(!html.includes('Chapter 8:'));
  assert.ok(!html.includes('Chapter 9:'));
  assert.ok(html.includes('Table 1 ·'));
  assert.ok(html.includes('Table 7 ·'));
  assert.ok(html.includes('Table 11 · Empirical Model-Discrimination Protocols'));
  assert.ok(html.includes('Table 15 ·'));
  assert.ok(html.includes('Table 19 ·'));
  assert.ok(!html.includes('Table 20'));
  assert.ok(html.includes('Many-Sorted Hybrid S4 Domain'));
  assert.ok(html.includes('Proposition A.1'));
  assert.ok(html.includes('Appendix A'));
  assert.ok(html.includes('Appendix B'));
  assert.ok(html.includes('Gentzen–Fitch Natural-Deduction Proof Trees'));
  assert.ok(!html.includes('Lean 4 Prelude-Only Signature'));
  assert.ok(!html.includes('Article Roadmap'));
  assert.ok(!html.includes('Index of Formal Theorems'));
  assert.ok(html.includes('Scope &amp; Architecture'));
  assert.ok(html.includes('§24'));
  assert.ok(html.includes('marlonbulaquena@proton.me'));
  assert.ok(!html.includes('walter.goldberger@yale.edu'));
  assert.ok(!html.includes('Chatterjee'));

  const md = buildSyntheseMarkdown();
  assert.ok(!md.includes('**Plain Equation:**'));
  assert.ok(md.includes('## Scope & Architecture'));
  assert.ok(!md.includes('## Article Roadmap'));
  assert.ok(!md.includes('## Index of Formal Theorems'));
  assert.ok(md.includes('marlonbulaquena@proton.me'));
  assert.ok(!md.includes('walter.goldberger@yale.edu'));
  assert.ok(md.includes('Verification & Reproducibility'));
  assert.ok(!md.includes('Chatterjee'));
  assert.ok(md.includes('## Chapter 1:'));
  assert.ok(md.includes('## Chapter 7:'));
  assert.ok(!md.includes('## Chapter 8:'));
  assert.ok(!md.includes('## Chapter 9:'));
  assert.ok(md.includes('Table 1 ·'));
  assert.ok(md.includes('Table 7 ·'));
  assert.ok(md.includes('Table 11 · Empirical Model-Discrimination Protocols'));
  assert.ok(md.includes('Table 15 ·'));
  assert.ok(md.includes('Table 19 ·'));
  assert.ok(!md.includes('Table 20'));
  assert.ok(md.includes('Many-Sorted Hybrid S4 Domain'));
  assert.ok(md.includes('Logical Symbols & Axioms'));
  assert.ok(md.includes('Proposition A.1'));
  assert.ok(md.includes('## Appendix A:'));
  assert.ok(md.includes('## Appendix B:'));
  assert.ok(md.includes('Gentzen–Fitch Natural-Deduction Proof Trees'));
  assert.ok(!md.includes('Lean 4 Prelude-Only Signature'));
  assert.ok(md.includes('§24'));

  const tex = buildSyntheseLatex();
  assert.ok(!/[^\x00-\x7F]/.test(tex), 'LaTeX export must remain strictly 7-bit ASCII');
  assert.ok(!/\\sqrt\s*\(/.test(tex), 'Zero unbraced \\sqrt(...) allowed in LaTeX');
  assert.ok(tex.includes('\\begin{document}') && tex.includes('\\end{document}'));
  assert.ok(!tex.includes('\\textbf{Plain Equation:}'));
  assert.ok(tex.includes('Scope and Architecture'));
  assert.ok(!tex.includes('Article Roadmap'));
  assert.ok(!tex.includes('Index of Formal Theorems'));
  assert.ok(tex.includes('marlonbulaquena@proton.me'));
  assert.ok(!tex.includes('walter.goldberger@yale.edu'));
  assert.ok(tex.includes('Verification and Reproducibility'));
  assert.ok(!tex.includes('Chatterjee'));
  assert.ok(!tex.includes('\\section{Chapter 8:'));
  assert.ok(tex.includes('\\section{Chapter 1:'));
  assert.ok(tex.includes('\\section{Chapter 7:'));
  assert.ok(tex.includes('\\checkmark'));
  assert.ok(tex.includes('Table 1:'));
  assert.ok(tex.includes('Table 7:'));
  assert.ok(tex.includes('Table 11:'));
  assert.ok(tex.includes('Table 15:'));
  assert.ok(tex.includes('Table 19:'));
  assert.ok(!tex.includes('Table 20:'));
  assert.ok(tex.includes('Proposition A.1'));
  assert.ok(tex.includes('Gentzen-Fitch Natural-Deduction Proof Trees'));
  assert.ok(!tex.includes('Lean 4'));
  assert.ok(tex.includes('Buchholz'));

  // Synthese compliance, sequential Tables 1..19, zero legacy labels or fabricated numbers across HTML, Markdown, and LaTeX
  const legacyTableRe = /\bTable (?:A\.0|1\.1|2\.1|3\.0|3\.1|4\.0|4\.1|5\.1|6\.1|6\.2|7\.1|7\.2|8\.1|8\.2|8\.3|8\.4|A\.1|B\.1|B\.2)\b/;
  const staleClaimsRe = /\b(?:Theorem 7\.0|Theorem 5\.1|Lemma 35\.1|§15a|§34A|§40|§43|Existing Re-Analyzed|0\.008 ± 0\.004|240 ± 18 ms|0\.03 bits|χ_PM = 5\.4)\b/;
  for (const [label, blob] of [
    ['HTML', html],
    ['Markdown', md],
    ['LaTeX', tex]
  ] as const) {
    assert.ok(blob.includes('Declarations'), `${label} export missing Declarations section`);
    assert.ok(blob.includes('Competing Interests'), `${label} export missing Competing Interests`);
    assert.ok(blob.includes('Ethics Approval'), `${label} export missing Ethics Approval`);
    assert.ok(blob.includes('CRediT'), `${label} export missing CRediT author contributions`);
    assert.ok(!legacyTableRe.test(blob), `${label} export still contains non-sequential legacy Table label`);
    assert.ok(!staleClaimsRe.test(blob), `${label} export still contains stale theorem/section/fabricated-number marker`);
    assert.ok(!/\b(?:Plate [IVX]+|Fig\. \d)\b/.test(blob), `${label} export still contains legacy Plate or Fig. label`);
    for (let t = 1; t <= 19; t++) {
      assert.ok(blob.includes(`Table ${t}`), `${label} export missing Table ${t}`);
    }
    for (const cite of ['Nagel', 'van Fraassen', 'Esfeld', 'French', 'Bruineberg', 'Kirchhoff', 'Bitbol', 'Zahavi', 'Metzinger', 'Strawson', 'Shoemaker', 'Friedman']) {
      assert.ok(blob.includes(cite), `${label} export missing expected Synthese citation: ${cite}`);
    }
  }
  assert.ok(tex.includes('\\usepackage{amsmath,amssymb,array,booktabs,longtable,ragged2e,xurl,microtype,fancyhdr}'));

  // Silent implementation check: Paper 15 exports must never mention review panels, stress tests, or REC IDs
  const forbiddenRe = /\b(60-expert|250 recommendations|100 recommendations|stress[- ]?test|rec15-\d+|rec-j15-\d+|sub-panel)\b/i;
  for (const [label, blob] of [
    ['HTML', html],
    ['Markdown', md],
    ['LaTeX', tex]
  ] as const) {
    const visibleText = blob.replace(/<!--[\s\S]*?-->/g, '');
    assert.ok(!forbiddenRe.test(visibleText), `${label} export leaked forbidden review terminology`);
    assert.ok(!/\bpanel\b/i.test(visibleText), `${label} export must not contain the word "panel"`);
  }

  // Brace balance check (ignoring escaped \{ and \})
  const stripped = tex.replace(/\\[{}$]/g, '');
  let braceDepth = 0;
  for (const ch of stripped) {
    if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth--;
    assert.ok(braceDepth >= 0, 'Unmatched closing brace in LaTeX');
  }
  assert.equal(braceDepth, 0, 'Unclosed opening brace in LaTeX');
});

test('Paper 15 contains 9 sequential vector Figure 1..9 full-page A4 lithograph illustrations in Dark Blue / Slate / Blue-Green palette and zero plates', async () => {
  ensureNodeImageStubHook();
  const { SYNTHESE_PLATES, SYNTHESE_FIGURE_PLATE_IMAGES } = await import('../components/SynthesePaperFigures.tsx');
  assert.equal(SYNTHESE_FIGURES.length, 9);
  assert.equal(SYNTHESE_PLATES.length, 0);
  const lithoIds = Object.keys(SYNTHESE_FIGURE_PLATE_IMAGES);
  assert.equal(lithoIds.length, 9, 'Expected 9 high-res lithograph JPEG plates mapped in SYNTHESE_FIGURE_PLATE_IMAGES');
  for (const reqId of ['fig-1', 'fig-2', 'fig-3', 'fig-4', 'fig-5', 'fig-6', 'fig-7', 'fig-8', 'fig-9']) {
    assert.ok(SYNTHESE_FIGURE_PLATE_IMAGES[reqId]?.imagePath, `Missing lithograph plate mapping for ${reqId}`);
  }

  const figNumbers = SYNTHESE_FIGURES.map((f) => f.figureNumber);
  for (let i = 1; i <= 9; i++) {
    assert.ok(figNumbers.includes(`Figure ${i}`), `Missing sequential Figure ${i}`);
  }

  const allowedPaletteHexes = new Set(['#08182E', '#F0F6FA', ...PALETTE_40_SHADES.map((s) => s.hex.toUpperCase())]);
  for (const fig of SYNTHESE_FIGURES) {
    assert.match(fig.figureNumber, /^Figure \d+$/);
    assert.ok(fig.svgMarkup.includes('-hatch-fine'), `${fig.figureNumber} missing copperplate cross-hatching pattern`);
    const vb = fig.svgMarkup.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb, `${fig.figureNumber} missing viewBox`);
    const vbW = Number(vb[1]);
    const vbH = Number(vb[2]);
    assert.ok(vbH > vbW, `${fig.figureNumber} must have portrait A4 dimensions`);
    const ratio = vbW / vbH;
    assert.ok(Math.abs(ratio - 210 / 297) < 0.02, `${fig.figureNumber} aspect ${ratio.toFixed(4)} must match A4 (0.7071)`);

    const hexColors = new Set(
      [...fig.svgMarkup.matchAll(/#[0-9A-Fa-f]{6}/g)].map((m) => m[0].toUpperCase())
    );
    assert.ok(hexColors.has('#08182E'), `${fig.figureNumber} must use Dark Blue core background #08182E`);
    assert.ok(hexColors.has('#F0F6FA'), `${fig.figureNumber} must use Frost ice white ink #F0F6FA`);
    for (const hex of hexColors) {
      assert.ok(allowedPaletteHexes.has(hex), `${fig.figureNumber} contains off-palette hex ${hex}`);
    }
    assert.ok(!hexColors.has('#EA580C'), `${fig.figureNumber} should not contain bright orange #EA580C`);
    assert.ok(!hexColors.has('#661447'), `${fig.figureNumber} should not contain dark plum #661447`);

    const textMatches = [...fig.svgMarkup.matchAll(/<text\b([^>]*)>/g)];
    assert.ok(textMatches.length >= 3);
    for (const m of textMatches) {
      const attrs = m[1];
      const x = Number(attrs.match(/\bx="([0-9.]+)"/)?.[1] ?? '0');
      const y = Number(attrs.match(/\by="([0-9.]+)"/)?.[1] ?? '0');
      assert.ok(x >= 12 && x <= vbW - 12, `${fig.figureNumber} text x=${x} near edge of width ${vbW}`);
      assert.ok(y >= 16 && y <= vbH - 10, `${fig.figureNumber} text y=${y} near edge of height ${vbH}`);
    }
  }
});

test('Paper 15 Separate 2-page Synthese Title Page PDF & Blind Review Body PDF compliance', async () => {
  ensureNodeImageStubHook();
  const {
    buildSyntheseTitlePagePdfDocument,
    buildSynthesePdfDocument
  } = await import('../utils/generateSynthesePaperPdf.ts');
  const titleDoc = await buildSyntheseTitlePagePdfDocument();
  assert.equal(titleDoc.getNumberOfPages(), 2, 'Separate Synthese Title Page PDF must be strictly 2 pages');

  const extractPdfPageText = (ops: string[] | undefined): string =>
    [...(ops ?? []).join('\n').matchAll(/\(([^)\\]*(?:\\.[^)\\]*)*)\)\s*Tj/g)]
      .map((m) => m[1].replace(/\\([()\\])/g, '$1'))
      .join('');

  const titlePages = (titleDoc as unknown as { internal: { pages: string[][] } }).internal.pages;
  const page1Text = extractPdfPageText(titlePages[1]);
  const page2Text = extractPdfPageText(titlePages[2]);

  assert.ok(page1Text.includes('marlonbulaquena@proton.me'), 'Page 1 must list marlonbulaquena@proton.me');
  assert.ok(page1Text.includes('Corresponding Author'), 'Page 1 must designate Corresponding Author');
  assert.ok(page1Text.includes('Bulaque'), 'Page 1 must include Marlon Bulaqueña');
  assert.ok(!page1Text.includes('Chapter 1'), 'Title Page PDF must contain zero manuscript body');

  assert.ok(page2Text.includes('Declarations'), 'Page 2 must contain Declarations heading');
  assert.ok(page2Text.includes('Funding'), 'Page 2 must include Funding');
  assert.ok(page2Text.includes('Not applicable.'), 'Page 2 Funding must say Not applicable.');
  assert.ok(page2Text.includes('Competing Interests'), 'Page 2 must include Competing Interests');
  assert.ok(page2Text.includes('Acknowledgements'), 'Page 2 must include Acknowledgements');
  assert.ok(page2Text.includes('Data'), 'Page 2 must include Data & Code Availability');
  assert.ok(!page2Text.includes('References'), 'Declarations page must contain no manuscript body');

  const blindDoc = await buildSynthesePdfDocument(undefined, { blind: true });
  assert.ok(blindDoc.getNumberOfPages() > 20, 'Blind Review Body PDF should render full manuscript');
  const blindPages = (blindDoc as unknown as { internal: { pages: string[][] } }).internal.pages;
  const allBlindText = blindPages.slice(1).map((p) => extractPdfPageText(p)).join('\n');

  assert.ok(!allBlindText.includes('marlonbulaquena@proton.me'), 'Blind PDF must redact corresponding email');
  assert.ok(!allBlindText.includes('walter.goldberger@yale.edu'), 'Blind PDF must redact legacy email');
  assert.ok(!allBlindText.includes('Jean-Charles Tassan'), 'Blind PDF must redact author names');
  assert.ok(!allBlindText.includes('Wilson John Sterking Lauret'), 'Blind PDF must redact author names');
  assert.ok(!allBlindText.includes('Walter Goldberger'), 'Blind PDF must redact author names');
  assert.ok(!allBlindText.includes('Université d’Orléans'), 'Blind PDF must redact affiliation');
  assert.ok(!allBlindText.includes('Sloane Physics Laboratory'), 'Blind PDF must redact affiliation');
  assert.ok(!allBlindText.includes('0000-000'), 'Blind PDF must redact ORCIDs');
  assert.ok(!allBlindText.includes('Article Roadmap'), 'Blind PDF must omit Article Roadmap');
  assert.ok(!allBlindText.includes('Lean 4'), 'Blind PDF must omit Lean 4');
  assert.ok(allBlindText.includes('Table 1'), 'Blind PDF must include Table 1');
  assert.ok(allBlindText.includes('Table 7'), 'Blind PDF must include Table 7');
  assert.ok(allBlindText.includes('Table 11'), 'Blind PDF must include Table 11');
  assert.ok(allBlindText.includes('Table 15'), 'Blind PDF must include Table 15');
  assert.ok(allBlindText.includes('Table 19'), 'Blind PDF must include Table 19');
  assert.ok(!allBlindText.includes('Table 20'), 'Blind PDF must not include Table 20');
  assert.ok(!/\bTable (?:A\.0|1\.1|3\.0|4\.0|7\.2|8\.4)\b/.test(allBlindText), 'Blind PDF must not emit legacy Table labels');
});

test('Paper 15 60-expert / 250-recommendation panel integrity and 1-20 perfect remediation totals', () => {
  assert.equal(P15_EXPERT_60_PROFILES.length, 60);
  assert.equal(P15_RECOMMENDATIONS_250.length, 250);
  assert.equal(P15_SUBPANEL_60_SUMMARIES.length, 10);

  const expertIds = new Set(P15_EXPERT_60_PROFILES.map((e) => e.expertId));
  const recIds = new Set(P15_RECOMMENDATIONS_250.map((r) => r.recommendationId));
  assert.equal(expertIds.size, 60);
  assert.equal(recIds.size, 250);
  assert.equal(P15_EXPERT_60_PROFILES[0].expertId, 'E15-001');
  assert.equal(P15_EXPERT_60_PROFILES[59].expertId, 'E15-060');
  assert.equal(P15_RECOMMENDATIONS_250[0].recommendationId, 'REC15-001');
  assert.equal(P15_RECOMMENDATIONS_250[249].recommendationId, 'REC15-250');

  for (const ex of P15_EXPERT_60_PROFILES) {
    assert.equal(ex.maxScore, 20);
    assert.ok(ex.scoreBefore >= 1 && ex.scoreBefore < 20);
    assert.equal(ex.scoreAfter, 20.0);
    assert.ok(ex.recommendationIds.length === 4 || ex.recommendationIds.length === 5);
  }
  for (const sp of P15_SUBPANEL_60_SUMMARIES) {
    assert.equal(sp.expertCount, 6);
    assert.equal(sp.recCount, 25);
    assert.equal(sp.maxScore, 120);
    assert.equal(sp.scoreAfter, 120.0);
    assert.equal(sp.pctAfter, 100.0);
  }
  assert.equal(P15_PANEL_60_TOTALS.totalExperts, 60);
  assert.equal(P15_PANEL_60_TOTALS.totalRecommendations, 250);
  assert.equal(P15_PANEL_60_TOTALS.appliedCount, 250);
  assert.equal(P15_PANEL_60_TOTALS.maxScore, 1200);
  assert.equal(P15_PANEL_60_TOTALS.scoreAfter, 1200.0);
  assert.equal(P15_PANEL_60_TOTALS.pctAfter, 100.0);

  const mdReport = buildPanel60P15MarkdownReport();
  assert.ok(mdReport.includes('E15-060'));
  assert.ok(mdReport.includes('REC15-250'));
  assert.ok(mdReport.includes('1200.0 / 1200 (100.0%'));
});

test('Paper 15 10-expert journal selection panel, 8-journal matrix, and 56 Synthese upgrades integrity', () => {
  assert.equal(P15_JOURNAL_CANDIDATES.length, 8);
  assert.equal(P15_JOURNAL_CANDIDATES[0].rank, 1);
  assert.equal(P15_JOURNAL_CANDIDATES[0].journal, 'Synthese');
  assert.equal(P15_JOURNAL_CANDIDATES[0].verdict, 'RECOMMENDED #1');
  for (let i = 1; i < P15_JOURNAL_CANDIDATES.length; i++) {
    assert.ok(
      P15_JOURNAL_CANDIDATES[0].totalScore > P15_JOURNAL_CANDIDATES[i].totalScore,
      'Synthese must outscore every alternative journal'
    );
  }

  assert.equal(P15_JOURNAL_EXPERTS_10.length, 10);
  const expertIds = new Set(P15_JOURNAL_EXPERTS_10.map((e) => e.expertId));
  assert.equal(expertIds.size, 10);
  assert.equal(P15_JOURNAL_EXPERTS_10[0].expertId, 'J15-01');
  assert.equal(P15_JOURNAL_EXPERTS_10[9].expertId, 'J15-10');
  for (const ex of P15_JOURNAL_EXPERTS_10) {
    assert.ok(ex.recommendedJournal.includes('Synthese'));
    assert.ok(ex.recommendationIds.length >= 5);
  }

  assert.equal(P15_JOURNAL_RECS_56.length, 56);
  const recIds = new Set(P15_JOURNAL_RECS_56.map((r) => r.recommendationId));
  assert.equal(recIds.size, 56);
  assert.equal(P15_JOURNAL_RECS_56[0].recommendationId, 'REC-J15-01');
  assert.equal(P15_JOURNAL_RECS_56[55].recommendationId, 'REC-J15-56');
  for (const r of P15_JOURNAL_RECS_56) {
    assert.equal(r.status, 'APPLIED_TO_P15_AND_VERIFIED');
    assert.ok(expertIds.has(r.expertId), `Unknown expertId on ${r.recommendationId}`);
  }

  assert.equal(P15_JOURNAL_PANEL_TOTALS.totalExperts, 10);
  assert.equal(P15_JOURNAL_PANEL_TOTALS.totalRecommendations, 56);
  assert.equal(P15_JOURNAL_PANEL_TOTALS.appliedCount, 56);

  const reportMd = buildPanel10SyntheseMarkdownReport();
  assert.ok(reportMd.includes('Synthese (Springer Nature)'));
  assert.ok(reportMd.includes('REC-J15-56'));
  assert.ok(reportMd.includes('J15-10'));
});

test('Paper 15 Synthese prose register, Focus headers, literature engagement, and zero team-45 leakage', () => {
  for (const p of SYNTHESE_PLAIN_SUMMARY) {
    assert.ok(!p.includes('!'), `Overview paragraph should not contain rhetorical exclamation mark: ${p.slice(0, 60)}`);
  }
  for (const ch of SYNTHESE_CHAPTERS) {
    for (const p of ch.chapterIntro) {
      assert.ok(!p.includes('!'), `Chapter ${ch.number} intro should not contain exclamation mark`);
    }
    for (const sub of ch.subsections) {
      for (const p of sub.paragraphs) {
        assert.ok(!p.includes('!'), `Section §${sub.number} should not contain exclamation mark: ${p.slice(0, 60)}`);
      }
    }
  }

  const html = buildSyntheseSelfContainedHtml();
  const md = buildSyntheseMarkdown();
  const tex = buildSyntheseLatex();

  assert.ok(html.includes('<nav class="toc-nav"'));
  assert.ok(html.includes('Scope &amp; Architecture'));
  assert.ok(html.includes('class="sub-focus"'));
  assert.ok(md.includes('## Contents'));
  assert.ok(md.includes('## Scope & Architecture'));
  assert.ok(md.includes('*Focus:*'));
  assert.ok(tex.includes('\\usepackage{amsthm}'));
  assert.ok(tex.includes('Scope and Architecture'));
  assert.ok(tex.includes('\\textit{Focus:'));

  for (const [label, blob] of [
    ['HTML', html],
    ['Markdown', md],
    ['LaTeX', tex]
  ] as const) {
    for (const marker of ['Landauer', 'Buchholz', 'Dowker', 'Non-Fullness', 'Zahavi', 'Metzinger', 'Strawson', 'Shoemaker', 'Takesaki', 'Connes', 'Haagerup', 'Fewster', 'Verch', 'Friedman']) {
      assert.ok(blob.includes(marker), `${label} export missing philosophical rigor marker: ${marker}`);
    }
    assert.ok(
      !/\b(45-expert|team-45|REF-45-\d+|300 recommendations|T45-\d+)\b/i.test(blob),
      `${label} export must remain free of Team 45 metadata`
    );
  }
});

test('Paper 15 45-expert refinement team, 3 divisions, and 300 applied recommendations integrity', () => {
  assert.equal(P15_TEAM45_DIVISIONS.length, 3);
  for (const div of P15_TEAM45_DIVISIONS) {
    assert.equal(div.expertCount, 15);
    assert.equal(div.recommendationCount, 100);
    assert.equal(div.appliedCount, 100);
  }

  assert.equal(P15_TEAM45_EXPERTS.length, 45);
  const expertIds = new Set(P15_TEAM45_EXPERTS.map((e) => e.expertId));
  assert.equal(expertIds.size, 45);
  assert.equal(P15_TEAM45_EXPERTS[0].expertId, 'T45-01');
  assert.equal(P15_TEAM45_EXPERTS[44].expertId, 'T45-45');

  let totalAssigned = 0;
  for (const ex of P15_TEAM45_EXPERTS) {
    assert.ok(ex.name.length > 4);
    assert.ok(ex.affiliation.length > 4);
    assert.ok(ex.recommendationIds.length === 6 || ex.recommendationIds.length === 7);
    totalAssigned += ex.recommendationIds.length;
  }
  assert.equal(totalAssigned, 300);

  assert.equal(P15_TEAM45_RECS_300.length, 300);
  const recIds = new Set(P15_TEAM45_RECS_300.map((r) => r.recommendationId));
  const titles = new Set(P15_TEAM45_RECS_300.map((r) => r.title));
  assert.equal(recIds.size, 300);
  assert.equal(titles.size, 300, 'All 300 recommendations must have unique titles');
  assert.equal(P15_TEAM45_RECS_300[0].recommendationId, 'REF-45-001');
  assert.equal(P15_TEAM45_RECS_300[299].recommendationId, 'REF-45-300');

  for (const rec of P15_TEAM45_RECS_300) {
    assert.equal(rec.status, 'APPLIED_AND_VERIFIED');
    assert.ok(expertIds.has(rec.expertId), `Unknown expertId ${rec.expertId}`);
    assert.ok(rec.appliedRefinement.length > 20);
  }

  assert.equal(P15_TEAM45_TOTALS.totalExperts, 45);
  assert.equal(P15_TEAM45_TOTALS.totalDivisions, 3);
  assert.equal(P15_TEAM45_TOTALS.totalRecommendations, 300);
  assert.equal(P15_TEAM45_TOTALS.appliedCount, 300);

  const report = buildTeam45SyntheseMarkdownReport();
  assert.ok(report.includes('T45-45'));
  assert.ok(report.includes('REF-45-300'));
  assert.ok(report.includes('300 / 300 (100.0%)'));
});
