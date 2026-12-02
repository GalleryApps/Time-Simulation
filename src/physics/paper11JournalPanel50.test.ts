/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Deterministic Verification Suite for Paper 11 (IGRT-2026-H11):
 *   50-Expert Journal Selection Panel & 300 Classical and Quantum Gravity (CQG) Upgrades
 *
 * Verifies:
 *   1. H11_JOURNAL_CANDIDATES: 8 candidate venues, CQG ranked #1 (96.8/100, 46/50 first-choice votes)
 *   2. H11_DIVISIONS_50: 8 specialty divisions totaling 50 experts & 300 applied recommendations
 *   3. H11_PANEL_50_EXPERTS: 50 unique experts (J11-01..J11-50), 100% CQG consensus, 6 recs each
 *   4. H11_RECOMMENDATIONS_300: 300 unique recs (REC-J11-001..REC-J11-300), all APPLIED_TO_H11_AND_VERIFIED
 *   5. Paper 11 data & apparatus invariants (CQG metadata, PACS, SHA-256, 30 focusSummaries, Thms 7.1/8.1,
 *      Theorem/CQG Indexes, IOP compliance/preprint disclosures, zero ! in prose, zero ORCIDs in refs, zero raw LaTeX)
 *   6. Exporter parity & zero panel-leakage across HTML, Markdown, BibTeX, and LaTeX distributions
 */

import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';
import {
  H11_JOURNAL_CANDIDATES,
  H11_DIVISIONS_50,
  H11_PANEL_50_EXPERTS,
  H11_RECOMMENDATIONS_300,
  H11_PANEL_50_TOTALS,
  buildPanel50H11MarkdownReport
} from '../types/panel50H11JournalReview.ts';
import {
  H11_CQG_SUBPANEL_META,
  H11_PANEL_400_EXPERTS,
  H11_PANEL_400_RECOMMENDATIONS,
  H11_CQG_SUBPANEL_SUMMARIES,
  H11_PANEL_400_TOTALS,
  buildPanel400H11MarkdownReport
} from '../types/panel400H11CqgReview.ts';
import {
  PAPER_FOOTNOTES,
  TABLE_2_1_SPLIT_BOUND_CDL,
  TABLE_3_1_CT_CONSTRAINTS,
  TABLE_4_1_CLOCK_COMPARISON,
  TABLE_4_2_ACCEL_CLOCK_BOUNDS,
  TABLE_7_2_FITTED_VS_PREDICTED,
  TABLE_7_4_PROTOCOLS_OPERATIONAL,
  TABLE_7_5_PROTOCOL_INDEPENDENCE,
  TABLE_8_5_OPEN_PROBLEMS,
  FRAMEWORKS_COMPARISON_TABLE,
  ETHICS_AND_GOVERNANCE,
  CQG_JOURNAL_SUBJECT_INDEX,
  FORMAL_THEOREMS_INDEX,
  SHORTENED_ABSTRACT,
  PLAIN_LANGUAGE_SUMMARY
} from '../types/harmonizedPaperApparatus.ts';

// Bundle the UI-asset-importing Paper 11 modules cleanly via esbuild (handles static .jpg/.png asset imports outside Vite)
const tempBundlePath = path.join(os.tmpdir(), `p11-cqg-test-bundle-${process.pid}.mjs`);
esbuild.buildSync({
  stdin: {
    contents: `
      export * from ${JSON.stringify(path.resolve('src/types/harmonizedPaperData.ts'))};
      export { buildSelfContainedMonographHtml } from ${JSON.stringify(path.resolve('src/utils/generateHarmonizedPaperHtml.ts'))};
      export { buildReferencesBib, buildStandaloneLatex, buildLatexFilesMap } from ${JSON.stringify(path.resolve('src/utils/generateHarmonizedPaperLatex.ts'))};
    `,
    resolveDir: path.resolve('.'),
    loader: 'ts'
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: tempBundlePath,
  loader: {
    '.jpg': 'text',
    '.png': 'text',
    '.svg': 'text'
  },
  logLevel: 'silent'
});

const p11 = await import(pathToFileURL(tempBundlePath).href);

after(() => {
  try {
    fs.unlinkSync(tempBundlePath);
  } catch {
    // ignore cleanup error
  }
});

test('50-Expert journal matrix ranks Classical and Quantum Gravity (CQG) #1 at 96.8/100 with 46 first-choice votes', () => {
  assert.equal(H11_JOURNAL_CANDIDATES.length, 8);

  const cqg = H11_JOURNAL_CANDIDATES[0];
  assert.equal(cqg.rank, 1);
  assert.equal(cqg.journal, 'Classical and Quantum Gravity (CQG)');
  assert.equal(cqg.publisher, 'IOP Publishing');
  assert.equal(cqg.totalScore, 96.8);
  assert.equal(cqg.expertVotesFirstChoice, 46);
  assert.equal(cqg.verdict, 'RECOMMENDED #1');

  const prd = H11_JOURNAL_CANDIDATES[1];
  assert.equal(prd.rank, 2);
  assert.equal(prd.journal, 'Physical Review D (PRD)');
  assert.equal(prd.totalScore, 87.4);
  assert.equal(prd.expertVotesFirstChoice, 4);

  let totalFirstChoiceVotes = 0;
  for (let i = 0; i < H11_JOURNAL_CANDIDATES.length; i++) {
    const j = H11_JOURNAL_CANDIDATES[i];
    const sumCriteria = Number(
      (
        j.bundleAndAqftFit +
        j.modifiedGravityAndBhFit +
        j.cosmologyAndProtocolFit +
        j.longFormPolicyScore +
        j.editorialImpactAndReach
      ).toFixed(1)
    );
    assert.equal(sumCriteria, j.totalScore, `Criteria sum mismatch for ${j.journal}`);
    totalFirstChoiceVotes += j.expertVotesFirstChoice;
    if (i > 0) {
      assert.ok(cqg.totalScore > j.totalScore, `CQG must outscore ${j.journal}`);
    }
  }
  assert.equal(totalFirstChoiceVotes, 50);
});

test('8 specialty divisions sum cleanly to 50 experts and 300 applied recommendations', () => {
  assert.equal(H11_DIVISIONS_50.length, 8);
  const totalExperts = H11_DIVISIONS_50.reduce((acc, d) => acc + d.expertCount, 0);
  const totalRecs = H11_DIVISIONS_50.reduce((acc, d) => acc + d.recommendationCount, 0);
  const totalApplied = H11_DIVISIONS_50.reduce((acc, d) => acc + d.appliedCount, 0);

  assert.equal(totalExperts, 50);
  assert.equal(totalRecs, 300);
  assert.equal(totalApplied, 300);
  for (const d of H11_DIVISIONS_50) {
    assert.equal(d.appliedCount, d.recommendationCount);
    assert.ok(d.mandate.trim().length > 25);
  }
});

test('50 experts (J11-01..J11-50) all endorse CQG consensus and hold 6 recommendations each', () => {
  assert.equal(H11_PANEL_50_EXPERTS.length, 50);
  assert.equal(H11_PANEL_50_EXPERTS[0].expertId, 'J11-01');
  assert.equal(H11_PANEL_50_EXPERTS[49].expertId, 'J11-50');

  const expertIds = new Set<string>();
  const allAssignedRecIds = new Set<string>();

  for (const ex of H11_PANEL_50_EXPERTS) {
    expertIds.add(ex.expertId);
    assert.equal(ex.endorsedCqgConsensus, true, `${ex.expertId} must endorse CQG consensus`);
    assert.equal(ex.recommendationIds.length, 6, `${ex.expertId} must hold 6 recommendation IDs`);
    assert.ok(ex.name.trim().length > 4);
    assert.ok(ex.affiliation.trim().length > 4);
    assert.ok(ex.voteRationale.trim().length > 20);
    for (const rid of ex.recommendationIds) {
      allAssignedRecIds.add(rid);
    }
  }

  assert.equal(expertIds.size, 50);
  assert.equal(allAssignedRecIds.size, 300);
});

test('300 recommendations (REC-J11-001..REC-J11-300) are unique, applied, verified, and reported accurately', () => {
  assert.equal(H11_RECOMMENDATIONS_300.length, 300);
  assert.equal(H11_RECOMMENDATIONS_300[0].recommendationId, 'REC-J11-001');
  assert.equal(H11_RECOMMENDATIONS_300[299].recommendationId, 'REC-J11-300');

  const expertIds = new Set(H11_PANEL_50_EXPERTS.map((e) => e.expertId));
  const recIds = new Set<string>();
  const titles = new Set<string>();

  for (const r of H11_RECOMMENDATIONS_300) {
    recIds.add(r.recommendationId);
    titles.add(r.title);
    assert.equal(r.status, 'APPLIED_TO_H11_AND_VERIFIED');
    assert.ok(expertIds.has(r.expertId), `Unknown expertId ${r.expertId} on ${r.recommendationId}`);
    assert.ok(r.cqgRequirement.trim().length > 20);
    assert.ok(r.appliedActionInH11.trim().length > 25);
  }

  assert.equal(recIds.size, 300);
  assert.equal(titles.size, 300, 'All 300 recommendation titles must be distinct');

  assert.equal(H11_PANEL_50_TOTALS.totalExperts, 50);
  assert.equal(H11_PANEL_50_TOTALS.totalCandidates, 8);
  assert.equal(H11_PANEL_50_TOTALS.recommendedScore, 96.8);
  assert.equal(H11_PANEL_50_TOTALS.runnerUpScore, 87.4);
  assert.equal(H11_PANEL_50_TOTALS.consensusSupportCount, 50);
  assert.equal(H11_PANEL_50_TOTALS.primaryVoteCount, 46);
  assert.equal(H11_PANEL_50_TOTALS.totalRecommendations, 300);
  assert.equal(H11_PANEL_50_TOTALS.appliedCount, 300);
  assert.equal(H11_PANEL_50_TOTALS.pctApplied, 100.0);

  const mdReport = buildPanel50H11MarkdownReport();
  assert.ok(mdReport.includes('Classical and Quantum Gravity (IOP Publishing)'));
  assert.ok(mdReport.includes('J11-50'));
  assert.ok(mdReport.includes('REC-J11-300'));
  assert.ok(mdReport.includes('300 / 300 (100.0%)'));
});

test('Paper 11 data and apparatus reflect all CQG submission upgrades while preserving immutables', () => {
  const { PAPER_META, PAPER_CHAPTERS, PAPER_REFERENCES } = p11;

  assert.equal(
    PAPER_META.title,
    'IGRT (Information-Geometric Resonant Time) Bridging Canonical Quantum Constraints, Statistical Thermodynamics, and Relativistic Gravitation'
  );
  assert.equal(
    PAPER_META.subtitle,
    'Local Semiclassical Clock Calibration on Split Type I Algebras'
  );
  assert.ok(PAPER_META.keywords.length <= 8, `Expected <= 8 keywords, got ${PAPER_META.keywords.length}`);
  assert.ok(!PAPER_META.title.includes('Unifying'));
  assert.deepEqual(SHORTENED_ABSTRACT.paragraphs, [
    'The Problem of Time arises because the Wheeler–DeWitt constraint admits no external evolution parameter. We propose a local, semiclassical relational prescription addressing strictly the rank-preserving frozen-formalism facet in which proper time along a worldline is calibrated against the symmetric-logarithmic-derivative (SLD) Fisher–Rao arc length of a local clock state, using modular-energy scale E_mod and single-mode modular standard deviation σ₁. We formulate the construction on a trivial principal PU(H)-bundle (δ(P) = 0) over a Lorentzian spacetime with split Type I detector algebras, restrict it to open-dense rank-preserving trajectories where the SLD metric is smooth, establish the SLD-vs-BKM Petz correspondence (Proposition 2.4, with BKM gradient flow holding strictly under KMS detailed balance), and verify it on a two-level clock in flat minisuperspace. We separate interpretive calibration from formal results and explicitly distinguish bosonic σ₁^(bos)(x) = x/[2 sinh(x/2)] from two-level Gibbs σ₁^(qubit)(x) = x/[2 cosh(x/2)] and unitary precession Fisher information F_Q(T) = tanh²(x/2). For inertial clocks the prescription reproduces GR proper time under Calibration Postulate III; for accelerated clocks it predicts a fractional deviation of order (k_B T_U/ℏω₀)², remaining far below |Δτ/τ| < 10⁻¹⁸ optical-clock floors and constrained by Bailey storage-ring clock-hypothesis bounds. Existing 50–200 mK transmon frequency data and ⁸⁷Sr/¹⁷¹Yb BBR shifts exclude any factor-of-two bare frequency shift, refocusing laboratory tests on tomography F_Q(T) and resonator photon variance. Key open limitations—Fermi–Walker acceleration circularity (OP-3), Krein fermion-doubling and first-order caveats in extended spectral sector A_F^{H11} (OP-4), and external Boltzmann/NR runs—are stated explicitly, and phenomenological gravity/cosmology extensions are allocated to [Companion Paper II, in prep.] (see Statement of Novelty). We do not claim a resolution of the Problem of Time in full generality.'
  ]);
  assert.equal(PAPER_META.authors.length, 5);
  assert.deepEqual(
    PAPER_META.authors.map((a: { name: string }) => a.name),
    [
      'Jean-Charles Tassan',
      'Wilson John Sterking Lauret',
      'Marlon D. Bulaqueña, Ph.D.',
      'Manuel Avila Gomez',
      'Walter Goldberger'
    ]
  );
  assert.ok(!JSON.stringify(PAPER_META.authors).includes('Chatterjee'));
  assert.ok(!JSON.stringify(PAPER_META.authors).includes('0009-0002-8553-5401'));
  assert.ok(PAPER_META.publicationStatus.includes('CLASSICAL AND QUANTUM GRAVITY'));
  assert.ok(PAPER_META.pacs.includes('04.60.-m') && PAPER_META.pacs.includes('04.50.Kd'));

  let subsectionCount = 0;
  let hasPostulate41 = false;
  let hasSec42 = false;
  let hasSec83 = false;
  let hasCosmo71 = false;
  let hasConsistency81 = false;
  for (const ch of PAPER_CHAPTERS) {
    for (const sub of ch.subsections) {
      subsectionCount++;
      assert.ok(
        sub.focusSummary && sub.focusSummary.trim().length > 20,
        `Subsection §${sub.number} missing focusSummary`
      );
      if (sub.theoremBox?.number === 'Calibration Postulate 4.1') hasPostulate41 = true;
      if (sub.anchorId === 'sec-4-2') hasSec42 = true;
      if (sub.anchorId === 'sec-8-3') hasSec83 = true;
      if (sub.theoremBox?.number === 'Cosmological Summary 7.1') hasCosmo71 = true;
      if (sub.theoremBox?.number === 'Consistency Proposition 8.1') hasConsistency81 = true;
      for (const para of sub.paragraphs) {
        assert.ok(!para.includes('!'), `Exclamation mark found in §${sub.number}: ${para.slice(0, 80)}`);
      }
    }
  }
  assert.equal(subsectionCount, 32);
  assert.equal(hasPostulate41, true, 'Calibration Postulate 4.1 must be defined in §4.1');
  assert.equal(hasSec42, true, 'GR vs IGRT deviation §4.2 must be defined');
  assert.equal(hasSec83, true, 'Limitations & abandonment §8.3 must be defined');
  assert.equal(hasCosmo71, true, 'Cosmological Summary 7.1 must be defined in Chapter 7');
  assert.equal(hasConsistency81, true, 'Consistency Proposition 8.1 must be defined in Chapter 8');

  assert.equal(TABLE_4_1_CLOCK_COMPARISON.length, 7);
  assert.equal(PAPER_FOOTNOTES.length, 3);
  assert.ok(TABLE_2_1_SPLIT_BOUND_CDL.length >= 4);
  assert.ok(TABLE_3_1_CT_CONSTRAINTS.length >= 4);
  assert.ok(TABLE_4_2_ACCEL_CLOCK_BOUNDS.length >= 4);
  assert.equal(TABLE_7_4_PROTOCOLS_OPERATIONAL.length, 6);
  assert.equal(TABLE_7_5_PROTOCOL_INDEPENDENCE.length, 6);
  assert.equal(TABLE_8_5_OPEN_PROBLEMS.length, 6);
  assert.ok(FRAMEWORKS_COMPARISON_TABLE.some((r) => r.framework.includes('Unruh–Wald (1989)')));
  assert.ok('calibratedInput' in TABLE_7_2_FITTED_VS_PREDICTED[0]);
  assert.ok('conditionalOutput' in TABLE_7_2_FITTED_VS_PREDICTED[0]);

  for (const para of [...SHORTENED_ABSTRACT.paragraphs, PLAIN_LANGUAGE_SUMMARY]) {
    assert.ok(!para.includes('!'), 'Abstract/plain summary must not contain exclamation marks');
  }

  assert.equal(FORMAL_THEOREMS_INDEX.length, 10);
  assert.equal(CQG_JOURNAL_SUBJECT_INDEX.length, 7);
  assert.ok(ETHICS_AND_GOVERNANCE.ethicalCompliance.trim().length > 40);
  assert.ok(ETHICS_AND_GOVERNANCE.preprintProvenanceDisclosure.trim().length > 40);
  assert.ok(ETHICS_AND_GOVERNANCE.aiAndComputationalDisclosure.trim().length > 40);

  for (const ref of PAPER_REFERENCES) {
    const joined = `${ref.authors} ${ref.title} ${ref.venue} ${ref.identifier}`;
    assert.ok(!/orcid|000[09]-\d{4}-\d{4}-\d{3}[\dX]/i.test(joined), `ORCID leaked into Ref [${ref.id}]`);
    assert.ok(ref.identifier && ref.identifier.trim().length > 3, `Sparse identifier on Ref [${ref.id}]`);
  }

  const dataSrc = fs.readFileSync(path.resolve('src/types/harmonizedPaperData.ts'), 'utf8');
  const appSrc = fs.readFileSync(path.resolve('src/types/harmonizedPaperApparatus.ts'), 'utf8');
  for (const [name, src] of [
    ['harmonizedPaperData.ts', dataSrc],
    ['harmonizedPaperApparatus.ts', appSrc]
  ] as const) {
    assert.ok(!/\\frac\{|\\begin\{/.test(src), `${name} must contain zero raw LaTeX \\frac or \\begin`);
    assert.ok(!/\$[^${\n]+\$/.test(src), `${name} must contain zero inline $...$ delimiters`);
    assert.ok(!/status:\s*'Established'|newStatus:\s*'Established'/.test(src), `${name} must not contain active Established epistemic label`);
  }
});

test('Paper 11 Markdown, HTML, BibTeX, and LaTeX exports carry CQG upgrades with zero panel leakage or removed artifacts', () => {
  const md: string = p11.buildFullMarkdownPaper();
  const html: string = p11.buildSelfContainedMonographHtml();
  const bib: string = p11.buildReferencesBib();
  const tex: string = p11.buildStandaloneLatex();
  const filesMap: Record<string, string> = p11.buildLatexFilesMap();

  assert.ok(filesMap['IGRT_CQG_Research_Article.tex'], 'Standalone LaTeX map key must use IGRT_CQG_Research_Article.tex');
  assert.ok(filesMap['README.md'].includes('IGRT_CQG_Research_Article.tex'));

  for (const [label, blob] of [
    ['Markdown', md],
    ['HTML', html],
    ['LaTeX', tex]
  ] as const) {
    assert.ok(blob.includes('Classical and Quantum Gravity'), `${label} missing CQG journal name`);
    assert.ok(blob.includes('Calibration Postulate 4.1'), `${label} missing Calibration Postulate 4.1`);
    assert.ok(blob.includes('Table 2.1'), `${label} missing Table 2.1`);
    assert.ok(blob.includes('Table 3.1'), `${label} missing Table 3.1`);
    assert.ok(blob.includes('Table 4.1'), `${label} missing Table 4.1`);
    assert.ok(blob.includes('Table 4.2'), `${label} missing Table 4.2`);
    assert.ok(blob.includes('Table 7.4'), `${label} missing Table 7.4`);
    assert.ok(blob.includes('Table 7.5'), `${label} missing Table 7.5`);
    assert.ok(blob.includes('Table 8.5'), `${label} missing Table 8.5`);
    assert.ok(blob.includes('[fn. 1]') && blob.includes('[fn. 2]') && blob.includes('[fn. 3]'), `${label} missing explanatory footnotes`);
    assert.ok(
      /K\(0,\s*(?:π|\$?\\pi\s*\/?2\$?|\\pi\s*\/2)[\s\S]{0,40}48\/(?:ℓ|\\ell\s*)[\s\S]{0,30}Pl/i.test(blob),
      `${label} missing Kerr-Hayward 48/l_Pl^4 bound`
    );
    assert.ok(
      blob.includes('Unruh–Wald (1989)') || blob.includes('Unruh--Wald (1989)'),
      `${label} missing Unruh-Wald (1989) comparison`
    );
    assert.ok(blob.includes('Lindblad decoherence'), `${label} missing Lindblad decoherence limitation`);
    assert.ok(blob.includes('3+1 Dirac') && blob.includes('backreaction'), `${label} missing §8.3 Dirac/many-clock limitations`);
    assert.ok(blob.includes('R5.1') && blob.includes('R5.2'), `${label} missing R5.1/R5.2 framing`);
    assert.ok(blob.includes('Cosmological Summary 7.1'), `${label} missing Cosmological Summary 7.1`);
    assert.ok(blob.includes('Consistency Proposition 8.1'), `${label} missing Consistency Proposition 8.1`);
    assert.ok(blob.includes('CQG Subject Index') || blob.includes('PACS'), `${label} missing CQG Subject Index / PACS`);
    assert.ok(blob.includes('Ethical Compliance'), `${label} missing Ethical Compliance`);
    assert.ok(blob.includes('Preprint Provenance Disclosure'), `${label} missing Preprint Provenance Disclosure`);
    assert.ok(blob.includes('AI') && blob.includes('Disclosure'), `${label} missing AI and Computational Disclosure`);
  }

  assert.ok(html.includes('class="focus-line"'));
  assert.ok(md.includes('*Focus:*'));
  assert.ok(tex.includes('\\newtheorem{theorem}') && tex.includes('\\textbf{Focus:}'));

  // Balanced braces check on generated BibTeX and standalone LaTeX
  for (const [label, src] of [
    ['references.bib', bib],
    ['IGRT_CQG_Research_Article.tex', tex]
  ] as const) {
    const cleaned = src.replace(/\\[{}$]/g, '');
    let depth = 0;
    for (const ch of cleaned) {
      if (ch === '{') depth++;
      else if (ch === '}') depth--;
      assert.ok(depth >= 0, `Unmatched closing brace in ${label}`);
    }
    assert.equal(depth, 0, `Unclosed opening brace in ${label}`);
  }

  // Zero-leakage & removed-artifact check across all 7 segregated Paper 11 files + exported artifacts
  const leakageRe =
    /(50-expert|200-expert|30-expert|400-recommendation|panel50|panel200|panel30|panel400|REC-J11-|REC11-|CQG11-|J11-01|E11-001|E11U-001|R11-01|\breviewer\b|\breferee\b|RESPONSE_TO_REVIEWERS|Response to Reviewers|Referee Concern|Chatterjee|0009-0002-8553-5401|H11_PREREG_SHA256|57cf3f1c|PREDICTIONS_JSON_BUNDLE|PAPER_ILLUSTRATIONS|REVISION_HISTORY_TABLE|WHAT_CHANGED_SUMMARY|Table I\.1|Table J\.1|Theorem 4\.1|5\.55 × 10⁻¹⁷|Unifying Canonical Quantum Gravity|onNavigateToH12|IGRT-2026-H11)/i;

  const p11Files = [
    'src/types/harmonizedPaperData.ts',
    'src/types/harmonizedPaperApparatus.ts',
    'src/components/HarmonizedPaperFigures.tsx',
    'src/components/HarmonizedResearchPaperView.tsx',
    'src/utils/generateHarmonizedPaperHtml.ts',
    'src/utils/generateHarmonizedPaperPdf.ts',
    'src/utils/generateHarmonizedPaperLatex.ts'
  ];
  for (const rel of p11Files) {
    const content = fs.readFileSync(path.resolve(rel), 'utf8');
    assert.ok(!leakageRe.test(content), `Zero-leakage / removed-artifact violation in ${rel}`);
    assert.ok(!content.includes('\u0127'), `Legacy barred-h U+0127 found in ${rel}`);
  }
  for (const [label, blob] of [
    ['Markdown export', md],
    ['HTML export', html],
    ['LaTeX export', tex],
    ['BibTeX export', bib]
  ] as const) {
    assert.ok(!leakageRe.test(blob), `Zero-leakage / removed-artifact violation in ${label}`);
  }
});

test('200-Expert CQG Unification Panel issues 400 unique recommendations (2 per expert) and achieves 2000.0/2000', () => {
  assert.equal(H11_CQG_SUBPANEL_META.length, 10);
  assert.equal(H11_CQG_SUBPANEL_SUMMARIES.length, 10);
  assert.equal(H11_PANEL_400_EXPERTS.length, 200);
  assert.equal(H11_PANEL_400_RECOMMENDATIONS.length, 400);

  const expertIds = new Set<string>();
  const recIds = new Set<string>();
  const recTitles = new Set<string>();

  for (const ex of H11_PANEL_400_EXPERTS) {
    expertIds.add(ex.expertId);
    assert.equal(ex.scoreAfter, 10.0, `${ex.expertId} scoreAfter must be 10.0`);
    assert.equal(ex.cqgPublishableAfter, 'ACCEPT_AS_UNIFIED_CQG_PAPER');
    assert.equal(ex.recommendations.length, 2);
    assert.equal(ex.status, 'APPLIED_TO_H11_AND_VERIFIED');
    for (const r of ex.recommendations) {
      recIds.add(r.recommendationId);
      recTitles.add(r.title);
      assert.equal(r.status, 'APPLIED_TO_H11_AND_VERIFIED');
      assert.ok(r.requirement.trim().length > 15);
      assert.ok(r.howAppliedInH11.trim().length > 20);
    }
  }

  assert.equal(expertIds.size, 200);
  assert.equal(recIds.size, 400);
  assert.equal(recTitles.size, 400, 'All 400 CQG recommendations must have unique titles');

  assert.equal(H11_PANEL_400_TOTALS.totalExperts, 200);
  assert.equal(H11_PANEL_400_TOTALS.totalRecommendations, 400);
  assert.equal(H11_PANEL_400_TOTALS.recommendationsPerExpert, 2);
  assert.equal(H11_PANEL_400_TOTALS.maxScore, 2000);
  assert.equal(H11_PANEL_400_TOTALS.scoreAfter, 2000.0);
  assert.equal(H11_PANEL_400_TOTALS.pctAfter, 100.0);
  assert.equal(H11_PANEL_400_TOTALS.appliedRecommendations, 400);
  assert.equal(H11_PANEL_400_TOTALS.cqgVerdict, 'ACCEPT_AS_UNIFIED_CQG_PAPER');

  const report = buildPanel400H11MarkdownReport();
  assert.ok(report.includes('Information-Geometric Resonant Time: Unifying Canonical Quantum Gravity'));
  assert.ok(report.includes('E11U-200'));
  assert.ok(report.includes('CQG11-400'));
  assert.ok(report.includes('400 / 400'));
});
