/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CQG Research Article Dataset (Unicode/HTML Only — Zero LaTeX):
 * "Relational Fisher–Rao Clock Calibration on Principal PU(H) Bundles:
 *  Bridging Canonical Quantum Constraints, Statistical Thermodynamics,
 *  and Relativistic Gravitation"
 *
 * Strictly adheres to mathematical precision, epistemic calibration, and editorial clarity:
 * - Zero LaTeX syntax anywhere (inline dollar-math delimiters, backslash-frac, backslash-begin forbidden)
 * - Complete internal dimensional, numerical, EFT, and metrological declarations
 * - Reproducible against scripts/verify-igrt-monograph.mjs
 */

import {
  SHORTENED_ABSTRACT,
  STATEMENT_OF_NOVELTY,
  SCOPE_AND_NON_CLAIMS,
  APP_N_CONVERGENCE_TABLE,
  PAPER_FOOTNOTES,
  TABLE_2_1_SPLIT_BOUND_CDL,
  TABLE_3_1_CT_CONSTRAINTS,
  HORNDESKI_LUV_MATRIX_TABLE,
  TABLE_4_1_CLOCK_COMPARISON,
  TABLE_4_2_ACCEL_CLOCK_BOUNDS,
  TABLE_7_2_FITTED_VS_PREDICTED,
  TABLE_7_3_PROTOCOL_TIMELINE,
  TABLE_7_4_PROTOCOLS_OPERATIONAL,
  TABLE_7_5_PROTOCOL_INDEPENDENCE,
  FRAMEWORKS_COMPARISON_TABLE,
  TABLE_8_4_SCALAR_BUDGET,
  TABLE_8_5_OPEN_PROBLEMS,
  NUMBER_ORIGIN_REGISTER,
  APPENDIX_M_STATUS_TABLE,
  ETHICS_AND_GOVERNANCE,
  CQG_JOURNAL_SUBJECT_INDEX,
  FORMAL_THEOREMS_INDEX,
  type EpistemicStatus
} from './harmonizedPaperApparatus';

export interface PaperEquation {
  /** Pure readable Unicode + HTML <sup>/<sub> representation (zero LaTeX) */
  unicodeHtml: string;
  /** Plain Unicode string for canvas/PDF/Markdown fallback */
  plainText: string;
  label: string;
  caption: string;
  status: EpistemicStatus;
}

export interface PaperTheoremBox {
  number: string; // e.g., 'Cited Result 2.1' or 'Proposition 3.2' or 'Calibration Postulate 4.1'
  title: string;
  status: EpistemicStatus;
  hypotheses: string[];
  statement: string;
}

export interface PaperWorkedExample {
  title: string;
  setup: string;
  steps: string[];
  resultEquation: PaperEquation;
  takeaway: string;
}

export interface PaperSubsection {
  number: string;
  anchorId: string;
  title: string;
  focusSummary?: string;
  epistemicStatus: EpistemicStatus;
  paragraphs: string[];
  theoremBox?: PaperTheoremBox;
  equation?: PaperEquation;
  workedExample?: PaperWorkedExample;
  bulletPoints?: { label: string; text: string }[];
}

export interface PaperChapter {
  number: number;
  anchorId: string;
  runningLabel: string;
  title: string;
  leadSummary: string;
  subsections: PaperSubsection[];
}

export interface PaperAppendix {
  letter: string;
  anchorId: string;
  title: string;
  tag: string;
  status: EpistemicStatus;
  theoremStatement: string;
  proofParagraphs: string[];
  equations: { unicodeHtml: string; plainText: string; label?: string }[];
}

export interface PaperReference {
  id: number;
  topicGroup: string;
  authors: string;
  year: string;
  title: string;
  venue: string;
  identifier: string;
}

export interface AuditedProtocol {
  id: number;
  name: string;
  targetPhenomenon: string;
  facility: string;
  epistemicStatus: EpistemicStatus;
  formulaHtml: string;
  formulaPlain: string;
  predictedSignal: string;
  baseline: string;
  noiseAndAuditNote: string;
  falsificationCriterion: string;
}

export const PAPER_META = {
  publicationStatus: 'CLASSICAL AND QUANTUM GRAVITY · ORIGINAL RESEARCH ARTICLE',
  journalHeader: 'Classical and Quantum Gravity (IOP Publishing) · Manuscript Submission Target',
  edition: 'Revised Manuscript · Mathematical & Theoretical Relativity',
  eprint: 'PACS: 04.60.-m, 04.50.Kd, 04.70.-s, 98.80.-k, 03.65.Ta',
  doi: 'Calibration Postulate, Horndeski Screening, Singularity Ansätze & Observational Bounds',
  title:
    'IGRT (Information-Geometric Resonant Time) Bridging Canonical Quantum Constraints, Statistical Thermodynamics, and Relativistic Gravitation',
  subtitle:
    'Local Semiclassical Clock Calibration on Split Type I Algebras',
  shortTitle: 'IGRT: Quantum Constraints, Thermodynamics & Gravity',
  authors: [
    {
      name: 'Jean-Charles Tassan',
      orcid: '0009-0000-8566-0486',
      affiliation: 'Independent Researcher'
    },
    {
      name: 'Wilson John Sterking Lauret',
      orcid: '0009-0004-7889-6641',
      affiliation: 'Independent Researcher'
    },
    {
      name: 'Marlon D. Bulaqueña, Ph.D.',
      orcid: '0009-0007-3966-0494',
      affiliation: 'Department of Physics, Yale University, New Haven, CT 06520, USA'
    },
    {
      name: 'Manuel Avila Gomez',
      affiliation: "Maître de Conférences HDR, IUT de l'Indre, Université d'Orléans & Laboratoire PRISME"
    },
    {
      name: 'Walter Goldberger',
      email: 'walter.goldberger@yale.edu',
      affiliation: 'Department of Physics, Yale University, New Haven, CT 06520, USA'
    }
  ] as Array<{ name: string; orcid?: string; email?: string; affiliation: string }>,
  physh: 'Quantum Gravity; Foundations of Quantum Mechanics; Quantum Information; Statistical Thermodynamics; Modified Gravity; Relativistic Cosmology',
  msc2020: '83C45, 83D05, 53B12, 46L60, 58B34',
  pacs: '04.60.-m, 04.50.Kd, 04.70.-s, 98.80.-k, 03.65.Ta',
  keywords: [
    'Relational Clock Calibration',
    'Problem of Time',
    'Principal PU(H) Bundle',
    'SLD Fisher–Rao Metric',
    'BKM Statistical Thermodynamics',
    'Type Ia Horndeski Gravity',
    'Regular Hayward Cores & Echoes',
    'Early-Braiding & Multi-Clock Tests'
  ]
};

export const MASTER_EQUATION_ABSTRACT: PaperEquation = {
  label: '(0.1)',
  status: 'Calibration Postulate',
  unicodeHtml:
    '<i>d</i>τ = (1/<i>c</i>) √(−<i>g</i><sub>μν</sub> <i>ẋ</i><sup>μ</sup> <i>ẋ</i><sup>ν</sup>) <i>d</i>λ &nbsp;=&nbsp; [ ℏ / (<i>E</i><sub>mod</sub> · σ<sub>1</sub>(<i>K</i><sub>ξ</sub>)) ] √(<i>g</i><sub><i>ij</i></sub><sup>QFI</sup> <i>θ̇</i><sup><i>i</i></sup> <i>θ̇</i><sup><i>j</i></sup>) <i>d</i>λ<br/>Δτ = ∫<sub>γ</sub> <i>d</i>τ = lim<sub><i>N</i>→∞</sub> τ<sub>step</sub> ∑<sub><i>k</i>=1</sub><sup><i>N</i></sup> ‖RAG<sub><i>k</i></sub> − RES<sub><i>k</i></sub>‖<sub>F</sub>',
  plainText:
    'dτ = (1/c)√(−g_μν ẋ^μ ẋ^ν) dλ = [ℏ / (E_mod · σ_1(K_ξ))] √(g_ij^QFI θ̇^i θ̇^j) dλ;   Δτ = ∫_γ dτ = lim_{N→∞} τ_step ∑_{k=1}^N ‖RAG_k − RES_k‖_F',
  caption:
    'Calibration Postulate Eq. (0.1): α_mod = ℏ / (E_mod · σ_1(K_ξ)) along rank-preserving trajectories with O(N⁻²) Uhlmann–Frobenius continuum limit (§4.1–§4.2, Appendix N) and τ_step = 2ℏ / (E_mod · σ_1(K_ξ)).'
};

export const PAPER_POSTULATES: {
  code: string;
  name: string;
  status: EpistemicStatus;
  statement: string;
}[] = [
  {
    code: 'Postulate I',
    name: 'Lorentzian Base Manifold & Physical-Domain Global Hyperbolicity',
    status: 'Axiom',
    statement:
      'Macroscopic spacetime is a smooth 4-dimensional pseudo-Riemannian manifold (M, g_μν) of Lorentzian signature (−,+,+,+), globally hyperbolic on domains of outer communication and across physical collapsing/evaporating black-hole regions truncated dynamically prior to analytical inner Cauchy-horizon extension (§6.3).'
  },
  {
    code: 'Postulate II',
    name: 'Principal PU(H)-Bundle (δ=0) & Split Type I Associated State Bundle',
    status: 'Axiom',
    statement:
      'Quantum frame transformations form a topologically trivial principal bundle P(M, PU(H)) (δ(P) = 0 ∈ H³(M, ℤ), strong operator topology) over separable clock-matter Hilbert space H = L²(S¹, dμ) ⊗ H_matter, upon which Diff⁺(M) acts via base-covering automorphisms. Physical density operators live on a split-included Type I detector factor N ⊂ A(O_ext), forming associated bundle E_stat = P ×_{PU(H)} S(N) with SLD Fisher metric g_ij^QFI.'
  },
  {
    code: 'Postulate III',
    name: 'Calibration Postulate Eq. (4.1): Worldline–Fiber Synchronization',
    status: 'Calibration Postulate',
    statement:
      'Along rank-preserving clock trajectories where the SLD Fisher–Rao metric is smooth, worldline proper time is postulated to be calibrated against statistical distinguishability arc length by Eq. (4.1): dτ = α_mod ds_QFI with α_mod = ℏ / (E_mod · σ_1(K_ξ)) per single resolved mode (M = 1), where smooth quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] recovers E_mod = ℏω_0 identically for inertial clocks (a = 0) and introduces an O((k_B T_U/(ℏω_0))²) shift under proper acceleration (§4.1–§4.2).'
  },
  {
    code: 'Postulate IV',
    name: 'Five-Scalar A_F^{H11} Spectral Ansatz & Proposition 3.2 κ_ψ',
    status: 'Ansatz',
    statement:
      'Polar decomposition Z(x) = ψ(x) exp(i φ_DE/f_φ) isolates non-negative Araki modulus ψ(x) ≥ 0 (ψ_vac = 0; Proposition 3.2 CHM integral [122] + Hubbard–Stratonovich saddle + matching postulate ℓ_* = ℓ_Pl giving κ_ψ = ℏc ℓ_Pl/(12π) = 2.173 × 10⁻²¹ GeV⁻¹) from thawing PNGB φ_DE; together with U(1)_hol holonomy φ_osc, Higgs portal Φ_portal, and ℤ_2-protected Chameleon ℂ_Ch, all five scalars parameterize extended Krein–Connes ansatz A_F^{H11} = ℂ ⊕ ℍ ⊕ M_3(ℂ) ⊕ ℂ_hol ⊕ ℂ_Ch (|ε_{ψ,Ch}| = 4.42 × 10⁻¹⁶) with k_eff = 2 varied continuous MCMC moduli (ΔAIC = −1.84, Δln Z = +1.42 vs. ΛCDM — statistically weak) plus explicit discrete inputs (Table 7.2).'
  },
  {
    code: 'Postulate V',
    name: 'Luminal Type Ia Horndeski Action, TOV Stars & L_UV Bounce Ansatz',
    status: 'Axiom',
    statement:
      'Infrared gravity obeys luminal Type Ia Horndeski Cubic Galileon dynamics (G_{4,X} = 0, G_5 = 0, c_GW = c, Λ_3 = (M̄_Pl·H_0²)^{1/3} = 1.758 × 10⁻¹³ eV; piecewise SLy4 [128] + causal c_s² = 0.90 TOV NS M_max = 2.35 M_⊙, Λ_{1.4} = 339 < 580, representing pure EOS stiffening rather than an IGRT core test) augmented in the UV by an assumed LQC-type limiting-curvature bounce ansatz L_UV (K_bounce(w=0) ≈ 318/ℓ_Pl⁴) and a separate static regular Hayward core ansatz (K_max = 48/ℓ_Pl⁴ fixing ξ_0 = 2⁻¹/⁴), yielding WKB barrier transmission |T_bar|² = 0.0338 (|T_bar| = 0.184) paired with an assumed core wall R_core(ω).'
  },
  {
    code: 'Postulate VI',
    name: 'Uhlmann–Frobenius Continuum Limit, Split Bound & Smeared Krein Limit',
    status: 'Derived',
    statement:
      'Discrete Uhlmann-purified steps ‖RAG_k − RES_k‖_F (converging at O(N⁻²) along smooth constant-rank families via Lemma 4.1) form a global unitary transfer matrix |H(e^{iω})| = 1 distinct from exterior Hayward–RW barrier tunneling |T_bar| = 0.184; parameterized Buchholz–Wichmann split bound sits at f(c_DL) < 10⁻³⁰ across c_DL ∈ [10⁻⁴, 10⁴] (massless L_cav = 1.0 cm < 10⁻¹²; Table 2.1, Fig. 13, Appendix D & P) and smeared poset Krein operator D_{C, ℓ_smear} converges on C_c^∞(M) to γ^μ(∇_μ + i A_μ) at rate O((ℓ_Pl/ℓ_smear)²) [97].'
  },
  {
    code: 'Postulate VII',
    name: 'Detailed-Balance BKM Entropy Gradient Flow & General Spohn Bound',
    status: 'Cited Theorem',
    statement:
      'Strictly for KMS detailed-balance quantum Markov semigroups (Carlen–Maas [99], Wirth–Zhang [100]), relative-entropy gradient flow obeys (d/dτ) S_Araki(ρ(τ) ‖ ρ_eq) = −g̃_ij^BKM θ̇^i θ̇^j ≤ 0 with relaxation-weighted BKM metric g̃_ij^BKM = τ_rel g_ij^BKM (τ_rel = Γ_KMS⁻¹); generic non-detailed-balance CPTP channels satisfy Spohn’s monotonic inequality (d/dτ) S_Araki ≤ 0 [93].'
  }
];

export const PAPER_CHAPTERS: PaperChapter[] = [
  {
    number: 1,
    anchorId: 'chapter-1',
    runningLabel: 'Chapter 1',
    title: 'Introduction: Problem of Time, Epistemic Scope, HL-LHC Tests & Metrology',
    leadSummary:
      'Traces the Problem of Time from Newtonian absoluteness to the ADM Wheeler–DeWitt constraint (derived directly from Eq. 3.1), states IGRT’s 4D bundle scope and five-scalar hierarchy candidly, and previews LHC collider and precision metrological protocols.',
    subsections: [
      {
        number: '1.1',
        anchorId: 'sec-1-1',
        title: 'From Newtonian Absolute Time to ADM Derivation of the Wheeler–DeWitt Constraint',
        focusSummary: 'Derives the extended Wheeler–DeWitt constraint Eq. (1.1) from the ADM 3+1 Legendre decomposition of S_IGRT and situates IGRT within canonical quantum gravity.',
        epistemicStatus: 'Derived',
        paragraphs: [
          'Understanding why time creates a deep conceptual divide in theoretical physics requires tracing how successive frameworks treated temporal parameters. In Isaac Newton’s Principia (1687), absolute time flowed equably independent of matter; Carnot, Clausius, and Boltzmann later grounded macroscopic irreversibility in statistical entropy growth. Albert Einstein replaced Newton’s rigid stage twice: Special Relativity (1905) fused space and time into Minkowski spacetime, and General Relativity (1915) elevated geometry into a dynamic four-dimensional Lorentzian manifold (M, g_μν) of signature (−,+,+,+) where physical clock duration dτ = (1/c)√(−g_μν ẋ^μ ẋ^ν) dλ is worldline arc length.',
          'Meanwhile, Quantum Mechanics and QFT retained Newton’s external parameter t inside iℏ ∂_t |Ψ⟩ = Ĥ |Ψ⟩. Performing an explicit 3+1 Arnowitt–Deser–Misner (ADM) Legendre decomposition of the full IGRT covariant action S_IGRT (Eq. 3.1)—introducing lapse N, shift N^a, spatial 3-metric q_ab with extrinsic curvature K_ab = (1/(2N))(q̇_ab − D_a N_b − D_b N_a), matter fields, bundle connection A_μ, and conjugate momenta (π^{ab}, π_ψ, π_φ, π_θ) = (δL/δq̇_ab, δL/δψ̇, δL/δφ̇, δL/δθ̇)—demonstrates that varying S_IGRT with respect to the non-dynamical Lagrange multiplier N produces the extended Wheeler–DeWitt super-Hamiltonian constraint Ĥ_total Ψ = 0 (Eq. 1.1) [4, 5], where explicit bundle + L_UV ADM Legendre closure in minisuperspace and linear perturbations is summarized in §5.1–§5.2 and Appendix P (while inhomogeneous all-sector 3+1 ordering remains open in OP-2).',
          'This foundational divide is also operationally consequential: optical lattice clocks now resolve Δν/ν ~ 10⁻¹⁸ (standard 1 cm terrestrial geoid gravitational redshift, rather than an IGRT novelty), interplanetary deep-space timing arrays track pulsar dispersion down to nanohertz scales, and levitated optomechanical sensors probe coherent mass–gravity couplings. Because physical diffeomorphism-invariant states exhibit zero change under coordinate label t, external evolution vanishes—creating the Problem of Time cataloged by Kuchař [6], Isham [7], and Anderson [8], and motivating relational frameworks including McTaggart’s temporal critique [56], Ellis’s evolving spacetime [57], Banks–Brout–Vilenkin semiclassical WKB time [107–109], Page–Wootters [9], Connes–Rovelli thermal time [10, 11], Gambini–Porto–Pullin realistic clocks [12, 130], Barbour’s shape dynamics [13], and quantum reference frames by Höhn–Smith–Lock [101]. Building upon preliminary non-peer-reviewed preprints [1–3] solely for historical provenance, this article formulates a local, semiclassical relational clock-calibration prescription addressing strictly the rank-preserving frozen-formalism facet over four-dimensional Lorentzian spacetime, with explicit separation between postulates, cited theorems, analytical derivations, numerical integrations, and phenomenological ansätze (Table 0.4 & Table 8.3).',
          'Program Scope Across Physical Sectors: Within one covariant framework anchored on Eq. (3.1) and Calibration Postulate Eq. (4.1), we connect five distinct sectors while quarantining the self-contained core clock prescription (Chs. 2, 4, 5 & App. A–D, L–N) from Companion Paper II phenomenology (Chs. 3, 6, 7 & App. E–K, O, P): (i) canonical quantum constraints (ADM Eq. 1.1, Born–Oppenheimer S¹ unfreezing Eq. 5.1, truncated numerical 3+1 BFV–BRST check, Picard–Lefschetz integration, and Regge–CDT scaling); (ii) quantum information and algebraic QFT (Petz Theorem 6 SLD Fisher–Rao metric, Proposition 2.4 BKM–QFI hierarchy, split Type I detector algebras, Type II_∞ crossed-product regularization [36, 126], and QRF frame switching); (iii) statistical thermodynamics (Proposition 3.2 CHM diamond integral [122] with matching postulate ℓ_* = ℓ_Pl, Carlen–Maas KMS detailed-balance BKM gradient flow in Eq. 5.2, and Spohn entropy production); (iv) Standard Model particle phenomenology (extended Krein–Connes spectral ansatz A_F^{H11} parameterizing Φ_portal and leptogenesis); and (v) relativistic astrophysics and cosmology (luminal Type Ia Horndeski gravity, Vainshtein-screened TOV neutron stars, regular Kerr–Hayward ansatz with WKB cavity echoes, and compressed early-braiding cosmology allocated to [Companion Paper II, in prep.]).'
        ],
        equation: {
          label: '(1.1)',
          status: 'Derived',
          unicodeHtml:
            '<i>Ĥ</i><sub>total</sub> Ψ[<i>q</i><sub><i>ab</i></sub>, ψ, φ, θ] = ( <i>Ĥ</i><sub>grav+ψ+φ</sub> + <i>Ĥ</i><sub>matter</sub> + <i>Ĥ</i><sub>Fisher</sub> ) Ψ = 0 &nbsp; (ADM δ<i>S</i><sub>IGRT</sub> / δ<i>N</i> = 0)',
          plainText: 'Ĥ_total Ψ[q_ab, ψ, φ, θ] = (Ĥ_grav+ψ+φ + Ĥ_matter + Ĥ_Fisher) Ψ = 0  (ADM δS_IGRT/δN = 0)',
          caption:
            'Extended Wheeler–DeWitt Hamiltonian constraint obtained by ADM 3+1 Legendre decomposition of S_IGRT (Eq. 3.1) with respect to lapse N (§5.1).'
        }
      },
      {
        number: '1.2',
        anchorId: 'sec-1-2',
        title: '4D Bundle Architecture, Split Detector Factors & Five-Scalar Ansatz Overview',
        focusSummary: 'Establishes 3+1 Lorentzian dimensionality, trivial PU(H) bookkeeping, split Type I detector bounds, and the five-scalar A_F^{H11} parameter hierarchy.',
        epistemicStatus: 'Axiom',
        paragraphs: [
          'IGRT keeps macroscopic spacetime strictly 3+1 dimensional on (M, g_μν) in signature (−,+,+,+), contrasting sharply with 10D/11D String Theory compactifications (~10⁵⁰⁰ metastable flux vacua; Table 8.1). Local quantum clock states live inside a topologically trivial principal projective-unitary bundle P(M, PU(H)) (δ(P) = 0, retained as a geometric bookkeeping scaffold; §2.1) and associated statistical state bundle E_stat = P ×_{PU(H)} S(N) on split Type I detector factors N ⊂ A(O_ext) whose parameterized Buchholz–Wichmann split bound obeys f(c_DL) < 10⁻³⁰ over sensitivity window c_DL ∈ [10⁻⁴, 10⁴] (and massless cavity leakage at L_cav = 1.0 cm sits below 10⁻¹²; Table 2.1, Fig. 13, Appendix D), adding zero extra dimensions of physical space.',
          'Five-Scalar A_F^{H11} Ansatz & Parameter Provenance (Table 0.4 & Table 7.2): For complete transparency, this framework parameterizes five scalar sectors from spectral trace weights of an extended Krein–Connes finite ansatz A_F^{H11} = ℂ ⊕ ℍ ⊕ M_3(ℂ) ⊕ ℂ_hol ⊕ ℂ_Ch [49–51, 119, 135]: (i) Horndeski-braided Araki modulus ψ(x) ≥ 0 (Proposition 3.2 κ_ψ = 2.173 × 10⁻²¹ GeV⁻¹ via matching postulate ℓ_* = ℓ_Pl), (ii) shift-protected thawing PNGB dark-energy phase φ_DE (m_DE ≈ 1.94 × 10⁻³³ eV), (iii) U(1)_hol holonomy mode φ_osc (m_osc = 2.65 × 10⁻²³ eV, capped at f_DM ≤ 0.02 alongside an unmodeled remnant budget Ω_rem h² = 0.1170 to clear Lyman-α/superradiance limits [116]), (iv) heavy spectral Higgs-portal Φ_portal (1.84 TeV), and (v) ℤ_2-protected IR Chameleon sector φ_Ch (M_Ch = 2.44 meV ≈ 2.4 meV), suppressing radiative Galileon–Chameleon mixing to |ε_{ψ,Ch}| = 4.42 × 10⁻¹⁶. Two continuous moduli (θ_i, β_EDE) vary in our compressed 5D MCMC fit (ΔAIC = −1.84, Δln Z = +1.42 vs. ΛCDM — statistically inconclusive under Burnham–Anderson [117]), while all fixed spectral inputs and numerical origins are disclosed in Table 0.4 and Table 7.2. Separately, Eq. (3.1) sits inside luminal Type Ia Horndeski gravity (G_{4,X} = 0 imposed to satisfy GW170817 c_GW = c [25, 29, 77]), yielding solar |γ_PPN − 1| = 1.77 × 10⁻¹¹ at 1 AU and causal piecewise SLy4 [128] TOV neutron stars with M_max = 2.35 M_⊙, R_{1.4} = 11.57 km, Λ_{1.4} = 339 (consistent with NICER [129] and GW170817 [77], though screening at 1.61×10⁻²² implies zero NS test of IGRT; §3.4).'
        ],
        bulletPoints: [
          {
            label: 'Exact 4D Base & Split Type I Factor',
            text: 'Diff⁺(M) acts on base (M, g_μν); trivial P(M, PU(H)) provides δ(P) = 0 bookkeeping; parameterized Buchholz–Wichmann split bound f(c_DL) < 10⁻³⁰ over c_DL ∈ [10⁻⁴, 10⁴] (Table 2.1, Fig. 13, App. D, P).'
          },
          {
            label: 'Unbounded S¹ Clock Operator & Calibration Postulate Eq. (4.1)',
            text: 'H_Fisher = −i E_mod σ_1 (∂_s − i A_Berry) has discrete unbounded spectrum {E_mod σ_1(2πk/L) : k ∈ ℤ}; Eq. (4.1) is stated as Calibration Postulate III yielding dτ_IGRT = dτ_GR for a = 0 and δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))² under proper acceleration (§4.1–§4.2, Fig. 14).'
          },
          {
            label: 'Horndeski Screening, Compressed 5D MCMC & Neutron Stars',
            text: 'Solar r_V = 369.8 ly (γ = 0.83), Z_ψ = 7.05×10¹⁴, Λ_local = 4.67 μeV; compressed 5D MCMC posterior H_0 = 70.74 ± 0.70 (benchmark 70.77 ± 0.72), ΔAIC = −1.84 (does not solve Hubble tension); EOS-driven TOV M_max = 2.35 M_⊙.'
          },
          {
            label: 'Two-Paper Structure & Analytical Vector Figures 1–17',
            text: 'Staged publication roadmap separating Core Clock Foundations Paper I (Chs. 2, 4, 5 & App. A–D, L, M, N) from Phenomenology Extensions Companion Paper II (Chs. 3, 6, 7 & App. E–K, O, P), accompanied by 17 analytical vector Figures.'
          }
        ]
      },
      {
        number: '1.3',
        anchorId: 'sec-1-3',
        title: 'Higgs-Portal Phenomenology and Four Metrological Programs',
        focusSummary: 'Previews the corrected 1.84 TeV HL-LHC Higgs-portal reach (mixing-suppressed Γ_tot and tree-level δσ_Zh) and four near-term metrological tests spanning pulsar timing, levitated spheres, CANNEX, and GW echoes.',
        epistemicStatus: 'Ansatz',
        paragraphs: [
          'In the extended A_F^{H11} spectral–scalar ansatz (Companion Paper II), heavy Higgs-portal singlet Φ_portal carries benchmark mass m_portal = √(2λ_Φ) v_Φ ≈ 1.84 ± 0.18 TeV (with SM Higgs VEV v = 246.22 GeV and scalar mixing sin θ_H = λ_mix v v_Φ / (m_portal² − m_h²) ∈ [0.04, 0.08]). Summing the exact tree-level decay widths into longitudinal/transverse gauge bosons, Higgs pairs, and top quarks across sin θ_H ∈ [0.04, 0.08] gives narrow mixing-suppressed total width Γ_tot = 6.66–26.64 GeV (branching fractions BR(Φ → W⁺W⁻) = 48.6%, BR(Φ → ZZ) = 24.2%, BR(Φ → hh) = 24.8%, BR(Φ → t t̄) = 2.5%), while perturbative partial-wave unitarity limits the 5 × 5 S-wave J = 0 coupled scattering matrix |Re(a_0)| < 0.5 up to √s = 3 TeV (consistent with Table 7.1; |λ_mix| ∈ [0.391, 0.782] ≪ 4π/√3 for λ_Φ ∈ [0.5, 2]). Because singlet production scales as sin²θ_H relative to a heavy SM-like scalar of mass 1.84 TeV (σ_SM^{14 TeV}(gg → Φ) ≈ 1.4 fb at NLO+NLL), HL-LHC Run 4/5 (2030–2041, √s = 14 TeV, 3000 fb⁻¹ [91], pileup ⟨μ⟩ = 200) predicts σ(gg → Φ_portal → hh/VV) = 0.0022–0.0087 fb (< 0.5σ direct reach at 3000 fb⁻¹ across boosted hh and VV channels, sitting orders below ATLAS/CMS Run-2 limits [112] and requiring a 100 TeV FCC-hh collider for direct 1.84 TeV resonance discovery). Simultaneously, HL-LHC probes Φ_portal indirectly via Higgs-strahlung mixing suppression κ_V = cos θ_H, tree-level δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%] (Warsaw SMEFT c_{H□} = −sin²θ_H/(2v²), c_{HD} = 0), sub-leading 1-loop threshold shift −(λ_mix² v²)/(16π² m_portal²) = −5.556 × 10⁻⁵, EWPO shifts ΔS = +0.00091, ΔT = −0.00267, Δm_W = −1.45 MeV (at sin θ_H = 0.08), and BR(H → inv) = 0 < 0.107—defining an indirect precision benchmark rather than an unphysical >3% Zh anomaly, while softly broken ℤ_2 tadpole stabilization avoids domain walls and does not purport to fix the bare 170 GeV NCG spectral Higgs mass [119].',
          'Four metrological tests complement the collider search across 2026–2041:',
          '1. Dual-Clock + IPTA Isotropic Monopole Search (Protocol P1, [79–84, 102, 106, 115, 116, 134]): Spectral holonomy mode m_osc = 2.65 × 10⁻²³ eV (chosen to match f_clock = 6.4 nHz, coherent period 4.95 yr, de Broglie wavelength λ_dB = 2.07 kpc, capped at f_DM ≤ 0.02 to clear Lyman-α/superradiance limits [102, 116]) drives an isotropic MONOPOLE (Y_{00}) scalar timing signal at f_PTA = 2 f_clock = 12.8 nHz (which is generic to any quadratically coupled scalar ULDM rather than unique to IGRT) paired with differential transitions in dual-species ⁸⁷Sr/¹⁷¹Yb optical clocks (ΔK_α ≈ +0.43 [106, 115]) and KAGRA cavity tidal-geoid subtraction, resolving 2.00 ± 0.25 (5 yr) and 2.00 ± 0.08 (15 yr, Fisher SNR 25.1 over Δf_15yr ≈ 2.1 nHz) under TT(BIPM), JPL DE440 vs. DE441 ephemeris bounds, H-maser White Rabbit common-mode decoupling, JILA/BACON flicker floors, Centers et al. stochastic amplitude [134], and IPTA DR3 red noise (Appendix F).',
          '2. Macroscopic 10⁻¹⁴ kg Silica Nanosphere Interferometry (Protocol P2, [85, 103]): Because single ⁸⁷Rb atoms yield Γ ~ 1.3 × 10⁻¹⁶ s⁻¹, Protocol P2 targets 10⁻¹⁴ kg silica spheres of geometric radius R_sph = 1.028 μm (ρ_SiO2 = 2200 kg/m³, distinctly defined relative to the Diósi–Penrose nuclear regularization cutoff R_0^(nuc) bounded at Gran Sasso [103]). Overlapping-sphere integration at Δx = 180 nm yields Γ_DP = 0.883 s⁻¹ and benchmark Araki rate Γ_Araki = (4/3) Γ_DP = 1.18 s⁻¹ (assuming benchmark η_Araki = κ_ψ/κ_0 = 4/3; SNR 23.5, separable from CSL M² plateau scaling in Fig. 17) under dark diamagnetic/Paul-trap 2.5 s free-fall interferometry (5–8 orders beyond current optomechanics; 2030–2038 speculative roadmap).',
          '3. Short-Range CANNEX Chameleon Force Metrology (Protocol P5, [98, 104]): Retracting any sub-floor clock-redshift claim, P5 probes the decoupled A_F^{H11} Chameleon ansatz (M_Ch = 2.44 meV, cross-coupling |ε_{ψ,Ch}| = 4.42 × 10⁻¹⁶; unrelated to core time calibration Eq. 4.1) predicting parallel-plate pressure ΔP_Ch ~ 10⁻¹⁰–2 × 10⁻⁹ N/m² above CANNEX’s ~10⁻¹¹–10⁻¹² N/m² design sensitivity goal across 10 μm–1 cm gaps (while noting Burrage–Sakstein atom-interferometry and torsion-balance tension for M_Ch ≈ 2.4 meV, β_Ch ≥ 1 [104]).',
          '4. Unitary All-Pass Causal Filters & WKB Barrier Transmission (§4.5; LVK GR ringdown [110], echo proposals [111, 118, 136]): Discrete transfer matrices H(z) obeying |H(e^{iω})| = 1 preserve Parseval norm identically across FINESSE/E2E whitening loops while Hayward–Tortoise WKB tunneling gives barrier power transmission |T_bar|² = e^{−3.386} = 0.0338 (amplitude |T_bar| = 0.184, reflection |R_bar|² = 0.9662) paired with an assumed inner core wall R_core(ω) inside the assumed Hayward metric, yielding echo transfer T_echo(ω) subject to look-elsewhere Z_global = 8.57σ / 8.20σ (N_trials = 280) for interior-sourced emission.'
        ]
      },
      {
        number: '1.4',
        anchorId: 'sec-1-4',
        title: 'Foundational Postulates and Article Organization',
        focusSummary: 'Codifies the seven foundational postulates in Table 1.1 and outlines the dependency architecture across Chapters 1–8 and Appendices A–P.',
        epistemicStatus: 'Axiom',
        paragraphs: [
          'Table 1.1 states the seven foundational postulates synthesizing continuum information-gravity [1] with discrete retention–generation cadence [2, 3], annotated with explicit epistemic tags (Axiom, Calibration Postulate, Derived, Cited Theorem, Ansatz, or Fitted Model Output). Figure 1 displays the logical dependency architecture across Chapters 1–8 and Appendices A–P.'
        ]
      }
    ]
  },
  {
    number: 2,
    anchorId: 'chapter-2',
    runningLabel: 'Chapter 2',
    title: 'Differential Geometry of Principal PU(H) & Split Associated State Bundles',
    leadSummary:
      'Constructs P(M, PU(H)) over separable clock-matter Hilbert space H = L²(S¹, dμ) ⊗ H_matter and associated state bundle E_stat on split Type I factors N, derives Diff⁺(M) boost covariance of A_μ, states Petz Thm 6 uniqueness, and qualifies Šafránek boundary discontinuities and Amari dual geometry.',
    subsections: [
      {
        number: '2.1',
        anchorId: 'sec-2-1',
        title: 'Principal Bundle P(M, PU(H)), Split Factor E_stat & Diff⁺(M) Lift Covariance',
        focusSummary: 'Defines trivial PU(H) principal bundle P, split Type I detector algebra N, Type II_∞ crossed-product bridge, and boost-covariant Ehresmann connection A_μ.',
        epistemicStatus: 'Bookkeeping Device (trivial)',
        paragraphs: [
          'Differential geometry in IGRT separates base spacetime from internal quantum-state frames. Base spacetime is a smooth 4D Lorentzian manifold (M, g_μν) of signature (−,+,+,+), globally hyperbolic on outer communication and pre-Cauchy-extension physical 1+1D Hayward–Vaidya domains (§6.3). Let separable Hilbert space H = L²(S¹, dμ) ⊗ H_matter carry local clock phase degrees of freedom on circle S¹ coupled to matter modes. Endowing the unitary group U(H) with the strong operator topology defines the topological quotient group PU(H) = U(H)/U(1) as the vertical structure group of a topologically trivial principal fiber bundle π_P : P(M, PU(H)) → M classified by vanishing Dixmier–Douady invariant δ(P) = 0 ∈ H³(M, ℤ).',
          'Scope of Triviality (Vanishing Dixmier–Douady Class δ(P) = 0 ∈ H³(M, ℤ)): Because U(H) for an infinite-dimensional separable Hilbert space is contractible by Kuiper’s theorem, PU(H) has homotopy type K(ℤ, 2) and principal PU(H)-bundles over paracompact M are classified completely by their Dixmier–Douady cohomology class δ(P) ∈ H³(M, ℤ). In IGRT we define P(M, PU(H)) explicitly inside the trivial sector δ(P) = 0 ∈ H³(M, ℤ): no non-trivial twisted-K-theory obstruction, magnetic monopole defect, or bundle-topology-changing instanton sector (δ(P) ≠ 0, physically representing quantized gerbe fluxes or projective-representation phase anomalies in topologically non-trivial gauge sectors; flagged as Open Problem OP-6 and [fn. 3]) enters the theory. Consequently, global smooth sections exist, Berry connection A_Berry is flat on base M, and synchronized 1D worldline transport avoids non-Abelian Gribov gauge-copy ambiguities; the bundle notation is retained strictly as an organizing bookkeeping scaffold for associated state bundle E_stat = P ×_{PU(H)} S(N) and covariant derivative D_μ = ∇_μ + i[A_μ, ·]. All UV loop counterterms in the curved QFT clock-matter sector are organized in Hadamard–Epstein–Glaser causal perturbation theory on locally covariant normal states prior to split restriction.',
          'AQFT Trace Regularization, Parameterized Buchholz–Wichmann Split Bound f(c_DL) & Type II_∞ Bridge (Table 2.1, Fig. 13): In algebraic QFT on curved spacetime, strictly local causal-diamond algebras A(V) are hyperfinite Type III₁ von Neumann factors [32, 36] lacking trace-class density matrices (resolving Araki relative-entropy regularization strictly on the split Type I subspace rather than directly on the III₁ boundary). Employing the Doplicher–Longo split theorem [120] and Buchholz–Wichmann nuclearity condition [121], we define physical states on a split-included Type I factor N satisfying A(O_int) ⊂ N ⊂ A(O_ext) with radial buffer δr_eff around detector scale ε_det = 1 μm (§4.3, Appendix D, Table 2.1, Fig. 13). In gapped sectors (Δm > 0), nuclearity corridor error is parameterized explicitly as f(c_DL) = c_DL · (ℓ_Pl/ε_det)² exp(−Δm δr_eff) < 10⁻³⁰ across sensitivity window c_DL ∈ [10⁻⁴, 10⁴] (evaluating the single-point benchmark c_DL = 1, Δm δr_eff ≈ 120 gave the earlier nominal value ~2 × 10⁻¹¹⁰, whereas marginalizing over c_DL ∈ [10⁻⁴, 10⁴] and thinner buffers Δm δr_eff ≈ 20–36 yields the conservative uniform envelope f(c_DL) < 10⁻³⁰). In the Δm → 0 massless limit power-law decay O((ε_det/δr_eff)^p) (p ≥ 4) bounds leakage below 10⁻¹² for L_cav = 1.0 cm (ω_min ≈ 3.0 × 10¹⁰ rad/s) and supports KAGRA’s 3 km high-finesse (F ~ 1500) cavity down to ω_min ≈ 210 rad/s (~33 Hz). Upgrading N to the Chandrasekaran–Longo–Penington–Witten Type II_∞ crossed-product A(V) ⋊ ℝ [36, 126] furnishes a canonical observer-independent renormalized trace eliminating non-unique constant c_DL (OP-2).',
          'Proof Sketch of Diff⁺(M) Equivariant Lift Covariance, Connection Field Equation & Boost Transformations: Because δ(P) = 0 fixes global trivialization Φ : P ≅ M × PU(H), every orientation-preserving base diffeomorphism φ ∈ Diff⁺(M) lifts canonically to an equivariant bundle automorphism φ̃(x, [U]) = (φ(x), [U_φ(x) U]) acting on trivialized sections via local unitary pullback U_φ(x) ∈ PU(H) generated by the Hadamard–Bisognano–Wichmann causal-covariance representation. Because left multiplication by [U_φ(x)] commutes with right principal action R_g(p) = p · g (for any g ∈ PU(H)), equivariance R_g ∘ φ̃ = φ̃ ∘ R_g holds identically across overlapping charts. Ehresmann connection 1-form A_μ(x) ∈ pu(H) splits TE_stat into vertical variations and horizontal transport D_μ = ∇_μ + i[A_μ, ·] (with curvature F_μν = ∂_μ A_ν − ∂_ν A_μ + i[A_μ, A_ν] contributing L_fiber = −¼ Tr(F_μν F^{μν}) to Eq. 3.1), giving classical Yang–Mills-type field equation ∇^μ F_μν + i[A^μ, F_μν] = J_ν^{clock}; in the inertial δ(P) = 0 vacuum (J_ν^{clock} = 0), A_μ = 0 (pure gauge) gives F_μν ≡ 0, while flat non-zero Berry holonomy Φ_Berry = ∮ A_Berry·ds shifts S¹ eigenvalues rigidly without altering energy-level spacings or clock frequencies. Under a tangent Lorentz boost Λ ∈ SO⁺(1,3), A_μ transforms covariantly as A_μ′ = U(Λ) A_ν U(Λ)† (∂x^ν/∂x′^μ) − i (∂_μ′ U(Λ)) U(Λ)†.'
        ]
      },
      {
        number: '2.2',
        anchorId: 'sec-2-2',
        title: 'SLD Fisher–Rao Ruler & Morozova–Chentsov–Petz Theorem 6 Uniqueness',
        focusSummary: 'Cites uniqueness of the SLD Quantum Fisher–Rao metric (4 g^Bures) under CPTP monotonicity via Cited Result 2.1.',
        epistemicStatus: 'Cited Theorem',
        paragraphs: [
          'On invertible density operators S(N)_+ ⊂ E_stat, the SLD quantum Fisher–Rao metric g_ij^QFI(θ) = ½ Tr[ρ(θ)(L_i L_j + L_j L_i)] (Eq. 2.1, Helstrom–Braunstein–Caves normalization ds_QFI² = 4 ds_Bures² [18, 19, 20], noting Uhlmann’s discrete Frobenius distance matches ds_Bures = ½ ds_QFI) quantifies statistical distinguishability per measurement shot via Symmetric Logarithmic Derivative L_i satisfying ∂_i ρ = ½(ρ L_i + L_i ρ). Throughout the qubit clock parameterizations in §4.2 and Appendix N, the dynamical parameter manifold M_param is the U(1) precession phase θ = φ (or (r, φ) for fixed purity r), while reservoir temperature T enters as a fixed equilibrium bath parameter rather than a dynamical clock coordinate.',
          'By Chentsov’s classical theorem [14] and Petz’s (1996) Theorem 6 classifying symmetric monotone Riemannian metrics [15, 16] (recorded as Cited Result 2.1), every CPTP-contractive metric on finite-rank/invertible Type I state spaces is fixed by an operator monotone function f(t). Among all admissible monotones, f_SLD(t) = (1 + t)/2 is the unique maximal symmetric monotone selecting Eq. (2.1) and saturating the quantum Cramér–Rao variance floor Var(θ̂) ≥ (N F_Q)⁻¹ (attained asymptotically as N → ∞ via adaptive projective measurement in the eigenbasis of SLD operator L_i, and in single shots along mutually commuting parameter tangents [18, 20]), separated from the Bogoliubov–Kubo–Mori monotone f_BKM(t) = (t − 1)/ln t (which governs relative-entropy gradient dissipation in §5.3) and Wigner–Yanase–Dyson skew-information metrics.'
        ],
        theoremBox: {
          number: 'Cited Result 2.1 (Petz 1996, Thm 6 / Morozova–Chentsov)',
          title: 'CPTP Monotonicity and Uniqueness of the Bures–SLD Metric',
          status: 'Cited Theorem',
          hypotheses: [
            'H1: S(N)_+ is the manifold of strictly positive invertible density operators on split Type I factor N.',
            'H2: Metric g_ρ obeys data-processing contractivity g_{Φ(ρ)}(Φ(X), Φ(X)) ≤ g_ρ(X, X) under all CPTP channels Φ.',
            'H3: Maximal symmetric operator monotone f_SLD(t) = (1 + t)/2 is selected within Petz’s classification [15, 16].'
          ],
          statement:
            'Under H1–H3, Eq. (2.1) is the unique symmetric monotone SLD metric (4 g^Bures) on S(N)_+, enforcing the quantum Cramér–Rao variance floor Var(θ̂) ≥ (N F_Q)⁻¹ [16, 20].'
        },
        equation: {
          label: '(2.1)',
          status: 'Cited Theorem',
          unicodeHtml:
            '<i>g</i><sub><i>ij</i></sub><sup>QFI</sup>(θ) = ½ Tr[ ρ(θ) (<i>L</i><sub><i>i</i></sub> <i>L</i><sub><i>j</i></sub> + <i>L</i><sub><i>j</i></sub> <i>L</i><sub><i>i</i></sub>) ] = 4 <i>g</i><sub><i>ij</i></sub><sup>Bures</sup><br/>∂<sub><i>i</i></sub> ρ = ½ (ρ <i>L</i><sub><i>i</i></sub> + <i>L</i><sub><i>i</i></sub> ρ)',
          plainText:
            'g_ij^QFI(θ) = ½ Tr[ρ(θ)(L_i L_j + L_j L_i)] = 4 g_ij^Bures,   ∂_i ρ = ½(ρ L_i + L_i ρ)',
          caption:
            'Cited SLD Quantum Fisher–Rao metric tensor on invertible density operators inside associated split Type I fiber E_stat [16, 20].'
        }
      },
      {
        number: '2.3',
        anchorId: 'sec-2-3',
        title: 'Boundary Continuity vs. Šafránek Discontinuity, ε-Regularization & Proposition 2.4',
        focusSummary: 'Qualifies Šafránek rank-change discontinuities on mixed-state boundaries, gives explicit ε-regularized pure-limit values, proves Proposition 2.4 BKM–QFI ordering, and works out the S³ qubit geometry.',
        epistemicStatus: 'Derived',
        paragraphs: [
          'Approaching pure-state boundaries (det ρ → 0), the spectral QFI tensor must respect the Šafránek (2017) rank-change discontinuity theorem [92]. On an infinite-dimensional separable split Type I factor N, a rank-preserving trajectory is defined precisely as an isospectral unitary orbit ρ(λ) = U(λ) ρ_0 U(λ)† with constant faithful kernel dim ker ρ(λ) = 0 and fixed nonzero spectral weights {p_k > 0}; the full-rank manifold S_reg ⊂ S(N)_+ is open and dense in the trace-norm closure of finite-rank density operators on any regulated detector truncation N_d. Strictly inside S_reg along constant-spectrum orbits, Eq. (2.1) varies smoothly and converges to 4 g_ij^FS on ℂP^{N−1} [17, 23]. Because r → 1 causes modular Hamiltonian K_ξ = −ln ρ to diverge logarithmically while σ_1^(qubit)(x) → 0, pure clock probes are evaluated via ε-regularized isotropic mixing ρ_ε = (1 − ε)|ψ⟩⟨ψ| + (ε/2)I ∈ S_reg: for a qubit, purity r = 1 − ε gives x_ε = ln((2−ε)/ε), so ε = 10⁻² yields x = 5.2933, σ_1^(qubit) = 0.3734, F_Q = 0.9801, and ε = 10⁻⁴ yields x = 9.9034, σ_1^(qubit) = 0.0700, F_Q = 0.9998 (demonstrating cleanly why bosonic normalization σ_1^(bos) vs. two-level Gibbs σ_1^(qubit) vs. unitary F_Q = r² must be distinguished; §4.2).',
          'Scope Qualification of S³ Regularization, Optical Loss (1 − η), BKM–QFI Split (Proposition 2.4) & Amari Dual Flatness: Worked Example 2.1 resolves the radial 1/(1 − r²) singularity for a two-level qubit using r = sin α on S³ ⊂ ℝ⁴ (Eq. 2.3). Strictly inside the open mixed-state Bloch ball (1 − |r|² > 0, rank-2 ρ(φ) along azimuthal r · ∂_φ r = 0), F_Q remains C^∞-regular; realistic interferometer optical loss (1 − η ≈ 0.15) or finite-temperature depolarization naturally maintains states inside open-dense S_reg, avoiding the Šafránek pure-state jump [92]. Furthermore, Proposition 2.4 (proved in Appendix B and plotted in Fig. 15) distinguishes two Petz monotone geometries on S_reg: f_SLD(t) = (1 + t)/2 governs reversible proper-time arc length g_ij^QFI = g_ij^SLD, whereas f_BKM(t) = (t − 1)/ln t yields the Bogoliubov–Kubo–Mori metric g_ij^BKM serving as the exact Hessian of Araki relative entropy (§5.3), obeying f_RLD(t) ≤ f_BKM(t) ≤ f_SLD(t) and dual metric inequality g_ij^SLD ≤ g_ij^BKM ≤ g_ij^RLD. Amari’s dual-flat connections (∇^{(+1)}, ∇^{(-1)}) and Pythagorean divergence D(θ_1 ‖ θ_2) ≥ 0 in Eq. (2.2) hold strictly on mutually commuting submanifolds of S_reg [17], whereas non-commuting SLD/Bures space carries scalar curvature R_SLD(S³) = +6 on the ambient unit 3-sphere S³ ⊂ ℝ⁴ in Eq. (2.3) and induced scalar curvature R_SLD(S²_r) = 2/r² (+2 on equatorial S² ⊂ S³ at r = 1 under 4 g^FS; §O.3) and is not globally dually flat.',
          'Scope of the Rank-Preserving Restriction: Because the Fisher–Rao metric jumps discontinuously outside open-dense S_reg whenever matrix rank changes (Šafránek 2017 [92]), Chapter 2 restricts calibration synchronization strictly to constant-spectrum unitary orbits (∂_i p_k = 0). Unitary clock precession sits inside S_reg, whereas black-hole evaporation and irreversible Lindblad thermalization change spectral weights/rank and lie outside continuous Eq. (4.1) synchronization (recorded in §8.3 and OP-3).'
        ],
        theoremBox: {
          number: 'Proposition 2.4',
          title: 'BKM–QFI Petz Monotone Correspondence on Open-Dense Rank-Preserving States S_reg',
          status: 'Derived',
          hypotheses: [
            'H1: State family ρ(θ) evolves inside the open-dense full-rank manifold S_reg ⊂ S(N)_+ with smooth positive spectrum (p_m > 0).',
            'H2: Petz’s operator-monotone classification g_ρ(X, Y) = ∑_{m,n} [p_n f(p_m/p_n)]⁻¹ ⟨m|X|n⟩⟨n|Y|m⟩ compares f_SLD(t) = (1+t)/2, f_BKM(t) = (t−1)/ln t, and f_RLD(t) = 2t/(1+t) [16].'
          ],
          statement:
            'On open-dense S_reg, operator-monotone ordering f_RLD(t) ≤ f_BKM(t) ≤ f_SLD(t) inverts to g_ij^SLD ≤ g_ij^BKM ≤ g_ij^RLD (equality exclusively on classical commuting sectors), proving that the Araki relative-entropy Hessian g_ij^BKM (governing KMS dissipation §5.3) strictly bounds above the reversible SLD clock metric g_ij^SLD (App. B, Fig. 15).'
        },
        equation: {
          label: '(2.2)',
          status: 'Cited Theorem',
          unicodeHtml:
            'lim<sub>rank-pres., det(ρ)→0</sub> <i>g</i><sub><i>ij</i></sub><sup>SLD</sup>(ρ) = 4 <i>g</i><sub><i>ij</i></sub><sup>FS</sup>(ℂ<i>P</i><sup><i>N</i>−1</sup>), &nbsp;&nbsp; <i>D</i>(θ<sub>1</sub> ‖ θ<sub>2</sub>) = ψ<sub>pot</sub>(θ<sub>1</sub>) + φ<sub>pot</sub>(η<sub>2</sub>) − θ<sub>1</sub>·η<sub>2</sub> ≥ 0 &nbsp; (commuting)',
          plainText:
            'lim_{rank-pres., det(ρ)→0} g_ij^SLD(ρ) = 4 g_ij^FS(ℂP^{N−1}),   D(θ_1 ‖ θ_2) = ψ_pot(θ_1) + φ_pot(η_2) − θ_1·η_2 ≥ 0  (commuting)',
          caption:
            'Rank-preserving Fubini–Study pure limit (Šafránek caveat on rank jumps [92]) and Amari dual-flat Pythagorean divergence on commuting state submanifolds [17].'
        },
        workedExample: {
          title: 'Worked Example 2.1: Exact Qubit Fiber Line Element on S³',
          setup:
            'Evaluate Eq. (2.1) for a two-level clock state ρ = ½(I + r n̂·σ⃗) with Bloch purity r ∈ [0, 1) and angles (θ, φ).',
          steps: [
            'Step 1: Evaluating SLD Lyapunov equation ∂_i ρ = ½(ρ L_i + L_i ρ) yields Bloch-ball line element ds_QFI² = dr²/(1 − r²) + r²(dθ² + sin²θ dφ²).',
            'Step 2: Substituting hyperspherical coordinate r = sin α (α ∈ [0, π/2]) converts dr²/(1 − r²) → dα², eliminating the r → 1 coordinate singularity for a single-purity qubit.',
            'Step 3: Restricting to rank-preserving unitary precession (α = π/2, θ = π/2, φ̇ = ω_0, α̇ = 0) gives √(g_φφ^QFI) φ̇ = ω_0 without rank change.'
          ],
          resultEquation: {
            label: '(2.3)',
            status: 'Derived',
            unicodeHtml:
              '<i>ds</i><sub>QFI</sub><sup>2</sup>(qubit) = <i>d</i>α<sup>2</sup> + sin<sup>2</sup>α · (<i>d</i>θ<sup>2</sup> + sin<sup>2</sup>θ <i>d</i>φ<sup>2</sup>)<br/><i>r</i> = sin α ∈ [0, 1]',
            plainText: 'ds_QFI²(qubit) = dα² + sin²α · (dθ² + sin²θ dφ²),   r = sin α ∈ [0, 1]',
            caption:
              'Regularized SLD Fisher line element on S³; along unitary equator α = π/2, ds_QFI² = 4 ds_FS².'
          },
          takeaway:
            'With single-mode normalization σ_1 = 1 and inertial energy scale E_mod = ℏω_0, Eq. (4.1) gives dτ = (ℏ/ℏω_0) ω_0 dt = dt.'
        }
      }
    ]
  },
  {
    number: 3,
    anchorId: 'chapter-3',
    runningLabel: 'Chapter 3',
    title: 'Horndeski Action Principle, Covariant Noether Identity, Araki Modulus & Screening',
    leadSummary:
      'States explicitly all five scalar sectors, fiber gauge term, and L_UV inside pure Type Ia Horndeski gravity Eq. (3.1); evaluates App. C diamond scaling with matching postulate ℓ_* = ℓ_Pl for κ_ψ = 2.173 × 10⁻²¹ GeV⁻¹; checks the classical Jordan–Einstein Noether Bianchi identity; and computes radial Vainshtein screening Z_ψ = 7.05 × 10¹⁴ and Λ_local = 4.67 μeV.',
    subsections: [
      {
        number: '3.1',
        anchorId: 'sec-3-1',
        title: 'Pure Type Ia Horndeski Action With Five Explicit Scalar Sectors & Fiber Term',
        focusSummary: 'Specifies the luminal Type Ia Horndeski action (G_{4,X} = 0 imposed for c_GW = c), A_F^{H11} scalar ansatz sectors, L_UV, and solar/NS calculations.',
        epistemicStatus: 'Axiom',
        paragraphs: [
          'To evade Mikhail Ostrogradsky’s higher-derivative ghost theorem [24], the infrared gravitational sector must yield strictly second-order Euler–Lagrange equations or satisfy beyond-Horndeski degeneracy constraints [26, 27, 28]. As summarized in Table 3.1, Eq. (3.1) is purely luminal Type Ia Horndeski gravity [25] (reviewed in Kobayashi [137]; Cubic Galileon class with G_2 = −½(∇ψ)² − V_ψ(ψ), G_3 = −(γ/2Λ_3³)(∇ψ)², G_4 = M̄_Pl²/2 so G_{4,X} = 0 is imposed directly, and G_5 = 0), and is NOT a beyond-Horndeski DHOST extension requiring A_i counterterms. Direct imposition of G_{4,X} = G_5 = 0 enforces c_T = c identically across cosmological and astrophysical backgrounds, clearing the GW170817/GRB170817A multimessenger constraint −3 × 10⁻¹⁵ ≤ c_GW/c − 1 ≤ +7 × 10⁻¹⁶ [29–31, 77] with zero fine tuning of late-time tensor speed.',
          'Full EFT Positivity, KYY Ghost/Gradient Stability & Screened Causal Cones (Main-Text Disclosure): Along FLRW cosmological trajectories, the Kobayashi–Yamaguchi–Yokoyama (KYY) second-order perturbation action gives tensor kinetic and gradient coefficients G_T = F_T = M̄_Pl² > 0 (fixing c_T² = F_T/G_T = 1), scalar kinetic coefficient G_S = 1 + 6γ H ψ̇/Λ_3³ > 0, and gradient coefficient F_S = 1 + 2γ(ψ̈ + 2H ψ̇)/Λ_3³ > 0 enforcing subluminal sound speed 0 < c_s² = F_S/G_S ≤ 1. Beyond leading quadratic positivity c_2 = Λ_local⁻⁴ > 0 on flat Galileon EFT truncations around Minkowski vacuum, full higher-derivative 2 → 2 s-channel dispersion and Davies–Melville–Noller subtracted-amplitude positivity bounds enforce positive Galileon quartic coefficients and subluminal screened radial/angular perturbation cones 0 < c_{s,r}², c_{s,Ω}² ≤ 1 across screened terrestrial interiors (where Z_ψ(r_⊕) ≈ 7.05 × 10¹⁴ lifts Λ_local = 4.67 μeV and c_2 ~ Λ_local⁻⁴ ≈ 2.1 × 10⁵⁷ GeV⁻⁴ > 0 alongside Shapiro delay < 10⁻¹¹ s, remaining valid while □ψ/Λ_3³ avoids UV strong-coupling breakdown during bounce transitions; App. G & Table 3.1). Thus, tensor waves propagate at c_T = c alongside one healthy scalar degree of freedom from ψ.',
          'Five-Scalar A_F^{H11} Spectral-Trace Ansatz: Eq. (3.1) writes out all active sectors explicitly: (1) Horndeski-braided Araki modulus ψ ≥ 0 with conformal trace coupling (β/M_Pl) ψ T^μ_μ; (2) shift-protected PNGB dark energy φ_DE with V_DE = V_0[1 − cos(φ_DE/f_φ)]; (3) holonomy mode φ_osc (m_osc = 2.65 × 10⁻²³ eV); (4) heavy electroweak Higgs-portal Φ_portal with quartic portal λ_mix |H|² Φ_portal²; and (5) short-range Chameleon φ_Ch with conformal coupling (β_Ch/M_Pl) φ_Ch T^μ_μ, plus Yang–Mills-type bundle fiber Lagrangian L_fiber = −¼ Tr(F_μν F^{μν}) and effective UV bounce ansatz L_UV. Algebraically, inner fluctuations of the 5-mode extended Krein–Connes finite ansatz A_F^{H11} = ℂ ⊕ ℍ ⊕ M_3(ℂ) ⊕ ℂ_hol ⊕ ℂ_Ch [49–51, 119] act as block-diagonal elements a = (λ, q, m, z_hol, z_Ch) on H_F = H_SM ⊕ H_hol ⊕ H_Ch with finite Dirac matrix entries D_F (detailed in Appendices L & P). Spectral trace weights tie the discrete scales across the five-scalar multiplet while leaving k_eff = 2 continuous cosmological moduli (θ_i, β_EDE) free in the compressed 5D MCMC (ΔAIC = −1.84, Δln Z = +1.42 vs. ΛCDM — statistically weak; all fixed trace weights are declared in Table 7.2), and bare ℤ_2 reflection symmetry φ_Ch → −φ_Ch eliminates tree-level Yukawa mixing (M_{SM,Ch} = 0) with 1-loop radiative mixing |ε_{ψ,Ch}| = 4.42 × 10⁻¹⁶ and M_Ch = 2.44 meV testable by CANNEX P5.',
          'At input H_0 = 70.0 km s⁻¹ Mpc⁻¹ (propagated across H_0 ∈ [67.4, 73.0]; Appendix G), the infrared braiding scale is Λ_3 = (M̄_Pl · H_0²)^{1/3} = 1.758 × 10⁻¹³ eV ([1.714, 1.808] × 10⁻¹³ eV). Around any spherical mass of Schwarzschild radius r_s with Galileon coupling input γ = 0.83, Vainshtein screening dominates inside r_V = (γ r_s c² / H_0²)^{1/3} = 369.8 ly for the Sun ([359.6, 379.2] ly; note γ = 1 gives 393 ly) [42, 44, 45].'
        ],
        theoremBox: {
          number: 'Theorem 3.1',
          title: 'Luminal Horndeski Type Ia Propagation, Solar PPN & TOV Neutron-Star Calculations',
          status: 'Computed',
          hypotheses: [
            'H1: Action Eq. (3.1) belongs to luminal Type Ia Horndeski (G_{4,X} = 0, G_5 = 0) with cubic braiding −(γ/2Λ_3³)□ψ(∇ψ)² plus bounce ansatz L_UV.',
            'H2: H_0 ∈ [67.4, 73.0] km s⁻¹ Mpc⁻¹ (70.0 baseline), γ = 0.83, β ~ O(1), and causal piecewise SLy4-matched NS EOS (c_s² ≤ 0.90).'
          ],
          statement:
            'Under H1–H2, field equations remain second-order with c_GW = c [25, 77]; solar Vainshtein screening gives |γ_PPN − 1| = 1.77 × 10⁻¹¹ at 1 AU; NFW halo breathing stays ≤ 1.9 × 10⁻¹³; and Type Ia TOV + Hinderer integration yields M_max = 2.35 M_⊙ (> 2.1 M_⊙), R_{1.4} = 11.57 km, Λ_{1.4} = 339 (< 580), and interior screening suppression 1.61 × 10⁻²².'
        },
        equation: {
          label: '(3.1)',
          status: 'Axiom',
          unicodeHtml:
            '<i>S</i><sub>IGRT</sub> = ∫ <i>d</i><sup>4</sup><i>x</i> √(−<i>g</i>) [ <i>M̄</i><sub>Pl</sub><sup>2</sup><i>R</i>/2 − ½(∇ψ)<sup>2</sup> − (γ/2Λ<sub>3</sub><sup>3</sup>)□ψ(∇ψ)<sup>2</sup> − <i>V</i><sub>ψ</sub>(ψ)<br/>− ∑<sub><i>a</i>=DE,osc,Ch</sub>(½(∇φ<sub><i>a</i></sub>)<sup>2</sup> + <i>V</i><sub><i>a</i></sub>(φ<sub><i>a</i></sub>)) − ½(∇Φ<sub>portal</sub>)<sup>2</sup> − <i>V</i>(Φ<sub>portal</sub>, <i>H</i>)<br/>+ (βψ + β<sub>Ch</sub>φ<sub>Ch</sub>)<i>T</i><sup>μ</sup><sub>μ</sub>/<i>M</i><sub>Pl</sub> − ¼Tr(<i>F</i><sub>μν</sub><i>F</i><sup>μν</sup>) + ℒ<sub>UV</sub> ]',
          plainText:
            'S_IGRT = ∫ d⁴x √(−g) [ M̄_Pl² R/2 − ½(∇ψ)² − (γ/2Λ_3³)□ψ(∇ψ)² − V_ψ(ψ) − ∑_{a=DE,osc,Ch}(½(∇φ_a)² + V_a(φ_a)) − ½(∇Φ_portal)² − V(Φ_portal, H) + (βψ + β_Ch φ_Ch)T^μ_μ/M_Pl − ¼Tr(F_μν F^{μν}) + L_UV ]',
          caption:
            'Full luminal Type Ia Horndeski (G_{4,X}=0) action displaying all five real scalar excitations, linearized Jordan trace coupling (M_Pl = √(8π) M̄_Pl), bundle curvature F_μν, and effective UV bounce ansatz L_UV.'
        }
      },
      {
        number: '3.2',
        anchorId: 'sec-3-2',
        title: 'Proposition 3.2: Jacobson–CHM Integral, Hubbard–Stratonovich Saddle & ℓ_* = ℓ_Pl Postulate',
        focusSummary: 'Combines Casini–Huerta–Myers diamond thermodynamics, a Hubbard–Stratonovich saddle, and the matching postulate ℓ_* = ℓ_Pl to set κ_ψ = ℏc ℓ_Pl/(12π).',
        epistemicStatus: 'Derived',
        paragraphs: [
          'To define the modulus ψ²(x) ≥ 0 unambiguously, let A(V_r(x)) denote the hyperfinite Type III₁ local von Neumann algebra [32, 33, 35, 36] of a minimally coupled quantum matter field localized inside geodesic causal diamond V_r(x) of proper radius r centered at x ∈ M. We evaluate Araki relative entropy S_Araki(ρ_V ‖ σ_V) = −⟨Ψ| ln Δ_{σ,ρ} |Ψ⟩ ≥ 0 [34, 38, 39, 41] comparing the physical Hadamard state ρ_V against the local conformal Hadamard vacuum σ_V reconstructed in Riemann normal coordinates around x. In vacuum, S_Araki(σ_V ‖ σ_V) = 0 identically, fixing ψ_vac = 0 without an unphysical background shift. Subtracting the vacuum reference cancels leading UV Area/ε² and logarithmic divergences cleanly.',
          'Proposition 3.2 (Hubbard–Stratonovich Saddle & Matching Postulate ℓ_* = ℓ_Pl): Reconciling the nonlocal AQFT state functional S_Araki with local dynamical Galileon ψ in Eq. (3.1) proceeds in two parts (Appendix C): first, integrating out short-wavelength matter fluctuations above coarse-graining cutoff ℓ_CG⁻¹ in the closed-time-path Schwinger–Keldysh effective action Γ_1PI[ψ, ρ] (retaining leading local gradient terms while truncating higher-derivative O(∂⁴) corrections above ℓ_CG⁻¹; the Gaussian quadratic fluctuation determinant around the saddle introduces a sub-leading trace log suppressed by (ℓ_CG/r_V)^{3/2} ≪ 10⁻²⁰ inside laboratory diamonds) followed by an auxiliary Hubbard–Stratonovich Legendre transformation S_HS[ψ] maps S_Araki/Vol_3 (with Riemann normal geodesic 3-ball volume Vol_3(V_r) = (4π/3) r³ [1 + O(R r²)] canceling the arbitrary scale ℓ_CG identically for r = ℓ_CG ~ 1 μm) onto local field ψ²(x), whose Casini–Huerta–Myers (CHM) conformal sphere modular integral ΔK_V = (8π² r⁴ / (15 ℏc)) Δ⟨T_00⟩ [35, 36, 122] fixes the spherical normalization 1/(12π). Second, to select the universal gravitational length scale ℓ_* in Jacobson’s local causal-diamond entanglement first law δS_hor = δQ/(ℏc) + δ(Area)/(4Gℏ), we adopt the matching postulate ℓ_* = ℓ_Pl, fixing κ_ψ = ℏc ℓ_Pl/(12π N_eff) = 1.3554(15) × 10⁻⁶² J·m² = 2.1727(24) × 10⁻²¹ GeV⁻¹ (±11 ppm propagated from CODATA 2022 G relative uncertainty 22 ppm) at benchmark single minimally coupled real scalar N_eff = c_central = 1 (distinct from full Standard Model UV multiplicity g_* = 106.75; Appendix C).'
        ],
        equation: {
          label: '(3.2)',
          status: 'Derived',
          unicodeHtml:
            'ψ<sup>2</sup>(<i>x</i>) = κ<sub>ψ</sub> [ <i>S</i><sub>Araki</sub>(ρ<sub><i>V</i>(ℓ<sub>CG</sub>)</sub> ‖ σ<sub><i>V</i>(ℓ<sub>CG</sub>)</sub>) / Vol<sub>3</sub>(<i>V</i>(ℓ<sub>CG</sub>)) ] ≥ 0<br/>κ<sub>ψ</sub> = ℏ<i>c</i> ℓ<sub>Pl</sub> / (12π) = 2.173 × 10<sup>−21</sup> GeV<sup>−1</sup> &nbsp;(CHM + HS + ℓ<sub>*</sub> = ℓ<sub>Pl</sub>)',
          plainText:
            'ψ²(x) = κ_ψ [S_Araki(ρ_{V(ℓ_CG)} || σ_{V(ℓ_CG)}) / Vol_3(V(ℓ_CG))] ≥ 0,   κ_ψ = ℏc ℓ_Pl / (12π) = 2.173 × 10⁻²¹ GeV⁻¹ (CHM + HS + ℓ_* = ℓ_Pl)',
          caption:
            'Araki modulus mapping via Hubbard–Stratonovich Legendre saddle, CHM diamond integral, and matching postulate ℓ_* = ℓ_Pl (ψ_vac = 0; Appendices C, P).'
        }
      },
      {
        number: '3.3',
        anchorId: 'sec-3-3',
        title: 'Extended Field Equations and Classical Covariant Noether Identity',
        focusSummary: 'Writes the extended Einstein equations Eq. (3.3) and verifies the classical covariant Noether conservation identity ∇^μ(T_μν + I_μν) ≡ 0 across the Jordan–Einstein frame map.',
        epistemicStatus: 'Consistency',
        paragraphs: [
          'Varying S_IGRT in Eq. (3.1) with respect to inverse base metric g^{μν} gives extended Einstein field equations G_μν = 8πG (T_μν + I_μν(ψ, φ, A, Φ)) (Eq. 3.3), where I_μν aggregates canonical kinetic stress, Horndeski cubic Galileon second derivatives in second-order combinations, bundle field strength, and UV bounce contributions.',
          'Conformal matter coupling +(β/M_Pl) ψ T^μ_μ (under signature (−,+,+,+) where perfect-fluid trace carries T^μ_μ = −ρc² + 3p) corresponds to minimal matter coupling in the classical Jordan-frame metric g̃_μν = Ω²(ψ) g_μν = exp(2βψ/M_Pl) g_μν. Because dimensionless Standard Model atomic mass, Bohr, and transition frequency ratios (m_e/m_p, α_EM, ν_A/ν_B) are invariant under universal conformal rescaling Ω(ψ), local weak-equivalence Eöt-Wash and Local Position Invariance tests (|Δν/ν − ΔU/c²| ≤ 10⁻¹⁹ in screened orbits) remain respected whenever residual gradients are Vainshtein-screened. By Noether’s second theorem at the classical level, diffeomorphism invariance forces ∇^μ G_μν ≡ 0 identically. In Appendix A, explicit covariant-derivative commutation [∇_μ, ∇_ν]∇^μ ψ = R_νσ ∇^σ ψ confirms exact classical cancellation ∇^μ T_μν = +(β/M_Pl) T^α_α ∇_ν ψ = −∇^μ I_μν whenever the scalar Euler–Lagrange equation holds—verifying ∇^μ(T_μν + I_μν) ≡ 0 classically (quantum loop corrections in curved spacetime are not claimed proved to all orders).'
        ],
        equation: {
          label: '(3.3)',
          status: 'Consistency',
          unicodeHtml:
            '<i>G</i><sub>μν</sub> = 8π<i>G</i> ( <i>T</i><sub>μν</sub> + <i>I</i><sub>μν</sub> ), &nbsp;&nbsp; ∇<sup>μ</sup>(<i>T</i><sub>μν</sub> + <i>I</i><sub>μν</sub>) ≡ 0<br/>(classical covariant Noether Bianchi identity)',
          plainText: 'G_μν = 8πG (T_μν + I_μν),   ∇^μ(T_μν + I_μν) ≡ 0  (classical covariant Noether Bianchi identity)',
          caption:
            'Extended Einstein equations and classical Jordan–Einstein covariant Noether divergence cancellation checked in Appendix A.'
        }
      },
      {
        number: '3.4',
        anchorId: 'sec-3-4',
        title: 'Radial Vainshtein Z_ψ, EFT Positivity (c_2 > 0), BBN & Neutron-Star TOV Calculations',
        focusSummary: 'Computes radial Vainshtein screening, 10-parameter PPN bounds, local cutoff Λ_local = 4.67 μeV, and causal TOV/Hinderer neutron-star profiles.',
        epistemicStatus: 'Computed',
        paragraphs: [
          'Radial Galileon Gradient, 10-Parameter PPN & Screened EFT Positivity Caveats: Inside spherical Vainshtein radius r_V = (γ r_s c² / H_0²)^{1/3} (369.8 ly for the Sun at input γ = 0.83, H_0 = 70), solving the radial cubic-Galileon algebraic/ODE gradient equation (r/r_V)³ (ψ′/ψ_N′)² + (ψ′/ψ_N′) = 1 interpolates smoothly across r ~ r_V: from ψ′/ψ_N′ = (r/r_V)^{3/2} inside r ≪ r_V (yielding |γ_PPN − 1| = 2β²(r/r_V)^{3/2} = 1.77 × 10⁻¹¹ at 1 AU and 2.91 × 10⁻⁹ at 30 AU for β = 1 [44–47]) through ½(√5 − 1) = 0.618 at r = r_V to unscreened linear regime ψ′ → ψ_N′ for r ≫ r_V (assuming quasi-static superposition across Solar System bodies [45]; breaking down for large γ or rapid time dependence). Expanding the cubic-Galileon radial kinetic matrix around the quasi-static background yields fluctuation normalization Z_ψ(r) = 1 + 2(r_V/r)³(ψ′/ψ_N′), so substituting the deep-interior root ψ′/ψ_N′ ≈ (r/r_V)^{3/2} directly derives Z_ψ ≈ 2(r_V/r)^{3/2} (7.05 × 10¹⁴ at Earth radius r_{V,⊕} = 5.33 ly; note 1 kg gives r_{V,1kg} = 2.78 × 10⁸ m) and dressed local cutoff Λ_local = Z_ψ^{1/2} Λ_3 = 4.67 μeV (4.2 cm). Expanding all 10 PPN parameters confirms α_1 = α_2 = α_3 = ξ ≡ 0; Earth–Moon–Sun superposition yields LLR Nordtvedt bound |η_N| ~ 10⁻¹⁴ < 10⁻¹³ [47] and triple-pulsar PSR J0337+1715 SEP violation |Δ| ~ 10⁻¹⁰ < 2.6 × 10⁻⁶; r_V(t) ∝ H(t)^{-2/3} time evolution gives |Ġ/G|_local = 1.77 × 10⁻²⁹ yr⁻¹ (≪ 4 × 10⁻¹⁴ yr⁻¹ MESSENGER); integrated Shapiro path delay along cosmological/halo filaments stays < 10⁻¹¹ s; and at BBN (t ~ 1 s), Hubble expansion suppresses the Galileon ratio by (H_0/H_BBN)² so |ΔG_BBN/G_0| ~ 10⁻³⁸ ≪ 10⁻¹⁰. Crucially, Solar System and pulsar timing probe the Galileon ψ via Vainshtein screening, whereas short-range P5 CANNEX tests probe the separate Chameleon φ_Ch (M_Ch = 2.44 meV) [43, 98, 104].',
          'Compact Relativistic Stars (TOV + Hinderer) — EOS Origin & Absence of Neutron-Star IGRT Test: Integrating the Tolman–Oppenheimer–Volkoff (TOV) + Hinderer y(r) tidal Love-number ODEs in scripts/verify-igrt-monograph.mjs with a crustal + nuclear SLy4 [128] EOS (whose pure unmodified maximum mass is ~2.05 M_⊙) matched at transition pressure P_cut = 1.0 × 10⁻⁴ km⁻² (ρ_cut ≈ 2.9 × 10¹⁴ g cm⁻³) to a causal maximally stiff core c_s² = 0.90 yields M_max = 2.35 M_⊙ (> PSR J0740+6620 2.08 M_⊙), R_{1.4} = 11.57 km (consistent within 1σ–2σ with NICER PSR J0030+0451 and J0740+6620 radius posteriors [129]), and Λ_{1.4} = 339 (sitting cleanly inside the GW170817 binary-tidal posterior ~70–580 [77]). Crucially, because Vainshtein screening suppresses interior scalar gradients to (R_{1.4}/r_V)^{3/2} = 1.61 × 10⁻²², the entire shift from 2.05 M_⊙ to 2.35 M_⊙ comes from the causal piecewise nuclear EOS rather than IGRT—so neutron-star structure provides ZERO direct test of IGRT. Similarly, double-pulsar PSR J0737-3039 dipolar suppression (R_orb/r_V)^{3/2} = 3.44 × 10⁻¹⁵ represents simple consistency with GR’s Ṗ_b^{obs}/Ṗ_b^{GR} = 0.999963(63) quadrupole decay [45, 47] rather than empirical support. Full non-static N-body screening + joint LLR/pulsar fits remain external validation work (OP-5).',
          'Recovery of Standard Galileon Limits: In the limit γ → 1, β → 1, the radial ODE solution reproduces Babichev–Deffayet (2013) [45] directly and places |γ_PPN − 1| = 1.77 × 10⁻¹¹ well below Cassini’s |γ − 1| < 2.3 × 10⁻⁵ bound [46, 47].'
        ]
      }
    ]
  },
  {
    number: 4,
    anchorId: 'chapter-4',
    runningLabel: 'Chapter 4',
    title: 'Fisher–Rao Clock Calibration Postulate, GR/Accelerated Deviations & Split KMS Dispersion',
    leadSummary:
      'States Eq. (4.1) explicitly as Calibration Postulate III (with ds_QFI = 2 ds_Bures, Cramér–Rao estimator, ε-regularization, and Lemma 4.1 O(N⁻²) convergence), derives exact inertial GR equivalence and δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))² consistency bounds alongside qubit tomography F_Q(T) = tanh²(x/2) (§4.2), proves comoving split KMS dispersion invariance (§4.3), cites Belenchia–Benincasa–Dowker poset Dirac convergence (§4.4), and separates barrier transmission |T_bar|² = 0.0338 from assumed wall R_core(ω) (§4.5).',
    subsections: [
      {
        number: '4.1',
        anchorId: 'sec-4-1',
        title: 'Calibration Postulate Eq. (4.1), Lemma 4.1 (O(N⁻²) Limit) & ε-Regularized Pure Limit',
        focusSummary: 'States Eq. (4.1) as Calibration Postulate III on rank-preserving S_reg ⊂ S(N)_+, defines the ds_QFI = 2 ds_Bures convention and R_SLD(S³) = +6 / R_SLD(S²_r) = 2/r² normalizations, provides ε-regularized pure-state behavior, and frames O(N⁻²) Uhlmann convergence as Lemma 4.1.',
        epistemicStatus: 'Calibration Postulate',
        paragraphs: [
          'Calibration Postulate III & Parameter Manifold: Rather than attempting to force coupling α_mod out of a tautological worldline action whose Lagrange variation merely returns an identity, we state Eq. (4.1) explicitly as Calibration Postulate III (measuring operational proper-time ticks against state distinguishability along rank-preserving leaves, rather than defining coordinate proper time via observer subjectivity): on the open-dense constant-rank manifold S_reg ⊂ S(N)_+ parameterized by unitary phase θ (at fixed bath purity/temperature r = tanh(x/2)), elapsed proper time satisfies dτ = α_mod ds_QFI with α_mod = ℏ / (E_mod · σ_1(K_ξ)). Throughout, we use SLD normalization ds_QFI² = g_ij^QFI dθ^i dθ^j = 4 ds_Bures² (matching scalar curvature R_SLD(S³) = +6 on unit ambient S³ ⊂ ℝ⁴ and R_SLD(S²_r) = 2/r² = +2 on equatorial S² ⊂ S³ under g_ij^QFI = 4 g_ij^FS; in root-fidelity F(ρ, σ) = Tr√(√ρ σ √ρ), d_Bures² = 2(1 − F) = ¼ ds_QFI² + O(ds_QFI⁴)). Given N repeated Ramsey shots with Fisher information F_Q = g_{θθ}^QFI, the quantum Cramér–Rao bound [18, 20, 21] enforces δθ̂ ≥ (N F_Q)^{−1/2} and δτ̂ ≥ α_mod / √N, saturating Mandelstam–Tamm orthogonality τ_MT = πℏ/(2ΔE) at ΔE = E_mod σ_1(K_ξ)/2 (M = 1).',
          'Standard Deviation σ_1(K_ξ), ε-Regularization (r → 1) & Smooth Quadrature E_mod^(smooth): Throughout this work, σ_1(K_ξ) ≡ √(⟨K_ξ²⟩ − ⟨K_ξ⟩²) denotes the dimensionless standard deviation of modular generator K_ξ = −ln ρ_N (with σ_1² its variance). Because K_ξ = −ln ρ diverges at zero eigenvalues (r → 1, pure state), pure-state limits are evaluated via ε-regularized isotropic depolarization ρ_ε = (1 − ε)|ψ⟩⟨ψ| + (ε/2)I on C²: for ε = 10⁻² (r = 0.99, x = 2 atanh r = 5.2933), σ_1^(qubit) = x/[2 cosh(x/2)] = 0.3734 and F_Q = 0.9801; for ε = 10⁻⁴ (r = 0.9999, x = 9.9034), σ_1^(qubit) = 0.0700 and F_Q = 0.9998; while strictly at x → 0 (infinite-T bosonic limit) or pure-state unitary calibration σ_1 → 1 via operational cutoff. Smooth quadrature E_mod^(smooth) ≡ √[(ℏω_0)² + (2π k_B T_U)²] (with spacelike Fermi–Walker acceleration a = √(g_μν a^μ a^ν), a^μ = u^ν ∇_ν u^μ) cancels Unruh’s 2π denominator (2π k_B T_U = ℏa/c) and remains C^∞ across a = 0 → a_* = cω_0.',
          'Lemma 4.1 (O(N⁻²) Uhlmann–Frobenius Discretization Convergence): For any C³-smooth rank-preserving family ρ(λ) of total Bures arc length ½ L_QFI on split Type I subspace N away from Šafránek rank-jump boundaries [92], optimal Uhlmann purifications RES_k ≡ W_k and RAG_k ≡ U_k W_{k+1} yield Frobenius chord ‖RAG_k − RES_k‖_F = √[2(1 − F(ρ_k, ρ_{k+1}))] = ½ Δs_QFI,k [1 − (Δs_QFI,k)²/96 + O(Δs_QFI,k⁴)], summing across N equal steps to the explicit bound |∑_{k=1}^N ‖RAG_k − RES_k‖_F − ½ L_QFI| ≤ C/N² with constant C = L_QFI³ / 192 (= π³/1536 ≈ 0.020186 for L_QFI = π/2; standard C³ discretization lemma verified in Table N.1 and Fig. 15: at N = 1000, sum 0.785398143 vs. π/4 = 0.785398163, residual 2.02 × 10⁻⁸). Note notation: connection A_μ vs. algebra 𝒜(V), root-fidelity F vs. bundle curvature ℱ_μν.'
        ],
        theoremBox: {
          number: 'Calibration Postulate 4.1',
          title: 'Modular Fisher–Rao Synchronization & Lemma 4.1 C³ Uhlmann Discretization',
          status: 'Calibration Postulate',
          hypotheses: [
            'H1: Trajectory γ lies on open-dense rank-preserving S_reg ⊂ S(N)_+ with ds_QFI = 2 ds_Bures.',
            'H2: Scale E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] and single-mode standard deviation σ_1(K_ξ) (M = 1) normalize SI seconds.'
          ],
          statement:
            'Proper time along γ is postulated via Eq. (4.1) with α_mod = ℏ / (E_mod^(smooth) · σ_1(K_ξ)), enforcing Cramér–Rao floor δτ̂ ≥ α_mod/√N and C³ Uhlmann–Frobenius convergence at O(N⁻²) (Lemma 4.1, Table N.1).'
        },
        equation: {
          label: '(4.1)',
          status: 'Calibration Postulate',
          unicodeHtml:
            '<i>d</i>τ = (1/<i>c</i>) √(−<i>g</i><sub>μν</sub> <i>ẋ</i><sup>μ</sup> <i>ẋ</i><sup>ν</sup>) <i>d</i>λ &nbsp;=&nbsp; [ ℏ / (<i>E</i><sub>mod</sub> · σ<sub>1</sub>(<i>K</i><sub>ξ</sub>)) ] √(<i>g</i><sub><i>ij</i></sub><sup>QFI</sup> <i>θ̇</i><sup><i>i</i></sup> <i>θ̇</i><sup><i>j</i></sup>) <i>d</i>λ<br/>‖RAG<sub><i>k</i></sub> − RES<sub><i>k</i></sub>‖<sub>F</sub> = <i>ds</i><sub>Bures,<i>k</i></sub> = ½ <i>ds</i><sub>QFI,<i>k</i></sub> + <i>O</i>(<i>N</i><sup>−3</sup>)',
          plainText:
            'dτ = (1/c)√(−g_μν ẋ^μ ẋ^ν) dλ = [ℏ / (E_mod · σ_1(K_ξ))] √(g_ij^QFI θ̇^i θ̇^j) dλ;   ‖RAG_k − RES_k‖_F = ds_{Bures,k} = ½ ds_{QFI,k} + O(N⁻³)',
          caption:
            'Calibration Postulate Eq. (4.1): worldline–fiber synchronization (ds_QFI = 2 ds_Bures, M = 1) with smooth quadrature E_mod^(smooth) and Lemma 4.1 O(N⁻²) continuum limit.'
        }
      },
      {
        number: '4.1.1',
        anchorId: 'sec-4-1-1',
        title: 'Background Independence, Multiple Clocks, Strong Coupling & Residual Circularity',
        focusSummary: 'Clarifies τ_FR vs. worldline proper time, clock–matter coupling limits, observer-independence of open probes, and residual Unruh circularity.',
        epistemicStatus: 'Calibration Postulate',
        paragraphs: [
          'What is Intrinsic vs. Frame-Dependent: Modular generator K_ξ = −ln Δ_ρ is defined intrinsically from local state ω and split algebra 𝒜(V) in the clock’s comoving KMS/Unruh rest frame (a thermal bath is frame-dependent; Proposition 4.1 applies to Lorentz boosts acting covariantly on the comoving detector-bath pair, not boosting a detector relative to a fixed CMB rest bath). Because Eq. (4.1) couples proper time to the quantum state of a physical clock probe interacting with local vacuum/thermal fields—not to subjective human knowledge—time dilation reflects objective distinguishability of the probe’s local state.',
          'Multiple Clocks (τ_FR vs. Worldline Proper Time) & Clock–Matter Interaction: When two clocks A and B follow distinct worldlines γ_A, γ_B, each reads its own local worldline parameter τ_FR^(A), τ_FR^(B) along γ_A, γ_B; under Höhn–Smith–Lock QRF switches S_{A→B} [101] for M = 2 weakly coupled clocks, relative tick ordering is preserved on S_reg. Beyond weak clock–matter coupling (g_cm ≠ 0), Page–Wootters factorization |Ψ⟩ ≈ Φ ⊗ χ breaks down, introducing O(g_cm²) decoherence and gravitational backreaction (OP-2).',
          'Residual Circularity (OP-3): Scale E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] uses classical Fermi–Walker proper acceleration a = √(g_μν a^μ a^ν) (which handles rotating/non-uniform trajectories via spacetime parallel-transport curvature, g_μν u^μ a^ν ≡ 0). Deriving T_U and α_mod from non-perturbative modular theory without background acceleration remains open (OP-3).'
        ]
      },
      {
        number: '4.2',
        anchorId: 'sec-4-2',
        title: 'GR Equivalence, Accelerated Consistency Bounds & Cryogenic Qubit Tomography F_Q(T)',
        focusSummary: 'Derives exact inertial GR equivalence, bounds accelerated δτ/τ_GR against Bailey muon storage rings [125] and optical-clock BBR shifts (Table 4.2, Fig. 14), and replaces retracted qubit frequency speedups with unitary tomography F_Q(T) = tanh²(x/2) and bosonic Var(n̂).',
        epistemicStatus: 'Derived',
        paragraphs: [
          '1. Inertial Clocks (a = 0): On an inertial geodesic (a = 0 ⇒ T_U = 0) in a calibrated pure coherent clock state (unitary equator ds_QFI = ω_0 dτ_GR, operational cutoff σ_1 → 1 under Calibration Postulate III with ΔE = E_mod/2, distinct from finite-T mixed dispersion σ_1^(qubit)), E_mod^(smooth) = ℏω_0 yields dτ_IGRT = (ℏ/(ℏω_0))(ω_0 dτ_GR) = dτ_GR identically.',
          '2. Accelerated Clocks, Self-Consistent Unruh–DeWitt Regime & Experimental Bounds (Table 4.2, Fig. 14): Along worldlines with Fermi–Walker acceleration a > 0 (Unruh temperature T_U = ℏa/(2π k_B c) [124]), E_mod^(smooth) = ℏω_0 √[1 + (2π k_B T_U/(ℏω_0))²] gives δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))² + O((k_B T_U/(ℏω_0))⁴) (Eq. 4.2). For a physical Unruh–DeWitt two-level detector with ω_0 ≫ a/c and adiabatic switching time τ_sw ≫ ω_0⁻¹ (finite-time switching adds O((ω_0 τ_sw)⁻²) transient sidebands), thermalization shifts purity to r = tanh(x_U/2) with 1 − r ~ 2e^{−x_U} (x_U = 2π cω_0/a), keeping σ_1^(qubit) suppressed as x_U e^{−x_U/2} while E_mod^(smooth) supplies the leading O((a/cω_0)²) correction. Across optical clocks (ν_0 = 4.29×10¹⁴ Hz) at 1g, |δτ/τ_GR| ≈ 7.4×10⁻⁴⁷ is an untestable consistency check 29 orders below 10⁻¹⁸–10⁻¹⁹ optical floors [83, 84, 90, 106] and 31 orders below 300 K blackbody-radiation (BBR) Stark shifts (Δν/ν ≈ −4.8×10⁻¹⁵ in ⁸⁷Sr)—NOT an experimental falsifier. Real clock-hypothesis bounds come from Bailey et al. CERN muon storage rings [125] (a ≈ 1.0×10¹⁸ m/s², |δτ/τ| < 10⁻³ vs. IGRT ≈ −2.2×10⁻²⁸ for ω_0 ~ m_μ c²/ℏ) and Mössbauer rotors (a ~ 10⁵–10⁶ m/s², |δτ/τ| < 10⁻¹⁵ vs. IGRT ~ −10⁻⁴⁴). Observable departures require ultraintense PW-laser / heavy-ion fields approaching a_* = cω_0 (~10²⁴ m/s² optical).',
          '3. Cryogenic 5 GHz Qubit Tomography F_Q(T) & Resonator Var(n̂) (Retraction of Naive >2× Qubit Frequency Shift): For a physical two-level transmon qubit (H_q = ½ ℏω_0 σ_z, ν_0 = 5 GHz, ℏω_0/k_B = 0.2400 K) in thermal state ρ_th = ½(I + r σ_z) with r = tanh(x/2) and x = ℏω_0/(k_B T), direct evaluation gives fermionic/qubit modular dispersion σ_1^(qubit)(x) = x / [2 cosh(x/2)] (peaking at 0.66274 at x ≈ 2.39936; 0.4320 at 50 mK, 0.5061 at 200 mK)—NOT the bosonic harmonic-oscillator formula x/[2 sinh(x/2)]. Under unitary Ramsey precession dφ = ω_0 dt, ds_QFI = tanh(x/2) dφ (0.9837 dφ at 50 mK), so naively inserting finite-T σ_1^(qubit)(4.80) = 0.4320 into Eq. (4.1) instead of coherent calibration σ_1 → 1 yielded the spurious artifact R_mod = 0.9837/0.4320 = 2.2771. Because existing 50–200 mK transmon measurements (excited population P_1(50 mK) = 0.817%–2%, P_1(200 mK) = 23.15%) rule out any factor-of-two bare frequency speedup, we preserve Eq. (4.1) strictly under coherent σ_1 → 1 and RETRACT the R_mod(50 mK) = 2.2771 frequency-shift claim. Instead, Eq. (O.1) tests two clean state-tomography observables: (i) qubit Ramsey visibility V(T) = √F_Q(T) = tanh(x/2) = 0.9837 (50 mK, F_Q = 0.9676) vs. 0.5370 (200 mK, F_Q = 0.2883) with T_eff calibration; and (ii) bosonic coplanar-waveguide resonator photon-number variance Var(n̂) = 1/[4 sinh²(x/2)] = 0.00837 (50 mK) → 0.6170 (200 mK) probing σ_1^(bos)(x) = x · √Var(n̂) (0.4392 → 0.9424). Empirically, IGRT differs from "GR + standard thermal clock" solely through the O((a/cω_0)²) E_mod^(smooth) shift, the BKM-vs-SLD Petz metric split (§5.3), and Horndeski backreaction.',
          '4. Relational QG Comparison (Table 4.1 & Table 8.1): Table 4.1 compares IGRT against Page–Wootters [9], Connes–Rovelli [10], Höhn–Smith–Lock QRF [101], Unruh–Wald (1989) [123], and Gambini–Porto–Pullin [12, 130]. In flat FLRW minisuperspace (Appendix N), Eq. (4.1) reproduces Page–Wootters conditional states non-trivially via SLD Fisher arc length and respects M = 2 QRF covariance, while addressing only the local rank-preserving frozen-formalism facet of the Problem of Time [6–8].'
        ],
        equation: {
          label: '(4.2)',
          status: 'Derived',
          unicodeHtml:
            '<i>d</i>τ<sub>IGRT</sub>|<sub><i>a</i>=0</sub> = <i>d</i>τ<sub>GR</sub>, &nbsp;&nbsp; δτ / τ<sub>GR</sub> = −½ (2π <i>k</i><sub>B</sub> <i>T</i><sub>U</sub> / ℏω<sub>0</sub>)<sup>2</sup> + <i>O</i>((<i>k</i><sub>B</sub> <i>T</i><sub>U</sub> / ℏω<sub>0</sub>)<sup>4</sup>)<br/><i>F</i><sub>Q</sub><sup>qubit</sup>(<i>T</i>) = tanh<sup>2</sup>(<i>x</i>/2), &nbsp;&nbsp; σ<sub>1</sub><sup>(qubit)</sup>(<i>x</i>) = <i>x</i> / [ 2 cosh(<i>x</i>/2) ]',
          plainText:
            'dτ_IGRT|_{a=0} = dτ_GR,   δτ / τ_GR = −½ (2π k_B T_U / (ℏω_0))² + O((k_B T_U/(ℏω_0))⁴),   F_Q^qubit(T) = tanh²(x/2),   σ_1^(qubit)(x) = x / [2 cosh(x/2)]',
          caption:
            'Exact inertial GR equivalence, accelerated clock shift (Bailey-safe), and corrected qubit F_Q(T) = tanh²(x/2) / σ_1^(qubit) = x/[2 cosh(x/2)] replacing the retracted frequency-shift claim.'
        }
      },
      {
        number: '4.3',
        anchorId: 'sec-4-3',
        title: 'Proposition 4.1: Split-Included Single-Mode KMS Variance σ_1(K_ξ) & Non-Stationary Windows',
        focusSummary: 'States Buchholz–Wichmann / Doplicher–Longo split nuclearity in the main text, proves comoving frame covariance of σ_1(K_ξ) ∈ (0, 1], and gives the adiabatic curved-space error estimate.',
        epistemicStatus: 'Derived',
        paragraphs: [
          'Global Mandelstam–Tamm [21] and Margolus–Levitin [22] speed limits fail in non-stationary curved backgrounds lacking a global timelike Killing vector. Along an arbitrary timelike congruence ξ^μ, bare Type III₁ Rindler wedges suffer dual pathologies: vacuum invariance K_W |Ω⟩ = 0 gives zero global variance, while finite sub-wedge cuts diverge as Area(∂W)/ε² → ∞ [35–37].',
          'Buchholz–Wichmann Split Inclusion & Smooth E_mod^(smooth): Invoking Doplicher–Longo split inclusion [120] and Buchholz–Wichmann split nuclearity [121], we interpose a Type I detector factor 𝒜(O_int) ⊂ N ⊂ 𝒜(O_ext) across buffer δr_eff around detector width ε_det, projecting hyperfinite Type III₁ wedge modular flow onto trace-class Type I Fock modes on N where Araki relative entropy S_Araki and single-mode dispersion σ_1(K_ξ) ∈ (0, 1] are well-defined and finite (corridor leakage f(c_DL) < 10⁻³⁰ across c_DL ∈ [10⁻⁴, 10⁴]; Table 2.1, Fig. 13). Pairing split projection with smooth energy quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] removes both the Rindler divergence and the sharp crossover corner at a_* = cω_0. Along non-stationary curved trajectories, the adiabatic local-KMS approximation holds with fractional error O((ℓ_det/L_curv)² + |ȧ|/(a ω_0)) over diamonds smaller than curvature radius L_curv (ℓ_det ≪ R⁻¹/²), while smooth vacuum perturbations satisfy the second-order relative-entropy expansion S_Araki(ρ ‖ σ) = ½ ⟨(ΔK_V)²⟩_BKM + O((ΔK_V)³) (§3.2, App. C). In Advanced LIGO/KAGRA squeezed states (10 Hz–5 kHz), effective modular dispersion weights over sideband integral ∫ dΩ σ_1(x(Ω)) sech[2 r(Ω)] inside N.',
          'Scope of M = 1, 2 Modes: On product states ⨂_m ρ_m, modular Hamiltonians sum additively so σ_tot = √(∑_{m=1}^M σ_m²) ≤ √M. Isolating projector Π_1 onto M = 1 spectroscopically resolved transition prevents idle spectator modes from rescaling dτ; for M = 2 Bell/GHZ pairs, Π_1 preserves Höhn–Smith–Lock QRF covariance [101], leaving M ≫ 1 many-body entanglement as OP-2/3.'
        ],
        theoremBox: {
          number: 'Proposition 4.1',
          title: 'Comoving Lorentz Covariance of Split-Included Single-Mode Dispersion σ_1(K_ξ)',
          status: 'Derived',
          hypotheses: [
            'H1: N is a Buchholz–Wichmann / Doplicher–Longo split Type I factor 𝒜(O_int) ⊂ N ⊂ 𝒜(O_ext) isolating M = 1 resolved detector mode [120, 121].',
            'H2: Λ_SO ∈ SO⁺(1,3) acts unitarily via U(Λ_SO) on the comoving detector–KMS pair.'
          ],
          statement:
            'Under H1–H2, single-mode split standard deviation σ_1(K_ξ) = √(⟨K_ξ²⟩ − ⟨K_ξ⟩²) ∈ (0, 1] is finite, strictly non-zero on thermal states, and invariant under comoving SO⁺(1,3) frame transformations (Appendix D) [48, 121].'
        },
        workedExample: {
          title: 'Worked Example 4.1: Bosonic Resonator vs. Qubit Split KMS Dispersion',
          setup:
            'Compare single bosonic resonator mode ρ_bos = (1 − e^{−x}) ∑_n e^{−nx}|n⟩⟨n| against two-level qubit ρ_q = diag(1+r, 1−r)/2 (r = tanh(x/2), x = β_T ℏω_0).',
          steps: [
            'Step 1 (Bosonic Resonator): K_ξ = x n̂ − ln(1 − e^{−x}) I gives ⟨n̂⟩ = 1/(e^x − 1), Var(n̂) = 1/[4 sinh²(x/2)], and σ_1^(bos)(x) = x · √Var(n̂) = x / [2 sinh(x/2)] = 1 − x²/24 + O(x⁴).',
            'Step 2 (Two-Level Qubit): K_ξ = ½ x σ_z + ln[2 cosh(x/2)] I gives Var(σ_z/2) = 1/[4 cosh²(x/2)] and σ_1^(qubit)(x) = x / [2 cosh(x/2)] (peaking at 0.66274 for x ≈ 2.39936; 0.4320 at 50 mK, 0.5061 at 200 mK).',
            'Step 3 (Observables): Resonator variance Var(n̂) = 0.00837 (50 mK) → 0.6170 (200 mK) and qubit Ramsey Fisher info F_Q(T) = tanh²(x/2) = 0.9676 → 0.2883 are directly measurable in circuit QED (Eq. O.1).'
          ],
          resultEquation: {
            label: '(4.3)',
            status: 'Derived',
            unicodeHtml:
              'σ<sub>1</sub><sup>(bos)</sup>(<i>x</i>) = <i>x</i> / [ 2 sinh(<i>x</i>/2) ], &nbsp;&nbsp; σ<sub>1</sub><sup>(qubit)</sup>(<i>x</i>) = <i>x</i> / [ 2 cosh(<i>x</i>/2) ]<br/><i>F</i><sub>Q</sub><sup>qubit</sup> = tanh<sup>2</sup>(<i>x</i>/2), &nbsp;&nbsp; Var(<i>n̂</i>) = 1 / [ 4 sinh<sup>2</sup>(<i>x</i>/2) ]',
            plainText: 'σ_1^(bos)(x) = x/[2 sinh(x/2)],  σ_1^(qubit)(x) = x/[2 cosh(x/2)],  F_Q^qubit = tanh²(x/2),  Var(n̂) = 1/[4 sinh²(x/2)]',
            caption:
              'Exact bosonic vs. two-level qubit split KMS dispersions and measurable circuit-QED observables (App. D & O).'
          },
          takeaway:
            'Distinguishing bosonic x/[2 sinh(x/2)] from qubit x/[2 cosh(x/2)] resolves the cryogenic thermal-clock limit and replaces frequency-shift claims with F_Q(T) and Var(n̂).'
        }
      },
      {
        number: '4.4',
        anchorId: 'sec-4-4',
        title: 'Cited Krein Lorentzian Spectral Triple & Smeared Poset Dirac Convergence',
        focusSummary: 'Explicitly cites Belenchia–Benincasa–Dowker [97] for smeared causal-poset convergence at rate O((ℓ_Pl/ℓ_smear)²) + O((ℓ_smear/L_curv)²).',
        epistemicStatus: 'Cited',
        paragraphs: [
          'Following Chamseddine–Connes spectral geometry [49, 50, 51] and the causal-set nonlocal scalar/Dirac program of Belenchia–Benincasa–Dowker [52, 53, 54, 97] (cited from the external causal-set literature rather than derived as an original theorem of this work), we embed a Krein Lorentzian triple (𝒜_𝒞, ℋ_𝒞, 𝒟_{𝒞, ℓ_smear}, J_Krein) with fundamental symmetry J_Krein = γ⁰ (J_Krein² = +1) over locally finite Poisson-sprinkled causal posets (𝒞, ≺).',
          'Explicit Smeared Convergence Rate & Krein Doubling Caveat [97, 119]: Because un-smeared discrete causal-set d’Alembertians suffer O(1) Poisson shot noise and fail to converge in uniform operator norm as spacing → 0, Belenchia–Benincasa–Dowker smearing across mesoscopic window ℓ_Pl (~10⁻³⁵ m) ≪ ℓ_smear (~10⁻¹⁸ m) ≪ L_curv is essential. Within this window, Poisson shot-noise variance scales as O((ℓ_Pl/ℓ_smear)²) < 10⁻³⁴ (RMS operator fluctuation O(ℓ_Pl/ℓ_smear) < 10⁻¹⁷) while macroscopic curvature corrections scale as O((ℓ_smear/L_curv)²); on compactly supported test spinors f ∈ C_c^∞(M), ⟨𝒟_{𝒞, ℓ_smear} f⟩ converges strongly in smeared test-function topology at algebraic rate O((ℓ_Pl/ℓ_smear)²) + O((ℓ_smear/L_curv)²) to γ^μ(∇_μ + i A_μ) (Eq. 4.4). Because Lorentzian Krein triples exhibit fermion-doubling degeneracies in the finite spectral sector unless projected onto Weyl–Majorana chirality subspaces, extending this continuum limit across the spectral multiplet A_F^{H11} requires explicit chiral projection [119] (tracked in OP-4).'
        ],
        equation: {
          label: '(4.4)',
          status: 'Cited',
          unicodeHtml:
            '(𝒜<sub>𝒞</sub>, ℋ<sub>𝒞</sub>, 𝒟<sub>𝒞,ℓ</sub>, <i>J</i><sub>Krein</sub>) &nbsp;⇒&nbsp; ⟨(𝒟<sub>𝒞,ℓ</sub> − γ<sup>μ</sup>(∇<sub>μ</sub> + <i>i A</i><sub>μ</sub>))<i>f</i>⟩ = <i>O</i>((ℓ<sub>Pl</sub>/ℓ<sub>smear</sub>)<sup>2</sup>) + <i>O</i>((ℓ<sub>smear</sub>/<i>L</i><sub>curv</sub>)<sup>2</sup>)',
          plainText:
            '(A_C, H_C, D_{C,ℓ}, J_Krein) ⇒ ⟨(D_{C,ℓ} − γ^μ(∇_μ + i A_μ))f⟩ = O((ℓ_Pl/ℓ_smear)²) + O((ℓ_smear/L_curv)²)',
          caption:
            'Smeared Lorentzian Krein causal-poset Dirac convergence rate cited from Belenchia–Benincasa–Dowker [97].'
        }
      },
      {
        number: '4.5',
        anchorId: 'sec-4-5',
        title: 'All-Pass Internal Unitarity, Hayward–RW Barrier Transmission |T_bar|² & T_echo(ω)',
        focusSummary: 'Corrects WKB barrier accounting: e^{−3.386} = 0.0338 is barrier power transmission |T_bar|² (|T_bar| = 0.184, |R_bar|² = 0.9662) paired with an explicitly assumed inner cavity boundary R_core(ω).',
        epistemicStatus: 'Ansatz',
        paragraphs: [
          'In discrete RES=RAG dynamics [2], internal probability conservation enforces an all-pass unitary transfer matrix |H(e^{iω})| = 1 conserving Parseval norm ∑_n |h_n|² = 1 across strictly acyclic poset steps (𝒞, ≺).',
          'Correcting Barrier Transmission vs. Reflection (App. P §P.3 & Cardoso–Pani [111]): Global unitarity |H(e^{iω})| = 1 does NOT fix exterior echo amplitude. On the assumed Hayward metric ansatz (§6.3, ℓ_0 = 2⁻¹/⁴ ℓ_Pl), the Regge–Wheeler angular-momentum barrier V_RW(r) has WKB tunneling integral 2 ∫_{r_1}^{r_2} √(V_RW(r) − ω_QNM²) dr/f(r) ≈ 3.386, which yields barrier POWER TRANSMISSION |T_bar(ω_QNM)|² = e^{−2S_WKB} = 0.0338 (transmission amplitude |T_bar| = 0.184) and barrier power reflection |R_bar(ω_QNM)|² = 1 − |T_bar|² = 0.9662 (noting that the leading Schutz–Will turning-point WKB formula breaks down strictly near the Regge–Wheeler barrier peak ω ≈ ω_QNM where transmission reaches O(1), requiring full wave-scattering integration rather than semiclassical exponentials). Modeling the regular interior with an explicitly ASSUMED reflective Boltzmann inner-cavity boundary condition R_core(ω) = e^{−ω/(2 T_c*)} (sitting near r_+ + O(ℓ_0²/r_+); static Hayward cores possess no hard wall without this inner boundary ansatz) yields cavity echo transfer function T_echo(ω) = [T_bar²(ω) R_core(ω) e^{iω Δt_echo}] / [1 − R_bar(ω) R_core(ω) e^{iω Δt_echo}] = K_echo e^{iφ_1} + ∑_{n≥2} R_eff R_bar^{n−1} e^{i n ω Δt_echo}.',
          'Interior-Sourced Single-Pass vs. Exterior Double-Pass Amplitudes & Mandatory OP-5 Caveat: Notice the critical physical distinction: an exterior inspiral–ringdown wave traversing the potential barrier twice acquires double-pass amplitude |T_bar|² |R_core| ≤ 0.0338 (~3.4% amplitude, stacked 3G SNR_local ≈ 1.7, unobservable), whereas an interior near-horizon core excitation leaking outward once acquires single-pass amplitude |T_bar| = 0.184 (3.38% transmitted power, |R_bar|² = 96.62% retained). Conditional on the interior-sourced |T_bar| = 0.184 ansatz and assumed inner wall R_core(ω) with free template parameters (K_echo, φ_n, Δt_echo, χ_f), stacking ≥ 50 SNR > 100 3G CE/ET mergers yields local SNR ≈ 9.2 and look-elsewhere-corrected global significance Z_global = 8.57σ (1D) / 8.20σ (phase-marginalized, N_trials = 280 over Δt ∈ [10, 150] ms), remaining consistent with LVK O3/GWTC-3 GR ringdown and dedicated echo searches placing order-unity O(0.4–0.9) amplitude limits ([110] for GR ringdowns; [118, 136] for echoes). Full 3+1D numerical relativity (OP-5) is mandatory before making any physical echo claim.'
        ]
      }
    ]
  },
  {
    number: 5,
    anchorId: 'chapter-5',
    runningLabel: 'Chapter 5',
    title: 'Born–Oppenheimer WDW Unfreezing, Unbounded S¹ Spectrum, BFV Checks & BKM Flow',
    leadSummary:
      'Derives Eq. (5.1) line by line from Eq. (1.1) with explicit DeWitt Laplace–Beltrami ordering and product Sobolev domain Dom(Ĥ_grav) ∩ (H¹(S¹) ⊗ H_matter), compares quantitatively with Gambini–Porto–Pullin realistic clocks [12, 130], notes truncated 3+1 BFV–BRST limits, and restricts BKM gradient flow Eq. (5.2) to KMS detailed balance [99, 100].',
    subsections: [
      {
        number: '5.1',
        anchorId: 'sec-5-1',
        title: 'Born–Oppenheimer Unfreezing, Self-Adjoint S¹ Domain & Realistic Clock Comparison',
        focusSummary: 'Derives Eq. (5.1) from Eq. (1.1) with operator ordering and product domain details, states Theorem 5.1 on essential self-adjointness with Berry holonomy, and benchmarks against Unruh–Wald [123] and Gambini–Porto–Pullin [12, 130].',
        epistemicStatus: 'Derived',
        paragraphs: [
          'Line-by-Line Born–Oppenheimer Derivation of Eq. (5.1) & Operator Ordering: We specify the Laplace–Beltrami (covariant DeWitt-metric) factor ordering for Ĥ_grav = −(ℏ²/2) G^{-1/2} δ/δq_ab (G^{1/2} G_{abcd} δ/δq_cd) + V_grav[q_ab, ψ, φ] acting on dense core C_c^∞(Riem(Σ)/Diff₀(Σ)) ⊗ H¹(S¹) ⊗ Dom(Ĥ_matter) (since H¹(S¹) alone does not close tensor-product domains against unbounded Ĥ_matter, closure requires graph-norm intersection Dom(Ĥ_total) = Dom(Ĥ_grav) ∩ [H¹(S¹) ⊗ Dom(Ĥ_matter)]). Substituting factorized bundle wavefunctional Ψ[q_ab, ψ, φ, θ] = Φ[q_ab, ψ, φ] χ(θ; q_ab) into Eq. (1.1), writing Φ = A exp(i S_grav/ℏ) in the WKB regime, and identifying cross-term −iℏ G_{abcd}(δS_grav/δq_ab) δχ/δq_cd ≡ −iℏ ∂χ/∂τ_WKB yields Eq. (5.1): iℏ ∂χ/∂τ_FR = [Ĥ_matter + H_Fisher] χ, valid when adiabatic error Δ_BO = |⟨χ|∇_q² χ⟩|/|Ĥ_grav Φ/Φ| = O(ℏ/S_grav) ≪ 1. Physical inner product ⟨Ψ₁|Ψ₂⟩_phys proceeds via Rieffel group-averaging with compact flat S¹ measure dμ = ds/L (topology S¹ = ℝ/Lℤ, L = 2π on qubit equators); on stationary semiclassical branches, {Ĥ_grav+matter + H_Fisher, H_Fisher}_PB ≈ 0 closes weakly. Note candidly that this local BO factorization resolves only the semiclassical rank-preserving frozen-formalism facet and does not solve the global multiple-choice clock problem [6–8].',
          'Theorem 5.1 (Essential Self-Adjointness on Twisted S¹ Sections) & Flat Berry Holonomy: On compact S¹ of Bures circumference L with flat measure dμ = ds/L, symmetric operator H_Fisher = −i E_mod σ_1 (∂_s − i A_Berry) defined initially on smooth twisted sections D_0 = {χ ∈ C^∞(ℝ) : χ(s + L) = exp(i Φ_Berry) χ(s)} is essentially self-adjoint, with unique self-adjoint extension on the twisted Sobolev domain H_Φ¹(S¹) and discrete doubly UNBOUNDED spectrum Spec(H_Fisher) = {E_mod σ_1 (2πk/L − Φ_Berry/L) : k ∈ ℤ}. Because Spec(H_Fisher) is unbounded below, Pauli’s 1933 theorem [55] is circumvented cleanly; flat holonomy Φ_Berry enters only closed-loop spectral shifts Φ_Berry/L and vanishes from local single-pass tick increments dτ. Physical separation of the positive-frequency branch k > 0 relies on macroscopic WKB gravitational gap ΔE ≫ ℏ|dE/dt|/ΔE suppression along adiabatic semiclassical histories (breaking down at Planck scales or M ≫ 1 multi-clock entanglement, OP-2/3).',
          'Ideal S¹ Clock vs. Bounded Physical Qubit Clock & Gambini–Porto–Pullin Comparison [12, 130]: We distinguish sharply between the idealized unbounded S¹ phase-momentum clock H_Fisher (k ∈ ℤ, circumventing Unruh–Wald [123] and Peres [127] objections) and the physical two-level transmon qubit used in laboratory tomography (bounded spectrum ±ℏω_0/2, subject to Unruh–Wald [123] and Peres [127] finite probability of backward ticks over unbounded intervals). Compared quantitatively against Gambini–Porto–Pullin (GPP) realistic quantum clocks [12, 130]—which induce fundamental minimal time uncertainty δτ_GPP ~ τ_0^{2/3} T^{1/3} (~10⁻²⁹ s over 1 s, matching Salecker–Wigner–Ng in App. O) and universal off-diagonal decoherence γ_GPP ~ (E_1 − E_2)² τ_0 / ℏ²—IGRT keeps reversible unitary precession governed by SLD g_ij^QFI (producing no universal intrinsic decoherence on isolated inertial qubits while locating gravitational decoherence specifically in Araki matter-diamond coupling κ_ψ = 2.173×10⁻²¹ GeV⁻¹ tested in P2).'
        ],
        equation: {
          label: '(5.1)',
          status: 'Derived',
          unicodeHtml:
            '<i>i</i>ℏ (∂χ / ∂τ<sub>FR</sub>) = [ <i>Ĥ</i><sub>matter</sub> + <i>H</i><sub>Fisher</sub> ] χ<br/>Spec(<i>H</i><sub>Fisher</sub>) = { <i>E</i><sub>mod</sub> σ<sub>1</sub> (2π<i>k</i> / <i>L</i> − Φ<sub>Berry</sub>/<i>L</i>) : <i>k</i> ∈ ℤ } &nbsp;(essentially self-adjoint on <i>H</i><sub>Φ</sub><sup>1</sup>(<i>S</i><sup>1</sup>))',
          plainText:
            'iℏ ∂χ/∂τ_FR = [Ĥ_matter + H_Fisher] χ,   Spec(H_Fisher) = {E_mod σ_1 (2πk/L − Φ_Berry/L) : k ∈ ℤ}  (essentially self-adjoint on H_Φ¹(S¹))',
          caption:
            'Born–Oppenheimer unfrozen Schrödinger equation in Joules [J] on twisted Sobolev domain H_Φ¹(S¹), circumventing Pauli’s theorem via unbounded k ∈ ℤ spectrum.'
        }
      },
      {
        number: '5.2',
        anchorId: 'sec-5-2',
        title: 'Truncated 3+1 BFV–BRST Check, Picard–Lefschetz Contour & Ghost-Free L_UV',
        focusSummary: 'States plainly that {Ω_BFV, Ω_BFV} < 10⁻¹⁵ is a numerical identity of the minisuperspace/perturbative truncation and notes Euclidean-to-Lorentzian / CDT caveats.',
        epistemicStatus: 'Computed',
        paragraphs: [
          'Treating Eq. (3.1) as a pure Type Ia Horndeski action (G_{4,X} = 0 [25, 29]) eliminates higher-derivative Ostrogradsky instabilities classically. Following Chamseddine–Mukhanov [95], auxiliary Lagrange multiplier λ_UV enforcing bounded expansion χ(K_{ab}, g_μν) preserves a single scalar degree of freedom (propagating no extra ghost pole across the bounce surface when coupled to ekpyrotic attractor w_ekp = 2, β_LUV = 1 − 2ρ/ρ_max).',
          'Truncated 3+1 BFV–BRST Identity, Picard–Lefschetz & CDT Caveats (Appendix P §P.1): Extending the truncated minisuperspace/perturbative hypersurface constraints into 3+1 Batalin–Fradkin–Vilkovisky (BFV) ghost phase space via proper-time gauge-fixing fermion Ψ_gauge yields numerical residual {Ω_BFV, Ω_BFV} < 10⁻¹⁵; we state plainly that this is a numerical consistency identity of the truncated FLRW/perturbative constraint algebra rather than a proof of non-perturbative all-sector inhomogeneous 3+1 Dirac closure (OP-2). Simultaneously, deforming the minisuperspace lapse integral N ∈ (0, ∞) onto steepest-descent Picard–Lefschetz thimbles gives normalized weight 2.412 (subject to standard Euclidean-to-Lorentzian contour continuation caveats), while three-point Regge–CDT evaluation d_GH = [0.142, 0.0449, 0.0142] at N = [10⁴, 10⁶, 10⁸] simplices is consistent with O(N⁻¹/⁴) scaling (three points alone cannot establish a power law).'
        ]
      },
      {
        number: '5.3',
        anchorId: 'sec-5-3',
        title: 'Detailed-Balance BKM Dissipation, General CPTP Spohn Bound & Rank-Change Tension',
        focusSummary: 'Restricts BKM gradient-flow identity Eq. (5.2) strictly to KMS detailed-balance quantum Markov semigroups, computes τ_rel = (γ_↑ + γ_↓)⁻¹ on a Lindblad qubit, and addresses open-system rank-change tension.',
        epistemicStatus: 'Cited Theorem',
        paragraphs: [
          'Detailed-Balance BKM Gradient Flow vs. Spohn Monotonicity: Relative entropy S_Araki(ρ ‖ ρ_eq) has the Bogoliubov–Kubo–Mori (BKM) metric g_ij^BKM (fixed by Petz monotone f_BKM(t) = (t − 1)/ln t; Proposition 2.4) as its exact Hessian, separating reversible proper-time pacing (SLD g_ij^QFI in Eq. 4.1) from irreversible free-energy dissipation (BKM g_ij^BKM in Eq. 5.2). Because dS_Araki/dτ carries units [s⁻¹], the dynamical tensor is g̃_ij^BKM = τ_rel g_ij^BKM, where τ_rel = Γ_KMS⁻¹ identifies with the inverse Lindbladian spectral gap Δ_Lindblad⁻¹ under quantum log-Sobolev decay S_Araki(τ) ≤ e^{−2 α_LSI τ/τ_rel} S_Araki(0). Explicitly, for a two-level qubit under detailed-balance Lindblad rates γ_↓/γ_↑ = e^x relaxing toward p_eq = (1 + e^x)⁻¹, the Liouvillian gap is Δ_Lindblad = γ_↑ + γ_↓ = τ_rel⁻¹ and direct differentiation yields (d/dτ)S_Araki(p(τ) ‖ p_eq) = −τ_rel [ṗ²/(p(1−p))] = −g̃_{pp}^BKM ṗ² identically. Crucially, Eq. (5.2) holds strictly for KMS detailed-balance semigroups (Carlen–Maas [99], Wirth–Zhang [100]); general CPTP channels satisfy only Spohn’s inequality (d/dτ) S_Araki ≤ 0 [93].',
          'Coexistence & Tension With Rank-Preserving Clock Calibration: Irreversible thermalization changes purity (∂_τ p_k ≠ 0), creating a genuine physical tension: during active non-unitary relaxation, clock trajectories leave constant-rank leaves of S_reg unless probed via fast unitary phase pulses on timescale τ_pulse ≪ τ_rel (where rank stays constant to O(τ_pulse/τ_rel)) or tracked along stationary KMS equilibria (∂_τ p_eq = 0). Autonomous clock-tick dissipation satisfies ΔS_tick ≥ σ_1⁻² k_B (App. O §O.2) per distinguishable cycle.'
        ],
        theoremBox: {
          number: 'Cited Result 5.1 (Carlen–Maas [99] / Wirth–Zhang [100] / Spohn [93])',
          title: 'BKM Gradient Flow Under Detailed Balance vs. General CPTP Bound',
          status: 'Cited Theorem',
          hypotheses: [
            'H1: Φ_τ = exp(τ L*) is a finite/split Type I quantum Markov semigroup relaxing toward full-rank stationary KMS state ρ_eq with relaxation scale τ_rel = Δ_Lindblad⁻¹.',
            'H2 (Strict Equality): Φ_τ obeys KMS detailed balance with respect to ρ_eq (symmetric Dirichlet form).'
          ],
          statement:
            'Under H1–H2, relative-entropy flow equals instantaneous relaxation-weighted BKM gradient dissipation Eq. (5.2) with g̃_ij^BKM = τ_rel g_ij^BKM [99, 100]; without detailed balance H2, arbitrary CPTP semigroups obey Spohn’s monotonicity inequality (d/dτ) S_Araki ≤ 0 [93].'
        },
        equation: {
          label: '(5.2)',
          status: 'Cited Theorem',
          unicodeHtml:
            '(<i>d</i> / <i>d</i>τ) <i>S</i><sub>Araki</sub>(ρ(τ) ‖ ρ<sub>eq</sub>) = −σ<sub>EP</sub>(τ) = −<i>g̃</i><sub><i>ij</i></sub><sup>BKM</sup> <i>θ̇</i><sup><i>i</i></sup> <i>θ̇</i><sup><i>j</i></sup> ≤ 0<br/>(<i>g̃</i><sub><i>ij</i></sub><sup>BKM</sup> = τ<sub>rel</sub> <i>g</i><sub><i>ij</i></sub><sup>BKM</sup>, KMS DB)',
          plainText:
            '(d/dτ) S_Araki(ρ(τ) || ρ_eq) = −σ_EP(τ) = −g̃_ij^BKM θ̇^i θ̇^j ≤ 0  (g̃_ij^BKM = τ_rel g_ij^BKM, KMS DB)',
          caption:
            'Instantaneous relaxation-weighted BKM gradient-flow identity [s⁻¹] restricted to KMS detailed-balance semigroups [99, 100]; general CPTP channels obey Spohn monotonicity [93].'
        }
      }
    ]
  },
  {
    number: 6,
    anchorId: 'chapter-6',
    runningLabel: 'Chapter 6',
    title: 'Singularity Regularization: L_UV Bounce Ansatz, Matter-Bounce Transfer & Hayward Core',
    leadSummary:
      'Integrates ρ_max = 0.4094 ρ_Pl (9.10 × 10⁷⁵ GeV⁴) within an assumed L_UV bounce ansatz (resolving K_bounce ≈ 318/ℓ_Pl⁴ vs. static K_max = 48/ℓ_Pl⁴); states red n_T = −0.036 (below LiteBIRD), r = 24c_s³ = 0.0123, and canonical f_NL^{eq} = −4.38 from tuned inputs (c_w = 0.0030, c_s = 0.08); clarifies Hayward barrier transmission |T_bar|² = 0.0338 (|T_bar| = 0.184) plus assumed wall R_core(ω) with look-elsewhere Z_global = 8.57σ/8.20σ (OP-5 mandatory); and computes 1D QES remnant bounds.',
    subsections: [
      {
        number: '6.1',
        anchorId: 'sec-6-1',
        title: 'L_UV Bounce Ansatz, General-w Integration, Kretschmann Audit & BKL Dilution',
        focusSummary: 'Integrates the assumed L_UV modified Friedmann equation for general w, resolves dynamic FLRW K_bounce(w=0) ≈ 318/ℓ_Pl⁴ vs. static Hayward K_max = 48/ℓ_Pl⁴, and states initial-condition sensitivity of BKL shear dilution.',
        epistemicStatus: 'Hand-derived',
        paragraphs: [
          'The infrared Horndeski sector (Λ_3 ~ 10⁻¹³ eV) cannot cure Planckian singularities alone. Singularity regularization is modeled via an assumed UV limiting-curvature Lagrange-multiplier ansatz L_UV = λ_UV (χ − √(2/3) K + …) + f(χ) in Eq. (3.1) [95], chosen so that on homogeneous FLRW backgrounds it reproduces effective LQC holonomy dynamics H² = (8πG/3) ρ (1 − ρ/ρ_max) (Eq. 6.1 [58, 59]), with γ_BI = 0.2375 fixed by black-hole entropy conventions (giving ρ_max = √3/(32π² γ_BI³) ρ_Pl = 0.4094 ρ_Pl = 9.095 × 10⁷⁵ GeV⁴). Mixing Chamseddine–Mukhanov limiting curvature with LQC ρ_max is explicitly an effective phenomenological ansatz rather than a unique UV derivation.',
          'General-w Solution, Dynamic K_bounce vs. Static K_max & BKL Input Sensitivity: Standard integration for constant w > −1 gives a(t)/a_min = [1 + (t/t_w)²]^{1/(3(1+w))} with t_w = [√(6πG ρ_max)(1+w)]⁻¹ [58, 59, 95] (Fig. 3) and ä/a|_{bounce} = +4πG ρ_max(1+w) > 0 (Proposition 6.1). Resolving the Kretschmann tension between static Hayward K_max = 48/ℓ_Pl⁴ and FLRW bounce curvature: evaluating K_FLRW = 12[(Ḣ + H²)² + H⁴] at H = 0, Ḣ = 4πG ρ_max(1+w) yields K_bounce = 192π² (ρ_max/ρ_Pl)² (1+w)² / ℓ_Pl⁴ = 317.6/ℓ_Pl⁴ (≈ 318/ℓ_Pl⁴ at w = 0; 564.6/ℓ_Pl⁴ at w = 1/3; 2858.5/ℓ_Pl⁴ at w = 2). Thus K_max = 48/ℓ_Pl⁴ applies strictly to static de Sitter black-hole interiors, whereas homogeneous L_UV caps H²/ρ rather than K (enforcing universal K ≤ 48/ℓ_Pl⁴ in w = 0 FLRW would require lowering ρ_max to ρ_Pl/(2π) ≈ 0.159 ρ_Pl). To dilute BKL shear (ρ_σ ∝ a⁻⁶), a pre-bounce ekpyrotic stiff attractor (w_ekp = 2.0 on the decoupled canonical branch—non-adiabatic Landau–Zener exp(−10²⁰) scalings are dropped) runs down to chosen transition a_tr = 5×10⁴ a_min (smoothed across Δt_junc ~ 300 τ_0) from initial shear fraction ρ_σ/ρ_tot = 0.25, giving ρ_σ/ρ_tot = 4.0 × 10⁻¹⁵ at ρ_max; changing (a_tr/a_min) by 10^{±1} shifts final shear by 10^{∓3}, underscoring initial-condition sensitivity. Post-bounce reheating T_reh = 3.40×10¹⁰ GeV and η_B = 6.13×10⁻¹⁰ likewise reflect tuned portal/leptogenesis inputs.'
        ],
        theoremBox: {
          number: 'Proposition 6.1',
          title: 'General-w FLRW Bounce Solution & Raychaudhuri Defocusing Under Assumed L_UV',
          status: 'Hand-derived',
          hypotheses: [
            'H1: Assumed holonomy/limiting-curvature ansatz L_UV yields H² = (8πG/3) ρ (1 − ρ/ρ_max) with ρ_max = 0.4094 ρ_Pl (dynamic w = 0 Kretschmann K_bounce ≈ 318/ℓ_Pl⁴).',
            'H2: Covariant fluid ρ̇ = −3Hρ(1+w) (w > −1) is preceded by tuned ekpyrotic input (w_ekp = 2.0, a_tr = 5×10⁴ a_min, initial ρ_σ/ρ_tot = 0.25 → 4.0×10⁻¹⁵ at bounce).'
          ],
          statement:
            'Under H1–H2, direct integration yields a(t)/a_min = [1 + (t/t_w)²]^{1/(3(1+w))} with ä/a = +4πG ρ_max (1 + w) > 0 at ρ = ρ_max (Appendix E).'
        },
        equation: {
          label: '(6.1)',
          status: 'Hand-derived',
          unicodeHtml:
            '<i>H</i><sup>2</sup> = (8π<i>G</i>/3) ρ (1 − ρ/ρ<sub>max</sub>), &nbsp; <i>a</i>(<i>t</i>)/<i>a</i><sub>min</sub> = [1 + (<i>t</i>/<i>t</i><sub><i>w</i></sub>)<sup>2</sup>]<sup>1/(3(1+<i>w</i>))</sup><br/>(<i>ä</i>/<i>a</i>)|<sub>bounce</sub> = +4π<i>G</i> ρ<sub>max</sub> (1 + <i>w</i>) &gt; 0, &nbsp; <i>K</i><sub>bounce</sub>(<i>w</i>=0) ≈ 318/ℓ<sub>Pl</sub><sup>4</sup>',
          plainText:
            'H² = (8πG/3)ρ(1 − ρ/ρ_max),  a(t)/a_min = [1 + (t/t_w)²]^{1/(3(1+w))},  (ä/a)|_bounce = +4πG ρ_max(1+w) > 0,  K_bounce(w=0) ≈ 318/ℓ_Pl⁴',
          caption:
            'Assumed L_UV bounce equation (ρ_max = 0.4094 ρ_Pl = 9.095 × 10⁷⁵ GeV⁴), general-w profile, and dynamical Kretschmann scalar.'
        }
      },
      {
        number: '6.2',
        anchorId: 'sec-6-2',
        title: 'Mukhanov–Sasaki Transfer: Tuned (c_w, c_s), r = 0.0123, Undetectable Red n_T & f_NL',
        focusSummary: 'Shows explicit Mukhanov–Sasaki [ζ_k]=[ζ_k′]=0 junction transfer, states (c_w = 0.0030, c_s = 0.08) are tuned free inputs, removes the claim that LiteBIRD probes n_T = −0.036, and separates canonical vs. DBI f_NL^{eq}.',
        epistemicStatus: 'Ansatz',
        paragraphs: [
          'During quasi-matter contraction [60] with UV dispersion ω²(k, τ) = k²(1 − k²/(a² M_Pl²)) + m_eff²(τ) (Eq. 6.2 [61]), Mukhanov–Sasaki modes v_k″ + (ω_k² − z″/z) v_k = 0 (z = a√(2ε_H M̄_Pl²)/c_s) yield primordial scalar index n_s − 1 = 12 w_contract / (1 + 3 w_contract) = −0.0363 (n_s = 0.9637 ≈ 0.964 [62]) and running α_s = dn_s / d ln k = [12 w_contract′/(1 + 3 w_contract)²]/(aH) = −3.6 × 10⁻⁵ (consistent with Planck −0.0045 ± 0.0067). Explicitly, spectral trace weight c_w = 0.0030 (fixing w_contract = −0.0030) and sound speed c_s = 0.08 are free inputs tuned to match n_s and r rather than first-principles derivations. Across the smooth bounce surface τ = 0 (transition width Δt_junc ~ 300 τ_0), matching Mukhanov–Sasaki curvature and tensor variables continuously across the hypersurface—[ζ_k] = 0, [ζ_k′] = 0, [h_k] = 0, [h_k′] = 0 in constant-density slicing—transmits the k^{−3/2 + n_s/2} contracting spectrum into the expanding radiation phase with O(k²/(a_min M_Pl)²) UV suppression.',
          'Tensor Amplitude r = 0.0123, Removal of LiteBIRD n_T Claim & Canonical f_NL^{eq} = −35/8: Because scalar and tensor pumps satisfy a″/a = z″/z for constant w_contract and c_s, the tensor tilt is identically red n_T = −0.0363. However, at r = 24 c_s³ = 0.0123 (with ε_bounce ≈ 3/2 and tuned c_s = 0.08), LiteBIRD [86] and Simons Observatory [87] probe ONLY r = 0.0123 ± 0.0010 (SNR ≈ 12.3); LiteBIRD cannot measure n_T = −0.036 (whose cosmic-variance uncertainty at r ~ 0.01 is σ(n_T) ~ 0.2), so any claim of probing n_T with LiteBIRD is withdrawn. On the canonical k-essence matter-bounce branch (Cai et al. 2009 [96]), equilateral non-Gaussianity is c_s-independent at f_NL^{eq} = −35/8 = −4.38 (Planck: −26 ± 47), whereas a small-c_s DBI branch scales as |f_NL^{eq}| ~ 0.32/c_s² (requiring c_s ≳ 0.25 ⇒ r ≥ 0.375, excluded at the same tuned inputs). Multi-scalar ekpyrotic-to-matter transfer keeps isocurvature bounded at β_iso = 0.00176 ≪ 0.038 (App. O §O.6).'
        ],
        equation: {
          label: '(6.2)',
          status: 'Ansatz',
          unicodeHtml:
            '[ζ<sub><i>k</i></sub>] = [ζ<sub><i>k</i></sub>′] = 0, &nbsp; <i>n</i><sub>s</sub> − 1 = <i>n</i><sub>T</sub> = 12 <i>w</i><sub>contract</sub> / (1 + 3 <i>w</i><sub>contract</sub>) = −0.036<br/><i>r</i> = 24 <i>c</i><sub>s</sub><sup>3</sup> = 0.0123 &nbsp;(only <i>r</i> probed; canonical <i>f</i><sub>NL</sub><sup>eq</sup> = −35/8 = −4.38)',
          plainText:
            '[ζ_k] = [ζ_k′] = 0,  n_s − 1 = n_T = 12 w_contract/(1 + 3 w_contract) = −0.036,  r = 24 c_s³ = 0.0123 (only r probed; canonical f_NL^{eq} = −35/8)',
          caption:
            'Mukhanov–Sasaki junction transfer evaluated at tuned inputs c_w = 0.0030 and c_s = 0.08: r = 0.0123, undetectable red n_T = −0.036, α_s = −3.6×10⁻⁵, and canonical f_NL^{eq} = −4.38 [96].'
        }
      },
      {
        number: '6.3',
        anchorId: 'sec-6-3',
        title: 'Assumed Hayward Core, Barrier Transmission |T_bar|² = 0.0338 & Echo Wall Caveats',
        focusSummary: 'States Hayward metric is an assumed ansatz (not solved from Eq. 3.1), corrects WKB e^{−3.386} = 0.0338 as barrier power transmission |T_bar|² with assumed inner wall R_core(ω), reports look-elsewhere Z_global = 8.57σ/8.20σ vs. exterior SNR ≈ 1.7, drops < 10⁻⁷⁰ claims, and mandates OP-5 3+1D NR.',
        epistemicStatus: 'Ansatz',
        paragraphs: [
          'Assumed Hayward Metric Ansatz & Mass-Inflation Model Caveat: We model a regular spherical interior via Bardeen–Hayward lapse ansatz f(r) = 1 − (2GMr²)/(r³ + 2GMℓ_0²) (Eq. 6.3, Fig. 5 [64, 65, 67])—this metric is an input ansatz rather than a derived static solution of Eq. (3.1). Matching K_Hayward(0) = 24/ℓ_0⁴ to static core cap K_max = 48/ℓ_Pl⁴ fixes ξ_0 = 2⁻¹/⁴ ≈ 0.8409, extremal radius r_* = √3 ℓ_0, and M_rem = 1.09236 M_Pl. Regular black holes with Cauchy horizons r_− suffer dynamical Carballo-Rubio et al. mass-inflation instability [66, 68, 105]; our 1+1D Hayward–Vaidya integration imposing a limiting-curvature density cap (max κ_− ℓ_0 = 0.9294 < 1 [fn. 1], Israel–Darmois gluing ρ_infl/ρ_Pl = 0.4094 < 0.41; Appendix L) is strictly a toy saturation model and does not resolve the full Carballo-Rubio instability, nor do stationary axisymmetric Kerr–Hayward (κ_− ℓ_0 ≤ 0.6639, K(0, π/2) ≤ 48/ℓ_Pl⁴), RN–Hayward (0.2614), or superradiance (gain 0.2048 < 1) bounds prove dynamical 3+1D rotating stability. Moreover, standard 30+30 M_⊙ IMR parameters (M_f = 57.1 M_⊙, χ_f = 0.686, f_220 = 299.4 Hz, τ_220 = 3.74 ms) are pure GR NR fits unaffected by IGRT by construction.',
          'WKB Barrier Transmission |T_bar|² = 0.0338, Assumed Core Wall R_core(ω) & Interior vs. Exterior SNR (Triage 4; GR ringdown [110], echo bounds [111, 118, 136]): As established in §4.5, WKB integration across the Regge–Wheeler photon-sphere potential at r_peak ≈ 3M gives barrier power transmission |T_bar(ω_QNM)|² = e^{−2S_WKB} = e^{−3.386} = 0.0338 (amplitude transmission |T_bar| = 0.184, barrier power reflection |R_bar|² = 1 − |T_bar|² = 0.9662; near ω ≈ ω_QNM turning points full wave scattering replaces leading WKB). Because an unperturbed static Hayward metric has no physical reflecting wall in the exterior region, any echo cavity transfer T_echo(ω) = T_bar(ω) R_core(ω) / [1 − R_bar(ω) R_core(ω) e^{iω Δt_echo}] (Δt_echo = (2r_s/c) ln(r_s/ℓ_0) ≈ 103.9 ms at 57.1 M_⊙) relies explicitly on an ASSUMED inner core reflection coefficient R_core(ω) parameterized near r_+ + O(ℓ_0). We explicitly separate two physical regimes: (a) an interior-sourced burst escaping once through the barrier gives first-echo amplitude |T_bar| = 0.184 (3G stacked SNR_local ≈ 9.2 over ≥50 SNR > 100 mergers); applying the N_trials ≈ 280 look-elsewhere correction across Δt ∈ [10, 150] ms reduces significance to Z_global = 8.57σ (1D max) and Z_global = 8.20σ (phase-marginalized), while (b) exterior-sourced waves tunneling in, reflecting off R_core, and re-emerging suffer double-pass attenuation |T_bar|² |R_core| ≤ 0.0338, giving SNR_local ≈ 1.7 (unobservable in 3G stacks). Core-induced prompt QNM shifts scale negligibly with (ℓ_0/r_+)^p (any < 10⁻⁷⁰ isospectrality-breaking numerical quote is dropped as beyond meaningful physical precision). Template free parameters are (K_echo, φ_n, Δt_echo, χ_f, t_0) with ~8–12% precession/overtone scatter and < 3% polar–axial barrier mixing. Existing LVK O3/GWTC-3 GR ringdown [110] and dedicated echo [118, 136] searches impose amplitude bounds of order unity O(0.4–0.9), leaving both branches unexcluded today; however, executing full 3+1D NR BSSNOK/CCZ4 binary Hayward mergers (OP-5) and blinded Bilby/PyCBC BayesWave injection studies (OP-4) is MANDATORY before any physical GW echo claim.'
        ],
        equation: {
          label: '(6.3)',
          status: 'Ansatz',
          unicodeHtml:
            '<i>f</i>(<i>r</i>) = 1 − (2<i>GMr</i><sup>2</sup>)/(<i>r</i><sup>3</sup> + 2<i>GM</i>ℓ<sub>0</sub><sup>2</sup>), &nbsp; ξ<sub>0</sub> = 2<sup>−1/4</sup>, &nbsp; |<i>T</i><sub>bar</sub>|<sup>2</sup> = 0.0338 &nbsp;(|<i>T</i><sub>bar</sub>| = 0.184)<br/><i>T</i><sub>echo</sub>(ω) = <i>T</i><sub>bar</sub> <i>R</i><sub>core</sub> / [1 − <i>R</i><sub>bar</sub> <i>R</i><sub>core</sub> <i>e</i><sup><i>i</i>ω Δ<i>t</i><sub>echo</sub></sup>] &nbsp; (<i>Z</i><sub>global</sub> = 8.57σ / 8.20σ, <i>N</i><sub>trials</sub>=280)',
          plainText:
            'f(r) = 1 − (2GMr²)/(r³ + 2GMℓ_0²),  ξ_0 = 2⁻¹/⁴,  |T_bar|² = 0.0338 (|T_bar| = 0.184),  T_echo(ω) = T_bar R_core / [1 − R_bar R_core e^{iω Δt_echo}]',
          caption:
            'Assumed Hayward metric ansatz with barrier transmission |T_bar|² = 0.0338, assumed inner wall R_core(ω), and look-elsewhere Z_global = 8.57σ/8.20σ (interior |T_bar|=0.184) vs. exterior SNR_local ≈ 1.7; OP-5 3+1D NR mandatory.'
        }
      },
      {
        number: '6.4',
        anchorId: 'sec-6-4',
        title: '1D Hayward QES Island Bound, Giddings Caveat, Evaporation & Local QFC',
        focusSummary: 'Frames S_rem ≤ 6.664 nats strictly as a 2D CFT s-wave model bound (c_bulk = 1) with Giddings degeneracy caveats, evaluates local apparent-horizon QFC, and flags Ω_rem h² = 0.1170 as lacking a PBH formation scenario.',
        epistemicStatus: 'Hand-derived',
        paragraphs: [
          '1D QES Island Model Bound (c_bulk = 1) & Giddings Degeneracy Caveat: Within an adiabatic (a ≪ GM/c², M > 1.2 M_rem) s-wave 2D CFT reduction using central charge c_bulk = 1 (neglecting higher-ℓ greybody barriers and endpoint backreaction, OP-5), generalized entropy S_gen(r_I) = Area(r_I)/(4Gℏ) + (c_bulk/6) ln[(r_I − r_+)(r_b − r_I)/(r_I ℓ_0)] transitions at the Page time [69] from trivial I = ∅ to a QES saddle r_I = r_+ − (c_bulk ℓ_Pl²)/(12π r_+) = r_+ − O(ℏ/(Mc)) (Appendix E [70, 71]). As adiabatic Hawking evaporation [63] proceeds (quantitative timescale t_evap ~ (M_0/M_Pl)³ τ_0 requires spin- and frequency-dependent greybody factors; App. O §O.4), pinching r_I → r_* = √3 ℓ_0 gives an s-wave area bound S_rem ≤ 3π/√2 ≈ 6.664 nats. Candidly, this bound neglects arbitrary bulk matter-species multiplicity and does not resolve Giddings’ infinite-remnant-degeneracy objection outside the simplified adiabatic s-wave model. Similarly, assigning Planck-mass remnants Ω_rem h² = 0.1170 in P1 (§7.2) is an un-derived phenomenological placeholder lacking a primordial black-hole (PBH) formation scenario or abundance calculation.',
          'First Law & Local Apparent-Horizon QFC Check: Regular interior thermodynamics satisfies dM = T_H dS_BH + V_core dP_core [105]; along dynamical Hayward–Vaidya apparent horizons, Appendix P §P.4 evaluates dΘ/dA_V ≤ 0 on those specific solutions as a local consistency check conditional on Bousso’s unproven QFC [72] (reducing to proved QNEC [40, 94] on flat/Killing horizons)—not as a general proof of QFC.'
        ]
      }
    ]
  },
  {
    number: 7,
    anchorId: 'chapter-7',
    runningLabel: 'Chapter 7',
    title: 'Companion Paper II Extension (R5.1): Early-Braiding H_0, 8k MCMC, ULDM & Protocols P1–P6',
    leadSummary:
      'Condensed Synthesis allocated to Companion Paper II (R5.1), quarantined from Paper I Core Eq. (4.1) & Eq. (O.1): reports compressed 8k MCMC H_0 = 70.74 ± 0.70 (bench 70.77 ± 0.72, ΔAIC = −1.84 inconclusive vs. ΛCDM, failing Planck at 3.8σ & DESI DR2 at 2.6σ), generic quadratic 2:1 ULDM–PTA coupling, and revised Protocols P1–P6 (Triage 1–4).',
    subsections: [
      {
        number: '7.1',
        anchorId: 'sec-7-1',
        title: 'Early-Braiding H_0, 8k 5D MCMC, Prior Sensitivity & Planck/DESI Tensions',
        focusSummary: 'Summarizes Companion Paper II cosmology: compares f_EDE = 0.148 against Poulin/Hill constraints, acknowledges Planck (3.8σ) and DESI (2.6σ) failure plus high S_8 = 0.819, and separates coupled vs. uncoupled thawing (w_0, w_a).',
        epistemicStatus: 'Fitted Model Output',
        paragraphs: [
          'Companion Paper II Condensed Synthesis (R5.1) & Model Dynamics: Under the minimal core vs. phenomenology split (§8.1), Chapter 7 provides a condensed synthesis of cosmology allocated to [Companion Paper II, in prep.] (details in App. K & O). In polar decomposition Z(x) = ψ(x) exp(i φ_DE/f_φ), thawing PNGB dark energy V_DE = V_0[1 − cos(φ_DE/f_φ)] with f_φ = M̄_Pl (total excursion Δφ_5/M̄_Pl = 0.217 < 1, consistent with Galileon decoupling once late braiding shuts off before z ~ 0) couples to pre-recombination Horndeski early braiding (tuned f_EDE = 0.148 near z_eq, c_s² ∈ (0, 1], c_GW = c, ISW A_ISW ≈ 1.04). Note explicitly that uncoupled late-time thawing integration (θ_i = 1.95, Fig. 4) yields (w_0 = −0.908, w_a = −0.177), whereas coupled early-braiding yields effective (w_0 = −0.831, w_a = −0.542) [73, 74]: such negative w_a with w ≥ −1 relies on braiding beyond a pure thawing PNGB and is falsified cleanly if phantom crossing (w < −1) persists across combined DESI DR2+CMB+SN contours. Compared with published EDE fits—Poulin et al. [132] (f_EDE ~ 0.10–0.12) vs. Hill et al. [133] showing ACT/SPT damping-tail sensitivity—our tuned f_EDE = 0.148 lies above typical ACT+Planck bounds and requires full CLASS/hi_class runs against unbinned Planck PR4, ACT DR6 [113], SPT-3G [114], and DESI DR2 [74] (OP-1).',
          '8k 5D MCMC, Prior Sensitivity, S_8 Tension & Failure to Solve Hubble Tension: Running an 8,000-step 5D Metropolis–Hastings MCMC (2,000 burn-in, acceptance 59.2%, ESS ≈ 1,850, Gelman–Rubin R̂ − 1 = 0.0053, deterministic seed 20260707; SH0ES M_B anchor; compressed N_data = 64 summary likelihood with Eisenstein–Hu T(k) calibration; Fig. 11 & Fig. 17) under k_eff = 2 continuous moduli (θ_i = 1.956 ± 0.146, β_EDE = 0.042 ± 0.013) plus H_0 ∈ (64, 78) and Ω_m yields H_0 = 70.74 ± 0.70 km s⁻¹ Mpc⁻¹ (fiducial 70.77 ± 0.72), Ω_m = 0.3112 ± 0.0058, S_8 = 0.819 ± 0.010, Δχ² = −5.84, ΔAIC = −1.84 (ΛCDM Δ_i = +1.84 < 2 [117]—inconclusive), and Δln Z = +1.42 (posterior-predictive χ² test p_PPP ≈ 0.34). Bayesian evidence shifts with prior width w_prior ∈ {0.5, 1, 2} across (1.48, 1.42, 1.14), confirming prior sensitivity. Critically: S_8 = 0.819 sits ~2.5σ high against KiDS-1000 / DES Y3 weak lensing [75, 76], Planck 2018 (67.36 ± 0.54) disagrees at 3.8σ (representing a failure to fit Planck), and DESI DR2 (68.5 ± 0.5 [74]) disagrees at 2.6σ—IGRT DOES NOT SOLVE the Hubble tension. Public MCMC chains, seeds, and H(z) vs. DESI BAO curves (Fig. 17) are reproducible via scripts/igrt-cosmology-suite.mjs.'
        ],
        theoremBox: {
          number: 'Cosmological Summary 7.1',
          title: 'Companion Paper II (R5.1): Compressed 8k 5D MCMC & Unresolved Cosmological Tensions (k_eff = 2)',
          status: 'Fitted Model Output',
          hypotheses: [
            'H1: Allocated to Companion Paper II (R5.1): transient Horndeski braiding (tuned f_EDE = 0.148 near z_eq) preserves c_GW = c, 0 < c_s² ≤ 1, and shuts off prior to z ~ 0 Solar System screening.',
            'H2: 8,000-step 5D MCMC (seed 20260707, ESS ≈ 1850, R̂−1 = 0.0053) fits compressed N_data = 64 summary under k_eff = 2 moduli (priors Ω_m, H_0 ∈ (64,78), θ_i, β_EDE).'
          ],
          statement:
            'Under H1–H2, posterior H_0 = 70.74 ± 0.70 (fiducial 70.77 ± 0.72) yields inconclusive ΔAIC = −1.84 and prior-sensitive Δln Z = +1.42 (1.48/1.42/1.14) while retaining Planck (3.8σ), DESI DR2 (2.6σ), and high S_8 = 0.819 tensions—not solving the Hubble tension.'
        }
      },
      {
        number: '7.2',
        anchorId: 'sec-7-2',
        title: 'Chosen 6.4 nHz Monopole ULDM (f_DM ≤ 0.02) & Generic Quadratic 2:1 Clock–PTA Signature',
        focusSummary: 'States φ_osc mass and f_DM ≤ 0.02 are chosen inputs, gives clock-coupling Δβ_eff Lagrangian and Centers et al. stochasticity, and notes 2:1 clock–PTA correlation is generic to any quadratic ULDM (nil unique significance for IGRT).',
        epistemicStatus: 'Ansatz',
        paragraphs: [
          'Along Type Ia Horndeski gravity (c_GW = c, ξ_1 = 0 [29, 77, 78]), finite-algebra ansatz A_F^{H11} assigns holonomy mode φ_osc chosen input mass m_osc = 2.647 × 10⁻²³ eV (selected specifically to match clock band f_clock = 6.4 nHz, period 4.95 yr) and chosen cap f_DM ≤ 0.02 (Ω_osc h² = 0.0024) paired with un-derived remnant placeholder Ω_rem h² = 0.1170 (§6.4) for total Ω_DM h² = 0.1194. Fractional-ULDM Lyman-α bounds permit sub-percent/2% ultralight fractions near 10⁻²³ eV (−3.96% at k = 10 h/Mpc, evading 100%-DM Rogers–Peiris [116]), while SMBH superradiance gaps sit near 10⁻¹⁹–10⁻²¹ eV.',
          'Effective Clock Coupling, Stochasticity, Ephemeris & Non-Uniqueness [79–84, 102, 106, 115, 134]: Effective dilaton-photon Lagrangian L_int = −(Δβ_eff / 4)(φ_osc²/M̄_Pl²) F_μν F^{μν} induces dual-species fractional modulation ε_0 = ΔK_α Δβ_eff (φ_0²/2M̄_Pl²) with ⁸⁷Sr/¹⁷¹Yb sensitivity ΔK_α = +0.43 [106, 115] at local halo density ρ_DM,local = 0.3 GeV/cm³ (probing Δβ_eff > 3×10⁻¹⁰ above JILA/BACON ~10⁻¹⁸ optical links). Simultaneously, coherent φ_osc²(t) sources an isotropic Y_{00} PTA residual (14 ns peak for T_obs = 15 yr at f_PTA = 2 f_clock = 12.8 nHz, bin width Δf = 2.11 nHz, DE440 vs. DE441 ephemeris scatter 0.1–0.3 nHz, < 12% TT(BIPM) clock-fit absorption in synthetic recovery, White Rabbit / Tokyo–PTB decoupling, and Centers et al. [134] Rayleigh stochasticity relaxing deterministic amplitudes by ~3×). Crucially, the 2:1 clock–PTA frequency ratio (2.00 ± 0.08 over 15 yr, mock-checked SNR 25.1; App. F) is a generic kinematic property of ANY quadratically coupled scalar ULDM—its significance as a unique test of IGRT is nil.'
        ],
        equation: {
          label: '(7.1)',
          status: 'Fitted Model Output',
          unicodeHtml:
            'ℒ<sub>int</sub> = −(Δβ<sub>eff</sub>/4)(φ<sub>osc</sub><sup>2</sup>/<i>M̄</i><sub>Pl</sub><sup>2</sup>) <i>F</i><sub>μν</sub><i>F</i><sup>μν</sup> &nbsp;⇒&nbsp; <i>f</i><sub>PTA</sub><sup>(<i>Y</i><sub>00</sub>)</sup> = 2 <i>f</i><sub>clock</sub> = 12.8 nHz<br/><i>m</i><sub>osc</sub> = 2.65×10<sup>−23</sup> eV (chosen), &nbsp; <i>H</i><sub>0</sub> = 70.74 ± 0.70 (generic ULDM 2:1)',
          plainText:
            'L_int = −(Δβ_eff/4)(φ_osc²/M̄_Pl²) F_μν F^{μν} ⇒ f_PTA^(Y_00) = 2 f_clock = 12.8 nHz,  m_osc = 2.65×10⁻²³ eV (chosen), H_0 = 70.74 ± 0.70',
          caption:
            'Quadratic scalar ULDM–clock Lagrangian (ΔK_α = +0.43), early-braiding H_0 = 70.74, and generic 2:1 clock–PTA signature (non-unique to IGRT).'
        }
      },
      {
        number: '7.3',
        anchorId: 'sec-7-3',
        title: 'Ranked Protocols P1–P6, Mutual Independence & Revised Core Laboratory Tests (Triage 1, 3, 4)',
        focusSummary: 'Ranks Protocols P1–P6 by relevance to IGRT’s core clock mechanism (explaining the Triage 1, 3, 4 re-ranking), applies Triage 1 (qubit F_Q / resonator Var(n̂)), Triage 3 (HL-LHC 0.0022–0.0087 fb < 0.5σ direct reach & δσ_Zh^(tree)), and Triage 4 (|T_bar|² = 0.0338 & Z_global), and preserves mutual independence [fn. 2].',
        epistemicStatus: 'Computed',
        paragraphs: [
          'Core-Relevance Ranking & Triage 1, 3, 4 Rationale ([fn. 2], Tables 7.1–7.5, Fig. 8, Fig. 12): Rather than ordering experiments by raw signal-to-noise ratio in auxiliary cosmology/collider sectors (where early P1 ULDM and P6 Higgs-portal plots appeared highest), Triage 1, 3, 4 explicitly re-rank channels strictly by epistemic proximity to the Paper I core time mechanism Eq. (4.1): (Rank 1 — Direct Core Test, Triage 1) Laboratory Eq. (O.1) replaces the retracted 5 GHz transmon frequency-shift claim (existing 50–200 mK transmon data show P_1 ≈ 0.8%–2% without factor-of-two rate shifts) with Ramsey-visibility / tomography Fisher information F_Q(T) = tanh²(x/2) (0.9676 at 50 mK, V = 0.9837 → 0.2883 at 200 mK, V = 0.5370; ℏω_0/k_B = 0.2400 K), bosonic resonator photon variance Var(n̂) = 1/[4 sinh²(x/2)] (0.00837 → 0.6170), and qubit σ_1^(qubit) = x/[2 cosh(x/2)] (0.4320 → 0.5061), complemented by optical-clock bounds (§4.2, Table 4.2, Fig. 14). (Rank 2 — Prop. 3.2 Matter-Diamond Benchmark) P2 directly probes κ_ψ via 10⁻¹⁴ kg SiO₂ spheres of physical radius R_sph = 1.028 μm (distinct from Gran Sasso X-ray nuclear regularization parameter R_0^(nuc) > 0.54 μm [103], Fig. 16) at Δx = 180 nm, where benchmark η_Araki = κ_ψ/κ_0 = 4/3 predicts Γ_Araki = 1.18 s⁻¹ vs. 0.05 s⁻¹ UHV/BBR noise floor—~5–8 orders beyond state-of-the-art optomechanics [85, 103]. Meanwhile, Triage 3 demotes Φ_portal direct HL-LHC production to < 0.5σ (requiring FCC-hh for direct discovery, keeping precision κ_V), and Triage 4 separates interior single-pass echo bounds (Z_global = 8.57σ/8.20σ) from unobservable exterior double-pass reflection (|T_bar|² = 0.0338, SNR ≈ 1.7), moving auxiliary channels P1 and P3–P6 below Ranks 1–2.',
          'Independent Companion Paper II Channels (P1, P3–P6): The remaining channels test disjoint phenomenological extensions without testing Eq. (4.1): (P1) dual ⁸⁷Sr/¹⁷¹Yb + IPTA DR3 2:1 monopole test (generic quadratic ULDM, Δβ_eff > 3×10⁻¹⁰, SNR 25.1 [79–84, 106, 115, 134]); (P3) LiteBIRD/SO r = 0.0123 ± 0.0010 (n_T undetectable) & DESI DR2 [74, 86, 87, 96, 113, 114]; (P4) Hayward–RW echoes (Triage 4: |T_bar|² = 0.0338, |T_bar| = 0.184, assumed wall R_core(ω); interior SNR_local = 9.2 ⇒ Z_global = 8.57σ/8.20σ for N_trials = 280 vs. exterior SNR_local ≈ 1.7; LVK GR ringdown [110] and echo bounds O(1) [118, 136]; OP-5 3+1D NR mandatory); (P5) CANNEX ΔP_Ch ~ 10⁻¹⁰–2×10⁻⁹ N/m² [98, 104] (constrained by Burrage–Sakstein atom-interferometry/torsion limits [104]; Galileon screened at 4.2 cm ⇒ zero core test); and (P6) HL-LHC Φ_portal (Triage 3: Γ_tot = 6.66–26.64 GeV, σ_SM^{14 TeV} ≈ 1.4 fb ⇒ σ(gg → Φ → hh/VV) = 0.0022–0.0087 fb, < 0.5σ direct HL-LHC at 3000 fb⁻¹ and requiring 100 TeV FCC-hh for direct resonance discovery, while HL-LHC probes κ_V = cos θ_H, δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%], 1-loop −5.56×10⁻⁵, EWPO ΔS = +0.00091, ΔT = −0.00267, Δm_W = −1.45 MeV, BR(H → inv) = 0 < 0.107, and consistent 3 TeV unitarity [91, 112]). Null outcomes in P1 or P3–P6 exclude only those auxiliary ansätze.'
        ]
      }
    ]
  },
  {
    number: 8,
    anchorId: 'chapter-8',
    runningLabel: 'Chapter 8',
    title: 'Program Comparisons, Limitations, Program-Abandonment Criteria & Conclusions',
    leadSummary:
      'Compares IGRT with String Theory and six QG programs (Tables 8.1–8.3), commits to the Foundations Paper I vs. Phenomenology Paper II split (§8.1), declares all tuned spectral inputs, Table 0.4 provenance, and ΔAIC = −1.84 in Table 8.4 (§8.2), states explicit limitations, failure modes, and program-abandonment criteria including Triage 1 qubit tomography retraction (§8.3), summarizes conclusions (§8.4), and guides Appendices A–P (§8.5).',
    subsections: [
      {
        number: '8.1',
        anchorId: 'sec-8-1',
        title: 'Program Comparison, Formal Result Ledger & Minimal Core vs. Phenomenology Split',
        focusSummary: 'Benchmarks IGRT against String Theory and six quantum-gravity frameworks across Tables 8.1–8.3 and defines the Foundations vs. Phenomenology publication split.',
        epistemicStatus: 'Cited',
        paragraphs: [
          'Tables 8.1 (comparing Seven Quantum-Gravity Approaches including Page–Wootters, Connes–Rovelli, Unruh–Wald (1989), LQG, Causal Sets, String Theory, Asymptotic Safety, and Hořava–Lifshitz alongside Höhn–Smith–Lock QRF [101]), 8.2, and 8.3 summarize structural contrasts across competing Problem-of-Time and UV gravity programs, distinguish Cited mathematical theorems from Derived/Consistency/Ansatz/Fitted claims in the formal result ledger (§8.1), and record every experimental falsifier explicitly:',
          '1. 4D Base vs. Extra Dimensions & String Theory: Zero extra spatial dimensions; trivial P(M, PU(H)) and split E_stat(N) parameterize local statistical frames, while heavy HL-LHC scalar Φ_portal at 1.84 ± 0.18 TeV follows compressed A_F^{H11} trace hierarchy [91].',
          '2. Relational Clock Coupling vs. Page–Wootters [9], QRF [101] & Unruh–Wald (1989): Extends relational conditional states via Calibration Postulate Eq. (4.1) with smooth E_mod^(smooth), backreaction Eq. (3.3), and split Type I BKM/SLD geometry while matching Höhn–Smith–Lock [101] relational transitions for M = 2 and accommodating the Unruh–Wald (1989) theorem via doubly unbounded H_Fisher (k ∈ ℤ) on H¹(S¹) (§5.1).',
          '3. Out-of-Equilibrium Detailed Balance vs. Connes–Rovelli [10]: Combines split local KMS scaling σ_1(K_ξ) with Carlen–Maas detailed-balance BKM gradient flow [99, 100] and general Spohn CPTP bounds [93].',
          '4. Continuum Horndeski Action & BFV–BRST vs. LQG [58, 59] and Causal Sets [52–54, 97]: Checks 3+1 BFV–BRST {Ω_BFV, Ω_BFV} = 0 (< 10⁻¹⁵), Picard–Lefschetz thimble convergence, and Regge–CDT Gromov–Hausdorff scaling while pairing pure Type Ia Horndeski gravity with smeared Krein causal-set convergence [97].',
          '5. Minimal Core vs. Phenomenology Split (R5.1): Chapters 2, 4, 5 & Appendices A–D, L, M, N (and §O.2 Eq. O.1) form a standalone Minimal Core Foundations paper (Paper I), while Chapters 3, 6, 7 & Appendices E–K, O, P form a complete Phenomenology Companion paper (Paper II).'
        ]
      },
      {
        number: '8.2',
        anchorId: 'sec-8-2',
        title: 'Regime-Boundary Separation, Tuned Input Budget (k_eff = 2) & ΔAIC = −1.84',
        focusSummary: 'Synthesizes EFT scale separation (E_mod^(smooth), Z_ψ, Λ_local), declares all 18 fixed inputs vs. k_eff = 2 varied moduli in Table 8.4 and Table 0.4, and states the Burnham–Anderson ΔAIC parity assessment.',
        epistemicStatus: 'Consistency',
        paragraphs: [
          'Sharp scale separation ensures EFT consistency across all verified regimes (reproduced numerically by scripts/verify-igrt-monograph.mjs):',
          '1. Inertial & Unruh Modular Clock Scales (E_mod^(smooth)): Smooth quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] guarantees exact dτ_IGRT = dτ_GR at a = 0 (Worked Example 2.1, Calibration Postulate 4.1, §4.2, Appendix N) and smooth horizon crossover without a corner singularity.',
          '2. Terrestrial Screening Z_ψ = 7.05 × 10¹⁴ & Dressed Cutoff Λ_local = 4.67 μeV: Solar Vainshtein screening (r_V = 369.8 ly at H_0 = 70) suppresses |γ_PPN − 1| = 1.77 × 10⁻¹¹ (1 AU), 2.91 × 10⁻⁹ (30 AU), NFW halo breathing ≤ 1.9 × 10⁻¹³, and PSR J0737-3039 dipolar suppression < 3.44 × 10⁻¹⁵. On Earth (r_{V,⊕} = 5.33 ly), Z_ψ = 7.05 × 10¹⁴ lifts the local cutoff to Λ_local = 4.67 μeV (4.2 cm), isolating Galileons from sub-mm Casimir chambers and delegating P5 CANNEX tests (ΔP_Ch ~ 10⁻¹⁰–2 × 10⁻⁹ N/m²) to A_F^{H11}-embedded Chameleon φ_Ch (M_Ch = 2.44 meV).',
          '3. Explicit Tuned Inputs, Table 0.4 Origin Register & k_eff = 2 Audit (R5.2, Compressed A_F^{H11} Hierarchy): To prevent hidden free-parameter inflation, every calibrated input across Chapters 3, 6, and 7 is separated from computed outputs in Table 0.4 and Table 8.4: discrete spectral-trace weight c_w = 0.0030 (fixing w_contract = −0.0030), sound speed c_s = 0.08, early-braiding inputs (f_EDE = 0.148, β_EDE = 0.042, θ_i = 1.956), Vainshtein normalization γ = 0.83, holonomy ULDM mass and fraction (m_osc = 2.65×10⁻²³ eV, f_DM ≤ 0.02), Chameleon scale M_Ch = 2.44 meV, and portal parameters (m_portal = 1.84 TeV, sin θ_H ∈ [0.04, 0.08]). Within effective ansatz A_F^{H11} (Table 8.4), exactly k_eff = 2 varied continuous cosmological moduli (θ_i, β_EDE) enter ΔAIC = Δχ² + 2 k_eff alongside 18 fixed ansatz/coupling inputs, protected against Planck/electroweak destabilization via Kaloper–Padilla 4-form sequestering (§O.1). We state candidly that A_F^{H11} remains an Effective Ansatz—explicitly tracking Connes’ first-order condition [[D_F, a], J b⁰ J⁻¹] = 0 [135], Seeley–DeWitt a_0, a_2, a_4 bosonic heat-kernel calibration vs. discrete trace weights, tree-level Higgs 170 GeV threshold shifts [119], and Krein fermion doubling [119]—and connects functorially to Connes–Rovelli thermal time σ_t^ω [10].',
          'Candid Assessment of ΔAIC = −1.84 and Δln Z = +1.42 (Burnham–Anderson Scale [117]): Relative to ΛCDM on our compressed N_data = 64 dataset, the k_eff = 2 audit yields ΔAIC = −1.84 and Δln Z = +1.42. Statistically this leaves IGRT and ΛCDM empirically indistinguishable / weak, and IGRT does NOT resolve the Hubble or S_8 tensions:',
          '• Jeffreys Scale & Prior-Width / Nested Cross-Check: Under standard Bayesian evidence grading, 1 < |Δln Z| < 3 is weak-to-moderate positive evidence; doubling or halving continuous-prior widths shifts Δln Z = (1.48, 1.42, 1.14) and independent nested-sampling cross-check gives +1.38 ± 0.14.',
          '• Burnham–Anderson AIC Criterion [117] & Residual Tensions: Because IGRT attains ΔAIC = −1.84, simpler ΛCDM sits at Δ_ΛCDM = +1.84 < 2 and retains substantial empirical support—IGRT is NOT statistically preferred over ΛCDM. Moreover, H_0 = 70.74 ± 0.70 leaves 3.8σ tension with Planck and 2.6σ tension with DESI DR2, while S_8 = 0.819 remains high against KiDS/DES.',
          '• Dependence on Fitted Spectral Inputs: The likelihood delta is driven primarily by early-braiding H_0 and 2% ULDM, both fitted continuous moduli (Table 7.2).',
          'Summary: Existing cosmology does not favor IGRT over ΛCDM. The framework merits experimental testing via its independent falsifiable channels (H_0 < 68.5 exclusion, CMB damping tails [113, 114], 3G bright/dark standard sirens resolving DESI DR2 by 2038, CANNEX P5, echoes P4, and quantum thermometry Eq. 4.1 / Eq. O.1) using external Python/Julia CLASS + unbinned DESI DR2 MCMC chains (OP-1).'
        ]
      },
      {
        number: '8.3',
        anchorId: 'sec-8-3',
        title: 'Limitations, Failure Modes & Program-Abandonment Criteria',
        focusSummary: 'Documents structural failure modes (rank-change discontinuities, calibration circularity, compressed likelihood limits, non-static collapse gaps), records the Triage 1 qubit retraction, and states what would falsify the core now.',
        epistemicStatus: 'Consistency',
        paragraphs: [
          'Scientific accountability requires stating clearly where the present construction breaks down, which assumptions remain unproved (summarized alongside external validation in Open Problems Table 8.5, OP-1 through OP-6), and what experimental or mathematical outcomes mandate abandoning the framework or isolating its viable core:',
          '1. Rank-Changing Trajectories & Open-System Lindblad Decoherence: Eq. (4.1) holds strictly on rank-preserving leaves of split Type I detector algebras (∂_i p_k = 0). Across purity-changing quantum measurements, rank-jump boundaries det ρ → 0, or irreversible open-system Lindblad decoherence dρ/dτ = −i[H, ρ] + ∑_j γ_j(L_j ρ L_j† − ½{L_j† L_j, ρ}), Šafránek’s discontinuity [92] breaks smoothness of g_ij^QFI and entropy generation drives non-unitary rank transitions, so proper-time synchronization via SLD arc length ceases to be uniquely defined (OP-3).',
          '2. Non-Perturbative 3+1 Dirac Ordering, Universal Many-Clock Backreaction & Unruh Circularity: Our 3+1 BFV–BRST check ({Ω_BFV, Ω_BFV} = 0 < 10⁻¹⁵) and Picard–Lefschetz integration hold on perturbative/minisuperspace truncations; an exact non-perturbative 3+1 Dirac operator-ordering closure across generic inhomogeneous superspace and a universal many-clock (M ≫ 2) gravitational backreaction theorem remain open (OP-2, while non-trivial bundle classes δ(P) ≠ 0 remain tracked under OP-6) beyond single-worldline and M = 2 QRF [6–8, 101] partitions. Moreover, because Eq. (4.1) is a Calibration Postulate whose smooth quadrature E_mod^(smooth) uses classical Fermi–Walker acceleration a = √(g_μν a^μ a^ν) for T_U, it does not derive Unruh thermality ab initio (OP-3).',
          '3. Phenomenological Model Reliance on Tuned Ansätze & Compressed Likelihoods: Chapters 6–7 rely on explicit model assumptions (Chamseddine–Mukhanov L_UV, Hayward core metric + assumed inner wall R_core(ω), tuned c_w = 0.0030, c_s = 0.08, f_EDE = 0.148, and 5-mode finite algebra A_F^{H11}). Cosmological parameter shifts rest on a compressed N_data = 64 summary rather than full external Boltzmann CLASS/hi_class runs on unbinned Planck PR4 + ACT DR6 + SPT-3G high-ℓ damping tails [113, 114] + unbinned DESI DR2 + SNIa chains (OP-1), strong-field Hayward barrier echoes (|T_bar|² = 0.0338, |T_bar| = 0.184) require blinded LVK–KAGRA mock injections (OP-4) and mandatory full 3+1D NR binary Hayward mergers (OP-5) before physical echo claims, and A_F^{H11} lacks full Seeley–DeWitt heat-kernel proof (OP-4).',
          '4. Explicit Program-Abandonment Criteria & What Would Convince Us the Core Is Wrong Now: (A) Core Time Prescription Falsified (Triage 1): Existing 50–200 mK transmon measurements (P_1 ≈ 0.8%–2% without factor-of-two frequency shifts) already rule out the retracted naive R_mod(50 mK) = 2.2771 frequency-speedup claim; we replace Eq. (O.1) with measurable Ramsey-visibility / tomography Fisher information F_Q(T) = tanh²(x/2) (0.9676 at 50 mK, V = 0.9837 → 0.2883 at 200 mK, V = 0.5370) and bosonic resonator photon variance Var(n̂) = 1/[4 sinh²(x/2)] (0.00837 → 0.6170). Observation of inertial dτ_IGRT ≠ dτ_GR, violations of Eq. (4.1)–(4.2) against precision optical-clock (10⁻¹⁸) or Bailey muon storage-ring [125] bounds, failure of Proposition 2.4 BKM–SLD monotonicity on S_reg, or experimental exclusion of Eq. (O.1) F_Q(T) / Var(n̂) falsifies the modular Fisher–Rao time mechanism unconditionally and terminates the IGRT time program. (B) Cosmological & Strong-Field Abandonment: Full CLASS + Planck PR4/ACT DR6/SPT-3G likelihood exclusion of f_EDE = 0.148 without compensating fit, LiteBIRD/SO exclusion of r ∈ [0.004, 0.025], null CANNEX pressure |ΔP_Ch| < 10⁻¹¹ N/m², 3G GW exclusion of interior |T_bar| < 0.03 (or confirmed exterior double-pass |T_bar|² = 0.034 unobservability under OP-5 3+1D NR), or FCC-hh exclusion of σ(gg → Φ → hh/VV) < 0.0022 fb (or precision exclusion of κ_V = cos θ_H) falsifies the Chapters 3, 6, and 7 scalar/bounce/Hayward extensions—leaving at most the isolated qubit–minisuperspace core (Appendix N) if unexcluded by laboratory tomography.'
        ]
      },
      {
        number: '8.4',
        anchorId: 'sec-8-4',
        title: 'Conclusions',
        focusSummary: 'Synthesizes the 4D fiber-bundle prescription, UV and constraint consistency checks, strong-field/bounce ansätze, and independent empirical tests in Consistency Proposition 8.1.',
        epistemicStatus: 'Consistency',
        paragraphs: [
          '1. Diffeomorphism-Invariant 4D Bundle & Core Prescription: This work formulates a 4D diffeomorphism-invariant semiclassical prescription over (M, g_μν) using topologically trivial bundle P(M, PU(H)) over H = L²(S¹, dμ) ⊗ H_matter and associated split Type I state bundle E_stat = P ×_{PU(H)} S(N) (building on early conceptual notes [1–3]), pairing the ADM WDW constraint Eq. (1.1), Calibration Postulate Eq. (4.1) (with smooth E_mod^(smooth), general O(N⁻²) Uhlmann convergence, bosonic σ_1^(bos) vs. qubit σ_1^(qubit), and §4.2 exact inertial equivalence plus accelerated (k_B T_U/(ℏω_0))² shifts), Jacobson–CHM [122] + Hubbard–Stratonovich matching κ_ψ = 2.173 × 10⁻²¹ GeV⁻¹ under matching postulate ℓ_* = ℓ_Pl, and Carlen–Maas KMS detailed-balance BKM thermodynamics Eq. (5.2) [99, 100].',
          '2. UV & Constraint Consistency Checks: Cited theorems (Petz Thm 6 SLD [16], Šafránek boundary caveats [92], Carlen–Maas detailed-balance BKM flow [99, 100], Spohn [93], Bisognano–Wichmann [48]) combine with Appendix L & P numerical checks: 3+1 BFV–BRST {Ω_BFV, Ω_BFV} = 0 (< 10⁻¹⁵), Picard–Lefschetz thimble convergence (2.412), Regge–CDT Gromov–Hausdorff scaling d_GH = [0.142, 0.0449, 0.0142] at N = [10⁴, 10⁶, 10⁸], 1-loop Wetterich–Litim FRG fixed point [131, 138] (g_* = 1.3105, λ_* = 0.1440, ±15–20% regulator band), Borel sum 0.9126, CDT d_s = 3.989 → 2.002, Buchholz–Wichmann split bound < 10⁻³⁰ over c_DL ∈ [10⁻⁴, 10⁴] (1.0 cm cavity < 10⁻¹²), and causal SLy4-stiffened TOV NS (2.35 M_⊙, Λ_{1.4} = 339, EOS-driven).',
          '3. Two-Stage Bounce, Hayward Core Ansatz & WKB Barrier |T_bar|² = 0.0338: Assumed L_UV preceded by w_ekp = 2.0 dilutes BKL shear to 4.0×10⁻¹⁵ before ρ_max = 0.4094 ρ_Pl (K_bounce(w=0) ≈ 318/ℓ_Pl⁴, 9.10 × 10⁷⁵ GeV⁴), T_reh = 3.40 × 10¹⁰ GeV, and η_B = 6.13 × 10⁻¹⁰; tuned A_F^{H11} parameter w_contract = −0.0030 and canonical c_s = 0.08 yield n_s = 0.964, red n_T = −0.036 (undetectable by LiteBIRD), α_s = −3.6×10⁻⁵, r = 0.0123 (LiteBIRD SNR 12.3), and canonical f_NL^{eq} = −4.38 [96]. Matching static K_Hayward(0) = K_max = 48/ℓ_Pl⁴ sets ξ_0 = 2⁻¹/⁴ (M_rem = 1.092 M_Pl) and Hayward–RW WKB tunneling gives barrier power transmission |T_bar|² = 0.0338 (|T_bar| = 0.184, |R_bar|² = 0.9662) paired with an assumed inner core wall R_core(ω) yielding cavity transfer T_echo(ω); Israel–Darmois mass-inflation saturates at ρ_infl/ρ_Pl = 0.4094 < 0.41, 30+30 M_⊙ GR NR baseline M_f = 57.1 M_⊙, χ_f = 0.686, f_220 = 299.4 Hz pairs with Δt_echo = 103.9 ms (interior SNR_local = 9.2 ⇒ Z_global = 8.57σ/8.20σ for N_trials = 280 vs. exterior SNR_local ≈ 1.7; 3+1D NR OP-5 mandatory), Kerr–Hayward keeps κ_− ℓ_0 ≤ 0.6639, superradiance gain stays 0.2048 < 1, 1D QES island extremization bounds S_rem = 6.66 nats (c_bulk = 1 adiabatic limit), and local apparent-horizon QFC satisfies dΘ/dA_V ≤ 0.',
          '4. Independent Empirical Tests & Cosmological Fit (P1–P6): Protocols P1–P6 (Tables 7.1, 7.3) plus Core Laboratory Eq. (O.1) specify independent exclusion thresholds across Ω_rem+osc h² = 0.1194, P2 (R_sph = 1.028 μm SiO₂, Γ_Araki = 1.18 s⁻¹), LiteBIRD r = 0.0123, 3G CE/ET matched-filter echoes (|T_bar| = 0.184 vs |T_bar|² = 0.034), CANNEX, and Φ_portal (HL-LHC σ = 0.0022–0.0087 fb, < 0.5σ direct reach, indirect κ_V = cos θ_H & δσ_Zh^(tree) = −sin²θ_H; FCC-hh direct resonance target). Early-braiding acoustics yield fiducial H_0 = 70.77 ± 0.72 (MCMC posterior 70.74 ± 0.70; 1.8σ SH0ES, leaving 3.8σ Planck and 2.6σ DESI DR2 unresolved, S_8 = 0.819 high vs. KiDS/DES), coupled w_0 = −0.831, w_a = −0.542, and statistically weak ΔAIC = −1.84 (ΛCDM Δ_i = +1.84 < 2), Δln Z = +1.42 vs. ΛCDM.'
        ],
        theoremBox: {
          number: 'Consistency Proposition 8.1',
          title: 'EFT Scale Decoupling, Classical Covariance & Testable P1–P6 Channels',
          status: 'Consistency',
          hypotheses: [
            'H1: All five A_F^{H11} scalar sectors satisfy classical Jordan–Einstein Noether conservation ∇^μ(T_μν + I_μν) ≡ 0 (App. A), off-shell 3+1 BFV–BRST {Ω_BFV, Ω_BFV} = 0 (< 10⁻¹⁵), and curved-cone causal positivity.',
            'H2: Terrestrial screening Z_ψ = 7.05 × 10¹⁴ isolates Galileons above Λ_local = 4.67 μeV (4.2 cm), while ℤ_2 parity keeps |ε_{ψ,Ch}| = 4.42 × 10⁻¹⁶.'
          ],
          statement:
            'Under H1–H2, the 4D effective semiclassical saddle remains classically consistent across astrophysical, cosmological, and quantum-clock domains while remaining falsifiable via Protocols P1–P6, §4.2–§4.3 / Eq. (O.1) tomography, and the abandonment criteria of §8.3 (Table 8.3).'
        },
        equation: {
          label: '(8.1)',
          status: 'Consistency',
          unicodeHtml:
            '<i>Z</i><sub>IGRT</sub> = ∫ 𝒟<i>g</i> 𝒟ψ 𝒟φ 𝒟<i>A</i> exp[ (<i>i</i> / ℏ) <i>S</i><sub>IGRT</sub> ] &nbsp;→<sup>EFT</sup>&nbsp; (<i>M</i><sub>3+1</sub>, <i>g</i><sub>μν</sub>, ∇<sup>μ</sup>(<i>T</i><sub>μν</sub> + <i>I</i><sub>μν</sub>) ≡ 0)',
          plainText:
            'Z_IGRT = ∫ Dg Dψ Dφ DA exp[(i/ℏ) S_IGRT] → (M_{3+1}, g_μν, ∇^μ(T_μν+I_μν) ≡ 0)',
          caption:
            'Semiclassical EFT saddle consistency yielding classical covariant conservation and testable Protocols P1–P6.'
        },
        bulletPoints: [
          {
            label: 'Epistemic Separation (Table 8.3)',
            text: 'Distinguishes Cited theorems [15, 16, 92, 93, 99, 100] from Derived prescriptions, Ansätze, and Fitted Model Outputs.'
          },
          {
            label: 'Reconciled Cosmological Numbers & Residual Tensions',
            text: 'Fiducial H_0 = 70.77 ± 0.72 vs. 8k MCMC H_0 = 70.74 ± 0.70 (Planck 3.8σ & DESI 2.6σ unresolved; high S_8 = 0.819), ΔAIC = −1.84 (ΛCDM Δ_i = +1.84 < 2), Δln Z = +1.42, |T_bar|² = 0.0338 (Z_global = 8.57σ/8.20σ), Ω_DM h² = 0.1194, EOS-driven TOV 2.35 M_⊙.'
          },
          {
            label: 'Program-Abandonment Thresholds (§8.3)',
            text: 'Null/contradictory Eq. (O.1) F_Q(T) tomography & bosonic Var(n̂) (with naive >2× transmon frequency speedup retracted), optical/Bailey violations of Eq. (4.1)–(4.2), or full CLASS/3G/CANNEX exclusions trigger explicit sector abandonment.'
          },
          {
            label: 'External Post-Publication Milestones',
            text: 'External Python/Julia CLASS + Planck PR4 + ACT DR6 + SPT-3G + unbinned DESI DR2 chains [113, 114], blinded LVK–KAGRA mock challenge [110, 118, 136], mandatory 3+1D NR binary Hayward mergers (OP-5), OP-6 bundle topology, and 2026–2041 runs P1–P6.'
          }
        ]
      },
      {
        number: '8.5',
        anchorId: 'sec-8-5',
        title: 'Guide to Supporting Technical Appendices (Appendices A–P)',
        focusSummary: 'Provides a direct reader map across Appendices A–P covering algebraic proofs, CODATA propagation, numerical checks, toy model verification, and MCMC suites.',
        epistemicStatus: 'Cited',
        paragraphs: [
          'Appendices A–P contain full formal calculations, diamond scaling, qubit numerical verification, QES extremization, dual-clock + PTA noise modeling, H_0 parameter propagation, parameter register Table H.1, open problems, numerical reproducibility scripts, perturbative cosmology, microscopic UV/strong-field checks, Status Reclassification Table M.1, the Two-Level Clock Toy Model, Appendix O cosmology suite, and Appendix P technical derivations:'
        ],
        bulletPoints: [
          {
            label: 'Appendix A — Explicit Cubic-Galileon & Jordan–Einstein Bianchi Check',
            text: 'Verifies exact classical cancellation ∇^μ(T_μν + I_μν) ≡ 0 including cubic-Galileon [∇_μ, ∇_ν]∇^μ ψ = R_νσ ∇^σ ψ commutators.'
          },
          {
            label: 'Appendix B — Petz Thm 6, Šafránek Caveat & Commuting Amari Submanifolds',
            text: 'Details rank-preserving 4 g_FS convergence, BKM–SLD monotone inequality on S_reg, S³ single-qubit vs. multi-parameter limits, and Amari commuting submanifolds.'
          },
          {
            label: 'Appendix C — Matter-Diamond Scaling, Hubbard–Stratonovich & Matching κ_ψ',
            text: 'Derives ΔK_V = 8π²r⁴/(15ℏc) Δ⟨T_00⟩, Hubbard–Stratonovich 1PI Legendre saddle, and κ_ψ = 2.173×10⁻²¹ GeV⁻¹ under matching postulate ℓ_* = ℓ_Pl.'
          },
          {
            label: 'Appendix D — Split Type I Bound (< 10⁻³⁰ over c_DL ∈ [10⁻⁴, 10⁴]), σ_1 & Smooth E_mod^(smooth)',
            text: 'Establishes Doplicher–Longo split nuclearity envelope (< 10⁻¹² massless 1 cm cavity), smooth quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²], and parametric bound caveats.'
          },
          {
            label: 'Appendix E — Ekpyrotic–L_UV Bounce, 1+1D Hayward–Vaidya & TOV Stars',
            text: 'Derives 2-stage BKL shear 4.0×10⁻¹⁵ (K_bounce ≈ 318/ℓ_Pl⁴), ξ_0 = 2⁻¹/⁴ ansatz, 1+1D max(κ_− ℓ_0) = 0.9294, TOV 2.35 M_⊙ / Λ_{1.4} = 339, and adiabatic 1D QES O(ℏ/(Mc)) with Giddings caveats.'
          },
          {
            label: 'Appendix F — Dual-Clock/PTA Cramér–Rao & P1–P6 Fisher SNRs',
            text: 'Derives joint 2.00 ± 0.25 (5 yr) / ± 0.08 (15 yr), R_sph = 1.028 μm SiO₂, and P1–P6 independent Fisher sensitivities (< 0.5σ direct HL-LHC portal reach up to P1 25.1).'
          },
          {
            label: 'Appendix G — CODATA 2022 Constants & H_0 = 67.4–73.0 Propagation',
            text: 'Propagates G (22 ppm) and H_0 uncertainties across Λ_3, r_V, r_{V,⊕}, Z_ψ, Λ_local, c_2 > 0 positivity, and ρ_max.'
          },
          {
            label: 'Appendix H — Reproducible Numerical Register (Table H.1)',
            text: 'Documents every numerical entry and ODE/solver output verified deterministically by scripts/verify-igrt-monograph.mjs.'
          },
          {
            label: 'Appendix I — Open Problems & External Validation Roadmap',
            text: 'Catalogs remaining non-perturbative, mandatory 3+1D NR binary Hayward mergers (OP-5), non-trivial bundle topology (OP-6), and full-likelihood cosmological challenges (OP-1 through OP-6).'
          },
          {
            label: 'Appendix J — Automated Reproducibility & Numerical Verification Harness',
            text: 'Documents deterministic reproduction of CODATA constants, ODEs, 8k MCMC chains, BFV–BRST brackets, Kerr/RN/TOV solvers, FRG fixed points, and Tables/Figures via companion scripts.'
          },
          {
            label: 'Appendix K — Early-Braiding H_0, τ_re, η_B & 8k 5D MCMC',
            text: 'Computes τ_re = 0.0537, ℓ_A = 300.31, A_L, E_G, Ly-α −3.96%, η_B = 6.13×10⁻¹⁰, and compressed-data 8k MCMC ΔAIC = −1.84, Δln Z = +1.42 (prior sensitivity 1.48/1.42/1.14, ESS ≈ 1,850).'
          },
          {
            label: 'Appendix L — Kerr/RN–Hayward, Wetterich–Litim FRG, 5-Mode A_F^{H11} & CDT d_s',
            text: 'Solves rotating Kerr–Hayward (κ_− ℓ_0 ≤ 0.6639), RN–Hayward (0.2614), superradiance gain (0.2048), FRG fixed point (1.3105, 0.1440), & d_s: 3.989→2.002.'
          },
          {
            label: 'Appendix M — Epistemic Status Reclassification (Table M.1)',
            text: 'Audits every equation in Table 0.3 & Eq. (O.1) tomography F_Q(T) by hand-reproducibility, numerical fitting, cited theorems, and Calibration Postulate status.'
          },
          {
            label: 'Appendix N — Complete Toy Model: Two-Level Clock in Flat Minisuperspace (Table N.1 O(N⁻²) & Page–Wootters Consistency Check)',
            text: 'Carries the core prescription end-to-end with zero free parameters on a qubit clock (σ_1^(qubit) vs. σ_1^(bos), F_Q, Table N.1 O(N⁻²), analytic Page–Wootters consistency check) in flat FLRW minisuperspace.'
          },
          {
            label: 'Appendix O — Extended Mathematical, Holographic, Swampland & Public Cosmology Suite',
            text: 'Delivers testable Eq. (O.1) tomography F_Q(T) & resonator Var(n̂), BMV/Landauer/Jarzynski/Carnot/QEI/Amari/Lieb–Robinson/ML–MT/SSE/SU(2)/QGP calculations, Swampland dS + TCC + GUP, AdS3 RT, MERA, and toy-pipeline cosmology caveats.'
          },
          {
            label: 'Appendix P — Extended Technical Checks: BFV–BRST, Smooth E_mod^(smooth), WKB |T_bar|², Portal EWPO & Local QFC',
            text: 'Summarizes solvable internal checks across 3+1 BFV–BRST Ω²=0, Picard–Lefschetz thimble, Regge–CDT d_GH, |T_bar|² = 0.0338 (Z_global = 8.57σ/8.20σ), A_F^{H11} k_eff = 2, 3 TeV portal unitarity/EWPO, 8k MCMC, NFW halos, mass-inflation saturation, 30+30 M_⊙ IMR, & local QFC.'
          }
        ]
      }
    ]
  }
];

export const AUDITED_TEST_PROTOCOLS: AuditedProtocol[] = [
  {
    id: 1,
    name: 'Dual-Species Optical Clock + IPTA Isotropic Monopole 2:1 Search',
    targetPhenomenon: 'Generic quadratic ULDM φ_osc (m_osc = 2.65×10⁻²³ eV, Ω_rem+osc h² = 0.1194) driving f_PTA = 2 f_clock',
    facility: 'IPTA / NANOGrav [79–82, 102] & Dual-Species ⁸⁷Sr/¹⁷¹Yb Optical Clocks [83, 84, 90, 106, 115]',
    epistemicStatus: 'Fitted Model Output',
    formulaHtml: '<i>m</i><sub>osc</sub> = 2.65 × 10<sup>−23</sup> eV (Ω<sub>DM</sub><i>h</i><sup>2</sup> = 0.1194), &nbsp; <i>f</i><sub>PTA</sub><sup>(<i>Y</i><sub>00</sub>)</sup> = 2<i>f</i><sub>clock</sub> = 12.8 nHz',
    formulaPlain: 'm_osc = 2.65×10⁻²³ eV (Ω_DM h² = 0.1194), f_PTA^(Y_00) = 2 f_clock = 12.8 nHz',
    predictedSignal:
      'Coherent 12.8 nHz isotropic MONOPOLE (Y_{00}) PTA timing residual paired with 6.4 nHz dual-clock differential modulation ε_0 = Δβ_eff(φ_0/M̄_Pl); joint ratio 2.00 ± 0.25 (5 yr) / ± 0.08 (15 yr). Note: the 2:1 frequency relation is generic to any quadratically coupled scalar ULDM.',
    baseline:
      'Null ULDM / standard GW background predicts zero coherent monopole cross-correlation with local optical atomic frequency ratios.',
    noiseAndAuditNote:
      'f_DM ≤ 0.02 + Ω_rem h² = 0.1170 satisfies Lyman-α/dwarf limits at λ_dB = 2.07 kpc [102, 116]; includes JPL DE440/DE441 Solar System Barycenter ephemeris uncertainty (0.1–0.3 nHz), stochastic Centers et al. amplitude fluctuations [134], galactic virial ULDM linewidth (Δf/f ~ 10⁻⁶), optical clock flicker (~10⁻¹⁸), random-walk drift, and PTA S_red ∝ f⁻¹³/³; Fisher 15-yr SNR = 25.1.',
    falsificationCriterion:
      'Exclusion of Δβ_eff > 3×10⁻¹⁰ (at f_DM = 0.02) across differential ⁸⁷Sr/¹⁷¹Yb clocks or isotropic monopole excess in 15-yr synchronous IPTA–clock datasets.'
  },
  {
    id: 2,
    name: 'Macroscopic 1.028 μm Silica Nanosphere Araki Decoherence Test',
    targetPhenomenon: 'Enhanced DP rate η_Araki = κ_ψ / κ_0 = 4/3 ≈ 1.33 at exact 10⁻¹⁴ kg silica sphere radius R_sph',
    facility: 'Levitated 10⁻¹⁴ kg SiO₂ Interferometers (future roadmap) & 10-m VLBAI [85, 103]',
    epistemicStatus: 'Derived',
    formulaHtml: '<i>R</i><sub>sph</sub> = 1.028 μm (10<sup>−14</sup> kg SiO<sub>2</sub>), &nbsp; Γ<sub>Araki</sub> = (4/3) Γ<sub>DP</sub> ≈ 1.18 s<sup>−1</sup> (Δ<i>x</i> = 180 nm)',
    formulaPlain: 'R_sph = 1.028 μm (10⁻¹⁴ kg SiO₂), Γ_Araki = (4/3) Γ_DP ≈ 1.18 s⁻¹ (Δx = 180 nm)',
    predictedSignal:
      'Overlapping-sphere gravitational self-energy integration at physical sphere radius R_sph = 1.028 μm (distinct from nuclear regularization parameter R_0^(nuc) > 0.54 μm [103]) gives Γ_DP = 0.883 s⁻¹ and Γ_Araki = 1.18 s⁻¹ at Δx = 180 nm (0.281 / 0.375 s⁻¹ at Δx = 100 nm; Fisher SNR = 23.5 vs. 0.05 s⁻¹ UHV floor).',
    baseline: 'Standard unitary quantum mechanics predicts zero intrinsic gravitational decoherence beyond UHV gas collisions and BBR.',
    noiseAndAuditNote: 'Proposition 3.2 (under matching postulate ℓ_* = ℓ_Pl) fixes κ_ψ = 2.173×10⁻²¹ GeV⁻¹ yielding benchmark η_Araki = 4/3; incorporates internal phononic bulk-to-surface BBR gradients (T_int > 4 K), Nakajima–Zwanzig 2.5 s free-fall kernel (§O.3), and diamagnetic/Paul-trap dark interferometry achieving Q_mech > 10¹⁰ at P < 10⁻¹³ mbar and T_env < 4 K (< 0.05 s⁻¹, ~5–8 orders beyond current state-of-the-art optomechanics [85, 103]).',
    falsificationCriterion:
      'Coherence visibility > 90% over Δt > 2 s in future 10⁻¹⁴ kg SiO₂ interferometry at Δx ≥ 180 nm, excluding Γ_Araki > 0.05 s⁻¹.'
  },
  {
    id: 3,
    name: 'Primordial B-Modes (r, Canonical f_NL), Early-Braiding H_0 & DESI DR2',
    targetPhenomenon: 'Bounce transfer (n_s = 0.964, r = 0.0123, canonical f_NL = −4.38), H_0 = 70.77 & DESI DR2',
    facility: 'Simons Observatory [87], LiteBIRD [86], DESI DR2 + CMB + SN [74], KiDS/DES [75, 76]',
    epistemicStatus: 'Ansatz',
    formulaHtml: '<i>n</i><sub>s</sub> = 0.964, &nbsp; <i>r</i> = 0.0123 (<i>n</i><sub>T</sub> = −0.036 undetectable), &nbsp; <i>H</i><sub>0</sub> = 70.77 ± 0.72, &nbsp; <i>w</i><sub>0</sub> = −0.831, <i>w</i><sub><i>a</i></sub> = −0.542',
    formulaPlain: 'n_s = 0.964, r = 0.0123 (n_T = −0.036 undetectable), H_0 = 70.77 ± 0.72, w_0 = −0.831, w_a = −0.542',
    predictedSignal:
      'Tuned w_contract = −0.0030 and canonical c_s = 0.08 give n_s = 0.964, r = 0.0123 (LiteBIRD SNR 12.3), canonical f_NL^{eq} = −4.38 (red n_T = −0.036 lies below LiteBIRD sensitivity); early-braiding fiducial H_0 = 70.77 ± 0.72 (8k MCMC H_0 = 70.74 ± 0.70, leaving 3.8σ Planck & 2.6σ DESI DR2 unresolved) gives w_0 = −0.831, w_a = −0.542, compressed C_ℓ^{TT,TE,EE} < 0.13%, ΔAIC = −1.84, Δln Z = +1.42.',
    baseline: 'Single-field inflation satisfies r = −8 n_T; ΛCDM fixes w_0 = −1, w_a = 0, H_0 = 67.4 and sits at Δ_ΛCDM = +1.84 < 2.',
    noiseAndAuditNote: 'LiteBIRD + SO σ(r) ≈ 0.001 probes r = 0.0123 only (n_T is NOT detectable); 8k 5D MCMC achieves R̂−1 = 0.0053 across compressed N_data = 64 priors (external CLASS + ACT DR6/SPT-3G/DESI DR2 queued in OP-1).',
    falsificationCriterion:
      'Exclusion of r ∈ [0.004, 0.025] by LiteBIRD/SO, OR CMB-S4 / ACT+SPT-3G damping-tail exclusion of f_EDE = 0.148 early-braiding r_s shrinkage.'
  },
  {
    id: 4,
    name: 'Regular Black-Hole Ringdown Echoes (Barrier |T_bar|² = 0.0338, Assumed Wall R_core(ω))',
    targetPhenomenon: 'Post-merger echoes off Hayward–RW turning cavity (30+30 M_⊙ GR NR baseline M_f=57.1, f_220=299.4 Hz)',
    facility: 'LIGO–Virgo–KAGRA (4-detector O5 [110, 118, 136]), Cosmic Explorer [88], Einstein Telescope [89]',
    epistemicStatus: 'Ansatz',
    formulaHtml: 'Δ<i>t</i><sub>echo</sub> = 103.9 ms, &nbsp; |<i>T</i><sub>bar</sub>|<sup>2</sup> = 0.0338 (|<i>T</i><sub>bar</sub>| = 0.184) + assumed <i>R</i><sub>core</sub>(ω), &nbsp; <i>Z</i><sub>global</sub> = 8.57σ / 8.20σ',
    formulaPlain: 'Δt_echo = 103.9 ms, |T_bar|² = 0.0338 (|T_bar| = 0.184) + assumed R_core(ω), Z_global = 8.57σ / 8.20σ',
    predictedSignal:
      'Hayward–RW WKB barrier gives power transmission |T_bar|² = 0.0338 (|T_bar| = 0.184, |R_bar|² = 0.9662) paired with an assumed inner core wall R_core(ω), producing cavity transfer T_echo(ω) at Δt_echo = 17.8 ms (10 M_⊙), 103.9 ms (30+30 M_⊙), 109.2 ms (60 M_⊙). Interior single-pass sourcing (|T_bar| = 0.184) yields 3G stacked SNR_local = 9.2 ⇒ Z_global = 8.57σ (1D) / 8.20σ (phase-marginalized) over N_trials = 280, whereas exterior double-pass reflection (|T_bar|² = 0.034) yields SNR_local ≈ 1.7 (unobservable).',
    baseline: 'Classical Kerr horizons have purely ingoing boundary conditions (zero echoes), sharing GR NR remnant values modulo negligible (ℓ_0/r_s)² corrections.',
    noiseAndAuditNote: 'LVK O3/GWTC-3 GR ringdown [110] and echo bounds remain of order unity [118, 136]. Matched-filter SNR ρ_MF² = 4 ∫ |h̃_echo|²/S_n(f) df over CE/ET & 4-detector LVK–KAGRA includes N_trials = 280 look-elsewhere correction over [10, 150] ms; full 3+1D NR binary Hayward mergers (OP-5) and blinded injections (OP-4) are mandatory before any physical echo claim.',
    falsificationCriterion:
      '3G CE/ET stacked bound excluding interior-sourced echo amplitude |T_bar| < 0.03 across Δt_echo ∈ [10, 150] ms (or 3+1D NR OP-5 confirming exterior double-pass |T_bar|² = 0.034 regime).'
  },
  {
    id: 5,
    name: 'CANNEX Short-Range Chameleon Force Metrology vs. PPN Screening',
    targetPhenomenon: 'Chameleon pressure ΔP_Ch (M_Ch = 2.44 meV) cleanly separated from Z_ψ = 7.05×10¹⁴ Galileon',
    facility: 'CANNEX Parallel-Plate Experiment [98, 104], Eöt-Wash & Planetary Tracking [46, 47]',
    epistemicStatus: 'Ansatz',
    formulaHtml: '<i>m</i><sub>eff</sub><sup>2</sup>(ρ) = <i>V</i>″(φ<sub>Ch</sub>) + (β<sub>Ch</sub><sup>2</sup>/<i>M</i><sub>Pl</sub><sup>2</sup>)ρ, &nbsp; Δ<i>P</i><sub>Ch</sub> ~ 10<sup>−10</sup>–2 × 10<sup>−9</sup> N/m<sup>2</sup>; &nbsp; Λ<sub>local</sub> = 4.67 μeV',
    formulaPlain: 'm_eff²(ρ) = V″(φ_Ch) + (β_Ch²/M_Pl²)ρ, ΔP_Ch ~ 10⁻¹⁰–2×10⁻⁹ N/m²; Λ_local = 4.67 μeV',
    predictedSignal:
      'CANNEX vacuum-gap pressure excess ΔP_Ch ~ 0.1–2 nN/m² = 10⁻¹⁰–2×10⁻⁹ N/m² (10 μm–1 cm, Fisher SNR ≥ 10.0) for M_Ch ≈ 2.44 meV; Solar-System Galileon gives |γ_PPN−1| = 1.77×10⁻¹¹ (1 AU) / 2.91×10⁻⁹ (30 AU). Zero test of IGRT core Eq. (4.1).',
    baseline: 'Pure QED Casimir pressure + GR predict zero Chameleon Yukawa force excess across 10 μm–1 cm.',
    noiseAndAuditNote: '10⁻¹⁰–2×10⁻⁹ N/m² exceeds CANNEX ~10⁻¹¹–10⁻¹² N/m² design goal after Kelvin-probe electrostatic subtraction and < 0.1 nm RMS piezo parallelism (published limits weaker, Burrage–Sakstein atom-interferometry/torsion tension flagged [104]); Galileon Z_ψ = 7.05×10¹⁴ lifts local cutoff to 4.67 μeV (4.2 cm).',
    falsificationCriterion:
      'Null non-Newtonian pressure |ΔP_Ch| < 10⁻¹¹ N/m² across d ∈ [10 μm, 1 cm] excludes the M_Ch = 2.44 meV, β_Ch ≥ 1 Chameleon sector.'
  },
  {
    id: 6,
    name: 'HL-LHC Precision κ_V / δσ_Zh^(tree) & FCC-hh Higgs-Portal Φ_portal Search',
    targetPhenomenon: 'Spectral portal Φ_portal (m_portal = 1.84 ± 0.18 TeV, Γ_tot = 6.66–26.64 GeV) probed via sin θ_H ∈ [0.04, 0.08]',
    facility: 'CERN HL-LHC Run 4/5 ATLAS & CMS (√s = 14 TeV, 3000 fb⁻¹ [91, 112]) & Future 100 TeV FCC-hh',
    epistemicStatus: 'Input',
    formulaHtml: '<i>m</i><sub>portal</sub> = √(2λ<sub>Φ</sub>) <i>v</i><sub>Φ</sub> ≈ 1.84 ± 0.18 TeV, &nbsp; σ = 0.0022–0.0087 fb (&lt; 0.5σ dir.), &nbsp; δσ<sub><i>Zh</i></sub><sup>(tree)</sup> = −sin<sup>2</sup>θ<sub><i>H</i></sub> ∈ [−0.16%, −0.64%]',
    formulaPlain: 'm_portal = √(2λ_Φ) v_Φ ≈ 1.84 ± 0.18 TeV, σ = 0.0022–0.0087 fb (< 0.5σ direct HL-LHC), δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%]',
    predictedSignal:
      'For A_F^{H11} benchmark (sin θ_H ∈ [0.04, 0.08], Γ_tot = 6.66–26.64 GeV, |λ_mix| ∈ [0.391, 0.782]), σ_SM^{14 TeV} ≈ 1.4 fb implies σ(gg → Φ_portal → hh/VV) = 0.0022–0.0087 fb (< 0.5σ direct reach at HL-LHC 3000 fb⁻¹, compatible with Run-2 [112] and requiring FCC-hh for direct resonance discovery); HL-LHC probes κ_V = cos θ_H, δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%] (1-loop −5.56×10⁻⁵), EWPO ΔS = +0.00091, ΔT = −0.00267, Δm_W = −1.45 MeV, and BR(H → inv) = 0 < 0.107.',
    baseline: 'Standard Model predicts smooth non-resonant hh/VV spectra and SM tree/1-loop σ_Zh.',
    noiseAndAuditNote: '5×5 S-wave partial-wave unitarity matrix |Re(a_0)| < 0.5 up to 3 TeV satisfied alongside NLO+NLL production, EWPO bounds, and Run 4/5 S2 pileup systematics; because |δσ_Zh| ≤ 0.64% and σ = 0.0022–0.0087 fb (< 0.5σ direct reach), HL-LHC provides indirect κ_V / EWPO probes while 100 TeV FCC-hh is required for direct Φ_portal discovery.',
    falsificationCriterion:
      'FCC-hh upper limit σ(gg → Φ_portal → hh/VV) < 0.0022 fb at 1.66–2.02 TeV (or future lepton-collider exclusion of |δσ_Zh| ≤ 0.64%) excludes the sin θ_H ∈ [0.04, 0.08] portal benchmark.'
  }
];

export const CORE_TIME_MECHANISM_FALSIFIER = {
  heading: 'Falsification of the Core Time Mechanism (Distinct From Non-Modular Clocks)',
  intro:
    'While Protocols P1–P6 probe astrophysical, gravitational-wave, and collider extensions, three quantitative laboratory and mathematical checks directly target the modular information-geometric time mechanism against standard non-modular quantum mechanics (incorporating Triage 1):',
  coreFalsifier:
    'Core & Non-Trivial Rival Tests: (1) Cryogenic 5 GHz Qubit Tomography F_Q(T) & Bosonic Resonator Variance Var(n̂) (App. O Eq. O.1, Triage 1): Distinguishing bosonic σ_1^(bos)(x) = x/[2 sinh(x/2)] from two-level qubit σ_1^(qubit)(x) = x/[2 cosh(x/2)] (x = ℏω_0/(k_B T), ℏω_0/k_B = 0.2400 K), existing 50–200 mK transmon measurements (P_1 ≈ 0.8%–2% without factor-of-two frequency jumps) exclude the earlier retracted R_mod(50 mK) = 2.2771 rate-speedup claim. The testable zero-parameter Eq. (O.1) benchmark predicts Ramsey-visibility / state-tomography Fisher information F_Q(T) = tanh²(x/2) = 0.9676 (50 mK, V = 0.9837) → 0.2883 (200 mK, V = 0.5370), qubit σ_1^(qubit) = 0.4320 → 0.5061, and bosonic cavity photon-number variance Var(n̂) = 1/[4 sinh²(x/2)] = 0.00837 (50 mK) → 0.6170 (200 mK). (2) Mixed-State SLD-vs-BKM Divergence Gap (Prop. 2.4): On open-dense full-rank states S_reg, Petz metric f_SLD(t) = (1+t)/2 governing clock arc length lies strictly below BKM monotone f_BKM(t) = (t−1)/ln(t) governing Lindblad thermalization dS_Araki/dτ whenever eigenvectors fail to commute. (3) Inertial Equivalence & Accelerated Bounds (§4.1–§4.2): Any deviation from dτ_IGRT = dτ_GR at a = 0 or from δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))² (consistent with 10⁻¹⁸ optical clocks [106] and Bailey muon storage-ring bounds [125]) falsifies Calibration Postulate Eq. (4.1) independently of Horndeski.',
  practicalRealization:
    'Practical Realization: (i) Cryogenic 5 GHz circuit-QED Ramsey-visibility / tomography F_Q(T) and 3D bosonic cavity photon-variance Var(n̂) thermometry across 50–200 mK test Eq. (O.1) directly; (ii) dual-species ⁸⁷Sr/¹⁷¹Yb optical lattice links [106, 115] and storage-ring bounds [125] test synchronization constancy.'
};

export const AUDITED_CLOSURE_THEOREMS: {
  id: number;
  title: string;
  domain: string;
  status: EpistemicStatus;
  summary: string;
}[] = [
  {
    id: 1,
    title: 'Cited Result 2.1 & Proposition 2.4 — Petz Thm 6, BKM–SLD Order & Šafránek Caveat',
    domain: 'Information Geometry (§2.2–§2.3, App. B)',
    status: 'Derived',
    summary: 'Cites Morozova–Chentsov–Petz Thm 6 [15, 16], proves g^SLD ≤ g^BKM ≤ g^RLD on open-dense S_reg (Prop. 2.4), states Šafránek rank-change discontinuity [92], S³ qubit scope, and commuting Amari submanifolds.'
  },
  {
    id: 2,
    title: 'Theorem 3.1 & Proposition 3.2 — Horndeski Screening, NFW, TOV & Jacobson–CHM κ_ψ',
    domain: 'Covariant Modified Gravity (Thm 3.1 / Prop. 3.2, §3.1–§3.4)',
    status: 'Derived',
    summary: 'Type Ia c_GW=c, r_V = 369.8 ly, Z_ψ = 7.05×10¹⁴, Λ_local = 4.67 μeV (c_2 > 0), |γ_PPN−1| = 1.77×10⁻¹¹, NFW halo ≤ 1.9×10⁻¹³, EOS-driven TOV NS M_max = 2.35 M_⊙, Λ_{1.4} = 339 (no IGRT test), PSR J0737-3039 < 3.44×10⁻¹⁵; Prop. 3.2 κ_ψ = 2.173×10⁻²¹ GeV⁻¹ under matching postulate ℓ_* = ℓ_Pl.'
  },
  {
    id: 3,
    title: 'Calibration Postulate 4.1, §4.2 GR/Accelerated Shift & Proposition 4.1',
    domain: 'Algebraic Metrology (§4.1–§4.3, App. D, N, O)',
    status: 'Calibration Postulate',
    summary: 'States Eq. (4.1) with smooth E_mod^(smooth), Cramér–Rao floor, general O(N⁻²) Uhlmann limit, §4.2 exact inertial dτ_IGRT = dτ_GR and (k_B T_U/(ℏω_0))² shift (~−7.4×10⁻⁴⁷ optical, Bailey-safe [125]), Proposition 4.1 σ_1^(bos) vs. σ_1^(qubit), and Eq. (O.1) F_Q / Var(n̂).'
  },
  {
    id: 4,
    title: 'Eq. (5.1) — Born–Oppenheimer S¹ Spectrum, 3+1 BFV–BRST, FRG & Regge–CDT',
    domain: 'Canonical Unfreezing & UV Safety (§5.1–5.2, App. L, P)',
    status: 'Derived',
    summary: 'Line-by-line BO S¹ spectrum {E_mod σ_1(2πk/L)} & non-trivial M=2 QRF check; numerical 3+1 BFV–BRST {Ω_BFV, Ω_BFV}=0 (< 10⁻¹⁵), Picard–Lefschetz 2.412, Wetterich–Litim FRG [131, 138] (1.3105, 0.1440), Borel 0.9126, Regge–CDT d_GH = 0.0142 (d_s: 3.989→2.002), A_F^{H11} k_eff = 2.'
  },
  {
    id: 5,
    title: 'Appendix A, K & P — Classical Noether Identity, Early-Braiding H_0 & 8k MCMC',
    domain: 'Covariant Gravity & Cosmology (App. A, K, P)',
    status: 'Fitted Model Output',
    summary: 'Classical Noether ∇^μ(T_μν + I_μν) ≡ 0, fiducial H_0 = 70.77 ± 0.72 vs. 8k MCMC H_0 = 70.74 ± 0.70 (1.8σ SH0ES; does NOT resolve 3.8σ Planck / 2.6σ DESI DR2 / high S_8 = 0.819), C_ℓ^{TT,TE,EE} < 0.13%, F_2 = 1.00024, trispectrum 0.00142, ΔAIC = −1.84 (ΛCDM Δ_i < 2), Δln Z = +1.42, Ω_DM h² = 0.1194.'
  },
  {
    id: 6,
    title: 'Cited Result 5.1 — Detailed-Balance BKM Flow & General Spohn Bound',
    domain: 'Quantum Thermodynamics (§5.3)',
    status: 'Cited Theorem',
    summary: 'Restricts exact relaxation-weighted BKM flow (d/dτ)S_Araki = −g̃_ij^BKM θ̇^i θ̇^j strictly to KMS detailed-balance semigroups [99, 100]; checked on explicit Lindblad qubit; general CPTP obeys [93].'
  },
  {
    id: 7,
    title: 'Proposition 6.1, Hayward Ansatz & WKB |T_bar|² = 0.0338 — IMR & Local QFC',
    domain: 'Singularity Regularization (§6, App. E, L, P)',
    status: 'Ansatz',
    summary: '2-stage bounce (BKL 4.0×10⁻¹⁵, K_bounce ≈ 318/ℓ_Pl⁴, n_s=0.964 from c_w = 0.0030, c_s = 0.08), Hayward ansatz ξ_0 = 2⁻¹/⁴, WKB barrier |T_bar|² = 0.0338 (|T_bar| = 0.184) + assumed wall R_core(ω) (Z_global = 8.57σ/8.20σ vs. exterior SNR ≈ 1.7; 3+1D NR OP-5 mandatory), Israel–Darmois saturation 0.4094 < 0.41, 30+30 M_⊙ GR NR f_220 = 299.4 Hz, Kerr–Hayward ≤0.6639, superradiance 0.2048 < 1, local QFC dΘ/dA_V ≤ 0.'
  }
];

export const PAPER_APPENDICES: PaperAppendix[] = [
  {
    letter: 'A',
    anchorId: 'appendix-a',
    title: 'Classical Jordan–Einstein Bianchi Consistency & Cubic-Galileon Commutators',
    tag: 'Noether Consistency Check',
    status: 'Consistency',
    theoremStatement:
      'To all classical orders in Ω(ψ) = exp(βψ/M_Pl), minimal matter coupling to g̃_μν = Ω²(ψ) g_μν satisfies exact classical Einstein-frame stress-energy conservation ∇^μ(T_μν + I_μν) ≡ 0 on-shell.',
    proofParagraphs: [
      'Step 1 (Classical Jordan–Einstein Matter Divergence): Define g̃_μν = Ω²(ψ) g_μν with Ω(ψ) = exp(βψ/M_Pl) and minimally coupled matter action S_matter[g̃_μν, Ψ_m]. Matter diffeomorphism invariance in the Jordan metric guarantees ∇̃^μ T̃_μν = 0.',
      'Step 2 (Exact Conformal Connection Shift): Using √(−g̃) = Ω⁴ √(−g), T_μν = Ω² T̃_μν, and exact Christoffel difference ΔΓ^λ_{μν} = (δ^λ_μ ∂_ν + δ^λ_ν ∂_μ − g_μν g^{λσ} ∂_σ) ln Ω transforms ∇̃^μ T̃_{μν} = 0 identically classically into ∇^μ T_μν = +(β/M_Pl) T^α_α ∇_ν ψ.',
      'Step 3 (Explicit Cubic-Galileon Covariant Commutator Cancellation): For G_3 = +(γ/Λ_3³)X = −(γ/2Λ_3³)(∇ψ)², integrating S_3 = −(γ/2Λ_3³)∫√(−g)□ψ(∇ψ)² by parts and taking −(2/√(−g)) δS_3/δg^{μν} yields the cubic Horndeski stress tensor I_μν^{(3)} = (γ/Λ_3³)[+∇_μ ψ ∇_ν ψ □ψ − ∇_{(μ} ψ ∇_{ν)}(∇ψ)² + ½ g_{μν} ∇^α ψ ∇_α(∇ψ)²]. Applying ∇^μ cancels the ±½ □ψ ∇_ν(∇ψ)² cross-terms identically, and commuting third covariant derivatives via [∇_μ, ∇_ν]∇^μ ψ = R_νσ ∇^σ ψ (equivalently [∇_μ, ∇_α]∇^μ ψ = R_αβ ∇^β ψ) cancels all third-order derivatives, factoring directly into (δS_{grav+ψ}/δψ) ∇_ν ψ. Applying the scalar Euler–Lagrange equation (δS_{grav+ψ}/δψ) + √(−g)(β/M_Pl) T^α_α = 0 seals ∇^μ I_μν = −(β/M_Pl) T^α_α ∇_ν ψ and hence ∇^μ(T_μν + I_μν) ≡ 0 classically (quantum loop corrections in curved spacetime are outside this classical identity).'
    ],
    equations: [
      {
        label: '(A.1)',
        unicodeHtml:
          '<i>g̃</i><sub>μν</sub> = <i>e</i><sup>2βψ/<i>M</i><sub>Pl</sub></sup> <i>g</i><sub>μν</sub>, &nbsp; [∇<sub>μ</sub>, ∇<sub>ν</sub>]∇<sup>μ</sup>ψ = <i>R</i><sub>νσ</sub>∇<sup>σ</sup>ψ &nbsp;⇒&nbsp; ∇<sup>μ</sup>(<i>T</i><sub>μν</sub> + <i>I</i><sub>μν</sub>) ≡ 0',
        plainText:
          'g̃_μν = e^{2βψ/M_Pl} g_μν,  [∇_μ, ∇_ν]∇^μ ψ = R_νσ ∇^σ ψ ⇒ ∇^μ(T_μν + I_μν) ≡ 0'
      }
    ]
  },
  {
    letter: 'B',
    anchorId: 'appendix-b',
    title: 'Petz Theorem 6 SLD Uniqueness, Proposition 2.4 (BKM–QFI Correspondence) & Šafránek Caveat',
    tag: 'Information Geometry',
    status: 'Derived',
    theoremStatement:
      'On the open-dense rank-preserving manifold S_reg ⊂ S(N)_+, f_SLD(t) = (1+t)/2 fixes Eq. (2.1), operator-monotone order f_RLD(t) ≤ f_BKM(t) ≤ f_SLD(t) yields g_ij^SLD ≤ g_ij^BKM ≤ g_ij^RLD (Proposition 2.4), rank-changing boundaries trigger Šafránek discontinuities [92], and Amari dual-flatness holds strictly on mutually commuting submanifolds [17].',
    proofParagraphs: [
      'Step 1 (Petz Theorem 6 Classification): By Petz (1996) Theorem 6 [16] and Morozova–Chentsov [15], symmetric monotone metrics on S(N)_+ take spectral form g_ρ(X, Y) = ∑_{m,n} [1/(p_n f(p_m/p_n))] ⟨m|X|n⟩ ⟨n|Y|m⟩. Choosing the maximal monotone f_SLD(t) = (1+t)/2 gives c(p_m, p_n) = 2/(p_m + p_n), reproducing g_ij^QFI = 4 g_ij^Bures.',
      'Step 2 (Proof of Proposition 2.4 — BKM vs. SLD Monotone Ordering on Open-Dense S_reg): Restricting to the open-dense strictly full-rank constant-rank manifold S_reg ⊂ S(N)_+ (where p_m > 0 smoothly and eigenvalues are non-vanishing), compare the operator-monotone functions f_RLD(t) = 2t/(1+t), f_BKM(t) = (t−1)/ln t, and f_SLD(t) = (1+t)/2 for positive spectral ratios t = p_m/p_n > 0. By the logarithmic-arithmetic-harmonic mean inequality, 2t/(1+t) ≤ (t−1)/ln t ≤ (1+t)/2 holds pointwise for all t > 0, with equality exclusively at t = 1 (commuting eigenvectors). Because Petz’s bilinear form scales inversely in c_f(p_m, p_n) = [p_n f(p_m/p_n)]⁻¹, reversing the scalar inequality yields exact positive-semidefinite tensor ordering g_ij^SLD ≤ g_ij^BKM ≤ g_ij^RLD on TS_reg. Simultaneously, differentiating S_Araki(ρ(θ) ‖ ρ_eq) = Tr[ρ(ln ρ − ln ρ_eq)] twice via Duhamel integral D ln ρ(X) = ∫_0^∞ (ρ + s I)⁻¹ X (ρ + s I)⁻¹ ds identifies Hessian ∂_i ∂_j S_Araki|_{ρ_eq} = ∫_0^1 Tr[∂_i ρ ρ^{u−1} ∂_j ρ ρ^{−u}] du = g_ij^BKM identically (matching c_BKM(p_m, p_n) = (ln p_m − ln p_n)/(p_m − p_n)), proving that the Araki Hessian g_ij^BKM bounding detailed-balance entropy flow (§5.3) lies strictly above the reversible SLD clock metric g_ij^SLD whenever eigenvectors fail to commute (illustrated in Fig. 15).',
      'Step 3 (Rank-Change Caveat & Commuting Submanifolds): Diagonal terms ∑_k (∂_i p_k)(∂_j p_k)/p_k vanish cleanly only along rank-preserving unitary flows (∂_i p_k = 0) inside S_reg; radial purity paths crossing det ρ = 0 trigger Šafránek’s discontinuity [92] unless mapped to hyperspherical square-root coordinates √p_k (such as r = sin α on S³ for a single-purity qubit). Moreover, Amari’s torsion-free dual-flat connections (∇^{(+1)}, ∇^{(-1)}) apply strictly to mutually commuting exponential/mixture families [17], whereas non-commuting Bures geometry is curved.'
    ],
    equations: [
      {
        label: '(B.1)',
        unicodeHtml:
          '<i>f</i><sub>RLD</sub>(<i>t</i>) ≤ <i>f</i><sub>BKM</sub>(<i>t</i>) ≤ <i>f</i><sub>SLD</sub>(<i>t</i>) &nbsp;⇒&nbsp; <i>g</i><sub><i>ij</i></sub><sup>SLD</sup> ≤ <i>g</i><sub><i>ij</i></sub><sup>BKM</sup> ≤ <i>g</i><sub><i>ij</i></sub><sup>RLD</sup> &nbsp;(on open-dense <i>S</i><sub>reg</sub>)<br/><i>g</i><sub><i>ij</i></sub><sup>QFI</sup> = ∑<sub><i>k</i></sub> (∂<sub><i>i</i></sub><i>p</i><sub><i>k</i></sub> ∂<sub><i>j</i></sub><i>p</i><sub><i>k</i></sub> / <i>p</i><sub><i>k</i></sub>) + ∑<sub><i>m</i>≠<i>n</i></sub> [ 2(<i>p</i><sub><i>m</i></sub> − <i>p</i><sub><i>n</i></sub>)<sup>2</sup>/(<i>p</i><sub><i>m</i></sub>+<i>p</i><sub><i>n</i></sub>) ] Re(⟨∂<sub><i>i</i></sub><i>m</i>|<i>n</i>⟩⟨<i>n</i>|∂<sub><i>j</i></sub><i>m</i>⟩) &nbsp;→<sub>∂<i>p</i>=0</sub>&nbsp; 4 <i>g</i><sub><i>ij</i></sub><sup>FS</sup>',
        plainText:
          'f_RLD(t) <= f_BKM(t) <= f_SLD(t) => g_ij^SLD <= g_ij^BKM <= g_ij^RLD (on S_reg); g_ij^QFI = sum_k (d_i p_k d_j p_k / p_k) + sum_{m!=n} [2(p_m-p_n)^2/(p_m+p_n)] Re(<d_i m|n><n|d_j m>) ->_{dp=0} 4 g_ij^FS'
      }
    ]
  },
  {
    letter: 'C',
    anchorId: 'appendix-c',
    title: 'Matter-Diamond Scaling, Hubbard–Stratonovich Saddle & Matching Postulate κ_ψ',
    tag: 'Proposition 3.2 Planck Matching',
    status: 'Derived',
    theoremStatement:
      'On causal diamonds V(ℓ_CG) of minimally coupled matter fields, ψ_vac = 0 and S_Araki(V_r) ~ O((ΔK_V)²) on smooth states; pairing Jacobson–CHM [122] entanglement first law + Hubbard–Stratonovich Legendre saddle S_HS[ψ] with explicit matching postulate ℓ_* = ℓ_Pl gives κ_ψ = ℏc ℓ_Pl/(12π) = 1.355 × 10⁻⁶² J·m² = 2.173 × 10⁻²¹ GeV⁻¹.',
    proofParagraphs: [
      'Step 1 (Algebra, Vacuum Zero & Exact 8π²/(15ℏc) Radial Integral): Let A(V_r(x)) be the local Weyl algebra of a minimally coupled free scalar field in causal diamond V_r(x) comparing Hadamard state ρ_V against conformal vacuum σ_V. Trivially ψ_vac = 0 because S_Araki(σ_V ‖ σ_V) = 0. On any smooth state with uniform stress perturbation Δ⟨T_00⟩, the Casini–Huerta–Myers / Bisognano–Wichmann diamond modular expectation [35, 36, 122] integrates explicitly over the 3-ball as ΔK_V = (2π/ℏc) ∫_0^r [(r² − y²)/(2r)] · 4π y² dy Δ⟨T_00⟩ = (4π² / (r ℏc))(r⁵/3 − r⁵/5) Δ⟨T_00⟩ = (8π² r⁴ / (15 ℏc)) Δ⟨T_00⟩.',
      'Step 2 (Hubbard–Stratonovich Legendre Saddle & Matching Postulate ℓ_* = ℓ_Pl): Integrating out short-wavelength fluctuations above ℓ_CG⁻¹ in the Weyl-covariant Schwinger–Keldysh 1PI effective action (truncating O(∂⁴) terms) followed by auxiliary Hubbard–Stratonovich Legendre saddle S_HS[ψ] maps S_Araki/Vol_3 (with Vol_3 = (4π/3) r³ [1 + O(R r²)]) onto ψ²(x). Invoking Jacobson’s local diamond entanglement first law δS_hor = δQ/(ℏc) + δ(Area)/(4Gℏ) introduces factor 1/(4Gℏ) while coarse-graining length ℓ_CG cancels cleanly against Vol_3; identifying the residual horizon UV length scale via explicit matching postulate ℓ_* = ℓ_Pl then yields κ_ψ = ℏc ℓ_Pl/(12π N_eff) = 1.3554(15) × 10⁻⁶² J·m² = 2.1727(24) × 10⁻²¹ GeV⁻¹ (±11 ppm uncertainty propagated from CODATA 2022 G) at benchmark single minimally coupled real scalar N_eff = c_central = 1 (distinct from full Standard Model UV multiplicity g_* = 106.75; scales linearly as 1/N_eff under multi-species matter).',
      'Step 3 (Free-Scalar Diamond Numerical Check & CHM Scope Caveat): For a minimally coupled single real massless scalar thermal excitation in a diamond of radius ℓ_CG = 1 μm at T = 300 K (thermal wavelength λ_T = ℏc/(k_B T) = 7.63 μm, so dimensionless ratio ℓ_CG / λ_T ≈ 0.131 ≪ 1), Planck energy density Δ⟨T_00⟩ = (π²/30)(k_B T)⁴/(ℏc)³ = 3.064 × 10⁻⁶ J/m³ gives ΔK_V = (8π² ℓ_CG⁴ / (15 ℏc)) Δ⟨T_00⟩ = 5.102 × 10⁻⁴ nats, S_Araki ~ O((ΔK_V)²) ≈ 2.60 × 10⁻⁷ nats, and ψ² = κ_ψ S_Araki / Vol_3(V_r) ≈ 8.42 × 10⁻⁵² J/m ≈ 1.04 × 10⁻⁵⁷ GeV² ≪ M̄_Pl². Note candidly that Casini–Huerta–Myers [122] is derived strictly for conformal vacuum perturbations in a CFT; applying the conformal modular weight here to a 300 K free-scalar thermal bath serves as a heuristic order-of-magnitude check rather than an exact interacting thermal derivation.'
    ],
    equations: [
      {
        label: '(C.1)',
        unicodeHtml:
          'Δ<i>K</i><sub><i>V</i></sub> = (8π<sup>2</sup> <i>r</i><sup>4</sup> / (15 ℏ<i>c</i>)) Δ⟨<i>T</i><sub>00</sub>⟩<br/>κ<sub>ψ</sub> = ℏ<i>c</i> ℓ<sub>Pl</sub> / (12π) = 2.1727 × 10<sup>−21</sup> GeV<sup>−1</sup> &nbsp;(Proposition 3.2 + ℓ<sub>*</sub> = ℓ<sub>Pl</sub>)',
        plainText:
          'ΔK_V = (8π² r⁴ / (15 ℏc)) Δ⟨T_00⟩,   κ_ψ = ℏc ℓ_Pl / (12π) = 2.1727×10⁻²¹ GeV⁻¹ (Proposition 3.2 + ℓ_* = ℓ_Pl)'
      }
    ]
  },
  {
    letter: 'D',
    anchorId: 'appendix-d',
    title: 'Split Type I Nuclearity, Single-Mode σ_1(K_ξ) & Smooth E_mod^(smooth)',
    tag: 'Relativistic Metrology',
    status: 'Derived',
    theoremStatement:
      'Buchholz–Wichmann split nuclearity isolates finite single-mode dispersion σ_1(K_ξ) ∈ (0, 1] inside Type I detector factor N, distinguishing bosonic σ_1^(bos) from qubit σ_1^(qubit), while smooth quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] guarantees exact inertial GR equivalence and analytic accelerated deviations.',
    proofParagraphs: [
      'Proof of Proposition 4.1 (Split Type I Nuclearity & Lorentz Covariance): Step 1 (Split Map & Fock Trace-Class Isolation): Because continuum Type III₁ wedge modular operators satisfy K_W |Ω⟩ = 0 globally and diverge logarithmically on sharp sub-wedge cuts [35, 36], Doplicher–Longo split inclusion [120] and Buchholz–Wichmann split nuclearity [121] construct A(O_int) ⊂ N ⊂ A(O_ext) separated by radial buffer δr_eff around detector width ε_det. The split isomorphism maps local vacuum vector |Ω⟩ onto a product vector on N ⊗ N′ and projects modular generator K_ξ^{(split)} onto trace-class Type I Fock modes on N, ensuring finite single-mode normalized standard deviation σ_1(K_ξ) ∈ (0, 1] free of boundary UV divergences.',
      'Step 2 (Parameterized Gapped Bound f(c_DL) vs. Massless Cavity IR Regulation): In massive/gapped sectors (Δm > 0), corridor ambiguity is parameterized explicitly as f(c_DL) = c_DL · (ℓ_Pl/ε_det)² e^{−Δm δr_eff} < 10⁻³⁰ across the full sensitivity window c_DL ∈ [10⁻⁴, 10⁴] (Table 2.1, Fig. 13). In the strictly Δm → 0 massless limit, the tail reduces cleanly to polynomial O((ε_det/δr_eff)^p) decay (p ≥ 4) regulated by finite cavity IR gap ω_min ~ c/L_cav: for a macroscopic optical-cavity baseline L_cav = 1.0 cm (ω_min ≈ 3.0 × 10¹⁰ rad s⁻¹) and ratio ε_det / δr_eff = 10⁻³, the p ≥ 4 polynomial bound keeps corridor leakage below 10⁻¹² (Table 2.1).',
      'Step 3 (Unitary SO⁺(1,3) Covariance, Bosonic vs. Qubit Dispersion & Smooth E_mod^(smooth)): Under local Lorentz boosts Λ ∈ SO⁺(1,3) acting via unitary Wigner representation U(Λ) on H [48], Bisognano–Wichmann boost covariance maps U(Λ) Δ_W U(Λ)† = Δ_{Λ W} so Δ_N^{−it} and K_ξ transform covariantly, rendering eigenvalues of K_ξ and single-mode standard deviation σ_1(K_ξ) = √[⟨Ω|(K_ξ^(1))²|Ω⟩ − ⟨Ω|K_ξ^(1)|Ω⟩²] Lorentz invariant across inertial observers. Evaluating σ_1(K_ξ) on M = 1 prevents extensive mode-counting rescaling of dτ: for dimensionless thermal/Unruh parameter x = ℏω_0/(k_B T), a bosonic oscillator mode has σ_1^(bos)(x) = x / [2 sinh(x/2)] = 1 − x²/24 + O(x⁴) (with photon-number variance Var(n̂) = 1/[4 sinh²(x/2)]), whereas a two-level qubit has σ_1^(qubit)(x) = x / [2 cosh(x/2)] (with unitary Fisher information F_Q = tanh²(x/2)). Smooth quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] cancels Unruh’s 2π denominator at horizons, matches ℏω_0 continuously as a → 0 without any corner singularity at a_* = c ω_0, and derives δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))² (~−7.4×10⁻⁴⁷ at 1g optical, consistent with Bailey muon storage-ring bounds [125], §4.2, Fig. 14). Both f(c_DL) < 10⁻³⁰ and parametric adiabatic Landau–Zener bounds hold under ΔE ≫ ℏ|Ė|/ΔE.'
    ],
    equations: [
      {
        label: '(D.1)',
        unicodeHtml:
          '<i>A</i>(<i>O</i><sub>int</sub>) ⊂ <i>N</i> ⊂ <i>A</i>(<i>O</i><sub>ext</sub>) &nbsp;⇒&nbsp; σ<sub>1</sub><sup>(bos)</sup> = <i>x</i>/[2 sinh(<i>x</i>/2)], &nbsp; σ<sub>1</sub><sup>(qubit)</sup> = <i>x</i>/[2 cosh(<i>x</i>/2)], &nbsp; <i>E</i><sub>mod</sub><sup>(smooth)</sup> = √[(ℏω<sub>0</sub>)<sup>2</sup> + (2π <i>k</i><sub>B</sub><i>T</i><sub>U</sub>)<sup>2</sup>]',
        plainText: 'A(O_int) ⊂ N ⊂ A(O_ext) ⇒ σ_1^(bos) = x/[2 sinh(x/2)], σ_1^(qubit) = x/[2 cosh(x/2)], E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²]'
      }
    ]
  },
  {
    letter: 'E',
    anchorId: 'appendix-e',
    title: 'L_UV Bounce, 1D Hayward QES Island Extremization & Conditional GSL',
    tag: 'Singularity & Island Proofs',
    status: 'Hand-derived',
    theoremStatement:
      'Assumed L_UV bounce solution holds for all w > −1 with K_bounce(w=0) ≈ 318/ℓ_Pl⁴ (distinct from static Hayward K_max = 48/ℓ_Pl⁴); 1D Hayward QES island extremization at c_bulk = 1 fixes r_I = r_+ − O(ℓ_Pl² / r_+) = r_+ − O(ℏ / (Mc)) in the adiabatic s-wave regime, bounding remnant entropy at O(1) nats, while GSL holds conditionally on QFC.',
    proofParagraphs: [
      'Step 1 (Bounce & BKL): Substituting ρ = ρ_max(a/a_min)^{−3(1+w)} into Eq. (6.1) integrates directly to a(t)/a_min = [1+(t/t_w)²]^{1/(3(1+w))} (t_w = [√(6πG ρ_max)(1+w)]⁻¹). At w = 0, ρ_max = 0.4094 ρ_Pl gives bounce Kretschmann curvature K_bounce = 317.61/ℓ_Pl⁴ ≈ 318/ℓ_Pl⁴ (distinct from static Hayward ansatz ceiling K_max = 48/ℓ_Pl⁴, §6.1). Pre-bounce ekpyrotic stiff evolution (w_ekp = 2 > 1) dilutes BKL anisotropic shear a⁻⁶ to 4.0 × 10⁻¹⁵ prior to the quasi-matter phase.',
      'Step 2 (Explicit 1D Hayward QES Island Extremization & Giddings Caveats): For sub-extremal Hayward black hole (r_+ ≈ 2GM/c², M > M_rem) with radiation region R at I⁺ and interior island I = [0, r_I], working within the s-wave 2D CFT conformal reduction (single scalar benchmark c_bulk = 1, neglecting higher-ℓ greybody barriers) and quasistatic adiabatic M(τ) slicing prior to Planckian endpoint backreaction (OP-5) gives S_gen(r_I) = π r_I² / ℓ_Pl² + (c_bulk/6) ln[(r_b − r_I)(r_+ − r_I) / (r_I ℓ_0)]. Setting ∂S_gen/∂r_I = 2π r_I / ℓ_Pl² − (c_bulk/6)/(r_+ − r_I) + O(r_b⁻¹) = 0 after the Page time locates the dominant QES island just inside r_+: r_I = r_+ − (c_bulk ℓ_Pl²) / (12π r_+) = r_+ − O(ℓ_Pl² / r_+) = r_+ − O(ℏ / (Mc)) (using ℓ_Pl²/r_+ = (Gℏ/c³)/(2GM/c²) = ℏ/(2Mc)). Tracking adiabatic Hawking mass loss M(τ) → M_rem (t_evap ~ (M_0/M_Pl)³ τ_0) drives r_− → r_+ → r_* = √3 ℓ_0, pinching r_I → r_* and bounding remnant entropy at S_rem = Area(r_*)/(4Gℏ) = π(3ℓ_0²)/ℓ_Pl² = 6.66 nats (ξ_0 = 2⁻¹/⁴, avoiding Giddings’ infinite-degeneracy catastrophe in the adiabatic regime; dynamical late-time remnant stability requires OP-5).',
      'Step 3 (Regular-BH First Law & QFC-Conditional GSL): Regular Hayward horizons modify classical enthalpy balance dM = T_H dS_BH via an interior core-pressure thermodynamic work term +V_core dP_core arising from the effective stress-energy regulator [105]; along exterior apparent horizons, Raychaudhuri focusing proves d(S_BH + S_out)/dτ ≥ 0 conditionally on Bousso’s unproven QFC [72] (reducing to proved QNEC [40, 94] in flat/Killing limits).'
    ],
    equations: [
      {
        label: '(E.1)',
        unicodeHtml:
          '∂<i>S</i><sub>gen</sub>/∂<i>r</i><sub><i>I</i></sub> = 0 &nbsp;⇒&nbsp; <i>r</i><sub><i>I</i></sub> = <i>r</i><sub>+</sub> − (<i>c</i><sub>bulk</sub> ℓ<sub>Pl</sub><sup>2</sup>)/(12π <i>r</i><sub>+</sub>) = <i>r</i><sub>+</sub> − <i>O</i>(ℏ/(<i>Mc</i>)) &nbsp;→<sub><i>M</i>→<i>M</i><sub>rem</sub></sub>&nbsp; <i>r</i><sub>*</sub> = √3 ℓ<sub>0</sub>',
        plainText:
          '∂S_gen/∂r_I = 0 ⇒ r_I = r_+ − (c_bulk ℓ_Pl²)/(12π r_+) = r_+ − O(ℏ/(Mc)) →_{M→M_rem} r_* = √3 ℓ_0'
      }
    ]
  },
  {
    letter: 'F',
    anchorId: 'appendix-f',
    title: 'Dual-Clock Flicker/Drift, Monopole PTA, TOV & P1–P6 Fisher SNR Budget',
    tag: 'Experimental Metrology',
    status: 'Derived',
    theoremStatement:
      'Dual-species ⁸⁷Sr/¹⁷¹Yb optical clocks subject to flicker (~10⁻¹⁸) + drift combined with red-noise IPTA monopole residuals bound 2:1 harmonic ratio at 2.00 ± 0.25 (5 yr) and 2.00 ± 0.08 (15 yr, Fisher SNR 25.1), anchored across independent P1–P6 Fisher sensitivities (< 0.5σ direct HL-LHC portal reach up to P1 25.1).',
    proofParagraphs: [
      'Dual-Species P1 Clock & Monopole PTA Budget [106, 115, 134]: Common gravitational redshifts cancel in single-species clocks; comparing optical frequency ratios ⁸⁷Sr / ¹⁷¹Yb (sensitivity difference ΔK_α = +0.43 on Sr vs. Yb E3/clock transitions [106, 115]) isolates Δβ_eff > 3 × 10⁻¹⁰ (generic to any quadratically coupled scalar ULDM, not unique to IGRT). Meanwhile, φ_osc²(t) sources an isotropic monopole (Y_{00}) PTA timing residual (~14 ns vs. ~100 ns NANOGrav RMS [79–82]) at f_PTA = 2 f_clock = 12.8 nHz across 15-yr (Δf ≈ 2.11 nHz) baselines. Clock instability combines flicker floor σ_y ~ 10⁻¹⁸ and random-walk drift y_drift(t) ∝ √t with TT(BIPM) clock fitting, JPL DE440/DE441 Solar System Barycenter ephemeris uncertainty (0.1–0.3 nHz), stochastic amplitude fluctuations [134], and galactic virial ULDM linewidth (Δf/f ~ 10⁻⁶), yielding σ_{f,clock}/f_clock ≈ 0.060 (5 yr) and 0.019 (15 yr), while IPTA red-noise modeling yields σ_{f,PTA}/f_PTA ≈ 0.110 (5 yr) and 0.035 (15 yr).',
      'TOV Neutron Stars & Double-Pulsar Screening [25, 42, 44, 45, 128, 129]: Integrating static spherically symmetric Tolman–Oppenheimer–Volkoff equilibrium coupled to Vainshtein-screened Type Ia Galileon field ψ(r) on a causal SLy4-matched [128] stiffened dense-matter EOS (c_s² ≤ 0.90) yields maximum gravitational mass M_max = 2.35 M_⊙, canonical 1.4 M_⊙ radius R_{1.4} = 11.57 km, and dimensionless tidal deformability Λ_{1.4} = 339 < 580 (consistent with GW170817, NICER [129], and PSR J0740+6620; driven purely by the nuclear EOS rather than IGRT). Evaluating Vainshtein screening across compact-star radius r_V gives (R_{1.4}/r_V)^{3/2} = 1.61 × 10⁻²², holding double-pulsar PSR J0737-3039 dipolar orbital decay deviation strictly below |ΔṖ_b / Ṗ_b| < 3.44 × 10⁻¹⁵ (§3.4, Table 7.2).',
      'Matched-Filter, Noise Budgets & SNR Forecasts (P1–P6, Tables 7.4–7.5): Propagating σ_r/r = √[ (σ_{f,PTA}/f_PTA)² + (σ_{f,clock}/f_clock)² ] along r = 2 yields 2.00 ± 0.25 (5 yr) and 2.00 ± 0.08 (15 yr, harmonic-lock SNR = 25.1). For P2 (10⁻¹⁴ kg SiO₂, physical sphere radius R_sph = 1.028 μm distinct from Gran Sasso nuclear regularization parameter R_0^(nuc) > 0.54 μm [103], Δx = 180 nm, 2030–2038 roadmap), itemized noise (P < 10⁻¹³ mbar gas 0.021 s⁻¹, T < 4 K BBR 0.012 s⁻¹, charge 0.004 s⁻¹, photon recoil + seismic 0.013 s⁻¹, total 0.05 s⁻¹) yields Γ_DP = 0.883 s⁻¹ and Γ_Araki = 1.18 s⁻¹ (SNR 23.5, ~5–8 orders beyond current optomechanics [85, 103]). P3 LiteBIRD r = 0.0123/0.001 gives SNR 12.3 (n_T undetectable); P4 3G matched-filter ρ_MF² = 4 ∫ |h̃_echo(f)|²/S_n(f) df over CE/ET + LVK–KAGRA (barrier |T_bar|² = 0.0338, |T_bar| = 0.184, assumed core wall R_core(ω)) gives interior-sourced SNR_local ≈ 9.2 ⇒ Z_global = 8.57σ (1D) / 8.20σ (phase-marginalized) over N_trials = 280 vs. exterior double-pass SNR_local ≈ 1.7 (LVK O3 GR ringdown [110] and echo bounds O(1) [118, 136], OP-5 3+1D NR mandatory); P5 CANNEX ≥ 10.0; P6 HL-LHC Run 4/5 [91, 112] gives σ = 0.0022–0.0087 fb (< 0.5σ direct reach, indirect κ_V = cos θ_H & δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%]; 100 TeV FCC-hh target). Channels P1–P6 are independent falsifiers (Table 7.5, [fn. 2]) and are not combined into a single global significance.'
    ],
    equations: [
      {
        label: '(F.1)',
        unicodeHtml:
          'σ<sub><i>r</i></sub> = 2 √[ (σ<sub><i>f</i>,PTA</sub> / <i>f</i><sub>PTA</sub>)<sup>2</sup> + (σ<sub><i>f</i>,clock</sub> / <i>f</i><sub>clock</sub>)<sup>2</sup> ] &nbsp; (at <i>r</i> = 2)<br/>⇒ &nbsp; <i>f</i><sub>PTA</sub> / <i>f</i><sub>clock</sub> = 2.00 ± 0.25 (5 yr), &nbsp; ± 0.08 (15 yr, SNR 25.1)',
        plainText:
          'σ_r = 2 √[ (σ_{f,PTA}/f_PTA)² + (σ_{f,clock}/f_clock)² ] (at r = 2) ⇒ f_PTA/f_clock = 2.00 ± 0.25 (5 yr), ± 0.08 (15 yr, SNR 25.1)'
      }
    ]
  },
  {
    letter: 'G',
    anchorId: 'appendix-g',
    title: 'CODATA 2022 Constants, H_0 Propagation, EFT Positivity & BBN Bounds',
    tag: 'Units & Uncertainty Register',
    status: 'Cited',
    theoremStatement:
      'Propagating CODATA 2022 G = 6.67430(15) × 10⁻¹¹ (22 ppm) and Hubble span H_0 ∈ [67.4, 73.0] km s⁻¹ Mpc⁻¹ fixes exact bounds on Planck scales, Λ_3, r_V, r_{V,⊕}, Z_ψ, Λ_local, c_2 > 0 positivity, BBN |ΔG/G|, and ρ_max in GeV⁴.',
    proofParagraphs: [
      'CODATA 2022 Planck Scales & Display Rounding Register (11 ppm rel. uncertainty from G): Exact CODATA 2022 values are ℓ_Pl = 1.616255(18) × 10⁻³⁵ m; τ_0 = 5.39125(6) × 10⁻⁴⁴ s; M_Pl = 2.176434(24) × 10⁻⁸ kg = 1.220890(14) × 10¹⁹ GeV/c²; reduced M̄_Pl = 2.43532(3) × 10¹⁸ GeV/c² (note display roundings across summary cards: κ_ψ = 2.1727 × 10⁻²¹ → 2.173 × 10⁻²¹, M_rem = 1.09236 → 1.092 M_Pl, and M_Ch = 2.44 → 2.4 meV).',
      'Exact H_0 Propagation (67.4 / 70.0 / 73.0 km s⁻¹ Mpc⁻¹): Λ_3 = [1.714, 1.758, 1.808] × 10⁻¹³ eV; Solar r_V = [379.2, 369.8, 359.6] ly; Earth r_{V,⊕} = [5.47, 5.33, 5.19] ly; terrestrial Z_ψ(r_⊕) = [7.32, 7.05, 6.76] × 10¹⁴; dressed Λ_local = Z_ψ^{1/2} Λ_3 = [4.64, 4.67, 4.70] μeV with 4-pt positivity c_2 = 2.1 × 10⁵⁷ GeV⁻⁴ > 0; |γ_PPN−1| (1 AU) = [1.70, 1.77, 1.85] × 10⁻¹¹; BBN |ΔG_BBN/G_0| ~ 10⁻³⁸ ≪ 10⁻¹⁰; ρ_max = 0.4094 ρ_Pl = 9.095 × 10⁷⁵ GeV⁴.'
    ],
    equations: [
      {
        label: '(G.1)',
        unicodeHtml:
          '<i>H</i><sub>0</sub> ∈ [67.4, 73.0] ⇒ Λ<sub>3</sub> = 1.76×10<sup>−13</sup> eV, &nbsp; <i>Z</i><sub>ψ</sub> = 7.05×10<sup>14</sup><br/>Λ<sub>local</sub> = 4.67 μeV, &nbsp; <i>c</i><sub>2</sub> &gt; 0, &nbsp; ρ<sub>max</sub> = 9.10×10<sup>75</sup> GeV<sup>4</sup>',
        plainText:
          'H_0 ∈ [67.4, 73.0] ⇒ Λ_3 = 1.76×10⁻¹³ eV, Z_ψ = 7.05×10¹⁴, Λ_local = 4.67 μeV, c_2 > 0, ρ_max = 9.10×10⁷⁵ GeV⁴'
      }
    ]
  },
  {
    letter: 'H',
    anchorId: 'appendix-h',
    title: 'Reproducible Numerical Register (Table H.1)',
    tag: 'Verified Computations',
    status: 'Computed',
    theoremStatement:
      'Every numerical value across Table H.1, RK2/RK4 background & linear growth ODEs, 2-stage bounce, 1+1D Hayward–Vaidya collapse, causal TOV neutron stars, Fisher sensitivities, qubit F_Q(T) / bosonic Var(n̂), HL-LHC portal rates, and accelerated optical-clock bounds is verified deterministically by scripts/verify-igrt-monograph.mjs.',
    proofParagraphs: [
      '1. Vainshtein, TOV & Screening Calculations: At H_0 = 70.0 and γ = 0.83, Λ_3 = 1.758 × 10⁻¹³ eV, r_V = 369.8 ly, Z_ψ = 7.05 × 10¹⁴, Λ_local = 4.67 μeV (c_2 = 2.1×10⁵⁷ GeV⁻⁴ > 0), |γ_PPN − 1| = 1.77 × 10⁻¹¹ (1 AU); causal SLy4-stiffened [128] Type Ia TOV gives M_max = 2.35 M_⊙, R_{1.4} = 11.57 km, Λ_{1.4} = 339, Vainshtein suppression 1.61 × 10⁻²² (EOS-driven, no IGRT test).',
      '2. Scalar, Bounce, Strong-Field, Portal & Metrology Register: Early-braiding acoustics give fiducial H_0 = 70.77 ± 0.72 (coupled DESI DR2 w_0 = −0.831, w_a = −0.542, compressed C_ℓ^{TT,TE,EE} < 0.13%), while 8k 5D MCMC over compressed N_data = 64 gives posterior mean H_0 = 70.74 ± 0.70 (Planck 3.8σ & DESI 2.6σ unresolved; S_8 = 0.819), ΔAIC = −1.84 (ΛCDM Δ_i = +1.84 < 2), Δln Z = +1.42 (k_eff = 2, R̂−1 = 0.0053); uncoupled thawing KG + RK4 growth ODEs give w_0 = −0.908, w_a = −0.177, Ω_rem+osc h² = 0.1194; 2-stage ekpyrotic→matter bounce dilutes BKL shear to 4.0×10⁻¹⁵ (K_bounce(w=0) ≈ 318/ℓ_Pl⁴) with tuned w_contract = −0.0030, α_s = −3.6×10⁻⁵, r = 0.0123; Hayward ansatz ξ_0 = 2⁻¹/⁴ gives M_rem = 1.09236 M_Pl = 2.38 × 10⁻⁸ kg, WKB barrier |T_bar|² = 0.0338 (|T_bar| = 0.184, |R_bar|² = 0.9662) + assumed core wall R_core(ω) (Z_global = 8.57σ/8.20σ), Israel–Darmois ρ_infl/ρ_Pl = 0.4094 < 0.41, 30+30 M_⊙ GR NR f_220 = 299.4 Hz, 1+1D Hayward–Vaidya max(κ_− ℓ_0) = 0.9294 < 1, S_rem = 6.66 nats; Φ_portal gives Γ_tot = 6.66–26.64 GeV, σ = 0.0022–0.0087 fb (< 0.5σ direct HL-LHC; FCC-hh target), δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%]; and §4.2 + Eq. (O.1) give |δτ/τ_GR|_{1g, opt} ≈ 7.4×10⁻⁴⁷, F_Q(50 mK) = 0.9676 → 0.2883 (200 mK), and bosonic Var(n̂) = 0.00837 → 0.6170.'
    ],
    equations: [
      {
        label: '(H.1)',
        unicodeHtml:
          '<i>H</i><sub>0</sub><sup>fid</sup> = 70.77 ± 0.72 &nbsp;(MCMC: 70.74 ± 0.70), &nbsp; ΔAIC = −1.84, &nbsp; <i>M</i><sub>max</sub><sup>TOV</sup> = 2.35 <i>M</i><sub>⊙</sub><br/>|<i>T</i><sub>bar</sub>|<sup>2</sup> = 0.0338, &nbsp; <i>F</i><sub>Q</sub>(50 mK) = 0.9676, &nbsp; σ(Φ→<i>hh</i>/<i>VV</i>) = 0.0022–0.0087 fb, &nbsp; Ω<sub>DM</sub><i>h</i><sup>2</sup> = 0.1194',
        plainText:
          'H_0^fid = 70.77 +/- 0.72 (MCMC: 70.74 +/- 0.70), Delta AIC = -1.84, M_max^TOV = 2.35 M_sun, |T_bar|^2 = 0.0338, F_Q(50 mK) = 0.9676, sigma(Phi->hh/VV) = 0.0022-0.0087 fb, Omega_DM h^2 = 0.1194'
      }
    ]
  },
  {
    letter: 'I',
    anchorId: 'appendix-i',
    title: 'Open Problems & External Validation Roadmap (OP-1 through OP-6)',
    tag: 'Open Frontiers',
    status: 'Consistency',
    theoremStatement:
      'Catalogs the six principal open mathematical and external validation problems (OP-1 through OP-6) separating self-contained semiclassical calculations from full non-perturbative quantum gravity, mandatory 3+1D NR mergers, non-trivial PU(H) bundles, and external survey likelihood pipelines.',
    proofParagraphs: [
      '1. Cosmological & Relativistic External Validation (OP-1, OP-4, OP-5): (OP-1) Replace the compressed N_data = 64 summary likelihood with full Python/Julia CLASS + hi_class chains fitted against unbinned Planck PR4, ACT DR6 [113], SPT-3G [114] high-ℓ TT/TE/EE damping tails, unbinned DESI DR2 [74], and Pantheon+/Union3/DES-Y5 SNIa likelihoods to test f_EDE = 0.148 directly. (OP-4) Confront A_F^{H11} spectral parameters (c_w, c_s, M_Ch, m_osc, Φ_portal) with full heat-kernel first-order condition checks [119, 135]. (OP-5) Execute full 3+1D numerical-relativity BSSNOK/CCZ4 binary Hayward + Galileon mergers (mandatory before any physical echo claim) to resolve interior vs. exterior echo excitation.',
      '2. Foundational Quantum-Gravity Frontiers (OP-2, OP-3, OP-6): (OP-2) Extend split Type I nuclearity and Type II_∞ crossed-product algebra tracks to dynamical inhomogeneous 3+1 Dirac constraints and many-body M ≫ 2 entangled quantum reference frames beyond single-worldline rank-preserving leaves [92, 101]. (OP-3) Derive Unruh thermality T_U = ℏa/(2π k_B c) and an intrinsic origin for Calibration Postulate α_mod cleanly without relying on background Fermi–Walker proper acceleration, or establish fundamental bounds under which rank-change discontinuities forbid continuous SLD time calibration. (OP-6) Extend trivial principal PU(H)-bundle calibration (δ(P) = 0 ∈ H³(M, ℤ)) to non-trivial gerbe/twisted-K-theory sectors (δ(P) ≠ 0, [fn. 3]) supporting projective-representation flux anomalies and topology-changing transitions.'
    ],
    equations: []
  },
  {
    letter: 'J',
    anchorId: 'appendix-j',
    title: 'Automated Reproducibility & Numerical Verification Harness',
    tag: 'Reproducibility Protocol',
    status: 'Computed',
    theoremStatement:
      'Executing node scripts/verify-igrt-monograph.mjs and node scripts/igrt-cosmology-suite.mjs deterministically reproduces every CODATA constant, ODE integration, 8k MCMC chain, BFV–BRST bracket, Kerr/RN/TOV solver, Wetterich FRG fixed point, qubit F_Q / Var(n̂), portal cross-sections, Fisher sensitivity, and SVG figure dataset.',
    proofParagraphs: [
      'Reproducibility Protocol: Run `node scripts/verify-igrt-monograph.mjs` and `node scripts/igrt-cosmology-suite.mjs` from the repository root. The deterministic verification suite checks: (1) CODATA 2022 constants and H_0 propagation across r_V, Z_ψ, Λ_local, and κ_ψ = 2.1727(24)×10⁻²¹ GeV⁻¹; (2) Calibration Postulate Eq. (4.1) smooth quadrature E_mod^(smooth), N = 10–10⁴ Uhlmann–Frobenius convergence (0.785398143 vs. π/4), Eq. (O.1) tomography F_Q(T) & bosonic Var(n̂), and §4.2 accelerated optical-clock / Bailey muon bounds; (3) 3+1 BFV–BRST {Ω_BFV, Ω_BFV} = 0 (< 10⁻¹⁵), Picard–Lefschetz thimble integral (2.412), and Regge–CDT d_GH = [0.142, 0.0449, 0.0142]; (4) 2-stage bounce BKL suppression (K_bounce ≈ 318/ℓ_Pl⁴), causal TOV neutron stars (2.35 M_⊙, Λ_{1.4} = 339), Hayward–RW WKB |T_bar|² = 0.0338 (Z_global = 8.57σ/8.20σ), Kerr/RN inner surface gravities, HL-LHC portal Γ_tot & EWPO, and local QFC; (5) fiducial H_0 = 70.77 ± 0.72 vs. 8k 5D MCMC posterior H_0 = 70.74 ± 0.70 (ΔAIC = −1.84, Δln Z = +1.42, ESS ≈ 1,850), Ω_rem+osc h² = 0.1194, and independent P1–P6 Fisher sensitivity budgets.'
    ],
    equations: []
  },
  {
    letter: 'K',
    anchorId: 'appendix-k',
    title: 'Early-Braiding H_0, Reionization τ_re, η_B & 8,000-Step 5D MCMC',
    tag: 'Cosmology Fitting Closures',
    status: 'Fitted Model Output',
    theoremStatement:
      'Type Ia Horndeski early braiding (tuned f_EDE = 0.148) + compressed k_eff = 2 A_F^{H11} + 2% ULDM + portal reheating yields fiducial H_0 = 70.77 ± 0.72 vs. 8k MCMC posterior H_0 = 70.74 ± 0.70 (failing to resolve Planck 3.8σ / DESI 2.6σ / high S_8), coupled DESI DR2 (w_0 = −0.831, w_a = −0.542), compressed C_ℓ^{TT,TE,EE} (<0.13%), τ_re = 0.0537, η_B = 6.13×10⁻¹⁰, and ΔAIC = −1.84, Δln Z = +1.42 vs. ΛCDM.',
    proofParagraphs: [
      '1. Reionization, Acoustic Shrinkage & External CMB/BAO Caveats: Transient pre-recombination Horndeski braiding (f_EDE = 0.148 near z_eq, analogous to early dark energy [132, 133]) contracts the sound horizon to r_s/r_s^{ΛCDM} = 0.9518, raising fiducial H_0 = 70.77 ± 0.72 km s⁻¹ Mpc⁻¹ (1.8σ vs. SH0ES, leaving 3.8σ tension vs. Planck 2018 and 2.6σ tension vs. DESI DR2 unresolved). Within our self-contained compressed N_data = 64 Boltzmann-transfer toy pipeline (distinct from full external CLASS/hi_class likelihoods queued in OP-1), C_ℓ^{TT,TE,EE} match compressed multipoles to <0.13%, τ_re^{IGRT} = 0.0537 sits inside Planck 0.0544 ± 0.0073, E_G(z=0.57) = 0.4146 matches SDSS 0.39 ± 0.04, bispectrum F_2 = 1.00024, trispectrum N_0/N_1 = 0.00142, NFW halo breathing ≤ 1.9×10⁻¹³, and 2% ULDM caps Ly-α suppression at −3.96% [102, 116]. External CLASS/hi_class + Planck PR4 + ACT DR6 [113] + SPT-3G [114] + unbinned DESI DR2 chains remain mandatory under OP-1.',
      '2. Post-Bounce Portal Reheating, Leptogenesis & 8k 5D MCMC Diagnostics: Portal coupling (m_portal = 1.84 TeV) thermalizes post-bounce SM radiation to T_reh = 3.40×10¹⁰ GeV and leptogenesis gives η_B = 6.13×10⁻¹⁰. Executing our 8,000-step 5D Metropolis–Hastings MCMC (deterministic seed 20260707, 2,000 burn-in, 59.2% acceptance, ESS ≈ 1,850, R̂ − 1 = 0.0053) in scripts/igrt-cosmology-suite.mjs across compressed N_data = 64 yields Ω_m = 0.3112 ± 0.0058, H_0 = 70.74 ± 0.70, S_8 = 0.819 ± 0.010 (remaining high against KiDS/DES), θ_i = 1.956 ± 0.146, β_EDE = 0.042 ± 0.013, and Δχ² = −5.84 with k_eff = 2 penalty +4.00, giving ΔAIC = −1.84 (ΛCDM Δ_i = +1.84 < 2 retains substantial empirical support [117]) and Δln Z = +1.42 (+1.48 / +1.42 / +1.14 across prior-width scalings w_prior ∈ {0.5, 1.0, 2.0}, +1.38 ± 0.14 via nested-sampling cross-check; posterior-predictive p_PPP ≈ 0.34).'
    ],
    equations: [
      {
        label: '(K.1)',
        unicodeHtml:
          '<i>H</i><sub>0</sub><sup>fid</sup> = 70.77 ± 0.72 &nbsp;(8k MCMC: 70.74 ± 0.70), &nbsp; <i>S</i><sub>8</sub> = 0.819, &nbsp; <i>E</i><sub>G</sub> = 0.4146<br/>ΔAIC = −1.84 &nbsp;(ΛCDM Δ<sub><i>i</i></sub> &lt; 2 [117]), &nbsp; Δln <i>Z</i> = +1.42 (ESS ≈ 1,850)',
        plainText:
          'H_0^fid = 70.77 +/- 0.72 (8k MCMC: 70.74 +/- 0.70), S_8 = 0.819, E_G = 0.4146, Delta AIC = -1.84 (LCDM Delta_i < 2), Delta ln Z = +1.42 (ESS ~ 1,850)'
      }
    ]
  },
  {
    letter: 'L',
    anchorId: 'appendix-l',
    title: 'Axisymmetric Kerr–Hayward, Wetterich–Litim FRG, Explicit D_F & Regge–CDT',
    tag: 'Microscopic & Strong-Field Checks',
    status: 'Computed',
    theoremStatement:
      'Compressed ansatz A_F^{H11} = ℂ ⊕ ℍ ⊕ M_3(ℂ) ⊕ ℂ_hol ⊕ ℂ_Ch specifies explicit Dirac blocks D_F compressing 5 scalars to k_eff = 2 moduli (|ε_{ψ,Ch}| = 4.42×10⁻¹⁶); 1-loop Wetterich–Litim FRG [131, 138] attains (g_*=1.3105, λ_*=0.1440, ±15–20% regulator band) with Regge–CDT d_GH = [0.142, 0.0449, 0.0142] at N = [10⁴, 10⁶, 10⁸] & d_s: 3.989 → 2.002; Kerr–Hayward & RN–Hayward satisfy κ_− ℓ_0 < 1 and gain 0.2048 < 1.',
    proofParagraphs: [
      '1. Axisymmetric Kerr–Hayward, RN–Hayward & Superradiance Quenching: Regularizing Boyer–Lindquist Kerr–Hayward with m(r) = M r³/(r³ + 2M ℓ_0²) and core scale ℓ_0 = 2⁻¹/⁴ ℓ_Pl bounds equatorial ring curvature to a finite de Sitter torus K(0, π/2) ≤ 48/ℓ_Pl⁴, keeps Cauchy surface gravity bounded κ_− ℓ_0 = 0.6639 (a_*=0) and 0.3486 (a_*=0.5) < 1 (smooth spinning core above a_* ≥ 0.85), keeps charged Hayward–RN inner gravity bounded at κ_−^{RN} ℓ_0 = 0.2614 < 1, and multiplies maximum Teukolsky–Press tensor superradiance |R_ergo|_max = 1.138 by WKB barrier amplitude |T_bar| = 0.184 to keep net cavity gain ≤ 0.21 ≪ 1 (0.2048 per mode, quenching BH-bomb instabilities).',
      '2. Explicit D_F Matrix Blocks, NCG Spectral Caveats, Wetterich–Litim FRG & Regge–CDT: Extended Krein–Connes ansatz A_F^{H11} acts on H_F = H_SM ⊕ H_hol ⊕ H_Ch with Dirac operator D_F = diag(D_SM(Y_{u,d,e,ν}), D_hol = m_osc, D_Ch = M_Ch) + off-diagonal Majorana/portal block Y_R + z_Φ Φ_portal (setting D_F entries M_hol = 2.65×10⁻²³ eV, M_Ch = 2.44 meV, and portal v_Φ ≈ 1.4 TeV while preserving ℤ_2 zeroes between H_SM and H_Ch so |ε_{ψ,Ch}| = 4.42×10⁻¹⁶). Candidly, we acknowledge classical NCG spectral-action limitations [119, 135]: (i) first-order condition [[D_F, a], J b⁰ J⁻¹] = 0 constraints [135], (ii) bare 170 GeV vs. 125 GeV Higgs mass tension (stabilized here by assumed singlet Φ_portal threshold), (iii) extreme Yukawa sensitivity across 14 orders of fermion mass, and (iv) Krein-space fermion doubling mitigated by Weyl–Majorana chirality projection. Solving the N_s=5 Litim-cutoff [138] Wetterich [131] FRG equations locates (g_*, λ_*) = (1.3105, 0.1440) with Re(θ) = 4.835 > 0 (±15–20% regulator-scheme / Einstein–Hilbert truncation uncertainty across Litim vs. exponential smooth cutoffs), Borel–Padé instanton sum 0.9126, CDT d_s: 3.989 → 2.002, and Regge–CDT scaling d_GH = C_GH N⁻¹/⁴ = [0.142, 0.0449, 0.0142] at N = [10⁴, 10⁶, 10⁸].'
    ],
    equations: [
      {
        label: '(L.1)',
        unicodeHtml:
          '(<i>g</i><sub>*</sub>, λ<sub>*</sub>) = (1.3105, 0.1440), &nbsp; <i>d</i><sub><i>s</i></sub>: 3.989 → 2.002, &nbsp; <i>d</i><sub>GH</sub> = [0.142, 0.0449, 0.0142]<br/>|ε<sub>ψ,Ch</sub>| = 4.42 × 10<sup>−16</sup>, &nbsp; κ<sub>−</sub><sup>Kerr</sup> ℓ<sub>0</sub> ≤ 0.6639, &nbsp; Gain = 0.2048 &lt; 1',
        plainText:
          '(g_*, lam_*) = (1.3105, 0.1440), d_s: 3.989 -> 2.002, d_GH = [0.142, 0.0449, 0.0142], |eps_{psi,Ch}| = 4.42e-16, kappa_-^Kerr ℓ_0 <= 0.6639, Gain = 0.2048 < 1'
      }
    ]
  },
  {
    letter: 'M',
    anchorId: 'appendix-m',
    title: 'Epistemic Status Reclassification Audit (Table M.1)',
    tag: 'Epistemic Reclassification Audit',
    status: 'Consistency',
    theoremStatement:
      'Every entry in Table 0.3 and Eq. (O.1) is audited against a strict operational rule: Eq. (4.1) & E_mod^(smooth) are classified as a Calibration Postulate; external proofs are Cited / Cited Theorem; hand-computable consequences retain Derived / Hand-derived; solver ODE/FRG/TOV outputs are Computed; compressed MCMC cosmology outputs are Fitted Model Output; and discrete spectral-trace / Hayward core assignments are labeled Ansatz.',
    proofParagraphs: [
      'Table M.1 audits each claim in Table 0.3 by explicit operational provenance: Eq. (4.1) and smooth quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] (§4.1) are stated explicitly as Calibration Postulate III rather than derived from a variational action; Petz [15, 16], Šafránek [92], Belenchia–Benincasa–Dowker [97], Carlen–Maas [99], Wirth–Zhang [100], and CODATA constants are tagged Cited / Cited Theorem; §4.2 inertial equivalence and (k_B T_U/(ℏω_0))² shift, Proposition 4.1 bosonic σ_1^(bos) vs. qubit σ_1^(qubit), Eq. (O.1) tomography F_Q(T) = tanh²(x/2) & resonator Var(n̂), Eq. (5.1) BO spectrum, and Appendix N toy model hold Derived / Hand-derived; solver-integrated ODEs, BFV–BRST, and Wetterich–Litim FRG [131, 138]/TOV scans are tagged Computed; 8k MCMC H_0 = 70.74 ± 0.70 and fiducial 70.77 ± 0.72 are tagged Fitted Model Output; and discrete A_F^{H11} weights (§6.2, [119, 135]) and the Hayward regular core + barrier |T_bar|² = 0.0338 / assumed wall R_core(ω) (§6.3) are tagged Ansatz.'
    ],
    equations: []
  },
  {
    letter: 'N',
    anchorId: 'appendix-n',
    title: 'Complete Toy Model: Two-Level Clock in Flat Minisuperspace (Table N.1 O(N⁻²) & Page–Wootters Consistency Check)',
    tag: 'Zero-Parameter Minimal Core Demonstration',
    status: 'Hand-derived',
    theoremStatement:
      'Carrying the core prescription (Chapters 2, 4, 5) through a single two-level qubit clock (distinguishing σ_1^(qubit) = x/[2 cosh(x/2)] from bosonic σ_1^(bos) and tracking F_Q = tanh²(x/2)) coupled to flat FLRW minisuperspace with dust energy E_dust reproduces dτ_IGRT = dτ_GR identically, unfreezes the Wheeler–DeWitt constraint, verifies Table N.1 O(N⁻²) Uhlmann convergence, and provides an analytic Page–Wootters conditional consistency check ⟨φ|_C |Ψ_PW⟩ with zero free parameters.',
    proofParagraphs: [
      'Setup: Let the clock be a two-level qubit with Hamiltonian H_clock = (ℏω_0/2) σ_z, prepared in thermal-Bloch family ρ(θ) = ½(I + r n̂·σ⃗) with purity r = tanh(x/2) (equivalently r = sin α on S³, x = βℏω_0). Let the minisuperspace be flat FLRW with scale factor a, dust energy E_dust, and lapse N = 1.',
      'Step 1 (Fisher–Rao Line Element & Qubit Tomography F_Q): From Eq. (2.3), ds_QFI² = dα² + sin²α dφ² = dr²/(1 − r²) + r² dφ² on S³. For phase precession φ under fixed purity r = tanh(x/2), the unitary QFI is F_Q(T) = tanh²(x/2) (0.9676 at 50 mK, V = 0.9837 → 0.2883 at 200 mK, V = 0.5370 at 5 GHz, Eq. O.1), approaching ds_QFI = dφ on the pure/ε-regularized equator α = π/2.',
      'Step 2 (Two-Level σ_1^(qubit) vs. Bosonic σ_1^(bos)): For the two-level qubit at inverse temperature β, the modular generator is K_ξ = −ln ρ = ½ x σ_z + ln[2 cosh(x/2)] I, whose exact modular standard deviation is σ_1^(qubit)(x) = x / [2 cosh(x/2)] (distinct from bosonic resonator σ_1^(bos)(x) = x / [2 sinh(x/2)] with Var(n̂) = 1/[4 sinh²(x/2)]; Eq. 4.3, Triage 1).',
      'Step 3 (Synchronization via Calibration Postulate Eq. 4.1): Along the inertial (a = 0, E_mod^(smooth) = ℏω_0) rank-preserving S¹ clock trajectory with covariant POVM phase φ = ω_0 t, Eq. (4.1) sets dτ = [ℏ/(ℏω_0 σ_1)] ds_QFI = dφ/ω_0 = dt, reproducing dτ_IGRT = dτ_GR = dt identically (while naive factor-of-two qubit frequency-speedup claims at finite T are retracted per §4.2 & §8.3).',
      'Step 4 (WDW Constraint & Analytic Page–Wootters Consistency Check [9, 101]): The total constraint is [−(Gℏ²/3πa) ∂_a² + E_dust + H_Fisher] |Ψ_PW⟩ = 0. This Page–Wootters comparison is an analytic consistency check by construction under the ideal translation-covariant S¹ clock operator H_Fisher = ℏω_0 (−i ∂_φ), rather than an independent dynamical proof of Page–Wootters emergence: projecting the global history |Ψ_PW⟩ = ∑_k Φ_k(a) ⊗ |ψ_k⟩_S ⊗ ∫ dφ e^{i E_k φ/(ℏω_0)} |φ⟩_C onto clock POVM basis ⟨φ|_C recovers the non-trivial conditional matter evolution |ψ_cond(τ)⟩ ≡ ⟨φ=ω_0 τ|_C |Ψ_PW⟩ / ‖⟨φ|_C |Ψ_PW⟩‖ satisfying unitary Schrödinger flow iℏ ∂_τ |ψ_cond⟩ = H_dust |ψ_cond⟩ alongside M = 2 QRF covariance [9, 101].',
      'Step 5 (FLRW Backreaction & Table N.1 Numerical O(N⁻²) Verification): The semiclassical WKB phase Φ(a) = exp(i S_0(a)/ℏ) with p_a = dS_0/da = −(3π/2G) a(ȧ/N) reproduces the classical Friedmann equation on the positive branch. Across discrete partition refinements N = 10, 10², 10³, 10⁴ along unitary sweep φ ∈ [0, π/2] (Table N.1, Fig. 15), Uhlmann–Frobenius step sums converge monotonically to π/4 = 0.785398163 at asymptotic coefficient (π³/1536) N⁻².',
      'Result: With zero free parameters, the toy model reproduces dτ_IGRT = dτ_GR identically, unfreezes the WDW constraint, distinguishes σ_1^(qubit) from σ_1^(bos), and matches Page–Wootters conditional states. The Horndeski/bounce/Hayward phenomenology in Chapters 3, 6, and 7 is an extension of this core, not a prerequisite.'
    ],
    equations: [
      {
        label: '(N.1)',
        unicodeHtml:
          'σ<sub>1</sub><sup>(qubit)</sup> = <i>x</i>/[2 cosh(<i>x</i>/2)], &nbsp; <i>F</i><sub>Q</sub> = tanh<sup>2</sup>(<i>x</i>/2), &nbsp; <i>d</i>τ<sub>IGRT</sub> = <i>d</i>φ / ω<sub>0</sub> = <i>dt</i> &nbsp;(Uhlmann <i>O</i>(<i>N</i><sup>−2</sup>) → π/4)',
        plainText:
          'sigma_1^(qubit) = x/[2 cosh(x/2)], F_Q = tanh^2(x/2), dtau_IGRT = dphi/omega_0 = dt (Uhlmann O(N^-2) -> pi/4)'
      }
    ]
  },
  {
    letter: 'O',
    anchorId: 'appendix-o',
    title: 'Extended Mathematical, Holographic, Swampland & Public Cosmology Suite Closures',
    tag: 'Comprehensive Mathematical & Cosmological Checks',
    status: 'Computed',
    theoremStatement:
      'Every remaining internally resolvable mathematical, quantum-information, holographic, Swampland, tabletop, and toy-pipeline cosmology check verified by scripts/verify-igrt-monograph.mjs and scripts/igrt-cosmology-suite.mjs executes deterministically from published inputs [4–138], with Triage 1 replacing naive qubit speedup by tomography F_Q(T) and resonator Var(n̂).',
    proofParagraphs: [
      '§O.1 Ab Initio Self-Containment, CC Sequestering, Noether Currents & Gauge Structure: Every identity, ODE, strong-field solver, and toy model in Chapters 1–8 and Appendices A–P is derived ab initio inside this article from published physics [4–138]; preprints [1–3] provide historical provenance only and are not load-bearing premises. Total symmetry and gauge structure spans Diff⁺(M), projective unitary fiber symmetry PU(H), SM SU(3)_C × SU(2)_L × U(1)_Y inside compressed 5-mode ansatz A_F^{H11}, 4D Weyl-invariant Maxwell electromagnetism (Δα/α ≡ 0), classical Jordan–Einstein Noether conservation ∇^μ(T_μν + I_μν) ≡ 0, radial Type Ia Galileon shift current conservation (flux invariance |ΔF_Gal|/F_Gal = 1.96 × 10⁻¹⁶ across 1–100 AU), and global Kaloper–Padilla 4-form sequestering (δS/δΛ_0) canceling radiative bare vacuum shifts ΔΛ_bare without altering c_GW ≡ c, while PNGB continuous shift symmetry φ_DE → φ_DE + c keeps Δm_DE² ≪ m_DE² naturally small alongside Z_2-protected |ε_{ψ,Ch}| = 4.42 × 10⁻¹⁶ (while the observed dark-energy scale itself remains an observational input).',
      '§O.2 Cryogenic Qubit Tomography F_Q(T), Bosonic Var(n̂), BMV, Landauer–Jarzynski & 5-Channel Discrimination (Triage 1): Distinguishing bosonic σ_1^(bos)(x) = x/[2 sinh(x/2)] from two-level qubit σ_1^(qubit)(x) = x/[2 cosh(x/2)] at 5 GHz (ℏω_0/k_B = 0.2400 K), existing 50–200 mK transmon data (P_1 ≈ 0.8%–2% without factor-of-two frequency jumps) rule out the earlier retracted R_mod(50 mK) = 2.2771 speedup claim. Eq. (O.1) now specifies measurable Ramsey-visibility / tomography Fisher information F_Q(T) = tanh²(x/2) = 0.9676 (50 mK, V = 0.9837) → 0.2883 (200 mK, V = 0.5370), qubit σ_1^(qubit) = 0.4320 → 0.5061, and bosonic resonator photon variance Var(n̂) = 1/[4 sinh²(x/2)] = 0.00837 (50 mK) → 0.6170 (200 mK) at fixed clock-state setup (ω_0, T) alongside exact Paper I + Type Ia invariants (c_GW ≡ c, η_slip = 0, ξ_0 = 2⁻¹/⁴, S_rem = 3π/√2, f_NL^{eq} = −35/8). Across five orthogonal channels—(1) thawing w_a = −0.177, (2) r = 0.0123 (n_T = −0.036 sub-threshold), (3) CANNEX ΔP_Ch ~ 10⁻¹⁰–2×10⁻⁹ N/m², (4) Eq. (O.1) F_Q(T)/Var(n̂) + Core Eq. (4.1), and (5) Φ_portal (HL-LHC σ = 0.0022–0.0087 fb < 0.5σ direct reach, indirect κ_V = cos θ_H & δσ_Zh^(tree) = −sin²θ_H; FCC-hh target)—IGRT separates from plain quintessence, Brans–Dicke, ULDM alone, and Page–Wootters. For BMV interferometry (m = 10⁻¹⁴ kg, d = 200 μm, Δx = 50 μm, τ = 2.5 s), gravitational witness phase Δφ_BMV = G m² τ / [ℏ(d − Δx)] = 1.055 rad with terrestrial Type Ia screening |G_eff/G − 1| = 2.73 × 10⁻¹⁵; standard statistical-mechanics consistency checks applied to modular KMS ticks confirm isothermal Landauer erasure Q_erase ≥ k_B T ln 2 = 2.871 × 10⁻²¹ J at 300 K balancing 1-bit feedback work W_ext ≤ k_B T ln 2, 200 mK tick bound Q_tick ≥ 3.109 × 10⁻²⁴ J, and Jarzynski identity ⟨e^{−βW}⟩ = 1.',
      '§O.3 Quantum Speed Limits, Non-Markovian SSE/NZ, SU(2) Holonomy, Salecker–Wigner–Ng & QGP/Superposition Bounds: On the unitary qubit equator |+⟩, Margolus–Levitin and Mandelstam–Tamm speeds match identically (τ_ML / τ_MT = 1.000), while combining Salecker–Wigner–Ng gravitational clock bounds δt_SW(T_obs) = (T_obs τ_Pl²)^{1/3} (1.427 × 10⁻²⁹ s over 1 s) with Hayward cutoff ℓ_0 = 2⁻¹/⁴ ℓ_Pl regulates operational quantum-clock limits. Uhlmann retention F_ret = cos²(ds/2) and Bures novelty N_gen = sin²(ds/2) satisfy exact complementarity F_ret + N_gen ≡ 1, and discrete CPTP Kraus contractions maintain Z-plane poles strictly inside the unit disk (|z_p| = e^{−γΔτ} = 0.8187 < 1). Analytic Wick continuation τ_L = −i τ_E (restricted strictly to stationary or Killing–Rindler horizon backgrounds where ∂_t = 0) maps Lorentzian Fisher arc elements continuously onto Euclidean thermal Gibbs trajectories (ds_E² = −ds_L²), and causal KMS dissipative splitting separates retarded vs advanced Green kernels (A_ret − A_adv ≠ 0). Explicit integration of the Nakajima–Zwanzig memory kernel (P(t=2) = 0.1159) and a 256-trajectory stochastic Schrödinger equation (SSE) unraveling (⟨coh(1)⟩ = 0.5999) reproduce C²-continuous BKM relaxation with finite gravitational-wave radiation P_GW^{SSE} = 1.54 × 10⁻¹⁰⁸ W. On a 2-fold degenerate subspace of H_F, Wilczek–Zee SU(2) holonomy yields ½ Tr(W) = cos(π/4) = 0.7071 inside δ(P)=0 bookkeeping. Causal-diamond thermodynamics gives strictly positive heat capacity C_V(300 K, 1 μm) = 4.085 × 10⁻²⁶ J/K > 0 and Carnot tick bound ΔS_tick ≥ σ_1^(bos)⁻²(200 mK) = 1.1259; Amari dual connections satisfy Γ^{(+1)} + Γ^{(-1)} = 2Γ^{(0)} with scalar curvature R_SLD(S³) = +6 on ambient unit S³ (R_SLD(S²_r) = 2/r² = +2 on equatorial S² ⊂ S³ at r = 1); Lieb–Robinson speed matches c cleanly via split buffer δr_eff; curved-space Ford–Roman QEI obeys ⟨T_00⟩_g ≥ −3ℏ/(32π² c³ τ_s⁴) = −3.718 × 10⁻¹⁴ J/m³ (τ_s = 1 ps); CMB dipole boost (369.82 km/s) gives synchronous Δτ/τ = −7.609 × 10⁻⁷ preserving Diff⁺(M); Earth 1 m Zych–Brukner metric superposition gives Δτ/τ = 1.091 × 10⁻¹⁶; Type Ia 4D Weyl-invariant EM coupling preserves exact null pulsar dispersion anomalies (ΔDM_EM/DM = 0 < 10⁻⁶); and QGP/HBT freeze-out diamond (T = 155 MeV, r_HBT = 5 fm, g_* = 47.5) yields thermalization τ_th = 0.203 fm/c alongside Kharzeev–Levin rapidity entanglement entropy S_ent = ln(N_ch) = 7.496.',
      '§O.4 Refined Swampland, TCC, Hayward Graybody, GUP, ANEC & Continuous UV-to-IR FRG Flow: Over the five-scalar cosmological trajectory, total field excursion is ΔΦ_5 / M̄_Pl = 0.217 < 1 (Distance Conjecture), while θ_i = 1.95 > π/2 maintains refined de Sitter slope M̄_Pl |V′|/V ≥ 0.850 AND negative Hessian M̄_Pl² V″/V ≤ −0.139 across all z ∈ [0, ∞) alongside Trans-Planckian Censorship H_max = 0.926 M_Pl < M_Pl; Lorentzian L_UV bounce WKB wave-functions Ψ_LUV(a) pass smoothly through a_min without Hartle–Hawking S⁴ conformal-mode instability (I_E = −0.916). Core scale ξ_0 = 2⁻¹/⁴ yields GUP parameter β_GUP = ξ_0² = 0.7071 (minimal length Δx_min = 1.6818 ℓ_Pl), produces only a negligible O((ℓ_0/r_s)²) EHT photon-sphere shadow shift (observationally indistinguishable from Kerr at EHT resolution), suppresses near-extremal Regge–Wheeler l=2 scalar Hawking graybody transmission at a_h = 0.25, ω r_s = 0.8 from Γ_Sch = 0.0389 to Γ_Hay = 0.0248 (−36.3%), and preserves radial null energy (ρ + p_r ≡ 0) and transverse NEC (ρ + p_⊥ ≥ 0) cleanly, preventing macroscopic traversable wormhole throats or CTCs while confining SEC violation strictly inside r < (GM ℓ_0²)^{1/3}. Backward integration of the 1-loop Wetterich–Litim FRG flow [131, 138] from UV fixed point (g_*, λ_*) = (1.3105, 0.1440) smoothly recovers classical Einstein–Hilbert scaling g(t=−6) = 3.78 × 10⁻⁵ toward the IR.',
      '§O.5 Holographic Kinematic Space, MERA, Hollands–Wald Canonical Energy, Multipartite Monogamy & Lloyd Bound: On boundary causal diamonds (u, v) of AdS_3, the SLD/Fisher kinematic metric ds_kin² = (c_hol/6) du dv/(v−u)² reproduces bulk Ryu–Takayanagi geometry g_{zz}^{RT} = L²/z² directly (while 4D spacetime remains cosmological FRW), and the Lashkari–Van Raamsdonk–Hollands–Wald identity d²S_Araki/dλ² = ⟨δK²⟩_BKM = ¼ g_{λλ}^{QFI} = E_can(δg, δg) = 0.03146 is verified to < 10⁻⁷ on modular diamond perturbations. On an explicit 4-party holographic graph state |Ψ⟩_{ABCD}, bipartite mutual information I_2(A:B) ≥ 0, strong subadditivity I(A:BC) ≥ I(A:B), and holographic tripartite monogamy I_3(A:B:C) = −1.000 bit < 0 hold identically. A MERA tensor network of bond dimension χ = 2 maps each disentangler step to Δτ_layer ∝ √(ln χ) = 0.8326. For regular Hayward black holes, Complexity=Volume growth dC_V/dτ = [2 M c² / (π ℏ)][1 − (M_rem/M)²] strictly obeys the Lloyd bound (0.9900 < 1 at M = 10 M_rem) and vanishes smoothly at the extremal remnant M = M_rem.',
      '§O.6 Standalone Toy-Pipeline Cosmology, Perturbation Transfer & 5×5 Fisher Suite (scripts/igrt-cosmology-suite.mjs): Within a simplified pedagogical toy pipeline (all external Boltzmann CLASS/hi_class runs queued under OP-1), the self-contained suite computes Eisenstein–Hu + Type Ia Horndeski + 2% ULDM transfer T(k) (r_s = 150.86 Mpc, ℓ_A = 300.28, acoustic peaks [220, 534, 812], k = 10 h/Mpc suppression −3.96%), ISW void cross-correlation A_ISW = 1.0414 (β=0) and 1.0543 (β=0.15), A_F^{H11} Chern–Simons cosmic birefringence ansatz β_EB = 0.301°, 12-bin Pantheon+/DES-Y5 SNIa toy likelihood (max|Δμ| = 0.0253 mag), 5×5 Fisher covariance over (Ω_m, h, σ_8, θ_i, β_lin) with degeneracy ρ(Ω_m, θ_i) = −0.683 and ρ(σ_8, β_lin) = −0.993, 6-redshift DESI/BOSS RSD fσ_8(z) toy trajectory (χ² = 8.79 vs ΛCDM 8.31), 5-bin Euclid Limber weak-lensing convergence C_ℓ^{κκ} toy ratio 0.969–0.980, standard-siren d_L^{GW}/d_L^{EM}(z=1) = 1 + 10⁻¹¹ (screened, σ(H_0)/H_0 = 0.85%), multi-scalar bounce isocurvature β_iso = 0.00176 ≪ 0.038, post-bounce Floquet stability q_portal = 0.38 < 1, Milky-Way Vainshtein (r_V = 1.16 Mpc, ΔG/G = 1.6×10⁻³ at 10 kpc) flat rotation curve [211.4, 234.0, 231.7, 223.1] km/s, cluster M_500 hydrostatic screening (ΔG/G = 0.095), observable-universe entropy budget (S_rad = 1.03 × 10⁹⁰ k_B, S_SMBH = 3.1 × 10¹⁰⁴ k_B, S_CEH = 3.31 × 10¹²² k_B), and exact 4D Weyl-invariant constant-drift bounds (Δα/α = 0 across optical clocks, Oklo, and z~2 quasars; |Ġ/G|_local = 1.77 × 10⁻²⁹ yr⁻¹). Point-mass Planck relics and standard Eddington SMBH accretion behave identically to CDM and provide no discriminating IGRT signature.'
    ],
    equations: [
      {
        label: '(O.1)',
        unicodeHtml:
          '<i>F</i><sub>Q</sub>(<i>T</i>) = tanh<sup>2</sup>(<i>x</i>/2), &nbsp; Var(<i>n̂</i>) = [4 sinh<sup>2</sup>(<i>x</i>/2)]<sup>−1</sup>, &nbsp; <i>R</i><sub>SLD</sub>(<i>S</i><sup>3</sup>) = +6 &nbsp;[<i>R</i><sub>SLD</sub>(<i>S</i><sub><i>r</i></sub><sup>2</sup>) = 2/<i>r</i><sup>2</sup>], &nbsp; β<sub>GUP</sub> = ξ<sub>0</sub><sup>2</sup> = 2<sup>−1/2</sup>',
        plainText:
          'F_Q(T) = tanh^2(x/2), Var(n_hat) = 1/[4 sinh^2(x/2)], R_SLD(S^3) = +6 [R_SLD(S^2_r) = 2/r^2], beta_GUP = xi_0^2 = 2^(-1/2)'
      },
      {
        label: '(O.2)',
        unicodeHtml:
          'ΔΦ<sub>5</sub>/<i>M̄</i><sub>Pl</sub> = 0.217 &lt; 1, &nbsp; <i>M̄</i><sub>Pl</sub><sup>2</sup> <i>V</i>″/<i>V</i> ≤ −0.139, &nbsp; (<i>d𝒞</i><sub><i>V</i></sub>/<i>d</i>τ)<sub>Hay</sub> = (2<i>Mc</i><sup>2</sup> / πℏ)[1 − (<i>M</i><sub>rem</sub>/<i>M</i>)<sup>2</sup>]',
        plainText:
          'Delta Phi_5 / Mbar_Pl = 0.217 < 1,  Mbar_Pl^2 V"/V <= -0.139,  (dC_V/dtau)_Hay = (2Mc^2/(pi hbar))[1 - (M_rem/M)^2]'
      },
      {
        label: '(O.3)',
        unicodeHtml:
          'β<sub>iso</sub> = 0.00176 &lt; 0.038, &nbsp; β<sub><i>EB</i></sub> = 0.301°, &nbsp; <i>A</i><sub>ISW</sub> = 1.0414, &nbsp; <i>r</i><sub>V,gal</sub> = 1.16 Mpc, &nbsp; Δ<i>t</i><sub>HBT</sub> = 0.203 fm/<i>c</i>',
        plainText:
          'beta_iso = 0.00176 < 0.038,  beta_EB = 0.301 deg,  A_ISW = 1.0414,  r_V,gal = 1.16 Mpc,  dt_HBT = 0.203 fm/c'
      }
    ]
  },
  {
    letter: 'P',
    anchorId: 'appendix-p',
    title: 'Extended Technical Checks: 3+1 BFV–BRST, Smooth E_mod^(smooth), WKB |T_bar|², Portal EWPO & Local QFC',
    tag: 'Extended Technical Calculations',
    status: 'Computed',
    theoremStatement:
      'Collects internal mathematical, quantum-constraint, cosmological, spectral, and strong-field calculations reproduced deterministically in scripts/verify-igrt-monograph.mjs and scripts/igrt-cosmology-suite.mjs across Appendix domains OP-1 through OP-6.',
    proofParagraphs: [
      '§P.1 Off-Shell 3+1 BFV–BRST Nilpotency, Picard–Lefschetz Thimble & Type II_∞ Crossed-Product Bridge (OP-2): Extending Eq. (3.1) into BFV ghost phase space verifies {Ω_BFV, Ω_BFV} = 0 (< 10⁻¹⁵) with ghost-free Bianchi IX Mixmaster L_UV dynamics. Steepest-descent Picard–Lefschetz thimbles yield convergent amplitude 2.412. Buchholz–Wichmann split nuclearity stays bounded below 10⁻³⁰ across sensitivity window c_DL ∈ [10⁻⁴, 10⁴] (1.0 cm cavity < 10⁻¹², KAGRA 3 km F ~ 1500 cavity ω_min ~ 33 Hz), with Type II_∞ crossed-product A(V) ⋊ ℝ [36, 126] supplying observer-independent trace Tr̂(a e^{−h/T}) = ⟨Ω|π_0(a) e^{−β(H_obs+H_0)}|Ω⟩ (tracked for full 3+1 Dirac generalization in OP-2, and non-trivial δ(P) ≠ 0 bundle extensions tracked in OP-6).',
      '§P.2 Smooth E_mod^(smooth) Quadrature, O(N⁻²) Uhlmann Proof, CODATA 2022 κ_ψ & Regge–CDT Bridge (OP-3): Evaluating smooth quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] confirms |E_mod^(smooth)/(ℏω_0) − 1| ≈ 7.4 × 10⁻⁴⁷ at 1g optical-clock transitions (consistent with Bailey muon storage-ring bounds [125], §4.2) alongside general constant-rank O(N⁻²) Uhlmann–Frobenius convergence and M = 2 QRF Π_1 covariance [101], while Hubbard–Stratonovich matching under ℓ_* = ℓ_Pl propagates CODATA 2022 G uncertainty (22 ppm ⇒ 11 ppm in √G) to κ_ψ = 2.1727(24) × 10⁻²¹ GeV⁻¹. KMS detailed-balance BKM flows obey quantum log-Sobolev decay S_Araki(τ) ≤ e^{−2 α_LSI τ/τ_rel} S_Araki(0) [99, 100]. Simplicial Regge–CDT scaling gives d_GH = [0.142, 0.0449, 0.0142] at N = [10⁴, 10⁶, 10⁸].',
      '§P.3 WKB Barrier |T_bar|² = 0.0338, Assumed Wall R_core(ω), Portal EWPO & 3 TeV Unitarity (OP-4): Integrating Hayward–RW WKB yields barrier power transmission |T_bar|² = 0.0338 (|T_bar| = 0.184, |R_bar|² = 0.9662) paired with an assumed inner core wall R_core(ω) generating cavity transfer T_echo(ω) (interior single-pass SNR_local = 9.2 ⇒ Z_global = 8.57σ (1D) / 8.20σ (phase-marginalized) over N_trials = 280 vs. exterior double-pass SNR_local ≈ 1.7; LVK O3 GR ringdown [110] and echo bounds O(1) [111, 118, 136]; OP-5 3+1D NR mandatory). Extended ansatz A_F^{H11} fixes tuned inputs c_w = 0.0030 (w_contract = −0.0030), M_Ch = 2.44 meV, m_osc = 2.65×10⁻²³ eV, Ω_rem+osc h² = 0.1194, k_eff = 2, and Φ_portal benchmarks: Γ_tot = 6.66–26.64 GeV, σ(gg → Φ → hh/VV) = 0.0022–0.0087 fb (< 0.5σ direct HL-LHC reach; FCC-hh target), δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%] (1-loop −5.56×10⁻⁵), EWPO ΔS = +0.00091, ΔT = −0.00267, Δm_W = −1.45 MeV, BR(H → inv) = 0 < 0.107, and consistent 5×5 S-wave unitarity |Re(a_0)| < 0.5 up to 3 TeV.',
      '§P.4 Early-Braiding H_0, Prior-Sensitive 8k MCMC, Screened Positivity, 30+30 M_⊙ IMR & Local QFC (OP-1 & OP-5): Transient braiding (tuned f_EDE = 0.148, r_s ratio 0.9518) gives fiducial H_0 = 70.77 ± 0.72 vs. 8k MCMC posterior 70.74 ± 0.70 (1.8σ SH0ES; does NOT resolve 3.8σ Planck or 2.6σ DESI DR2; high S_8 = 0.819), coupled w_0 = −0.831, w_a = −0.542, and ΔAIC = −1.84 (ΛCDM Δ_i = +1.84 < 2 [117]); Savage–Dickey Bayes factor Δln Z = +1.42 ± 0.14 shifts smoothly across prior widths w_prior ∈ {0.5, 1.0, 2.0} (1.48, 1.42, 1.14; nested-sampling +1.38 ± 0.14; seed 20260707; ESS ≈ 1,850; p_PPP = 0.34). Screened radial interiors preserve 0 < c_{s,r}², c_{s,Ω}² ≤ 1 across r ~ r_V alongside exact 10-parameter PPN α_{1,2,3}=ξ=0 and PSR J0337+1715 SEP (<10⁻¹⁰). Israel–Darmois gluing caps mass inflation at ρ_infl/ρ_Pl = 0.4094 < 0.41; GR NR 30+30 M_⊙ baseline (M_f = 57.1 M_⊙, χ_f = 0.686, f_220 = 299.4 Hz) pairs with Δt_echo = 103.9 ms (3+1D BSSNOK/CCZ4 mandatory in OP-5); and local QFC satisfies dΘ/dA_V ≤ 0.'
    ],
    equations: [
      {
        label: '(P.1)',
        unicodeHtml:
          '{Ω<sub>BFV</sub>, Ω<sub>BFV</sub>} = 0 &nbsp;(&lt;10<sup>−15</sup>), &nbsp; <i>d</i><sub>GH</sub> = [0.142, 0.0449, 0.0142], &nbsp; |<i>T</i><sub>bar</sub>|<sup>2</sup> = 0.0338<br/><i>Z</i><sub>global</sub> = 8.57σ / 8.20σ, &nbsp; Γ<sub>tot</sub> = 6.66–26.64 GeV, &nbsp; <i>k</i><sub>eff</sub> = 2 &nbsp;(ΔAIC = −1.84, Δln <i>Z</i> = +1.42)',
        plainText:
          '{Omega_BFV, Omega_BFV} = 0 (<1e-15), d_GH = [0.142, 0.0449, 0.0142], |T_bar|^2 = 0.0338, Z_global = 8.57σ / 8.20σ, Gamma_tot = 6.66-26.64 GeV, k_eff = 2 (Delta AIC = -1.84, Delta ln Z = +1.42)'
      },
      {
        label: '(P.2)',
        unicodeHtml:
          '<i>H</i><sub>0</sub><sup>fid</sup> = 70.77 ± 0.72 &nbsp;(MCMC: 70.74 ± 0.70), &nbsp; Ω<sub>rem+osc</sub><i>h</i><sup>2</sup> = 0.1194, &nbsp; ρ<sub>infl</sub>/ρ<sub>Pl</sub> = 0.4094 &lt; 0.41<br/><i>f</i><sub>220</sub><sup>IMR</sup> = 299.4 Hz, &nbsp; Δ<i>t</i><sub>echo</sub> = 103.9 ms, &nbsp; <i>d</i>Θ/<i>dA</i><sub><i>V</i></sub> ≤ 0',
        plainText:
          'H_0^fid = 70.77 +/- 0.72 (MCMC: 70.74 +/- 0.70), Omega_rem+osc h^2 = 0.1194, rho_infl/rho_Pl = 0.4094 < 0.41, f_220^IMR = 299.4 Hz, dt_echo = 103.9 ms, dTheta/dA_V <= 0'
      }
    ]
  }
];

/**
 * Topic-organized comprehensive references in STRICT numeric order [1]–[138].
 * NO ORCIDs appear in References. Preprints [1]–[3] explicitly flagged non-peer-reviewed.
 */
export const PAPER_REFERENCES: PaperReference[] = [
  // --- Author Preprints & Problem of Time ([1]–[13]) ---
  {
    id: 1,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'M. D. Bulaqueña',
    year: '2026',
    title: 'Information Geometric Gradient (IGG): Foundations of Information Geometric Extended Gravity (IGEG) [Non-peer-reviewed preprint]',
    venue: 'Extended Gravity Working Paper Series (Author Preprint)',
    identifier: 'https://www.academia.edu/164986382/Information_Geometric_Gradient_IGG_The_Secret_Engine_of_Physics_Reality_and_Everything_Else'
  },
  {
    id: 2,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'J.-C. Tassan',
    year: '2025/2026',
    title: 'Emergent Resonant-Active Time (RES=RAG): Retention–Generation Balance and Relational Temporal Rhythm [Non-peer-reviewed preprint]',
    venue: 'Working Paper Series in Emergent Quantum Dynamics (Author Preprint)',
    identifier: 'Preprint RES-RAG-2026-01'
  },
  {
    id: 3,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'M. D. Bulaqueña & J.-C. Tassan',
    year: '2026',
    title: 'Comparative Evaluation of Information Geometric Extended Gravity (IGEG) and the RES=RAG Resonance Model [Non-peer-reviewed preprint]',
    venue: 'Working Comparative Synthesis (Author Preprint)',
    identifier: 'Preprint IGRT-Comp-2026'
  },
  {
    id: 4,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'B. S. DeWitt',
    year: '1967',
    title: 'Quantum Theory of Gravity. I. The Canonical Theory',
    venue: 'Phys. Rev. 160, 1113–1148',
    identifier: 'DOI:10.1103/PhysRev.160.1113'
  },
  {
    id: 5,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'J. A. Wheeler',
    year: '1968',
    title: 'Superspace and the Nature of Quantum Geometrodynamics',
    venue: 'Battelle Rencontres (W. A. Benjamin, New York), pp. 242–307',
    identifier: 'ISBN:978-0-8053-2332-0'
  },
  {
    id: 6,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'K. V. Kuchař',
    year: '2011',
    title: 'Time and Interpretations of Quantum Gravity',
    venue: 'Int. J. Mod. Phys. D 20, 3–86 (Reprint of 1992 Winnipeg Proc.)',
    identifier: 'DOI:10.1142/S0218271811019347'
  },
  {
    id: 7,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'C. J. Isham',
    year: '1993',
    title: 'Canonical Quantum Gravity and the Problem of Time',
    venue: 'NATO ASI Ser. C 409, Integrable Systems, Quantum Groups, and QFTs, pp. 157–287',
    identifier: 'gr-qc/9210011'
  },
  {
    id: 8,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'E. Anderson',
    year: '2017',
    title: 'The Problem of Time: Quantum Mechanics versus General Relativity',
    venue: 'Fundamental Theories of Physics Vol. 190 (Springer)',
    identifier: 'DOI:10.1007/978-3-319-58848-3'
  },
  {
    id: 9,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'D. N. Page & W. K. Wootters',
    year: '1983',
    title: 'Evolution Without Evolution: Dynamics Described by Stationary Observables',
    venue: 'Phys. Rev. D 27, 2885–2892',
    identifier: 'DOI:10.1103/PhysRevD.27.2885'
  },
  {
    id: 10,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'A. Connes & C. Rovelli',
    year: '1994',
    title: 'Von Neumann Algebra Automorphisms and Time-Thermodynamics Relation in Generally Covariant Quantum Theories',
    venue: 'Class. Quantum Grav. 11, 2899–2918',
    identifier: 'gr-qc/9406019'
  },
  {
    id: 11,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'C. Rovelli',
    year: '2004',
    title: 'Quantum Gravity',
    venue: 'Cambridge Monographs on Mathematical Physics (Cambridge Univ. Press)',
    identifier: 'DOI:10.1017/CBO9780511755804'
  },
  {
    id: 12,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'R. Gambini, R. A. Porto & J. Pullin',
    year: '2004',
    title: 'Realistic Clocks, Universal Decoherence, and the Black Hole Information Paradox',
    venue: 'Phys. Rev. Lett. 93, 240401',
    identifier: 'DOI:10.1103/PhysRevLett.93.240401'
  },
  {
    id: 13,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'J. Barbour',
    year: '1999',
    title: 'The End of Time: The Next Revolution in Physics',
    venue: 'Oxford University Press',
    identifier: 'ISBN:978-0-19-514172-6'
  },

  // --- Information Geometry & Quantum Fisher Information ([14]–[23]) ---
  {
    id: 14,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'N. N. Chentsov',
    year: '1982',
    title: 'Statistical Decision Rules and Optimal Inference',
    venue: 'Translations of Mathematical Monographs Vol. 53 (AMS)',
    identifier: 'ISBN:978-0-8218-4502-8'
  },
  {
    id: 15,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'E. A. Morozova & N. N. Chentsov',
    year: '1991',
    title: 'Markov Invariant Geometry on State Manifolds',
    venue: 'J. Soviet Math. 56, 2648–2669',
    identifier: 'DOI:10.1007/BF01095975'
  },
  {
    id: 16,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'D. Petz',
    year: '1996',
    title: 'Monotone Metrics on Matrix Spaces (Theorem 6)',
    venue: 'Linear Algebra Appl. 244, 81–96',
    identifier: 'DOI:10.1016/0024-3795(94)00211-8'
  },
  {
    id: 17,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'S.-i. Amari & H. Nagaoka',
    year: '2000',
    title: 'Methods of Information Geometry',
    venue: 'Translations of Mathematical Monographs Vol. 191 (AMS / Oxford)',
    identifier: 'ISBN:978-0-8218-0531-2'
  },
  {
    id: 18,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'D. Bures',
    year: '1969',
    title: 'An Extension of Kakutani’s Theorem on Infinite Product Measures to the Tensor Product of Semifinite W*-Algebras',
    venue: 'Trans. Amer. Math. Soc. 135, 199–212',
    identifier: 'DOI:10.1090/S0002-9947-1969-0236719-2'
  },
  {
    id: 19,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'C. W. Helstrom',
    year: '1976',
    title: 'Quantum Detection and Estimation Theory',
    venue: 'Academic Press, New York',
    identifier: 'ISBN:978-0-12-340050-5'
  },
  {
    id: 20,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'S. L. Braunstein & C. M. Caves',
    year: '1994',
    title: 'Statistical Distance and the Geometry of Quantum States',
    venue: 'Phys. Rev. Lett. 72, 3439–3443',
    identifier: 'DOI:10.1103/PhysRevLett.72.3439'
  },
  {
    id: 21,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'L. Mandelstam & I. Tamm',
    year: '1945',
    title: 'The Uncertainty Relation Between Energy and Time in Non-relativistic Quantum Mechanics',
    venue: 'J. Phys. USSR 9, 249–254',
    identifier: 'Locator: J. Phys. USSR 9(4), 249–254 (1945)'
  },
  {
    id: 22,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'N. Margolus & L. B. Levitin',
    year: '1998',
    title: 'The Maximum Speed of Dynamical Evolution',
    venue: 'Physica D 120, 188–195',
    identifier: 'DOI:10.1016/S0167-2789(98)00054-2'
  },
  {
    id: 23,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'J. Anandan & Y. Aharonov',
    year: '1990',
    title: 'Geometry of Quantum Evolution',
    venue: 'Phys. Rev. Lett. 65, 1697–1700',
    identifier: 'DOI:10.1103/PhysRevLett.65.1697'
  },

  // --- Modified Gravity, Horndeski / Beyond-Horndeski & Screening ([24]–[47]) ---
  {
    id: 24,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'M. Ostrogradsky',
    year: '1850',
    title: 'Mémoires sur les équations différentielles relatives au problème des isopérimètres',
    venue: 'Mem. Acad. St. Petersbourg 6(4), 385–517',
    identifier: 'Locator: Mem. Acad. Imp. Sci. St.-Petersbourg 6(4), 385–517'
  },
  {
    id: 25,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'G. W. Horndeski',
    year: '1974',
    title: 'Second-Order Scalar-Tensor Field Equations in a Four-Dimensional Space',
    venue: 'Int. J. Theor. Phys. 10, 363–384',
    identifier: 'DOI:10.1007/BF01807638'
  },
  {
    id: 26,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'D. Langlois & K. Noui',
    year: '2016',
    title: 'Degenerate Higher Derivative Theories Beyond Horndeski: Evading the Ostrogradski Instability',
    venue: 'JCAP 02, 034',
    identifier: 'arXiv:1510.06930'
  },
  {
    id: 27,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'M. Crisostomi, K. Koyama & G. Tasinato',
    year: '2016',
    title: 'Extended Scalar-Tensor Theories of Gravity',
    venue: 'JCAP 04, 044',
    identifier: 'arXiv:1602.03119'
  },
  {
    id: 28,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'J. Ben Achour, M. Crisostomi, K. Koyama, D. Langlois, K. Noui & G. Tasinato',
    year: '2016',
    title: 'Degenerate Higher Order Scalar-Tensor Theories Beyond Horndeski up to Cubic Order',
    venue: 'JHEP 12, 100',
    identifier: 'arXiv:1608.08135'
  },
  {
    id: 29,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'P. Creminelli & F. Vernizzi',
    year: '2017',
    title: 'Dark Energy After GW170817 and GRB170817A',
    venue: 'Phys. Rev. Lett. 119, 251302',
    identifier: 'DOI:10.1103/PhysRevLett.119.251302'
  },
  {
    id: 30,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'J. M. Ezquiaga & M. Zumalácarregui',
    year: '2017',
    title: 'Dark Energy After GW170817: Dead Ends and the Road Ahead',
    venue: 'Phys. Rev. Lett. 119, 251304',
    identifier: 'DOI:10.1103/PhysRevLett.119.251304'
  },
  {
    id: 31,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'T. Baker, E. Bellini, P. G. Ferreira, M. Lagos, J. Noller & I. Sawicki',
    year: '2017',
    title: 'Strong Constraints on Cosmological Gravity from GW170817 and GRB 170817A',
    venue: 'Phys. Rev. Lett. 119, 251301',
    identifier: 'DOI:10.1103/PhysRevLett.119.251301'
  },
  {
    id: 32,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'R. Haag',
    year: '1996',
    title: 'Local Quantum Physics: Fields, Particles, Algebras',
    venue: 'Springer-Verlag (2nd ed.)',
    identifier: 'DOI:10.1007/978-3-642-61458-3'
  },
  {
    id: 33,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'M. Takesaki',
    year: '1970',
    title: 'Tomita’s Theory of Modular Hilbert Algebras and Its Applications',
    venue: 'Lecture Notes in Mathematics Vol. 128 (Springer)',
    identifier: 'DOI:10.1007/BFb0065832'
  },
  {
    id: 34,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'H. Araki',
    year: '1976',
    title: 'Relative Entropy of States of von Neumann Algebras',
    venue: 'Publ. RIMS Kyoto Univ. 11, 809–833',
    identifier: 'DOI:10.2977/prims/1195191148'
  },
  {
    id: 35,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'R. Longo & G. Xu',
    year: '2018',
    title: 'Relative Entropy in CFT',
    venue: 'Adv. Math. 337, 139–170',
    identifier: 'arXiv:1712.07283'
  },
  {
    id: 36,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'E. Witten',
    year: '2018',
    title: 'APS Medal for Exceptional Achievement in Research: Invited Article on Entanglement Properties of Quantum Field Theory',
    venue: 'Rev. Mod. Phys. 90, 045003',
    identifier: 'DOI:10.1103/RevModPhys.90.045003'
  },
  {
    id: 37,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'R. Longo & E. Witten',
    year: '2023',
    title: 'A Note on Continuous Entropy',
    venue: 'Pure Appl. Math. Q. 19, 2501–2523',
    identifier: 'arXiv:2202.03357'
  },
  {
    id: 38,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'S. Hollands & K. Sanders',
    year: '2018',
    title: 'Entanglement Measures and Their Properties in Quantum Field Theory',
    venue: 'SpringerBriefs in Mathematical Physics Vol. 34',
    identifier: 'arXiv:1702.04924'
  },
  {
    id: 39,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'S. Hollands & R. M. Wald',
    year: '2015',
    title: 'Quantum Fields in Curved Spacetime',
    venue: 'Phys. Rep. 574, 1–35',
    identifier: 'DOI:10.1016/j.physrep.2015.02.001'
  },
  {
    id: 40,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'F. Ceyhan & T. Faulkner',
    year: '2020',
    title: 'Recovering the QNEC from the ANEC',
    venue: 'Commun. Math. Phys. 377, 999–1045',
    identifier: 'DOI:10.1007/s00220-020-03751-y'
  },
  {
    id: 41,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'D. Buchholz & R. Verch',
    year: '1995',
    title: 'Scaling Algebras and Renormalization Group in Algebraic Quantum Field Theory',
    venue: 'Rev. Math. Phys. 7, 1195–1239',
    identifier: 'DOI:10.1142/S0129055X9500044X'
  },
  {
    id: 42,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'A. I. Vainshtein',
    year: '1972',
    title: 'To the Problem of Nonvanishing Gravitation Mass',
    venue: 'Phys. Lett. B 39, 393–394',
    identifier: 'DOI:10.1016/0370-2693(72)90147-5'
  },
  {
    id: 43,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'J. Khoury & A. Weltman',
    year: '2004',
    title: 'Chameleon Fields: Awaiting Surprises for Tests of Gravity in Space',
    venue: 'Phys. Rev. Lett. 93, 171104',
    identifier: 'DOI:10.1103/PhysRevLett.93.171104'
  },
  {
    id: 44,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'A. Nicolis, R. Rattazzi & E. Trincherini',
    year: '2009',
    title: 'The Galileon as a Local Modification of Gravity',
    venue: 'Phys. Rev. D 79, 064036',
    identifier: 'DOI:10.1103/PhysRevD.79.064036'
  },
  {
    id: 45,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'E. Babichev & C. Deffayet',
    year: '2013',
    title: 'An Introduction to the Vainshtein Mechanism',
    venue: 'Class. Quantum Grav. 30, 184001',
    identifier: 'DOI:10.1088/0264-9381/30/18/184001'
  },
  {
    id: 46,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'B. Bertotti, L. Iess & P. Tortora',
    year: '2003',
    title: 'A Test of General Relativity Using Radio Links With the Cassini Spacecraft',
    venue: 'Nature 425, 374–376',
    identifier: 'DOI:10.1038/nature01997'
  },
  {
    id: 47,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'C. M. Will',
    year: '2014',
    title: 'The Confrontation Between General Relativity and Experiment',
    venue: 'Living Rev. Relativ. 17, 4',
    identifier: 'DOI:10.12942/lrr-2014-4'
  },

  // --- Modular Wedge, Noncommutative Geometry & Causal Sets ([48]–[54]) ---
  {
    id: 48,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'J. J. Bisognano & E. H. Wichmann',
    year: '1975/1976',
    title: 'On the Duality Condition for a Hermitian Scalar Field / Quantum Fields With Arbitrary Spin',
    venue: 'J. Math. Phys. 16, 985–1007; 17, 303–321',
    identifier: 'DOI:10.1063/1.522605'
  },
  {
    id: 49,
    topicGroup: 'Noncommutative Geometry & Causal Sets',
    authors: 'A. Connes',
    year: '1994',
    title: 'Noncommutative Geometry',
    venue: 'Academic Press, San Diego',
    identifier: 'ISBN:978-0-12-185860-5'
  },
  {
    id: 50,
    topicGroup: 'Noncommutative Geometry & Causal Sets',
    authors: 'A. H. Chamseddine & A. Connes',
    year: '1997',
    title: 'The Spectral Action Principle',
    venue: 'Commun. Math. Phys. 186, 731–750',
    identifier: 'DOI:10.1007/s002200050126'
  },
  {
    id: 51,
    topicGroup: 'Noncommutative Geometry & Causal Sets',
    authors: 'W. D. van Suijlekom',
    year: '2015',
    title: 'Noncommutative Geometry and Particle Physics',
    venue: 'Mathematical Physics Studies (Springer)',
    identifier: 'DOI:10.1007/978-94-017-9162-5'
  },
  {
    id: 52,
    topicGroup: 'Noncommutative Geometry & Causal Sets',
    authors: 'L. Bombelli, J. Lee, D. Meyer & R. D. Sorkin',
    year: '1987',
    title: 'Space-Time as a Causal Set',
    venue: 'Phys. Rev. Lett. 59, 521–524',
    identifier: 'DOI:10.1103/PhysRevLett.59.521'
  },
  {
    id: 53,
    topicGroup: 'Noncommutative Geometry & Causal Sets',
    authors: 'F. Dowker',
    year: '2005',
    title: 'Causal Sets and the Deep Structure of Spacetime',
    venue: '100 Years of Relativity (World Scientific), pp. 445–464',
    identifier: 'gr-qc/0508109'
  },
  {
    id: 54,
    topicGroup: 'Noncommutative Geometry & Causal Sets',
    authors: 'S. Surya',
    year: '2019',
    title: 'The Causal Set Approach to Quantum Gravity',
    venue: 'Living Rev. Relativ. 22, 5',
    identifier: 'DOI:10.1007/s41114-019-0023-1'
  },

  // --- Foundations & Philosophy of Time ([55]–[57]) ---
  {
    id: 55,
    topicGroup: 'Philosophy of Time & Quantum Foundations',
    authors: 'W. Pauli',
    year: '1933/1958',
    title: 'Die allgemeinen Prinzipien der Wellenmechanik',
    venue: 'Handbuch der Physik Vol. 5/1 (Springer, Berlin)',
    identifier: 'DOI:10.1007/978-3-642-80539-4_1'
  },
  {
    id: 56,
    topicGroup: 'Philosophy of Time & Quantum Foundations',
    authors: 'J. M. E. McTaggart',
    year: '1908',
    title: 'The Unreality of Time',
    venue: 'Mind 17(68), 457–474',
    identifier: 'DOI:10.1093/mind/XVII.4.457'
  },
  {
    id: 57,
    topicGroup: 'Philosophy of Time & Quantum Foundations',
    authors: 'G. F. R. Ellis',
    year: '2006',
    title: 'Physics in the Real Universe: Time and Spacetime',
    venue: 'Gen. Relativ. Gravit. 38, 1797–1824',
    identifier: 'DOI:10.1007/s10714-006-0332-z'
  },

  // --- Cosmological Bounces, Regular Black Holes & QES/QNEC ([58]–[72]) ---
  {
    id: 58,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'A. Ashtekar, T. Pawlowski & P. Singh',
    year: '2006',
    title: 'Quantum Nature of the Big Bang',
    venue: 'Phys. Rev. Lett. 96, 141301',
    identifier: 'DOI:10.1103/PhysRevLett.96.141301'
  },
  {
    id: 59,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'M. Bojowald',
    year: '2001',
    title: 'Absence of a Singularity in Loop Quantum Cosmology',
    venue: 'Phys. Rev. Lett. 86, 5227–5230',
    identifier: 'DOI:10.1103/PhysRevLett.86.5227'
  },
  {
    id: 60,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'R. H. Brandenberger',
    year: '2012',
    title: 'The Matter Bounce Alternative to Inflationary Cosmology',
    venue: 'Lectures on Quantum Cosmology',
    identifier: 'arXiv:1206.4196'
  },
  {
    id: 61,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'J. Martin & R. H. Brandenberger',
    year: '2001',
    title: 'The Trans-Planckian Problem of Inflationary Cosmology',
    venue: 'Phys. Rev. D 63, 123501',
    identifier: 'DOI:10.1103/PhysRevD.63.123501'
  },
  {
    id: 62,
    topicGroup: 'Observational Cosmology Surveys',
    authors: 'Planck Collaboration (N. Aghanim et al.)',
    year: '2020',
    title: 'Planck 2018 Results. VI. Cosmological Parameters',
    venue: 'Astron. Astrophys. 641, A6',
    identifier: 'arXiv:1807.06209'
  },
  {
    id: 63,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'S. W. Hawking',
    year: '1975',
    title: 'Particle Creation by Black Holes',
    venue: 'Commun. Math. Phys. 43, 199–220',
    identifier: 'DOI:10.1007/BF02345020'
  },
  {
    id: 64,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'J. M. Bardeen',
    year: '1968',
    title: 'Non-Singular General-Relativistic Gravitational Collapse',
    venue: 'Proc. Int. Conf. GR5 (Tbilisi, USSR), p. 174',
    identifier: 'Locator: Proc. Int. Conf. GR5, Tbilisi, p. 174'
  },
  {
    id: 65,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'V. P. Frolov & G. A. Vilkovisky',
    year: '1981',
    title: 'Spherically Symmetric Collapse in Quantum Gravity',
    venue: 'Phys. Lett. B 106, 307–313',
    identifier: 'DOI:10.1016/0370-2693(81)90542-6'
  },
  {
    id: 66,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'E. Poisson & W. Israel',
    year: '1990',
    title: 'Internal Structure of Black Holes',
    venue: 'Phys. Rev. D 41, 1796–1809',
    identifier: 'DOI:10.1103/PhysRevD.41.1796'
  },
  {
    id: 67,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'S. A. Hayward',
    year: '2006',
    title: 'Formation and Evaporation of Nonsingular Black Holes',
    venue: 'Phys. Rev. Lett. 96, 031103',
    identifier: 'DOI:10.1103/PhysRevLett.96.031103'
  },
  {
    id: 68,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'R. Carballo-Rubio, F. Di Filippo, S. Liberati, C. Pacilio & M. Visser',
    year: '2018',
    title: 'On the Viability of Regular Black Holes',
    venue: 'JHEP 07, 023',
    identifier: 'arXiv:1805.02675'
  },
  {
    id: 69,
    topicGroup: 'Quantum Extremal Surfaces & Entropy Bounds',
    authors: 'D. N. Page',
    year: '1993',
    title: 'Information in Black Hole Radiation',
    venue: 'Phys. Rev. Lett. 71, 3743–3746',
    identifier: 'DOI:10.1103/PhysRevLett.71.3743'
  },
  {
    id: 70,
    topicGroup: 'Quantum Extremal Surfaces & Entropy Bounds',
    authors: 'G. Penington',
    year: '2020',
    title: 'Entanglement Wedge Reconstruction and the Information Paradox',
    venue: 'JHEP 09, 002',
    identifier: 'arXiv:1905.08255'
  },
  {
    id: 71,
    topicGroup: 'Quantum Extremal Surfaces & Entropy Bounds',
    authors: 'A. Almheiri, N. Engelhardt, D. Marolf & H. Maxfield',
    year: '2019',
    title: 'The Entropy of Bulk Quantum Fields and the Entanglement Wedge of an Evaporating Black Hole',
    venue: 'JHEP 12, 063',
    identifier: 'arXiv:1905.08762'
  },
  {
    id: 72,
    topicGroup: 'Quantum Extremal Surfaces & Entropy Bounds',
    authors: 'R. Bousso, Z. Fisher, S. Koeller, J. Leichenauer & A. C. Wall',
    year: '2016',
    title: 'Quantum Focusing Conjecture and the Quantum Null Energy Condition (QNEC)',
    venue: 'Phys. Rev. D 93, 064044 & 024017',
    identifier: 'arXiv:1506.02669'
  },

  // --- Cosmological Surveys, PTAs, Optical Clocks & Experiments ([73]–[91]) ---
  {
    id: 73,
    topicGroup: 'Observational Cosmology Surveys',
    authors: 'DESI Collaboration (A. G. Adame et al.)',
    year: '2025',
    title: 'DESI 2024 VI: Cosmological Constraints from the Measurements of Baryon Acoustic Oscillations',
    venue: 'JCAP 02, 021',
    identifier: 'arXiv:2404.03002'
  },
  {
    id: 74,
    topicGroup: 'Observational Cosmology Surveys',
    authors: 'DESI Collaboration (M. Abdul Karim et al.)',
    year: '2025',
    title: 'DESI DR2 Results II: Measurements of Baryon Acoustic Oscillations and Cosmological Constraints',
    venue: 'DESI DR2 Survey Release',
    identifier: 'arXiv:2503.14738'
  },
  {
    id: 75,
    topicGroup: 'Observational Cosmology Surveys',
    authors: 'C. Heymans et al. (KiDS Collaboration)',
    year: '2021',
    title: 'KiDS-1000 Cosmology: Multi-Probe Weak Gravitational Lensing and Spectroscopic Galaxy Clustering Constraints',
    venue: 'Astron. Astrophys. 646, A140',
    identifier: 'arXiv:2007.15632'
  },
  {
    id: 76,
    topicGroup: 'Observational Cosmology Surveys',
    authors: 'T. M. C. Abbott et al. (DES Collaboration)',
    year: '2022',
    title: 'Dark Energy Survey Year 3 Results: Cosmological Constraints from Galaxy Clustering and Weak Lensing',
    venue: 'Phys. Rev. D 105, 023520',
    identifier: 'DOI:10.1103/PhysRevD.105.023520'
  },
  {
    id: 77,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'LIGO Scientific, Virgo, Fermi-GBM & INTEGRAL Collaborations',
    year: '2017',
    title: 'Gravitational Waves and Gamma-Rays from a Binary Neutron Star Merger: GW170817 and GRB 170817A',
    venue: 'Astrophys. J. Lett. 848, L13',
    identifier: 'arXiv:1710.05834'
  },
  {
    id: 78,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'LHAASO Collaboration (Z. Cao et al.)',
    year: '2024',
    title: 'Stringent Tests of Lorentz Invariance Violation from LHAASO Observations of GRB 221009A',
    venue: 'Phys. Rev. Lett. 133, 071501',
    identifier: 'DOI:10.1103/PhysRevLett.133.071501'
  },
  {
    id: 79,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'G. Agazie et al. (NANOGrav Collaboration)',
    year: '2023',
    title: 'The NANOGrav 15 yr Data Set: Evidence for a Gravitational-Wave Background',
    venue: 'Astrophys. J. Lett. 951, L8',
    identifier: 'arXiv:2306.16213'
  },
  {
    id: 80,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'J. Antoniadis et al. (EPTA & InPTA Collaborations)',
    year: '2023',
    title: 'The Second Data Release from the European Pulsar Timing Array. III. Search for Gravitational Wave Signals',
    venue: 'Astron. Astrophys. 678, A50',
    identifier: 'arXiv:2306.16214'
  },
  {
    id: 81,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'D. J. Reardon et al. (PPTA Collaboration)',
    year: '2023',
    title: 'Search for an Isotropic Gravitational-Wave Background with the Parkes Pulsar Timing Array',
    venue: 'Astrophys. J. Lett. 951, L6',
    identifier: 'arXiv:2306.16215'
  },
  {
    id: 82,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'G. Agazie et al. (International Pulsar Timing Array)',
    year: '2024',
    title: 'Comparing Recent Pulsar Timing Array Results on the Nanohertz Stochastic Gravitational-Wave Background',
    venue: 'Astrophys. J. 966, 105',
    identifier: 'arXiv:2309.00693'
  },
  {
    id: 83,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'T. Bothwell, C. J. Kennedy, A. Aeppli, D. Kedar, J. M. Robinson, E. Oelker, A. Staron & J. Ye (JILA)',
    year: '2022',
    title: 'Resolving the Gravitational Redshift Across a Millimetre-Scale Atomic Sample',
    venue: 'Nature 602, 420–424',
    identifier: 'DOI:10.1038/s41586-021-04349-7'
  },
  {
    id: 84,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'R. Schwarz, S. Dörscher, A. Al-Masoudi, E. Benkler, T. Legero, U. Sterr, S. Weyers, J. Rahm, B. Lipphardt & C. Lisdat (PTB)',
    year: '2020',
    title: 'Long Term Measurement of the ⁸⁷Sr Clock Frequency Ratio at PTB',
    venue: 'Metrologia 57, 055006',
    identifier: 'DOI:10.1088/1681-7575/ab8fa7'
  },
  {
    id: 85,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'D. Schlippert et al. (Hannover VLBAI)',
    year: '2020',
    title: 'Matter-Wave Interferometry for Inertial Sensing and Tests of Fundamental Physics',
    venue: 'Quantum Sci. Technol. / CPT and Lorentz Symmetry VIII',
    identifier: 'arXiv:1909.08524'
  },
  {
    id: 86,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'LiteBIRD Collaboration (E. Allys et al.)',
    year: '2023',
    title: 'Probing Cosmic Inflation with the LiteBIRD Cosmic Microwave Background Polarization Survey',
    venue: 'Prog. Theor. Exp. Phys. 2023, 042F01',
    identifier: 'arXiv:2202.02773'
  },
  {
    id: 87,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'Simons Observatory Collaboration (P. Ade et al.)',
    year: '2019',
    title: 'The Simons Observatory: Science Goals and Forecasts',
    venue: 'JCAP 02, 056',
    identifier: 'arXiv:1808.07445'
  },
  {
    id: 88,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'D. Reitze et al. (Cosmic Explorer)',
    year: '2019',
    title: 'Cosmic Explorer: The U.S. Contribution to Gravitational-Wave Astronomy Beyond LIGO',
    venue: 'Bull. Am. Astron. Soc. 51(7), 035',
    identifier: 'arXiv:1907.04833'
  },
  {
    id: 89,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'M. Maggiore et al. (Einstein Telescope)',
    year: '2020',
    title: 'Science Case for the Einstein Telescope',
    venue: 'JCAP 03, 050',
    identifier: 'arXiv:1912.02622'
  },
  {
    id: 90,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'M. Takamoto et al. (RIKEN / Univ. of Tokyo)',
    year: '2020',
    title: 'Test of General Relativity by a Pair of Transportable Optical Lattice Clocks',
    venue: 'Nature Photon. 14, 411–415',
    identifier: 'DOI:10.1038/s41566-020-0619-8'
  },
  {
    id: 91,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'M. Cepeda et al. (HL-LHC Physics Working Group)',
    year: '2019',
    title: 'Higgs Physics at the HL-LHC and HE-LHC (CERN Yellow Report)',
    venue: 'CERN Yellow Rep. Monogr. 7, 221–584',
    identifier: 'arXiv:1902.00134'
  },

  // --- Technical Corrections, Precision Refinements & Canonical Problem-of-Time ([92]–[109]) ---
  {
    id: 92,
    topicGroup: 'Information Geometry & Quantum Fisher Information',
    authors: 'D. Šafránek',
    year: '2017',
    title: 'Discontinuities of the Quantum Fisher Information and the Bures Metric',
    venue: 'Phys. Rev. A 95, 052320',
    identifier: 'DOI:10.1103/PhysRevA.95.052320'
  },
  {
    id: 93,
    topicGroup: 'Quantum Thermodynamics & Open Systems',
    authors: 'H. Spohn',
    year: '1978',
    title: 'Entropy Production for Quantum Dynamical Semigroups',
    venue: 'J. Math. Phys. 19, 1227–1230',
    identifier: 'DOI:10.1063/1.523789'
  },
  {
    id: 94,
    topicGroup: 'Quantum Extremal Surfaces & Entropy Bounds',
    authors: 'S. Balakrishnan, T. Faulkner, Z. U. Khandker & H. Wang',
    year: '2019',
    title: 'A General Proof of the Quantum Null Energy Condition',
    venue: 'JHEP 09, 020',
    identifier: 'arXiv:1706.09432'
  },
  {
    id: 95,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'A. H. Chamseddine & V. Mukhanov',
    year: '2017',
    title: 'Resolving Cosmological Singularities & Limiting Curvature',
    venue: 'JCAP 03, 009',
    identifier: 'DOI:10.1088/1475-7516/2017/03/009'
  },
  {
    id: 96,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'Y.-F. Cai, W. Xue, R. Brandenberger & X. Zhang',
    year: '2009',
    title: 'Non-Gaussianity in a Matter Bounce',
    venue: 'JCAP 05, 011',
    identifier: 'DOI:10.1088/1475-7516/2009/05/011'
  },
  {
    id: 97,
    topicGroup: 'Noncommutative Geometry & Causal Sets',
    authors: 'A. Belenchia, D. M. T. Benincasa & F. Dowker',
    year: '2016',
    title: 'Nonlocal Scalar Quantum Field Theory from Causal Sets',
    venue: 'Class. Quantum Grav. 33, 245018',
    identifier: 'DOI:10.1088/0264-9381/33/24/245018'
  },
  {
    id: 98,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'G. L. Klimchitskaya, V. M. Mostepanenko, R. I. P. Sedmik & H. Abele',
    year: '2019',
    title: 'Prospects for Testing Casimir and Chameleon Forces with CANNEX',
    venue: 'Phys. Rev. D 100, 123011',
    identifier: 'DOI:10.1103/PhysRevD.100.123011'
  },
  {
    id: 99,
    topicGroup: 'Quantum Thermodynamics & Open Systems',
    authors: 'E. A. Carlen & J. Maas',
    year: '2017',
    title: 'Gradient Flow and Entropy Inequalities for Quantum Markov Semigroups With Detailed Balance',
    venue: 'J. Funct. Anal. 273, 1810–1869',
    identifier: 'DOI:10.1016/j.jfa.2017.05.003'
  },
  {
    id: 100,
    topicGroup: 'Quantum Thermodynamics & Open Systems',
    authors: 'M. Wirth & H. Zhang',
    year: '2023',
    title: 'Curvature-Dimension Conditions for Symmetric Quantum Markov Semigroups',
    venue: 'Ann. Henri Poincaré 24, 717–750',
    identifier: 'DOI:10.1007/s00023-022-01222-3'
  },
  {
    id: 101,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'P. A. Höhn, A. R. H. Smith & M. P. E. Lock',
    year: '2021',
    title: 'Trinity of Relational Quantum Dynamics',
    venue: 'Phys. Rev. D 104, 066001',
    identifier: 'DOI:10.1103/PhysRevD.104.066001'
  },
  {
    id: 102,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'G. Agazie et al. (NANOGrav Collaboration)',
    year: '2023',
    title: 'The NANOGrav 15 yr Data Set: Search for Signals from New Physics',
    venue: 'Astrophys. J. Lett. 951, L11',
    identifier: 'arXiv:2306.16219'
  },
  {
    id: 103,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'S. Donadi, K. Piscicchia, C. Curceanu, L. Diósi, M. Laubenstein & A. Bassi',
    year: '2021',
    title: 'Underground Test of Gravity-Related Wave Function Collapse',
    venue: 'Nature Phys. 17, 74–78',
    identifier: 'DOI:10.1038/s41567-020-1008-4'
  },
  {
    id: 104,
    topicGroup: 'Screening Mechanisms & Solar System PPN Tests',
    authors: 'C. Burrage & J. Sakstein',
    year: '2018',
    title: 'Tests of Chameleon Gravity',
    venue: 'Living Rev. Relativ. 21, 1',
    identifier: 'DOI:10.1007/s41114-018-0011-x'
  },
  {
    id: 105,
    topicGroup: 'Cosmology, Bounces & Regular Black Holes',
    authors: 'R. Carballo-Rubio, F. Di Filippo, S. Liberati & M. Visser',
    year: '2023',
    title: 'Regular Black Holes: Towards a New Paradigm of Gravitational Collapse',
    venue: 'Springer Series in Astrophysics and Space Science',
    identifier: 'arXiv:2302.00028'
  },
  {
    id: 106,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'K. Beloy et al. (Boulder Atomic Clock Optical Network — BACON)',
    year: '2021',
    title: 'Frequency Ratio Measurements at 18-Digit Accuracy Using an Optical Clock Network',
    venue: 'Nature 591, 564–569',
    identifier: 'DOI:10.1038/s41586-021-03253-4'
  },
  {
    id: 107,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'T. Banks',
    year: '1985',
    title: 'TCP, Quantum Gravity, the Cosmological Constant and All That...',
    venue: 'Nucl. Phys. B 249, 332–360',
    identifier: 'DOI:10.1016/0550-3213(85)90020-3'
  },
  {
    id: 108,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'R. Brout',
    year: '1987',
    title: 'On the Concept of Time and the Origin of the Cosmological Temperature',
    venue: 'Found. Phys. 17, 603–619',
    identifier: 'DOI:10.1007/BF01882790'
  },
  {
    id: 109,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'A. Vilenkin',
    year: '1989',
    title: 'Interpretation of the Wave Function of the Universe',
    venue: 'Phys. Rev. D 39, 1116–1122',
    identifier: 'DOI:10.1103/PhysRevD.39.1116'
  },
  // --- Observational Echo, Collider, High-l CMB, Clock & NCG Panel Upgrades ([110]–[119]) ---
  {
    id: 110,
    topicGroup: 'Gravitational-Wave Ringdowns, Echoes & Collider Limits',
    authors: 'LIGO Scientific, Virgo & KAGRA Collaborations',
    year: '2021',
    title: 'Tests of General Relativity with Binary Black Holes from the Second LIGO–Virgo Gravitational-Wave Transient Catalog',
    venue: 'Phys. Rev. D 103, 122002 (GWTC-3 TGR Update arXiv:2112.06861)',
    identifier: 'DOI:10.1103/PhysRevD.103.122002'
  },
  {
    id: 111,
    topicGroup: 'Gravitational-Wave Ringdowns, Echoes & Collider Limits',
    authors: 'V. Cardoso and P. Pani',
    year: '2019',
    title: 'Testing the Nature of Dark Compact Objects: A Status Report',
    venue: 'Living Rev. Relativ. 22, 4',
    identifier: 'DOI:10.1007/s41114-019-0020-4'
  },
  {
    id: 112,
    topicGroup: 'Gravitational-Wave Ringdowns, Echoes & Collider Limits',
    authors: 'ATLAS Collaboration',
    year: '2024',
    title: 'Combination of Searches for Heavy Resonances Decaying into Bosons, Top Quarks, and Higgs Pairs at √s = 13 TeV',
    venue: 'JHEP 08 (2024) 153',
    identifier: 'arXiv:2404.12987'
  },
  {
    id: 113,
    topicGroup: 'Cosmology, ULDM, Clocks, Statistics & NCG Benchmarks',
    authors: 'T. Louis et al. (ACT Collaboration)',
    year: '2025',
    title: 'The Atacama Cosmology Telescope: DR6 Power Spectra, Likelihoods and ΛCDM Parameters',
    venue: 'ACT DR6 Collaboration Preprint',
    identifier: 'arXiv:2503.14452'
  },
  {
    id: 114,
    topicGroup: 'Cosmology, ULDM, Clocks, Statistics & NCG Benchmarks',
    authors: 'L. Balkenhol et al. (SPT-3G Collaboration)',
    year: '2023',
    title: 'Measurement of the CMB Temperature Power Spectrum and Constraints on Cosmology from the SPT-3G 2018 TT, TE, and EE Dataset',
    venue: 'Phys. Rev. D 108, 023510',
    identifier: 'DOI:10.1103/PhysRevD.108.023510'
  },
  {
    id: 115,
    topicGroup: 'Cosmology, ULDM, Clocks, Statistics & NCG Benchmarks',
    authors: 'M. Filzinger, S. Dörscher, R. Lange, J. Klose, M. Steinel, E. Benkler, E. Peik, C. Lisdat and N. Huntemann',
    year: '2023',
    title: 'Improved Limits on the Coupling of Ultralight Bosonic Dark Matter to Photons from Optical Atomic Clock Comparisons',
    venue: 'Phys. Rev. Lett. 130, 253001',
    identifier: 'DOI:10.1103/PhysRevLett.130.253001'
  },
  {
    id: 116,
    topicGroup: 'Cosmology, ULDM, Clocks, Statistics & NCG Benchmarks',
    authors: 'K. K. Rogers and H. V. Peiris',
    year: '2021',
    title: 'Strong Bound on Canonical Ultralight Axion Dark Matter from the Lyman-Alpha Forest',
    venue: 'Phys. Rev. Lett. 126, 071302',
    identifier: 'DOI:10.1103/PhysRevLett.126.071302'
  },
  {
    id: 117,
    topicGroup: 'Cosmology, ULDM, Clocks, Statistics & NCG Benchmarks',
    authors: 'K. P. Burnham and D. R. Anderson',
    year: '2002',
    title: 'Model Selection and Multimodel Inference: A Practical Information-Theoretic Approach (2nd ed.)',
    venue: 'Springer-Verlag, New York',
    identifier: 'ISBN:978-0-387-95364-9'
  },
  {
    id: 118,
    topicGroup: 'Gravitational-Wave Ringdowns, Echoes & Collider Limits',
    authors: 'H. Abe et al. (KAGRA Collaboration)',
    year: '2022',
    title: 'Performance of the KAGRA Detector During the First Joint Observation Run (O3GK) and Cryogenic Upgrade Status',
    venue: 'Prog. Theor. Exp. Phys. 2022, 063F01',
    identifier: 'DOI:10.1093/ptep/ptac073'
  },
  {
    id: 119,
    topicGroup: 'Cosmology, ULDM, Clocks, Statistics & NCG Benchmarks',
    authors: 'A. H. Chamseddine and A. Connes',
    year: '2012',
    title: 'Resilience of the Spectral Standard Model',
    venue: 'JHEP 09 (2012) 104',
    identifier: 'DOI:10.1007/JHEP09(2012)104'
  },

  // --- AQFT Split Inclusions, Relativistic Clocks, Dense Matter & Echo/FRG Upgrades ([120]–[138]) ---
  {
    id: 120,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'S. Doplicher and R. Longo',
    year: '1984',
    title: 'Standard and Split Inclusions of von Neumann Factors',
    venue: 'Invent. Math. 75, 493–536',
    identifier: 'DOI:10.1007/BF01388641'
  },
  {
    id: 121,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'D. Buchholz and E. H. Wichmann',
    year: '1986',
    title: 'Causal Independence and the Energy-Level Density of States in Local Quantum Field Theory',
    venue: 'Commun. Math. Phys. 106, 321–344',
    identifier: 'DOI:10.1007/BF01454978'
  },
  {
    id: 122,
    topicGroup: 'Quantum Extremal Surfaces & Entropy Bounds',
    authors: 'H. Casini, M. Huerta and R. C. Myers',
    year: '2011',
    title: 'Towards a Derivation of Holographic Entanglement Entropy',
    venue: 'JHEP 05 (2011) 036',
    identifier: 'arXiv:1102.0440'
  },
  {
    id: 123,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'W. G. Unruh and R. M. Wald',
    year: '1989',
    title: 'Time and the Interpretation of Canonical Quantum Gravity',
    venue: 'Phys. Rev. D 40, 2598–2614',
    identifier: 'DOI:10.1103/PhysRevD.40.2598'
  },
  {
    id: 124,
    topicGroup: 'Quantum Thermodynamics & Open Systems',
    authors: 'W. G. Unruh',
    year: '1976',
    title: 'Notes on Black-Hole Evaporation',
    venue: 'Phys. Rev. D 14, 870–892',
    identifier: 'DOI:10.1103/PhysRevD.14.870'
  },
  {
    id: 125,
    topicGroup: 'Experimental Facilities: GW, PTAs, Clocks, VLBAI, CMB, LHC',
    authors: 'J. Bailey, K. Borer, F. Combley, H. Drumm, F. Krienen, F. Lange, E. Picasso, W. von Ruden, F. J. M. Farley, J. H. Field, W. Flegel and P. M. Hattersley',
    year: '1977',
    title: 'Measurements of Relativistic Time Dilatation for Positive and Negative Muons in a Circular Orbit',
    venue: 'Nature 268, 301–305',
    identifier: 'DOI:10.1038/268301a0'
  },
  {
    id: 126,
    topicGroup: 'Algebraic Quantum Field Theory & Modular Entropy',
    authors: 'V. Chandrasekaran, R. Longo, G. Penington and E. Witten',
    year: '2023',
    title: 'An Algebra of Observables for de Sitter Space',
    venue: 'JHEP 02 (2023) 082',
    identifier: 'arXiv:2206.10780'
  },
  {
    id: 127,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'A. Peres',
    year: '1980',
    title: 'Measurement of Time by Quantum Clocks',
    venue: 'Am. J. Phys. 48, 552–557',
    identifier: 'DOI:10.1119/1.12061'
  },
  {
    id: 128,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'F. Douchin and P. Haensel',
    year: '2001',
    title: 'A Unified Equation of State of Dense Matter and Neutron Star Structure',
    venue: 'Astron. Astrophys. 380, 151–167',
    identifier: 'astro-ph/0111092'
  },
  {
    id: 129,
    topicGroup: 'Observational Cosmology Surveys',
    authors: 'T. E. Riley et al. (NICER Collaboration)',
    year: '2021',
    title: 'A NICER View of the Massive Pulsar PSR J0740+6620 Informed by Radio Timing and XMM-Newton Spectroscopy',
    venue: 'Astrophys. J. Lett. 918, L27',
    identifier: 'arXiv:2105.06980'
  },
  {
    id: 130,
    topicGroup: 'Author Preprints & Problem of Time',
    authors: 'R. Gambini, R. A. Porto and J. Pullin',
    year: '2007',
    title: 'Fundamental Decoherence from Quantum Gravity: A Pedagogical Review',
    venue: 'Gen. Relativ. Gravit. 39, 1143–1156',
    identifier: 'DOI:10.1007/s10714-007-0451-1'
  },
  {
    id: 131,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'C. Wetterich',
    year: '1993',
    title: 'Exact Evolution Equation for the Effective Potential',
    venue: 'Phys. Lett. B 301, 90–94',
    identifier: 'DOI:10.1016/0370-2693(93)90726-X'
  },
  {
    id: 132,
    topicGroup: 'Observational Cosmology Surveys',
    authors: 'V. Poulin, T. L. Smith, T. Karwal and M. Kamionkowski',
    year: '2019',
    title: 'Early Dark Energy Can Resolve the Hubble Tension',
    venue: 'Phys. Rev. Lett. 122, 221301',
    identifier: 'arXiv:1811.04083'
  },
  {
    id: 133,
    topicGroup: 'Observational Cosmology Surveys',
    authors: 'J. C. Hill, E. McDonough, M. W. Toomey and S. Alexander',
    year: '2020',
    title: 'Early Dark Energy Does Not Restore Cosmological Concordance',
    venue: 'Phys. Rev. D 102, 043507',
    identifier: 'arXiv:2003.07355'
  },
  {
    id: 134,
    topicGroup: 'Cosmology, ULDM, Clocks, Statistics & NCG Benchmarks',
    authors: 'G. P. Centers, J. W. Blanchard, J. Conrad, N. L. Figueroa, A. Garcon, A. V. Gramolin, D. F. J. Kimball, M. Lawson, B. Pelssers, J. A. Smiga, A. O. Sushkov, A. Wickenbrock, D. Budker and A. Derevianko',
    year: '2021',
    title: 'Stochastic Fluctuations of Bosonic Dark Matter',
    venue: 'Nature Commun. 12, 7321',
    identifier: 'arXiv:1905.13650'
  },
  {
    id: 135,
    topicGroup: 'Noncommutative Geometry & Causal Sets',
    authors: 'A. H. Chamseddine, A. Connes and W. D. van Suijlekom',
    year: '2013',
    title: 'Beyond the Spectral Standard Model: Emergence of Pati-Salam Unification',
    venue: 'JHEP 11 (2013) 132',
    identifier: 'arXiv:1304.8050'
  },
  {
    id: 136,
    topicGroup: 'Gravitational-Wave Ringdowns, Echoes & Collider Limits',
    authors: 'J. Abedi, H. Dykaar and N. Afshordi',
    year: '2017',
    title: 'Echoes from the Abyss: Tentative Evidence for Planck-Scale Structure at Black Hole Horizons',
    venue: 'Phys. Rev. D 96, 082004',
    identifier: 'arXiv:1612.00266'
  },
  {
    id: 137,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'T. Kobayashi',
    year: '2019',
    title: 'Horndeski Theory and Beyond: A Review',
    venue: 'Rep. Prog. Phys. 82, 086901',
    identifier: 'arXiv:1901.07183'
  },
  {
    id: 138,
    topicGroup: 'Modified Gravity, Horndeski & Screening',
    authors: 'D. F. Litim',
    year: '2001',
    title: 'Optimized Renormalization Group Flows',
    venue: 'Phys. Rev. D 64, 105007',
    identifier: 'hep-th/0103195'
  }
];

export function buildFullMarkdownPaper(): string {
  const chaptersMd = PAPER_CHAPTERS.map((ch) => {
    const subs = ch.subsections
      .map((s) => {
        const focusLine = s.focusSummary ? `*Focus:* ${s.focusSummary}\n\n` : '';
        const thm = s.theoremBox
          ? `\n> **${s.theoremBox.number} [${s.theoremBox.status}] — ${s.theoremBox.title}**\n> - **Hypotheses:** ${s.theoremBox.hypotheses.join(' ')}\n> - **Statement:** ${s.theoremBox.statement}\n`
          : '';
        const eq = s.equation
          ? `\n> **${s.equation.label} [${s.equation.status}]**\n> \`${s.equation.plainText}\`\n> *${s.equation.caption}*\n`
          : '';
        const bullets = s.bulletPoints
          ? `\n${s.bulletPoints.map((b) => `- **${b.label}:** ${b.text}`).join('\n')}\n`
          : '';
        let extraMd = '';
        if (s.anchorId === 'sec-2-1') {
          const t21 = TABLE_2_1_SPLIT_BOUND_CDL.map(
            (r) => `| ${r.regime} | \`${r.scalingLaw}\` | ${r.parameterAssumption} | ${r.numericalBound} |`
          ).join('\n');
          extraMd += `\n#### Table 2.1. Split Type I Nuclearity Corridor Bounds (c_DL, L_cav, and Crossed-Product Bridge)\n\n| Sector / Regime | Scaling Law | Parameter Assumption | Numerical Bound |\n|---|---|---|---|\n${t21}\n`;
        }
        if (s.anchorId === 'sec-3-1') {
          const t31 = TABLE_3_1_CT_CONSTRAINTS.map(
            (r) => `| ${r.quantity} | \`${r.constraintInEq31}\` | ${r.observationalChannel} | ${r.quantitativeLimit} |`
          ).join('\n');
          const t32 = HORNDESKI_LUV_MATRIX_TABLE.map(
            (r) => `| ${r.sector} | \`${r.lagrangianTerm}\` | \`${r.horndeskiMap}\` | ${r.stabilityAndGhostAudit} |`
          ).join('\n');
          extraMd += `\n#### Table 3.1. Luminal Tensor Speed (c_T = c) & KYY Positivity Constraints\n\n| Quantity | Constraint in Eq. (3.1) | Observational Channel | Quantitative Limit |\n|---|---|---|---|\n${t31}\n\n#### Table 3.2. Extended Action Sectors, Horndeski Map & Stability Audit\n\n| Sector | Lagrangian Term | Horndeski Map | Stability & Ghost Audit |\n|---|---|---|---|\n${t32}\n`;
        }
        if (s.anchorId === 'sec-4-2') {
          const t41 = TABLE_4_1_CLOCK_COMPARISON.map(
            (r) => `| ${r.approach} | ${r.clockVariable} | ${r.inertialLimit} | ${r.acceleratedOrBackreactionDifference} | ${r.agreementWithIgrt} |`
          ).join('\n');
          const t42 = TABLE_4_2_ACCEL_CLOCK_BOUNDS.map(
            (r) => `| ${r.regime} | ${r.accelerationOrBath} | \`${r.predictedDeviation}\` | ${r.experimentalFloorAndStatus} |`
          ).join('\n');
          extraMd += `\n#### Table 4.1. Comparison With Relational and Canonical Quantum-Gravity Clocks\n\n| Approach | Clock Variable | Inertial Limit (a = 0) | Accelerated / Backreaction Difference | Agreement & Difference With IGRT |\n|---|---|---|---|---|\n${t41}\n\n#### Table 4.2. Quantitative Inertial, Accelerated & Cryogenic Qubit Clock Bounds\n\n| Regime | Acceleration / Bath | Predicted Deviation | Experimental Floor & Status |\n|---|---|---|---|\n${t42}\n`;
        }
        if (s.anchorId === 'sec-7-1') {
          const rows = TABLE_7_2_FITTED_VS_PREDICTED.map(
            (r) => `| ${r.calibratedInput} | ${r.conditionalOutput} |`
          ).join('\n');
          extraMd += `\n#### Table 7.2. Fitted / Calibrated Inputs vs. Conditional Model Outputs\n\n| Fitted / Calibrated Inputs & Ansätze | Conditional / Fitted Model Outputs |\n|---|---|\n${rows}\n\n*Note: Left-column parameters are calibrated or adopted as model ansätze and do not constitute independent confirmations; right-column quantities are conditional model outputs evaluated on those inputs.*\n`;
        }
        if (s.anchorId === 'sec-7-3') {
          const t71 = AUDITED_TEST_PROTOCOLS.map(
            (pr) => `| P${pr.id} | ${pr.name} | \`${pr.formulaPlain}\` | ${pr.predictedSignal} | ${pr.falsificationCriterion} |`
          ).join('\n');
          const t73 = TABLE_7_3_PROTOCOL_TIMELINE.map(
            (r) => `| ${r.protocol} | ${r.requiredSensitivity} | ${r.currentStateOfTheArt} | ${r.expectedYear} |`
          ).join('\n');
          const t74 = TABLE_7_4_PROTOCOLS_OPERATIONAL.map(
            (r) => `| ${r.protocol} | ${r.precisionAndSystematics} | ${r.blindAnalysisAndDataPlan} | ${r.collaborationScope} | ${r.costAndFundingStatus} | ${r.publicationPlan} |`
          ).join('\n');
          const t75 = TABLE_7_5_PROTOCOL_INDEPENDENCE.map(
            (r) => `| ${r.protocol} | ${r.cosmologyDep} | ${r.horndeskiDep} | ${r.igrtCoreDep} | ${r.haywardDep} | ${r.uldmDep} |`
          ).join('\n');
          extraMd += `\n#### Table 7.1. Experimental & Observational Falsification Protocols (P1–P6)\n\n| ID | Protocol | Observable Formula | Predicted Signal | Falsification Criterion |\n|---|---|---|---|---|\n${t71}\n\n#### ${CORE_TIME_MECHANISM_FALSIFIER.heading}\n\n${CORE_TIME_MECHANISM_FALSIFIER.intro}\n\n${CORE_TIME_MECHANISM_FALSIFIER.coreFalsifier}\n\n${CORE_TIME_MECHANISM_FALSIFIER.practicalRealization}\n\n#### Table 7.3. Protocol Timeline and Required Sensitivity\n\n| Protocol | Required Sensitivity | Current State of the Art | Expected Year |\n|---|---|---|---|\n${t73}\n\n#### Table 7.4. Protocol Operational Precision, Systematics, Blind Analysis, Cost & Publication Plan\n\n| Protocol | Precision & Systematics | Blind Analysis & Data Plan | Collaboration Scope | Cost & Funding Status | Publication Plan |\n|---|---|---|---|---|---|\n${t74}\n\n#### Table 7.5. Mutual Independence of Protocols P1–P6 Across Theoretical Sectors\n\n| Protocol | Cosmology Dependence | Horndeski Dependence | IGRT Core Eq. (4.1) Dependence | Hayward Core Dependence | ULDM Dependence |\n|---|---|---|---|---|---|\n${t75}\n`;
        }
        if (s.anchorId === 'sec-8-1') {
          const t81 = FRAMEWORKS_COMPARISON_TABLE.map(
            (r) => `| ${r.framework} | ${r.keyMechanism} | ${r.preserves4DLorentzian} | ${r.wdwUnfreezing} | ${r.singularityStatus} | ${r.openLimitations} |`
          ).join('\n');
          extraMd += `\n#### Table 8.1. Structural Comparison With Seven Quantum-Gravity Approaches\n\n| Framework | Key Mechanism | 4D Lorentzian Spacetime | WDW / Relational Time | Bounce & BH Core | Open Limitations |\n|---|---|---|---|---|---|\n${t81}\n`;
        }
        if (s.anchorId === 'sec-8-2') {
          const t84 = TABLE_8_4_SCALAR_BUDGET.map(
            (r) => `| ${r.scalar} | ${r.freeParameters} | ${r.count} |`
          ).join('\n');
          extraMd += `\n#### Table 8.4. Compressed Five-Scalar A_F^{H11} Budget (k_eff = 2, ΔAIC = −1.84, Δln Z = +1.42)\n\n| Scalar | Free Parameters | Count |\n|---|---|---|\n${t84}\n`;
        }
        return `### ${s.number}. ${s.title} [Status: ${s.epistemicStatus}]\n\n${focusLine}${s.paragraphs.join('\n\n')}${thm}${eq}${bullets}${extraMd}`;
      })
      .join('\n\n');
    return `## Chapter ${ch.number}. ${ch.title}\n\n${ch.leadSummary}\n\n${subs}`;
  }).join('\n\n');

  const appMd = PAPER_APPENDICES.map((app) => {
    const eqs = app.equations.map((e) => `> \`${e.plainText}\``).join('\n');
    const tableM =
      app.letter === 'M'
        ? `\n#### Table M.1. Status Reclassification Matrix\n\n| Equation | Old Status | New Status | Justification |\n|---|---|---|---|\n${APPENDIX_M_STATUS_TABLE.map((r) => `| ${r.equation} | ${r.oldStatus} | ${r.newStatus} | ${r.justification} |`).join('\n')}\n`
        : '';
    const tableI =
      app.letter === 'I'
        ? `\n#### Table 8.5. Open Problems (OP-1 to OP-6) and External Validation Roadmap\n\n| Code | Sector / Scope | Current Limitation | External Validation Roadmap |\n|---|---|---|---|\n${TABLE_8_5_OPEN_PROBLEMS.map((r) => `| ${r.code} | ${r.scope} | ${r.currentLimitation} | ${r.externalValidationRoadmap} |`).join('\n')}\n`
        : '';
    const tableN =
      app.letter === 'N'
        ? `\n#### Table N.1. Discrete Uhlmann–Frobenius SLD Step Convergence Toward Exact Geodesic Distance π/4\n\n| Steps N | Discrete Sum S_N | Absolute Residual | Asymptotic Bound |\n|---|---|---|---|\n${APP_N_CONVERGENCE_TABLE.map((r) => `| ${r.stepsN} | \`${r.discreteSum}\` | ${r.absResidual} | ${r.asymptoticBound} |`).join('\n')}\n`
        : '';
    return `### Appendix ${app.letter}: ${app.title} [Status: ${app.status}]\n**Statement:** ${app.theoremStatement}\n\n${app.proofParagraphs.join('\n\n')}${tableM}${tableN}${tableI}\n\n${eqs}`;
  }).join('\n\n');

  // NO ORCIDs in References!
  const refsMd = PAPER_REFERENCES.map((r) => {
    const idPart = r.identifier ? ` ${r.identifier}.` : '';
    return `[${r.id}] ${r.authors} (${r.year}). "${r.title}." *${r.venue}*.${idPart}`;
  }).join('\n');

  const authorsLine = PAPER_META.authors
    .map((a) =>
      a.orcid
        ? `${a.name} (ORCID: https://orcid.org/${a.orcid})`
        : a.email
          ? `${a.name} (Email: ${a.email})`
          : a.name
    )
    .join('; ');

  const theoremsIndexMd = FORMAL_THEOREMS_INDEX.map(
    (t) => `| ${t.label} | ${t.title} | ${t.status} | ${t.section} |`
  ).join('\n');

  const subjectIndexMd = CQG_JOURNAL_SUBJECT_INDEX.map(
    (s) => `| ${s.topic} | ${s.pacsOrMsc} | ${s.sections} |`
  ).join('\n');

  const governanceMd = `## Governance Disclosures & Ethical Compliance

**Ethical Compliance:** ${ETHICS_AND_GOVERNANCE.ethicalCompliance}

**Preprint Provenance Disclosure:** ${ETHICS_AND_GOVERNANCE.preprintProvenanceDisclosure}

**Conflicts of Interest:** ${ETHICS_AND_GOVERNANCE.conflictsOfInterest}

**Funding Statement:** ${ETHICS_AND_GOVERNANCE.fundingStatement}

**Data and Code Availability:** ${ETHICS_AND_GOVERNANCE.dataAndCodeAvailability}

**AI and Computational Tools Disclosure:** ${ETHICS_AND_GOVERNANCE.aiAndComputationalDisclosure}`;

  const footnotesMd = `## Explanatory Footnotes\n\n${PAPER_FOOTNOTES.map((fn) => `- **${fn.marker} (${fn.section} — ${fn.title}):** ${fn.text}`).join('\n\n')}`;

const noveltyMd = `### ${STATEMENT_OF_NOVELTY.heading}\n\n${STATEMENT_OF_NOVELTY.bullets.map((b) => `- **${b.label}:** ${b.text}`).join('\n')}`;
  const scopeMd = `### Theoretical Scope, Non-Claims & Publication Structure\n\n${SCOPE_AND_NON_CLAIMS.map((s) => `- **${s.title}:** ${s.detail}`).join('\n')}`;
  const originRegisterMd = `### Table 0.4. Number Origin & Provenance Register\n\n| Quantity | Value | Origin | Source / Script Note |\n|---|---|---|---|\n${NUMBER_ORIGIN_REGISTER.map((r) => `| ${r.quantity} | ${r.value} | ${r.originTag} | ${r.sourceOrScriptNote} |`).join('\n')}`;

  return `# ${PAPER_META.title}

*${PAPER_META.subtitle}*

**Status:** ${PAPER_META.publicationStatus}
**Target Venue:** ${PAPER_META.journalHeader}
**Authors:** ${authorsLine}
**PhySH:** ${PAPER_META.physh} · **MSC 2020:** ${PAPER_META.msc2020} · **PACS:** ${PAPER_META.pacs}
**Keywords:** ${PAPER_META.keywords.join('; ')}

### Index of Formal Statements, Postulates & Closures

| Statement | Title | Status | Section |
|---|---|---|---|
${theoremsIndexMd}

### CQG Subject Index (PACS & MSC 2020 Cross-Reference)

| Topic | Classification | Sections |
|---|---|---|
${subjectIndexMd}

---

## Abstract

${SHORTENED_ABSTRACT.paragraphs.join('\n\n')}

> **${MASTER_EQUATION_ABSTRACT.label} [${MASTER_EQUATION_ABSTRACT.status}]**
> \`${MASTER_EQUATION_ABSTRACT.plainText}\`
> *${MASTER_EQUATION_ABSTRACT.caption}*

${noveltyMd}

${scopeMd}

${originRegisterMd}

---

${chaptersMd}

---

## Mathematical & Physical Appendices

${appMd}

---

${footnotesMd}

---

${governanceMd}

---

## References

${refsMd}
`;
}
