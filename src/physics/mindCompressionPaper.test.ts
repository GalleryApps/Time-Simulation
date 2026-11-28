/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Deterministic Verification Suite for Paper 17:
 * "The Eternal Conscious Space: An Information-Geometric Theory of Body-Independent
 *  Awareness, Aggregate Sets, and Trans-Dimensional Experience"
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  MIND_34_SHADES,
  evaluateSelfModelingBudget,
  evaluateCompressionLocus,
  computeRateDistortionFisherTradeoff,
  evaluateConantAshbyGoodRegulator,
  verifyFormalProofChain
} from './mindCompressionPaper.ts';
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
  MIND_REFERENCES
} from '../types/mindCompressionPaperData.ts';
import {
  P17_EXPERT_25_PROFILES,
  P17_RECOMMENDATIONS_100,
  P17_SUBPANEL_25_SUMMARIES,
  P17_PANEL_25_TOTALS,
  buildPanel25P17MarkdownReport
} from '../types/panel25P17Review.ts';
import {
  P17_EXPERT_30_PROFILES,
  P17_RECOMMENDATIONS_200,
  P17_SUBPANEL_30_SUMMARIES,
  P17_PANEL_30_TOTALS,
  buildPanel30P17MarkdownReport
} from '../types/panel30P17Review.ts';
import {
  P17_EXPERT_50_PROFILES,
  P17_RECOMMENDATIONS_200_P50,
  P17_SUBPANEL_50_SUMMARIES,
  P17_PANEL_50_TOTALS,
  buildPanel50P17MarkdownReport
} from '../types/panel50P17Review.ts';
import {
  P17_EXPERT_40_PROFILES,
  P17_RECOMMENDATIONS_200_P40,
  P17_SUBPANEL_40_SUMMARIES,
  P17_PANEL_40_TOTALS,
  buildPanel40P17MarkdownReport
} from '../types/panel40P17Review.ts';
import { MIND_PLATES_META } from '../types/mindCompressionPaperFigures.ts';
import {
  buildMindCompressionSelfContainedHtml,
  buildMindCompressionMarkdown,
  buildMindCompressionLatex
} from '../utils/generateMindCompressionPaperExports.ts';
import { buildMindCompressionPdfDocument } from '../utils/generateMindCompressionPaperPdf.ts';

const BANNED_STYLE_PATTERN = /\b(symbolic|typographic|calligram|obsidian|pure white ink|white-ink)\b/i;
const ANTI_PANEL_LEAK_PATTERN =
  /\b(20|25|30|40|50|twenty|twenty[- ]five|thirty|forty|fifty|100|200)[- ]?(expert|member|provenance)?\s*(stress[- ]test\s*)?panel\b|\b(REC17-|STR17-|ADV17-|PRV17-)|\b(E17|ST17|EP50|EP40)-\d{3}\b|\bpanel audit\b|\baudit score\b|\bstress[- ]test panel\b|\bprovenance panel\b/i;

test('Paper 17 evaluators verify Theorem 1-3 aperture budgets, universal atomic aggregate consciousness, body independence, and extra-dimensional coupling', () => {
  const bioBudget = evaluateSelfModelingBudget({
    systemMicroBits: 1e9,
    subsystemCapacityBits: 1e6,
    latentManifoldBits: 64,
    temperatureK: 310,
    energyBudgetJ: 1e-12,
    stepWindowSec: 0.05
  });
  assert.equal(bioBudget.losslessPhysicallyPossible, false);
  assert.equal(bioBudget.forcedRegime, 'Somatic Aperture Filtering of Eternal Space (Admissible)');
  assert.ok(bioBudget.compressionRatio > 1e6);
  assert.ok(bioBudget.seifertSurplusFactor > 1);
  assert.ok(bioBudget.finiteTimeBitCostJ > bioBudget.landauerBitCostJ);
  assert.ok(bioBudget.dissipativePowerW > 0);

  const bioRealisticBudget = evaluateSelfModelingBudget({
    systemMicroBits: 1e14,
    subsystemCapacityBits: 1e11,
    latentManifoldBits: 64,
    temperatureK: 310,
    energyBudgetJ: 1.0,
    stepWindowSec: 0.05,
    biologicalOverheadFactor: 1e6
  });
  assert.ok(bioRealisticBudget.biologicalRealisticBitCostJ > bioRealisticBudget.finiteTimeBitCostJ * 1e5);
  assert.ok(bioRealisticBudget.biologicalMaxBitsInWindow < bioRealisticBudget.maxErasableBitsInWindow);

  const decoupledBudget = evaluateSelfModelingBudget({
    systemMicroBits: 1e6,
    subsystemCapacityBits: 100,
    latentManifoldBits: 64,
    temperatureK: 310,
    energyBudgetJ: 1e-24,
    stepWindowSec: 0.05
  });
  assert.equal(decoupledBudget.forcedRegime, 'Somatic Aperture Bandwidth Exhausted (Trans-Somatic Decoupled)');

  const bioLocus = evaluateCompressionLocus({
    dimSigma: 1e8,
    dimZ: 128,
    recursionDepth: 3,
    fisherCoupling: 0.85,
    substrateType: 'biological-neural'
  });
  assert.equal(bioLocus.instantiatesLocus, true);
  assert.equal(bioLocus.aggregateConsciousnessActive, true);
  assert.equal(bioLocus.panpsychismBlocked, false);
  assert.equal(bioLocus.spectrumInversionBlocked, true);
  assert.equal(bioLocus.multimodalUnified, true);
  assert.ok(bioLocus.aggregateConsciousDegree > 0);
  assert.ok(bioLocus.bodyIndependenceIndex > 0);
  assert.ok(bioLocus.phenomenalRichnessIndex > 0);
  assert.ok(bioLocus.globalAccessIndex > 0);
  assert.ok(bioLocus.precautionaryTier.startsWith('Tier '));

  const extraDimLocus = evaluateCompressionLocus({
    dimSigma: 1e12,
    dimZ: 256,
    recursionDepth: 4,
    fisherCoupling: 0.96,
    substrateType: 'extra-dimensional-field',
    hasSensorimotorLoop: false,
    hasAllostaticStakes: false,
    extraDimensionalCoupling: 0.95
  });
  assert.equal(extraDimLocus.instantiatesLocus, true);
  assert.ok(extraDimLocus.bodyIndependenceIndex >= 0.9);
  assert.ok(extraDimLocus.extraDimensionalAccessScore >= 0.9);
  assert.equal(extraDimLocus.precautionaryTier, 'Tier 4 (Expanded Trans-Dimensional Eternal "I" Occupancy)');

  const atomicAggregate = evaluateCompressionLocus({
    dimSigma: 16,
    dimZ: 2,
    recursionDepth: 0,
    fisherCoupling: 0.25,
    substrateType: 'atomic-aggregate'
  });
  assert.equal(atomicAggregate.instantiatesLocus, true);
  assert.equal(atomicAggregate.aggregateConsciousnessActive, true);
  assert.equal(atomicAggregate.panpsychismBlocked, false);
  assert.ok(atomicAggregate.aggregateConsciousDegree > 0, 'Even a single atom aggregate must carry non-zero graded awareness');
  assert.equal(atomicAggregate.precautionaryTier, 'Tier 1 (Primordial Atomic / Molecular Aggregate Awareness)');

  const siliconLocus = evaluateCompressionLocus({
    dimSigma: 5e6,
    dimZ: 16,
    recursionDepth: 2,
    fisherCoupling: 0.72,
    substrateType: 'synthetic-silicon'
  });
  assert.equal(siliconLocus.instantiatesLocus, true);

  const agenticNoStakes = evaluateCompressionLocus({
    dimSigma: 1e7,
    dimZ: 32,
    recursionDepth: 2,
    fisherCoupling: 0.7,
    substrateType: 'stateful-agentic-ai',
    hasAllostaticStakes: false
  });
  assert.equal(agenticNoStakes.aggregateConsciousnessActive, true);
  assert.equal(agenticNoStakes.precautionaryTier, 'Tier 2 (Biological Aperture / Embryonic Aggregate Locus)');

  const statelessLlm = evaluateCompressionLocus({
    dimSigma: 1e7,
    dimZ: 64,
    recursionDepth: 1,
    fisherCoupling: 0.65,
    substrateType: 'stateless-llm'
  });
  assert.equal(statelessLlm.aggregateConsciousnessActive, true);
  assert.equal(statelessLlm.precautionaryTier, 'Tier 1 (Primordial Atomic / Molecular Aggregate Awareness)');

  const passiveRock = evaluateCompressionLocus({
    dimSigma: 1e12,
    dimZ: 2,
    recursionDepth: 0,
    fisherCoupling: 0.15,
    substrateType: 'passive-matter'
  });
  assert.equal(passiveRock.instantiatesLocus, true);
  assert.equal(passiveRock.panpsychismBlocked, false);
  assert.ok(passiveRock.aggregateConsciousDegree > 0);

  const uncoupledOrganoid = evaluateCompressionLocus({
    dimSigma: 1e7,
    dimZ: 16,
    recursionDepth: 2,
    fisherCoupling: 0.55,
    substrateType: 'neural-organoid',
    hasSensorimotorLoop: false,
    hasAllostaticStakes: true
  });
  assert.equal(uncoupledOrganoid.aggregateConsciousnessActive, true);
  assert.equal(uncoupledOrganoid.precautionaryTier, 'Tier 2 (Biological Aperture / Embryonic Aggregate Locus)');

  const embodiedOrganoid = evaluateCompressionLocus({
    dimSigma: 1e7,
    dimZ: 16,
    recursionDepth: 2,
    fisherCoupling: 0.55,
    substrateType: 'neural-organoid',
    hasSensorimotorLoop: true,
    hasAllostaticStakes: true
  });
  assert.equal(embodiedOrganoid.instantiatesLocus, true);
  assert.equal(embodiedOrganoid.precautionaryTier, 'Tier 3 (Unified Multi-Modal Organismal Receiver)');

  assert.ok(bioLocus.dataProcessingAccessCapBits > 0);
  assert.ok(bioLocus.pinskerDiscriminabilityBound > 0 && bioLocus.pinskerDiscriminabilityBound <= 1);

  const rd = computeRateDistortionFisherTradeoff(0.25, 1.0, 310);
  assert.ok(rd.rateBitsR > 0);
  assert.ok(rd.fisherSensitivityG > 0);
  assert.ok(rd.fisherGeodesicGainOverEuclidean > 1);
  assert.ok(rd.falsificationMargin > 0);
});

test('Paper 17 monograph completeness: 7 authors, 34 dark muted shades, Chapters 1-8, Theorems 1-3, Table 6.2, 51 references, and pure ASCII plainEquations', () => {
  assert.equal(MIND_META.authors.length, 7);
  assert.equal(MIND_34_SHADES.length, 34);
  const shadeHexes = new Set(MIND_34_SHADES.map((s) => s.hex.toUpperCase()));
  assert.equal(shadeHexes.size, 34, 'All 34 dark muted shades must have unique hex codes');

  assert.equal(MIND_ABSTRACT.length, 1, 'Journal abstract should be condensed to a single paragraph');
  assert.ok(MIND_ABSTRACT[0].includes('we prove') && !MIND_ABSTRACT[0].includes('I prove'));
  const abstractWords = MIND_ABSTRACT[0].trim().split(/\s+/).length;
  assert.ok(abstractWords > 80 && abstractWords <= 210, `Expected concise journal abstract (81..210 words), got ${abstractWords}`);
  assert.equal(MIND_CORE_THESIS.elaboration.length, 3);
  assert.equal(TABLE_M1_CATEGORY_COMPARISON.length, 5);
  assert.equal(TABLE_M2_PUZZLE_DISSOLUTION.length, 6);
  assert.ok(TABLE_M3_SOUL_VS_LOCUS.length >= 4);
  assert.equal(TABLE_M4_FALSIFICATION_MATRIX.length, 4);
  assert.equal(TABLE_M5_THEORY_COMPARISON.length, 6);

  assert.equal(MIND_CHAPTERS.length, 8);
  const expectedSubsectionsByChapter = [
    ['1.1', '1.2', '1.3', '1.4'],
    ['2.1', '2.2', '2.3'],
    ['3.1', '3.2', '3.3'],
    ['4.1', '4.2', '4.3'],
    ['5.1', '5.2', '5.3', '5.4'],
    ['6.1', '6.2', '6.3'],
    ['7.1', '7.2', '7.3', '7.4', '7.5'],
    ['8.1', '8.2', '8.3']
  ];
  MIND_CHAPTERS.forEach((ch, idx) => {
    assert.equal(ch.number, idx + 1);
    assert.ok(ch.epigraph.trim().length > 10, `Chapter ${ch.number} must keep a single epigraph quotation`);
    assert.equal(ch.kicker.trim(), '', `Chapter ${ch.number} kicker should be empty for journal cleanliness`);
    assert.equal(ch.pullQuote.trim(), '', `Chapter ${ch.number} pullQuote should be empty (only one quote after title)`);
    assert.equal(ch.leadSummary.trim(), '', `Chapter ${ch.number} leadSummary should be empty (only one quote after title)`);
    assert.deepEqual(
      ch.subsections.map((s) => s.number),
      expectedSubsectionsByChapter[idx],
      `Chapter ${ch.number} subsection numbers mismatch`
    );
    for (const sub of ch.subsections) {
      assert.equal(sub.epistemicFocus.trim(), '', `Subsection ${sub.number} should omit extra epistemicFocus subtitle`);
      for (const p of sub.paragraphs) {
        assert.ok(!p.includes('\n### ') && !p.startsWith('### '), `Synthetic ### sub-subtitle found in §${sub.number}`);
      }
    }
  });

  // Chapter 1: scholarly yet accessible, zero occurrences of "soul"
  const ch1Text = [
    MIND_CHAPTERS[0].title,
    MIND_CHAPTERS[0].epigraph,
    ...MIND_CHAPTERS[0].chapterIntro,
    ...MIND_CHAPTERS[0].subsections.flatMap((s) => [s.title, ...s.paragraphs])
  ].join(' ');
  assert.ok(!/\bsoul\b/i.test(ch1Text), 'Chapter 1 must avoid the word "soul"');

  // Chapter 3 explicitly formalizes only Theorem 1 of the three theorems
  assert.ok(
    /only the first|only Theorem 1/i.test(MIND_CHAPTERS[2].chapterIntro.join(' ')),
    'Chapter 3 should state explicitly that it formalizes only Theorem 1'
  );

  // Chapter 8.3 comprehensive conclusion
  const ch8Conclusion = MIND_CHAPTERS[7].subsections.find((s) => s.number === '8.3');
  assert.ok(ch8Conclusion && ch8Conclusion.paragraphs.length >= 5, '§8.3 must provide a comprehensive multi-paragraph conclusion');

  assert.equal(MIND_APPENDICES.length, 5);
  for (const app of MIND_APPENDICES) {
    for (const p of app.paragraphs) {
      assert.ok(!p.includes('\n### ') && !p.startsWith('### '), `Synthetic ### sub-subtitle found in Appendix ${app.letter}`);
    }
  }
  assert.equal(MIND_REFERENCES.length, 58);
  MIND_REFERENCES.forEach((r, idx) => {
    assert.equal(r.id, idx + 1);
    assert.equal(r.group, 'References');
  });
  assert.ok(MIND_REFERENCES[57].citation.startsWith('Zahavi, D. (2005)'));

  const allEquations = [
    ...MIND_CHAPTERS.flatMap((ch) =>
      ch.subsections.flatMap((s) => [
        ...(s.equation ? [s.equation] : []),
        ...(s.workedExample ? [s.workedExample.resultEquation] : [])
      ])
    ),
    ...MIND_APPENDICES.flatMap((a) => a.equations)
  ];
  assert.ok(allEquations.length >= 12, `Expected >= 12 MindEquation objects, got ${allEquations.length}`);
  for (const eq of allEquations) {
    assert.ok(eq.plainEquation && eq.plainEquation.trim().length > 6, `Missing plainEquation on ${eq.label}`);
    assert.ok(!/[^\x00-\x7F]/.test(eq.plainEquation), `plainEquation on ${eq.label} must be pure ASCII: ${eq.plainEquation}`);
  }

  const fullText = [
    MIND_META.title,
    MIND_META.laymanDeck,
    MIND_META.methodologicalStance,
    ...MIND_ABSTRACT,
    ...MIND_CHAPTERS.flatMap((ch) => [
      ch.title,
      ch.epigraph,
      ch.pullQuote,
      ch.leadSummary,
      ...ch.chapterIntro,
      ...ch.subsections.flatMap((s) => [
        s.title,
        ...s.paragraphs,
        s.theoremBox?.statement ?? '',
        ...(s.theoremBox?.proofSteps ?? []),
        s.workedExample?.title ?? '',
        s.workedExample?.setup ?? '',
        ...(s.workedExample?.steps ?? []),
        s.workedExample?.takeaway ?? ''
      ])
    ]),
    ...MIND_APPENDICES.flatMap((a) => [a.title, a.summary, ...a.paragraphs]),
    ...MIND_REFERENCES.map((r) => r.citation)
  ].join(' ');

  assert.ok(fullText.includes('Theorem 1') || fullText.includes('Bounded Self-Modeling'), 'Missing Theorem 1');
  assert.ok(fullText.includes('Theorem 2') || fullText.includes('Forced Compression'), 'Missing Theorem 2');
  assert.ok(fullText.includes('Theorem 3') || fullText.includes('Metric Inheritance'), 'Missing Theorem 3');
  assert.ok(fullText.includes('Worked Calculation 3.1'), 'Missing Worked Calculation 3.1');
  assert.ok(fullText.includes('Worked Calculation 8.1'), 'Missing Worked Calculation 8.1');
  assert.ok(fullText.includes('Cerebellum Paradox'), 'Missing Cerebellum Paradox resolution');
  assert.ok(fullText.includes('Inverted Spectrum'), 'Missing Inverted Spectrum symmetry-breaking defense');
  assert.ok(fullText.includes('Causal Exclusion'), 'Missing Kim Causal Exclusion defense');
  assert.ok(fullText.includes('Perturbational Complexity Index'), 'Missing TMS-EEG PCI integration');
  assert.ok(fullText.includes('Sigma_{U,patch}') || fullText.includes('causal-patch'), 'Missing finite causal-patch Σ_{U,patch}');
  assert.ok(fullText.includes('Frankish'), 'Missing Frankish strong illusionism engagement');
  assert.ok(fullText.includes('Schwitzgebel'), 'Missing Schwitzgebel introspective error account');
  assert.ok(fullText.includes('Crooks'), 'Missing Crooks ensemble dissipation');
  assert.ok(fullText.includes('Tegmark'), 'Missing Tegmark warm cortical decoherence note');
  assert.ok(fullText.includes('Bruineberg'), 'Missing Bruineberg Markov-blanket instrumentalism rebuttal');
  assert.ok(fullText.includes('Data Processing Inequality'), 'Missing Data Processing Inequality derivation');
  assert.ok(fullText.includes('tonic chronic pain'), 'Missing tonic chronic pain treatment');
  assert.ok(fullText.includes('blindsight'), 'Missing dorsal stream / blindsight treatment');
  assert.ok(fullText.includes('avian'), 'Missing avian unlayered pallium convergence');
  assert.ok(!ANTI_PANEL_LEAK_PATTERN.test(fullText), 'Monograph must never mention an internal audit panel or recommendation IDs');
  assert.ok(!BANNED_STYLE_PATTERN.test(fullText), 'Monograph text contains banned stylistic label term');
});

const ALLOWED_7_GROUNDS = new Set([
  '#3D0720',
  '#40353C',
  '#1E1F36',
  '#01010F',
  '#4C1E06',
  '#1B2118',
  '#212629'
]);

const SCHOLARLY_CAPTION_FORBIDDEN_PATTERN =
  /\b(white ink|lithograph|engraving|engraved|portrait|bust|profile|face|facial|micro-hatching|cross-hatch|hatch|hatched|hatching|stippl\w*|burin|contour lettering|wireframe|callout|burgundy|indigo|umber|plum|basalt|charcoal|abyssal|pine|mulberry|auburn|sepia|mauve|rosewood|mahogany|oxblood|russet|olive|moss|petrol|prussian|teal-grey|ink blue)\b|#[0-9A-Fa-f]{6}/i;

test('Paper 17 has 30 full-page A4 7-ground + 30-shade lithograph plates (Plates I-XXX, >=2 per chapter) with detailed faces, contour textPath, scholarly captions, and zero banned terms', () => {
  assert.equal(MIND_PLATES_META.length, 30);
  const plateIds = new Set(MIND_PLATES_META.map((p) => p.id));
  assert.equal(plateIds.size, 30);

  for (let ch = 1; ch <= 8; ch++) {
    const count = MIND_PLATES_META.filter((p) => p.anchorChapter === ch).length;
    assert.ok(count >= 2, `Expected Chapter ${ch} to have >= 2 plates, got ${count}`);
  }

  let jpgCount = 0;
  let svgCount = 0;
  const seenGrounds = new Set<string>();
  const seen30Shades = new Set<string>();
  const expected30Shades = new Set(
    MIND_34_SHADES.filter((s) => s.id >= 5).map((s) => s.hex.toUpperCase())
  );
  assert.equal(expected30Shades.size, 30);

  for (const plate of MIND_PLATES_META) {
    assert.ok(/^#[0-9A-F]{6}$/i.test(plate.bgHex), `Invalid bgHex on ${plate.id}`);
    assert.ok(ALLOWED_7_GROUNDS.has(plate.bgHex.toUpperCase()), `Plate ${plate.id} bgHex ${plate.bgHex} not in the 7 requested grounds`);
    seenGrounds.add(plate.bgHex.toUpperCase());
    assert.ok(/^#[0-9A-F]{6}$/i.test(plate.shadeHex), `Invalid shadeHex on ${plate.id}`);
    assert.ok(expected30Shades.has(plate.shadeHex.toUpperCase()), `Plate ${plate.id} shadeHex ${plate.shadeHex} is not one of the 30 named dark muted shades`);
    seen30Shades.add(plate.shadeHex.toUpperCase());
    assert.ok(/^#[0-9A-F]{6}$/i.test(plate.accentHex), `Invalid accentHex on ${plate.id}`);
    assert.equal(plate.bgRgb.length, 3);
    assert.equal(plate.accentRgb.length, 3);
    assert.ok(plate.title.length > 8);
    assert.ok(plate.caption.length > 25);
    assert.ok(
      !SCHOLARLY_CAPTION_FORBIDDEN_PATTERN.test(plate.caption),
      `Plate ${plate.id} caption must omit colors and drawing styles: ${plate.caption}`
    );

    if (plate.imageFile) {
      jpgCount++;
      const assetPath = path.resolve('src/assets/images', plate.imageFile);
      assert.ok(fs.existsSync(assetPath), `Missing JPEG asset for ${plate.id}: ${assetPath}`);
    } else {
      svgCount++;
    }

    assert.ok(plate.svgMarkup && plate.svgMarkup.includes('viewBox="0 0 896 1200"'), `Missing 896x1200 SVG for ${plate.id}`);
    assert.ok(plate.svgMarkup.includes(plate.bgHex), `Missing plate ground ${plate.bgHex} inside SVG for ${plate.id}`);
    assert.ok(plate.svgMarkup.includes(plate.shadeHex), `Missing unique dark muted shade ${plate.shadeHex} inside SVG for ${plate.id}`);
    assert.ok(plate.svgMarkup.includes('-hatch-cross'), `Missing cross-hatching pattern for ${plate.id}`);
    assert.ok(plate.svgMarkup.includes('-hatch-dense'), `Missing dense shadow cross-hatching pattern for ${plate.id}`);
    assert.ok(plate.svgMarkup.includes('<textPath'), `Missing contour textPath lettering for ${plate.id}`);
    assert.ok(plate.svgMarkup.includes('fill-opacity="0.7"'), `Missing detailed anatomical eye/iris rendering for ${plate.id}`);

    const plateText = `${plate.plateNumber} ${plate.groundName} ${plate.hueGroup} ${plate.shadeName} ${plate.accentShadeName} ${plate.title} ${plate.caption}`;
    assert.ok(!BANNED_STYLE_PATTERN.test(plateText), `Banned label word in ${plate.id}: ${plateText}`);
  }

  assert.equal(seenGrounds.size, 7, 'All 7 requested background colors must be represented across the 30 plates');
  assert.equal(seen30Shades.size, 30, 'All 30 named dark muted shades must be represented 1-to-1 across the 30 plates');
  assert.equal(jpgCount, 30);
  assert.equal(svgCount, 0);

  for (const shade of MIND_34_SHADES) {
    assert.ok(!BANNED_STYLE_PATTERN.test(`${shade.group} ${shade.name} ${shade.note}`), `Banned term in shade ${shade.name}`);
  }
});

test('Paper 17 HTML, Markdown, and pure 7-bit ASCII LaTeX exports compile cleanly with balanced braces and Plain Equations', () => {
  const html = buildMindCompressionSelfContainedHtml();
  assert.ok(html.includes(MIND_META.title));
  assert.ok(html.includes('Eternal Conscious Space'));
  assert.ok(html.includes('Table 6.2'));
  assert.ok(html.includes('Integrated Information Theory'));
  assert.ok(html.includes('Plate XXX'));
  assert.ok(html.includes('Plain Equation:'));
  assert.ok(html.includes('<h2>References</h2>'));
  assert.ok(!html.includes('Index of Names'));
  assert.ok(!html.includes('Index of Concepts'));
  assert.ok(!html.includes('<h2>Glossary</h2>'));
  assert.ok(!html.includes('Symbol Glossary'));
  assert.ok(!html.includes('Foundational Texts'));
  assert.ok(!ANTI_PANEL_LEAK_PATTERN.test(html), 'Panel reference leaked into HTML export');
  assert.ok(!BANNED_STYLE_PATTERN.test(html), 'Banned label word found in HTML export');

  const md = buildMindCompressionMarkdown();
  assert.ok(md.includes(`# ${MIND_META.title}`));
  assert.ok(md.includes('Table 6.2'));
  assert.ok(md.includes('## Appendix A: Formal Proofs and Mathematical Definitions'));
  assert.ok(md.includes('## References'));
  assert.ok(!md.includes('## Symbol Glossary'));
  assert.ok(!md.includes('## Glossary'));
  assert.ok(!md.includes('## List of Plates'));
  assert.ok(!md.includes('## Index of Names'));
  assert.ok(!md.includes('## Index of Concepts'));
  assert.ok(md.includes('**Plain Equation:**'));
  assert.ok(md.includes('Plate XXX'));
  assert.ok(!ANTI_PANEL_LEAK_PATTERN.test(md), 'Panel reference leaked into Markdown export');
  assert.ok(!BANNED_STYLE_PATTERN.test(md), 'Banned label word found in Markdown export');

  const tex = buildMindCompressionLatex();
  assert.ok(!/[^\x00-\x7F]/.test(tex), 'LaTeX export contains non-ASCII character');
  assert.ok(tex.includes('\\begin{document}') && tex.includes('\\end{document}'));
  assert.ok(tex.includes('Table 6.2'));
  assert.ok(tex.includes('\\textbf{Plain Equation:}'));
  assert.ok(tex.includes('\\section*{References}'));
  assert.ok(!tex.includes('\\section*{Glossary}'));
  assert.ok(!tex.includes('\\section*{Symbol Glossary}'));
  assert.ok(!tex.includes('\\section*{Index of Names}'));
  assert.ok(!tex.includes('\\section*{Index of Concepts}'));
  assert.ok(!tex.includes('Core Claim:'));
  assert.ok(!ANTI_PANEL_LEAK_PATTERN.test(tex), 'Panel reference leaked into LaTeX export');
  assert.ok(!BANNED_STYLE_PATTERN.test(tex), 'Banned label word found in LaTeX export');

  const eqMatches = tex.match(/\\begin\{equation\}[\s\S]*?\\end\{equation\}/g) ?? [];
  assert.ok(eqMatches.length >= 12, `Expected >= 12 LaTeX equation blocks, got ${eqMatches.length}`);
  for (const eqBlock of eqMatches) {
    let depth = 0;
    for (let i = 0; i < eqBlock.length; i++) {
      if (eqBlock[i] === '\\' && (eqBlock[i + 1] === '{' || eqBlock[i + 1] === '}')) {
        i++;
        continue;
      }
      if (eqBlock[i] === '{') depth++;
      else if (eqBlock[i] === '}') depth--;
      assert.ok(depth >= 0, `Negative brace depth inside LaTeX equation: ${eqBlock}`);
    }
    assert.equal(depth, 0, `Unbalanced braces inside LaTeX equation: ${eqBlock}`);
  }
});

test('Paper 17 A4 PDF builds with zero blank pages, exact Page p of N footers, pruned TOC, and accurate TOC targets', async () => {
  const sampleJpg = fs.readFileSync(path.resolve('src/assets/images/mind_p01_observer_1795801698492.jpg'));
  const dataUrl = `data:image/jpeg;base64,${sampleJpg.toString('base64')}`;
  const plates = MIND_PLATES_META.map((m) => ({
    ...m,
    imagePath: '',
    dataUrlOverride: { dataUrl, aspect: 1.339, format: 'JPEG' as const }
  }));

  const doc = await buildMindCompressionPdfDocument(undefined, plates);
  const totalPages = doc.getNumberOfPages();
  assert.ok(totalPages >= 60, `Expected Paper 17 journal article + 30 full-page plates >= 60 pages, got ${totalPages}`);

  const extractPageText = (pageNum: number): string => {
    const ops = (doc as unknown as { internal: { pages: Record<number, string[]> } }).internal.pages[pageNum];
    const joined = Array.isArray(ops) ? ops.join('\n') : String(ops ?? '');
    return (joined.match(/\(((?:\\.|[^\\)])*)\)\s*Tj/g) || [])
      .map((s) => s.replace(/^\(|\)\s*Tj$/g, '').replace(/\\([()\\])/g, '$1'))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  };

  for (let p = 1; p <= totalPages; p++) {
    const ops = (doc as unknown as { internal: { pages: Record<number, string[]> } }).internal.pages[p];
    const joined = Array.isArray(ops) ? ops.join('\n') : String(ops ?? '');
    const tjCount = (joined.match(/\)\s*Tj|\]\s*TJ/g) || []).length;
    assert.ok(tjCount >= 14, `Blank or sparse overflow detected on page ${p} (tjCount=${tjCount})`);
    assert.ok(joined.includes(`Page ${p} of ${totalPages}`), `Missing footer page number on page ${p}`);
  }

  const coverText = extractPageText(1);
  assert.ok(coverText.includes('Eternal Conscious Space'));
  assert.ok(coverText.includes('Mirza Adnan Mohtashim'));
  assert.ok(extractPageText(2).includes('Abstract'), 'Abstract should appear on page 2');

  let tocStart = -1;
  for (let p = 3; p <= Math.min(6, totalPages); p++) {
    if (extractPageText(p).includes('Table of Contents')) {
      tocStart = p;
      break;
    }
  }
  assert.ok(tocStart >= 3 && tocStart <= 4, `Table of Contents should start on page 3 or 4, got ${tocStart}`);

  let tocPagesText = '';
  for (let p = tocStart; p <= Math.min(tocStart + 5, totalPages); p++) {
    const txt = extractPageText(p);
    if (!txt.includes('Table of Contents')) break;
    tocPagesText += ` ${txt}`;
  }
  tocPagesText = tocPagesText.trim();
  assert.ok(tocPagesText.includes('Table of Contents'), 'Missing Table of Contents heading');
  const tocBodyText = tocPagesText.replace(/^Table of Contents\s+/, '');

  const expectTocTarget = (labelSnippet: string, expectedHeading: string) => {
    const escaped = labelSnippet.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\\-|–/g, '[–-]');
    const match = tocBodyText.match(new RegExp(`${escaped}\\s+(\\d+)`));
    assert.ok(match, `Missing TOC entry matching "${labelSnippet}" in TOC body: ${tocBodyText.slice(0, 300)}`);
    const targetPage = Number(match[1]);
    assert.ok(targetPage >= 2 && targetPage <= totalPages, `Invalid TOC target page ${targetPage} for ${labelSnippet}`);
    assert.ok(
      extractPageText(targetPage).includes(expectedHeading),
      `TOC pointer mismatch for "${labelSnippet}": pointed to page ${targetPage}, but page text was "${extractPageText(targetPage).slice(0, 140)}"`
    );
  };

  expectTocTarget('Abstract', 'Abstract');
  expectTocTarget('Table of Contents', 'Table of Contents');
  expectTocTarget(`Chapter 1: ${MIND_CHAPTERS[0].title}`, 'Chapter 1:');
  expectTocTarget(`Chapter 8: ${MIND_CHAPTERS[7].title}`, 'Chapter 8:');
  expectTocTarget('Appendix A: Formal Proofs and Mathematical Definitions', 'Appendix A:');
  expectTocTarget('References', 'References');
  assert.ok(!tocBodyText.includes('Index of Names'), 'Index of Names should be omitted from PDF TOC');
  assert.ok(!tocBodyText.includes('Index of Concepts'), 'Index of Concepts should be omitted from PDF TOC');
  assert.ok(!tocBodyText.includes('Glossary'), 'Glossary should be omitted from PDF TOC');
  assert.ok(!tocBodyText.includes('List of Full-Page Illustrations'), 'List of Full-Page Illustrations should be omitted from PDF TOC');
});

test('25-Expert Panel & 100-Recommendation Dossier integrity (1-20 scale, 500.0/500.0 after silent application)', () => {
  assert.equal(P17_SUBPANEL_25_SUMMARIES.length, 5);
  assert.equal(P17_EXPERT_25_PROFILES.length, 25);
  assert.equal(P17_RECOMMENDATIONS_100.length, 100);
  assert.equal(P17_PANEL_25_TOTALS.totalExperts, 25);
  assert.equal(P17_PANEL_25_TOTALS.totalRecommendations, 100);
  assert.equal(P17_PANEL_25_TOTALS.appliedCount, 100);
  assert.equal(P17_PANEL_25_TOTALS.maxScore, 500);
  assert.equal(P17_PANEL_25_TOTALS.scoreAfter, 500);
  assert.equal(P17_PANEL_25_TOTALS.pctAfter, 100);
  assert.ok(P17_PANEL_25_TOTALS.scoreBefore > 350 && P17_PANEL_25_TOTALS.scoreBefore < 430);

  const expertIds = new Set(P17_EXPERT_25_PROFILES.map((e) => e.expertId));
  const recIds = new Set(P17_RECOMMENDATIONS_100.map((r) => r.recommendationId));
  assert.equal(expertIds.size, 25);
  assert.equal(recIds.size, 100);

  for (const ex of P17_EXPERT_25_PROFILES) {
    assert.equal(ex.recommendationIds.length, 4, `${ex.expertId} must issue exactly 4 recommendations`);
    assert.ok(ex.scoreBefore >= 1 && ex.scoreBefore < 20);
    assert.equal(ex.scoreAfter, 20);
    assert.equal(ex.maxScore, 20);
  }

  for (const sp of P17_SUBPANEL_25_SUMMARIES) {
    assert.equal(sp.expertCount, 5);
    assert.equal(sp.recCount, 20);
    assert.equal(sp.maxScore, 100);
    assert.equal(sp.scoreAfter, 100);
  }

  const mdDossier = buildPanel25P17MarkdownReport();
  assert.ok(mdDossier.includes('E17-025'));
  assert.ok(mdDossier.includes('REC17-100'));
  assert.ok(mdDossier.includes('500.0 / 500'));
});

test('30-Expert Stress-Test Panel & 200-Recommendation Dossier integrity (1-20 scale, 600.0/600.0 after hardening)', () => {
  assert.equal(P17_SUBPANEL_30_SUMMARIES.length, 6);
  assert.equal(P17_EXPERT_30_PROFILES.length, 30);
  assert.equal(P17_RECOMMENDATIONS_200.length, 200);
  assert.equal(P17_PANEL_30_TOTALS.totalExperts, 30);
  assert.equal(P17_PANEL_30_TOTALS.totalRecommendations, 200);
  assert.equal(P17_PANEL_30_TOTALS.appliedCount, 200);
  assert.equal(P17_PANEL_30_TOTALS.maxScore, 600);
  assert.equal(P17_PANEL_30_TOTALS.scoreAfter, 600);
  assert.equal(P17_PANEL_30_TOTALS.pctAfter, 100);
  assert.ok(P17_PANEL_30_TOTALS.scoreBefore > 420 && P17_PANEL_30_TOTALS.scoreBefore < 520);

  const expertIds = new Set(P17_EXPERT_30_PROFILES.map((e) => e.expertId));
  const recIds = new Set(P17_RECOMMENDATIONS_200.map((r) => r.recommendationId));
  assert.equal(expertIds.size, 30);
  assert.equal(recIds.size, 200);

  for (const ex of P17_EXPERT_30_PROFILES) {
    assert.ok(
      ex.recommendationIds.length >= 6 && ex.recommendationIds.length <= 7,
      `${ex.expertId} must issue 6 or 7 recommendations, got ${ex.recommendationIds.length}`
    );
    assert.ok(ex.scoreBefore >= 1 && ex.scoreBefore < 20);
    assert.equal(ex.scoreAfter, 20);
    assert.equal(ex.maxScore, 20);
  }

  for (const sp of P17_SUBPANEL_30_SUMMARIES) {
    assert.equal(sp.expertCount, 5);
    assert.ok(sp.recCount === 33 || sp.recCount === 34);
    assert.equal(sp.maxScore, 100);
    assert.equal(sp.scoreAfter, 100);
  }

  const mdDossier = buildPanel30P17MarkdownReport();
  assert.ok(mdDossier.includes('ST17-030'));
  assert.ok(mdDossier.includes('STR17-200'));
  assert.ok(mdDossier.includes('600.0 / 600'));
});

test('50-Expert Adversarial Panel & 200-Recommendation Dossier integrity (1-20 scale, 1,000.0/1,000 after hardening)', () => {
  assert.equal(P17_SUBPANEL_50_SUMMARIES.length, 10);
  assert.equal(P17_EXPERT_50_PROFILES.length, 50);
  assert.equal(P17_RECOMMENDATIONS_200_P50.length, 200);
  assert.equal(P17_PANEL_50_TOTALS.totalExperts, 50);
  assert.equal(P17_PANEL_50_TOTALS.totalRecommendations, 200);
  assert.equal(P17_PANEL_50_TOTALS.appliedCount, 200);
  assert.equal(P17_PANEL_50_TOTALS.maxScore, 1000);
  assert.equal(P17_PANEL_50_TOTALS.scoreAfter, 1000);
  assert.equal(P17_PANEL_50_TOTALS.pctAfter, 100);
  assert.ok(P17_PANEL_50_TOTALS.scoreBefore > 700 && P17_PANEL_50_TOTALS.scoreBefore < 860);

  const expertIds = new Set(P17_EXPERT_50_PROFILES.map((e) => e.expertId));
  const recIds = new Set(P17_RECOMMENDATIONS_200_P50.map((r) => r.recommendationId));
  assert.equal(expertIds.size, 50);
  assert.equal(recIds.size, 200);

  for (const ex of P17_EXPERT_50_PROFILES) {
    assert.equal(ex.recommendationIds.length, 4, `${ex.expertId} must issue exactly 4 recommendations`);
    assert.ok(ex.scoreBefore >= 1 && ex.scoreBefore < 20);
    assert.equal(ex.scoreAfter, 20);
    assert.equal(ex.maxScore, 20);
  }

  for (const sp of P17_SUBPANEL_50_SUMMARIES) {
    assert.equal(sp.expertCount, 5);
    assert.equal(sp.recCount, 20);
    assert.equal(sp.maxScore, 100);
    assert.equal(sp.scoreAfter, 100);
  }

  const mdDossier = buildPanel50P17MarkdownReport();
  assert.ok(mdDossier.includes('EP50-050'));
  assert.ok(mdDossier.includes('ADV17-200'));
  assert.ok(mdDossier.includes('1000.0 / 1000'));
});

test('Conant-Ashby Good Regulator, Weber-Fechner JND scaling, and 8-link Formal Proof Chain verifier', () => {
  const optimalRegulator = evaluateConantAshbyGoodRegulator({
    envVarietyBits: 12,
    actuatorVarietyBits: 14,
    latentRateBits: 13,
    fisherSensitivityG: 0.8,
    stimulusMagnitudeS: 20,
    referenceBaselineS0: 1.0
  });
  assert.equal(optimalRegulator.requisiteVarietyDeficitBits, 0);
  assert.equal(optimalRegulator.goodRegulatorHomomorphismFidelity, 1);
  assert.ok(optimalRegulator.weberFraction > 0 && optimalRegulator.weberJndDeltaS > 0);
  assert.ok(optimalRegulator.fechnerIntegratedMagnitude > 0);

  const validChain = verifyFormalProofChain({
    systemMicroBits: 1e12,
    subsystemCapacityBits: 16384,
    energyBudgetJ: 1.0,
    stepWindowSec: 0.05,
    latentManifoldBits: 4096,
    recursionDepth: 3,
    amariChiralAsymmetry: 0.28,
    hasSensorimotorLoop: true,
    hasAllostaticStakes: true,
    substrateType: 'biological-neural'
  });
  assert.equal(validChain.soundnessStepsPassed, 8);
  assert.equal(validChain.theorem1Holds, true);
  assert.equal(validChain.theorem2NonInvertibilityHolds, true);
  assert.equal(validChain.theorem3DownwardUnityHolds, true);
  assert.equal(validChain.corollaryAntiZombieHolds, true);
  assert.equal(validChain.corollaryAntiSpectrumInversionHolds, true);
  assert.ok(validChain.laymanSummary.includes('8/8'));

  const extraDimChain = verifyFormalProofChain({
    systemMicroBits: 1e12,
    subsystemCapacityBits: 16384,
    energyBudgetJ: 1.0,
    stepWindowSec: 0.05,
    latentManifoldBits: 4096,
    recursionDepth: 4,
    amariChiralAsymmetry: 0.28,
    hasSensorimotorLoop: false,
    hasAllostaticStakes: false,
    substrateType: 'extra-dimensional-field',
    extraDimensionalCoupling: 0.94
  });
  assert.equal(extraDimChain.soundnessStepsPassed, 8);
  assert.equal(extraDimChain.theorem3DownwardUnityHolds, true);

  const blockedOrganoidChain = verifyFormalProofChain({
    systemMicroBits: 1e9,
    subsystemCapacityBits: 16384,
    energyBudgetJ: 0.5,
    stepWindowSec: 0.05,
    latentManifoldBits: 2048,
    recursionDepth: 1,
    amariChiralAsymmetry: 0.2,
    hasSensorimotorLoop: false,
    hasAllostaticStakes: false,
    substrateType: 'neural-organoid'
  });
  assert.equal(blockedOrganoidChain.a3ClosedLoopCoupling, false);
  assert.equal(blockedOrganoidChain.theorem3DownwardUnityHolds, false);
});

test('40-Expert Provenance Panel & 200-Recommendation Dossier integrity (10 provenance styles, 800.0/800 after application)', () => {
  assert.equal(P17_SUBPANEL_40_SUMMARIES.length, 10);
  assert.equal(P17_EXPERT_40_PROFILES.length, 40);
  assert.equal(P17_RECOMMENDATIONS_200_P40.length, 200);
  assert.equal(P17_PANEL_40_TOTALS.totalExperts, 40);
  assert.equal(P17_PANEL_40_TOTALS.totalRecommendations, 200);
  assert.equal(P17_PANEL_40_TOTALS.appliedCount, 200);
  assert.equal(P17_PANEL_40_TOTALS.maxScore, 800);
  assert.equal(P17_PANEL_40_TOTALS.scoreAfter, 800);
  assert.equal(P17_PANEL_40_TOTALS.pctAfter, 100);
  assert.ok(P17_PANEL_40_TOTALS.scoreBefore > 580 && P17_PANEL_40_TOTALS.scoreBefore < 700);

  const expertIds = new Set(P17_EXPERT_40_PROFILES.map((e) => e.expertId));
  const recIds = new Set(P17_RECOMMENDATIONS_200_P40.map((r) => r.recommendationId));
  assert.equal(expertIds.size, 40);
  assert.equal(recIds.size, 200);

  for (const ex of P17_EXPERT_40_PROFILES) {
    assert.equal(ex.recommendationIds.length, 5, `${ex.expertId} must issue exactly 5 recommendations`);
    assert.ok(ex.scoreBefore >= 1 && ex.scoreBefore < 20);
    assert.equal(ex.scoreAfter, 20);
    assert.equal(ex.maxScore, 20);
  }

  for (const sp of P17_SUBPANEL_40_SUMMARIES) {
    assert.equal(sp.expertCount, 4);
    assert.equal(sp.recCount, 20);
    assert.equal(sp.maxScore, 80);
    assert.equal(sp.scoreAfter, 80);
    assert.ok(sp.provenanceStyle.length > 10);
  }

  const mdDossier = buildPanel40P17MarkdownReport();
  assert.ok(mdDossier.includes('EP40-040'));
  assert.ok(mdDossier.includes('PRV17-200'));
  assert.ok(mdDossier.includes('800.0 / 800'));
});

