/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Deterministic Verification Suite for Paper 15 Programme (Synthese Journal):
 * - Paper I (Synthese): "Where (and Structurally Who) Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Absence"
 * - Paper II (Companion Formal Apparatus): S4H-TI Actualist Logic, AQFT Split Collars, Helstrom–Englert & Categories
 * - Paper III (Companion Experimental-Design Note): Prospective Protocols E1–E4
 *
 * Audits:
 * - 40-Shade Color Palette integrity
 * - Formal philosophical-logic & S4 reductio evaluators across A1-A4 and 4 traditions
 * - Verified partial-order S4 countermodels, BF/CBF blocking, and A4 =>_phys A3 stratification
 * - ISO 7064 Mod 11-2 ORCID verification across all author records
 * - 6-Chapter Paper I completeness (§§1–14), 2 Appendices (A–B), and sequential Tables 1–15
 * - Per-paper scoped 1-to-1 bibliography parity (153 / 66 / 7) & zero uncited orphans
 * - Zero stale cross-references (Box 1–2 / Table 7 / Table 9 / Table 11 / Tables 5–8) & zero "!" in prose
 * - 7-bit ASCII LaTeX parity, 9 Vector Figures (Figs 1–8 Paper I, Fig 9 Paper II), Blind PDF & Title Page PDF
 * - 50-Expert Synthese Publishability Audit Panel (S15-01..S15-50, SYN15-001..SYN15-200)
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
  SYNTHESE_PLAIN_SUMMARY,
  SYNTHESE_SUBMISSION_PROFILE,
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
  SYNTHESE_REFERENCES,
  getPaperOneCorpusText
} from '../types/synthesePaperData.ts';
import {
  getPaperReferences,
  PAPER_15_COMPANION_PAPERS
} from '../types/syntheseCompanionPapers.ts';
import { register } from 'node:module';
import { SYNTHESE_FIGURES } from '../types/synthesePaperFigures.ts';
import {
  buildSyntheseSelfContainedHtml,
  buildSyntheseMarkdown,
  buildSyntheseLatex
} from '../utils/generateSynthesePaperExports.ts';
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
import {
  P15_EXPERT_50_PROFILES,
  P15_RECOMMENDATIONS_200_SYN,
  P15_SUBPANEL_50_SUMMARIES,
  P15_PANEL_50_TOTALS,
  buildPanel50P15SyntheseMarkdownReport
} from '../types/panel50P15SyntheseReview.ts';
import {
  P15_STRESS60_EXPERTS,
  P15_STRESS400_RECS,
  P15_STRESS60_SUBPANELS,
  P15_STRESS60_TOTALS,
  buildPanel60Stress400MarkdownReport
} from '../types/panel60Stress400SyntheseReview.ts';

let assetHookRegistered = false;
function ensureNodeImageStubHook(): void {
  if (assetHookRegistered) return;
  assetHookRegistered = true;
  const hook =
    'export async function load(u, c, n) { if (/\\.(jpg|jpeg|png|webp|svg)$/i.test(u)) return { format: "module", shortCircuit: true, source: "export default \\"stub.img\\";" }; return n(u, c); }';
  register(`data:text/javascript,${encodeURIComponent(hook)}`);
}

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

test('Philosophical logic evaluator enforces A1-A4 profiles, Table 10 links, and tradition bridges', () => {
  const full = {
    perspectivalImmanence: true,
    relationalParity: true,
    operationalBoundary: true,
    asymmetricSelfAffection: true
  };

  const resolved = evaluatePhilosophicalConsistency(full, 'phenomenology');
  assert.equal(resolved.consistentSynthesis, true);
  assert.equal(resolved.axiomsSatisfiedCount, 4);
  assert.equal(resolved.paradoxStatus, 'Consistent Constitutive Profile (A1–A4)');
  assert.equal(resolved.triggeredReductios.length, 0);
  assert.equal(resolved.violatesStratification, false);
  assert.ok(resolved.formalInferenceChain.length >= 4);

  const dropA1 = evaluatePhilosophicalConsistency({ ...full, perspectivalImmanence: false }, 'quantum-foundations');
  assert.equal(dropA1.consistentSynthesis, false);
  assert.equal(dropA1.paradoxStatus, 'Reductio: Conditional Self-Ground Regress (¬A1)');
  assert.equal(dropA1.triggeredReductios.length, 1);
  assert.equal(dropA1.matchingCountermodel, 'M_~A1 (Externalized Laplacian Toy Frame · Table 10)');
  assert.ok(dropA1.formalInferenceChain.join(' ').includes('Prior(o₁, o₀)'));

  const dropA2 = evaluatePhilosophicalConsistency({ ...full, relationalParity: false }, 'phenomenology');
  assert.equal(dropA2.paradoxStatus, 'Solitary Observer Profile (Def. 1 without Public A2)');
  assert.equal(dropA2.matchingCountermodel, 'M_~A2 (Solitary Co-World Bubble W₂={w₀} · Table 10)');
  assert.ok(dropA2.formalInferenceChain.join(' ').includes('Equiv_inv'));

  const dropA3 = evaluatePhilosophicalConsistency({ ...full, operationalBoundary: false }, 'systems-enaction');
  assert.equal(dropA3.paradoxStatus, 'Reductio: Continuum Register Collapse (¬A3)');
  assert.equal(dropA3.violatesStratification, true);
  assert.equal(dropA3.matchingCountermodel, 'M_~A3 (Cut-Free Type III₁ Continuum Field · Table 10)');
  assert.ok(dropA3.formalInferenceChain.join(' ').includes('Fewster & Verch'));

  const modelNotA3 = evaluatePhilosophicalConsistency({ ...full, operationalBoundary: false, asymmetricSelfAffection: false }, 'systems-enaction');
  assert.equal(modelNotA3.violatesStratification, false);
  assert.equal(modelNotA3.matchingCountermodel, 'M_~A3 (Cut-Free Type III₁ Continuum Field · Table 10)');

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
  assert.equal(dropA4.paradoxStatus, 'Reductio: Punctual Speed-Limit Collapse (¬A4)');
  assert.equal(dropA4.violatesStratification, false);
  assert.equal(dropA4.matchingCountermodel, 'M_~A4 (Adynamical Blockworld Slice [t, t] · Table 10)');
  assert.ok(dropA4.formalInferenceChain.join(' ').includes('Seifert (2012)'));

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
      assert.ok(bridge.deductiveBridge.includes('⊢') || bridge.deductiveBridge.includes('⇒'));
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
  assert.ok(pointCollapse.bandClassification.includes('Zero-Width Slice'));

  for (const src of ['Phen', 'Quant', 'Sys'] as const) {
    const sit = evaluateSitFunctor(src);
    assert.ok(sit.objectsDefinition.startsWith('Ob('));
    assert.ok(sit.morphismsDefinition.startsWith('Hom('));
    assert.equal(sit.axiomMappings.length, 4);
    assert.ok(sit.functorLaws.join(' ').includes('∘') || sit.functorLaws.join(' ').includes('id_'));
  }

  const summary = computeMatrixSummary(SYNTHESE_32_MATRIX);
  assert.equal(summary.totalPositions, 30);
  assert.ok(summary.fullConvergenceCount > 0 && summary.fullConvergenceCount <= 30);
  for (const ax of ['a1', 'a2', 'a3', 'a4'] as const) {
    const c = summary.axiomCounts[ax];
    assert.equal(c.full + c.partial + c.anomaly, 30);
  }

  const statNoGo = evaluateNoGoTheorem51(0.85, 0.714);
  assert.equal(statNoGo.statisticalClauseTriggered, true);
  assert.equal(statNoGo.deterministicSatisfied, false);
  assert.ok(Math.abs(statNoGo.statisticalLowerBound - 0.7) < 1e-6);
  assert.equal(statNoGo.doplicherLongoSplitRequired, true);
  assert.ok(statNoGo.verdict.includes('Theorem 2 Complementarity Bound'));

  const detNoGo = evaluateNoGoTheorem51(1.0, 0.0);
  assert.equal(detNoGo.deterministicSatisfied, true);
  assert.equal(detNoGo.statisticalClauseTriggered, true);
  assert.equal(detNoGo.statisticalLowerBound, 1.0);
  assert.ok(detNoGo.verdict.includes('Theorem 2 Deterministic Limit'));

  const nullNoGo = evaluateNoGoTheorem51(0.4, 0.0);
  assert.equal(nullNoGo.statisticalClauseTriggered, false);
  assert.equal(nullNoGo.deterministicSatisfied, false);
  assert.equal(nullNoGo.statisticalLowerBound, 0);
  assert.ok(nullNoGo.verdict.includes('Zero Which-Way Distinguishability'));
});

test('Paper 15 Split 6-Chapter Synthese manuscript (§§1-14), honest word count, 30-row matrix, and philosophical depth', () => {
  assert.equal(SYNTHESE_META.authors.length, 5);
  assert.ok(!SYNTHESE_META.authors.some((a) => /Chatterjee/i.test(a.name)), 'Rupak Chatterjee must be omitted from Paper 15 authors');
  assert.equal(SYNTHESE_ABSTRACT.length, 1);
  assert.equal(SYNTHESE_CHAPTERS.length, 6);
  for (let idx = 0; idx < SYNTHESE_CHAPTERS.length; idx++) {
    assert.equal(SYNTHESE_CHAPTERS[idx].id, `chapter-${idx + 1}`);
    assert.ok(SYNTHESE_CHAPTERS[idx].epigraph.trim().length > 10);
  }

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
    mainProseWords >= 6500 && mainProseWords <= 8500,
    `Standalone Synthese prose word count (${mainProseWords}) must stay within article budget (~7,200 words)`
  );
  assert.ok(SYNTHESE_SUBMISSION_PROFILE.estimatedWordCount.includes('7,200'));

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
  assert.equal(SYNTHESE_SORT_SIGNATURE.length, 7);
  assert.equal(TABLE_1_1_OBSERVER_TAXONOMY.length, 6);
  assert.equal(TABLE_3_0_RUPTURE_TYPES.length, 6);
  assert.equal(TABLE_4_0_CUT_TAXONOMY.length, 3);
  assert.equal(TABLE_6_2_MODEL_DISCRIMINATION.length, 4);
  assert.equal(SYNTHESE_NOTATION_TABLE.length, 7);
  assert.equal(TABLE_8_4_AUXILIARY_ASSUMPTIONS.length, 4);
  for (const row of TABLE_8_4_AUXILIARY_ASSUMPTIONS) {
    assert.ok(row.interdependenceNote.length > 15);
  }
  assert.equal(SYNTHESE_32_MATRIX.length, 30);
  for (let n = 0; n < 30; n++) {
    const row = SYNTHESE_32_MATRIX[n];
    assert.match(row.section, /^§\d+/);
    for (const v of [row.a1, row.a2, row.a3, row.a4]) {
      assert.ok(v === '✓' || v === '✗' || v === 'partial');
    }
  }

  const chapter1 = SYNTHESE_CHAPTERS[0];
  const ch1Text = [...chapter1.chapterIntro, ...chapter1.subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(ch1Text.includes('Chapter 1') && ch1Text.includes('Chapter 6'), 'Ch. 1 intro must provide 6-chapter roadmap');
  assert.ok(ch1Text.includes('Wittgenstein'), 'Ch. 1 must engage Wittgenstein Tractatus');
  assert.ok(ch1Text.includes('Kim’s (1998)') && ch1Text.includes('Sider’s (2001)'), 'Ch. 1 must engage Kim & Sider');
  assert.ok(ch1Text.includes('Parfit’s (1984)') && ch1Text.includes('Frankish’s (2016)') && ch1Text.includes('Schwitzgebel’s (2008)'), 'Ch. 1 §2.3 must engage Parfit, Frankish & Schwitzgebel');
  assert.ok(ch1Text.includes('Putnam’s (1981)'), 'Ch. 1 §3.2 must engage Putnam BIV skepticism');
  assert.ok(ch1Text.includes('Definitions 1–2') && !ch1Text.includes('Box 1–2'), 'Ch. 1 must say Definitions 1–2 rather than Box 1–2');
  assert.ok(ch1Text.includes('Breuer 1995') && ch1Text.includes('Gödelian') && ch1Text.includes('Tarskian'), 'Ch. 1 must distinguish Gödelian/Tarskian vs. Breuer bounds');
  assert.ok(ch1Text.includes('Anscombe (1975)') && ch1Text.includes('Castañeda (1966)') && ch1Text.includes('Cappelen & Dever'));
  assert.ok(ch1Text.includes('Quine’s (1951)') && ch1Text.includes('confirmational holism'), 'Ch. 1 must answer Quinean Confirmational Holism');
  assert.ok(ch1Text.includes('### 3.2'), 'Ch. 1 must include §3.2 Confirmational Holism subsection');

  const ch2Text = [...SYNTHESE_CHAPTERS[1].chapterIntro, ...SYNTHESE_CHAPTERS[1].subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(!ch2Text.includes('Table 9'), '§5 must point to Table 4, not stale Table 9');
  assert.ok(ch2Text.includes('Table 4'));

  const ch3Text = [...SYNTHESE_CHAPTERS[2].chapterIntro, ...SYNTHESE_CHAPTERS[2].subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(!ch3Text.includes('Table 9'), '§8 must point to Table 4, not stale Table 9');
  assert.ok(ch3Text.includes('Dignāga') && ch3Text.includes('Dharmakīrti') && ch3Text.includes('Candrakīrti') && ch3Text.includes('Zhuangzi'));
  assert.ok(ch3Text.includes('Longino’s (1990)') && ch3Text.includes('Fricker’s (2007)'), '§7 must engage Longino & Fricker');

  const ch4Text = [...SYNTHESE_CHAPTERS[3].chapterIntro, ...SYNTHESE_CHAPTERS[3].subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(!ch4Text.includes('Tables 10–12'), '§11 must point to Table 7, not stale Tables 10–12');
  assert.ok(ch4Text.includes('C1') && ch4Text.includes('C4') && ch4Text.includes('Zero empirical data'));

  const ch5Text = [...SYNTHESE_CHAPTERS[4].chapterIntro, ...SYNTHESE_CHAPTERS[4].subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(ch5Text.includes('Tables 8–10') && !ch5Text.includes('Tables 5–8'), 'Ch. 5 must announce Tables 8–10');
  assert.ok(ch5Text.includes('Table 10') && !ch5Text.includes('Table 7'), '§13 must cite Table 10 rather than Table 7');

  const conclusionText = SYNTHESE_CHAPTERS[5].subsections.find((s) => s.number === '14')?.paragraphs.join(' ') ?? '';
  assert.ok(!conclusionText.includes('Table 11'), '§14 must point to Table 7, not Table 11');
  assert.ok(conclusionText.includes('Summary of What Is Established vs. Left Open'));
  assert.ok(!/mind[- ]?blowing/i.test(conclusionText), 'Conclusion must never use the phrase mind-blowing');
  assert.ok(!conclusionText.includes('!'), 'Conclusion must not contain exclamation marks');

  const expectedSections = Array.from({ length: 14 }, (_, i) => String(i + 1));
  const actualSections = SYNTHESE_CHAPTERS.flatMap((ch) => ch.subsections.map((s) => s.number));
  assert.deepEqual(actualSections, expectedSections);

  assert.equal(SYNTHESE_INDEPENDENCE_MODELS.length, 4);
  assert.equal(SYNTHESE_APPENDICES.length, 2);
  assert.equal(SYNTHESE_APPENDICES[0].letter, 'A');
  assert.equal(SYNTHESE_APPENDICES[0].fitchProofLines?.length, 10, 'Appendix A must carry full 10-line Fitch proof self-contained');
  assert.ok(!SYNTHESE_APPENDICES[0].paragraphs.join(' ').includes('Table 7'), 'Appendix A must cite Table 10, not Table 7');
  assert.equal(SYNTHESE_APPENDICES[1].letter, 'B');
  assert.equal(SYNTHESE_REFERENCES.length, 169);
  assert.ok(SYNTHESE_REFERENCES.some((r) => r.citation.includes('Quine, W. V. O. (1951)')));
  assert.ok(SYNTHESE_REFERENCES.some((r) => r.citation.includes('Kim, J. (1998)')));
  assert.ok(SYNTHESE_REFERENCES.some((r) => r.citation.includes('Fricker, M. (2007)')));
});

test('Per-paper bibliography scoping (Paper 1=164, Paper II=66, Paper III=10) with 100% 1-to-1 citation parity and zero master orphans', () => {
  const r1 = getPaperReferences('paper-1');
  const r2 = getPaperReferences('paper-2');
  const r3 = getPaperReferences('paper-3');

  assert.equal(r1.length, 164);
  assert.equal(r2.length, 66);
  assert.equal(r3.length, 10);

  // Sequential 1..N renumbering check
  for (const list of [r1, r2, r3]) {
    list.forEach((entry, i) => assert.equal(entry.id, i + 1));
  }

  // Union of all 3 papers covers every entry of master 169-item pool (0 orphans anywhere)
  const usedAnywhere = new Set([...r1, ...r2, ...r3].map((r) => r.citation));
  assert.equal(usedAnywhere.size, SYNTHESE_REFERENCES.length);

  // Every inline Author (Year) and Author et al. (Year) resolves cleanly in its own paper
  const p1Corpus = getPaperOneCorpusText();
  for (const pid of ['paper-1', 'paper-2', 'paper-3'] as const) {
    const refs = getPaperReferences(pid);
    const text =
      pid === 'paper-1'
        ? p1Corpus
        : [
            ...PAPER_15_COMPANION_PAPERS[pid].abstract,
            PAPER_15_COMPANION_PAPERS[pid].scopeNote,
            ...PAPER_15_COMPANION_PAPERS[pid].chapters.flatMap((c) => [
              ...c.chapterIntro,
              ...c.subsections.flatMap((s) => [...s.paragraphs, s.theoremBox?.statement ?? ''])
            ]),
            ...(PAPER_15_COMPANION_PAPERS[pid].experimentSpecs?.map((e) => `${e.platform} ${e.measuredObservables}`) ?? [])
          ].join(' ');
    const cites = [...text.matchAll(/([A-Z][a-zA-Zéèêëíìîïóòôöúùûüāīūṇśṣṭ-]+)\s*\((\d{4}[a-z]?)\)/g)];
    for (const [, auth, yr] of cites) {
      if (['Theorem', 'Table', 'Lemma', 'Proposition', 'Definition', 'Appendix', 'Chapter', 'Figure', 'Schema', 'Section'].includes(auth)) continue;
      assert.ok(refs.some((r) => r.citation.includes(auth) && r.citation.includes(yr)), `${pid} missing ref for ${auth} (${yr})`);
    }
  }
});

test('Standalone Synthese Paper 1 HTML, Markdown, and Pure 7-bit ASCII LaTeX exports contain sequential Tables 1-15, Fitch proof, & zero companion/panel leakage', () => {
  const html = buildSyntheseSelfContainedHtml('paper-1');
  const md = buildSyntheseMarkdown('paper-1');
  const tex = buildSyntheseLatex('paper-1');
  const corpus = getPaperOneCorpusText();

  assert.ok(!html.includes('Symbolic Form:'));
  assert.ok(!html.includes('Plain Equation:'));
  assert.ok(html.includes('Chapter 1:') && html.includes('Chapter 6:') && !html.includes('Chapter 7:'));
  assert.ok(html.includes('Declarations &amp; References (164)'));
  assert.ok(html.includes('01 | ') && html.includes('SynPresup(o') && html.includes('Theorem 1 · Conditional Regress'), 'Paper 1 HTML must include Appendix A Fitch proof');

  assert.ok(md.includes('## Chapter 1:') && md.includes('## Chapter 6:') && !md.includes('## Chapter 7:'));
  assert.ok(md.includes('Declarations & References (164)'));
  assert.ok(md.includes('01 | ') && md.includes('SynPresup(o') && md.includes('Theorem 1 · Conditional Regress'), 'Paper 1 Markdown must include Appendix A Fitch proof');

  assert.ok(!/[^\x00-\x7F]/.test(tex), 'LaTeX export must remain strictly 7-bit ASCII');
  assert.ok(!/\\sqrt\s*\(/.test(tex), 'Zero unbraced \\sqrt(...) allowed in LaTeX');
  assert.ok(tex.includes('\\begin{document}') && tex.includes('\\end{document}'));
  assert.ok(tex.includes('\\section{Chapter 1:') && tex.includes('\\section{Chapter 6:') && !tex.includes('\\section{Chapter 7:'));
  assert.ok(tex.includes('01 | ') && tex.includes('SynPresup(o') && tex.includes('Conditional Regress'), 'Paper 1 LaTeX must include Appendix A Fitch proof');

  // Check Paper II & III LaTeX are also 7-bit ASCII and scoped correctly
  for (const pid of ['paper-2', 'paper-3'] as const) {
    const cTex = buildSyntheseLatex(pid);
    assert.ok(!/[^\x00-\x7F]/.test(cTex), `${pid} LaTeX must be strict 7-bit ASCII`);
    assert.ok(cTex.includes('\\begin{thebibliography}'));
  }

  for (const [label, blob] of [
    ['Corpus', corpus],
    ['HTML', html],
    ['Markdown', md],
    ['LaTeX', tex]
  ] as const) {
    assert.ok(blob.includes('Declarations') || label === 'Corpus', `${label} missing Declarations`);
    assert.ok(blob.includes('Quine'), `${label} missing Quine (1951)`);
    assert.ok(blob.includes('Wittgenstein'), `${label} missing Wittgenstein`);
    assert.ok(blob.includes('Table 15'), `${label} missing Table 15`);
    assert.ok(!blob.includes('Table 16'), `${label} should end at Table 15 in Paper 1`);
    assert.ok(!blob.includes('Box 1–2') && !blob.includes('Box 1--2'), `${label} leaked stale Box 1-2 ref`);

    const visibleText = blob.replace(/<!--[\s\S]*?-->/g, '');
    assert.ok(
      !/\b(Paper\s+(?:I|II|III)|Companion\s+Paper|Three-Part|Three-Paper|Cross-Paper)\b/i.test(visibleText),
      `${label} must omit any mention of Paper I/II/III or companion papers`
    );
    assert.ok(
      !/\b(50-expert|60-expert|45-expert|200 recommendations|250 recommendations|300 recommendations|400 recommendations|stress[- ]?test|syn15-\d+|str15-\d+|rec15-\d+|rec-j15-\d+|ref-45-\d+|sub-panel|team-45)\b/i.test(visibleText),
      `${label} export leaked forbidden review terminology`
    );
    assert.ok(!/\b(?:review|expert|referee|advisory|audit)\s+panel\b/i.test(visibleText), `${label} export must not contain referee panel language`);
  }

  // Brace balance check in Paper 1 LaTeX
  const stripped = tex.replace(/\\[{}$]/g, '');
  let braceDepth = 0;
  for (const ch of stripped) {
    if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth--;
    assert.ok(braceDepth >= 0, 'Unmatched closing brace in LaTeX');
  }
  assert.equal(braceDepth, 0, 'Unclosed opening brace in LaTeX');
});

test('Paper 15 contains 8 sequential vector Figure 1..8 full-page A4 illustrations (Paper 1 white scientific ink; Papers II-III dark plates)', async () => {
  ensureNodeImageStubHook();
  const { SYNTHESE_PLATES, SYNTHESE_FIGURE_PLATE_IMAGES } = await import('../components/SynthesePaperFigures.tsx');
  assert.equal(SYNTHESE_FIGURES.length, 8);
  assert.equal(SYNTHESE_PLATES.length, 0);
  assert.equal(Object.keys(SYNTHESE_FIGURE_PLATE_IMAGES).length, 0);

  const p1Figs = SYNTHESE_FIGURES.filter((f) => f.paperId === 'paper-1');
  const p2Figs = SYNTHESE_FIGURES.filter((f) => f.paperId === 'paper-2');
  const p3Figs = SYNTHESE_FIGURES.filter((f) => f.paperId === 'paper-3');
  assert.equal(p1Figs.length, 2);
  assert.equal(p2Figs.length, 4);
  assert.equal(p3Figs.length, 2);

  const allowedLightHexes = new Set(['#FFFFFF', '#000000', '#1E293B', '#CBD5E1', '#08182E', '#0B203B', '#0F294A', '#14335A', '#1B3F6C', '#F0F6FA']);
  const allowedDarkHexes = new Set(['#08182E', '#F0F6FA', ...PALETTE_40_SHADES.map((s) => s.hex.toUpperCase())]);
  for (const fig of SYNTHESE_FIGURES) {
    const vb = fig.svgMarkup.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vb, `${fig.figureNumber} missing viewBox`);
    const vbW = Number(vb[1]);
    const vbH = Number(vb[2]);
    assert.ok(Math.abs(vbW / vbH - 210 / 297) < 0.02);

    const hexColors = new Set([...fig.svgMarkup.matchAll(/#[0-9A-Fa-f]{6}/g)].map((m) => m[0].toUpperCase()));
    if (fig.paperId === 'paper-1') {
      assert.equal(fig.theme, 'light-scientific');
      assert.ok(hexColors.has('#FFFFFF'), `${fig.figureNumber} must use white background #FFFFFF`);
      assert.ok(hexColors.has('#000000'), `${fig.figureNumber} must use black ink #000000`);
      assert.ok(hexColors.has('#14335A'), `${fig.figureNumber} must use dark blue ink #14335A`);
      assert.ok(!hexColors.has('#08182E'), `${fig.figureNumber} must not use dark-navy #08182E ground`);
      const visibleSvg = fig.svgMarkup.replace(/<!--[\s\S]*?-->/g, '');
      assert.ok(!visibleSvg.includes('!'), `${fig.figureNumber} must contain zero exclamation marks`);
      assert.ok(!/\b(Paper\s+(?:I|II|III)|Companion\s+Paper)\b/i.test(visibleSvg + ' ' + fig.caption));
      for (const hex of hexColors) {
        assert.ok(allowedLightHexes.has(hex), `${fig.figureNumber} unexpected color hex ${hex}`);
      }
    } else {
      assert.ok(hexColors.has('#08182E'));
      assert.ok(hexColors.has('#F0F6FA'));
      for (const hex of hexColors) {
        assert.ok(allowedDarkHexes.has(hex), `${fig.figureNumber} off-palette hex ${hex}`);
      }
    }
  }
});

test('Paper 15 Separate 2-page Synthese Title Page PDF & Blind Review Body PDF compliance', async () => {
  ensureNodeImageStubHook();
  const {
    buildSyntheseTitlePagePdfDocument,
    buildSynthesePdfDocument
  } = await import('../utils/generateSynthesePaperPdf.ts');
  const titleDoc = await buildSyntheseTitlePagePdfDocument(undefined, 'paper-1');
  assert.equal(titleDoc.getNumberOfPages(), 2, 'Separate Synthese Title Page PDF must be strictly 2 pages');

  const extractPdfPageText = (ops: string[] | undefined): string =>
    [...(ops ?? []).join('\n').matchAll(/\(([^)\\]*(?:\\.[^)\\]*)*)\)\s*Tj/g)]
      .map((m) => m[1].replace(/\\([()\\])/g, '$1'))
      .join('');

  const titlePages = (titleDoc as unknown as { internal: { pages: string[][] } }).internal.pages;
  const page1Text = extractPdfPageText(titlePages[1]);
  const page2Text = extractPdfPageText(titlePages[2]);

  assert.ok(page1Text.includes('marlonbulaquena@proton.me'));
  assert.ok(page1Text.includes('Corresponding Author'));
  assert.ok(!page1Text.includes('Chapter 1'));
  assert.ok(page2Text.includes('Declarations') && page2Text.includes('Funding') && page2Text.includes('Not applicable.'));

  const blindDoc = await buildSynthesePdfDocument(undefined, { blind: true, paperId: 'paper-1' });
  assert.ok(blindDoc.getNumberOfPages() > 20, 'Blind Review Body PDF should render full manuscript');
  const blindPages = (blindDoc as unknown as { internal: { pages: string[][] } }).internal.pages;
  const allBlindText = blindPages.slice(1).map((p) => extractPdfPageText(p)).join('\n');

  assert.ok(!allBlindText.includes('marlonbulaquena@proton.me'));
  assert.ok(!allBlindText.includes('Jean-Charles Tassan'));
  assert.ok(!allBlindText.includes('Université d’Orléans'));
  assert.ok(!allBlindText.includes('0000-000'));
  assert.ok(allBlindText.includes('Table 1') && allBlindText.includes('Table 10') && allBlindText.includes('Table 15'));
  assert.ok(!allBlindText.includes('[165]'), 'Blind Paper 1 PDF must scope to 164 citations, not 165+');
  assert.ok(!/\b(Paper\s+(?:I|II|III)|Companion\s+Paper|Three-Part|Three-Paper|Cross-Paper)\b/i.test(allBlindText), 'Blind Paper 1 PDF must be strictly standalone');
});

test('Zero exclamation marks (!) anywhere across standalone Paper 1 prose, summary & appendices', () => {
  for (const p of SYNTHESE_PLAIN_SUMMARY) {
    assert.ok(!p.includes('!'), `Overview paragraph should not contain exclamation mark: ${p.slice(0, 60)}`);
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
  for (const app of SYNTHESE_APPENDICES) {
    for (const p of app.paragraphs) {
      assert.ok(!p.includes('!'), `Appendix ${app.letter} should not contain exclamation mark`);
    }
  }
});

test('Paper 15 50-expert Synthese publishability panel & 200 applied recommendations integrity (1,000.0 / 1,000)', () => {
  assert.equal(P15_EXPERT_50_PROFILES.length, 50);
  assert.equal(P15_RECOMMENDATIONS_200_SYN.length, 200);
  assert.equal(P15_SUBPANEL_50_SUMMARIES.length, 10);

  const expertIds = new Set(P15_EXPERT_50_PROFILES.map((e) => e.expertId));
  const recIds = new Set(P15_RECOMMENDATIONS_200_SYN.map((r) => r.recommendationId));
  assert.equal(expertIds.size, 50);
  assert.equal(recIds.size, 200);
  assert.equal(P15_EXPERT_50_PROFILES[0].expertId, 'S15-01');
  assert.equal(P15_EXPERT_50_PROFILES[49].expertId, 'S15-50');
  assert.equal(P15_RECOMMENDATIONS_200_SYN[0].recommendationId, 'SYN15-001');
  assert.equal(P15_RECOMMENDATIONS_200_SYN[199].recommendationId, 'SYN15-200');

  for (const ex of P15_EXPERT_50_PROFILES) {
    assert.equal(ex.maxScore, 20);
    assert.ok(ex.scoreBefore >= 1 && ex.scoreBefore < 20);
    assert.equal(ex.scoreAfter, 20.0);
    assert.equal(ex.recommendationIds.length, 4);
  }
  for (const sp of P15_SUBPANEL_50_SUMMARIES) {
    assert.equal(sp.expertCount, 5);
    assert.equal(sp.recCount, 20);
    assert.equal(sp.maxScore, 100);
    assert.equal(sp.scoreAfter, 100.0);
  }
  assert.equal(P15_PANEL_50_TOTALS.totalExperts, 50);
  assert.equal(P15_PANEL_50_TOTALS.totalRecommendations, 200);
  assert.equal(P15_PANEL_50_TOTALS.appliedCount, 200);
  assert.equal(P15_PANEL_50_TOTALS.maxScore, 1000);
  assert.equal(P15_PANEL_50_TOTALS.scoreAfter, 1000.0);
  assert.equal(P15_PANEL_50_TOTALS.pctAfter, 100.0);

  const report = buildPanel50P15SyntheseMarkdownReport();
  assert.ok(report.includes('S15-50'));
  assert.ok(report.includes('SYN15-200'));
  assert.ok(report.includes('1000.0 / 1000 (100.0%)'));
});

test('Standalone Synthese 60-expert philosophical stress-test panel & 400 hardening recommendations integrity (1,200.0 / 1,200)', () => {
  assert.equal(P15_STRESS60_EXPERTS.length, 60);
  assert.equal(P15_STRESS400_RECS.length, 400);
  assert.equal(P15_STRESS60_SUBPANELS.length, 10);

  const expertIds = new Set(P15_STRESS60_EXPERTS.map((e) => e.expertId));
  const recIds = new Set(P15_STRESS400_RECS.map((r) => r.recommendationId));
  assert.equal(expertIds.size, 60);
  assert.equal(recIds.size, 400);
  assert.equal(P15_STRESS60_EXPERTS[0].expertId, 'P15S-01');
  assert.equal(P15_STRESS60_EXPERTS[59].expertId, 'P15S-60');
  assert.equal(P15_STRESS400_RECS[0].recommendationId, 'STR15-001');
  assert.equal(P15_STRESS400_RECS[399].recommendationId, 'STR15-400');

  for (const ex of P15_STRESS60_EXPERTS) {
    assert.equal(ex.maxScore, 20);
    assert.ok(ex.scoreBefore >= 1 && ex.scoreBefore < 20);
    assert.equal(ex.scoreAfter, 20.0);
    assert.ok(ex.recommendationIds.length === 6 || ex.recommendationIds.length === 7);
  }
  for (const sp of P15_STRESS60_SUBPANELS) {
    assert.equal(sp.expertCount, 6);
    assert.equal(sp.recCount, 40);
    assert.equal(sp.maxScore, 120);
    assert.equal(sp.scoreAfter, 120.0);
  }
  assert.equal(P15_STRESS60_TOTALS.totalExperts, 60);
  assert.equal(P15_STRESS60_TOTALS.totalRecommendations, 400);
  assert.equal(P15_STRESS60_TOTALS.appliedCount, 400);
  assert.equal(P15_STRESS60_TOTALS.maxScore, 1200);
  assert.equal(P15_STRESS60_TOTALS.scoreAfter, 1200.0);
  assert.equal(P15_STRESS60_TOTALS.pctAfter, 100.0);

  const report = buildPanel60Stress400MarkdownReport();
  assert.ok(report.includes('P15S-60'));
  assert.ok(report.includes('STR15-400'));
  assert.ok(report.includes('1200.0 / 1200 (100.0%)'));
});

test('Legacy Paper 15 review panels (60-expert, 10-expert, 45-expert) remain structurally intact', () => {
  assert.equal(P15_EXPERT_60_PROFILES.length, 60);
  assert.equal(P15_RECOMMENDATIONS_250.length, 250);
  assert.equal(P15_SUBPANEL_60_SUMMARIES.length, 10);
  assert.equal(P15_PANEL_60_TOTALS.scoreAfter, 1200.0);
  assert.ok(buildPanel60P15MarkdownReport().includes('REC15-250'));

  assert.equal(P15_JOURNAL_CANDIDATES[0].journal, 'Synthese');
  assert.equal(P15_JOURNAL_EXPERTS_10.length, 10);
  assert.equal(P15_JOURNAL_RECS_56.length, 56);
  assert.equal(P15_JOURNAL_PANEL_TOTALS.appliedCount, 56);
  assert.ok(buildPanel10SyntheseMarkdownReport().includes('REC-J15-56'));

  assert.equal(P15_TEAM45_DIVISIONS.length, 3);
  assert.equal(P15_TEAM45_EXPERTS.length, 45);
  assert.equal(P15_TEAM45_RECS_300.length, 300);
  assert.equal(P15_TEAM45_TOTALS.appliedCount, 300);
  assert.ok(buildTeam45SyntheseMarkdownReport().includes('REF-45-300'));
});
