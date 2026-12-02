/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Editorial & Theoretical Apparatus for the CQG Research Article:
 * - Plain-Language Summary & Shortened Abstract
 * - Theoretical Scope, Limitations & Publication Structure
 * - List of Symbols (collision-resolved) & Acronyms Glossary
 * - Relational Clock Comparison Table (Table 4.1)
 * - Complete 20-Item Dimensional-Analysis Closure Table & Equation Index
 * - Frameworks Comparison Table
 * - Table 8.3: Epistemic Claim, Status, Evidence & Evasion Ledger
 * - Governance Statements (CRediT, COI, AI/Computational Disclosure, Funding)
 * - Table H.1: Reproducible Numerical Register
 */

export type EpistemicStatus =
  | 'Axiom'
  | 'Calibration Postulate'
  | 'Derived'
  | 'Hand-derived'
  | 'Computed'
  | 'Fitted Model Output'
  | 'Cited'
  | 'Cited Theorem'
  | 'Consistency'
  | 'Ansatz'
  | 'Bookkeeping Device (trivial)'
  | 'Input';

export const PLAIN_LANGUAGE_SUMMARY =
  'In Einstein’s General Relativity, time is geometric proper duration along timelike worldlines, whereas in quantum mechanics time enters as an external evolution parameter. Canonical quantization eliminates coordinate time from the Wheeler–DeWitt constraint, producing the Problem of Time. This article formulates a local, semiclassical relational clock-calibration prescription (Information-Geometric Resonant Time, IGRT) addressing the rank-preserving frozen-formalism facet over a four-dimensional Lorentzian spacetime equipped with a trivial principal PU(H)-bundle (Dixmier–Douady class δ(P) = 0) and split Type I detector algebras. Along rank-preserving trajectories where the symmetric-logarithmic-derivative (SLD) Fisher–Rao metric is smooth, worldline proper time is calibrated as a postulate against statistical distinguishability arc length using a modular-energy scale E_mod and single-mode dispersion σ_1, while irreversible dissipation is governed strictly under KMS detailed balance by Bogoliubov–Kubo–Mori (BKM) relative-entropy gradient flow (Proposition 2.4). We explicitly distinguish bosonic modular standard deviation σ_1^(bos)(x) = x/[2 sinh(x/2)], two-level Gibbs dispersion σ_1^(qubit)(x) = x/[2 cosh(x/2)], and unitary precession Fisher information F_Q(T) = tanh²(x/2). For inertial clocks the prescription reproduces general-relativistic proper time under Calibration Postulate III; for accelerated clocks it predicts a smooth fractional deviation of order (k_B T_U / (ℏω_0))², far below |Δτ/τ| < 10⁻¹⁸ optical-clock floors and constrained empirically by Bailey muon storage-ring bounds. Existing 50–200 mK transmon data and ⁸⁷Sr/¹⁷¹Yb blackbody-radiation shifts rule out naive factor-of-two bare frequency rescaling, directing laboratory tests toward Ramsey/tomography F_Q(T) and bosonic resonator photon-number variance. Phenomenological extensions allocated to Companion Paper II—luminal Type Ia Horndeski gravity, a limiting-curvature bounce ansatz, assumed regular Hayward cores, and extended Krein–Connes spectral-trace weights—are quarantined from the core clock construction.';

export const SHORTENED_ABSTRACT = {
  paragraphs: [
    'The Problem of Time arises because the Wheeler–DeWitt constraint admits no external evolution parameter. We propose a local, semiclassical relational prescription addressing strictly the rank-preserving frozen-formalism facet in which proper time along a worldline is calibrated against the symmetric-logarithmic-derivative (SLD) Fisher–Rao arc length of a local clock state, using modular-energy scale E_mod and single-mode modular standard deviation σ₁. We formulate the construction on a trivial principal PU(H)-bundle (δ(P) = 0) over a Lorentzian spacetime with split Type I detector algebras, restrict it to open-dense rank-preserving trajectories where the SLD metric is smooth, establish the SLD-vs-BKM Petz correspondence (Proposition 2.4, with BKM gradient flow holding strictly under KMS detailed balance), and verify it on a two-level clock in flat minisuperspace. We separate interpretive calibration from formal results and explicitly distinguish bosonic σ₁^(bos)(x) = x/[2 sinh(x/2)] from two-level Gibbs σ₁^(qubit)(x) = x/[2 cosh(x/2)] and unitary precession Fisher information F_Q(T) = tanh²(x/2). For inertial clocks the prescription reproduces GR proper time under Calibration Postulate III; for accelerated clocks it predicts a fractional deviation of order (k_B T_U/ℏω₀)², remaining far below |Δτ/τ| < 10⁻¹⁸ optical-clock floors and constrained by Bailey storage-ring clock-hypothesis bounds. Existing 50–200 mK transmon frequency data and ⁸⁷Sr/¹⁷¹Yb BBR shifts exclude any factor-of-two bare frequency shift, refocusing laboratory tests on tomography F_Q(T) and resonator photon variance. Key open limitations—Fermi–Walker acceleration circularity (OP-3), Krein fermion-doubling and first-order caveats in extended spectral sector A_F^{H11} (OP-4), and external Boltzmann/NR runs—are stated explicitly, and phenomenological gravity/cosmology extensions are allocated to [Companion Paper II, in prep.] (see Statement of Novelty). We do not claim a resolution of the Problem of Time in full generality.'
  ]
};

export const STATEMENT_OF_NOVELTY = {
  heading: 'Statement of Novelty (Core Calibration vs. Companion Extensions)',
  bullets: [
    {
      label: '1. Explicit Calibration Postulate, Reconciled σ_1 States & Empirical Clock Bounds',
      text: 'Formalizes worldline–fiber synchronization Eq. (4.1) explicitly as Calibration Postulate III over split Type I algebras, yielding exact inertial GR agreement under Calibration Postulate III and a smooth accelerated shift |Δτ/τ| = ½(2π k_B T_U/(ℏω_0))²—far below |Δτ/τ| < 10⁻¹⁸ optical-clock floors and compatible with Bailey muon storage-ring bounds—while distinguishing bosonic σ_1^(bos)(x), two-level σ_1^(qubit)(x), and unitary F_Q(T) = tanh²(x/2) (retracting naive transmon frequency-scaling shifts excluded by 50–200 mK qubit and ⁸⁷Sr/¹⁷¹Yb BBR data).'
    },
    {
      label: '2. Clean SLD vs. BKM Monotone Separation (Proposition 2.4 & O(N⁻²) Convergence)',
      text: 'Elevates the Petz operator-monotone split into Proposition 2.4 on open-dense full-rank manifold S_reg: reversible clock arc length obeys f_SLD(t) = (1+t)/2 while KMS detailed-balance entropy flow obeys f_BKM(t) = (t−1)/ln t (g^SLD ≤ g^BKM ≤ g^RLD), paired with doubly unbounded H_Fisher (k ∈ ℤ), ε-regularized pure-state limit r → 1, and an O(N⁻²) Uhlmann–Frobenius convergence lemma.'
    },
    {
      label: '3. Rigorous Epistemic Quarantine, Full Provenance Ledger & Core-vs-Phenomenology Split',
      text: 'Quarantines the self-contained minimal clock core (Chs. 2, 4, 5 & App. A–D, L–N) from Companion Paper II phenomenology (Chs. 3, 6, 7 & App. E–K, O, P), reporting c_DL-parameterized split nuclearity f(c_DL) < 10⁻³⁰, complete number provenance (Input/Computed/Derived/Fitted/Cited), statistically weak ΔAIC = −1.84, corrected sub-percent Higgs-portal shifts, and mutually independent falsifiers P1–P6.'
    }
  ]
};

export const SCOPE_AND_NON_CLAIMS: { title: string; detail: string }[] = [
  {
    title: '1. Bundle Architecture, Split Independence & Global Hyperbolicity Scope',
    detail:
      'Macroscopic spacetime is a smooth 4D Lorentzian manifold (M, g_μν) of signature (−,+,+,+), globally hyperbolic on domains of outer communication and across physical 1+1D Hayward–Vaidya (max κ_− ℓ_0 = 0.9294 < 1 [fn. 1]), axisymmetric Kerr–Hayward (κ_− ℓ_0 ≤ 0.6639 < 1, ring core K(0, π/2) ≤ 48/ℓ_Pl⁴), charged RN–Hayward (κ_−^{RN} ℓ_0 = 0.2614 < 1), and dynamical Israel–Darmois mass-inflation saturated (ρ_infl/ρ_Pl = 0.4094 < 0.41) black-hole regions (§6.3, App. L & P). Quantum frames use trivial principal bundle P(M, PU(H)) (δ(P) = 0 ∈ H³(M, ℤ)) over split Type I detector factors N ⊂ A(O_ext) with parameterized Buchholz–Wichmann split bound f(c_DL) = c_DL · (ℓ_Pl/ε_det)² exp(−Δm δr_eff) < 10⁻³⁰ over sensitivity window c_DL ∈ [10⁻⁴, 10⁴] (and massless L_cav = 1.0 cm cavity leakage < 10⁻¹²; Table 2.1, Fig. 13, App. D & P).'
  },
  {
    title: '2. Epistemic Classification: Postulates, Cited Theorems, Derivations & Ansätze',
    detail:
      'External mathematical theorems (Morozova–Chentsov–Petz [15, 16], Šafránek [92], Araki–Klein [34], Spohn [93], Carlen–Maas [99, 100], Bisognano–Wichmann [48], Doplicher–Longo [120], Buchholz–Wichmann [121], Casini–Huerta–Myers [122] valid strictly for CFT vacuum perturbations, Unruh–Wald [123], Chandrasekaran–Longo–Penington–Witten [36, 126], Belenchia–Benincasa–Dowker [97]) are tagged Cited Theorem or Cited. Proposition 2.4 establishes the Petz SLD-vs-BKM correspondence on open-dense S_reg (proved in App. B). Worldline–fiber synchronization Eq. (4.1) and modular scale E_mod are stated explicitly as Calibration Postulate III (defining clock duration vs. statistical distinguishability rather than deriving a dynamical action); inertial equivalence dτ_IGRT = dτ_GR and accelerated shifts of order (k_B T_U / (ℏω_0))² are derived in §4.2 (Table 4.2, Fig. 14); Proposition 4.1 proves comoving split KMS dispersion invariance (§4.3, App. D); Proposition 3.2 combines CHM thermodynamics [122] with matching postulate ℓ_* = ℓ_Pl for κ_ψ; covariant Noether conservation ∇^μ(T_μν + I_μν) ≡ 0 is checked classically (App. A); and cosmological bounce L_UV, Hayward core f(r), and spectral multiplet A_F^{H11} are labeled Ansatz / Input (Table 0.4).'
  },
  {
    title: '3. Minimal Core vs. Companion Paper II Phenomenology Split (R5.1) & k_eff = 2 Audit (R5.2)',
    detail:
      'Under restructuring rule R5.1, the minimal relational time core (Chs. 2, 4, 5 & App. A–D, L, M, N) stands strictly independent of the extended cosmology and particle phenomenology allocated to Companion Paper II [in prep.] (quarantined in the condensed synthesis of Ch. 7 & detailed in App. E–K, O, P). All five scalar sectors—ψ ≥ 0, thawing PNGB φ_DE (1.94 × 10⁻³³ eV), ULDM holonomy φ_osc (2.65 × 10⁻²³ eV, f_DM ≤ 0.02 alongside Ω_rem h² = 0.1170, Ω_DM h² = 0.1194), Φ_portal (1.84 TeV), and φ_Ch (M_Ch = 2.44 meV)—are parameterized by A_F^{H11} [49–51, 119, 135] with |ε_{ψ,Ch}| = 4.42 × 10⁻¹⁶. Under audit R5.2, exactly k_eff = 2 continuous cosmological moduli (θ_i, β_EDE) vary in the 8,000-step 5D MCMC (ΔAIC = −1.84, Δln Z = +1.42 vs. ΛCDM — weak/inconclusive under Burnham–Anderson [117]), while 18+ fixed discrete ansatz settings are disclosed explicitly in Table 0.4, Table 7.2, and Table 8.4 and protocols P1–P6 remain mutually independent [fn. 2].'
  },
  {
    title: '4. Effective Field Theory Cutoffs, Constraint Checks & Reproducibility',
    detail:
      'Luminal Type Ia Horndeski gravity (c_T = c, G_{4,X} = 0, G_5 = 0; Table 3.1, Table 3.2, −3×10⁻¹⁵ ≤ c_GW/c − 1 ≤ +7×10⁻¹⁶ from GW170817) fixes braiding scale Λ_3 = (M̄_Pl·H_0²)^{1/3} = 1.758 × 10⁻¹³ eV, lifted under terrestrial Vainshtein screening Z_ψ ≈ 7.05 × 10¹⁴ to Λ_local = 4.67 μeV (c_2 = Λ_local⁻⁴ = 2.1 × 10⁵⁷ GeV⁻⁴ > 0) and paired with a 1-loop Wetterich–Litim FRG fixed point [131, 138] (g_* = 1.3105, λ_* = 0.1440, ±15–20% regulator-scheme band), Regge–CDT scaling d_GH = [0.142, 0.045, 0.0142] at N = [10⁴, 10⁶, 10⁸], truncated 3+1 BFV–BRST numerical Jacobiator {Ω_BFV, Ω_BFV} < 10⁻¹⁵, Picard–Lefschetz thimble weight 2.412, and a compressed 8,000-step 5D MCMC (posterior H_0 = 70.74 ± 0.70 km s⁻¹ Mpc⁻¹, R̂ − 1 = 0.0053, against early-braiding benchmark 70.77 ± 0.72; failing to fit Planck at 3.8σ and DESI DR2 at 2.6σ).'
  },
  {
    title: '5. Limitations, Program Abandonment & External Validation Roadmap (OP-1 to OP-6)',
    detail:
      'As itemized in §8.3, four foundational/phenomenological boundaries remain outside the present prescription: (1) rank-changing trajectories [92], (2) Lindblad decoherence, (3) non-perturbative inhomogeneous 3+1 Dirac ordering, and (4) universal many-clock backreaction and ab initio Unruh origin (OP-3), while non-trivial PU(H) bundle extensions (δ(P) ≠ 0 [fn. 3]) remain flagged in OP-6. Independent external CLASS/hi_class runs against Planck PR4, ACT DR6, SPT-3G, and unbinned DESI DR2 [113, 114, 132, 133], blinded LVK–KAGRA echo injections [110, 111, 118, 136], and 2026–2041 lab experiments P1–P6 plus circuit-QED tomography F_Q(T) define Open Problems OP-1 through OP-6 (Table 8.5, across Figures 1–17).'
  },
  {
    title: '6. What This Paper Does Not Claim (Explicit Boundary Statement)',
    detail:
      'We explicitly do NOT claim: (i) a global resolution of Kuchař–Isham multiple-choice or inhomogeneous 3+1 Wheeler–DeWitt quantization; (ii) an ab initio derivation of Calibration Postulate Eq. (4.1) or of Unruh temperature T_U without Fermi–Walker kinematics; (iii) that the compressed f_EDE = 0.148 cosmology resolves the Hubble tension (Planck 3.8σ and DESI DR2 2.6σ remain; ΔAIC = −1.84 is inconclusive); (iv) that Galileon-screened TOV neutron-star masses or 2:1 ULDM–PTA ratios test core time calibration Eq. (4.1); or (v) that an unscreened factor-of-two 5 GHz transmon frequency shift exists.'
  }
];

export interface SymbolEntry {
  symbol: string;
  name: string;
  units: string;
  collisionNote: string;
  firstDefined: string;
}

export const LIST_OF_SYMBOLS: SymbolEntry[] = [
  {
    symbol: 'M, g_μν',
    name: '4D Lorentzian base manifold and metric tensor, signature (−,+,+,+)',
    units: 'g_μν dimensionless (x^μ in m)',
    collisionNote: 'Greek indices μ, ν ∈ {0,1,2,3} denote base coordinates; Diff⁺(M) acts on M via bundle automorphisms',
    firstDefined: '§1.1, Postulate I'
  },
  {
    symbol: 'P(M, PU(H)), E_stat',
    name: 'Principal PU(H)-bundle (δ(P)=0) and associated bundle E_stat = P ×_{PU(H)} S(N) on split Type I factor N',
    units: 'Geometric bundles',
    collisionNote: 'Type III₁ local algebras lack trace; density matrices live on split-included Type I factor N',
    firstDefined: '§2.1, Postulate II'
  },
  {
    symbol: 'ρ(θ), σ_V',
    name: 'Normal state / density operator on N (θ-parameterized) & Hadamard vacuum reference on diamond A(V)',
    units: 'Dimensionless trace-1 operator',
    collisionNote: 'Disambiguated from cosmological mass/energy density ρ_m, ρ_max via subscripts',
    firstDefined: '§2.2, §3.2'
  },
  {
    symbol: 'g_ij^QFI, g̃_ij^BKM',
    name: 'SLD Quantum Fisher metric (f=(1+t)/2) and relaxation-weighted BKM metric g̃_ij^BKM = τ_rel g_ij^BKM',
    units: 'g_ij^QFI [1]; g̃_ij^BKM [s] (for θ dimensionless)',
    collisionNote: 'Latin i, j index fiber states; BKM identity uses τ_rel = Γ_KMS⁻¹ strictly under KMS detailed balance',
    firstDefined: '§2.2, §5.3'
  },
  {
    symbol: 'ψ(x) ≥ 0 vs. Ψ',
    name: 'ψ(x): coarse-grained Araki modulus; Ψ: canonical Wheeler–DeWitt bundle wavefunctional',
    units: 'ψ in √(J/m) SI (GeV natural); Ψ dimensionless',
    collisionNote: 'ψ ≥ 0 carries Horndeski Galileon & conformal coupling and is NOT shift-symmetric; ψ_vac = 0',
    firstDefined: '§1.1, §3.1, §3.2'
  },
  {
    symbol: 'φ_DE, φ_osc, φ_Ch',
    name: 'PNGB dark energy (m_DE ≈ 1.94×10^{−33} eV), input ULDM (2.65×10^{−23} eV), & Chameleon (2.4 meV)',
    units: 'eV (GeV natural; √(J/m) SI)',
    collisionNote: 'φ_DE slow-rolls by Klein–Gordon ODE; φ_osc carries f_DM ≤ 0.02 (monopole PTA); φ_Ch drives CANNEX P5',
    firstDefined: '§1.3, §3.1, §7.1–7.3'
  },
  {
    symbol: 'q_ab, N, N^a',
    name: 'ADM spatial 3-metric on Σ_t (a, b ∈ {1,2,3}), lapse N, and shift N^a derived from Eq. (3.1)',
    units: 'q_ab, N, N^a dimensionless',
    collisionNote: 'Latin a, b reserved for spatial slices; distinct from spacetime μ, ν and statistical i, j',
    firstDefined: '§1.1, §5.2'
  },
  {
    symbol: 'κ_ψ, γ, β',
    name: 'Planck-normalized Araki constant ℏc ℓ_Pl/(12π), Galileon γ (≈ 0.83), matter trace coupling β',
    units: 'κ_ψ in J·m² (GeV⁻¹); γ, β dimensionless',
    collisionNote: 'κ_ψ = 1.355 × 10^{−62} J·m² = 2.173 × 10^{−21} GeV⁻¹ (Proposition 3.2 CHM integral + Hubbard–Stratonovich saddle + matching postulate ℓ_* = ℓ_Pl)',
    firstDefined: '§3.1, §3.2, App. C'
  },
  {
    symbol: 'M_Pl vs. M̄_Pl',
    name: 'Unreduced Planck mass M_Pl = √(ℏc/G) vs. reduced Planck mass M̄_Pl = M_Pl / √(8π)',
    units: 'kg or GeV/c² (1.22089×10^{19} vs. 2.43532×10^{18} GeV/c²)',
    collisionNote: 'M_Pl sets ρ_Pl, τ_0, κ_ψ = 1/(12π M_Pl), M_rem, & β/M_Pl trace coupling; M̄_Pl sets M̄_Pl² R/2, Λ_3 = (M̄_Pl·H_0²)^{1/3}, Vainshtein dψ/dr, f_φ, & φ_0/M̄_Pl',
    firstDefined: '§1.2, §3.1, App. G'
  },
  {
    symbol: 'A_μ, F_μν, H_Fisher',
    name: 'pu(H)-valued connection, curvature ∂_μ A_ν − ∂_ν A_μ + i[A_μ, A_ν], & unbounded S¹ clock Hamiltonian',
    units: 'A_μ in m⁻¹; F_μν in m^{−2}; H_Fisher in J (or eV)',
    collisionNote: 'Connection A_μ (italic) and curvature F_μν are disambiguated from AQFT algebra 𝒜(V) and Uhlmann fidelity F(ρ_1, ρ_2). H_Fisher = −i E_mod σ_1 (∂_s − i A_Berry) on Sobolev H¹(S¹) has spectrum E_mod σ_1 (2πk/L − Φ_Berry/L), k ∈ ℤ.',
    firstDefined: '§2.1, §3.1, §5.1'
  },
  {
    symbol: 'Λ vs. Λ_3 vs. Λ_local',
    name: 'Λ: cosmological constant; Λ_3 = (M̄_Pl·H_0²)^{1/3} (1.758×10^{−13} eV); Λ_local = Z_ψ^{1/2} Λ_3 ≈ 4.67 μeV',
    units: 'Λ in m^{−2}; Λ_3, Λ_local in eV',
    collisionNote: 'Galileon braiding Λ_3 = (M̄_Pl · H_0²)^{1/3} = 1.758 × 10^{−13} eV; terrestrial screening Z_ψ ≈ 7.05 × 10^{14} lifts local cutoff to 4.67 μeV (4.2 cm)',
    firstDefined: '§3.1, §3.4'
  },
  {
    symbol: 'τ, τ_0, τ_step, τ_FR',
    name: 'τ: proper time; τ_0: Planck time; τ_step: 2ℏ/(E_mod σ_1) (≡ τ_0 at 2M_Pl c²); τ_FR: relational clock',
    units: 'Seconds (s)',
    collisionNote: 'Norm ‖RAG_k − RES_k‖_F = ½ ds_QFI is dimensionless; converges at O(N^{−2}) rate; τ_FR is gauge-invariant WKB clock',
    firstDefined: '§4.1, §5.1'
  },
  {
    symbol: 'K_ξ, σ_1(K_ξ), F_Q(T), E_mod',
    name: 'Modular generator −ln Δ_ρ; standard deviation σ_1^(bos) = x/[2 sinh(x/2)] vs. σ_1^(qubit) = x/[2 cosh(x/2)]; unitary qubit F_Q = tanh²(x/2); smooth E_mod',
    units: 'K_ξ, σ_1, F_Q dimensionless; E_mod in J or eV',
    collisionNote: 'Always call σ_1 the modular standard deviation (σ_1² is variance) at M = 1 mode; in pure r → 1 limit (ε-regularized), σ_1^(qubit) → 0 while F_Q → 1 and inertial calibration uses E_mod = ℏω_0.',
    firstDefined: '§2.3, §4.1, §4.2, §4.3, App. D'
  },
  {
    symbol: 'ρ_max, ρ_Pl, w(z)',
    name: 'Bounce UV saturation ρ_max ≈ 0.4094 ρ_Pl (9.095 × 10^{75} GeV⁴) & numerical Klein–Gordon EoS w(z)',
    units: 'kg m^{−3} or GeV⁴; w(z) dimensionless',
    collisionNote: 'Pure thawing KG integration (θ_i = 1.95) gives (w_0, w_a) = (−0.908, −0.177); coupled early-braiding yields (−0.831, −0.542); bounce K_bounce(w=0) ≈ 318/ℓ_Pl⁴ vs. static Hayward K_max = 48/ℓ_Pl⁴',
    firstDefined: '§6.1, §7.1'
  },
  {
    symbol: 'n_s, n_T, r, f_NL^{eq}',
    name: 'Matter-bounce primordial indices: spectral n_s ≈ 0.964, shared red n_T ≈ −0.036, r = 24c_s³ = 0.0123, canonical f_NL^{eq} = −4.38',
    units: 'Dimensionless CMB perturbation parameters',
    collisionNote: 'Ansatz trace parameter c_w = 0.0030 fixes w_contract = −0.0030 (tuned to n_s = 0.9637); n_T = −0.036 is below LiteBIRD sensitivity; canonical branch gives −35/8 whereas small-c_s DBI scales as O(1/c_s²)',
    firstDefined: '§6.2, §7.3 (P3)'
  },
  {
    symbol: 'r_V, r_{V,⊕}, ℓ_0, S_rem',
    name: 'Solar/Earth Vainshtein radii (370 ly / 5.33 ly), Hayward core scale ℓ_0 = 2^{−1/4} ℓ_Pl, QES entropy S_rem',
    units: 'r_V in ly; ℓ_0 in m; S_rem in nats',
    collisionNote: 'Under Hayward core ansatz, K_Hayward(0)=24/ℓ_0⁴ = K_max = 48/ℓ_Pl⁴ gives ξ_0 = 2^{−1/4} ⇒ M_rem = 1.092 M_Pl, S_rem = 3π/√2 ≈ 6.66 nats; QES island r_+ − O(ℏ/(Mc))',
    firstDefined: '§3.4, §6.3, §6.4'
  },
  {
    symbol: 'Γ_Araki, η_Araki, R_sph vs. R_0^(nuc)',
    name: 'Macroscopic DP-type decoherence rate, benchmark ratio κ_ψ/κ_0 = 4/3, SiO₂ sphere radius R_sph = 1.028 μm vs. DP nuclear scale R_0^(nuc)',
    units: 'Γ_Araki in s⁻¹; η_Araki dimensionless; R_sph, R_0^(nuc) in μm',
    collisionNote: 'Distinguishes physical SiO₂ sphere radius R_sph = 1.028 μm (10⁻¹⁴ kg, Δx = 180 nm, Γ_Araki = 1.18 s⁻¹) from Gran Sasso X-ray nuclear regularization parameter R_0^(nuc) > 0.54 μm [103]',
    firstDefined: '§1.3, §7.3 (P2)'
  },
  {
    symbol: 'c_DL, c_T, T_echo(ω), K_echo',
    name: 'Doplicher–Longo split nuclearity constant, tensor speed c_T = √(F_T/G_T), cavity transfer T_echo(ω), & WKB barrier amplitude',
    units: 'c_DL, K_echo dimensionless; c_T in m/s (c_T = c)',
    collisionNote: 'c_DL bounds f(c_DL) < 10⁻³⁰ (Table 2.1); c_T = c (GW170817, Table 3.1); photon-sphere transmission |T_bar|² = e^{−2S} = 0.0338 (|T_bar| = 0.184), reflection |R_bar|² = 0.9662, interior cavity wall R_core(ω) assumed (§4.5, §6.3)',
    firstDefined: '§2.1, §3.1, §4.5'
  },
  {
    symbol: 'K(0, π/2), δσ_Zh, Z_global, ΔAIC',
    name: 'Kerr–Hayward ring Kretschmann bound, tree/1-loop Zh shift, look-elsewhere echo Z_global, & MCMC model selection',
    units: 'K in m⁻⁴ / ℓ_Pl⁻⁴; δσ_Zh in %; Z_global, ΔAIC, Δln Z dimensionless',
    collisionNote: 'K(0, π/2) ≤ 48/ℓ_Pl⁴ (§6.3); δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%] & 1-loop −5.56×10⁻⁵; Z_global = 8.57σ (1D) / 8.20σ (phase-marginalized, N_trials = 280); ΔAIC = −1.84, Δln Z = +1.42 [117]',
    firstDefined: '§1.3, §6.3, §7.1, §8.2'
  }
];

export const ACRONYMS_GLOSSARY: { term: string; expansion: string; definition: string }[] = [
  { term: 'ADM', expansion: 'Arnowitt–Deser–Misner', definition: '3+1 Hamiltonian spacetime decomposition yielding spatial 3-metric q_ab, lapse N, and shift N^a.' },
  { term: 'AQFT', expansion: 'Algebraic Quantum Field Theory', definition: 'Haag–Kastler axiomatic assignment of Type III₁ von Neumann algebras A(V) to bounded causal diamonds.' },
  { term: 'BAO', expansion: 'Baryon Acoustic Oscillations', definition: 'Comoving acoustic scale (~147 Mpc) measured in galaxy clustering by DESI DR1/DR2.' },
  { term: 'BKL', expansion: 'Belinskii–Khalatnikov–Lifshitz', definition: 'Mixmaster chaotic anisotropic shear growth (ρ_σ ∝ a^{−6}) requiring pre-bounce ekpyrotic isotropization.' },
  { term: 'BKM', expansion: 'Bogoliubov–Kubo–Mori', definition: 'Monotone metric equal to the Hessian of relative entropy, governing KMS detailed-balance gradient flows.' },
  { term: 'BRST / BFV', expansion: 'Becchi–Rouet–Stora–Tyutin / Batalin–Fradkin–Vilkovisky', definition: 'Constraint cohomology checked numerically via truncated 3+1 Jacobiator {Ω_BFV, Ω_BFV} < 10⁻¹⁵.' },
  { term: 'CANNEX', expansion: 'Casimir And Non-Newtonian Force Experiment', definition: 'Parallel-plate vacuum force metrology targeting ~10^{−11}–10^{−12} N/m² pressure sensitivity (10 μm–1 cm).' },
  { term: 'CODATA', expansion: 'Committee on Data of the ISC', definition: 'Standard constants (2022): exact c, ℏ, k_B; empirical G = 6.67430(15) × 10^{−11} (22 ppm uncertainty).' },
  { term: 'CPTP', expansion: 'Completely Positive Trace-Preserving', definition: 'Physical quantum channels; non-detailed-balance CPTP maps satisfy Spohn inequality rather than BKM equality.' },
  { term: 'EWPO', expansion: 'Electroweak Precision Observables', definition: 'Peskin–Takeuchi oblique shifts ΔS, ΔT, Δm_W and BR(H → inv) constraining the 1.84 TeV singlet portal.' },
  { term: 'FLRW', expansion: 'Friedmann–Lemaître–Robertson–Walker', definition: 'Homogeneous, isotropic cosmological geometry parameterized by scale factor a(t).' },
  { term: 'GSL', expansion: 'Generalized Second Law', definition: 'Horizon thermodynamics d(S_BH + S_out)/dτ ≥ 0, conditional on QFC/QNEC outside trapping zones.' },
  { term: 'HL-LHC', expansion: 'High-Luminosity Large Hadron Collider', definition: 'CERN √s = 14 TeV upgrade (3000 fb⁻¹) probing κ_V = cos θ_H, δσ_Zh, and Φ_portal → hh/VV (0.0022–0.0087 fb direct, FCC-hh target).' },
  { term: 'IGEG / RES=RAG', expansion: 'Information-Geometric Extended Gravity / Resonant Active Generation', definition: 'Historical preprint labels by Bulaqueña [1] and Tassan [2] synthesized into IGRT [3]; strictly non-load-bearing here.' },
  { term: 'KMS', expansion: 'Kubo–Martin–Schwinger', definition: 'Equilibrium analyticity condition fixing modular generator K_ξ and detailed-balance inner products.' },
  { term: 'LQC / LQG', expansion: 'Loop Quantum Cosmology / Gravity', definition: 'Non-perturbative polymer/holonomy quantization motivating effective UV bounce density bounds.' },
  { term: 'PNGB', expansion: 'Pseudo-Nambu–Goldstone Boson', definition: 'Angular phase scalar φ_DE protected by approximate continuous shift symmetry φ_DE → φ_DE + c.' },
  { term: 'PPN', expansion: 'Parameterized Post-Newtonian', definition: 'Weak-field Solar System tests constraining |γ_PPN − 1| ≤ 2.3 × 10^{−5} (Cassini).' },
  { term: 'QES', expansion: 'Quantum Extremal Surface', definition: 'Extremal surface minimizing generalized entropy S_gen = Area/(4Gℏ) + S_bulk for Hayward remnant entanglement.' },
  { term: 'QFC / QNEC', expansion: 'Quantum Focusing Conjecture / Quantum Null Energy Condition', definition: 'Unproven semiclassical conjecture (QFC) and its proved flat/Killing limit (QNEC) constraining horizon expansion.' },
  { term: 'QFI / SLD', expansion: 'Quantum Fisher Information / Symmetric Logarithmic Derivative', definition: 'Bures–Helstrom monotone distinguishability metric g_ij^QFI = 4 g_ij^Bures on pure/mixed states.' },
  { term: 'ULDM', expansion: 'Ultralight Dark Matter', definition: 'Coherent scalar wave-like dark component (λ_dB ~ kpc); constrained below f_DM ≲ 0.02–0.03 near m ~ 10^{−23} eV.' },
  { term: 'WDW', expansion: 'Wheeler–DeWitt Equation', definition: 'Canonical Hamiltonian constraint Ĥ_total Ψ = 0 lacking explicit external coordinate time.' }
];

export const LIST_OF_TABLES: { number: string; title: string; location: string }[] = [
  { number: 'Table 0.1', title: 'List of Symbols and Collision Disambiguation Rules', location: 'Summary & Indices' },
  { number: 'Table 0.2a', title: 'Dimensional-Analysis Closure — Part I: Bundle, Clock & Quantum Information (Items 1–11)', location: 'Summary & Indices / App. G' },
  { number: 'Table 0.2b', title: 'Dimensional-Analysis Closure — Part II: Gravity, Bounce, Black Holes & Metrology (Items 12–20)', location: 'Summary & Indices / App. G' },
  { number: 'Table 0.3', title: 'Equation Index (0.1)–(8.1) and Appendices A–P with Epistemic Status', location: 'Summary & Indices' },
  { number: 'Table 0.4', title: 'Complete Number Provenance & Origin Register (Input / Ansatz / Computed / Derived / Fitted / Cited)', location: 'Summary & Indices' },
  { number: 'Table 1.1', title: 'Foundational Postulates of IGRT (Postulates I–VII)', location: '§1.4' },
  { number: 'Table 2.1', title: 'Parameterized Doplicher–Longo Split Bound f(c_DL), Cavity Cutoff L_cav & Type II_∞ Bridge', location: '§2.1' },
  { number: 'Table 3.1', title: 'Luminal Type Ia Horndeski Tensor Speed (c_T = c) & Observational Constraints', location: '§3.1' },
  { number: 'Table 3.2', title: 'Complete Horndeski Functions (G_2..G_5), Scalar Potentials, Fiber Gauge & L_UV Stability Matrix', location: '§3.1' },
  { number: 'Table 4.1', title: 'Comparison With Relational and Canonical Quantum-Gravity Clocks (incl. Unruh–Wald & Gambini–Porto–Pullin)', location: '§4.2' },
  { number: 'Table 4.2', title: 'Inertial/Accelerated Clock Bounds (Bailey Storage Ring, Optical BBR) & Qubit Tomography F_Q(T) / Resonator Variance', location: '§4.2' },
  { number: 'Table 7.1', title: 'Observable Falsification Protocols (P1–P6) & Parameter Thresholds (Companion Paper II Allocation)', location: '§7.3' },
  { number: 'Table 7.2', title: 'Fitted / Calibrated Inputs & Ansätze vs. Conditional / Fitted Model Outputs (k_eff = 2 Audit)', location: '§7.1' },
  { number: 'Table 7.3', title: 'Experimental Protocol Timeline, Noise Floors and Required Sensitivity (2026–2041)', location: '§7.3' },
  { number: 'Table 7.4', title: 'Protocols P1–P6 Precision, Systematic Errors, Blind Analysis, Data Sharing, Collaboration, Cost & Funding', location: '§7.3' },
  { number: 'Table 7.5', title: 'Empirical Independence Matrix of P1–P6 Across Cosmology, Horndeski, IGRT Core, Hayward & ULDM', location: '§7.3' },
  { number: 'Table 8.1', title: 'Comparison With String Theory & Seven Quantum-Gravity / Clock Approaches', location: '§8.1' },
  { number: 'Table 8.2', title: 'Summary of Core Formal Results, Postulates & Cited Theorems', location: '§8.1' },
  { number: 'Table 8.3', title: 'Epistemic Claim, Status, Quantitative Evidence & Falsification Ledger', location: '§8.1' },
  { number: 'Table 8.4', title: 'Five-Scalar k_eff = 2 Audit Table: Fixed/Tuned Ansätze vs. Varied Cosmological Moduli', location: '§8.2' },
  { number: 'Table 8.5', title: 'Open Problems & External Validation Roadmap (OP-1 through OP-6)', location: 'Appendix I' },
  { number: 'Table H.1', title: 'Reproducible Numerical & Parameter Register', location: 'Appendix H' },
  { number: 'Table M.1', title: 'Status Reclassification Audit of Table 0.3 Equations (Epistemic Ladder)', location: 'Appendix M' },
  { number: 'Table N.1', title: 'Numerical O(N⁻²) Uhlmann–Frobenius Discretization Convergence Lemma (N = 10 to 10⁴)', location: 'Appendix N' }
];

export interface ClockComparisonRow {
  approach: string;
  clockVariable: string;
  inertialLimit: string;
  acceleratedOrBackreactionDifference: string;
  agreementWithIgrt: string;
}

export const TABLE_4_1_CLOCK_COMPARISON: ClockComparisonRow[] = [
  {
    approach: 'Present Prescription (IGRT Eq. 4.1)',
    clockVariable: 'α_mod s_QFI calibrated from SLD metric on E_stat(N)',
    inertialLimit: 'dτ_IGRT = dτ_GR identically (a = 0, σ_1^(pure) = 1, E_mod = ℏω_0)',
    acceleratedOrBackreactionDifference: 'δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))²; bosonic σ_1^(bos) = x/[2 sinh(x/2)] vs. qubit σ_1^(qubit) = x/[2 cosh(x/2)], unitary F_Q = tanh²(x/2)',
    agreementWithIgrt: 'Baseline calibration postulate (§4.1–§4.2); verified on M = 1 qubit in flat FLRW (App. N)'
  },
  {
    approach: 'Page–Wootters [9]',
    clockVariable: 'Conditional state ⟨τ|_C |Ψ⟩ under clock projector |τ⟩_C',
    inertialLimit: 'Reproduces unitary Schrödinger evolution iℏ ∂_τ χ = Ĥ χ identically',
    acceleratedOrBackreactionDifference: 'No intrinsic Unruh scale E_mod or Fisher metric calibration postulate',
    agreementWithIgrt: 'Analytic conditional-state consistency check (by construction under ideal S¹ H_Fisher in flat FLRW, App. N); differs on accelerated shift & BKM dissipation'
  },
  {
    approach: 'Höhn–Smith–Lock QRF [101]',
    clockVariable: 'Relational covariant clock POVM + trivialization frame switches S_{A→B}',
    inertialLimit: 'Exact equivalence on projective rank-preserving clock subsectors',
    acceleratedOrBackreactionDifference: 'Handles arbitrary interacting/non-ideal clock switches beyond weak-coupling BO regime',
    agreementWithIgrt: 'Agrees on M = 2 partition independence & rank-preserving transformations; full multi-clock QRF dynamics remains OP-2/3'
  },
  {
    approach: 'Gambini–Porto–Pullin [130]',
    clockVariable: 'Realistic imperfect quantum clock with finite mass/resolution decoherence',
    inertialLimit: 'Introduces minimum intrinsic clock tick noise δt ~ τ_0^{2/3} t^{1/3} and pure-state phase diffusion',
    acceleratedOrBackreactionDifference: 'Governs intrinsic coherence loss Γ_GPP ∝ ΔE_clock² τ_0; distinct from rank-preserving SLD arc calibration',
    agreementWithIgrt: 'Provides fundamental Salecker–Wigner–Ng clock precision floor checked in App. O §O.3 alongside SLD/BKM bounds'
  },
  {
    approach: 'Connes–Rovelli Thermal Time [10]',
    clockVariable: 'Tomita–Takesaki modular flow σ_t^ω of global equilibrium state ω',
    inertialLimit: 'Recovers Tolman–Ehrenfest & Unruh boost flow along Killing trajectories',
    acceleratedOrBackreactionDifference: 'Applies to global KMS states; lacks local split SLD distinguishability arc length out of equilibrium',
    agreementWithIgrt: 'Shares Tomita–Takesaki modular generator K_ξ; IGRT adds split N dispersion σ_1(K_ξ) and separate SLD vs. BKM metrics'
  },
  {
    approach: 'Unruh–Wald (1989) [123]',
    clockVariable: 'Canonical Schrödinger clock variable with finite-probability back-reaction cutoff',
    inertialLimit: 'Proves bounded-below clocks exhibit nonzero amplitude for backward-in-time ticks',
    acceleratedOrBackreactionDifference: 'No exact unitary forward-only evolution unless clock Hamiltonian is doubly unbounded',
    agreementWithIgrt: 'IGRT accepts this theorem via doubly unbounded S¹ spectrum H_Fisher (k ∈ ℤ, Eq. 5.1) restricted to adiabatic k > 0 sectors (§4.2, §5.1)'
  },
  {
    approach: 'Kuchař / Isham / Anderson [6–8]',
    clockVariable: 'Classifies multiple-choice, global-time, and operator-ordering obstructions',
    inertialLimit: 'No single clock variable imposed externally',
    acceleratedOrBackreactionDifference: 'Shows global monotonic clocks generally fail on closed cosmologies & inhomogeneous constraints',
    agreementWithIgrt: 'IGRT addresses only the local frozen-formalism & worldline branch along semiclassical rank-preserving histories (§4.2, §8.3)'
  }
];

export interface UhlmannConvergenceRow {
  stepsN: string;
  discreteSum: string;
  absResidual: string;
  asymptoticBound: string;
}

export const APP_N_CONVERGENCE_TABLE: UhlmannConvergenceRow[] = [
  {
    stepsN: '10',
    discreteSum: '0.785196315',
    absResidual: '2.0185 × 10⁻⁴',
    asymptoticBound: '(π³/1536) · 10⁻² = 2.0186 × 10⁻⁴'
  },
  {
    stepsN: '10² (100)',
    discreteSum: '0.785396144',
    absResidual: '2.0186 × 10⁻⁶',
    asymptoticBound: '(π³/1536) · 10⁻⁴ = 2.0186 × 10⁻⁶'
  },
  {
    stepsN: '10³ (1,000)',
    discreteSum: '0.785398143',
    absResidual: '2.0186 × 10⁻⁸',
    asymptoticBound: '(π³/1536) · 10⁻⁶ = 2.0186 × 10⁻⁸'
  },
  {
    stepsN: '10⁴ (10,000)',
    discreteSum: '0.78539816320',
    absResidual: '2.0186 × 10⁻¹⁰',
    asymptoticBound: '(π³/1536) · 10⁻⁸ = 2.0186 × 10⁻¹⁰'
  }
];

export interface DimensionalClosureRow {
  quantity: string;
  expression: string;
  siUnits: string;
  naturalUnits: string;
  auditNote: string;
}

export const DIMENSIONAL_ANALYSIS_CLOSURE_A: DimensionalClosureRow[] = [
  {
    quantity: '1. Discrete Step Time τ_step',
    expression: 'τ_step = 2ℏ / (E_mod · σ_1)',
    siUnits: 's (since J·s / J = s)',
    naturalUnits: 'GeV⁻¹',
    auditNote: 'Eq. (0.1)/(4.1): reduces to τ_0 = ℏ/(M_Pl c²) = √(ℏG/c⁵) at Planck modular gap E_mod σ_1 = 2 M_Pl c².'
  },
  {
    quantity: '2. Araki Scale κ_ψ & Modulus ψ²',
    expression: 'κ_ψ = ℏc ℓ_Pl / (12π);  ψ² = κ_ψ (S_Araki / Vol_3)',
    siUnits: 'κ_ψ: J·m² (1.355×10^{−62}); ψ²: J/m',
    naturalUnits: 'κ_ψ: GeV⁻¹ (2.173×10^{−21}); ψ²: GeV²',
    auditNote: 'Eq. (3.2): [J·s · m/s · m] = J·m²; divided by [m³] yields J/m (GeV²). Uses CHM integral + Hubbard–Stratonovich saddle + matching postulate ℓ_* = ℓ_Pl.'
  },
  {
    quantity: '3. Clock Energy Scale E_mod',
    expression: 'E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²]',
    siUnits: 'J (Energy)',
    naturalUnits: 'GeV (or eV)',
    auditNote: 'Eqs. (4.1)–(4.2): [ℏω_0] = J, [k_B T_U] = J. Recovers E_mod = ℏω_0 at a = 0 and 2π k_B T_U = ℏa/c at Unruh horizons.'
  },
  {
    quantity: '4. Modular Standard Deviation σ_1(K_ξ) & QFI',
    expression: 'σ_1^(bos) = x / [2 sinh(x/2)];  σ_1^(qubit) = x / [2 cosh(x/2)];  F_Q = tanh²(x/2)',
    siUnits: 'Dimensionless [1] (standard deviation)',
    naturalUnits: 'Dimensionless [1]',
    auditNote: 'Eq. (4.3): σ_1 is the standard deviation √(⟨K_ξ²⟩−⟨K_ξ⟩²) (σ_1² is variance), M = 1; in pure r → 1 (ε-reg.), σ_1^(qubit) → 0 while F_Q → 1.'
  },
  {
    quantity: '5. S¹ Clock Hamiltonian H_Fisher',
    expression: 'H_Fisher = −i E_mod σ_1 (∂_{s_QFI} − i A_Berry)',
    siUnits: 'J (Energy)',
    naturalUnits: 'GeV',
    auditNote: 'Eq. (5.1): s_QFI and A_Berry are dimensionless; [E_mod σ_1 · ∂_s] = J on self-adjoint Sobolev domain H¹(S¹).'
  },
  {
    quantity: '6. Jacobi–Finsler Interval dS_ext²',
    expression: 'dS_ext² = g_μν dx^μ dx^ν + α_mod² c² g_ij^QFI dθ^i dθ^j',
    siUnits: 'm²',
    naturalUnits: 'GeV^{−2}',
    auditNote: 'Postulate III: [g_μν dx^μ dx^ν] = m²; [α_mod² c² ds_QFI²] = s² · (m/s)² · 1 = m² (proper Finsler/Riemann metric on rank-preserving leaves).'
  },
  {
    quantity: '7. Modular Calibration Coupling α_mod',
    expression: 'α_mod = ℏ / (E_mod · σ_1(K_ξ))',
    siUnits: 's (J·s / J)',
    naturalUnits: 'GeV⁻¹',
    auditNote: 'Eq. (4.1): Calibration Postulate III converting dimensionless SLD Fisher–Rao arc length into proper seconds.'
  },
  {
    quantity: '8. Synchronization Relation dτ',
    expression: 'dτ = α_mod ds_QFI = (1/c)√(−g_μν ẋ^μ ẋ^ν) dλ',
    siUnits: 's',
    naturalUnits: 'GeV⁻¹',
    auditNote: 'Eq. (4.1)–(4.2): equals GR proper time at a = 0 and shifts by −½(2π k_B T_U/(ℏω_0))² at finite proper acceleration (§4.2).'
  },
  {
    quantity: '9. Uhlmann–Frobenius Norm Step',
    expression: '‖RAG_k − RES_k‖_F = √[2(1 − F(ρ_k, ρ_{k+1}))] = ½ ds_QFI',
    siUnits: 'Dimensionless [1]',
    naturalUnits: 'Dimensionless [1]',
    auditNote: 'Eq. (4.1): purifications W_k obey Tr(W_k† W_k) = 1; Bures distance and ½ ds_QFI = ds_Bures match at O(N^{−2}).'
  },
  {
    quantity: '10. Detailed-Balance BKM Entropy Flow',
    expression: '(d/dτ) S_Araki = −g̃_ij^BKM θ̇^i θ̇^j,  g̃_ij^BKM = τ_rel g_ij^BKM',
    siUnits: 's⁻¹ ([τ_rel · g_ij^BKM · θ̇^2] = s · s^{−2} = s⁻¹)',
    naturalUnits: 'GeV (ℏ = 1)',
    auditNote: 'Eq. (5.2): S_Araki is in dimensionless nats; KMS relaxation mobility τ_rel = Γ_KMS⁻¹ supplies the [s] factor.'
  },
  {
    quantity: '11. General CPTP Spohn Inequality',
    expression: '(d/dτ) S_Araki(ρ(τ) ‖ ρ_eq) ≤ 0',
    siUnits: 's⁻¹',
    naturalUnits: 'GeV (ℏ = 1)',
    auditNote: '§5.3: valid for all non-detailed-balance CPTP semigroups; strict equality holds only under KMS detailed balance.'
  }
];

export const DIMENSIONAL_ANALYSIS_CLOSURE_B: DimensionalClosureRow[] = [
  {
    quantity: '12. L_UV Modified Friedmann Equation',
    expression: 'H² = (8πG / 3) ρ (1 − ρ / ρ_max)',
    siUnits: 's⁻² (since [G ρ] = (m³/kg·s²)(kg/m³) = s⁻²)',
    naturalUnits: 'GeV²',
    auditNote: 'Eq. (6.1): ratio ρ/ρ_max is dimensionless; turnaround H = 0 occurs smoothly at ρ = ρ_max (K_bounce(w=0) ≈ 318/ℓ_Pl⁴).'
  },
  {
    quantity: '13. Bounce Saturation Density ρ_max',
    expression: 'ρ_max = √3 / (32π² γ_BI³) ρ_Pl  (γ_BI = 0.2375)',
    siUnits: '2.110 × 10^{96} kg m^{−3} (ρ_Pl = c⁵/(ℏG²))',
    naturalUnits: '9.095 × 10^{75} GeV⁴ (ρ_Pl = M_Pl⁴)',
    auditNote: 'Eq. (6.1): prefactor 0.4094 reproduces LQC holonomy saturation [58]; static Hayward ansatz uses separate K_max = 48/ℓ_Pl⁴ (§6.3).'
  },
  {
    quantity: '14. General-w Bounce & Turnaround',
    expression: 'a(t)/a_min = [ 1 + (t/t_w)^2 ]^{1/(3(1+w))}\n(ä/a)|_{ρ=ρ_max} = 4πG ρ_max (1 + w)',
    siUnits: 'a/a_min [1] (t_w in s); ä/a [s⁻²]',
    naturalUnits: '[1]; GeV²',
    auditNote: 'Eq. (6.1): t_w = [√(6πG ρ_max)(1+w)]⁻¹ has units s; adiabatic decoupling P_{LZ} holds parametrically for ΔE ≫ ℏ|Ė|/ΔE.'
  },
  {
    quantity: '15. Solar Vainshtein Radius r_V',
    expression: 'r_V = (γ r_s c² / H_0²)^{1/3}',
    siUnits: 'm (369.8 ly at H_0 = 70, γ = 0.83)',
    naturalUnits: 'GeV⁻¹',
    auditNote: '§3.4: [(m · m²/s²) / s⁻²]^{1/3} = m. Deep inside r ≪ r_V, radial derivative dψ/dr ∝ (r/r_V)^{3/2}.'
  },
  {
    quantity: '16. Screening Z_ψ & Local Cutoff Λ_local',
    expression: 'Z_ψ = (r_{V,⊕}/r_⊕)^{3/2}\nΛ_3 = (M̄_Pl · H_0^2)^{1/3}\nΛ_local = Z_ψ^{1/2} Λ_3',
    siUnits: 'Z_ψ [1] (7.05×10^{14})\nΛ_3 = (M̄_Pl c² · (ℏ H_0)²)^{1/3} = 1.758×10^{−13} eV\nΛ_local = 4.67 μeV',
    naturalUnits: 'Z_ψ [1]; Λ_3, Λ_local [eV] (ℏ = c = 1)',
    auditNote: '§3.4: [M̄_Pl c² · (ℏ H_0)²]^{1/3} = [eV³]^{1/3} = eV (M̄_Pl c² = 2.435×10^{27} eV, ℏ H_0 = 1.492×10^{−33} eV).'
  },
  {
    quantity: '17. Chameleon Mass² & CANNEX Pressure',
    expression: 'm_eff^2(ρ) = V″(φ_Ch) + (β_Ch^2 / M_Pl^2) ρ\nΔP_Ch ~ 10^{−10}–2×10^{−9} N/m^2',
    siUnits: 'm_eff^2/(ℏc)² [m⁻²]; ΔP_Ch in N/m² = Pa',
    naturalUnits: 'eV² / GeV²; ΔP_Ch in eV⁴ (1 N/m² = 4.796×10⁻² eV⁴; M_Ch ≈ 2.4 meV)',
    auditNote: '§7.3 (P5): Chameleon ansatz φ_Ch (M_Ch = 2.4 meV, β_Ch ≥ 1) yields ΔP_Ch ~ 1–2 orders above CANNEX goal, subject to Burrage–Sakstein [104].'
  },
  {
    quantity: '18. Hayward Lapse, K(0), Echoes & QES',
    expression: 'f(r) = 1 − (r_s r^2) / (r^3 + r_s ℓ_0^2)\nK(0) = 24 / ℓ_0^4\nr_I = r_+ − O(ℏ/(Mc))',
    siUnits: 'f [1]; K(0) [m⁻⁴]; r_I [m]; Δt_echo [s]; M_rem = 2.38×10^{−8} kg; S_rem [nats]',
    naturalUnits: 'f [1]; K(0) [GeV⁴]; r_I, Δt_echo [GeV⁻¹]; S_rem ≈ 6.66 [nats]',
    auditNote: 'Eq. (6.3), (E.1): ℓ_Pl²/r_+ = (Gℏ/c³)/(2GM/c²) = ℏ/(2Mc) has units [m]; |T_bar|² = 0.0338 (|T_bar| = 0.184) + assumed wall R_core(ω).'
  },
  {
    quantity: '19. Nanosphere DP & Araki Rates (P2)',
    expression: 'Γ_Araki = (4/3) Γ_DP\n= (4 G m² / (3 ℏ R_sph)) · [(u²/2) − (3u³/16) + (u⁵/160)]\n(u = Δx / R_sph < 2)',
    siUnits: 's⁻¹ (1.18 s⁻¹ at R_sph = 1.028 μm, Δx = 180 nm)',
    naturalUnits: 'GeV (ℏ = 1)',
    auditNote: '§7.3 (P2): [(m³/kg·s²)·kg² / ((kg·m²/s)·m)] = s⁻¹ at benchmark η_Araki = 4/3; sphere radius R_sph is distinct from nuclear R_0^(nuc) [103].'
  },
  {
    quantity: '20. ULDM Mass/de Broglie & Planck τ_0',
    expression: 'm_osc = h f_clock / c²;  λ_dB = h/(m_osc v);  τ_0 = √(ℏG / c⁵)',
    siUnits: 'm_osc = 4.72×10^{−59} kg; λ_dB = 6.39×10^{19} m (2.07 kpc); τ_0 = ℏ/(M_Pl c²) = 5.39125×10^{−44} s',
    naturalUnits: 'm_osc = 2.65×10^{−23} eV; λ_dB [GeV⁻¹]; τ_0 = 1/M_Pl (natural units only)',
    auditNote: 'App. G: CODATA 2022 exact c, ℏ, k_B; measured G (22 ppm) propagates to 11 ppm uncertainty in ℓ_Pl, τ_0, M_Pl.'
  }
];

export const DIMENSIONAL_ANALYSIS_TABLE: DimensionalClosureRow[] = [
  ...DIMENSIONAL_ANALYSIS_CLOSURE_A,
  ...DIMENSIONAL_ANALYSIS_CLOSURE_B
];

export const EQUATION_INDEX: { label: string; title: string; section: string; status: EpistemicStatus }[] = [
  { label: '(0.1)', title: 'Worldline–Fiber Synchronization Postulate & Uhlmann–Frobenius Limit', section: 'Abstract / §4.1', status: 'Calibration Postulate' },
  { label: '(1.1)', title: 'ADM Wheeler–DeWitt Bundle Constraint (Derived from Eq. 3.1)', section: '§1.1', status: 'Derived' },
  { label: '(2.1)', title: 'SLD Quantum Fisher Metric Tensor g_ij^QFI (Petz Class)', section: '§2.2', status: 'Cited Theorem' },
  { label: '(2.2)', title: 'Rank-Preserving Fubini–Study Limit & S³ Regularization Scope', section: '§2.3', status: 'Cited Theorem' },
  { label: '(2.3)', title: 'Worked Example: Unitary S³ Qubit Line Element ds_QFI²', section: '§2.3', status: 'Derived' },
  { label: '(3.1)', title: 'Extended Five-Scalar + Fiber + L_UV Horndeski Type Ia Action (Luminal c_T = c)', section: '§3.1', status: 'Axiom' },
  { label: '(3.2)', title: 'Proposition 3.2: Jacobson–CHM Integral, Hubbard–Stratonovich Saddle & Matching Postulate ℓ_* = ℓ_Pl', section: '§3.2', status: 'Derived' },
  { label: '(3.3)', title: 'Extended Einstein Equations & Classical Covariant Noether Identity', section: '§3.3', status: 'Consistency' },
  { label: '(4.1)', title: 'Calibration Postulate Eq. (4.1): α_mod = ℏ/(E_mod σ_1) & General O(N⁻²) Uhlmann Limit', section: '§4.1', status: 'Calibration Postulate' },
  { label: '(4.2)', title: 'Inertial Equivalence dτ_IGRT = dτ_GR & Accelerated Fractional Clock Shift δτ/τ_GR', section: '§4.2', status: 'Derived' },
  { label: '(4.3)', title: 'Proposition 4.1: Split-Regulated Single-Mode KMS Dispersion σ_1(K_ξ)', section: '§4.3', status: 'Derived' },
  { label: '(4.4)', title: 'Krein Lorentzian Spectral Triple & Smeared Poset Dirac Limit', section: '§4.4', status: 'Cited' },
  { label: '(5.1)', title: 'Born–Oppenheimer Unfrozen Schrödinger Equation (Unbounded S¹ Spectrum)', section: '§5.1', status: 'Derived' },
  { label: '(5.2)', title: 'Detailed-Balance Araki–BKM Gradient-Flow Dissipation Identity', section: '§5.3', status: 'Cited Theorem' },
  { label: '(6.1)', title: 'L_UV Limiting-Curvature Bounce Ansatz & General-w Integration', section: '§6.1', status: 'Hand-derived' },
  { label: '(6.2)', title: 'Spectral-Trace Mukhanov–Sasaki Transfer (n_s = 0.964, c_s = 0.08, r = 0.0123, canonical f_NL = −4.38)', section: '§6.2', status: 'Ansatz' },
  { label: '(6.3)', title: 'Hayward Core Ansatz (ξ_0 = 2⁻¹/⁴), Barrier |T_bar|² = 0.0338 & Assumed Wall R_core(ω)', section: '§6.3–6.4', status: 'Ansatz' },
  { label: '(7.1)', title: 'Early-Braiding H_0, Coupled vs. Thawing (w_0, w_a), & Spectral ULDM Lock', section: '§7.1–7.2', status: 'Fitted Model Output' },
  { label: '(8.1)', title: 'Semiclassical EFT Saddle & Covariant Stress Conservation Check', section: '§8.4', status: 'Consistency' },
  { label: '(A.1)', title: 'Explicit Cubic-Galileon & Conformal Jordan–Einstein Bianchi Identity', section: 'Appendix A', status: 'Consistency' },
  { label: '(B.1)', title: 'Petz Thm 6 SLD Formula & Šafránek Rank-Change Discontinuity', section: 'Appendix B', status: 'Cited Theorem' },
  { label: '(C.1)', title: 'Jacobson–CHM Diamond 8π²/(15ℏc), Hubbard–Stratonovich Saddle & ℓ_* = ℓ_Pl', section: 'Appendix C', status: 'Derived' },
  { label: '(D.1)', title: 'Split-Included Type I Factor, Nuclearity & Smooth Quadrature E_mod', section: 'Appendix D', status: 'Derived' },
  { label: '(E.1)', title: 'Explicit L_UV Bounce, Hayward QES O(ℏ/(Mc)) Extremization & Local QFC', section: 'Appendix E', status: 'Hand-derived' },
  { label: '(F.1)', title: 'Dual-Clock Flicker/Drift, TT(BIPM)/DE440 & Monopole PTA σ_r Budget', section: 'Appendix F', status: 'Hand-derived' },
  { label: '(G.1)', title: 'CODATA 2022 Constants, Precision Rounding Register & H_0 Propagation', section: 'Appendix G', status: 'Cited' },
  { label: '(H.1)', title: 'Reproducible Numerical Register', section: 'Appendix H', status: 'Computed' },
  { label: '(K.1)', title: 'Compressed 5D MCMC, C_ℓ^{TT,TE,EE}, ΔAIC = −1.84 & Δln Z = +1.42', section: 'Appendix K', status: 'Fitted Model Output' },
  { label: '(L.1)', title: 'Wetterich FRG Fixed Point, CDT d_GH(N), Explicit D_F Entry Matrix & Kerr–Hayward Stability', section: 'Appendix L', status: 'Computed' },
  { label: '(N.1)', title: 'Two-Level Clock + Flat FLRW Minisuperspace & Non-Trivial Page–Wootters / QRF Check', section: 'Appendix N', status: 'Hand-derived' },
  { label: '(O.1)', title: 'Qubit Tomography F_Q(T) = tanh²(x/2), Bosonic Var(n̂), BMV Phase & Bounds', section: 'Appendix O (§O.1–O.3)', status: 'Derived' },
  { label: '(O.2)', title: 'Refined Swampland dS Hessian, AdS/CFT Kinematic Fisher & Lloyd CV Bound', section: 'Appendix O (§O.4–O.5)', status: 'Derived' },
  { label: '(O.3)', title: 'Standalone Toy Cosmology Transfer T(k), 5×5 Fisher & ISW Benchmark', section: 'Appendix O (§O.6)', status: 'Computed' },
  { label: '(P.1)', title: '3+1 BFV–BRST Jacobiator, Picard–Lefschetz Thimble & Regge–CDT O(N⁻¹/⁴)', section: 'Appendix P (§P.1–P.2)', status: 'Computed' },
  { label: '(P.2)', title: 'WKB Cavity Transfer T_echo(ω), Look-Elsewhere Z_global & Mass-Inflation Sat.', section: 'Appendix P (§P.3–P.4)', status: 'Computed' }
];

export interface FrameworkComparisonRow {
  framework: string;
  keyMechanism: string;
  preserves4DLorentzian: string;
  wdwUnfreezing: string;
  singularityStatus: string;
  openLimitations: string;
}

export const FRAMEWORKS_COMPARISON_TABLE: FrameworkComparisonRow[] = [
  {
    framework: 'IGRT Calibration Prescription (This Article)',
    keyMechanism: 'P(M, PU(H)) + E_stat(N) + Calibration Postulate Eq. (4.1) + Horndeski (Λ_3) + L_UV & A_F^{H11} ansätze',
    preserves4DLorentzian: 'Yes on outer, Kerr/RN–Hayward & mass-inflation-saturated domains (ρ_infl < 0.41 ρ_Pl)',
    wdwUnfreezing: 'Unbounded S¹ H_Fisher under BO separation (Eq. 5.1) + truncated numerical BFV check & Picard–Lefschetz thimble',
    singularityStatus: 'Effective L_UV bounce & Hayward core ansätze (ξ_0 = 2⁻¹/⁴, |T_bar| = 0.184 + assumed wall R_core(ω))',
    openLimitations: 'Rank-preserving restriction (no decoherence/evaporation); external CLASS + ACT/SPT/DESI runs, full 3+1 Dirac ordering, 3+1D NR echoes, and 2026–2041 P1–P6 measurements open (§8.3).'
  },
  {
    framework: 'Kuchař / Isham / Anderson [6–8]',
    keyMechanism: 'Catalogs Problem-of-Time obstructions (frozen formalism, multiple-choice, global time, operator ordering)',
    preserves4DLorentzian: 'Spacetime diffeomorphism covariance analyzed directly',
    wdwUnfreezing: 'Establishes no single internal clock exists globally across generic superspace',
    singularityStatus: 'Diagnostic framework rather than dynamical UV model',
    openLimitations: 'IGRT addresses only local rank-preserving semiclassical trajectories and does not resolve global clock ambiguity.'
  },
  {
    framework: 'Page–Wootters / QRF [9, 101]',
    keyMechanism: 'Conditional state ⟨τ|_C |Ψ⟩ + Quantum Reference Frame switching',
    preserves4DLorentzian: 'No intrinsic gravitational screening or QFT action',
    wdwUnfreezing: 'Exact relational unitarity & clock transitions (Höhn–Smith–Lock)',
    singularityStatus: 'Silent on bounce/BH singularities without gravity dynamics',
    openLimitations: 'IGRT reproduces PW conditional states in App. N while adding metric backreaction and accelerated shift −½(2π k_B T_U/(ℏω_0))².'
  },
  {
    framework: 'Connes–Rovelli Thermal Time [10]',
    keyMechanism: 'Tomita–Takesaki modular flow σ_t^ω of equilibrium state ω',
    preserves4DLorentzian: 'Covariance preserved; derives Unruh/Tolman flow',
    wdwUnfreezing: 'Equilibrium KMS state selects physical thermal clock',
    singularityStatus: 'No strong-field cosmological bounce or BH interior',
    openLimitations: 'Non-equilibrium states lack global KMS flow without split local regulation.'
  },
  {
    framework: 'Unruh–Wald (1989) No-Unitary-Clock Analysis',
    keyMechanism: 'Proves no bounded-below Hermitian clock yields exact monotonic evolution without retrograde ticks',
    preserves4DLorentzian: 'Canonical Hamiltonian constraint analysis on Lorentzian slices',
    wdwUnfreezing: 'Requires doubly unbounded clock spectrum (H_Fisher ∝ 2πk/L) or conditioned accuracy',
    singularityStatus: 'Diagonal/kinematic clock theorem rather than gravitational UV dynamics',
    openLimitations: 'IGRT accepts the Unruh–Wald theorem, adopts doubly unbounded H_Fisher (k ∈ ℤ) on H¹(S¹), and restricts k > 0 unitarity to adiabatic M = 1 branches (§4.2, §5.1).'
  },
  {
    framework: 'Loop Quantum Gravity (LQG) [58, 59]',
    keyMechanism: 'Spin networks, SU(2) Ashtekar–Barbero connections, polymer holonomies',
    preserves4DLorentzian: 'IR Lorentz covariance under active refinement',
    wdwUnfreezing: 'Master constraint / scalar-field deparametrization',
    singularityStatus: 'Polymer bounce density ρ_max ≈ 0.41 ρ_Pl in symmetric models',
    openLimitations: 'Off-shell inhomogeneous 3+1 Dirac anomaly freedom remains active research.'
  },
  {
    framework: 'Causal Set Theory [52–54]',
    keyMechanism: 'Locally finite posets (C, ≺) from Lorentz-invariant Poisson sprinkling',
    preserves4DLorentzian: 'Exact discrete Lorentz invariance',
    wdwUnfreezing: 'Sequential growth / retarded causal poset evolution',
    singularityStatus: 'Planck-scale discreteness cuts off continuum UV divergences',
    openLimitations: 'Non-local smeared d’Alembertians required; dynamical Einstein recovery ongoing.'
  },
  {
    framework: 'String Theory / M-Theory',
    keyMechanism: '1D strings / higher branes in 10D/11D compactifications',
    preserves4DLorentzian: 'Requires 6–7 compactified spatial dimensions',
    wdwUnfreezing: 'Worldsheet / AdS boundary time; bulk WDW non-unique',
    singularityStatus: 'Fuzzballs / string α′ corrections smooth specific BHs',
    openLimitations: 'Metastable landscape (~10^{500} vacua); moduli stabilization; Planck/string scale untested.'
  },
  {
    framework: 'Asymptotic Safety [EFT]',
    keyMechanism: 'Non-Gaussian UV fixed point in effective average action Γ_k',
    preserves4DLorentzian: '4D metric formalism preserved directly',
    wdwUnfreezing: 'Uses background FRG flow rather than canonical WDW',
    singularityStatus: 'RG-improved regular black holes & bounces',
    openLimitations: 'Lorentzian signature continuation from Euclidean FRG flows.'
  },
  {
    framework: 'Hořava–Lifshitz Gravity',
    keyMechanism: 'Anisotropic Lifshitz scaling z = 3 in ultraviolet',
    preserves4DLorentzian: 'Explicitly breaks local Lorentz invariance at UV scale',
    wdwUnfreezing: 'Preferred foliation time restores renormalizability',
    singularityStatus: 'Higher spatial curvature terms can bounce FLRW',
    openLimitations: 'Tight astrophysical/gamma-ray constraints on low-energy Lorentz violation.'
  }
];

export interface ClaimEvidenceRow {
  claim: string;
  status: EpistemicStatus;
  evidenceAndDerivation: string;
  evasionOrFreeParameter: string;
}

export const CLAIM_EVIDENCE_LEDGER: ClaimEvidenceRow[] = [
  {
    claim: 'PU(H) principal bundle & Diff⁺(M) base covariance',
    status: 'Bookkeeping Device (trivial)',
    evidenceAndDerivation: 'Trivial δ(P)=0 bundle; E_stat on Type I split N with proof-derived Buchholz–Wichmann bound f(c_DL) < 10⁻³⁰ over c_DL ∈ [10⁻⁴, 10⁴] (massless L_cav = 1.0 cm < 10⁻¹²; §2.1, App. D, App. P).',
    evasionOrFreeParameter: 'Split-independent on gapped and cavity-IR-regulated (ω_min ~ c/L_cav) massless sectors via O((ε_det/δr_eff)^p) tail.'
  },
  {
    claim: 'Calibration Postulate Eq. (4.1) & Inertial/Accelerated Clock Law (§4.1–§4.2)',
    status: 'Calibration Postulate',
    evidenceAndDerivation: 'Postulate III sets dτ = α_mod ds_QFI with α_mod = ℏ/(E_mod σ_1) and smooth quadrature E_mod^(smooth) = √[(ℏω_0)²+(2π k_B T_U)²]; §4.2 derives dτ_IGRT = dτ_GR (a = 0) and fractional shift δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))² (1g optical ~ −7.4×10⁻⁴⁷ ≪ 10⁻¹⁸; consistent with Bailey muon storage ring a ~ 10¹⁸ m/s², δτ/τ_GR ≈ −2.2×10⁻²⁸), plus bosonic σ_1^(bos), qubit σ_1^(qubit), unitary F_Q = tanh²(x/2), and O(N⁻²) Uhlmann lemma (§4.1, App. N).',
    evasionOrFreeParameter: 'Directly falsifiable via Ramsey/tomography F_Q(T) & bosonic resonator variance tests, SLD-vs-BKM divergence gap, or dual-clock synchronization tests (§7.3, §8.3); naive factor-of-two transmon frequency shift is retracted as excluded.'
  },
  {
    claim: 'Unbounded S¹ Fisher Hamiltonian H_Fisher & Born–Oppenheimer Unfreezing',
    status: 'Derived',
    evidenceAndDerivation: '−i E_mod σ_1 (∂_s − i A_Berry) spectrum E_mod σ_1(2πk/L − Φ_Berry/L), k ∈ ℤ on Sobolev domain H¹(S¹); inter-branch adiabatic suppression holds parametrically for ΔE ≫ ℏ|Ė|/ΔE (§5.1, App. D, N).',
    evasionOrFreeParameter: 'Applies on stationary/adiabatic single-mode sectors; multi-clock entanglement and strong backreaction remain open (OP-2/3, §8.3).'
  },
  {
    claim: 'Detailed-balance BKM entropy dissipation Eq. (5.2)',
    status: 'Cited Theorem',
    evidenceAndDerivation: 'Carlen–Maas [99] & Wirth–Zhang [100] + Spohn [93] on KMS-symmetric semigroups with g̃_ij^BKM = τ_rel g_ij^BKM, checked on an explicit 2-level Lindblad qubit (§5.3).',
    evasionOrFreeParameter: 'Equality holds strictly under KMS detailed balance; generic CPTP obeys Spohn inequality.'
  },
  {
    claim: 'Proposition 2.4: BKM–QFI Petz Correspondence on Open-Dense S_reg (§2.2–§2.3, App. B)',
    status: 'Derived',
    evidenceAndDerivation: 'Full-rank invertible S_reg is open and dense in S(N) (avoiding Šafránek jumps [92]); operator monotone inequality f_RLD ≤ f_BKM ≤ f_SLD flips order to g^SLD ≤ g^BKM ≤ g^RLD, identifying Araki Hessian g^BKM (Eq. 5.2) distinctly from SLD clock arc length (Eq. 4.1).',
    evasionOrFreeParameter: 'Coincides on mutually commuting Gibbs trajectories; strict separation holds on non-commuting thermal/coherent states.'
  },
  {
    claim: 'Proposition 3.2: Jacobson–CHM Integral, HS Saddle & Matching Postulate κ_ψ',
    status: 'Derived',
    evidenceAndDerivation: 'CHM causal-diamond modular integral 8π²r⁴/(15ℏc) [122] + Hubbard–Stratonovich saddle + matching postulate ℓ_* = ℓ_Pl give κ_ψ = ℏc ℓ_Pl/(12π) = 2.173×10⁻²¹ GeV⁻¹ at benchmark N_eff = 1 (§3.2, App. C).',
    evasionOrFreeParameter: 'ℓ_* = ℓ_Pl is an explicit matching postulate; multi-species UV counting scales κ_ψ linearly as 1/N_eff.'
  },
  {
    claim: 'Horndeski Type Ia screening, PPN & TOV / Pulsar Consistency (Thm 3.1)',
    status: 'Computed',
    evidenceAndDerivation: 'Type Ia c_GW=c: r_V = 369.8 ly (γ = 0.83), Z_ψ = 7.05×10¹⁴, Λ_local = 4.67 μeV (c_2 > 0), |γ_PPN−1| = 1.77×10⁻¹¹ (< 2.3×10⁻⁵ Cassini [46]); TOV causal SLy4+stiffening c_s²=0.90 gives M_max = 2.35 M_⊙, Λ_{1.4} = 339, PSR J0737-3039 < 3.44×10⁻¹⁵ (§3.4).',
    evasionOrFreeParameter: 'TOV M_max = 2.35 M_⊙ arises purely from the stiffened EOS (screened to 1.61×10⁻²²) and does not test IGRT; PSR J0737-3039 is a consistency bound only.'
  },
  {
    claim: 'Covariant Noether Identity, Truncated 3+1 BFV–BRST Check, FRG Fixed Point & Regge–CDT',
    status: 'Computed',
    evidenceAndDerivation: 'Classical covariant Noether identity ∇^μ(T_μν + I_μν) ≡ 0 (App. A), numerical truncated 3+1 BFV–BRST {Ω_BFV, Ω_BFV} < 10⁻¹⁵, Picard–Lefschetz thimble weight (2.412), 1-loop Wetterich–Litim FRG [131, 138] (g_*=1.3105±0.24, λ_*=0.1440±0.025), Borel 0.9126, & Regge–CDT d_GH(10⁴,10⁶,10⁸)=0.142, 0.0449, 0.0142 (App. L, P).',
    evasionOrFreeParameter: 'Noether identity proven classically only; FRG retains ±15–20% regulator/truncation uncertainty and CDT spans 3 points under Euclidean continuation.'
  },
  {
    claim: 'Compressed 5D MCMC, Early-Braiding H_0 & DESI DR2 Trajectory',
    status: 'Fitted Model Output',
    evidenceAndDerivation: 'Pre-recombination braiding (f_EDE = 0.148 [132, 133]) gives benchmark H_0 = 70.77 ± 0.72 and coupled (w_0 = −0.831, w_a = −0.542), while 8k 5D MCMC (R̂−1 = 0.0053, compressed N_data = 64) gives posterior H_0 = 70.74 ± 0.70, S_8 = 0.819 (high vs KiDS/DES), ΔAIC = −1.84 (ΛCDM Δ_i = +1.84 < 2 [117]), Δln Z = +1.42 (App. K, P).',
    evasionOrFreeParameter: 'Does NOT resolve Hubble tension (Planck 3.8σ, DESI DR2 2.6σ remain); requires full CLASS/hi_class + Planck PR4/ACT DR6/SPT-3G [113, 114] + unbinned DESI DR2 (OP-1).'
  },
  {
    claim: 'Ekpyrotic–L_UV Bounce & Spectral-Trace n_s = 0.964',
    status: 'Ansatz',
    evidenceAndDerivation: 'Assumed L_UV bounce (γ_BI = 0.2375, K_bounce(w=0) ≈ 318/ℓ_Pl⁴) + ekpyrotic inputs (w_ekp = 2, a_tr = 5×10⁴ a_min) + tuned trace inputs c_w = 0.0030, c_s = 0.08 yield n_s = 0.9637, red n_T = −0.0363, r = 0.0123, canonical f_NL^{eq} = −4.38, T_reh = 3.40×10¹⁰ GeV, η_B = 6.13×10⁻¹⁰ (§6.1–6.2).',
    evasionOrFreeParameter: 'Depends directly on tuned inputs c_w, c_s, w_ekp, a_tr; red n_T = −0.036 is undetectable by LiteBIRD (only r ∈ [0.004, 0.025] is testable); DBI small-c_s branch scales as O(1/c_s²).'
  },
  {
    claim: 'Hayward Core Ansatz (ξ_0 = 2⁻¹/⁴), Cavity T_echo(ω), Mass Inflation & Local QFC',
    status: 'Ansatz',
    evidenceAndDerivation: 'Within assumed Hayward metric ansatz, K(0)=K_max = 48/ℓ_Pl⁴ fixes ξ_0 = 2⁻¹/⁴ (M_rem = 1.092 M_Pl); photon-sphere barrier transmission |T_bar|² = 0.0338 (|T_bar| = 0.184) & assumed cavity wall R_core(ω) yield transfer T_echo(ω); Israel–Darmois saturation ρ_infl/ρ_Pl = 0.4094 < 0.41; GR NR 30+30 M_⊙ IMR pairs with Δt_echo = 103.9 ms (§6.3–6.4, App. P).',
    evasionOrFreeParameter: 'Reflectivity requires the assumed inner boundary R_core(ω); 3G stacked SNR_local = 9.2 (interior-sourced |T_bar|=0.184) shifts to Z_global = 8.57σ (1D) / 8.20σ (phase-marginalized) under N_trials = 280, or SNR_local ≈ 1.7 if exterior double-pass |T_bar|² = 0.034 applies; 3+1D NR (OP-5) is mandatory.'
  },
  {
    claim: '5-Mode A_F^{H11} Ansatz, Ω_DM h² = 0.1194, Portal & Experimental Protocols P1–P6',
    status: 'Ansatz',
    evidenceAndDerivation: 'Discrete D_F inputs fix M_Ch = 2.44 meV, m_osc = 2.65×10⁻²³ eV, Ω_rem+osc h² = 0.1194 (f_DM ≤ 0.02 [116]), |ε_{ψ,Ch}| = 4.42×10⁻¹⁶; Φ_portal (1.84 TeV, sin θ_H ∈ [0.04, 0.08], |λ_mix| ∈ [0.391, 0.782]) yields Γ_tot = 6.66–26.64 GeV, σ = 0.0022–0.0087 fb (< 0.5σ direct HL-LHC; 100 TeV FCC-hh target), κ_V = cos θ_H, δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%], 1-loop −5.56×10⁻⁵ (§1.3, §7.2–7.3).',
    evasionOrFreeParameter: 'NCG first-order, Higgs 170 GeV, and fermion-doubling caveats flagged [119, 135]; protocols P1–P6 are mutually independent falsifiers.'
  }
];

export interface HorndeskiMatrixRow {
  sector: string;
  lagrangianTerm: string;
  horndeskiMap: string;
  stabilityAndGhostAudit: string;
}

export const HORNDESKI_LUV_MATRIX_TABLE: HorndeskiMatrixRow[] = [
  {
    sector: 'Einstein–Hilbert & Conformal Metric G_4',
    lagrangianTerm: '(M̄_Pl² / 2) R,  g̃_μν = exp(2βψ/M_Pl) g_μν',
    horndeskiMap: 'G_4(ψ, X) = M̄_Pl² / 2  (G_{4,X} ≡ 0)',
    stabilityAndGhostAudit: 'G_T = F_T = M̄_Pl² > 0 ⇒ c_T² = F_T/G_T ≡ 1 (exact GW170817 c_GW = c); eliminates DHOST A_i counterterms.'
  },
  {
    sector: 'Canonical Araki Kinetic & Potential G_2',
    lagrangianTerm: '−½(∇ψ)² − V_ψ(ψ) + (β/M_Pl) ψ T^μ_μ',
    horndeskiMap: 'G_2(ψ, X) = X − V_ψ(ψ)  (X = −½(∇ψ)²)',
    stabilityAndGhostAudit: 'Canonical healthy sign in signature (−,+,+,+); βψ T^μ_μ reproduces conformal Jordan coupling cleanly.'
  },
  {
    sector: 'Cubic Galileon Braiding G_3',
    lagrangianTerm: '−(γ / (2 Λ_3³)) □ψ (∇ψ)²',
    horndeskiMap: 'G_3(ψ, X) = +(γ / Λ_3³) X  (sign matches KYY)',
    stabilityAndGhostAudit: 'Second-order EL equations; KYY G_S = 1 + 6γ Hψ̇/Λ_3³ > 0, F_S = 1 + 2γ(ψ̈+2Hψ̇)/Λ_3³ > 0, 0 < c_s² ≤ 1 numerically checked.'
  },
  {
    sector: 'Quintic Tensor Sector G_5',
    lagrangianTerm: 'Absent (0)',
    horndeskiMap: 'G_5(ψ, X) ≡ 0,  ξ_1 ≡ 0',
    stabilityAndGhostAudit: 'Removed for Type Ia c_T ≡ c invariance and LHAASO parity/Lorentz compliance [25, 29, 78].'
  },
  {
    sector: 'Dark-Energy, ULDM, Chameleon & Portal Scalars',
    lagrangianTerm: '−∑_{a=DE,osc,Ch}[½(∇φ_a)² + V_a] − ½(∇Φ)² − V(Φ,H) + (β_Ch/M_Pl)φ_Ch T^μ_μ',
    horndeskiMap: 'Minimal canonical scalars in G_2^{multi}',
    stabilityAndGhostAudit: 'G_T, F_T unchanged; φ_Ch ℤ_2-protected (|ε_{ψ,Ch}| = 4.42×10⁻¹⁶); Φ_portal satisfies 3 TeV unitarity & EWPO.'
  },
  {
    sector: 'PU(H) Fiber Connection Sector L_fiber',
    lagrangianTerm: '−¼ Tr(F_μν F^{μν}),  F_μν = ∂_μ A_ν − ∂_ν A_μ + i[A_μ, A_ν]',
    horndeskiMap: 'Minimal vector/gauge sector (zero non-minimal R F² coupling)',
    stabilityAndGhostAudit: 'δ(P) = 0 trivial sector; gauge-invariant Maxwell/YM stress tensor satisfies ∇^μ I_μν^{fiber} = 0 on-shell; flat vacuum A_μ = 0 inertially.'
  },
  {
    sector: 'UV Limiting-Curvature Bounce Multiplier L_UV',
    lagrangianTerm: 'λ_UV [χ − √(2/3) K + …] + f(χ)  (Ansatz [95])',
    horndeskiMap: 'Non-dynamical auxiliary Lagrange multiplier χ + metric K (Ansatz)',
    stabilityAndGhostAudit: 'λ_UV stays auxiliary on homogeneous FLRW & Bianchi IX backgrounds with w_ekp = 2, giving β_LUV = 1 − 2ρ/ρ_max without beyond-Horndeski Ostrogradsky ghosts.'
  }
];

export interface NumberOriginRow {
  quantity: string;
  value: string;
  originTag: 'Input / Ansatz' | 'Computed' | 'Derived' | 'Fitted' | 'Cited';
  sourceOrScriptNote: string;
}

export const NUMBER_ORIGIN_REGISTER: NumberOriginRow[] = [
  { quantity: 'c, ℏ, k_B, G (ℓ_Pl, τ_0, M_Pl, M̄_Pl)', value: 'G = 6.67430(15)×10⁻¹¹, M̄_Pl = 2.435×10¹⁸ GeV', originTag: 'Cited', sourceOrScriptNote: 'CODATA 2022 empirical constants (App. G)' },
  { quantity: 'Optical-clock / BBR / Bailey muon clock bounds', value: '|Δτ/τ| < 10⁻¹⁸; BBR 10⁻¹⁵–10⁻¹⁶; Bailey a ~ 10¹⁸ m/s²', originTag: 'Cited', sourceOrScriptNote: 'JILA/PTB/BACON [83, 84, 106, 115]; Bailey et al. [125]' },
  { quantity: 'κ_ψ (Proposition 3.2)', value: '2.1727(24)×10⁻²¹ GeV⁻¹ (1.355×10⁻⁶² J·m²)', originTag: 'Derived', sourceOrScriptNote: 'CHM [122] + HS saddle + matching postulate ℓ_* = ℓ_Pl (App. C)' },
  { quantity: 'δτ/τ_GR(1g), F_Q(T), σ_1^(bos), σ_1^(qubit)', value: 'δτ/τ_GR ~ −7.4×10⁻⁴⁷; F_Q(50 mK)=0.9676, σ_1^(qubit)=0.4320', originTag: 'Derived', sourceOrScriptNote: 'Calibration Postulate Eq. (4.1) & smooth quadrature (§4.2, App. O)' },
  { quantity: 'Uhlmann–Frobenius sum (N = 10 to 10⁴)', value: '0.785196272 → 0.78539816320 (π/4 at O(N⁻²))', originTag: 'Computed', sourceOrScriptNote: 'scripts/verify-igrt-monograph.mjs (Table N.1, App. N)' },
  { quantity: 'Galileon/bounce/ULDM/portal discrete inputs', value: 'γ=0.83, β=1.0, γ_BI=0.2375, c_w=0.0030, c_s=0.08, m_osc, m_portal', originTag: 'Input / Ansatz', sourceOrScriptNote: 'Selected parameters / A_F^{H11} discrete trace settings (Table 8.4)' },
  { quantity: 'Λ_3, r_V, Z_ψ, Λ_local, |γ_PPN−1|', value: '1.758×10⁻¹³ eV, 369.8 ly, 7.05×10¹⁴, 4.67 μeV, 1.77×10⁻¹¹', originTag: 'Computed', sourceOrScriptNote: 'H_0 = 70.0 baseline + radial cubic-Galileon ODE (§3.4, App. G)' },
  { quantity: 'TOV NS M_max, R_{1.4}, Λ_{1.4}', value: '2.35 M_⊙, 11.57 km, Λ_{1.4} = 339', originTag: 'Computed', sourceOrScriptNote: 'Piecewise SLy4 [128] + causal c_s²=0.90 EOS (screened 10⁻²², no IGRT test)' },
  { quantity: 'Early-braiding H_0, S_8, ΔAIC, Δln Z', value: '70.74 ± 0.70 (bench 70.77), S_8 = 0.819, ΔAIC = −1.84, Δln Z = +1.42', originTag: 'Fitted', sourceOrScriptNote: 'Compressed N_data=64 8k 5D MCMC (scripts/igrt-cosmology-suite.mjs)' },
  { quantity: 'L_UV bounce ρ_max, K_bounce, r, f_NL^{eq}', value: '0.4094 ρ_Pl, K_bounce ≈ 318/ℓ_Pl⁴, r = 0.0123, f_NL = −4.38', originTag: 'Computed', sourceOrScriptNote: 'From tuned w_ekp=2, c_w=0.0030, c_s=0.08 (§6.1–6.2, App. E)' },
  { quantity: 'Hayward ξ_0, M_rem, WKB |T_bar|², |T_bar|, Z_global', value: '2⁻¹/⁴, 1.092 M_Pl, 0.0338 (|T_bar|=0.184), Z_global = 8.57σ/8.20σ', originTag: 'Computed', sourceOrScriptNote: 'Assumed Hayward metric + inner R_core(ω); N_trials=280 (§4.5, §6.3)' },
  { quantity: 'Portal Γ_tot, σ(Φ→hh/VV), δσ_Zh^(tree/1-loop), EWPO', value: '6.66–26.64 GeV, 0.0022–0.0087 fb, −sin²θ_H / −5.56×10⁻⁵, ΔS=+0.00091', originTag: 'Computed', sourceOrScriptNote: 'm_Φ=1.84 TeV, sin θ_H ∈ [0.04, 0.08], |λ_mix|∈[0.391,0.782], v=246.22 GeV (§1.3, App. P)' }
];

export const ETHICS_AND_GOVERNANCE = {
  creditRoles: [
    {
      author: 'Jean-Charles Tassan (ORCID: 0009-0000-8566-0486)',
      roles:
        'Conceptualization (RES=RAG discrete causal cadence, CPTP thermodynamics & detailed-balance BKM gradient consistency), Formal Analysis (Uhlmann–Frobenius convergence, scattering vs. transfer unitarity, smeared Krein correspondence & BFV–BRST check), Writing – Review & Editing.'
    },
    {
      author: 'Wilson John Sterking Lauret (ORCID: 0009-0004-7889-6641)',
      roles:
        'Validation (Klein–Gordon ODE, linear perturbation & Laplace likelihood MCMC, Kerr/RN–Hayward & TOV solvers, Wetterich FRG fixed point, dual-clock Fisher P1, R_sph = 1.028 μm P2, CANNEX P5, HL-LHC P6, split Type I stability checks, verification scripts), Visualization & Research Integrity.'
    },
    {
      author: 'Marlon D. Bulaqueña, Ph.D. (ORCID: 0009-0007-3966-0494)',
      roles:
        'Conceptualization (IGEG scalar-metric core), Methodology (Horndeski / fiber-bundle synthesis), Formal Derivations (Λ_3 Vainshtein PPN, covariant Noether identity, L_UV bounce, Araki diamond scaling), Writing – Original Draft & Revision.'
    },
    {
      author: "Manuel Avila Gomez (Maître de Conférences HDR, Université d'Orléans & Laboratoire PRISME)",
      roles:
        'Methodology & Control-Theoretic Analysis (closed-loop phase-to-time sensitivity α_mod, open quantum systems metrology, P2 feedback-cooling phase-margin & P5 CANNEX servo-parallelism bounds, optical-clock metrology & dynamical stability verification), Writing – Review & Editing.'
    },
    {
      author: 'Walter Goldberger (Email: walter.goldberger@yale.edu)',
      roles:
        'Methodology & Supervision (Effective Field Theory consistency, Horndeski Vainshtein/positivity bounds, ADM diffeomorphism invariance & gravitational-wave radiation cross-checks), Writing – Review & Editing.'
    }
  ],
  conflictsOfInterest:
    'The authors declare no commercial or financial competing interests. Citations [1], [2], and [3] reference non-peer-reviewed author-origin working preprints by M. D. Bulaqueña and J.-C. Tassan included solely for historical conceptual provenance.',
  ethicalCompliance:
    'In accordance with IOP Publishing and Classical and Quantum Gravity ethical standards, this manuscript represents original theoretical research not currently under consideration at any other journal, with zero human participants or animal subjects. All listed co-authors satisfy ICMJE/CRediT authorship criteria and submission requires documented approval of the final exact text by every listed co-author.',
  preprintProvenanceDisclosure:
    'Non-peer-reviewed author-origin working preprints [1]–[3] (IGEG and RES=RAG) are cited strictly for historical conceptual provenance and are non-load-bearing premises. All definitions, notation, analytical derivations, and numerical evaluations in this article are fully self-contained and proceed from stated postulates and published peer-reviewed literature [4]–[138].',
  aiAndComputationalDisclosure:
    'In accordance with IOP Publishing transparency guidelines, symbolic algebra checks, automated verification scripts (scripts/verify-igrt-monograph.mjs and scripts/igrt-cosmology-suite.mjs), ODE/MCMC solvers, and editorial formatting/typesetting helpers were executed with computational and AI-assisted tooling; human authors independently checked every analytical derivation, algebraic sign, dimensional closure, and physical claim.',
  fundingStatement:
    'This theoretical research was conducted independently without external commercial sponsorship.',
  dataAndCodeAvailability:
    'All analytic derivations and internal numerical simulations (20 dimensional checks, RK2 Klein–Gordon & RK4 linear growth ODEs, early-braiding acoustic shrinkage, 8,000-step 5D compressed cosmological MCMC with fixed seeds, C_ℓ^{TT,TE,EE} transfer multipoles, Kerr/RN–Hayward & TOV solvers, 1-loop Wetterich FRG fixed point, Regge–CDT scaling, WKB cavity transmission/transfer, and P1–P6 Fisher SNR estimates) are implemented deterministically in scripts/verify-igrt-monograph.mjs and scripts/igrt-cosmology-suite.mjs within the pinned code repository (Apache-2.0 license, queued for versioned DOI archival on Zenodo upon submission).'
};

export interface ParameterClosureRow {
  parameter: string;
  formula: string;
  value: string;
  regime: string;
}

export const TABLE_H1_CLOSURES: ParameterClosureRow[] = [
  {
    parameter: 'Araki Scale Constant κ_ψ (Proposition 3.2)',
    formula: 'κ_ψ = ℏc · ℓ_Pl / (12π)\n(CHM + HS + ℓ_* = ℓ_Pl Postulate)',
    value: '1.355 × 10^{−62} J·m²\n(2.173 × 10^{−21} GeV⁻¹)',
    regime: 'Matter diamond ΔK_V = 8π²r⁴/(15ℏc) Δ⟨T_00⟩ [122]; Hubbard–Stratonovich 1PI saddle at N_eff = 1 (§3.2, App. C)'
  },
  {
    parameter: 'Inertial/Accelerated Clock Law, F_Q & Bosonic Variance',
    formula: 'α_mod = ℏ / (E_mod · σ_1)\nδτ/τ_GR = −½(2π k_B T_U / (ℏω_0))²\nF_Q(T) = tanh²(x/2), σ_1^(qubit) = x/[2 cosh(x/2)]',
    value: 'δτ/τ_GR ~ −7.4×10⁻⁴⁷ (1g optical)\nF_Q(50 mK) = 0.9676 (σ_1^(qubit) = 0.4320)\nF_Q(200 mK) = 0.2883 (σ_1^(qubit) = 0.5061)',
    regime: 'Calibration Postulate Eq. (4.1), §4.2 smooth quadrature, Bailey muon bound [125], & App. O Eq. (O.1) at 5 GHz (naive >2× qubit frequency-speedup claim retracted)'
  },
  {
    parameter: 'Horndeski Braiding Scale Λ_3, FRG Fixed Point & Regge–CDT',
    formula: 'Λ_3 = (M̄_Pl · H_0^2)^{1/3}\nc_2 = Λ_local^{−4};  d_GH ≤ C_GH N^{−1/4}',
    value: 'Λ_3 = 1.758×10^{−13} eV; c_2 > 0\n(g_*,λ_*)=(1.3105, 0.1440) (±15–20%)\nRegge–CDT d_GH = 0.0142 (N = 10⁸)',
    regime: 'FRG [131, 138] θ_real = 4.835; Borel = 0.9126; truncated 3+1 BFV Jacobiator < 10⁻¹⁵; Picard–Lefschetz 2.412 (§3.1, App. L, P)'
  },
  {
    parameter: 'Solar, Earth, TOV Neutron-Star & Pulsar Vainshtein',
    formula: 'r_V = (γ r_s c² / H_0²)^{1/3}\nZ_ψ = (r_{V,⊕} / r_⊕)^{3/2}',
    value: 'r_V = 369.8 ly; Z_ψ = 7.05 × 10^{14}\nΛ_local = 4.67 μeV; Halo h_b/h_+ ≤ 1.9×10⁻¹³\nTOV NS: M_max = 2.35 M_⊙, Λ_{1.4} = 339',
    regime: '|γ_PPN−1| = 1.77×10^{−11} (1 AU); NS 1.61×10^{−22} (EOS-driven SLy4+stiffening [128], no IGRT test); PSR < 3.44×10^{−15}'
  },
  {
    parameter: 'Compressed Early-Braiding H_0, 8k MCMC & Information Criteria',
    formula: 'f_EDE = 0.148 → r_s = 0.9518 r_s^{ΛCDM}\nΔAIC = Δχ² + 2 k_eff (k_eff = 2 varied)',
    value: 'H_0 = 70.74 ± 0.70 (MCMC) / 70.77 ± 0.72 (bench)\nw_0 = −0.831, w_a = −0.542 (coupled)\nΔAIC = −1.84 (Δ_i = +1.84 < 2); Δln Z = +1.42',
    regime: '8k MCMC R̂−1 = 0.0053; S_8 = 0.819; τ_re = 0.0537; Planck 3.8σ & DESI 2.6σ remain; pure thawing (−0.908, −0.177) (App. K, P)'
  },
  {
    parameter: 'Spectral Ansatz A_F^{H11}, ULDM Cap & CANNEX P5',
    formula: 'A_F^{H11} = ℂ ⊕ ℍ ⊕ M_3(ℂ) ⊕ ℂ_hol ⊕ ℂ_Ch\nΩ_DM h² = Ω_rem h² + Ω_osc h²',
    value: 'm_osc = 2.647×10^{−23} eV; M_Ch = 2.44 meV\nΩ_rem+osc h² = 0.1194; |ε_{ψ,Ch}| = 4.42×10^{−16}',
    regime: 'P1 15-yr Y_{00} PTA + ⁸⁷Sr/¹⁷¹Yb 2:1: 2.00 ± 0.08 (SNR 25.1); P5 ΔP_Ch ~ 10⁻¹⁰–2×10⁻⁹ N/m²'
  },
  {
    parameter: 'Spectral Higgs-Portal Mode Φ_portal',
    formula: 'm_portal = √(2λ_Φ) v_Φ\nsin θ_H = λ_mix v v_Φ / (m_portal² − m_h²)',
    value: 'm_portal = 1.84 ± 0.18 TeV (Γ_tot = 6.66–26.64 GeV)\nsin θ_H ∈ [0.04, 0.08]; σ = 0.0022–0.0087 fb (<0.5σ dir.)',
    regime: 'HL-LHC 3000 fb⁻¹ κ_V = cos θ_H / FCC-hh; δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%] (1-loop −5.56×10⁻⁵); ΔS=+0.00091, ΔT=−0.00267, Δm_W=−1.45 MeV; 3 TeV unitarity'
  },
  {
    parameter: '2-Stage Ekpyrotic Bounce, Ansatz n_s, Reheating & η_B',
    formula: 'ρ_max = √3 / (32π² γ_BI³) ρ_Pl\nc_w = 0.0030 ⇒ n_s = 0.9637',
    value: '0.4094 ρ_Pl (K_bounce ≈ 318/ℓ_Pl⁴ at w=0)\n9.095 × 10^{75} GeV⁴; BKL = 4.0×10^{−15}\nT_reh = 3.40×10^{10} GeV; η_B = 6.13×10^{−10}',
    regime: 'Ekpyrotic input w_ekp = 2 beats shear a^{−6}; canonical c_s = 0.08 ⇒ r = 0.0123, n_T = −0.036 (below LiteBIRD), canonical f_NL = −4.38'
  },
  {
    parameter: 'Hayward Core Ansatz, WKB Barrier, Mass Inflation & IMR',
    formula: 'K(0) = 24 / ℓ_0^4 = 48 / ℓ_Pl^4 ⇒ ξ_0 = 2^{−1/4}\n|T_bar|² = e^{−2S} = 0.0338 (|T_bar| = 0.184), |R_bar|² = 0.9662',
    value: 'M_rem = 1.09236 M_Pl (2.38 × 10^{−8} kg)\nZ_global = 8.57σ/8.20σ (N_trials=280); ρ_infl/ρ_Pl = 0.4094\nGR NR IMR f_220 = 299.4 Hz; Δt = 103.9 ms',
    regime: 'Israel–Darmois saturation < 0.41 ρ_Pl; Kerr/RN κ_− ℓ_0 ≤ 0.6639; P2 SiO₂ R_sph = 1.028 μm, Γ_Araki = 1.18 s⁻¹'
  }
];

export const KNOWN_OPEN_PROBLEMS: { code: string; topic: string; description: string }[] = [
  {
    code: 'OP-1 [External Boltzmann & Survey Likelihoods Open]',
    topic: 'Full CLASS/hi_class + Planck PR4 / ACT DR6 / SPT-3G + Unbinned DESI DR2 & Weak-Lensing Chains',
    description:
      'All cosmological fits reported here (H_0 = 70.74 ± 0.70 MCMC posterior; 70.77 ± 0.72 early-braiding benchmark; ΔAIC = −1.84, Δln Z = +1.42) come from a self-contained N_data = 64 compressed pipeline in scripts/igrt-cosmology-suite.mjs. Full public Boltzmann execution in CLASS/hi_class against unbinned Planck PR4, ACT DR6 [113], SPT-3G [114] high-ℓ Silk-damping tails (testing f_EDE = 0.148 directly [132, 133]), unbinned DESI DR2 [74], Pantheon+/Union3/DES-Y5, and weak-lensing S_8 data remains an essential open milestone.'
  },
  {
    code: 'OP-2 [Non-Perturbative Dirac Algebra & Crossed-Product Extension Open]',
    topic: 'Full 3+1 Inhomogeneous Dirac Ordering, Type II_∞ Crossed Product & Multi-Clock QRF',
    description:
      'While numerical truncated 3+1 BFV–BRST Jacobiator checks (< 10⁻¹⁵) and Picard–Lefschetz steepest-descent integration are evaluated on minisuperspace/perturbative truncations, exact operator-ordering closure of the non-perturbative inhomogeneous 3+1 Dirac algebra, rigorous replacement of Type I split factor N (nuclearity buffer c_DL) with a Type II_∞ crossed-product algebra A(V) ⋊ ℝ [36, 126], and strongly interacting multi-clock QRF dynamics [101] remain open.'
  },
  {
    code: 'OP-3 [Rank-Changing Calibrations, Horizon Origin of T_U & Regge–CDT Limit Open]',
    topic: 'Extension Beyond Rank-Preserving Trajectories (Šafránek [92]) & Non-Circular Acceleration Step',
    description:
      'Following Šafránek [92], SLD Fisher calibration (Eq. 4.1) is strictly smooth only on constant-rank trajectories; extending calibration across eigenvalue rank-changing black-hole evaporation and Lindblad decoherence remains open. Likewise, E_mod^(smooth) still borrows classical Fermi–Walker acceleration a for T_U rather than deriving Unruh temperature ab initio from non-perturbative modular theory, and Regge–CDT scaling d_GH(N) spans only three discrete sizes (N = 10⁴, 10⁶, 10⁸).'
  },
  {
    code: 'OP-4 [NCG First-Order / Heat-Kernel Verification & LVK–KAGRA Blind Injections Open]',
    topic: 'A_F^{H11} First-Order Condition, Seeley–DeWitt Matching & Blinded Bilby Echo Recovery',
    description:
      'Extended Krein–Connes ansatz A_F^{H11} introduces fixed Dirac matrix weights without a complete Seeley–DeWitt a_0, a_2, a_4 calculation resolving Higgs 170 GeV threshold shifts, Krein fermion doubling [119, 135], or an independent derivation of c_w = 0.0030 and c_s = 0.08. External blinded Bilby/PyCBC injection-recovery runs of SEOBNRv5-IGRT (interior vs. exterior cavity T_echo(ω)) on LVK–KAGRA O4/O5 strain [110, 111, 118, 136] remain open.'
  },
  {
    code: 'OP-5 [3+1D NR Binary Hayward Mergers, MadGraph/Delphes & 2026–2041 Runs Open]',
    topic: 'Full 3+1D BSSNOK/CCZ4 Collapse/Merger Simulations (Mandatory Before Echo Claims) & P1–P6',
    description:
      'Strong-field Hayward saturation (ρ_infl/ρ_Pl = 0.4094 < 0.41) uses 1+1D Israel–Darmois thin-shell gluing and slow-spin s-wave QES extremization rather than full 3+1D BSSNOK/CCZ4 binary mergers or dynamical non-adiabatic remnant backreaction; 3+1D NR is mandatory before any physical GW echo claim. Detector-level MadGraph5+Pythia8+Delphes HL-LHC studies, independent external replication of all scripts, and 2026–2041 experimental measurements P1–P6 remain open.'
  },
  {
    code: 'OP-6 [Non-Trivial PU(H) Bundle Extension δ(P) ≠ 0 Open]',
    topic: 'Twisted Principal PU(H)-Bundle Sectors (δ(P) ≠ 0 ∈ H³(M, ℤ)) & Gerbe Transport',
    description:
      'All core clock constructions in Chapters 2, 4, and 5 work inside the topologically trivial principal bundle sector δ(P) = 0 ∈ H³(M, ℤ) (§2.1, [fn. 3]). Extending worldline–fiber synchronization Eq. (4.1) and global S¹ Berry holonomy to non-trivial gerbe / twisted-K-theory sectors δ(P) ≠ 0 (such as around magnetic-monopole or wormhole defects) without breaking global section existence remains open.'
  }
];

export interface FittedVsPredictedRow {
  calibratedInput: string;
  conditionalOutput: string;
}

export const TABLE_7_2_FITTED_VS_PREDICTED: FittedVsPredictedRow[] = [
  {
    calibratedInput: 'Varied 5D MCMC moduli (θ_i = 1.956 ± 0.146 rad, β_EDE = 0.042 ± 0.013, f_EDE = 0.148, Ω_m, H_0 priors) + early-braiding benchmark (θ_i = 1.95, β_EDE = 0.0412)',
    conditionalOutput: 'Posterior H_0 = 70.74 ± 0.70 (bench 70.77 ± 0.72), S_8 = 0.819 ± 0.010, ΔAIC = −1.84 (inconclusive vs. ΛCDM, Δ_i < 2 [117]), Δln Z = +1.42; coupled (w_0, w_a) = (−0.831, −0.542) vs. pure thawing KG (−0.908, −0.177)'
  },
  {
    calibratedInput: 'Galileon/matter couplings (γ = 0.83, β ~ O(1)), SLy4+stiffened c_s²=0.90 NS EOS [128], & observed H_0 = 70.0 input fixing Λ_3 = 1.76 × 10⁻¹³ eV',
    conditionalOutput: 'Solar |γ_PPN − 1| = 1.77 × 10⁻¹¹ (1 AU), Z_ψ = 7.05 × 10¹⁴, Λ_local = 4.67 μeV; TOV M_max = 2.35 M_⊙, Λ_{1.4} = 339 (EOS-driven, 1.61×10⁻²² scalar shift — no NS test of IGRT), PSR J0737-3039 < 3.44 × 10⁻¹⁵'
  },
  {
    calibratedInput: 'Ekpyrotic/bounce ansatz inputs (γ_BI = 0.2375, w_ekp = 2.0, a_tr = 5 × 10⁴ a_min, ρ_σ/ρ_tot = 0.25) + trace weight c_w = 0.0030 & canonical c_s = 0.08',
    conditionalOutput: 'BKL shear = 4.0 × 10⁻¹⁵ at ρ_max = 0.4094 ρ_Pl (K_bounce(w=0) ≈ 318/ℓ_Pl⁴); n_s = 0.9637, red n_T = −0.0363 (below LiteBIRD), r = 24 c_s³ = 0.0123, canonical f_NL^{eq} = −35/8 = −4.38 (DBI O(1/c_s²) excluded by Planck)'
  },
  {
    calibratedInput: 'Assumed Hayward regular-core metric f(r) + limiting ceiling K_max = 48/ℓ_Pl⁴ + assumed inner wall R_core(ω) + CODATA M_Pl',
    conditionalOutput: 'Within Hayward ansatz: ξ_0 = 2⁻¹/⁴, M_rem = 1.092 M_Pl, S_rem ≈ 6.66 nats; |T_bar|² = 0.0338 (|T_bar| = 0.184), |R_bar|² = 0.9662, T_echo(ω); 1+1D ρ_infl/ρ_Pl = 0.4094; GR NR 30+30 M_⊙ pairs with Δt_echo = 103.9 ms (Z_global = 8.57σ/8.20σ for |T_bar|=0.184)'
  },
  {
    calibratedInput: 'Discrete A_F^{H11} Dirac–Yukawa ansatz inputs (M_Ch, m_osc, f_DM = 0.02 cap, m_portal = 1.84 TeV, v_Φ = 1.4 TeV, sin θ_H ∈ [0.04, 0.08])',
    conditionalOutput: 'CANNEX ΔP_Ch ~ 10⁻¹⁰–2 × 10⁻⁹ N/m², Ω_rem+osc h² = 0.1194, P1 2:1 monopole SNR 25.1; HL-LHC Γ_tot = 6.66–26.64 GeV, σ = 0.0022–0.0087 fb (<0.5σ dir.; FCC-hh target), κ_V = cos θ_H, δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%] (1-loop −5.56×10⁻⁵)'
  },
  {
    calibratedInput: 'Calibration Postulate Eq. (4.1) & clock probe (ω_0 = 2π × 5 GHz, a = 0 vs. T_U, M = 1) — zero extra clock parameters',
    conditionalOutput: 'Exact GR proper time at a = 0; accelerated δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))² (~−7.4×10⁻⁴⁷ at 1g optical, Bailey-safe); qubit tomography F_Q(50 mK)=0.9676 (V=0.9837) vs. 0.2883 (200 mK) & bosonic Var(n̂)'
  }
];

export interface ProtocolTimelineRow {
  protocol: string;
  requiredSensitivity: string;
  currentStateOfTheArt: string;
  expectedYear: string;
}

export const TABLE_7_3_PROTOCOL_TIMELINE: ProtocolTimelineRow[] = [
  {
    protocol: 'P1 (2:1 clock–PTA)',
    requiredSensitivity: 'ε_0 ≈ 1.4 × 10⁻¹⁸ (ΔK_{α,μ}), T_obs ≥ 5–15 yr (TT/DE440-safe)',
    currentStateOfTheArt: 'BACON/PTB/JILA ratio σ_y ~ 10⁻¹⁸ [83, 84, 106, 115]; Centers et al. stochasticity [134]',
    expectedYear: '2026–2035 (Near-term)'
  },
  {
    protocol: 'P2 (nanosphere)',
    requiredSensitivity: 'Γ_Araki > 0.05 s⁻¹, R_sph = 1.028 μm, Δx = 180 nm, P < 10⁻¹³ mbar, T < 4 K',
    currentStateOfTheArt: 'Q > 10¹⁰ (~4–6 orders beyond current; Gran Sasso nuclear R_0^(nuc) > 0.54 μm [103])',
    expectedYear: '2030–2038 (Speculative)'
  },
  {
    protocol: 'P3 (B-modes)',
    requiredSensitivity: 'σ(r) ≈ 0.001 (foreground-delensed; n_T = −0.036 unmeasurable by LiteBIRD)',
    currentStateOfTheArt: 'Simons Observatory (2025+) / LiteBIRD launch ~2032 [86, 87]',
    expectedYear: '2030–2036 (Near-term)'
  },
  {
    protocol: 'P4 (echoes)',
    requiredSensitivity: 'Interior |T_bar| ~ 0.184 vs. exterior |T_bar|² ~ 0.034; ≥50 loud 3G mergers (OP-5 NR required)',
    currentStateOfTheArt: 'LVK O3/GWTC-3 limit of order unity [110, 118, 136] → 3G CE/ET stack',
    expectedYear: '2035–2040 (Speculative)'
  },
  {
    protocol: 'P5 (CANNEX)',
    requiredSensitivity: 'ΔP_Ch < 10⁻¹¹ N/m² (parallelism < 0.1 nm)',
    currentStateOfTheArt: 'CANNEX target ~10⁻¹¹ N/m² [98]; Eöt-Wash & atom-interferometry limits [104]',
    expectedYear: '2026–2030 (Feasible near-term)'
  },
  {
    protocol: 'P6 (HL-LHC)',
    requiredSensitivity: 'σ(gg→Φ→hh/VV) = 0.0022–0.0087 fb (<0.5σ dir.; FCC-hh target); κ_V = cos θ_H, |δσ_Zh^(tree)| = 0.16–0.64%',
    currentStateOfTheArt: 'ATLAS/CMS Run-2 heavy resonance limits (~2–10 fb at 1.8 TeV) [91, 112] → Run 4/5 3000 fb⁻¹',
    expectedYear: '2030–2041 (Benchmark reach)'
  }
];

export interface ScalarBudgetRow {
  scalar: string;
  freeParameters: string;
  count: string;
}

export const TABLE_8_4_SCALAR_BUDGET: ScalarBudgetRow[] = [
  { scalar: 'ψ (Araki modulus, Prop. 3.2) & L_UV Bounce', freeParameters: 'VARIED (k_eff): continuous braiding amplitude β_EDE = 0.042 ± 0.013. FIXED / TUNED INPUTS: ℓ_* = ℓ_Pl (κ_ψ), γ = 0.83, β ~ O(1), f_EDE = 0.148, γ_BI = 0.2375, w_ekp = 2.0, a_tr = 5×10⁴ a_min, c_w = 0.0030, c_s = 0.08.', count: '1 varied (β_EDE) + 9 fixed inputs' },
  { scalar: 'φ_DE (PNGB dark energy)', freeParameters: 'VARIED (k_eff): continuous misalignment angle θ_i = 1.956 ± 0.146 rad (plus standard background Ω_m, H_0). FIXED / CALIBRATED: V_0 matched to Ω_Λ, f_φ = M̄_Pl.', count: '1 varied (θ_i) + 2 fixed/anchor' },
  { scalar: 'φ_osc (ULDM holonomy)', freeParameters: 'VARIED: 0 continuous MCMC parameters. FIXED / TUNED A_F^{H11} ANSATZ: m_osc = 2.65×10⁻²³ eV (chosen at 6.4 nHz), f_DM ≤ 0.02 cap, Ω_osc h² = 0.0024 (alongside Ω_rem h² = 0.1170, total Ω_DM h² = 0.1194).', count: '0 varied + 3 discrete ansatz' },
  { scalar: 'Φ_portal (Higgs portal)', freeParameters: 'VARIED: 0 continuous MCMC parameters. FIXED / TUNED A_F^{H11} ANSATZ: m_portal = 1.84 TeV, v_Φ = 1.4 TeV, sin θ_H ∈ [0.04, 0.08] (λ_mix v_Φ ≈ 1.095 TeV at 0.08), leptogenesis CP phase.', count: '0 varied + 4 discrete ansatz' },
  { scalar: 'φ_Ch (Chameleon)', freeParameters: 'VARIED: 0 continuous MCMC parameters. FIXED / TUNED A_F^{H11} ANSATZ: M_Ch = 2.44 meV, β_Ch ≥ 1, ℤ_2-protected |ε_{ψ,Ch}| = 4.42×10⁻¹⁶.', count: '0 varied + 2 discrete ansatz' },
  { scalar: 'Total Audit (R5.2: k_eff = 2 vs. Full Parameter Count)', freeParameters: 'Exactly k_eff = 2 varied continuous moduli (θ_i, β_EDE) enter ΔAIC = Δχ² + 2 k_eff = −1.84 (Δln Z = +1.42; inconclusive vs. ΛCDM [117]); counting all 18 fixed ansatz/coupling inputs prevents any global parameter-parsimony claim.', count: 'k_eff = 2 varied (+ 18 fixed/ansatz inputs)' }
];

export interface StatusReclassificationRow {
  equation: string;
  oldStatus: string;
  newStatus: string;
  justification: string;
}

export const APPENDIX_M_STATUS_TABLE: StatusReclassificationRow[] = [
  { equation: '(0.1) & (4.1) Clock Calibration', oldStatus: 'Derived', newStatus: 'Calibration Postulate', justification: 'Variational δS_clock = 0 demoted; Eq. (4.1) stated transparently as Calibration Postulate III.' },
  { equation: '(2.1)–(2.2) Petz SLD & Fubini–Study', oldStatus: 'Established', newStatus: 'Cited Theorem', justification: 'Morozova–Chentsov–Petz [15, 16] and Šafránek [92] are external cited theorems.' },
  { equation: '(2.3) Qubit line element & F_Q(T)', oldStatus: 'Derived', newStatus: 'Derived', justification: 'Hand-computable from Eq. (2.1), yielding F_Q = tanh²(x/2) and σ_1^(qubit) = x/[2 cosh(x/2)].' },
  { equation: '(3.2) Araki modulus κ_ψ', oldStatus: 'Derived', newStatus: 'Derived', justification: 'CHM integral [122] + HS saddle + explicit matching postulate ℓ_* = ℓ_Pl (App. C).' },
  { equation: '(3.3) & (A.1) Noether Bianchi', oldStatus: 'Consistency', newStatus: 'Consistency', justification: 'Verified as a classical covariant Noether identity ∇^μ(T_μν + I_μν) ≡ 0.' },
  { equation: '(4.2) Inertial & Accelerated Shift', oldStatus: '— (New)', newStatus: 'Derived', justification: 'Hand-derived from Eq. (4.1) and smooth quadrature E_mod^(smooth) (§4.2).' },
  { equation: '(4.3) σ_1^(bos) & σ_1^(qubit)', oldStatus: 'Derived', newStatus: 'Derived', justification: 'Proposition 4.1 hand-computable from bosonic/qubit statistics & comoving KMS invariance (§4.3).' },
  { equation: '(4.4) Krein convergence', oldStatus: 'Derived', newStatus: 'Cited', justification: 'Belenchia–Benincasa–Dowker (2016) [97].' },
  { equation: '(5.1) Unbounded S¹ spectrum', oldStatus: 'Derived', newStatus: 'Derived', justification: 'Hand-computable from Fourier modes on Sobolev H¹(S¹) under BO separation.' },
  { equation: '(5.2) Detailed-balance BKM', oldStatus: 'Established', newStatus: 'Cited Theorem', justification: 'Carlen–Maas [99] & Wirth–Zhang [100]; checked on explicit Lindblad qubit (§5.3).' },
  { equation: '(6.1) L_UV bounce', oldStatus: 'Hand-derived', newStatus: 'Hand-derived', justification: 'Direct ODE integration within assumed L_UV bounce ansatz (K_bounce ≈ 318/ℓ_Pl⁴ at w=0).' },
  { equation: '(6.2) Mukhanov–Sasaki', oldStatus: 'Ansatz', newStatus: 'Ansatz', justification: 'Discrete trace weight c_w = 0.0030 and canonical c_s = 0.08 are tuned inputs.' },
  { equation: '(6.3) ξ_0, WKB |T_bar|² & T_echo(ω)', oldStatus: 'Derived', newStatus: 'Ansatz', justification: 'Assumed Hayward metric core + K_max = 48/ℓ_Pl⁴ + assumed wall R_core(ω).' },
  { equation: '(7.1) & (K.1) Cosmology / MCMC', oldStatus: 'Computed', newStatus: 'Fitted Model Output', justification: '8k 5D MCMC posterior (H_0 = 70.74 ± 0.70) & early-braiding benchmark (70.77 ± 0.72) fit compressed N_data = 64.' },
  { equation: '(G.1) CODATA 2022 Constants', oldStatus: 'Established', newStatus: 'Cited', justification: 'Standard CODATA 2022 empirical constants and error propagation.' },
  { equation: '(H.1), (L.1), (O.3), (P.1)–(P.2)', oldStatus: 'Computed', newStatus: 'Computed', justification: 'Numerical ODE, FRG [131, 138], CDT, and WKB solvers in companion scripts.' },
  { equation: '(N.1) Two-level clock & PW check', oldStatus: 'Hand-derived', newStatus: 'Hand-derived', justification: 'Analytic consistency check of Eq. (4.1), F_Q, and Page–Wootters conditional states in flat FLRW.' },
  { equation: '(O.1) Qubit Tomography F_Q(T) & Resonator', oldStatus: 'Derived', newStatus: 'Derived', justification: 'Replaced retracted >2× transmon frequency-shift claim with F_Q = tanh²(x/2) and bosonic Var(n̂).' }
];

export interface SubjectIndexEntry {
  topic: string;
  pacsOrMsc: string;
  sections: string;
  anchorId: string;
}

export const CQG_JOURNAL_SUBJECT_INDEX: SubjectIndexEntry[] = [
  {
    topic: 'Canonical Quantum Gravity, ADM Constraint, S¹ Unfreezing & Trivial PU(H) Bundle',
    pacsOrMsc: 'PACS 04.60.-m · MSC 83C45',
    sections: '§1.1–§1.4, §2.1, §5.1–§5.2, App. N, P §P.1',
    anchorId: 'sec-2-1'
  },
  {
    topic: 'Quantum Information, SLD Calibration Postulate, GR/Accelerated Clock Deviations & BKM Flow',
    pacsOrMsc: 'PACS 03.65.Ta, 05.70.Ln · MSC 53B12, 46L60',
    sections: '§2.2–§2.3, §4.1–§4.5, §5.3, App. B, D, N',
    anchorId: 'sec-4-1'
  },
  {
    topic: 'Relativistic Physics: Luminal Type Ia Horndeski Gravity, Vainshtein Screening & TOV Stars',
    pacsOrMsc: 'PACS 04.50.Kd · MSC 83D05',
    sections: '§3.1–§3.4, App. A, C, G',
    anchorId: 'sec-3-1'
  },
  {
    topic: 'Effective UV Bounce Ansatz, Ekpyrotic BKL Dilution & Primordial CMB Perturbations',
    pacsOrMsc: 'PACS 98.80.-k · MSC 83F05',
    sections: '§6.1–§6.2, §7.3 (P3), App. E, K, O §O.4',
    anchorId: 'sec-6-1'
  },
  {
    topic: 'Regular Kerr–Hayward Ansatz, Mass Inflation, WKB Echoes & QES Islands',
    pacsOrMsc: 'PACS 04.70.-s · MSC 83C57',
    sections: '§4.5, §6.3–§6.4, §7.3 (P4), App. E, L, P §P.3–P.4',
    anchorId: 'sec-6-3'
  },
  {
    topic: 'Compressed 5D MCMC, Early-Braiding H_0, DESI DR2 & Spectral Ansatz A_F^{H11}',
    pacsOrMsc: 'PACS 98.80.Es · MSC 58B34',
    sections: '§7.1–§7.2, §8.2, App. K, L, P §P.4',
    anchorId: 'sec-7-1'
  },
  {
    topic: 'Falsifiable Protocols P1–P6, Qubit Thermometry, Limitations & Abandonment Criteria',
    pacsOrMsc: 'PACS 04.80.Nn · MSC 81P45',
    sections: '§1.3, §4.2, §7.3, §8.1, §8.3–§8.5, App. F, H, J, O §O.2',
    anchorId: 'sec-8-3'
  }
];

export interface FormalTheoremIndexEntry {
  label: string;
  title: string;
  status: EpistemicStatus;
  section: string;
  anchorId: string;
}

export const FORMAL_THEOREMS_INDEX: FormalTheoremIndexEntry[] = [
  {
    label: 'Cited Result 2.1',
    title: 'CPTP Monotonicity and Uniqueness of the Bures–SLD Metric (Petz Thm 6)',
    status: 'Cited Theorem',
    section: '§2.2',
    anchorId: 'sec-2-2'
  },
  {
    label: 'Proposition 2.4',
    title: 'BKM–QFI Petz Monotone Correspondence on Open-Dense Rank-Preserving States S_reg',
    status: 'Derived',
    section: '§2.3',
    anchorId: 'sec-2-3'
  },
  {
    label: 'Theorem 3.1',
    title: 'Luminal Horndeski Type Ia Propagation, Solar PPN & TOV Neutron-Star Calculations',
    status: 'Computed',
    section: '§3.1',
    anchorId: 'sec-3-1'
  },
  {
    label: 'Proposition 3.2',
    title: 'Jacobson–CHM Causal-Diamond Integral, Hubbard–Stratonovich Saddle & ℓ_* = ℓ_Pl Postulate',
    status: 'Derived',
    section: '§3.2',
    anchorId: 'sec-3-2'
  },
  {
    label: 'Calibration Postulate 4.1',
    title: 'Modular-Calibrated Fisher–Rao Synchronization α_mod = ℏ/(E_mod σ_1) & General O(N⁻²) Limit',
    status: 'Calibration Postulate',
    section: '§4.1',
    anchorId: 'sec-4-1'
  },
  {
    label: 'Proposition 4.1 (σ_1)',
    title: 'Comoving KMS-Frame Invariance of Split-Included Single-Mode Dispersion σ_1(K_ξ)',
    status: 'Derived',
    section: '§4.3',
    anchorId: 'sec-4-3'
  },
  {
    label: 'Cited Result 5.1',
    title: 'BKM Gradient Flow Under KMS Detailed Balance vs. General CPTP Spohn Bound',
    status: 'Cited Theorem',
    section: '§5.3',
    anchorId: 'sec-5-3'
  },
  {
    label: 'Proposition 6.1',
    title: 'General-w FLRW Bounce Solution & Raychaudhuri Defocusing Under Assumed L_UV',
    status: 'Hand-derived',
    section: '§6.1',
    anchorId: 'sec-6-1'
  },
  {
    label: 'Cosmological Summary 7.1',
    title: 'Early-Braiding Acoustic Contraction, 8k 5D MCMC & Compressed Likelihood Output',
    status: 'Fitted Model Output',
    section: '§7.1',
    anchorId: 'sec-7-1'
  },
  {
    label: 'Consistency Proposition 8.1',
    title: 'EFT Scale Decoupling, Classical Covariance & P1–P6 Falsifiability',
    status: 'Consistency',
    section: '§8.4',
    anchorId: 'sec-8-4'
  }
];

export interface PaperFootnote {
  marker: string;
  anchorId: string;
  section: string;
  title: string;
  text: string;
}

export const PAPER_FOOTNOTES: PaperFootnote[] = [
  {
    marker: '[fn. 1]',
    anchorId: 'fn-1',
    section: '§6.3',
    title: 'Sub-Extremal Inner-Horizon Surface-Gravity Bound (max κ_− ℓ_0 = 0.9294 < 1)',
    text: 'The bound max κ_− ℓ_0 = 0.9294 < 1 refers specifically to our direct 1+1D spherical Hayward–Vaidya dynamical collapse integration up to the L_UV Israel–Darmois saturation threshold ρ_infl/ρ_Pl = 0.4094 < 0.41 (§6.3, App. E & L), halting continuous Poisson–Israel Hiscock–Konkowski null-flux blow-up; it is distinct from the stationary axisymmetric Kerr–Hayward bound κ_− ℓ_0 ≤ 0.6639 (a_* = 0 → 0.3486 at a_* = 0.5 → 0.09, with finite equatorial ring-core Kretschmann scalar K(0, π/2) ≤ 48/ℓ_Pl⁴) and charged RN–Hayward bound κ_−^{RN} ℓ_0 = 0.2614 < 1 (App. L).'
  },
  {
    marker: '[fn. 2]',
    anchorId: 'fn-2',
    section: '§7.3',
    title: 'Mutual Statistical & Theoretical Independence of Protocols P1–P6 From Cosmology, Horndeski, Core & Ansätze',
    text: 'Protocols P1–P6 probe logically disjoint physical sectors and are NEVER combined into a single global detection significance. Specifically: P1 (ULDM φ_osc + dual-clock) is independent of Horndeski screening and Hayward cores; P2 (10⁻¹⁴ kg SiO₂ Araki rate Γ_Araki = 1.18 s⁻¹ with sphere radius R_sph) depends only on benchmark η_Araki = 4/3 via κ_ψ and is independent of Companion Paper II cosmology, ULDM, and Hayward; P3 (LiteBIRD/SO r = 0.0123, DESI DR2) tests bounce/early-braiding cosmology independently of P1, P5, and P6; P4 (T_echo(ω) with barrier |T_bar| = 0.184 and assumed core wall R_core(ω)) depends only on the Hayward–RW cavity ansatz independently of ULDM and cosmology; P5 (CANNEX ΔP_Ch) tests the decoupled ℤ_2-protected Chameleon φ_Ch independently of cosmology, Horndeski (screened at 4.2 cm), IGRT clock calibration, Hayward, and ULDM; and P6 (HL-LHC / FCC-hh Φ_portal) tests the electroweak singlet portal independently of cosmology and Hayward cores.'
  },
  {
    marker: '[fn. 3]',
    anchorId: 'fn-3',
    section: '§2.1',
    title: 'Physical Interpretation of Non-Trivial Dixmier–Douady Class δ(P) ≠ 0 ∈ H³(M, ℤ)',
    text: 'Physically, a non-vanishing Dixmier–Douady class δ(P) ≠ 0 ∈ H³(M, ℤ) signals a topological projective-unitary gerbe obstruction—analogous to a Dirac magnetic-monopole or phase-winding defect across 2-spheres in spacetime—which prevents choosing a global smooth phase-consistent clock section across charts of M and induces path-dependent Berry curvature jumps. Restricting the present construction to δ(P) = 0 preserves global sections and single-valued S¹ transport, while any topological defect extension δ(P) ≠ 0 is tracked in OP-6.'
  }
];

export interface SplitBoundCdlRow {
  regime: string;
  scalingLaw: string;
  parameterAssumption: string;
  numericalBound: string;
}

export const TABLE_2_1_SPLIT_BOUND_CDL: SplitBoundCdlRow[] = [
  {
    regime: 'Parameterized Split Envelope f(c_DL) (Δm > 0)',
    scalingLaw: 'f(c_DL) = c_DL · (ℓ_Pl / ε_det)² exp(−Δm δr_eff)',
    parameterAssumption: 'Sensitivity window c_DL ∈ [10⁻⁴, 10⁴] around detector width ε_det = 1 μm & buffer δr_eff [120, 121] (Fig. 13)',
    numericalBound: 'f(c_DL) < 10⁻³⁰ (bounded across [10⁻⁴, 10⁴])'
  },
  {
    regime: 'Massless Optical Cavity (Δm → 0)',
    scalingLaw: 'O((ε_det/δr_eff)^p), p ≥ 4 regulated by ω_min ~ c/L_cav',
    parameterAssumption: 'Macroscopic bench cavity L_cav = 1.0 cm (ω_min ≈ 3.0 × 10¹⁰ rad/s), ratio 10⁻³ (Fig. 13)',
    numericalBound: '< 10⁻¹² leakage'
  },
  {
    regime: 'KAGRA 3 km High-Finesse Cavity',
    scalingLaw: 'ω_min ~ π c / (F L_cav) supporting broadband QRPN inside N',
    parameterAssumption: 'L_cav = 3 km, finesse F ~ 1500, 20 K cryogenic sapphire mirrors',
    numericalBound: 'ω_min ≈ 210 rad/s (~33 Hz)'
  },
  {
    regime: 'Crossed-Product Upgrade Bridge',
    scalingLaw: 'Type II_∞ factor A(V) ⋊ ℝ with canonical trace Tr̂(a e^{−h/T}) [36]',
    parameterAssumption: 'Eliminates c_DL ambiguity on Killing/stationary horizons; full 3+1 Dirac tracked in OP-2',
    numericalBound: 'c_DL-independent canonical trace'
  }
];

export interface CtConstraintRow {
  quantity: string;
  constraintInEq31: string;
  observationalChannel: string;
  quantitativeLimit: string;
}

export const TABLE_3_1_CT_CONSTRAINTS: CtConstraintRow[] = [
  {
    quantity: 'Tensor Propagation Speed c_T',
    constraintInEq31: 'G_{4,X} = 0, G_5 = 0 ⇒ F_T = G_T = M̄_Pl² (Type Ia Horndeski [25])',
    observationalChannel: 'GW170817 / GRB170817A arrival delay (+1.74 s over 40 Mpc) [29, 77]',
    quantitativeLimit: '|c_T/c − 1| < 10⁻¹⁵ (IGRT exact c_T ≡ c)'
  },
  {
    quantity: 'KYY Tensor Stability Positivity',
    constraintInEq31: 'G_T/M̄_Pl² = F_T/M̄_Pl² = 1 > 0 across all FLRW & spherical interiors',
    observationalChannel: 'No tensor ghost or gradient instability up to UV bounce / TOV stars',
    quantitativeLimit: 'G_T > 0, F_T > 0 everywhere'
  },
  {
    quantity: 'Scalar Kinetic / Sound Positivity',
    constraintInEq31: 'G_S = 1 + 6γ H ψ̇/Λ_3³ > 0, F_S = 1 + 2γ(ψ̈ + 2Hψ̇)/Λ_3³ > 0',
    observationalChannel: 'Davies–Melville–Noller + screened interior c_{s,r}², c_{s,Ω}² ∈ (0, 1]',
    quantitativeLimit: '0 < c_s² ≤ 1 (subluminal, ghost-free)'
  },
  {
    quantity: 'Inhomogeneous GW–EM Shapiro Delay',
    constraintInEq31: 'Type Ia Vainshtein voids (Z_ψ ~ 1) vs. halo filaments (Z_ψ ≫ 1)',
    observationalChannel: 'Differential multimessenger Shapiro travel time along sightlines [77]',
    quantitativeLimit: '|Δt_Shapiro| < 10⁻¹¹ s ≪ 1.7 s'
  }
];

export interface AcceleratedClockBoundRow {
  regime: string;
  accelerationOrBath: string;
  predictedDeviation: string;
  experimentalFloorAndStatus: string;
}

export const TABLE_4_2_ACCEL_CLOCK_BOUNDS: AcceleratedClockBoundRow[] = [
  {
    regime: 'Inertial Geodesic (Pure / ε-Reg. State)',
    accelerationOrBath: 'a = 0 (T_U = 0, σ_1^(bos) → 1, E_mod^(smooth) = ℏω_0)',
    predictedDeviation: 'dτ_IGRT / dτ_GR = 1 identically (exact inertial equivalence)',
    experimentalFloorAndStatus: 'Matches GPS (< 2×10⁻¹⁶ fractional sync), Gravity Probe A & Galileo redshifts identically'
  },
  {
    regime: 'Terrestrial Optical Lattice (1g) & BBR',
    accelerationOrBath: 'a = 9.81 m/s² (T_U = 3.98×10⁻²⁰ K; ⁸⁷Sr/¹⁷¹Yb 1.77 eV) + 300 K BBR',
    predictedDeviation: 'δτ/τ_GR = −½(2π k_B T_U/(ℏω_0))² ≈ −7.4×10⁻⁴⁷; BBR Δν/ν ≈ −4.8×10⁻¹⁵ (⁸⁷Sr) [83, 84, 106]',
    experimentalFloorAndStatus: 'Consistency check only (29 orders below 10⁻¹⁸–10⁻¹⁹ optical-clock floor [106]; NOT a falsifier)'
  },
  {
    regime: 'Bailey Muon Storage Ring & Mössbauer Rotor',
    accelerationOrBath: 'a ≈ 1.0 × 10¹⁸ m/s² (CERN μ⁺/μ⁻, γ = 29.3) [125]; rotor a ~ 10⁵–10⁶ m/s²',
    predictedDeviation: 'δτ/τ_GR ≈ −2.2×10⁻²⁸ (Bailey for ω_0 ~ m_μ c²/ℏ); rotor δτ/τ_GR ~ −10⁻⁴⁴',
    experimentalFloorAndStatus: 'Consistent with Bailey clock-hypothesis bound < 10⁻³ [125] & Mössbauer rotor < 10⁻¹⁵ (Fig. 14)'
  },
  {
    regime: 'Unruh–DeWitt & Heavy-Ion Saturation (a_*)',
    accelerationOrBath: 'a → a_* = cω_0 (~10²⁴ m/s² optical); self-consistent ω_0 ≫ a/c gives 1 − r ~ 2e^{−x}',
    predictedDeviation: 'dτ_IGRT/dτ_GR = [1 + (a/a_*)²]^{−1/2} (smooth quadrature saturation)',
    experimentalFloorAndStatus: 'No corner singularity at a_*; astrophysical / near-horizon regime beyond current storage rings'
  },
  {
    regime: 'Cryogenic 5 GHz Qubit Tomography & Resonator (Eq. O.1)',
    accelerationOrBath: 'ω_0 = 2π×5 GHz (ℏω_0/k_B = 0.2400 K), T = 50–200 mK (P_1 = 0.817%–23.15%; x = 4.80–1.20)',
    predictedDeviation: 'F_Q(T) = tanh²(x/2) = 0.9676 (50 mK), 0.2883 (200 mK); bosonic Var(n̂) = 1/[4 sinh²(x/2)] = 0.00837 → 0.6170; qubit σ_1^(qubit) = 0.4320 → 0.5061 (frequency shift retracted)',
    experimentalFloorAndStatus: 'Existing transmon data rule out naive >2× speedup (P_1(50 mK) ≈ 0.8%–2% gives zero rate jump); Eq. (O.1) tests Ramsey visibility V = √F_Q & resonator Var(n̂)'
  }
];

export interface ProtocolOperationalRow {
  protocol: string;
  precisionAndSystematics: string;
  blindAnalysisAndDataPlan: string;
  collaborationScope: string;
  costAndFundingStatus: string;
  publicationPlan: string;
}

export const TABLE_7_4_PROTOCOLS_OPERATIONAL: ProtocolOperationalRow[] = [
  {
    protocol: 'P1 (Dual-Clock + IPTA 2:1)',
    precisionAndSystematics: 'Precision: Δβ_eff > 3 × 10⁻¹⁰, joint ratio 2.00 ± 0.08 (15 yr, Δf_15yr ≈ 2.1 nHz). Systematics: JILA/BACON optical flicker (Al⁺/Yb/Sr ≲ 10⁻¹⁸) [106], random-walk drift, TT(BIPM), JPL DE440 vs DE441 ephemeris (0.1–0.3 nHz), H-maser White Rabbit common-mode, stochastic Centers et al. amplitude [134], galactic Δf/f ~ 10⁻⁶, IPTA DR3 f⁻¹³/³ red noise.',
    blindAnalysisAndDataPlan: 'Blinded frequency-injection offset on synthetic 6.4/12.8 nHz dual-clock + IPTA TOA residuals; public FITS/HDF5 cross-PSD & MCMC scripts under CC-BY-4.0 / Apache-2.0.',
    collaborationScope: 'IPTA/NANOGrav pulsar timing consortia + PTB/JILA/RIKEN optical lattice clock links.',
    costAndFundingStatus: 'Incremental archival analysis (~0.2–0.5 M USD equivalent computing & link coordination); unfunded external collaboration proposal.',
    publicationPlan: 'Companion Paper II (§7.2–§7.3, App. F) + joint IPTA–optical clock analysis note.'
  },
  {
    protocol: 'P2 (10⁻¹⁴ kg SiO₂ Interferometer)',
    precisionAndSystematics: 'Precision: Γ_Araki = 1.18 s⁻¹ vs. 0.05 s⁻¹ UHV/BBR ceiling at sphere radius R_sph = 1.028 μm (distinct from DP nuclear R_0^(nuc)) [103], Δx = 180 nm, benchmark η_Araki = 4/3. Systematics: P < 10⁻¹³ mbar gas (0.021 s⁻¹), T < 4 K BBR (0.012 s⁻¹), internal phonon heating, UV charge (0.004 s⁻¹), seismic/recoil (0.013 s⁻¹); ~5–8 orders beyond current optomechanics.',
    blindAnalysisAndDataPlan: 'Hardware-blinded free-fall phase readout (< 1 mrad lock) comparing dark diamagnetic/Paul-trap runs at Δx = 100 vs. 180 nm (separating DP u² vs CSL plateau); open visibility histograms on Zenodo.',
    collaborationScope: 'Cryo-UHV levitated optomechanics & 10-m VLBAI / macro-quantum consortium (2030–2038).',
    costAndFundingStatus: 'Next-gen cryogenic UHV apparatus (~5–15 M EUR greenfield/upgrade); speculative long-term roadmap, unfunded.',
    publicationPlan: 'Companion Paper II + dedicated quantum-metrology experimental proposal.'
  },
  {
    protocol: 'P3 (B-Modes, H_0 & DESI DR2)',
    precisionAndSystematics: 'Precision: σ(r) ≈ 0.0010 targeting r = 0.0123 (canonical f_NL^{eq} = −4.38 vs DBI O(1/c_s²); n_T undetectable by LiteBIRD), H_0 = 70.74 ± 0.70. Systematics: CMB foreground delensing (A_lens → 0.15), ACT DR6 / SPT-3G high-ℓ damping tails [113, 114, 132, 133], BAO reconstruction.',
    blindAnalysisAndDataPlan: 'External blinded CLASS/hi_class likelihood runs (OP-1) locking (f_EDE, θ_i) prior to unblinding Planck PR4 + ACT DR6 + SPT-3G + unbinned DESI DR2; public Cobaya chains.',
    collaborationScope: 'Simons Observatory, LiteBIRD, DESI, ACT/SPT external cosmology analysis teams.',
    costAndFundingStatus: 'Computing allocation only (< 0.1 M USD CPU/cluster time using public survey releases); unfunded archival program.',
    publicationPlan: 'Companion Paper II cosmology release + external CLASS/Cobaya validation paper.'
  },
  {
    protocol: 'P4 (GW Echoes T_echo(ω))',
    precisionAndSystematics: 'Precision: |T_bar|² = 0.0338 (|T_bar| = 0.184) + assumed core wall R_core(ω); interior single-pass SNR_local = 9.2 ⇒ Z_global = 8.57σ (1D) / 8.20σ (phase-marginalized) for N_trials = 280; exterior double-pass SNR_local ≈ 1.7 (unobservable). Systematics: LVK O3 limits O(1) [110, 136], 2% amp / 2° phase cal, KAGRA thermal noise, ~8–12% spin scatter; 3+1D NR (OP-5) mandatory.',
    blindAnalysisAndDataPlan: 'Blinded SEOBNRv5-IGRT echo injections into LVK O4/O5 & 3G mock data challenges with pre-registered BayesWave logB > 5 veto; public Bilby/PyCBC waveform plugin.',
    collaborationScope: 'LIGO–Virgo–KAGRA ringdown group, Cosmic Explorer & Einstein Telescope 3G science teams.',
    costAndFundingStatus: 'Waveform modeling & cluster injection budget (~0.2 M USD); relies on existing O5 / planned 3G facilities.',
    publicationPlan: 'Companion Paper II + blinded LVK–KAGRA mock-data challenge methodology paper.'
  },
  {
    protocol: 'P5 (CANNEX Chameleon Force)',
    precisionAndSystematics: 'Precision: ΔP_Ch ~ 10⁻¹⁰–2 × 10⁻⁹ N/m² vs. 10⁻¹¹–10⁻¹² N/m² design goal (published limits weaker; 10 μm–1 cm) [104, 105]. Systematics: Burrage–Sakstein atom-interferometry/torsion tension, Kelvin-probe electrostatic subtraction, < 0.1 nm RMS piezo parallelism, Casimir thermal subtraction.',
    blindAnalysisAndDataPlan: 'Salt-added / blind pressure-offset calibration across Au-coated SiC plate separations d ∈ [10 μm, 1 cm]; raw force-vs-distance tables archived in open repository.',
    collaborationScope: 'CANNEX Vienna / TU Wien parallel-plate metrology & short-range gravity teams (2026–2030).',
    costAndFundingStatus: 'Piggybacks on funded CANNEX upgrade runs (~0.3–0.8 M EUR dedicated shield/run time); theory team unfunded.',
    publicationPlan: 'Companion Paper II (§7.3) + short-range Fifth-Force phenomenology note.'
  },
  {
    protocol: 'P6 (HL-LHC Portal & Eq. O.1 Lab)',
    precisionAndSystematics: 'Precision: HL-LHC κ_V = cos θ_H, δσ_Zh^(tree) = −sin²θ_H ∈ [−0.16%, −0.64%] (1-loop −5.56×10⁻⁵) & σ(gg→Φ→hh/VV) = 0.0022–0.0087 fb (<0.5σ direct HL-LHC at 3000 fb⁻¹; 100 TeV FCC-hh target); Qubit F_Q(50 mK) = 0.9676 (V = 0.9837) → 200 mK 0.2883 (V = 0.5370) & bosonic Var(n̂). Systematics: ATLAS/CMS 1.8 TeV Run-2 bounds, ⟨μ⟩ = 200 pileup, qubit T_eff vs T_fridge.',
    blindAnalysisAndDataPlan: 'Collider: Signal-region blinding in m_{hh/VV} ∈ [1.66, 2.02] TeV + MadGraph5/Delphes cards public; Qubit: blind Ramsey-visibility / tomography F_Q & resonator photon-variance runs.',
    collaborationScope: 'ATLAS/CMS exotic diboson/di-Higgs groups (2030–2041) & circuit-QED dilution-fridge labs (2026–2029).',
    costAndFundingStatus: 'HL-LHC existing facility (theory MC ~0.05 M USD); tabletop 5 GHz qubit tomography/resonator ~0.15 M USD existing fridge time, unfunded.',
    publicationPlan: 'Core Paper I (§4.2 & App. O Eq. O.1) for qubit/resonator F_Q/Var(n̂); Companion Paper II for HL-LHC Φ_portal.'
  }
];

export interface ProtocolIndependenceRow {
  protocol: string;
  cosmologyDep: string;
  horndeskiDep: string;
  igrtCoreDep: string;
  haywardDep: string;
  uldmDep: string;
}

export const TABLE_7_5_PROTOCOL_INDEPENDENCE: ProtocolIndependenceRow[] = [
  {
    protocol: 'P1 (2:1 Clock–PTA)',
    cosmologyDep: 'Independent (late-time local galactic halo f_DM ≤ 0.02)',
    horndeskiDep: 'Independent (common redshift cancels; generic quadratic ULDM Δβ_eff signature, not uniquely IGRT)',
    igrtCoreDep: 'Independent of Eq. (4.1) calibration (tests spectral ULDM φ_osc)',
    haywardDep: 'Only assumes Ω_rem h² = 0.1170 budget; PTA 2:1 test is independent',
    uldmDep: 'Direct test of spectral ULDM φ_osc (2.65 × 10⁻²³ eV)'
  },
  {
    protocol: 'P2 (10⁻¹⁴ kg SiO₂)',
    cosmologyDep: 'Independent (tabletop UHV decoherence)',
    horndeskiDep: 'Independent (screened at laboratory scales; probes linear κ_ψ)',
    igrtCoreDep: 'Tests Prop. 3.2 κ_ψ = ℏc ℓ_Pl/(12π) via η_Araki = 4/3 benchmark; independent of Eq. (4.1)',
    haywardDep: 'Independent (zero BH core dependence)',
    uldmDep: 'Independent (zero ULDM dependence)'
  },
  {
    protocol: 'P3 (B-Modes / H_0 / DESI)',
    cosmologyDep: 'Direct test of Companion Paper II cosmology (r = 0.0123, f_EDE = 0.148; does not solve Hubble tension)',
    horndeskiDep: 'Probes early-braiding Horndeski G_3 + L_UV bounce sector',
    igrtCoreDep: 'Independent of Core Eq. (4.1) and Eq. (O.1)',
    haywardDep: 'Independent (primordial perturbation sector)',
    uldmDep: 'Independent (2% ULDM enters Ly-α/T(k) at sub-4% level only)'
  },
  {
    protocol: 'P4 (GW Echoes T_echo(ω))',
    cosmologyDep: 'Independent (astrophysical BBH ringdown distances only)',
    horndeskiDep: 'Independent of infrared Horndeski braiding (c_T ≡ c)',
    igrtCoreDep: 'Independent of Eq. (4.1) clock calibration',
    haywardDep: 'Direct test of assumed Hayward–RW barrier |T_bar| = 0.184 + imposed core wall R_core(ω)',
    uldmDep: 'Independent (zero ULDM dependence)'
  },
  {
    protocol: 'P5 (CANNEX Chameleon)',
    cosmologyDep: 'Independent (10 μm–1 cm laboratory vacuum plates)',
    horndeskiDep: 'Independent (Galileon Z_ψ = 7.05 × 10¹⁴ decoupled at 4.2 cm)',
    igrtCoreDep: 'Independent of Eq. (4.1) time mechanism (does NOT test IGRT core)',
    haywardDep: 'Independent (zero BH core dependence)',
    uldmDep: 'Independent (zero ULDM dependence)'
  },
  {
    protocol: 'P6 (HL-LHC) & Core Eq. (O.1)',
    cosmologyDep: 'Independent (TeV collider / 50–200 mK dilution refrigerator)',
    horndeskiDep: 'Independent (ℤ_2 portal / SU(2) qubit trace & bosonic resonator)',
    igrtCoreDep: 'HL-LHC tests A_F^{H11} Φ_portal (σ = 0.0022–0.0087 fb direct / κ_V); Qubit Eq. (O.1) F_Q(T) & resonator Var(n̂) directly probe Eq. (4.1)',
    haywardDep: 'Independent (zero BH core dependence)',
    uldmDep: 'Independent (zero ULDM dependence)'
  }
];

export interface OpenProblemTableRow {
  code: string;
  scope: string;
  currentLimitation: string;
  externalValidationRoadmap: string;
}

export const TABLE_8_5_OPEN_PROBLEMS: OpenProblemTableRow[] = [
  {
    code: 'OP-1',
    scope: 'Companion Paper II Cosmology (Ch. 7, App. K, O)',
    currentLimitation: 'Uses compressed N_data = 64 dataset (ΔAIC = −1.84, Δln Z = +1.42) rather than unbinned high-ℓ damping tails.',
    externalValidationRoadmap: 'Run full external CLASS / hi_class chains against unbinned Planck PR4, ACT DR6 [113], SPT-3G [114], DESI DR2 [74], and Pantheon+/DES-Y5.'
  },
  {
    code: 'OP-2',
    scope: 'Core Quantum Constraints (Ch. 2, 5, App. D, P)',
    currentLimitation: '3+1 BFV–BRST checked numerically on truncations; split N retains nuclearity constant c_DL.',
    externalValidationRoadmap: 'Prove non-perturbative 3+1 inhomogeneous Dirac ordering closure, upgrade N → Type II_∞ A(V) ⋊ ℝ [36], and generalize M ≫ 2 QRF backreaction.'
  },
  {
    code: 'OP-3',
    scope: 'Core Clock Calibration (§4.1–§4.3, §8.3, App. D)',
    currentLimitation: 'Breaks at Šafránek rank-changing boundaries / Lindblad decoherence [92]; E_mod^(smooth) borrows Fermi–Walker a.',
    externalValidationRoadmap: 'Extend calibration across rank-changing trajectories & open Lindblad dissipation; derive T_U ab initio; run 50–200 mK tomography F_Q(T) and bosonic resonator Var(n̂) tests (Eq. O.1).'
  },
  {
    code: 'OP-4',
    scope: 'NCG Spectral Ansatz & GW Injections (§6.2–§6.3, App. L)',
    currentLimitation: 'A_F^{H11} fixes (c_w, c_s, Φ_portal) as ansatz weights without full Seeley–DeWitt proof [119, 135].',
    externalValidationRoadmap: 'Compute full a_0, a_2, a_4 heat-kernel matching + fermion doubling; perform blinded Bilby/PyCBC LVK–KAGRA SEOBNRv5-IGRT echo injections [110, 118, 136].'
  },
  {
    code: 'OP-5',
    scope: 'Strong-Field & 2026–2041 Experiments (§3.4, §6.3, §7.3)',
    currentLimitation: 'Hayward saturation uses 1+1D Israel–Darmois gluing and slow-spin 1D QES; TOV/LLR static.',
    externalValidationRoadmap: 'Mandatory before any echo claim: execute full 3+1D NR BSSNOK/CCZ4 binary Hayward + Galileon mergers, non-static N-body/LLR fits, MadGraph/Delphes, and 2026–2041 runs P1–P6.'
  },
  {
    code: 'OP-6',
    scope: 'Twisted PU(H) Bundle Sectors (§2.1, [fn. 3])',
    currentLimitation: 'Restricted to trivial Dixmier–Douady sector δ(P) = 0 ∈ H³(M, ℤ) with global smooth sections.',
    externalValidationRoadmap: 'Formulate twisted-K-theory / gerbe bundle gluing for non-trivial δ(P) ≠ 0 sectors (monopole/wormhole obstructions) without spoiling flat S¹ synchronization.'
  }
];
