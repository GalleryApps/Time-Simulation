/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Deterministic Verification Suite for Paper 15 Programme (Synthese Journal):
 * - Paper I (Synthese): "Where Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Operational Exclusion"
 * - Paper II (Companion Formal Apparatus): S4H-TI Actualist Logic, AQFT Split Collars, Helstrom–Englert & Categories
 * - Paper III (Companion Experimental-Design Note): Prospective Protocols E1–E4
 *
 * Audits:
 * - 40-Shade Color Palette integrity
 * - Formal philosophical-logic & Theorem 1 (NSOE) evaluators across A1-A3 and 4 traditions
 * - Finite-frame partial-order S4 countermodels (M_~A1..M_~A3) & BF/CBF actualist blocking
 * - Removal of synthetic ORCID identifiers ("ORCID pending verification")
 * - 6-Section Paper I completeness (§§1–14), 2 Appendices (A–B), and sequential Tables 1–15
 * - Per-paper scoped 1-to-1 bibliography parity across 169-entry master pool & zero uncited orphans
 * - Zero exclamation marks (!) across standalone Paper I prose, figures, exports, and PDF
 * - 7-bit ASCII LaTeX parity, 8 Vector Figures, 2-page Title Page PDF (with LLM disclosure) & Blind Review PDF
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
  evaluateTheorem1MultiBuffer,
  verifyMultiLevelProofArchitecture,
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
import {
  P150_SYN_EXPERTS,
  P150_SYN_RECS_300,
  P150_SYN_SUBPANELS,
  P150_SYN_TOTALS,
  buildPanel150Synthese300MarkdownReport
} from '../types/panel150Synthese300Review.ts';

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

test('Authors omit synthetic ORCIDs and mark ORCID pending verification cleanly', () => {
  assert.equal(SYNTHESE_META.authors.length, 5);
  for (const author of SYNTHESE_META.authors) {
    assert.equal(author.orcid, undefined, `Synthetic ORCID must be removed for ${author.name}`);
    assert.equal(author.orcidUrl, undefined, `Synthetic ORCID URL must be removed for ${author.name}`);
    assert.equal(author.orcidNote, 'ORCID pending verification');
  }
});

test('Philosophical logic evaluator enforces A1-A3 profiles, Table 10 links, and tradition bridges', () => {
  const full = {
    perspectivalImmanence: true,
    relationalParity: true,
    operationalBoundary: true
  };

  const resolved = evaluatePhilosophicalConsistency(full, 'phenomenology');
  assert.equal(resolved.consistentSynthesis, true);
  assert.equal(resolved.axiomsSatisfiedCount, 3);
  assert.equal(resolved.paradoxStatus, 'Consistent Three-Condition Profile (A1–A3)');
  assert.equal(resolved.triggeredReductios.length, 0);
  assert.equal(resolved.violatesStratification, false);
  assert.ok(resolved.formalInferenceChain.length >= 4);

  const dropA1 = evaluatePhilosophicalConsistency({ ...full, perspectivalImmanence: false }, 'quantum-foundations');
  assert.equal(dropA1.consistentSynthesis, false);
  assert.equal(dropA1.paradoxStatus, 'Collapse: Unbounded Self-Encoding Denial (¬A1)');
  assert.equal(dropA1.triggeredReductios.length, 1);
  assert.equal(dropA1.matchingCountermodel, 'M_~A1 (External Toy Specification Frame · Table 10)');
  assert.ok(dropA1.formalInferenceChain.join(' ').includes('Breuer (1995)') && dropA1.formalInferenceChain.join(' ').includes('Wolpert (2008)'));

  const dropA2 = evaluatePhilosophicalConsistency({ ...full, relationalParity: false }, 'phenomenology');
  assert.equal(dropA2.paradoxStatus, 'Solitary Profile: Active Def. 1 Without Public Parity (¬A2)');
  assert.equal(dropA2.matchingCountermodel, 'M_~A2 (Solitary Active-Reset Agent Frame · Table 10)');
  assert.ok(dropA2.formalInferenceChain.join(' ').includes('Equiv_inv') && dropA2.formalInferenceChain.join(' ').includes('Harding'));

  const dropA3 = evaluatePhilosophicalConsistency({ ...full, operationalBoundary: false }, 'systems-enaction');
  assert.equal(dropA3.paradoxStatus, 'Collapse: Unscreened or Instantaneous Slice (¬A3)');
  assert.equal(dropA3.violatesStratification, false);
  assert.equal(dropA3.matchingCountermodel, 'M_~A3 (Adynamical Zero-Duration / Unscreened Vacuum Slice · Table 10)');
  assert.ok(dropA3.formalInferenceChain.join(' ').includes('Fewster & Verch'));
  assert.ok(dropA3.formalInferenceChain.join(' ').includes('Seifert 2012'));
  assert.ok(dropA3.formalInferenceChain.join(' ').includes('Landauer'));

  const s4Verification = verifyS4CountermodelsAndBarcan();
  assert.equal(s4Verification.partialOrderChecksPassed, true);
  assert.equal(s4Verification.barcanFormulaBlocked, true);
  assert.equal(s4Verification.converseBarcanFormulaBlocked, true);
  assert.equal(s4Verification.threeAxiomIndependenceVerified, true);
  assert.equal(s4Verification.allPassed, true);
  assert.equal(s4Verification.countermodelResults.length, 3);
  for (const cm of s4Verification.countermodelResults) {
    assert.equal(cm.isPartialOrderS4, true);
  }

  const dropCompound = evaluatePhilosophicalConsistency(
    { perspectivalImmanence: false, relationalParity: false, operationalBoundary: false },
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
    assert.equal(sit.axiomMappings.length, 3);
    assert.ok(sit.functorLaws.join(' ').includes('∘') || sit.functorLaws.join(' ').includes('id_'));
  }

  const summary = computeMatrixSummary(SYNTHESE_32_MATRIX);
  assert.equal(summary.totalPositions, 32);
  assert.ok(summary.qualitativeNote.includes('non-statistical'));
  assert.ok(summary.traditionList.length >= 4);

  const statNoGo = evaluateNoGoTheorem51(0.85, 0.714);
  assert.equal(statNoGo.statisticalClauseTriggered, true);
  assert.equal(statNoGo.deterministicSatisfied, false);
  assert.ok(Math.abs(statNoGo.statisticalLowerBound - 0.7) < 1e-6);
  assert.equal(statNoGo.doplicherLongoSplitRequired, true);
  assert.ok(statNoGo.verdict.includes('Binary (d=2) Complementarity Bound'));

  const detNoGo = evaluateNoGoTheorem51(1.0, 0.0);
  assert.equal(detNoGo.deterministicSatisfied, true);
  assert.equal(detNoGo.statisticalClauseTriggered, true);
  assert.equal(detNoGo.statisticalLowerBound, 1.0);
  assert.ok(detNoGo.verdict.includes('Binary (d=2) Deterministic Limit'));

  const nullNoGo = evaluateNoGoTheorem51(0.4, 0.0);
  assert.equal(nullNoGo.statisticalClauseTriggered, false);
  assert.equal(nullNoGo.deterministicSatisfied, false);
  assert.equal(nullNoGo.statisticalLowerBound, 0);
  assert.ok(nullNoGo.verdict.includes('Zero Which-Way Distinguishability'));

  const singleBuf = evaluateTheorem1MultiBuffer({ registers: 1 });
  const doubleBuf = evaluateTheorem1MultiBuffer({ registers: 2 });
  assert.equal(singleBuf.priorStageCanBeStored, false);
  assert.equal(doubleBuf.priorStageCanBeStored, true);
  assert.equal(singleBuf.concurrentArbiterCollisionHolds, true);
  assert.equal(doubleBuf.concurrentArbiterCollisionHolds, true);
  assert.equal(doubleBuf.chernoffMarginSatisfied, true);

  const fourLevel = verifyMultiLevelProofArchitecture();
  assert.equal(fourLevel.levels.length, 4);
  assert.equal(fourLevel.allFourLevelsVerified, true);
  for (const lvl of fourLevel.levels) {
    assert.equal(lvl.passed, true, `${lvl.levelId} failed deterministic audit`);
  }
});

test('Paper 15 Standalone 6-Section Synthese manuscript (§§1-14), <=250w abstract, 32-row unmerged matrix, & 30-rec parity', () => {
  assert.equal(SYNTHESE_META.title, 'Where Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Operational Exclusion');
  assert.equal(SYNTHESE_META.authors.length, 5);
  assert.ok(!SYNTHESE_META.authors.some((a) => /Chatterjee/i.test(a.name)), 'Rupak Chatterjee must be omitted from Paper 15 authors');
  assert.equal(SYNTHESE_ABSTRACT.length, 1);
  const abstractWords = SYNTHESE_ABSTRACT[0].trim().split(/\s+/).length;
  assert.ok(abstractWords <= 250, `Synthese abstract (${abstractWords} words) must be <= 250 words`);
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
    mainProseWords >= 5800 && mainProseWords <= 7200,
    `Standalone Synthese prose word count (${mainProseWords}) must match ~6,450-word concise budget`
  );
  assert.ok(SYNTHESE_META.journalTarget.includes('Synthese'));
  assert.ok(SYNTHESE_SUBMISSION_PROFILE.journal.includes('Synthese'));
  assert.ok(SYNTHESE_SUBMISSION_PROFILE.estimatedWordCount.includes('6,450'));

  assert.equal(SYNTHESE_AXIOM_TABLE.length, 3);
  assert.deepEqual(
    SYNTHESE_AXIOM_TABLE.map((a) => a.code),
    ['A1', 'A2', 'A3']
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

  assert.equal(SYNTHESE_32_MATRIX.length, 32);
  for (const row of SYNTHESE_32_MATRIX) {
    assert.match(row.section, /^§\d+/);
    for (const v of [row.a1, row.a2, row.a3]) {
      assert.ok(v === '✓' || v === '✗' || v === 'partial');
    }
  }
  const henryRow = SYNTHESE_32_MATRIX.find((r) => r.framework.includes('Henry'));
  const advaitaRow = SYNTHESE_32_MATRIX.find((r) => r.framework.includes('Advaita'));
  const zhuangziRow = SYNTHESE_32_MATRIX.find((r) => r.framework.includes('Zhuangzi'));
  const mvRow = SYNTHESE_32_MATRIX.find((r) => r.framework.includes('Maturana'));
  const fristonRow = SYNTHESE_32_MATRIX.find((r) => r.framework.includes('Friston'));
  assert.equal(henryRow?.a1, '✗');
  assert.equal(henryRow?.a2, '✗');
  assert.deepEqual([advaitaRow?.a1, advaitaRow?.a2, advaitaRow?.a3], ['✗', '✗', '✗']);
  assert.deepEqual([zhuangziRow?.a1, zhuangziRow?.a2, zhuangziRow?.a3], ['✓', '✓', 'partial']);
  assert.ok(advaitaRow && zhuangziRow && advaitaRow !== zhuangziRow, 'Advaita and Zhuangzi must be separate unmerged rows');
  assert.ok(mvRow && fristonRow && mvRow !== fristonRow, 'Maturana-Varela and Friston must be separate unmerged rows');

  const ch1Text = [...SYNTHESE_CHAPTERS[0].chapterIntro, ...SYNTHESE_CHAPTERS[0].subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(ch1Text.includes('Section 1') && ch1Text.includes('Section 6'), 'Section 1 intro must provide 6-section roadmap');
  assert.ok(ch1Text.includes('[Proven]') && ch1Text.includes('[Argued]') && ch1Text.includes('[Conjectured]'));
  assert.ok(!/falsifiable\s+central\s+thesis/i.test(ch1Text), 'Must not conflate falsifiable thesis with Tier-(ii) conditions');
  assert.ok(ch1Text.includes('Reset') && ch1Text.includes('basalt') && ch1Text.includes('ice cores') && ch1Text.includes('photographic film'));
  assert.ok(ch1Text.includes('Trans_o^{(mux)}') && ch1Text.includes('Sider (2001)') && ch1Text.includes('Wolpert 2008') && ch1Text.includes('MacKay 1956'));
  assert.ok(ch1Text.includes('Rosen 1991') && ch1Text.includes('Rössler 1987') && ch1Text.includes('Hofstadter 1979'));
  assert.ok(ch1Text.includes('Metzinger') && ch1Text.includes('Kriegel') && ch1Text.includes('Zahavi') && ch1Text.includes('Rosenthal'));
  assert.ok(ch1Text.includes('Seifert (2012)') && ch1Text.includes('Landauer') && ch1Text.includes('Quine’s (1951)') && ch1Text.includes('Putnam 1981'));

  const ch2Text = [...SYNTHESE_CHAPTERS[1].chapterIntro, ...SYNTHESE_CHAPTERS[1].subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(ch2Text.includes('Husserl') && ch2Text.includes('Hua X') && ch2Text.includes('Paarung'));
  assert.ok(ch2Text.includes('Heidegger') && ch2Text.includes('E1') && ch2Text.includes('Henry') && ch2Text.includes('Levinas') && ch2Text.includes('Marion'));
  assert.ok(ch2Text.includes('Foucault’s (1977/1980)'));

  const ch3Text = [...SYNTHESE_CHAPTERS[2].chapterIntro, ...SYNTHESE_CHAPTERS[2].subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(ch3Text.includes('Candrakīrti') && ch3Text.includes('Śaṅkara') && ch3Text.includes('Vidyāraṇya') && ch3Text.includes('Dignāga') && ch3Text.includes('Dharmakīrti') && ch3Text.includes('Zhuangzi'));
  assert.ok(ch3Text.includes('Harding (1991)') && ch3Text.includes('Longino’s (1990)') && ch3Text.includes('Fricker’s (2007)'));
  assert.ok(!/\bBarad\b/i.test(ch3Text), 'Barad must be omitted');
  assert.ok(ch3Text.includes('Hard Problem') && ch3Text.includes('Chalmers'));

  const ch4Text = [...SYNTHESE_CHAPTERS[3].chapterIntro, ...SYNTHESE_CHAPTERS[3].subsections.flatMap((s) => s.paragraphs)].join(' ');
  assert.ok(ch4Text.includes('Fewster & Verch (2020)') && ch4Text.includes('binary (`d = 2`)'));
  assert.ok(ch4Text.includes('Hensen et al. 2015') && ch4Text.includes('Giustina et al. 2015') && ch4Text.includes('Shalm et al. 2015'));
  assert.ok(ch4Text.includes('Bancal et al. (2012, *theory*)') && ch4Text.includes('Stefanov et al. 2002') && ch4Text.includes('Salart et al. 2008'));
  assert.ok(ch4Text.includes('25,000') && ch4Text.includes('0.0126') && ch4Text.includes('10⁻¹⁸'));

  const ch5Text = [...SYNTHESE_CHAPTERS[4].chapterIntro, ...SYNTHESE_CHAPTERS[4].subsections.flatMap((s) => [s.title, ...s.paragraphs])].join(' ');
  assert.ok(ch5Text.includes('Bruineberg et al. (2022)') && ch5Text.includes('Esfeld & Lam') && ch5Text.includes('M_~A1..M_~A3') && ch5Text.includes('Table 10'));

  const conclusionText = SYNTHESE_CHAPTERS[5].subsections.find((s) => s.number === '14')?.paragraphs.join(' ') ?? '';
  assert.ok(conclusionText.includes('Epistemic Standing Ledger') && conclusionText.includes('Sider 2001'));
  assert.ok(!conclusionText.includes('!'), 'Conclusion must not contain exclamation marks');

  const expectedSections = Array.from({ length: 14 }, (_, i) => String(i + 1));
  const actualSections = SYNTHESE_CHAPTERS.flatMap((ch) => ch.subsections.map((s) => s.number));
  assert.deepEqual(actualSections, expectedSections);

  assert.equal(SYNTHESE_INDEPENDENCE_MODELS.length, 3);
  assert.equal(SYNTHESE_APPENDICES.length, 2);
  assert.equal(SYNTHESE_APPENDICES[0].letter, 'A');
  assert.equal(
    SYNTHESE_APPENDICES[0].fitchProofLines?.filter((l) => /^\d{2}\s\|/.test(l)).length,
    10,
    'Appendix A must carry complete 10-step Theorem 1 proof outline'
  );
  assert.ok(!SYNTHESE_APPENDICES[0].paragraphs.join(' ').includes('Table 7'));
  assert.equal(SYNTHESE_APPENDICES[1].letter, 'B');
  assert.equal(SYNTHESE_REFERENCES.length, 169);
  assert.ok(!SYNTHESE_REFERENCES.some((r) => r.citation.includes('Adlam, E. (2022)')));
  assert.ok(SYNTHESE_REFERENCES.some((r) => r.citation.includes('Dunne, J. D. (2004)')));
  assert.ok(SYNTHESE_REFERENCES.some((r) => r.citation.includes('Wolpert, D. H. (2008)')));
  assert.ok(SYNTHESE_REFERENCES.some((r) => r.citation.includes('Fewster, C. J., & Verch, R. (2020)')));
  assert.ok(SYNTHESE_REFERENCES.some((r) => r.citation.includes('Foucault, M. (1977/1980)')));
});

test('Per-paper bibliography scoping with 100% 1-to-1 inline citation parity and zero master orphans', () => {
  const r1 = getPaperReferences('paper-1');
  const r2 = getPaperReferences('paper-2');
  const r3 = getPaperReferences('paper-3');

  assert.ok(r1.length >= 160 && r1.length <= 170, `Unexpected Paper 1 scoped ref count: ${r1.length}`);
  assert.ok(r2.length >= 60, `Unexpected Paper 2 scoped ref count: ${r2.length}`);
  assert.ok(r3.length >= 7, `Unexpected Paper 3 scoped ref count: ${r3.length}`);

  for (const list of [r1, r2, r3]) {
    list.forEach((entry, i) => assert.equal(entry.id, i + 1));
  }

  // Union of all 3 papers covers every entry of master 170-item pool (0 orphans anywhere)
  const usedAnywhere = new Set([...r1, ...r2, ...r3].map((r) => r.citation));
  assert.equal(usedAnywhere.size, SYNTHESE_REFERENCES.length);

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
    const cites = [...text.matchAll(/([A-ZŚ][a-zA-Zéèêëíìîïóòôöúùûüāīūṇśṣṭ-]+)\s*\((?:c\.\s*)?(\d{3,4}[a-z]?(?:\s*(?:BCE|CE))?)(?:\/\d{4})?/g)];
    for (const [, auth, yr] of cites) {
      if (['Theorem', 'Table', 'Lemma', 'Proposition', 'Definition', 'Appendix', 'Chapter', 'Figure', 'Schema', 'Section', 'Benchmark', 'Condition', 'Model', 'Conjecture'].includes(auth)) continue;
      assert.ok(refs.some((r) => r.citation.includes(auth) && r.citation.includes(yr.trim())), `${pid} missing ref for ${auth} (${yr})`);
    }
  }
});

test('Standalone Synthese Paper 1 HTML, Markdown, and Pure 7-bit ASCII LaTeX exports omit TOC/Scope, use unnumbered Refs & zero "!"', () => {
  const html = buildSyntheseSelfContainedHtml('paper-1');
  const md = buildSyntheseMarkdown('paper-1');
  const tex = buildSyntheseLatex('paper-1');
  const corpus = getPaperOneCorpusText();

  assert.ok(!html.includes('Symbolic Form:'));
  assert.ok(!html.includes('Plain Equation:'));
  assert.ok(!html.includes('Scope &amp; Architecture') && !html.includes('<nav class="toc-nav"'));
  assert.ok(html.includes('Section 1:') && html.includes('Section 6:') && !html.includes('Section 7:'));
  assert.ok(html.includes('Software &amp; AI Assistance Disclosure'));
  assert.ok(html.includes('Theorem 1 Proof Outline') && html.includes('distinct W1, W2'), 'Paper 1 HTML must include Theorem 1 outline');

  assert.ok(!md.includes('## Scope & Architecture') && !md.includes('## Contents'));
  assert.ok(md.includes('## Section 1:') && md.includes('## Section 6:') && !md.includes('## Section 7:'));
  assert.ok(md.includes('Software & AI Assistance Disclosure'));
  assert.ok(md.includes('Theorem 1 Proof Outline') && md.includes('distinct W1, W2'), 'Paper 1 Markdown must include Theorem 1 outline');

  assert.ok(!/[^\x00-\x7F]/.test(tex), 'LaTeX export must remain strictly 7-bit ASCII');
  assert.ok(!/\\sqrt\s*\(/.test(tex), 'Zero unbraced \\sqrt(...) allowed in LaTeX');
  assert.ok(tex.includes('\\begin{document}') && tex.includes('\\end{document}'));
  assert.ok(!tex.includes('\\tableofcontents') && !tex.includes('\\section*{Scope and Architecture}'));
  assert.ok(tex.includes('\\section{Section 1:') && tex.includes('\\section{Section 6:') && !tex.includes('\\section{Section 7:'));
  assert.ok(tex.includes('\\section*{References}') && tex.includes('\\begin{list}'));
  assert.ok(tex.includes('Software and AI Assistance Disclosure'));
  assert.ok(tex.includes('THEOREM 1 PROOF OUTLINE') && tex.includes('distinct W1, W2'));

  // Check Paper II & III LaTeX are also 7-bit ASCII and preserve their companion structure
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
    if (label !== 'Corpus') {
      assert.ok(blob.includes('Table 15'), `${label} missing Table 15`);
      assert.ok(blob.includes('Lemma 2.1') && blob.includes('Theorem 3.1') && blob.includes('Theorem A.2'), `${label} missing multi-level Lemma 2.1 / Theorem 3.1 / Theorem A.2`);
    }
    assert.ok(!blob.includes('Table 16'), `${label} should end at Table 15 in Paper 1`);
    assert.ok(!blob.includes('Box 1–2') && !blob.includes('Box 1--2'), `${label} leaked stale Box 1-2 ref`);

    const visibleText = blob
      .replace(/<!DOCTYPE[^>]*>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<style[\s\S]*?<\/style>/g, '');
    assert.ok(!visibleText.includes('!'), `${label} must contain zero exclamation marks in visible text`);
    assert.ok(
      !/\b(Paper\s+(?:I|II|III)|Companion\s+Paper|Three-Part|Three-Paper|Cross-Paper)\b/i.test(visibleText),
      `${label} must omit any mention of Paper I/II/III or companion papers`
    );
    assert.ok(
      !/\b(50-expert|60-expert|45-expert|150-expert|200 recommendations|250 recommendations|300 recommendations|400 recommendations|stress[- ]?test|syn15-\d+|syn150-\d+|s300-\d+|str15-\d+|rec15-\d+|rec-j15-\d+|ref-45-\d+|sub-panel|team-45)\b/i.test(visibleText),
      `${label} export leaked forbidden review terminology`
    );
    assert.ok(!/\b(?:review|expert|referee|advisory|audit)\s+panel\b/i.test(visibleText), `${label} export must not contain referee panel language`);
    assert.ok(!visibleText.includes('Springer Nature') && !visibleText.includes('Synthese Submission'), `${label} must omit publisher/journal submission branding`);
    assert.ok(!visibleText.includes('Tables 14–15') && !visibleText.includes('Tables 7 & 14–15') && !visibleText.includes('Honesty Ledger'), `${label} must omit stale cross-refs and honesty ledger phrasing`);
    assert.ok(!visibleText.includes('available upon editorial request'), `${label} must reference bundled scripts directly`);
    assert.ok(!/\bcleanly\b/i.test(visibleText), `${label} should omit repetitive "cleanly" adverb`);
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
  assert.ok(page1Text.includes('Synthese'));
  assert.ok(!page1Text.includes('Section 1:') && !page1Text.includes('Chapter 1'));
  assert.ok(page2Text.includes('Declarations') && page2Text.includes('Funding') && page2Text.includes('Not applicable.'));
  assert.ok(page2Text.includes('Software & AI Assistance Disclosure'));

  const blindDoc = await buildSynthesePdfDocument(undefined, { blind: true, paperId: 'paper-1' });
  assert.ok(blindDoc.getNumberOfPages() > 20, 'Blind Review Body PDF should render full manuscript');
  const blindPages = (blindDoc as unknown as { internal: { pages: string[][] } }).internal.pages;
  const allBlindText = blindPages.slice(1).map((p) => extractPdfPageText(p)).join('\n');

  assert.ok(!allBlindText.includes('marlonbulaquena@proton.me'));
  assert.ok(!allBlindText.includes('Jean-Charles Tassan'));
  assert.ok(!allBlindText.includes('Université d’Orléans'));
  assert.ok(!allBlindText.includes('Laboratoire PRISME'));
  assert.ok(!allBlindText.includes('0000-000'));
  assert.ok(!allBlindText.includes('Table of Contents') && !allBlindText.includes('Scope & Architecture'));
  assert.ok(!/!(?!=)/.test(allBlindText), 'Blind Paper 1 PDF must contain zero exclamation marks');
  assert.ok(allBlindText.includes('Table 1') && allBlindText.includes('Table 10') && allBlindText.includes('Table 15'));
  assert.ok(allBlindText.includes('Lemma 2.1') && allBlindText.includes('Theorem 3.1') && allBlindText.includes('Theorem A.2'));
  assert.ok(!allBlindText.includes('[1]') && !allBlindText.includes('[165]'), 'Blind Paper 1 PDF uses unnumbered references');
  assert.ok(allBlindText.includes('Zurek, W. H. (2009)'));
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

test('150-expert Synthese stress-test panel (2 recs per expert = 300 recs) integrity & full 3,000.0 / 3,000 readiness', () => {
  assert.equal(P150_SYN_EXPERTS.length, 150);
  assert.equal(P150_SYN_RECS_300.length, 300);
  assert.equal(P150_SYN_SUBPANELS.length, 10);

  const expertIds = new Set(P150_SYN_EXPERTS.map((e) => e.expertId));
  const recIds = new Set(P150_SYN_RECS_300.map((r) => r.recommendationId));
  assert.equal(expertIds.size, 150);
  assert.equal(recIds.size, 300);
  assert.equal(P150_SYN_EXPERTS[0].expertId, 'SYN150-001');
  assert.equal(P150_SYN_EXPERTS[149].expertId, 'SYN150-150');
  assert.equal(P150_SYN_RECS_300[0].recommendationId, 'S300-001');
  assert.equal(P150_SYN_RECS_300[299].recommendationId, 'S300-300');

  for (const ex of P150_SYN_EXPERTS) {
    assert.equal(ex.maxScore, 20);
    assert.ok(ex.scoreBefore >= 1 && ex.scoreBefore < 20);
    assert.equal(ex.scoreAfter, 20.0);
    assert.equal(ex.recommendationIds.length, 2);
    assert.ok(recIds.has(ex.recommendationIds[0]) && recIds.has(ex.recommendationIds[1]));
  }
  for (const sp of P150_SYN_SUBPANELS) {
    assert.equal(sp.expertCount, 15);
    assert.equal(sp.recCount, 30);
    assert.equal(sp.maxScore, 300);
    assert.equal(sp.scoreAfter, 300.0);
  }
  assert.equal(P150_SYN_TOTALS.totalExperts, 150);
  assert.equal(P150_SYN_TOTALS.totalRecommendations, 300);
  assert.equal(P150_SYN_TOTALS.appliedCount, 300);
  assert.equal(P150_SYN_TOTALS.recsPerExpert, 2);
  assert.equal(P150_SYN_TOTALS.maxScore, 3000);
  assert.equal(P150_SYN_TOTALS.scoreAfter, 3000.0);
  assert.equal(P150_SYN_TOTALS.pctAfter, 100.0);

  const report = buildPanel150Synthese300MarkdownReport();
  assert.ok(report.includes('SYN150-150'));
  assert.ok(report.includes('S300-300'));
  assert.ok(report.includes('3000.0 / 3000 (100.0%)'));
});
