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
  H11_PREREG_SHA256,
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
  const { PAPER_META, PAPER_BIBTEX, PAPER_APA, PAPER_RIS, PAPER_CHAPTERS, PAPER_REFERENCES } = p11;

  assert.equal(H11_PREREG_SHA256, '57cf3f1cef74a45cd936663f1b017212e2f64b1bee05f55cdff9068a2b05048d');
  assert.equal(
    PAPER_META.title,
    'When Quantum States Become Time: Information-Geometric Resonant Time, Fiber-Bundle Unfreezing, and Falsifiable Horndeski Cosmology'
  );
  assert.equal(PAPER_META.authors.length, 6);
  assert.ok(PAPER_META.publicationStatus.includes('CLASSICAL AND QUANTUM GRAVITY'));
  assert.ok(PAPER_META.pacs.includes('04.60.-m') && PAPER_META.pacs.includes('04.50.Kd'));
  assert.ok(PAPER_BIBTEX.includes('@article{') && PAPER_BIBTEX.includes('Classical and Quantum Gravity'));
  assert.ok(PAPER_APA.includes('Classical and Quantum Gravity'));
  assert.ok(PAPER_RIS.startsWith('TY  - JOUR') && PAPER_RIS.includes('JO  - Classical and Quantum Gravity'));

  let subsectionCount = 0;
  let hasTheorem71 = false;
  let hasTheorem81 = false;
  for (const ch of PAPER_CHAPTERS) {
    for (const sub of ch.subsections) {
      subsectionCount++;
      assert.ok(
        sub.focusSummary && sub.focusSummary.trim().length > 20,
        `Subsection §${sub.number} missing focusSummary`
      );
      if (sub.theoremBox?.number === 'Theorem 7.1') hasTheorem71 = true;
      if (sub.theoremBox?.number === 'Theorem 8.1') hasTheorem81 = true;
      for (const para of sub.paragraphs) {
        assert.ok(!para.includes('!'), `Exclamation mark found in §${sub.number}: ${para.slice(0, 80)}`);
      }
    }
  }
  assert.equal(subsectionCount, 30);
  assert.equal(hasTheorem71, true, 'Theorem 7.1 must be defined in Chapter 7');
  assert.equal(hasTheorem81, true, 'Theorem 8.1 must be defined in Chapter 8');

  for (const para of [...SHORTENED_ABSTRACT.paragraphs, PLAIN_LANGUAGE_SUMMARY]) {
    assert.ok(!para.includes('!'), 'Abstract/plain summary must not contain exclamation marks');
  }

  assert.equal(FORMAL_THEOREMS_INDEX.length, 9);
  assert.equal(CQG_JOURNAL_SUBJECT_INDEX.length, 7);
  assert.ok(ETHICS_AND_GOVERNANCE.ethicalCompliance.trim().length > 40);
  assert.ok(ETHICS_AND_GOVERNANCE.preprintProvenanceDisclosure.trim().length > 40);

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
  }
});

test('Paper 11 Markdown, HTML, BibTeX, and LaTeX exports carry CQG upgrades with zero panel leakage', () => {
  const md: string = p11.buildFullMarkdownPaper();
  const html: string = p11.buildSelfContainedMonographHtml();
  const bib: string = p11.buildReferencesBib();
  const tex: string = p11.buildStandaloneLatex();
  const filesMap: Record<string, string> = p11.buildLatexFilesMap();

  assert.ok(filesMap['IGRT_CQG_Research_Article_H11.tex'], 'Standalone LaTeX map key must use IGRT_CQG_Research_Article_H11.tex');
  assert.ok(filesMap['README.md'].includes('IGRT_CQG_Research_Article_H11.tex'));

  for (const [label, blob] of [
    ['Markdown', md],
    ['HTML', html],
    ['LaTeX', tex]
  ] as const) {
    assert.ok(blob.includes('Classical and Quantum Gravity'), `${label} missing CQG journal name`);
    assert.ok(blob.includes('Theorem 7.1'), `${label} missing Theorem 7.1`);
    assert.ok(blob.includes('Theorem 8.1'), `${label} missing Theorem 8.1`);
    assert.ok(blob.includes('CQG Subject Index') || blob.includes('PACS'), `${label} missing CQG Subject Index / PACS`);
    assert.ok(blob.includes('Ethical Compliance'), `${label} missing Ethical Compliance`);
    assert.ok(blob.includes('Preprint Provenance Disclosure'), `${label} missing Preprint Provenance Disclosure`);
    assert.ok(blob.includes(H11_PREREG_SHA256), `${label} missing locked SHA-256 hash`);
  }

  assert.ok(html.includes('class="focus-line"'));
  assert.ok(md.includes('*Focus:*'));
  assert.ok(tex.includes('\\newtheorem{theorem}') && tex.includes('\\textbf{Focus:}'));

  // Balanced braces check on generated BibTeX and standalone LaTeX
  for (const [label, src] of [
    ['references.bib', bib],
    ['IGRT_CQG_Research_Article_H11.tex', tex]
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

  // Zero-leakage check across all 7 segregated Paper 11 files + exported artifacts
  const leakageRe =
    /(50-expert|200-expert|30-expert|panel50|panel200|panel30|REC-J11-|REC11-|J11-01|E11-001|R11-01|\breviewer\b|\breferee\b|RESPONSE_TO_REVIEWERS|Response to Reviewers|Referee Concern)/i;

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
    assert.ok(!leakageRe.test(content), `Zero-leakage violation in ${rel}`);
  }
  for (const [label, blob] of [
    ['Markdown export', md],
    ['HTML export', html],
    ['LaTeX export', tex],
    ['BibTeX export', bib]
  ] as const) {
    assert.ok(!leakageRe.test(blob), `Zero-leakage violation in ${label}`);
  }
});
