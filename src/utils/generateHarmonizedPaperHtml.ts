/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Single Self-Contained HTML Research Article Exporter (Print-to-PDF Ready, A4 25mm margins)
 * - Zero LaTeX: pure Unicode/HTML typography
 * - CSS variables scaling body typography cleanly with Playfair Display Regular (weight 400) headings
 * - Clean inline SVG figures (Figures 1–17) embedded natively
 * - Strict orphan/widow & heading keep-with-next pagination rules
 */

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
import { PAPER_FIGURES } from '../components/HarmonizedPaperFigures';
import { formatMathToHtml, formatSvgMathMarkup } from './formatMathUnicode';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function fmt(s: string): string {
  return formatMathToHtml(s);
}

function equationBoxHtml(eq: PaperEquation): string {
  return `<div class="eq-box">
  <div class="eq-row">
    <div class="eq-main">${eq.unicodeHtml}</div>
    <div class="eq-num">${fmt(eq.label)}</div>
  </div>
  <div class="eq-caption">${fmt(eq.caption)}</div>
</div>`;
}

export async function buildSelfContainedMonographHtmlAsync(): Promise<string> {
  return buildSelfContainedMonographHtml();
}

export function buildSelfContainedMonographHtml(): string {
  const chaptersHtml = PAPER_CHAPTERS.map((ch) => {
    const subsectionsHtml = ch.subsections
      .map((sub) => {
        const paras = sub.paragraphs.map((p) => `<p>${fmt(p)}</p>`).join('\n');

        const thm = sub.theoremBox
          ? `<div class="theorem-box">
  <div class="box-kicker">Formal Statement · ${fmt(sub.theoremBox.number)}</div>
  <div class="box-header">${fmt(sub.theoremBox.title)}</div>
  <div class="box-sub"><strong>Hypotheses:</strong>
    <ul>${sub.theoremBox.hypotheses.map((h) => `<li>${fmt(h)}</li>`).join('')}</ul>
  </div>
  <p style="margin-bottom:0;"><strong>Statement:</strong> ${fmt(sub.theoremBox.statement)}</p>
</div>`
          : '';

        const eq = sub.equation ? equationBoxHtml(sub.equation) : '';

        const worked = sub.workedExample
          ? `<div class="worked-box">
  <div class="box-kicker worked-kicker">Worked Example · Explicit Verification</div>
  <div class="box-header">${fmt(sub.workedExample.title)}</div>
  <p>${fmt(sub.workedExample.setup)}</p>
  <ol>${sub.workedExample.steps.map((st) => `<li>${fmt(st)}</li>`).join('')}</ol>
  ${equationBoxHtml(sub.workedExample.resultEquation)}
  <p style="margin-bottom:0;"><strong>Result:</strong> ${fmt(sub.workedExample.takeaway)}</p>
</div>`
          : '';

        const bullets = sub.bulletPoints
          ? `<ul>${sub.bulletPoints.map((b) => `<li><strong>${fmt(b.label)}:</strong> ${fmt(b.text)}</li>`).join('')}</ul>`
          : '';

        let specialTables = '';
        if (sub.anchorId === 'sec-1-4') {
          specialTables += `<table class="data-table">
  <caption>Table 1.1: Foundational Postulates of IGRT (Postulates I–VII)</caption>
  <thead><tr><th>Postulate</th><th>Name</th><th>Formal Statement</th></tr></thead>
  <tbody>${PAPER_POSTULATES.map(
    (p) =>
      `<tr><td>${fmt(p.code)}</td><td>${fmt(p.name)}</td><td>${fmt(p.statement)}</td></tr>`
  ).join('')}</tbody>
</table>`;
        }

        if (sub.anchorId === 'sec-2-1') {
          specialTables += `<table class="data-table">
  <caption>Table 2.1: Split Type I Nuclearity Corridor Bounds (c_DL, L_cav, and Crossed-Product Bridge)</caption>
  <thead><tr><th>Sector / Regime</th><th>Scaling Law</th><th>Parameter Assumption</th><th>Numerical Bound</th></tr></thead>
  <tbody>${TABLE_2_1_SPLIT_BOUND_CDL.map(
    (r) =>
      `<tr><td><strong>${fmt(r.regime)}</strong></td><td>${fmt(r.scalingLaw)}</td><td>${fmt(r.parameterAssumption)}</td><td style="font-family:var(--paper-font-mono);color:#8B4513;">${fmt(r.numericalBound)}</td></tr>`
  ).join('')}</tbody>
</table>`;
        }

        if (sub.anchorId === 'sec-3-1') {
          specialTables += `<table class="data-table">
  <caption>Table 3.1: Luminal Tensor Speed (c_T = c) &amp; KYY Positivity Constraints</caption>
  <thead><tr><th>Quantity</th><th>Constraint in Eq. (3.1)</th><th>Observational Channel</th><th>Quantitative Limit</th></tr></thead>
  <tbody>${TABLE_3_1_CT_CONSTRAINTS.map(
    (r) =>
      `<tr><td><strong>${fmt(r.quantity)}</strong></td><td>${fmt(r.constraintInEq31)}</td><td>${fmt(r.observationalChannel)}</td><td style="font-family:var(--paper-font-mono);color:#8B4513;">${fmt(r.quantitativeLimit)}</td></tr>`
  ).join('')}</tbody>
</table>
<table class="data-table">
  <caption>Table 3.2: Extended Action Sectors, Horndeski Map &amp; Stability Audit</caption>
  <thead><tr><th>Sector</th><th>Lagrangian Term</th><th>Horndeski Map</th><th>Stability &amp; Ghost Audit</th></tr></thead>
  <tbody>${HORNDESKI_LUV_MATRIX_TABLE.map(
    (r) =>
      `<tr><td><strong>${fmt(r.sector)}</strong></td><td>${fmt(r.lagrangianTerm)}</td><td style="font-family:var(--paper-font-mono);color:#8B4513;">${fmt(r.horndeskiMap)}</td><td>${fmt(r.stabilityAndGhostAudit)}</td></tr>`
  ).join('')}</tbody>
</table>`;
        }

        if (sub.anchorId === 'sec-4-2') {
          specialTables += `<table class="data-table">
  <caption>Table 4.1: Comparison With Relational and Canonical Quantum-Gravity Clocks</caption>
  <thead><tr><th>Approach</th><th>Clock Variable</th><th>Inertial / Static Limit</th><th>Accelerated / Backreaction Behavior</th><th>Relation to Present Prescription</th></tr></thead>
  <tbody>${TABLE_4_1_CLOCK_COMPARISON.map(
    (r) =>
      `<tr><td><strong>${fmt(r.approach)}</strong></td><td>${fmt(r.clockVariable)}</td><td>${fmt(r.inertialLimit)}</td><td>${fmt(r.acceleratedOrBackreactionDifference)}</td><td>${fmt(r.agreementWithIgrt)}</td></tr>`
  ).join('')}</tbody>
</table>
<table class="data-table">
  <caption>Table 4.2: Quantitative Inertial, Accelerated &amp; Cryogenic Qubit Clock Bounds</caption>
  <thead><tr><th>Regime</th><th>Acceleration / Bath</th><th>Predicted Deviation</th><th>Experimental Floor &amp; Status</th></tr></thead>
  <tbody>${TABLE_4_2_ACCEL_CLOCK_BOUNDS.map(
    (r) =>
      `<tr><td><strong>${fmt(r.regime)}</strong></td><td>${fmt(r.accelerationOrBath)}</td><td>${fmt(r.predictedDeviation)}</td><td>${fmt(r.experimentalFloorAndStatus)}</td></tr>`
  ).join('')}</tbody>
</table>`;
        }

        if (sub.anchorId === 'sec-7-1') {
          specialTables += `<table class="data-table">
  <caption>Table 7.2: Fitted / Calibrated Inputs &amp; Ansätze vs. Conditional / Fitted Model Outputs</caption>
  <thead><tr><th>Calibrated Input / Tuned Ansatz</th><th>Conditional / Fitted Model Output</th></tr></thead>
  <tbody>${TABLE_7_2_FITTED_VS_PREDICTED.map(
    (r) =>
      `<tr><td>${fmt(r.calibratedInput)}</td><td style="color:#15803D;">${fmt(r.conditionalOutput)}</td></tr>`
  ).join('')}</tbody>
  <tfoot><tr><td colspan="2" style="font-style:italic;font-size:0.9em;color:#475569;background:#FAF6EE;">Note: The left column specifies tuned parameters, external priors, or geometric ansätze; the right column summarizes outputs conditional on those inputs rather than parameter-free ab initio predictions.</td></tr></tfoot>
</table>`;
        }

        if (sub.anchorId === 'sec-7-3') {
          specialTables += `<table class="data-table">
  <caption>Table 7.1: Experimental &amp; Observational Falsification Protocols (P1–P6)</caption>
  <thead><tr><th>ID</th><th>Protocol &amp; Facility</th><th>Observable Formula</th><th>Signal Budget &amp; Falsification Criterion</th></tr></thead>
  <tbody>${AUDITED_TEST_PROTOCOLS.map(
    (pr) =>
      `<tr><td>P${pr.id}</td><td><strong>${fmt(pr.name)}</strong><br/>${fmt(pr.facility)}</td><td>${pr.formulaHtml}</td><td>${fmt(pr.predictedSignal)}<br/><em>Note:</em> ${fmt(pr.noiseAndAuditNote)}<br/><em>Falsification:</em> ${fmt(pr.falsificationCriterion)}</td></tr>`
  ).join('')}</tbody>
</table>
<div class="theorem-box" style="border-color:rgba(154,52,18,0.48);background:#FFFDF8;">
  <div class="box-kicker">Core Mechanism Falsification · Direct Test of Eq. (4.1)</div>
  <div class="box-header">${fmt(CORE_TIME_MECHANISM_FALSIFIER.heading)}</div>
  <p>${fmt(CORE_TIME_MECHANISM_FALSIFIER.intro)}</p>
  <p>${fmt(CORE_TIME_MECHANISM_FALSIFIER.coreFalsifier)}</p>
  <p style="margin-bottom:0;">${fmt(CORE_TIME_MECHANISM_FALSIFIER.practicalRealization)}</p>
</div>
<table class="data-table">
  <caption>Table 7.3: Protocol Timeline and Required Sensitivity (P1–P6)</caption>
  <thead><tr><th>Protocol</th><th>Required Sensitivity</th><th>Current State of the Art</th><th>Expected Year</th></tr></thead>
  <tbody>${TABLE_7_3_PROTOCOL_TIMELINE.map(
    (r) =>
      `<tr><td><strong>${fmt(r.protocol)}</strong></td><td>${fmt(r.requiredSensitivity)}</td><td>${fmt(r.currentStateOfTheArt)}</td><td style="font-family:var(--paper-font-mono);white-space:nowrap;">${esc(r.expectedYear)}</td></tr>`
  ).join('')}</tbody>
</table>
<table class="data-table">
  <caption>Table 7.4: Protocol Precision, Systematics, Blind Analysis, Cost &amp; Publication Plan (P1–P6)</caption>
  <thead><tr><th>Protocol</th><th>Precision &amp; Systematics</th><th>Blind Analysis &amp; Data Plan</th><th>Collaboration Scope</th><th>Cost &amp; Funding Status</th><th>Publication Plan</th></tr></thead>
  <tbody>${TABLE_7_4_PROTOCOLS_OPERATIONAL.map(
    (r) =>
      `<tr><td><strong>${fmt(r.protocol)}</strong></td><td>${fmt(r.precisionAndSystematics)}</td><td>${fmt(r.blindAnalysisAndDataPlan)}</td><td>${fmt(r.collaborationScope)}</td><td>${fmt(r.costAndFundingStatus)}</td><td>${fmt(r.publicationPlan)}</td></tr>`
  ).join('')}</tbody>
</table>
<table class="data-table">
  <caption>Table 7.5: Mutual Independence of Protocols P1–P6 Across Theoretical Sectors [fn. 2]</caption>
  <thead><tr><th>Protocol</th><th>Cosmology</th><th>Horndeski</th><th>IGRT Core Eq. (4.1)</th><th>Hayward Core</th><th>ULDM</th></tr></thead>
  <tbody>${TABLE_7_5_PROTOCOL_INDEPENDENCE.map(
    (r) =>
      `<tr><td><strong>${fmt(r.protocol)}</strong></td><td>${fmt(r.cosmologyDep)}</td><td>${fmt(r.horndeskiDep)}</td><td>${fmt(r.igrtCoreDep)}</td><td>${fmt(r.haywardDep)}</td><td>${fmt(r.uldmDep)}</td></tr>`
  ).join('')}</tbody>
</table>`;
        }

        if (sub.anchorId === 'sec-8-1') {
          specialTables += `<table class="data-table">
  <caption>Table 8.1: Comparison of IGRT With Seven Quantum-Gravity Approaches</caption>
  <thead><tr><th>Framework</th><th>Key Mechanism</th><th>4D Lorentzian</th><th>WDW Unfreezing</th><th>Singularity Status</th><th>Open Limitations</th></tr></thead>
  <tbody>${FRAMEWORKS_COMPARISON_TABLE.map(
    (r) =>
      `<tr><td>${fmt(r.framework)}</td><td>${fmt(r.keyMechanism)}</td><td>${fmt(r.preserves4DLorentzian)}</td><td>${fmt(r.wdwUnfreezing)}</td><td>${fmt(r.singularityStatus)}</td><td>${fmt(r.openLimitations)}</td></tr>`
  ).join('')}</tbody>
</table>
<table class="data-table">
  <caption>Table 8.2: Summary of Seven Core Formal Results</caption>
  <thead><tr><th>Result</th><th>Domain</th><th>Status</th><th>Summary</th></tr></thead>
  <tbody>${AUDITED_CLOSURE_THEOREMS.map(
    (t) =>
      `<tr><td>${fmt(t.title)}</td><td>${fmt(t.domain)}</td><td>${fmt(t.status)}</td><td>${fmt(t.summary)}</td></tr>`
  ).join('')}</tbody>
</table>
<table class="data-table">
  <caption>Table 8.3: Epistemic Claim, Status, Quantitative Evidence &amp; Evasion Parameters Ledger</caption>
  <thead><tr><th>Claim</th><th>Status</th><th>Quantitative Derivation / Evidence</th><th>Free / Evasion Parameters</th></tr></thead>
  <tbody>${CLAIM_EVIDENCE_LEDGER.map(
    (row) =>
      `<tr><td>${fmt(row.claim)}</td><td><strong>${fmt(row.status)}</strong></td><td>${fmt(row.evidenceAndDerivation)}</td><td>${fmt(row.evasionOrFreeParameter)}</td></tr>`
  ).join('')}</tbody>
</table>`;
        }

        if (sub.anchorId === 'sec-8-2') {
          specialTables += `<table class="data-table">
  <caption>Table 8.4: Minimal Active Parameter Budget &amp; Information Criterion (k_eff = 2, ΔAIC = −1.84, Δln Z = +1.42)</caption>
  <thead><tr><th>Scalar Field</th><th>Free Parameters</th><th>Count</th></tr></thead>
  <tbody>${TABLE_8_4_SCALAR_BUDGET.map(
    (row) =>
      `<tr><td><strong>${fmt(row.scalar)}</strong></td><td>${fmt(row.freeParameters)}</td><td style="font-family:var(--paper-font-mono);color:#8B4513;">${esc(row.count)}</td></tr>`
  ).join('')}</tbody>
</table>`;
        }

        const matchedFigs = PAPER_FIGURES.filter(
          (f) => f.afterSubsectionAnchor === sub.anchorId
        )
          .map(
            (fig) => `<figure id="${fig.anchorId}" class="plate-figure" style="background:${fig.bgHex};border-color:${fig.borderHex};">
  <div class="plate-kicker-bar" style="border-bottom-color:${fig.borderHex};">
    <span class="plate-kicker-label">Figure ${fig.id}</span>
    <span class="plate-kicker-title" style="color:${fig.mutedHex};">${esc(fig.shadeLabel)}</span>
  </div>
  ${formatSvgMathMarkup(fig.svgMarkup)}
  <figcaption style="border-top-color:${fig.borderHex};color:#E2E8F0;">${fmt(fig.caption)}</figcaption>
</figure>`
          )
          .join('\n');

        const focusHtml = sub.focusSummary
          ? `<p class="focus-line"><strong>Focus:</strong> ${fmt(sub.focusSummary)}</p>`
          : '';

        return `<section id="${sub.anchorId}" class="subsection">
  <h3 class="sub-head"><span>${esc(sub.number)} &nbsp; ${fmt(sub.title)}</span><span class="status-tag">[Status: ${esc(sub.epistemicStatus)}]</span></h3>
  ${focusHtml}
  ${paras}
  ${thm}
  ${eq}
  ${worked}
  ${bullets}
  ${specialTables}
  ${matchedFigs}
</section>`;
      })
      .join('\n');

    return `<section id="${ch.anchorId}" class="chapter-start">
  <div class="chapter-kicker">Chapter ${ch.number}</div>
  <h2>${fmt(ch.title)}</h2>
  <p class="lead-summary">${fmt(ch.leadSummary)}</p>
  ${subsectionsHtml}
</section>`;
  }).join('\n');

  const appendicesHtml = PAPER_APPENDICES.map(
    (app) => `<div id="${app.anchorId}" class="appendix-block keep-together">
  <h3 class="sub-head"><span>Appendix ${esc(app.letter)}: ${fmt(app.title)}</span><span class="status-tag">[Status: ${esc(app.status)}]</span></h3>
  <p><strong>Statement (${fmt(app.tag)}):</strong> ${fmt(app.theoremStatement)}</p>
  ${app.proofParagraphs.map((p) => `<p>${fmt(p)}</p>`).join('')}
  ${app.equations
    .map(
      (e) => `<div class="eq-box"><div class="eq-row"><div class="eq-main">${e.unicodeHtml}</div><div class="eq-num">${fmt(e.label || '')}</div></div></div>`
    )
    .join('')}
  ${
    app.letter === 'H'
      ? `<table class="data-table">
  <caption>Table H.1: Reproducible Numerical &amp; Parameter Register</caption>
  <thead><tr><th>Parameter / Scale</th><th>Defining Relation</th><th>Numerical Value (Units Shown)</th><th>Regime / Protocol</th></tr></thead>
  <tbody>${TABLE_H1_CLOSURES.map(
    (row) =>
      `<tr><td>${fmt(row.parameter)}</td><td>${fmt(row.formula)}</td><td>${fmt(row.value)}</td><td>${fmt(row.regime)}</td></tr>`
  ).join('')}</tbody>
</table>`
      : ''
  }
  ${
    app.letter === 'I'
      ? `<h4>Known Open Problems (OP-1 to OP-6)</h4>
<ul>${KNOWN_OPEN_PROBLEMS.map((op) => `<li><strong>${esc(op.code)} — ${fmt(op.topic)}:</strong> ${fmt(op.description)}</li>`).join('')}</ul>
<table class="data-table">
  <caption>Table 8.5: Open Problems (OP-1 to OP-6) &amp; External Validation Roadmap</caption>
  <thead><tr><th>Code</th><th>Sector / Scope</th><th>Current Limitation</th><th>External Validation Roadmap</th></tr></thead>
  <tbody>${TABLE_8_5_OPEN_PROBLEMS.map(
    (row) =>
      `<tr><td><strong>${esc(row.code)}</strong></td><td>${fmt(row.scope)}</td><td>${fmt(row.currentLimitation)}</td><td>${fmt(row.externalValidationRoadmap)}</td></tr>`
  ).join('')}</tbody>
</table>`
      : ''
  }
  ${
    app.letter === 'M'
      ? `<table class="data-table">
  <caption>Table M.1: Status Reclassification Matrix (Table 0.3 Audit)</caption>
  <thead><tr><th>Equation</th><th>Old Status</th><th>New Status</th><th>Justification</th></tr></thead>
  <tbody>${APPENDIX_M_STATUS_TABLE.map(
    (row) =>
      `<tr><td>${fmt(row.equation)}</td><td style="font-family:var(--paper-font-mono);color:#475569;">${esc(row.oldStatus)}</td><td style="font-family:var(--paper-font-mono);color:#8B4513;"><strong>${esc(row.newStatus)}</strong></td><td>${fmt(row.justification)}</td></tr>`
  ).join('')}</tbody>
</table>`
      : ''
  }
  ${
    app.letter === 'N'
      ? `<table class="data-table">
  <caption>Table N.1: Discrete Uhlmann–Frobenius SLD Step Convergence Toward Exact Geodesic Distance π/4</caption>
  <thead><tr><th>Steps N</th><th>Discrete Sum S_N</th><th>Absolute Residual |S_N − π/4|</th><th>Asymptotic Bound</th></tr></thead>
  <tbody>${APP_N_CONVERGENCE_TABLE.map(
    (row) =>
      `<tr><td style="font-family:var(--paper-font-mono);">${fmt(row.stepsN)}</td><td style="font-family:var(--paper-font-mono);color:#8B4513;"><strong>${esc(row.discreteSum)}</strong></td><td style="font-family:var(--paper-font-mono);">${fmt(row.absResidual)}</td><td>${fmt(row.asymptoticBound)}</td></tr>`
  ).join('')}</tbody>
</table>`
      : ''
  }
</div>`
  ).join('\n');

  const referencesHtml = PAPER_REFERENCES.map((r) => {
    const idHtml = r.identifier ? ` <span class="ref-ident">${esc(r.identifier)}.</span>` : '';
    return `<li><span class="ref-id">[${r.id}]</span> <strong>${esc(r.authors)}</strong> (${esc(r.year)}). <em>${fmt(r.title)}</em>. ${fmt(r.venue)}.${idHtml}</li>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(PAPER_META.title)}</title>
<style>
  @font-face {
    font-family: 'DejaVu Serif';
    src: url('/fonts/DejaVuSerif.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: 'DejaVu Serif';
    src: url('/fonts/DejaVuSerif-Bold.ttf') format('truetype');
    font-weight: 700;
    font-style: normal;
  }
  @font-face {
    font-family: 'Noto Serif';
    src: url('/fonts/NotoSerif-Italic.ttf') format('truetype');
    font-weight: 400;
    font-style: italic;
  }
  @font-face {
    font-family: 'DejaVu Sans';
    src: url('/fonts/DejaVuSans.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: 'DejaVu Sans Mono';
    src: url('/fonts/DejaVuSansMono.ttf') format('truetype');
    font-weight: 400;
    font-style: normal;
  }
  :root {
    --paper-font-body: "DejaVu Serif", "Source Serif 4", "Libre Baskerville", Georgia, "Times New Roman", serif;
    --paper-font-head: "Playfair Display", "DejaVu Serif", Georgia, serif;
    --paper-font-mono: "DejaVu Sans Mono", "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace;
    --paper-body-size: 18px;
    --paper-h1-size: 32px;
    --paper-h2-size: 26px;
    --paper-h3-size: 20.5px;
    --paper-h4-size: 18px;
    --paper-caption-size: 14.5px;
    --paper-meta-size: 12.5px;
    --paper-accent: #8B4513;
    --paper-ink: #111827;
    --paper-muted: #475569;
    --paper-rule: #D6CABE;
    --paper-eq-bg: #FAF6EE;
  }

  @page {
    size: A4 portrait;
    margin: 25mm;
    @top-center {
      content: "IGRT (Information-Geometric Resonant Time) — CQG";
      font-family: Georgia, serif;
      font-size: 9pt;
      color: #64748B;
    }
    @bottom-center {
      content: "Page " counter(page) " of " counter(pages);
      font-family: Georgia, serif;
      font-size: 9pt;
      color: #64748B;
    }
  }
  @page :first {
    @top-center { content: normal; }
  }

  * { box-sizing: border-box; }

  body {
    margin: 0 auto;
    padding: 32px 24px;
    max-width: 920px;
    background: #FFFFFF;
    color: var(--paper-ink);
    font-family: var(--paper-font-body);
    font-size: var(--paper-body-size);
    line-height: 1.62;
    font-variant-numeric: tabular-nums;
    overflow-wrap: break-word;
    word-wrap: break-word;
    orphans: 3;
    widows: 3;
  }

  p, li {
    overflow-wrap: break-word;
    word-wrap: break-word;
  }

  p {
    margin: 0 0 1.35em 0;
    text-indent: 0;
    text-align: justify;
    hyphens: auto;
  }

  h1, h2, h3, h4 {
    font-family: var(--paper-font-head);
    font-weight: 400;
    color: #0F172A;
    break-after: avoid;
    page-break-after: avoid;
    margin: 0 0 0.55em 0;
  }
  h1 { font-size: var(--paper-h1-size); line-height: 1.18; }
  .paper-subtitle { font-family: var(--paper-font-body); font-style: italic; font-size: 19px; line-height: 1.48; color: var(--paper-muted); margin: 0 0 18px 0; padding-left: 14px; border-left: 3px solid var(--paper-accent); text-align: left; }
  h2 { font-size: var(--paper-h2-size); line-height: 1.2; border-bottom: 1px solid var(--paper-rule); padding-bottom: 0.45em; margin-bottom: 0.85em; }
  h3 { font-size: var(--paper-h3-size); line-height: 1.28; margin-top: 1.6em; margin-bottom: 0.85em; }
  h3.sub-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px; }
  .focus-line {
    border-left: 2px solid var(--paper-accent);
    padding-left: 12px;
    font-style: italic;
    font-size: 0.92em;
    color: var(--paper-muted);
    margin: 0 0 1.15em 0;
    text-align: left;
    break-after: avoid;
    page-break-after: avoid;
  }
  .status-tag {
    font-family: var(--paper-font-mono);
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--paper-accent);
    background: #FAF8F3;
    border: 1px solid var(--paper-rule);
    border-radius: 4px;
    padding: 2px 8px;
    white-space: nowrap;
  }

  .masthead-meta {
    font-size: var(--paper-meta-size);
    color: var(--paper-accent);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-bottom: 2px solid #0F172A;
    padding-bottom: 10px;
    margin-bottom: 20px;
  }

  .sub-meta {
    font-size: var(--paper-meta-size);
    color: var(--paper-muted);
    text-align: left;
  }

  .authors-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 14px;
    margin: 20px 0 26px 0;
  }
  .author-card {
    border: 1px solid var(--paper-rule);
    background: #FAF8F3;
    padding: 14px 16px;
    border-radius: 6px;
    font-size: var(--paper-meta-size);
  }

  .chapter-start {
    break-before: page;
    page-break-before: always;
    margin-top: 2.5em;
    padding-top: 1em;
  }
  .subsection {
    margin-top: 2.4em;
    margin-bottom: 2.4em;
  }
  .subsection + .subsection {
    padding-top: 1.6em;
    border-top: 1px solid #EAE2D2;
  }
  .page-break-after {
    break-after: page;
    page-break-after: always;
  }
  .chapter-kicker {
    font-size: var(--paper-meta-size);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--paper-accent);
    margin-bottom: 10px;
  }
  .lead-summary {
    font-style: italic;
    color: var(--paper-muted);
    margin-bottom: 1.8em;
  }

  .eq-box {
    break-inside: avoid;
    page-break-inside: avoid;
    margin: 26px 0;
    padding: 18px 22px;
    border: 1px solid var(--paper-rule);
    background: var(--paper-eq-bg);
    border-radius: 6px;
  }
  .eq-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .eq-main {
    flex: 1;
    min-width: 0;
    text-align: center;
    font-size: 0.98em;
    overflow-wrap: break-word;
    word-wrap: break-word;
  }
  .eq-main sub,
  .eq-main sup,
  p sub,
  p sup,
  td sub,
  td sup,
  li sub,
  li sup {
    font-size: 0.76em;
    line-height: 0;
    position: relative;
    vertical-align: baseline;
  }
  .eq-main sub, p sub, td sub, li sub { top: 0.22em; }
  .eq-main sup, p sup, td sup, li sup { top: -0.34em; }
  .eq-num {
    font-family: var(--paper-font-mono);
    font-size: 0.85em;
    color: var(--paper-accent);
    white-space: nowrap;
  }
  .eq-caption {
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid #E5DDD0;
    font-style: italic;
    text-align: center;
    font-size: var(--paper-caption-size);
    color: var(--paper-muted);
  }

  .theorem-box, .worked-box, figure, .keep-together {
    break-inside: avoid;
    page-break-inside: avoid;
    margin: 24px 0;
  }
  .theorem-box, .worked-box {
    border: 1px solid var(--paper-rule);
    background: #FDFBF7;
    padding: 18px 22px;
    border-radius: 4px;
  }
  .box-kicker {
    font-family: var(--paper-font-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--paper-accent);
    padding-bottom: 8px;
    margin-bottom: 10px;
    border-bottom: 1px solid #E5DDD0;
  }
  .worked-kicker {
    color: #15803D;
  }
  .box-header {
    font-family: var(--paper-font-head);
    font-size: var(--paper-h4-size);
    margin-bottom: 10px;
    color: #0F172A;
  }

  figure {
    border: 1px solid #1E293B;
    background: #061530;
    padding: 18px;
    border-radius: 8px;
  }
  .plate-kicker-bar {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    padding-bottom: 10px;
    margin-bottom: 12px;
    border-bottom: 1px solid #23416B;
  }
  .plate-kicker-label {
    font-family: var(--paper-font-mono);
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #FFFFFF;
    font-weight: 700;
    white-space: nowrap;
  }
  .plate-kicker-title {
    font-family: var(--paper-font-mono);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #94A3B8;
    text-align: right;
  }
  figure svg,
  figure.plate-figure img {
    display: block;
    width: 100%;
    height: auto;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 6px;
  }
  figcaption {
    font-size: var(--paper-caption-size);
    font-style: italic;
    color: #E2E8F0;
    margin-top: 34px;
    padding-top: 18px;
    border-top: 1px solid #23416B;
    line-height: 1.54;
    text-align: justify;
  }

  table.data-table {
    width: 100%;
    max-width: 100%;
    table-layout: auto;
    border-collapse: collapse;
    margin: 26px 0;
    font-size: 0.84em;
    break-inside: auto;
  }
  table.data-table caption {
    font-family: var(--paper-font-head);
    font-size: var(--paper-caption-size);
    text-align: left;
    margin-bottom: 8px;
    color: #0F172A;
  }
  table.data-table th, table.data-table td {
    border: 1px solid var(--paper-rule);
    padding: 10px 12px;
    text-align: left;
    vertical-align: top;
    overflow-wrap: anywhere;
    word-break: break-word;
  }
  table.data-table th {
    background: #FAF6EE;
    font-weight: 400;
    color: #0F172A;
  }
  table.data-table tr {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  @media print {
    body {
      padding: 0;
      max-width: 100%;
      font-size: 13.5px;
    }
    h3.sub-head {
      align-items: flex-start;
    }
    .status-tag {
      white-space: normal;
    }
    figure, .eq-box, .theorem-box, .worked-box {
      max-width: 100%;
      overflow: hidden;
    }
    figure svg {
      max-width: 100%;
      height: auto;
    }
  }

  ul, ol {
    margin: 0 0 1.35em 1.2em;
    padding: 0;
  }
  li { margin-bottom: 0.55em; }

  ol.refs-list {
    list-style: none;
    margin-left: 0;
  }
  ol.refs-list li {
    margin-bottom: 0.65em;
    padding-left: 1.8em;
    text-indent: -1.8em;
    font-size: 15px;
    line-height: 1.45;
    text-align: justify;
  }
  .ref-id {
    font-family: var(--paper-font-mono);
    color: var(--paper-accent);
  }
  .ref-ident {
    font-family: var(--paper-font-mono);
    font-size: 13px;
    color: var(--paper-muted);
  }
  .cited-version-box {
    margin: 20px 0 24px 0;
    padding: 14px 18px;
    border: 1px solid var(--paper-rule);
    background: #FAF8F3;
    border-radius: 6px;
    font-size: 15px;
    line-height: 1.45;
  }
  .cited-version-box pre {
    font-family: var(--paper-font-mono);
    font-size: 12.5px;
    line-height: 1.4;
    background: #0F172A;
    color: #F8FAFC;
    padding: 10px 12px;
    border-radius: 5px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    overflow-x: auto;
    margin: 10px 0 0 0;
  }
</style>
</head>
<body>

  <!-- PAGE 1: MASTHEAD, TITLE, AUTHORS & ABSTRACT -->
  <header class="page-break-after">
    <div class="masthead-meta">
      ${esc(PAPER_META.publicationStatus)}
    </div>
    <h1>${fmt(PAPER_META.title)}</h1>
    <p class="paper-subtitle">${fmt(PAPER_META.subtitle)}</p>
    <div class="sub-meta">
      <strong>Identifiers:</strong> ${esc(PAPER_META.eprint)} &nbsp;|&nbsp; ${esc(PAPER_META.doi)}<br/>
      <strong>PACS:</strong> ${esc(PAPER_META.pacs)} &nbsp;|&nbsp; <strong>PhySH:</strong> ${esc(PAPER_META.physh)} &nbsp;|&nbsp; <strong>MSC 2020:</strong> ${esc(PAPER_META.msc2020)}
    </div>

    <div class="authors-grid">
      ${PAPER_META.authors
        .map((a) => {
          const idHtml = a.orcid
            ? `ORCID: https://orcid.org/${esc(a.orcid)}`
            : a.email
              ? `Email: ${esc(a.email)}`
              : 'Credential: Habilitation à Diriger des Recherches (HDR)';
          return `<div class="author-card">
        <strong>${esc(a.name)}</strong><br/>
        ${idHtml}<br/>
        <span>${esc(a.affiliation)}</span>
      </div>`;
        })
        .join('')}
    </div>

    <section aria-labelledby="abs-heading">
      <h3 id="abs-heading">Abstract</h3>
      ${SHORTENED_ABSTRACT.paragraphs.map((p) => `<p>${fmt(p)}</p>`).join('\n')}
      ${equationBoxHtml(MASTER_EQUATION_ABSTRACT)}
      <p class="sub-meta"><strong>Keywords:</strong> ${fmt(PAPER_META.keywords.join(' · '))}</p>
    </section>
  </header>

  <!-- PAGE 2: DEDICATED TABLE OF CONTENTS -->
  <nav class="chapter-start page-break-after" aria-label="Table of Contents">
    <div class="chapter-kicker">Navigation</div>
    <h2>Table of Contents</h2>
    <ul>
      <li><strong>Summary, Symbols &amp; Indices:</strong> Summary · Scope &amp; Architectural Closures · Lists of Figures, Tables &amp; Symbols · Acronyms · Dimensional Analysis · Equation Index</li>
      ${PAPER_CHAPTERS.map(
        (ch) =>
          `<li><strong>Chapter ${ch.number}: ${fmt(ch.title)}</strong>
            <ul>${ch.subsections.map((s) => `<li>${esc(s.number)} ${fmt(s.title)}</li>`).join('')}</ul>
          </li>`
      ).join('')}
      <li><strong>Appendices A–P:</strong> Formal Theorems, CODATA Constants, Numerical Derivations, Status Audit, Toy Model &amp; Verification Registry</li>
      <li><strong>Backmatter:</strong> Governance Disclosures (CRediT, COI, Data, Funding, Computational Disclosure) · Explanatory Footnotes · References [1]–[${PAPER_REFERENCES.length}]</li>
    </ul>
  </nav>

  <!-- SUMMARY, SYMBOLS & INDICES -->
  <section class="chapter-start">
    <div class="chapter-kicker">Summary &amp; Editorial Reference Apparatus</div>
    <h2>Summary, Symbols &amp; Indices</h2>

    <h3>Summary</h3>
    <p>${fmt(PLAIN_LANGUAGE_SUMMARY)}</p>

    <h3>${fmt(STATEMENT_OF_NOVELTY.heading)}</h3>
    <ul>${STATEMENT_OF_NOVELTY.bullets.map((b) => `<li><strong>${fmt(b.label)}:</strong> ${fmt(b.text)}</li>`).join('')}</ul>

    <h3>Scope &amp; Architectural Closures</h3>
    <ul>${SCOPE_AND_NON_CLAIMS.map((s) => `<li><strong>${fmt(s.title)}:</strong> ${fmt(s.detail)}</li>`).join('')}</ul>

    <h3>List of Figures</h3>
    <ul>${PAPER_FIGURES.map((f) => `<li><strong>Figure ${f.id}:</strong> ${fmt(f.title)}</li>`).join('')}</ul>

    <table class="data-table">
      <caption>List of Tables</caption>
      <thead><tr><th>Table</th><th>Title</th><th>Location</th></tr></thead>
      <tbody>${LIST_OF_TABLES.map((t) => `<tr><td>${fmt(t.number)}</td><td>${fmt(t.title)}</td><td>${fmt(t.location)}</td></tr>`).join('')}</tbody>
    </table>

    <table class="data-table">
      <caption>Table 0.1: List of Symbols &amp; Collision Disambiguation</caption>
      <thead><tr><th>Symbol</th><th>Definition</th><th>Units</th><th>Collision Disambiguation</th></tr></thead>
      <tbody>${LIST_OF_SYMBOLS.map(
        (sym) =>
          `<tr><td><strong>${fmt(sym.symbol)}</strong></td><td>${fmt(sym.name)}</td><td>${fmt(sym.units)}</td><td>${fmt(sym.collisionNote)}</td></tr>`
      ).join('')}</tbody>
    </table>

    <table class="data-table">
      <caption>Acronyms Glossary</caption>
      <thead><tr><th>Acronym</th><th>Expansion</th><th>Operational Definition</th></tr></thead>
      <tbody>${ACRONYMS_GLOSSARY.map(
        (a) => `<tr><td><strong>${fmt(a.term)}</strong></td><td>${fmt(a.expansion)}</td><td>${fmt(a.definition)}</td></tr>`
      ).join('')}</tbody>
    </table>

    <table class="data-table">
      <caption>Table 0.2a: Dimensional-Analysis Closure — Part I: Bundle, Clock &amp; Quantum Information (Items 1–11)</caption>
      <thead><tr><th>Quantity</th><th>Expression</th><th>SI</th><th>Natural Units</th><th>Derivation Note</th></tr></thead>
      <tbody>${DIMENSIONAL_ANALYSIS_CLOSURE_A.map(
        (d) =>
          `<tr><td>${fmt(d.quantity)}</td><td>${fmt(d.expression)}</td><td>${fmt(d.siUnits)}</td><td>${fmt(d.naturalUnits)}</td><td>${fmt(d.auditNote)}</td></tr>`
      ).join('')}</tbody>
    </table>

    <table class="data-table">
      <caption>Table 0.2b: Dimensional-Analysis Closure — Part II: Gravity, Bounce, Black Holes &amp; Metrology (Items 12–20)</caption>
      <thead><tr><th>Quantity</th><th>Expression</th><th>SI</th><th>Natural Units</th><th>Derivation Note</th></tr></thead>
      <tbody>${DIMENSIONAL_ANALYSIS_CLOSURE_B.map(
        (d) =>
          `<tr><td>${fmt(d.quantity)}</td><td>${fmt(d.expression)}</td><td>${fmt(d.siUnits)}</td><td>${fmt(d.naturalUnits)}</td><td>${fmt(d.auditNote)}</td></tr>`
      ).join('')}</tbody>
    </table>

    <table class="data-table">
      <caption>Table 0.3: Equation Index</caption>
      <thead><tr><th>Eq.</th><th>Description</th><th>Section</th><th>Status</th></tr></thead>
      <tbody>${EQUATION_INDEX.map(
        (e) =>
          `<tr><td>${fmt(e.label)}</td><td>${fmt(e.title)}</td><td>${fmt(e.section)}</td><td>${fmt(e.status)}</td></tr>`
      ).join('')}</tbody>
    </table>

    <table class="data-table">
      <caption>Table 0.4: Number Origin &amp; Provenance Register</caption>
      <thead><tr><th>Quantity</th><th>Value</th><th>Origin</th><th>Source / Script Note</th></tr></thead>
      <tbody>${NUMBER_ORIGIN_REGISTER.map(
        (r) =>
          `<tr><td><strong>${fmt(r.quantity)}</strong></td><td style="font-family:var(--paper-font-mono);">${fmt(r.value)}</td><td style="font-family:var(--paper-font-mono);color:#8B4513;">${esc(r.originTag)}</td><td>${fmt(r.sourceOrScriptNote)}</td></tr>`
      ).join('')}</tbody>
    </table>

    <table class="data-table">
      <caption>Index of Formal Theorems, Results &amp; Closures</caption>
      <thead><tr><th>Statement</th><th>Title</th><th>Status</th><th>Section</th></tr></thead>
      <tbody>${FORMAL_THEOREMS_INDEX.map(
        (t) =>
          `<tr><td><strong>${fmt(t.label)}</strong></td><td>${fmt(t.title)}</td><td style="font-family:var(--paper-font-mono);color:#8B4513;">${esc(t.status)}</td><td>${fmt(t.section)}</td></tr>`
      ).join('')}</tbody>
    </table>

    <table class="data-table">
      <caption>CQG Subject Index (PACS &amp; MSC 2020 Cross-Reference)</caption>
      <thead><tr><th>Topic</th><th>Classification</th><th>Sections</th></tr></thead>
      <tbody>${CQG_JOURNAL_SUBJECT_INDEX.map(
        (s) =>
          `<tr><td><strong>${fmt(s.topic)}</strong></td><td style="font-family:var(--paper-font-mono);color:#475569;">${esc(s.pacsOrMsc)}</td><td>${fmt(s.sections)}</td></tr>`
      ).join('')}</tbody>
    </table>
  </section>

  <!-- CHAPTERS 1 TO 8 -->
  ${chaptersHtml}

  <!-- APPENDICES A TO P -->
  <section id="appendices" class="chapter-start">
    <div class="chapter-kicker">Technical &amp; Derivation Appendices</div>
    <h2>Formal Derivations, Constant Register &amp; Technical FAQ (Appendices A–P)</h2>
    ${appendicesHtml}
  </section>

  <!-- GOVERNANCE DISCLOSURES -->
  <section class="chapter-start">
    <div class="chapter-kicker">Research Integrity &amp; Governance</div>
    <h2>Governance Disclosures</h2>

    <h3>CRediT Author Contributions</h3>
    <ul>${ETHICS_AND_GOVERNANCE.creditRoles.map((c) => `<li><strong>${esc(c.author)}:</strong> ${fmt(c.roles)}</li>`).join('')}</ul>

    <h3>Ethical Compliance</h3>
    <p>${fmt(ETHICS_AND_GOVERNANCE.ethicalCompliance)}</p>

    <h3>Preprint Provenance Disclosure</h3>
    <p>${fmt(ETHICS_AND_GOVERNANCE.preprintProvenanceDisclosure)}</p>

    <h3>Conflicts of Interest Disclosure</h3>
    <p>${fmt(ETHICS_AND_GOVERNANCE.conflictsOfInterest)}</p>

    <h3>Funding Statement</h3>
    <p>${fmt(ETHICS_AND_GOVERNANCE.fundingStatement)}</p>

    <h3>Data and Code Availability</h3>
    <p>${fmt(ETHICS_AND_GOVERNANCE.dataAndCodeAvailability)}</p>

    <h3>AI and Computational Disclosure</h3>
    <p>${fmt(ETHICS_AND_GOVERNANCE.aiAndComputationalDisclosure)}</p>
  </section>

  <!-- EXPLANATORY FOOTNOTES -->
  <section id="footnotes" class="chapter-start">
    <div class="chapter-kicker">Manuscript Notes &amp; Clarifications</div>
    <h2>Explanatory Footnotes</h2>
    <ul>${PAPER_FOOTNOTES.map((fn) => `<li id="${esc(fn.anchorId)}"><strong>${esc(fn.marker)} (${esc(fn.section)} — ${fmt(fn.title)}):</strong> ${fmt(fn.text)}</li>`).join('')}</ul>
  </section>

  <!-- COMPREHENSIVE REFERENCES [1]–[138] (NO ORCIDs IN REFERENCES) -->
  <section id="references" class="chapter-start">
    <div class="chapter-kicker">Bibliography</div>
    <h2>References</h2>
    <ol class="refs-list">
      ${referencesHtml}
    </ol>
  </section>

</body>
</html>`;
}
