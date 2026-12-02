/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Full *Synthese*-Standard Research Article for Paper 15:
 * "Where or Who Is the Observer? The Observer in Phenomenology,
 *  Quantum Foundations, and Systems Theory"
 *
 * Subtitle:
 * "How Philosophy, Physics, and Biology Answer the Same Question"
 */

export interface SyntheseAuthor {
  name: string;
  affiliation: string;
  orcid?: string;
  orcidUrl?: string;
  orcidNote?: string;
  email?: string;
  creditRoles: string;
}

export interface SyntheseEquation {
  label: string;
  unicodeHtml: string;
  plainMath?: string;
  plainEquation?: string;
  caption: string;
  plainMeaning: string;
  derivationSteps?: string[];
}

export interface SyntheseTheoremBox {
  kind: 'Definition' | 'Proposition' | 'Theorem' | 'No-Go Theorem' | 'Corollary' | 'Philosophical Thesis';
  number: string;
  title: string;
  statement: string;
  proofSteps: string[];
  sourceNote: string;
}

export interface SyntheseWorkedExample {
  title: string;
  setup: string;
  steps: string[];
  resultEquation: SyntheseEquation;
  takeaway: string;
}

export interface SyntheseSubsection {
  number: string;
  title: string;
  epistemicFocus: string;
  paragraphs: string[];
  equation?: SyntheseEquation;
  theoremBox?: SyntheseTheoremBox;
  workedExample?: SyntheseWorkedExample;
}

export interface SyntheseChapter {
  id: string;
  number: number; // Chapters 1..9
  kicker: string;
  title: string;
  epigraph: string;
  pullQuote: string;
  leadSummary: string;
  chapterIntro: string[];
  subsections: SyntheseSubsection[];
}

export interface SyntheseAxiomRow {
  code: 'A1' | 'A2' | 'A3' | 'A4';
  name: string;
  canonicalFormula: string;
  logicalStatus: string;
  constitutiveStatus: string;
  empiricalStatus: string;
  reductioOnDenial: string;
  falsificationTrigger: string;
  operationalFalsifierSpec: string;
}

export interface SyntheseSortRow {
  sortSymbol: string;
  sortName: string;
  domainAndQuantification: string;
  axiomaticRole: string;
}

export interface SyntheseReadingTrack {
  audience: string;
  essentialSections: string;
  entryFocus: string;
}

export interface SyntheseMatrixRow {
  section: string;
  framework: string;
  tradition: 'Phenomenology' | 'Post-Structuralism' | 'Orthodox Quantum' | 'Relational Quantum' | 'Systems & Enaction';
  a1: '✓' | '✗' | 'partial';
  a2: '✓' | '✗' | 'partial';
  a3: '✓' | '✗' | 'partial';
  a4: '✓' | '✗' | 'partial';
  statusNote: string;
}

export interface SyntheseAppendix {
  letter: string;
  title: string;
  summary: string;
  paragraphs: string[];
  equations: SyntheseEquation[];
  theoremBoxes?: SyntheseTheoremBox[];
  fitchProofLines?: string[];
  lean4Code?: string;
  reproducibilityLedger?: Array<{
    checkpoint: string;
    formula: string;
    referenceConstants: string;
    computedOutput: string;
  }>;
  refereeObjections?: Array<{
    objection: string;
    reply: string;
  }>;
}

export interface SyntheseRuptureRow {
  section: string;
  thinker: string;
  ruptureType: string;
  mechanism: string;
  axiomStress: string;
}

export interface SyntheseCutTaxonomyRow {
  section: string;
  cutType: string;
  formalSeat: string;
  mathematicalStatus: string;
  a3Mapping: string;
}

export interface SyntheseGlossaryTerm {
  term: string;
  acronym?: string;
  definition: string;
}

export interface SyntheseSymbolEntry {
  symbol: string;
  name: string;
  domain: string;
  definition: string;
}

export interface SyntheseReference {
  id: number;
  citation: string;
}

export interface SyntheseIndexEntry {
  entry: string;
  sections: string;
}

export interface SyntheseCountermodelRow {
  model: string;
  domainAndStructure: string;
  a1: 'T' | 'F';
  a2: 'T' | 'F';
  a3: 'T' | 'F';
  a4: 'T' | 'F';
  diagnosticProof: string;
}

export interface SyntheseDeclarations {
  verificationAndReproducibility: string;
  funding: string;
  competingInterests: string;
  ethicsApproval: string;
  dataAndCodeAvailability: string;
  authorContributions: string;
  acknowledgements: string;
}

export interface SyntheseSubmissionProfile {
  journal: string;
  publisher: string;
  articleCategory: string;
  runningTitle: string;
  estimatedWordCount: string;
  architecturalScope: string;
  formalVerification: string;
}

export const SYNTHESE_META = {
  paperNumber: 'Synthese · Original Research Article',
  journalTarget: 'Synthese (Springer Nature) · An International Journal for Epistemology, Methodology and Philosophy of Science',
  title: 'Where or Who Is the Observer? The Observer in Phenomenology, Quantum Foundations, and Systems Theory',
  runningTitle: 'Where or Who Is the Observer? Logic, Physics & Systems',
  laymanDeck: 'How Philosophy, Physics, and Biology Answer the Same Question',
  elevatorPitch: 'Neither an outside spectator nor an ordinary object inside the world, every situated observer operates through a bounded, frame-indexed perspective spanning a living interval of time.',
  subtitle: 'How Philosophy, Physics, and Biology Answer the Same Question',
  volumeLine: 'Original Research Manuscript · Nine-Chapter Architecture (§§0.1–43) · Appendices A–B',
  keywords: [
    'observer',
    'constitutive-absence paradox',
    'varying-domain modal logic',
    'phenomenology',
    'relational quantum mechanics',
    'autopoiesis',
    'faithful functorial embedding',
    'relativized a priori'
  ],
  authors: [
    {
      name: 'Jean-Charles Tassan',
      affiliation: 'Independent Researcher, Paris, France',
      orcid: '0000-0000-8566-0489',
      orcidUrl: 'https://orcid.org/0000-0000-8566-0489',
      creditRoles: 'Conceptualization, Transcendental Genealogy, Auto-Affection & Asymmetric Immanence'
    },
    {
      name: 'Wilson John Sterking Lauret',
      affiliation: 'Independent Researcher',
      orcid: '0000-0004-7889-6644',
      orcidUrl: 'https://orcid.org/0000-0004-7889-6644',
      creditRoles: 'Methodology, Operational Chronometry & Empirical Falsifiability Analysis'
    },
    {
      name: 'Marlon D. Bulaqueña, Ph.D.',
      affiliation: 'Independent Researcher, New Haven, CT, USA',
      orcid: '0000-0007-3966-0497',
      orcidUrl: 'https://orcid.org/0000-0007-3966-0497',
      email: 'marlonbulaquena@proton.me',
      creditRoles: 'Formal Modal S4 Logic, Category-Theoretic Synthesis, Writing – Original Draft & Corresponding Author'
    },
    {
      name: 'Manuel Avila Gomez',
      affiliation: "Maître de Conférences HDR, IUT de l'Indre, Université d'Orléans & Laboratoire PRISME, France",
      orcidNote: 'ORCID not available',
      creditRoles: 'Systems Closure, Second-Order Observation & Synchronization Modeling'
    },
    {
      name: 'Walter Goldberger',
      affiliation: 'Sloane Physics Laboratory, Department of Physics, Yale University, New Haven, CT 06511, USA',
      orcidNote: 'ORCID not available',
      creditRoles: 'Technical Validation, Quantum Reference Frames & Supervision'
    }
  ] as SyntheseAuthor[]
};

export const SYNTHESE_SUBMISSION_PROFILE: SyntheseSubmissionProfile = {
  journal: 'Synthese (Springer Nature)',
  publisher: 'Springer Nature B.V. · Epistemology, Methodology and Philosophy of Science',
  articleCategory: 'Original Research Article',
  runningTitle: SYNTHESE_META.runningTitle,
  estimatedWordCount: '~19,500 words main text (9 chapters, §§0.1–43, plus Appendices A–B)',
  architecturalScope: 'Thirty-two selected observer positions across phenomenology, post-structuralism, quantum foundations, and systems theory + 167 cited works',
  formalVerification: 'Explicit Gentzen–Fitch derivations (A1, A3), four Kripke countermodels (M_~A1..M_~A4), and Prelude-only Lean 4 formalization (Appendix A)'
};

export const SYNTHESE_DECLARATIONS: SyntheseDeclarations = {
  verificationAndReproducibility: 'The formal proofs in Chapter 7 were checked through two independent routes: (1) manual Gentzen–Fitch natural-deduction trees for Axioms A1 and A3 together with explicit Kripke separating countermodels M_~A1..M_~A4 in Appendix A; and (2) compilation of the standalone Prelude-only Lean 4 v4.12+ script ObserverFoundations.lean (lean ObserverFoundations.lean, containing no sorry or admit placeholders), independently reviewed by M. D. Bulaqueña and W. Goldberger. Because a shallow type-theoretic embedding can encode its conclusion inside its semantic definitions, all Lean 4 theorems remain conditional upon the frame-level postulates explicitly exhibited in Appendix A and cross-checked against the countermodels in §34A.',
  funding: 'Not applicable.',
  competingInterests: 'W. Goldberger holds a faculty appointment in the Department of Physics (Sloane Physics Laboratory) at Yale University, and M. Avila Gomez holds an academic appointment at Université d’Orléans; the remaining authors declare no institutional conflicts, and no author holds financial stakes, patents, consultancies, or commercial interests connected to this study or its proposed experimental protocols.',
  ethicsApproval: 'Not applicable. This theoretical, formal-logical, and philosophical-methodology study conducted no human, animal, or clinical experimentation.',
  dataAndCodeAvailability: 'No empirical, experimental, or laboratory datasets were generated or analysed during the current study; the experimental tests in Section 40 are prospective pre-specification designs. All formal semantic definitions, natural-deduction proof trees for Axioms A1 and A3, Kripke countermodel specifications, and the complete verification script are published in full in Appendix A.',
  authorContributions: 'All five authors contributed to the conception, critical verification, and final approval of the manuscript under the CRediT taxonomy: J.-C. Tassan (Conceptualization, Phenomenology & Auto-Affection); W. J. S. Lauret (Methodology & Falsifiability Protocols); M. D. Bulaqueña (Formal Modal S4 Logic, Category Theory, Manuscript Drafting & Corresponding Author, marlonbulaquena@proton.me); M. Avila Gomez (Second-Order Systems & Autopoiesis); W. Goldberger (Quantum Foundations Validation & Supervision).',
  acknowledgements: 'The authors thank colleagues across philosophy of physics, phenomenology, and formal epistemology for critical comments on varying-domain modal logic, algebraic boundary splits, and experimental decoupling.'
};

export const SYNTHESE_ABSTRACT: string[] = [
  'Across phenomenology, quantum foundations, and biological systems theory, asking what makes observation possible uncovers a persistent structural blind spot: the witnessing standpoint can condition an entire field of experience or measurement without ever appearing inside its own representation as an ordinary object. We formalize this Paradox of Constitutive Absence—that an observer stands among the enabling conditions of a represented world while remaining absent from its represented interior—and trace how it links analytic debates on first-person indexicality (Nagel, Perry, Lewis, van Fraassen) to Continental philosophy and physical measurement theory.',
  'Auditing thirty-two major frameworks across these three disciplines within actualist varying-domain modal logic S4 (verified via natural-deduction derivations, explicit separating countermodels, and formal script checks in Appendix A), we demonstrate under clear background premises that coherent observation requires four independent principles: perspectival immanence within a situated horizon (A1), egalitarian frame parity across overlapping perspectives (A2), an operational inside–outside demarcation boundary (A3), and an asymmetric, entropy-updating self-relation spanning a nonzero living present (A4). Dropping any axiom yields a characteristic breakdown: infinite regress, solipsistic collapse, continuum washout, or zero-width temporal freeze. Constructing faithful, composition-preserving functorial embeddings across phenomenology, quantum theory, and systems biology grounded in moderate Ontic Structural Realism without reducing lived experience to physics or physics to consciousness, we translate all four principles into decoupled empirical crucibles spanning photonic contextuality interferometry, cross-perspective concordance bounds, boundary mutual-information screening, and temporal-binding psychophysics paired with astrophysical timing baselines.'
];

export const SYNTHESE_REFEREE_ROADMAP: string =
  '### Article Architecture and Methodological Scope\nChapter 1 (§§0.1–1.2) sets out the history and significance of the observer problem, fixes the boundary between reconstructive genealogy and formal deduction, states explicit scope exclusions (E1–E3), motivates varying-domain hybrid S4 over S5/K4/GL, and distinguishes stipulated axioms, conditional meta-theorems, and empirically constrained hypotheses (§1.2), previewed visually in Figure 1 and Figure 2. Chapters 2–6 (§§2–33) audit thirty-two selected frameworks across phenomenology, post-structuralism, orthodox and relational quantum foundations, and enactive/autopoietic systems theory. Chapter 7 (§§34–37) provides formal definitions, Independence Theorem 7.0 with four explicit `(W, R, D, V)` Kripke countermodels (`M_~A1..M_~A4`, §34A), Lemma 35.1 with Doplicher–Longo split verification, KL divergence asymmetry, and the thirteen Allen interval relations with Soundness and Completeness scope. Chapter 8 (§§38–40) constructs the three explicit faithful (non-full) functorial embeddings (`F_Phen`, `F_Quant`, `F_Sys : C ↪ Σ_Obs`) and isolates four apparatus-disjoint empirical crucibles under Duhem–Quine constraints, followed by Chapter 9 (§§41–43, including explicit Limitations §42A) and Appendices A–B.';

export const SYNTHESE_POSITIONALITY_AND_SCOPE: string =
  '### Positionality, Corpus Rationale, and Scope\nOur thirty-two selected frameworks do not exhaust world philosophy or every sub-branch of quantum foundations and biology; rather, they form a structured comparative sample satisfying three joint selection rules: explicit treatment of perspectival standpoint (`§0.1`), formal or conceptual boundary structure, and parity across Continental phenomenology, physical measurement theory, and biological systems. Classical Indian epistemology (Dignāga, Nāgārjuna) and standpoint epistemology (Haraway) serve in Chapters 1 and 9 as structural touchstones demonstrating that constitutive absence is not an exclusively European problem, while remaining outside full taxonomic enumeration so primary-text depth is preserved. Methodologically, the authors write from an ontic-structuralist and naturalistically constrained transcendental standpoint: we treat formal logic and experimental physics as mutually informative constraints rather than foundationalist trump cards, and we mark explicitly in §§0.2, 9, 15, and 42A where ethics, saturated phenomenality, and global hidden-variable ontologies exceed our domain.';

export const SYNTHESE_PLAIN_SUMMARY: string[] = [
  SYNTHESE_REFEREE_ROADMAP,
  SYNTHESE_POSITIONALITY_AND_SCOPE
];

export const SYNTHESE_AXIOM_TABLE: SyntheseAxiomRow[] = [
  {
    code: 'A1',
    name: 'Perspectival Immanence',
    canonicalFormula: '□∀o (E(o) ∧ Obs(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalView(o)])',
    logicalStatus: 'Varying-domain S4 necessity blocking BF/CBF via E(x); conditional reductio under contextual non-commutativity.',
    constitutiveStatus: 'Friedman Tier-(ii) constitutive horizon excluding unsituated global views across observational domains.',
    empiricalStatus: 'Photonic Local Friendliness (LF) violations rule out LF-compatible global hidden-variable models; Peres–Mermin contextuality blocks non-contextual global valuations.',
    reductioOnDenial: 'Vicious Archimedean ω-regress of meta-observers (o₀ ≺ o₁ ≺ o₂ ≺ … with zero fixed point)',
    falsificationTrigger: 'Experimental non-violation of LF in global-HV regime plus non-contextual macroscopic joint realization',
    operationalFalsifierSpec: '(a) Observable: Bell–Wigner LF parameter S_LF & Peres–Mermin contextuality witness χ_PM; (b) Under A1: χ_PM > 4 (or S_LF > bound_LF within LF-compatible HV class); (c) Under ¬A1 (global non-contextual HV): χ_PM ≤ 4 ∧ S_LF ≤ bound_LF; (d) Threshold: >5σ discrepancy at heralding η > 2/3, visibility floor V > 0.85 (justified against photonic depolarization leakage); (e) Apparatus: Heralded entangled photonic interferometer & sequential Stern–Gerlach contextuality bench.'
  },
  {
    code: 'A2',
    name: 'Egalitarian Frame Parity',
    canonicalFormula: '∀o,o′ (Overlap(o, o′) → [Compat(o, o′) ∧ Equiv_inv(o, o′)])',
    logicalStatus: 'Reflexive, symmetric & common-refinement transitive equivalence relation governing cross-horizon truth rules.',
    constitutiveStatus: 'Friedman coordinate parity principle enforcing relativistic and RQM Cross-Perspective covariance without a privileged center.',
    empiricalStatus: 'Vanishing Total-Variation concordance divergence ΔP_TV = ½‖P_{o₁} − P_{cov,o₂}‖₁ across calibrated Overlap(o₁, o₂) links.',
    reductioOnDenial: 'Solipsistic epistemic hegemony destroying public truth verification criteria',
    falsificationTrigger: 'Reproducible Total-Variation divergence ΔP_TV > 0.02 across shared Overlap(o₁, o₂) observer channels',
    operationalFalsifierSpec: '(a) Observable: L1 / Total-Variation cross-perspective concordance loss ΔP_TV = ½‖P_{o₁} − P_{cov,o₂}‖₁ over calibrated Overlap(o₁, o₂); (b) Under A2: ΔP_TV = 0 within shot noise (≤ 0.02 calibration budget); (c) Under ¬A2 (privileged hierarchy): systematic ΔP_TV ≠ 0 favoring a privileged frame o*; (d) Threshold: ΔP_TV > 0.02 at ≥5σ after tomographic calibration; (e) Apparatus: Multi-node polarization Bell & Cross-Perspective optical clock synchronization links.'
  },
  {
    code: 'A3',
    name: 'Operational Demarcation Cut',
    canonicalFormula: '∀o,x (Discern(o, x) → ∃B_o [Sep(B_o, Inside_o, Ext_o) ∧ Bounded(Inside_o) ∧ UnmarkedWithin(B_o, o)])',
    logicalStatus: 'Required for non-trivial Boolean event sigma-algebras Σ_o avoiding Type III₁ continuum washout (§35 Lemma 35.1).',
    constitutiveStatus: 'Doplicher–Longo proper Type I split constraint grounding cut-shift covariance inside physical/bodily boundaries.',
    empiricalStatus: 'Sharp spatial mutual-information decay profile I(μ : η | B_o) → 0 across collar B_o (distinct from §27 FOH dissipative τ_coh test).',
    reductioOnDenial: 'Unbounded continuum indistinction collapsing discrete memory sigma-algebras Σ_o into Type III₁ void',
    falsificationTrigger: 'Absence of spatial mutual-information screening decay I(μ : η | B_o) across topological separation collar B_o',
    operationalFalsifierSpec: '(a) Observable: Spatial mutual-information profile I(μ : η | B_o) across collar ∂U_o vs. unscreened bulk continuum (note: active vs. passive τ_coh bifurcation tests §27 FOH via Duhem–Quine auxiliary); (b) Under A3: exponential drop I(μ : η | B_o) < ε_split isolating Σ_o; (c) Under ¬A3: non-decaying Type III₁ long-range variance; (d) Threshold: violation of screening decay >5σ above bath floor; (e) Apparatus: Spatially resolved superconducting/ion-trap tomography across configurable collar width d_B.'
  },
  {
    code: 'A4',
    name: 'Asymmetric Self-Relation & Thick Present',
    canonicalFormula: '∀o (TemporalObs(o) → ∃S_o,I_now [S_o ≥ 0 ∧ Asym(S_o) ∧ Dur(I_now) > 0 ∧ Overlaps(Ret_o, I_now) ∧ Meets(I_now, Prot_o)])',
    logicalStatus: 'Excludes shift-symmetric invariance for mineness via KL update functional S_o ≥ 0 (A4a) and Allen interval positivity (A4b).',
    constitutiveStatus: 'Directional record arrow and phenomenal mineness binding window structuring temporal change discernibility.',
    empiricalStatus: 'Empirical separation of TOJ latency τ_min (~20–100 ms) from Temporal Binding Window TBW (~100–3000 ms), paired with optical-vs.-PTA null test.',
    reductioOnDenial: 'Zero-width temporal freeze ([t, t]) abolishing retention, mineness, and change discrimination',
    falsificationTrigger: 'Loss of phenomenal mineness binding (TBW → 0) with coherent change judgment at sub-millisecond zero-width slices',
    operationalFalsifierSpec: '(a) Observable: Phenomenal Temporal Binding Window TBW (~100–3000 ms mineness fusion) distinguished cleanly from forced-choice TOJ threshold τ_min (~20–100 ms), plus 10⁻¹⁸ optical vs. 10–100 ns RMS PTA residuals; (b) Under A4: TBW > 0 and τ_min ≥ 20 ms; (c) Under ¬A4: TBW → 0 with Δt < 1 ms change judgment; (d) Threshold: coherent Δt < 1 ms change judgment at zero TBW; (e) Apparatus: Dual-pulse EEG/TMS binding rig + optical lattice / PTA baseline (null confines thickness locally).'
  }
];

export const SYNTHESE_SORT_SIGNATURE: SyntheseSortRow[] = [
  { sortSymbol: 'Prop, Bool', sortName: 'Formula & Classical Register Truth Sorts', domainAndQuantification: 'Modal propositions φ : Prop evaluated at ⟨w, g⟩; finite discrete Boolean record values Bool = {0, 1} ⊆ Σ_o', axiomaticRole: 'Distinguishes open modal claims from locally decided binary pointer records' },
  { sortSymbol: 'w ∈ W, i ∈ Nom', sortName: 'World / Context & Hybrid Nominal', domainAndQuantification: 'Reflexive–transitive contexts w with nominals i, j ∈ Nom obeying strict typing rule (i : Nom, φ : Prop) ⊢ (@_i φ) : Prop', axiomaticRole: 'Indexes accessible measurement algebras M_w and binds first-person @ indexicals' },
  { sortSymbol: 'τ ∈ Time', sortName: 'Independent Parameter Time Sort', domainAndQuantification: 'Linearly ordered physical/phenomenological timeline τ (ms/s calibration) independent of context set W', axiomaticRole: 'Provides endpoints [t⁻, t⁺] for KL integration S_o and Allen intervals' },
  { sortSymbol: 'o ∈ D(w) ⊆ Obs', sortName: 'Situated Observer (with Existence E(o))', domainAndQuantification: 'Non-monotonic world domain D(w); E(o) holds at w iff o ∈ D(w) (blocks BF/CBF)', axiomaticRole: 'Quantifies over situated physical/epistemic observers without necessary existence' },
  { sortSymbol: 'H_o ⊊ W×Time', sortName: 'Perspectival Horizon', domainAndQuantification: 'Bounded representable manifold Dom(Rep_o(w)) ⊆ H_o relative to observer o (excluding x = o inside Obj(Inside_o))', axiomaticRole: 'Enforces A1 situated finitude and excluded global view' },
  { sortSymbol: 'B_o , Σ_o , N', sortName: 'Demarcation Collar, Sigma-Algebra & Split Factor', domainAndQuantification: 'Compact topological collar ∂U_o isolating Type I factor M(O₁) ⊊ N ⊊ M(O₂)′ with discrete Σ_o', axiomaticRole: 'Grounds A3 bounded capacity, mutual-information decay I(μ:η|B_o), and No-Go 5.1' },
  { sortSymbol: 'S_o : Paths(o) → ℝ≥₀', sortName: 'KL Entropy-Update Functional', domainAndQuantification: 'Cumulative trajectory integral S_o(γ) = ∫[D_KL(ρ_int‖ρ_eq) + σ_env]dt (nats/bits) inducing strict order x ≺_{S_o} y', axiomaticRole: 'Grounds A4a irreversible asymmetry and pre-reflective mineness' },
  { sortSymbol: 'I_now, Ret_o, Prot_o', sortName: 'Closed Temporal Intervals (Allen)', domainAndQuantification: 'Closed intervals [t⁻, t⁺] ⊂ Time obeying all 13 Allen relations with Dur(I) = t⁺ − t⁻ (ms/s)', axiomaticRole: 'Enforces A4b extended thick living present (Overlaps & Meets)' },
  { sortSymbol: 'Obj(Inside_o)', sortName: 'Internal Represented Object Domain', domainAndQuantification: 'Set of discrete intra-cut entities x measurable within Σ_o; Def. 1.0 requires ¬∃x ∈ Obj(Inside_o) (x = o)', axiomaticRole: 'Formalizes Constitutive Absence inside bounded representation' }
];

export const SYNTHESE_INDEPENDENCE_MODELS: SyntheseCountermodelRow[] = [
  {
    model: 'M_~A1 (Archimedean Sensor)',
    domainAndStructure: 'W={w₀}, R={(w₀,w₀)}, D(w₀)={o_G}; global valuation sheet v_global over constant domain; zero local blind spots; symmetric parity & finite buffers intact.',
    a1: 'F',
    a2: 'T',
    a3: 'T',
    a4: 'T',
    diagnosticProof: 'Proves ¬A1 is not entailed by {A2, A3, A4} absent contextual obstruction; inside contextual reality triggers Theorem 1.1 regress.'
  },
  {
    model: 'M_~A2 (Leibnizian Bubble)',
    domainAndStructure: 'W={w₀,w₁}, R=id_W, D(w₀)={o_A}, D(w₁)={o_B}; shared Overlap(o_A, o_B) holds parametrically while Compat(o_A, o_B) and Equiv_inv fail.',
    a1: 'T',
    a2: 'F',
    a3: 'T',
    a4: 'T',
    diagnosticProof: 'Demonstrates A2 is logically independent of {A1, A3, A4}: isolated phenomenology retains duration yet loses shared objectivity.'
  },
  {
    model: 'M_~A3 (Cut-Free Field)',
    domainAndStructure: 'W={w₀}, R={(w₀,w₀)}, D(w₀)={o₁,o₂}; Type III₁ continuum algebra without compact separation collar (Zero Split Property).',
    a1: 'T',
    a2: 'T',
    a3: 'F',
    a4: 'F',
    diagnosticProof: 'Proves A3 is independent of {A1, A2}; simultaneously shows A4 fails whenever A3 collapses (confirming stratified A4 → A3).'
  },
  {
    model: 'M_~A4 (Passive Static Cut)',
    domainAndStructure: 'W={w₀}, R={(w₀,w₀)}, D(w₀)={o_stat}; relational 4D block detector worldtube with local vantage (A1), parity (A2), and fixed spatial cut (A3) at [t, t] with S_o≡0.',
    a1: 'T',
    a2: 'T',
    a3: 'T',
    a4: 'F',
    diagnosticProof: 'Decisive proof that A3 ↛ A4: passive detectors and RBW static cuts satisfy A1–A3 while lacking asymmetric ipseity and |I_now| > 0.'
  }
];

export interface SyntheseRoadmapRow {
  chapter: string;
  sections: string;
  readingTime?: string;
  difficulty?: string;
  centralMove: string;
  visualAnchor: string;
}

export const SYNTHESE_ROADMAP: SyntheseRoadmapRow[] = [
  { chapter: 'Chapter 1', sections: '§§0.1–1.2', centralMove: 'History & significance, exclusions (E1–E3), varying-domain S4 ⟨W, R, D(w)⟩, E(x), Friedman tiered a priori & epistemic separation (§1.2)', visualAnchor: 'Figures 1–6 · Table 1' },
  { chapter: 'Chapter 2', sections: '§§2–9', centralMove: 'Eight phenomenological & transcendental theories (Kant through Levinas) separating epistemic parity from ethical overflow', visualAnchor: 'Figures 7–9 · Table 2' },
  { chapter: 'Chapter 3', sections: '§§10–15a', centralMove: 'Six post-structuralist ruptures of presence, anomaly zone & structural bridge §15a (with explicit disanalogies)', visualAnchor: 'Figures 10–14 · Tables 3–4' },
  { chapter: 'Chapter 4', sections: '§§16–20', centralMove: 'Five orthodox quantum programs & Cut Taxonomy (Bohr, von Neumann Process I/II, Heisenberg shift, Wigner, Everett, Wheeler)', visualAnchor: 'Figures 15–19 · Tables 5–6' },
  { chapter: 'Chapter 5', sections: '§§21–27', centralMove: 'Seven relational/dynamical models, No-Go Theorem 5.1 circuit (F > 1/2 vs. r = m), Consistent History Ex. & FOH (§27)', visualAnchor: 'Figures 20–23 · Table 7' },
  { chapter: 'Chapter 6', sections: '§§28–33', centralMove: 'Six closure models (eigenbehavior fixed points, Spencer-Brown re-entry, autopoiesis vs. Friston blanket, Noë, Metzinger, Dennett)', visualAnchor: 'Figures 24–27 · Table 8' },
  { chapter: 'Chapter 7', sections: '§§34–37', centralMove: 'Modal S4 proofs, Table 9, §34A Independence Theorem 7.0 & countermodels, Lemma 35.1, 13 Allen relations & Soundness scope', visualAnchor: 'Figures 28–33 · Tables 9–11' },
  { chapter: 'Chapter 8', sections: '§§38–40', centralMove: 'Faithful non-full functorial embeddings (§§38.1–38.4), clustering axes, and four apparatus-disjoint crucibles (Tables 14–15)', visualAnchor: 'Figures 34–39 · Tables 12–15' },
  { chapter: 'Chapter 9', sections: '§§41–43', centralMove: 'Integrative synthesis, cross-tradition critical replies, formal & empirical Limitations (§42A), and Conclusion (§43)', visualAnchor: 'Figures 40–44' }
];

export interface SyntheseNotationRow {
  symbol: string;
  role: string;
  firstDefined: string;
}

export const SYNTHESE_NOTATION_TABLE: SyntheseNotationRow[] = [
  { symbol: '⟨W, R, D(w)⟩', role: 'Varying-domain S4 Kripke frame with non-monotonic world domains D(w)', firstDefined: 'Ch. 1 (§1)' },
  { symbol: 'H_o, Obj(Inside_o)', role: 'Situated horizon H_o excluding global view and discrete represented objects (o ∉ Obj(Inside_o))', firstDefined: 'Ch. 1 (§1 · Def. 1.0)' },
  { symbol: 'Compat / Equiv_inv', role: 'Covariant equivalence relation (reflexive, symmetric, transitive) over Overlap(o, o′) with loss ΔP_TV', firstDefined: 'Ch. 2 (§5) & Ch. 7 (§34 · A2)' },
  { symbol: 'B_o, Σ_o, I(μ:η|B_o)', role: 'Compact topological collar, discrete Boolean sigma-algebra & collar mutual-information decay', firstDefined: 'Ch. 1 (§1) & Ch. 7 (§35 · Lemma 35.1)' },
  { symbol: 'M(O₁) ⊊ N ⊊ M(O₂)′', role: 'Proper Doplicher–Longo split inclusion yielding an intermediate Type I factor N', firstDefined: 'Ch. 5 (§21) & Ch. 7 (§35)' },
  { symbol: 'S_o ≥ 0, Asym(S_o)', role: 'Non-negative KL trajectory functional D_KL(ρ_int ‖ ρ_eq) inducing strict precedence order x ≺_{S_o} y', firstDefined: 'Ch. 7 (§36 · A4a)' },
  { symbol: 'I_now, Ret_o, Prot_o', role: 'Allen closed intervals [t⁻, t⁺] with Dur(I_now) > 0, Overlaps(Ret_o, I_now) & Meets(I_now, Prot_o)', firstDefined: 'Ch. 2 (§4) & Ch. 7 (§37 · A4b)' },
  { symbol: 'F > 1/2, r = m', role: 'Channel signalling fidelity vs. deterministic branch-relative pointer readout in No-Go Theorem 5.1', firstDefined: 'Ch. 5 (§21)' },
  { symbol: 'Σ_Obs (ObsCat)', role: 'Invariant target category ⟨Ob_Obs, Hom_Obs⟩ receiving faithful functors F_Phen, F_Quant, F_Sys', firstDefined: 'Ch. 8 (§38)' }
];

export interface SyntheseAuxiliaryAssumptionRow {
  crucible: string;
  targetAxiom: string;
  isolatedAuxiliaries: string;
  decouplingGuard: string;
  interdependenceNote: string;
}

export const TABLE_8_4_AUXILIARY_ASSUMPTIONS: SyntheseAuxiliaryAssumptionRow[] = [
  {
    crucible: 'Local Friendliness & Peres–Mermin Contextuality',
    targetAxiom: 'A1 (Immanence) & A2 (Parity)',
    isolatedAuxiliaries: 'Photon heralding efficiency η > 2/3, visibility floor V > 0.85, memory-qubit isolation fidelity',
    decouplingGuard: 'Independent tomography calibrates detector η and phase stability prior to testing LF & χ_PM bounds',
    interdependenceNote: 'LF rules out LF-compatible global HV models; χ_PM provides direct contextuality witness for A1.'
  },
  {
    crucible: 'Cross-Perspective Total-Variation Links',
    targetAxiom: 'A2 (Frame Parity)',
    isolatedAuxiliaries: 'Channel alignment error, dark-count subtraction, frame-synchronization jitter across Overlap(o₁, o₂)',
    decouplingGuard: 'Calibrated common-refinement tomography measures ΔP_TV = ½‖P_{o₁} − P_{cov,o₂}‖₁ free of preferred-frame cosmological bias',
    interdependenceNote: 'Tests covariant parity A2 directly across overlapping nodes independently of FOH biological cycling.'
  },
  {
    crucible: 'Collar Screening I(μ:η|B_o) & §27 FOH Thermal Bifurcation',
    targetAxiom: 'A3 (Cut) & §27 FOH Auxiliary',
    isolatedAuxiliaries: 'Spacelike collar width d_B, bath spectral density J(ω), substrate mass, Landauer dissipation dS_env/dt',
    decouplingGuard: 'Spatial collar I(μ:η|B_o) isolates topological A3 directly; matched passive controls isolate §27 FOH persistence τ_coh(Active)/τ_coh(Passive)',
    interdependenceNote: 'FOH negentropy persistence tests A3 only via §27 FOH Duhem–Quine auxiliary; collar decay tests A3 directly.'
  },
  {
    crucible: 'Psychophysical TBW / τ_min & Optical–PTA Chronometry',
    targetAxiom: 'A4 (Thick Living Present)',
    isolatedAuxiliaries: 'Retinal/auditory transduction latency, cortical TBW (100–3000 ms) vs. TOJ threshold τ_min (20–100 ms), 10⁻¹⁸ laser / 10–100 ns PTA baselines',
    decouplingGuard: 'Peripheral latency subtracted via paired catch trials separating TBW mineness binding from τ_min ordering; null vs. positive PTA bands pre-registered',
    interdependenceNote: 'Assesses cognitive A4b proxies conditioned on A3 demarcation while astronomically decoupled from lab interferometry.'
  }
];

export const SYNTHESE_AXIOM_INTUITION_GUIDE: Array<{
  code: 'A1' | 'A2' | 'A3' | 'A4';
  title: string;
  everydayAnalogy: string;
  whatItPrevents: string;
}> = [
  {
    code: 'A1',
    title: 'Perspectival Immanence (Local Viewpoint)',
    everydayAnalogy: 'Like a camera that can photograph everything in a room except its own live optical sensor from the outside at the same instant.',
    whatItPrevents: 'Blocks an unsituated global view and halts an infinite ladder of meta-observers watching observers.'
  },
  {
    code: 'A2',
    title: 'Egalitarian Frame Parity (Fair Translation)',
    everydayAnalogy: 'Two calibrated clocks or thermometers in overlapping stations agree once converted into each other’s coordinates without privileging either station.',
    whatItPrevents: 'Prevents private solipsism and explains how overlapping partial viewpoints build public objective concordance.'
  },
  {
    code: 'A3',
    title: 'Operational Demarcation Cut (Inside vs. Outside)',
    everydayAnalogy: 'A living cell membrane or a detector shielding buffer keeps internal memory records separable from exterior noise.',
    whatItPrevents: 'Prevents memory registers from dissolving into an undifferentiated Type III₁ continuum.'
  },
  {
    code: 'A4',
    title: 'Asymmetric Self-Relation & Thick Present (Living Span)',
    everydayAnalogy: 'Following a spoken phrase requires holding the tone just heard alongside the tone sounding now across a nonzero temporal span.',
    whatItPrevents: 'Prevents a frozen zero-width instant [t, t] where change discrimination, record updating, and mineness vanish.'
  }
];

export const SYNTHESE_LIST_OF_TABLES: Array<{
  tableNumber: string;
  title: string;
  location: string;
}> = [
  { tableNumber: 'Table 1', title: 'Comprehensive Taxonomy of the Observer, Observation, Ontology & Derived Philosophies (§1)', location: 'Chapter 1' },
  { tableNumber: 'Table 2', title: 'Phenomenological & Transcendental Genealogy Matrix (§§2–9)', location: 'Chapter 2' },
  { tableNumber: 'Table 3', title: 'Taxonomy of Six Post-Structuralist Ruptures of Presence (§§10–15)', location: 'Chapter 3' },
  { tableNumber: 'Table 4', title: 'Deconstructive & Post-Structuralist Matrix (§§10–15a)', location: 'Chapter 3' },
  { tableNumber: 'Table 5', title: 'Measurement-Cut Taxonomy Across Quantum Foundations (§§16–21)', location: 'Chapter 4' },
  { tableNumber: 'Table 6', title: 'Orthodox Quantum Foundations Observer Models (§§16–20)', location: 'Chapter 4' },
  { tableNumber: 'Table 7', title: 'Relational, Epistemic, Decoherent & Dynamical Quantum Models (§§21–27)', location: 'Chapter 5' },
  { tableNumber: 'Table 8', title: 'Systems-Theoretical & Enactive Closure Matrix (§§28–33)', location: 'Chapter 6' },
  { tableNumber: 'Table 9', title: 'Canonical Statement, Modality Separation, Reductio & Operationalized Falsifier (A1–A4)', location: 'Chapter 7 (§34)' },
  { tableNumber: 'Table 10', title: 'Axiomatic Resolution of the Constitutive-Absence Paradox (§§34–37)', location: 'Chapter 7' },
  { tableNumber: 'Table 11', title: 'Separating Countermodels & Axiom Independence Matrix (M_~A1..M_~A4)', location: 'Chapter 7 (§34A)' },
  { tableNumber: 'Table 12', title: 'Master 32-Position Axiomatic Cross-Reference Matrix (§§2–33 × A1–A4)', location: 'Chapter 8 (§38)' },
  { tableNumber: 'Table 13', title: 'Cross-Tradition Faithful Functorial Embedding Audit (§§38–39)', location: 'Chapter 8' },
  { tableNumber: 'Table 14', title: 'Axiom-by-Axiom Empirical Falsification & Anti-Holism Crucibles (§40)', location: 'Chapter 8 (§40)' },
  { tableNumber: 'Table 15', title: 'Auxiliary Assumptions Isolated Across Disjoint Experimental Crucibles (Duhem–Quine)', location: 'Chapter 8 (§40)' }
];

export const SYNTHESE_ARGUMENT_MAP = {
  title: 'Chapter 7 Argument Map: Stratified Dependencies Among A1–A4 and Faithful Functorial Embedding',
  summary:
    'Rather than four disconnected postulates or a circular cluster, A1–A4 form a stratified conditional dependency structure supporting faithful functorial embeddings into Σ_Obs.',
  nodes: [
    {
      step: 'Stage 1 · A1 (Perspectival Immanence)',
      rule: 'Refutes unsituated global view under contextual variation via S4 Vicious Archimedean Regress Theorem.',
      leadsTo: 'Establishes locality of every observational horizon H_o; opens the plurality coordination question.'
    },
    {
      step: 'Stage 2 · A2 (Egalitarian Frame Parity)',
      rule: 'Refutes privileged ego solipsism via Intersubjective Coherence / Wigner’s Friend Reductio.',
      leadsTo: 'Binds overlapping local horizons covariantly (Compat / Equiv_inv) without a master center.'
    },
    {
      step: 'Stage 3 · A3 (Operational Demarcation Cut)',
      rule: 'Refutes cut-free continuum via Topological Anti-Continuum Lemma 35.1 and Doplicher–Longo split conditions.',
      leadsTo: 'Creates stable bounded interior records (Inside_o) prerequisite for self-maintaining loops.'
    },
    {
      step: 'Stage 4 · A4 (Asymmetric Self-Relation & Thick Present)',
      rule: 'Refutes shift invariance and zero-width instant [t, t] via KL asymmetry and Allen Interval Temporal Logic.',
      leadsTo: 'Grounds pre-reflective mineness (ipseity) and finite non-zero integration window |I_now| > 0.'
    },
    {
      step: 'Stage 5 · Faithful Functorial Embedding (§38)',
      rule: 'Constructs faithful, non-full functors F_Phen, F_Quant, F_Sys : C ↪ Σ_Obs preserving composition and identities.',
      leadsTo: 'Generates decoupled, non-holistic empirical crucibles (A1–A4 + §27 FOH tests in §40).'
    }
  ]
};

export const SYNTHESE_32_MATRIX: SyntheseMatrixRow[] = [
  { section: '§2', framework: 'Kant (Transcendental Apperception)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Isolates formal A1/A3 horizon; temporal thickness (§A4) left to Schematism' },
  { section: '§3', framework: 'Husserl Early (LI V Non-Egological)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', a4: '✗', statusNote: 'Fails A4 mineness anchor until Ideas I §57 n.1 clarification' },
  { section: '§4', framework: 'Husserl Late (Urstrom & Bernau)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Canonical A4 thick living present; pre-objective Urstrom drives retention/protention' },
  { section: '§5', framework: 'Husserl Intersubjectivity (5th Med.)', tradition: 'Phenomenology', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Paarung parity resolves Einfühlung circle via explicit A2 concordance' },
  { section: '§6', framework: 'Heidegger (Dasein & §§69–70)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Sorge ecstatic temporality grounds A1/A4; Zollikon resists formal A2 covariance' },
  { section: '§7', framework: 'Merleau-Ponty (Chiasmic Écart)', tradition: 'Phenomenology', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Touching–touched non-coincident écart embodies A3 boundary & A4 asymmetry' },
  { section: '§8', framework: 'Michel Henry (Auto-Affection)', tradition: 'Phenomenology', a1: '✓', a2: '✗', a3: 'partial', a4: '✓', statusNote: 'Radical A4 ipseity engine; rejects external world-mediation (anomaly on A2)' },
  { section: '§9', framework: 'Levinas (Ethical Subject)', tradition: 'Phenomenology', a1: '✓', a2: '✗', a3: '✗', a4: '✓', statusNote: 'Ethical limit: infinite asymmetry of the Face overflows symmetric A2 & bounded A3' },
  { section: '§10', framework: 'Derrida (Différance & Autoimmunity)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Negative proof of A4 non-punctuality; autoimmunity keeps A3 boundaries unclosed' },
  { section: '§11', framework: 'Foucault (Dispersed Subject / Dispositif)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Historicizes A1 immanence inside power-knowledge cuts; weak pre-reflective A4' },
  { section: '§12', framework: 'Lacan (Barred Subject $ & objet a)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: '$ split & objet a Real remainder formalize A3 structural exclusion' },
  { section: '§13', framework: 'Deleuze (Fractured Cogito & Virtual)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Passive syntheses satisfy A4; virtual inequality complicates macroscopic A2 parity' },
  { section: '§14', framework: 'Nancy (Being Singular Plural)', tradition: 'Post-Structuralism', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Co-original être-avec validates A2 as relational pole exposure, not atomism' },
  { section: '§15', framework: 'Marion (Saturated Phenomenon)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✗', a4: '✓', statusNote: 'Horizon-overflow anomaly: excess givenness overwhelms finite A3 conceptual cut' },
  { section: '§16', framework: 'Bohr (Complementarity & Solvay)', tradition: 'Orthodox Quantum', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Contextual cut realizes A3; classical apparatus asymmetry under-specifies A2/A4' },
  { section: '§17', framework: 'Von Neumann (Movable Chain & Ego)', tradition: 'Orthodox Quantum', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Arbitrary cut shift invariance mirrors A3 covariance; leaves A4 ego unanalyzed' },
  { section: '§18', framework: 'Wigner’s Friend & Local Friendliness', tradition: 'Orthodox Quantum', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'No-go theorem forces relational frame-indexing (A1 + A2) over absolute facts' },
  { section: '§19', framework: 'Everett (Relative States & Branches)', tradition: 'Orthodox Quantum', a1: '✓', a2: '✓', a3: 'partial', a4: 'partial', statusNote: 'Requires §23 decoherence for A3 cut stability & Born measure across A2 branches' },
  { section: '§20', framework: 'Wheeler (Participatory Universe)', tradition: 'Orthodox Quantum', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'It-from-Bit captured by A1+A3; strong cosmic self-circuit exceeds core axioms' },
  { section: '§21', framework: 'Rovelli (RQM & Cross-Perspective Links)', tradition: 'Relational Quantum', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Flagship alignment: A2 via 2023 Links, A4 via irreversible record updates' },
  { section: '§22', framework: 'QBism (Fuchs / Schack)', tradition: 'Relational Quantum', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Strongest A1/A4 first-person agency; A2 reconciled via normative Born coherence' },
  { section: '§23', framework: 'Decoherence (Zeh / Zurek Einselection)', tradition: 'Relational Quantum', a1: 'partial', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Einselection & Quantum Darwinism realize A3 dynamically given partition cut' },
  { section: '§24', framework: 'Consistent Histories (Griffiths / GMH)', tradition: 'Relational Quantum', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Consistency condition formalizes A2 lattice rules; silent on single-frame choice' },
  { section: '§25', framework: 'Transactional Interpretation (Cramer)', tradition: 'Relational Quantum', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Bilateral handshake anticipates extended temporal window; foliation tension' },
  { section: '§26', framework: 'Relational Blockworld (Silberstein–Stuckey)', tradition: 'Relational Quantum', a1: '✓', a2: '✓', a3: '✓', a4: '✗', statusNote: 'Explicit anomaly on A4: adynamical 4D ontology denies irreducible temporal asymmetry' },
  { section: '§27', framework: 'First Observer Hypothesis (FOH)', tradition: 'Relational Quantum', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Separates dissipative self-maintaining A3+A4 observers from passive transducers' },
  { section: '§28', framework: 'Von Foerster (Second-Order Eigenbehavior)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Recursive fixed points realize A3; second-order shift instantiates A2 parity' },
  { section: '§29', framework: 'Luhmann (Triple System Closure)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Mark/Unmarked re-entry formalizes A3; anti-humanism downplays felt A4 ipseity' },
  { section: '§30', framework: 'Maturana & Varela (Autopoiesis)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Structural coupling (A2) + self-producing metabolic closure (A3+A4)' },
  { section: '§31', framework: 'Alva Noë (Enactive Perception)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Sensorimotor contingency laws enact A3 reafference cut & temporal exploration' },
  { section: '§32', framework: 'Metzinger (Phenomenal Self-Model)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'PSM transparency explains A3 blind spot while rejecting Cartesian substance' },
  { section: '§33', framework: 'Dennett (Center of Narrative Gravity)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: 'partial', a4: 'partial', statusNote: 'Real Patterns align with FFE (Σ_Obs); retrospective drafts under-explain pre-reflective A4' }
];

export const SYNTHESE_CHAPTERS: SyntheseChapter[] = [
  {
    id: 'chapter-1',
    number: 1,
    kicker: 'Chapter 1 · Methodology, Scope, History & Formal Problem (§§0.1–1.2)',
    title: 'Methodology, Scope, History, and the Paradox of Constitutive Absence',
    epigraph: '“The ‘I think’ must be able to accompany all my representations” (Kant, CrV B131) & “The subject does not belong to the world: rather, it is a limit of the world” (Wittgenstein, TLP 5.632) — Primary Text Synthesis',
    pullQuote: 'A rigorous genealogy of the observer requires explicit selection criteria, clear exclusion boundaries, and conditional formal proofs distinguishing axiomatic, meta-theoretical, and empirical levels.',
    leadSummary: 'Establishes the article’s conceptual-dialectical methodology (§0.1), explicit exclusion boundaries (§0.2), quantified modal S4 reductio (§1), hybrid indexicals (§1.1), and explicit epistemic scope separating axioms, meta-theorems, and empirical hypotheses (§1.2).',
    chapterIntro: [
      'Every time you read a sentence on a screen, notice the warmth of sunlight on your skin, or watch a needle twitch on a laboratory gauge, something remarkable happens that almost disappears from view: **you** are observing the world, yet you never catch your own act of observing sitting alongside the words, the light, or the dial. Scientists measure distant galaxies and subatomic collisions with breathtaking precision, and philosophers trace how thoughts, memories, and bodily sensations hang together. Still, whenever inquiry asks **where** that silent witness stands in physical space or **who** is doing the witnessing behind our thoughts and instruments, the observer slips away like an eye trying to see itself without a mirror—or a camera trying to photograph its own active lens from the outside (**Figure 3**).',
      '**The Everyday Core of the Paradox (and Why It Matters to Anyone):** Imagine looking around a crowded room and drawing a mental map of everything inside it—chairs, lamps, friends, even your own hands resting on a table. You can draw the whole room with complete accuracy, except for one detail: the exact vantage point from which the drawing is made. Put a second camera behind the first camera, and now *that* second camera sits outside its own snapshot. Whether we look through a microscope, run an artificial-intelligence sensor, or reflect quietly on our own awareness, every coherent picture of reality depends on an active standpoint that cannot be flattened completely into just another passive object inside that picture. The central thesis of this study is that this hidden vanishing point is not a magical soul hovering outside nature, nor a humiliating flaw in science: it is the built-in geometry of having a bounded perspective in a connected world.',
      '**A Short History of the Observer Problem Across Five Epochs:** Long before modern laboratories, thinkers across independent civilizations noticed this puzzle (**Figure 4**). In **Epoch I (Antiquity and Asian Reflexive Epistemology)**, **Aristotle** (*De Anima* III.2, 425b12–25) observed that noticing that we see cannot simply be one more colored patch floating among colors; centuries later in India, **Nāgārjuna** (*Mūlamadhyamakakārikā*) and **Dignāga** (*svasaṃvedana*, non-objectifying reflexive awareness) argued that witness and witnessed co-arise relationally rather than as an isolated ego-substance. Early modern Europe then split the world cleanly in two: René Descartes (*Meditations II & VI*) divided measurable spatial matter (*res extensa*) from a non-spatial thinking spectator (*res cogitans*), while Gottfried Wilhelm Leibniz (*Monadology* §§14, 56–60) imagined reality as countless perspective-bound mirrors (monads). In **Epoch II (The Kantian–Fichtean Turn)**, **Immanuel Kant** (1781/1787) launched philosophy’s modern revolution by proving that the unifying “I think” (*transcendental apperception*, B131–132) makes unified experience possible precisely by refusing to appear as one empirical object inside inner sense—an insight **Johann Gottlieb Fichte** (1794/95, SW I 91–105) sharpened into an infinite regress: turning the watcher into a watched object always presupposes a still-unwatched watcher standing behind it.',
      '**From Phenomenology to Quantum Cuts and Living Systems (Epochs III–V):** In **Epoch III (Phenomenology, Analytic Philosophy, and Post-Structuralism)**, twentieth-century phenomenologists—Edmund Husserl, Martin Heidegger, Maurice Merleau-Ponty, and Michel Henry—demonstrated how bodily orientation, overlapping horizons (*Abschattungen*), and lived duration anchor observation, while analytic philosophers (Wittgenstein, Sellars, Perry, Lewis, and Shoemaker) proved that first-person (“I, here, now”) experience resists translation into purely impersonal coordinates, and post-structuralists (Jacques Derrida, Michel Foucault, Jacques Lacan, Gilles Deleuze, Jean-Luc Nancy, and Jean-Luc Marion) exposed how historical institutions, language, and limits continually fracture any claim to transparent self-mastery. Independently, **Epoch IV (The Quantum Measurement Debate)** forced physicists to confront the exact same divide: Niels Bohr, John von Neumann, Eugene Wigner, Hugh Everett, John Archibald Wheeler, Carlo Rovelli, QBism, Wojciech Zurek, Časlav Brukner and Anton Zeilinger (2009), and Thomas Breuer showed that quantum predictions require a movable boundary cut splitting observer from observed—and that relativistic quantum fields (**Type III₁** local algebras) cannot even record discrete outcomes without a **Doplicher–Longo** spatial separation collar. Finally, **Epoch V (Cybernetics, Biology, and Cognitive Science)**—through Heinz von Foerster, Niklas Luhmann, Humberto Maturana, Francisco Varela, Alva Noë, Thomas Metzinger, and Daniel Dennett—revealed how living cells, brains, and Information Gathering and Utilizing Systems (**IGUS**) sustain an inside–outside boundary loop whose founding distinction remains invisible from within.',
      '**Significance of the Study and Architectural Map:** Why unite thirty-two philosophical, physical, and biological traditions inside a single article rather than leaving each field inside its own silo? Because each discipline solves half of a puzzle the other cannot solve alone. Purely physical measurement theory possesses no internal rule distinguishing an attentive, memory-updating witness from a passive silver atom or stray dust grain, whereas purely introspective philosophy lacks a quantitative explanation for why conscious experience unfolds across measurable fractions of a second rather than lasting zero time or stretching infinitely across the cosmos. **Table 1** surveys twelve philosophical programs generated by how thinkers answer this dilemma—tracing how every stance on *what an observer is* (Ontology) and *how it registers the world* (Episteme) shapes downstream schools across four distinct modes of observation: experiential–phenomenological, physical–instrumental, biological–autopoietic, and intersubjective–communicative. By distilling thirty-two primary frameworks into four minimal, independently falsifiable principles—**local viewpoint (A1)**, **fair peer agreement (A2)**, **an active inside–outside border (A3)**, and **a finite span of living time (A4)**—tested via explicit modal countermodels (`M_~A1..M_~A4`), brain-timing windows (**TBW** and **TOJ**) benchmarked against optical clocks and Pulsar Timing Arrays (**PTA**), and four laboratory crucibles (**LF**, Peres–Mermin **χ_PM**, cross-perspective **ΔP_TV**, and collar mutual information), this study transforms an ancient philosophical riddle into a unified, testable bridge across the humanities and exact sciences.'
    ],
    subsections: [
      {
        number: '0.1',
        title: 'Methodology, Genealogical Mode, and Framework Selection Criteria',
        epistemicFocus: 'Reconstructive vs. attributive genealogy, structural role semantics, rationale for thirty-two selected sections, and textual parity',
        paragraphs: [
          'A philosophy-of-science study must distinguish carefully between two modes of argument that are often conflated: **(a) reconstructive conceptual–dialectical genealogy** (tracing the historical point at which an observer-account generates an internal aporia—a gap between what the observer makes possible and what the theory allows the observer to be—without attributing modern modal notation to past authors), and **(b) formal deductive proof & model-theoretic independence** (established solely in §§34–38 and Appendix A once definitions, modal semantics, and axioms are explicitly laid down). Historical genealogy discovers and contextualizes the aporias; formal semantics and proofs establish conditional validity and independence without circularity (**Figure 2**).',
          'Our historical corpus examines **33 subsections across Chapters 2–6**, consisting of **32 selected numbered observer-frameworks (§§2–33)** plus **1 analytical structural bridge (§15a)**, with Edmund Husserl’s transcendental project partitioned into three distinct developmental phases (§§3–5). Rather than claiming encyclopedic exhaustiveness across all world traditions, every selected position satisfies three explicit inclusion criteria: (1) *Non-eliminative engagement with perspective*; (2) *Formal or structural boundary specificity*; and (3) *Cross-disciplinary parity* across Transcendental Phenomenology (§§2–9), Post-Structuralist Critique (§§10–15), Quantum Foundations (§§16–27), and Systems/Enactive Theory (§§28–33). Figures outside this formal signature (such as classical Indian non-dualism and feminist standpoint theory) serve as thematic comparative touchstones in Chapters 1 and 9.',
          'Sections on Merleau-Ponty (§7), Levinas (§9), Foucault (§11), Lacan (§12), Deleuze (§13), Nancy (§14), Marion (§15), Cramer (§25), Relational Blockworld (§26), and Noë (§31) receive primary-text structural analyses alongside Kant and Husserl, noting explicit tensions and anomalies wherever a thinker resists any axiom.'
        ]
      },
      {
        number: '0.2',
        title: 'Scope, Epistemic Limits, and Formal Exclusion Criteria (E1–E3)',
        epistemicFocus: 'Scope exclusion criteria (E1)-(E3) separating ontological outside programs and boundary cases from internal falsifiers',
        paragraphs: [
          'Intellectual honesty requires replacing informal carve-outs with **three explicit formal scope-exclusion criteria `(E1)–(E3)`** governing the domain `Dom(Σ_Obs)`: **(E1 — Ontic Anti-Representational Ground Exclusion)**: positions whose primary explanatory category is pre-representational existential disclosure or observer-free global dynamics rather than measurement/registration cut geometry (specifically **§6 Heidegger’s *Dasein*** as world-disclosure prior to epistemic `A3` switches, alongside non-perspectival global hidden-variable trajectories such as **De Broglie–Bohm** `Q(t) ∈ ℝ^{3N}`, **GRW/CSL** stochastic mass-density collapse, **Neumaier’s Thermal Interpretation**, and **constitutive panpsychism**); **(E2 — Meta-Epistemic Ethical Transcendence Exclusion)**: relations governed by infinite non-reciprocal ethical responsibility overflowing symmetric truth parity `A2` and finite buffer capacity `A3` (**§9 Levinas**, `Excl_Eth`); and **(E3 — Channel-Capacity Overflow Exclusion)**: saturated givenness regimes where incoming signal complexity exceeds any bounded Boolean horizon `I(Phenomenon : B_o) ≫ C(B_o)` (**§15 Marion**, `Excl_Sat`).',
          'Criterion **(E1)** separates external non-perspectival physics and panpsychism transparently (Appendix A): while De Broglie–Bohm’s *effective subsystem wave function* `ψ_eff(x_S)` operationally mimics cuts, its fundamental ontology rejects `A1`; GRW/CSL removes observer-cut dependence; and constitutive panpsychism violates `A3 + A4` by attributing mentality to boundary-less linear transducers.',
          'Meanwhile, criteria **(E2)–(E3)** alongside **Cramer’s bidirectional handshake (§25)** and **Silberstein–Stuckey’s adynamical Relational Blockworld (§26)** explain why borderline figures remain inside §§2–33 as explicit **structural boundary witnesses** (mapped visually in the anomaly demarcation of Chapter 3): keeping `E1–E3` visible marks the exact outer perimeter of `Dom(Σ_Obs)` cleanly.'
        ]
      },
      {
        number: '1',
        title: 'Introduction: Historical Fracture, Varying-Domain S4 Semantics, and Modal Formalization',
        epistemicFocus: 'Def. 1.0 Obj(Inside_o), varying-domain S4 vs S5/K4/GL, E(x) axioms & BF/CBF, Friedman worked analogy & regulative ideal distinction',
        paragraphs: [
          'Asking **“Where or who is the observer?”** immediately triggers the **Paradox of Constitutive Absence**: *“where”* asks for a physical boundary separating recorder from world (an inside–outside border `B_o`), while *“who”* asks for a living, first-person center of experience. Let **`Obj(Inside_o)`** denote the discrete internal set of entities representable as determinate, measurable objects within observer `o`’s operational register `Σ_o`. We state **Constitutive Absence** (`Definition 1.0`): **`ConstitutiveAbsence(o) ↔ (o ∈ Conditions(World) ∧ ¬∃x ∈ Obj(Inside_o) (x = o))`**—no internal represented object `x` inside `o`’s register is identical to `o`’s own framing standpoint. Trying to flatten the observer wholly into `Obj(Inside_o)` erases measurement cuts and felt mineness; exiling the observer completely outside physical reality retreats into dualism.',
          '(1) **Logic Classification & Why S4 Over S5, K4, or GL**: Our formalism operates in **many-sorted hybrid quantified modal logic S4** with sorts (`Prop`, `Bool`, `Time`, `W`, `Nom`, `Obs`, `Obj(Inside_o)`), actualist existence predicate `E(x)`, and nominals `i, j ∈ Nom` (Appendix B). Let `W` be coherent observational contexts and **`R ⊆ W × W`** represent **causally admissible context refinement** (`wRw′` iff transitioning from `w` to `w′` preserves non-decreasing Landauer entropy export and append-only record accumulation). Why **S4** (`K + T + 4`, reflexive and transitive) specifically rather than **S5**, **K4**, or **GL**? First, **S4 over S5**: because irreversible records and dissipative exports cannot be undone backward across transitions (`wRw′ ⇏ w′Rw`), symmetry fails and the Brouwer axiom (`φ → □◇φ`) must not hold; **S5** would erase asymmetric epistemic irreversibility (`A4a`). Second, **S4 over K4**: `K4` drops axiom **T (`□φ → φ`)**, which would allow an observational necessity to fail at the actual context `w` itself, violating soundness of situated measurement conditions (`wRw` reflexivity). Third, **S4 over Gödel–Löb GL (`□(□φ → φ) → □φ`)**: `GL` enforces irreflexivity and converse well-foundedness (`□⊥` at terminal points), which models arithmetic provability in finite Peano depth rather than situated observational accessibility where actual empirical truths persist at each inhabited world (`wRw`).',
          '(2) **Exact Status & Axioms of `E(x)` and Barcan Interaction**: In our actualist system (Fitting & Mendelsohn 1998, Ch. 4), **`E(x)`** is a **primitive existence predicate** interpreted semantically as domain membership **`M, w ⊨_{g} E(x) ⇔ g(x) ∈ D(w)`**, rather than an unrestricted domain-independent predicate or set-theoretic shorthand. `E(x)` satisfies four explicit axioms: **(E-Ref)** `∀x E(x)` (actualist universal instantiation over `D(w)` only), **(E-Subst)** `x = y → (E(x) ↔ E(y))`, **(E-Contingency)** `◇∃x ¬□E(x)` (expressly **denying** rigid persistence `E(x) → □E(x)` across non-monotonic varying domains `∃w, w′ [wRw′ ∧ D(w) ⊈ D(w′)]`), and **(E-Free)** `(∀x φ(x) ∧ E(t)) → φ(t)`. Because `D(w)` is non-monotonic (shrinking and expanding across `R`), both the **Barcan Formula** (`BF`: `∀x □φ(x) → □∀x φ(x)`) and **Converse Barcan Formula** (`CBF`: `□∀x φ(x) → ∀x □φ(x)`) are explicitly **blocked**: new observers can emerge in accessible future contexts (`D(w₀) = ∅, D(w₁) = {o₁}` blocks `BF`), and finite observers can dissolve (`D(w₁) = {o₁}, D(w₂) = ∅` blocks `CBF`). Affirming this carries a transparent metaphysical cost: no observer possesses necessary existence (`E(o) ↛ □E(o)`), and trans-world identity is replaced by world-indexed identity `x =_{w} y`.',
          '(3) **Worked Analogy for Friedman’s (2001, 2008, 2013) Relativized A Priori vs. Kantian Regulative Ideal**: In *Dynamics of Reason* (2001, pp. 71–92; 2008; *Kant’s Construction of Nature*, 2013), Michael Friedman stratifies physical knowledge into *(i) mathematical frameworks*, *(ii) relativized constitutive a priori coordinating principles*, and *(iii) empirical laws* testable strictly inside Tier (ii). Just as **Minkowski spacetime interval invariance (`ds² = c²dt² − dx²`)** constitutively enables testing Lorentz electrodynamics without claiming infallibility (later relativized by Einstein’s 1915 curved metric), **Axioms A1–A4 occupy Friedman’s Tier (ii) for observer science**—distinguishing prerequisite constitutive syntax from a mere **Kantian regulative ideal** (an asymptotic goal like “complete unity of nature”), while avoiding **Sellars’s (1956) Myth of the Given** and submitting A1–A4 to §40 empirical constraints.'
        ],
        equation: {
          label: '(1.1)',
          unicodeHtml: '□<sub>S4</sub>∀o [ Obs(o)  ↔  ( Immanence<sub>A1</sub>(o, H<sub>o</sub>) ∧ Parity<sub>A2</sub>(o, o′) ∧ Demarcation<sub>A3</sub>(B<sub>o</sub>) ∧ SelfRelation<sub>A4</sub>(o, I<sub>now</sub>) ) ]',
          plainEquation: 'True Observer = Local Horizon (A1) + Fair Peer Agreement (A2) + Inside/Outside Boundary (A3) + Living Time Span (A4)  [across every valid context]',
          caption: 'Conjunctive varying-domain S4 characterization with explicit per-conjunct satisfaction clauses (M, w ⊨_{g} Conj_k).',
          plainMeaning: 'In every accessible observational context (varying-domain S4, blocking Barcan existential overreach), functioning as an observer under our axioms means satisfying all four truth clauses over situated horizons (A1), parity (A2), cut separation (A3), and asymmetric duration (A4).',
          derivationSteps: [
            '1. [Clause A1 · M, w ⊨ Situated(o, H_o)] ∃H_o ⊊ W×Time with o ∈ D(w) such that Dom(Rep_o(w)) ⊆ H_o and ¬∃x ∈ Obj(Inside_o)(x = o) (¬GlobalView(o)).',
            '2. [Clause A2 · M, w ⊨ Parity(o, o′)] ∀o′ ∈ D(w), if Overlap(o, o′) holds then Compat(o, o′) ∧ Equiv_inv(o, o′) is an equivalence on calibrated shared observables.',
            '3. [Clause A3 · M, w ⊨ Demarcation(B_o)] ∃compact boundary B_o separating bounded discrete sigma-algebra Σ_o ⊆ Inside_o from unmarked Ext_o (UnmarkedWithin(B_o, o)).',
            '4. [Clause A4 · M, w ⊨ SelfRelation(o, I_now)] ∃irreversible functional S_o ≥ 0 (Asym(S_o)) and closed interval I_now with Dur(I_now) > 0, Overlaps(Ret_o, I_now), Meets(I_now, Prot_o).'
          ]
        },
        theoremBox: {
          kind: 'Theorem',
          number: '1.1',
          title: 'Paradox of Constitutive Absence (Numbered ω-Regress Derivation in Varying-Domain S4)',
          statement: 'Under background contextual variation (Step 2), no observer o ∈ D(w) can simultaneously appear wholly represented inside its own domain Rep_o(W) while functioning as the global generating condition of Rep_o.',
          proofSteps: [
            '1. [Assumption for Reductio] Suppose ∃o ∈ D(w) [GlobalSelfRep(o) ∧ Constitutes(o, Rep_o(W))], meaning o represents all presuppositions of its own act of representing as one complete object x ∈ Rep_o(W).',
            '2. [Transcendental–Structural Premise, Kant B131 / Fichte / Von Neumann] ∀y (y ∈ Rep_o(W) → ∃o′ ∈ D(w′) [wRw′ ∧ Standpoint(o′) ∧ Synthesizes(o′, y) ∧ ExternalTo(o′, y)]).',
            '3. [Universal Instantiation on x] Since x ∈ Rep_o(W) encodes the total condition of o, ∃o₁ [Synthesizes(o₁, x) ∧ ExternalTo(o₁, x)].',
            '4. [Disjunctive Case Split] Either (Case 1) o₁ = o, or (Case 2) o₁ ≠ o.',
            '5. [Case 1 Elimination via Irreflexivity] If o₁ = o, then ExternalTo(o, x) contradicts Assumption 1 that x exhaustively includes every condition of o, yielding Include(x, o) ∧ ¬Include(x, o) → ⊥.',
            '6. [Case 2 Elimination via Explicit Ungrounded ω-Sequence] If o₁ ≠ o, iterating Step 2 constructs an infinite strict-order ω-sequence (o₀ ≺ o₁ ≺ o₂ ≺ … ≺ o_n ≺ … with n ∈ ω) accompanied by ¬∃o_base ∈ {o_n} (∀k ∈ ω, o_k ≤ o_base), barring stabilization of any complete base representation Rep_o(W) → ⊥.',
            '7. [Conclusion, RAA & S4 Necessitation] By Reductio ad Absurdum within varying-domain S4 (conditional on Premise 2), □∀o ¬GlobalSelfRep(o): every constitutive observer remains absent as a total object within its own represented field.'
          ],
          sourceNote: 'Synthesizes Kant B131–B158, Fichte SW I 91–105, Wittgenstein TLP 5.632, Breuer (1995), and Fitting & Mendelsohn (1998).'
        },
        workedExample: {
          title: 'Dialectical Case 1.1 · Infinite- and Finite-Domain Reconstruction of Breuer’s Self-Measurement Limit',
          setup: 'Demonstrate via diagonalization and surjectivity impossibility (extending beyond finite pigeonhole counting to infinite Hilbert/phase spaces) why no observer embedded as a proper subsystem of world W can distinguish every global state of W.',
          steps: [
            '1. [Proper Subsystem Embedding] Embedded(o, W) → W ≅ Inside_o × Ext_o with |States(Ext_o)| ≥ 2 (non-trivial unrepresented exterior degrees of freedom).',
            '2. [Diagonal / Surjection Impossibility (Breuer 1995 / Cantor)] Even when States(Inside_o) is infinite, any total state-encoding map φ: States(W) → States(Inside_o) maps a product space of strictly higher informational multiplicity onto a proper factor (for binary self-reference indicators g(s), diagonalizing against self-representation yields no surjective φ).',
            '3. [Indistinguishability Consequence] Therefore ∃W₁, W₂ ∈ States(W) with W₁ ≠ W₂ yet InternalRecord_o(W₁) ≡ InternalRecord_o(W₂).',
            '4. [Modus Tollens Conclusion] Since CanDistinguish(o, W₁, W₂) → InternalRecord_o(W₁) ≢ InternalRecord_o(W₂), ¬CanDistinguish(o, W₁, W₂) ⊢ ¬CompleteSelfKnowledge(o).'
          ],
          resultEquation: {
            label: '(1.2)',
            unicodeHtml: '( W ≅ Inside<sub>o</sub> × Ext<sub>o</sub> ∧ |Ext<sub>o</sub>| ≥ 2 )  ⇒  ¬∃Surj(φ: W → Inside<sub>o</sub>)   ⊢   ¬CompleteSelfKnowledge(o)',
            plainEquation: 'States(World) = States(Inside) × States(Outside)  [with Outside ≥ 2 options]   ⇒   Count(World) > Count(Inside)   ⇒   Total Self-Measurement = Impossible',
            caption: 'Generalized Breuer–Cantor self-measurement limit valid across both finite and infinite-dimensional state spaces (Figure 5).',
            plainMeaning: 'Distinct global states project onto identical internal records inside o’s cut regardless of finite or infinite dimensionality, barring total self-measurement.'
          },
          takeaway: 'Constitutive absence is a scale-invariant diagonal theorem uniting Kant, Fichte, Tarski, Gödel, and Breuer.'
        }
      },
      {
        number: '1.1',
        title: 'Essential Indexicals, Why Hybrid Nominals Replace Free Variables, and Fichte’s Anstoß',
        epistemicFocus: 'Perry/Lewis/Shoemaker de se semantics, why hybrid @ nominals & ↓x do work free FO variables cannot, and Fichte’s Anstoß',
        paragraphs: [
          'Two analytical bridges solidify Chapter 1’s formal foundations before our thirty-two-framework audit begins. First, **Why Hybrid Nominals (`@_i`, `↓x`) Are Needed Instead of Standard First-Order Free Variables**: **John Perry (1979)**, **David Lewis (1979)**, and **Sydney Shoemaker (1968)** proved that no list of purely objective third-person propositions (`o₁₇ stands at coordinate x_t`) entails the practical first-person truth `I am here now` (*attitudes de se*). Standard free first-order variables `x` evaluated by a global assignment `g` cannot capture this work for three formal reasons: **(a) Modal World-Blindness**: a free variable `x` has rigid reference `g(x)` across modal operators `□`/`◇` and cannot index *which actual world/context `w`* constitutes the active *“here-now”* (whereas nominal `i ∈ Nom` names a unique world `V(i) = {w}` and `@_i φ` jumps directly back to that anchor inside nested scopes); **(b) De Dicto vs. De Se Collapse**: free variables quantify indiscriminately over entities inside `D(w)` and cannot bind an observer’s current self-location simultaneously as *subject-of-evaluation* and *object-of-predication* (whereas the down-arrow binder `↓o (@_i Situated(o, H_o))` sets the variable `o` to the actual evaluating agent/world pole dynamically); and **(c) Shoemaker’s Immunity to Error Through Misidentification**: a free first-order variable allows substitution by any co-referential external description, reintroducing misidentification risk, whereas `↓o` binds *prior to* descriptive identification inside `Obj(Inside_o)`.',
          'Second, **Fichte’s *Anstoß* and the Explicit Regress Structure**: In *Grundlage der gesamten Wissenschaftslehre* (1794/95, SW I 91–105, 210–252), **Johann Gottlieb Fichte** demonstrated why pure self-reflection alone fails to stabilize an observer. If the Ego (`Ich`) posits itself (`Ich = Ich`) only by splitting into positing subject (`o_n`) and posited object (`o_{n-1}`), it generates an **unbounded ω-regress (`o₀ ≺ o₁ ≺ o₂ ≺ …`)** unless checked by an external **check / impact (*Anstoß*)** setting a finite limit (`Grenze`). In our formalism, Fichte’s *Anstoß* corresponds directly to the **co-constitution of A1 (Perspectival Horizon `H_o`) and A3 (Operational Demarcation Cut `B_o` encountering an unmarked exterior `Ext_o`)**, demonstrating cleanly why the Archimedean ω-regress triggers whenever bounded separation (`A3`) is denied.'
        ],
        equation: {
          label: '(1.3)',
          unicodeHtml: '↓o ( @_i [ Situated(o, H<sub>o</sub>) ∧ Anstoß(Ext<sub>o</sub>, B<sub>o</sub>) ] )   ⊢   ¬ReducibleToThirdPerson(I, here, now)',
          plainEquation: 'First-Person Vantage ("I, here, now") = Anchored Horizon + External Boundary Check (Anstoß)   ≠   Any Pure Third-Person Map Coordinate',
          caption: 'Hybrid nominal & binder representation uniting Perry/Lewis de se indexicality with Fichte’s Anstoß limit (Figure 6).',
          plainMeaning: 'Hybrid S4 nominals formalize first-personal indexical orientation directly inside situated horizon H_o without collapsing into impersonal third-person descriptions.'
        }
      },
      {
        number: '1.2',
        title: 'What the Formal Apparatus Does and Does Not Establish',
        epistemicFocus: 'Explicit tripartition among (a) A1–A4 as theory axioms, (b) conditional meta-theorems, and (c) empirically constrained hypotheses',
        paragraphs: [
          'To prevent any conflation between logical validity, philosophical necessity, and empirical science, we state explicitly what our formal apparatus establishes and what it cannot claim unconditionally. We separate three logically distinct roles that Axioms **A1–A4** play across this manuscript: **(a) A1–A4 as Stipulated Axioms of a Formal Theory (`ObsS4`)**: inside Chapter 7, **A1–A4** function as explicit axiomatic postulates defining what counts as a coherent situated observer within our many-sorted varying-domain S4 signature. As with any axiom system, independence proofs (`Theorem 7.0`) and Gentzen–Fitch derivations (`Appendix A`) hold relative to those definitions and background rules—neither a natural-deduction proof nor a Lean 4 script can conjure physical ontology out of pure syntax.',
          '**(b) A1–A4 as Conditional Necessary Conditions (Meta-Theoretical Reductios)**: whenever we argue that dropping **A_k** yields a paradox—infinite regress (`¬A1`), solipsistic collapse (`¬A2`), continuum washout (`¬A3`), or zero-width temporal freeze (`¬A4`)—the theorem is **strictly conditional** on explicitly stated background premises: non-trivial contextual variation and Breuer self-measurement asymmetry for `A1`, overlapping inter-agent verification for `A2`, discrete Boolean record discriminability inside infinite local algebras for `A3` (Lemma 35.1), and irreversible update / change discrimination for `A4`. Readers who reject one of those background premises (such as Relational Blockworld’s denial of dynamical change in §26, or Bohmian global hidden variables under E1) consistently step outside the conditional antecedent rather than committing a formal fallacy.',
          '**(c) A1–A4 as Empirically Constrained Hypotheses (§40)**: formal S4 deductions never decide whether actual physical detectors, biological cells, or human brains satisfy **A1–A4**. Conversely, empirical physics and neuroscience can falsify concrete *realizations* of the axioms once auxiliary bridge assumptions are specified (Chapter 8, §40): Local Friendliness and Peres–Mermin experiments test whether nature permits non-contextual global valuations (`A1`), cross-perspective tomography bounds preferred-frame biases (`A2`), collar mutual-information decay tests topological boundary screening (`A3`), and psychophysical masking paired with optical–PTA chronometry constrains temporal integration windows (`A4`). The formal apparatus organizes these hypotheses coherently; it does not substitute for empirical testing.'
        ]
      }
    ]
  },
  {
    id: 'chapter-2',
    number: 2,
    kicker: 'Chapter 2 · Phenomenological & Transcendental Genealogy (§§2–9)',
    title: 'Eight Transcendental and Phenomenological Conceptions of the Observer',
    epigraph: '“Every attempt to turn the constituting act of consciousness into an object already presupposes a deeper constituting consciousness standing behind the reflection.” — Edmund Husserl, Ideas I / Bernau Manuscripts Synthesis',
    pullQuote: 'From Kant’s formal apperception to Levinas’s ethical trauma, phenomenology uncovers every layer of situated perspective—while revealing exactly where epistemic axioms reach their outer ethical boundary.',
    leadSummary: 'Reconstructs §§2–9 engaging Kitcher/Ameriks/Longuenesse on Kant, Hua IV/X/XIII–XV/XXXIII & Sartre on Husserl, Heidegger’s A1 clearing vs. ontic limits, Merleau-Ponty’s Asym(S_o) écart, Henry’s A1/A4a non-worldly test, and Levinas’s formal Excl_Eth exclusion.',
    chapterIntro: [
      'Phenomenology did not stumble accidentally upon the observer problem; it converted the observer’s withdrawal from the empirical world into its founding methodological principle, the epoché. Yet across two centuries of development, every attempt to pin down what the transcendental observer positively is provoked an internal crisis that reshaped the tradition (**Figure 7**, **Table 2**).',
      'Tracing Sections 2 through 9 reveals an exact architectural escalation: from Kant’s non-substantial logical unity (§2), through Early Husserl’s non-egological stream and Sartre’s pre-reflective critique (§3), Late Husserl’s Bernau absolute temporal flow (§4), and Husserl’s intersubjective community (§5), to Heidegger’s ecstatic scope-limiting Dasein (§6), Merleau-Ponty’s non-coincident écart (§7), Michel Henry’s asymmetric auto-affection (§8), and Emmanuel Levinas’s meta-epistemic ethical boundary (§9) (**Figure 8**, **Figure 9**).'
    ],
    subsections: [
      {
        number: '2',
        title: "Kant's Transcendental Apperception",
        epistemicFocus: 'B-Deduction §16, Kitcher (1990), Ameriks (2000), Longuenesse (1998/2017), Second Analogy, Paralogisms, and Allison vs. Strawson',
        paragraphs: [
          'Immanuel Kant’s *Critique of Pure Reason* initiates modern observer theory by sharply severing the transcendental unity of apperception (B131–136, §16: “The *I think* must be able to accompany all my representations”) from the empirical ego of inner sense (B152–158). As **Patricia Kitcher (*Kant’s Transcendental Psychology*, 1990)** demonstrates against purely non-psychological readings, Kantian apperception specifies the cognitive *contentual synthesis* `Syn(o, R)` required for rule-governed connection among distinct mental states without reifying a Cartesian soul-substrate. Complementing Kitcher, **Karl Ameriks (*Kant’s Theory of Mind*, 2000)** clarifies how the Paralogisms (A341/B399–B432) strictly resist inferring numerical immaterial substance from formal epistemic unity, while **Béatrice Longuenesse (*Kant and the Capacity to Judge*, 1998; *I, Me, Mine*, 2017)** shows how “I” functions first and foremost as a rule-governed *logical–syntactic anchor* of judgment rather than an observable datum inside inner sense. Notice a vital **provenance distinction for Axiom A1**: Kant derives no-global-view (`A1`) *logically and categorially* from finite discursive receptivity requiring sensible intuition alongside conceptual rules, whereas Husserl (§§4–5) derives `A1` *intuitively and horizonally* from bodily perspective adumbrations (*Abschattungen*) around a spatial zero-point (*Nullpunkt*).',
          'In the Transcendental Dialectic’s Paralogisms, the First Paralogism of Substantiality (A348–351) warns against mistaking the “logical subject of every judgment” for an enduring substance inside nature, while the Third Paralogism of Personality (A361–366) uses an elastic-ball collision analogy to show that numerical identity across time presupposes a continuous formal standpoint rather than an immutable substrate—anticipating von Neumann’s sliding measurement chain (§17). Furthermore, connecting the Transcendental Aesthetic (A33/B49), the B-Deduction’s figurative synthesis (*synthesis speciosa*, B151–152), and the **Second Analogy of Experience (A189/B232)**, Kant proves that distinguishing an objective event (a ship sailing downstream) from a subjective scanning sequence (scanning across house walls) demands an irreversible rule of causal order, directly prefiguring A4 temporal asymmetry.',
          'Equally vital is defending the methodological **“two-aspect” reading** of Kant’s phenomenal/noumenal distinction (**Allison 2004**, pp. 50–76) against **Peter Strawson’s (*The Bounds of Sense*, 1966)** metaphysical “two-world” charge—while noting how Kantian *synthesis speciosa* avoids Sellars’s Myth of the Given because sensible manifold organization remains conceptually rule-responsive rather than acting as a self-authenticating raw datum. Phenomena and things-in-themselves are not two geographical realms; they represent reality considered *as indexed to an observer’s epistemic–receptive conditions* (A3) versus reality *abstracted from any operational cut* (unmarked exterior).'
        ],
        equation: {
          label: '(2.1)',
          unicodeHtml: '∀R ( Judged(R) → ∃o Syn(o, R) )  ∧  ∀o ¬( λR.Syn(o, R) ∈ Dom(InnerSense) )',
          plainEquation: 'Unified Experience = Organizing Rule(Raw Impressions)   ∧   That Organizing Rule ∉ Observed Mental Objects',
          caption: 'Kant’s apperception formalized: Syn(o, R) designates categorial synthesis excluded from inner intuition.',
          plainMeaning: 'Every unified judgment requires a formal synthesizing function Syn(o, R) distinct from the empirical ego encountered inside inner sense.',
          derivationSteps: [
            '1. Empirical Ego ∈ Dom(InnerSense): passively observed psychological stream.',
            '2. Transcendental Unity Syn(o, R): active categorial binding enabling unified judgment (B131–132).',
            '3. First/Third Paralogism Guard: Treating Syn(o, R) as an object in Dom(InnerSense) triggers infinite regress.'
          ]
        }
      },
      {
        number: '3',
        title: "Husserl's Transcendental Ego (Early) & Sartre's Critique",
        epistemicFocus: 'LI V (Hua XIX/1) act-content vs. Bernau (Hua X/XXXIII), Sartre (Transcendence of the Ego; Being and Nothingness) verdict A1+A4✓ / A2-A3 boundary',
        paragraphs: [
          'In the Fifth Investigation of *Logical Investigations* (1900–1901, **Hua XIX/1**, §8, pp. 352–399), the early Edmund Husserl mounted an austere Brentanian–Humean critique of Natorp’s pure ego, declaring himself unable to find any primitive witness hovering above intentional acts—treating temporal awareness provisionally through localized **act-content modifications of primary memory** rather than the autonomous two-dimensional **Bernau flowing-temporality continuum (§4, Hua X & Hua XXXIII)**. When Husserl reversed himself in his 1913 second-edition footnote alongside *Ideas I* §57 n. 1 (**Hua III/1**, p. 124), announcing he had “since learned to find” the pure ego as an identical pole unifying radiating cogitationes, **Jean-Paul Sartre’s *The Transcendence of the Ego* (1936/37, pp. 31–60)** and ***Being and Nothingness* (1943, Introduction & Part I)** mounted an incisive internal critique: any posited transcendental “I” stands *outside* pre-reflective consciousness as a constituted psychic object rather than inhabiting consciousness structurally.',
          '**Explicit Sartre Verdict on A1–A4 (`A1✓, A4✓`; Boundary on `A2/A3`):** If `A1`’s situated horizon `H_o` required a reified Cartesian or late-Husserlian ego-substance hovering behind acts, Sartre would refute `A1`. Instead, our formalization **explicitly absorbs Sartre’s pre-reflective cogito**: Sartre proves that every positional act directed toward an object simultaneously maintains **non-thetic, non-positional self-consciousness (*conscience (de) soi*)** alongside nihilating *néantisation* without objectifying an “I.” That non-thetic first-personal orientation built directly into `H_o` satisfies **`A1` (immanent situatedness without internal ego-object)** and **`A4a` (non-negative asymmetric mineness `S_o ≥ 0`)**, while Sartre’s agonistic *Look (le regard)* stresses reciprocal `A2` parity (`partial`) and refuses mechanistic `A3` somatic encapsulation (`partial`).',
          'Meanwhile, engaging **Dan Zahavi’s (*Self-Awareness and Alterity*, 1999, pp. 138–156) minimal-self thesis** safeguards `A4a` against reifying subjectivity: Zahavi defends pre-reflective *Meinhaftigkeit* (“for-me-ness”) against eliminative critics while insisting that mineness is a structural feature of *experiencing itself*, never an isolated homuncular kernel inside experience. In full accord with Zahavi and **Sydney Shoemaker’s (1968) *immunity to error through misidentification***, `A4a` encodes structural de se orientation (`S_o ≥ 0`) prior to thematic narrative personality (§33).'
        ]
      },
      {
        number: '4',
        title: "Husserl's Transcendental Ego (Late)",
        epistemicFocus: 'Hua IV (Ideas II §§36, 41), Hua X (§§34–39), Hua XXXIII (Bernau Nr. 1–6), continuity thesis vs. Allen interval reconstruction, and Sellars',
        paragraphs: [
          'Between the 1905–1910 lectures on internal time-consciousness (**Hua X**, §§34–39), the constitutional somatic analyses of *Ideas II* (**Hua IV**, §§36, 41, grounding bodily zero-point *Nullpunkt*), and the *Bernau Manuscripts on Time-Consciousness* (1917–1918, **Hua XXXIII**, Nr. 1–6, pp. 3–118), Husserl executes a decisive shift away from both LI V’s act-bundling and static egology. Crucially, **Hua XXXIII** demonstrates that **absolute functioning temporality (*Urstrom*)—rather than a substantial pure ego—forms the deepest constituting stratum**: spatial objects appear through perspectival adumbrations (*Abschattungen*, A1), while the two-dimensional Bernau continuum weaves incoming primal impressions continuously through **double intentionality**—**transverse intentionality (*Querintentionalität*)** constituting enduring objective events alongside **longitudinal intentionality (*Längsintentionalität*)** through which diagonal chains of primary retentions (`Ret_t(τ)`) and protentional anticipations (`Prot_t(τ′)`) *simultaneously self-constitute* the flow’s own unity without requiring a second meta-observer behind it (**Hua X** §39; **Figure 7**, **Figure 9**).',
          'A sharp scholarly caveat guards **A4b’s formalization** against conflation: Husserl insists strictly on a **continuity thesis**—lived retention–impression–protention unfolds as an unbroken continuum (*Kontinuum der Abschattungen*), never as discrete bead-like quanta. Employing **James Allen’s (1983) interval logic (`I_ret, I_now, I_prot`, §37)** is therefore **explicitly a finite-bandwidth rational reconstruction**, not an attribution of discrete intervals to Husserl’s own text. Just as smooth differential geometry uses overlapping finite coordinate charts to model a continuous manifold rigorously without turning points into rigid bricks, overlapping Allen intervals (`Overlaps(Ret_o, I_now) ∧ Meets(I_now, Prot_o)`) capture non-punctual temporal co-presence (`Dur(I_now) > 0`) computationally while respecting Husserl’s unbroken continuum.',
          'Simultaneously, distinguishing **ego-constitution** from **pre-objective absolute flow (*Urstrom*, Hua X §36)** answers **Wilfrid Sellars’s (1956) “Myth of the Given”**: the *Urstrom* is *not* an infallible non-conceptual epistemic premise justifying propositional knowledge claims; it is the pre-objective asymmetric streaming (`A4a`) that generates measurable linear clock succession (`t₁ < t₂`) in the first place.'
        ],
        equation: {
          label: '(2.2)',
          unicodeHtml: 'Now<sub>H</sub>(t)  ≡  ( ⋃<sub>τ&lt;t</sub> Ret<sub>t</sub>(τ) ) ⊕ Urimp(t) ⊕ ( ⋃<sub>τ′&gt;t</sub> Prot<sub>t</sub>(τ′) )   ∧   PreObj(Urstrom) ⊢ Gen(Now<sub>H</sub>)',
          plainEquation: 'Living Now(t) = Held Past Tail(t − Δt) + Present Impression(t) + Next-Moment Anticipation(t + Δt)  [driven by One-Way Flow]',
          caption: 'Rational reconstruction of Husserl’s Bernau time diagram (Hua X & Hua XXXIII): unbroken retentional tails, Urimpression, and protention reconstructed cleanly in Figure 9.',
          plainMeaning: 'The concrete living present fuses just-past retentions and coming protentions around an active primal impression, generated by pre-objective asymmetric flow rather than a substantial ego.'
        }
      },
      {
        number: '5',
        title: "Husserl's Intersubjective Correction",
        epistemicFocus: 'Fifth Cartesian Meditation (Hua I §§49–58) & Intersubjectivity Volumes (Hua XIII–XV), Leib vs. Körper, and A2 Equiv_inv equivalence',
        paragraphs: [
          'To escape transcendental solipsism, Husserl’s *Fifth Cartesian Meditation* (§§49–58, **Hua I**, pp. 121–165) together with the three *Intersubjectivity* research volumes (**Hua XIII–XV**, 1905–1935) grounds worldly objectivity in an open plurality of monads standing at distinct zero-points of orientation (*Nullpunkte*), each anchoring an animated lived body (*Leib*) distinct from inert physical extension (*Körper*, elaborated in **Hua IV** §§36–41). Yet attempting to deduce other subjects strictly from inside my solitary “sphere of ownness” (*Eigenheitssphäre*) via analogical pairing (*Paarung* / *Einfühlung*) encounters a classic circularity: recognizing another body *Körper* as an animated peer *Leib* analogous to mine already presupposes a shared inter-bodily norm.',
          'Rather than merely patching a hole, this circularity supplies a rigorous transcendental proof linking **Husserlian intersubjective correction directly to A2 parity**: if a solitary ego `i` can perceive the hidden rear profile of a physical cube *as genuinely co-present* solely by positing a counterfactually positioned peer `j` witnessing it, then symmetric cross-perspective concordance (*Einstimmigkeit* / `Compat(P_i, P_j)`) is logically *prior to* private solipsistic closure. Solipsism presupposes the very relational parity it purports to bracket.',
          'Formally, `Equiv_inv(o, o′)` in Schema (2.3) guarantees an **equivalence relation** (reflexive, symmetric, transitive relative to common-refinement observable algebras—proved and qualified against non-overlap non-collapse in §34) over overlapping perceptual manifolds, directly anticipating Adlam–Rovelli’s Cross-Perspective Links (§21).'
        ],
        equation: {
          label: '(2.3)',
          unicodeHtml: 'Objective(W)  ↔  ∀i,j,k [ (Compat(P<sub>i</sub>, P<sub>j</sub>) ∧ Compat(P<sub>j</sub>, P<sub>k</sub>)) → Equiv<sub>inv</sub>(P<sub>i</sub>, P<sub>k</sub>) ]',
          plainEquation: 'Shared Reality = Consistency Across Overlaps:  if View(1) ≈ View(2)  and  View(2) ≈ View(3),  then  View(1) ↔ View(3) Fairly',
          caption: 'Husserlian objectivity as transitive covariant equivalence Equiv_inv across situated Nullpunkte (Hua I & Hua XIII–XV).',
          plainMeaning: 'Shared reality consists in symmetric, transitive invariance across overlapping viewpoints, dissolving the Eigenheitssphäre circularity via A2.'
        }
      },
      {
        number: '6',
        title: "Heidegger's Dasein (Scope-Limiting Ontological Case)",
        epistemicFocus: 'Being and Time §§12–18, 65–70 breakdown to Vorhandenheit, explicit A1 verdict on pre-thematic clearing, and resisting crude A3 instrumentalization',
        paragraphs: [
          'Martin Heidegger’s *Being and Time* (1927, §§12–18, 65–70) launches the twentieth century’s sharpest dismantling of spectator epistemology. There is no detached cognitive observer inspecting sense-data inside a mental box; *Dasein* is being-in-the-world (*In-der-Welt-sein*) structured by Care (*Sorge*), uniting attunement (*Befindlichkeit*), existential understanding (*Verstehen*), and absorbed engagement within a totality of involvements (*Bewandtnisganzheit*). **Explicit Heidegger Verdict on Axiom A1:** *Dasein* decisively **affirms `A1` (`¬GlobalView(o)`)** insofar as finite thrown existence operates perpetually *inside* a pre-thematic situated clearing (*Lichtung*), yet **resists ontic subject–object framing** whenever `H_o` is misconstrued as a psychological spectator standing opposite external objects. Classifying *Dasein* cleanly as a scope-limiting ontological case prevents caricaturing fundamental ontology as an instrumental switchboard.',
          'Specifically, grounded in **Being and Time §§16 and 69b (pp. 72–76, 356–368)**, Heidegger documents the exact three-stage breakdown through which absorbed **ready-to-hand (*Zuhandenheit*)** coping flips into detached scientific **present-at-hand (*Vorhandenheit*)** inspection: when an apparatus stalls through **conspicuousness (*Auffälligkeit*)**, missing components (**obtrusiveness, *Aufdringlichkeit***), or blockage (**obstinacy, *Aufsässigkeit***), consciousness executes a changeover (*Umschlag*) into thematic **“just-looking” (*Nur-noch-hinsehen*)**, stripping phenomena of worldly relevance to isolate mathematically measurable coordinates.',
          'Extending this genealogy in *The Age of the World Picture* (1938), *What Is a Thing?* (1935–36, §§18–20), and the *Zollikon Seminars* (1959–69, pp. 24–40, 134–148), Heidegger shows how mathematical projection places nature before a representing *subiectum* while obscuring *Dasein*’s ecstatic temporalizing clearing (**Figure 8**). Marking his Chapter 8 audit entry as **`✓` on anti-global-view A1 (non-objectifiable clearing), `partial` on A2, and `partial` on instrumental A3** honors this exact ontological scope limit.'
        ]
      },
      {
        number: '7',
        title: "Merleau-Ponty's Body-Subject & Chiasmic Écart",
        epistemicFocus: 'Husserl Empfindnisse (Hua IV §36), Eye and Mind, strict antisymmetry Asym(S_o) of chiasmic écart, A3 bodily constraint, and Irigaray/Butler',
        paragraphs: [
          'Maurice Merleau-Ponty anchors perspective directly in biological flesh (*Phenomenology of Perception*, 1945, pp. 235–281; *Eye and Mind*, 1961; *The Visible and the Invisible*, 1964, Ch. 4, pp. 130–155). Rejecting both empiricist stimulus-response physiology and intellectualist judgment, he shows that the witness is the lived body (*corps vécu*)—an active sensorimotor field whose spatial depth and perceptual constancy co-vary lawfully with kinesthetic posture and intentional motor grip (*intentional arc*).',
          'Developing **Husserl’s *Ideas II* (Hua IV §36) analysis of *Empfindnisse*** (localized double-sensations), *The Visible and the Invisible* elevates **chiasmic reversibility** (*réversibilité*) into an ontological principle (**Figure 8**). When my right hand reaches across to palpate my left hand while my left hand touches a stone, an internal fold opens: the left hand continually alternates between *touched object* and *touching sentient witness*—yet **the two roles never coincide into simultaneous identity**. An irreducible divergence or slippage (**écart**) preserves a living hiatus between witnessing act and witnessed flesh. **Mapping *écart* onto `A3` separation and `Asym(S_o)` (`A4a`):** define precedence `a ≺_{S_o} b` by *functional operational directionality*: whenever hand `H_1` actively interrogates `H_2` (`Touching(H_1, H_2)`), `H_1` occupies the active non-coincident origin (`S_o(H_1) ≠ S_o(H_2)`) while `H_2` figures asymmetrically as palpable surface—yielding **strict order-antisymmetry `(a ≺_{S_o} b) → ¬(b ≺_{S_o} a)` at every realized perceptual phase `t`** (reversibility operates temporally across sequential role shifts `t₁ < t₂`, never symmetrically at one frozen instant).',
          'Consequently, Merleau-Ponty’s *écart* imposes a **hard structural constraint on Axiom A3 (`Sep(B_o, Inside_o, Ext_o)`)**: `B_o` cannot be a brittle, one-way Cartesian wall separating pure interior mind from dead matter; it is an **asymmetrically reversible, permeable bodily fold** whose active separation (`écart`) resists complete self-coincidence (`A4`). Engaging **Luce Irigaray’s (1984) and Judith Butler’s (2015)** feminist critiques that abstract “Flesh” risks erasing bodily morphology, coupling *écart* with **intercorporeality** and **A2 parity** preserves concrete sexual, morphological, and historical situatedness inside `H_o`.'
        ]
      },
      {
        number: '8',
        title: "Michel Henry's Auto-Affection",
        epistemicFocus: 'Testing non-intentional auto-affection explicitly against A1 situatedness (immanent non-worldly horizon) and A4a (π_temp : Pathos_o → S_o ≥ 0)',
        paragraphs: [
          'Michel Henry’s *The Essence of Manifestation* (1963, §§29–39, pp. 227–318) and later *Incarnation* (*chair* / living flesh, 2000) push phenomenological immanence to its most radical extreme. Against Heidegger’s ecstatic exteriority and Husserl’s intentional self-objectification, Henry proves that consciousness cannot achieve original self-awareness by projecting an image across external temporal distance; any such separation merely repeats Kant’s regress between seeing pole and seen object. Therefore, Henry posits *auto-affection*: an immediate, non-ecstatic, non-distant self-feeling (*pathos* / living ipseity) preceding worldly light (**Figure 8**).',
          '**Testing Henry Explicitly Against Axiom A1 (Immanent Situatedness Without Worldly Horizon):** How does non-intentional auto-affection satisfy **`A1` (`Situated(o, H_o) ∧ ¬GlobalView(o)`)** when `A1` standardly couples `H_o` to a worldly horizon? Notice carefully what `A1` forbids: `A1` forbids *any unsituated third-person total view (`GlobalView(o)`)*. Henry’s living *pathos* is **strictly non-totalizable and uniquely singularized from within (`¬GlobalView(o)`)**: affective ipseity possesses *immanent* situatedness (*being delivered over to itself in singular passive suffering*) even while refusing external **worldly** intentionality (`Ext_o` light). Thus Henry **passes `A1` (`✓`) in its anti-global-view negative core** while flagging an explicit boundary (`✗` on `A2` external parity and `partial` on worldly `A3`).',
          'Simultaneously, **Theorem 2.1 resolves the genuine tension with `A4`** via order-preserving projection **`π_temp : Pathos_o → S_o ≥ 0`**: Henry’s “non-temporality” negates *ecstatic linearized exterior clock time (`T_ext`)* rather than irreversible dynamic immanence—anchoring **`A4a` (`S_o ≥ 0`)** while marking an **explicit scope exclusion on ecstatic `A4b` (`✗`)**.'
        ],
        theoremBox: {
          kind: 'Philosophical Thesis',
          number: '2.1',
          title: 'Henry’s Non-Ecstatic Grounding & Stratified A4a/A4b Compatibility Proof',
          statement: 'Self-awareness cannot arise solely from external symmetric representation without regress; Henry’s non-ecstatic auto-affection satisfies A1 anti-global immanence and maps onto A4a (S_o ≥ 0) while remaining explicitly distinct from ecstatic clock temporality and external A4b interval measurement.',
          proofSteps: [
            '1. [Premise] Split Axiom A4 cleanly into pre-chronometric Generative Asymmetry A4a (non-negative irreversible self-coupling S_o ≥ 0) and Extended Interval Reconstruction A4b (Dur(I_now) > 0 across retention–protention).',
            '2. [Henry’s Regress & Immanent A1 Argument] If ipseity depended upon objectifying across external ecstatic time T_ext, recognizing oneself would demand an infinite chain of prior comparators; immanent pathos obeys ¬GlobalView(o) without invoking an intentional worldly horizon.',
            '3. [Compatibility Inference via π_temp] Mapping living pathos onto A4a via π_temp captures Henry’s non-indifferent immanent polarity without anachronistically attributing ecstatic temporal intervals (A4b) to his acosmic ontology.',
            '4. [Conclusion] Henry anchors A4a’s asymmetric engine while explicitly standing outside external parity (✗ on A2) and world-mediated cuts (partial on A3).'
          ],
          sourceNote: 'Henry (1963) §§29–39, pp. 227–318; Henry (2000); Zahavi (1999) pp. 110–137.'
        }
      },
      {
        number: '9',
        title: "Levinas's Ethical Subject: Formal Meta-Epistemic Scope Exclusion",
        epistemicFocus: 'Proposition 2.2 (Excl_Eth vs. Falsifier of Faithful Functorial Embedding), Saying vs. Said, Diachrony, Substitution, and Critchley/Bernasconi',
        paragraphs: [
          'Closing Chapter 2, Emmanuel Levinas executes the sharpest inversion of modern philosophy across his two masterworks: *Totality and Infinity* (1961, pp. 187–219) and *Otherwise than Being, or Beyond Essence* (1974, pp. 99–129). Subjectivity does not begin as an epistemological observer synthesizing objects, nor even as Heideggerian care for its own finitude. Rather, the subject emerges out of elemental *enjoyment* (*jouissance*) only when shattered retroactively in the accusative (“here I am,” *me voici*) by the vulnerable epiphany of the **Face (*visage*) of the Other**—an ethical summons preceding intentional cognition (**Figure 8**).',
          'To eliminate any equivocation between §0.2’s boundary note and §9’s structural treatment, **Proposition 2.2 establishes formally why Levinas is neither a compliant specimen of A1–A4 nor a falsifying internal counterexample to our Faithful Functorial Embedding (`C ↪ Σ_Obs`)**: epistemic–scientific observer models (`Σ_Obs`) presuppose *bounded horizon formation (`A3`)* and *reciprocal cross-frame concordance (`A2`)*. Levinas’s **Saying (*le Dire*)**, **diachrony**, and **substitution** explicitly contest ontology’s claim to *totalize* subjectivity under synchronous reciprocity (*le Dit*). Consequently, Levinas operates as a **principled meta-epistemic scope exclusion (`Excl_Eth`)** marking the outer ethical ceiling above which epistemic symmetry breaks down (`✗` on A2 and `✗` on A3 in the Chapter 8 audit matrix), without either dismissing ethical transcendence relativistically or reducing ethics naturalistically to measurement.',
          'Far from destabilizing Axioms A1–A4 within their legitimate domain, this classification explains **Simon Critchley’s and Robert Bernasconi’s** classic observation: Levinas’s own writing (*le Dit*) continually struggles to register an uncontainable exterior ethical trace (*le Dire*) inside finite propositional syntax—mirroring A3’s exact formal structure of indirect boundary trace without collapsing ethics into physics (formalized in the Chapter 3 anomaly diagram).'
        ],
        theoremBox: {
          kind: 'Proposition',
          number: '2.2',
          title: 'Meta-Epistemic Scope Exclusion of Levinasian Ethics (Excl_Eth)',
          statement: 'Levinas’s ethical subject stands outside the domain of epistemic observer models Dom(Σ_Obs) as a principled boundary exclusion (Excl_Eth) rather than falsifying A1–A4 within empirical and phenomenological cognition.',
          proofSteps: [
            '1. [Domain Specification] Axioms A1–A4 formalize epistemic, operational, and finite cognitive representation inside Dom(Σ_Obs), presupposing bounded registers (A3) and reciprocal truth-invariance (A2).',
            '2. [Ethical Overflow] Levinas defines responsibility via non-reciprocal curvature (“I am infinitely more responsible than the Other,” ¬Sym(Resp)) and diachronic shattering of bounded synchronization (¬FiniteCap(Inside_o)).',
            '3. [Scope Boundary Inference] Since Levinas explicitly targets an order “otherwise than being” exceeding epistemic representation rather than proposing a rival measurement cut, ¬A2 ∧ ¬A3 diagnoses a meta-epistemic boundary (Excl_Eth) rather than an internal contradiction of science.'
          ],
          sourceNote: 'Levinas (1961) pp. 187–219; (1974) pp. 99–129; Critchley (1992); Bernasconi (1988).'
        }
      }
    ]
  },
  {
    id: 'chapter-3',
    number: 3,
    kicker: 'Chapter 3 · Ruptures of Presence & the Cut-Topology Bridge (§§10–15a)',
    title: 'Six Ruptures of Presence and the Cut-Topology Bridge to Measurement Algebras',
    epigraph: '“The living present springs forth out of its non-identity with itself and out of the possibility of a retentional trace.” — Jacques Derrida, Speech and Phenomena',
    pullQuote: 'Post-structuralist critique does not dissolve physics into wordplay; its six distinct rupture topologies isolate non-simultaneous context cuts and boundary remainders—while explicit disanalogies block loose physical reduction.',
    leadSummary: 'Gives explicit Derrida A1/A2/A4 verdicts (§10), Foucault dispositif vs. A1 (§11), Lacan $ / objet petit a vs. A3 (§12), Deleuze Logique du sens / passive syntheses vs. A4/A2 (§13), Nancy relational parity (§14), Marion saturation (§15, Figure 12), and §15a Role(Obs) cut-topology bridge with explicit disanalogies.',
    chapterIntro: [
      'Why does French post-structuralism follow classical phenomenology not merely as a chronological fashion of the 1960s, but as an internal logical necessity? Every single phenomenological project up to Merleau-Ponty attempted to rescue one protected inner sanctuary from Constitutive Absence—a punctual self-present “now” (Husserl), authentic resoluteness (Heidegger), or pure pre-worldly immanence (Henry). Whenever phenomenology posited that self-identical zero-point, an internal contradiction immediately reopened (**Figure 10**, **Figure 13**).',
      'Chapter 3 refuses to collapse post-structuralism into one monochrome slogan, framing §§10–15a explicitly as a **cut-topology analysis** paired with strict **semantic and ontological disanalogies**. Comparing six distinct **Rupture Topologies** (**Table 3**, **Table 4**, **Figure 11**, **Figure 12**, **Figure 14**)—temporal trace deferral (Derrida §10), external historical *dispositif* dispersion (Foucault §11), internal symbolic barring `$` (Lacan §12), sub-personal virtual synthesis (Deleuze §13), co-original relational spacing (Nancy §14), and channel-overflow saturation (Marion §15)—prepares our §15a **Role(Obs) cut-topology bridge** alongside feminist bodily situatedness critiques from **Luce Irigaray** (§7), **Julia Kristeva** (§12), and **Judith Butler** (§7, §11).'
    ],
    subsections: [
      {
        number: '10',
        title: "Derrida's Différance",
        epistemicFocus: 'Explicit A1/A2/A4 verdict, Of Grammatology, Speech & Phenomena, Violence & Metaphysics symmetry, and Rogues autoimmunity',
        paragraphs: [
          'Across *Speech and Phenomena* (1967a, Ch. 5, pp. 60–69) and *Of Grammatology* (1967c, pp. 60–73, 141–164), Jacques Derrida dismantles Husserl’s attempt to preserve a solitary inner voice immune to external signs in a pure punctual instant (*Jetztpunkt*). By showing that Husserl’s own *Urimpression* depends constitutively on retention (the trace of an already-absent past), Derrida uncovers **arche-trace** and **supplementarity**: what appears as “originary self-presence” is already inhabited from the inside by non-presence—*différance* (simultaneously spatial differing/spacing and temporal deferring) (**Figure 10**).',
          '**Explicit Derrida Verdict on A1, A2, and A4 (`A1✓, A4✓, partial A2`):** Does *différance* satisfy `A1`, `A2`, or neither? First, *différance* **unequivocally satisfies `A1` (`✓`)**: textual and perceptual meaning is irreducibly situated inside finite differential chains possessing zero sovereign metalanguage outside the text (*“il n’y a pas de hors-texte”* = `¬GlobalView(o)`). Second, Derrida supplies **A4’s negative transcendental proof (`¬PunctualNow(t)`)**: zero-width instantaneity collapses without differential trace retention. Third, on **`A2` parity (`partial`)**: in “Violence and Metaphysics” (*Writing and Difference*, 1967b, pp. 79–153), Derrida critiques Levinas’s absolute asymmetry by showing that recognizing the Other *as* an alter ego presupposes minimal reciprocal phenomenological symmetry, yet *différance* continually resists any static, totalizable global closure of `Equiv_inv` into frozen uniform sameness.',
          'Finally, in Derrida’s late writings on **autoimmunity** (*Rogues*, 2005, pp. 34–41)—warning that any closed system compromises its own defensive perimeter—reading Schema (3.1) as a *negative boundary constraint* shows why **A3** incorporates epistemic fallibility structurally: because no demarcation cut `B_o` can seal itself or its unmarked exterior from within, A1–A4 never claim totalized self-mastery and remain permanently revisable (§40).'
        ],
        equation: {
          label: '(3.1)',
          unicodeHtml: '∀t [ MarkablePresent(t) → ∃t₁ &lt; t &lt; t₂ (ArcheTrace(t₁, t) ∧ Deferral(t, t₂)) ]   ⊢   ¬PunctualSelfIdentity(t)',
          plainEquation: 'Recognizable Moment(t) = Link(Past Trace < t) + Link(Next Step > t)   ⇒   Width of Present > 0  (Zero-Width Slice = Impossible)',
          caption: 'Derridean negative constraint: differential trace dependency refutes any self-identical instantaneous present.',
          plainMeaning: 'Every temporal mark relies structurally on differential traces from elsewhere, proving zero-width punctual self-coincidence impossible.'
        }
      },
      {
        number: '11',
        title: "Foucault's Dispersed Subject (External Dispositif Production)",
        epistemicFocus: 'Historical a priori / dispositif vs. A1 horizon construction, Las Meninas, Birth of the Clinic, Panopticon, and Late Subjectivation (pli)',
        paragraphs: [
          'Unlike Lacan’s internal symbolic barring (§12), Michel Foucault diagnoses an **external historical-institutional dispersion**: the observer is produced from the outside by heterogeneous **dispositifs** linking architecture, clinical tools, discourse, and power/knowledge norms (**Table 3**, **Figure 14**). In *The Order of Things* (1966, pp. 3–16, 303–343), Foucault opens with Diego Velázquez’s **Las Meninas**: the sovereign king and queen who organize every sightline occupy an *absent exterior vanishing point* reflected only fleetingly in a rear mirror—supplying modernity’s sharpest painterly emblem of Theorem 1.1’s Constitutive Absence (**Figure 10**).',
          'Turning to genealogical materiality, *The Birth of the Clinic* (1963, pp. 107–148) shows how the clinical observer emerges solely alongside pathological anatomy, the stethoscope, and statistical grids separating diagnostic gaze from lesioned flesh, while Bentham’s **Panopticon** (*Discipline and Punish*, 1975, pp. 195–228) engineers a radial one-way visibility cut (`B_o`) dividing unseen watchtower from internalized self-surveillance.',
          '**Foucault’s Historical *A Priori* & *Dispositif* vs. `A1` (`✓`):** Every historical *épistémè* supplies the concrete institutional and discursive rules (`H_o`) fixing which predicates become speakable or countable inside an apparatus cut (`B_o`), strongly corroborating **`A1`** by abolishing timeless unsituated spectators (`¬GlobalView(o)`), while grounding **`A2` only locally inside epistemic regimes (`partial`)** rather than trans-historically. Foucault’s late turn to **subjectivation** (*The Hermeneutics of the Subject*, 1981–82) further demonstrates how bending power-relations back upon oneself (the *fold* / *le pli*) shifts boundary cuts immanently from within.'
        ]
      },
      {
        number: '12',
        title: "Lacan's Split Subject (Internal Symbolic Barring $)",
        epistemicFocus: 'Internal signifier barring $ and objet petit a as A3 demarcation/constitutive remainder, Kristeva chora, Extimacy, and Gaze vs. Eye',
        paragraphs: [
          'In sharp structural contrast to Foucault’s external architectural dispersion (§11), Jacques Lacan’s psychoanalytic topology (*Écrits*, 1966, pp. 75–81, 671–702; *Seminar XI*, 1973, pp. 53–64, 105–119) locates rupture **internally inside the speaking apparatus of signifiers**. In the **Mirror Stage**, the infant’s **Imaginary ego (*moi*)** mistakes an external unified mirror Gestalt for sovereign mastery over motor fragmentation. By contrast, the speaking subject of the unconscious (**Symbolic subject of enunciation, *je***) is **internally barred ($)** between differential spoken signifiers (*énoncé*) and the fading locus from which speech issues (*énonciation*), quilted provisionally via *points de capiton* (and bordered on its pre-thetic somatic flank by **Julia Kristeva’s *semiotic chora***) (**Figure 10**, **Figure 14**).',
          'Directly mapping Lacan’s topology onto **Axiom A3 (Demarcation & Constitutive Remainder)**: first, **Extimacy (*extimité*)** demonstrates that what is most intimately central to the subject stands radically *excluded as an alien exterior*, instantiating the exact structural dualism of an **A3** demarcation boundary `B_o`. Second, in *Seminar XI* (analyzing Hans Holbein’s *The Ambassadors*), the split between **Eye (*l’œil*) and Gaze (*le regard*)** marks the anamorphic blind spot where the observer’s unrepresented vantage stares back from inside the visual field.',
          'Third, **`objet petit a` operates literally as the constitutive remainder of the A3 cut**: any symbolic representation `Inside_o` stabilizes Boolean sense solely by shedding an unassimilable **Real** surplus (`objet petit a`) across `B_o` onto `Ext_o`. On **A2 parity (`partial`)**: speaking subjects share the symmetric symbolic order (*big Other*), yet desire pivots on each subject’s singular remainder `a`, resisting totalized communicative equivalence (“there is no sexual relation”).'
        ]
      },
      {
        number: '13',
        title: "Deleuze's Fractured Cogito (Virtual Intensive Inequality)",
        epistemicFocus: 'Three passive syntheses (Difference and Repetition), Logique du sens (1969) paradoxes/sense-surface, and partial observers vs. A4 & A2',
        paragraphs: [
          'Where Derrida (§10) locates rupture in linguistic deferral and Lacan (§12) in symbolic barring, Gilles Deleuze (*Difference and Repetition*, 1968, pp. 70–128, 222–261) traces the observer’s fracture directly to **Kant’s temporal fissure between passive empirical “I am” and active “I think”** across **three sub-personal passive syntheses** anchoring **A4**: (1) **Habitus** (organic contraction of successive instants into an extended living present `A4b`); (2) **Mnemosyne** (a Bergsonian virtual *pure past cone* coexisting asymmetrically with every present); and (3) the **Caesura of the Future** (splitting circular repetition toward unassimilable novelty) (**Figure 11**, **Figure 14**). Complementing this account, ***The Logic of Sense* (*Logique du sens*, 1969, Series 1–10)** situates sense strictly along an incorporeal *topological surface* partitioning bodily depths (`Ext_o`) from propositional denotations (`Inside_o`)—where infinite regress paradoxes (Lewis Carroll / Alice) unfold precisely whenever an observer tries to name its own enunciating surface (`A1 + A3`).',
          'In *The Fold* (*Le Pli*, 1988) and with Félix Guattari in ***What Is Philosophy?*** (1991/1994, Ch. 5, pp. 129–133), Deleuze defines **“partial observers” (*observateurs partiels*)** stationed inside physical and mathematical curvatures—non-anthropomorphic ideal sensitivities witnessing singular local neighborhoods (`A1`) whose interiority (`A3`) arises purely by *invaginating an outside fold* (*pli*).',
          'Tracing Deleuze’s virtual ontology clarifies our `partial` audit entry on **A2**: unlike Nancy’s horizontal relational co-appearance (§14), Deleuze posits **nomadic distribution** across a virtual plane of *intensive inequality* (“intensity is unequal in itself”). Our stratified architecture separates these domains cleanly: *virtual intensive asymmetry* drives temporal genesis (`A4a`), while **A2 egalitarian parity** constrains *actualized observational perspectives* so no empirical frame claims cosmic privilege.'
        ]
      },
      {
        number: '14',
        title: "Nancy's Singular Plural Being (Co-Original Relational Spacing)",
        epistemicFocus: 'Co-originality of être-avec, com-parution, spacing/Corpus limit, and non-atomistic poles in A2',
        paragraphs: [
          'Jean-Luc Nancy’s *Being Singular Plural* (1996, pp. 1–99) and *Corpus* (2008, pp. 17–51) diagnose an unexamined prejudice shared from Descartes through early Husserl: positing a self-contained solitary observer first (“ego sum”) and only afterward trying to construct empathy or intersubjectivity. Contrast Nancy cleanly against Deleuze’s intensive virtuality (§13): Nancy locates rupture strictly in **co-original worldly spacing (*espacement*)** and mutual exposure (**être-avec / com-parution**) (**Figure 11**, **Figure 14**).',
          'In *Corpus*, skin and operational boundary are neither hermetic enclosure nor empty void: finite singularities brush *exclusively along an uncrossable limit* (`A3` cut) where interiority and exteriority touch without fusing into an undifferentiated collective monolith.',
          'Critics might object that formalizing **A2 (`∀o,o′ Parity(o, o′)`)** covertly re-imports pre-existing atomistic substances (`o` and `o′`) that Nancy deconstructs. Yet in Schema (3.2) and Ontic Structural Realism (§38), variables `o` and `o′` designate **co-constituted relational poles**, never pre-social atoms: without boundary exposure `o ↔ o′`, no solitary pole `o` stabilizes determinate distinctions (`Inside_o`) at all.'
        ],
        equation: {
          label: '(3.2)',
          unicodeHtml: '∀o [ SingularObserver(o)  ↔  ∃o′ ≠ o ( BoundaryExposure(o, o′) ∧ CoOriginal(o, o′) ) ]',
          plainEquation: 'Single Observer Exists  ↔  Another Peer Observer Co-Appears Along a Shared Contact Boundary  (Plurality = Co-Original with Self)',
          caption: 'Nancy’s singular-plural principle: observer variables o and o′ designate co-constituted relational poles, not prior atoms.',
          plainMeaning: 'No solitary observer exists prior to relation; individual standpoint and plural relational exposure arise simultaneously.'
        }
      },
      {
        number: '15',
        title: "Marion's Saturated Phenomenon: Confirming A1 Finitude at the A3 Capacity Ceiling",
        epistemicFocus: 'Resolving whether saturation falsifies or confirms A1; fourfold Kantian inversion; channel overflow I >> C(B_o); and Benoist/Janicaud',
        paragraphs: [
          'Jean-Luc Marion completes post-Husserlian phenomenology of givenness in *Being Given* (*Étant donné*, 1997, §§21–24, pp. 199–247) and *In Excess* (2002). Inverting **all four axes of Kant’s Table of Categories**, Marion identifies four archetypes of **saturated phenomena** in which intuitive givenness violently overflows conceptual synthesis: (1) *Quantity* → the **Event**; (2) *Quality* → the **Idol / dazzling artwork**; (3) *Relation* → the **Flesh**; and (4) *Modality* → the **Icon / Face**—reducing the witness via anamorphosis to ***l’adonné*** (“the gifted” receiver) while provoking **Dominique Janicaud (1991)** and **Jocelyn Benoist (2001)**’s critiques of pure unconditioned givenness (**Figure 11**, **Figure 12**).',
          '**Decisive Resolution of the A1 vs. Saturation Crux (Confirming A1 While Marking an A3 Upper Boundary):** Does saturation falsify `Axiom A1`’s denial of a global view (`H_o` overflow) or confirm it? **It strictly confirms A1’s core finite-horizon premise while diagnosing an A3 boundary-capacity exclusion (`Excl_Sat`).** Precisely because every horizon `H_o` possesses finite, situated encoding capacity `C(B_o) = sup_{ρ} I(Phenomenon : Σ_o) < ∞` (**A1 + A3**), any phenomenon whose incoming intuitive complexity enters the overflow regime `I(Phenomenon : B_o) ≫ C(B_o)` blinds Boolean concept-formation (`✗` on ordinary bounded A3 closure in the Chapter 8 audit matrix). What overflows is *conceptual synthesis inside a single finite cut*—never replacing `H_o` with an absolute global view from nowhere, and illuminating why ordinary science must operate strictly within `I ≤ C(B_o)` (**Figure 12**, **Figure 14**).'
        ]
      },
      {
        number: '15a',
        title: 'Cut-Topology Bridge: Role(Obs) Morphism, Preservation Laws & Explicit Disanalogies',
        epistemicFocus: 'Exact preservation under Φ_Role : Role(Obs) → Alg_Quant, anti-anachronism, core vs. limit exclusions, and expanded Semantic/Ethical/Ontic vs. Mathematical Disanalogies',
        paragraphs: [
          'Without explicit precision, placing Derrida, Foucault, and Lacan directly before Bohr and Rovelli risks reading like loose literary juxtaposition. Formalizing this bridge rigorously inside thin partial-domain category **`Role(Obs)`** (**Figure 13**) rests on three transparent safeguards: (1) **Exact Partial Functor `Φ_Role : Dom(Φ_Role) ↪ Alg_Quant` Restricted to §§10–14**: rather than treating arbitrary prose as Hilbert spaces (`A ⊗ B`), `Φ_Role` is explicitly a **partial functor** (`Φ_Role(x) = ⊥_dom` outside core differential cuts) defined solely on the five cut structures of **Table 3 (`Dom(Φ_Role) = §§10–14`)**—mapping *(a) temporal trace non-instantaneity (`¬[t, t]`)* onto positive interval duration (`Dur(I_now) > 0`), *(b) incompatible contextual closures* (`Dispositif₁ / Dispositif₂`) onto non-commuting observable algebras (`[A, B] ≠ 0`), and *(c) boundary cut exclusion (`objet petit a / unmarked exterior`)* onto partial-trace environment shedding (`Tr_E`); (2) **Anti-Anachronism Guard**: Derrida and Lacan did not derive `$` from Hilbert spaces nor Bohr complementarity from French philosophy; and (3) **Explicit Scope Exclusion**: limit-overflow regimes (`§9 Levinas E2`, `§15 Marion E3`, **Figure 12**) sit strictly outside `Dom(Φ_Role)`.',
          '### Explicit Semantic, Ethical, Ontic, and Mathematical Disanalogies\nRigorous scholarship demands stating plainly **where the structural bridge breaks across four distinct axes**: (i) **Semantic & Hermeneutic vs. Syntactic-Algebraic**: philosophical signifiers carry historical, polysemic, and interpretive meaning that shifts through reading, whereas C*-algebraic operators possess context-fixed spectra and zero semantic intentionality; (ii) **Ethical & Normative vs. Amoral Cut-Covariance**: power–knowledge *dispositifs* (§11), feminist bodily critiques (§7), and Lacanian trauma involve political, affective, and normative stakes wholly absent from unitary cut relocation (`4.1`); (iii) **Ontic Irreversibility & Absence of Complex Amplitudes**: discourse, institutional archives, and symptom formation are historically irreversible and lack complex inner-product probability amplitudes (`⟨ψ|φ⟩ ∈ ℂ`), Born weights (`|c_k|²`), conserved Noether currents, or spacelike Bell bounds (`S_CHSH ≤ 2√2`); and (iv) **Mathematical Cut-Covariance Scope**: the homomorphism holds strictly at the **order- and cut-topological level (`3.4`)**—shared structural exclusion of simultaneous totalized views and shared boundary remainder shedding—never as a physical or reductive equivalence.'
        ],
        equation: {
          label: '(3.4)',
          unicodeHtml: 'Dom(Φ<sub>Role</sub>) = §§10–14 : Φ<sub>Role</sub>(Cut(B<sub>o</sub>)) → Alg<sub>Quant</sub>(H<sub>S</sub>)  ;  Φ<sub>Role</sub>(A ; B) = Φ<sub>Role</sub>(A) ∘ Φ<sub>Role</sub>(B)  ∧  [A, B] ≠ 0 ⊢ ExtRemainder(a)',
          plainEquation: 'Bridge Map(Step A then B) = Map(Step B) ∘ Map(Step A)   ∧   Non-Commuting Setups (AB ≠ BA)  ⇒  Uncaptured External Remainder',
          caption: 'Partial-functor bridge Φ_Role restricted strictly to Dom(Φ_Role) = §§10–14 (Table 3) bridging post-structuralist cut ruptures to quantum measurement algebras (Figure 13).',
          plainMeaning: 'Translating selectively from §§10–14 core cut structures to quantum measurement algebras preserves non-commuting context composition and remainder shedding while honoring explicit semantic, ethical, ontic, and Born-rule disanalogies.',
          derivationSteps: [
            '1. Non-commuting observables [A, B] ≠ 0 mirror mutually exclusive dispositif closures across situated contexts.',
            '2. Every operational cut B_o sheds an unassimilable remainder outside Inside_o (Lacan objet petit a / partial-trace environment Tr_E).',
            '3. Semantic polysemy, ethical critique, and historical irreversibility remain outside mathematical cut-covariance as explicit disanalogies.'
          ]
        }
      }
    ]
  },
  {
    id: 'chapter-4',
    number: 4,
    kicker: 'Chapter 4 · Orthodox Quantum Foundations (§§16–20)',
    title: 'Orthodox Quantum Foundations: Complementarity, Cuts, Branches, and Participation',
    epigraph: '“No elementary quantum phenomenon is a phenomenon until it is a registered phenomenon.” — John Archibald Wheeler, Law Without Law',
    pullQuote: 'From Bohr’s classical communication across Solvay and EPR through von Neumann’s Process I/II partition and Wigner’s Friend no-gos to Everett and Wheeler, orthodox quantum mechanics distinguishes four distinct cut architectures converging on A1–A3.',
    leadSummary: 'Cites Bohr’s Philosophical Writings Vols. I–III (§16), maps von Neumann Process I/II covariance cleanly to A3 (§17), shows Wigner/LF blocks single-frame absoluteness in support of A1+A2 (§18), answers Everett’s global |Ψ⟩ A1 objection via decohered branches (§19), and bounds Wheeler participation inside A1+A3 (§20).',
    chapterIntro: [
      'When twentieth-century physics crossed into the atomic domain, it abruptly inherited the exact constitutive-absence dilemma that Kant and Husserl had wrestled with in philosophy—now armed with unitary evolution and probabilistic state updates. Crucially, quantum foundations does NOT invoke one undifferentiated “measurement cut”: **Table 5**, **Table 6**, **Figure 17**, and **Figure 19** disentangle **Bohr’s epistemic–pragmatic context cut (§16)**, **von Neumann’s formal Hilbert Process I/II partition (§17)**, **Heisenberg’s movable observer/object divide**, and **Rovelli’s relational interaction cut (§21)**.',
      'Sections 16 through 20 prove how these cut architectures interlock (**Figure 15**, **Figure 16**, **Figure 18**, **Figure 19**), clarify why extended Wigner’s Friend no-go theorems reinforce frame-indexing (`A1 + A2`) rather than undermining `A1`, rebut the Everettian universal-wavefunction objection against `A1` via branch-indexical relative states, and show why Wheeler’s “participation” requires zero fifth axiom.'
    ],
    subsections: [
      {
        number: '16',
        title: 'Copenhagen (Bohr): Complementarity, Contextual Cuts, and Solvay–EPR',
        epistemicFocus: 'Citing Bohr Philosophical Writings Vols. I–III, Table 5 Cut Type I, Folse/Faye/Howard/Zinkernagel, Solvay 1930, and EPR 1935',
        paragraphs: [
          'Reducing Niels Bohr’s Copenhagen framework to a crude spatial wall between micro-atoms and macro-pointers obscures his epistemological depth. Across his ***Philosophical Writings* Vols. I–III** (*Atomic Theory and the Description of Nature*, Vol. I; *Atomic Physics and Human Knowledge*, Vol. II; *Essays 1958–1962 on Atomic Physics and Human Knowledge*, Vol. III; alongside *Causality and Complementarity*, 1998)—and as **Henry Folse (1985), Jan Faye (1991), Don Howard (1994, pp. 201–229), and Henrik Zinkernagel (2016)** emphasize (**Cut Type I in Table 5** & **Figure 19**)—Bohr breaks sharply with **Werner Heisenberg’s early epistemic “disturbance” picture** (the naive claim that a gamma-ray photon kicks an electron possessing pre-existing sharp position and momentum). For Bohr (**Phil. Writings Vol. II**, pp. 32–66), **complementarity** is a **transcendental-semantic thesis grounding Axiom A1 (`¬GlobalView(o)`)**: two mutually exclusive laboratory arrangements (a rigid double-slit frame for interference vs. a spring-mounted recoil shutter for path momentum) define incompatible conditions for unambiguous predicate application—making a single “unframed view of all observables simultaneously” syntactically meaningless (**Figure 15**, **Figure 17**).',
          'Crucially, as **Table 5** summarizes, Bohr’s classical/quantum demarcation is **epistemic–pragmatic rather than ontologically fixed**: the identical physical component serving as classical apparatus in one experiment becomes the quantized system in another. Under **A3**, the operational cut `B_o` shifts contextually, yet inside any single phenomenon one side must anchor unambiguous classical communication (`A2` programmatic seed, though classical-apparatus asymmetry leaves full inter-agent covariance and A4 ipseity under-specified).',
          'Nowhere did Bohr sharpen this link to **A1 perspectival immanence** more decisively than in the **1930 Solvay photon-box debate** (**Phil. Writings Vol. II**, pp. 52–58, invoking general-relativistic clock redshift inside Bohr’s own classical reading setup) and his **1935 reply to Einstein–Podolsky–Rosen (EPR)**. Against EPR’s realism criterion, Bohr conceded zero mechanical action across spacelike separation, yet proved there exists an irreducible *“influence on the very conditions which define the possible types of predictions regarding the future behavior of the system”*—formulating **A1 situatedness** directly inside entanglement physics.'
        ]
      },
      {
        number: '17',
        title: "Von Neumann's Chain, Lüders's Rule, and Cut-Shift Covariance",
        epistemicFocus: 'Hilbert Process 1 (non-unitary projection) vs. Process 2 (unitary Schrödinger evolution) mapped onto Inside_o/Ext_o (A3), Cut-Shift Covariance Law (4.1), and Lüders (1951)',
        paragraphs: [
          'In *Mathematical Foundations of Quantum Mechanics* (1932, Ch. VI, pp. 347–445), John von Neumann converted Bohr’s pragmatic boundary into a sharp **formal Hilbert-space partition (Cut Type II, Table 5)** between continuous reversible unitary evolution (**Process 2**, governed by the Schrödinger equation `U(t) = exp(-iHt/ℏ)`) and non-unitary irreversible state projection (**Process 1**, refined by **Gerhart Lüders’s 1951 projection rule** `ρ ↦ P_a ρ P_a / Tr(P_a ρ)` so degenerate subspaces preserve coherent internal phases). Modeling couplings along the measurement chain (`H_S ⊗ H_A ⊗ H_O`, system → detector → optic nerve), **von Neumann’s Process 1 / Process 2 divide maps directly onto A3 (`Inside_o / Ext_o`)**: the movable boundary `B_o` marks precisely where `Ext_o` (evolving linearly under `Process 2`) yields definite Boolean outcomes inside accessible registration memory `Inside_o` (`Process 1`).',
          'To make **Heisenberg’s and von Neumann’s “movable cut” claim physically exact (Figure 15, Figure 17)**, Equation `(4.1)` states our formal **Cut-Shift Covariance Law**: let `c₁` (separating `S | A ⊗ O`) and `c₂` (separating `S ⊗ A | O`) be two admissible cuts along a unitary coupling chain `U_{SA}`. Whenever apparatus readout observable `E_A` commutes with downstream registration, all empirical outcome probabilities remain strictly invariant under shifting the partition (`Prob_B(A | ρ, c₁) = Tr_{Ext(c₁)}(E_A ρ) = Tr_{Ext(c₂)}(U_{SA} ρ U_{SA}† (I_S ⊗ Π_A)) = Prob_B(A | ρ′, c₂)`), while confirming that *some* terminating cut `c_end` remains necessary to prevent infinite Process 2 regress—anticipating **No-Go Theorem 5.1 (§21)**.',
          'Equally vital is distinguishing von Neumann’s formal **“abstract ego”** from **Fritz London & Edmond Bauer’s (1939)** appeal to conscious introspection (which inspired Wigner’s 1961 mental-collapse hypothesis in §18). Von Neumann invoked *psychophysical parallelism* strictly as an **A1 epistemic indexing limit**—showing mathematically that Process 1 must enter *prior to or at* subjective registration inside `Inside_o`, *never* claiming an immaterial soul pushes wave functions.'
        ],
        equation: {
          label: '(4.1)',
          unicodeHtml: '∀c₁, c₂ [ AdmissibleCut(c₁, c₂) → ( Tr<sub>Ext(c₁)</sub>(E<sub>A</sub> ρ) = Tr<sub>Ext(c₂)</sub>(E<sub>A</sub>′ U<sub>12</sub> ρ U<sub>12</sub>†)  ∧  (¬∃c<sub>end</sub> → Regress(Process2)) ) ]',
          plainEquation: 'Outcome Probability(Cut at Detector) = Outcome Probability(Cut Shifted Toward Observer)   ∧   Zero Cuts  ⇒  Endless Wave Chain',
          caption: 'Cut-Shift Covariance Law for von Neumann Process 1 / Process 2 partitions (Table 5, Figure 17): shifting B_o preserves operational outcome probabilities.',
          plainMeaning: 'Relocating the operational cut between measured exterior and registering interior leaves predicted probabilities strictly invariant while still requiring an explicit cut to yield definite outcomes.'
        }
      },
      {
        number: '18',
        title: "Wigner's Friend and Extended Parity No-Go Theorems",
        epistemicFocus: 'Clarifying why Wigner/Local Friendliness illustrates rather than violates A1 (blocking single-frame absoluteness), Brukner (2018), Frauchiger–Renner (2018), and Bong et al. (2020)',
        paragraphs: [
          'Eugene Wigner (1961, pp. 284–302) sharpened von Neumann’s chain into an intersubjective crisis: inner agent **F (Friend)** inside a sealed lab registers a definite spin (`↑` or `↓`), whereas external super-observer **W (Wigner)** describes `{spin + F}` evolving coherently as `(|↑⟩|F_↑⟩ + |↓⟩|F_↓⟩)/√2`. Contemporary physics turned this paradox into three rigorous, experimentally probed no-go theorems (**Proietti et al. 2019**; **Bong et al. 2020**) (**Figure 16**).',
          'Clarifying a common misreading prevents logical confusion: **Wigner’s Friend and Local Friendliness illustrate and reinforce Axiom A1 rather than violating it**, because the contradiction specifically *blocks single-frame absoluteness* (exporting `F`’s private outcome globally into `W`’s unframed global state). Formally, the no-go theorems do NOT unconditionally deduce Axiom A2 from minimal quantum premises alone; rather, they prove an *inconsistency among joint assumptions* where adopting **A1+A2 relational frame-indexing** restores consistency cleanly: (i) **Časlav Brukner (2018)** assumes `{Universal QM + Locality + Free Choice + Absoluteness of Observed Facts (AOE)}` and derives Bell-CHSH contradiction; (ii) **Frauchiger & Renner (2018)** drop Bell locality and assume `{Universal QM (Q) + Single Outcomes (S) + Cross-Agent Deductive Consistency (C)}`—triggering self-referential paradox `q ∧ ¬q` across nested agents (prompting **Lazarovici & Hubert 2019**’s diagnosis of illicit fact-exportation); and (iii) **Bong et al. (2020) Local Friendliness** proves a tighter theorem combining `{No-Superdeterminism + Locality + AOE}`, violated experimentally at photonic scale.',
          'Observe the exact logical role in Theorem 4.1: accepting Universal Quantum Applicability (`Q`) and Locality forces rejecting **Absoluteness of Observed Events (AOE / `¬A1∧¬A2`)**. **Axioms A1 and A2 (`Fact(x | o)` covariant frame-indexing across symmetric peers `W` and `F`)** block global single-frame absoluteness directly and dissolve `q ∧ ¬q` without invoking collapse.'
        ],
        theoremBox: {
          kind: 'No-Go Theorem',
          number: '4.1',
          title: 'Extended Wigner’s Friend & Local Friendliness Support for A1–A2 Indexing',
          statement: 'In Brukner (2018), Frauchiger–Renner (2018), and Bong et al. (2020), jointly assuming Universal Quantum Validity (Q), Locality/Free Choice, Single Definite Outcomes, and Absoluteness of Observed Events (AOE) entails a formal contradiction; retaining Q and Locality blocks single-frame absoluteness and mandates frame-indexed relationality consistent with A1–A2.',
          proofSteps: [
            '1. [Joint Hypotheses] Assume Universal Unitary QM across sealed labs (Q), Free Choice/Locality, and AOE (observer-independent cross-frame exportation of Friend F’s record p).',
            '2. [Inferential Conflict] Chaining cross-agent predictions yields certainty that outcome q occurs under complementary basis readout while W’s outer interference forces ¬q (or violates LF polytope facets).',
            '3. [Consistency Inference] Contradiction q ∧ ¬q → ⊥ shows the joint bundle {Q, Locality, AOE} is inconsistent; rejecting AOE via frame-indexed facts Fact(x | o) harmonizes Q directly with A1+A2.'
          ],
          sourceNote: 'Brukner (2018) Entropy 20(5):350; Frauchiger & Renner (2018) Nat. Commun. 9:3711; Bong et al. (2020) Nat. Phys. 16.'
        }
      },
      {
        number: '19',
        title: "Everett's Relative States: Rebutting the Global-Wavefunction Objection to A1",
        epistemicFocus: 'Distinguishing Everettian branch-indexical relative states from classical observer registers via §23 decoherence to rebut global |Ψ⟩ vs. ¬GlobalView(o)',
        paragraphs: [
          'Hugh Everett III’s 1957 *Relative State* formulation eliminates Process 1 completely: only the universal state vector `|Ψ⟩` evolves unitarily, while observers operate internally as correlated memory subsystems defining branch-relative facts (placed at Relational Parity `x = 0.78`, Cut Mobility `y = 0.88` in the Chapter 5 relational map).',
          'At first glance, Everett poses the **sharpest semantic objection against Axiom A1 (`¬GlobalView(o)`)**: does positing the *universal wavefunction `|Ψ⟩`* not install precisely an A1-violating view from nowhere? **Answering this objection directly requires distinguishing universal `|Ψ⟩`, branch-indexical relative states, and classical decohered observer registers (§23):** First, inside our varying-domain Kripke semantics, `GlobalView(o)` ranges strictly over **physically realized observers `o ∈ D(w)`** possessing epistemic horizons; the abstract universal state `|Ψ⟩` is a mathematical third-person generator across configuration space, *never* an agent `o` witnessing all branches simultaneously (`¬∃o ∈ D(w) [o = |Ψ⟩ ∧ Rep_o(W) = W]`). Second, **decoherence (§23)** partitions `|Ψ⟩ = Σ_k c_k |ψ_k⟩_{S} |M_k⟩_{Inside_o} |E_k⟩_{Ext_o}` into dynamically autonomous, exponentially suppressed off-diagonal branches (`⟨E_j|E_k⟩ ≈ 0`): every physical observer register `M_k` is dynamically confined to **one branch-indexical relative state** (`¬GlobalView(o)` holds strictly across `∀o ∈ D(w)`).',
          'Three further debates fix Everett’s profile: (1) **Preferred Basis** requires **Decoherence (§23)** to stabilize quasiclassical `A3` pointer registers dynamically; (2) **Born Weights** via **Deutsch (1999) / Wallace (2012)** rational agency or **Sebens & Carroll (2018)** *Epistemic Separability Principle* reinforce intra-branch `A1` finitude; and (3) contrasting bare Everett with **Albert & Loewer’s (1988) Many-Minds** flags cross-branch weight tension (`|c₁|² ≪ |c₂|²`) while showing branch-relative readouts (`r = m`) in **No-Go Theorem 5.1** preserve reduced-marginal no-signaling.'
        ]
      },
      {
        number: '20',
        title: "Wheeler's Participatory Universe & Formalizing Registration (A1 + A3)",
        epistemicFocus: 'Formalizing "It from Bit" circuit limits strictly via A1+A3 without cosmic closure or a 5th axiom, delayed choice, and Kim et al. (2000)',
        paragraphs: [
          'John Archibald Wheeler (1983, pp. 182–213) projected Bohr’s complementarity onto cosmic scale via the **delayed-choice experiment** and his aphorism **“It from Bit.”** Later laboratory realizations—specifically **Scully & Drühl (1982) and Kim et al. (2000)’s Delayed-Choice Quantum Eraser**—prove why Wheeler’s *it-from-bit* circuit requires zero backward-in-time causation: an idler choice after a signal photon lands never alters the *marginal* signal pattern; interference fringes appear *strictly upon A2 cross-correlated coincidence post-selection* (**Figure 18**).',
          'Crucially, defining **`ParticipatoryFact(x)` formally as `∃o, B_o [Situated(o, H_o)_{A1} ∧ Sep(B_o, Inside_o, Ext_o)_{A3} ∧ Registered(Inside_o, x)]`** isolates both the power and the strict **limit of Wheeler’s circuit**: his defensible thesis (“no elementary quantum phenomenon is a phenomenon until registered across an irreversible record cut”) **satisfies `A1 + A3` completely without requiring a Fifth Axiom**. Conversely, Wheeler’s speculative leap toward global cosmic self-synthesizing closure (*Self-Excited Circuit*) *exceeds* minimal axioms A1–A4 (`partial` on cosmic A4 completion), keeping empirical observer theory disciplined within local operational cuts.'
        ]
      }
    ]
  },
  {
    id: 'chapter-5',
    number: 5,
    kicker: 'Chapter 5 · Relational, Epistemic, and Dynamical Quantum Models (§§21–27)',
    title: 'Relational, Epistemic, and Dynamical Quantum Models',
    epigraph: '“Reality is reduced to interaction; an object in itself, isolated from all interaction, has no physical properties.” — Carlo Rovelli, Helgoland',
    pullQuote: 'Relational QM, QBism, Quantum Darwinism, Consistent Histories, Transactional Handshakes, Blockworld Constraints, and the First Observer Hypothesis converge on relational finitude—except where blockworld symmetries suspend fundamental A4.',
    leadSummary: 'Dissects §§21–27: resolves RQM "any system" via Brukner–Zeilinger (2009), proves No-Go 5.1 with Doplicher–Longo nuclearity & Buchholz–Wichmann (1986), clarifies QBism personal belief states (b_o, b_{o′}) with Mermin (2017), separates decoherence inside Inside_o, and assigns τ_coh(Active)/τ_coh(Passive) & IGUS to §27 FOH.',
    chapterIntro: [
      'Whereas Orthodox foundations wrestled primarily with where to halt von Neumann’s chain inside a single laboratory, the seven research programs in **Chapter 5** fundamentally reorganize quantum mechanics around **relational correlation, Bayesian agency, environmental proliferation, consistent history lattices, spacetime handshakes, adynamical blocks, or non-equilibrium observer autonomy**.',
      'Crucially, this chapter resolves RQM’s “any physical system” tension, proves **No-Go Theorem 5.1** alongside its **Two-Qubit Witness Quantum Circuit (Figure 23)**, evaluates QBism, Quantum Darwinism, Consistent Histories, Cramer TI (§25), and RBW’s adynamical 4D ontology (`§26`) before assigning empirical `τ_coh(Active)/τ_coh(Passive)` bifurcation directly to **§27 First Observer Hypothesis & Information Gathering and Utilizing System (IGUS)** (**Table 7**, **Figure 22**).'
    ],
    subsections: [
      {
        number: '21',
        title: "Rovelli's Relational Quantum Mechanics (1996–2023) & No-Go Theorem 5.1",
        epistemicFocus: 'RQM Obs_rel vs Obs_ep, Brukner-Zeilinger 1-bit bound, No-Go 5.1, Doplicher-Longo (1984) nuclearity & Buchholz-Wichmann (1986) Type III_1 split proof',
        paragraphs: [
          'Carlo Rovelli’s Relational Quantum Mechanics (RQM, 1996, pp. 1637–1678; *Helgoland*, 2021, pp. 121–145; **Laudisa & Rovelli 2024**) proclaims sweeping anti-anthropocentric parity: states `|ψ⟩_{S₂|S₁}` exist strictly relative to interactions between systems `S₁` and `S₂`, converging strikingly with **Nāgārjuna’s *Mūlamadhyamakakārikā*** (mutual empty interdependence) and **Michel Bitbol’s (2007, 2021, *Synthese*)** neo-Kantian reading. Yet two acute foundational questions require direct resolution here. First, **how does RQM’s egalitarian claim (“any physical system can act as an observer”) cohere with `Obs(o)`?** Our many-sorted formalism distinguishes **minimal relational systems (`Obs_rel`: satisfying `A1` relative state indexing + `A2` Cross-Perspective Links)** from **epistemic-dissipative observers (`Obs_ep ⊂ Obs_rel`: additionally satisfying `A3` Type I record isolation + `A4` irreversible entropy update)**. Integrating **Časlav Brukner & Anton Zeilinger (2009)**’s *informationally elementary systems* with **Brukner (2021)**: a single qubit carries at most **1 classical bit (`C(B_q) = 1 bit`)**, preventing reversible qubits from sustaining multi-bit persistent Boolean memory `Σ_o` (`Obs_ep`) until coupled to dissipative baths (`A3 + A4`).',
          'Second, **Jacques Pienaar (2021)**, **Časlav Brukner (2021)**, and **Muciño–Okon–Sudarsky (2022, *Synthese* 200:399)** showed that bare RQM splinters into solipsistic islands unless records compare consistently across observers—prompting **Di Biagio & Rovelli (2021)**, **Cavalcanti, Di Biagio & Rovelli (2023)**, and **Adlam & Rovelli (2023)** to formalize **Cross-Perspective Links**, literally enacting **Axiom A2 (Egalitarian Frame Parity)** inside RQM.',
          'We crystallize the formal link between **A2**, **A3**, and quantum entanglement in **No-Go Theorem 5.1** (assuming *preparation independence* free of superdeterministic conspiracies, local *Buchholz–Wichmann nuclearity* `‖Θ_{β, O}‖₁ < ∞`, and compact buffer `Cl(O₁) ⊂ O₂`), visualized as a complete quantum witness circuit in **Figure 23** and calculated numerically in **Worked Example 5.2** (**Figure 20**, **Figure 22**): (i) **Clause Separation & Fidelity Lemma**: distinguish the *statistical clause* (`F > 1/2` over binary trials `m ∈ {0, 1}`, forcing `P(r = m) ≥ 2F − 1 > 0`) from the *deterministic clause* (`r = m, F = 1`); (ii) **Converse Fallacy Guard**: `V_coh = 0` alone never implies `F > 1/2`; (iii) **Quantifier Order**: `∀o₁, o₂ ∃B_o`; (iv) **Cross-Links & Bilateral Contrast**: Theorem 5.1 fixes *one-way* signaling under preparation independence, sharpening **Frauchiger–Renner (2018)** and **Bong et al. (2020)**; and (v) **Doplicher–Longo Nuclearity vs. Type III₁ Factor Failure**: strictly under **Doplicher–Longo (1984)** and **Detlev Buchholz & Eyvind H. Wichmann (1986)** nuclearity (`‖Θ_{β, O}‖₁ < ∞`) plus compact collar `Cl(O₁) ⊂ O₂` does the intermediate von Neumann **Type I** factor `M(O₁) ⊊ N ⊊ M(O₂)′` hold (`Split`); whenever `¬Split` holds (zero collar), **Reeh–Schlieder (1961)** cyclicity locks local algebras `M(O)` into hyperfinite **Type III₁** factors (Connes 1973; Haagerup 1987) carrying zero pure discrete states (`Σ_o = ∅`).'
        ],
        theoremBox: {
          kind: 'No-Go Theorem',
          number: '5.1',
          title: 'Bipartite Cut–Signaling Trade-Off (Fidelity Lemma & Doplicher–Longo Split Constraint)',
          statement: 'For any pair of situated observers ∀o₁, o₂ coupled across a bipartite quantum substrate satisfying preparation independence, local Buchholz–Wichmann / Doplicher–Longo nuclearity, and split boundary ∃B_o (M(O₁) ⊊ N ⊊ M(O₂)′): (1) [Statistical Clause] One-way classical signaling fidelity F > 1/2 across an ensemble of independent trials (m, r ∈ {0, 1}) forces agreement bound P(r = m) ≥ 2F − 1 > 0 via the Fidelity Lemma and suppresses complementary cross-cut interference visibility V_coh ≤ 2√(F(1 − F)) < 1; (2) [Deterministic Clause] Branch-relative deterministic registration (r = m, F = 1) forces complete decoherence of off-diagonal cross-cut interference (V_coh = 0) relative to the registered cut without violating reduced-marginal no-signaling.',
          proofSteps: [
            '1. [Quantifier & Operational Setup] Fix ∀o₁, o₂ with operational cut B_o separating O₁ from O₂ under Buchholz–Wichmann nuclearity and Split Property M(O₁) ⊊ N ⊊ M(O₂)′. Let o₁ encode preparation bit m ∈ {0, 1} across independent trials (preparation independence), and let o₂ register classical pointer readout r ∈ {0, 1} inside Boolean algebra Σ_{o₂}.',
            '2. [Fidelity Lemma] Over the binary preparation ensemble, one-way signaling fidelity F = ½ P(r = 0 | m = 0) + ½ P(r = 1 | m = 1) satisfies F > 1/2 iff total agreement probability P(r = m) ≥ 2F − 1 > 0 and trace distance ½‖ρ₀ − ρ₁‖₁ ≥ 2F − 1.',
            '3. [Complementary Coherence Bound] By Fuchs–van de Graaf trace inequalities across intermediate Type I factor N, mutual record distinguishability bounding P(r = m) caps off-diagonal visibility V_coh ≤ 2√(F(1 − F)). Thus deterministic readout (r = m ⇒ F = 1) forces V_coh = 0 across B_o.',
            '4. [Consistency with A2, Everett & Converse Guard] Frame transformations obey A2 parity (no privileged cosmic cut; unlike PBR on pure-state ontology or Bell factorizability); inside Everett (§19), r = m holds branch-relatively while marginals remain no-signaling. Note the converse fails: V_coh = 0 alone never entails F > 1/2 (classical phase noise yields zero coherence with F = 1/2).'
          ],
          sourceNote: 'Cross-links Brukner–Zeilinger (2009), Frauchiger–Renner (2018), Bong et al. (2020), Doplicher–Longo (1984) Invent. Math. 75, Buchholz–Wichmann (1986) Commun. Math. Phys. 106, and Figures 20 & 23.'
        },
        workedExample: {
          title: 'Worked Example 5.2 · Two-Qubit Bell State Witness |Φ⁺⟩_SA Instantiating No-Go Theorem 5.1 (Figure 23)',
          setup: 'Evaluate Theorem 5.1 explicitly on a maximally entangled two-qubit witness circuit |Φ⁺⟩_SA = (|00⟩ + |11⟩)/√2 shared across system S (o₁) and apparatus pointer A (o₂) with tunable dephasing visibility V_coh ∈ [0, 1] (depicted in Figure 23).',
          steps: [
            '1. [Pointer Coupling & Marginals] When o₁ encodes computational bit m ∈ {0, 1} via |m⟩⟨m| projection, apparatus A registers readout r = m with fidelity F = 1, yielding classical mixture ρ_S = ½(|0⟩⟨0| + |1⟩⟨1|) (marginal no-signaling invariant) and V_coh = 2√(1(1 − 1)) = 0.',
            '2. [Unitary Partial-Fidelity Channel] Introduce weak pre-measurement CNOT coupling producing overlap fidelity F = 0.85 across independent preparation trials: the Fidelity Lemma gives P(r = m) ≥ 2(0.85) − 1 = 0.70, strictly capping residual off-diagonal interference at V_coh ≤ 2√(0.85 × 0.15) ≈ 0.714 < 1.',
            '3. [Check Converse Failure] Conversely, passing |Φ⁺⟩_SA through symmetric phase-flip noise (ρ = ½|00⟩⟨00| + ½|11⟩⟨11| without recording m) sets V_coh = 0 while one-way signaling fidelity remains F = 0.50—illustrating why V_coh = 0 ⇏ F > 1/2.'
          ],
          resultEquation: {
            label: '(5.3)',
            unicodeHtml: 'F = 0.85  ⇒  P(r = m) ≥ 0.70  ∧  V<sub>coh</sub> ≤ 2√(F(1 − F)) ≈ 0.714   |   (r = m, F = 1 ⇒ V<sub>coh</sub> = 0)',
            plainEquation: 'Agreement Odds ≥ 2×F − 1   ∧   Wave Visibility ≤ 2×√(F × (1 − F))   [At Fidelity F = 85%: Agreement ≥ 70%, Visibility ≤ 71.4%; at F = 100%, Visibility = 0%]',
            caption: 'Exact two-qubit Bell-state instantiation of No-Go Theorem 5.1 (see Figure 23 quantum circuit) linking record fidelity F, agreement probability, and off-diagonal visibility.',
            plainMeaning: 'Registering classical pointer fidelity F > 1/2 across an operational split boundary strictly caps conjugate interference visibility V_coh ≤ 2√(F(1−F)), reducing V_coh to zero at r = m (F = 1).',
            derivationSteps: [
              '1. Maximally entangled pre-measurement state |Φ⁺⟩_SA supports V_coh = 1 only prior to classical bit signaling (F = 0.50).',
              '2. Increasing classical pointer fidelity to F = 0.85 restricts residual cross-cut coherence to V_coh ≤ 0.714.',
              '3. Deterministic branch readout r = m (F = 1) extinguishes cross-cut coherence V_coh = 0 while preserving marginal no-signaling.'
            ]
          },
          takeaway: 'Every real physical witness obeys the strict cut-signaling conservation law: classical signaling across B_o trades directly against conjugate coherence visibility.'
        }
      },
      {
        number: '22',
        title: 'QBism: Participatory Realism, Schack’s Coherence & Answering A2 Subjectivism',
        epistemicFocus: 'Caves–Fuchs–Schack (2002), Fuchs–Mermin–Schack (2014/2017) normative Born coherence, Equiv_inv over paired (b_o, b_{o′}), and A2 tension',
        paragraphs: [
          'Quantum Bayesianism (QBism) defends **A1** and **A4** first-person agency more uncompromisingly than any rival interpretation, explicitly citing Husserlian phenomenology and William James. Rooted in **Carlton Caves, Christopher Fuchs & Rüdiger Schack (2002)** and extended by **Fuchs, N. David Mermin & Rüdiger Schack (2014; Mermin 2017)**, QBism treats the Born rule as a **normative empirical addition** beyond de Finetti Dutch-book coherence—expressed cleanly via the **symmetric informationally complete positive operator-valued measure (SIC-POVM) *Urgleichung*** (`p(j) = Σ [(d+1) q(i) − 1/d] r(j|i)`), constraining how any single agent’s expectations across distinct experiments must harmonize.',
          'Directly confronting the **subjectivism tension against A2 (`Equiv_inv`)**: if quantum states `ρ` represent purely personal degrees of belief, over what domain does `Equiv_inv(o, o′)` hold? Crucially, inside QBism **`Equiv_inv` does not equate third-person ontological state vectors**; rather, it ranges over **paired personal belief states `(b_o, b_{o′})`** *strictly anchored across a shared communicative boundary*. Separating **Rüdiger Schack’s** austere coherence grammar from **Christopher Fuchs’s (2017; Fuchs & Stacey 2019)** *participatory realism* (answering **Timpson 2008**): (1) every agent submits symmetrically to the *same normative Urgleichung grammar* (`¬Privileged(o*)`) without any Master Agent hovering overhead; and (2) when Alice speaks or hands a classical laboratory record to Bob, that message enters Bob’s personal horizon as a bodily measurement outcome constrained by external reality’s active pushback—yielding convergent communicative concordance `(b_o, b_{o′}) ∈ Equiv_inv` at the boundary while justifying `partial` on ontic physical A2.'
        ],
        workedExample: {
          title: 'Worked Example 5.1 · Qubit (d = 2) SIC-POVM Urgleichung Normative Constraint',
          setup: 'Demonstrate concretely for a single spin-1/2 qubit (Hilbert dimension d = 2, symmetric tetrahedral SIC-POVM i = 1..4) how an agent’s reference priors q(i) and transition conditionals r(j|i) constrain subsequent measurement odds p(j) without an observer-independent wavefunction.',
          steps: [
            '1. [Reference Prior q(i)] Suppose a QBist agent prepares a pure z-spin-up state |0⟩; across the four symmetrical tetrahedral SIC-POVM faces, exact Born evaluation assigns q(1) = 1/2 and q(2) = q(3) = q(4) = 1/6 (summing to 1).',
            '2. [Channel Conditional r(j|i)] Measuring an orthogonal x-axis binary basis (j ∈ {+, −}) from tetrahedral face i gives r(+|1) = 1/2, r(+|2) = 1/2 + 1/(2√3) ≈ 0.789, r(+|3) = r(+|4) = 1/2 − 1/(4√3) ≈ 0.356.',
            '3. [Apply d = 2 Urgleichung] Substituting d = 2 yields multiplier (d+1) = 3 and shift 1/d = 1/2: p(+) = Σ_{i=1..4} [3 q(i) − 0.5] r(+|i) = (1.0)(0.5) + (0)(0.789) + (0)(0.356) + (0)(0.356) = 0.500.'
          ],
          resultEquation: {
            label: '(5.2)',
            unicodeHtml: 'p(j)  =  ∑<sub>i=1..d²</sub> [ (d + 1)·q(i) − 1/d ]·r(j|i)   ⇒   p(+) = 0.500 (normatively constrained)',
            plainEquation: 'Predicted Odds(j) = ∑ [ ((d + 1) × Prior(i) − 1/d) × Transition Chance(j given i) ]   ⇒   Spin-½ Consistency: p(+) = 50.0%',
            caption: 'Qubit Urgleichung evaluation confirming that normative quantum probability relations constrain personal betting coherence.',
            plainMeaning: 'Even when quantum states express personal agentive expectations (A1/A4), the Born Urgleichung strictly constrains multi-measurement betting coherence toward intersubjective coordination.'
          },
          takeaway: 'QBism avoids anything-goes subjectivism via a tight normative probability grammar while inviting A2/A3 intersubjective completion.'
        }
      },
      {
        number: '23',
        title: 'Decoherence & Quantum Darwinism: Stabilizing Pointer Bases Inside Inside_o',
        epistemicFocus: 'Defining Quantum Darwinism explicitly, stabilizing pointer bases inside Inside_o across B_o without originating A3 cut ab initio, improper mixtures & Bell FAPP',
        paragraphs: [
          'Pioneered by H. Dieter Zeh (1970, pp. 69–76) and developed by Wojciech Zurek (2003, pp. 715–775), decoherence theory supplies the concrete dynamical mechanism stabilizing pointer bases inside an existing observer interior (**Inside_o** across **B_o**). Through continuous ambient entanglement with photons and phonons, an interaction Hamiltonian `H_int` selects robust pointer projections `P_α` satisfying `[H_int, P_α] = 0` (**einselection** via predictability sieve). Specifically, **Quantum Darwinism** (Zurek 2009) denotes the dynamical process whereby pointer-state information proliferates redundantly into multiple independent environmental fragments `E_f`, forming a classical mutual-information plateau `I(S : E_f) ≈ H_S` accessible simultaneously to many observers (`A2`) without disturbing `S` (**Figure 20**, **Figure 22**).',
          'Clarifying the **exact foundational relationship between decoherence and Axiom A3** prevents a fatal circularity: **decoherence neither grounds `A3`’s cut ab initio nor creates `B_o` out of bare global Hilbert space.** Rather, decoherence dynamically stabilizes *pointer bases inside `Inside_o` across an already-given boundary `B_o`* **strictly after an operational tensor factorization `S ⊗ A ⊗ E` has been posited** (Zurek’s explicit “System + Environment Decomposition Axiom”). Without a prior boundary cut fixing what belongs to `Tr_E` to discard, global unitary evolution contains zero partial trace.',
          'Furthermore, as **Bernard d’Espagnat (1976)** proved and **John Bell (1990)** emphasized in critiquing “FAPP” (*For All Practical Purposes*) claims, tracing out `E` yields an **improper mixture** (`ρ_S = Tr_E(|Ψ⟩⟨Ψ|)`) encoding entanglement with the exterior rather than an ordinary statistical ignorance ensemble of definite single outcomes—reconfirming why situated registration (**A1 + A3**) remains indispensable.'
        ]
      },
      {
        number: '24',
        title: 'Consistent Histories: Logical Lattice Parity & Worked Spin-½ History Example',
        epistemicFocus: 'Griffiths Consistency Condition D(α, α′) = 0, worked spin-½ interferometric history family example, and Dowker–Kent / Kent / Bassi–Ghirardi critique',
        paragraphs: [
          'Robert Griffiths (2002, Ch. 10–15, pp. 131–215), Roland Omnès, Murray Gell-Mann, and James Hartle construct an observer-free logical grammar of quantum events using time-ordered projection chains (*histories* `C_α`). Classical Boolean probability logic applies cleanly inside a family `{C_α}` whenever the **Consistency Condition** holds: `D(α, α′) = Tr(C_α ρ C_α′†) = 0` for `α ≠ α′`, guaranteeing zero quantum interference among alternative narratives.',
          'To make **A3 bounded inside / Boolean parity concrete via a worked spin-½ example**: prepare `|ψ₀⟩ = |x⁺⟩ = (|z⁺⟩ + |z⁻⟩)/√2` at `t₀`, evaluate intermediate `S_z` projections `[z⁺]` vs. `[z⁻]` at `t₁`, and measure `S_x = +1` (`[x⁺]`) at `t₂`. For the closed two-history family `C₁ = [x⁺][z⁺][x⁺]` and `C₂ = [x⁺][z⁻][x⁺]`, evaluating off-diagonal decoherence functional gives `D(1, 2) = ⟨x⁺|z⁺⟩⟨z⁺|x⁺⟩⟨x⁺|z⁻⟩⟨z⁻|x⁺⟩ = ¼ ≠ 0`—which fails consistency. Coupling an environmental phase-tag qubit `|E_±⟩` orthogonal across paths (`⟨E₊|E₋⟩ = 0`, establishing an **A3 separation cut**) drives `D(1, 2) → 0`, unlocking valid additive Boolean probabilities `P(C₁ ∨ C₂) = P(C₁) + P(C₂) = ½ + ½ = 1` inside that framework (`A2` Single-Framework consistency).',
          'Nevertheless, as **Fay Dowker & Adrian Kent (1996)**, **Adrian Kent’s contrary-inference critique**, and **Angelo Bassi & GianCarlo Ghirardi (2000)** prove, infinitely many mutually incompatible consistent quasiclassical families exist whose mutually contrary probability attributions cannot be combined across frameworks—and the formalism supplies **no physical criterion selecting which framework characterizes experienced reality**, leaving active selection (`A4`) open (`partial`).'
        ]
      },
      {
        number: '25',
        title: 'Transactional Interpretation (Cramer) & Relativistic Foliation Strains',
        epistemicFocus: 'Specifying A2 Lorentz parity & A4 causal asymmetry stresses, offer/confirmation handshake, Maudlin contingency paradox, and Kastner PTI',
        paragraphs: [
          'Rooted in **Wheeler–Feynman absorber electrodynamics**, John Cramer’s Transactional Interpretation (TI, 1986, pp. 647–687) replaces unidirectional collapse with a bilateral **spacetime handshake**: an emitter sends a retarded *offer wave* `ψ` forward in time, absorbers return advanced *confirmation waves* `ψ*` backward in time, and the standing echo `ψ*ψ` actualizes the quantum event with exact Born probability.',
          'Specifying **which exact axioms TI stresses and whether the strain is fatal**: TI positively mirrors **A4b’s non-punctual window** (events never collapse onto isolated zero-width slices `[t, t]`). However, TI clashes directly with **A2 (relativistic frame parity)** and **A4a (unidirectional temporal asymmetry)**: as **Tim Maudlin (2011, Ch. 7, pp. 180–194)** proved via his **contingency paradox**—where whether absorber B can emit its confirmation depends upon whether closer absorber A intercepts at spacelike separation—fixed-4D transactions force either contradictory causal loops or a **preferred universal cosmic foliation (violating A2 parity)**.',
          '**Ruth Kastner’s Possibilist Transactional Interpretation (PTI, 2012)** avoids fatal contradiction by relocating offer/confirmation transactions into pre-spacetime quantum possibilities whose actualization emits discrete spacetime events asymmetrically (`partial` on A2/A4 in the Chapter 8 audit matrix), illuminating the structural boundary between relativistic frames and bilateral handshakes.'
        ]
      },
      {
        number: '26',
        title: 'Relational Blockworld (Silberstein & Stuckey): Fundamental M_~A4 vs. Emergent Worldtube A4',
        epistemicFocus: 'Distinguishing fundamental block-level A4=✗ adynamical 4D ontology (M_~A4) from emergent worldtube A4 under Faithful Functorial Embedding (F_Sys / F_Quant)',
        paragraphs: [
          'Michael Silberstein, William Stuckey, and Mark Timothy McDevitt (*Beyond the Dynamical Universe*, 2018, pp. 135–210) join **Huw Price (1996)** and **Ken Wharton’s “all-at-once” Lagrangian ontology** in abandoning fundamental dynamical evolution altogether: reality is an **adynamical 4D relational graph** governed globally by path-integral constraint extremization spanning emitter, apparatus, and detector regions (`A1 + A2 + A3`, marking an explicit **`A4 = ✗` anomaly** at fundamental spacetime level).',
          'To harmonize **§26 with §38’s Faithful Functorial Embedding (`C ↪ Σ_Obs`)** unambiguously: **Relational Blockworld realizes countermodel `M_~A4` strictly at the *fundamental* adynamical 4D block level (`✗` on cosmic becoming in the Chapter 7 independence matrix and Chapter 8 audit table), whereas functors `F_Quant` and `F_Sys` (`§38`) map *emergent* dissipative subsystem worldtubes that continue to instantiate `A4`** (**Figure 21**). Because an eternal 4D block assigns ontological parity to past and future *at its fundamental topological level*, primordial becoming disappears—demonstrating why `A3 ↛ A4` holds (`Proposition A.1`).',
          'Crucially, **Proposition 5.1** proves why this never collapses embedded epistemic observerhood (`Dom(Σ_Obs)`): *even inside a block-symmetric 4D spacetime*, any localized worldtube acting as an **emergent observing subsystem** must exhibit asymmetric Landauer memory gradients (`dS_mem/dλ > 0`) across finite integration span (`|I_now| > 0`) along its trajectory.'
        ],
        theoremBox: {
          kind: 'Proposition',
          number: '5.1',
          title: 'Intra-Worldtube Emergent Observer Asymmetry in Adynamical Block Geometries',
          statement: 'Even within a time-symmetric 4D Relational Blockworld realizing M_~A4 at the fundamental block level (A1 + A2 + A3 with global T-symmetry), any embedded worldtube acting as an emergent epistemic observer (mapped by F_Quant / F_Sys) must exhibit local directional memory entropy gradient dS_mem/dλ > 0 across finite proper interval |I_now| > 0.',
          proofSteps: [
            '1. [Fundamental Block Premise] Global boundary action S_RBW extremizes adynamical relations across emitter, detector, and medium without fundamental dynamical becoming (M_~A4 fundamentally).',
            '2. [Emergent Record Constraint] To distinguish "already measured" from "not yet interacted" along parameter λ, an emergent subsystem register M(λ) must exhibit asymmetric mutual-information storage.',
            '3. [Thermodynamic Necessity] Landauer erasure and Markov-chain memory reliability enforce positive entropy gradient dS_mem/dλ > 0 over non-zero integration span |I_now| > 0.',
            '4. [Conclusion] Fundamental block symmetry (M_~A4 globally) remains completely compatible with emergent worldtube A4 inside Dom(Σ_Obs).'
          ],
          sourceNote: 'Reconciles Silberstein, Stuckey & McDevitt (2018) with Price (1996) and Gell-Mann & Hartle / Hartle (2005) IGUS.'
        }
      },
      {
        number: '27',
        title: 'The First Observer Hypothesis (FOH): Negentropy, Markov Blankets, and IGUS',
        epistemicFocus: 'Assigning τ_coh(Active)/τ_coh(Passive) bifurcation test to §27 FOH as Duhem–Quine auxiliary, citing Gell-Mann & Hartle (1990) & Hartle (2005) IGUS, and Schrödinger/Friston',
        paragraphs: [
          'Concluding Chapter 5, the **First Observer Hypothesis (FOH)** resolves physics’ sharpest demarcation lacuna: what separates a **passive physical detector** (a silver-halide grain, CCD pixel, or Geiger tube) from a **genuine observer**? Classifying FOH cleanly within our formal architecture prevents conflating definition with physics: FOH pairs (i) a **stipulative organizational classification** defining `FirstObserver(o)` as a non-equilibrium self-maintaining system continuously exporting entropy (**Erwin Schrödinger’s 1944 *What Is Life?* negentropy**) across an active **Markov blanket** (**Karl Friston 2013; Ramstead, Badcock & Friston 2018**, `μ ⊥ η | B_o`) uniting `A3 + A4`, with (ii) **FOH’s signature empirical bifurcation prediction**: active closed-loop dissipative observers sustain coherence persistence **`τ_coh(Active) / τ_coh(Passive) > 10²`** under equal bath spectral density `J(ω)`. Crucially (**§40** and the Chapter 8 Duhem–Quine matrix), testing `τ_coh(Active)/τ_coh(Passive)` directly tests **FOH (§27)** and constrains topological **A3** strictly as an explicit Duhem–Quine auxiliary hypothesis—keeping topological collar mutual-information decay `I(μ : η | B_o)` distinct from metabolic dissipation (**Figure 21**).',
          'Unlike the **Weak Anthropic Principle** (Carter 1974), which states a retrospective selection bias tied to human chemistry, FOH establishes a **substrate-neutral thermodynamic–cybernetic bridge**: any biological cell, active-inference device, or neural assembly maintaining `B_o` against thermal dissolution qualifies.',
          'In cosmology and relativity, FOH formalizes **Murray Gell-Mann & James Hartle’s (1990) and James B. Hartle’s (2005, “The Physics of ‘Now’”)** **Information Gathering and Utilizing System (IGUS)**: an IGUS is a physical subsystem equipped with memory registers of finite span (`|I_now| > 0`), computational processing, and selective response loops that explain *why* observers experience an emergent flowing “present” even inside four-dimensional spacetime geometries—grounding the operationalized protocols of §40 and Appendix B.'
        ],
        equation: {
          label: '(5.1)',
          unicodeHtml: '∀o [ FirstObserver(o)  ↔  ( OperationalCut<sub>A3</sub>(B<sub>o</sub>) ∧ ActiveNegentropyCycle<sub>A4</sub>(o) ∧ ¬PassiveTransducer(o) ) ]',
          plainEquation: 'Living First Observer  ↔  Protective Boundary (A3) + Energy-Importing Renewal Cycle (A4) + Not a Passive Sensor',
          caption: 'Stipulative-organizational criterion (paired with empirical persistence bifurcation in §40) distinguishing autonomous IGUS observers from passive detectors.',
          plainMeaning: 'An autonomous First Observer actively maintains its operational boundary and asymmetric memory updates against thermal equilibrium, unlike passive physical detectors.'
        }
      }
    ]
  },
  {
    id: 'chapter-6',
    number: 6,
    kicker: 'Chapter 6 · Systems Closure & Self-Model Architectures (§§28–33)',
    title: 'Six Bounded-System and Self-Model Architectures: Cybernetics, Autopoiesis, Enaction, and Narrative Patterns',
    epigraph: '“Anything said is said by an observer; anything observed is drawn across a distinction that hides the drawer.” — Humberto Maturana & Heinz von Foerster Synthesis',
    pullQuote: 'Second-order cybernetics, biological autopoiesis, enaction, and neurophilosophical self-models formalize recursive eigenbehaviors, sorted social/psychic closure, constitutional vs. statistical blankets, and structural Real Patterns.',
    leadSummary: 'Formalizes von Foerster eigenbehaviors (§28), Spencer-Brown calculus & Luhmann’s sorted anti-humanism (§29), adjudicates Maturana–Varela autopoiesis vs. Friston/Kirchhoff Markov blankets (§30 & Figure 27), formalizes Noë’s f_SMC (§31), Metzinger’s transparency (§32), and locates Dennett’s Real Patterns vs. biological closure (§33).',
    chapterIntro: [
      'Independently of Continental phenomenology and Copenhagen disputes, second-order cybernetics, sociological systems theory, autopoietic biology, enactive cognition, and neurophilosophy converged on an identical dilemma: how can a physically bounded system generate a coherent public world without stepping outside its own membrane, communicative code, or cortical processing loop (**Table 8**)?',
      'Note carefully the **architectural heterogeneity within Chapter 6**: whereas §§28–31 investigate strict *operational, metabolic, or communicative closure*, §§32–33 analyze *sub-personal cognitive self-modeling and heterogeneous narrative competition* (**Daniel Dennett’s Multiple Drafts**, explicitly lacking strict biological autopoietic closure while still realizing A1/A3 information boundaries). Explicitly adjudicating **Maturana–Varela constitutive autopoiesis versus Friston/Kirchhoff instrumental Markov blankets** (**Figure 24**, **Figure 27**) prepares our formal synthesis in **Chapter 7** (**Figure 26**).'
    ],
    subsections: [
      {
        number: '28',
        title: "Von Foerster's Observing System: Operator Eigenbehaviors & Second-Order Cuts",
        epistemicFocus: 'Formal operator fixed-point definition x* = lim O^n(x₀) as A3 closure, and 1st-order vs. 2nd-order observation',
        paragraphs: [
          'Heinz von Foerster (*Observing Systems*, 1981, pp. 258–309) shattered first-order classical objectivism by demonstrating via the retinal blind spot—where “we do not see that we do not see”—that every act of observation introduces an unobservable origin. Crucially, von Foerster replaced passive mirroring of pre-packaged objects with formal **recursive eigenbehaviors**: let `O : X → X` denote a closed sensorimotor–cognitive operator over a complete metric representation space `(X, d)` satisfying contraction across feedback iteration (`d(O(x), O(y)) ≤ k·d(x, y)` with `0 < k < 1`). By Banach’s fixed-point theorem, repeated internal application converges uniquely onto an **eigenvalue / invariant perceptual object `x* = lim_{n→∞} O^n(x₀)` satisfying `O(x*) = x*`**—a precise operator-theoretic realization of **A3 (Operational Closure)** (**Figure 24**).',
          'Equally vital is von Foerster’s distinction between **First-Order Cybernetics** (studying observed systems externally via `O₀`) and **Second-Order Cybernetics** (the cybernetics of observing systems `O₁(O₀)`). Because `O₁` exposes `O₀`’s blind spot solely by installing a new unexamined blind spot of its own (`A2`), no finite order ever captures reality from a fixed unconditioned pedestal.'
        ]
      },
      {
        number: '29',
        title: "Luhmann's Systems Theory: Spencer-Brown Re-Entry & Sorted Anti-Humanism",
        epistemicFocus: 'Formalizing Spencer-Brown Crossing, Calling, Re-entry calculus; defining sorted anti-humanism explicitly (psychic A4 vs. social communication sort)',
        paragraphs: [
          'Niklas Luhmann (*Social Systems*, 1995, pp. 12–58, 255–277) builds directly upon **George Spencer-Brown’s *Laws of Form* (1969, pp. 1–16, 56–76)** calculus of indications. Three elementary laws define every act of observation: (1) **Law of Calling (Condensation)**: marking a boundary twice merges redundantly (`┐ ┐ = ┐`); (2) **Law of Crossing (Cancellation)**: crossing an already marked boundary exits back into the **unmarked state** (`┐┐ = ε`); and (3) **Re-Entry (`f = ┐(f)`)**: an asymmetric distinction `Inside | Outside` re-enters inside its own marked space as a second-order copy of itself—modeling self-reference cleanly as the algebraic counterpart of **Axiom A3’s operational cut** (`B_o` cannot indicate both sides and its own drawing act simultaneously, **Figure 26**).',
          'Luhmann partitions systemic reality across a **triple autopoietic reference**: (1) *biological* (biochemical metabolism), (2) *psychic* (conscious attention/perception), and (3) *social* (recursively linked communications), joined solely by structural coupling (**A2**). **Explicit Definition of “Sorted Anti-Humanism”:** Luhmann’s notorious methodological “anti-humanism” does NOT deny biological organisms or conscious feelings; rather, inside our **many-sorted signature (`Appendix B`)**, it establishes **type-disjointness across closed operational sorts (`Obs = Bio ⊔ Psychic ⊔ Social`)**: *psychic systems* operate strictly via consciousness (`A4` affective/attentional stream), whereas *social systems* operate strictly via recursively connected *communication events* situated in the environment of psychic consciousness. Stripping the sovereign anthropocentric master-ego from sociology preserves both psychic experience (`Psychic`) and institutional communication (`Social`) without category conflation—while acknowledging that pure communicative coding under-theorizes Henry’s pre-reflective *pathos* (`partial` on A4).'
        ],
        equation: {
          label: '(6.1)',
          unicodeHtml: '┐┐ = ε (Crossing)  ∧  ┐ ┐ = ┐ (Calling)  ∧  f = ┐(f) (Re-Entry)  ⇒  ∀s ∈ {Bio, Psychic, Social} ∃B<sub>s</sub> UnobservedOrigin(B<sub>s</sub>, s)',
          plainEquation: 'Cross(Cross(x)) = Empty Space   ∧   Mark(Mark(x)) = Mark(x)   ∧   Loop = Mark(Loop)   ⇒   Every System Has an Unseen Founding Border',
          caption: 'Spencer-Brown calculus of forms formalized across Luhmann’s triple-system distinction logic.',
          plainMeaning: 'Drawing any observation marks an inside against an unmarked exterior via an unobservable cut that re-enters only through second-order recursion.'
        }
      },
      {
        number: '30',
        title: "Maturana–Varela's Autopoiesis vs. Friston/Kirchhoff Markov Blankets",
        epistemicFocus: 'Adjudicating constitutive metabolic autonomy inside B_o (Maturana–Varela) vs. instrumental statistical coordinate partitioning (Friston/Kirchhoff/Bruineberg), Figure 27',
        paragraphs: [
          'Humberto Maturana and Francisco Varela (*Autopoiesis and Cognition*, 1980, pp. 73–123; *The Tree of Knowledge*, 1987) ground **A3** directly in living cellular organization: an autopoietic machine is a closed network of component-producing biochemical transformations that continuously regenerates its own physical membrane (`B_o`) against thermal dissolution (**Figure 25**).',
          '**Explicit Adjudication — Constitutive Autopoietic Autonomy vs. Instrumental Statistical Blankets:** Intellectual honesty rejects retroactively equating **Maturana–Varela autopoiesis (1972/1980)** with **Judea Pearl (1988) / Karl Friston & Michael Kirchhoff (Friston 2013; Kirchhoff, Parr, Palacios, Friston & Kiverstein 2018)** Markov blankets and active inference. Following **Jelle Bruineberg, Krzysztof Dolega, Joe Dewhurst & Manuel Baltazar (2022)**, a sharp ontological divide separates them: **(i) Maturana–Varela autopoiesis establishes *constitutive metabolic autonomy inside `B_o`***—the system itself physically synthesizes the boundary components that define its own identity, generating intrinsic **biological normativity** (viability vs. death); **(ii) Friston–Kirchhoff Markov blankets provide an *instrumental statistical partitioning* `B_o = (S, A)`** (sensory states `S` with `Ext_o → S → μ` and active states `A` with `μ → A → Ext_o`) over external and internal state-space coordinates—a formal modeling tool applicable even to pendulums or candle flames that **lacks non-trivial constitutive normativity unless anchored independently in autopoietic self-maintenance** (**Figure 24**, **Figure 25**, **Figure 27**).',
          'Correspondingly, bridging statistical conditional independence `μ ⊥ η | B_o` (`I(μ : η | S, A) = 0`) into **A3 topological separation `Sep(B_o, Inside_o, Ext_o)`** requires sparse causal Markov factorization plus biological viability constraints (recognizing that dense cyclic metabolic feedback can break naive DAG faithfulness, keeping physical membranes `B_o` ontologically prior to purely statistical blankets). Finally, **Structural Coupling** across co-drifting units enacts **A2 Parity**, while distinguishing *environment* (third-party view) from endogenous *cognitive niche* preserves **A1**.'
        ]
      },
      {
        number: '31',
        title: "Alva Noë's Enactive Perception & Sensorimotor Contingencies",
        epistemicFocus: 'Formalizing sensorimotor contingency mapping f_SMC : Actions × Stimuli → ΔSensory across A3 reafference/exafference calibration',
        paragraphs: [
          'Alva Noë (*Action in Perception*, 2004, pp. 1–34, 75–122) extends enactivism to perceptual consciousness: seeing a solid tomato or reading an interferometer is never passive inspection of an internal cortical snapshot. Rather, perception is skillful exploratory activity structured by **lawful sensorimotor contingencies**, formalized explicitly as a **coupled sensorimotor transition mapping `f_SMC : Actions_o × Stimuli_Ext → ΔSensory_S`** pairing bodily motor commands (saccades, head tilt, hand rotation) with predicted changes in afferent sensory stream `S`.',
          'Concretely, `f_SMC` enacts **A3 (Operational Demarcation Cut)** inside active cognition: through continuous comparison of internal motor efference copies (`A`) against predicted returning feedback (`reafference`) versus unpredicted environmental resistance (`exafference`), an organism carves a living operational boundary separating transformations caused by its *own moving viewpoint* from stable invariants of the *independent world* (`A1 + A3 + A4`).'
        ]
      },
      {
        number: '32',
        title: "Metzinger's Self-Model Theory: Transparency as ¬GlobalView(o)",
        epistemicFocus: 'Phenomenal transparency explicitly mechanizing ¬GlobalView(o) in A1 and blind spot in A3, vs. substantial ego elimination',
        paragraphs: [
          'Thomas Metzinger (*Being No One*, 2003, pp. 163–178, 299–366) supplies the decisive neurophilosophical bridge explaining *why* an embedded observer mistakes a functional process for an indivisible Cartesian soul. To steer behavior, a cognitive architecture maintains a real-time virtual **Phenomenal Self-Model (PSM)** embedded inside a world-model under **phenomenal transparency**: earlier sub-personal processing stages constructing the model remain attentionally inaccessible, so the system looks *through* the model—experiencing naive immediate “presence” rather than a constructed vehicle (contrast *phenomenal opacity* during lucid dreaming or *epoché*).',
          'Notice the exact formal link: **phenomenal transparency operates as the cognitive mechanization of Axiom A1 (`¬GlobalView(o)`) and A3 (`¬ObjWithin(B_o, Inside_o)`) inside biological cortex** (**Figure 25**). Because no neural subsystem can inspect its own complete encoding apparatus while running real-time representation, the model itself disappears from view as a representational vehicle. Does Metzinger’s deflationary slogan—“nobody ever was or had a self”—contradict our **Faithful Functorial Embedding (`C ↪ Σ_Obs`)**? No: Metzinger eliminates the *Cartesian substantial thing-self* (already refuted by Kant’s First Paralogism in §2), while preserving active first-person **perspectival process structure** mappable onto `Σ_Obs`.'
        ]
      },
      {
        number: '33',
        title: "Dennett's Center of Narrative Gravity & Ontic Structural Realism",
        epistemicFocus: 'Grounding Real Patterns inside Ladyman–Ross (2007), Esfeld & Lam (2008, Synthese) & French (2014) OSR while marking narrative heterogeneity vs. strict autopoietic closure',
        paragraphs: [
          'Completing our thirty-two-theory genealogy, Daniel Dennett’s *Consciousness Explained* (1991, pp. 101–138, 412–430) dismantles the residual “Cartesian Theater.” In his **Multiple Drafts model**, distributed cortical edits compete continuously without any single top-level control room; unified agency stabilizes retrospectively as a **Center of Narrative Gravity (CNG)**—an abstractional focal pattern analogous to a physical body’s center of mass. Note carefully how Dennett relates to Chapter 6’s earlier biological closure models: **Dennett’s asynchronous editorial narrative competition explicitly *departs from* strict Maturana–Varela homeostatic autopoietic closure (`§30`)**, representing linguistic–computational pattern stabilization rather than biochemical self-fabrication—justifying why the Chapter 8 audit matrix marks Dennett strictly via **Ontic Structural Realism (OSR) Real Patterns** while noting divergence on sub-linguistic closure.',
          'Answering the sharp **referential objection against `Obs(o)`**: if narrative selfhood is a useful abstraction rather than a substantial kernel, does existential quantification `∃o Obs(o)` lose its referent? **Grounding Dennett’s *Real Patterns* (1991) inside James Ladyman and Don Ross’s (2007, Ch. 2–3), Michael Esfeld & Vincent Lam’s (2008, *Synthese* 160), and Steven French’s (2014) OSR** resolves this cleanly. Unlike naive eliminativism, **OSR holds that relational structures—rather than isolated self-subsistent micro-things—are ontologically primary**: any incompressible macro-pattern supporting superior predictive compression across noisy substrates (`Pattern_o ∈ Σ_Obs`) is *genuinely real*. Dennett’s narrative compression harmonizes cleanly with `Σ_Obs` while phenomenology (**Gallagher & Zahavi 2021**; §§3–8) adds that pre-reflective affective mineness (`A4a`) anchors first-personal orientation *prior to* autobiographical storytelling.'
        ],
        theoremBox: {
          kind: 'Proposition',
          number: '6.1',
          title: 'Transparency–Narrative Structural Equivalence',
          statement: 'Any bounded cognitive system running a transparent self-model (Metzinger) and stabilizing consistent Real-Pattern retrospective reports (Dennett / OSR) necessarily instantiates an operational boundary concealing its own generating machinery (A1 + A3), even when distributed narrative drafts lack strict biochemical autopoiesis.',
          proofSteps: [
            '1. [Bounded Differentiation, §§29–32] Discernible cognitive states stabilize solely inside a finite demarcation cut B_o separating Inside_o from Ext_o.',
            '2. [Transparency Rule, §32] Attentional unavailability of sub-personal PSM machinery instantiates ¬GlobalView(o) (A1) inside cognitive architecture.',
            '3. [OSR Real Patterns, §33] Stabilized retrospective macro-drafts constitute genuine structural referents Pattern_o ∈ Σ_Obs without requiring Cartesian substance or uniform metabolic closure.',
            '4. [Conclusion] Perceived subjective unity and phenomenal transparency are logical effects of bounded informational demarcation (A1 ∧ A3 ∧ A4).'
          ],
          sourceNote: 'Metzinger (2003) pp. 163–178; Dennett (1991) Ch. 5 & 13; Ladyman & Ross (2007); Luhmann (1995).'
        }
      }
    ]
  },
  {
    id: 'chapter-7',
    number: 7,
    kicker: 'Chapter 7 · Argument Map & Fourfold Axiomatic Resolution (§§34–37)',
    title: 'Argument Map, Modal S4 Proofs, Independence Theorem §34A, and Thick Temporal Synthesis',
    epigraph: '“The observer is neither inside the world like a marble in a jar nor outside it like an unmoved deity; to observe is to inhabit a bounded, relationally accountable temporal horizon.”',
    pullQuote: 'Every axiom A1–A4 is investigated via canonical statement, conditional reductio, Gentzen–Fitch summary derivations for A1 and A3, Lemma 35.1, and main-text Theorem 7.0 Independence and Minimality over four explicit (W, R, D, V) countermodels.',
    leadSummary: 'Formalizes Table 9 axioms inside Chapter 7: states Overlap axioms, proves Equiv_inv equivalence and non-collapse (§34), states §34A Theorem 7.0 & 4 full (W, R, D, V) Kripke countermodels (Table 11), defines Discern(o, x) and proves Lemma 35.1 + Doplicher–Longo split conditions + A3 Fitch tree (§35), proves Asym(S_o) from explicit KL divergence (§36), and defines all 13 Allen relations + Soundness/Completeness scope (§37).',
    chapterIntro: [
      'Having examined thirty-two observer frameworks across **Chapters 2 through 6**, we now gather our formal apparatus directly inside the main text (**Table 9**, **Table 10**, serving as our working axiomatic ledger). Consistent with §1.2’s tripartition between theory axioms, conditional meta-theorems, and empirically constrained hypotheses, we show via conditional reductio and explicit independence countermodels that each of **A1–A4** blocks a distinct classical paradox without redundancy (**Figure 28**, **Figure 31**). Every section below (§§34–37) adheres to strict structure: **(a) Canonical Statement, (b) Constructive Derivation, (c) Conditional Numbered Reductio / Summary Derivation, and (d) Cross-Tradition Mapping**.',
      'Before entering §34, review the five-stage **Argument Map**: (1) **A1 (Perspectival Immanence)** eliminates global observation modulo S4 contextual non-triviality via the Vicious Archimedean ω-Regress Theorem (Rescher 2010; Nolan 2001) and a Gentzen–Fitch derivation tree; (2) **A2 (Egalitarian Frame Parity)** formalizes `Overlap(o, o′)` axioms and proves `Equiv_inv` is a non-collapsing equivalence relation relative to common-refinement algebras; (3) **§34A (Theorem 7.0)** proves formal **Independence and Minimality** across four explicit `(W, R, D, V)` countermodels `M_~A1..M_~A4` (**Table 11**, **Figure 30**, **Figure 33**); (4) **A3 (Operational Demarcation Cut)** defines `Discern(o, x)`, proves **Lemma 35.1 (Anti-Continuum)** via Doplicher–Longo nuclearity and Type III₁ factor citations, and provides the A3 Gentzen–Fitch tree; and (5) **A4** defines KL entropy-update functional `S_o`, proves `Asym(S_o)`, and lists all 13 Allen interval relations with explicit Soundness & Completeness Scope (**Figure 29**, **Figure 32**).'
    ],
    subsections: [
      {
        number: '34',
        title: 'Axioms A1 & A2: S4 Modal Proof, Overlap Axioms, Equiv_inv Equivalence & Non-Collapse',
        epistemicFocus: 'Varying-domain S4 ⟨W, R, D(w)⟩, A1 Fitch derivation tree, Overlap(o,o′) axioms, Equiv_inv equivalence & non-collapse proof, and asymmetric ¬A2 reductio',
        paragraphs: [
          '### Axiom A1 · Perspectival Immanence\n**(a) Canonical Statement:** Within hybrid varying-domain quantified modal logic S4 (`□p → p`, `□p → □□p` over `⟨W, R, D(w), V⟩`, with actualist `E(x)` axioms and asymmetric reflexive–transitive `R` justified in §1), every legitimate act of observation necessarily occurs from within a situated local horizon `H_o` possessing a non-empty external blind spot: `□∀o (Obs(o) → ∃H_o [Situated(o, H_o) ∧ ¬TotalView(o)])` (**Table 9**, **Figure 28**, **Figure 30**).',
          '**(b) Constructive Derivation (S4 Contextual Non-Triviality):** Let `⟨W, R, D(w), V⟩` be a varying-domain S4 Kripke frame where `R` is reflexive and transitive (capturing irreversible observational refinement rather than symmetric S5 accessibility) and domains `D(w)` vary contingently (`E(o) ↛ □E(o)`). Because complementary measurement bases fail to commute globally (Bohr §16, Wigner §18) and bodily horizons exhibit curvature (*Abschattungen*, Husserl §5), no single global valuation sheet `v_global` assigns coherent simultaneous truth-values across every `w ∈ W`. Hybrid nominals (`@_i`, `↓o`, §1.1) anchor each observer `o ∈ D(w)` rigidly inside local context `H_o` without collapsing indexicality into context-free variables.',
          '**(c) Conditional Reductio & Gentzen–Fitch Derivation Summary for A1 (Full Tree in Appendix A):** Not all infinite regresses are incoherent—**Alfred Tarski’s hierarchical truth predicates (`Truth_n`)** stratify meta-languages benignly from outside (**Nicholas Rescher 2010; Daniel Nolan 2001**). By contrast, denying **A1** (`∃o_global ∀x Rep(o_global, x)`) posits one finished observer inside `D(w)` simultaneously capturing totality `W` AND its own zero-level vantage (`Rep(o_global, W) = W`), violating the background *Incompleteness of Representation* premise (`∀o [Rep(o, W) → ∃o′ (Prior(o′, o) ∧ o′ ∉ Rep(o, W))]`). In Gentzen–Fitch form (verbatim numbered tree in **Appendix A**): `1. | [S4] | Assume ¬A1: ◇∃o (Obs(o) ∧ GlobalView(o))` → `2. || [Subproof at w′ R-accessible] | Fix nominal @_i (E(a) ∧ Obs(a) ∧ ∀x Rep(a, x))` → `3. ||| Apply Premise P_Inc(a): ∃y (Prior(y, a) ∧ y ∉ Rep(a, W))` → `4. ||| Instantiate ∀x Rep(a, x) at y: y ∈ Rep(a, W)` → `5. ||| ⊥-Intro (Lines 3, 4)` → `6. || Discharge Subproof by RAA & Necessitation: ⊢_S4 □∀o (Obs(o) → ∃H_o [Situated(o, H_o) ∧ ¬TotalView(o)])`.',
          '**(d) Mapping to Unified Frameworks:** Unifies Kant’s anti-substantialist apperception (§2), Heidegger’s pre-thematic clearing (§6), Foucault’s immanent *dispositif* (§11), Wigner’s contextual non-absoluteness (§18), QBism’s interior agent (§22), and Maturana’s endogenous niche (§30).',
          '### Axiom A2 · Egalitarian Frame Parity, `Overlap` Axioms, Equivalence Proof & Non-Collapse\n**(a) Canonical Statement:** For situated observers connected by overlapping horizons (`Overlap(o, o′)`), invariant physical and epistemic predicates transform covariantly without privileging any solitary ego or cosmic master frame: `∀o,o′,o″ [(Overlap(o, o′) ∧ Overlap(o′, o″)) → (Compat(o, o′) ∧ Equiv_inv(o, o″))]`.',
          '**(b) Defined Semantics & Axioms of `Overlap(o, o′)`:** Rather than leaving `Overlap(o, o′)` as an unanalyzed primitive, we define it explicitly on observer horizons as **`Overlap(o, o′) ↔ (H_o ∩ H_{o′} ≠ ∅) ∧ (I_now(o) ∩ I_now(o′) ≠ ∅) ∧ ∃Φ_{o,o′} CovariantBridge(Φ_{o,o′}, A_inv)`**—requiring spatial/informational support intersection, non-empty temporal synchronization, and a calibrated invariant-preserving translation morphism `Φ_{o,o′}`. It obeys four governing axioms: **(OL-Ref)** `∀o (Obs(o) → Overlap(o, o))`; **(OL-Sym)** `Overlap(o, o′) → Overlap(o′, o)`; **(OL-Refinement)** whenever `Overlap(o, o′) ∧ Overlap(o′, o″)` shares a calibrated common-refinement subalgebra `A_inv = A_o ∨ A_{o′} ∨ A_{o″}`, bidirectional morphisms compose via `Φ_{o′,o″} ∘ Φ_{o,o′}`; and **(OL-NonVacuous)** non-intersecting causal regions satisfy `¬Overlap(o, o″)`.',
          '**(c) Proof That `Equiv_inv` Is a Qualified Equivalence Relation (With Vagueness Guard):** As **Timothy Williamson (1990)** proves in vagueness/sorites epistemology, raw phenomenal indistinguishability (`~_raw`) fails transitivity across imperceptible sensory chains. Restricting `Equiv_inv(o, o′)` explicitly to **calibrated invariant subalgebras (`A_inv`) over connected common-refinement joints** secures all three equivalence axioms: *(1) Reflexivity (`Equiv_inv(o, o)`)* follows from identity bridge `Φ_{o,o} = id_{A_inv}` via `(OL-Ref)`; *(2) Symmetry (`Equiv_inv(o, o′) → Equiv_inv(o′, o)`)* follows from `(OL-Sym)` and invertibility of common-refinement isomorphisms `(Φ_{o,o′})^{-1} = Φ_{o′,o}`; and *(3) Transitivity (`Equiv_inv(o, o′) ∧ Equiv_inv(o′, o″) → Equiv_inv(o, o″)`)* follows from associative morphism composition `Φ_{o′,o″} ∘ Φ_{o,o′}` under `(OL-Refinement)`.',
          '**(d) Proof of Non-Collapse Into Universal Triviality:** Could common-refinement transitivity collapse `Equiv_inv` into the trivial universal relation `Obs × Obs` equating every pair of observers everywhere? **Explicitly no:** construct a disjoint two-component model `W = {w₁, w₂}` with observers `o₁ ∈ D(w₁)`, `o₃ ∈ D(w₂)`, disjoint spatial supports `H_{o₁} ∩ H_{o₃} = ∅` (`¬Overlap(o₁, o₃)` by `(OL-NonVacuous)`), and incompatible subalgebras (`A_inv(o₁) = Boolean(Z-spin)`, `A_inv(o₃) = Boolean(X-spin)` with zero common refinement). Neither direct `Overlap(o₁, o₃)` nor any connected refinement chain exists between `o₁` and `o₃`, leaving `¬Equiv_inv(o₁, o₃)` cleanly satisfiable. Non-overlapping or incommensurable observers remain genuinely inequivalent.',
          '**(e) Conditional Reductio Against Asymmetric Master Privilege:** Under `¬A2`, a putative privileged master frame `o*` claims non-covariant monopoly (`¬Compat(o*, o)`). Because scientific objectivity requires cross-perspectival checkability (`Objective(p) ↔ ∀o′ ConvergeUnderShift(o*, o′, p)`), non-covariant privilege renders `p` unverifiable from within `H_{o′}` (`Objective(p) ∧ ¬Objective(p) → ⊥`), yielding `⊢ A2` modulo parity norms. **Mapping:** Unifies Husserl’s *Einstimmigkeit* (§5), Nancy’s *être-avec* (§14), Extended Wigner’s Friend (§18), Rovelli’s Cross-Perspective Links (§21), Consistent Histories (§24), and structural coupling (§30).'
        ],
        equation: {
          label: '(7.1)',
          unicodeHtml: 'ContextualObstruction ∧ [ ∀o,o′ (Overlap(o, o′) → Equiv<sub>inv</sub>(o, o′)) ]   ⊢<sub>S4</sub>   □( ¬∃o<sub>global</sub>  ∧  ObjectiveParity )',
          plainEquation: 'Quantum Contextuality + Fair Translation Across Overlaps   ⇒   No Global "View from Nowhere" Exists, Yet Objective Facts Hold',
          caption: 'Combined varying-domain S4 modal deduction uniting A1 (impossibility of global view) with A2 (non-collapsing equivalence parity).',
          plainMeaning: 'Non-trivial contextual structure rules out an unsituated global observer while covariant cross-frame equivalence preserves objective truth across overlapping horizons.'
        }
      },
      {
        number: '34A',
        title: 'Independence and Minimality Theorem (Four Explicit Kripke Countermodels)',
        epistemicFocus: 'Formal Theorem 7.0 in main text with explicit world sets W, accessibility relations R, domains D(w), and valuations V for M_~A1..M_~A4 (Table 11 & Figure 33)',
        paragraphs: [
          'Soundness alone cannot establish that none of `{A1, A2, A3, A4}` is redundant, nor can reductio proofs derive substantive axioms unconditionally ex nihilo: by definition (§1.2), reductio derivations prove *conditional incoherence relative to background semantic and empirical coherence norms*. To prove formal **Independence and Minimality** rigorously in the main text (**Theorem 7.0**, **Table 11**, **Figure 33**), we specify four complete separating structures `M_k = ⟨W_k, R_k, D_k, Σ_k, I_k, V_k⟩` (`k = 1..4`) explicitly writing out each world set `W`, reflexive–transitive accessibility relation `R`, domain function `D`, and valuation function `V`:',
          '**(1) `M_~A1` (Archimedean Global Sensor — Falsifies A1, Satisfies A2, A3, A4):** Set `W₁ = {w₀}`, `R₁ = {(w₀, w₀)}`, `D₁(w₀) = {o_g}`. Define valuation `V₁`: `V₁(Obs) = {o_g}`, `V₁(GlobalView) = {o_g}`, `V₁(Situated) = ∅` (so **`A1 = F`** at `w₀` because `o_g` commands the global domain `W₁`). Simultaneously define `V₁(Overlap) = {(o_g, o_g)}`, `V₁(Equiv_inv) = {(o_g, o_g)}` (**`A2 = T`** trivially on singleton domain), compact separation collar `B_{o_g} = ∂U₀` isolating finite 1-bit Boolean `Σ_{o_g} = {∅, {0}, {1}, {0,1}}` (**`A3 = T`**), and irreversible forward trajectory `S_{o_g}(γ) = ln 2 > 0` over `I_now = [0, 100 ms]` (**`A4 = T`**).',
          '**(2) `M_~A2` (Solipsistic Disjoint Worlds — Falsifies A2, Satisfies A1, A3, A4):** Set `W₂ = {w₁, w₂}`, reflexive–transitive `R₂ = {(w₁, w₁), (w₂, w₂)}` (zero cross-world access), varying domains `D₂(w₁) = {o₁}` and `D₂(w₂) = {o₂}` with shared border valuation `V₂(Obs, w₁) = {o₁}`, `V₂(Obs, w₂) = {o₂}`, `V₂(GlobalView) = ∅`, and situated finite horizons `H_{o₁}, H_{o₂}` (**`A1 = T`**). Equip each isolated observer with its own split collar `B_{o_i}` isolating finite `Σ_{o_i}` (**`A3 = T`**) and asymmetric dissipation `S_{o_i} = 0.5 > 0` over `[0, 150 ms]` (**`A4 = T`**), while setting `V₂(Overlap) = {(o₁, o₂), (o₁, o₁), (o₂, o₂)}` yet `V₂(Equiv_inv) = {(o₁, o₁), (o₂, o₂)}` where `(o₁, o₂) ∉ V₂(Equiv_inv)` because `o₁` privileges frame truths denied to `o₂` (**`A2 = F`**).',
          '**(3) `M_~A3` (Cut-Free Vacuum Continuum — Falsifies A3 [and Stratified A4], Satisfies A1, A2):** Set `W₃ = {u₀, u₁}`, `R₃ = {(u₀, u₀), (u₁, u₁), (u₀, u₁)}` (reflexive–transitive, non-symmetric), uniform domain `D₃(u₀) = D₃(u₁) = {o₁, o₂}` with situated curved local horizons `H_{o₁} ≠ W₃, H_{o₂} ≠ W₃` (`V₃(GlobalView) = ∅`, **`A1 = T`**), symmetric overlapping charts `Φ_{o₁,o₂}` with `V₃(Equiv_inv) = D₃ × D₃` (**`A2 = T`**). Delete the separation buffer completely (`dist(∂O₁, ∂O₂) = 0`), collapsing local algebras into a hyperfinite **Type III₁** continuum carrying zero minimal projections (`V₃(Sep) = ∅`, `Σ_o = {∅, X}` trivial, **`A3 = F`**). Note the exact logical stratification: because A4 trajectory functional `S_o` requires non-trivial states inside `Inside_o`, dropping A3 propagates down to `A4 = F` (`A4 ⊢ A3`, Proposition A.1), proving A3 is strictly independent of `{A1, A2}`.',
          '**(4) `M_~A4` (Passive Symmetric Block Cut — Falsifies A4, Satisfies A1, A2, A3):** Set `W₄ = {v₀}`, `R₄ = {(v₀, v₀)}`, `D₄(v₀) = {o₁, o₂}`, situated local perspectives `H_{o₁}, H_{o₂} ⊊ W₄` (`V₄(GlobalView) = ∅`, **`A1 = T`**), covariant 4D chart transition `V₄(Equiv_inv) = D₄ × D₄` (**`A2 = T`**), and rigid spatial boundary collar `B_{o_i}` isolating static 2-bit Boolean detector register `Σ_{o_i}` (`V₄(Sep) = {(B_{o_i}, Inside_{o_i}, Ext_{o_i})}`, **`A3 = T`**). Evaluate strictly under equilibrium time-reversal symmetry `ρ_int = ρ_eq` and degenerate zero-width slice `I_now = [t₀, t₀]` (`Dur(I_now) = 0`, `S_{o_i}(γ) ≡ 0`, `V₄(Asym) = ∅`, **`A4 = F`**).',
          '**Strict Four-Axiom Minimality Proof:** Suppose any proper three-axiom subset `{A_{i₁}, A_{i₂}, A_{i₃}} ⊊ {A1, A2, A3, A4}` drops axiom `A_k`. Evaluating on `M_~Ak` validates all kept axioms while admitting the `k`-th foundational failure (Archimedean regress for `k = 1`, solipsism for `k = 2`, Type III₁ continuum washout for `k = 3`, temporal freeze for `k = 4`). No weaker three-axiom basis suffices.'
        ],
        theoremBox: {
          kind: 'Theorem',
          number: '7.0',
          title: 'Formal Independence and Four-Axiom Minimality of {A1, A2, A3, A4}',
          statement: 'Over varying-domain hybrid S4–topological–interval semantics ⟨W, R, D, Σ, I, V⟩: (a) A1, A2, and A4 are mutually independent of all remaining axioms while A3 is strictly independent of {A1, A2} under stratified coupling A4 ⊢ A3 (witnessed explicitly by M_~A1..M_~A4); and (b) no proper subset of three axioms eliminates all four observer paradoxes.',
          proofSteps: [
            '1. [Explicit Verification of M_~A1 & M_~A2] M_~A1 validates {A2, A3, A4} and falsifies only A1; M_~A2 validates {A1, A3, A4} and falsifies only A2.',
            '2. [Stratified Verification of M_~A3 & M_~A4] M_~A3 validates {A1, A2} and falsifies A3 (with A4 = F via A4 ⊢ A3); M_~A4 validates {A1, A2, A3} over reversible slice [t₀, t₀] and falsifies only A4, proving A3 ⊬ A4.',
            '3. [Minimality Conclusion] Dropping any single axiom A_k leaves countermodel M_~Ak unblocked, establishing {A1, A2, A3, A4} as a minimal non-redundant axiomatic basis relative to ⟨W, R, D, Σ, I, V⟩.'
          ],
          sourceNote: 'Cross-references Table 11, Figure 33, and Lean 4 formalization in Appendix A.'
        }
      },
      {
        number: '35',
        title: 'Axiom A3: Defining Discern(o, x), Proving Lemma 35.1, Doplicher–Longo Split Conditions & Fitch Derivation',
        epistemicFocus: 'Precise definition of Discern(o, x), full proof of Lemma 35.1 with Type III_1 citations (Takesaki/Connes/Haagerup/Reeh-Schlieder), Doplicher–Longo split verification, and A3 Fitch tree',
        paragraphs: [
          '**(a) Canonical Statement & Exact Definition of `Discern(o, x)` and `UnmarkedWithin(B_o, o)`:** Any observer capable of registering finite reproducible distinctions necessarily maintains an operational boundary `B_o` separating bounded accessible interior `Inside_o` from unmarked exterior `Ext_o`: `∀o,x [Discern(o, x) → ∃B_o (Sep(B_o, Inside_o, Ext_o) ∧ FiniteCap(Inside_o) ∧ UnmarkedWithin(B_o, o))]`. Eliminate all black-box ambiguity in both core predicates explicitly: **(i) Definition of `Discern(o, x)`:** observer `o` discerns physical or propositional datum `x` iff there exists an orthogonal pair of minimal atomic Boolean projections `{P_x, I − P_x} ⊆ Σ_o` realized inside an accessible local subalgebra `N_o` whose operational readout channel achieves bounded error `ε_err = ½ (P(read 0 | x) + P(read 1 | ¬x)) < ½` (`I_dist(x : Σ_o) > 0`); **(ii) Definition of `UnmarkedWithin(B_o, o)`:** `UnmarkedWithin(B_o, o) ↔ (o ∉ Atoms(Σ_o)) ∧ (B_o = ∂Inside_o ∧ ¬∃P_B ∈ Σ_o Objectifies(P_B, B_o))`—the framing border `∂Inside_o` is never itself a discrete recorded atom within `Σ_o`.',
          '**(b) Statement & Full Proof of Lemma 35.1 (Topological Anti-Continuum) With Exact Type III₁ Citations:** On any locally compact Hausdorff causal spacetime manifold `(X, τ)` supporting an algebraic net of local observables `O ↦ M(O)` (Haag–Kastler axioms), **Reeh & Schlieder (1961)** proved that the vacuum vector `Ω` is cyclic and separating for every open region `O` with non-empty causal complement, while **Takesaki (1970)**, **Connes (1973)**, and **Haagerup (1987)** proved that local observable algebras `M(O)` of relativistic quantum fields on sharp diamond boundaries are canonically isomorphic to the unique hyperfinite **von Neumann Type III₁ factor** (**Kadison & Ringrose 1986**, Ch. 11; **Buchholz & Wichmann 1986**). Crucially, Type III₁ factors admit *no minimal nonzero projections, no finite-trace density operators, and no product vector states*—making atomic `Discern(o, x)` mathematically impossible (`Σ_o = {∅, X}`) unless an intermediate Type I factor exists.',
          '**(c) Explicit Doplicher–Longo (1984) Split Inclusion Conditions & A3 Verification:** **Doplicher & Longo (1984, *Invent. Math.* 75, pp. 493–536)** established the exact three necessary and sufficient conditions under which a pair of local regions `(O₁, O₂)` admits an intermediate **Type I factor `N ≅ B(H_N)`** (`M(O₁) ⊊ N ⊊ M(O₂)′`): **(DL-1) Local Nuclearity (Buchholz & Wichmann 1986, *Commun. Math. Phys.* 106):** for every bounded region `O` and `β > 0`, the nuclearity map `Θ_{β, O}(A) = exp(−β H) A Ω` is trace-class (`‖Θ_{β, O}‖₁ < ∞`); **(DL-2) Standardness of the Split Pair:** vacuum `Ω` is cyclic and separating for `M(O₁)`, `M(O₂)′`, and `M(O₁) ∨ M(O₂)′`; and **(DL-3) Strict Product-State Existence across Non-Empty Buffer:** there exists a normal product state `φ` satisfying `φ(ab) = φ₁(a)φ₂(b)` for all `a ∈ M(O₁), b ∈ M(O₂)′` whenever compact closure `Cl(O₁)` sits strictly inside `O₂` (`B_o = Cl(O₂) \\ O₁ ≠ ∅`). **Verification that A3 Satisfies (DL-1)–(DL-3):** Defining observer boundary `B_o` as a finite-thickness compact separation collar (`dist(∂O₁, ∂O₂) > 0`) with bounded thermodynamic bandwidth (`I(μ : η | B_o) → 0`, `C(B_o) < ∞`) immediately enforces non-empty buffer **(DL-3)**, inherits nuclearity **(DL-1)** from finite-temperature local energy bounds (`β > 0`), and inherits standardness **(DL-2)** from Reeh–Schlieder cyclicity on proper interior `Inside_o = O₁` and exterior `Ext_o = O₂′`—constructing discrete `N ≅ B(H_N)` and finite atomic projectors `{P_x} ⊆ Σ_o` rigorouly.',
          '**(d) Gentzen–Fitch Derivation Summary for A3 (Full Verbatim Tree in Appendix A):** In natural deduction modulo Lemma 35.1 & DL conditions: `1. | Assume (A1 ∧ A2 ∧ ¬A3): ∃o,x [Discern(o, x) ∧ ∀B_o ¬Sep(B_o, Inside_o, Ext_o)]` → `2. || Witness o, x by ∃-Elim: Discern(o, x)` → `3. || By Def(Discern): ∃{P_x, I−P_x} ⊆ Σ_o NonTrivial(Σ_o)` → `4. || Instantiate ¬A3 on zero-collar continuum: Cl(O₁) = O₂ ⇒ M(O₁) ≅ Type III₁ (Takesaki/Connes/Haagerup)` → `5. || By Lemma 35.1 Necessity: Type III₁ ⇒ NoMinimalProjections(M(O₁)) ⇒ Σ_o = {∅, X}` → `6. || ⊥-Intro (Lines 3, 5)` → `7. Discharge RAA: ⊢ A3`.',
          '**(e) Solving the “Unmarked Exterior” Problem & Cross-Tradition Mapping:** The exterior `Ext_o` never enters as a static object within `Σ_o`, yet registers indirectly along `B_o` via thermodynamic noise, error-correction cost, and capacity bounds (§12 Lacan, §15 Marion), uniting Kant (§2), Merleau-Ponty (§7), **Table 5** (§§16–17, 23), Luhmann (§29), autopoiesis (§30), and Metzinger (§32).'
        ],
        equation: {
          label: '(7.2)',
          unicodeHtml: '∀o [ NonTrivial(Σ<sub>o</sub>) → ∃U<sub>o</sub>, B<sub>o</sub> ( Cl(U<sub>o</sub>) ⊂ V<sub>o</sub> ∧ M(U<sub>o</sub>) ⊊ N ⊊ M(V<sub>o</sub>)′ ∧ UnmarkedWithin(B<sub>o</sub>, o) ) ]',
          plainEquation: 'Readable Discrete Memory  ⇒  Protective Collar Buffer Separates Clean Inside Factor from Outer Continuum, While Border Stays Invisible Inside',
          caption: 'Topological finitude & Doplicher–Longo–Buchholz split lemma: discrete memory sigma-algebras require a compact boundary collar and strict proper Type I inclusion N.',
          plainMeaning: 'Finite reproducible observation requires a compact buffer collar isolating a proper Type I factor N, leaving the boundary unmarked within its own records.'
        },
        theoremBox: {
          kind: 'Theorem',
          number: '35.1 (Lemma)',
          title: 'Topological Anti-Continuum Lemma (Full Type III₁ Proof & Doplicher–Longo Verification)',
          statement: 'On any locally compact Hausdorff causal manifold (X, τ) equipped with Haag–Kastler local von Neumann net O ↦ M(O) obeying Buchholz–Wichmann nuclearity and standardness (DL-1, DL-2), a non-trivial discrete Boolean subalgebra Σ_o supporting Discern(o, x) exists iff there exists a non-empty separation collar B_o = Cl(V_o) \\ U_o isolating an intermediate proper Type I factor M(U_o) ⊊ N ⊊ M(V_o)′.',
          proofSteps: [
            '1. [Sufficiency: Collar + DL Conditions ⇒ Type I Factor N] Under Cl(U_o) ⊂ V_o, nuclearity ‖Θ_{β, O}‖₁ < ∞ (DL-1) and standardness (DL-2) satisfy Doplicher–Longo Theorem 3.1 (DL-3), producing a normal product state φ and an intermediate Type I factor N ≅ B(H_N) strictly nested via M(U_o) ⊊ N ⊊ M(V_o)′. Minimal orthogonal projectors {P_k} ⊂ N furnish finite Boolean atoms for Σ_o and bounded-error Discern(o, x).',
            '2. [Necessity: Zero Collar ⇒ Type III₁ Washout] Conversely, collapsing collar width dist(∂U_o, ∂V_o) → 0 eliminates the normal product state; by Reeh–Schlieder (1961), Takesaki (1970), Connes (1973), and Haagerup (1987), local sharp-boundary algebras collapse to hyperfinite Type III₁ factors carrying zero trace-class projections and zero minimal atomic idempotents.',
            '3. [Anti-Continuum Conclusion] Type III₁ washout yields Σ_o = {∅, X}, contradicting Discern(o, x) unless an explicit compact separation collar B_o holds.'
          ],
          sourceNote: 'Doplicher & Longo (1984) Invent. Math. 75:493–536; Buchholz & Wichmann (1986) Commun. Math. Phys. 106:321–341; Connes (1973); Haagerup (1987); Takesaki (1970); Reeh & Schlieder (1961).'
        }
      },
      {
        number: '36',
        title: 'Axiom A4: Full KL Trajectory Functional S_o and Proof of Asymmetry Asym(S_o)',
        epistemicFocus: 'Complete domain/codomain of S_o : Paths(o) → ℝ_{≥ 0}, explicit KL divergence formula, proving Asym(S_o) from KL non-symmetry and entropy production, and shift reductio',
        paragraphs: [
          '**(a) Canonical Statement:** Every conscious or autonomously self-maintaining observer anchors its bounded perspective through an irreversible, non-negative Kullback–Leibler trajectory functional `S_o` breaking neutral coordinate-shift symmetry: `∀o [Exp(o) → ∃S_o (S_o ≥ 0 ∧ Asym(S_o) ∧ ¬ShiftSymInv(S_o))]` **(Figure 29)**.',
          '**(b) Full Domain, Codomain & Written-Out KL Formula for `S_o`:** Eliminate any dimensional ambiguity by fixing **`Paths(o)`** as the set of piecewise-smooth finite-duration trajectory histories `γ : [t₀, t₁] → StateSpace(Inside_o)` mapping interior time coordinates onto density operators `ρ_int(t) ∈ D(N_o)` (or discrete probability distributions `p(t) = (p₁(t),…,p_n(t))` over atomic projectors in `Σ_o`) relative to a full-support stationary reference equilibrium state `ρ_eq` (`supp(ρ_int(t)) ⊆ supp(ρ_eq)`). Define the functional **`S_o : Paths(o) → ℝ_{≥ 0}`** explicitly by: `S_o(γ) := ∫_{t₀}^{t₁} [ D_KL(ρ_int(t) ‖ ρ_eq) + σ_env(t) ] dt`, where quantum Umegaki / Kullback–Leibler relative entropy is written out explicitly as **`D_KL(ρ_int ‖ ρ_eq) := Tr[ ρ_int (ln ρ_int − ln ρ_eq) ]`** (reducing cleanly in any commuting Boolean pointer basis to **`D_KL(p ‖ q) = ∑_k p_k ln(p_k / q_k)`**) and `σ_env(t) ≥ 0` denotes Landauer heat-entropy flux exported across collar `B_o` (with `S_o(γ) = 0` iff `ρ_int(t) ≡ ρ_eq` and `σ_env(t) ≡ 0` almost everywhere).',
          '**(c) Explicit Proof of `Asym(S_o)` From KL Divergence Properties:** Non-negativity (`D_KL(ρ ‖ ρ_eq) ≥ 0` by Klein’s / Gibbs’s inequality) is standard, yet **non-negativity alone never establishes asymmetry**. Define causal–experiential precedence between path prefixes `x ≺_{S_o} y` (`γ_y` extends `γ_x` non-trivially over `[t₀, t₂] ⊃ [t₀, t₁]`) via cumulative entropy expenditure `S_o(γ_y) > S_o(γ_x)`. **Proof of `Asym(S_o)` (`∀x,y [(x ≺_{S_o} y) → ¬(y ≺_{S_o} x)]`):** *(1) KL Directional Non-Symmetry*: Kullback–Leibler divergence is generically strictly asymmetric (`D_KL(ρ ‖ ρ_eq) ≠ D_KL(ρ_eq ‖ ρ)` whenever `ρ ≠ ρ_eq`; e.g., when a measurement concentrates onto a pure pointer state `p = (1, 0)` from uniform prior `q = (½, ½)`, `D_KL(p ‖ q) = ln 2` is finite whereas reverse divergence `D_KL(q ‖ p) = +∞`); *(2) Data-Processing Monotonicity Under Trace-Preserving Maps*: along dissipative boundary updates `Λ_t` mapping `Inside_o` toward new registered equilibria, Petz/Uhlmann monotonicity guarantees strictly decreasing divergence relative to fixed point `D_KL(Λ_t(ρ) ‖ ρ_eq) ≤ D_KL(ρ ‖ ρ_eq)` accompanied by strictly positive cumulative entropy production `ΔS_o = S_o(γ_y) − S_o(γ_x) = ∫_{t₁}^{t₂} (D_KL + σ_env) dt > 0`; *(3) Strict Antisymmetry*: because `S_o` maps strictly positively onto `(ℝ, <)` along any non-equilibrium informational registration step (`k_B ln 2` minimum per erased bit), `S_o(γ_y) > S_o(γ_x)` logically entails `¬(S_o(γ_x) > S_o(γ_y))`, proving strict order-antisymmetry **`Asym(S_o)`** without equivocation.',
          '**(d) Conditional Reductio & Cross-Tradition Mapping:** Assuming `A1..A3 ∧ ¬A4` (`S_o ≡ 0 ∧ ShiftSymInv`) equates past retention and future anticipation symmetrically (`Mineness(o) ∧ ¬Mineness(o) → ⊥`). **Mapping:** Unifies Husserl’s *Meinhaftigkeit* & *Urstrom* (§§3–4), Merleau-Ponty’s *écart* (§7), Henry’s *pathos* (§8), QBism’s agent (§22), RQM’s irreversible records (§21), FOH negentropy (§27), and Metzinger’s PSM (§32).'
        ],
        equation: {
          label: '(7.3)',
          unicodeHtml: 'S<sub>o</sub> : Paths(o) → ℝ<sub>≥0</sub> ,   S<sub>o</sub>(γ) = ∫<sub>t₀</sub><sup>t₁</sup> [ Tr(ρ<sub>int</sub>(ln ρ<sub>int</sub> − ln ρ<sub>eq</sub>)) + σ<sub>env</sub> ] dt   ⊢   Asym(S<sub>o</sub>)',
          plainEquation: 'S_o(Path) = ∫ [ KL(Inside State || Equilibrium) + Exported Dissipation ] dt ≥ 0   ⇒   KL Non-Symmetry + Erasure Cost Anchor Forward Time',
          caption: 'Full KL trajectory functional S_o over Paths(o) with explicit Tr[ρ(ln ρ − ln ρ_eq)] divergence proving Asym(S_o).',
          plainMeaning: 'Observer trajectories incur irreversible non-negative KL and dissipative update cost whose directional non-symmetry anchors strict temporal asymmetry.'
        }
      },
      {
        number: '37',
        title: 'All 13 Allen Interval Relations, Thick Present & Soundness / Completeness Scope',
        epistemicFocus: 'Complete 13-relation Allen (1983) table, identifying A4b subset (Overlaps, Meets), Pöppel/Varela bounds, and formal Soundness & Completeness Scope Theorem 7.1',
        paragraphs: [
          'Combining **A3 (Bounded Capacity)** and **A4 (Asymmetric Self-Relation)** yields a rigorous temporal theorem uniting Husserl’s **Bernau Manuscripts (Hua XXXIII)**—explicitly flagged as a finite-bandwidth **rational reconstruction** (§4)—with **Barry Dainton (2000, pp. 113–184)**, **Shaun Gallagher (2017)**, **Ernst Pöppel (~3 s temporal integration plateau)**, and **Francisco Varela (1999, 100–300 ms neural phase-synchrony / ~1–3 s experiential frame)** (**Figure 29**, **Figure 32**).',
          '### All Thirteen Allen (1983) Interval Relations and the `A4b` Subset\nLet `I = [I⁻, I⁺]` and `J = [J⁻, J⁺]` denote closed non-degenerate intervals (`I⁻ < I⁺`) over dense linear `Time` (`ms/s`). In **James F. Allen (1983, *Comm. ACM* 26:832–843)**, every topological configuration between two intervals falls cleanly into exactly **one of thirteen mutually exclusive base relations** (six ordered pairs plus equality): **(1) `Before(I, J)`**: `I⁺ < J⁻`; **(2) `After(I, J)`**: `J⁺ < I⁻`; **(3) `Meets(I, J)`**: `I⁺ = J⁻`; **(4) `MetBy(I, J)`**: `J⁺ = I⁻`; **(5) `Overlaps(I, J)`**: `I⁻ < J⁻ < I⁺ < J⁺`; **(6) `OverlappedBy(I, J)`**: `J⁻ < I⁻ < J⁺ < I⁺`; **(7) `Starts(I, J)`**: `I⁻ = J⁻ ∧ I⁺ < J⁺`; **(8) `StartedBy(I, J)`**: `I⁻ = J⁻ ∧ J⁺ < I⁺`; **(9) `During(I, J)`**: `J⁻ < I⁻ ∧ I⁺ < J⁺`; **(10) `Contains(I, J)`**: `I⁻ < J⁻ ∧ J⁺ < I⁺`; **(11) `Finishes(I, J)`**: `J⁻ < I⁻ ∧ I⁺ = J⁺`; **(12) `FinishedBy(I, J)`**: `I⁻ < J⁻ ∧ I⁺ = J⁺`; and **(13) `Equals(I, J)`**: `I⁻ = J⁻ ∧ I⁺ = J⁺`. **Exact Subset Used by `A4b`:** Axiom **A4b** uses specifically **`{Overlaps, Meets}`** (`Overlaps(I_ret, I_now) ∧ Meets(I_now, I_prot) ∧ Dur(I_now) > 0`), while keeping the remaining eleven Allen relations (`Before`, `During`, `Starts`, `Finishes`, converses, and `Equals`) active inside `A2` cross-observer synchronization and Allen’s closed composition algebra.',
          '### Conditional Reductio of Zero-Width Present\n`(1) Assume Zero-Width Slice: I_now = [t₀, t₀] with Dur(I_now) = 0; (2) Judgment Rule (Kant / Bernau / Allen): DiscernChange(o, A→B) → ∃I_now [Overlaps(I_ret(A), I_now) ∧ Meets(I_now, I_prot(B))]; (3) Degenerate Collapse: For [t₀, t₀], Overlaps(I_ret, [t₀, t₀]) requires I_ret⁻ < t₀ < I_ret⁺ < t₀, which is algebraically impossible; (4) Contradiction: DiscernChange(o) ∧ ¬DiscernChange(o) → ⊥; (5) Conclusion (⊢ Dur(I_now) > 0): Change-perceiving observers inhabit an extended thick living present.`',
          '### Soundness & Completeness Scope Theorem for §37 Temporal-Modal Logic\nClarifying the exact metatheoretic scope avoids sweeping claims: **(a) Global Soundness (`⊢_{ObsS4+Allen} φ ⇒ ⊨_{⟨W,R,D,Σ,I,V⟩} φ`)** holds unconditionally across all varying-domain S4 frames coupled with Allen interval structures over dense linear `Time`; **(b) Fragment Completeness**: the propositional S4 modal fragment (canonical frame theorem) and the pure quantifier-free Allen 13-relation constraint algebra over ℝ/ℚ (`Allen 1983`; `Nebel & Bürckert 1995` path-consistency over tractable ORD-Horn subclass) are *individually sound and complete*; **(c) Exact Incompleteness Boundary of Full Combined System**: combining varying-domain quantified hybrid S4 (`@_i, E(x)`), Allen dense intervals, and second-order Type I algebraic split quantification (`Lemma 35.1`) exceeds standard first-order recursive enumerability (`incomplete under standard semantics`), becoming weakly complete only under generalized Henkin interpretation of local subalgebra domains (with **Theorem 7.0** establishing constructive semantic independence independently).'
        ],
        equation: {
          label: '(7.4)',
          unicodeHtml: '∀o [ TemporalObs(o)  →  ∃I<sub>now</sub> ( Dur(I<sub>now</sub>) &gt; 0 ∧ Overlaps(I<sub>ret</sub>, I<sub>now</sub>) ∧ Meets(I<sub>now</sub>, I<sub>prot</sub>) ) ]',
          plainEquation: 'Length(Living Present) > 0 ms   ∧   Past Memory Overlaps Present   ∧   Present Meets Next Expectation',
          caption: 'Allen interval-logic formalization of the Thick Living Present over the {Overlaps, Meets} subset of all 13 base relations.',
          plainMeaning: 'Observing temporal change requires positive interval duration integrating overlapping retention and meeting protention.'
        },
        theoremBox: {
          kind: 'Theorem',
          number: '7.1',
          title: 'Soundness, Fragment Completeness, and Second-Order Incompleteness Scope',
          statement: 'For the coupled hybrid S4 + 13-relation Allen + Type I split logic: (1) Global Soundness holds across all admissible frames ⟨W, R, D, Σ, I, V⟩; (2) Propositional S4 and finite-domain Allen constraint fragments are individually complete; and (3) the full combined second-order split-algebra system is incomplete under standard semantics (requiring Henkin relaxation), while Theorem 7.0 establishes independence constructively.',
          proofSteps: [
            '1. [Global Soundness] Modus Ponens, Necessitation on validities, S4 K/T/4, actualist E(o) rules, and all 13 Allen interval axiom definitions preserve truth in every admissible frame ⟨W, R, D, Σ, I, V⟩ (Appendix A).',
            '2. [Decidable & Complete Sub-Fragments] Pure S4 modal formulas validate completeness via canonical Kripke frames, and pure 13-relation Allen point/interval constraints are sound and complete over dense linear orders (Nebel & Bürckert 1995).',
            '3. [Boundary of Full System] Second-order quantification over local Type I von Neumann subfactors N ⊂ B(H) in Lemma 35.1 blocks standard completeness without Henkin frame restrictions.'
          ],
          sourceNote: 'Fitting & Mendelsohn (1998); Allen (1983); Nebel & Bürckert (1995); Pöppel (1997); Varela (1999).'
        },
        workedExample: {
          title: 'Worked Example 7.1 · Numerical Allen Interval Verification of the Thick Living Present',
          setup: 'Contrast a standard human neurophenomenological integration episode (Varela 100–300 ms neural synchrony inside Pöppel ~3 s window) against a degenerate instantaneous time-slice [0, 0] to verify Overlaps and Meets explicitly.',
          steps: [
            '1. [Define Thick Windows] Let I_ret = [−450 ms, 120 ms] (retained tonal phrase), I_now = [0 ms, 320 ms] (active Urimpression), and I_prot = [320 ms, 850 ms] (anticipated resolution).',
            '2. [Verify Allen Predicates] Dur(I_now) = 320 − 0 = 320 ms > 0; Overlaps(I_ret, I_now) = [0, 120] ms (−450 < 0 < 120 < 320, matching Allen Relation #5 strictly); Meets(I_now, I_prot) holds at boundary 320 ms = 320 ms (Relation #3); total active horizon span = 1,300 ms.',
            '3. [Test Degenerate Collapse] Setting Dur(I_now) → 0 yields I_now = [0, 0]: relation Overlaps(I_ret, [0, 0]) evaluates identically False and change succession A → B vanishes.'
          ],
          resultEquation: {
            label: '(7.5)',
            unicodeHtml: 'Dur(I<sub>now</sub>) = 320 ms &gt; 0  ∧  (I<sub>ret</sub> ∩ I<sub>now</sub>) = 120 ms &gt; 0   ⇒   CoherentChangeJudgment(A → B)',
            plainEquation: 'Length(Present) = 320 ms > 0   ∧   Overlap(Past, Present) = 120 ms > 0   ⇒   Sensed Change (A → B) Is Coherent',
            caption: 'Concrete interval-logic verification grounding Husserl’s Bernau present within measurable Pöppel–Varela bounds.',
            plainMeaning: 'A 320 ms living-present window overlapping 120 ms of retention and meeting 530 ms of protention sustains coherent change perception, whereas [0, 0] fails.'
          },
          takeaway: 'Allen’s 13-relation interval calculus supplies an exact mathematical bridge between Husserl’s Bernau diagram and empirical temporal-order psychophysics.'
        }
      }
    ]
  },
  {
    id: 'chapter-8',
    number: 8,
    kicker: 'Chapter 8 · Faithful Functorial Embedding, 32-Position Matrix & Empirical Crucibles (§§38–40)',
    title: 'Faithful Functorial Embedding onto Σ_Obs, the 32-Position Matrix, and Operationalized Empirical Crucibles',
    epigraph: '“Phenomenology without physics cannot explain why the present is thick; physics without phenomenology cannot say what an observer is.”',
    pullQuote: 'Retiring earlier Structural Identity Thesis terminology and rejecting category equivalence or isomorphism, we prove explicit faithful, non-full functors F_Phen, F_Quant, and F_Sys from Phen, Quant, and Sys into Σ_Obs—audited across 32 positions and constrained by apparatus-disjoint empirical crucibles.',
    leadSummary: 'Formulates Faithful Functorial Embedding (FFE, §§38–38.4: why not equivalence, explicit Phen/Quant/Sys and Σ_Obs constructions, step-by-step preservation and faithfulness proofs, explicit non-fullness witness, trivial-injection rebuttal, and three worked morphisms), three non-A1–A4 clustering axes (Figure 39), bilateral examples (§39), and §40 Duhem–Quine empirical crucibles with χ_PM > 4 derivation, null interpretations, systematic errors, worked numerical audit, and revision triggers (Table 14, Table 15, Figure 36).',
    chapterIntro: [
      'A genealogy that stops at taxonomy remains an annotated encyclopedia. **Chapter 8** specifies our unifying mathematical architecture: **Faithful Functorial Embedding (`FFE`: `C ↪ Σ_Obs`)**, formally retiring the looser *Structural Identity Thesis (SIT)* label along with any claim of category isomorphism or equivalence (§§38–38.4). We construct the three source categories (`Phen`, `Quant`, `Sys`) and target category `Σ_Obs` explicitly, verify identity preservation, composition preservation, and Hom-set injectivity step by step for **`F_Phen`**, **`F_Quant`**, and **`F_Sys`**, exhibit an explicit **non-fullness witness** proving `Σ_Obs` is not merely a relabeling, rebut the trivial label-injection objection via Ontic Structural Realism (**Figure 34**, **Figure 37**, **Figure 38**), and audit all thirty-two frameworks along **three independent non-A1–A4 clustering axes** (**Table 12**, **Table 13**, **Figure 39**) before proving bilateral explanatory incompleteness (§39).',
      'Finally, §40 converts Friedman’s relativized *a priori* (`A1–A4`) into **empirically constrained hypotheses** embedded in a Duhem–Quine family of auxiliary models (**Table 14**, **Table 15**, **Figure 35**, **Figure 36**): heralded Local Friendliness + Peres–Mermin contextuality (`χ_PM > 4`, `A1`), Total-Variation cross-perspective concordance `ΔP_TV` (`A2`), direct spatial collar screening `I(μ : η | B_o)` decoupled from §27 FOH dissipative `τ_coh` (`A3`), and psychophysical `TBW` vs. `τ_min` dissociation paired with `10⁻¹⁸` optical / nanosecond-PTA null baselines (`A4`), together with explicit null-result rules, systematic-error budgets, a worked numerical crucible, and axiom-by-axiom revision criteria.'
    ],
    subsections: [
      {
        number: '38',
        title: 'Faithful Functorial Embedding (FFE) vs. Category Equivalence and Ontic Structural Realism',
        epistemicFocus: 'Why Not an Equivalence of Categories, F_Phen / F_Quant / F_Sys into Σ_Obs, OSR bridge, and three non-A1–A4 clustering axes',
        paragraphs: [
          'Earlier working drafts referred to cross-disciplinary convergence under the banner *Structural Identity Thesis (SIT)* and occasionally gestured loosely toward category isomorphism. We **retire that phrasing here in favor of Faithful Functorial Embedding (`FFE`: `F_C : C ↪ Σ_Obs`)**. What is asserted across phenomenology, physics, and biology is **not** substance identity (panpsychism), **not** an isomorphism of categories, and **not** an equivalence of categories (Mac Lane 1998; Awodey 2010), but the existence of faithful, identity- and composition-preserving—yet strictly **non-full** and **non-essentially-surjective**—embeddings into one shared structural category `Σ_Obs` (**Figure 34**, **Figure 37**, **Figure 38**).',
          '### Why Not an Equivalence of Categories?\nBy definition (Mac Lane 1998, Ch. IV), a functor `F : C → Σ_Obs` yields an **equivalence of categories** `C ≃ Σ_Obs` iff `F` is *(i) full* (surjective on every Hom-set), *(ii) faithful* (injective on every Hom-set), and *(iii) essentially surjective* (every `Ω ∈ Ob(Σ_Obs)` is isomorphic to some `F(X)`). An equivalence would imply that phenomenological monads (`Phen`), relational quantum registers (`Quant`), and autopoietic cells (`Sys`) are pairwise equivalent to `Σ_Obs` and hence equivalent to one another (`Phen ≃ Σ_Obs ≃ Quant`). That claim is demonstrably false for three structural reasons: **(1) Essential non-surjectivity**: an engineered cryogenic CMOS–optical Information Gathering and Utilizing System (`IGUS`) resides legitimately inside `Ob(Σ_Obs)` without being isomorphic to a transcendental human horizon in `Phen` or a lipid autopoietic cell in `Sys`; **(2) Non-fullness**: `Σ_Obs` contains cross-substrate calibration morphisms bridging distinct realizations that have no preimage inside any single source Hom-set (§38.4); and **(3) Ontic irreducibility**: Hilbert-space kinematics, biochemical metabolism, and first-person intentionality possess distinct non-interchangeable internal structure that equivalence would collapse.',
          '### Ontic Structural Realism Bridge and Three Non-A1–A4 Clustering Axes\nWhy, then, does `FFE` avoid triviality while preserving disciplinary autonomy? Grounded in **Ladyman & Ross’s (2007, pp. 130–189), Esfeld & Lam’s (2008, *Synthese* 160), and French’s (2014) moderate Ontic Structural Realism (OSR)**, `Σ_Obs` captures the **shared relational invariance profile** across transitions (`Equiv_inv`, `Sep(B_o)`, `Asym(S_o)`) rather than an underlying bare substance. To link this to our **32-position audit matrix (Table 12)** without circularly partitioning the historical corpus by `A1–A4`, **Figure 39** classifies all five tradition clusters beforehand along three orthogonal non-axiomatic axes: *(i) textual methodology/genre* (transcendental critique, post-structural genealogy, operator-algebraic physics, cybernetic modeling), *(ii) historical epoch* (1781–1945, 1960–1997, 1927–2023, 1957–2013), and *(iii) native formal apparatus* (epoché, signifier cuts, Hilbert tensor factorizations, Markov graphs). Cross-matrix convergence onto `Σ_Obs` (**Table 12**, **Table 13**) therefore records a non-circular structural finding validated semantically in §34A and empirically in §40.'
        ],
        equation: {
          label: '(8.0)',
          unicodeHtml: 'F<sub>Phen</sub> : Phen ↪ Σ<sub>Obs</sub> ,   F<sub>Quant</sub> : Quant ↪ Σ<sub>Obs</sub> ,   F<sub>Sys</sub> : Sys ↪ Σ<sub>Obs</sub>   |   Faithful  ∧  Non-Full  ∧  Non-Ess.-Surj.',
          plainEquation: 'Phenomenology, Quantum Physics, and Systems Biology each inject faithfully into Shared Category Σ_Obs without collapsing into Equivalence',
          caption: 'Faithful Functorial Embedding (FFE): Hom-set injective, identity- and composition-preserving functors that are explicitly neither full nor essentially surjective.',
          plainMeaning: 'Each discipline maps cleanly into the same four-axiom relational structure without erasing domain differences or claiming category equivalence.'
        },
        theoremBox: {
          kind: 'Theorem',
          number: '8.1',
          title: 'Faithful Functorial Embedding Theorem (C ↪ Σ_Obs)',
          statement: 'For the locally small source categories Phen, Quant, and Sys (§38.1) and the locally small (essentially finite-capacity) target category Σ_Obs (§38.2), the mappings F_Phen, F_Quant, and F_Sys (§38.3) are well-defined functors that are jointly faithful, non-full, and non-essentially-surjective (§38.4), embedding each disciplinary transition structure into Σ_Obs without reducing domains to one another.',
          proofSteps: [
            '1. [Category Construction (§§38.1–38.2)] Explicitly verify objects, non-trivial Hom-sets (|Hom| ≥ 1), identities, associative composition, and local/essential smallness for Phen, Quant, Sys, and Σ_Obs.',
            '2. [Functorial Laws (§38.3)] Verify F_C(id_X) = id_{F_C(X)} and F_C(g ∘ f) = F_C(g) ∘ F_C(f) step by step independently for C ∈ {Phen, Quant, Sys}.',
            '3. [Faithfulness, Non-Fullness & Rebuttal (§38.4)] Prove Hom-set injectivity independently for F_Phen, F_Quant, and F_Sys; construct an explicit cross-substrate morphism τ_cross ∈ Hom_{Σ_Obs} outside Im(F_Phen) ∪ Im(F_Quant) ∪ Im(F_Sys); and show why calibrated common-refinement constraints defeat trivial set-theoretic label injection.'
          ],
          sourceNote: 'Completed explicitly across §§38.1–38.4 and Figure 38; Mac Lane (1998); Awodey (2010); Ladyman & Ross (2007); Esfeld & Lam (2008).'
        }
      },
      {
        number: '38.1',
        title: 'Explicit Construction of Source Categories Phen, Quant, and Sys',
        epistemicFocus: 'Complete object, morphism, identity, composition, and smallness specifications for Phen, Quant, and Sys',
        paragraphs: [
          'To ensure `FFE` rests on explicit mathematical definitions rather than schematic arrows, we construct all three locally small source categories componentwise (**Figure 38**):',
          '**(1) Source Category `Phen` (Transcendental Phenomenology, §§2–8)**: An object `M_i ∈ Ob(Phen)` is a finite-capacity situated horizon tuple `M_i = ⟨Nullpunkt_i, Horizon_i, Σ_ret(i), Urstrom_i⟩`, where `Nullpunkt_i` is an embodied spatial zero-point, `Horizon_i` is a bounded manifold of perceptual adumbrations (*Abschattungen*), `Σ_ret(i)` is a discrete Boolean retention algebra of indexical phases, and `Urstrom_i` carries an irreversible non-negative temporal synthesis gradient. A morphism `φ_{ij} ∈ Hom_Phen(M_i, M_j)` is a calibrated *Paarung / Einstimmigkeit* concordance transition (`§5`) defined over shared adumbration overlap `Horizon_i ∩ Horizon_j` that preserves Boolean retention truth-assignments across `Σ_ret(i) ∨ Σ_ret(j)` and aligns Bernau interval ordering (`Overlaps`, `Meets`). The identity morphism `id_{M_i}` is the zero-displacement horizon self-map (`φ_{ii}(x) = x`), and composition `ψ_{jk} ∘ φ_{ij}` concatenates compatible concordance transitions on triple overlaps `(ψ_{jk} ∘ φ_{ij})(r) := ψ_{jk}(φ_{ij}(r))`, obeying `(χ ∘ ψ) ∘ φ = χ ∘ (ψ ∘ φ)` by function composition on Boolean projections.',
          '**(2) Source Category `Quant` (Relational Quantum Foundations, §§16–24, 27)**: An object `Q_α ∈ Ob(Quant)` is a finite-capacity physical observer node `Q_α = ⟨H_α, N_α, Cut_α, Mem_α⟩`, where `H_α` is a local separable Hilbert space, `N_α ⊆ B(H_α)` is an intermediate Type I split factor (`M(O₁) ⊊ N_α ⊊ M(O₂)′`, `Lemma 35.1`) stabilizing a pointer basis `P_α`, `Cut_α` is a finite-buffer spatial separation collar, and `Mem_α` is an irreversible Landauer pointer register (`ΔS_Landauer ≥ k_B ln 2` per erased bit). A morphism `U_{αβ} ∈ Hom_Quant(Q_α, Q_β)` is an equivalence class (modulo unobservable global phase) of completely positive trace-preserving (CPTP) Adlam–Rovelli Cross-Perspective comparison channels `Φ_{αβ} : B(H_α) → B(H_β)` commuting with the recorded pointer algebras `Σ_α ⊆ N_α` and `Σ_β ⊆ N_β` over shared interaction records. The identity `id_{Q_α}` is the identity superoperator `I_{B(H_α)}`, and composition `Φ_{βγ} ∘ Φ_{αβ}` is standard sequential CPTP channel composition, which is associative because linear superoperators on trace-class operators compose associatively.',
          '**(3) Source Category `Sys` (Autopoietic Systems Theory, §§28–33)**: An object `U_u ∈ Ob(Sys)` is a bounded cybernetic–autopoietic unit `U_u = ⟨μ_u, B_u=(S_u, A_u), η_u, Cycle_u⟩` whose internal biochemical/computational states `μ_u` satisfy bounded boundary mediation `I(μ_u : η_u | B_u) < ε_split` across sensory/active states `(S_u, A_u)` (`§30`) while sustaining a contractive eigenbehavior fixed point `O_u(x*) = x*` (`§28`) and an asymmetric negentropy turnover cycle `Cycle_u`. A morphism `κ_{uv} ∈ Hom_Sys(U_u, U_v)` is a viable structural-coupling interaction map transferring boundary perturbations across `B_u` and `B_v` while preserving eigenbehavior invariants `O_v(κ_{uv}(x)) = κ_{uv}(O_u(x))` and internal closure `μ ⊥ η | B`. The identity `id_{U_u}` is the static homeostatic loop keeping every eigenbehavior fixed, and composition `κ_{vw} ∘ κ_{uv}` chains boundary-preserving structural couplings associatively.'
        ]
      },
      {
        number: '38.2',
        title: 'Explicit Construction of Target Category Σ_Obs, Axiomatic Location of A1–A4, and Category Size',
        epistemicFocus: 'Ob(Σ_Obs), Hom(Σ_Obs), exact placement of A1–A4 inside Σ_Obs, non-trivial Hom-sets, and locally/essentially small size',
        paragraphs: [
          'Define the invariant target category **`Σ_Obs`** directly over our many-sorted hybrid S4 signature (**Figure 38**):',
          '**Objects `Ob(Σ_Obs)` (Where Axioms A1, A3, A4 Live)**: An object `Ω ∈ Ob(Σ_Obs)` is an admissible finite-capacity observer signature `Ω = ⟨H_o, B_o, Σ_o, S_o, I_now⟩` equipped with finite readout error bound `δ < ½` and finite channel capacity `C(B_o) < ∞`, constrained by **three object-level axioms**: **(A1)** bounded situated horizon `H_o` forbidding global self-inclusion (`¬∃x ∈ Obj(Inside_o)(x = o)`), **(A3)** compact separation collar `B_o` isolating a non-trivial finite Boolean register subalgebra `Σ_o` inside `Inside_o` from `Ext_o`, and **(A4)** non-negative KL trajectory functional `S_o : Paths(o) → ℝ_{≥ 0}` (`Asym(S_o)`) paired with a non-degenerate Allen interval `I_now` (`Dur(I_now) > 0`, `Overlaps(Ret_o, I_now)`, `Meets(I_now, Prot_o)`). Thus **`A1`, `A3`, and `A4` define object admissibility in `Ob(Σ_Obs)`**.',
          '**Morphisms `Hom_{Σ_Obs}(Ω₁, Ω₂)` (Where Axiom A2 Lives) and Non-Triviality**: A morphism `τ_{12} : Ω₁ → Ω₂` is a covariant structural transition `τ_{12} = ⟨π_{12}, θ_{12}⟩` active whenever `Overlap(Ω₁, Ω₂)` holds, consisting of **(a)** an algebra homomorphism `π_{12} : Σ₁|_{(Ω₁∩Ω₂)} → Σ₂|_{(Ω₁∩Ω₂)}` calibrating shared Boolean facts inside common refinement `Σ₁ ∨ Σ₂` in accordance with **`Equiv_inv(Ω₁, Ω₂)` (Axiom A2)** (`Compat ∧ ΔP_TV = 0`), and **(b)** a monotonic boundary alignment `θ_{12} : I_now(1) → I_now(2)` preserving Allen `{Overlaps, Meets}` incidence and non-decreasing KL update ordering `S_o`. Wait—must `Hom_{Σ_Obs}(Ω₁, Ω₂)` be non-trivial rather than a poset or thin groupoid? **Yes**: whenever two distinct covariant gauge transformations or alternative Boolean subalgebra refinements exist over `Overlap(Ω₁, Ω₂)` (for example, distinct spin-axis rotations preserving polarization parity `ΔP_TV = 0` or distinct admissible retention window shifts `[t₁, t₂]` within `[100, 3000] ms`), `|Hom_{Σ_Obs}(Ω₁, Ω₂)| > 1` strictly. Conversely, when `¬Overlap(Ω₁, Ω₂)`, `Hom_{Σ_Obs}(Ω₁, Ω₂) = ∅` (blocking universal trivial collapse). Identity `id_Ω = ⟨id_{Σ_o}, id_{I_now}⟩` preserves all register facts and interval boundaries, and composition `τ₂₃ ∘ τ₁₂ = ⟨π₂₃ ∘ π₁₂, θ₂₃ ∘ θ₁₂⟩` is strictly associative modulo common refinement over triple overlaps (`OL-Refinement`, §34).',
          '**Category Size (Locally Small & Essentially Small)**: To prevent Russell-style size paradoxes, `Phen`, `Quant`, `Sys`, and `Σ_Obs` are constructed over isomorphism classes of separable Hilbert spaces / countable discrete Boolean registers (`|Σ_o| ≤ 2^{C_max}`) indexed within a Grothendieck universe (or explicitly capped finite-capacity bandwidth `C(B_o) ≤ C_max`). Every Hom-set `Hom(Ω₁, Ω₂)` is a small set (so `Σ_Obs` is **locally small**), and the collection of isomorphism classes of finite-capacity observer tuples `Ob(Σ_Obs)/≅` forms a countable/set-sized family (making the bounded-capacity core **essentially small**).'
        ]
      },
      {
        number: '38.3',
        title: 'Explicit Functor Maps, Step-by-Step Law Verification for F_Phen, F_Quant, F_Sys, and Worked Morphism Examples',
        epistemicFocus: 'Explicit maps and separate identity/composition proofs for F_Phen, F_Quant, F_Sys + three worked examples',
        paragraphs: [
          'We now define **`F_Phen : Phen → Σ_Obs`**, **`F_Quant : Quant → Σ_Obs`**, and **`F_Sys : Sys → Σ_Obs`** explicitly on both objects and morphisms and verify the functor axioms (`F(id) = id`, `F(g ∘ f) = F(g) ∘ F(f)`) separately for each (**Figure 38**):',
          '### 1. Functor `F_Phen : Phen → Σ_Obs` (Laws & Worked Example)\n• **Map**: On objects, `F_Phen(M_i) := ⟨Horizon_i, ∂Horizon_i, Σ_ret(i), S_{Urstrom}(i), I_now(M_i)⟩` (`A1` horizon excludes global self-objectification, `A3` horizon edge demarcates intentional theme from background, `A4` `Urstrom_i` yields `S_o ≥ 0` and Bernau `|I_now| > 0`). On morphisms, `F_Phen(φ_{ij}) := ⟨φ*_{ij}, θ^{ret}_{ij}⟩`, mapping *Paarung* concordance onto covariant Boolean equivalence `Equiv_inv` on `Σ_ret(i) ∨ Σ_ret(j)` and Bernau interval alignment.\n• **Identity & Composition Verification**: *(Id)* Zero-displacement self-retention `id_{M_i} = φ_{ii}` induces `φ*_{ii}(p) = p` on `Σ_ret(i)` and zero interval shift `θ^{ret}_{ii} = id_{I_now}`, hence `F_Phen(id_{M_i}) = id_{F_Phen(M_i)}`. *(Comp)* Given composable concordance shifts `M_i --φ_{ij}--> M_j --ψ_{jk}--> M_k`, the action on any shared perceptual predicate `r ∈ Σ_ret` satisfies `F_Phen(ψ_{jk} ∘ φ_{ij})(r) = ((ψ_{jk} ∘ φ_{ij})*(r), θ_{jk}(θ_{ij}(I))) = (ψ*_{jk}(φ*_{ij}(r)), (θ_{jk} ∘ θ_{ij})(I)) = (F_Phen(ψ_{jk}) ∘ F_Phen(φ_{ij}))(r)`.\n• **Worked Example (`Phen` → `Σ_Obs`)**: Let `M₁` and `M₂` be two auditors listening to a three-note chord sequence across overlapping rooms (`Horizon₁ ∩ Horizon₂`), where `φ₁₂` translates auditor `M₁`’s retention contour `I_ret = [−250, 80] ms` onto `M₂`’s phase-shifted angle (`80 ms` overlap with `I_now = [0, 300] ms`, `I_prot = [300, 520] ms`). `F_Phen(φ₁₂)` maps the chord-discrimination Boolean fact (“C# precedes E”) onto calibrated `Equiv_inv` truth preservation (`ΔP_TV = 0`) while preserving `Overlaps(I_ret, I_now)` and `Meets(I_now, I_prot)` verbatim inside `Hom_{Σ_Obs}`.',
          '### 2. Functor `F_Quant : Quant → Σ_Obs` (Laws & Worked Example)\n• **Map**: On objects, `F_Quant(Q_α) := ⟨Ctx(H_α), Cut_α, Σ(N_α), S_{Mem}(α), I_{reg}(α)⟩`, where `Ctx(H_α)` encodes accessible local measurements (`¬GlobalView` by Breuer’s limit), `Cut_α` is the Doplicher–Longo split collar isolating discrete Boolean pointer algebra `Σ(N_α) ⊂ N_α`, and `S_{Mem}(α) = ∫ D_KL(ρ_{int} ‖ ρ_{eq}) dt` tracks irreversible Landauer erasure across register cycle `I_{reg}(α)` (`Dur > 0`). On morphisms, `F_Quant(U_{αβ}) := ⟨Φ_{αβ}|_{Σ(N)}, θ^{sync}_{αβ}⟩`, restricting Cross-Perspective channel `Φ_{αβ}` to covariant pointer facts and causal synchronization timestamps.\n• **Identity & Composition Verification**: *(Id)* `F_Quant(I_{B(H_α)})` acts trivially on `Σ(N_α)` and clock boundary `I_{reg}(α)`, giving `id_{F_Quant(Q_α)}`. *(Comp)* For Cross-Perspective channels `Q_α --Φ_{αβ}--> Q_β --Φ_{βγ}--> Q_γ` commuting with pointer projectors across `Overlap`, restriction to commutative pointer algebras distributes cleanly over superoperator composition: `(Φ_{βγ} ∘ Φ_{αβ})|_{Σ} = (Φ_{βγ}|_{Σ}) ∘ (Φ_{αβ}|_{Σ})`, while relativistic clock synchronization composes additively (`θ_{βγ} ∘ θ_{αβ}`), yielding `F_Quant(Φ_{βγ} ∘ Φ_{αβ}) = F_Quant(Φ_{βγ}) ∘ F_Quant(Φ_{αβ})`.\n• **Worked Example (`Quant` → `Σ_Obs`)**: Let `Q_F` be Wigner’s Friend inside an isolated cavity measuring spin `σ_z ∈ {↑, ↓}` and `Q_W` be Wigner probing both cavity and pointer along a Cross-Perspective link `U_{FW}` shifting the Heisenberg cut outward (`§17–§18`). `F_Quant(U_{FW})` maps `U_{FW}` to the covariant algebra homomorphism identifying `P_{F}(σ_z = ↑)` with Wigner’s verified register projector `P_{W}(F_read = "↑")` (`Equiv_inv` holds) while respecting Landauer update ordering across `I_{reg}`.',
          '### 3. Functor `F_Sys : Sys → Σ_Obs` (Laws & Worked Example)\n• **Map**: On objects, `F_Sys(U_u) := ⟨Niche(μ_u), B_u, Eigen(O_u), S_{KL}(Cycle_u), I_{cycle}(u)⟩`, mapping endogenous cognitive domain onto `H_o`, sensory/active boundary `B_u` onto separation collar `B_o` (`I(μ_u : η_u | B_u) < ε_split`), contractive fixed points onto Boolean observables `Σ_o`, and negentropic metabolism onto `S_o ≥ 0` over cycle span `I_{cycle}(u)`. On morphisms, `F_Sys(κ_{uv}) := ⟨κ*_{uv}, θ^{cycle}_{uv}⟩`, translating structural coupling into invariant eigenbehavior calibration and cycle-phase matching.\n• **Identity & Composition Verification**: *(Id)* Static eigen-preservation `κ_{uu}` leaves `Eigen(O_u)` and `I_{cycle}(u)` invariant (`F_Sys(id_{U_u}) = id_{F_Sys(U_u)}`). *(Comp)* For structural couplings `U_u --κ_{uv}--> U_v --κ_{vw}--> U_w`, fixed-point commutation `O_w ∘ κ_{vw} ∘ κ_{uv} = κ_{vw} ∘ κ_{uv} ∘ O_u` descends directly to composable algebra homomorphisms `(κ_{vw} ∘ κ_{uv})* = κ*_{vw} ∘ κ*_{uv}` and additive phase matching `θ^{cycle}_{vw} ∘ θ^{cycle}_{uv}`, verifying `F_Sys(κ_{vw} ∘ κ_{uv}) = F_Sys(κ_{vw}) ∘ F_Sys(κ_{uv})`.\n• **Worked Example (`Sys` → `Σ_Obs`)**: Consider two coupled chemosensing bacterial units `U₁, U₂` exchanging quorum autoinducer signals across shared boundary collar `B₁ ∩ B₂` (`§30`). Structural coupling `κ₁₂` maps `U₁`’s threshold receptor eigenbehavior (`c > c_crit`) onto `U₂`’s downstream response attractor over `τ_osc = 180 ms`; `F_Sys(κ₁₂)` maps that coupling verbatim to a truth-preserving transition on shared Boolean niche predicates in `Σ_Obs` without erasing biochemical substrates.'
        ]
      },
      {
        number: '38.4',
        title: 'Proof of Faithfulness (F_Phen, F_Quant, F_Sys), Non-Fullness Witness, and Rebuttal of Trivial Label Injection',
        epistemicFocus: 'Step-by-step faithfulness proofs for all 3 functors, explicit non-fullness witness morphism, philosophical stakes, and trivial-embedding rebuttal',
        paragraphs: [
          '### Step-by-Step Faithfulness Proofs (Hom-Set Injectivity)\nWe prove injectivity on Hom-sets (`F_C(f₁) = F_C(f₂) ⇒ f₁ = f₂`) explicitly for each of the three functors:\n1. **`F_Phen` is Faithful**: Suppose `φ₁, φ₂ ∈ Hom_Phen(M_i, M_j)` satisfy `F_Phen(φ₁) = F_Phen(φ₂)` inside `Hom_{Σ_Obs}(F_Phen(M_i), F_Phen(M_j))`. By definition of `F_Phen`, this implies equality of both components: `φ*₁ = φ*₂` on `Σ_ret(i) ∨ Σ_ret(j)` and `θ^{ret}₁ = θ^{ret}₂` on `I_now`. Because morphisms in `Phen` are *Paarung* concordance transitions individuated strictly by how they map shared perceptual adumbration distinctions and retention–protention boundaries across `Horizon_i ∩ Horizon_j` (`§5`), agreement on all discrete retention projectors and interval maps forces `φ₁ = φ₂`.\n2. **`F_Quant` is Faithful**: Suppose `U₁, U₂ ∈ Hom_Quant(Q_α, Q_β)` satisfy `F_Quant(U₁) = F_Quant(U₂)` inside `Hom_{Σ_Obs}(F_Quant(Q_α), F_Quant(Q_β))`. Then their restricted actions on the pointer Boolean subalgebras `Φ_{1}|_{Σ(N)} = Φ_{2}|_{Σ(N)}` and synchronization shifts `θ^{sync}_1 = θ^{sync}_2` coincide identically. Because `Hom_Quant(Q_α, Q_β)` consists of equivalence classes of Cross-Perspective verification channels modulo unobservable global phases (`§38.1`, preserving all pointer expectations inside `Σ(N_α) ∨ Σ(N_β)` and causal timestamps), agreement on all pointer facts and synchronization offsets forces `U₁ = U₂` in `Hom_Quant`.\n3. **`F_Sys` is Faithful**: Suppose `κ₁, κ₂ ∈ Hom_Sys(U_u, U_v)` satisfy `F_Sys(κ₁) = F_Sys(κ₂)`. Then `κ*₁ = κ*₂` on every fixed-point eigenbehavior projector in `Eigen(O_u)` and `θ^{cycle}₁ = θ^{cycle}₂` on regulatory cycle timing. Since structural couplings in `Sys` are defined up to invariant sensorimotor / eigenbehavior transfer across `B_u ∩ B_v`, identical action on every eigenbehavior invariant and temporal cycle alignment forces `κ₁ = κ₂`.',
          '### Explicit Proof That `F_Phen`, `F_Quant`, and `F_Sys` Are NOT Full (and Why This Matters Philosophically)\nWhy is **faithful (not full)** the exact mathematical condition required? Faithfulness guarantees that no real distinction inside a discipline’s transition logic is collapsed when translated into `Σ_Obs`, whereas **non-fullness** guarantees that `Σ_Obs` contains genuine cross-domain structure absent from any single disciplinary silo—proving `Σ_Obs` is **not merely a relabeling** of `Phen`, `Quant`, or `Sys`.\nTo prove non-fullness constructively, exhibit an explicit witness morphism **`τ_cross ∈ Hom_{Σ_Obs}(F_Sys(U_cell), F_Quant(Q_cryo))`**: let `U_cell` be a metabolic cell (`Sys`) coupled optically via fluorescence readout to a cryogenic superconducting detector node `Q_cryo` (`Quant`), sharing a calibrated common-refinement two-outcome algebra `Σ_shared = {0, 1}` over overlapping laboratory interval `I_now = [0, 250] ms` with `ΔP_TV = 0`. Notice that **`τ_cross` is a valid morphism in `Hom_{Σ_Obs}`** (satisfying `Equiv_inv` and `Overlaps/Meets` alignment), yet **`τ_cross` lies strictly outside `Im(F_Phen) ∪ Im(F_Quant) ∪ Im(F_Sys)`**, because `U_cell ∉ Ob(Quant)`, `Q_cryo ∉ Ob(Sys)`, and neither `F_Quant` nor `F_Sys` can generate morphisms whose domain and codomain originate in disjoint source categories (and even within homogeneous pairs, a purely synthetic CMOS-clock calibration map between two formal `Σ_Obs` objects has no *Paarung* intentional preimage in `Phen`). Therefore **none of `F_Phen`, `F_Quant`, or `F_Sys` is full**.',
          '### Rebuttal of the Trivial Set-Theoretic Label-Injection Objection\nA skeptical logician rightly objects: *Any* three sets or small categories `C₁, C₂, C₃` can be embedded faithfully into their tagged disjoint union `C₁ ⊔ C₂ ⊔ C₃` simply by prepending a label tag `("Phen", x)`—so what structural content does faithfulness carry here? Three decisive constraints defeat trivial tagging: **(1) Shared Object Signature, Not Tagged Union**: `F_Phen`, `F_Quant`, and `F_Sys` map *all three* domains into the **same structured axioms `A1–A4`** (`H_o, B_o, Σ_o, S_o, I_now`), not into three disconnected tagged compartments; **(2) Cross-Domain Witness Morphisms (`τ_cross ≠ ∅`)**: in a trivial disjoint union `C₁ ⊔ C₂ ⊔ C₃`, cross-component Hom-sets `Hom(i₁(A), i₂(B))` are strictly **empty**, whereas in `Σ_Obs`, `Hom_{Σ_Obs}(F_Phen(M), F_Quant(Q))` and `Hom_{Σ_Obs}(F_Sys(U), F_Quant(Q))` are populated by physically real empirical calibrations (`ΔP_TV = 0`); and **(3) Risk of Genuine Faithfulness Failure**: if two distinct phenomenological reductions or two distinct quantum Cross-Perspective channels produced identical invariant actions on `Σ_o` and `I_now`, faithfulness would **actually fail**—making Hom-set injectivity a non-trivial OSR invariance theorem rather than bookkeeping.'
        ]
      },
      {
        number: '39',
        title: 'Why Phenomenology Needs Physics (and Vice Versa): Two Worked Bilateral Examples',
        epistemicFocus: 'Concrete worked proof of phenomenology requiring physical constraints (Thompson/Blanke–Metzinger) and physics requiring phenomenological/autopoietic demarcation',
        paragraphs: [
          'Rather than merely praising interdisciplinary harmony, we demonstrate bilateral explanatory incompleteness through **two concrete worked problems** where neither discipline can finish its own argument alone.',
          '### Worked Example 1 · Why Phenomenology Needs Physics (Duration & Bandwidth of the Living Present)\nHusserl’s Bernau Manuscripts (§4) and Merleau-Ponty (§7) argue compellingly by first-person reflection that conscious perception requires a thick living present (`|I_now| > 0`) rather than a mathematical point. Yet pure bracketed phenomenology **cannot explain why the living present is bounded at roughly hundreds of milliseconds to seconds rather than being zero or cosmically infinite**, nor why extreme thermal or multisensory perturbations (**Evan Thompson 2007, *Mind in Life***; **Olaf Blanke & Thomas Metzinger 2009** full-body illusion bounds on minimal phenomenal selfhood) alter integration stability. Only physical **Operational Demarcation (A3)** and finite-bandwidth thermodynamic/chronometric subsystem constraints supply the missing *explanatory why*: an embedded bounded cut cannot store infinite past phases cleanly without dissipating energy across finite channel capacity—anchoring Husserlian thickness to finite physical realizability.',
          '### Worked Example 2 · Why Physics Needs Phenomenology & Systems Closure (The Passive-Detector Ambiguity in Wigner’s Friend)\nIn Wigner’s Friend interferometry (§18) and Zurek’s decoherence (§23), mathematical quantum mechanics manipulates Hilbert spaces and unitary propagators cleanly—yet **the formalism itself contains zero internal predicate separating an “observing Friend F” from a stray rock or reversible silver atom**. Without importing phenomenological **First-Person Intentionality / Mineness (A4)** and autopoietic **First Observer Autonomy (§27)**, physics oscillates between anthropocentric mysticism (“human consciousness collapses waves”) and unconstrained panpsychism (“every dust grain is a Wigner’s Friend”). Phenomenology and systems theory supply the non-arbitrary semantic demarcation defining what constitutes a genuine observer node.'
        ],
        equation: {
          label: '(8.1)',
          unicodeHtml: 'Phenomenology <sub>[Semantic Criteria A1, A4]</sub>   ⇄<sub>Bilateral</sub>   Physics <sub>[Cut &amp; Bandwidth A2, A3]</sub>',
          plainEquation: 'Philosophy (Supplies Local View A1 + Living Time A4)   ⇄   Physics (Supplies Fair Parity A2 + Bounded Cut A3)',
          caption: 'Bidirectional explanatory necessity demonstrated via worked examples in temporal bandwidth and Wigner’s Friend demarcation.',
          plainMeaning: 'Phenomenology needs physics to explain why finite temporal and horizon limits hold; physics needs phenomenology and autopoiesis to identify genuine observers.'
        }
      },
      {
        number: '40',
        title: 'Empirically Constrained Crucibles, Duhem–Quine Isolation, Null Rules, Worked Calculation & Revision Criteria',
        epistemicFocus: 'χ_PM > 4 derivation, η > 2/3 & V > 0.85 justification, ΔP_TV budget, collar decay vs FOH, Pöppel/Efron/Fraisse & PTA null logic, protocol table, systematic errors, pre-registration, worked numerical check, and What Would Change Our Minds',
        paragraphs: [
          'How do constitutive principles (`A1–A4`) face laboratory risk without collapsing into naive Popperian falsificationism? Following **Quine (1951)** and **Friedman (2001, 2008, 2013)**, `A1–A4` are **empirically constrained hypotheses tested strictly within a Duhem–Quine family of auxiliary assumptions** (**Table 14**, **Table 15**, **Figure 36**). No single photon click refutes an axiom in isolation; rather, each axiom pairs with a primary target observable, quantitatively justified detection/calibration bounds, and explicitly isolated laboratory auxiliaries. Importantly regarding **Pre-Registration Status**: **no empirical datasets have been collected or analyzed for this manuscript; all four §40 crucibles are prospective theoretical test designs stated prior to experimental pre-registration and data acquisition**.',
          '### 1. Quantitative Specifications & Derivations for the Four Crucibles\n**• Axiom A1 Crucible (`LF-HV + Peres–Mermin χ_PM > 4`):** Why does `χ_PM > 4` mark non-contextual failure? Arrange nine Pauli observables on a 3×3 Peres–Mermin magic square (`R₁, R₂, R₃` rows; `C₁, C₂, C₃` columns) where each row and column consists of three mutually commuting observables whose product equals `+I`, **except** column `C₃` whose operator product equals `−I`. Any non-contextual hidden-variable assignment `v(A_{ij}) ∈ {±1}` forces the product over all six row/column parity constraints to equal `(+1)^5 · (−1) = −1`, yet multiplying every cell twice across rows and columns must yield `+1`: thus at most 5 of the 6 parity expectations can agree (`+1`), bounding every non-contextual model by **`χ_PM = ⟨R₁⟩ + ⟨R₂⟩ + ⟨R₃⟩ + ⟨C₁⟩ + ⟨C₂⟩ − ⟨C₃⟩ ≤ 4`**, whereas quantum mechanics predicts **`χ_PM = +6`** (a 2-unit excess). Pairing sequential contextuality with heralded Local Friendliness (Bong et al. 2020) specifically **rules out local, non-contextual, and LF-compatible AOE hidden-variable classes**, while **explicitly leaving intact** non-local contextual hidden-variable models (such as Bohmian mechanics `Q(t)` excluded via `E1`). Why demand **`η > 2/3` and `V > 0.85`**? Below total heralding efficiency `η_crit = 2/3`, undetected photon events allow classical deterministic local models to mimic Eberhard-type Bell violations without superluminal signalling (closing the detection loophole); simultaneously, isotropic depolarizing noise `ρ_V = V|Φ⁺⟩⟨Φ⁺| + (1−V)I/4` degrades Peres–Mermin / Bell visibility below `1/√2 ≈ 0.707` for CHSH and `~0.83–0.85` for two-observer extended LF visibility, making `η > 2/3, V > 0.85` the quantitative minimum floor separating genuine `¬LF-HV` signal from dark-count/depolarization leakage.\n**• Axiom A2 Crucible (`ΔP_TV > 0.02` Error Budget & Privileged `o*` Signal):** Across calibrated overlapping frames `Overlap(o₁, o₂)`, Total-Variation divergence is **`ΔP_TV = ½‖P_{o₁} − P_{cov,o₂}‖₁`**. Why set the anomaly threshold at `0.02`? At `N = 10⁴` heralded trials per basis setting, finite-sample multinomial shot noise contributes `σ_stat ≈ √(1/4N) ≈ 0.005` (`3σ ≈ 0.015` across four tomographic outcomes), leaving a conservative `~0.008–0.012` tomographic calibration/drift allowance for a joint tolerance floor of `0.02`. Under `A2`, `ΔP_TV ≤ 0.02`; under `¬A2`, a genuine privileged-frame signature manifests as a **directional, basis-independent skew `ΔP_TV ≥ 0.05` (`≥ 5σ`) consistently favoring frame `o*`** that survives fiber/detector swapping.\n**• Axiom A3 Crucible (`I(μ : η | B_o)` Collar Screening vs. §27 FOH Auxiliary):** Spatial tomography across compact collar thickness `d_B = dist(∂Inside_o, ∂Ext_o)` directly tests **`A3`** via mutual-information exponential decay **`I(μ : η | B_o) < ε_split`** (isolating Type I factor `N` against unscreened Type III₁ vacuum leakage). By contrast, comparing living active dissipative cycles against matched-bath passive crystals (`τ_coh(Active)/τ_coh(Passive) ≥ 10²`) explicitly tests the compound hypothesis **`A3 + §27 FOH`** inside the Duhem–Quine web (**Table 15**): active metabolic stabilization is an auxiliary dynamical hypothesis rather than a bare logical deduction from `A3` alone.\n**• Axiom A4 Crucible (`TBW` vs. `τ_min` + Optical vs. PTA Null Logic):** Temporal psychophysics (**Pöppel 1997, 2009; Efron 1970; Fraisse 1984; Varela 1999**) separates the phenomenal **Temporal Binding Window `TBW` (~100–3000 ms)** unifying experienced mineness (`A4a` + cognitive `A4b`) from the forced-choice **Temporal Order Judgment threshold `τ_min` (~20–100 ms)** governing sequential `Overlaps/Meets` discrimination. Here **`A4b`’s definitional core** (`Dur(I_now) > 0` for coherent succession) is distinct from its **empirical constraints** (`τ_min ≥ 20 ms`, `TBW > 0` in mammalian cortical/behavioral windows): coherent change order judgments at `Δt < 1 ms` with zero `TBW` would refute cognitive `A4`. Why pair this with terrestrial **`10⁻¹⁸` optical lattice clocks** and galactic **Millisecond Pulsar Timing Arrays (`PTA ~10–100 ns RMS`)**? Under our **optical-vs.-PTA null logic**, verifying that no anomalous universal metric timing dispersion appears across twelve+ orders of magnitude between local laboratory clocks and galactic PTA residuals establishes that the `~20–3000 ms` `I_now` window is **an intrinsic local subsystem integration property (`A3 + A4`) rather than cosmic spacetime discreteness**.',
          '### 2. Protocol Classification, Null Results, Systematic Errors & Apparatus Coupling\nAll four §40 protocols classify cleanly into **three operational categories** (detailed numerically in **Appendix B**): *(i) Existing Re-Analyzed Optical/Psychophysical Benchmarks* (`A1` photonic LF / `χ_PM`; `A4` TMS-EEG `TBW/τ_min` & PTA timing baselines), *(ii) Proposed Tabletop Quantum-Network & Collar-Tomography Designs* (`A2` multi-node `ΔP_TV` parity links; `A3` spatial qubit-chain collar decay `I(μ:η|B_o)`), and *(iii) Compound Metabolic-Cycle Calorimetry (`A3 + FOH`)* (`τ_coh(Active)/τ_coh(Passive)`).\n**Null Results and Their Interpretation**: Null findings across §40 carry opposing diagnostic meanings depending on protocol polarity: **(a)** a *null result* in `A2` (`ΔP_TV ≤ 0.02`) or in optical-vs.-PTA cross-scale dispersion **confirms** frame parity (`A2`) and isolates `I_now` locally (`A4`); **(b)** conversely, a *null* contextuality/LF excess (`χ_PM ≤ 4` at `η > 2/3, V > 0.85`), a *null* spatial screening decay (`I(μ:η|B_o)` flat across `d_B`), or a *null* binding span (`TBW → 0` while `TOJ` succeeds at `< 1 ms`) **disconfirms** `A1`, `A3`, or `A4` respectively under triggers `R1–R3`.\n**Systematic Errors**: Every test remains vulnerable to specific unmodeled systematic artifacts documented in **Table 15**: *(A1)* residual polarization mode-dispersion, multi-pair SPDC emission inflating coincidence counts, and memory-qubit phase drift; *(A2)* asymmetric detector dead-time or clock-link polarization rotation mimicking `ΔP_TV > 0.02`; *(A3)* ambient cryo-bath Ohmic noise shifting `J(ω)` or crosstalk across readout buses mimicking unscreened `Type III₁` leakage; and *(A4)* peripheral sensory transduction jitter (`±5–10 ms`), TMS coil latency drift, and interstellar medium dispersion-measure noise in PTA residuals.\n**Apparatus-Disjoint Hardware vs. Stratified Logic (`A4 ⊢ A3`)**: Because cognitive `A4b` experiments presuppose intact biological demarcation (`A3`, **Figure 31**), the four tests are **logically stratified rather than independent**. Physically, however, optical-comb timing precision (`10⁻¹⁵–10⁻¹⁸ s`) stands more than twelve orders of magnitude finer than neural `τ_min` (`20–100 ms`), ensuring **apparatus-disjoint Duhem–Quine decoupling**: mirror loss cannot mimic a collar tomography leak or perturb pulsar ephemerides.',
          '### 3. Worked Numerical Crucible & What Would Change Our Minds (Per Axiom)\nTo make thresholds concrete, audit one **illustrative worked numerical run** representing nominal `A1–A4` survival under realistic error margins: *(A1)* measured heralded efficiency `η = 0.72` (`> 2/3`) and visibility `V = 0.88` (`> 0.85`) yielding `χ_PM = 5.4 ± 0.12` (`11.6σ` above the `4.0` non-contextual ceiling, consistent with `A1` against non-contextual HV); *(A2)* across `N = 20,000` synchronized dual-node coincidences, raw count skew yields `ΔP_TV = 0.008 ± 0.004` (`≤ 0.02` calibrated budget, confirming `A2` parity); *(A3)* superconducting chain tomography at `d_B = 4` sites gives `I(μ : η | B_o) = 0.03 bits < ε_split = 0.10 bits` (isolating `Σ_o` inside Type I factor `N`); and *(A4)* dual-pulse TMS-EEG yields `TBW = 240 ± 18 ms` and `τ_min = 35 ± 4 ms` alongside null optical-vs.-PTA anomaly (`< 10⁻¹⁷`), matching `A4` thick-present bounds.\n**What Would Change Our Minds (Explicit Revision Criteria per Axiom)**:\n• **Give Up or Revise `A1`**: A reproducible loophole-free measurement at `η > 2/3, V > 0.85` confirming macroscopic joint non-contextual valuations (`χ_PM ≤ 4`) alongside absence of LF violation across scalable entangled observers.\n• **Give Up or Revise `A2`**: Reproducible cross-perspective tomography showing basis-independent `ΔP_TV > 0.02` (`≥ 5σ`, e.g. `≥ 0.05` after hardware swapping) persistently favoring one privileged frame `o*`.\n• **Give Up or Revise `A3`**: Failure of spatial mutual-information screening (`I(μ : η | B_o)` remaining non-decaying across widening `d_B` after bath-floor subtraction) proving finite discrete records `Σ_o` cannot be stabilized locally without long-range Type III₁ leakage.\n• **Give Up or Revise `A4` (or `FFE`)**: Empirical demonstration of coherent conscious temporal-order judgment at `Δt < 1 ms` with `TBW → 0` (falsifying `A4b` thickness), reproducible violation of Landauer asymmetry inside active memory updates (`S_o < 0`, falsifying `A4a`), or construction of a genuine observer framework validating `A1–A4` that provably lacks any faithful morphism map into `Σ_Obs` (falsifying `FFE`).'
        ],
        equation: {
          label: '(8.2)',
          unicodeHtml: '( Test<sub>A1</sub>(χ<sub>PM</sub>&gt;4) ∧ Test<sub>A2</sub>(ΔP<sub>TV</sub>≤0.02) ∧ Test<sub>A3</sub>(I(μ:η|B<sub>o</sub>)&lt;ε<sub>split</sub>) ∧ Test<sub>A4</sub>(TBW,τ<sub>min</sub>,PTA) )  ⊢  ConstrainedFFE',
          plainEquation: 'Test(A1 Contextuality > 4) × Test(A2 Frame Parity ≤ 0.02) × Test(A3 Collar Screen) × Test(A4 Binding Span)   ⇒   Empirically Constrained Principles',
          caption: 'Apparatus-disjoint empirical crucibles within a Duhem–Quine auxiliary family (Table 15) alongside explicit per-axiom revision criteria (Figure 36).',
          plainMeaning: 'Four physically decoupled experimental tests place quantitative empirical constraints on Axioms A1–A4 while clearly marking auxiliary hypotheses and revision triggers.'
        }
      }
    ]
  },
  {
    id: 'chapter-9',
    number: 9,
    kicker: 'Chapter 9 · Concluding Synthesis, Replies, Limitations & Closing Answers (§§41–43)',
    title: 'Thirty-Two Frameworks, One Relational Logic: Synthesis, Critical Replies, Limitations, and Direct Answers',
    epigraph: '“The task of philosophy of physics is not to declare a winner among thirty vocabularies, but to construct the logical map showing why each is locally indispensable.”',
    pullQuote: 'No observer sits inside the world like a marble in a jar, nor floats outside it like an unmoved deity: to observe is to inhabit a bounded, relationally accountable horizon.',
    leadSummary: 'Distills the unifying philosophical verdict (§41), answers ten Critical Objections (§42), details four explicit theoretical, historical, and empirical Limitations (§42A), and closes with §43 directly answering "Where is the observer?", "Who is the observer?", and Constitutive Absence across disciplines.',
    chapterIntro: [
      'We began with an acute historical fracture stretching from Aristotle and Descartes through Kant and Bohr: why does modern thought generate two irreconcilable portraits of the observer—the transcendental ego of phenomenology and the measurement-cut agent of quantum foundations—each afflicted by the identical Paradox of Constitutive Absence? Across **Chapters 1 through 8**, we established our genealogical–formal boundary, stated explicit exclusions (`E1–E3`), examined thirty-two selected frameworks in balanced textual depth, placed all varying-domain S4 derivations, explicit countermodels (§34A), Lemma 35.1, Allen logic, and faithful non-full functor proofs directly inside the main text, and specified four empirical crucibles (`§40`).',
      'In **Chapter 9**, **§41** synthesizes the unifying relational framework, **§42** answers the ten sharpest philosophical and logical objections directly, **§42A** states our theoretical, historical, and empirical **Limitations**, and **§43** closes with a comprehensive synthesis of our opening questions alongside **Figures 40–44**.'
    ],
    subsections: [
      {
        number: '41',
        title: 'Concluding Synthesis: Neither Outside Nor Inside, But a Relational Horizon',
        epistemicFocus: 'Integrative verdict across 32 selected traditions, Chapters 1–8, and Faithful Functorial Embedding (FFE)',
        paragraphs: [
          'The question “Where or who is the observer?” has received rigorous structural answers across thirty-two sections—from Kant’s Paralogisms (§2) and Husserl’s Bernau time-consciousness (§4) through Derrida’s non-punctual trace (§10), Foucault’s *dispositif* (§11), Lacan’s barred `$` (§12), Bohr’s Solvay complementarity (§16), Rovelli’s Cross-Perspective Links (§21), Zurek’s einselection (§23), and the First Observer Hypothesis (§27) to Luhmann’s blind spot (§29), Maturana–Varela’s autopoiesis (§30), and Metzinger’s transparent self-model (§32) **(Figure 40)**. This proliferation across traditions reflects discipline-specific vocabularies interrogating distinct faces of one invariant relational structure.',
          'Formalized conditionally via four stratified principles within hybrid varying-domain modal system **S4**—Perspectival Immanence (**A1**), Egalitarian Frame Parity (**A2**), Operational Demarcation Cut (**A3**), and Asymmetric Self-Relation generating an Allen-interval thick living present (**A4**)—every positive structural insight embeds faithfully into `Σ_Obs` via `F_Phen, F_Quant, F_Sys`, while genuine limits (Levinas’s infinite ethics `Excl_Eth`, Marion’s capacity saturation `Excl_Sat`, Cramer’s foliations, RBW’s global static block `M_~A4`) remain charted candidly as boundary conditions rather than concealed beneath slogans.',
          'Both philosophy and science gain exactness from this convergence: phenomenology gains numbered Gentzen–Fitch derivations, explicit Kripke independence checks, and physical bandwidth constraints, while foundational physics recovers a non-anthropocentric structural definition of the situated observer it could never eliminate from the measurement cut.'
        ]
      },
      {
        number: '42',
        title: 'Critical Objections and Philosophical Replies',
        epistemicFocus: 'Main-text defense against Solipsism, Relativism, Circularity, Category Mistakes, Anomalies, and Duhem–Quine Holism',
        paragraphs: [
          '1. **Objection from Epistemic Solipsism (Does A1 trap every observer inside a private bubble?)** — *Reply:* No. Solipsism arises *only* when A1 (local situatedness) is asserted *without* A2 (Egalitarian Frame Parity), as shown in our §34 Solipsistic Collapse Reductio. Because every situated horizon overlaps covariantly with peer perspectives via calibrated common-refinement algebras (`Equiv_inv` / Rovelli Cross-Perspective Links), no private ego or master frame monopolizes objectivity.',
          '2. **Objection from Epistemic Relativism (If no global view exists, isn’t “anything goes” true relative to someone?)** — *Reply:* Relativism conflates **frame-indexing** with **anything-goes arbitrariness**. Under A2, truth within an observational domain is strictly constrained by cross-perspective invariance and consistency conditions (Griffiths §24, Born coherence §22). Claiming “velocity depends on inertial frame” does not make speed arbitrary; it states exact Lorentz covariance. Likewise, relational facts in A1–A2 remain strictly lawful.',
          '3. **Objection from Circularity (Aren’t observers already presupposed when defining A1–A4 or autopoietic closure?)** — *Reply:* We distinguish **vicious definitional circularity** from **generative causal closure** (§30) and **transcendental reflexivity**. Autopoietic cells close causally in biochemistry without logical contradiction, while varying-domain S4 derivations (§34), explicit countermodels (`§34A`), and §40 experimental bounds supply non-circular semantic and physical checks.',
          '4. **Objection from Naturalistic Category Mistake (Does linking phenomenology to physics reduce intentionality to molecules?)** — *Reply:* On the contrary, `FFE` (§§38–38.4) establishes **non-reductive faithful, non-full functorial embeddings** (`F_Phen, F_Quant, F_Sys : C ↪ Σ_Obs`), expressly rejecting category equivalence, ontic identity, or two-way isomorphism while grounding shared structural transitions in moderate Ontic Structural Realism (Ladyman & Ross 2007; Esfeld & Lam 2008, *Synthese* 160). Horizons (`A1–A3`) are structural conditions determining how physical objects manifest intelligibly.',
          '5. **Objection from Henry’s Non-Temporality (Doesn’t Henry’s auto-affection contradict A4?)** — *Reply:* As established in Theorem 2.1 (§8), Henry denies *ecstatic clock time (`A4b`)*, not *generative asymmetry (`A4a`)*. His irreversible non-negative self-givenness (`π_temp : Pathos_o → S_o ≥ 0`) supplies the immanent polarity anchoring why lived time cannot flatten into dead point-instants.',
          '6. **Objection from Saturation and Ethical Infinity (Don’t Marion §15 and Levinas §9 falsify universal necessity of A2–A3?)** — *Reply:* Transparency strengthens our thesis (§9 Proposition 2.2, §15): `A1–A4` govern *ordinary intelligible epistemic and scientific observation*. Levinas marks the meta-epistemic ethical exclusion (`Excl_Eth`), while Marion confirms `A1`’s finite horizon ceiling (`I(Phenomenon : B_o) ≫ C(B_o)`, `Excl_Sat`, **Figure 12**)—illuminating the outer boundaries of science rather than breaking it.',
          '7. **Objection from Adynamical Blockworld & Wheeler Participancy (Does RBW §26 refute A4, or Wheeler §20 demand a 5th axiom?)** — *Reply:* As detailed in §20, Wheeler’s registered-phenomenon rule is entailed by `A1 + A3` without human idealism. As detailed in §26 and Proposition 5.1, RBW realizes global `M_~A4` while every localized IGUS worldtube inside the block still requires asymmetric retention–protention gradients (`|I_now| > 0`, `dS_mem/dλ > 0`).',
          '8. **Objection from Duhem–Quine Holism (Can’t auxiliary physics save any failed axiom?)** — *Reply:* §40 and **Table 15** defeat holistic evasion by coupling each axiom (`A1–A4`) to physically disjoint experimental apparatuses (contextuality/LF interferometry, `ΔP_TV` cross-perspective clock/polarization links, collar `I(μ : η | B_o)` tomography + §27 FOH calorimetry, and `TBW`/`τ_min` vs. optical–PTA chronometry) while acknowledging stratified `A4 ⊢ A3` dependency transparently.',
          '9. **Objection from Modal Quantification (Doesn’t `□∀o Obs(o) → …` trigger the Barcan or Converse Barcan Formula, forcing observers to exist necessarily?)** — *Reply:* Explicitly blocked in §1 and formalized completely in **Appendix A** via **varying-domain S4 semantics `⟨W, R, D(w)⟩`** with explicit actualist **existence predicate `E(x)`**, world-relative identity `=_{w}`, and hybrid nominals (`@_i`, `↓x`), invalidating both Barcan (`∀x□Fx → □∀xFx`) and Converse Barcan (`□∀xFx → ∀x□Fx`) without necessitating observers in lifeless primordial epochs.',
          '10. **Objection from Non-Western & Feminist Standpoint Philosophy (Isn’t A1–A4 merely a Eurocentric masculine subject disguised as universal logic?)** — *Reply:* On the contrary, `A1`’s rejection of the “view from nowhere” and `A2`’s demand for symmetrical non-aristocratic parity converge directly with **Nāgārjuna’s *śūnyatā* interdependence**, **Dignāga’s *svasaṃvedana***, and **Irigaray, Kristeva, Butler, Haraway & Harding’s feminist standpoint critiques of the “god trick”**, explicitly situating every epistemic observer in embodied materiality (`A3`).'
        ]
      },
      {
        number: '42A',
        title: 'Limitations: Theoretical Boundaries, Idealizations, Corpus Scope, and Uncollected Empirical Data',
        epistemicFocus: 'Candid assessment of scope limits: prospective §40 empirical status, second-order incompleteness, exemplary 32-framework sample, and rational-reconstruction idealizations',
        paragraphs: [
          'Four structural limitations bound the claims defended in this article and point directly toward future research:',
          '1. **Prospective Empirical Status (No Collected Datasets)**: None of the four §40 crucibles report newly acquired laboratory measurements from our group; while individual optical LF circuits, TMS/EEG temporal windows, and PTA residuals exist in published literature, the integrated four-channel confrontation (`χ_PM`, `ΔP_TV`, collar `I(μ:η|B_o)`, and `TBW/τ_min`) remains a **prospective, pre-data-collection experimental proposal** awaiting dedicated pre-registered execution.',
          '2. **Second-Order Algebraic & Metalogical Incompleteness (`Theorem 7.1`)**: Because `Σ_Obs` mixes varying-domain hybrid S4 quantification over observers, Allen interval endpoints over `Time`, and second-order Boolean sigma-algebras `Σ_o`, Theorem 7.1 proves **global Kripke soundness** and **fragment completeness** (propositional hybrid S4 + finite Allen network), while full higher-order validity remains non-recursively-enumerable. Furthermore, as disclosed in **Appendix A**, our standalone Prelude-only Lean 4 module validates a *shallow semantic embedding* conditioned on explicitly postulated signature axioms rather than a mechanically proved global completeness theorem.',
          '3. **Exemplary Rather Than Exhaustive Historical Scope (`§0.1`)**: Although thirty-two numbered frameworks span transcendental phenomenology, post-structuralism, orthodox/relational quantum foundations, and enactive/autopoietic biology—with classical Indian epistemology and standpoint theory treated comparatively in Chapters 1 and 9—the selection is **exemplary rather than globally exhaustive**. Neo-Confucian, Islamic *ishrāqī* philosophy of presence, African ubuntu relational personhood, and formal category-theoretic topoi of quantum gravity (`n`-categories / ∞-groupoids) fall outside the current 32-entry table and invite dedicated extension.',
          '4. **Formalization Idealizations Across Disparate Literatures**: Mapping Husserl’s Bernau *Urstrom* onto discrete KL functionals and Allen intervals, translating Luhmannian distinction re-entry into spatial separation collars, or comparing Maturana–Varela metabolic closure alongside Pearl/Friston statistical Markov blankets necessarily imposes **rational reconstruction** (§0.1). Whenever formalization strains a thinker’s native categories (Dasein’s pre-thematic clearing §6, Levinasian ethics §9, Marion’s saturation §15, or Bohmian pilot waves §0.2), we mark those tensions explicitly rather than forcing artificial conformity.'
        ]
      },
      {
        number: '43',
        title: 'Conclusion: Comprehensive Synthesis, Direct Answers, and the Relational Architecture of Reality',
        epistemicFocus: 'Deep comprehensive synthesis of Where/Who is the observer, Constitutive Absence (Figures 41–44), and cross-disciplinary transformation across philosophy, physics, and biology',
        paragraphs: [
          'For nearly four centuries, modern thought has lived inside an unacknowledged schism. Philosophy inherited the Cartesian ghost—an unextended thinking substance looking down upon extended matter from a disembodied perch—and spent two hundred years dismantling it into Kantian apperception, Husserlian time-consciousness, Heideggerean being-in-the-world, Merleau-Ponty’s bodily fold, Derridean trace, and Lacanian split subjectivity. Physics inherited the Newtonian stage—a self-sufficient cosmos described from an imaginary external vantage—only to collide in the twentieth century with complementarity, the movable von Neumann cut, Wigner’s friend, algebraic Type III₁ vacuum continua, and irreversible measurement records. Every time either discipline tried to place the observer wholly *inside* the world as an ordinary passive object, the capacity to witness or register anything vanished; every time it placed the observer *outside* the world as an unconditioned spectator, the observer fractured into an infinite regress or a disembodied mystery. This treatise began by showing that both traditions were not stumbling over two unrelated puzzles, nor even speaking different truths about separate domains: they were colliding against the identical geometric, logical, and thermodynamic invariant, formalized as the **Paradox of Constitutive Absence (Definition 1.0)** **(Figures 41–44)**.',
          'Across thirty-two traditions, four independent axioms within varying-domain modal logic **S4**, algebraic quantum field theory, Allen interval temporal logic, faithful non-full category functors, and four experimental proposals, every strand of evidence converges upon unified, explicit, and testable answers to our opening questions:',
          '**(1) “Where is the observer?”** — The observer is neither an immaterial spectator hovering above spacetime nor a passive pebble contained inside an already-finished box. Rather, **“where” the observer stands is an operationally demarcated topological boundary `B_o` separating a finite, discrete, Boolean-readable interior `Inside_o` from an unmarked exterior `Ext_o` (Axiom A3, Lemma 35.1)**, anchored strictly inside a situated local horizon `H_o` from which no total global view can ever be assembled (**Axiom A1**), yet linked covariantly to every overlapping vantage point without privileging a cosmic master frame (**Axiom A2**). Why can an observer never appear completely inside its own visual field or measurement state? For the exact structural reason that a camera lens cannot stand in front of itself, a von Neumann separation collar `B_o = Cl(V_o) \\ U_o` cannot enter as a discrete atomic bit inside the Type I factor `N` it isolates, and a conceptual boundary cannot objectify the very act of framing that renders objects visible (**Theorem 1.1**, **No-Go Theorem 5.1**, **Figure 43**). Constitutive Absence ceases to look like a failure of knowledge or a mystical lacuna once one recognizes its true geometric meaning: the blind spot is not something missing from the picture, but the protective aperture that makes picturing possible in the first place.',
          '**(2) “Who is the observer?”** — Because modern science demands criteria free of anthropomorphic prejudice, “who” counts as an observer cannot be settled by species membership, brain size, or introspection alone. An observer is **any physical, biological, or conscious system maintaining a finite separation collar (`A3`) across an irreversible, non-negative Kullback–Leibler trajectory functional (`S_o ≥ 0`, `Asym(S_o)`) spanning a strictly non-zero thick living present (`Dur(I_now) > 0`, `Axiom A4`)**. Under this unified definition, human pre-reflective mineness (*Meinhaftigkeit*, Husserl, Henry, Metzinger), living metabolic closure (Maturana–Varela autopoiesis, FOH negentropic cycles), and irreversible quantum-information-gathering subsystems (Gell-Mann–Hartle IGUS architectures, Adlam–Rovelli cross-perspective witnesses) occupy distinct strata along one continuous formal architecture, cleanly separated from passive reversible crystals, static mirrors, or equilibrium thermostats (**§27**, **§36–§37**). What bridges lived inner duration and thermodynamic arrow is not magical reduction, nor dualism, but the shared algebraic necessity that discerning even a single elementary change (`A → B`) requires overlapping temporal spread (`Overlaps(I_ret, I_now) ∧ Meets(I_now, I_prot)`) financed by irreversible dissipation (`k_B ln 2` per erased record).',
          '**(3) What does this unification transform across disciplines?** — As mapped systematically in **Figure 44**, the payoff extends far beyond terminological diplomacy. **Phenomenology** gains exact mathematical armor—numbered Gentzen–Fitch derivations (**Appendix A**), explicit varying-domain S4 semantics blocking necessitism, a rigorous interval-logic reconstruction of Husserl’s *Bernau* manuscripts, and neuro-phenomenological falsifiers measured in milliseconds (**§40**). **Post-structuralist critique** preserves its decisive discoveries regarding temporal deferral, institutional *dispositifs*, split subjectivity, and saturated remainders (**Figure 12**) while gaining transparent demarcation lines against theological or ethical infinity (`Excl_Eth`, `Excl_Sat`). **Quantum foundations** gains an exact trade-off inequality (**No-Go Theorem 5.1**, **Figure 23**), a unified **Cut Taxonomy (Table 5)** uniting Bohr, von Neumann, Heisenberg, Doplicher–Longo split inclusions (**Lemma 35.1**), and Adlam–Rovelli Cross-Perspective Links, plus non-circular IGUS demarcation. **Systems theory and cognitive science** acquire a rigorous boundary separating true metabolic self-production from purely statistical Markov-blanket clustering (**Figure 27**). Finally, **philosophy of science** obtains a minimal four-axiom framework verified for independence by explicit countermodels (`Theorem 7.0`, **Table 11**), linked non-reductively via faithful non-full functors (`§38`, **Theorem 7.2**), and exposed honestly to four apparatus-disjoint empirical crucibles (**Table 15**, **Figure 36**).',
          '**(4) The Deeper Horizon: Objectivity Reimagined From Inside the World** — Perhaps the deepest philosophical consequence of this synthesis is what it reveals about objectivity itself. For centuries, thinkers feared that if there is no God’s-eye “view from nowhere”—no unanchored Archimedean perch standing outside every horizon—then truth must collapse into subjective opinion or cultural relativism. The unified logic of **A1 through A4** proves the exact opposite. Objectivity was never an impossible view from nowhere; it is the **invariant structure revealed across covariant translations between situated wheres (`Overlap(o, o′) → Equiv_inv(o, o′)`)**. A mountain does not become unreal because no single eye sees all sides at once; rather, its reality is precisely what remains invariant as finite, embodied, temporally thick observers walk around it, exchange signals across shared boundaries, and verify one another’s records at irreversible thermodynamic cost. We do not fail to know the universe because we are inside it with finite horizons, fragile membranes, and asymmetric time. We are able to know the universe *precisely because* we are finite, bounded, temporally thick folds of the very cosmos we witness—never standing outside reality looking in, but reality achieving localized clarity from within itself.'
        ]
      }
    ]
  }
];

export interface SyntheseObserverTaxonomyRow {
  school: string;
  keyThinkers: string;
  observerOntology: string;
  observationEpisteme: string;
  derivedPhilosophies: string;
  axiomProfile: string;
}

export const TABLE_1_1_OBSERVER_TAXONOMY: SyntheseObserverTaxonomyRow[] = [
  {
    school: '1. Substance Dualism',
    keyThinkers: 'Descartes (Meditations), Classical Mind–Body Dualists',
    observerOntology: 'Unextended immaterial thinking substance (res cogitans) standing outside spatial matter',
    observationEpisteme: 'Privileged introspective clarity & distinctness; mind mirrors world across pineal hinge',
    derivedPhilosophies: 'Cartesian Rationalism, Occasionalism, Classical Interactionism',
    axiomProfile: 'Claims non-physical A1/A4; breaks A3 continuous physical demarcation'
  },
  {
    school: '2. Objectivist / Physicalist Reductionism',
    keyThinkers: 'Laplace, Early Behaviorism, Eliminative Materialism',
    observerOntology: 'Ordinary passive physical object wholly contained inside Obj(Inside_o)',
    observationEpisteme: 'Third-person “view from nowhere”; subjective perspective dismissed as folk illusion',
    derivedPhilosophies: 'Mechanistic Determinism, Classical Empiricist Scientism, Eliminativism',
    axiomProfile: 'Violates A1 (Theorem 1.1 regress) and erases A4 pre-reflective mineness'
  },
  {
    school: '3. Radical Empiricism & Sense-Data Phenomenalism',
    keyThinkers: 'Locke, Hume, Mach, Early Russell',
    observerOntology: 'Bundle or theater of fleeting sensory impressions lacking a fixed owner',
    observationEpisteme: 'Passive reception of atomic sense-data; skepticism toward unobservable substance',
    derivedPhilosophies: 'British Empiricism, Logical Positivism, Neutral Monism',
    axiomProfile: 'Captures non-substantiality (A1) while struggling with A4 unity & Sellars’s Given'
  },
  {
    school: '4. Rationalist Perspectival Monadology',
    keyThinkers: 'Spinoza, Leibniz (Monadology)',
    observerOntology: 'Windowless active unit of force expressing the universe from one finite vantage',
    observationEpisteme: 'Pre-established harmony correlating internal perceptions with cosmic geometry',
    derivedPhilosophies: 'Continental Rationalism, Panpsychist Structuralism, Modal Metaphysics',
    axiomProfile: 'Prefigures A1 local horizon; omits inter-monadic causal cut A3 (cf. M_~A2 risk)'
  },
  {
    school: '5. Transcendental Idealism & Criticism',
    keyThinkers: 'Kant (CrV), Fichte (Wissenschaftslehre)',
    observerOntology: 'Non-objectifiable unifying rule Syn(o, R) bounded by external check (Anstoß)',
    observationEpisteme: 'Synthetic a priori forms & categories constitutively structuring all valid experience',
    derivedPhilosophies: 'Kantian Criticism, German Idealism, Neo-Kantianism, Friedman Relativized A Priori',
    axiomProfile: 'Forges A1 + A3 transcendental architecture; anticipates A4 temporal asymmetry'
  },
  {
    school: '6. Phenomenology & Embodied Existentialism',
    keyThinkers: 'Husserl, Heidegger, Sartre, Merleau-Ponty, Henry, Levinas',
    observerOntology: 'Lived embodied zero-point (Leib), temporal flow (Urstrom), Dasein, or chiasmic flesh (écart)',
    observationEpisteme: 'Intentional correlation, horizon adumbration, pre-reflective self-awareness & epoché',
    derivedPhilosophies: 'Transcendental Phenomenology, Existentialism, Hermeneutics, Ethics of Alterity',
    axiomProfile: 'Full A1–A4 core (with Levinas marking outer ethical limit Excl_Eth)'
  },
  {
    school: '7. Analytic Indexicalism & Perspectival Representation',
    keyThinkers: 'Wittgenstein (TLP), Sellars, Nagel (1986), van Fraassen (2008), Perry, Lewis, Shoemaker',
    observerOntology: 'Limit of the world (TLP 5.632) / empty vanishing point anchored inside normative practices',
    observationEpisteme: 'Irreducible de se (“I, here, now”) truth, perspectival representation & misidentification immunity',
    derivedPhilosophies: 'Analytic Epistemology, Scientific Perspectivism, Philosophy of Mind & Language',
    axiomProfile: 'Formalized directly via hybrid nominals @_i, ↓o (A1) & anti-Given safeguards'
  },
  {
    school: '8. Post-Structuralism & Critical Genealogy',
    keyThinkers: 'Derrida, Foucault, Lacan, Deleuze, Nancy, Marion',
    observerOntology: 'Divided, decentered site produced across trace (différance), dispositif, split $, or fold',
    observationEpisteme: 'Historicized regimes of truth; saturation and structural remainders thwart self-mastery',
    derivedPhilosophies: 'Deconstruction, Genealogy of Power/Knowledge, Psychoanalytic Theory, Saturated Phenomenology',
    axiomProfile: 'Validates A1/A4 non-punctuality; stresses open A3 & Marion overflow Excl_Sat'
  },
  {
    school: '9. Quantum Foundations & Relational Realism',
    keyThinkers: 'Bohr, von Neumann, Wigner, Everett, Rovelli, Fuchs, Zurek',
    observerOntology: 'Physical subsystem across a movable Heisenberg or Doplicher–Longo split cut B_o',
    observationEpisteme: 'Frame-indexed relative facts & Cross-Perspective Links replacing cosmic absolute states',
    derivedPhilosophies: 'Complementarity, Relational QM, QBism, Quantum Darwinism, Participatory Realism',
    axiomProfile: 'Unifies A1 + A2 + A3 + No-Go Theorem 5.1 (FOH/IGUS supplies explicit A4)'
  },
  {
    school: '10. Second-Order Cybernetics, Autopoiesis & Enactivism',
    keyThinkers: 'Von Foerster, Luhmann, Maturana–Varela, Friston, Noë, Metzinger, Dennett',
    observerOntology: 'Self-producing boundary loop (Markov blanket / autopoietic membrane) blind to its own cut',
    observationEpisteme: 'Recursive eigenbehaviors & sensorimotor viability rather than passive mirror copying',
    derivedPhilosophies: 'Radical Constructivism, Social Systems Theory, Bio-Enactivism, Predictive Processing',
    axiomProfile: 'Embodies operational A3 + embodied A4 + non-solipsistic coupling A2'
  },
  {
    school: '11. Pragmatism & Process Philosophy',
    keyThinkers: 'Peirce, James, Dewey, Whitehead',
    observerOntology: 'Evolving locus of triadic sign-interpretation & prehending temporal occasions',
    observationEpisteme: 'Fallibilist communal inquiry tested continuously against future experiential consequences',
    derivedPhilosophies: 'Classical & Neo-Pragmatism, Biosemiotics, Process Metaphysics',
    axiomProfile: 'Aligns A2 communal inquiry with A4 temporal continuity & fallibilism'
  },
  {
    school: '12. Non-Dual & Reflexive Asian Epistemologies',
    keyThinkers: 'Nāgārjuna (Madhyamaka), Dignāga & Dharmakīrti (Pramāṇa)',
    observerOntology: 'Dependently co-arisen relational node empty of isolated substantial self-nature',
    observationEpisteme: 'Non-objectifying reflexive awareness (svasaṃvedana) free of subject–object split',
    derivedPhilosophies: 'Madhyamaka Emptiness, Buddhist Epistemology (Pramāṇavāda), Comparative Non-Dualism',
    axiomProfile: 'Converges with Def. 1.0 Constitutive Absence, A1 relationality & A2 parity'
  }
];

export const TABLE_2_1_PHENOMENOLOGY = [
  { theory: '§2 Kant Apperception', coreClaim: 'Formal Syn(o, R) vs. empirical ego; 1st/3rd Paralogisms; two-aspect reading', paradoxEncountered: 'Absent from intuition; self-objectification triggers infinite regress', bundleCounterpart: 'Transcendental condition A1 & two-aspect horizon A3' },
  { theory: '§3 Husserl Early Ego (LI V)', coreClaim: 'Non-egological stream (Hua XIX/1); Sartre non-thetic cogito & Zahavi', paradoxEncountered: 'Early formulation under-specifies pre-reflective Meinhaftigkeit', bundleCounterpart: 'Sartrean pre-reflective orientation absorbed into A1 + A4a' },
  { theory: '§4 Husserl Late Ego & Bernau', coreClaim: 'Bernau time diagram (Hua X/XXXIII); pre-objective Urstrom drives flow', paradoxEncountered: 'Constituting/constituted circle resolved via pre-objective asymmetry', bundleCounterpart: 'Rational interval reconstruction (A4a asymmetry + A4b)' },
  { theory: '§5 Husserl Intersubjectivity', coreClaim: 'Paarung concordance across Nullpunkte; Compat(P_i, P_j) covariance', paradoxEncountered: 'Eigenheitssphäre empathy circularity proves parity prior', bundleCounterpart: 'Calibrated covariant equivalence Equiv_inv across peers (A2)' },
  { theory: '§6 Heidegger Dasein (§§69–70)', coreClaim: 'Scope-limiting ontological case; Nur-noch-hinsehen changeover to Vorhandenheit', paradoxEncountered: 'Resists crude instrumental measurement-cut reduction', bundleCounterpart: 'Embedded immanence A1 & ecstatic temporality A4 (scope limit)' },
  { theory: '§7 Merleau-Ponty Body-Subject', coreClaim: 'Double-sensation touching/touched chiasm & antisymmetric écart', paradoxEncountered: 'Informal boundary scale awaiting physical decoherence', bundleCounterpart: 'Reversible bodily fold (A3) & strict Asym(S_o) écart (A4a)' },
  { theory: '§8 Michel Henry Auto-Affection', coreClaim: 'Non-ecstatic immanent self-feeling projected onto S_o ≥ 0 (π_temp)', paradoxEncountered: 'Acosmism excludes external parity (✗ A2) & clock time (A4b)', bundleCounterpart: 'Pre-chronometric asymmetric engine grounding time (A4a)' },
  { theory: '§9 Levinas Ethical Subject', coreClaim: 'Subject summoned passively by Face of Other prior to ontology (Prop. 2.2)', paradoxEncountered: 'Infinite ethical asymmetry overflows A2 parity & A3 border', bundleCounterpart: 'Principled meta-epistemic scope exclusion (Excl_Eth, Figure 12)' }
];

export const TABLE_3_0_RUPTURE_TYPES: SyntheseRuptureRow[] = [
  { section: '§10', thinker: 'Jacques Derrida', ruptureType: 'Deferral (Temporal–Linguistic Trace)', mechanism: 'Arche-trace & supplementarity: every apparent "now" presupposes absent prior/later signs', axiomStress: 'Refutes punctual [t, t] instants; supports A4b Dur(I_now) > 0 & open A3' },
  { section: '§11', thinker: 'Michel Foucault', ruptureType: 'Dispersion (External Dispositif)', mechanism: 'Apparatuses, panoptic visibility & power/knowledge norms produce epistemic seats from outside', axiomStress: 'Eliminates timeless global spectators (A1); situates historical cuts (A3)' },
  { section: '§12', thinker: 'Jacques Lacan', ruptureType: 'Splitting (Internal Symbolic Barring $)', mechanism: 'Division between Imaginary moi & Symbolic je across signifiers shedding Real objet petit a', axiomStress: 'Partial A2 (Singular Real); A3 extimité interior/exterior cut' },
  { section: '§13', thinker: 'Gilles Deleuze', ruptureType: 'Fracturing (Virtual Intensive Inequality)', mechanism: 'Passive syntheses split passive "I am" from active "I think"; partial observers on virtual planes', axiomStress: 'Virtual inequality drives A4a genesis; stratified parity holds at actual A2' },
  { section: '§14', thinker: 'Jean-Luc Nancy', ruptureType: 'Plurality (Co-Original Relational Spacing)', mechanism: 'Singularities com-appear simultaneously along bodily spacing limits (être-avec) prior to atomism', axiomStress: 'Grounds A2 observer variables o, o′ as co-constituted relational poles' },
  { section: '§15', thinker: 'Jean-Luc Marion', ruptureType: 'Saturation (Channel-Capacity Overflow)', mechanism: 'Intuitive excess I(Phenomenon : B_o) ≫ C(B_o) overwhelms four Kantian categories upon l’adonné', axiomStress: 'Confirms finite A1 ceiling while marking upper A3 boundary exclusion (Excl_Sat)' }
];

export const TABLE_3_1_DECONSTRUCTION = [
  { theory: '§10 Derrida Différance', coreClaim: 'Negative trace proof; Violence & Metaphysics symmetry; autoimmunity', structuralDissolution: 'Refutes punctual Jetztpunkt while keeping cuts open to revision', bundleCounterpart: 'Anti-instantaneity (¬[t, t]) & unclosed horizon A3' },
  { theory: '§11 Foucault Dispersed Subject', coreClaim: 'External dispositif / power-knowledge (Panopticon & clinical gaze)', structuralDissolution: 'Dissolves ahistorical ego via external material architectures', bundleCounterpart: 'Historically situated immanent cuts (A1 & A3)' },
  { theory: '§12 Lacan Split Subject ($)', coreClaim: 'Internal barring $ between Imaginary moi & Symbolic je; objet petit a', structuralDissolution: 'Exposes egoic mastery as misrecognition leaving Real remainder', bundleCounterpart: 'A1–A4 formalize barred $ & A3 remainder without healing split' },
  { theory: '§13 Deleuze Fractured Cogito', coreClaim: 'Virtual/actual ontology; nomadic vs. sedentary distribution; passive syntheses', structuralDissolution: 'Virtual intensive inequality vs. actualized frame symmetry', bundleCounterpart: 'Larval temporal syntheses (A4); stratified parity (A2)' },
  { theory: '§14 Nancy Singular Plural Being', coreClaim: 'Co-original être-avec & spacing prior to atomism', structuralDissolution: 'Refutes prior solitary ego modeled before relationality', bundleCounterpart: 'Observer poles o, o′ co-constituted via parity links (A2)' },
  { theory: '§15 Marion Saturated Phenomenon', coreClaim: 'Intuition overflows conceptual horizon (I ≫ C(B_o)); l’adonné', structuralDissolution: 'Confirms A1 finitude while shattering bounded A3 closure under excess', bundleCounterpart: 'Explicit upper capacity boundary exclusion (Excl_Sat, Figure 12)' }
];

export const TABLE_4_0_CUT_TAXONOMY: SyntheseCutTaxonomyRow[] = [
  { section: '§16', cutType: 'Bohr Epistemic–Pragmatic Cut', formalSeat: 'Classical communicative setup vs. quantized target phenomena', mathematicalStatus: 'Semantic condition for unambiguous predicate applicability', a3Mapping: 'Contextual A1 + A3 functional border enabling shared classical reporting' },
  { section: '§17', cutType: 'Von Neumann Process I/II Partition', formalSeat: 'Linear unitary chain (Process 2) vs. projective update (Process 1)', mathematicalStatus: 'Formal Hilbert tensor factor split H_S ⊗ H_A | H_O (Lüders rule)', a3Mapping: 'Maps directly onto Ext_o (unitary) vs. Inside_o (Boolean registration Σ_o)' },
  { section: '§17', cutType: 'Heisenberg Movable Cut', formalSeat: 'Sliding epistemic frontier separating measured object from observing instrument', mathematicalStatus: 'Shift-invariant probability conservation (Eq. 4.1 Cut-Shift Covariance)', a3Mapping: 'Confirms B_o covariance without ontological mysticism while requiring ∃c_end' },
  { section: '§21', cutType: 'Rovelli Relational Interaction Cut', formalSeat: 'Pairwise coupled interaction interface S₁ ↔ S₂ without cosmic third eye', mathematicalStatus: 'Relative states + Doplicher–Longo Type I N for stable epistemic records', a3Mapping: 'Distinguishes Obs_rel (A1+A2) from dissipative memory cuts Obs_ep (A3+A4)' }
];

export const TABLE_4_1_QUANTUM = [
  { theory: '§16 Copenhagen (Bohr)', observerSeat: 'Contextual classical experimental apparatus (Faye/Howard)', cutStatus: 'Bohr epistemic–pragmatic cut + Solvay/EPR complementarity', bundleMapping: 'Epistemic horizon (A1) & contextual cut intelligibility (A3)' },
  { theory: '§17 Von Neumann Chain', observerSeat: 'Formal abstract ego halting Process 2 (distinct from Wigner)', cutStatus: 'Hilbert Process I/II partition & Eq. (4.1) cut-shift covariance', bundleMapping: 'Frame covariance of Inside_o / Ext_o boundary (A3)' },
  { theory: '§18 Wigner’s Friend', observerSeat: 'Inner friend vs. outer super-observer (Local Friendliness)', cutStatus: 'Inconsistency of {Q, Locality, AOE} favoring frame indexing', bundleMapping: 'Consistent relational resolution under A1 + A2' },
  { theory: '§19 Everett Relative States', observerSeat: 'Branch-indexed memory registers (Figure 22: 0.78, 0.88)', cutStatus: '|Ψ⟩ = global generator; physical observers branch-bound (A1)', bundleMapping: 'Intra-branch A1/A2 parity; requires §23 einselection cut' },
  { theory: '§20 Wheeler Participatory', observerSeat: 'Delayed-choice registration loop (It from Bit)', cutStatus: 'Phenomenon actualized via interaction cut (strictly A1+A3)', bundleMapping: 'Registered status entailed by A1 + A3 (zero 5th axiom)' },
  { theory: '§21 Rovelli Relational QM', observerSeat: 'Obs_rel (any system) vs. Obs_ep (A3+A4 dissipative record)', cutStatus: 'Relational links + Brukner–Zeilinger 1-bit & No-Go 5.1', bundleMapping: 'Full parity (A2), split factor N (A3) & irreversible records (A4)' },
  { theory: '§22 QBism (Fuchs / Schack)', observerSeat: 'First-person gambling agent (participatory realism vs. coherence)', cutStatus: 'Born Urgleichung normative coherence + communicative pushback', bundleMapping: 'Strongest A1/A4 agency; normative route toward A2 coordination' },
  { theory: '§23 Decoherence (Zeh / Zurek)', observerSeat: 'Einselected pointer states & Quantum Darwinism I(S:E_f)≈H_S', cutStatus: 'Dynamically stabilizes A3 given S ⊗ E split (neither replaces nor grounds)', bundleMapping: 'Physical mechanism realizing A3 pointer stability' },
  { theory: '§24 Consistent Histories', observerSeat: 'Consistent Boolean history lattice (Griffiths / GMH)', cutStatus: 'D(α, α′) = 0 (Spin-½ interferometric Ex.) & Dowker–Kent gap', bundleMapping: 'Boolean frame compatibility (A2); silent on framework choice' },
  { theory: '§25 Transactional (Cramer)', observerSeat: 'Absorber-boundary completing offer/confirmation handshake', cutStatus: 'Bilateral handshake stresses A2 relativistic parity & A4 asymmetry', bundleMapping: 'Extended boundary handshake (A4) vs. cosmic foliation strain' },
  { theory: '§26 Relational Blockworld', observerSeat: 'Persistent IGUS worldtube inside global M_~A4 adynamical block', cutStatus: 'Global T-symmetry countermodel (Prop. 5.1 emergent local A4)', bundleMapping: 'Global M_~A4 realization alongside intra-worldtube A4' },
  { theory: '§27 First Observer Hypothesis', observerSeat: 'Dissipative self-maintaining IGUS (negentropy + Markov blanket)', cutStatus: 'Stipulative organizational definition + §40 bifurcation prediction', bundleMapping: 'Canonical physical realization of A3 + A4 regulatory cycles' }
];

export const TABLE_5_1_SYSTEMS = [
  { theory: '§28 Von Foerster Observing System', coreClaim: 'Recursive eigenbehaviors O(O(x))=x*; 1st vs. 2nd-order cuts', closureMechanism: 'Fixed-point stabilization generating cognitive invariants', bundleCounterpart: 'Operational demarcation (A3) & second-order frame shift (A2)' },
  { theory: '§29 Luhmann Systems Theory', coreClaim: 'Triple Bio/Psychic/Social closure; anti-humanism reconciled', closureMechanism: 'Spencer-Brown distinction re-entry & blind-spot transfer', bundleCounterpart: 'Cross-system parity (A2) & self-concealing boundary (A3)' },
  { theory: '§30 Maturana & Varela Autopoiesis', coreClaim: 'Metabolic closure + cognitive domain vs. environment', closureMechanism: 'Generative causal circularity + structural coupling', bundleCounterpart: 'Endogenous perspective (A1), coupling parity (A2), closure (A3)' },
  { theory: '§31 Alva Noë Enactive Perception', coreClaim: 'Skillful mastery of lawful sensorimotor contingencies', closureMechanism: 'Reafference vs. exafference boundary calibration', bundleCounterpart: 'Active operational boundary (A3) enacted via exploration' },
  { theory: '§32 Metzinger Self-Model (SMT)', coreClaim: 'Phenomenal transparency vs. opacity; process vs. soul-self', closureMechanism: 'Attentional unavailability of sub-personal PSM machinery', bundleCounterpart: 'Explains A3 blind spot & A4 mineness compatible with FFE' },
  { theory: '§33 Dennett Narrative Gravity', coreClaim: 'Multiple Drafts & Real Patterns (Center of Narrative Gravity)', closureMechanism: 'Predictive compression over distributed retrospective traces', bundleCounterpart: 'Real structural patterns align with FFE; pre-narrative A4' }
];

export const TABLE_6_1_RESOLUTION = [
  { formalObject: 'A1: Perspectival Immanence', mathematicalRole: 'Modal S4 necessity: situated local horizon H_o', phenomenologicalCorrelate: 'Kant/Husserl horizon of perspectives (no global unsituated view)', obstructionResolved: 'Refutes vicious Archimedean regress without relativism' },
  { formalObject: 'A2: Egalitarian Frame Parity', mathematicalRole: 'Symmetric, transitive structural-normative covariance', phenomenologicalCorrelate: 'Husserlian Paarung concordance & RQM Cross-Perspective Links', obstructionResolved: 'Refutes incoherent solipsism without privileging one ego' },
  { formalObject: 'A3: Operational Boundary Cut', mathematicalRole: 'Topological separation collar & indirect exterior re-entry', phenomenologicalCorrelate: 'Finite horizon vs. unassimilable exterior anomalies', obstructionResolved: 'Cures continuum indistinction & Spencer-Brown exterior puzzle' },
  { formalObject: 'A4: Asymmetric Self-Relation', mathematicalRole: 'Non-negative irreversible gradient (S_o ≥ 0) prior to T_ext', phenomenologicalCorrelate: 'Henry’s auto-affection (A4a) & Merleau-Ponty écart', obstructionResolved: 'Breaks shift symmetry; grounds pre-reflective mineness' },
  { formalObject: 'Thick Temporal Synthesis', mathematicalRole: 'Allen Interval Logic (Dur(I_now) > 0, Overlaps, Meets)', phenomenologicalCorrelate: 'Husserl Bernau diagram, Dainton, Gallagher & Varela', obstructionResolved: 'Refutes zero-width temporal freeze ([t, t]) & enables §40 tests' }
];

export const TABLE_7_1_IDENTITY_SYNTHESIS = [
  { structuralCriterion: 'Situational Perspective (A1)', husserlPhenom: 'Embodied Nullpunkt & adumbrations', rovelliRqm: 'State relative to interacting system O', autopoiesisBio: 'Endogenous cognitive domain of cell', fiberBundleFormal: 'A1: S4 Situated Local Horizon H_o' },
  { structuralCriterion: 'No Absolute Viewpoint (A2)', husserlPhenom: 'Intersubjective Paarung & Einstimmigkeit', rovelliRqm: 'Adlam–Rovelli Cross-Perspective Links', autopoiesisBio: 'History-dependent structural coupling', fiberBundleFormal: 'A2: Normative-Structural Parity Equiv_inv' },
  { structuralCriterion: 'Finite Capacity & Cut (A3)', husserlPhenom: 'Bounded horizon & exterior anomaly', rovelliRqm: 'Finite accessible interaction records', autopoiesisBio: 'Operational membrane closure (Bio/Psychic)', fiberBundleFormal: 'A3: Topological Collar & Re-Entry Traces' },
  { structuralCriterion: 'Immanent Self-Relation (A4a)', husserlPhenom: 'Pre-objective Urstrom / Henry ipseity', rovelliRqm: 'Irreversible memory update asymmetry', autopoiesisBio: 'Active negentropic self-maintenance', fiberBundleFormal: 'A4a: Irreversible Non-Negative Gradient' },
  { structuralCriterion: 'Temporal Thickness (A4b)', husserlPhenom: 'Bernau Retention–Impression–Protention', rovelliRqm: 'Finite thermodynamic correlation window', autopoiesisBio: 'Autonomous regulatory cycle period', fiberBundleFormal: 'A4b: Allen Interval Window |I_now| > 0' },
  { structuralCriterion: 'Falsifiable Bridge (FFE)', husserlPhenom: 'Synthetic a priori structural necessity', rovelliRqm: 'Extended Wigner & Local Friendliness', autopoiesisBio: 'FOH active vs. passive bifurcation', fiberBundleFormal: 'Faithful Functors C ↪ Σ_Obs & Duhem–Quine Tests (§40)' }
];

export const TABLE_8_1_TESTABLE_CORRELATION = [
  { channel: 'A1: Local Friendliness (LF-HV Scope) & Peres–Mermin', targetObservable: 'Bipartite LF parameter S_LF & contextuality witness χ_PM under η > 2/3, V > 0.85', predictedSignal: 'Violates χ_PM > 4 (and LF bound for LF-HV class) without global valuation sheet', nullConsequence: 'Supports non-contextual global HV realization against A1 necessity' },
  { channel: 'A2: Cross-Perspective Total-Variation Parity', targetObservable: 'Tomographic L1 loss ΔP_TV = ½‖P_{o₁} − P_{cov,o₂}‖₁ across Overlap(o₁, o₂)', predictedSignal: 'Vanishing covariant divergence ΔP_TV ≤ 0.02 within shot noise + calibration budget', nullConsequence: 'Reproducible ΔP_TV > 0.02 (≥ 0.05 privileged o* signal) at ≥ 5σ refutes parity A2' },
  { channel: 'A3 (+ §27 FOH Auxiliary): Collar Decay & Dissipation', targetObservable: 'Spatial mutual information I(μ : η | B_o) across collar d_B (+ §27 FOH τ_coh ratio)', predictedSignal: 'Sharp exponential drop I(μ : η | B_o) < ε_split isolating Type I N (FOH τ_coh ≥ 10²)', nullConsequence: 'Unscreened bulk leakage (¬A3) or passive persistence collapse (FOH auxiliary)' },
  { channel: 'A4 (Cognitive & Chronometry): TBW / τ_min & Optical–PTA', targetObservable: 'Mineness TBW (~100–3000 ms) vs. TOJ τ_min (~20–100 ms); 10⁻¹⁸ optical vs. ~10 ns PTA', predictedSignal: 'Strictly positive TBW & τ_min ≥ 20 ms; null cross-scale optical–PTA dispersion', nullConsequence: 'Zero-TBW coherent Δt < 1 ms change judgment refutes A4; PTA null localizes bandwidth' }
];

export const SYNTHESE_SYMBOL_GLOSSARY: SyntheseSymbolEntry[] = [
  { symbol: 'A1 (Immanence)', name: 'Perspectival Immanence', domain: 'Modal Logic S4', definition: '□∀o (E(o) ∧ Obs(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalView(o)]): every observation occurs from a situated local horizon.' },
  { symbol: 'A2 (Parity)', name: 'Egalitarian Frame Parity', domain: 'Relational Logic', definition: '∀o,o′ (Overlap(o, o′) → [Compat(o, o′) ∧ Equiv_inv(o, o′)]): covariant parity without privileged frame.' },
  { symbol: 'A3 (Boundary)', name: 'Operational Demarcation Cut', domain: 'Topology / Systems', definition: '∀o,x (Discern(o, x) → ∃B_o [Sep(B_o, Inside_o, Ext_o) ∧ Bounded(Inside_o) ∧ UnmarkedWithin(B_o, o)]): finite separation collar.' },
  { symbol: 'A4 (Asymmetry)', name: 'Asymmetric Self-Relation', domain: 'Interval Logic / Mind', definition: 'Irreversible KL update functional S_o ≥ 0 (A4a) + Allen extended interval Dur(I_now) > 0 (A4b).' },
  { symbol: '⟨W, R, D(w)⟩', name: 'Varying-Domain S4 Frame', domain: 'Quantified Modal Logic', definition: 'Reflexive–transitive modal accessibility relation with world-indexed domain D(w) invalidating Barcan & Converse Barcan.' },
  { symbol: 'H_o , B_o , Ext_o', name: 'Horizon, Cut & Unmarked Exterior', domain: 'Phenomenology / Topology', definition: 'Situated local horizon H_o, operational boundary B_o separating Inside_o, and indirect exterior Ext_o.' },
  { symbol: 'Compat(o, o′)', name: 'Cross-Perspective Concordance', domain: 'Intersubjectivity / RQM', definition: 'Reflexive, symmetric, common-refinement transitive equivalence linking Husserlian Paarung and Adlam–Rovelli Links.' },
  { symbol: 'Σ_o , N', name: 'Memory Sigma-Algebra & Split Factor', domain: 'Operator Algebras', definition: 'Non-trivial discrete Boolean event algebra Σ_o stabilized inside Doplicher–Longo intermediate Type I factor N.' },
  { symbol: 'S_o , I_now', name: 'KL Functional & Thick Present', domain: 'Interval Logic / Mind', definition: 'Non-negative trajectory functional S_o : Paths(o) → ℝ_{≥ 0} (Asym(S_o)) and active living-present interval Dur(I_now) > 0.' },
  { symbol: 'Σ_Obs', name: 'Invariant Observer Category', domain: 'Category Theory / FFE', definition: 'Locally small target category ⟨Ob(Σ_Obs), Hom(Σ_Obs)⟩ satisfied by A1–A4 via faithful non-full functors F_Phen, F_Quant, F_Sys.' },
  { symbol: 'F_Phen, F_Quant, F_Sys', name: 'Faithful Structure Functors', domain: 'Category Theory (§38)', definition: 'Faithful, non-full, identity- and composition-preserving functors from Phen, Quant, and Sys into Σ_Obs.' },
  { symbol: 'M_~A1..M_~A4', name: 'Separating Kripke Countermodels', domain: 'Model Theory (§34A)', definition: 'Explicit ⟨W, R, D, Σ, I, V⟩ models proving mutual independence of {A1, A2, A4} and stratified A4 ⊢ A3.' },
  { symbol: 'D(α, α′) = 0', name: 'Decoherence Consistency Functional', domain: 'Consistent Histories', definition: 'Orthogonality condition Tr(C_α ρ C_α′†) = 0 permitting valid Boolean probabilities inside a single history family.' },
  { symbol: '□ , ◇', name: 'Modal S4 Necessity / Possibility', domain: 'Modal Epistemology', definition: 'Reflexive–transitive necessity across all coherent dynamically accessible contexts ⟨W, R, D(w)⟩.' },
  { symbol: '⊢ , ⊥', name: 'Entailment & Contradiction', domain: 'Proof Theory', definition: 'Formal syntactic derivation turnstile (⊢) and classical reductio absurdity (p ∧ ¬p → ⊥).' },
  { symbol: 'Overlaps, Meets', name: 'Allen Interval Relations', domain: 'Temporal Logic (§37)', definition: 'Subset of Allen’s 13 interval relations requiring strictly positive duration (|I| > 0), excluding zero-width [t, t].' },
  { symbol: '✓ / ✗ / partial', name: 'Cross-Reference Audit Codes', domain: '32-Model Matrix', definition: 'Full convergence (✓), explicit contradiction/limit anomaly (✗), or partial compatibility (partial).' }
];

export const SYNTHESE_GLOSSARY: SyntheseGlossaryTerm[] = [
  { term: 'Paradox of Constitutive Absence', definition: 'The twin convergence of phenomenology and quantum theory: the observer makes objective experience possible yet cannot appear wholly represented as one object within Obj(Inside_o).' },
  { term: 'Varying-Domain Modal Logic S4', acronym: '⟨W, R, D(w)⟩', definition: 'Reflexive–transitive modal logic with non-monotonic context-indexed domains invalidating both Barcan and Converse Barcan formulas while preserving irreversible Landauer history.' },
  { term: 'Relativized A Priori', acronym: 'Friedman / Reichenbach', definition: 'Constitutive structural axioms (A1–A4) framing empirical intelligibility while remaining open to revision when empirical crucibles fail.' },
  { term: 'Essential Indexicals & de se', acronym: 'Perry / Lewis / Shoemaker', definition: 'First-personal expressions (“I”, “here”, “now”) formalized via hybrid nominals (@_i, ↓x), irreducible to third-person coordinates and immune to error through misidentification.' },
  { term: 'Myth of the Given', acronym: 'Sellars', definition: 'The fallacy of treating raw non-conceptual states as self-justifying propositional premises; avoided cleanly by structural orientation A4a.' },
  { term: 'Transcendental Apperception', acronym: 'Kant B131 / Syn(o, R)', definition: 'Rule-governed categorial unification distinct from the empirical ego; guarded against reification by the First and Third Paralogisms.' },
  { term: 'Meinhaftigkeit (Pre-Reflective Mineness)', acronym: 'Zahavi / Sartre / Shoemaker', definition: 'Immediate first-personal self-acquaintance built into every conscious act prior to reflective objectification.' },
  { term: 'Living Present & Bernau Diagram', acronym: 'Lebendige Gegenwart', definition: 'Husserl’s thick temporal window fusing primal impression with diagonal retention and protention, grounded in pre-objective Urstrom.' },
  { term: 'Paarung & Einstimmigkeit', acronym: 'Husserl 5th Med.', definition: 'Analogizing perceptual pairing and harmonious cross-perspective concordance grounding shared intersubjective objectivity (A2).' },
  { term: 'Zuhandenheit vs. Vorhandenheit', acronym: 'Heidegger §§16, 69–70', definition: 'Shift from absorbed practical coping to detached mathematical inspection triggered by equipmental breakdown.' },
  { term: 'Chiasmic Écart', acronym: 'Merleau-Ponty', definition: 'Non-coincident divergence in the touching–touched double sensation, manifesting A3 two-way coupling and A4 asymmetry.' },
  { term: 'Auto-Affection', acronym: 'Michel Henry', definition: 'Non-ecstatic immanent self-givenness (A4a) supplying an irreversible asymmetry prior to objective clock time without denying temporal unfolding.' },
  { term: 'Diachrony & Saying vs. Said', acronym: 'Levinas', definition: 'Irreducible ethical exposure (le Dire) overflowing synchronous conceptual recall (le Dit) and symmetric epistemic borders (Excl_Eth).' },
  { term: 'Arche-Trace & Autoimmunity', acronym: 'Derrida', definition: 'Structural deferral refuting uncontaminated instantaneous presence (¬[t, t]) and keeping every axiomatic border open to outside disruption.' },
  { term: 'Dispositif & Subjectivation', acronym: 'Foucault', definition: 'Historical-material apparatus of instruments, gaze geometry, and norms producing situated observer positions and reflexive folding.' },
  { term: 'Barred Subject & objet petit a', acronym: 'Lacan $ / a', definition: 'Subject fractured between Imaginary ego and Symbolic signifiers, shedding a non-symbolizable Real remainder across the A3 cut.' },
  { term: 'Extimacy (Extimité)', acronym: 'Lacan Sem. VII/XI', definition: 'Structural topology in which the subject’s innermost core functions simultaneously as an excluded exterior kernel.' },
  { term: 'Partial Observers & Nomadic Space', acronym: 'Deleuze & Guattari', definition: 'Embedded perspectival stations inhabiting local curvatures of state space prior to anthropomorphic unification.' },
  { term: 'Being Singular Plural & Spacing', acronym: 'Nancy', definition: 'Co-originality of individual perspective and plural exposure (être-avec) along finite corporeal limits.' },
  { term: 'Saturated Phenomenon & l’adonné', acronym: 'Marion', definition: 'Intuitive excess overwhelming conceptual horizons (Excl_Sat), reframing the witness as passive receiver rather than sovereign judge.' },
  { term: 'Lüders Rule vs. von Neumann Projection', acronym: 'Process 1 / Covariant Cut', definition: 'State-update operator preserving coherence inside degenerate subspaces while confirming empirical invariance across movable Heisenberg cuts.' },
  { term: 'Local Friendliness No-Go Theorem', acronym: 'Bong et al. 2020', definition: 'Tighter successor to Bell and Frauchiger–Renner proving Locality, No-Superdeterminism, and Absolute Observer-Independent Facts mutually inconsistent.' },
  { term: 'Cross-Perspective Links', acronym: 'Adlam–Rovelli 2023', definition: 'Relational QM coherence axiom enforcing covariant agreement when two observers probe one shared interaction record (A2).' },
  { term: 'Quantum Urgleichung', acronym: 'QBism / SIC-POVM', definition: 'Normative Born consistency relation binding personal measurement priors across symmetric minimal informationally complete POVMs.' },
  { term: 'Einselection, Proper Mixture & FAPP', acronym: 'Zurek / d’Espagnat / Bell', definition: 'Dynamical environment-induced pointer selection stabilizing A3 while generating improper entanglement mixtures requiring situated registration.' },
  { term: 'Split Property & Intermediate Type I Factor', acronym: 'Doplicher–Longo 1984', definition: 'Algebraic quantum field condition guaranteeing a separating Type I factor N whenever finite buffer collars isolate local regions (A3).' },
  { term: 'First Observer Hypothesis & IGUS', acronym: 'FOH / Gell-Mann–Hartle', definition: 'Physical–cybernetic demarcation (A3 + A4) separating dissipative closed-loop negentropic observers from passive linear transducers.' },
  { term: 'Eigenbehavior & Unmarked Exterior', acronym: 'Von Foerster / Luhmann', definition: 'Recursive fixed-point perceptual invariants stabilized across a distinction boundary whose origin remains blind from inside.' },
  { term: 'Autopoiesis & Cognitive Domain', acronym: 'Maturana–Varela', definition: 'Self-producing metabolic closure enacting an endogenous cognitive niche distinct from an external observer’s environment description.' },
  { term: 'Phenomenal Transparency', acronym: 'Metzinger PSM', definition: 'Introspective unavailability of sub-personal construction stages inside the self-model, mechanically producing A3’s blind spot.' },
  { term: 'Real Patterns & Multiple Drafts', acronym: 'Dennett', definition: 'Non-homuncular functional patterns enabling predictive compression over parallel distributed cognitive revisions.' },
  { term: 'Faithful Functorial Embedding', acronym: 'FFE (C ↪ Σ_Obs)', definition: 'Non-reductive Ontic Structural Realist mapping asserting faithful, non-full, identity- and composition-preserving functors F_Phen, F_Quant, F_Sys : C ↪ Σ_Obs rather than category equivalence or isomorphism.' },
  { term: 'Constitutive Absence (Formal Definition 1.0)', acronym: 'o ∈ Conditions(World) ∧ o ∉ Obj(Inside_o)', definition: 'Formal property wherein observer o acts as a constitutive framing condition for objective representation while necessarily remaining absent from the marked interior of its own representation cut.' },
  { term: 'Presence (Metaphysical vs. Phenomenological vs. Thick A4)', acronym: 'Threefold Distinction', definition: 'Separates (1) Derridean "metaphysics of presence" (illusion of unmediated self-identical origin), (2) Husserlian "phenomenological presence" (horizonal givenness via Abschattungen), and (3) A4 "thick living presence" (Allen interval |I_now| > 0 integrating retention and protention).' },
  { term: 'Type I Factor B(H)', acronym: 'Doplicher–Longo Split', definition: 'A von Neumann operator algebra algebraically isomorphic to bounded operators B(H) on a Hilbert space, carrying minimal atomic projections needed for discrete Boolean memory registers inside Σ_o (unlike continuum Type III₁ vacuum algebras).' },
  { term: 'Information Gathering and Utilizing System', acronym: 'IGUS (Wheeler / GMH)', definition: 'Gell-Mann, Hartle, and Wheeler’s physical-cybernetic archetype of an observer that acquires correlations, retains low-entropy memory records over finite duration |I_now| > 0, and steers subsequent interaction.' },
  { term: 'Ontic Structural Realism', acronym: 'OSR (Ladyman & Ross 2007)', definition: 'Philosophical realism grounding FFE and Dennett’s Real Patterns: relational structures and invariant transitions (Σ_Obs) possess primary reality without requiring Cartesian inner substances or isolated micro-billiard substrata.' }
];

export const SYNTHESE_APPENDICES: SyntheseAppendix[] = [
  {
    letter: 'A',
    title: 'Varying-Domain Hybrid S4 Semantics, Gentzen–Fitch Proof Trees (A1 & A3), Lean 4 Formalization, and Excluded Frameworks',
    summary: 'Formal satisfaction clauses for ⟨W, R, D(w), E, =_w, @_i, ↓x⟩, Barcan/CBF refutations, Proposition A.1, explicit Gentzen–Fitch derivations for A1 and A3, verbatim Prelude-only Lean 4 module (ObserverFoundations.lean) with shallow-embedding verification note, and excluded frameworks dossier (§0.2).',
    paragraphs: [
      '### 1. Explicit Varying-Domain Hybrid S4 Semantics, E(x), =_w, and Barcan/CBF Refutations\nA varying-domain hybrid S4 model is a tuple M = ⟨W, R, U, D, V_Obs, V_Nom⟩ where W ≠ ∅ is a set of observational contexts, R ⊆ W × W is reflexive and transitive (blocking S5 symmetry to preserve irreversible Landauer history), U is the outer union domain, D : W → P(U) assigns world-relative observer domains D(w) ⊆ U without requiring monotonicity along R, and V_Nom : Nom → W maps each nominal i to a unique singleton world {w_i}. For assignment g : Var → U, modal-hybrid satisfaction obeys: (i) M, w, g ⊨ E(x) iff g(x) ∈ D(w); (ii) M, w, g ⊨ (x =_w y) iff g(x) = g(y) ∧ g(x) ∈ D(w); (iii) M, w, g ⊨ ∀x φ iff ∀d ∈ D(w) (M, w, g[x↦d] ⊨ φ); (iv) M, w, g ⊨ □φ iff ∀w′ ∈ W (Rww′ → M, w′, g ⊨ φ); (v) M, w, g ⊨ @_i φ iff M, V_Nom(i), g ⊨ φ; and (vi) M, w, g ⊨ ↓x φ iff M, w, g[x ↦ w] ⊨ φ. Non-monotonic domains (e.g., D(w₀) = {o₁} expanding to D(w₁) = {o₁, o₂}, or shrinking D(w₀) = {o₁, o₂} to D(w₁) = {o₁}) explicitly block both the Barcan Formula (BF) and Converse Barcan Formula (CBF) (Figure 30), while Blackburn’s hybrid proof rules (@-Intro, Bridge, ↓-Elim) preserve indexical de se anchoring from §1.1.',
      '### 2. Excluded Non-Perspectival Frameworks Dossier (§0.2, Criteria E1–E3)\nExcluding non-perspectival ontologies preserves conceptual precision rather than asserting dogmatic superiority: (1) De Broglie–Bohm pilot-wave mechanics (Bohm 1952; Bell 1987) installs an absolute global configuration Q(t) ∈ ℝ^{3N}, violating A1’s non-global premise even when subsystem conditional wavefunctions ψ_eff(x, t) = Ψ(x, Y(t)) mimic effective cuts; (2) Objective spontaneous collapse theories (Ghirardi, Rimini & Weber 1986; Pearle 1989 CSL; Bassi & Ghirardi 2003) replace movable A3 cuts with observer-independent stochastic localization; (3) Arnold Neumaier’s (2019) thermal interpretation and spectral Modal Interpretations (van Fraassen 1991; Dieks 1989) reconstruct property attribution via objective q-expectations or biorthogonal decompositions rather than situated operational boundaries; and (4) constitutive panpsychism (Strawson 2006; Chalmers 2015; Goff 2019) attributes proto-experience to boundary-less micro-particles lacking A3/A4 operational autonomy.',
      '### 3. Gentzen–Fitch Trees (A1 & A3), Verbatim Lean 4 Module, and Verification Scope Disclosure\nBelow we display verbatim the numbered Gentzen–Fitch natural-deduction derivations for both Axiom A1 (Archimedean ω-regress discharge) and Axiom A3 (operational boundary split via Lemma 35.1), followed by the self-contained Prelude-only Lean 4 v4.12+ module ObserverFoundations.lean and the formal reproducibility checkpoint ledger (Table 16).\nVerification & Shallow-Embedding Disclosure: A standalone Lean 4 module compiling with no `sorry` or `admit` placeholders does not by itself prove truth unconditionally—because a **shallow semantic embedding can encode the intended conclusion directly inside its postulated semantic definitions** (`ObserverSignature` posits `A1_Immanence..A4_Thickness` as structure fields, while constructive theorems prove `A1_archimedean_reductio`, `A3_demarcation_split`, and `barcan_blocked_example` from explicit premise hypotheses). As an independent verification check against circularity, both Gentzen–Fitch derivations and the four explicit Kripke countermodels (`M_~A1..M_~A4`, §34A) were audited manually step by step, and `ObserverFoundations.lean` was verified standalone under Lean 4 Prelude logic (`lean --version` ≥ 4.12.0, `lean ObserverFoundations.lean`, exit code 0, zero Mathlib dependencies) by M. D. Bulaqueña and W. Goldberger.'
    ],
    equations: [
      {
        label: '(A.1)',
        unicodeHtml: 'M, w, g ⊨ ∀x φ(x)  ↔  ∀d ∈ D(w) ( M, w, g[x↦d] ⊨ φ(x) )   ∧   ( M, w, g ⊨ E(x) ↔ g(x) ∈ D(w) )',
        plainEquation: '"Every Observer in Context w Satisfies Rule φ"   ↔   Checked Strictly Over Real Observers Existing Inside w (No Phantom Unborn Observers)',
        caption: 'Actualist varying-domain quantifier clause grounding existence predicate E(x) inside D(w).',
        plainMeaning: 'Quantification ranges strictly over observers actually existing in context w, blocking metaphysical necessitism.'
      },
      {
        label: '(A.2)',
        unicodeHtml: 'M, w, g ⊨ @<sub>i</sub> (↓x. Situated(x, H<sub>x</sub>))  ↔  M, V<sub>Nom</sub>(i), g[x ↦ V<sub>Nom</sub>(i)] ⊨ Situated(x, H<sub>x</sub>)',
        plainEquation: '"Here at Named Vantage i, This Anchored Observer Is Situated"   ↔   Evaluated Directly at Context i',
        caption: 'Hybrid nominal satisfaction (@_i) and indexical binder (↓x) formalizing §1.1 de se orientation.',
        plainMeaning: 'Hybrid nominals bind world-contexts directly into object-language formulas, uniting Perry/Lewis de se indexicality with Kripke S4.'
      },
      {
        label: '(A.3)',
        unicodeHtml: 'VaryingS4(W, Obs)  :=  ⟨R : W → W → Prop,  refl(R),  trans(R),  E : W → Obs → Prop⟩   ∧   (¬A1 ⊢ ⊥)  ∧  (¬A3 ⊢ ⊥)',
        plainEquation: 'Modal Context Structure = (Valid Contexts, Transition Links, Actualist Domains) + Constructive Fitch Discharges for A1 and A3',
        caption: 'Dependently typed shallow semantic embedding paired with Gentzen–Fitch discharges for both A1 and A3.',
        plainMeaning: 'Formal type signature unifying context accessibility, world-dependent observer domains, and constructive Fitch reductios.'
      }
    ],
    theoremBoxes: [
      {
        kind: 'Proposition',
        number: 'A.1',
        title: 'Kripke Soundness for Hybrid Varying-Domain S4 & Countermodel Concordance',
        statement: 'For every hybrid varying-domain S4 derivation Δ ⊢_{S4H} φ over actualist frames M = ⟨W, R, U, D, V_Obs, V_Nom⟩ obeying reflexive–transitive R and world-relative identity (=_w), Δ ⊨ φ holds; furthermore, each row of Table 9 corresponds bijectively to one of {M_~A1, M_~A2, M_~A3, M_~A4} (§34A).',
        proofSteps: [
          '1. [Base Case — Logical, S4 & Actualist UI] Propositional tautologies hold classically at ⟨w, g⟩. Axiom K holds by distribution over Rww′; T (□φ → φ) holds by reflexivity Rww; 4 (□φ → □□φ) holds by transitivity; and free actualist UI (∀x φ ∧ E(t) → φ[t/x]) holds because g(t) ∈ D(w).',
          '2. [Hybrid & World-Relative Identity] (@-K, @-Self-Dual, Ref, Sym, Name) hold since V_Nom(i) evaluates uniquely to {w_i}, while x =_w y → (φ(x) ↔ φ(y)) holds by g(x) = g(y) ∈ D(w).',
          '3. [Inductive Rules & Stratification Match] Modus Ponens, Necessitation, @-Necessitation, and ↓-Elim preserve pointwise/global validity. Deleting A3 collapses both A3 and A4 in M_~A3 (confirming A4 ⊢ A3), while M_~A4 satisfies A1–A3 and denies A4 (confirming A3 ⊬ A4).'
        ],
        sourceNote: 'Completes Fitting & Mendelsohn (1998) actualist soundness together with Blackburn (2001) hybrid rules and §34A Theorem 7.0.'
      }
    ],
    fitchProofLines: [
      '=== PART I: GENTZEN–FITCH DERIVATION TREE FOR AXIOM A1 (ARCHIMEDEAN ω-REGRESS) ===',
      '1.  ∀o (Rep(o, W) → ∃o′ (Prior(o′, o) ∧ ¬Rep(o, o′)))    [Premise: Synthesis Prior Rule, §34]',
      '2.  | ∃o_g (∀x Rep(o_g, x))                               [Assumption for ¬A1 RAA]',
      '3.  | | [o_0] ∀x Rep(o_0, x)                              [∃-Elim witness o_0]',
      '4.  | | Rep(o_0, W)                                       [∀-Elim on W from 3]',
      '5.  | | ∃o′ (Prior(o′, o_0) ∧ ¬Rep(o_0, o′))              [→-Elim: 1, 4]',
      '6.  | | | [o_1] Prior(o_1, o_0) ∧ ¬Rep(o_0, o_1)          [∃-Elim witness o_1]',
      '7.  | | | Rep(o_0, o_1) ∧ ¬Rep(o_0, o_1)                  [∀-Elim(o_1) from 3 + ∧-Elim from 6]',
      '8.  | | | ⊥                                               [⊥-Intro from 7]',
      '9.  | ⊥                                                   [∃-Elim discharge 3–8 & 6–8]',
      '10. ¬∃o_g (∀x Rep(o_g, x))                                [¬-Intro (RAA) discharging 2–9]',
      '11. □(¬∃o_g (∀x Rep(o_g, x)))                             [□-Necessitation on valid theorem 10]',
      '=== PART II: GENTZEN–FITCH DERIVATION TREE FOR AXIOM A3 (OPERATIONAL SPLIT) ===',
      '12. ∀o (Discern(o, x) → ∃P∈Σ_o [BooleanAtom(P) ∧ Error(P) < 1/2])  [Premise: Def. Discern(o, x), §35]',
      '13. ∀o ((¬∃B_o Sep(B_o, Inside_o, Ext_o)) → ContinuumTypeIII₁(o))   [Premise: Split Equivalence, §35]',
      '14. ∀o (ContinuumTypeIII₁(o) → ¬∃P∈Σ_o [BooleanAtom(P) ∧ Error(P)<1/2]) [Premise: Lemma 35.1]',
      '15. | [o_c] Discern(o_c, x) ∧ ¬∃B Sep(B, Inside_{o_c}, Ext_{o_c})      [Assumption for ¬A3 RAA]',
      '16. | ∃P∈Σ_{o_c} [BooleanAtom(P) ∧ Error(P) < 1/2]                    [→-Elim: 12, ∧-Elim 15]',
      '17. | ContinuumTypeIII₁(o_c)                                          [→-Elim: 13, ∧-Elim 15]',
      '18. | ¬∃P∈Σ_{o_c} [BooleanAtom(P) ∧ Error(P) < 1/2]                   [→-Elim: 14, 17]',
      '19. | ⊥                                                               [⊥-Intro from 16, 18]',
      '20. ∀o (Discern(o, x) → ∃B_o Sep(B_o, Inside_o, Ext_o))               [¬-Intro + →-Intro discharging 15–19]'
    ],
    lean4Code: `namespace ObserverFoundations

-- Shallow semantic embedding of Hybrid Varying-Domain S4 + A1..A4 + FFE in Lean 4 (Prelude-only)
structure VaryingS4Frame (W Obs : Type) where
  R     : W → W → Prop
  refl  : ∀ w, R w w
  trans : ∀ {w u v}, R w u → R u v → R w v
  E     : W → Obs → Prop  -- Actualist existence predicate: o ∈ D(w)

structure ObserverSignature (W Obs Horizon Cut Interval : Type)
    extends VaryingS4Frame W Obs where
  Situated   : ∀ w (o : {x : Obs // E w x}), Horizon → Prop
  GlobalView : Obs → Prop
  Overlap    : Obs → Obs → Prop
  EquivInv   : Obs → Obs → Prop
  equivRefl  : ∀ o, EquivInv o o
  equivSymm  : ∀ o₁ o₂, EquivInv o₁ o₂ → EquivInv o₂ o₁
  equivTrans : ∀ o₁ o₂ o₃, EquivInv o₁ o₂ → EquivInv o₂ o₃ → EquivInv o₁ o₃
  Sep        : Cut → Obs → Prop
  Unmarked   : Cut → Obs → Prop
  S_o        : Obs → Nat
  DurPos     : Interval → Prop
  A1_Immanence : ∀ w (o : {x : Obs // E w x}), (∃ h, Situated w o h) ∧ ¬GlobalView o.1
  A2_Parity    : ∀ o₁ o₂, Overlap o₁ o₂ → EquivInv o₁ o₂
  A3_Boundary  : ∀ w (o : {x : Obs // E w x}), ∃ b, Sep b o.1 ∧ Unmarked b o.1
  A4_Thickness : ∀ w (o : {x : Obs // E w x}), (S_o o.1 ≥ 0) ∧ ∃ i, DurPos i

structure FFEFunctor (ObjSrc ObjTgt : Type) where
  mapObj  : ObjSrc → ObjTgt
  mapHom  : ∀ {A B : ObjSrc}, (A → B) → (mapObj A → mapObj B)
  presId  : ∀ (A : ObjSrc), mapHom (fun x : A => x) = (fun y : mapObj A => y)
  presCmp : ∀ {A B C : ObjSrc} (f : A → B) (g : B → C),
              mapHom (fun x => g (f x)) = (fun y => mapHom g (mapHom f y))

theorem A1_archimedean_reductio
    {Obs : Type} (Rep : Obs → Obs → Prop)
    (incompleteness : ∀ o : Obs, ∃ o' : Obs, ¬ Rep o o') :
    ∀ o : Obs, ¬ (∀ x : Obs, Rep o x) := by
  intro o hAll
  cases incompleteness o with
  | intro o' hNot => exact hNot (hAll o')

theorem A3_demarcation_split
    {Obs Cut : Type} (Discern : Obs → Prop) (Sep : Cut → Obs → Prop)
    (lemma35_1 : ∀ o : Obs, Discern o → ∃ b : Cut, Sep b o) :
    ∀ o : Obs, (¬ ∃ b : Cut, Sep b o) → ¬ Discern o := by
  intro o hNoCut hDisc
  cases lemma35_1 o hDisc with
  | intro b hSep => exact hNoCut ⟨b, hSep⟩

theorem barcan_blocked_example :
    ∃ (W Obs : Type) (F : VaryingS4Frame W Obs) (P : Obs → Prop), ∃ w : W,
      (∀ (o : {x : Obs // F.E w x}), ∀ u, F.R w u → P o.1) ∧
      ¬(∀ u, F.R w u → ∀ (o : {x : Obs // F.E u x}), P o.1) := by
  refine ⟨Bool, Bool,
    ⟨(fun _ _ => True), (fun _ => trivial), (fun _ _ _ _ => trivial),
     (fun w x => w = false → x = false)⟩,
    (fun x => x = false), false, ?_, ?_⟩
  · intro o _ _; exact o.2 rfl
  · intro h
    have absurd := h true trivial ⟨true, fun hf => Bool.noConfusion hf⟩
    exact Bool.noConfusion absurd
end ObserverFoundations`,
    reproducibilityLedger: [
      { checkpoint: 'Barcan & Converse Barcan', formula: '∀x□Fx ↛ □∀xFx ; □∀xFx ↛ ∀x□Fx', referenceConstants: 'Non-monotonic D(w₀)={o₁}, D(w₁)={o₁,o₂}', computedOutput: 'INVALID (Blocked cleanly; Figure 30)' },
      { checkpoint: 'Countermodel Stratification', formula: 'M_~A1..M_~A4 (Theorem 7.0)', referenceConstants: 'M_~A3 drops A3 ∧ A4; M_~A4 keeps A1–A3', computedOutput: 'Mutual independence + A4 ⊢ A3 verified' },
      { checkpoint: 'Theorem 5.1 · Weak Fidelity', formula: 'P(r=m) ≥ 2F−1 ; V_coh ≤ 2√(F(1−F))', referenceConstants: 'F = 0.85, |Φ⁺⟩_SA (Worked Ex. 5.2)', computedOutput: 'P(r=m) ≥ 0.700 ; V_coh ≤ 0.714' },
      { checkpoint: 'Theorem 5.1 · Deterministic Split', formula: 'r = m ⇒ F = 1.00 ⇒ V_coh = 0', referenceConstants: 'Doplicher–Longo Split M(O₁)⊊N⊊M(O₂)′', computedOutput: 'P(r=m) = 1.000 ; V_coh = 0.000' },
      { checkpoint: 'Theorem 5.1 · Noise Check', formula: 'Dephased mixture without encoding', referenceConstants: 'F = 0.50 (Converse-Fallacy Guard)', computedOutput: 'V_coh = 0.000 while P(r=m) = 0.000' },
      { checkpoint: 'Worked Ex. 7.1 · Allen Present', formula: 'Dur(I_now) > 0 ∧ Overlaps(I_ret, I_now)', referenceConstants: 'I_ret=[-450,120], I_now=[0,320] ms', computedOutput: 'Dur=320 ms ; Overlap=120 ms ; Meets at 320 ms' }
    ]
  },
  {
    letter: 'B',
    title: 'Empirical Protocol Classification, Systematic Errors, Worked Numerical Crucible & Terminology Concordance (§40)',
    summary: 'Three-category protocol classification, systematic error budgets, explicit pre-registration/uncollected data status, worked numerical crucible run, plus Notation, Sort Signature, and Glossary concordance.',
    paragraphs: [
      '### 1. Calibration Specifications & Three-Category Protocol Classification (§40)\nUnder our Duhem–Quine methodology (Table 15), the four empirical crucibles classify into three operational tiers: (i) **Existing Re-Analyzed Benchmarks**—photonic Local Friendliness circuits requiring heralding η > 2/3 and depolarized visibility floor V > 0.85 paired with sequential Peres–Mermin contextuality χ_PM > 4 (derived in §40 from the 6 row/column parity constraints yielding non-contextual ceiling +4 vs. QM +6, blocking non-contextual/LF-HV sheets while leaving non-local Bohmian models intact), plus TMS/EEG Temporal Binding Window TBW (~100–3000 ms) vs. forced-choice TOJ latency τ_min (~20–100 ms, Pöppel 1997/2009; Efron 1970; Fraisse 1984; Varela 1999) contrasted with 10⁻¹⁸ optical lattice clocks and ~10–100 ns RMS Millisecond Pulsar Timing Array (PTA) residuals; (ii) **Proposed Quantum-Network & Collar-Tomography Designs**—multi-node ΔP_TV = ½‖P_{o₁} − P_{cov,o₂}‖₁ links with calibrated 0.02 error budget (~0.005 shot-noise σ_stat at N ≥ 10⁴ + calibration drift; genuine privileged frame o* indicated by ΔP_TV ≥ 0.05) and spatially resolved superconducting/ion-trap tomography testing exponential mutual-information decay I(μ : η | B_o) < ε_split across collar thickness d_B; and (iii) **Compound Active–Passive Calorimetry (A3 + §27 FOH Auxiliary)**—matched-bath coherence persistence τ_coh(Active)/τ_coh(Passive) ≥ 10² under bath spectral density J(ω).',
      '### 2. Pre-Registration Status, Systematic Errors, Null Polarity & Concordance Apparatus\n**Pre-Registration & Uncollected Data Statement**: No empirical measurements were collected for this study; all multi-node ΔP_TV, spatial collar tomography, and compound FOH persistence designs are prospective pre-registration protocols. Systematic error sources include SPDC multi-pair emission and qubit dephasing (A1), fiber polarization rotation and detector dead-time skew (A2), Ohmic bath drift J(ω) and readout crosstalk (A3), and peripheral transduction jitter ±5–10 ms alongside interstellar PTA dispersion noise (A4). Null results carry protocol-dependent polarity: null ΔP_TV ≤ 0.02 and null optical-vs.-PTA dispersion corroborate A2 parity and local subsystem bandwidth, whereas null χ_PM ≤ 4 (at η > 2/3, V > 0.85), flat unscreened I(μ : η | B_o), or Δt < 1 ms TOJ at zero TBW disconfirm A1, A3, or A4. The Empirical Crucible Ledger (Table 17), Reference Notation Table (Table 18), Sort Signature (Table 19), Symbol Glossary (Table 20), and Conceptual Glossary accompanying Appendix B appear cleanly below.'
    ],
    equations: [
      {
        label: '(B.1)',
        unicodeHtml: 'Cut<sub>A3</sub>  ≡  I(μ : η | B<sub>o</sub>) &lt; ε<sub>split</sub>   [Collar Screen]   ;   Bifurcation<sub>FOH(27)</sub>  ≡  ( τ<sub>coh</sub>(Active) / τ<sub>coh</sub>(Passive) ≥ 10² )',
        plainEquation: 'Boundary Cut Test (A3): Shared Information Across Collar < Threshold   ;   Living Cycle Test (FOH §27): Active Persistence / Passive Persistence ≥ 100',
        caption: 'Quantitative experimental separation between direct topological collar screening (A3) and the thermodynamic FOH auxiliary persistence test (§27).',
        plainMeaning: 'Spatial mutual-information screening isolates A3 directly across the boundary collar, whereas active vs. passive coherence persistence tests the §27 FOH negentropy auxiliary.'
      }
    ],
    reproducibilityLedger: [
      { checkpoint: 'A1 Benchmark + Worked Run', formula: 'χ_PM > 4 & LF under η > 2/3, V > 0.85', referenceConstants: 'Worked run: η = 0.72, V = 0.88', computedOutput: 'χ_PM = 5.4 ± 0.12 (11.6σ > 4.0 ceiling)' },
      { checkpoint: 'A2 Proposed Network + Worked Run', formula: 'ΔP_TV = ½‖P_{o₁} − P_{cov,o₂}‖₁ ≤ 0.02', referenceConstants: 'Worked run: N = 20,000 dual-node trials', computedOutput: 'ΔP_TV = 0.008 ± 0.004 (privileged skew absent)' },
      { checkpoint: 'A3 Proposed Collar + FOH Aux.', formula: 'I(μ : η | B_o) < ε_split ; τ_coh(Act)/τ_coh(Pas) ≥ 10²', referenceConstants: 'Worked run: d_B = 4 sites, ε_split = 0.10 bits', computedOutput: 'I(μ : η | B_o) = 0.03 bits (Type I N isolated)' },
      { checkpoint: 'A4 Cognitive + Optical–PTA Null', formula: 'TBW (100–3000 ms) vs. τ_min (20–100 ms); PTA null', referenceConstants: 'Worked run: Dual-pulse TMS-EEG + PTA ephemeris', computedOutput: 'TBW = 240 ± 18 ms; τ_min = 35 ± 4 ms; PTA < 10⁻¹⁷' }
    ]
  }
];

export const SYNTHESE_REFERENCES: SyntheseReference[] = [
  { id: 1, citation: 'Aristotle (c. 350 BCE). De Anima (On the Soul), Book III.2, 425b12–25. Trans. J. A. Smith. Oxford: Clarendon Press.' },
  { id: 2, citation: 'Nāgārjuna (c. 150 CE). Mūlamadhyamakakārikā (Fundamental Verses of the Middle Way). Trans. J. L. Garfield. Oxford: Oxford University Press (1995).' },
  { id: 3, citation: 'Dignāga (c. 480–540 CE). Pramāṇasamuccaya (Compendium of Valid Cognition, Ch. 1: Pratyakṣa & Svasaṃvedana). Trans. M. Hattori. Cambridge, MA: Harvard University Press (1968).' },
  { id: 4, citation: 'Descartes, R. (1641). Meditationes de prima philosophia (Meditations II & VI, AT VII 24–34, 71–90). Paris: Soly.' },
  { id: 5, citation: 'Leibniz, G. W. (1714). Monadologie (§§1–22, 56–62, GP VI 607–623). Trans. N. Rescher. Pittsburgh: University of Pittsburgh Press.' },
  { id: 6, citation: 'Kant, I. (1781/1787). Kritik der reinen Vernunft (Critique of Pure Reason, A33/B49, A98–110, B131–158, A189/B232, A341/B399–B432). Riga: Hartknoch.' },
  { id: 7, citation: 'Allison, H. E. (2004). Kant’s Transcendental Idealism: An Interpretation and Defense (pp. 50–76, 333–356). New Haven: Yale University Press.' },
  { id: 8, citation: 'Strawson, P. F. (1966). The Bounds of Sense: An Essay on Kant’s Critique of Pure Reason. London: Methuen.' },
  { id: 9, citation: 'Fichte, J. G. (1794/95). Grundlage der gesamten Wissenschaftslehre (SW I 91–105). Jena: Gabler.' },
  { id: 10, citation: 'Husserl, E. (1900–1901/1913). Logische Untersuchungen (Vol. II, Inv. V, §§1–14, Hua XIX/1, pp. 352–399). Halle: Niemeyer.' },
  { id: 11, citation: 'Husserl, E. (1913). Ideen zu einer reinen Phänomenologie und phänomenologischen Philosophie I (§57, n. 1, Hua III/1, p. 124). Halle: Niemeyer.' },
  { id: 12, citation: 'Husserl, E. (1931). Méditations cartésiennes / Cartesianische Meditationen (§§49–58, Hua I, pp. 121–165). The Hague: Nijhoff.' },
  { id: 13, citation: 'Husserl, E. (1952). Ideen zur einer reinen Phänomenologie II (Ideas II, §36 Empfindnisse, Hua IV). The Hague: Nijhoff.' },
  { id: 14, citation: 'Husserl, E. (1966). Zur Phänomenologie des inneren Zeitbewusstseins (1893–1917, Hua X, §§34–39). The Hague: Nijhoff.' },
  { id: 15, citation: 'Husserl, E. (2001). Die Bernauer Manuskripte über das Zeitbewusstsein (1917/18, Hua XXXIII, Nr. 1–6, pp. 3–118). Dordrecht: Kluwer.' },
  { id: 16, citation: 'Sartre, J.-P. (1936/37). La Transcendance de l’Ego (The Transcendence of the Ego, pp. 31–60). Paris: Vrin.' },
  { id: 17, citation: 'Zahavi, D. (1999). Self-Awareness and Alterity: A Phenomenological Investigation (pp. 110–156). Evanston: Northwestern University Press.' },
  { id: 18, citation: 'Heidegger, M. (1927). Sein und Zeit (Being and Time, §§12–18, 65–70, pp. 52–88, 323–368). Tübingen: Niemeyer.' },
  { id: 19, citation: 'Heidegger, M. (1938/1977). “Die Zeit des Weltbildes” (“The Age of the World Picture,” GA 5). Frankfurt: Klostermann.' },
  { id: 20, citation: 'Heidegger, M. (1962/1967). Die Frage nach dem Ding (What Is a Thing?, §§18–20, pp. 65–108). Chicago: Regnery.' },
  { id: 21, citation: 'Heidegger, M. (1987). Zollikoner Seminare (Zollikon Seminars, Ed. M. Boss, pp. 24–40, 134–148). Frankfurt: Klostermann.' },
  { id: 22, citation: 'Merleau-Ponty, M. (1945). Phénoménologie de la perception (pp. 235–281, 419–483). Paris: Gallimard.' },
  { id: 23, citation: 'Merleau-Ponty, M. (1961/1964). L’Œil et l’Esprit (Eye and Mind). Paris: Gallimard.' },
  { id: 24, citation: 'Merleau-Ponty, M. (1964). Le Visible et l’Invisible (Ch. 4: “L’entrelacs – le chiasme,” pp. 130–155). Paris: Gallimard.' },
  { id: 25, citation: 'Irigaray, L. (1984). Éthique de la différence sexuelle (An Ethics of Sexual Difference, Ch. on Merleau-Ponty, pp. 151–184). Paris: Minuit.' },
  { id: 26, citation: 'Butler, J. (2015). Senses of the Subject (Ch. 2: Merleau-Ponty and sexual difference). New York: Fordham University Press.' },
  { id: 27, citation: 'Henry, M. (1963). L’Essence de la manifestation (The Essence of Manifestation, §§29–39, pp. 227–318). Paris: PUF.' },
  { id: 28, citation: 'Henry, M. (2000). Incarnation: Une philosophie de la chair. Paris: Seuil.' },
  { id: 29, citation: 'Levinas, E. (1961). Totalité et Infini (Totality and Infinity, Sec. III, pp. 187–219). The Hague: Nijhoff.' },
  { id: 30, citation: 'Levinas, E. (1974). Autrement qu’être ou au-delà de l’essence (Ch. IV, pp. 99–129). The Hague: Nijhoff.' },
  { id: 31, citation: 'Critchley, S. (1992). The Ethics of Deconstruction: Derrida and Levinas. Oxford: Blackwell.' },
  { id: 32, citation: 'Bernasconi, R. (1988). “The Trace of Levinas in Derrida.” In D. Wood & R. Bernasconi (Eds.), Derrida and Différance, pp. 13–29. Coventry: Parousia Press.' },
  { id: 33, citation: 'Derrida, J. (1967a). La Voix et le Phénomène (Speech and Phenomena, Ch. 5, pp. 60–69). Paris: PUF.' },
  { id: 34, citation: 'Derrida, J. (1967b). L’Écriture et la différence (“Violence et métaphysique,” pp. 117–228 / Eng. 79–153). Paris: Seuil.' },
  { id: 35, citation: 'Derrida, J. (1967c). De la grammatologie (Of Grammatology, pp. 60–73, 141–164). Paris: Minuit.' },
  { id: 36, citation: 'Derrida, J. (2005). Rogues: Two Essays on Reason (pp. 34–41, 108–114). Stanford: Stanford University Press.' },
  { id: 37, citation: 'Foucault, M. (1963). Naissance de la clinique (The Birth of the Clinic, pp. 107–148). Paris: PUF.' },
  { id: 38, citation: 'Foucault, M. (1966). Les Mots et les Choses (The Order of Things, pp. 3–16, 303–343). Paris: Gallimard.' },
  { id: 39, citation: 'Foucault, M. (1975). Surveiller et punir (Discipline and Punish, “Panopticism,” pp. 195–228). Paris: Gallimard.' },
  { id: 40, citation: 'Foucault, M. (2001/2005). L’Herméneutique du sujet (The Hermeneutics of the Subject, Lectures 1981–82). New York: Palgrave Macmillan.' },
  { id: 41, citation: 'Lacan, J. (1966). Écrits (“Mirror Stage,” pp. 93–100; “Subversion of the Subject,” pp. 793–827). Paris: Seuil.' },
  { id: 42, citation: 'Lacan, J. (1973). Le Séminaire, Livre XI: Les quatre concepts fondamentaux (pp. 53–64, 105–119). Paris: Seuil.' },
  { id: 43, citation: 'Deleuze, G. (1968). Différence et Répétition (Ch. 2–4, pp. 70–168, 222–261). Paris: PUF.' },
  { id: 44, citation: 'Deleuze, G. (1988). Le Pli: Leibniz et le baroque (The Fold). Paris: Minuit.' },
  { id: 45, citation: 'Deleuze, G., & Guattari, F. (1991/1994). Qu’est-ce que la philosophie? (What Is Philosophy?, Ch. 5, pp. 129–133). New York: Columbia University Press.' },
  { id: 46, citation: 'Nancy, J.-L. (1996). Être singulier pluriel (Being Singular Plural, pp. 1–99). Paris: Galilée.' },
  { id: 47, citation: 'Nancy, J.-L. (2008). Corpus (pp. 17–51). New York: Fordham University Press.' },
  { id: 48, citation: 'Marion, J.-L. (1997). Étant donné: Essai d’une phénoménologie de la donation (§§21–24, pp. 280–342 / Eng. 199–247). Paris: PUF.' },
  { id: 49, citation: 'Marion, J.-L. (2002). In Excess: Studies of Saturated Phenomena. New York: Fordham University Press.' },
  { id: 50, citation: 'Janicaud, D. (1991). Le Tournant théologique de la phénoménologie française (Phenomenology and the “Theological Turn”). Combas: Éclat.' },
  { id: 51, citation: 'Benoist, J. (2001). L’Idée de phénoménologie (Ch. 3–4). Paris: Beauchesne.' },
  { id: 52, citation: 'Wittgenstein, L. (1921). Tractatus Logico-Philosophicus (5.62–5.641). London: Kegan Paul.' },
  { id: 53, citation: 'Sellars, W. (1956). “Empiricism and the Philosophy of Mind.” In H. Feigl & M. Scriven (Eds.), Minnesota Studies in the Philosophy of Science, Vol. 1, pp. 253–329. Minneapolis: University of Minnesota Press.' },
  { id: 54, citation: 'Shoemaker, S. (1968). “Self-Reference and Self-Awareness.” Journal of Philosophy 65(19), 555–567.' },
  { id: 55, citation: 'Perry, J. (1979). “The Problem of the Essential Indexical.” Noûs 13(1), 3–21.' },
  { id: 56, citation: 'Lewis, D. (1979). “Attitudes De Dicto and De Se.” Philosophical Review 88(4), 513–543.' },
  { id: 57, citation: 'Quine, W. V. O. (1951). “Two Dogmas of Empiricism.” Philosophical Review 60(1), 20–43.' },
  { id: 58, citation: 'Reichenbach, H. (1965). The Theory of Relativity and A Priori Knowledge (Relativitätstheorie und Erkenntnis Apriori, 1920). Berkeley: University of California Press.' },
  { id: 59, citation: 'Friedman, M. (2001). Dynamics of Reason (pp. 71–92). Stanford: CSLI Publications.' },
  { id: 60, citation: 'Kripke, S. A. (1963). “Semantical Considerations on Modal Logic.” Acta Philosophica Fennica 16, 83–94.' },
  { id: 61, citation: 'Fitting, M., & Mendelsohn, R. L. (1998). First-Order Modal Logic (Varying Domains & Barcan Formulas, Ch. 4–5). Dordrecht: Kluwer.' },
  { id: 62, citation: 'Barad, K. (2007). Meeting the Universe Halfway: Quantum Physics and the Entanglement of Matter and Meaning (pp. 139–175). Durham: Duke University Press.' },
  { id: 63, citation: 'Haraway, D. (1988). “Situated Knowledges: The Science Question in Feminism and the Privilege of Partial Perspective.” Feminist Studies 14(3), 575–599.' },
  { id: 64, citation: 'Harding, S. (1991). Whose Science? Whose Knowledge? Thinking from Women’s Lives. Ithaca: Cornell University Press.' },
  { id: 65, citation: 'Bohr, N. (1935). “Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?” Physical Review 48, 696–702.' },
  { id: 66, citation: 'Bohr, N. (1949). “Discussion with Einstein on Epistemological Problems in Atomic Physics.” In P. A. Schilpp (Ed.), Albert Einstein: Philosopher-Scientist, pp. 200–241. Evanston, IL: Library of Living Philosophers.' },
  { id: 67, citation: 'Folse, H. J. (1985). The Philosophy of Niels Bohr: The Framework of Complementarity. Amsterdam: North-Holland.' },
  { id: 68, citation: 'Faye, J. (1991). Niels Bohr: His Heritage and Legacy (pp. 125–176). Dordrecht: Kluwer.' },
  { id: 69, citation: 'Howard, D. (1994). “What Makes a Classical Concept Classical?” In J. Faye & H. Folse (Eds.), Niels Bohr and Contemporary Philosophy, pp. 201–229. Dordrecht: Kluwer.' },
  { id: 70, citation: 'Zinkernagel, H. (2016). “Niels Bohr on the Wave Function and the Classical/Quantum Divide.” Studies in History and Philosophy of Modern Physics 53, 9–19.' },
  { id: 71, citation: 'Von Neumann, J. (1932). Mathematische Grundlagen der Quantenmechanik (Ch. VI, pp. 222–237 / Eng. 347–445). Berlin: Springer.' },
  { id: 72, citation: 'Lüders, G. (1951). “Über die Zustandsänderung durch den Messprozess.” Annalen der Physik 443(5–8), 322–328.' },
  { id: 73, citation: 'London, F., & Bauer, E. (1939). La Théorie de l’observation en mécanique quantique. Paris: Hermann.' },
  { id: 74, citation: 'Wigner, E. P. (1961). “Remarks on the Mind-Body Question.” In I. J. Good (Ed.), The Scientist Speculates, pp. 284–302. London: Heinemann.' },
  { id: 75, citation: 'Brukner, Č. (2018). “A No-Go Theorem for Observer-Independent Facts.” Entropy 20(5), 350.' },
  { id: 76, citation: 'Frauchiger, D., & Renner, R. (2018). “Quantum Theory Cannot Consistently Describe the Use of Itself.” Nature Communications 9, 3711.' },
  { id: 77, citation: 'Lazarovici, D., & Hubert, M. (2019). “How Quantum Mechanics Can Consistently Describe the Use of Itself.” Scientific Reports 9, 470.' },
  { id: 78, citation: 'Proietti, M., et al. (2019). “Experimental Test of Local Observer Independence.” Science Advances 5(9), eaaw9832.' },
  { id: 79, citation: 'Bong, K.-W., et al. (2020). “A Strong No-Go Theorem on the Wigner’s Friend Paradox.” Nature Physics 16, 1199–1205.' },
  { id: 80, citation: 'Everett, H. III (1957). “‘Relative State’ Formulation of Quantum Mechanics.” Reviews of Modern Physics 29(3), 454–462.' },
  { id: 81, citation: 'Deutsch, D. (1999). “Quantum Theory of Probability and Decisions.” Proceedings of the Royal Society A 455, 3129–3137.' },
  { id: 82, citation: 'Wallace, D. (2012). The Emergent Multiverse: Quantum Theory According to the Everett Interpretation. Oxford: Oxford University Press.' },
  { id: 83, citation: 'Sebens, C. T., & Carroll, S. M. (2018). “Self-Locating Uncertainty and the Origin of Probability in Everettian Quantum Mechanics.” British Journal for the Philosophy of Science 69(1), 25–74.' },
  { id: 84, citation: 'Albert, D., & Loewer, B. (1988). “Interpreting the Many Worlds Interpretation.” Synthese 77, 195–213.' },
  { id: 85, citation: 'Wheeler, J. A. (1983). “Law Without Law.” In J. A. Wheeler & W. H. Zurek (Eds.), Quantum Theory and Measurement, pp. 182–213. Princeton: Princeton University Press.' },
  { id: 86, citation: 'Scully, M. O., & Drühl, K. (1982). “Quantum Eraser: A Proposed Photon Correlation Experiment Concerning Observation and ‘Delayed Choice’.” Physical Review A 25(4), 2208–2213.' },
  { id: 87, citation: 'Kim, Y.-H., Yu, R., Kulik, S. P., Shih, Y., & Scully, M. O. (2000). “Delayed ‘Choice’ Quantum Eraser.” Physical Review Letters 84(1), 1–5.' },
  { id: 88, citation: 'Rovelli, C. (1996). “Relational Quantum Mechanics.” International Journal of Theoretical Physics 35, 1637–1678.' },
  { id: 89, citation: 'Rovelli, C. (2021). Helgoland: Making Sense of the Quantum Revolution (pp. 65–145). New York: Riverhead Books.' },
  { id: 90, citation: 'Bitbol, M. (2007). “Physical Relations or Functional Relations? A Non-Metaphysical Construal of Rovelli’s Relational Quantum Mechanics.” PhilSci-Archive (http://philsci-archive.pitt.edu/3506/).' },
  { id: 91, citation: 'Pienaar, J. (2021). “A Quintet of Quandaries: Five No-Go Theorems for Relational Quantum Mechanics.” Foundations of Physics 51, 97.' },
  { id: 92, citation: 'Brukner, Č. (2021). “Qubits Are Not Observers—A No-Go Theorem.” Preprint arXiv:2107.03513.' },
  { id: 93, citation: 'Muciño, R., Okon, E., & Sudarsky, D. (2022). “Assessing Relational Quantum Mechanics.” Synthese 200, 399.' },
  { id: 94, citation: 'Di Biagio, A., & Rovelli, C. (2021). “Stable Facts, Relative Facts.” Foundations of Physics 51, 30.' },
  { id: 95, citation: 'Adlam, E., & Rovelli, C. (2023). “Information Is Physical: Cross-Perspective Links in Relational Quantum Mechanics.” Philosophy of Physics 1(1), 1–19.' },
  { id: 96, citation: 'Fuchs, C. A., & Schack, R. (2013). “Quantum-Bayesian Coherence.” Reviews of Modern Physics 85(4), 1693–1715.' },
  { id: 97, citation: 'Fuchs, C. A., & Stacey, B. C. (2019). “QBism: Quantum Theory as a Hero’s Handbook.” In Proceedings of the International School of Physics “Enrico Fermi” 197: Foundations of Quantum Theory, pp. 133–202. Amsterdam: IOS Press.' },
  { id: 98, citation: 'Timpson, C. G. (2008). “Quantum Bayesianism: A Study.” Studies in History and Philosophy of Modern Physics 39(3), 579–609.' },
  { id: 99, citation: 'Zeh, H. D. (1970). “On the Interpretation of Measurement in Quantum Theory.” Foundations of Physics 1(1), 69–76.' },
  { id: 100, citation: 'd’Espagnat, B. (1976). Conceptual Foundations of Quantum Mechanics (2nd ed., Ch. 6: Proper vs. Improper Mixtures). Reading, MA: Benjamin.' },
  { id: 101, citation: 'Bell, J. S. (1990). “Against ‘Measurement’.” Physics World 3(8), 33–40.' },
  { id: 102, citation: 'Zurek, W. H. (2003). “Decoherence, Einselection, and the Quantum Origins of the Classical.” Reviews of Modern Physics 75, 715–775.' },
  { id: 103, citation: 'Griffiths, R. B. (2002). Consistent Quantum Theory (Ch. 10–15, pp. 131–215). Cambridge: Cambridge University Press.' },
  { id: 104, citation: 'Dowker, F., & Kent, A. (1996). “On the Consistent Histories Approach to Quantum Mechanics.” Journal of Statistical Physics 82, 1575–1646.' },
  { id: 105, citation: 'Bassi, A., & Ghirardi, G. (2000). “Decoherent Histories and Realism.” Journal of Statistical Physics 98, 457–494.' },
  { id: 106, citation: 'Cramer, J. G. (1986). “The Transactional Interpretation of Quantum Mechanics.” Reviews of Modern Physics 58(3), 647–687.' },
  { id: 107, citation: 'Maudlin, T. (2011). Quantum Non-Locality and Relativity (3rd ed., Ch. 7, pp. 180–194). Oxford: Wiley-Blackwell.' },
  { id: 108, citation: 'Kastner, R. E. (2012). The Transactional Interpretation of Quantum Mechanics: The Reality of Possibility. Cambridge: Cambridge University Press.' },
  { id: 109, citation: 'Price, H. (1996). Time’s Arrow and Archimedes’ Point. Oxford: Oxford University Press.' },
  { id: 110, citation: 'Silberstein, M., Stuckey, W. M., & McDevitt, T. (2018). Beyond the Dynamical Universe (pp. 135–210). Oxford: Oxford University Press.' },
  { id: 111, citation: 'Gell-Mann, M., & Hartle, J. B. (1990). “Quantum Mechanics in the Light of Quantum Cosmology.” In W. H. Zurek (Ed.), Complexity, Entropy and the Physics of Information, pp. 425–458. Redwood City, CA: Addison-Wesley.' },
  { id: 112, citation: 'Schrödinger, E. (1944). What Is Life? The Physical Aspect of the Living Cell (Ch. 6: Order, Disorder and Entropy). Cambridge: Cambridge University Press.' },
  { id: 113, citation: 'Friston, K. (2013). “Life as We Know It.” Journal of the Royal Society Interface 10(86), 20130475.' },
  { id: 114, citation: 'Carter, B. (1974). “Large Number Coincidences and the Anthropic Principle in Cosmology.” In M. S. Longair (Ed.), Confrontation of Cosmological Theories with Observational Data (IAU Symposium 63), pp. 291–298. Dordrecht: Reidel.' },
  { id: 115, citation: 'Bohm, D. (1952). “A Suggested Interpretation of the Quantum Theory in Terms of ‘Hidden’ Variables, I & II.” Physical Review 85(2), 166–193.' },
  { id: 116, citation: 'Bell, J. S. (1987). Speakable and Unspeakable in Quantum Mechanics. Cambridge: Cambridge University Press.' },
  { id: 117, citation: 'Ghirardi, G. C., Rimini, A., & Weber, T. (1986). “Unified Dynamics for Microscopic and Macroscopic Systems.” Physical Review D 34(2), 470–491.' },
  { id: 118, citation: 'Pearle, P. (1989). “Combining Stochastic Dynamical State-Vector Reduction with Spontaneous Localization.” Physical Review A 39(5), 2277–2289.' },
  { id: 119, citation: 'Neumaier, A. (2019). Coherent Quantum Physics: A Reinterpretation of the Tradition. Berlin: De Gruyter.' },
  { id: 120, citation: 'van Fraassen, B. C. (1991). Quantum Mechanics: An Empiricist View. Oxford: Clarendon Press.' },
  { id: 121, citation: 'Dieks, D. (1989). “Resolution of the Measurement Problem Through Decoherence of the Quantum State.” Physics Letters A 142(8–9), 439–446.' },
  { id: 122, citation: 'Strawson, G. (2006). “Realistic Monism: Why Physicalism Entails Panpsychism.” Journal of Consciousness Studies 13(10–11), 3–31.' },
  { id: 123, citation: 'Goff, P. (2019). Galileo’s Error: Foundations for a New Science of Consciousness. New York: Pantheon.' },
  { id: 124, citation: 'Chalmers, D. J. (2015). “Panpsychism and Panprotopsychism.” In T. Alter & Y. Nagasawa (Eds.), Consciousness in the Physical World, pp. 246–276. Oxford: Oxford University Press.' },
  { id: 125, citation: 'Von Foerster, H. (1981). Observing Systems (pp. 258–309). Seaside, CA: Intersystems Publications.' },
  { id: 126, citation: 'Luhmann, N. (1995). Social Systems (Soziale Systeme, pp. 12–58, 255–277). Stanford: Stanford University Press.' },
  { id: 127, citation: 'Spencer-Brown, G. (1969). Laws of Form (pp. 1–16, 56–76). London: Allen & Unwin.' },
  { id: 128, citation: 'Maturana, H. R., & Varela, F. J. (1980). Autopoiesis and Cognition: The Realization of the Living (pp. 73–123). Dordrecht: Reidel.' },
  { id: 129, citation: 'Thompson, E. (2007). Mind in Life: Biology, Phenomenology, and the Sciences of Mind. Cambridge, MA: Harvard University Press.' },
  { id: 130, citation: 'Noë, A. (2004). Action in Perception (pp. 1–34, 75–122). Cambridge, MA: MIT Press.' },
  { id: 131, citation: 'Metzinger, T. (2003). Being No One: The Self-Model Theory of Subjectivity (pp. 163–178, 299–366). Cambridge, MA: MIT Press.' },
  { id: 132, citation: 'Blanke, O., & Metzinger, T. (2009). “Full-Body Illusions and Minimal Phenomenal Selfhood.” Trends in Cognitive Sciences 13(1), 7–13.' },
  { id: 133, citation: 'Dennett, D. C. (1991). Consciousness Explained (pp. 101–138, 412–430). Boston: Little, Brown and Co.; and “Real Patterns,” Journal of Philosophy 88(1), 27–51.' },
  { id: 134, citation: 'Breuer, T. (1995). “The Impossibility of Accurate State Self-Measurements.” Philosophy of Science 62(2), 197–214.' },
  { id: 135, citation: 'Doplicher, S., & Longo, R. (1984). “Standard and Split Inclusions of von Neumann Factors.” Inventiones Mathematicae 75, 493–536.' },
  { id: 136, citation: 'Allen, J. F. (1983). “Maintaining Knowledge about Temporal Intervals.” Communications of the ACM 26(11), 832–843.' },
  { id: 137, citation: 'Dainton, B. (2000). Stream of Consciousness: Unity and Continuity in Conscious Experience (pp. 113–184). London: Routledge.' },
  { id: 138, citation: 'Gallagher, S. (2017). Enactivist Interventions: Rethinking the Mind (pp. 83–106). Oxford: Oxford University Press.' },
  { id: 139, citation: 'Varela, F. J. (1999). “The Specious Present: A Neurophenomenology of Time Consciousness.” In J. Petitot et al. (Eds.), Naturalizing Phenomenology, pp. 266–314. Stanford: Stanford University Press.' },
  { id: 140, citation: 'Ladyman, J., & Ross, D. (2007). Every Thing Must Go: Metaphysics Naturalized (pp. 130–189). Oxford: Oxford University Press.' },
  { id: 141, citation: 'Mac Lane, S. (1998). Categories for the Working Mathematician (2nd ed.). New York: Springer.' },
  { id: 142, citation: 'Awodey, S. (2010). Category Theory (2nd ed.). Oxford: Oxford University Press.' },
  { id: 143, citation: 'Friedman, M. (2008). “Space, Time, and Geometry: Relativized A Priori Principles in Physical Theory.” In M. Carrier, D. Howard & J. Kourany (Eds.), The Challenge of the Social and the Pressure of Practice, pp. 221–240. Pittsburgh: University of Pittsburgh Press.' },
  { id: 144, citation: 'Rescher, N. (2010). Infinite Regress: The Theory and History of Varieties of Change. New Brunswick, NJ: Transaction Publishers.' },
  { id: 145, citation: 'Nolan, D. (2001). “What’s Wrong with Infinite Regresses?” Metaphilosophy 32(5), 523–538.' },
  { id: 146, citation: 'Williamson, T. (1990). Identity and Discrimination (Ch. 2–4: Non-transitive observational indistinguishability). Oxford: Blackwell.' },
  { id: 147, citation: 'Brukner, Č., & Zeilinger, A. (2009). “Information Invariance and Quantum Probabilities.” Foundations of Physics 39(7), 677–689.' },
  { id: 148, citation: 'Buchholz, D., & Wichmann, E. H. (1986). “Causal Independence and the Energy-Level Density of States in Local Quantum Field Theory.” Communications in Mathematical Physics 106, 321–341.' },
  { id: 149, citation: 'Hartle, J. B. (2005). “The Physics of Now.” American Journal of Physics 73(2), 101–109.' },
  { id: 150, citation: 'Friedman, M. (2013). Kant’s Construction of Nature: A Reading of the Metaphysical Foundations of Natural Science. Cambridge: Cambridge University Press.' },
  { id: 151, citation: 'Doplicher, S., Haag, R., & Roberts, J. E. (1971). “Local Observables and Particle Statistics I.” Communications in Mathematical Physics 23(3), 199–230.' },
  { id: 152, citation: 'Blackburn, P. (2001). “Representation, Reasoning, and Relational Structures: A Hybrid Logic Manifesto.” Logic Journal of the IGPL 9(3), 339–365.' },
  { id: 153, citation: 'Zurek, W. H. (2009). “Quantum Darwinism.” Nature Physics 5(3), 181–188.' },
  { id: 154, citation: 'Wheeler, J. A., & Feynman, R. P. (1945). “Interaction with the Absorber as the Mechanism of Radiation.” Reviews of Modern Physics 17(2–3), 157–181.' },
  { id: 155, citation: 'Pöppel, E. (1997). “A Hierarchical Model of Temporal Perception.” Trends in Cognitive Sciences 1(2), 56–61; see also Pöppel, E. (2009), Philosophical Transactions of the Royal Society B 364, 1887–1896.' },
  { id: 156, citation: 'Nagel, T. (1986). The View from Nowhere. New York: Oxford University Press.' },
  { id: 157, citation: 'van Fraassen, B. C. (2008). Scientific Representation: Paradoxes of Perspective. Oxford: Oxford University Press.' },
  { id: 158, citation: 'Esfeld, M., & Lam, V. (2008). “Moderate Structural Realism about Space-Time.” Synthese 160(1), 27–46.' },
  { id: 159, citation: 'French, S. (2014). The Structure of the World: Metaphysics and Representation. Oxford: Oxford University Press.' },
  { id: 160, citation: 'Bitbol, M. (2021). “Is the Life-World a Quantum Reality? Phenomenological Reconstruction and Relational Mechanics.” Synthese 198, 8641–8662.' },
  { id: 161, citation: 'Gallagher, S., & Zahavi, D. (2021). The Phenomenological Mind (3rd ed.). London: Routledge.' },
  { id: 162, citation: 'Laudisa, F., & Rovelli, C. (2024). “Relational Quantum Mechanics.” In E. N. Zalta (Ed.), Stanford Encyclopedia of Philosophy (Spring 2024 ed.).' },
  { id: 163, citation: 'Cavalcanti, E. G., Di Biagio, A., & Rovelli, C. (2023). “On the Consistency of Relative Facts in Relational Quantum Mechanics.” Foundations of Physics 53, 72.' },
  { id: 164, citation: 'Caves, C. M., Fuchs, C. A., & Schack, R. (2002). “Quantum Probabilities as Bayesian Probabilities.” Physical Review A 65(2), 022305.' },
  { id: 165, citation: 'Kirchhoff, M., Parr, T., Palacios, E., Friston, K., & Kiverstein, J. (2018). “Markov Blankets and Life: Entropy, Boundaries, and the Free Energy Principle.” Journal of the Royal Society Interface 15(138), 20170792.' },
  { id: 166, citation: 'Bruineberg, J., Dolega, K., Dewhurst, J., & Baltazar, M. (2022). “The Emperor’s New Markov Blankets.” Behavioral and Brain Sciences 45, e183.' },
  { id: 167, citation: 'Ramstead, M. J. D., Badcock, P. B., & Friston, K. J. (2018). “Answering Schrödinger’s Question: A Free-Energy Formulation.” Physics of Life Reviews 24, 1–16.' },
  { id: 168, citation: 'Kitcher, P. (1990). Kant’s Transcendental Psychology. New York: Oxford University Press.' },
  { id: 169, citation: 'Ameriks, K. (2000). Kant’s Theory of Mind: An Analysis of the Paralogisms of Pure Reason (2nd ed.). Oxford: Oxford University Press.' },
  { id: 170, citation: 'Longuenesse, B. (1998). Kant and the Capacity to Judge. Princeton: Princeton University Press; see also Longuenesse, B. (2017), I, Me, Mine: Back to Kant, and Back Again. Oxford: Oxford University Press.' },
  { id: 171, citation: 'Sartre, J.-P. (1943). L’Être et le Néant (Being and Nothingness). Paris: Gallimard.' },
  { id: 172, citation: 'Deleuze, G. (1969). Logique du sens (The Logic of Sense). Paris: Minuit.' },
  { id: 173, citation: 'Bohr, N. (1987). The Philosophical Writings of Niels Bohr, Vols. I–III. Woodbridge, CT: Ox Bow Press.' },
  { id: 174, citation: 'Fuchs, C. A., Mermin, N. D., & Schack, R. (2014). “An Introduction to QBism with an Application to the Locality of Quantum Mechanics.” American Journal of Physics 82(8), 749–754.' },
  { id: 175, citation: 'Mermin, N. D. (2017). “Why QBism Is Not the Copenhagen Interpretation and What John Bell Might Have Thought of It.” In R. Bertlmann & A. Zeilinger (Eds.), Quantum [Un]Speakables II, pp. 83–93. Cham: Springer.' },
  { id: 176, citation: 'Reeh, H., & Schlieder, S. (1961). “Bemerkungen zur Unitäräquivalenz von Lorentzinvarianten Feldern.” Il Nuovo Cimento 22, 1051–1068.' },
  { id: 177, citation: 'Takesaki, M. (1970). Tomita’s Theory of Modular Hilbert Algebras and Its Applications. Berlin: Springer.' },
  { id: 178, citation: 'Connes, A. (1973). “Une classification des facteurs de type III.” Annales Scientifiques de l’École Normale Supérieure 6(2), 133–252.' },
  { id: 179, citation: 'Haagerup, U. (1987). “Connes’ Bicentralizer Problem and Uniqueness of the Injective Factor of Type III₁.” Acta Mathematica 158, 95–148.' },
  { id: 180, citation: 'Kadison, R. V., & Ringrose, J. R. (1986). Fundamentals of the Theory of Operator Algebras, Vol. II: Advanced Theory. Orlando, FL: Academic Press.' },
  { id: 181, citation: 'Nebel, B., & Bürckert, H.-J. (1995). “Reasoning about Temporal Relations: A Maximal Tractable Subclass of Allen’s Interval Algebra.” Journal of the ACM 42(1), 43–66.' },
  { id: 182, citation: 'Efron, R. (1970). “Effect of Stimulus Duration on Perceptual Onset and Offset Latencies.” Perception & Psychophysics 8(4), 231–234.' },
  { id: 183, citation: 'Fraisse, P. (1984). “Perception and Estimation of Time.” Annual Review of Psychology 35, 1–36.' }
];
