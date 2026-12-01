/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * 22 Scientific & Philosophical Full-Page A4 Portrait Calligram Schematics for Paper 15 (Synthese Journal)
 * Palette: Strictly calibrated from Dark Blue (#08182E, #0B203B), Slate Gray Blue (#263B54, #51677B, #8B9FAF),
 *          Muted Blue-Green (#2D5E5D, #48827E, #87B9B2), and Pale Ice Ink (#E5EFF5, #F0F6FA).
 * Dimensions: A4 Portrait Proportion (viewBox="0 0 740 1046", ratio 1 : 1.4135)
 */

export interface SyntheseFigureSpec {
  id: string;
  figureNumber: string;
  anchorChapter: number;
  title: string;
  caption: string;
  svgMarkup: string;
}

export const SYNTHESE_FIGURES: SyntheseFigureSpec[] = [
  {
    id: 'fig-0-1',
    figureNumber: 'Figure 0.1',
    anchorChapter: 0,
    title: 'Four-Tradition Scientific & Philosophical Convergence Toward Invariant Σ_Obs',
    caption:
      'A4 structural diagram illustrating four methodological observer-traditions—Phenomenology (Kant & Husserl), Deconstruction (Derrida, Lacan & Marion), Quantum Optics (Bohr, Wigner & Rovelli), and Autopoiesis (Maturana–Varela & Friston, bounded by Varela 1999 / Pöppel 100–3000 ms integration windows)—projecting onto Axioms A1–A4.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four-Tradition Convergence Scientific Engraving">
  <defs>
    <radialGradient id="f01-bg" cx="50%" cy="43%" r="64%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="68%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f01-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.48"/>
    </pattern>
    <pattern id="f01-cross" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M 0 8 L 8 0 M -2 2 L 2 -2 M 6 10 L 10 6" stroke="#28676A" stroke-width="0.7" opacity="0.44"/>
      <path d="M 0 0 L 8 8" stroke="#1B3F6C" stroke-width="0.6" opacity="0.34"/>
    </pattern>
    <pattern id="f01-dots" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="0.8" fill="#51677B" opacity="0.42"/>
      <circle cx="10" cy="10" r="0.7" fill="#48827E" opacity="0.36"/>
    </pattern>
    <path id="f01-ring-top" d="M 102 442 A 268 268 0 0 1 638 442"/>
    <path id="f01-ring-bot" d="M 638 442 A 268 268 0 0 1 102 442"/>
  </defs>

  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f01-bg)"/>
  <rect x="28" y="28" width="684" height="990" fill="url(#f01-dots)" opacity="0.5"/>

  <!-- Engraved Double Frame & Astrolabe Corner Reticles -->
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <path d="M 36 36 L 48 36 M 36 36 L 36 48 M 704 36 L 692 36 M 704 36 L 704 48 M 36 1010 L 48 1010 M 36 1010 L 36 998 M 704 1010 L 692 1010 M 704 1010 L 704 998" stroke="#BFD0DA" stroke-width="1.1"/>

  <!-- Folio Header -->
  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">ABSTRACT · CROSS-DISCIPLINARY OBSERVER ARCHITECTURE</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="27" font-weight="700" letter-spacing="1.4" fill="#F0F6FA">WHERE OR WHO IS THE OBSERVER?</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Celestial Compass & Astrolabe Graduation Rings -->
  <circle cx="370" cy="442" r="292" fill="none" stroke="#2E4A6B" stroke-width="1"/>
  <circle cx="370" cy="442" r="280" fill="none" stroke="#8B9FAF" stroke-width="1.8"/>
  <circle cx="370" cy="442" r="250" fill="none" stroke="#48827E" stroke-width="1.1" stroke-dasharray="4 4"/>
  <circle cx="370" cy="442" r="228" fill="#061223" stroke="#51677B" stroke-width="1.2" opacity="0.65"/>
  <circle cx="370" cy="442" r="176" fill="url(#f01-cross)" stroke="#3B5B80" stroke-width="1"/>

  <!-- Astrolabe Degree Ticks around Perimeter -->
  <g stroke="#87B9B2" stroke-width="1.1" opacity="0.75">
    <line x1="370" y1="146" x2="370" y2="162"/>
    <line x1="370" y1="722" x2="370" y2="738"/>
    <line x1="74" y1="442" x2="90" y2="442"/>
    <line x1="650" y1="442" x2="666" y2="442"/>
    <line x1="161" y1="233" x2="173" y2="245"/>
    <line x1="579" y1="233" x2="567" y2="245"/>
    <line x1="161" y1="651" x2="173" y2="639"/>
    <line x1="579" y1="651" x2="567" y2="639"/>
  </g>

  <text x="370" y="176" font-family="Georgia,serif" font-size="14" font-weight="700" letter-spacing="2.1" fill="#E5EFF5">
    <textPath href="#f01-ring-top" startOffset="50%" text-anchor="middle">KANT · HUSSERL · DERRIDA · LACAN · BOHR · ROVELLI · VARELA</textPath>
  </text>
  <text x="370" y="714" font-family="Georgia,serif" font-size="14" font-weight="700" letter-spacing="2.1" fill="#87B9B2">
    <textPath href="#f01-ring-bot" startOffset="50%" text-anchor="middle">AXIOM A1 (IMMANENCE) · A2 (PARITY) · A3 (CUT) · A4 (THICK NOW)</textPath>
  </text>

  <!-- Central Chiaroscuro Diamond & Engraved Human Observer Profile -->
  <polygon points="370,278 504,442 370,606 236,442" fill="#0B203B" stroke="#87B9B2" stroke-width="2.2"/>
  <polygon points="370,296 488,442 370,588 252,442" fill="url(#f01-hatch)" stroke="#48827E" stroke-width="1"/>
  <circle cx="370" cy="430" r="84" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>

  <!-- Engraved Philosopher/Human Profile Silhouette Facing Right Optical Cone -->
  <path d="M 332 508 L 336 472 C 318 456, 308 430, 314 402 C 320 374, 342 356, 368 358 C 392 360, 408 378, 410 400 L 424 416 L 412 424 L 414 438 L 404 446 C 406 462, 396 474, 378 476 L 374 508 Z" fill="#14335A" stroke="#F0F6FA" stroke-width="2"/>
  <!-- Copperplate Contour Hatching inside Cranium -->
  <path d="M 326 392 C 344 378, 372 378, 394 390 M 322 408 C 344 396, 368 398, 386 410 M 324 424 C 344 418, 364 422, 378 434 M 332 442 C 350 440, 366 446, 376 458" fill="none" stroke="#87B9B2" stroke-width="1.1"/>
  <!-- Pupil & Optical Projection Rays -->
  <ellipse cx="394" cy="406" rx="10" ry="5" fill="#08182E" stroke="#F0F6FA" stroke-width="1.4"/>
  <circle cx="396" cy="406" r="3" fill="#87B9B2"/>
  <path d="M 406 406 L 496 368 M 406 406 L 512 406 M 406 406 L 496 444" stroke="#BFD0DA" stroke-width="1.1" stroke-dasharray="3 3"/>
  <circle cx="436" cy="406" r="24" fill="none" stroke="#48827E" stroke-width="1" stroke-dasharray="2 3"/>
  <text x="370" y="538" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#F0F6FA">Σ_Obs</text>
  <text x="370" y="560" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" letter-spacing="1.4" fill="#87B9B2">INVARIANT KERNEL</text>

  <!-- Quadrant 1: Phenomenology (Top-Left) with Armillary & Auditory Wave Profile -->
  <rect x="46" y="198" width="208" height="172" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.6"/>
  <rect x="52" y="204" width="196" height="160" fill="url(#f01-hatch)" opacity="0.45" stroke="#35485B" stroke-width="0.9"/>
  <text x="150" y="226" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#F0F6FA">I. PHENOMENOLOGY</text>
  <line x1="72" y1="234" x2="228" y2="234" stroke="#48827E" stroke-width="1"/>
  <!-- Armillary & Acoustic Ear Glyph -->
  <circle cx="110" cy="284" r="32" fill="#08182E" stroke="#87B9B2" stroke-width="1.4"/>
  <ellipse cx="110" cy="284" rx="32" ry="11" fill="none" stroke="#BFD0DA" stroke-width="1.1" transform="rotate(-24 110 284)"/>
  <ellipse cx="110" cy="284" rx="11" ry="32" fill="none" stroke="#87B9B2" stroke-width="1.1" transform="rotate(-24 110 284)"/>
  <path d="M 164 268 C 178 256, 196 266, 194 286 C 192 302, 178 304, 176 290" fill="none" stroke="#F0F6FA" stroke-width="1.8"/>
  <path d="M 202 264 A 24 24 0 0 1 202 304 M 214 256 A 34 34 0 0 1 214 312" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="150" y="336" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#E5EFF5">Kant B131 · Husserl Zeitdiagramm</text>
  <text x="150" y="354" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#87B9B2">Situated Horizon (A1, A4)</text>
  <path d="M 254 318 C 282 332, 296 356, 308 378" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <polygon points="312,384 301,376 311,371" fill="#87B9B2"/>

  <!-- Quadrant 2: Deconstruction (Top-Right) with Möbius Torsion & Radiant Overflow -->
  <rect x="486" y="198" width="208" height="172" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.6"/>
  <rect x="492" y="204" width="196" height="160" fill="url(#f01-hatch)" opacity="0.45" stroke="#35485B" stroke-width="0.9"/>
  <text x="590" y="226" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#F0F6FA">II. DECONSTRUCTION</text>
  <line x1="512" y1="234" x2="668" y2="234" stroke="#48827E" stroke-width="1"/>
  <!-- Engraved Möbius Ribbon + Barred Subject -->
  <path d="M 516 284 C 516 254, 574 254, 590 284 C 606 314, 664 314, 664 284 C 664 254, 606 254, 590 284 C 574 314, 516 314, 516 284 Z" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <path d="M 526 284 C 534 264, 572 264, 590 284 C 608 304, 646 304, 654 284" fill="none" stroke="#BFD0DA" stroke-width="1" stroke-dasharray="3 2"/>
  <circle cx="590" cy="284" r="20" fill="#08182E" stroke="#F0F6FA" stroke-width="1.5"/>
  <text x="590" y="292" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#F0F6FA">S</text>
  <line x1="576" y1="298" x2="604" y2="270" stroke="#87B9B2" stroke-width="2.4"/>
  <text x="590" y="336" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#E5EFF5">Derrida · Foucault · Lacan $</text>
  <text x="590" y="354" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#87B9B2">Trace &amp; Saturated Limit (§15a)</text>
  <path d="M 486 318 C 458 332, 444 356, 432 378" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <polygon points="428,384 429,371 439,376" fill="#87B9B2"/>

  <!-- Quadrant 3: Quantum Optics (Bottom-Left) with Mach-Zehnder Interferometer -->
  <rect x="46" y="514" width="208" height="172" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.6"/>
  <rect x="52" y="520" width="196" height="160" fill="url(#f01-hatch)" opacity="0.45" stroke="#35485B" stroke-width="0.9"/>
  <text x="150" y="542" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#F0F6FA">III. QUANTUM OPTICS</text>
  <line x1="72" y1="550" x2="228" y2="550" stroke="#48827E" stroke-width="1"/>
  <!-- Engraved Optical Bench & Beam Splitter -->
  <polygon points="150,570 212,602 150,634 88,602" fill="none" stroke="#87B9B2" stroke-width="1.5"/>
  <line x1="88" y1="602" x2="150" y2="570" stroke="#F0F6FA" stroke-width="1.8"/>
  <line x1="150" y1="634" x2="212" y2="602" stroke="#F0F6FA" stroke-width="1.8"/>
  <rect x="80" y="594" width="16" height="16" fill="#14335A" stroke="#F0F6FA" stroke-width="1.4"/>
  <rect x="204" y="594" width="16" height="16" fill="#12373A" stroke="#87B9B2" stroke-width="1.4"/>
  <line x1="150" y1="562" x2="150" y2="642" stroke="#48827E" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="150" y="654" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#E5EFF5">Bohr · Wigner · Rovelli Cut</text>
  <text x="150" y="672" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#87B9B2">Split Factor N (A2, A3)</text>
  <path d="M 254 566 C 282 552, 296 528, 308 506" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <polygon points="312,500 311,513 301,508" fill="#87B9B2"/>

  <!-- Quadrant 4: Autopoiesis (Bottom-Right) with Lipid Membrane & Sensory-Active Loops -->
  <rect x="486" y="514" width="208" height="172" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.6"/>
  <rect x="492" y="520" width="196" height="160" fill="url(#f01-hatch)" opacity="0.45" stroke="#35485B" stroke-width="0.9"/>
  <text x="590" y="542" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#F0F6FA">IV. AUTOPOIESIS</text>
  <line x1="512" y1="550" x2="668" y2="550" stroke="#48827E" stroke-width="1"/>
  <!-- Engraved Cell Membrane & Metabolic Loop -->
  <circle cx="590" cy="602" r="38" fill="#08182E" stroke="#87B9B2" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="590" cy="602" r="28" fill="#12373A" stroke="#BFD0DA" stroke-width="1.2"/>
  <path d="M 572 596 A 20 20 0 0 1 608 596 M 608 608 A 20 20 0 0 1 572 608" fill="none" stroke="#F0F6FA" stroke-width="1.6"/>
  <circle cx="552" cy="602" r="6" fill="#263B54" stroke="#F0F6FA" stroke-width="1.3"/>
  <circle cx="628" cy="602" r="6" fill="#263B54" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="590" y="606" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#F0F6FA">μ⊥η|B</text>
  <text x="590" y="654" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#E5EFF5">Maturana–Varela · Friston</text>
  <text x="590" y="672" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10" fill="#87B9B2">Blanket Closure (A3, A4)</text>
  <path d="M 486 566 C 458 552, 444 528, 432 506" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <polygon points="428,500 439,508 429,513" fill="#87B9B2"/>

  <!-- Engraved Bottom Concordance Tablet -->
  <rect x="52" y="756" width="636" height="206" fill="#0B203B" stroke="#48827E" stroke-width="1.7"/>
  <rect x="58" y="762" width="624" height="194" fill="none" stroke="#35485B" stroke-width="1"/>
  <text x="370" y="788" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" letter-spacing="0.8" fill="#F0F6FA">FAITHFUL FUNCTORIAL TRANSLATION ONTO Σ_Obs (SECTIONS 38.1–38.4)</text>
  <line x1="84" y1="802" x2="656" y2="802" stroke="#51677B" stroke-width="1"/>

  <text x="84" y="832" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">A1 Immanence  :</text>
  <text x="228" y="832" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#E5EFF5">Kant B131 Horizon  ≡  Breuer Self-Limit  ≡  RQM Locality</text>
  <line x1="84" y1="844" x2="656" y2="844" stroke="#253444" stroke-width="0.9"/>

  <text x="84" y="868" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">A2 Parity     :</text>
  <text x="228" y="868" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#E5EFF5">Husserl Paarung  ≡  Cross-Perspective Links  ≡  Foerster 2nd-Order</text>
  <line x1="84" y1="880" x2="656" y2="880" stroke="#253444" stroke-width="0.9"/>

  <text x="84" y="904" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">A3 Cut Collar :</text>
  <text x="228" y="904" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#E5EFF5">Lacan Split $  ≡  Doplicher–Longo Factor N  ≡  Markov Blanket B_o</text>
  <line x1="84" y1="916" x2="656" y2="916" stroke="#253444" stroke-width="0.9"/>

  <text x="84" y="940" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">A4 Thick Now  :</text>
  <text x="228" y="940" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#E5EFF5">Bernau Retention  ≡  Asymmetric Record S_o  ≡  Varela 100–3000 ms</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 0.1 · SHARED OBSERVER INVARIANT Σ_OBS (§0.1–§1)</text>
</svg>`
  },
  {
    id: 'fig-1-1',
    figureNumber: 'Figure 1.1',
    anchorChapter: 1,
    title: 'Varying-Domain S4 Semantics (W, R, D), Barcan Blocking & Archimedean ω-Regress',
    caption:
      'Formal semantics of Schema (1.1) and Theorem 1.1: non-monotonic world-indexed domains D(w₀) ⊈ D(w₁) block the Barcan Formula while exposing the ungrounded ω-sequence regress o₀ ≺ o₁ ≺ o₂ … under ¬A1.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Varying-Domain S4 Semantics and Archimedean Regress Engraving">
  <defs>
    <radialGradient id="f11-bg" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f11-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.46"/>
    </pattern>
    <pattern id="f11-cross" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M 0 8 L 8 0 M 0 0 L 8 8" stroke="#2D5E5D" stroke-width="0.6" opacity="0.38"/>
    </pattern>
  </defs>

  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f11-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 1 · VARYING-DOMAIN MODAL S4 &amp; CONSTITUTIVE ABSENCE (§1)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">NON-MONOTONIC DOMAINS &amp; ω-REGRESS</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Section 1: Celestial Kripke World Spheres -->
  <rect x="54" y="148" width="632" height="296" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <rect x="60" y="154" width="620" height="284" fill="url(#f11-hatch)" opacity="0.32" stroke="#35485B" stroke-width="0.9"/>
  <text x="370" y="182" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">I. BARCAN-BLOCKING FRAME ⟨W, R, D(w)⟩ · NON-MONOTONIC DOMAINS</text>

  <!-- World w0 -->
  <circle cx="164" cy="296" r="76" fill="none" stroke="#2E4A6B" stroke-width="1" stroke-dasharray="3 3"/>
  <circle cx="164" cy="296" r="64" fill="#101D2D" stroke="#87B9B2" stroke-width="2"/>
  <circle cx="164" cy="296" r="52" fill="url(#f11-cross)" stroke="#51677B" stroke-width="1"/>
  <path d="M 142 234 C 132 204, 196 204, 186 234" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <polygon points="186,236 180,226 191,228" fill="#87B9B2"/>
  <text x="164" y="274" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">w₀ · Pre-Biotic</text>
  <text x="164" y="298" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#87B9B2">D(w₀) = ∅</text>
  <text x="164" y="322" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11" fill="#BFD0DA">Free-logic empty domain</text>

  <!-- World w1 -->
  <circle cx="370" cy="296" r="78" fill="none" stroke="#48827E" stroke-width="1" stroke-dasharray="3 3"/>
  <circle cx="370" cy="296" r="66" fill="#16263A" stroke="#F0F6FA" stroke-width="2.2"/>
  <circle cx="350" cy="306" r="14" fill="#08182E" stroke="#87B9B2" stroke-width="1.4"/>
  <circle cx="390" cy="306" r="14" fill="#08182E" stroke="#E5EFF5" stroke-width="1.4"/>
  <path d="M 348 232 C 338 202, 402 202, 392 232" fill="none" stroke="#F0F6FA" stroke-width="1.3"/>
  <polygon points="392,234 386,224 397,226" fill="#F0F6FA"/>
  <text x="370" y="268" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">w₁ · Emergent</text>
  <text x="370" y="288" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">D(w₁)={o₁,o₂}</text>
  <text x="350" y="310" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#87B9B2">o₁</text>
  <text x="390" y="310" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#F0F6FA">o₂</text>
  <text x="370" y="340" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="10.5" fill="#87B9B2">A1–A4 Satisfied</text>

  <!-- World w2 -->
  <circle cx="576" cy="296" r="76" fill="none" stroke="#2E4A6B" stroke-width="1" stroke-dasharray="3 3"/>
  <circle cx="576" cy="296" r="64" fill="#101D2D" stroke="#8B9FAF" stroke-width="2"/>
  <circle cx="576" cy="316" r="14" fill="#08182E" stroke="#BFD0DA" stroke-width="1.4"/>
  <path d="M 554 234 C 544 204, 608 204, 598 234" fill="none" stroke="#8B9FAF" stroke-width="1.3"/>
  <polygon points="598,236 592,226 603,228" fill="#8B9FAF"/>
  <text x="576" y="274" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">w₂ · Shifted</text>
  <text x="576" y="294" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">D(w₂) = {o₃}</text>
  <text x="576" y="320" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#BFD0DA">o₃</text>
  <text x="576" y="346" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="10.5" fill="#87B9B2">D(w₁) ⊈ D(w₂)</text>

  <!-- Accessibility Arrows -->
  <line x1="230" y1="296" x2="296" y2="296" stroke="#87B9B2" stroke-width="2"/>
  <polygon points="302,296 290,290 290,302" fill="#87B9B2"/>
  <text x="266" y="286" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#E5EFF5">R</text>
  <line x1="438" y1="296" x2="504" y2="296" stroke="#87B9B2" stroke-width="2"/>
  <polygon points="510,296 498,290 498,302" fill="#87B9B2"/>
  <text x="474" y="286" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#E5EFF5">R</text>
  <path d="M 196 364 Q 370 404 544 364" fill="none" stroke="#48827E" stroke-width="1.4" stroke-dasharray="5 4"/>
  <polygon points="548,362 536,359 540,370" fill="#48827E"/>
  <text x="370" y="422" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">Countermodel Blocks BF &amp; CBF: □∀x(Obs(x) → A1) ⊬ ∀x□Obs(x)</text>

  <!-- Section 2: Nested Optical Perspective Colonnade of Archimedean ω-Regress -->
  <rect x="54" y="464" width="632" height="270" fill="#0B203B" stroke="#48827E" stroke-width="1.8"/>
  <text x="370" y="496" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">II. THEOREM 1.1 · VICIOUS ARCHIMEDEAN ω-REGRESS UNDER ¬A1</text>

  <!-- Vanishing Perspective Sightlines -->
  <line x1="88" y1="536" x2="640" y2="604" stroke="#2E4A6B" stroke-width="1"/>
  <line x1="88" y1="672" x2="640" y2="604" stroke="#2E4A6B" stroke-width="1"/>

  <!-- Engraved Nested Observer Lenses (Shrinking toward Vanishing Point ⊥) -->
  <ellipse cx="144" cy="604" rx="34" ry="62" fill="#101D2D" stroke="#F0F6FA" stroke-width="2"/>
  <path d="M 134 574 C 148 574, 156 588, 154 604 L 160 612 L 152 618 C 148 628, 138 632, 130 630 L 128 602 Z" fill="none" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="144" y="684" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">o₀</text>

  <ellipse cx="272" cy="604" rx="28" ry="50" fill="#101D2D" stroke="#87B9B2" stroke-width="1.8"/>
  <circle cx="272" cy="604" r="10" fill="none" stroke="#E5EFF5" stroke-width="1.4"/>
  <circle cx="272" cy="604" r="3.5" fill="#87B9B2"/>
  <text x="272" y="674" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">o₁</text>

  <ellipse cx="388" cy="604" rx="22" ry="38" fill="#101D2D" stroke="#8B9FAF" stroke-width="1.6"/>
  <circle cx="388" cy="604" r="7" fill="none" stroke="#BFD0DA" stroke-width="1.2"/>
  <text x="388" y="664" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#E5EFF5">o₂</text>

  <ellipse cx="486" cy="604" rx="16" ry="27" fill="#101D2D" stroke="#6A8195" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="486" y="654" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#BFD0DA">oₙ</text>

  <circle cx="596" cy="604" r="26" fill="#08182E" stroke="#51677B" stroke-width="1.5" stroke-dasharray="3 3"/>
  <line x1="582" y1="590" x2="610" y2="618" stroke="#87B9B2" stroke-width="1.6"/>
  <line x1="610" y1="590" x2="582" y2="618" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="596" y="654" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">o_ω → ⊥</text>

  <line x1="184" y1="604" x2="236" y2="604" stroke="#E5EFF5" stroke-width="1.6"/>
  <text x="210" y="594" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#87B9B2">≺</text>
  <line x1="306" y1="604" x2="358" y2="604" stroke="#E5EFF5" stroke-width="1.6"/>
  <text x="332" y="594" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#87B9B2">≺</text>
  <line x1="416" y1="604" x2="462" y2="604" stroke="#8B9FAF" stroke-width="1.5"/>
  <text x="439" y="594" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#87B9B2">≺</text>
  <line x1="508" y1="604" x2="562" y2="604" stroke="#6A8195" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="535" y="594" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">≺ …</text>

  <text x="370" y="714" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">∀n ∈ ω ∃o_{n+1} (Prior(o_{n+1}, o_n) ∧ ¬ContainsGlobal(o_n, o_{n+1})) · No Grounded Base</text>

  <!-- Section 3: Generalized Breuer-Cantor Non-Surjectivity Matrix -->
  <rect x="54" y="754" width="632" height="208" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <text x="370" y="786" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">III. GENERALIZED BREUER–CANTOR NON-SURJECTIVITY LIMIT</text>
  <line x1="88" y1="802" x2="652" y2="802" stroke="#35485B" stroke-width="1"/>

  <!-- Engraved Diagonal Matrix Glyph on Left + Formal Theorem on Right -->
  <rect x="84" y="818" width="124" height="124" fill="#08182E" stroke="#87B9B2" stroke-width="1.4"/>
  <line x1="84" y1="849" x2="208" y2="849" stroke="#253444" stroke-width="1"/>
  <line x1="84" y1="880" x2="208" y2="880" stroke="#253444" stroke-width="1"/>
  <line x1="84" y1="911" x2="208" y2="911" stroke="#253444" stroke-width="1"/>
  <line x1="115" y1="818" x2="115" y2="942" stroke="#253444" stroke-width="1"/>
  <line x1="146" y1="818" x2="146" y2="942" stroke="#253444" stroke-width="1"/>
  <line x1="177" y1="818" x2="177" y2="942" stroke="#253444" stroke-width="1"/>
  <line x1="88" y1="822" x2="204" y2="938" stroke="#F0F6FA" stroke-width="2"/>
  <circle cx="99" cy="834" r="4" fill="#87B9B2"/>
  <circle cx="131" cy="865" r="4" fill="#87B9B2"/>
  <circle cx="162" cy="896" r="4" fill="#87B9B2"/>
  <circle cx="193" cy="927" r="4" fill="#F0F6FA"/>

  <text x="444" y="838" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="700" fill="#87B9B2">W ≅ Inside_o × Ext_o ,   |States(Ext_o)| ≥ 2</text>
  <text x="444" y="874" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">No surjection φ : States(W) → States(Inside_o) exists</text>
  <text x="444" y="898" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">across finite or transfinite observer state spaces.</text>
  <text x="444" y="934" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">∴ ∃W₁ ≠ W₂ : Record_o(W₁) ≡ Record_o(W₂)  ⊢  A1 Mandatory</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 1.1 · HYBRID S4 SEMANTICS &amp; BREUER DIAGONAL (§1)</text>
</svg>`
  },
  {
    id: 'fig-2-1',
    figureNumber: 'Figure 2.1',
    anchorChapter: 2,
    title: 'Husserl’s 1905/Bernau Time Diagram & Human Audition of a Living Melody',
    caption:
      'Scientific–phenomenological A4 diagram pairing a human listener’s acoustic experience of melody notes with Edmund Husserl’s diagonal Zeitdiagramm (E₀ → E′ → E″), Merleau-Ponty’s bodily chiasm, and Varela’s 3-second integration band.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Husserl Zeitdiagramm and Human Audition Copperplate Engraving">
  <defs>
    <radialGradient id="f21-bg" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f21-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.45"/>
    </pattern>
    <pattern id="f21-veil" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#48827E" stroke-width="0.8" opacity="0.38"/>
    </pattern>
    <path id="f21-melody-arc" d="M 74 268 Q 186 202 308 248"/>
    <path id="f21-prot-arc" d="M 498 228 Q 590 192 668 232"/>
  </defs>

  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f21-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 2 · PHENOMENOLOGY OF INTERNAL TIME-CONSCIOUSNESS (§§2–9)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">HUMAN AUDITION &amp; HUSSERL’S ZEITDIAGRAMM</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Top Stage: Human Listener Profile Receiving Acoustic Melody Waves -->
  <rect x="54" y="144" width="632" height="238" fill="#0B203B" stroke="#51677B" stroke-width="1.4"/>
  <rect x="60" y="150" width="620" height="226" fill="url(#f21-hatch)" opacity="0.28"/>

  <!-- Engraved Musical Staff & Acoustic Wavefronts (Left) -->
  <text x="184" y="176" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#F0F6FA">LIVING MELODY STREAM (C₄ – E₄ – G₄)</text>
  <path d="M 74 206 L 298 206 M 74 218 L 298 218 M 74 230 L 298 230 M 74 242 L 298 242 M 74 254 L 298 254" stroke="#51677B" stroke-width="0.9"/>
  <path d="M 74 238 Q 140 202 212 232 T 318 228" fill="none" stroke="#87B9B2" stroke-width="1.6"/>
  <circle cx="110" cy="242" r="7" fill="#E5EFF5"/>
  <line x1="117" y1="242" x2="117" y2="198" stroke="#E5EFF5" stroke-width="1.8"/>
  <circle cx="178" cy="224" r="7" fill="#E5EFF5"/>
  <line x1="185" y1="224" x2="185" y2="182" stroke="#E5EFF5" stroke-width="1.8"/>
  <circle cx="246" cy="212" r="7" fill="#87B9B2"/>
  <line x1="253" y1="212" x2="253" y2="174" stroke="#87B9B2" stroke-width="1.8"/>
  <path d="M 117 198 L 185 182 L 253 174" fill="none" stroke="#BFD0DA" stroke-width="2"/>
  <text x="184" y="294" font-family="ui-monospace,monospace" font-size="10.5" fill="#BFD0DA">
    <textPath href="#f21-melody-arc" startOffset="50%" text-anchor="middle">SOUNDING NOW SERIES t₋₂ → t₋₁ → t₀</textPath>
  </text>

  <!-- Acoustic Ripple Arcs into Ear -->
  <path d="M 288 232 A 24 24 0 0 1 288 272 M 300 220 A 38 38 0 0 1 300 284 M 312 208 A 52 52 0 0 1 312 296" fill="none" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>

  <!-- Sculpted Chiaroscuro Human Listener Head Profile (Center) -->
  <path d="M 358 172 C 416 172, 462 206, 460 256 L 478 282 L 460 296 L 458 320 C 448 338, 424 348, 396 348 L 368 374 L 366 332 C 330 314, 316 280, 320 242 C 324 200, 340 172, 358 172 Z" fill="#14335A" stroke="#F0F6FA" stroke-width="2.2"/>
  <!-- Engraved Cranial Contour Hatching & Spiral Inner Cortex -->
  <path d="M 336 212 C 362 192, 398 192, 428 210 M 332 232 C 360 214, 396 216, 420 232 M 356 266 C 378 266, 392 250, 384 236 C 376 222, 356 226, 354 242" fill="none" stroke="#87B9B2" stroke-width="1.2"/>
  <!-- Anatomical Ear Pinna & Eye -->
  <path d="M 342 246 C 330 246, 328 272, 342 276 C 350 278, 352 262, 344 260" fill="#08182E" stroke="#F0F6FA" stroke-width="1.8"/>
  <ellipse cx="428" cy="244" rx="12" ry="6" fill="#08182E" stroke="#F0F6FA" stroke-width="1.6"/>
  <circle cx="431" cy="244" r="3.5" fill="#87B9B2"/>

  <!-- Protentional Anticipation Wave Fan (Right) -->
  <path d="M 484 226 A 38 38 0 0 1 484 282 M 512 212 A 58 58 0 0 1 512 296 M 540 196 A 80 80 0 0 1 540 312" fill="none" stroke="#87B9B2" stroke-width="1.5" stroke-dasharray="5 4"/>
  <line x1="444" y1="244" x2="652" y2="210" stroke="#BFD0DA" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="444" y1="244" x2="652" y2="278" stroke="#BFD0DA" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="582" y="206" font-family="Georgia,serif" font-size="13" font-weight="700" font-style="italic" fill="#F0F6FA">
    <textPath href="#f21-prot-arc" startOffset="50%" text-anchor="middle">PROTENTIONAL HORIZON</textPath>
  </text>
  <text x="584" y="316" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">Anticipated Resolution</text>
  <text x="584" y="336" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">I_prot (Open Future)</text>

  <!-- Middle Section: Husserl's 1905 / Bernau Diagonal Zeitdiagramm -->
  <rect x="54" y="398" width="632" height="320" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.8"/>
  <text x="370" y="428" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">EDMUND HUSSERL’S DIAGONAL ZEITDIAGRAMM (1905 / BERNAU)</text>

  <!-- Shaded Triangular Retention Curtain -->
  <polygon points="146,474 566,474 566,684" fill="url(#f21-veil)" stroke="none"/>

  <!-- Horizontal Now-Axis -->
  <line x1="112" y1="474" x2="624" y2="474" stroke="#F0F6FA" stroke-width="2.5"/>
  <polygon points="630,474 616,468 616,480" fill="#F0F6FA"/>
  <text x="146" y="458" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#F0F6FA">E₀ (t₀)</text>
  <text x="286" y="458" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#F0F6FA">E₁ (t₁)</text>
  <text x="426" y="458" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#F0F6FA">E₂ (t₂)</text>
  <text x="566" y="458" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">E₃ (PRIMAL NOW)</text>

  <!-- Vertical Transverse Retention Columns & Diagonal Sinking Traces -->
  <line x1="286" y1="474" x2="286" y2="544" stroke="#8B9FAF" stroke-width="1.6"/>
  <line x1="426" y1="474" x2="426" y2="614" stroke="#8B9FAF" stroke-width="1.6"/>
  <line x1="566" y1="474" x2="566" y2="684" stroke="#87B9B2" stroke-width="2.4"/>
  <line x1="146" y1="474" x2="566" y2="684" stroke="#48827E" stroke-width="1.8" stroke-dasharray="6 4"/>
  <line x1="286" y1="474" x2="566" y2="614" stroke="#48827E" stroke-width="1.8" stroke-dasharray="6 4"/>
  <line x1="426" y1="474" x2="566" y2="544" stroke="#48827E" stroke-width="1.8" stroke-dasharray="6 4"/>

  <circle cx="146" cy="474" r="5.5" fill="#F0F6FA"/>
  <circle cx="286" cy="474" r="5.5" fill="#F0F6FA"/>
  <circle cx="426" cy="474" r="5.5" fill="#F0F6FA"/>
  <circle cx="566" cy="474" r="7.5" fill="#87B9B2" stroke="#F0F6FA" stroke-width="1.5"/>
  <circle cx="286" cy="544" r="4.5" fill="#BFD0DA"/>
  <circle cx="426" cy="544" r="4.5" fill="#BFD0DA"/>
  <circle cx="426" cy="614" r="4.5" fill="#BFD0DA"/>
  <circle cx="566" cy="544" r="5" fill="#87B9B2"/>
  <circle cx="566" cy="614" r="5" fill="#87B9B2"/>
  <circle cx="566" cy="684" r="5" fill="#87B9B2"/>

  <text x="582" y="548" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">E′₂ (Retained)</text>
  <text x="582" y="618" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">E″₁ (Sinking)</text>
  <text x="582" y="688" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">E‴₀ (Horizon)</text>
  <text x="234" y="644" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#E5EFF5">Longitudinal &amp; Transverse Intentionality</text>
  <text x="234" y="672" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">Thick Present |I_now| &gt; 0 Synthesizes Melody</text>

  <!-- Bottom Twin Medallions: Merleau-Ponty Chiasm & Varela Oscillatory Band -->
  <rect x="54" y="738" width="306" height="222" fill="#0B203B" stroke="#48827E" stroke-width="1.7"/>
  <text x="207" y="770" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">MERLEAU-PONTY CHIASM (§7)</text>
  <line x1="82" y1="782" x2="332" y2="782" stroke="#35485B" stroke-width="1"/>
  <!-- Engraved Interlocking Touching Hands Silhouette -->
  <path d="M 88 856 C 122 820, 168 814, 200 840 C 176 862, 134 872, 102 874 Z" fill="#14335A" stroke="#F0F6FA" stroke-width="1.8"/>
  <path d="M 326 856 C 292 820, 246 814, 214 840 C 238 862, 280 872, 312 874 Z" fill="#12373A" stroke="#87B9B2" stroke-width="1.8"/>
  <circle cx="207" cy="840" r="10" fill="#08182E" stroke="#F0F6FA" stroke-width="1.6"/>
  <circle cx="207" cy="840" r="3" fill="#87B9B2"/>
  <text x="207" y="906" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#E5EFF5">Touching ↔ Touched Reversibility</text>
  <text x="207" y="934" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">Écart Anchors Boundary A3 + A4</text>

  <rect x="380" y="738" width="306" height="222" fill="#0B203B" stroke="#48827E" stroke-width="1.7"/>
  <text x="533" y="770" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">HENRY &amp; VARELA BRIDGE (§§4, 8)</text>
  <line x1="408" y1="782" x2="658" y2="782" stroke="#35485B" stroke-width="1"/>
  <!-- Oscillatory Integration Wave with Hatched Envelope -->
  <path d="M 406 846 Q 444 800 482 846 T 558 846 T 634 846" fill="none" stroke="#87B9B2" stroke-width="2.2"/>
  <path d="M 406 846 Q 425 824 444 846 T 482 846 T 520 846 T 558 846 T 596 846 T 634 846" fill="none" stroke="#F0F6FA" stroke-width="1.1" stroke-dasharray="3 2"/>
  <line x1="406" y1="876" x2="656" y2="876" stroke="#51677B" stroke-width="1" stroke-dasharray="4 4"/>
  <text x="533" y="906" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">~100 – 3000 ms Binding Band</text>
  <text x="533" y="934" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#E5EFF5">A4a Auto-Affection Drives Flow</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 2.1 · HUSSERL, MERLEAU-PONTY, HENRY &amp; LIVING TEMPORALITY</text>
</svg>`
  },
  {
    id: 'fig-3-1',
    figureNumber: 'Figure 3.1',
    anchorChapter: 3,
    title: 'Post-Structuralist Rupture & §15a Commutative Bridge to Quantum Measurement Cuts',
    caption:
      'Scientific–philosophical topology showing why Derrida’s différance, Lacan’s barred subject ($), Foucault’s dispositif lattice, and Marion’s saturated overflow commute cleanly into non-commutative quantum measurement cuts (§§10–15a).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Post-Structuralist Rupture and Quantum Cut Copperplate Engraving">
  <defs>
    <radialGradient id="f31-bg" cx="50%" cy="34%" r="65%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f31-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.46"/>
    </pattern>
    <pattern id="f31-cross" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M 0 8 L 8 0 M 0 0 L 8 8" stroke="#28676A" stroke-width="0.65" opacity="0.4"/>
    </pattern>
    <path id="f31-mobius" d="M 106 336 C 106 184, 336 184, 370 336 C 404 488, 634 488, 634 336"/>
  </defs>

  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f31-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 3 · SIX RUPTURES OF PRESENCE &amp; THE CUT BRIDGE (§§10–15a)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">EXTIMACY, DIFFÉRANCE &amp; §15a BRIDGE</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Engraved Möbius Lemniscate Stage -->
  <rect x="54" y="146" width="632" height="348" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <rect x="60" y="152" width="620" height="336" fill="url(#f31-hatch)" opacity="0.28"/>

  <!-- Outer & Inner Möbius Ribbon Strands -->
  <path d="M 106 336 C 106 184, 336 184, 370 336 C 404 488, 634 488, 634 336 C 634 184, 404 184, 370 336 C 336 488, 106 488, 106 336 Z" fill="none" stroke="#87B9B2" stroke-width="2.4"/>
  <path d="M 122 336 C 122 204, 326 204, 370 336 C 414 468, 618 468, 618 336 C 618 204, 414 204, 370 336 C 326 468, 122 468, 122 336 Z" fill="none" stroke="#48827E" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="370" y="180" font-family="Georgia,serif" font-size="13" font-weight="700" letter-spacing="1.8" fill="#F0F6FA">
    <textPath href="#f31-mobius" startOffset="50%" text-anchor="middle">LACANIAN MÖBIUS STRIP: INTIMATE KERNEL ↔ EXTIMATE OTHER</textPath>
  </text>

  <!-- Left Medallion: Cartesian Profile Under Erasure (Derrida) -->
  <circle cx="212" cy="336" r="68" fill="#08182E" stroke="#51677B" stroke-width="1.4"/>
  <circle cx="212" cy="336" r="56" fill="url(#f31-cross)" stroke="#35485B" stroke-width="1"/>
  <path d="M 190 290 C 224 290, 242 314, 240 342 L 252 354 L 240 362 L 236 382 C 224 394, 198 396, 182 384 C 168 368, 168 314, 190 290 Z" fill="#14335A" stroke="#E5EFF5" stroke-width="1.9"/>
  <line x1="154" y1="392" x2="270" y2="280" stroke="#87B9B2" stroke-width="3.2"/>
  <line x1="154" y1="280" x2="270" y2="392" stroke="#BFD0DA" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="212" y="426" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#E5EFF5">Ego Under Erasure (§10)</text>

  <!-- Center Medallion: Monumental Barred Subject $ -->
  <circle cx="370" cy="336" r="64" fill="#08182E" stroke="#F0F6FA" stroke-width="2.2"/>
  <circle cx="370" cy="336" r="54" fill="#101D2D" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="3 3"/>
  <text x="370" y="354" text-anchor="middle" font-family="Georgia,serif" font-size="52" font-weight="700" fill="#F0F6FA">S</text>
  <line x1="338" y1="382" x2="402" y2="290" stroke="#87B9B2" stroke-width="4.5"/>
  <text x="370" y="426" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" font-weight="700" fill="#87B9B2">Barred $ (§12)</text>

  <!-- Right Medallion: Marion Saturated Phenomenon Prism Burst -->
  <circle cx="528" cy="336" r="68" fill="#08182E" stroke="#51677B" stroke-width="1.4"/>
  <rect x="478" y="290" width="100" height="92" fill="#101D2D" stroke="#8B9FAF" stroke-width="1.4" stroke-dasharray="5 3"/>
  <polygon points="528,306 558,358 498,358" fill="#14335A" stroke="#87B9B2" stroke-width="1.6"/>
  <circle cx="528" cy="336" r="10" fill="#87B9B2" stroke="#F0F6FA" stroke-width="1.4"/>
  <path d="M 528 336 L 606 270 M 528 336 L 618 336 M 528 336 L 606 402 M 528 336 L 454 272 M 528 336 L 454 400" stroke="#F0F6FA" stroke-width="1.4"/>
  <text x="528" y="426" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#E5EFF5">Marion Overflow (§15)</text>

  <!-- Middle Section: §15a Commutative Bridge Square -->
  <rect x="54" y="512" width="632" height="202" fill="#0B203B" stroke="#48827E" stroke-width="1.8"/>
  <text x="370" y="544" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">§15a COMMUTATIVE BRIDGE DIAGRAM (G_Q ∘ τ_Disc = F_Quant ∘ δ)</text>
  <line x1="88" y1="558" x2="652" y2="558" stroke="#35485B" stroke-width="1"/>

  <rect x="82" y="576" width="196" height="44" fill="#16263A" stroke="#E5EFF5" stroke-width="1.4"/>
  <text x="180" y="603" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">Dispositif / Trace (D)</text>
  <rect x="462" y="576" width="196" height="44" fill="#12373A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="560" y="603" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#87B9B2">Measurement Cut (Q)</text>

  <line x1="278" y1="598" x2="454" y2="598" stroke="#87B9B2" stroke-width="2.2"/>
  <polygon points="460,598 448,592 448,604" fill="#87B9B2"/>
  <text x="370" y="588" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#BFD0DA">Role Functor Φ (§15a)</text>

  <line x1="180" y1="620" x2="180" y2="656" stroke="#8B9FAF" stroke-width="1.8"/>
  <polygon points="180,662 174,650 186,650" fill="#8B9FAF"/>
  <line x1="560" y1="620" x2="560" y2="656" stroke="#8B9FAF" stroke-width="1.8"/>
  <polygon points="560,662 554,650 566,650" fill="#8B9FAF"/>

  <rect x="82" y="664" width="196" height="36" fill="#101D2D" stroke="#51677B" stroke-width="1.2"/>
  <text x="180" y="687" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">Shift Cut (δ)</text>
  <rect x="462" y="664" width="196" height="36" fill="#101D2D" stroke="#87B9B2" stroke-width="1.2"/>
  <text x="560" y="687" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#87B9B2">Remainder (a ↦ Ext_o)</text>
  <line x1="278" y1="682" x2="454" y2="682" stroke="#E5EFF5" stroke-width="1.8" stroke-dasharray="5 4"/>
  <polygon points="460,682 448,676 448,688" fill="#E5EFF5"/>

  <!-- Bottom Concordance Ledger -->
  <rect x="54" y="734" width="632" height="226" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <text x="370" y="764" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">POST-STRUCTURALIST TRANSLATION INTO QUANTUM CUT TOPOLOGY</text>
  <line x1="84" y1="778" x2="656" y2="778" stroke="#35485B" stroke-width="1"/>

  <text x="86" y="808" text-anchor="start" font-family="Georgia,serif" font-size="13.5" font-weight="700" fill="#F0F6FA">DERRIDA (§10) DIFFÉRANCE</text>
  <text x="366" y="808" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">⟶  Non-Commuting Observables [Ô₁, Ô₂] ≠ 0</text>
  <text x="86" y="844" text-anchor="start" font-family="Georgia,serif" font-size="13.5" font-weight="700" fill="#F0F6FA">FOUCAULT (§11) DISPOSITIF</text>
  <text x="366" y="844" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">⟶  Bohr Apparatus Arrangement (A3)</text>
  <text x="86" y="880" text-anchor="start" font-family="Georgia,serif" font-size="13.5" font-weight="700" fill="#F0F6FA">LACAN (§12) BARRED $ &amp; a</text>
  <text x="366" y="880" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">⟶  Heisenberg Cut Remainder</text>
  <text x="86" y="916" text-anchor="start" font-family="Georgia,serif" font-size="13.5" font-weight="700" fill="#F0F6FA">DELEUZE (§13) SYNTHESIS</text>
  <text x="366" y="916" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">⟶  Passive Temporal Asymmetry (A4)</text>
  <text x="86" y="948" text-anchor="start" font-family="Georgia,serif" font-size="13.5" font-weight="700" fill="#F0F6FA">MARION (§15) SATURATION</text>
  <text x="366" y="948" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">⟶  Channel Capacity Overflow (Excl_Sat)</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 3.1 · CONTINENTAL CRITIQUE AS CUT TOPOLOGY (§§10–15a)</text>
</svg>`
  },
  {
    id: 'fig-4-1',
    figureNumber: 'Figure 4.1',
    anchorChapter: 4,
    title: 'Bohr’s Solvay Complementarity, Sliding Cut Covariance & Wigner’s Friend No-Go',
    caption:
      'Orthodox quantum foundations schematic uniting Bohr’s contextual cut (§16), von Neumann–Lüders Process 1 mobility across cuts c₁ and c₂ (§17), and the Extended Wigner’s Friend Local Friendliness no-go interferometer (§18).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bohr Solvay Cut and Extended Wigner Friend Interferometer Engraving">
  <defs>
    <radialGradient id="f41-bg" cx="50%" cy="42%" r="65%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f41-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.45"/>
    </pattern>
    <pattern id="f41-grid" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#253444" stroke-width="0.7" opacity="0.5"/>
    </pattern>
  </defs>

  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f41-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 4 · ORTHODOX QUANTUM FOUNDATIONS (§§16–20)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">SLIDING CUTS &amp; LOCAL FRIENDLINESS NO-GO</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Section I: Bohr Solvay Double-Slit & Von Neumann Sliding Cut Bench -->
  <rect x="54" y="148" width="632" height="248" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <rect x="60" y="154" width="620" height="236" fill="url(#f41-grid)" opacity="0.5"/>
  <text x="370" y="180" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">I. BOHR SOLVAY APPARATUS &amp; VON NEUMANN SLIDING CUT (c₁ ↔ c₂)</text>

  <!-- Quantum Source S with Wavefronts -->
  <circle cx="136" cy="284" r="40" fill="#101D2D" stroke="#F0F6FA" stroke-width="2"/>
  <circle cx="136" cy="284" r="28" fill="url(#f41-hatch)" stroke="#87B9B2" stroke-width="1.2"/>
  <path d="M 182 264 A 24 24 0 0 1 182 304 M 196 254 A 38 38 0 0 1 196 314" fill="none" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="136" y="290" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#F0F6FA">S</text>
  <text x="136" y="344" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Quantum System</text>

  <!-- Bolted Solvay Apparatus A (Springs + Pointer Dial) -->
  <rect x="292" y="232" width="126" height="104" fill="#16263A" stroke="#87B9B2" stroke-width="2"/>
  <path d="M 355 212 L 348 220 L 362 226 L 348 232" fill="none" stroke="#BFD0DA" stroke-width="1.4"/>
  <path d="M 326 284 A 29 29 0 0 1 384 284" fill="none" stroke="#F0F6FA" stroke-width="1.4"/>
  <line x1="355" y1="306" x2="375" y2="262" stroke="#87B9B2" stroke-width="2"/>
  <circle cx="355" cy="306" r="4" fill="#F0F6FA"/>
  <text x="355" y="324" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#F0F6FA">A (Dial Ptr)</text>

  <!-- Observer O Eye & Record Register -->
  <circle cx="576" cy="284" r="44" fill="#101D2D" stroke="#F0F6FA" stroke-width="2"/>
  <path d="M 546 284 Q 576 262 606 284 Q 576 306 546 284 Z" fill="#08182E" stroke="#F0F6FA" stroke-width="1.6"/>
  <circle cx="576" cy="284" r="7" fill="#87B9B2"/>
  <text x="576" y="348" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#E5EFF5">O (Classical Record)</text>

  <!-- Optical Bench Rails & Sliding Cut Planes c1, c2 -->
  <line x1="176" y1="284" x2="292" y2="284" stroke="#F0F6FA" stroke-width="2"/>
  <line x1="418" y1="284" x2="532" y2="284" stroke="#F0F6FA" stroke-width="2"/>
  <line x1="234" y1="204" x2="234" y2="360" stroke="#87B9B2" stroke-width="2.8" stroke-dasharray="6 4"/>
  <rect x="208" y="362" width="52" height="22" fill="#08182E" stroke="#87B9B2" stroke-width="1"/>
  <text x="234" y="377" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">Cut c₁</text>
  <line x1="472" y1="204" x2="472" y2="360" stroke="#87B9B2" stroke-width="2.8" stroke-dasharray="6 4"/>
  <rect x="446" y="362" width="52" height="22" fill="#08182E" stroke="#87B9B2" stroke-width="1"/>
  <text x="472" y="377" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">Cut c₂</text>
  <path d="M 244 218 L 462 218" stroke="#48827E" stroke-width="1.5" stroke-dasharray="3 3"/>
  <polygon points="466,218 456,213 456,223" fill="#48827E"/>
  <text x="355" y="210" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#BFD0DA">Covariant Shift (Eq. 4.1)</text>

  <!-- Section II: Extended Wigner's Friend Nested Faraday Interferometer (§18) -->
  <rect x="54" y="416" width="632" height="328" fill="#0B203B" stroke="#48827E" stroke-width="1.8"/>
  <text x="370" y="448" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">II. EXTENDED WIGNER’S FRIEND INTERFEROMETER (§18)</text>

  <!-- Isolated Unitary Chamber F -->
  <rect x="90" y="476" width="256" height="236" fill="#101D2D" stroke="#87B9B2" stroke-width="2.2"/>
  <rect x="96" y="482" width="244" height="224" fill="url(#f41-hatch)" opacity="0.3" stroke="#2D5E5D" stroke-width="1"/>
  <text x="218" y="506" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">ISOLATED UNITARY LAB F</text>

  <!-- Engraved Friend Silhouette Inside Lab -->
  <circle cx="218" cy="586" r="62" fill="#08182E" stroke="#F0F6FA" stroke-width="1.6"/>
  <path d="M 206 544 C 222 544, 232 556, 232 570 L 238 578 L 230 584 L 228 594 C 222 600, 208 602, 200 594 L 198 564 Z" fill="#14335A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="218" y="620" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#F0F6FA">|↑⟩|F_↑⟩ + |↓⟩|F_↓⟩</text>
  <text x="218" y="676" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Internal Fact: Fact(q | F)</text>
  <text x="218" y="698" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11" fill="#87B9B2">Coherent Superposition to W</text>

  <!-- Mach-Zehnder Outer Interferometer W -->
  <rect x="394" y="476" width="256" height="236" fill="#101D2D" stroke="#F0F6FA" stroke-width="2"/>
  <text x="522" y="506" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#E5EFF5">WIGNER W (OUTER CUT)</text>
  <polygon points="522,528 596,588 522,648 448,588" fill="#08182E" stroke="#87B9B2" stroke-width="1.8"/>
  <line x1="448" y1="588" x2="596" y2="588" stroke="#3B5B80" stroke-width="1.1" stroke-dasharray="3 3"/>
  <line x1="522" y1="528" x2="522" y2="648" stroke="#3B5B80" stroke-width="1.1" stroke-dasharray="3 3"/>
  <circle cx="522" cy="588" r="18" fill="#16263A" stroke="#F0F6FA" stroke-width="1.4"/>
  <text x="522" y="592" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#F0F6FA">BS</text>
  <text x="522" y="676" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">S_LF &gt; bound_LF (5σ)</text>
  <text x="522" y="698" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11" fill="#BFD0DA">Refutes Global LF Hidden Variables</text>

  <line x1="346" y1="588" x2="394" y2="588" stroke="#87B9B2" stroke-width="2.4"/>
  <polygon points="398,588 386,582 386,594" fill="#87B9B2"/>

  <!-- Section III: Covariant Resolution Plaque -->
  <rect x="54" y="764" width="632" height="196" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <text x="370" y="798" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">III. DISSOLVING ABSOLUTENESS VIA RELATIONAL INDEXING (A1 + A2)</text>
  <line x1="88" y1="814" x2="652" y2="814" stroke="#35485B" stroke-width="1"/>
  <text x="370" y="850" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13.5" font-weight="700" fill="#87B9B2">AOE ∧ Locality ∧ No-Superdeterminism  ⊢  ⊥   (Bong et al. 2020)</text>
  <text x="370" y="890" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13.5" fill="#E5EFF5">Everett Branch Parity (§19) + Wheeler It-from-Bit (§20) require no 5th axiom:</text>
  <text x="370" y="926" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#BFD0DA">Contextual Facts Fact(x | o) Preserve Covariance Without Global Collapse</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 4.1 · COPENHAGEN, VON NEUMANN CHAIN &amp; LOCAL FRIENDLINESS</text>
</svg>`
  },
  {
    id: 'fig-5-1',
    figureNumber: 'Figure 5.1',
    anchorChapter: 5,
    title: 'No-Go Theorem 5.1 Two-Qubit Fidelity, Doplicher–Longo Split Collar (O₁ ⊂ O₂) & Darwinism',
    caption:
      'Scientific diagram uniting No-Go Theorem 5.1 (statistical Fidelity Lemma F > 1/2 vs. deterministic branch record r = m), Doplicher–Longo Type I split factor N separating O₁ from O₂, and Zurek’s einselection fragments.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="No-Go Theorem 5.1 Split Collar and Quantum Darwinism Engraving">
  <defs>
    <radialGradient id="f51-bg" cx="50%" cy="39%" r="64%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f51-collar" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#48827E" stroke-width="1" opacity="0.45"/>
    </pattern>
    <pattern id="f51-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.42"/>
    </pattern>
    <path id="f51-collar-arc" d="M 114 402 A 256 256 0 0 1 626 402"/>
    <path id="f51-collar-bot" d="M 626 402 A 256 256 0 0 1 114 402"/>
  </defs>

  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f51-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 5 · RELATIONAL QM, NO-GO 5.1 &amp; SPLIT COLLAR (§§21–27)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1.1" fill="#F0F6FA">DOPLICHER–LONGO SPLIT (O₁ ⊂ O₂) &amp; NO-GO 5.1</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Celestial Split Collar Annulus & Causal Diamonds -->
  <circle cx="370" cy="402" r="248" fill="#0B203B" stroke="#87B9B2" stroke-width="2.2"/>
  <circle cx="370" cy="402" r="236" fill="url(#f51-collar)" stroke="#2E4A6B" stroke-width="1"/>
  <circle cx="370" cy="402" r="196" fill="#101D2D" stroke="#8B9FAF" stroke-width="1.4" stroke-dasharray="7 5"/>

  <text x="370" y="176" font-family="Georgia,serif" font-size="14" font-weight="700" letter-spacing="1.6" fill="#F0F6FA">
    <textPath href="#f51-collar-arc" startOffset="50%" text-anchor="middle">DOPLICHER–LONGO TYPE I FACTOR N : M(O₁) ⊂ N ⊂ M(O₂)′</textPath>
  </text>
  <text x="370" y="634" font-family="Georgia,serif" font-size="14" font-weight="700" letter-spacing="1.6" fill="#87B9B2">
    <textPath href="#f51-collar-bot" startOffset="50%" text-anchor="middle">ZUREK EINSELECTION · POINTER FRAGMENTS E₁, E₂, E₃ (O₂)</textPath>
  </text>

  <!-- Causal Spacetime Diamonds O2 & O1 -->
  <polygon points="370,222 534,402 370,582 206,402" fill="#08182E" stroke="#F0F6FA" stroke-width="2.2"/>
  <polygon points="370,268 484,402 370,536 256,402" fill="url(#f51-hatch)" stroke="#87B9B2" stroke-width="1.6"/>
  <circle cx="370" cy="402" r="70" fill="#08182E" stroke="#48827E" stroke-width="1.4"/>
  <line x1="196" y1="402" x2="544" y2="402" stroke="#51677B" stroke-width="1" stroke-dasharray="4 4"/>
  <line x1="370" y1="208" x2="370" y2="596" stroke="#51677B" stroke-width="1"/>
  <text x="370" y="394" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#F0F6FA">O₁ (FRIEND)</text>
  <text x="370" y="422" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#87B9B2">Cl(O₁) ⊂ O₂ · Buffer B_o</text>

  <!-- Zurek Environmental Observer Eye Reticles with Wave Beams -->
  <line x1="126" y1="248" x2="278" y2="338" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>
  <path d="M 70 234 Q 100 212 130 234 Q 100 256 70 234 Z" fill="#0B203B" stroke="#F0F6FA" stroke-width="1.8"/>
  <circle cx="100" cy="234" r="6" fill="#87B9B2"/>
  <text x="100" y="206" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#F0F6FA">O_W (E₁)</text>

  <line x1="614" y1="248" x2="462" y2="338" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>
  <path d="M 610 234 Q 640 212 670 234 Q 640 256 610 234 Z" fill="#0B203B" stroke="#F0F6FA" stroke-width="1.8"/>
  <circle cx="640" cy="234" r="6" fill="#87B9B2"/>
  <text x="640" y="206" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#F0F6FA">O_C (E₂)</text>

  <line x1="614" y1="560" x2="462" y2="466" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>
  <path d="M 610 576 Q 640 554 670 576 Q 640 598 610 576 Z" fill="#0B203B" stroke="#F0F6FA" stroke-width="1.8"/>
  <circle cx="640" cy="576" r="6" fill="#87B9B2"/>
  <text x="640" y="610" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#F0F6FA">O_D (E₃)</text>

  <!-- Lower Twin Engraved Instrumentation Plaques -->
  <rect x="54" y="688" width="306" height="270" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <text x="207" y="720" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">NO-GO THEOREM 5.1 CLAUSES</text>
  <line x1="78" y1="734" x2="336" y2="734" stroke="#35485B" stroke-width="1"/>
  <text x="207" y="766" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">(i) Statistical: F &gt; 1/2 ⇒ P(r=m) ≥ 2F−1</text>
  <text x="207" y="798" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">(ii) Deterministic: r = m Branch Record</text>
  <rect x="82" y="818" width="250" height="58" fill="#101D2D" stroke="#48827E" stroke-width="1.2"/>
  <text x="207" y="842" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">2-Qubit Bell Witness |Φ⁺⟩_SA:</text>
  <text x="207" y="864" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">F(r, m) = 1.00 under Cut Alignment</text>
  <text x="207" y="908" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Converse Guard: marginal r = m alone</text>
  <text x="207" y="932" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">does NOT imply superluminal signalling.</text>

  <rect x="380" y="688" width="306" height="270" fill="#0B203B" stroke="#48827E" stroke-width="1.7"/>
  <text x="533" y="720" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">RQM, QBISM &amp; FOH (§§21–27)</text>
  <line x1="404" y1="734" x2="662" y2="734" stroke="#35485B" stroke-width="1"/>
  <!-- Engraved 3D QBism SIC-POVM Tetrahedron -->
  <polygon points="533,748 476,826 590,826" fill="#101D2D" stroke="#87B9B2" stroke-width="1.6"/>
  <line x1="533" y1="748" x2="546" y2="800" stroke="#BFD0DA" stroke-width="1" stroke-dasharray="3 2"/>
  <line x1="476" y1="826" x2="546" y2="800" stroke="#BFD0DA" stroke-width="1" stroke-dasharray="3 2"/>
  <line x1="590" y1="826" x2="546" y2="800" stroke="#BFD0DA" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="533" y="814" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#F0F6FA">SIC-POVM</text>
  <text x="533" y="860" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">p(j) = Σ[(d+1)q(i) − 1/d] r(j|i)</text>
  <text x="533" y="898" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Adlam–Rovelli Links + FOH IGUS</text>
  <text x="533" y="926" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#BFD0DA">Negentropic Collar Sustains Memory</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 5.1 · NO-GO THEOREM 5.1, SPLIT PROPERTY &amp; RQM (§§21–27)</text>
</svg>`
  },
  {
    id: 'fig-6-1',
    figureNumber: 'Figure 6.1',
    anchorChapter: 6,
    title: 'Embodied Enaction, Markov Blanket (μ ⊥ η | B) & Autopoietic Re-Entry',
    caption:
      'Scientific–anatomical A4 diagram illustrating Maturana & Varela’s autopoiesis, Friston’s Markov blanket conditional independence, Spencer-Brown’s re-entry law f = ⟨f⟩, and Metzinger’s transparent Phenomenal Self-Model.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Autopoiesis Markov Blanket and Embodied Enaction Engraving">
  <defs>
    <radialGradient id="f61-bg" cx="50%" cy="43%" r="65%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f61-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.44"/>
    </pattern>
    <pattern id="f61-membrane" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="5" cy="5" r="2.2" fill="none" stroke="#48827E" stroke-width="0.9" opacity="0.5"/>
    </pattern>
    <path id="f61-ring-top" d="M 118 456 A 252 252 0 0 1 622 456"/>
    <path id="f61-ring-bot" d="M 622 456 A 252 252 0 0 1 118 456"/>
    <path id="f61-spiral" d="M 370 456 C 414 456, 434 414, 404 382 C 364 340, 294 366, 290 430 C 284 514, 384 558, 456 504"/>
  </defs>

  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f61-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 6 · AUTOPOIESIS, ENACTION &amp; SELF-MODELING (§§28–33)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">MARKOV BLANKET &amp; EMBODIED CLOSURE</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Engraved Anatomical Brain Cortex Crown -->
  <path d="M 286 218 C 284 166, 344 146, 396 154 C 446 162, 468 202, 456 236 C 446 258, 412 260, 398 248 C 374 260, 304 254, 286 218 Z" fill="#14335A" stroke="#F0F6FA" stroke-width="2"/>
  <path d="M 310 202 Q 338 176 370 194 Q 402 174 434 202 M 316 222 Q 346 204 374 220 Q 402 204 426 224 M 370 158 L 370 248" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="370" y="274" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#BFD0DA">Internal State (μ) · Metzinger Transparent PSM</text>

  <!-- Double-Walled Phospholipid Markov Blanket & Cellular Membrane Rings -->
  <circle cx="370" cy="456" r="244" fill="url(#f61-membrane)" stroke="#87B9B2" stroke-width="2.4"/>
  <circle cx="370" cy="456" r="204" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.3" stroke-dasharray="6 5"/>
  <circle cx="370" cy="456" r="158" fill="#08182E" stroke="#F0F6FA" stroke-width="1.7"/>
  <circle cx="370" cy="456" r="144" fill="url(#f61-hatch)" opacity="0.45"/>

  <text x="370" y="236" font-family="Georgia,serif" font-size="14" font-weight="700" letter-spacing="1.8" fill="#F0F6FA">
    <textPath href="#f61-ring-top" startOffset="50%" text-anchor="middle">FRISTON MARKOV BLANKET B = {S, A} : μ ⊥ η | B</textPath>
  </text>
  <text x="370" y="676" font-family="Georgia,serif" font-size="14" font-weight="700" letter-spacing="1.8" fill="#87B9B2">
    <textPath href="#f61-ring-bot" startOffset="50%" text-anchor="middle">MATURANA–VARELA AUTOPOIESIS · LUHMANN SYSTEM CLOSURE</textPath>
  </text>

  <!-- Spencer-Brown Re-Entry Spiral & Embodied Vitruvian Human Figure -->
  <path d="M 370 456 C 414 456, 434 414, 404 382 C 364 340, 294 366, 290 430 C 284 514, 384 558, 456 504" fill="none" stroke="#87B9B2" stroke-width="2.2"/>
  <text x="370" y="374" font-family="ui-sans-serif,sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.5" fill="#E5EFF5">
    <textPath href="#f61-spiral" startOffset="52%" text-anchor="middle">SPENCER-BROWN RE-ENTRY f = ⟨f⟩</textPath>
  </text>

  <circle cx="370" cy="410" r="15" fill="#14335A" stroke="#F0F6FA" stroke-width="1.8"/>
  <path d="M 370 425 L 370 478 M 334 446 L 406 446 M 370 478 L 346 520 M 370 478 L 394 520" fill="none" stroke="#F0F6FA" stroke-width="2"/>
  <circle cx="370" cy="454" r="46" fill="none" stroke="#48827E" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Engraved Sensory & Active Blanket Nodes -->
  <circle cx="146" cy="456" r="46" fill="#16263A" stroke="#87B9B2" stroke-width="2.2"/>
  <path d="M 110 434 L 128 456 L 110 478" fill="none" stroke="#F0F6FA" stroke-width="1.5"/>
  <text x="150" y="450" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12.5" font-weight="700" fill="#F0F6FA">SENSORY</text>
  <text x="150" y="468" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">S (η→B)</text>

  <circle cx="594" cy="456" r="46" fill="#16263A" stroke="#87B9B2" stroke-width="2.2"/>
  <path d="M 630 434 L 612 456 L 630 478" fill="none" stroke="#F0F6FA" stroke-width="1.5"/>
  <text x="590" y="450" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12.5" font-weight="700" fill="#F0F6FA">ACTIVE</text>
  <text x="590" y="468" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">A (B→η)</text>

  <!-- Sensorimotor Feedback Arcs -->
  <path d="M 192 436 Q 280 398 352 436" fill="none" stroke="#BFD0DA" stroke-width="1.3" stroke-dasharray="4 3"/>
  <path d="M 388 476 Q 460 510 548 476" fill="none" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>

  <!-- Bottom Engraved Synthesis Plaques -->
  <rect x="54" y="732" width="632" height="226" fill="#0B203B" stroke="#48827E" stroke-width="1.7"/>
  <line x1="370" y1="732" x2="370" y2="958" stroke="#51677B" stroke-width="1.3"/>
  <text x="212" y="768" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">VON FOERSTER &amp; VARELA</text>
  <line x1="84" y1="782" x2="340" y2="782" stroke="#35485B" stroke-width="1"/>
  <text x="212" y="814" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#87B9B2">O(O(x)) = x* (Eigenbehavior)</text>
  <text x="212" y="848" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">Living organisms enact worlds via</text>
  <text x="212" y="874" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">closed metabolic–neural self-production.</text>
  <text x="212" y="924" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Autopoiesis Exemplifies A3 (A2 + A3)</text>

  <text x="528" y="768" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">ALVA NOË, METZINGER &amp; DENNETT</text>
  <line x1="400" y1="782" x2="656" y2="782" stroke="#35485B" stroke-width="1"/>
  <text x="528" y="814" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#87B9B2">Transparent PSM &amp; Real Patterns</text>
  <text x="528" y="848" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">Phenomenal transparency conceals</text>
  <text x="528" y="874" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">sub-personal representation cuts.</text>
  <text x="528" y="924" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Pre-Reflective A4a Anchors Experience</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 6.1 · ENACTIVE SENSORIMOTOR LOOP &amp; CLOSURE (§§28–33)</text>
</svg>`
  },
  {
    id: 'fig-7-1',
    figureNumber: 'Figure 7.1',
    anchorChapter: 7,
    title: 'Varying-Domain Modal S4 Kripke Frame, Stratification (A4 ⊢ A3) & Countermodels',
    caption:
      'Modal-logic diagram of Theorem 7.1: reflexivity and transitivity across epistemic horizon worlds (w₀ R w₁ R w₂), proving mutual independence of {A1, A2, A3} while grounding stratified dependence A4 → A3.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Modal S4 Varying-Domain Kripke Frame and Countermodels Engraving">
  <defs>
    <radialGradient id="f71-bg" cx="50%" cy="40%" r="65%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f71-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.45"/>
    </pattern>
    <pattern id="f71-cross" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M 0 8 L 8 0 M 0 0 L 8 8" stroke="#28676A" stroke-width="0.65" opacity="0.38"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f71-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 7 · MODAL S4 LOGIC &amp; SEPARATING COUNTERMODELS (§37)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">KRIPKE S4 WORLDS &amp; AXIOM STRATIFICATION</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <rect x="54" y="146" width="632" height="254" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <rect x="60" y="152" width="620" height="242" fill="url(#f71-hatch)" opacity="0.26"/>
  <text x="370" y="178" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">I. VARYING-DOMAIN MODAL S4 ACCESSIBILITY GRAPH ⟨W, R, D(w)⟩</text>
  <circle cx="164" cy="276" r="56" fill="#101D2D" stroke="#F0F6FA" stroke-width="2"/>
  <circle cx="164" cy="276" r="46" fill="url(#f71-cross)" stroke="#51677B" stroke-width="1"/>
  <path d="M 142 222 C 132 192, 196 192, 186 222" fill="none" stroke="#87B9B2" stroke-width="1.4"/>
  <polygon points="186,224 180,214 191,216" fill="#87B9B2"/>
  <text x="164" y="270" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#F0F6FA">w₀</text>
  <text x="164" y="294" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">D(w₀)={o}</text>
  <circle cx="370" cy="276" r="58" fill="#16263A" stroke="#87B9B2" stroke-width="2.2"/>
  <circle cx="370" cy="276" r="48" fill="none" stroke="#48827E" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M 348 220 C 338 190, 402 190, 392 220" fill="none" stroke="#F0F6FA" stroke-width="1.4"/>
  <polygon points="392,222 386,212 397,214" fill="#F0F6FA"/>
  <text x="370" y="270" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#F0F6FA">w₁</text>
  <text x="370" y="294" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#E5EFF5">D(w₁)={o,o′}</text>
  <circle cx="576" cy="276" r="56" fill="#101D2D" stroke="#8B9FAF" stroke-width="2"/>
  <circle cx="576" cy="276" r="46" fill="url(#f71-cross)" stroke="#51677B" stroke-width="1"/>
  <path d="M 554 222 C 544 192, 608 192, 598 222" fill="none" stroke="#87B9B2" stroke-width="1.4"/>
  <polygon points="598,224 592,214 603,216" fill="#87B9B2"/>
  <text x="576" y="270" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#F0F6FA">w₂</text>
  <text x="576" y="294" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#BFD0DA">D(w₂)={o′}</text>
  <line x1="224" y1="276" x2="304" y2="276" stroke="#F0F6FA" stroke-width="2"/>
  <polygon points="310,276 298,270 298,282" fill="#F0F6FA"/>
  <text x="267" y="264" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">R</text>
  <line x1="432" y1="276" x2="512" y2="276" stroke="#F0F6FA" stroke-width="2"/>
  <polygon points="518,276 506,270 506,282" fill="#F0F6FA"/>
  <text x="475" y="264" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">R</text>
  <path d="M 186 332 Q 370 384 554 332" fill="none" stroke="#48827E" stroke-width="1.5" stroke-dasharray="5 4"/>
  <polygon points="558,330 546,327 550,338" fill="#48827E"/>
  <text x="370" y="382" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Transitive Accessibility (S4 Axiom 4: □φ → □□φ)</text>

  <rect x="54" y="418" width="148" height="236" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <text x="128" y="446" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15.5" font-weight="700" fill="#F0F6FA">M_~A1</text>
  <line x1="72" y1="456" x2="184" y2="456" stroke="#35485B" stroke-width="1"/>
  <circle cx="128" cy="522" r="32" fill="#08182E" stroke="#87B9B2" stroke-width="1.5"/>
  <path d="M 104 476 Q 128 462 152 476 Q 128 490 104 476 Z" fill="#14335A" stroke="#F0F6FA" stroke-width="1.5"/>
  <circle cx="128" cy="476" r="4" fill="#87B9B2"/>
  <line x1="128" y1="484" x2="106" y2="522" stroke="#BFD0DA" stroke-width="1" stroke-dasharray="2 2"/>
  <line x1="128" y1="484" x2="150" y2="522" stroke="#BFD0DA" stroke-width="1" stroke-dasharray="2 2"/>
  <text x="128" y="578" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">External Bird’s-Eye</text>
  <text x="128" y="596" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Non-Situated Pole</text>
  <text x="128" y="632" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">A1:F  A2,3,4:T</text>

  <rect x="215" y="418" width="148" height="236" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <text x="289" y="446" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15.5" font-weight="700" fill="#F0F6FA">M_~A2</text>
  <line x1="233" y1="456" x2="345" y2="456" stroke="#35485B" stroke-width="1"/>
  <circle cx="289" cy="516" r="34" fill="none" stroke="#E5EFF5" stroke-width="1.1" stroke-dasharray="3 3"/>
  <circle cx="289" cy="516" r="14" fill="#87B9B2" stroke="#F0F6FA" stroke-width="1.5"/>
  <path d="M 289 482 L 289 500 M 289 532 L 289 550 M 255 516 L 273 516 M 305 516 L 323 516" stroke="#F0F6FA" stroke-width="1.4"/>
  <text x="289" y="578" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Solipsistic Hub o*</text>
  <text x="289" y="596" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Zero Frame Parity</text>
  <text x="289" y="632" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">A2:F  A1,3,4:T</text>

  <rect x="377" y="418" width="148" height="236" fill="#0B203B" stroke="#48827E" stroke-width="2"/>
  <text x="451" y="446" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15.5" font-weight="700" fill="#F0F6FA">M_~A3</text>
  <line x1="395" y1="456" x2="507" y2="456" stroke="#35485B" stroke-width="1"/>
  <path d="M 402 504 Q 426 482 451 504 T 500 504 M 402 522 Q 426 500 451 522 T 500 522 M 402 540 Q 426 518 451 540 T 500 540" fill="none" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="451" y="578" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Cut-Free Flat</text>
  <text x="451" y="596" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Type III₁ Field</text>
  <text x="451" y="632" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#E5EFF5">A3:F  A4:F (Thm)</text>

  <rect x="538" y="418" width="148" height="236" fill="#0B203B" stroke="#48827E" stroke-width="2"/>
  <text x="612" y="446" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15.5" font-weight="700" fill="#F0F6FA">M_~A4</text>
  <line x1="556" y1="456" x2="668" y2="456" stroke="#35485B" stroke-width="1"/>
  <line x1="564" y1="516" x2="660" y2="516" stroke="#35485B" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="612" y1="474" x2="612" y2="554" stroke="#87B9B2" stroke-width="3.6"/>
  <circle cx="612" cy="516" r="8" fill="#F0F6FA"/>
  <text x="612" y="578" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Frozen Zero Slice</text>
  <text x="612" y="596" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">[t, t] Collapse</text>
  <text x="612" y="632" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">A4:F  A1,2,3:T</text>

  <rect x="54" y="674" width="632" height="284" fill="#0B203B" stroke="#48827E" stroke-width="1.8"/>
  <text x="370" y="708" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">II. THEOREM 7.1 · STRATIFIED NECESSITY &amp; ENTAILED CUT (A4 ⊢ A3)</text>
  <line x1="88" y1="724" x2="652" y2="724" stroke="#51677B" stroke-width="1"/>
  <text x="90" y="762" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" fill="#F0F6FA">1. Assume A4 (Asymmetric Self-Relation S_o ≥ 0 &amp; |I_now| &gt; 0).</text>
  <text x="90" y="800" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">2. Retention–Impression–Protention requires irreversible register Σ_o.</text>
  <text x="90" y="838" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">3. Cut-free continuum field (M_~A3) loses Doplicher–Longo split factor N.</text>
  <text x="90" y="876" text-anchor="start" font-family="ui-monospace,monospace" font-size="12.5" fill="#F0F6FA">4. Contradiction: □(TemporalObs(o) → Asym(S_o)) entails ∃Sep(B_o, Inside_o, Ext_o).</text>
  <text x="370" y="928" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#87B9B2">∴ {A1, A2, A3} Independent · A4 Strictly Entails A3 Across Finite Observers</text>
  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 7.1 · MODAL S4 INDEPENDENCE MATRIX &amp; COUNTERMODELS (§37)</text>
</svg>`
  },
  {
    id: 'fig-7-2',
    figureNumber: 'Figure 7.2',
    anchorChapter: 7,
    title: 'Psychophysical Lived Time: Human EEG Horizon, Allen Intervals & Point Freeze',
    caption:
      'Scientific worked example (§37 & §40) illustrating human temporal binding over Allen interval relations Overlaps(I_ret, I_now) and Meets(I_now, I_prot) synchronized to 100–3000 ms theta–gamma brainwaves versus M_~A4 collapse.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Human Lived Time EEG and Allen Interval Algebra Engraving">
  <defs>
    <radialGradient id="f72-bg" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f72-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.45"/>
    </pattern>
    <pattern id="f72-band" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#48827E" stroke-width="0.9" opacity="0.38"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f72-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 7 · EMPIRICAL TEMPORAL THICKNESS (§37 &amp; §40)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">PSYCHOPHYSICAL TIME &amp; ALLEN INTERVALS</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <rect x="54" y="144" width="632" height="224" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.6"/>
  <rect x="60" y="150" width="620" height="212" fill="url(#f72-hatch)" opacity="0.24"/>
  <rect x="72" y="170" width="214" height="148" fill="#08182E" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="179" y="196" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" font-weight="700" fill="#F0F6FA">EEG THETA–GAMMA TRACE</text>
  <line x1="84" y1="246" x2="274" y2="246" stroke="#253444" stroke-width="1"/>
  <path d="M 86 246 L 102 222 L 118 268 L 134 210 L 150 278 L 166 226 L 182 260 L 198 228 L 214 262 L 230 236 L 246 254 L 270 244" fill="none" stroke="#87B9B2" stroke-width="1.9"/>
  <text x="179" y="302" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Integration Cycle Δt ≈ 970 ms</text>

  <path d="M 354 176 C 406 176, 444 206, 444 252 L 460 274 L 444 286 L 440 310 C 428 326, 404 334, 380 334 L 356 356 L 356 318 C 324 304, 314 274, 316 238 C 318 198, 334 176, 354 176 Z" fill="#14335A" stroke="#F0F6FA" stroke-width="2.1"/>
  <path d="M 318 232 Q 378 158 438 218" fill="none" stroke="#87B9B2" stroke-width="2.4"/>
  <path d="M 286 220 C 304 200, 326 196, 344 198" fill="none" stroke="#87B9B2" stroke-width="1.2" stroke-dasharray="3 2"/>
  <circle cx="348" cy="198" r="5" fill="#F0F6FA" stroke="#08182E" stroke-width="1"/>
  <circle cx="382" cy="184" r="5" fill="#87B9B2" stroke="#08182E" stroke-width="1"/>
  <circle cx="412" cy="196" r="5" fill="#F0F6FA" stroke="#08182E" stroke-width="1"/>
  <ellipse cx="420" cy="242" rx="10" ry="5" fill="#08182E" stroke="#F0F6FA" stroke-width="1.4"/>
  <circle cx="423" cy="242" r="3" fill="#87B9B2"/>

  <circle cx="574" cy="242" r="44" fill="#08182E" stroke="#51677B" stroke-width="1.3"/>
  <circle cx="574" cy="242" r="22" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <line x1="574" y1="192" x2="574" y2="292" stroke="#8B9FAF" stroke-width="1.2"/>
  <line x1="524" y1="242" x2="624" y2="242" stroke="#8B9FAF" stroke-width="1.2"/>
  <line x1="436" y1="242" x2="546" y2="242" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="574" y="316" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">TOJ / Flash-Beep Crucible</text>
  <text x="574" y="334" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" fill="#87B9B2">TBW: 100–3000 ms</text>

  <rect x="54" y="388" width="632" height="296" fill="#0B203B" stroke="#48827E" stroke-width="1.8"/>
  <text x="370" y="422" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">ALLEN INTERVAL CHRONOGRAPH OF THE LIVING PRESENT (§37)</text>
  <rect x="246" y="446" width="126" height="176" fill="url(#f72-band)" stroke="none"/>
  <rect x="96" y="454" width="276" height="46" fill="#16263A" stroke="#8B9FAF" stroke-width="2"/>
  <text x="234" y="482" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13.5" font-weight="700" fill="#E5EFF5">I_RET (0 – 440 ms Retention)</text>
  <rect x="246" y="516" width="250" height="46" fill="#12373A" stroke="#87B9B2" stroke-width="2.5"/>
  <text x="371" y="544" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13.5" font-weight="700" fill="#F0F6FA">I_NOW (120 – 440 ms)</text>
  <rect x="496" y="578" width="152" height="46" fill="#16263A" stroke="#48827E" stroke-width="2"/>
  <text x="572" y="606" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13.5" font-weight="700" fill="#87B9B2">I_PROT (→ 970 ms)</text>
  <line x1="246" y1="444" x2="246" y2="634" stroke="#8B9FAF" stroke-width="1.3" stroke-dasharray="5 4"/>
  <line x1="372" y1="444" x2="372" y2="572" stroke="#8B9FAF" stroke-width="1.3" stroke-dasharray="5 4"/>
  <line x1="496" y1="506" x2="496" y2="634" stroke="#87B9B2" stroke-width="1.8"/>
  <text x="310" y="604" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#87B9B2">Overlaps(I_ret, I_now) &gt; 0</text>
  <text x="370" y="660" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#E5EFF5">Coherent Synthesis Across ~100–3000 ms Varela–Pöppel Window</text>

  <rect x="54" y="704" width="632" height="254" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.6" stroke-dasharray="6 4"/>
  <text x="370" y="742" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">DEGENERATE INSTANT COLLAPSE: |I_NOW| → 0 (MODEL M_~A4)</text>
  <line x1="108" y1="824" x2="632" y2="824" stroke="#51677B" stroke-width="1.3"/>
  <line x1="370" y1="772" x2="370" y2="876" stroke="#87B9B2" stroke-width="4"/>
  <circle cx="370" cy="824" r="11" fill="#F0F6FA" stroke="#08182E" stroke-width="2"/>
  <text x="230" y="810" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#6A8195">∅ Past Trace</text>
  <text x="510" y="810" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#6A8195">∅ Open Future</text>
  <text x="370" y="906" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" fill="#BFD0DA">Instantaneous Slice [t, t] · Zero Overlap · Zero Auditory/Motion Binding</text>
  <text x="370" y="936" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#E5EFF5">Falsifier (§40): Sub-threshold τ_min ≤ 20 ms empirical integration disproves A4.</text>
  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 7.2 · WORKED EXAMPLE 7.1 &amp; PSYCHOPHYSICAL CRUCIBLE (§37 &amp; §40)</text>
</svg>`
  },
  {
    id: 'fig-8-1',
    figureNumber: 'Figure 8.1',
    anchorChapter: 8,
    title: 'Structural Identity Functors (Phen, Quant, Sys → ObsCat / Σ_Obs) & Empirical Crucibles',
    caption:
      'Category-theoretic schematic uniting Husserlian phenomenology, Rovelli’s RQM, Varela’s autopoiesis, and Śāntarakṣita’s svasamvedana via faithful functors onto ObsCat (Σ_Obs) alongside four decoupled laboratory tests (§§38–40).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Structural Identity Category Functors and Four Falsification Crucibles">
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.3"/>

  <text x="370" y="72" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" letter-spacing="3" fill="#87B9B2">CHAPTER 8 · STRUCTURAL IDENTITY &amp; FALSIFICATION (§§38–40)</text>
  <text x="370" y="112" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">CATEGORY FUNCTORS &amp; EMPIRICAL CRUCIBLES</text>
  <line x1="115" y1="134" x2="625" y2="134" stroke="#48827E" stroke-width="1.4"/>

  <circle cx="370" cy="248" r="82" fill="#0B203B" stroke="#87B9B2" stroke-width="2.4"/>
  <circle cx="370" cy="248" r="60" fill="none" stroke="#8B9FAF" stroke-width="1.1" stroke-dasharray="5 4"/>
  <ellipse cx="370" cy="224" rx="28" ry="12" fill="none" stroke="#E5EFF5" stroke-width="1.6"/>
  <circle cx="370" cy="224" r="5" fill="#87B9B2"/>
  <text x="370" y="264" text-anchor="middle" font-family="Georgia,serif" font-size="23" font-weight="700" fill="#F0F6FA">ObsCat (Σ_Obs)</text>
  <text x="370" y="292" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">SVASAMVEDANA INVARIANT</text>

  <line x1="166" y1="454" x2="314" y2="314" stroke="#87B9B2" stroke-width="2.2"/>
  <polygon points="318,310 306,315 314,324" fill="#87B9B2"/>
  <line x1="370" y1="454" x2="370" y2="338" stroke="#E5EFF5" stroke-width="2.2"/>
  <polygon points="370,332 364,344 376,344" fill="#E5EFF5"/>
  <line x1="574" y1="454" x2="426" y2="314" stroke="#87B9B2" stroke-width="2.2"/>
  <polygon points="422,310 426,324 434,315" fill="#87B9B2"/>

  <text x="208" y="378" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#87B9B2">F_Phen</text>
  <text x="394" y="396" text-anchor="start" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#E5EFF5">F_RQM</text>
  <text x="532" y="378" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#87B9B2">F_Bio</text>

  <line x1="258" y1="518" x2="282" y2="518" stroke="#8B9FAF" stroke-width="1.8"/>
  <line x1="458" y1="518" x2="482" y2="518" stroke="#8B9FAF" stroke-width="1.8"/>
  <text x="270" y="506" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#E5EFF5">η</text>
  <text x="470" y="506" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-style="italic" fill="#E5EFF5">μ</text>

  <rect x="74" y="458" width="184" height="122" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.8"/>
  <text x="166" y="490" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">PHEN (HUSSERL)</text>
  <text x="166" y="518" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Horizon · Living Now</text>
  <text x="166" y="544" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">§§2–15a · A1,A2,A4</text>

  <rect x="282" y="458" width="176" height="122" fill="#0B203B" stroke="#48827E" stroke-width="1.8"/>
  <text x="370" y="490" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">QUANT (ROVELLI)</text>
  <text x="370" y="518" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Type I Collar · RQM</text>
  <text x="370" y="544" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">§§16–27 · A1–A4</text>

  <rect x="482" y="458" width="184" height="122" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.8"/>
  <text x="574" y="490" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">SYS (VARELA)</text>
  <text x="574" y="518" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Markov Blanket · Loop</text>
  <text x="574" y="544" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">§§28–33 · A1–A4</text>

  <rect x="74" y="618" width="286" height="154" fill="#0B203B" stroke="#48827E" stroke-width="1.6"/>
  <text x="217" y="652" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">CRUCIBLE 1 · A1 IMMANENCE</text>
  <text x="217" y="684" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">LF (LF-HV Scope) &amp; Peres–Mermin χ_PM</text>
  <text x="217" y="714" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">η &gt; 2/3, V &gt; 0.85 · χ_PM &gt; 4</text>
  <text x="217" y="746" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Refutes Global Non-Contextual HV</text>

  <rect x="380" y="618" width="286" height="154" fill="#0B203B" stroke="#48827E" stroke-width="1.6"/>
  <text x="523" y="652" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">CRUCIBLE 2 · A2 PARITY</text>
  <text x="523" y="684" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Cross-Perspective Overlap(o₁, o₂)</text>
  <text x="523" y="714" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">ΔP_TV = ½‖P_o₁ − P_cov,o₂‖₁ ≤ 0.02</text>
  <text x="523" y="746" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Refutes Privileged Frame Hierarchy o*</text>

  <rect x="74" y="794" width="286" height="154" fill="#0B203B" stroke="#48827E" stroke-width="1.6"/>
  <text x="217" y="828" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">CRUCIBLE 3 · A3 (+ §27 FOH)</text>
  <text x="217" y="860" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Collar Decay vs. §27 FOH Auxiliary</text>
  <text x="217" y="890" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">I(μ : η | B_o) &lt; ε  (+ τ_coh ≥ 10²)</text>
  <text x="217" y="922" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Isolates Topological Cut from Heat Loop</text>

  <rect x="380" y="794" width="286" height="154" fill="#0B203B" stroke="#48827E" stroke-width="1.6"/>
  <text x="523" y="828" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">CRUCIBLE 4 · A4 &amp; CLOCKS</text>
  <text x="523" y="860" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Optical Lattice (10⁻¹⁸) + PTA Residuals</text>
  <text x="523" y="890" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Varela 100–3000 ms + Clock Null</text>
  <text x="523" y="922" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Defeats Duhem–Quine Holistic Evasion</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="2" fill="#8B9FAF">FIG. 8.1 · STRUCTURAL IDENTITY FUNCTORS &amp; TESTBENCH (§§38–40)</text>
</svg>`
  },
  {
    id: 'fig-9-1',
    figureNumber: 'Figure 9.1',
    anchorChapter: 9,
    title: 'Comprehensive Synthesis Ledger: Resolving the Five Disciplinary Questions of §§0.1–1',
    caption:
      'Closing A4 architecture diagram mapping how Axioms A1–A4 and the Structural Identity Thesis systematically resolve all five foundational problems posed in the Abstract and Chapter 1 across Epistemology, Mind, Physics, Biology/AI, and Ethics.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comprehensive Synthesis Ledger Engraving Closing All Opening Questions">
  <defs>
    <radialGradient id="f91-bg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="68%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f91-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.85" opacity="0.45"/>
    </pattern>
    <pattern id="f91-cross" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#48827E" stroke-width="0.8" opacity="0.34"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f91-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 9 · COMPREHENSIVE PHILOSOPHICAL VERDICT (§§41–43)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="25" font-weight="700" letter-spacing="1.2" fill="#F0F6FA">ANSWERING THE OPENING FRACTURE</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Central Horizon Seal & Pantheon Astrolabe Medallion -->
  <rect x="54" y="142" width="632" height="168" fill="#0B203B" stroke="#87B9B2" stroke-width="1.8"/>
  <rect x="60" y="148" width="620" height="156" fill="url(#f91-hatch)" opacity="0.22"/>
  <circle cx="144" cy="226" r="64" fill="#08182E" stroke="#51677B" stroke-width="1.4"/>
  <circle cx="144" cy="226" r="52" fill="none" stroke="#87B9B2" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="144" cy="226" r="38" fill="#14335A" stroke="#E5EFF5" stroke-width="1.6"/>
  <line x1="144" y1="158" x2="144" y2="294" stroke="#48827E" stroke-width="1"/>
  <line x1="76" y1="226" x2="212" y2="226" stroke="#48827E" stroke-width="1"/>
  <!-- Sculpted Eye Inside Astrolabe Horizon -->
  <path d="M 110 226 Q 144 200 178 226 Q 144 252 110 226 Z" fill="#08182E" stroke="#F0F6FA" stroke-width="1.8"/>
  <circle cx="144" cy="226" r="11" fill="#12373A" stroke="#87B9B2" stroke-width="1.6"/>
  <circle cx="144" cy="226" r="4" fill="#F0F6FA"/>
  <circle cx="144" cy="174" r="4" fill="#87B9B2"/>
  <circle cx="196" cy="226" r="4" fill="#87B9B2"/>
  <circle cx="144" cy="278" r="4" fill="#87B9B2"/>
  <circle cx="92" cy="226" r="4" fill="#87B9B2"/>

  <text x="444" y="176" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">“WHERE OR WHO IS THE OBSERVER?”</text>
  <line x1="236" y1="190" x2="656" y2="190" stroke="#42576B" stroke-width="1"/>
  <text x="444" y="216" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13.5" fill="#E5EFF5">Neither a marble trapped inside nature nor an external deity outside it:</text>
  <rect x="234" y="230" width="424" height="34" fill="#08182E" stroke="#48827E" stroke-width="1.4"/>
  <text x="446" y="252" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">Obs(o) ≡ Horizon H_o (A1) + Equiv_inv (A2) + Cut B_o (A3) + Thick Now I_now (A4)</text>
  <text x="446" y="288" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Structural Identity Thesis across 5 Disciplines · 32 Historical Observer Frameworks</text>

  <!-- Spine Connecting Medallion to 5 Frieze Plaques -->
  <line x1="144" y1="310" x2="144" y2="884" stroke="#48827E" stroke-width="1.6" stroke-dasharray="4 3"/>

  <!-- 1. Epistemology & Science -->
  <rect x="54" y="328" width="632" height="114" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.5"/>
  <rect x="60" y="334" width="124" height="102" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="64" y="338" width="116" height="94" fill="url(#f91-cross)" opacity="0.28"/>
  <!-- Balance Scale Engraving -->
  <line x1="122" y1="354" x2="122" y2="414" stroke="#F0F6FA" stroke-width="1.8"/>
  <line x1="94" y1="414" x2="150" y2="414" stroke="#87B9B2" stroke-width="2"/>
  <line x1="88" y1="366" x2="156" y2="366" stroke="#F0F6FA" stroke-width="1.8"/>
  <path d="M 88 366 L 78 394 Q 88 402 98 394 Z" fill="#16263A" stroke="#87B9B2" stroke-width="1.4"/>
  <path d="M 156 366 L 146 394 Q 156 402 166 394 Z" fill="#16263A" stroke="#87B9B2" stroke-width="1.4"/>
  <circle cx="122" cy="366" r="5" fill="#87B9B2"/>

  <text x="200" y="358" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#87B9B2">1. EPISTEMOLOGY &amp; SCIENCE (§1 ↔ §41)</text>
  <text x="200" y="386" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">Replaces God’s-eye realism and relativism with covariant equivalence Equiv_inv</text>
  <text x="200" y="416" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Resolution: Friedman Relativized A Priori + 4 Decoupled Crucibles (§40)</text>

  <!-- 2. Phenomenology & Mind -->
  <rect x="54" y="456" width="632" height="114" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.5"/>
  <rect x="60" y="462" width="124" height="102" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="64" y="466" width="116" height="94" fill="url(#f91-hatch)" opacity="0.28"/>
  <!-- Sculpted Profile & Temporal Arcs -->
  <path d="M 116 480 C 138 480, 152 494, 152 512 L 160 524 L 152 530 L 148 542 C 142 548, 130 552, 120 552 L 112 560 L 112 544 C 100 536, 96 520, 98 504 C 100 488, 108 480, 116 480 Z" fill="#14335A" stroke="#F0F6FA" stroke-width="1.7"/>
  <path d="M 86 508 Q 122 468 158 500" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <circle cx="140" cy="508" r="3" fill="#87B9B2"/>

  <text x="200" y="486" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#87B9B2">2. PHENOMENOLOGY &amp; MIND (§§2–15a ↔ §42)</text>
  <text x="200" y="514" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">Grounds de se mineness (Meinhaftigkeit) &amp; Allen thickness without Cartesian ego</text>
  <text x="200" y="544" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Resolution: Henry A4a + Husserl Bernau Flow + Transparent PSM (§32)</text>

  <!-- 3. Quantum Foundations & Time -->
  <rect x="54" y="584" width="632" height="114" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.5"/>
  <rect x="60" y="590" width="124" height="102" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="64" y="594" width="116" height="94" fill="url(#f91-cross)" opacity="0.28"/>
  <!-- Causal Light Cone & Split Collar Engraving -->
  <polygon points="122,641 90,602 154,602" fill="#16263A" stroke="#8B9FAF" stroke-width="1.3"/>
  <polygon points="122,641 90,680 154,680" fill="#12373A" stroke="#87B9B2" stroke-width="1.4"/>
  <circle cx="122" cy="641" r="14" fill="none" stroke="#F0F6FA" stroke-width="1.6" stroke-dasharray="3 2"/>
  <circle cx="122" cy="641" r="4" fill="#F0F6FA"/>

  <text x="200" y="614" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#87B9B2">3. QUANTUM FOUNDATIONS &amp; TIME (§§16–27 ↔ §43)</text>
  <text x="200" y="642" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">Unifies Bohr, von Neumann cuts, RQM links &amp; No-Go 5.1 fidelity without mysticism</text>
  <text x="200" y="672" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Resolution: Doplicher–Longo Collar N + Frame-Indexed Fact(x | o)</text>

  <!-- 4. Systems Biology & AI -->
  <rect x="54" y="712" width="632" height="114" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.5"/>
  <rect x="60" y="718" width="124" height="102" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="64" y="722" width="116" height="94" fill="url(#f91-hatch)" opacity="0.28"/>
  <!-- Autopoietic Lipid Vesicle vs Lattice Engraving -->
  <path d="M 96 744 C 118 730, 148 736, 156 762 C 162 786, 144 806, 118 806 C 92 806, 80 784, 86 760 C 88 752, 92 746, 96 744 Z" fill="#12373A" stroke="#F0F6FA" stroke-width="1.8"/>
  <circle cx="122" cy="770" r="18" fill="none" stroke="#87B9B2" stroke-width="1.4" stroke-dasharray="4 2"/>
  <path d="M 110 764 A 14 14 0 0 1 134 764 M 134 776 A 14 14 0 0 1 110 776" fill="none" stroke="#F0F6FA" stroke-width="1.5"/>

  <text x="200" y="742" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#87B9B2">4. SYSTEMS BIOLOGY &amp; AI (§§27–33 ↔ §43)</text>
  <text x="200" y="770" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">Separates autonomous dissipative First Observers from passive linear transducers</text>
  <text x="200" y="800" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Resolution: Autopoietic Boundary B_o + Irreversible Negentropy Cycle S_o ≥ 0</text>

  <!-- 5. Ethics & Standpoint Boundaries -->
  <rect x="54" y="840" width="632" height="122" fill="#0B203B" stroke="#48827E" stroke-width="1.7"/>
  <rect x="60" y="846" width="124" height="110" fill="#08182E" stroke="#48827E" stroke-width="1.3"/>
  <rect x="64" y="850" width="116" height="102" fill="url(#f91-cross)" opacity="0.28"/>
  <!-- Twin Observer Silhouettes Facing Alterity Gap -->
  <path d="M 80 936 C 80 912, 94 904, 102 902 C 98 892, 98 878, 106 874 C 114 870, 120 880, 118 894 L 114 906 C 118 914, 118 928, 118 936 Z" fill="#16263A" stroke="#E5EFF5" stroke-width="1.5"/>
  <path d="M 164 936 C 164 912, 150 904, 142 902 C 146 892, 146 878, 138 874 C 130 870, 124 880, 126 894 L 130 906 C 126 914, 126 928, 126 936 Z" fill="#12373A" stroke="#87B9B2" stroke-width="1.5"/>
  <line x1="122" y1="864" x2="122" y2="942" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="3 3"/>

  <text x="200" y="872" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#87B9B2">5. ETHICS &amp; STANDPOINT BOUNDARIES (§§9, 15 ↔ §43)</text>
  <text x="200" y="900" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">Honors Levinasian ethical overflow (¬A2 ∧ ¬A3) &amp; Marion saturation (¬A3) as limits</text>
  <text x="200" y="932" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#BFD0DA">Resolution: Egalitarian Parity + Unmarked Alterity Convergence (Nāgārjuna &amp; Haraway)</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 9.1 · COMPREHENSIVE FIVE-DISCIPLINE CONCLUSION (§§41–43)</text>
</svg>`
  },
  {
    id: 'fig-3-2',
    figureNumber: 'Figure 3.2',
    anchorChapter: 3,
    title: 'The Six Post-Structuralist Rupture-Types Mapped to Axiom Stress Vectors',
    caption:
      'Comparative formal chart distinguishing six post-structuralist ruptures of presence—Deferral (Derrida), Dispersion (Foucault), Splitting (Lacan), Fracturing (Deleuze), Plurality (Nancy), and Saturation (Marion)—mapped explicitly to Axioms A1–A4 and scope boundaries (§§10–15a).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Six Post-Structuralist Rupture-Types Engraving">
  <defs>
    <radialGradient id="f32-bg" cx="50%" cy="40%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="72%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f32-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.85" opacity="0.44"/>
    </pattern>
    <pattern id="f32-cross" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#48827E" stroke-width="0.85" opacity="0.34"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f32-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 3 · TAXONOMY OF POST-STRUCTURALIST RUPTURES</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1" fill="#F0F6FA">SIX RUPTURES OF PRESENCE &amp; AXIOM STRESS</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- 1. Derrida: Arche-Trace Wave & Autoimmune Gap -->
  <rect x="54" y="148" width="304" height="232" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="64" y="156" width="284" height="122" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="68" y="160" width="276" height="114" fill="url(#f32-hatch)" opacity="0.28"/>
  <text x="206" y="182" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">1. DEFERRAL · DERRIDA (§10)</text>
  <path d="M 88 234 Q 116 200 144 234 T 200 234 T 256 234 T 314 234" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <path d="M 88 234 Q 116 268 144 234 T 200 234 T 256 234 T 314 234" fill="none" stroke="#51677B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <circle cx="144" cy="234" r="10" fill="#14335A" stroke="#E5EFF5" stroke-width="1.6"/>
  <circle cx="206" cy="234" r="12" fill="#12373A" stroke="#87B9B2" stroke-width="1.8" stroke-dasharray="4 2"/>
  <circle cx="268" cy="234" r="10" fill="#14335A" stroke="#E5EFF5" stroke-width="1.6"/>
  <text x="206" y="302" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Arche-Trace: t₁ &lt; t &lt; t₂</text>
  <text x="206" y="330" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Refutes punctual now [t, t] (A4b)</text>
  <text x="206" y="358" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Autoimmunity keeps A3 cut open</text>

  <!-- 2. Foucault: Panopticon Radial Dispositif -->
  <rect x="382" y="148" width="304" height="232" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="392" y="156" width="284" height="122" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="396" y="160" width="276" height="114" fill="url(#f32-cross)" opacity="0.28"/>
  <text x="534" y="182" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">2. DISPERSION · FOUCAULT (§11)</text>
  <circle cx="534" cy="232" r="38" fill="none" stroke="#8B9FAF" stroke-width="1.3" stroke-dasharray="5 3"/>
  <polygon points="534,194 568,214 568,250 534,270 500,250 500,214" fill="#16263A" stroke="#87B9B2" stroke-width="1.5"/>
  <line x1="534" y1="232" x2="490" y2="202" stroke="#E5EFF5" stroke-width="1.1"/>
  <line x1="534" y1="232" x2="578" y2="202" stroke="#E5EFF5" stroke-width="1.1"/>
  <line x1="534" y1="232" x2="490" y2="262" stroke="#E5EFF5" stroke-width="1.1"/>
  <line x1="534" y1="232" x2="578" y2="262" stroke="#E5EFF5" stroke-width="1.1"/>
  <circle cx="534" cy="232" r="9" fill="#08182E" stroke="#F0F6FA" stroke-width="1.6"/>
  <circle cx="534" cy="232" r="3" fill="#87B9B2"/>
  <text x="534" y="302" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">External Dispositif &amp; Episteme</text>
  <text x="534" y="330" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Historicizes H_o &amp; gaze cut (A1/A3)</text>
  <text x="534" y="358" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Folded subjectivation bends B_o</text>

  <!-- 3. Lacan: Mobius Torsion Loop & Extimacy $ | a -->
  <rect x="54" y="400" width="304" height="232" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="64" y="408" width="284" height="122" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="68" y="412" width="276" height="114" fill="url(#f32-cross)" opacity="0.28"/>
  <text x="206" y="434" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">3. SPLITTING · LACAN (§12)</text>
  <path d="M 114 484 C 114 454, 174 454, 206 484 C 238 514, 298 514, 298 484 C 298 454, 238 454, 206 484 C 174 514, 114 514, 114 484 Z" fill="#14335A" stroke="#87B9B2" stroke-width="1.8"/>
  <line x1="206" y1="452" x2="206" y2="516" stroke="#F0F6FA" stroke-width="1.6" stroke-dasharray="3 2"/>
  <text x="158" y="490" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#F0F6FA">$</text>
  <text x="254" y="490" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#87B9B2">a</text>
  <text x="206" y="554" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Internal Signifier Bar + Real a</text>
  <text x="206" y="582" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Extimacy maps Cut B_o &amp; Ext_o (A3)</text>
  <text x="206" y="610" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Partial on A2 (singular objet a)</text>

  <!-- 4. Deleuze: Baroque Le Pli Wave Folds -->
  <rect x="382" y="400" width="304" height="232" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="392" y="408" width="284" height="122" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="396" y="412" width="276" height="114" fill="url(#f32-hatch)" opacity="0.28"/>
  <text x="534" y="434" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">4. FRACTURING · DELEUZE (§13)</text>
  <path d="M 424 468 C 464 446, 496 504, 534 478 C 572 452, 604 504, 644 474" fill="none" stroke="#F0F6FA" stroke-width="1.8"/>
  <path d="M 424 488 C 464 466, 496 520, 534 494 C 572 468, 604 520, 644 490" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <path d="M 424 506 C 464 484, 496 534, 534 510 C 572 486, 604 534, 644 506" fill="none" stroke="#8B9FAF" stroke-width="1.4"/>
  <polygon points="534,454 558,494 510,494" fill="none" stroke="#87B9B2" stroke-width="1.2"/>
  <text x="534" y="554" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">3 Passive Syntheses · Partial Obs.</text>
  <text x="534" y="582" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Invaginated fold le pli (A1/A4)</text>
  <text x="534" y="610" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Intensive asymmetry vs actual A2</text>

  <!-- 5. Nancy: Twin Touching Membrane Spheres o <-> o' -->
  <rect x="54" y="652" width="304" height="232" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="64" y="660" width="284" height="122" fill="#08182E" stroke="#51677B" stroke-width="1.2"/>
  <rect x="68" y="664" width="276" height="114" fill="url(#f32-hatch)" opacity="0.28"/>
  <text x="206" y="686" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">5. PLURALITY · NANCY (§14)</text>
  <circle cx="168" cy="734" r="34" fill="#12373A" stroke="#87B9B2" stroke-width="1.8"/>
  <circle cx="168" cy="734" r="24" fill="none" stroke="#51677B" stroke-width="1" stroke-dasharray="3 2"/>
  <circle cx="244" cy="734" r="34" fill="#14335A" stroke="#E5EFF5" stroke-width="1.8"/>
  <circle cx="244" cy="734" r="24" fill="none" stroke="#51677B" stroke-width="1" stroke-dasharray="3 2"/>
  <line x1="206" y1="696" x2="206" y2="772" stroke="#F0F6FA" stroke-width="1.4" stroke-dasharray="3 2"/>
  <text x="168" y="739" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">o</text>
  <text x="244" y="739" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#87B9B2">o′</text>
  <text x="206" y="806" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Co-Original Être-Avec &amp; Spacing</text>
  <text x="206" y="834" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Co-constituted relational poles (A2)</text>
  <text x="206" y="862" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Touching at finite boundary B_o</text>

  <!-- 6. Marion: Blinded Optical Aperture Overwhelmed by Radiant Flux -->
  <rect x="382" y="652" width="304" height="232" fill="#0B203B" stroke="#48827E" stroke-width="2"/>
  <rect x="392" y="660" width="284" height="122" fill="#08182E" stroke="#48827E" stroke-width="1.2"/>
  <rect x="396" y="664" width="276" height="114" fill="url(#f32-cross)" opacity="0.28"/>
  <text x="534" y="686" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">6. SATURATION · MARION (§15)</text>
  <line x1="444" y1="734" x2="624" y2="734" stroke="#87B9B2" stroke-width="1.5"/>
  <line x1="464" y1="704" x2="604" y2="764" stroke="#E5EFF5" stroke-width="1.2"/>
  <line x1="464" y1="764" x2="604" y2="704" stroke="#E5EFF5" stroke-width="1.2"/>
  <line x1="534" y1="698" x2="534" y2="770" stroke="#87B9B2" stroke-width="1.3"/>
  <rect x="502" y="712" width="64" height="44" fill="#14335A" opacity="0.72" stroke="#F0F6FA" stroke-width="1.5" stroke-dasharray="4 2"/>
  <circle cx="534" cy="734" r="10" fill="#F0F6FA" stroke="#08182E" stroke-width="1.5"/>
  <text x="534" y="806" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">I(Phenomenon : B_o) ≫ C(B_o)</text>
  <text x="534" y="834" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Channel-Capacity Overflow (✗ A3)</text>
  <text x="534" y="862" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Scoped Anomaly Zone (Plate XXI)</text>

  <!-- Structural Rule Plaque -->
  <rect x="54" y="900" width="632" height="68" fill="#16263A" stroke="#48827E" stroke-width="1.4"/>
  <text x="370" y="928" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#F0F6FA">Structural Rule (§15a): §§10–14 form role-preserving cut constraints inside Role(Obs);</text>
  <text x="370" y="952" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">§15 Saturation demarcates the upper capacity limit C(B_o) of bounded cognition.</text>
  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 3.2 · SIX RUPTURE-TYPES &amp; AXIOM STRESS MATRIX (§§10–15a)</text>
</svg>`
  },
  {
    id: 'fig-5-2',
    figureNumber: 'Figure 5.2',
    anchorChapter: 5,
    title: 'No-Go Theorem 5.1 Circuit Diagram & Fidelity–Visibility Trade-Off Bounds',
    caption:
      'Quantum circuit and convex parameter diagram for the two-qubit witness |Φ⁺⟩_SA showing encoding preparation m ∈ {0,1}, pointer readout r ∈ {0,1} inside Type I factor N, statistical lower bound P(r=m) ≥ 2F−1, and coherence ceiling V_coh ≤ 2√(F(1−F)) (§21).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="No-Go Theorem 5.1 Quantum Circuit and Bounds Engraving">
  <defs>
    <radialGradient id="f52-bg" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f52-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.85" opacity="0.45"/>
    </pattern>
    <pattern id="f52-forbid" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#48827E" stroke-width="0.95" opacity="0.46"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f52-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 5 · BIPARTITE WITNESS &amp; SPLIT CUT TRADE-OFF</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1" fill="#F0F6FA">NO-GO THEOREM 5.1 · CIRCUIT &amp; BOUNDS</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Top Optical Quantum Witness Circuit Chamber -->
  <rect x="54" y="144" width="632" height="302" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="150" width="620" height="290" fill="url(#f52-hatch)" opacity="0.22"/>
  <text x="370" y="178" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">TWO-QUBIT BELL WITNESS BENCH |Φ⁺⟩_SA = (|00⟩ + |11⟩)/√2</text>
  <line x1="88" y1="190" x2="652" y2="190" stroke="#42576B" stroke-width="1"/>

  <!-- Split Collar Partition Band -->
  <rect x="356" y="198" width="44" height="186" fill="url(#f52-forbid)" stroke="#48827E" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="378" y1="198" x2="378" y2="384" stroke="#87B9B2" stroke-width="2" stroke-dasharray="6 3"/>

  <!-- Optical Waveguide Rails -->
  <text x="80" y="252" text-anchor="start" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#E5EFF5">S (o₁):</text>
  <line x1="146" y1="248" x2="640" y2="248" stroke="#E5EFF5" stroke-width="2"/>
  <line x1="146" y1="252" x2="640" y2="252" stroke="#51677B" stroke-width="0.9"/>
  <text x="80" y="342" text-anchor="start" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#87B9B2">A (o₂):</text>
  <line x1="146" y1="338" x2="640" y2="338" stroke="#87B9B2" stroke-width="2"/>
  <line x1="146" y1="342" x2="640" y2="342" stroke="#48827E" stroke-width="0.9"/>

  <!-- Modulator U(m) -->
  <rect x="172" y="220" width="68" height="56" fill="#08182E" stroke="#F0F6FA" stroke-width="1.7"/>
  <rect x="176" y="224" width="60" height="48" fill="none" stroke="#51677B" stroke-width="0.9"/>
  <text x="206" y="253" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="700" fill="#F0F6FA">U(m)</text>

  <!-- CNOT Coupling Bridge -->
  <circle cx="298" cy="248" r="8" fill="#F0F6FA" stroke="#08182E" stroke-width="1.4"/>
  <line x1="298" y1="248" x2="298" y2="358" stroke="#87B9B2" stroke-width="2"/>
  <circle cx="298" cy="338" r="18" fill="#08182E" stroke="#87B9B2" stroke-width="2"/>
  <line x1="284" y1="338" x2="312" y2="338" stroke="#87B9B2" stroke-width="1.6"/>
  <line x1="298" y1="324" x2="298" y2="352" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="298" y="214" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">CNOT / Coupling</text>

  <!-- Readout & Coherence Interferometer -->
  <rect x="434" y="310" width="94" height="56" fill="#12373A" stroke="#87B9B2" stroke-width="1.7"/>
  <text x="481" y="343" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">Read r∈Σ</text>
  <rect x="556" y="218" width="76" height="60" fill="#08182E" stroke="#E5EFF5" stroke-width="1.6"/>
  <path d="M 564 264 Q 579 250 594 264 T 624 264" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="594" y="246" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#E5EFF5">V_coh</text>

  <text x="378" y="406" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Doplicher–Longo Split B_o : M(O₁) ⊂ N ⊂ M(O₂)′</text>
  <text x="370" y="432" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Quantifier Order: ∀o₁, o₂ ∃B_o (preparation-independent trials; A2 covariance preserved)</text>

  <!-- Middle Calibrated Trade-Off Engraving -->
  <rect x="54" y="464" width="632" height="354" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.6"/>
  <text x="370" y="498" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">COMPLEMENTARY BOUND CURVE · V_coh ≤ 2√(F(1 − F))</text>

  <rect x="146" y="534" width="444" height="214" fill="#08182E" stroke="#35485B" stroke-width="1"/>
  <!-- Calibrated Gridlines -->
  <line x1="146" y1="588" x2="590" y2="588" stroke="#253444" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="146" y1="642" x2="590" y2="642" stroke="#253444" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="146" y1="696" x2="590" y2="696" stroke="#253444" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="294" y1="534" x2="294" y2="748" stroke="#253444" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="442" y1="534" x2="442" y2="748" stroke="#253444" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Hatched Forbidden No-Go Region Above Bound -->
  <path d="M 146 560 C 280 560, 464 608, 590 748 L 590 534 L 146 534 Z" fill="url(#f52-forbid)" opacity="0.85"/>
  <path d="M 146 560 C 280 560, 464 608, 590 748" fill="none" stroke="#87B9B2" stroke-width="2.8"/>

  <!-- Calibrated Axes -->
  <line x1="146" y1="748" x2="616" y2="748" stroke="#E5EFF5" stroke-width="1.8"/>
  <line x1="146" y1="534" x2="146" y2="748" stroke="#E5EFF5" stroke-width="1.8"/>

  <!-- Witness Nodes -->
  <circle cx="146" cy="560" r="7" fill="#08182E" stroke="#F0F6FA" stroke-width="2"/>
  <circle cx="146" cy="560" r="3" fill="#F0F6FA"/>
  <text x="164" y="556" text-anchor="start" font-family="ui-monospace,monospace" font-size="11.5" fill="#F0F6FA">F = 0.50 · V_coh = 1.00</text>

  <circle cx="445" cy="619" r="8" fill="#12373A" stroke="#87B9B2" stroke-width="2"/>
  <circle cx="445" cy="619" r="3" fill="#F0F6FA"/>
  <text x="336" y="652" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">F = 0.85 → V ≤ 0.714 (P≥0.70)</text>

  <circle cx="590" cy="748" r="7" fill="#08182E" stroke="#F0F6FA" stroke-width="2"/>
  <circle cx="590" cy="748" r="3" fill="#87B9B2"/>
  <text x="556" y="726" text-anchor="end" font-family="ui-monospace,monospace" font-size="11.5" fill="#F0F6FA">r = m (F = 1.00, V_coh = 0)</text>

  <text x="418" y="572" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12.5" font-weight="700" fill="#BFD0DA">FORBIDDEN NO-GO REGION (A2/A3 VIOLATION)</text>
  <text x="370" y="784" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Classical One-Way Signaling Fidelity F ∈ [0.50, 1.00]</text>
  <text x="98" y="644" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">V_coh</text>

  <!-- Bottom Fidelity Lemma & Converse Guard Plaque -->
  <rect x="54" y="834" width="632" height="132" fill="#16263A" stroke="#48827E" stroke-width="1.6"/>
  <text x="370" y="864" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">FIDELITY LEMMA &amp; CONVERSE-FALLACY GUARD</text>
  <line x1="88" y1="876" x2="652" y2="876" stroke="#42576B" stroke-width="1"/>
  <text x="84" y="902" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">1. Statistical Clause (F &gt; 1/2): P(r = m) ≥ 2F − 1 &gt; 0 forces split boundary B_o.</text>
  <text x="84" y="926" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">2. Deterministic Clause (r = m, F = 1): V_coh = 0 branch-relatively; marginals no-signaling.</text>
  <text x="84" y="950" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">3. Converse Fallacy Guard: Pure dephasing gives V_coh = 0 with F = 0.50 (V = 0 ⇏ F &gt; 1/2).</text>
  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 5.2 · NO-GO THEOREM 5.1 WITNESS &amp; COHERENCE BOUNDS (§21)</text>
</svg>`
  },
  {
    id: 'fig-6-2',
    figureNumber: 'Figure 6.2',
    anchorChapter: 6,
    title: 'Autopoiesis vs. Active Inference: Component Closure and Markov Blanket Topology',
    caption:
      'Side-by-side structural diagram distinguishing Maturana–Varela (1972) component-production autopoietic closure from Friston (2013) Bayesian Markov-blanket conditional independence (μ ⊥ η | B_o), showing how statistical conditional independence maps onto topological Axiom A3 (§30).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Autopoiesis vs Active Inference Engraving">
  <defs>
    <radialGradient id="f62-bg" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f62-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.85" opacity="0.45"/>
    </pattern>
    <pattern id="f62-cross" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#48827E" stroke-width="0.85" opacity="0.34"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f62-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 6 · RECONSTRUCTION BOUNDARY IN SYSTEMS BIOLOGY</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1" fill="#F0F6FA">AUTOPOIESIS VS. ACTIVE INFERENCE</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Chamber A: Maturana-Varela Lipid Vesicle & Autopoietic Closure -->
  <rect x="54" y="146" width="304" height="476" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="62" y="154" width="288" height="330" fill="#08182E" stroke="#42576B" stroke-width="1.1"/>
  <rect x="66" y="158" width="280" height="322" fill="url(#f62-hatch)" opacity="0.25"/>
  <text x="206" y="184" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">A. MATURANA–VARELA (1972)</text>
  <text x="206" y="206" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">COMPONENT-PRODUCTION CLOSURE</text>

  <!-- Double Lipid Bilayer Membrane Engraving -->
  <circle cx="206" cy="336" r="106" fill="#14335A" stroke="#F0F6FA" stroke-width="2"/>
  <circle cx="206" cy="336" r="96" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6" stroke-dasharray="6 4"/>
  <circle cx="206" cy="336" r="56" fill="#12373A" stroke="#E5EFF5" stroke-width="1.4"/>
  <path d="M 164 316 A 46 46 0 0 1 248 316" fill="none" stroke="#F0F6FA" stroke-width="1.9"/>
  <path d="M 248 356 A 46 46 0 0 1 164 356" fill="none" stroke="#87B9B2" stroke-width="1.9"/>
  <circle cx="164" cy="336" r="4" fill="#F0F6FA"/>
  <circle cx="248" cy="336" r="4" fill="#87B9B2"/>
  <text x="206" y="332" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#F0F6FA">Metabolic Net</text>
  <text x="206" y="352" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Self-Producing C₁..C_k</text>
  <text x="206" y="464" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#E5EFF5">Lipid Membrane Boundary B_phys</text>

  <text x="206" y="516" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Material self-synthesis regenerates</text>
  <text x="206" y="536" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">the topological boundary enclosing it.</text>
  <text x="206" y="582" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Structural coupling = A2 Parity</text>

  <!-- Chamber B: Friston Bayesian Markov Blanket -->
  <rect x="382" y="146" width="304" height="476" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="390" y="154" width="288" height="330" fill="#08182E" stroke="#42576B" stroke-width="1.1"/>
  <rect x="394" y="158" width="280" height="322" fill="url(#f62-cross)" opacity="0.25"/>
  <text x="534" y="184" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">B. FRISTON (2013) MODEL</text>
  <text x="534" y="206" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">BAYESIAN MARKOV BLANKET</text>

  <rect x="420" y="226" width="228" height="52" fill="#16263A" stroke="#8B9FAF" stroke-width="1.4"/>
  <text x="534" y="257" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13.5" fill="#E5EFF5">η · External States (Ext_o)</text>

  <!-- Causal Sensorimotor Loop Arrows -->
  <line x1="466" y1="278" x2="466" y2="318" stroke="#87B9B2" stroke-width="1.8"/>
  <polygon points="466,318 461,308 471,308" fill="#87B9B2"/>
  <line x1="602" y1="318" x2="602" y2="278" stroke="#E5EFF5" stroke-width="1.8"/>
  <polygon points="602,278 597,288 607,288" fill="#E5EFF5"/>

  <rect x="408" y="318" width="116" height="54" fill="#12373A" stroke="#87B9B2" stroke-width="1.8"/>
  <text x="466" y="350" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">s · Sensory</text>
  <rect x="544" y="318" width="116" height="54" fill="#12373A" stroke="#87B9B2" stroke-width="1.8"/>
  <text x="602" y="350" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">a · Active</text>

  <line x1="466" y1="372" x2="466" y2="406" stroke="#87B9B2" stroke-width="1.8"/>
  <polygon points="466,406 461,396 471,396" fill="#87B9B2"/>
  <line x1="602" y1="406" x2="602" y2="372" stroke="#E5EFF5" stroke-width="1.8"/>
  <polygon points="602,372 597,382 607,382" fill="#E5EFF5"/>

  <rect x="420" y="406" width="228" height="62" fill="#14335A" stroke="#F0F6FA" stroke-width="1.8"/>
  <text x="534" y="434" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13.5" font-weight="700" fill="#F0F6FA">μ · Internal States (Inside_o)</text>
  <text x="534" y="456" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">P(μ, η | B_o) = P(μ | B) P(η | B)</text>

  <text x="534" y="516" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Conditional statistical independence:</text>
  <text x="534" y="542" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#87B9B2">μ ⊥ η | B_o   (I(μ : η | B_o) = 0)</text>
  <text x="534" y="582" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Non-anachronistic post-Pearl formalization</text>

  <!-- Bottom Statistical-to-Topological Lift Engraving -->
  <rect x="54" y="642" width="632" height="324" fill="#16263A" stroke="#48827E" stroke-width="1.6"/>
  <text x="370" y="676" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">STATISTICAL INDEPENDENCE → TOPOLOGICAL DEMARCATION (A3)</text>
  <line x1="88" y1="694" x2="652" y2="694" stroke="#51677B" stroke-width="1"/>
  <text x="84" y="730" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">1. Gap Identified:</text>
  <text x="234" y="730" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">μ ⊥ η | B_o is a statistical conditional factorization, not automatic space.</text>
  <text x="84" y="768" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">2. Topological Lift:</text>
  <text x="234" y="768" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Dissipative non-equilibrium persistence embeds B_o as sparse interaction graph ∂U.</text>
  <text x="84" y="806" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">3. Spatial Sep(B_o):</text>
  <text x="234" y="806" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Causal interaction locality forces graph boundary ∂U = Sep(B_o, Inside_o, Ext_o).</text>
  <text x="84" y="844" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">4. Logical Verdict:</text>
  <text x="234" y="844" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#F0F6FA">Autopoiesis exemplifies A3 materially; A3 does NOT collapse into carbon biology.</text>

  <rect x="84" y="878" width="572" height="60" fill="#08182E" stroke="#48827E" stroke-width="1.3"/>
  <text x="370" y="914" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Collar Screen I(μ : η | B_o) &lt; ε Isolates A3 ; τ_coh(Act) ≫ τ_coh(Pas) Tests §27 FOH</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 6.2 · AUTOPOIESIS VS. MARKOV BLANKET RECONSTRUCTION (§30)</text>
</svg>`
  },
  {
    id: 'fig-7-3',
    figureNumber: 'Figure 7.3',
    anchorChapter: 7,
    title: 'Four Separating Countermodels (M_~A1..M_~A4) as Explicit Kripke World Diagrams',
    caption:
      'Explicit varying-domain Kripke world diagrams ⟨W, R, D(w), Σ_o, I⟩ for M_~A1 (Archimedean Sensor), M_~A2 (Leibnizian Bubble), M_~A3 (Cut-Free Continuum), and M_~A4 (Passive Static Cut), proving strict independence of {A1–A3} and stratified A4 → A3 (§34.5 & §37).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Separating Countermodels Kripke Diagrams Engraving">
  <defs>
    <radialGradient id="f73-bg" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f73-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.45"/>
    </pattern>
    <pattern id="f73-cut" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#48827E" stroke-width="0.9" opacity="0.4"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f73-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 7 · MODEL-THEORETIC INDEPENDENCE PROOF (§34.5)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1" fill="#F0F6FA">KRIPKE COUNTERMODELS M_~A1 .. M_~A4</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- Niche I: M_~A1 Archimedean Sensor -->
  <rect x="54" y="148" width="304" height="372" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="154" width="292" height="360" fill="url(#f73-hatch)" opacity="0.22"/>
  <path d="M 86 206 A 120 56 0 0 1 326 206" fill="none" stroke="#51677B" stroke-width="1.2"/>
  <text x="206" y="182" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">M_~A1 · ARCHIMEDEAN SENSOR</text>
  <circle cx="140" cy="274" r="34" fill="#16263A" stroke="#F0F6FA" stroke-width="1.8"/>
  <circle cx="140" cy="274" r="26" fill="url(#f73-cut)" stroke="#51677B" stroke-width="1"/>
  <text x="140" y="279" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">w₀: o_g</text>
  <circle cx="272" cy="274" r="34" fill="#16263A" stroke="#F0F6FA" stroke-width="1.8"/>
  <circle cx="272" cy="274" r="26" fill="url(#f73-cut)" stroke="#51677B" stroke-width="1"/>
  <text x="272" y="279" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">w₁: o_g</text>
  <line x1="176" y1="274" x2="232" y2="274" stroke="#87B9B2" stroke-width="2"/>
  <polygon points="236,274 226,269 226,279" fill="#87B9B2"/>
  <text x="206" y="262" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">R (global)</text>
  <path d="M 182 214 Q 206 200 230 214 Q 206 228 182 214 Z" fill="#14335A" stroke="#F0F6FA" stroke-width="1.4"/>
  <circle cx="206" cy="214" r="4" fill="#87B9B2"/>
  <text x="206" y="346" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">A1: FALSE  |  A2,A3,A4: TRUE</text>
  <text x="206" y="384" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Global valuation sheet v_global</text>
  <text x="206" y="406" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">gives ¬Situated(o_g) without</text>
  <text x="206" y="428" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">contextual quantum obstruction.</text>
  <text x="206" y="482" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">⊢ A2,A3,A4 ⊭ A1</text>

  <!-- Niche II: M_~A2 Leibnizian Bubble -->
  <rect x="382" y="148" width="304" height="372" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="388" y="154" width="292" height="360" fill="url(#f73-hatch)" opacity="0.22"/>
  <path d="M 414 206 A 120 56 0 0 1 654 206" fill="none" stroke="#51677B" stroke-width="1.2"/>
  <text x="534" y="182" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">M_~A2 · LEIBNIZIAN BUBBLE</text>
  <circle cx="468" cy="274" r="34" fill="#16263A" stroke="#F0F6FA" stroke-width="1.8"/>
  <circle cx="468" cy="274" r="42" fill="none" stroke="#48827E" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="468" y="279" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">w₀: o*</text>
  <circle cx="600" cy="274" r="34" fill="#16263A" stroke="#51677B" stroke-width="1.8"/>
  <text x="600" y="279" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#BFD0DA">w₁: o′</text>
  <line x1="514" y1="262" x2="556" y2="286" stroke="#87B9B2" stroke-width="1.8"/>
  <line x1="514" y1="286" x2="556" y2="262" stroke="#87B9B2" stroke-width="1.8"/>
  <text x="534" y="346" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">A2: FALSE  |  A1,A3,A4: TRUE</text>
  <text x="534" y="384" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Windowless private horizon H_o*</text>
  <text x="534" y="406" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">and thick duration |I_now*| &gt; 0</text>
  <text x="534" y="428" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">with zero Compat(o*, o′) map.</text>
  <text x="534" y="482" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">⊢ A1,A3,A4 ⊭ A2</text>

  <!-- Niche III: M_~A3 Cut-Free Field -->
  <rect x="54" y="544" width="304" height="372" fill="#0B203B" stroke="#48827E" stroke-width="1.9"/>
  <rect x="60" y="550" width="292" height="360" fill="url(#f73-hatch)" opacity="0.22"/>
  <text x="206" y="578" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">M_~A3 · CUT-FREE FIELD</text>
  <rect x="98" y="610" width="216" height="94" fill="#14335A" stroke="#8B9FAF" stroke-width="1.4" stroke-dasharray="4 4"/>
  <path d="M 110 644 Q 158 622 206 644 T 302 644 M 110 666 Q 158 644 206 666 T 302 666" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="206" y="648" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">Type III₁ Continuum</text>
  <text x="206" y="688" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Zero Split Collar B_o (Σ_o = ∅)</text>
  <text x="206" y="742" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">A3: FALSE, A4: FALSE | A1,A2: T</text>
  <text x="206" y="780" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Covariant charts exist without</text>
  <text x="206" y="802" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">intermediate Type I factor N;</text>
  <text x="206" y="824" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">collapsing memory collapses A4.</text>
  <text x="206" y="876" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">⊢ A1,A2 ⊭ A3  (Confirms A4 → A3)</text>

  <!-- Niche IV: M_~A4 Passive Static Cut -->
  <rect x="382" y="544" width="304" height="372" fill="#0B203B" stroke="#48827E" stroke-width="1.9"/>
  <rect x="388" y="550" width="292" height="360" fill="url(#f73-hatch)" opacity="0.22"/>
  <text x="534" y="578" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">M_~A4 · PASSIVE STATIC CUT</text>
  <rect x="426" y="610" width="216" height="94" fill="#16263A" stroke="#F0F6FA" stroke-width="1.6"/>
  <line x1="534" y1="616" x2="534" y2="698" stroke="#87B9B2" stroke-width="3.2"/>
  <circle cx="534" cy="657" r="7" fill="#F0F6FA"/>
  <text x="534" y="648" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">Fixed Cut [t, t] (Dur = 0)</text>
  <text x="534" y="688" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">T_c Symmetry: S_o = 0</text>
  <text x="534" y="742" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">A4: FALSE  |  A1,A2,A3: TRUE</text>
  <text x="534" y="780" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">4D RBW worldtube satisfies</text>
  <text x="534" y="802" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">horizon, parity &amp; spatial cut</text>
  <text x="534" y="824" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">while lacking Asym(S_o) &amp; |I| &gt; 0.</text>
  <text x="534" y="876" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#87B9B2">⊢ A1,A2,A3 ⊭ A4 (Strict Stratification)</text>

  <text x="370" y="952" text-anchor="middle" font-family="Georgia,serif" font-size="14.5" font-style="italic" fill="#F0F6FA">Minimal Stratified Independence Proven: No Weaker Proper Subset Entails {A1..A4}</text>
  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 7.3 · KRIPKE SEPARATING COUNTERMODELS (§34.5 &amp; §37)</text>
</svg>`
  },
  {
    id: 'fig-8-2',
    figureNumber: 'Figure 8.2',
    anchorChapter: 8,
    title: 'Functorial Structural Identity Thesis (SIT) as Explicit Commutative Diagrams',
    caption:
      'Commutative category-theoretic diagram illustrating faithful (hom-set injective), identity- and composition-preserving functors F_Phen, F_RQM, F_Bio from Phen, Quant, Sys into Σ_Obs (explicitly distinguishing faithful embedding from invertible category isomorphism, §§38.1–38.4).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Functorial SIT Commutative Diagram Engraving">
  <defs>
    <radialGradient id="f82-bg" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f82-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.45"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f82-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 8 · FORMAL CATEGORY FUNCTORS (§§38.1–38.4)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1" fill="#F0F6FA">COMMUTATIVE FUNCTORIAL SIT · Σ_Obs</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <rect x="54" y="150" width="632" height="244" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="156" width="620" height="232" fill="url(#f82-hatch)" opacity="0.22"/>
  <text x="370" y="186" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">I. SOURCE MORPHISM TRIANGLE COMMUTING UNDER F ∈ {F_Phen, F_RQM, F_Bio}</text>

  <circle cx="146" cy="242" r="32" fill="#14335A" stroke="#F0F6FA" stroke-width="1.8"/>
  <text x="146" y="247" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="700" fill="#F0F6FA">X ∈ C</text>
  <circle cx="346" cy="242" r="32" fill="#14335A" stroke="#F0F6FA" stroke-width="1.8"/>
  <text x="346" y="247" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="700" fill="#F0F6FA">Y ∈ C</text>
  <circle cx="246" cy="342" r="32" fill="#12373A" stroke="#87B9B2" stroke-width="1.8"/>
  <text x="246" y="347" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" font-weight="700" fill="#F0F6FA">Z ∈ C</text>
  <line x1="180" y1="242" x2="306" y2="242" stroke="#87B9B2" stroke-width="2"/>
  <polygon points="312,242 302,237 302,247" fill="#87B9B2"/>
  <text x="246" y="230" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">f</text>
  <line x1="322" y1="266" x2="274" y2="314" stroke="#87B9B2" stroke-width="2"/>
  <polygon points="270,318 280,315 273,308" fill="#87B9B2"/>
  <text x="316" y="302" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">g</text>
  <line x1="170" y1="266" x2="218" y2="314" stroke="#E5EFF5" stroke-width="2"/>
  <polygon points="222,318 219,308 212,315" fill="#E5EFF5"/>
  <text x="174" y="302" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">g ∘ f</text>

  <line x1="408" y1="292" x2="466" y2="292" stroke="#F0F6FA" stroke-width="2.4"/>
  <polygon points="472,292 460,286 460,298" fill="#F0F6FA"/>
  <text x="438" y="278" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#87B9B2">F</text>

  <rect x="484" y="212" width="174" height="154" fill="#14335A" stroke="#87B9B2" stroke-width="1.8"/>
  <circle cx="571" cy="240" r="18" fill="none" stroke="#48827E" stroke-width="1" stroke-dasharray="3 2"/>
  <text x="571" y="246" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">F(X) —[F(f)]→ F(Y)</text>
  <text x="571" y="280" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">↓ F(g∘f)      ↓ F(g)</text>
  <text x="571" y="314" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#87B9B2">F(Z) = F(Z)</text>
  <text x="571" y="348" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#E5EFF5">F(g ∘ f) = F(g) ∘ F(f)</text>

  <rect x="54" y="414" width="632" height="320" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <rect x="60" y="420" width="620" height="308" fill="url(#f82-hatch)" opacity="0.2"/>
  <text x="370" y="448" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">II. FAITHFUL EMBEDDINGS ONTO INVARIANT SIGNATURE Σ_Obs</text>
  <line x1="88" y1="464" x2="652" y2="464" stroke="#51677B" stroke-width="1"/>

  <rect x="82" y="488" width="176" height="68" fill="#16263A" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="170" y="516" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">Phen (Husserl)</text>
  <text x="170" y="540" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Nullpunkt · Paarung</text>

  <rect x="282" y="488" width="176" height="68" fill="#16263A" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="370" y="516" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">Quant (RQM)</text>
  <text x="370" y="540" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Split N · Cross-Links</text>

  <rect x="482" y="488" width="176" height="68" fill="#16263A" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="570" y="516" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">Sys (Autopoiesis)</text>
  <text x="570" y="540" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#BFD0DA">Blanket B · Coupling</text>

  <line x1="170" y1="556" x2="310" y2="624" stroke="#E5EFF5" stroke-width="2"/>
  <polygon points="315,627 308,617 303,626" fill="#E5EFF5"/>
  <line x1="370" y1="556" x2="370" y2="620" stroke="#E5EFF5" stroke-width="2"/>
  <polygon points="370,626 365,616 375,616" fill="#E5EFF5"/>
  <line x1="570" y1="556" x2="430" y2="624" stroke="#E5EFF5" stroke-width="2"/>
  <polygon points="425,627 437,626 432,617" fill="#E5EFF5"/>

  <rect x="176" y="626" width="388" height="86" fill="#14335A" stroke="#F0F6FA" stroke-width="2"/>
  <circle cx="212" cy="669" r="20" fill="none" stroke="#87B9B2" stroke-width="1.2"/>
  <circle cx="528" cy="669" r="20" fill="none" stroke="#87B9B2" stroke-width="1.2"/>
  <text x="370" y="658" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#F0F6FA">Σ_Obs = ⟨Ob_Obs, Hom_Obs⟩</text>
  <text x="370" y="688" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Invariant Subcategory Sharing {A1, A2, A3, A4}</text>

  <rect x="54" y="756" width="632" height="202" fill="#12373A" stroke="#48827E" stroke-width="1.7"/>
  <text x="370" y="790" text-anchor="middle" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">III. FAITHFUL EMBEDDING VS. CATEGORY ISOMORPHISM (§38.4)</text>
  <text x="86" y="824" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">• Faithfulness Proven:</text>
  <text x="270" y="824" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#F0F6FA">Injective on Hom(X, Y): distinct transitions map distinctly.</text>
  <text x="86" y="858" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">• No Overclaim of Isomorphism:</text>
  <text x="304" y="858" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#F0F6FA">F forgets material carriers (lipid vs. qubit); not full/surjective.</text>
  <text x="86" y="892" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">• Equivalence on Common Image:</text>
  <text x="316" y="892" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#F0F6FA">Image subcategories coincide structurally up to Σ_Obs parity.</text>
  <text x="86" y="926" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#BFD0DA">• Identity Preservation:</text>
  <text x="270" y="926" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#F0F6FA">F(id_X) = id_{F(X)} checked explicitly across all 3 poles.</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 8.2 · COMMUTATIVE FUNCTORS &amp; FAITHFULNESS PROOF (§§38.1–38.4)</text>
</svg>`
  },
  {
    id: 'fig-9-2',
    figureNumber: 'Figure 9.2',
    anchorChapter: 9,
    title: 'Constitutive-Absence Resolution as a Topological Vanishing-Point Diagram',
    caption:
      'Topological perspectival geometry resolving Constitutive Absence (Definition 1.0 & §43): an observer satisfies o ∈ Conditions(World) ∧ o ∉ Obj(Inside_o), acting like a geometric vanishing point that organizes Horizon H_o across Boundary B_o without appearing inside the framed visual manifold.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Constitutive Absence Topological Vanishing Point Diagram">
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.3"/>
  <text x="370" y="70" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" letter-spacing="3" fill="#87B9B2">CHAPTER 9 · FORMAL RESOLUTION OF CONSTITUTIVE ABSENCE</text>
  <text x="370" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#F0F6FA">TOPOLOGICAL VANISHING POINT · A1–A4</text>
  <line x1="92" y1="128" x2="648" y2="128" stroke="#48827E" stroke-width="1.4"/>

  <rect x="74" y="168" width="592" height="474" fill="#0B203B" stroke="#87B9B2" stroke-width="1.8"/>
  <text x="370" y="198" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#87B9B2">REPRESENTED WORLD FIELD · Inside_o ⊂ H_o (Marked Objects)</text>

  <polygon points="370,736 124,234 616,234" fill="#16263A" opacity="0.55"/>
  <line x1="370" y1="736" x2="124" y2="234" stroke="#E5EFF5" stroke-width="1.8"/>
  <line x1="370" y1="736" x2="248" y2="234" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="370" y1="736" x2="370" y2="234" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="370" y1="736" x2="492" y2="234" stroke="#87B9B2" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="370" y1="736" x2="616" y2="234" stroke="#E5EFF5" stroke-width="1.8"/>

  <rect x="190" y="294" width="110" height="68" fill="#263B54" stroke="#E5EFF5" stroke-width="1.5"/>
  <text x="245" y="332" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">Object x₁</text>
  <rect x="440" y="346" width="110" height="68" fill="#263B54" stroke="#E5EFF5" stroke-width="1.5"/>
  <text x="495" y="384" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">Pointer r₂</text>
  <ellipse cx="370" cy="492" rx="188" ry="40" fill="none" stroke="#87B9B2" stroke-width="2"/>
  <text x="370" y="497" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">Operational Cut B_o (A3)</text>

  <line x1="74" y1="642" x2="666" y2="642" stroke="#48827E" stroke-width="3"/>
  <text x="370" y="670" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">UNMARKED BOUNDARY THRESHOLD · ¬ObjWithin(B_o, Inside_o)</text>

  <circle cx="370" cy="736" r="24" fill="#08182E" stroke="#F0F6FA" stroke-width="2.4"/>
  <circle cx="370" cy="736" r="7" fill="#87B9B2"/>
  <text x="370" y="782" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="700" fill="#F0F6FA">VANISHING ORIGIN o ∈ Conditions(World) ∧ o ∉ Obj(Inside_o)</text>

  <rect x="74" y="812" width="592" height="150" fill="#16263A" stroke="#51677B" stroke-width="1.5"/>
  <text x="370" y="842" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">TWO-FOLD RESOLUTION WITHOUT DUALISM (DEFINITION 1.0)</text>
  <text x="98" y="874" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">1. Situated Existence:</text>
  <text x="272" y="874" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">o ∈ D(w) in real world (horizon H_o, cut B_o, entropy update S_o ≥ 0).</text>
  <text x="98" y="904" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">2. Constitutive Absence:</text>
  <text x="272" y="904" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">o ∉ Dom(Rep_o(w)): vanishing origin organizes field without residing inside it.</text>
  <text x="98" y="934" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">3. 2nd-Order Visibility:</text>
  <text x="272" y="934" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Peer frame o′ (A2 parity) witnesses o’s cut B_o by installing its own blind spot.</text>

  <text x="370" y="1000" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="2" fill="#8B9FAF">FIG. 9.2 · CONSTITUTIVE-ABSENCE VANISHING-POINT TOPOLOGY (§43)</text>
</svg>`
  },
  {
    id: 'fig-0-2',
    figureNumber: 'Figure 0.2',
    anchorChapter: 0,
    title: 'Two-Stage Methodological Architecture: Dialectical Genealogy vs. Non-Circular Deductive Proof',
    caption:
      'Methodological separation diagram contrasting historical dialectical discovery across §§2–33 (left) with non-circular formal S4 proofs, separating Kripke countermodels M_~A1..M_~A4, and apparatus-disjoint empirical falsifiers in §§34–40 (right) (§0.1 & §34.5).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two-Stage Methodological Architecture Diagram">
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.3"/>

  <text x="370" y="70" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" letter-spacing="3" fill="#87B9B2">CHAPTER 1 · NON-CIRCULAR METHODOLOGY (§0.1 &amp; §34.5)</text>
  <text x="370" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#F0F6FA">DISCOVERY GENEALOGY VS. FORMAL PROOF</text>
  <line x1="90" y1="128" x2="650" y2="128" stroke="#48827E" stroke-width="1.4"/>

  <rect x="58" y="160" width="292" height="516" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.7"/>
  <text x="204" y="194" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">STAGE I · HISTORICAL GENEALOGY</text>
  <text x="204" y="218" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">CONTEXT OF DISCOVERY (§§2–33)</text>
  <line x1="82" y1="234" x2="326" y2="234" stroke="#51677B" stroke-width="1"/>

  <rect x="82" y="256" width="244" height="74" fill="#16263A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="204" y="284" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Phenomenology (§§2–9)</text>
  <text x="204" y="310" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Kant B131 · Husserl · Levinas Limit</text>

  <rect x="82" y="348" width="244" height="74" fill="#16263A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="204" y="376" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Post-Structuralism (§§10–15a)</text>
  <text x="204" y="402" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Trace · Dispositif · $ · Marion Excl_Sat</text>

  <rect x="82" y="440" width="244" height="74" fill="#16263A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="204" y="468" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Quantum Cuts (§§16–27)</text>
  <text x="204" y="494" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Bohr · vN Cut · RQM · FOH IGUS</text>

  <rect x="82" y="532" width="244" height="74" fill="#16263A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="204" y="560" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Systems Biology (§§28–33)</text>
  <text x="204" y="586" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Eigenbehavior · Autopoiesis · PSM</text>

  <text x="204" y="644" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Locates historical aporias without</text>
  <text x="204" y="662" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">anachronistic modal projection.</text>

  <rect x="390" y="160" width="292" height="516" fill="#0B203B" stroke="#48827E" stroke-width="1.8"/>
  <text x="536" y="194" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">STAGE II · DEDUCTIVE JUSTIFICATION</text>
  <text x="536" y="218" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">INDEPENDENT VERIFICATION (§§34–40)</text>
  <line x1="414" y1="234" x2="658" y2="234" stroke="#51677B" stroke-width="1"/>

  <rect x="414" y="256" width="244" height="86" fill="#263B54" stroke="#E5EFF5" stroke-width="1.5"/>
  <text x="536" y="284" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">1. Hybrid Varying-Domain S4</text>
  <text x="536" y="308" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">⟨W, R, D(w), E, =_w⟩ · Prop. E.1</text>
  <text x="536" y="328" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Fitch RAA + Lean 4 Type Signatures</text>

  <rect x="414" y="362" width="244" height="86" fill="#263B54" stroke="#E5EFF5" stroke-width="1.5"/>
  <text x="536" y="390" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">2. Countermodel Independence</text>
  <text x="536" y="414" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Theorem 7.0: M_~A1..M_~A4</text>
  <text x="536" y="434" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Lemma 35.1 Proper Split Inclusion</text>

  <rect x="414" y="468" width="244" height="86" fill="#263B54" stroke="#E5EFF5" stroke-width="1.5"/>
  <text x="536" y="496" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">3. Faithful SIT Functors</text>
  <text x="536" y="520" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Phen, Quant, Sys ↪ Σ_Obs (§38)</text>
  <text x="536" y="540" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Non-A1–A4 Axes (Table 8.1, Fig 8.3)</text>

  <rect x="414" y="574" width="244" height="86" fill="#263B54" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="536" y="602" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">4. Calibrated Empirical Crucibles</text>
  <text x="536" y="626" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">χ_PM · ΔP_TV · I(μ:η|B_o) · TBW/PTA</text>
  <text x="536" y="646" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#BFD0DA">Disjoint Auxiliaries (Table 8.4)</text>

  <line x1="350" y1="418" x2="390" y2="418" stroke="#F0F6FA" stroke-width="2.4"/>
  <polygon points="384,412 394,418 384,424" fill="#F0F6FA"/>

  <rect x="58" y="704" width="624" height="250" fill="#16263A" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="370" y="738" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">FRIEDMAN RELATIVIZED A PRIORI TIERING (§1)</text>
  <line x1="88" y1="754" x2="652" y2="754" stroke="#51677B" stroke-width="1"/>
  <text x="90" y="788" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">• Tier (i) Minimal Logic:</text>
  <text x="278" y="788" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Varying-domain S4 + E(x) + Allen closure (background frame).</text>
  <text x="90" y="822" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">• Tier (ii) Constitutive:</text>
  <text x="278" y="822" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Axioms A1–A4 conditioning coherent experience &amp; cut covariance.</text>
  <text x="90" y="856" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">• Tier (iii) Empirical:</text>
  <text x="278" y="856" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Testable predictions (§40) capable of triggering SIT revisions R1–R3.</text>
  <text x="90" y="904" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Circularity blocked: historical synthesis discovers the candidate constraints;</text>
  <text x="90" y="926" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">semantic Kripke models (§34.5) and disjoint apparatus (§40) test them independently.</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="2" fill="#8B9FAF">FIG. 0.2 · DISCOVERY VS. NON-CIRCULAR JUSTIFICATION (§0.1 &amp; §34.5)</text>
</svg>`
  },
  {
    id: 'fig-1a-1',
    figureNumber: 'Figure 1a.1',
    anchorChapter: 1,
    title: 'Hybrid Modal Indexicals (@_i, ↓x) and Fichte’s Anstoß Horizon Boundary',
    caption:
      'Geometric schematic unifying Perry–Lewis–Shoemaker essential indexicals (“I, here, now”) bound via hybrid operators @_i and ↓o inside situated horizon H_o with Fichte’s external check (Anstoß), halting infinite Archimedean ω-regress against operational cut B_o (§1a).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hybrid Modal Indexicals and Fichte Anstoß Diagram">
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.3"/>

  <text x="370" y="70" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" letter-spacing="3" fill="#87B9B2">CHAPTER 1 · DE SE INDEXICALITY &amp; ANSTOß (§1a)</text>
  <text x="370" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#F0F6FA">HYBRID NOMINALS &amp; FICHTE’S ANSTOß</text>
  <line x1="90" y1="128" x2="650" y2="128" stroke="#48827E" stroke-width="1.4"/>

  <rect x="58" y="158" width="624" height="362" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <text x="370" y="190" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">1. VARYING-DOMAIN HYBRID S4 BINDER OVER PERSPECTIVAL HORIZON H_o</text>

  <ellipse cx="268" cy="346" rx="176" ry="122" fill="#16263A" stroke="#87B9B2" stroke-width="2" stroke-dasharray="6 4"/>
  <circle cx="268" cy="346" r="68" fill="#263B54" stroke="#E5EFF5" stroke-width="1.8"/>
  <circle cx="268" cy="346" r="8" fill="#F0F6FA"/>
  <text x="268" y="326" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">↓o (@_i)</text>
  <text x="268" y="376" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">I · Here · Now</text>
  <text x="268" y="446" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">Horizon H_o (w_i = V_Nom(i))</text>

  <rect x="478" y="238" width="176" height="218" fill="#16263A" stroke="#48827E" stroke-width="1.6"/>
  <text x="566" y="268" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#F0F6FA">EXT_o · ANSTOß</text>
  <text x="566" y="296" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Fichte Check (1794)</text>
  <text x="566" y="328" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">o ∈ D(w_i) ≠ D(w_j)</text>
  <text x="566" y="362" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Co-constitutes</text>
  <text x="566" y="382" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#BFD0DA">Boundary Cut B_o</text>
  <text x="566" y="422" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Blocks Pure Ich = Ich</text>

  <line x1="444" y1="346" x2="478" y2="346" stroke="#F0F6FA" stroke-width="2.4"/>
  <line x1="444" y1="322" x2="444" y2="370" stroke="#48827E" stroke-width="3"/>

  <rect x="58" y="548" width="624" height="236" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.6"/>
  <text x="370" y="582" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">2. HALTING UNBOUNDED ARCHIMEDEAN ω-REGRESS (o₀ ≺ o₁ ≺ …)</text>
  <line x1="88" y1="598" x2="652" y2="598" stroke="#51677B" stroke-width="1"/>

  <rect x="92" y="624" width="124" height="58" fill="#16263A" stroke="#E5EFF5" stroke-width="1.4"/>
  <text x="154" y="658" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">Posited o₀</text>
  <line x1="216" y1="653" x2="256" y2="653" stroke="#87B9B2" stroke-width="1.8"/>
  <rect x="256" y="624" width="124" height="58" fill="#16263A" stroke="#E5EFF5" stroke-width="1.4"/>
  <text x="318" y="658" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">Positing o₁</text>
  <line x1="380" y1="653" x2="420" y2="653" stroke="#87B9B2" stroke-width="1.8"/>
  <rect x="420" y="624" width="124" height="58" fill="#263B54" stroke="#87B9B2" stroke-width="1.6"/>
  <text x="482" y="658" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" fill="#F0F6FA">Border B_o (A3)</text>
  <text x="614" y="658" text-anchor="middle" font-family="ui-monospace,monospace" font-size="14" fill="#87B9B2">⊥ No ω-∞</text>
  <line x1="544" y1="653" x2="572" y2="653" stroke="#48827E" stroke-width="2.6"/>

  <text x="370" y="720" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#E5EFF5">Perry (1979) · Lewis (1979) de se + Shoemaker (1968) Immunity to Misidentification:</text>
  <text x="370" y="750" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">↓o ( @_i [ Situated(o, H_o) ∧ Anstoß(Ext_o, B_o) ] )  ⊢  ¬ReducibleTo3rdPerson</text>

  <rect x="58" y="810" width="624" height="144" fill="#16263A" stroke="#48827E" stroke-width="1.5"/>
  <text x="370" y="842" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F0F6FA">MODAL SYNTAX GUARD AGAINST BARCAN COLLAPSE (APPENDIX E)</text>
  <text x="92" y="876" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">• Actualist E(o):</text>
  <text x="236" y="876" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Quantifiers range over world domain D(w), allowing D(w₀) = ∅.</text>
  <text x="92" y="908" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">• Non-Rigid =_w:</text>
  <text x="236" y="908" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Composite observers persist via world-indexed equivalence without S5 rigid necessity.</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="2" fill="#8B9FAF">FIG. 1a.1 · ESSENTIAL INDEXICALS &amp; FICHTE ANSTOß LIMIT (§1a)</text>
</svg>`
  },
  {
    id: 'fig-4-2',
    figureNumber: 'Figure 4.2',
    anchorChapter: 4,
    title: 'Fourfold Quantum Measurement-Cut Taxonomy Mapped to Table 4.0 & Axiom A3',
    caption:
      'Comparative structural diagram contrasting Bohr’s epistemic–pragmatic setup cut (§16), von Neumann’s Hilbert Process I/II partition (§17), Heisenberg’s movable cut (Eq. 4.1 covariance), and Rovelli’s bipartite relational interaction cut (§21) under Axiom A3.',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fourfold Quantum Measurement Cut Taxonomy Engraving">
  <defs>
    <radialGradient id="f42-bg" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f42-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.85" opacity="0.45"/>
    </pattern>
    <pattern id="f42-cut" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#48827E" stroke-width="0.9" opacity="0.45"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f42-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 4 · TABLE 4.0 CUT TAXONOMY (§§16–21)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1" fill="#F0F6FA">FOURFOLD QUANTUM CUT ARCHITECTURE</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <!-- I. Bohr Slit Shutter & Classical Dial -->
  <rect x="54" y="144" width="632" height="162" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="60" y="150" width="620" height="150" fill="url(#f42-hatch)" opacity="0.22"/>
  <text x="80" y="176" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">I. BOHR EPISTEMIC–PRAGMATIC CUT (§16)</text>

  <rect x="80" y="194" width="234" height="92" fill="#08182E" stroke="#E5EFF5" stroke-width="1.4"/>
  <!-- Wave Propagation to Double-Slit Aperture -->
  <path d="M 96 240 Q 112 220 128 240 T 160 240 T 192 240" fill="none" stroke="#87B9B2" stroke-width="1.6"/>
  <path d="M 96 240 Q 112 260 128 240 T 160 240 T 192 240" fill="none" stroke="#51677B" stroke-width="1.1" stroke-dasharray="3 2"/>
  <text x="228" y="228" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#F0F6FA">Quantum Object</text>
  <text x="228" y="248" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">[Ext_o]</text>
  <text x="197" y="274" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11" fill="#BFD0DA">Non-disturbance indivisibility</text>

  <!-- Hatched Diaphragm Wall Cut -->
  <rect x="330" y="190" width="16" height="100" fill="url(#f42-cut)" stroke="#87B9B2" stroke-width="1.5"/>
  <line x1="338" y1="190" x2="338" y2="290" stroke="#F0F6FA" stroke-width="1.5" stroke-dasharray="6 3"/>

  <rect x="362" y="194" width="298" height="92" fill="#14335A" stroke="#87B9B2" stroke-width="1.6"/>
  <!-- Engraved Classical Pointer Dial -->
  <circle cx="406" cy="240" r="24" fill="#08182E" stroke="#E5EFF5" stroke-width="1.4"/>
  <path d="M 388 240 A 18 18 0 0 1 424 240" fill="none" stroke="#87B9B2" stroke-width="1.2"/>
  <line x1="406" y1="240" x2="418" y2="226" stroke="#F0F6FA" stroke-width="1.8"/>
  <text x="540" y="232" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#F0F6FA">Classical Frame [Inside_o / A1]</text>
  <text x="540" y="258" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#E5EFF5">Condition for unambiguous predicates</text>

  <!-- II. von Neumann Unitary Helix & Luders Prism Partition -->
  <rect x="54" y="322" width="632" height="162" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="60" y="328" width="620" height="150" fill="url(#f42-hatch)" opacity="0.22"/>
  <text x="80" y="354" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">II. VON NEUMANN PROCESS I / II PARTITION (§17)</text>

  <rect x="80" y="372" width="286" height="92" fill="#08182E" stroke="#E5EFF5" stroke-width="1.4"/>
  <path d="M 96 420 Q 112 396 128 420 T 160 420 T 192 420 T 224 420" fill="none" stroke="#87B9B2" stroke-width="1.8"/>
  <text x="236" y="408" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#F0F6FA">H_S ⊗ H_A · Process 2</text>
  <text x="223" y="450" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11" fill="#BFD0DA">Continuous unitary propagation</text>

  <!-- Beveled Projection Prism -->
  <polygon points="392,370 406,418 392,466 378,418" fill="#12373A" stroke="#F0F6FA" stroke-width="1.6"/>

  <rect x="422" y="372" width="238" height="92" fill="#14335A" stroke="#E5EFF5" stroke-width="1.6"/>
  <rect x="438" y="388" width="14" height="14" fill="#08182E" stroke="#87B9B2" stroke-width="1.2"/>
  <rect x="438" y="408" width="14" height="14" fill="#87B9B2" stroke="#F0F6FA" stroke-width="1.2"/>
  <rect x="438" y="428" width="14" height="14" fill="#08182E" stroke="#87B9B2" stroke-width="1.2"/>
  <text x="554" y="408" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#F0F6FA">H_O · Lüders Process 1</text>
  <text x="554" y="434" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="11.5" fill="#E5EFF5">Discrete Boolean algebra Σ_o</text>

  <!-- III. Heisenberg Calibrated Vernier Micrometer Cut Rail -->
  <rect x="54" y="500" width="632" height="162" fill="#0B203B" stroke="#87B9B2" stroke-width="1.6"/>
  <rect x="60" y="506" width="620" height="150" fill="url(#f42-hatch)" opacity="0.22"/>
  <text x="80" y="532" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">III. HEISENBERG MOVABLE CUT &amp; EQ. (4.1) COVARIANCE (§17)</text>

  <rect x="92" y="564" width="556" height="44" fill="#08182E" stroke="#51677B" stroke-width="1.3"/>
  <line x1="112" y1="586" x2="628" y2="586" stroke="#8B9FAF" stroke-width="2"/>
  <line x1="160" y1="576" x2="160" y2="596" stroke="#51677B" stroke-width="1.2"/>
  <line x1="200" y1="576" x2="200" y2="596" stroke="#51677B" stroke-width="1.2"/>
  <line x1="280" y1="576" x2="280" y2="596" stroke="#51677B" stroke-width="1.2"/>
  <line x1="320" y1="576" x2="320" y2="596" stroke="#51677B" stroke-width="1.2"/>
  <line x1="360" y1="576" x2="360" y2="596" stroke="#51677B" stroke-width="1.2"/>
  <line x1="460" y1="576" x2="460" y2="596" stroke="#51677B" stroke-width="1.2"/>
  <line x1="500" y1="576" x2="500" y2="596" stroke="#51677B" stroke-width="1.2"/>
  <line x1="540" y1="576" x2="540" y2="596" stroke="#51677B" stroke-width="1.2"/>

  <circle cx="240" cy="586" r="10" fill="#14335A" stroke="#E5EFF5" stroke-width="2"/>
  <text x="240" y="558" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#BFD0DA">Cut c₁</text>
  <line x1="254" y1="586" x2="404" y2="586" stroke="#87B9B2" stroke-width="2.4" stroke-dasharray="5 3"/>
  <circle cx="418" cy="586" r="10" fill="#12373A" stroke="#87B9B2" stroke-width="2"/>
  <text x="418" y="558" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">Cut c₂</text>
  <circle cx="582" cy="586" r="11" fill="#12373A" stroke="#F0F6FA" stroke-width="2.2"/>
  <text x="582" y="558" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" font-weight="700" fill="#F0F6FA">∃c_end (A3)</text>
  <text x="370" y="638" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">P(x | c₁) = P(x | c₂)  [Covariant Marginals; Halted at Bounded Register N]</text>

  <!-- IV. Rovelli Bipartite Causal Diamond & Type I Collar -->
  <rect x="54" y="678" width="632" height="162" fill="#0B203B" stroke="#48827E" stroke-width="1.8"/>
  <rect x="60" y="684" width="620" height="150" fill="url(#f42-hatch)" opacity="0.22"/>
  <text x="80" y="710" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">IV. ROVELLI RELATIONAL INTERACTION CUT (§21 &amp; §35)</text>

  <polygon points="184,724 228,770 184,816 140,770" fill="#14335A" stroke="#E5EFF5" stroke-width="1.6"/>
  <circle cx="184" cy="770" r="24" fill="#08182E" stroke="#87B9B2" stroke-width="1.3"/>
  <text x="184" y="775" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">S₁ (O₁)</text>

  <line x1="228" y1="770" x2="512" y2="770" stroke="#87B9B2" stroke-width="2.2"/>
  <rect x="292" y="736" width="156" height="68" fill="url(#f42-cut)" stroke="#87B9B2" stroke-width="1.8"/>
  <rect x="298" y="742" width="144" height="56" fill="#08182E" opacity="0.88" stroke="#48827E" stroke-width="1.1"/>
  <text x="370" y="766" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12.5" font-weight="700" fill="#F0F6FA">Type I Collar N</text>
  <text x="370" y="788" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Lemma 35.1 (A3 Split)</text>

  <polygon points="556,724 600,770 556,816 512,770" fill="#14335A" stroke="#87B9B2" stroke-width="1.6"/>
  <circle cx="556" cy="770" r="24" fill="#08182E" stroke="#E5EFF5" stroke-width="1.3"/>
  <text x="556" y="775" text-anchor="middle" font-family="ui-monospace,monospace" font-size="13" font-weight="700" fill="#F0F6FA">S₂ (O₂)</text>

  <!-- Unified Synthesis Plaque -->
  <rect x="54" y="858" width="632" height="104" fill="#16263A" stroke="#48827E" stroke-width="1.6"/>
  <text x="370" y="896" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" fill="#F0F6FA">Unified Synthesis: Cut-shift covariance holds precisely when Doplicher–Longo–Buchholz</text>
  <text x="370" y="924" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">proper split M(O₁) ⊊ N ⊊ M(O₂)′ secures a discrete non-trivial Boolean record algebra Σ_o.</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 4.2 · QUANTUM MEASUREMENT-CUT TAXONOMY (TABLE 4.0, §§16–21)</text>
</svg>`
  },
  {
    id: 'fig-8-3',
    figureNumber: 'Figure 8.3',
    anchorChapter: 8,
    title: 'Three Independent Non-A1–A4 Clustering Axes Auditing the 32-Position Matrix',
    caption:
      'Orthogonal classification grid mapping all 32 historical observer-frameworks along (i) primary textual genre, (ii) historical epoch (1781–2023), and (iii) native formal/empirical apparatus independently of Axioms A1–A4, proving non-circular convergence into Σ_Obs (§38 & Table 8.1).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three Independent Non-A1-A4 Clustering Axes Engraving">
  <defs>
    <radialGradient id="f83-bg" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f83-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.45"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f83-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 8 · NON-CIRCULAR TAXONOMIC AXES (§38)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1" fill="#F0F6FA">THREE NON-A1–A4 CLUSTERING AXES</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <rect x="54" y="152" width="632" height="118" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="158" width="620" height="106" fill="url(#f83-hatch)" opacity="0.22"/>
  <circle cx="88" cy="211" r="18" fill="#14335A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="88" y="216" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#F0F6FA">I</text>
  <text x="122" y="188" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">AXIS 1 · PRIMARY TEXTUAL METHODOLOGY / GENRE</text>
  <text x="122" y="218" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#E5EFF5">Transcendental Critique (§§2–9)  |  Genealogical Deconstruction (§§10–15a)</text>
  <text x="122" y="246" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#87B9B2">Operator/Relational Physics (§§16–27)  |  Cybernetic/Enactive Biology (§§28–33)</text>

  <rect x="54" y="288" width="632" height="118" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="294" width="620" height="106" fill="url(#f83-hatch)" opacity="0.22"/>
  <circle cx="88" cy="347" r="18" fill="#14335A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="88" y="352" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#F0F6FA">II</text>
  <text x="122" y="324" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">AXIS 2 · HISTORICAL EPOCH &amp; CITATION LINEAGE</text>
  <text x="122" y="354" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#E5EFF5">1781–1945 (Kant–Husserl–Merleau-Ponty) | 1960–1997 (Derrida–Foucault–Marion)</text>
  <text x="122" y="382" text-anchor="start" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">1927–2023 (Bohr–von Neumann–Rovelli)    | 1957–2013 (Foerster–Maturana–Friston)</text>

  <rect x="54" y="424" width="632" height="118" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="430" width="620" height="106" fill="url(#f83-hatch)" opacity="0.22"/>
  <circle cx="88" cy="483" r="18" fill="#14335A" stroke="#87B9B2" stroke-width="1.4"/>
  <text x="88" y="488" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#F0F6FA">III</text>
  <text x="122" y="460" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">AXIS 3 · NATIVE FORMAL / EMPIRICAL APPARATUS</text>
  <text x="122" y="490" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#E5EFF5">Epoché / Bernau Diagrams  |  Signifier Bar &amp; Panopticon Geometry</text>
  <text x="122" y="518" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12.5" fill="#87B9B2">Hilbert Factor Cuts &amp; LF Photons  |  Eigenbehavior Fixed Points &amp; Markov Graphs</text>

  <rect x="54" y="564" width="632" height="394" fill="#14335A" stroke="#48827E" stroke-width="1.9"/>
  <text x="370" y="598" text-anchor="middle" font-family="Georgia,serif" font-size="16" font-weight="700" fill="#F0F6FA">NON-CIRCULAR CONVERGENCE ONTO Σ_Obs (TABLE 8.1 AUDIT)</text>
  <line x1="88" y1="614" x2="652" y2="614" stroke="#51677B" stroke-width="1"/>

  <rect x="86" y="638" width="264" height="68" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.5"/>
  <text x="218" y="666" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Phenomenology (8 positions)</text>
  <text x="218" y="690" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">6 ✓ Full · Henry A4a · Levinas Excl_Eth</text>

  <rect x="390" y="638" width="264" height="68" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.5"/>
  <text x="522" y="666" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Post-Structuralism (6 + §15a)</text>
  <text x="522" y="690" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">5 Role(Obs) Converge · Marion Excl_Sat</text>

  <rect x="86" y="726" width="264" height="68" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.5"/>
  <text x="218" y="754" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Orthodox Quantum (5 positions)</text>
  <text x="218" y="778" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">Bohr · vN · Wigner · Everett · Wheeler</text>

  <rect x="390" y="726" width="264" height="68" fill="#0B203B" stroke="#8B9FAF" stroke-width="1.5"/>
  <text x="522" y="754" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Relational Quantum (7 positions)</text>
  <text x="522" y="778" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">RQM · QBism · FOH · RBW (M_~A4)</text>

  <rect x="196" y="814" width="348" height="68" fill="#12373A" stroke="#F0F6FA" stroke-width="1.7"/>
  <text x="370" y="842" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="13" font-weight="700" fill="#F0F6FA">Systems Biology &amp; Cognitive Science (6 pos.)</text>
  <text x="370" y="866" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" fill="#87B9B2">6 ✓ Across Eigenbehavior · Blanket · PSM</text>

  <text x="370" y="914" text-anchor="middle" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">Because Axes 1–3 partition thinkers independently of {A1–A4}, shared projection onto Σ_Obs</text>
  <text x="370" y="936" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" fill="#87B9B2">is an empirical-structural invariant across traditions rather than circular clustering.</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 8.3 · THREE NON-A1–A4 CLUSTERING AXES (§38 &amp; TABLE 8.1)</text>
</svg>`
  },
  {
    id: 'fig-9-3',
    figureNumber: 'Figure 9.3',
    anchorChapter: 9,
    title: 'Five-Discipline Transformation Architecture Closing the Observer Monograph',
    caption:
      'Concluding synthesis blueprint summarizing how Axioms A1–A4 and faithful SIT functors transform Phenomenology, Post-Structuralism, Quantum Foundations, Systems Biology/Cognitive Science, and Philosophy of Science while marking scope boundaries Excl_Eth and Excl_Sat (§43).',
    svgMarkup: `<svg viewBox="0 0 740 1046" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Five-Discipline Transformation Architecture Engraving">
  <defs>
    <radialGradient id="f93-bg" cx="50%" cy="38%" r="68%">
      <stop offset="0%" stop-color="#0F294A"/>
      <stop offset="70%" stop-color="#08182E"/>
      <stop offset="100%" stop-color="#040C17"/>
    </radialGradient>
    <pattern id="f93-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#3B5B80" stroke-width="0.9" opacity="0.45"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="740" height="1046" fill="#08182E"/>
  <rect x="0" y="0" width="740" height="1046" fill="url(#f93-bg)"/>
  <rect x="20" y="20" width="700" height="1006" fill="none" stroke="#35485B" stroke-width="1"/>
  <rect x="28" y="28" width="684" height="990" fill="none" stroke="#51677B" stroke-width="1.4"/>
  <path d="M 28 54 A 26 26 0 0 0 54 28 M 686 28 A 26 26 0 0 0 712 54 M 28 992 A 26 26 0 0 1 54 1018 M 686 1018 A 26 26 0 0 1 712 992" fill="none" stroke="#87B9B2" stroke-width="1.3"/>

  <text x="370" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" letter-spacing="3.2" fill="#87B9B2">CHAPTER 9 · FIVE-DISCIPLINE TRANSFORMATIONS (§43)</text>
  <text x="370" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="24" font-weight="700" letter-spacing="1" fill="#F0F6FA">DISCIPLINARY OUTCOMES OF SIT &amp; A1–A4</text>
  <line x1="92" y1="122" x2="354" y2="122" stroke="#48827E" stroke-width="1.3"/>
  <polygon points="370,116 378,122 370,128 362,122" fill="#87B9B2"/>
  <line x1="386" y1="122" x2="648" y2="122" stroke="#48827E" stroke-width="1.3"/>

  <rect x="54" y="150" width="632" height="134" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="156" width="620" height="122" fill="url(#f93-hatch)" opacity="0.22"/>
  <text x="82" y="184" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">I. PHENOMENOLOGY · FORMAL SOUNDNESS &amp; TIME RECONSTRUCTION</text>
  <text x="82" y="212" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">• Hybrid varying-domain S4 semantics ⟨W, R, D(w), E⟩ blocking BF/CBF (Prop. E.1)</text>
  <text x="82" y="238" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">• Closed 13-relation Allen rational reconstruction of Husserl Bernau living present</text>
  <text x="82" y="264" text-anchor="start" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Gains empirical binding &amp; TOJ bounds (TBW 100–3000 ms vs. τ_min 20–100 ms)</text>

  <rect x="54" y="300" width="632" height="134" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="306" width="620" height="122" fill="url(#f93-hatch)" opacity="0.22"/>
  <text x="82" y="334" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">II. POST-STRUCTURALISM · NON-CIRCULAR SCOPE BOUNDARIES</text>
  <text x="82" y="362" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">• Bridge §15a separates Role(Obs) anti-presence constraints (Derrida–Foucault–Lacan)</text>
  <text x="82" y="388" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">• Preserves Levinas ethical overflow (Excl_Eth) &amp; Marion capacity excess (Excl_Sat)</text>
  <text x="82" y="414" text-anchor="start" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Prevents assimilating ethical or saturated anomalies into flat epistemic parity</text>

  <rect x="54" y="450" width="632" height="134" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="456" width="620" height="122" fill="url(#f93-hatch)" opacity="0.22"/>
  <text x="82" y="484" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">III. QUANTUM FOUNDATIONS · NO-GO WITNESS &amp; SPLIT CUTS</text>
  <text x="82" y="512" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">• No-Go Theorem 5.1 proves P(r=m) ≥ 2F−1 and V_coh ≤ 2√(F(1−F)) across cuts</text>
  <text x="82" y="538" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">• Lemma 35.1 anchors Boolean records Σ_o inside Doplicher–Longo–Buchholz Type I N</text>
  <text x="82" y="564" text-anchor="start" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Distinguishes bare RQM links from dissipative irreversible IGUS observers (A3+A4)</text>

  <rect x="54" y="600" width="632" height="134" fill="#0B203B" stroke="#87B9B2" stroke-width="1.7"/>
  <rect x="60" y="606" width="620" height="122" fill="url(#f93-hatch)" opacity="0.22"/>
  <text x="82" y="634" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">IV. SYSTEMS &amp; COGNITIVE SCIENCE · TOPOLOGICAL DEMARCATION</text>
  <text x="82" y="662" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">• Separates 1972 autopoietic production from 2013 Friston blankets (μ ⊥ η | B_o)</text>
  <text x="82" y="688" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#E5EFF5">• Explains phenomenal transparency (Metzinger) as structural signature of A3 blind spot</text>
  <text x="82" y="714" text-anchor="start" font-family="ui-monospace,monospace" font-size="11" fill="#87B9B2">Tests spatial collar decay I(μ:η|B_o) cleanly apart from FOH negentropy τ_coh</text>

  <rect x="54" y="750" width="632" height="204" fill="#12373A" stroke="#48827E" stroke-width="1.9"/>
  <text x="82" y="782" text-anchor="start" font-family="Georgia,serif" font-size="15.5" font-weight="700" fill="#F0F6FA">V. PHILOSOPHY OF SCIENCE · RELATIVIZED A PRIORI VERIFICATION</text>
  <text x="82" y="814" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#F0F6FA">• Main-text Theorem 7.0 Kripke countermodels (M_~A1..M_~A4) prove exact 4-axiom minimality</text>
  <text x="82" y="842" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#F0F6FA">• Appendix D shallow Lean 4 embedding + Gentzen/Fitch trees establish full auditability</text>
  <text x="82" y="870" text-anchor="start" font-family="ui-sans-serif,sans-serif" font-size="12" fill="#F0F6FA">• Faithful functors Phen, Quant, Sys ↪ Σ_Obs defeat reductionism &amp; Duhem–Quine holism</text>
  <line x1="82" y1="894" x2="658" y2="894" stroke="#48827E" stroke-width="1"/>
  <text x="370" y="924" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12" font-weight="700" fill="#87B9B2">Obs(o) ≡ Situated Horizon H_o (A1) + Parity (A2) + Split Collar B_o (A3) + Thick Now I_now (A4)</text>

  <text x="370" y="998" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11.5" letter-spacing="2" fill="#8B9FAF">FIG. 9.3 · FIVE-DISCIPLINE VERDICT &amp; RESEARCH PROGRAM (§43)</text>
</svg>`
  }
];
