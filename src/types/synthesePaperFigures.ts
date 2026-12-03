/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Eight Deterministic Programmatic Vector Scientific Schematics (Figures 1–8)
 * distributed cleanly across the Split Three-Paper Programme:
 * - Paper I (Synthese): Figures 1–2
 * - Paper II (Formal & Physical Apparatus): Figures 3–6
 * - Paper III (Experimental-Design Note): Figures 7–8
 *
 * Palette: Strictly calibrated from #08182E, #0B203B, #0F294A, #14335A, #263B54, #35485B,
 *          #51677B, #6A8195, #12373A, #28676A, #48827E, #629E99, #87B9B2, #A6BCC8, #BFD0DA, #F0F6FA.
 * Zero AI-generated raster images; every label/axis defined explicitly in text and captions.
 * Dimensions: A4 Portrait Proportion (viewBox="0 0 740 1046", ratio 1 : 1.4135).
 */

import type { SynthesePaperId } from './syntheseCompanionPapers';

export interface SyntheseFigureSpec {
  id: string;
  paperId: SynthesePaperId;
  figureNumber: string;
  anchorChapter: number;
  title: string;
  caption: string;
  svgMarkup: string;
}

function techDefs(uid: string): string {
  return `<defs>
    <radialGradient id="${uid}-ground" cx="50%" cy="46%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="56%" stop-color="#0B203B"/>
      <stop offset="100%" stop-color="#08182E"/>
    </radialGradient>
    <pattern id="${uid}-hatch-fine" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M0,12 L12,0" stroke="#87B9B2" stroke-width="0.6" stroke-opacity="0.22"/>
    </pattern>
    <pattern id="${uid}-grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#35485B" stroke-width="0.6" stroke-opacity="0.45"/>
    </pattern>
    <marker id="${uid}-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0,1.5 L9,5 L0,8.5 z" fill="#87B9B2"/>
    </marker>
    <marker id="${uid}-arrow-ice" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0,1.5 L9,5 L0,8.5 z" fill="#F0F6FA"/>
    </marker>
  </defs>`;
}

function plateChrome(uid: string, headerTag: string, titleLine: string, subLine: string, footerLeft: string, footerRight: string): string {
  return `
    <rect x="0" y="0" width="740" height="1046" fill="url(#${uid}-ground)"/>
    <rect x="20" y="20" width="700" height="1006" fill="url(#${uid}-grid)" stroke="#51677B" stroke-width="1.4"/>
    <rect x="28" y="28" width="684" height="990" fill="none" stroke="#87B9B2" stroke-opacity="0.45" stroke-width="0.8"/>
    <text x="44" y="60" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2" letter-spacing="1.6">${headerTag}</text>
    <text x="44" y="92" font-family="Playfair Display, Georgia, serif" font-size="22" fill="#F0F6FA">${titleLine}</text>
    <text x="44" y="116" font-family="DejaVu Sans, sans-serif" font-size="12.5" fill="#BFD0DA">${subLine}</text>
    <line x1="44" y1="134" x2="696" y2="134" stroke="#51677B" stroke-width="1.1"/>
    <line x1="44" y1="984" x2="696" y2="984" stroke="#51677B" stroke-width="1.1"/>
    <text x="44" y="1006" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#A6BCC8">${footerLeft}</text>
    <text x="696" y="1006" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">${footerRight}</text>
  `;
}

// ---------------------------------------------------------------------------
// FIGURE 1 (Paper I · Ch. 1): NSOE Operational Architecture & Mediated rep(o)
// ---------------------------------------------------------------------------
function svgFigure1(): string {
  const uid = 'fig1';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 1046" width="740" height="1046">
    ${techDefs(uid)}
    ${plateChrome(
      uid,
      'PAPER I · SYNTHESE · CHAPTER 1 (§1 · DEF. 1–2)',
      'Non-Simultaneous Operational Exclusion (NSOE)',
      'Why live transition Trans_o(I_now) cannot co-appear exhaustively inside Σ_o(t₂)',
      'Symbols: e₁,e₂ = env. states; B_o = screening collar; rep(o) = mediated proxy',
      'Programmatic Vector Schematic'
    )}

    <!-- Panel A: Pre-Axiomatic Definition 1 (No A2 Built In) -->
    <rect x="44" y="156" width="652" height="236" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="182" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">A. PRE-AXIOMATIC OBSERVER (DEFINITION 1 — NO A2 PARITY BUILT IN)</text>

    <rect x="64" y="206" width="166" height="128" fill="#14335A" stroke="#629E99" stroke-width="1.2"/>
    <text x="147" y="232" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="13" fill="#F0F6FA">Environment E</text>
    <text x="147" y="256" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#BFD0DA">States e₁ ≠ e₂</text>
    <text x="147" y="280" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#A6BCC8">(World input at t₁)</text>
    <text x="147" y="314" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">No A2 peer assumption</text>

    <line x1="230" y1="270" x2="294" y2="270" stroke="#87B9B2" stroke-width="1.8" marker-end="url(#${uid}-arrow)"/>
    <text x="262" y="256" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Coupling</text>

    <rect x="298" y="206" width="186" height="128" fill="#12373A" stroke="#87B9B2" stroke-width="1.5"/>
    <text x="391" y="232" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="13" fill="#F0F6FA">Subsystem o (t₁)</text>
    <text x="391" y="258" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">D_TV(ρ(e₁), ρ(e₂)) ≥ δ</text>
    <text x="391" y="284" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Latching Sensor: PASS</text>
    <text x="391" y="306" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#A6BCC8">Non-Latching Thermostat: FAIL</text>

    <line x1="484" y1="270" x2="536" y2="270" stroke="#87B9B2" stroke-width="1.8" marker-end="url(#${uid}-arrow)"/>
    <text x="510" y="256" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">t₂ &gt; t₁</text>

    <rect x="540" y="206" width="136" height="128" fill="#14335A" stroke="#629E99" stroke-width="1.2"/>
    <text x="608" y="234" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="13" fill="#F0F6FA">Retrieval M</text>
    <text x="608" y="260" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#87B9B2">D_TV(M(ρ), ρ₀) ≥ δ/2</text>
    <text x="608" y="286" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Persistent record</text>
    <text x="608" y="308" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#A6BCC8">Minimal Obs_phys</text>

    <text x="64" y="370" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">Non-circularity: Definition 1 requires distinguishable transitions + persistence across t₁ &lt; t₂, leaving A2–A4 open.</text>

    <!-- Panel B: Active NSOE Mechanism Across I_now = [t₁, t₂] -->
    <rect x="44" y="416" width="652" height="330" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="442" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">B. CONCURRENT MEREOLOGY ACROSS ACTIVE INTERVAL I_now = [t₁, t₂] (DEFINITION 2 · NSOE)</text>

    <!-- Outer Composite System o -->
    <rect x="66" y="464" width="608" height="226" rx="4" fill="#0F294A" stroke="#6A8195" stroke-dasharray="6 4" stroke-width="1.4"/>
    <text x="82" y="486" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#A6BCC8">Composite Observer o = (Inside_o , B_o , Trans_o(I_now))</text>

    <!-- Ext_o and Collar B_o -->
    <rect x="82" y="508" width="128" height="156" fill="#14335A" stroke="#51677B" stroke-width="1.2"/>
    <text x="146" y="544" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="13" fill="#F0F6FA">Ext_o</text>
    <text x="146" y="568" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Target x, mirror,</text>
    <text x="146" y="586" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">prior trace o(t₀)</text>

    <rect x="224" y="508" width="54" height="156" fill="url(#${uid}-hatch-fine)" stroke="#87B9B2" stroke-width="1.4"/>
    <text x="251" y="580" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">B_o</text>
    <text x="251" y="600" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10" fill="#87B9B2">Collar</text>

    <line x1="210" y1="586" x2="224" y2="586" stroke="#F0F6FA" stroke-width="1.5"/>
    <line x1="278" y1="586" x2="296" y2="586" stroke="#87B9B2" stroke-width="1.6" marker-end="url(#${uid}-arrow)"/>

    <!-- Active Transition Trans_o(I_now) Excluded -->
    <rect x="300" y="508" width="152" height="156" fill="#28676A" fill-opacity="0.35" stroke="#87B9B2" stroke-width="1.8"/>
    <text x="376" y="538" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">Trans_o(t₁ → t₂)</text>
    <text x="376" y="562" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#F0F6FA">Active Read / Bind /</text>
    <text x="376" y="580" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#F0F6FA">Write Execution</text>
    <rect x="314" y="600" width="124" height="46" fill="#08182E" stroke="#F0F6FA" stroke-width="1"/>
    <text x="376" y="620" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">EXCLUDED FROM</text>
    <text x="376" y="636" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Obj(Inside_o(t₂))</text>

    <line x1="452" y1="586" x2="482" y2="586" stroke="#F0F6FA" stroke-width="1.8" marker-end="url(#${uid}-arrow-ice)"/>
    <text x="467" y="572" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10" fill="#F0F6FA">writes</text>

    <!-- Inside_o(t₂) Output Register Σ_o -->
    <rect x="486" y="508" width="174" height="156" fill="#14335A" stroke="#F0F6FA" stroke-width="1.5"/>
    <text x="573" y="534" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">Σ_o(t₂) · Inside_o</text>
    <rect x="502" y="548" width="142" height="30" fill="#0B203B" stroke="#629E99" stroke-width="1"/>
    <text x="573" y="567" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">External datum x</text>
    <rect x="502" y="586" width="142" height="32" fill="#0B203B" stroke="#87B9B2" stroke-width="1"/>
    <text x="573" y="606" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">rep(o) ≠ o (Allowed)</text>
    <rect x="502" y="624" width="142" height="28" fill="#08182E" stroke="#6A8195" stroke-dasharray="3 3" stroke-width="1"/>
    <text x="573" y="642" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10" fill="#87B9B2">¬(x =_sim Trans_o)</text>

    <text x="64" y="724" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">Self-models, quines, mirrors, and Husserlian retentions inhabit Σ_o(t₂) as mediated rep(o), not live execution.</text>

    <!-- Panel C: Three Disambiguated Senses of Absence & Observer Typology -->
    <rect x="44" y="770" width="652" height="194" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="796" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">C. TRIADIC ABSENCE DISTINCTIONS &amp; DISAMBIGUATED OBSERVER KINDS</text>

    <rect x="64" y="814" width="196" height="130" fill="#14335A" stroke="#629E99" stroke-width="1.1"/>
    <text x="162" y="838" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="12.5" fill="#F0F6FA">1. Epistemic (NSOE)</text>
    <text x="162" y="862" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">No exhaustive concurrent</text>
    <text x="162" y="880" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">self-decoding inside Σ_o</text>
    <text x="162" y="914" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Applies to Obs_phys &amp; Obs_ep</text>

    <rect x="272" y="814" width="196" height="130" fill="#14335A" stroke="#629E99" stroke-width="1.1"/>
    <text x="370" y="838" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="12.5" fill="#F0F6FA">2. Ontological</text>
    <text x="370" y="862" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Naturalistic stance: rejects</text>
    <text x="370" y="880" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">ghostly Cartesian soul</text>
    <text x="370" y="914" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Hard Problem left open (§9)</text>

    <rect x="480" y="814" width="196" height="130" fill="#14335A" stroke="#629E99" stroke-width="1.1"/>
    <text x="578" y="838" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="12.5" fill="#F0F6FA">3. Phenomenological</text>
    <text x="578" y="862" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Non-objectifying pre-reflective</text>
    <text x="578" y="880" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">awareness (Sartre/Zahavi)</text>
    <text x="578" y="914" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Clashes cleanly w/ svasaṃvedana</text>
  </svg>`;
}

// ---------------------------------------------------------------------------
// FIGURE 2 (Paper I · Ch. 5): Axiom Stratification Lattice & Exclusions E1–E3
// ---------------------------------------------------------------------------
function svgFigure2(): string {
  const uid = 'fig2';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 1046" width="740" height="1046">
    ${techDefs(uid)}
    ${plateChrome(
      uid,
      'PAPER I · SYNTHESE · CHAPTER 5 (§13 · TABLE 7)',
      'Axiom Stratification Lattice & Scope Exclusions',
      'Independent {A1, A2, A4} vs. physical presupposition A4 ⇒_phys A3 and boundary limits E1–E3',
      'Four-axiom logical minimality retracted; M_~A2 satisfies Def. 1 without A2',
      'Programmatic Vector Schematic'
    )}

    <!-- Top Node: Full Consistent Theory -->
    <rect x="200" y="160" width="340" height="74" rx="4" fill="#12373A" stroke="#F0F6FA" stroke-width="1.6"/>
    <text x="370" y="190" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="13.5" fill="#F0F6FA">Obs_ep = (A1 ∧ A2 ∧ A4)  [A4 ⇒_phys A3]</text>
    <text x="370" y="216" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">Friedman Tier-(ii) Constitutive Observation Framework</text>

    <!-- Arrows down to separating countermodels -->
    <line x1="250" y1="234" x2="128" y2="306" stroke="#87B9B2" stroke-width="1.5" marker-end="url(#${uid}-arrow)"/>
    <line x1="330" y1="234" x2="292" y2="306" stroke="#87B9B2" stroke-width="1.5" marker-end="url(#${uid}-arrow)"/>
    <line x1="410" y1="234" x2="454" y2="306" stroke="#87B9B2" stroke-width="1.5" marker-end="url(#${uid}-arrow)"/>
    <line x1="490" y1="234" x2="614" y2="306" stroke="#87B9B2" stroke-width="1.5" marker-end="url(#${uid}-arrow)"/>

    <!-- 4 Countermodel Columns -->
    <rect x="44" y="310" width="154" height="224" fill="#0B203B" stroke="#629E99" stroke-width="1.3"/>
    <text x="121" y="338" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12.5" fill="#F0F6FA">M_~A1</text>
    <text x="121" y="360" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">Laplacian Toy Frame</text>
    <line x1="56" y1="374" x2="186" y2="374" stroke="#35485B" stroke-width="1"/>
    <text x="121" y="398" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">A1 = F</text>
    <text x="121" y="420" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#BFD0DA">A2=T · A3=T · A4=T</text>
    <text x="121" y="454" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Single-world S4;</text>
    <text x="121" y="472" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">external non-contextual</text>
    <text x="121" y="490" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">GlobalView(o_G) = T</text>

    <rect x="210" y="310" width="154" height="224" fill="#0B203B" stroke="#629E99" stroke-width="1.3"/>
    <text x="287" y="338" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12.5" fill="#F0F6FA">M_~A2</text>
    <text x="287" y="360" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">Solitary Co-World</text>
    <line x1="222" y1="374" x2="352" y2="374" stroke="#35485B" stroke-width="1"/>
    <text x="287" y="398" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">A2 = F</text>
    <text x="287" y="420" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#BFD0DA">A1=T · A3=T · A4=T</text>
    <text x="287" y="454" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Satisfies Def. 1 locally!</text>
    <text x="287" y="472" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Shows A2 required only</text>
    <text x="287" y="490" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">for public parity</text>

    <rect x="376" y="310" width="154" height="224" fill="#14335A" stroke="#F0F6FA" stroke-width="1.5"/>
    <text x="453" y="338" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12.5" fill="#F0F6FA">M_~A3</text>
    <text x="453" y="360" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">Cut-Free Type III₁</text>
    <line x1="388" y1="374" x2="518" y2="374" stroke="#51677B" stroke-width="1"/>
    <text x="453" y="398" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">A3 = F  ∧  A4 = F</text>
    <text x="453" y="420" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#BFD0DA">A1 = T · A2 = T</text>
    <text x="453" y="454" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#F0F6FA">Partial-order S4;</text>
    <text x="453" y="472" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">witnesses physical</text>
    <text x="453" y="490" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#87B9B2">presupposition A4 ⇒_phys A3</text>

    <rect x="542" y="310" width="154" height="224" fill="#0B203B" stroke="#629E99" stroke-width="1.3"/>
    <text x="619" y="338" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12.5" fill="#F0F6FA">M_~A4</text>
    <text x="619" y="360" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">RBW Static Cut</text>
    <line x1="554" y1="374" x2="684" y2="374" stroke="#35485B" stroke-width="1"/>
    <text x="619" y="398" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">A4 = F</text>
    <text x="619" y="420" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#BFD0DA">A1=T · A2=T · A3=T</text>
    <text x="619" y="454" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Adynamical 4D slice</text>
    <text x="619" y="472" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">at [t, t] with Σ_tot ≡ 0;</text>
    <text x="619" y="490" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">lacks living update span</text>

    <!-- Friedman Tier-(ii) Overthrow & Genuine Scope Exclusions -->
    <rect x="44" y="566" width="652" height="172" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="592" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">FRIEDMAN TIER-(ii) ARCHITECTURE &amp; FALSIFICATION CRITERIA (§3)</text>
    <text x="62" y="620" font-family="DejaVu Sans, sans-serif" font-size="12" fill="#F0F6FA">• Tier (i) Formal Tools: S4H-TI partial-order logic, Allen intervals, nuclearity algebras (Paper II).</text>
    <text x="62" y="646" font-family="DejaVu Sans, sans-serif" font-size="12" fill="#F0F6FA">• Tier (ii) Revisable Constitutive Axioms: A1–A4 frame what counts as public, persistent empirical observation.</text>
    <text x="62" y="672" font-family="DejaVu Sans, sans-serif" font-size="12" fill="#BFD0DA">• Analogue: Just as Einsteinian relativity replaced Euclidean absolute space, A1–A4 would be overthrown by</text>
    <text x="74" y="694" font-family="DejaVu Sans, sans-serif" font-size="12" fill="#BFD0DA">closed-loophole non-contextual valuations, preferred-frame skew, or Δt → 0 discrimination.</text>
    <text x="62" y="720" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#87B9B2">• Tier (iii) Concrete Empirical Tests: Prospective Experiments E1–E4 (Companion Paper III).</text>

    <!-- Bottom Exclusions & Counter-Positions -->
    <rect x="44" y="762" width="652" height="202" rx="4" fill="#0F294A" stroke="#6A8195" stroke-width="1.3"/>
    <text x="62" y="788" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">EXPLICIT BOUNDARIES: WHAT A1–A4 DO NOT INCLUDE OR SOLVE (§§2, 5–9)</text>

    <rect x="62" y="806" width="194" height="138" fill="#08182E" stroke="#629E99" stroke-width="1.1"/>
    <text x="159" y="830" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">Exclusion E1 · Ontology</text>
    <text x="159" y="856" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#F0F6FA">Heidegger (Omitted Score)</text>
    <text x="159" y="876" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Bohm non-local Q(t)</text>
    <text x="159" y="896" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Advaita sākṣin witness</text>
    <text x="159" y="922" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Hard Problem left open</text>

    <rect x="272" y="806" width="194" height="138" fill="#08182E" stroke="#629E99" stroke-width="1.1"/>
    <text x="369" y="830" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">Exclusion E2 · Alterity</text>
    <text x="369" y="856" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#F0F6FA">Levinas Ethical Face</text>
    <text x="369" y="876" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Henry Auto-Affection</text>
    <text x="369" y="896" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Yogācāra svasaṃvedana</text>
    <text x="369" y="922" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Genuine counter-positions</text>

    <rect x="482" y="806" width="194" height="138" fill="#08182E" stroke="#629E99" stroke-width="1.1"/>
    <text x="579" y="830" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">Exclusion E3 · Saturation</text>
    <text x="579" y="856" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#F0F6FA">Marion Saturated Excess</text>
    <text x="579" y="876" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Overflows finite A3 cuts</text>
    <text x="579" y="896" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Derrida trace = analogy</text>
    <text x="579" y="922" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Marks epistemic perimeter</text>
  </svg>`;
}

// ---------------------------------------------------------------------------
// FIGURE 3 (Paper II · Ch. 1): S4H-TI Partial Order, BF/CBF & Allen Intervals
// ---------------------------------------------------------------------------
function svgFigure3(): string {
  const uid = 'fig3';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 1046" width="740" height="1046">
    ${techDefs(uid)}
    ${plateChrome(
      uid,
      'PAPER II · FORMAL APPARATUS · CHAPTER 1 (§§1–3)',
      'S4H-TI Actualist Semantics &amp; Allen Intervals',
      'Extra-logical partial order R (hybrid @_i□(◇i→i)), strict actualist falsity BF/CBF blocking, and τ(w) anchoring',
      'D(w) = actual observer domain; E(t) = g(t) ∈ D(w); Ret_o Overlaps I_now Meets Prot_o',
      'Programmatic Vector Schematic'
    )}

    <!-- Barcan Formula Countermodel -->
    <rect x="44" y="156" width="316" height="310" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="60" y="182" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">A. BARCAN COUNTERMODEL (BF FAILS)</text>
    <text x="60" y="204" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Domain Expansion along w₀ R w₁</text>

    <circle cx="120" cy="286" r="46" fill="#14335A" stroke="#87B9B2" stroke-width="1.5"/>
    <text x="120" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">w₀</text>
    <text x="120" y="294" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">D(w₀)={o₁}</text>
    <text x="120" y="312" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10" fill="#BFD0DA">V(P,w₀)={o₁}</text>

    <line x1="166" y1="286" x2="232" y2="286" stroke="#F0F6FA" stroke-width="1.8" marker-end="url(#${uid}-arrow-ice)"/>
    <text x="199" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">R</text>

    <circle cx="284" cy="286" r="50" fill="#14335A" stroke="#F0F6FA" stroke-width="1.5"/>
    <text x="284" y="270" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">w₁</text>
    <text x="284" y="290" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">D(w₁)={o₁,o₂}</text>
    <text x="284" y="310" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10" fill="#BFD0DA">V(P,w₁)={o₁}</text>

    <text x="60" y="376" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">w₀ ⊨ ∀x□P(x)  [true on {o₁}]</text>
    <text x="60" y="400" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#87B9B2">w₁ ⊭ P(o₂)    [o₂ ∈ D(w₁)]</text>
    <text x="60" y="424" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#BFD0DA">⇒ w₀ ⊭ ∀x□P(x) → □∀xP(x)</text>

    <!-- Converse Barcan Formula Countermodel -->
    <rect x="380" y="156" width="316" height="310" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="396" y="182" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">B. CONVERSE BARCAN (CBF FAILS)</text>
    <text x="396" y="204" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Strict Actualist Falsity Outside D(w₁)</text>

    <circle cx="458" cy="286" r="50" fill="#14335A" stroke="#87B9B2" stroke-width="1.5"/>
    <text x="458" y="270" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">w₀</text>
    <text x="458" y="290" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">D(w₀)={o₁,o₂}</text>
    <text x="458" y="310" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10" fill="#BFD0DA">V(P,w₀)={o₁,o₂}</text>

    <line x1="508" y1="286" x2="572" y2="286" stroke="#F0F6FA" stroke-width="1.8" marker-end="url(#${uid}-arrow-ice)"/>
    <text x="540" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">R</text>

    <circle cx="624" cy="286" r="46" fill="#14335A" stroke="#F0F6FA" stroke-width="1.5"/>
    <text x="624" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">w₁</text>
    <text x="624" y="294" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">D(w₁)={o₁}</text>
    <text x="624" y="312" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10" fill="#BFD0DA">V(P,w₁)={o₁}</text>

    <text x="396" y="376" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">w₀ ⊨ □∀xP(x)  [true on D(w)]</text>
    <text x="396" y="400" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#87B9B2">w₁ ⊭ P(o₂)    [o₂ ∉ D(w₁) ⇒ F]</text>
    <text x="396" y="424" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#BFD0DA">⇒ w₀ ⊭ □∀xP(x) → ∀x□P(x)</text>

    <!-- Monotonic Timeline Coupling & Hybrid Irreversibility -->
    <rect x="44" y="492" width="652" height="236" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="518" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">C. WORLD-TO-TIMELINE ANCHOR τ : W → Int(T) &amp; HYBRID ANTISYMMETRY</text>

    <line x1="76" y1="628" x2="664" y2="628" stroke="#87B9B2" stroke-width="1.6" marker-end="url(#${uid}-arrow)"/>
    <text x="664" y="648" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#87B9B2">Linear Time T (ms)</text>

    <!-- Interval bars -->
    <rect x="96" y="560" width="220" height="28" fill="#14335A" stroke="#629E99" stroke-width="1.2"/>
    <text x="206" y="579" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#BFD0DA">Ret_o = [-450, +120] ms</text>

    <rect x="220" y="594" width="224" height="28" fill="#28676A" fill-opacity="0.55" stroke="#F0F6FA" stroke-width="1.6"/>
    <text x="332" y="613" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">I_now = [0, 320] ms = τ(w₁)</text>

    <rect x="444" y="560" width="184" height="28" fill="#14335A" stroke="#87B9B2" stroke-width="1.2"/>
    <text x="536" y="579" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#BFD0DA">Prot_o = [320, 600] ms</text>

    <text x="76" y="676" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">Overlaps(Ret_o, I_now)  ∧  Meets(I_now, Prot_o)  ∧  [w₀Rw₁ ⇒ inf τ(w₀) ≤ inf τ(w₁)]</text>
    <text x="76" y="700" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">Unimodal S4 (K+T+4) admits symmetric frames; antisymmetry is expressed via @_i □(◇i → i) or R partial order.</text>

    <!-- Bottom: Decidability & Completeness Boundary -->
    <rect x="44" y="754" width="652" height="210" rx="4" fill="#0F294A" stroke="#6A8195" stroke-width="1.3"/>
    <text x="62" y="780" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">D. META-THEORY SCOPE: SOUNDNESS, UNDECIDABILITY &amp; OPEN CONJECTURE 1 (§3)</text>

    <rect x="64" y="802" width="194" height="140" fill="#08182E" stroke="#629E99" stroke-width="1.1"/>
    <text x="161" y="828" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">Soundness (Thm. 4)</text>
    <text x="161" y="854" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Holds for full S4H-TI</text>
    <text x="161" y="874" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">by induction on derivation</text>
    <text x="161" y="904" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Valid over all partial orders</text>

    <rect x="274" y="802" width="194" height="140" fill="#08182E" stroke="#629E99" stroke-width="1.1"/>
    <text x="371" y="828" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">Decidability Boundary</text>
    <text x="371" y="854" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Full FO + ↓x: UNDECIDABLE</text>
    <text x="371" y="874" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#F0F6FA">Decidable: S4H-TI_fin^prop</text>
    <text x="371" y="904" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">(Bounded U + ORD-Horn)</text>

    <rect x="484" y="802" width="194" height="140" fill="#08182E" stroke="#629E99" stroke-width="1.1"/>
    <text x="581" y="828" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">FO Completeness</text>
    <text x="581" y="854" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Unproven for general FO</text>
    <text x="581" y="874" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">split-interval frames</text>
    <text x="581" y="904" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Open Conjecture 1</text>
  </svg>`;
}

// ---------------------------------------------------------------------------
// FIGURE 4 (Paper II · Ch. 2): Massive Free Scalar Field Type I Split Collar
// ---------------------------------------------------------------------------
function svgFigure4(): string {
  const uid = 'fig4';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 1046" width="740" height="1046">
    ${techDefs(uid)}
    ${plateChrome(
      uid,
      'PAPER II · MATHEMATICAL PHYSICS · CHAPTER 2 (§5 · LEMMA 1)',
      'Worked Massive Klein–Gordon Split Inclusion',
      'Separating Type III₁ vacuum physics from non-unique intermediate Type I factor N across collar d_B > 0',
      'Free scalar mass m > 0; inverse temp β; nuclearity bound ||Θ_{β,O₁}||₁ ≤ exp(c(R/d_B)³+(mβ)⁻¹c′)',
      'Programmatic Vector Schematic'
    )}

    <!-- Concentric Spatial Regions -->
    <rect x="44" y="156" width="652" height="440" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="182" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">A. SPACETIME CAUSAL-SLICE COLLAR GEOMETRY (B_o = O₂ \ O₁, THICKNESS d_B &gt; 0)</text>

    <!-- Exterior O₂' -->
    <circle cx="246" cy="382" r="168" fill="#0F294A" stroke="#6A8195" stroke-dasharray="6 4" stroke-width="1.3"/>
    <text x="246" y="236" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#A6BCC8">M(O₂)′  (Exterior Algebra, Type III₁)</text>

    <!-- Intermediate Split Collar B_o -->
    <circle cx="246" cy="382" r="128" fill="url(#${uid}-hatch-fine)" stroke="#87B9B2" stroke-width="2"/>
    <text x="246" y="276" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">Type I Factor N (Non-Unique)</text>

    <!-- Interior Diamond O₁ -->
    <circle cx="246" cy="382" r="78" fill="#14335A" stroke="#F0F6FA" stroke-width="1.8"/>
    <text x="246" y="370" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="13" fill="#F0F6FA">M(O₁)</text>
    <text x="246" y="390" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Radius R</text>
    <text x="246" y="408" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Σ_o ⊂ N</text>

    <!-- Radius & Collar Dimension Arrows -->
    <line x1="246" y1="382" x2="324" y2="382" stroke="#F0F6FA" stroke-width="1.2" marker-end="url(#${uid}-arrow-ice)"/>
    <text x="285" y="375" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">R</text>
    <line x1="324" y1="418" x2="374" y2="418" stroke="#87B9B2" stroke-width="1.5" marker-end="url(#${uid}-arrow)"/>
    <text x="349" y="436" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">d_B</text>

    <!-- Right-side algebraic inclusion ladder -->
    <rect x="444" y="216" width="230" height="330" fill="#14335A" stroke="#629E99" stroke-width="1.2"/>
    <text x="559" y="244" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">ALGEBRAIC HIERARCHY</text>
    <line x1="460" y1="258" x2="658" y2="258" stroke="#51677B" stroke-width="1"/>

    <text x="559" y="286" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12.5" fill="#F0F6FA">M(O₁) ⊊ N ⊊ M(O₂)′</text>
    <text x="462" y="320" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• Sharp cut (d_B → 0):</text>
    <text x="472" y="338" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#A6BCC8">Reeh–Schlieder vacuum forbids</text>
    <text x="472" y="356" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#A6BCC8">normal product states &amp; atoms.</text>

    <text x="462" y="388" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#F0F6FA">• Massive nuclear split (d_B &gt; 0):</text>
    <text x="472" y="406" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Buchholz–Wichmann bound yields</text>
    <text x="472" y="424" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">intermediate Type I factor N.</text>

    <text x="462" y="458" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">• Qualification (Non-Generic):</text>
    <text x="472" y="476" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Proven for massive nuclear QFT;</text>
    <text x="472" y="494" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">N is non-unique (e.g., canonical</text>
    <text x="472" y="512" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">J_Λ choice).</text>

    <!-- Bottom: Math Theorem vs Interpretive Memory Assignment & Fewster–Verch -->
    <rect x="44" y="622" width="652" height="342" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="648" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">B. MATHEMATICAL SPLIT PROPERTY VS. OPERATIONAL REGISTER INTERPRETATION</text>

    <rect x="64" y="670" width="296" height="148" fill="#14335A" stroke="#629E99" stroke-width="1.2"/>
    <text x="212" y="696" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="13" fill="#F0F6FA">What Mathematics Establishes</text>
    <text x="80" y="724" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">1. Trace-norm bound on Θ_{β,O₁}</text>
    <text x="80" y="746" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">2. Existence of N ≃ B(ℋ_N) (Type I)</text>
    <text x="80" y="768" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">3. Modular conjugation canonical N_Λ</text>
    <text x="80" y="794" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">(Doplicher–Longo 1984; Buchholz 1986)</text>

    <rect x="380" y="670" width="296" height="148" fill="#12373A" stroke="#87B9B2" stroke-width="1.2"/>
    <text x="528" y="696" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="13" fill="#F0F6FA">What Axiom A3 Proposes</text>
    <text x="396" y="724" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">1. Persistent readout memory Σ_o</text>
    <text x="396" y="746" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">   maps to discrete projectors in N</text>
    <text x="396" y="768" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">2. Shielding gap d_B ~ 10–100 μm</text>
    <text x="396" y="794" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">Empirical screening proxy (E3)</text>

    <rect x="64" y="838" width="612" height="108" fill="#08182E" stroke="#51677B" stroke-width="1.1"/>
    <text x="80" y="864" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">FEWSTER–VERCH (2020) COVARIANT SCATTERING CAVEAT:</text>
    <text x="80" y="888" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">Dynamical probes can couple directly to Type III₁ fields without needing atomic minimal projections inside</text>
    <text x="80" y="908" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">M(O) itself. The split collar specifically stabilizes localized persistent classical-like pointer records Σ_o.</text>
  </svg>`;
}

// ---------------------------------------------------------------------------
// FIGURE 5 (Paper II · Ch. 2): Helstrom–Englert D²+V²≤1 & Speed Limit
// ---------------------------------------------------------------------------
function svgFigure5(): string {
  const uid = 'fig5';
  // Plot curve V_max = sqrt(1 - D^2) = 2*sqrt(P*(1-P)) for P in [0.50, 1.00]
  // x: P=0.50 -> 110, P=1.00 -> 630 (width 520)
  // y: V=0.00 -> 530, V=1.00 -> 210 (height 320)
  const pts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const p = 0.5 + 0.5 * (i / 50);
    const vMax = 2 * Math.sqrt(p * (1 - p));
    const px = 110 + ((p - 0.5) / 0.5) * 520;
    const py = 530 - vMax * 320;
    pts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
  }
  const areaPath = `${pts.join(' ')} L630,530 L110,530 Z`;
  const p85x = 110 + ((0.85 - 0.5) / 0.5) * 520; // 474
  const v85y = 530 - 0.71414 * 320; // 301.5

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 1046" width="740" height="1046">
    ${techDefs(uid)}
    ${plateChrome(
      uid,
      'PAPER II · QUANTUM INFORMATION · CHAPTER 2 (§6 · THEOREMS 2–3)',
      'Helstrom–Englert Trade-Off &amp; Speed Limits',
      'Readout match P_succ = (1+D)/2 vs. visibility cap V_max = √(1−D²), plus Seifert Σ_tot &amp; Mandelstam–Tamm τ_⊥',
      'D = 2P_succ − 1; D² + V_coh² ≤ 1 (Greenberger–Yasin / Jaeger–Shimony–Vaidman / Englert)',
      'Programmatic Vector Schematic'
    )}

    <!-- Plot Frame -->
    <rect x="44" y="156" width="652" height="446" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="182" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">A. WHICH-WAY COMPLEMENTARITY BOUNDARY:  D² + V_coh² ≤ 1</text>

    <!-- Feasible Region Shade -->
    <path d="${areaPath}" fill="#28676A" fill-opacity="0.32" stroke="none"/>
    <!-- Axes -->
    <line x1="110" y1="204" x2="110" y2="530" stroke="#A6BCC8" stroke-width="1.5"/>
    <line x1="110" y1="530" x2="640" y2="530" stroke="#A6BCC8" stroke-width="1.5"/>

    <!-- Grid ticks Y (V_coh) -->
    <line x1="104" y1="210" x2="630" y2="210" stroke="#35485B" stroke-dasharray="4 4"/>
    <text x="96" y="214" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">1.0</text>
    <line x1="104" y1="301.5" x2="630" y2="301.5" stroke="#35485B" stroke-dasharray="4 4"/>
    <text x="96" y="305" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">0.714</text>
    <line x1="104" y1="370" x2="630" y2="370" stroke="#35485B" stroke-dasharray="4 4"/>
    <text x="96" y="374" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">0.5</text>
    <text x="96" y="534" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">0.0</text>
    <text x="66" y="366" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#F0F6FA">V_coh</text>

    <!-- X ticks (P_succ / D) -->
    <text x="110" y="550" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">0.50 (D=0)</text>
    <text x="292" y="550" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">0.675 (D=0.35)</text>
    <text x="${p85x}" y="550" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">0.85 (D=0.70)</text>
    <text x="630" y="550" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">1.00 (D=1)</text>
    <text x="370" y="578" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#F0F6FA">Optimal Readout Probability P_succ = ½(1 + D)  [Trace Distance D = 2P_succ − 1]</text>

    <!-- Curve -->
    <path d="${pts.join(' ')}" fill="none" stroke="#F0F6FA" stroke-width="2.4"/>

    <!-- Key Markers -->
    <circle cx="110" cy="210" r="5.5" fill="#87B9B2" stroke="#F0F6FA" stroke-width="1.5"/>
    <text x="122" y="226" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">P_succ=0.50 ⇒ V_max=1.000 (Full Coherence)</text>

    <line x1="${p85x}" y1="530" x2="${p85x}" y2="${v85y.toFixed(1)}" stroke="#87B9B2" stroke-dasharray="4 3"/>
    <circle cx="${p85x}" cy="${v85y.toFixed(1)}" r="5.5" fill="#F0F6FA" stroke="#08182E" stroke-width="1.5"/>
    <text x="484" y="294" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">(0.85, 0.714)</text>

    <circle cx="630" cy="530" r="5.5" fill="#87B9B2" stroke="#F0F6FA" stroke-width="1.5"/>
    <text x="620" y="514" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">P_succ=1.00 ⇒ V_coh=0</text>

    <text x="275" y="454" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="12" fill="#87B9B2">Admissible Region (D² + V_coh² ≤ 1)</text>

    <!-- Bottom Panel: Seifert Stochastic Thermodynamics & Speed Limits (Theorem 3) -->
    <rect x="44" y="626" width="652" height="338" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="652" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">B. UNIT-CONSISTENT THERMODYNAMICS &amp; QUANTUM SPEED LIMIT (THEOREM 3)</text>

    <rect x="64" y="674" width="296" height="132" fill="#14335A" stroke="#629E99" stroke-width="1.2"/>
    <text x="212" y="700" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="12.5" fill="#F0F6FA">Seifert Trajectory Entropy (k_B = 1)</text>
    <text x="212" y="728" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#87B9B2">Σ_tot(γ) = ∫ [σ_sys(t)+σ_env(t)] dt ≥ 0</text>
    <text x="212" y="756" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">Dimensionless total entropy (rates σ in s⁻¹);</text>
    <text x="212" y="776" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">paired w/ cosmological Past Hypothesis</text>

    <rect x="380" y="674" width="296" height="132" fill="#12373A" stroke="#87B9B2" stroke-width="1.2"/>
    <text x="528" y="700" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="12.5" fill="#F0F6FA">Orthogonalization Speed Limit</text>
    <text x="528" y="728" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">τ_⊥ ≥ max(πħ/2ΔE, πħ/2(E−E₀))</text>
    <text x="528" y="756" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">Non-trivial obstruction barring [t, t] slices</text>
    <text x="528" y="776" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">under finite pointer energy ΔE &lt; ∞</text>

    <rect x="64" y="828" width="612" height="114" fill="#08182E" stroke="#51677B" stroke-width="1.1"/>
    <text x="80" y="856" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">UNIT DISCIPLINE CORRECTION:</text>
    <text x="80" y="880" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">1. Landauer bound Q ≥ k_B T ln 2 governs minimum heat dissipation per bit erased, NOT transition time Δt.</text>
    <text x="80" y="902" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">2. At P_succ = 0.50 (zero path knowledge), V_max = 1.000: vanishing fringes at P_succ = 0.50 indicate</text>
    <text x="96" y="922" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#87B9B2">uninformative environment dephasing rather than record formation.</text>
  </svg>`;
}

// ---------------------------------------------------------------------------
// FIGURE 6 (Paper II · Ch. 4): Categories Phen, Quant (CPU), Sys -> Σ_Obs
// ---------------------------------------------------------------------------
function svgFigure6(): string {
  const uid = 'fig6';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 1046" width="740" height="1046">
    ${techDefs(uid)}
    ${plateChrome(
      uid,
      'PAPER II · CATEGORY THEORY · CHAPTER 4 (§§9–10)',
      'Normal CPU Functors &amp; Non-Fullness Witness',
      'Structural-labelling functors into Σ_Obs, two-sided isomorphism τ_cross, and Stinespring non-fullness witness β',
      'Quant uses normal completely positive unital (CPU) Heisenberg maps Φ : N₂ → N₁',
      'Programmatic Vector Schematic'
    )}

    <!-- Source Categories Row -->
    <rect x="44" y="160" width="200" height="176" rx="4" fill="#0B203B" stroke="#629E99" stroke-width="1.4"/>
    <text x="144" y="190" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="14" fill="#F0F6FA">Phen</text>
    <text x="144" y="216" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">Situated Horizons</text>
    <line x1="60" y1="228" x2="228" y2="228" stroke="#35485B"/>
    <text x="144" y="252" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">⟨o, H_o, Ret, I_now, Prot⟩</text>
    <text x="144" y="276" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Morphisms preserve Equiv_inv</text>
    <text x="144" y="294" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">&amp; Allen order</text>

    <rect x="270" y="160" width="200" height="176" rx="4" fill="#12373A" stroke="#F0F6FA" stroke-width="1.5"/>
    <text x="370" y="190" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="14" fill="#F0F6FA">Quant (Heisenberg)</text>
    <text x="370" y="216" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">Split-Collar Stations</text>
    <line x1="286" y1="228" x2="454" y2="228" stroke="#51677B"/>
    <text x="370" y="252" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">M(O₁) ⊊ N ⊊ M(O₂)′</text>
    <text x="370" y="276" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">Normal CPU maps Φ:N₂→N₁</text>
    <text x="370" y="294" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#87B9B2">(No Type III trace assumed)</text>

    <rect x="496" y="160" width="200" height="176" rx="4" fill="#0B203B" stroke="#629E99" stroke-width="1.4"/>
    <text x="596" y="190" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="14" fill="#F0F6FA">Sys</text>
    <text x="596" y="216" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">Dissipative Closure</text>
    <line x1="512" y1="228" x2="680" y2="228" stroke="#35485B"/>
    <text x="596" y="252" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">⟨μ, s, a, η, B_o, Σ_tot⟩</text>
    <text x="596" y="276" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Markov screening</text>
    <text x="596" y="294" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">&amp; Σ_tot &gt; 0</text>

    <!-- Arrows down to Target Category Σ_Obs -->
    <line x1="144" y1="336" x2="270" y2="438" stroke="#87B9B2" stroke-width="1.8" marker-end="url(#${uid}-arrow)"/>
    <text x="176" y="394" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">F_Phen</text>

    <line x1="370" y1="336" x2="370" y2="438" stroke="#F0F6FA" stroke-width="1.8" marker-end="url(#${uid}-arrow-ice)"/>
    <text x="382" y="394" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">F_Quant</text>

    <line x1="596" y1="336" x2="470" y2="438" stroke="#87B9B2" stroke-width="1.8" marker-end="url(#${uid}-arrow)"/>
    <text x="540" y="394" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">F_Sys</text>

    <!-- Target Category Σ_Obs -->
    <rect x="84" y="444" width="572" height="196" rx="4" fill="#14335A" stroke="#F0F6FA" stroke-width="1.6"/>
    <text x="370" y="476" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="14" fill="#F0F6FA">Target Category Σ_Obs  [⟨D(w), H_o, B_o, Σ_o, Σ_tot, I_now⟩]</text>
    <text x="370" y="502" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#87B9B2">Faithful by Invariant Construction (Structural-Labelling Functors) · Strictly Non-Full</text>

    <!-- τ_cross ↔ τ_cross^-1 inside Σ_Obs -->
    <rect x="116" y="524" width="166" height="86" fill="#0B203B" stroke="#87B9B2" stroke-width="1.2"/>
    <text x="199" y="554" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">F_Phen(o_human)</text>
    <text x="199" y="576" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">B_body, Σ_perc, I_now</text>

    <line x1="286" y1="556" x2="454" y2="556" stroke="#F0F6FA" stroke-width="1.5" marker-end="url(#${uid}-arrow-ice)"/>
    <text x="370" y="546" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">τ_cross = (τ_H,τ_B,τ_Σ,τ_I)</text>

    <line x1="454" y1="584" x2="286" y2="584" stroke="#87B9B2" stroke-width="1.5" marker-end="url(#${uid}-arrow)"/>
    <text x="370" y="602" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">τ_cross⁻¹  [τ⁻¹∘τ = id]</text>

    <rect x="458" y="524" width="166" height="86" fill="#0B203B" stroke="#87B9B2" stroke-width="1.2"/>
    <text x="541" y="554" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">F_Sys(o_bio)</text>
    <text x="541" y="576" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">B_bio, Σ_bio, I_bio</text>

    <!-- Explicit Non-Fullness Witness & OSR Scope -->
    <rect x="44" y="666" width="652" height="298" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="692" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">NON-FULLNESS WITNESS β &amp; MODERATE VS. RADICAL OSR SCOPE (§10)</text>

    <rect x="64" y="714" width="612" height="114" fill="#14335A" stroke="#F0F6FA" stroke-width="1.2"/>
    <text x="82" y="742" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">Concrete Witness β = (id_H, id_B, id_Σ, α_I^{flip}) ∈ Hom_{Σ_Obs}(F_Quant(Q₁), F_Quant(Q₂))</text>
    <text x="82" y="768" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">• α_I^{flip} reverses temporal interval ordering Ret ↔ Prot while leaving register bins Σ_o fixed.</text>
    <text x="82" y="790" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#87B9B2">• Reversing an entropy-exporting Stinespring channel violates complete positivity on open physical registers;</text>
    <text x="94" y="810" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#87B9B2">therefore β has NO preimage in Hom_Quant(Q₁, Q₂), blocking reductive isomorphism.</text>

    <rect x="64" y="846" width="612" height="100" fill="#08182E" stroke="#629E99" stroke-width="1.1"/>
    <text x="82" y="872" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">ONTIC STRUCTURAL REALISM NUANCE:</text>
    <text x="82" y="896" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• Esfeld &amp; Lam (2008) Moderate OSR: Observer variables o ∈ D(w) individuate relational stations cleanly.</text>
    <text x="82" y="918" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#A6BCC8">• Ladyman &amp; Ross (2007) Radical Eliminative OSR: Rejects individual variables o outright (noted scope tension).</text>
  </svg>`;
}

// ---------------------------------------------------------------------------
// FIGURE 7 (Paper III · Ch. 1): Joint (η, V) Feasibility & Transmon Screening
// ---------------------------------------------------------------------------
function svgFigure7(): string {
  const uid = 'fig7';
  // Top Plot: V vs η for η² V = 1/sqrt(2) = 0.7071
  // x-axis η ∈ [0.60, 1.00] -> px ∈ [120, 620] (scale 500 / 0.40 = 1250 px per 1.0)
  // y-axis V ∈ [0.60, 1.00] -> py ∈ [460, 210] (scale 250 / 0.40 = 625 px per 1.0)
  const curvePts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const eta = 0.8409 + (1.0 - 0.8409) * (i / 40);
    const vis = 0.707107 / (eta * eta);
    const px = 120 + (eta - 0.6) * 1250;
    const py = 460 - (vis - 0.6) * 625;
    curvePts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
  }
  // Closed feasible region polygon (bounded right at η=1.0, top at V=1.0)
  const regionPts = `${curvePts.join(' ')} L620,210 Z`;
  const x667 = 120 + (0.6667 - 0.6) * 1250; // 203.4
  const x828 = 120 + (0.8284 - 0.6) * 1250; // 405.5
  const x912 = 120 + (0.912 - 0.6) * 1250; // 510
  const y85 = 460 - (0.85 - 0.6) * 625; // 303.8

  // Bottom Plot: E3 Screening curve I(d_B) = exp(-d_B / 60) over d_B ∈ [0, 500] μm
  // x: [0..500] -> [120..620] (1 px per μm)
  // y: log10(I) from 0 to -4 -> [640..880] (60 px per decade)
  const scrPts: string[] = [];
  for (let d = 10; d <= 500; d += 10) {
    const logI = -(d / 60) / Math.LN10;
    const px = 120 + d;
    const py = 640 + Math.min(4, Math.abs(logI)) * 60;
    scrPts.push(`${d === 10 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 1046" width="740" height="1046">
    ${techDefs(uid)}
    ${plateChrome(
      uid,
      'PAPER III · EXPERIMENTAL NOTE · PROSPECTIVE PROTOCOLS E1–E3 (§§1–2)',
      'Joint (η, V) Feasibility &amp; Cryogenic Screening',
      'Separating non-maximal Eberhard CH (66.7%), max CHSH (82.8%), V=0.85 (91.2%), and 15 mK transmon collar d_B',
      'E2 requires N ≥ 25,000 events/setting (k=4 multinomial L₁ error ≤ 0.0126); E3 bath: Ohmic J(ω)',
      'Programmatic Vector Schematic'
    )}

    <!-- Top Plot: E1 Joint Efficiency–Visibility Plane -->
    <rect x="44" y="156" width="652" height="366" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="182" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">A. PROPOSED E1 · JOINT DETECTION EFFICIENCY η VS. WERNER VISIBILITY V</text>

    <path d="${regionPts}" fill="#28676A" fill-opacity="0.38"/>
    <line x1="120" y1="204" x2="120" y2="460" stroke="#A6BCC8" stroke-width="1.4"/>
    <line x1="120" y1="460" x2="630" y2="460" stroke="#A6BCC8" stroke-width="1.4"/>

    <!-- Vertical Reference Thresholds -->
    <line x1="${x667.toFixed(1)}" y1="210" x2="${x667.toFixed(1)}" y2="460" stroke="#629E99" stroke-dasharray="5 4" stroke-width="1.4"/>
    <text x="${x667.toFixed(1)}" y="478" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#629E99">66.7% (Eberhard)</text>

    <line x1="${x828.toFixed(1)}" y1="210" x2="${x828.toFixed(1)}" y2="460" stroke="#87B9B2" stroke-dasharray="4 3" stroke-width="1.4"/>
    <text x="${x828.toFixed(1)}" y="478" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">82.8% (Max CHSH)</text>

    <line x1="${x912.toFixed(1)}" y1="${y85.toFixed(1)}" x2="${x912.toFixed(1)}" y2="460" stroke="#F0F6FA" stroke-dasharray="3 3" stroke-width="1.3"/>
    <line x1="120" y1="${y85.toFixed(1)}" x2="${x912.toFixed(1)}" y2="${y85.toFixed(1)}" stroke="#F0F6FA" stroke-dasharray="3 3" stroke-width="1.3"/>
    <text x="${x912.toFixed(1)}" y="478" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">91.2%</text>

    <text x="110" y="214" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">1.00</text>
    <text x="110" y="${y85.toFixed(1)}" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">0.85</text>
    <text x="110" y="464" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">0.60</text>

    <path d="${curvePts.join(' ')}" fill="none" stroke="#F0F6FA" stroke-width="2.4"/>
    <circle cx="${x912.toFixed(1)}" cy="${y85.toFixed(1)}" r="5" fill="#F0F6FA"/>
    <text x="518" y="294" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">η²V &gt; 0.7071</text>
    <text x="375" y="504" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Herald Efficiency η (Bohmian mechanics matches E1 identically; Geneva E2 bounds v_QI &gt; 10⁴c)</text>

    <!-- Bottom Plot: E3 Superconducting Collar Attenuation -->
    <rect x="44" y="548" width="652" height="416" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="574" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">B. PROPOSED E3 · 15 mK TRANSMON COLLAR MUTUAL INFORMATION DECAY</text>
    <text x="62" y="596" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">Planar coplanar waveguide gap d_B ∈ [10, 500] μm (λ_scr ≈ 40–80 μm); Ohmic active/passive ratio τ ≥ 5</text>

    <line x1="120" y1="630" x2="120" y2="880" stroke="#A6BCC8" stroke-width="1.4"/>
    <line x1="120" y1="880" x2="630" y2="880" stroke="#A6BCC8" stroke-width="1.4"/>

    <text x="110" y="644" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">10⁰</text>
    <line x1="120" y1="700" x2="620" y2="700" stroke="#35485B" stroke-dasharray="4 4"/>
    <text x="110" y="704" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">10⁻¹</text>
    <line x1="120" y1="820" x2="620" y2="820" stroke="#87B9B2" stroke-dasharray="5 3"/>
    <text x="110" y="824" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">10⁻³</text>
    <text x="110" y="884" text-anchor="end" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#A6BCC8">10⁻⁴</text>
    <text x="74" y="760" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">I (bits)</text>

    <path d="${scrPts.join(' ')}" fill="none" stroke="#F0F6FA" stroke-width="2.4"/>

    <!-- Threshold line at d_B = 350 μm (x = 470) -->
    <line x1="470" y1="640" x2="470" y2="880" stroke="#87B9B2" stroke-dasharray="4 4"/>
    <circle cx="470" cy="792" r="5" fill="#87B9B2" stroke="#F0F6FA" stroke-width="1.4"/>
    <text x="478" y="782" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#F0F6FA">d_B ≥ 350 μm (I &lt; 10⁻³ bits)</text>

    <text x="120" y="902" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">0</text>
    <text x="320" y="902" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">200 μm</text>
    <text x="470" y="902" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#87B9B2">350 μm</text>
    <text x="620" y="902" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="10.5" fill="#BFD0DA">500 μm</text>
    <text x="370" y="936" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#A6BCC8">Coplanar Ground-Plane Separation Width d_B (μm)</text>
  </svg>`;
}

// ---------------------------------------------------------------------------
// FIGURE 8 (Paper III · Ch. 2): 7-Order Scale Correction & rTMS/EEG Protocol
// ---------------------------------------------------------------------------
function svgFigure8(): string {
  const uid = 'fig8';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 1046" width="740" height="1046">
    ${techDefs(uid)}
    ${plateChrome(
      uid,
      'PAPER III · EXPERIMENTAL NOTE · PROPOSED EXPERIMENT E4 (§§3–4)',
      'Chronometric Scales &amp; Dual-Pulse rTMS/EEG',
      'Seven-order gap between ~10 ns PTA nulls &amp; 100 ms TBW; exact paired t-test design (n = 63 / N_enroll = 70)',
      'Optical 10⁻¹⁸ at 1 s; PTA ~10⁻¹⁵ over 10 yr; Love et al. (2013) TOJ/TBW baseline; IRB/OSF pending',
      'Programmatic Vector Schematic'
    )}

    <!-- Top Panel: Logarithmic Chronometry Ladder -->
    <rect x="44" y="156" width="652" height="390" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="182" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">A. DIMENSIONAL TIMING SCALE AUDIT (PLANCK TO CORTICAL BINDING)</text>

    <line x1="88" y1="306" x2="652" y2="306" stroke="#87B9B2" stroke-width="2.2" marker-end="url(#${uid}-arrow)"/>

    <!-- Tick marks across scales -->
    <line x1="108" y1="290" x2="108" y2="322" stroke="#6A8195" stroke-width="2"/>
    <text x="108" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#A6BCC8">10⁻⁴⁴ s</text>
    <text x="108" y="346" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">Planck Scale</text>
    <text x="108" y="364" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10" fill="#A6BCC8">(Not tested)</text>

    <line x1="224" y1="290" x2="224" y2="322" stroke="#629E99" stroke-width="2"/>
    <text x="224" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#87B9B2">~10⁻¹⁸ s</text>
    <text x="224" y="346" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">Optical Clock</text>
    <text x="224" y="364" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10" fill="#87B9B2">(τ = 1 s ref.)</text>

    <line x1="354" y1="290" x2="354" y2="322" stroke="#F0F6FA" stroke-width="2"/>
    <text x="354" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">~10⁻⁸ s (10 ns)</text>
    <text x="354" y="346" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#F0F6FA">PTA Residuals</text>
    <text x="354" y="364" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10" fill="#BFD0DA">(T_obs ~ 10 yr)</text>

    <line x1="496" y1="290" x2="496" y2="322" stroke="#87B9B2" stroke-width="2"/>
    <text x="496" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#87B9B2">20–50 ms</text>
    <text x="496" y="346" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#BFD0DA">Forced TOJ</text>
    <text x="496" y="364" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10" fill="#87B9B2">(Order thresh.)</text>

    <line x1="606" y1="290" x2="606" y2="322" stroke="#F0F6FA" stroke-width="2.4"/>
    <text x="606" y="274" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">100–300 ms</text>
    <text x="606" y="346" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#F0F6FA">TBW (I_now)</text>
    <text x="606" y="364" text-anchor="middle" font-family="DejaVu Sans, sans-serif" font-size="10" fill="#87B9B2">(Cortical loop)</text>

    <!-- Exact 10^7 bracket -->
    <path d="M354,234 L354,220 L606,220 L606,234" fill="none" stroke="#F0F6FA" stroke-width="1.5"/>
    <text x="480" y="212" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">100 ms / 10 ns = 10⁷ (7 Orders of Magnitude)</text>

    <rect x="64" y="400" width="612" height="122" fill="#14335A" stroke="#629E99" stroke-width="1.1"/>
    <text x="82" y="428" font-family="DejaVu Sans Mono, monospace" font-size="11" fill="#F0F6FA">CORRECTION &amp; INTERPRETATION:</text>
    <text x="82" y="452" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• Dimensionless ratios 10⁻¹⁸ (optical) and 10⁻¹⁵ (PTA) depend on observation baseline τ or T_obs.</text>
    <text x="82" y="474" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• 100 ms cortical binding is 7 orders coarser than 10 ns PTA bounds (NOT 12 orders) and 17 orders coarser</text>
    <text x="92" y="494" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#87B9B2">than 1 s optical clocks—locating thickness inside neural loops rather than cosmic dispersion.</text>

    <!-- Bottom Panel: Dual-Pulse rTMS/EEG Design -->
    <rect x="44" y="572" width="652" height="392" rx="4" fill="#0B203B" stroke="#51677B" stroke-width="1.3"/>
    <text x="62" y="598" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">B. PROPOSED E4 · PROSPECTIVE DUAL-PULSE rTMS/EEG TRIAL (NO DATA COLLECTED YET)</text>

    <rect x="64" y="622" width="296" height="156" fill="#14335A" stroke="#F0F6FA" stroke-width="1.3"/>
    <text x="212" y="648" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">Exact Paired-t Power Spec</text>
    <text x="80" y="676" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• Effect size d_z = 0.50 (two-tailed)</text>
    <text x="80" y="698" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• α = 0.01 · Power (1−β) = 0.90</text>
    <text x="80" y="722" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">• Completers: n = 63 (Normal ≈ 60)</text>
    <text x="80" y="746" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#F0F6FA">• Target Enrollment: N_enroll = 70</text>
    <text x="80" y="766" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#A6BCC8">(~10% EEG artifact/attrition margin)</text>

    <rect x="380" y="622" width="296" height="156" fill="#12373A" stroke="#87B9B2" stroke-width="1.3"/>
    <text x="528" y="648" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="12" fill="#F0F6FA">Intervention &amp; Montages</text>
    <text x="396" y="676" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• Tasks: Flash-beep SJ (TBW) + TOJ</text>
    <text x="396" y="698" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• Baseline rationale: Love et al. (2013)</text>
    <text x="396" y="720" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• Coil: rPPC [44,−52,48] vs. Vertex Cz</text>
    <text x="396" y="742" font-family="DejaVu Sans, sans-serif" font-size="11" fill="#BFD0DA">• Twin-pulse 120% rMT, 50 ms IPI, +100 ms</text>
    <text x="396" y="764" font-family="DejaVu Sans, sans-serif" font-size="10.5" fill="#87B9B2">• 64-ch EEG @ 1000 Hz + Rossi screen</text>

    <rect x="64" y="800" width="612" height="142" fill="#08182E" stroke="#629E99" stroke-width="1.1"/>
    <text x="82" y="828" font-family="DejaVu Sans Mono, monospace" font-size="11.5" fill="#87B9B2">REFUTATION CRITERION &amp; ETHICS GOVERNANCE:</text>
    <text x="82" y="854" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#F0F6FA">• Refutation: Intact TBW invariance (BF₀₁ &gt; 3) or symmetric impairment of both TOJ and TBW refutes</text>
    <text x="94" y="874" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#BFD0DA">selective parieto-frontal windowing of A4 temporal synthesis.</text>
    <text x="82" y="900" font-family="DejaVu Sans, sans-serif" font-size="11.5" fill="#87B9B2">• Status: Pending formal IRB approval &amp; timestamped OSF pre-registration prior to data acquisition.</text>
  </svg>`;
}

export const SYNTHESE_FIGURES: SyntheseFigureSpec[] = [
  {
    id: 'fig-1',
    paperId: 'paper-1',
    figureNumber: 'Figure 1',
    anchorChapter: 1,
    title: 'Pre-Axiomatic Observer (Def. 1) & Non-Simultaneous Operational Exclusion (Def. 2)',
    caption:
      'Panel A separates Definition 1 (D_TV transition distinguishability across t₁ < t₂ without A2 parity built in), illustrating why latching sensor arrays qualify while passive non-retentive thermostats do not. Panel B details NSOE: ongoing execution Trans_o(I_now) cannot co-appear exhaustively inside its concurrent register Σ_o(t₂), while mediated proxies rep(o) (mirrors, quines, retentions) appear legitimately. Panel C contrasts Epistemic, Ontological, and Phenomenological absence.',
    svgMarkup: svgFigure1()
  },
  {
    id: 'fig-2',
    paperId: 'paper-1',
    figureNumber: 'Figure 2',
    anchorChapter: 5,
    title: 'Axiom Stratification Lattice (M_~A1..M_~A4), Friedman Tier-(ii) Scope, and Exclusions E1–E3',
    caption:
      'Directed stratification showing mutual independence of {A1, A2, A4} across countermodels M_~A1, M_~A2 (solitary Def. 1 system lacking A2 parity), and M_~A4, alongside physical presupposition A4 ⇒_phys A3 witnessed by M_~A3 (retracting four-axiom logical minimality). Bottom panels mark Friedman Tier-(ii) overhaul criteria and explicit exclusions E1 (Heidegger/Bohm/sākṣin), E2 (Levinas/Henry/svasaṃvedana), and E3 (Marion).',
    svgMarkup: svgFigure2()
  },
  {
    id: 'fig-3',
    paperId: 'paper-2',
    figureNumber: 'Figure 3',
    anchorChapter: 1,
    title: 'S4H-TI Partial-Order Kripke Semantics, Strict Actualist BF/CBF Blocking, and World–Timeline Coupling',
    caption:
      'Explicit countermodels blocking Barcan (domain expansion) and Converse Barcan (domain shrinkage evaluated under Strict Actualist Falsity outside D(w₁)), paired with monotonic world-to-interval coupling τ : W → Int(T), hybrid antisymmetry @_i □(◇i → i), and meta-theoretic boundaries separating full Soundness from undecidable FO extensions and Open Conjecture 1.',
    svgMarkup: svgFigure3()
  },
  {
    id: 'fig-4',
    paperId: 'paper-2',
    figureNumber: 'Figure 4',
    anchorChapter: 2,
    title: 'Worked Massive Free Scalar Field (m > 0) Split Collar & Non-Unique Type I Factor N',
    caption:
      'Spatial separation B_o = O₂ \\ O₁ of width d_B > 0 in massive Klein–Gordon QFT obeying Buchholz–Wichmann nuclearity, yielding non-unique intermediate Type I factors M(O₁) ⊊ N ⊊ M(O₂)′. Separates mathematical split existence cleanly from Axiom A3’s operational pointer hypothesis and Fewster–Verch dynamical probes.',
    svgMarkup: svgFigure4()
  },
  {
    id: 'fig-5',
    paperId: 'paper-2',
    figureNumber: 'Figure 5',
    anchorChapter: 2,
    title: 'Helstrom–Englert Which-Way Trade-Off (D² + V_coh² ≤ 1) & Quantum Speed Limits',
    caption:
      'Quantitative plot of optimal discrimination probability P_succ = ½(1 + D) and distinguishability D = 2P_succ − 1 against visibility cap V_coh ≤ 2√(P_succ(1 − P_succ)), illustrating exact benchmarks (P_succ = 0.50 ⇒ V_max = 1.000; P_succ = 0.85 ⇒ V_max = 0.714; P_succ = 1.00 ⇒ V_coh = 0). Panel B summarizes unit-consistent Seifert entropy production Σ_tot and Mandelstam–Tamm speed limit τ_⊥ > 0.',
    svgMarkup: svgFigure5()
  },
  {
    id: 'fig-6',
    paperId: 'paper-2',
    figureNumber: 'Figure 6',
    anchorChapter: 4,
    title: 'Structural-Labelling Functors into Σ_Obs, Normal CPU Maps in Quant, and Non-Fullness Witness β',
    caption:
      'Category diagram mapping Phen, Quant (using normal completely positive unital Heisenberg maps Φ : N₂ → N₁ rather than undefined Type III traces), and Sys into structural target Σ_Obs, exhibiting two-sided isomorphism τ_cross⁻¹ ∘ τ_cross = id alongside non-fullness witness β reversing temporal orientation in violation of Stinespring positivity.',
    svgMarkup: svgFigure6()
  },
  {
    id: 'fig-7',
    paperId: 'paper-3',
    figureNumber: 'Figure 7',
    anchorChapter: 1,
    title: 'Proposed Experiments E1–E3: Joint (η, V) Feasibility Region & 15 mK Transmon Collar Attenuation',
    caption:
      'Panel A plots the exact Eberhard–Werner feasibility curve η²V > 0.7071 distinguishing non-maximally entangled CH bounds (η > 66.7%), maximally entangled CHSH asymptote (82.8%), and V = 0.85 requirement (91.2%). Panel B charts predicted exponential mutual-information decay I(μ : η | B_o) across planar transmon collar widths d_B ∈ [10, 500] μm (λ_scr ≈ 40–80 μm).',
    svgMarkup: svgFigure7()
  },
  {
    id: 'fig-8',
    paperId: 'paper-3',
    figureNumber: 'Figure 8',
    anchorChapter: 2,
    title: 'Proposed Experiment E4: Seven-Order Timing Separation & Dual-Pulse rTMS/EEG Power Plan',
    caption:
      'Panel A aligns optical-lattice (~10⁻¹⁸ at 1 s) and Pulsar Timing Array (~10 ns at ~10 yr, seven orders finer than 100 ms rather than twelve) nulls against psychophysical TOJ (20–50 ms) and TBW (100–300 ms). Panel B summarizes the IRB-pending dual-pulse rPPC/Cz TMS+EEG trial (exact paired t-test n = 63 completers, N_enroll = 70, α = 0.01, power 0.90) building on Love et al. (2013).',
    svgMarkup: svgFigure8()
  }
];
