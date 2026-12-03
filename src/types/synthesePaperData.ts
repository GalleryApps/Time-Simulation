/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Standalone Synthese Submission:
 * "Where Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Operational Exclusion"
 *
 * Self-contained philosophical, logical, quantum-foundational, and comparative study
 * prepared for Synthese (Springer Nature).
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
  caption: string;
  plainMeaning: string;
  derivationSteps?: string[];
}

export interface SyntheseTheoremBox {
  kind: 'Definition' | 'Proposition' | 'Theorem' | 'Lemma' | 'Corollary';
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
  number: number; // Main sections 1..6 (Paper I · Synthese)
  kicker: string;
  title: string;
  epigraph: string;
  pullQuote: string;
  leadSummary: string;
  chapterIntro: string[];
  subsections: SyntheseSubsection[];
}

export interface SyntheseAxiomRow {
  code: 'A1' | 'A2' | 'A3';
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

export interface SyntheseMatrixRow {
  section: string;
  framework: string;
  tradition: 'Phenomenology' | 'Post-Structuralism' | 'Orthodox Quantum' | 'Relational Quantum' | 'Systems & Enaction';
  a1: '✓' | '✗' | 'partial';
  a2: '✓' | '✗' | 'partial';
  a3: '✓' | '✗' | 'partial';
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

export interface SyntheseCountermodelRow {
  model: string;
  domainAndStructure: string;
  s4OrderCheck: 'Partial-Order S4' | 'Single-World S4';
  a1: 'T' | 'F';
  a2: 'T' | 'F';
  a3: 'T' | 'F';
  diagnosticProof: string;
}

export interface SyntheseDeclarations {
  verificationAndReproducibility: string;
  funding: string;
  competingInterests: string;
  ethicsApproval: string;
  dataAndCodeAvailability: string;
  llmAssistance: string;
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
  paperNumber: 'Original Research Article',
  journalTarget: 'Synthese · Epistemology, Methodology, and Philosophy of Science',
  title: 'Where Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Operational Exclusion',
  runningTitle: 'Where Is the Observer?',
  laymanDeck: 'Non-Simultaneous Operational Exclusion, Situated Horizons, and Self-Models',
  elevatorPitch:
    'No bounded physical or epistemic observer can encode its own complete currently executing registering transition simultaneously inside the output register of that same transition.',
  subtitle: 'A Standalone Study in Epistemology, Phenomenology, Modal Semantics, and Philosophy of Physics',
  volumeLine: 'Original Research Article · Six Sections (§§1–14) · Formal Appendix A & Methodological Index B',
  keywords: [
    'observer',
    'self-representation',
    'phenomenology',
    'relativized a priori',
    'self-models'
  ],
  authors: [
    {
      name: 'Jean-Charles Tassan',
      affiliation: 'Independent Researcher, Paris, France',
      orcidNote: 'ORCID pending verification',
      creditRoles: 'Conceptualization, Transcendental Phenomenology & Cross-Tradition Analysis'
    },
    {
      name: 'Wilson John Sterking Lauret',
      affiliation: 'Independent Researcher',
      orcidNote: 'ORCID pending verification',
      creditRoles: 'Methodology, Chronometry Audit & Benchmark Criteria'
    },
    {
      name: 'Marlon D. Bulaqueña, Ph.D.',
      affiliation: 'Independent Researcher, New Haven, CT, USA',
      orcidNote: 'ORCID pending verification',
      email: 'marlonbulaquena@proton.me',
      creditRoles: 'Formal Modal Logic, Philosophical Synthesis, Writing – Original Draft & Corresponding Author'
    },
    {
      name: 'Manuel Avila Gomez',
      affiliation: "Maître de Conférences HDR, IUT de l'Indre, Université d'Orléans & Laboratoire PRISME, France",
      orcidNote: 'ORCID pending verification',
      creditRoles: 'Systems Closure, Second-Order Observation & Calibration Analysis'
    },
    {
      name: 'Walter Goldberger',
      affiliation: 'Sloane Physics Laboratory, Department of Physics, Yale University, New Haven, CT 06511, USA',
      orcidNote: 'ORCID pending verification',
      creditRoles: 'Technical Validation, Quantum Foundations Review & Supervision'
    }
  ] as SyntheseAuthor[]
};

export const SYNTHESE_SUBMISSION_PROFILE: SyntheseSubmissionProfile = {
  journal: 'Synthese · Epistemology, Methodology, and Philosophy of Science',
  publisher: 'Original Research Article',
  articleCategory: 'Original Research Article (Standalone Manuscript)',
  runningTitle: SYNTHESE_META.runningTitle,
  estimatedWordCount: '~6,450 words main prose (~10,900 words incl. Tables 1–15 & Appendices A–B)',
  architecturalScope: 'Self-contained study integrating four-level proof architecture (operational NSOE & k-buffer induction, transcendental/self-model dilemma, actualist S4H-TI partial-order independence, and AQFT/thermodynamic/categorical invariance), closed-loop Def. 1, seven primary philosophical interlocutors, comparative South/East Asian sources, three Tier-(ii) conditions (A1–A3), and illustrative empirical benchmarks (C1–C4)',
  formalVerification: 'Deterministic four-level verification suite (single/multi-buffer Theorem 1 bounds, 3-model S4 partial-order witnesses, BF/CBF actualist blocking, binary d=2 Helstrom–Englert bounds, Allen intervals, Seifert cycle entropy); programmatic vector graphics'
};

export const SYNTHESE_DECLARATIONS: SyntheseDeclarations = {
  verificationAndReproducibility:
    'All finite-witness S4 partial-order tables (M_~A1..M_~A3), BF/CBF actualist counterexamples, binary (d=2) Helstrom–Englert bounds, and Allen-interval arithmetic checks were checked by deterministic finite-frame arithmetic scripts rather than mechanized interactive theorem proving (such as Lean or Isabelle); first-order S4H-TI completeness remains explicitly open (Appendix A, Open Conjecture 1). All figures are deterministic programmatic vector schematics; zero generative AI images are included in any manuscript figure.',
  funding: 'Not applicable.',
  competingInterests:
    'All authors declare that they have no competing financial or non-financial interests directly or indirectly related to the work submitted for publication. Institutional affiliations (Université d’Orléans and Yale University) carried no commercial or grant sponsorship for this study.',
  ethicsApproval:
    'Not applicable. This is a purely theoretical and conceptual philosophical study; no human participants, animal subjects, or clinical interventions were involved, and no empirical datasets were collected.',
  dataAndCodeAvailability:
    'All formal definitions, Theorem 1 derivations, S4H-TI model clauses, and separating models (M_~A1..M_~A3) appear in full in Section 5 and Appendix A. Executable deterministic arithmetic scripts and automated checks are archived in the companion codebase (`src/physics/synthesePhilosophyPaper.ts` and `src/physics/synthesePhilosophyPaper.test.ts`).',
  llmAssistance:
    'Editorial formatting and structural consistency audits were assisted by software tools under direct author supervision. Every philosophical argument, mathematical derivation, primary-text citation, and interpretive judgment was authored, audited, and approved solely by the listed human authors.',
  authorContributions:
    'All authors contributed to conceptualization, philosophical and technical critique, manuscript revision, and final approval under CRediT roles detailed on the separate Title Page.',
  acknowledgements:
    'The authors thank colleagues in philosophy of mind, phenomenology, and foundations of physics for searching critical feedback on self-models, inference limits, quantum reference frames, and comparative epistemology.'
};

export const SYNTHESE_ABSTRACT: string[] = [
  'Across philosophy of mind, phenomenology, quantum foundations, and systems theory, inquiry into observation confronts a structural limit: no bounded physical or epistemic observer can encode its own complete currently executing registering transition simultaneously inside the active output register it produces. We formulate this constraint as Non-Simultaneous Operational Exclusion (NSOE) and prove it formally (Theorem 1) across single-register, pipelined, and double-buffered architectures whenever finite capacity limits simultaneous arbiter encoding, while fixing minimal observer criteria via closed-loop resettable transduction that excludes static fossils such as magnetized rocks, ice cores, and film. Distinguishing Theorem 1 as a formal result from three revisable Friedman Tier-(ii) constitutive framework conditions—a Situated Horizon Postulate (A1), Intersubjective Frame Parity (A2) for public calibration, and Demarcated Dissipative Registration (A3) disentangling kinetic speed limits, cycle-averaged entropy production, and cognitive binding windows—we separate epistemic, ontological, and phenomenological senses of absence without claiming to solve the Hard Problem. We engage seven primary interlocutors (Metzinger, Kriegel, Zahavi, Rosenthal, Husserl, Breuer/Wolpert, and Rovelli) alongside primary Indian sources (Dignāga, Dharmakīrti, Candrakīrti, Śaṅkara, Vidyāraṇya), Daoism, standpoint epistemology, and a transparent 32-row qualitative comparison across three conditions, backed by concise actualist S4H-TI semantics, three separating models, and illustrative empirical boundary benchmarks (C1–C4) anchored to published physics and psychophysics.'
];

export const SYNTHESE_PLAIN_SUMMARY: string[] = [
  'Sections 1–6 (§§1–14) advance Theorem 1 (NSOE) for closed-loop physical and epistemic observers alongside three revisable Tier-(ii) framework conditions (A1–A3), deep primary-text engagement with seven core interlocutors and comparative South/East Asian texts, concise S4H-TI semantics, and illustrative boundary benchmarks C1–C4.'
];

export const SYNTHESE_AXIOM_TABLE: SyntheseAxiomRow[] = [
  {
    code: 'A1',
    name: 'Situated Horizon Postulate',
    canonicalFormula: '□∀o (E(o) ∧ Obs_ep(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalView(o)])',
    logicalStatus: 'Explicit Tier-(ii) postulate motivated by Theorem 1 (Breuer 1995; Wolpert 2008); independent of {A2, A3} in toy frame M_~A1.',
    constitutiveStatus: 'Friedman Tier-(ii) horizon principle bounding what counts as an addressable observational domain.',
    empiricalStatus: 'Illustrative benchmark C1 (§11) surveys closed-loophole Bell and Local Friendliness results without claiming A1 is falsified by a single run.',
    reductioOnDenial: 'Finite-capacity self-inference collision in Theorem 1 under bounded |States(Σ_o)|',
    falsificationTrigger: 'Framework revision pressure if non-contextual observer-independent global valuations held physically',
    operationalFalsifierSpec: 'Benchmark C1 (§11): Joint (η, V) bounds (η > 2/(1 + √2 V) CHSH; η²V > 1/√2 ternary; Eberhard η > 2/3 CH).'
  },
  {
    code: 'A2',
    name: 'Intersubjective Frame Parity',
    canonicalFormula: '∀o,o′ (Overlap(o, o′) → [Compat(o, o′) ∧ Equiv_inv(o, o′)])',
    logicalStatus: 'Independent Tier-(ii) condition omitted from Def. 1 so public parity is substantive; fails in solitary witness M_~A2.',
    constitutiveStatus: 'Friedman Tier-(ii) coordination condition required for public empirical science (Obs_ep) as opposed to private transduction.',
    empiricalStatus: 'Illustrative benchmark C2 (§11): Multinomial ΔP_TV ≤ 0.02 calibration budget across moving-detector Bell stations.',
    reductioOnDenial: 'Collapse of public event individuation across calibrated peer stations (private idiolects)',
    falsificationTrigger: 'Reproducible bias-corrected ΔP_TV ≥ 0.05 skew forcing revision of covariant frame translation',
    operationalFalsifierSpec: 'Benchmark C2 (§11): Stefanov et al. (2002) & Salart et al. (2008) moving-beam-splitter Bell baselines + L₁ concentration.'
  },
  {
    code: 'A3',
    name: 'Demarcated Dissipative Registration',
    canonicalFormula: '∀o (TemporalObs(o) → ∃B_o, Σ_o, I_now [Sep(B_o, Inside_o, Ext_o) ∧ Resettable(Σ_o) ∧ τ_⊥ > 0 ∧ ⟨Σ_tot⟩ ≥ 0])',
    logicalStatus: 'Independent of {A1, A2} (witnessed by adynamical block slice M_~A3); subsumes localized cut B_o and finite-duration update cycle.',
    constitutiveStatus: 'Tier-(ii) physical–temporal condition separating active cyclic observers from passive fossils (Trace_phys) and [t, t] slices.',
    empiricalStatus: 'Illustrative benchmarks C3–C4 (§11): Screening isolation alongside kinetic τ_⊥ > 0, average ⟨Σ_tot⟩ ≥ 0, and neural TBW.',
    reductioOnDenial: 'Adynamical zero-width slice [t, t] or unscreened vacuum without persistent resettable registers',
    falsificationTrigger: 'Coherent change discrimination at Δt → 0 or unscreened persistent discrete pointer readout across macroscopic separations',
    operationalFalsifierSpec: 'Benchmarks C3–C4 (§11): Doplicher–Longo / Fewster–Verch AQFT separation; Mandelstam–Tamm τ_⊥; cortical TBW ~100–300 ms.'
  }
];

export const SYNTHESE_SORT_SIGNATURE: SyntheseSortRow[] = [
  { sortSymbol: 'Obs_ep / Obs_phys / Obs_bio', sortName: 'Disambiguated Observer Senses', domainAndQuantification: 'Epistemic subject (Obs_ep), closed-loop device (Obs_phys), autopoietic organism (Obs_bio)', axiomaticRole: 'Separates conscious experience from physical transduction and passive fossils (Trace_phys)' },
  { sortSymbol: 'w ∈ W, R ⊆ W×W', sortName: 'World Contexts & Partial Order', domainAndQuantification: 'Non-empty contexts W with extra-logical reflexive, antisymmetric, transitive R', axiomaticRole: 'Supports varying-domain S4H-TI states (Section 5 & Appendix A)' },
  { sortSymbol: 'o ∈ D(w) ⊆ U', sortName: 'Actualist Observer Domain', domainAndQuantification: 'Non-monotonic world domain D(w); E(o) iff o ∈ D(w)', axiomaticRole: 'Blocks BF/CBF under strict actualist falsity' },
  { sortSymbol: 'H_o ⊊ W×Int(T)', sortName: 'Situated Finite Horizon', domainAndQuantification: 'Addressable proper subset within world–interval space accessible to o', axiomaticRole: 'Formalizes Postulate A1' },
  { sortSymbol: 'Cut(w,o) = (Inside_o, B_o, Ext_o)', sortName: 'Tripartite Screening Partition', domainAndQuantification: 'Collar B_o isolating resettable register Σ_o from exterior Ext_o', axiomaticRole: 'Grounds NSOE exclusion and Condition A3 boundary' },
  { sortSymbol: 'τ_⊥ > 0, ⟨Σ_tot⟩ ≥ 0', sortName: 'Speed Limit & Cycle Entropy', domainAndQuantification: 'Mandelstam–Tamm τ_⊥ > 0 and ensemble-averaged trajectory entropy ⟨Σ_tot⟩ ≥ 0', axiomaticRole: 'Disentangles kinetic duration from average Landauer erasure cost (A3)' },
  { sortSymbol: 'I_now, Ret_o, Prot_o', sortName: 'Allen Living-Present Intervals', domainAndQuantification: 'Closed intervals [t⁻, t⁺] obeying Overlaps(Ret_o, I_now) and Meets(I_now, Prot_o)', axiomaticRole: 'Formalizes phenomenological retention overlap inside A3' }
];

export const SYNTHESE_INDEPENDENCE_MODELS: SyntheseCountermodelRow[] = [
  {
    model: 'M_~A1 (External Specification Frame)',
    domainAndStructure: 'W₁={w₀, w₁}, R₁={(w₀,w₀),(w₀,w₁),(w₁,w₁)}, D₁(w₀)=D₁(w₁)={o_G}; toy deterministic frame stipulating GlobalView(o_G)=T externally by meta-table without finite-capacity encoding constraints, singleton parity, and resettable register Σ_G with τ_⊥ > 0.',
    s4OrderCheck: 'Partial-Order S4',
    a1: 'F',
    a2: 'T',
    a3: 'T',
    diagnosticProof: 'Shows A1 does not follow deductively from {A2, A3}: where finite subsystem encoding is bypassed by external meta-stipulation, situated horizon A1 fails explicitly.'
  },
  {
    model: 'M_~A2 (Solitary Active-Reset Bubble)',
    domainAndStructure: 'W₂={w₀}, R₂={(w₀,w₀)}, D₂(w₀)={o_A, o_B}; both systems satisfy closed-loop Def. 1 locally (coupling, retrieval, and Reset cycle across B_o with τ_⊥ > 0) while Equiv_inv(o_A, o_B)=F.',
    s4OrderCheck: 'Single-World S4',
    a1: 'T',
    a2: 'F',
    a3: 'T',
    diagnosticProof: 'Concedes solitary systems satisfy Def. 1 and {A1, A3} without A2; confirms A2 is an independent condition needed specifically for public intersubjective science.'
  },
  {
    model: 'M_~A3 (Adynamical / Unscreened Slice)',
    domainAndStructure: 'W₃={w₀, w₁}, R₃={(w₀,w₀),(w₀,w₁),(w₁,w₁)}, D₃(w₀)=D₃(w₁)={o₁, o₂}; perspectival coordinate indices (A1) and covariant world-line translation (A2) over an adynamical [t, t] slice or unscreened continuum lacking resettable finite-duration registers.',
    s4OrderCheck: 'Partial-Order S4',
    a1: 'T',
    a2: 'T',
    a3: 'F',
    diagnosticProof: 'Shows {A1, A2} do not entail A3: Relational Blockworld zero-duration slices and cut-free fields preserve formal parity without active cyclic registration.'
  }
];

export interface SyntheseNotationRow {
  symbol: string;
  role: string;
  firstDefined: string;
}

export const SYNTHESE_NOTATION_TABLE: SyntheseNotationRow[] = [
  { symbol: 'Obs_ep, Obs_phys, Obs_bio, Trace_phys', role: 'Epistemic subject, closed-loop transducer, autopoietic organism, vs. passive fossil trace', firstDefined: '§1 (Def. 1)' },
  { symbol: 'D_TV(p, q), τ_pers, Reset', role: 'Total-variation distinguishability, persistent retrieval across t₁ < t₂, and active reset loop', firstDefined: '§1 (Def. 1)' },
  { symbol: 'Trans_o, Trans_o^{(mux)}, NSOE', role: 'Active register-updating map (single or multi-buffer arbiter) excluded simultaneously at 1:1 fidelity', firstDefined: '§1 (Thm. 1)' },
  { symbol: 'rep(o) ∈ Obj(Inside_o)', role: 'Mediated, retrospective, or structural self-representation distinct from concurrent live execution', firstDefined: '§1 (Thm. 1)' },
  { symbol: 'A1–A3', role: 'Revisable Friedman Tier-(ii) conditions: Situated Horizon, Frame Parity, Demarcated Registration', firstDefined: '§3 (Eq. 1)' },
  { symbol: 'τ_⊥ > 0, ⟨Σ_tot⟩ ≥ 0, I_now', role: 'Quantum speed-limit floor, cycle-averaged stochastic entropy production, and present interval', firstDefined: '§10 (App. A)' },
  { symbol: 'Σ_Obs', role: 'Structural invariant target category for Phen, Quant, and Sys (Mac Lane 1998; Awodey 2010)', firstDefined: '§12' }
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
    crucible: 'Benchmark C1 · Contextuality & Local Friendliness',
    targetAxiom: 'A1 (Situated Horizon)',
    isolatedAuxiliaries: 'CHSH η > 2/(1 + √2 V), ternary η²V > 1/√2, and Eberhard CH η > 2/3 thresholds',
    decouplingGuard: 'Separates Bell/LF no-go locality & contextuality bounds from A1; Bohmian trajectories match statistics via non-local Q(t)',
    interdependenceNote: 'Illustrative boundary benchmark (§11); makes no claim about phenomenal qualia.'
  },
  {
    crucible: 'Benchmark C2 · Long-Baseline Frame Parity',
    targetAxiom: 'A2 (Frame Parity)',
    isolatedAuxiliaries: '4-outcome L₁ sampling bound √(4/25000) ≈ 0.0126 at N ≥ 25,000, clock synchronization drift',
    decouplingGuard: 'Moving-station Bell tests (Stefanov et al. 2002; Salart et al. 2008) probe covariant invariance across inertial frames',
    interdependenceNote: 'Bancal et al. (2012) cited explicitly as theoretical constraint on finite-speed signaling (§11).'
  },
  {
    crucible: 'Benchmark C3 · Screening Collar & Active Reset',
    targetAxiom: 'A3 (Demarcated Registration)',
    isolatedAuxiliaries: 'Collar width d_B vs. λ_scr, thermal reservoir coupling, Markovian reset dissipation',
    decouplingGuard: 'Separates localized split-register memory (Doplicher & Longo 1984) from Fewster–Verch (2020) cut-free scattering probes',
    interdependenceNote: 'Distinguishes active driven pointer reset (Landauer 1961) from passive mineral traces (§§10–11).'
  },
  {
    crucible: 'Benchmark C4 · Neural Binding Windows vs. Cosmic Nulls',
    targetAxiom: 'A3 (Kinetic vs. Cognitive Senses)',
    isolatedAuxiliaries: 'Multisensory TBW (~100–300 ms) vs. TOJ (~20–50 ms); 10⁻¹⁸ optical (1 s) & ~10–100 ns PTA baselines',
    decouplingGuard: 'Separates τ_⊥ quantum speed limits, cortical ~100 ms integration (Pöppel 1997; Love et al. 2013), and astrophysical timing nulls',
    interdependenceNote: 'Illustrates seven-order gap between biological integration and cosmic dispersion without conflating scales (§11).'
  }
];

export const TABLE_6_2_MODEL_DISCRIMINATION: Array<{
  crucible: string;
  standardQmAndRqm: string;
  bohmianMechanics: string;
  everettianBranching: string;
  discriminatingSignal: string;
}> = [
  {
    crucible: 'Benchmark C1 · Contextuality & Local Friendliness',
    standardQmAndRqm: 'Satisfies Bell/LF violations by relaxing global observer-independent AOE.',
    bohmianMechanics: 'Reproduces identical laboratory counts via non-local guiding equation Q(t) (drops Locality).',
    everettianBranching: 'Reproduces predictions identically across decohered branches.',
    discriminatingSignal: 'Rules out local non-contextual hidden variables; CANNOT discriminate Bohm or Everett from QM.'
  },
  {
    crucible: 'Benchmark C2 · Covariant Parity Divergence ΔP_TV',
    standardQmAndRqm: 'Maintains ΔP_TV ≤ 0.02 across calibrated Overlap(o₁, o₂) stations (N ≥ 25,000).',
    bohmianMechanics: 'Maintains ΔP_TV ≤ 0.02 in quantum equilibrium; non-equilibrium variants would deviate.',
    everettianBranching: 'Maintains ΔP_TV ≤ 0.02 within shared decohered branches.',
    discriminatingSignal: 'Benchmarks A2 parity; bias-corrected ΔP_TV ≥ 0.05 signals preferred-frame breakdown.'
  },
  {
    crucible: 'Benchmark C3 · Collar Screening & Persistent Readout',
    standardQmAndRqm: 'Suppresses cross-collar mutual information over λ_scr for discrete pointer factors.',
    bohmianMechanics: 'Recovers effective subsystem factorization under weak pointer coupling.',
    everettianBranching: 'Recovers einselected pointer states dynamically inside branches.',
    discriminatingSignal: 'Benchmarks hardware screening of localized resettable registers vs. bulk fields.'
  },
  {
    crucible: 'Benchmark C4 · Neural TBW/TOJ vs. Optical/PTA Nulls',
    standardQmAndRqm: 'Separates ~100–300 ms cortical TBW from 10⁻¹⁸ optical & ~10 ns PTA baselines.',
    bohmianMechanics: 'Reproduces both neural dynamics and cosmic timing nulls identically.',
    everettianBranching: 'Reproduces local IGUS windowing and continuous unitary evolution identically.',
    discriminatingSignal: 'Confirms cortical origin of ~100–300 ms TBW over 10⁷ finer PTA baseline.'
  }
];

// Author-Coded Unmerged Qualitative Matrix (32 Canonical Positions Under Explicit Rubric—Non-Statistical Index)
export const SYNTHESE_32_MATRIX: SyntheseMatrixRow[] = [
  { section: '§4', framework: 'Kant (Transcendental Apperception)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: 'partial', statusNote: 'Formal synthesis ("I think") absent from inner sense; physical reset boundary unthematized' },
  { section: '§4', framework: 'Husserl Early (LI V Non-Egological)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✗', statusNote: 'Early non-egological stream lacks developed thick retention–protention model' },
  { section: '§4', framework: 'Husserl Late (Retention–Protention & Bernau)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', statusNote: 'Retention-based reflection presses NSOE tightly; thick living present supports A3 temporal breadth' },
  { section: '§4', framework: 'Husserl Intersubjectivity (5th Med.)', tradition: 'Phenomenology', a1: '✓', a2: '✓', a3: '✓', statusNote: 'Paarung across Nullpunkte models A2 intersubjective frame calibration explicitly' },
  { section: '§5', framework: 'Sartre (Pre-Reflective Cogito & Ego Object)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: 'partial', statusNote: 'Ego is transcendent world-object rather than internal register; non-positional self-awareness' },
  { section: '§5', framework: 'Merleau-Ponty (Chiasmic Écart)', tradition: 'Phenomenology', a1: '✓', a2: '✓', a3: '✓', statusNote: 'Touching–touched reversibility gap aligns with embodied demarcation & temporal lag' },
  { section: '§6', framework: 'Michel Henry (Worldless Auto-Affection)', tradition: 'Phenomenology', a1: '✗', a2: '✗', a3: 'partial', statusNote: 'Boundary position (E2): rejects world-horizon manifestation (✗ A1) and mediated parity (✗ A2)' },
  { section: '§6', framework: 'Levinas (Ethical Asymmetry of the Face)', tradition: 'Phenomenology', a1: '✓', a2: '✗', a3: '✗', statusNote: 'Boundary position (E2): infinite ethical alterity refuses reciprocal A2 parity & bounded A3 cut' },
  { section: '§6', framework: 'Derrida (Différance & Trace)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', statusNote: 'Qualified analogy only: critique of punctual now parallels A3 non-punctual integration' },
  { section: '§6', framework: 'Foucault (Dispositif & Situated Gaze)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', statusNote: 'Historical apparatus sets situated epistemic vantage and institutional boundary cuts' },
  { section: '§6', framework: 'Lacan (Barred Subject $ & objet a)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', statusNote: 'Symbolic split leaves unassimilable structural remainder outside concurrent register' },
  { section: '§6', framework: 'Deleuze (Passive Temporal Synthesis)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: 'partial', statusNote: 'Asymmetric passive synthesis aligns with temporal update while virtual resists static cuts' },
  { section: '§6', framework: 'Nancy (Being Singular Plural)', tradition: 'Post-Structuralism', a1: '✓', a2: '✓', a3: 'partial', statusNote: 'Co-original plurality foregrounds relational A2 co-exposition' },
  { section: '§6', framework: 'Marion (Saturated Phenomenon)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✗', statusNote: 'Boundary position (E3): intuitive excess overflows finite conceptual boundaries (✗ A3)' },
  { section: '§10', framework: 'Bohr (Complementarity Cut)', tradition: 'Orthodox Quantum', a1: '✓', a2: 'partial', a3: '✓', statusNote: 'Classical reporting boundary tracks contextual A1 + A3 demarcation' },
  { section: '§10', framework: 'Von Neumann (Movable Process I Chain)', tradition: 'Orthodox Quantum', a1: '✓', a2: 'partial', a3: '✓', statusNote: 'Arbitrary measurement boundary placement models shiftable cut B_o' },
  { section: '§10', framework: 'Wigner / Frauchiger–Renner / LF', tradition: 'Orthodox Quantum', a1: '✓', a2: '✓', a3: 'partial', statusNote: 'Motivate relinquishing global AOE in favor of frame-indexed facts (§10)' },
  { section: '§10', framework: 'Everett (Branching Decoherence)', tradition: 'Orthodox Quantum', a1: '✓', a2: '✓', a3: 'partial', statusNote: 'Effective A3 registers emerge dynamically via environmental branching' },
  { section: '§9–10', framework: 'Rovelli (RQM + Stable Facts)', tradition: 'Relational Quantum', a1: '✓', a2: '✓', a3: '✓', statusNote: 'Di Biagio–Rovelli stable facts + Cross-Perspective Links satisfy A1–A3' },
  { section: '§10', framework: 'QBism (Fuchs & Schack)', tradition: 'Relational Quantum', a1: '✓', a2: 'partial', a3: '✓', statusNote: 'First-person A1 agent calibration with purely instrumental cuts' },
  { section: '§10', framework: 'Decoherence / Consistent Histories', tradition: 'Relational Quantum', a1: 'partial', a2: '✓', a3: '✓', statusNote: 'Einselection & decoherence functional track physical A3 & A2 consistency' },
  { section: '§10', framework: 'Relational Blockworld (Silberstein et al.)', tradition: 'Relational Quantum', a1: '✓', a2: '✓', a3: '✗', statusNote: 'Adynamical 4D ontology without finite-duration transitions witnesses M_~A3' },
  { section: '§12', framework: 'Von Foerster (Eigenbehavior)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', statusNote: 'Recursive fixed points model second-order closure across active loops' },
  { section: '§12', framework: 'Luhmann (Operational Blind Spot)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: 'partial', statusNote: 'Re-entry blind spot matches NSOE; thin account of thermodynamic duration' },
  { section: '§12', framework: 'Maturana–Varela (Autopoietic Closure)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', statusNote: 'Active metabolic membrane synthesis fulfills closed-loop Def. 1 & A3' },
  { section: '§12', framework: 'Friston (Statistical Markov Blankets)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: 'partial', statusNote: 'Conditional statistical independence lacks driven reset work absent autopoiesis (Bruineberg et al. 2022)' },
  { section: '§12', framework: 'Noë & Thompson (Sensorimotor Enactivism)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', statusNote: 'Reafference & living sense-making instantiate active feedback A3 loops' },
  { section: '§2', framework: 'Metzinger (Transparent PSM)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', statusNote: 'Phenomenal transparency parallels NSOE; disagrees over hardware-general vs. biological necessity' },
  { section: '§2', framework: 'Rosenthal (Higher-Order Thought)', tradition: 'Phenomenology', a1: '✓', a2: '✓', a3: '✓', statusNote: 'Extrinsic higher-order targeting preserves non-simultaneity against same-order self-intimacy' },
  { section: '§7', framework: 'Dignāga & Dharmakīrti (Svasaṃvedana)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', statusNote: 'Non-objectifying lamp luminosity challenges strict NSOE; attacked by Candrakīrti' },
  { section: '§7', framework: 'Advaita Vedānta (Sākṣin — Śaṅkara & Vidyāraṇya)', tradition: 'Phenomenology', a1: '✗', a2: '✗', a3: '✗', statusNote: 'Boundary position (E3): non-bounded invariant witness rejects situated A1, peer parity A2 & finite A3' },
  { section: '§7', framework: 'Zhuangzi (Qiwulun — Perspectival Pivot)', tradition: 'Phenomenology', a1: '✓', a2: '✓', a3: 'partial', statusNote: 'Diagnoses shifting perspectival pivots (A1) & non-privileged parity (A2) without thermodynamic formalism' }
];

export const SYNTHESE_CHAPTERS: SyntheseChapter[] = [
  {
    id: 'chapter-1',
    number: 1,
    kicker: 'Section 1 · Central Thesis, Definitions, and Core Self-Model Debate (§§1–3)',
    title: 'Non-Simultaneous Operational Exclusion, Closed-Loop Observers, and Constitutive Conditions',
    epigraph: '“The ‘I think’ must be able to accompany all my representations.” — Immanuel Kant, Critique of Pure Reason (B131)',
    pullQuote: 'Situatedness bounds where an observer stands; Non-Simultaneous Operational Exclusion proves formally why no bounded cyclic observer can injectively co-encode its own live transition inside the concurrent register it writes.',
    leadSummary: 'States one central thesis with explicit claim labels ([Proven], [Argued], [Conjectured]); fixes Def. 1 with closed-loop resettable transduction excluding rocks, ice cores, and film; proves Theorem 1 (NSOE) across single, pipelined, and double-buffered systems; engages Metzinger, Kriegel, Zahavi, and Rosenthal; and separates Theorem 1 from Friedman Tier-(ii) postulates A1–A3.',
    chapterIntro: [
      'Inquiry into observation across philosophy of mind, phenomenology, quantum foundations, and systems biology repeatedly confronts a structural asymmetry whenever an observing system models itself (**Figure 1**). Before introducing formal apparatus, we state our **central thesis** once: **[Proven — Theorem 1] No bounded physical or epistemic observer maintaining closed-loop, resettable register transitions can simultaneously and injectively encode its own currently executing transition state alongside external inputs inside the single concurrent output array produced by that transition; moreover, [Argued] public epistemic observation operates under three revisable Friedman Tier-(ii) constitutive conditions—a Situated Horizon Postulate (A1), Intersubjective Frame Parity (A2), and Demarcated Dissipative Registration (A3).**',
      'To maintain strict editorial clarity and avoid conflating operational hardware theorems with modal or phenomenological necessities, the argument is organized across a **Four-Level Proof Architecture**: **Level I (Operational & Finite-Capacity Limits, §1)** proves `Theorem 1` (`NSOE`) across single-buffer and `k`-stage arbiter hardware under closed-loop `Def. 1`; **Level II (Transcendental & Self-Model Necessity, §§2, 4–5)** derives `Lemma 2.1` for **Kriegel** same-order self-representation and pairs **Husserl**’s retentional lag with **Sider**’s one-step intra-stage shift; **Level III (Actualist Modal–Temporal Semantics, §§10, 13 & Appendix A)** establishes `Theorem 3.1` for partial-order `S4H-TI` soundness, `BF/CBF` blocking, and three-condition independence `{A1, A2, A3}` via non-circular derivations (`no hidden P4 regress premise`); and **Level IV (Physical, AQFT & Categorical Invariance, §§3, 10–12 & Appendix A)** fixes binary (`d = 2`) `Helstrom–Englert` complementarity, model-relative split collars (**Fewster & Verch 2020** vs. **Doplicher & Longo 1984**), ensemble **Seifert (2012)** dissipation, and non-full `F_C : C → Σ_Obs` functors (**Theorem A.2**). Every major claim is tagged explicitly as **[Proven]**, **[Argued]**, or **[Conjectured]**, locating *"where"* the observer stands—topological horizon `H_o`, collar `B_o`, and active update interval `I_now`—while reducing *"who"* to the deictic locus of those operations without claiming to explain conscious qualia.',
      'The article proceeds in six sections (**§§1–14**) plus two concise appendices: **Section 1 (§§1–3)** upgrades **Definition 1 (`Obs_phys`)** to exclude inert mineral and chemical fossils (`Trace_phys`), proves **Theorem 1 (`NSOE`)** for single-stage and multi-buffered systems while addressing **Sider (2001)** stage theory and analytic self-model competitors (**Metzinger**, **Kriegel**, **Zahavi**, **Rosenthal**), and separates **Theorem 1** rigorously from **Friedman Tier-(ii)** framework conditions **`A1–A3`**; **Section 2 (§§4–6)** engages **Kant**, **Husserl**’s retention-based reflection objection, **Sartre**, **Merleau-Ponty**, **Heidegger** (`E1`), and counter-systematic limits (**Henry**, **Levinas**, **Marion**, `E2–E3`); **Section 3 (§§7–9)** pairs primary Indian sources (**Dignāga**, **Dharmakīrti**, **Candrakīrti**, **Śaṅkara**, **Vidyāraṇya**), **Zhuangzi**, and standpoint epistemology (**Haraway**, **Harding**, **Fricker**, **Longino**) with an explicit qualitative coding rubric (**Table 4**) and the **Hard Problem** boundary; **Section 4 (§§10–11)** condenses the varying-domain `S4H-TI` model structure, **Fewster–Verch** vs. **Doplicher–Longo** AQFT qualifications, **Rovelli**’s stable facts, and illustrative empirical boundary benchmarks (`C1–C4`); **Section 5 (§§12–13)** evaluates autopoiesis, **Friston** Markov blankets, structural realism (`F_C : C → Σ_Obs`), and the three-model independence ledger (`M_~A1..M_~A3`, **Table 10**); and **Section 6 (§14)** resolves key objections.'
    ],
    subsections: [
      {
        number: '1',
        title: 'Closed-Loop Definition 1 (Excluding Fossils) and Non-Trivial Theorem 1 (NSOE)',
        epistemicFocus: '[Argued] Closed-loop resettable Def. 1 excluding rocks, ice cores & film with Chernoff δ/2 rationale; [Proven] Non-trivial Theorem 1 (NSOE) with Trans_o, lossy-compression contrast, multi-buffer arbiter Trans_o^{(mux)}, Wolpert (2008), MacKay (1956), Rosen (1991), Rössler (1987), Hofstadter (1979); Sider (2001) one-step lag',
        paragraphs: [
          '### 1.1 Three Observer Senses and Closed-Loop Definition 1 (Why Rocks, Ice Cores, and Film Fail)\nPhilosophical confusion spreads rapidly when discussions conflate **(1) `Obs_ep`** (an epistemic agent forming reportable beliefs), **(2) `Obs_phys`** (a physical measuring system acquiring retrievable records), and **(3) `Obs_bio`** (an autopoietic organism sustaining metabolic organization). Our pre-axiomatic **Definition 1 (`Obs_phys`)** intentionally omits peer parity (**A2**) so parity remains a substantive thesis for public science rather than a definitional tautology. Naive formulations that characterize observers solely by differential coupling (`D_TV ≥ δ`) and two-time persistence (`t₁ < t₂`, `≥ δ/2`) inadvertently admit **remanent magnetization in basalt rocks, trapped atmospheric bubbles in glacial ice cores, and silver-halide photographic film**—all of which preserve discriminable environmental states across centuries.',
          'We therefore separate inert records (**`Trace_phys`**) from **closed-loop resettable observers (`Obs_phys`)** **[Argued]**. A localized physical subsystem `o` embedded in environment `E` is a *minimal physical observer (`Obs_phys`)* iff across distinct external distributions `e₁, e₂ ∈ States(E)` and times `t₁ < t₂` (`t₂ − t₁ ≥ τ_pers > 0`): **(i) Coupling Distinguishability:** induced register states satisfy total-variation separation `D_TV(ρ_o(e₁, t₁), ρ_o(e₂, t₁)) ≥ δ > 0`; **(ii) Persistent Retrieval:** under readout `M`, output remains distinguishable above baseline noise at `t₂` (`D_TV(M(ρ_o(e_k, t₂)), ρ_base) ≥ δ/2`); **and (iii) Closed-Loop Resettable Transduction:** `o` implements a driven feedback return map `Reset : States(Σ_o) → ρ_base` restoring readiness for subsequent cycles `e′ ∈ States(E)` across active control loop `I_now`. Why precisely `δ` and `δ/2`? By Helstrom single-shot discrimination (`P_succ = ½(1 + D_TV)`) and Chernoff error bounds (`P_err ≤ exp(-n D_TV² / 2)`), requiring initial separation `δ` and tolerating up to `50%` SNR/relaxation attenuation (`≥ δ/2`) guarantees strictly above-chance discrimination (`P_succ(t₂) ≥ ½ + δ/4`) over channel noise. Under condition `(iii)`, **magnetized basalt, ice cores, photographic film, and printed books are passive environmental traces (`Trace_phys`), not observers**, because they undergo one-shot physical fixation without driven internal reset–readout loops. Consistent with **Kim (1998)**, `Obs_phys` posits zero downward anti-physical forces: register dynamics supervene directly on microphysics.',
          '### 1.2 Formal Statement and Proof of Theorem 1 (NSOE): Beyond Pigeonhole & Pipelining\nTo show that Non-Simultaneous Operational Exclusion (`NSOE`) is neither a trivial pigeonhole platitude nor defeated by pipelined hardware or ordinary lossy compression, we establish explicit structural bounds (**MacKay 1956; Hofstadter 1979; Rössler 1987; Rosen 1991; Breuer 1995; Wolpert 2008**). Call an internal representation inside `Σ_o` **exhaustive** over domain `Ω` iff it induces a partition at least as fine as every observable distinction in `Ω` (i.e., `f(ω₁) = f(ω₂) ⇒ ω₁ ~_obs ω₂`, preserving injective equivalence classes across `Ω`), and **simultaneous** over interval `I_now = [t₁, t₂]` iff the encoded representation resides in `Σ_o(t₂)` completed by the end of the very same update step `Trans_o(I_now) : States(E × Inside_o) × State(Trans_o) → States(Σ_o)` whose active transition it characterizes.',
          '**Why NSOE Differs from Lossy Self-Description:** Ordinary lossy self-models discard redundant geometric micro-details (say, wire gauge or photon counts) intentionally so a finite robot can track its torso pose. By contrast, **Theorem 1** proves **[Proven]** that no bounded observer `o` can construct an *injective macro-equivalence indicator* over the joint active transition `(e, s_in, τ_act) ∈ States(E × Inside_o) × State(Trans_o)` concurrently inside the register state `Σ_o(t₂)` output by that transition. Whenever `|States(Σ_o)| ≥ 2` leaves at least one register bit encoding external stimulus `e ∈ {e₁, e₂}` alongside active mechanism `τ_act ∈ State(Trans_o)`, two strictly distinct active transitions (`(e₁, τ_A) ≠ (e₂, τ_B)`) or self-referential diagonal configurations (**Wolpert 2008**, Theorem 2; **Breuer 1995**) must collide onto identical register strings `Σ_o(t₂)`. Unlike **Gödel/Turing/Kleene** arithmetic diagonalization (**Turing 1936; Kleene 1938**), which limits *syntactic proof predicates*, **Theorem 1** bounds *physical causal inference devices* operating under finite state capacity.',
          '**Pipelined, Double-Buffered, and Multi-Register Systems:** Suppose an engineer builds a ping-pong observer with two alternating registers `(Σ_A, Σ_B)`: during `I₁`, `Σ_A` records world input while `Σ_B` stays idle; during `I₂`, a supervisory multiplexer/arbiter **`Trans_o^{(mux)}`** copies and compresses `Σ_A(t₁)`’s completed transition into `Σ_B(t₂)` while `Σ_A` resets. **Crucially, `Σ_B(t₂)` CAN faithfully store `Σ_A(t₁)`’s completed prior transition.** Yet **Theorem 1** does not collapse: it **shifts directly to the live composite arbiter transition `Trans_o^{(mux)}(I₂)`** routing between `Σ_A`, `Σ_B`, and `E`. That currently executing multiplexer/routing cycle faces the exact same cardinality obstruction—no subset of `(Σ_A(t₂), Σ_B(t₂))` updated by `Trans_o^{(mux)}(I₂)` can simultaneously encode both `E(t₂)` and `Trans_o^{(mux)}(I₂)` exhaustively without infinite hardware expansion or a further unrepresented meta-cycle `I₃`.',
          '### 1.3 Temporal Stages (Sider 2001) and Three Senses of Absence\nUnder four-dimensional stage theory (**Sider 2001**), an earlier temporal stage `o(t₀)` *can* be represented accurately by a distinct later stage `o(t₂)` (`rep(o) ≠ o`), shrinking cross-temporal NSOE strictly to a **one-step / intra-stage arbiter lag** across `I_now`. Taking Sider seriously shows why that minimal one-step lag remains philosophically decisive: **(1)** within `I_now`, Breuer–Wolpert limits bar live simultaneous self-exhaustive encoding; **(2)** cortical integration binds ~100–300 ms of immediately retained past micro-stages (`Ret_o`) while the live synthesis loop slips ahead; and **(3)** this residual blind spot recurs identically across phenomenology, quantum cuts, and cybernetic re-entry. To preclude equivocation, we keep three senses of absence apart: **(a) Epistemic/Operational Absence (`NSOE`)** (concurrent exclusion of `Trans_o(I_now)`), **(b) Ontological Absence** (non-dualistic physical supervenience per **Kim 1998**), and **(c) Phenomenological Absence** (pre-reflective awareness not appearing to itself as a third-person perceptual object).'
        ],
        theoremBox: {
          kind: 'Theorem',
          number: '1',
          title: 'Closed-Loop Observers (Def. 1) & Non-Simultaneous Operational Exclusion (NSOE) [Proven / Argued]',
          statement: 'Def. 1 [Argued]: Obs_phys requires coupling D_TV ≥ δ, retrieval ≥ δ/2 at t₂ ≥ t₁ + τ_pers, and closed-loop feedback Reset : States(Σ_o) → ρ_base (excluding inert rocks, ice cores, and film). Theorem 1 [Proven]: For any bounded observer (single-register or multi-buffered) executing Trans_o^{(mux)}(I_now) : States(E × Inside_o) × State(Trans_o^{(mux)}) → States(Σ_o), if |States(Σ_o)| is finite and at least two world states remain discriminable, Σ_o(t₂) cannot be both exhaustive and simultaneous with respect to Trans_o^{(mux)}(I_now); on stage theory (Sider 2001), cross-time exclusion shrinks to this intra-stage arbiter lag.',
          proofSteps: [
            '1. [Single-Buffer Bounds]: Faithful simultaneous encoding of E × Inside_o × State(Trans_o) requires cardinality ≥ |E| · |Inside_o| · |Trans_o| > |Σ_o| whenever |E| ≥ 2 and |Trans_o| ≥ 2 (Wolpert 2008).',
            '2. [Diagonalization]: Even over macro-equivalence partitions, Breuer (1995) constructs two distinct joint observer–environment configurations yielding identical internal readout distributions M_o(W₁) = M_o(W₂).',
            '3. [Multi-Buffer Shift]: Adding backup register Σ_B allows Σ_B(t₂) to record completed stage Σ_A(t₁), shifting the cardinality obstruction identically onto the live concurrent dispatcher Trans_o^{(mux)}(I₂).'
          ],
          sourceNote: 'Proven from explicit finite-state assumptions following MacKay (1956), Rosen (1991), Breuer (1995), and Wolpert (2008).'
        }
      },
      {
        number: '2',
        title: 'Primary Dialogue: Metzinger, Kriegel & Zahavi, and Rosenthal on Self-Models',
        epistemicFocus: '[Argued] What This Study Does Not Claim; deep primary-text engagement with Metzinger (2003), Kriegel (2009), Zahavi (1999; Gallagher & Zahavi 2021), and Rosenthal (2005); introspection & illusionism',
        paragraphs: [
          '### 2.1 Explicit Scope Boundaries (What This Study Does Not Claim)\nBefore engaging analytic theories of self-consciousness, we state four negative boundaries: **(1)** We do **not** solve **Chalmers’s (1995, 1996)** *Hard Problem of Consciousness*; **NSOE** and **A1–A3** characterize functional and structural constraints on physical/epistemic registration, not why neural transitions feel qualitative. **(2)** We do **not** derive phenomenal consciousness or biological life from modal axioms. **(3)** We do **not** invent a novel quantum interpretation, nor claim our framework adjudicates between standard QM, Bohmian mechanics, and Everettian branching experimentally (**§11**). **(4)** We reject readings identifying *"who"* the observer is with qualitative subjectivity: structurally, *"who"* denotes only the non-objectifiable deictic locus enacting a situated transition loop.',
          '### 2.2 Depth Engagement: Metzinger, Kriegel & Zahavi, and Rosenthal\nRather than surveying dozens of authors superficially, our account stands or falls against four primary analytic interlocutors (**Gallagher 2000; Bermúdez 1998** providing ecological sensorimotor context alongside **Shoemaker 1968** and **Evans 1982** on immunity to error through misidentification). **(1) Thomas Metzinger (*Being No One*, 2003; Blanke & Metzinger 2009):** On Metzinger’s *Self-Model Theory of Subjectivity* (`SMT`), *"nobody ever was or had a self"*; what appears as an inner witness is a *Phenomenal Self-Model (`PSM`)* rendered **phenomenally transparent** because earlier sub-personal vehicle stages remain inaccessible to introspective attention (**Metzinger 2003**, pp. 163–165, 299–303; cf. **Dennett 1991, 1992** on the self as a center of narrative gravity). **Agreement:** `SMT` and **NSOE** converge on why observers mistake representational outputs `rep(o)` for direct self-presence and why naive introspection routinely confabulates (**Schwitzgebel 2008; Frankish 2016**). **Targeted Disagreement:** Metzinger treats vehicle opacity and transparency largely as contingent biological neuro-computational adaptations, whereas **Theorem 1 (`NSOE`)** establishes that *some* non-simultaneous operational blind spot on concurrent transitions `Trans_o(I_now)` holds structurally for *every* bounded physical observer—including artificial closed-loop agents—independently of mammalian cortex.',
          '**(2) Uriah Kriegel (*Subjective Consciousness*, 2009) & Dan Zahavi (*Self-Awareness and Alterity*, 1999; Gallagher & Zahavi 2021):** Zahavi defends irreducible pre-reflective *mineness* (*for-me-ness*) given concurrently in experience without reflection, while Kriegel formalizes *same-order self-representationalism*: a conscious mental state `M` simultaneously represents an external object focally and represents itself peripherally (`M` represents `M*`) via an intrinsic constitutive part–whole architecture (**Kriegel 2009**, pp. 101–128). **Targeted Diagnosis:** We reject earlier shortcuts that equated Zahavi’s *mineness* with physical KL entropy gradients: dissipation tracks thermodynamic directionality, not qualitative *for-me-ness*. Against **Kriegel’s** strong *same-order self-representation*, **Theorem 1** imposes a crisp dilemma: either the peripheral self-monitoring component is genuinely *lossy/coarse* (representing a structural proxy `rep(o)` or immediately retained `t − Δt` phase rather than exhaustive live transition `Trans_o(I_now)`), which **coheres with NSOE**, or it claims simultaneous complete self-representation within one capacity-bounded register, which violates **Theorem 1** unless mental self-intimacy sits outside finite physical encoding altogether.',
          '**(3) David M. Rosenthal (*Consciousness and Mind*, 2005):** Under **Higher-Order Thought (`HOT`)** theory (**Rosenthal 2005**, Ch. 1–2), a first-order state `M₁` becomes conscious only when targeted by a numerically distinct, non-inferential higher-order thought `M₂`, allowing even targetless higher-order misrepresentation. Notice the exact alignment and divergence with **NSOE**: **HOT preserves non-simultaneous numerical separation** (`M₂ ≠ M₁`), escaping Theorem 1’s concurrent self-encoding collision without homuncular regress; yet whereas HOT restricts conscious status purely to extrinsic third-order targeting (`M₂`), **Theorem 1 + A3** explains why even single-level autonomous cyclic observers exhibit an operational lag on `Trans_o(I_now)` before explicit higher-order belief formation occurs (**Table 1**).'
        ],
        theoremBox: {
          kind: 'Lemma',
          number: '2.1',
          title: 'Self-Representation Dilemma for Same-Order Consciousness [Proven under Finite Hardware]',
          statement: 'For any same-order self-representational architecture (Kriegel 2009) implemented by a bounded closed-loop system o whose live transition Trans_o(I_now) updates a composite array Σ_o(t₂) = (Σ_focal, Σ_periph), exactly one horn holds: (i) peripheral self-monitoring Σ_periph encodes a coarse/retained proxy rep(o) strictly coarser than Trans_o(I_now) (consistent with NSOE), or (ii) exhaustive simultaneous self-encoding forces a Breuer–Wolpert collision unless self-intimacy sits outside finite state capacity.',
          proofSteps: [
            '1. Decompose output register Σ_o(t₂) into focal external array Σ_focal and peripheral self-monitoring sub-array Σ_periph.',
            '2. Because focal world discrimination preserves |E| ≥ 2 distinct external alternatives, |Σ_focal| ≥ 2 and |Σ_periph| < |Σ_o| ≤ |E|·|Inside_o|·|Trans_o|.',
            '3. Hence Σ_periph cannot be both exhaustive over Trans_o(I_now) and lossless concurrently without overflowing bounded hardware (NSOE Lemma 2.1).'
          ],
          sourceNote: 'Addresses Kriegel (2009) same-order self-representation and Zahavi (1999) pre-reflective awareness without conflating functional opacity with phenomenal qualia.'
        }
      },
      {
        number: '3',
        title: 'Theorem 1 vs. Three Revisable Tier-(ii) Conditions (A1–A3)',
        epistemicFocus: '[Argued] Resolving Friedman Tier-(ii) vs Theorem 1; keeping formal vs framework conditions separate; Postulate A1 (Breuer/Wolpert); A2 for public science vs solitary Def. 1; A3 three senses disentangled (τ_⊥, average ⟨Σ_tot⟩ ≥ 0 + Landauer erasure, cognitive TBW)',
        paragraphs: [
          '### 3.1 Separating Formal Theorem 1 from Three Friedman Tier-(ii) Framework Conditions\nCareless formulations risk conflating a **falsifiable empirical hypothesis** with **Michael Friedman’s (2001, 2008)** *relativized a priori* constitutive principles (`Tier ii`). In Friedman’s three-tiered architecture, Tier `(i)` supplies formal mathematical syntax (`S4H-TI`, Allen interval algebra), Tier `(ii)` stipulates **revisable constitutive principles** defining what counts as an addressable observation framework, and Tier `(iii)` evaluates empirical propositions inside that coordinated framework. Crucially, Friedman-style **Tier-(ii) principles are *not* falsified by a single isolated laboratory measurement**; rather, as when Einstein’s equivalence principle superseded Newtonian absolute space under cumulative theoretical and experimental strain, Tier-(ii) frameworks undergo *structural replacement under paradigm pressure*. We therefore reserve **Theorem 1 (`NSOE`)** strictly as a **proven formal mathematical-physical limit** under finite-register assumptions, while positioning **`{A1, A2, A3}`** unambiguously as three **revisable Tier-(ii) constitutive conditions** for public epistemic observation (**Eq. (1)**). Against **Quine’s (1951)** holistic flattening of framework rules into ordinary empirical beliefs, **Friedman (2001)** shows why calibration protocols (`A1–A3`) must stand logically prior to interpreting laboratory outcomes, while remaining openly revisable.',
          '### 3.2 Justifying Each Condition: Postulate A1, Public Parity A2, and Three Senses of A3\nWhy postulate **`A1–A3`** explicitly rather than resting with **Definition 1**? **(1) `A1` (Situated Horizon Postulate):** We explicitly label **`A1` a Tier-(ii) postulate** motivated physically by **Breuer (1995)** and **Wolpert (2008)** subsystem bounds (**Theorem 1**), avoiding circular derivations that smuggle self-encoding denials into hidden premises (**Appendix A**). Against external-world skepticism (**Putnam 1981**), `A1–A2` regulate intra-framework objectivity rather than refuting Cartesian or brain-in-a-vat scenarios deductively. **(2) `A2` (Intersubjective Frame Parity):** Because Definition 1 excludes parity, an isolated detector (**`M_~A2`**) is a genuine solitary `Obs_phys`. However, **epistemic science (`Obs_ep`)** requires **`A2` (`Equiv_inv`)** so overlapping observers can calibrate instruments covariantly and separate shared external invariants from private drift—while confronting **Harding’s (1991)** strong-objectivity challenge on social power asymmetries (**§7**).',
          '**(3) `A3` (Demarcated Dissipative Registration) — Disentangling Three Conflated Senses:** Consolidating localized cut boundaries (`B_o`) with finite-duration registration preserves strict three-axiom minimality (`{A1, A2, A3}`). Within `A3`, three fundamentally distinct notions must never be collapsed: **(i) Kinetic Quantum Speed-Limit Duration (`τ_⊥ > 0`)**: Transitioning an internal pointer between orthogonal states under finite energy spread `ΔE` requires `τ_⊥ ≥ max(πħ/2ΔE, πħ/2(E − E₀)) > 0` (**Mandelstam & Tamm 1945; Margolus & Levitin 1998**), explaining physically why zero-width instants `[t, t]` cannot register change; **(ii) Cycle-Averaged Stochastic Entropy Production (`⟨Σ_tot⟩ ≥ 0`)**: Following **Seifert (2012)** and **Parrondo, Horowitz & Sagawa (2015)**, individual stochastic trajectories can fluctuate negatively (`Σ_tot < 0`)—the fluctuation theorem guarantees non-negative entropy production **`⟨Σ_tot⟩ ≥ 0` *only on ensemble average***. Furthermore, logically **recording/copying information can be thermodynamically reversible** (`Q → 0`), whereas **Landauer’s (1961)** bound `Q ≥ k_B T ln 2` constrains the irreversible **erasure/`Reset` step** required by Def. 1’s closed cyclic operation; and **(iii) Phenomenal/Cognitive Integration Breadth (`TBW ~ 100–300 ms`)**: Human temporal binding reflects recurrent cortical dynamics rather than microphysical speed limits or Landauer heat.'
        ],
        equation: {
          label: '(1)',
          unicodeHtml: 'Obs<sub>ep</sub>(o)  ⇒<sub>Tier-(ii)</sub>  A1 (Situated Horizon) ∧ A2 (Public Frame Parity) ∧ A3 (Demarcated Cyclic Registration)',
          caption: 'Three independent Friedman Tier-(ii) constitutive conditions for public epistemic observation.',
          plainMeaning: 'Theorem 1 establishes operational non-simultaneity from finite capacity, while A1–A3 function as revisable constitutive conditions for situated, publicly calibrated, closed-loop cyclic observers.'
        }
      }
    ]
  },
  {
    id: 'chapter-2',
    number: 2,
    kicker: 'Section 2 · Husserl, Phenomenological Horizons, and Limit Challenges (§§4–6)',
    title: 'Transcendental Horizons, Retention-Based Reflection, and Counter-Systematic Limits',
    epigraph: '“The subject does not belong to the world: rather, it is a limit of the world.” — Ludwig Wittgenstein, Tractatus Logico-Philosophicus (5.632)',
    pullQuote: 'Husserlian retention-based reflection presses NSOE hardest, Sartre clears away internal Ego homunculi, Heidegger stays outside scoring (E1), and Henry, Levinas, and Marion mark explicit theoretical outer limits (E2–E3).',
    leadSummary: 'Deep primary-text engagement with Husserl (Hua X, Hua XXXIII, Hua I) alongside Kant (Strawson/Brook), Sartre, Merleau-Ponty, Heidegger (E1 exclusion), and genuine boundary challenges from Henry, Levinas, and Marion (E2–E3), plus Foucault (1977/1980) dispositif.',
    chapterIntro: [
      'Phenomenology analyzed non-objectifiability long before subsystem inference theorems existed (**Figure 2**, **Tables 2–3**). Yet rather than collapsing Continental thinkers into physics, Sections 4–6 highlight substantive disagreements: **Husserl’s** retention-based reply to infinite regress, **Sartre’s** externalized Ego, **Heidegger’s** refusal of ontic measurement cuts (`E1`), and **Henry’s**, **Levinas’s**, and **Marion’s** outer boundaries (`E2–E3`).'
    ],
    subsections: [
      {
        number: '4',
        title: 'Primary Engagement: Husserl’s Retention-Based Reflection, Kant, and Paarung',
        epistemicFocus: '[Argued] Kant Paralogisms + P. F. Strawson (1966) & Brook (1994); close primary reading of Husserl (Hua X / Hua XXXIII / Hua I) on retention-based reflection vs NSOE',
        paragraphs: [
          '**Immanuel Kant** (**1781/1787/1998**, B131–158, A341/B399–B432; **Ameriks 2000; Longuenesse 1998**; cf. **Descartes 1641/1984**) separates the formal unifying function *"I think"* from both substantial Cartesian *res cogitans* and objects of empirical inner sense. As **P. F. Strawson (1966)** (*The Bounds of Sense*) and **Andrew Brook (1994)** (*Kant and the Mind*) reconstruct Kant’s Transcendental Deduction, apperception operates *non-ascriptively*: it binds representations across a horizon without picking out a simple inner object inside inner sense—avoiding the Fourth Paralogism just as **Theorem 1** separates live framing (`Trans_o`) from intra-register traces `rep(o)`.',
          '**(4) Edmund Husserl (*Hua X* 1966/1991; *Hua XXXIII* 2001; *Hua I* 1931/1960; *LI V* 1900–1901/2001; *Ideas I* §57 1913/2014):** Husserl raises the deepest phenomenological challenge to **NSOE**. In *On the Phenomenology of the Consciousness of Internal Time* (*Hua X*, §§11–16, Appendix IX) and the *Bernau Manuscripts* (*Hua XXXIII*), Husserl explains how inner consciousness avoids infinite regress without blind darkness: primal impression (`Urimpression`) continuously modifies into **primary retention (`Retention`)** anchored inside an extended *living present*, allowing subsequent **reflection** to grasp the *just-elapsed* constituting flow phase (`t − Δt`) directly (**Dainton 2000**). Does Husserlian retention-reflection refute **NSOE**? On the contrary, reading **Hua X** closely *sharpens* the exact operational locus of **Theorem 1**: **Husserl himself emphasizes that reflection grasps the constituting act only in its immediately *retained*, modified (*retentional*) phase, never capturing the live primal upsurge *as an object at its exact punctual origin without turning that origin into a just-past datum (`rep(o)`)** (`Hua X`, Appendix IX). Mapping **Allen’s (1983)** temporal overlap `Overlaps(Ret_o, I_now)` and `Meets(I_now, Prot_o)` (**A3**) captures this temporal thickness structurally without conflating intentional retention with physical bit registers, while *Fifth Cartesian Meditation* (*Hua I*, §§49–58) grounds objective reality in **`Paarung`** (associative pairing across embodied *Nullpunkte*), exemplifying **A2** calibration.'
        ]
      },
      {
        number: '5',
        title: 'Sartre’s Transcendent Ego, Merleau-Ponty’s Chiasm, and Heideggerian Exclusion (E1)',
        epistemicFocus: '[Argued] Sartre Ego as transcendent object; Merleau-Ponty écart; Heidegger omitted from Table 4 per Exclusion E1',
        paragraphs: [
          '**Jean-Paul Sartre’s** *The Transcendence of the Ego* (**1936/1957**) rules out attributing an internal hidden homunculus to pre-reflective awareness: for Sartre, the Ego (`I` and `Me`) stands *out in the world* as a transcendent constituted unity, whereas pre-reflective consciousness is non-positional (*conscience (de) soi*). Sartre converges with phenomenological absence without inside-the-head spectators: awareness stays non-objectifying (`non-thétique`) toward its active enacting phase.',
          '**Maurice Merleau-Ponty** (**1945/2012; 1964/1968**) embodies that asymmetry in the **chiasmic *écart***: when one hand touches the other touching an object, active touching and passive touched alternate across an unclosable temporal–spatial fold, paralleling **A3** boundary demarcation. Conversely, **Martin Heidegger** (**1927/1962; 1987/2001**) places *Dasein*’s existential clearing (*Lichtung*) prior to explicit subject–object *Vorhandenheit* measurement cuts (`Cut(w,o)`). Under **Scope Exclusion E1**, we **deliberately omit Heidegger from Table 4 numerical/Boolean scoring**, acknowledging fundamental ontology as outside axiomatic measurement framing.'
        ]
      },
      {
        number: '6',
        title: 'Boundary Challenges (Henry, Levinas, Marion) and Qualified Post-Structuralist Parallels',
        epistemicFocus: '[Argued] Aligning Henry (✗ A1, ✗ A2), Levinas (E2) & Marion (E3) with Table 4; Derrida analogy qualified; Foucault (1977/1980) dispositif, Lacan, Deleuze, Nancy',
        paragraphs: [
          'Rigorous comparative work must mark where interlocutors break from the framework rather than smoothing dissent away. **Michel Henry (1963/1973)** locates primal *auto-affection* in worldless immanent Night completely independent of intentional horizon representation (`✗ A1`) and world-mediated translation (`✗ A2`)—coded accordingly as `(✗, ✗, partial)` in **Table 4**, matching his explicit rejection of external horizon parity (**Scope Exclusion E2**). **Emmanuel Levinas (1961/1969, 1974/1981)** grounds ethics in the asymmetrical *Face of the Other*, rejecting egalitarian reciprocity (**`✗ A2`**) and conceptual containment (**`✗ A3`**, **E2**). **Jean-Luc Marion’s (1997/2002)** *saturated phenomenon* exceeds finite horizon capacity (**`✗ A3`**, **Scope Exclusion E3**). **Table 3** and **Table 4** preserve these divergences explicitly.',
          'Among post-structuralist accounts, **Jacques Derrida’s** (*La voix et le phénomène*, **1967**, Ch. 5) analysis of *différance* dismantling punctual *Augenblick* presence offers an explicit **conceptual analogy**—not textual identity—to **A3** non-punctual integration intervals. Similarly, **Michel Foucault’s (1977/1980)** *dispositif* (`A1/A3` historical–institutional apparatus), **Jacques Lacan’s (1966/2006, 1973/1978)** barred `$` and unassimilable *objet a* (`A3` remainder), **Gilles Deleuze’s (1968)** passive temporal synthesis (`A3` asymmetry), and **Jean-Luc Nancy’s (1996/2000)** plural *être-avec* (`A2` co-exposition) enrich historical and symbolic context without substituting for formal semantics (**Wittgenstein 1921/1922**).'
        ]
      }
    ]
  },
  {
    id: 'chapter-3',
    number: 3,
    kicker: 'Section 3 · Comparative Asian Texts, Standpoint Theory, and Hard Problem Limits (§§7–9)',
    title: 'Primary Indian and Daoist Sources, Standpoint Critique, Rubric Discipline, and the Hard Problem',
    epigraph: '“Situated knowledges require that the object of knowledge be pictured as an actor and agent, not as a screen or a ground or a resource.” — Donna Haraway (1988, p. 592)',
    pullQuote: 'Candrakīrti’s Madhyamakāvatāra dismantles Dignāga’s simultaneous svasaṃvedana, Śaṅkara and Vidyāraṇya articulate non-bounded sākṣin outside Table 4 alignment, Harding presses A2 calibration, and structural axioms leave qualia untouched.',
    leadSummary: 'Adds primary Indian citations (Candrakīrti Madhyamakāvatāra & Prasannapadā; Śaṅkara Upadeśasāhasrī; Vidyāraṇya Pañcadaśī) alongside Dignāga/Dharmakīrti (Dunne 2004), Zhuangzi, Harding/Haraway/Fricker/Longino; fixes 32-row Table 4 with explicit coding rubric and zero statistical counts; honors Chalmers’s Hard Problem.',
    chapterIntro: [
      'Genuine cross-traditional dialogue requires primary textual precision rather than sweeping summaries. Section 3 examines South Asian debates between *svasaṃvedana*, Prāsaṅgika Madhyamaka, and Advaita *sākṣin* alongside Daoism and feminist standpoint critique (§7), specifies our **32-row qualitative rubric** (**Table 4**, §8), and clarifies the **Hard Problem** boundary (§9).'
    ],
    subsections: [
      {
        number: '7',
        title: 'Primary Indian Debates (Dignāga, Candrakīrti, Śaṅkara, Vidyāraṇya), Zhuangzi, and Standpoint Critique',
        epistemicFocus: '[Argued] Primary Indian sources (Candrakīrti c. 600 CE/1979, 1989; Śaṅkara c. 780 CE/1979; Vidyāraṇya c. 1380 CE/1967) + Dignāga/Dharmakīrti (Dunne 2004); Zhuangzi; Harding (1991) critique of neutral A2 parity; Haraway, Longino, Fricker',
        paragraphs: [
          'Classical South Asian epistemology staged an explicit debate paralleling **Theorem 1 (`NSOE`)** vs. same-order self-intimacy (**Kriegel 2009**). In **Yogācāra**, **Dignāga (c. 500 CE/1968**, *Pramāṇasamuccaya* Ch. 1) and **Dharmakīrti** (*Pramāṇavārttika*, *Pratyakṣa*; **Dunne 2004; Arnold 2005; Kellner 2010**) defend **`svasaṃvedana`** (*reflexive self-awareness*): like a lamp illuminating both jar and itself simultaneously without a second lamp, cognition apprehends itself non-dually *during* object cognition. **Candrakīrti’s Prāsaṅgika Madhyamaka** mounts a devastating textual critique in both ***Madhyamakāvatāra* (c. 600 CE/1989**, VI.72–77) and ***Prasannapadā* (c. 600 CE/1979**, Ch. 1): invoking irreflexivity—just as a sword blade cannot cut itself and a fingertip cannot touch itself—**Candrakīrti** denies that cognition exercises an intrinsic simultaneous self-grasping act (*svabhāva*), treating reflexive self-knowledge instead as conventional retrospective dependence (**Garfield 1995; Westerhoff 2009**). Notice how **Candrakīrti’s irreflexivity converges structurally with NSOE (`Theorem 1`)** on operational self-encoding, while leaving phenomenal luminosity live (**Williford 2006**).',
          'In **Advaita Vedānta**, **Śaṅkara’s *Upadeśasāhasrī* (c. 780 CE/1979**, Prose & Verse Ch. 12–18) and **Vidyāraṇya’s *Pañcadaśī* (c. 1380 CE/1967**, Ch. 10 *Nāṭakadīpa*, "Lamp on the Stage") analyze **`sākṣin`** (*pure witness-consciousness*): unlike empirical mental modifications (*vṛtti*) subject to birth, decay, and situated limits, *sākṣin* is presented as an invariant, non-bounded witnessing light illumining both presence and absence of cognitive fluctuations without occupying any cut `B_o` (`✗ A1`, `✗ A2`, `✗ A3`, **Scope Exclusion E3**; **Thompson 2020**). Separately, in Daoism, **Zhuangzi (c. 300 BCE/2013**, Ch. 2 *Qiwulun*) diagnoses how indexical `shi/fei` discriminations hinge on shifting perspectival pivots lacking any external cosmic arbiter (`✓ A1`, `✓ A2`, `partial A3`). **Unmerging Advaita and Zhuangzi in Table 4 preserves their distinct philosophical commitments.**',
          '**Standpoint Challenge to Neutral A2 Parity:** Feminist and social epistemology exposes a deep stress inside **`A2` (`Equiv_inv`)**. **Donna Haraway (1988)** and **Sandra Harding (1991)** (*strong objectivity*) argue against **Nagel’s (1986)** neutral *"view from nowhere"* that starting inquiry from marginalized social locations detects hidden calibration biases invisible to dominant stations—generating an **epistemic asymmetry** prior to clean translation parity (`A2`). Rather than ignoring Harding’s asymmetry, **A2** reconciles it procedurally through **Helen Longino’s (1990)** institutional norms of *transformative criticism* and **Miranda Fricker’s (2007)** diagnosis of *testimonial and hermeneutical injustice*: mathematical `Equiv_inv` defines the *post-calibration symmetry condition* once shared standards are secured, whereas Harding and Fricker identify the *social–epistemic asymmetries* that block marginalized observers from entering calibrated `Overlap(o, o′)` fairly in the first place.'
        ]
      },
      {
        number: '8',
        title: 'Qualitative Rubric and Integrity of the Unmerged 32-Row Matrix (Table 4)',
        epistemicFocus: '[Argued] Explicit coding rubric (✓, partial, ✗) for 32 unmerged rows across 3 conditions {A1, A2, A3} without statistical tallying',
        paragraphs: [
          '**Table 4** evaluates **32 explicitly unmerged philosophical, physical, and systems positions** across **`{A1, A2, A3}`** under one transparent author-coded rubric: **`✓`** denotes explicit structural commitment to that Tier-(ii) condition inside the cited primary texts; **`partial`** denotes a structural analogue accompanied by explicit tension or an unthematized layer (e.g., Kant lacking physical dissipation or Friston lacking active metabolic reset); and **`✗`** denotes explicit theoretical rejection (`Henry` rejecting `A1/A2`, `Levinas` rejecting `A2/A3`, `Marion` rejecting `A3`, `Advaita` rejecting `A1–A3`, `RBW` rejecting `A3` dynamic duration). Each classification directly mirrors primary-text analyses: **(1)** **Henry** is coded `(✗, ✗, partial)` matching §6; **(2)** **Advaita (`✗, ✗, ✗`)** and **Zhuangzi (`✓, ✓, partial`)** occupy separate rows; **(3)** **Maturana–Varela (`✓, ✓, ✓`)** and **Friston (`✓, ✓, partial`)** occupy separate rows; and **(4)** **Heidegger** remains excluded (`E1`). All entries reflect interpretive philosophical judgment rather than statistical sampling, so no aggregate convergence scores or inter-rater reliability claims are asserted.'
        ]
      },
      {
        number: '9',
        title: 'The Hard Problem of Consciousness and Non-Reductive Empiricism',
        epistemicFocus: '[Argued] Directly honoring Chalmers (1995, 1996); Bitbol (2007, 2021); van Fraassen (2008); Rovelli (1996, 2021)',
        paragraphs: [
          'Does **Theorem 1 (`NSOE`)** coupled with **`A1–A3`** resolve **David Chalmers’s (1995, 1996)** **Hard Problem**? **No.** Explaining why a bounded cyclic system cannot co-encode its own live transition inside `Σ_o` accounts for *functional blind spots* and structural deictic constraints, not why implementing those loops in biological tissue generates phenomenal experience rather than unconscious execution. Our framework instead coheres with **Bas van Fraassen’s (2008)** perspectival empiricism, **Carlo Rovelli’s (1996, 2021)** relational quantum mechanics, and **Michel Bitbol’s (2007, 2021)** transcendental–pragmatic reconstruction: physical theories articulate invariant relations *across situated observation posts*, leaving lived subjectivity unreduced.'
        ]
      }
    ]
  },
  {
    id: 'chapter-4',
    number: 4,
    kicker: 'Section 4 · Concise Modal Apparatus, AQFT Measurement & Illustrative Benchmarks (§§10–11)',
    title: 'Actualist S4H-TI Semantics, Relational Physics, and Illustrative Empirical Benchmarks',
    epigraph: '“How to combine the perspective of a particular person inside the world with an objective view of that same world, the person and his viewpoint included.” — Thomas Nagel (1986, p. 3)',
    pullQuote: 'Fewster–Verch (2020) shows Type III₁ quantum fields accommodate probes without Type I factors globally; binary Englert duality D² + V² ≤ 1 governs two-path pointer separation; and C1–C4 serve strictly as illustrative boundary benchmarks.',
    leadSummary: 'Primary engagement with Breuer/Wolpert and Rovelli/Di Biagio (2021); concise actualist S4H-TI; Fewster–Verch (2020) vs Doplicher–Longo (1984) model-relativity; binary (d=2) Englert D²+V²≤1; Seifert cycle-average ⟨Σ_tot⟩ ≥ 0 & reversible copy vs Landauer erasure; illustrative benchmarks C1–C4 with Hensen/Giustina/Shalm (2015), exact CH/CHSH efficiency formulas, L₁ justification at N≥25,000, and Bancal (2012) labeled theory.',
    chapterIntro: [
      'To connect philosophical analysis rigorously with contemporary foundations of physics without inflating technical claims, Section 4 presents the concise varying-domain `S4H-TI` model semantics, engages **Breuer**, **Wolpert**, and **Rovelli** directly on observer limits and relative facts (**Tables 6–7**, technical clauses in **Appendix A**), and frames **`C1–C4`** explicitly as **illustrative empirical boundary benchmarks** anchored to published experimental baselines.'
    ],
    subsections: [
      {
        number: '10',
        title: 'Primary Physics Dialogue (Breuer, Wolpert, Rovelli), Actualist S4H-TI, and Model-Relative Collars',
        epistemicFocus: '[Proven / Argued / Conjectured] Actualist S4H-TI; Breuer (1995) & Wolpert (2008); Rovelli (1996) & Di Biagio–Rovelli (2021) + Adlam–Rovelli (2023); Fewster–Verch (2020) vs Doplicher–Longo (1984); binary (d=2) Englert duality; Seifert ⟨Σ_tot⟩ ≥ 0 & Landauer erasure',
        paragraphs: [
          '**(5) Breuer (1995) & Wolpert (2008):** **Thomas Breuer (1995)** proved that no proper physical subsystem—classical or quantum—can execute an accurate state self-measurement distinguishing all joint configurations of itself and its environment simultaneously, while **David Wolpert (2008)** extended physical inference no-go theorems to general deterministic/stochastic computers, showing that no inference device inside a universe can predict, copy, or simultaneously diagnose its own total live computational configuration alongside external targets. Together, **Breuer** and **Wolpert** anchor **Theorem 1** physically inside finite-capacity hardware rather than pure modal syntax. For formal book-keeping across varying domains `D(w)` (**Appendix A**), we employ actualist hybrid `S4H-TI` models `M = ⟨W, R, U, D, T, τ, V⟩` (**Blackburn 2001; Areces & ten Cate 2007; Fitting & Mendelsohn 1998**) with reflexive, antisymmetric partial order `R` (`@_i □(◇i → i)`), closed **Allen (1983)** intervals (`Nebel & Bürckert 1995`), and *Strict Actualist Falsity* blocking both `BF` and `CBF` unambiguously; full first-order completeness remains explicitly **[Conjectured]** (`Open Conjecture 1`).',
          '**(6) Carlo Rovelli (1996; Di Biagio & Rovelli 2021, 2022; Adlam & Rovelli 2023):** In Relational Quantum Mechanics (`RQM`), physical facts are strictly system-relative, which raised a sharp circularity objection (**Muciño, Okon & Sudarsky 2022; Pienaar 2021; Brukner 2021**): if every interaction creates a relative fact, invoking macroscopic decoherence to ground stable records seems circular. **Di Biagio and Rovelli (2021)** resolve this by separating transient microscopic relative facts from macroscopic *stable facts* stabilized by environmental decoherence, paired with **Adlam & Rovelli’s (2023)** *Cross-Perspective Links* ensuring compatible stations share records (`A2`) while dropping global *Absoluteness of Observed Events (`AOE`)* in **Frauchiger–Renner (2018)** and **Local Friendliness** (**Brukner 2018; Bong et al. 2020; Cavalcanti 2021; Healey 2022; Wiseman, Cavalcanti & Rieffel 2023**). Notice the remaining interpretive divergence: unlike **Bohmian mechanics (Bohm 1952; Lazarovici & Hubert 2019)** (which preserves global `Q(t)` by abandoning Locality, falling under **E1**) or **GRW** collapse (**Ghirardi, Rimini & Weber 1986; Bassi & Ghirardi 2000**), **RQM + `A1–A3`** accounts for observer-relative facts alongside classical measurement cuts (**Bohr 1935; von Neumann 1932/1955; Bell 1990; d’Espagnat 1976; Everett 1957; Wallace 2012; Dowker & Kent 1996; Cramer 1986; Fuchs & Schack 2013**).',
          '**Model-Relativity of AQFT Collars & Binary Complementarity:** In relativistic quantum field theory, local causal-diamond algebras `M(O)` are **hyperfinite Type III₁** factors (**Takesaki 1970; Connes 1973; Haagerup 1987; Reeh & Schlieder 1961; Roos 1970; Summers 1990**). Crucially, **Fewster & Verch (2020)** and **Buchholz & Verch (1995)** establish rigorously that local dynamical field measurements work directly on **Type III₁** algebras *without* requiring Type I projections globally. Invoking nuclear split inclusions `M(O₁) ⊊ N ⊊ M(O₂)′` (**Doplicher & Longo 1984; Buchholz & Wichmann 1986; Buchholz, D’Antoni & Fredenhagen 1987**) is therefore explicitly **model-relative**: we use split factors `N` solely when idealizing *localized, discrete persistent memory registers `Σ_o`* (**`A3`**). For **binary (`d = 2`) two-path pointer registers** (`P_succ = ½(1 + D)` per **Helstrom 1976**), registering path distinguishability `D = 2P_succ − 1` across `B_o` satisfies the **Greenberger–Yasin (1988) / Jaeger–Shimony–Vaidman (1995) / Englert (1996)** inequality `D² + V² ≤ 1` (**Fuchs & van de Graaf 1999**) **[Proven for d=2]** (`P_succ = 0.85 ⇒ D = 0.700 ⇒ V ≤ 0.714`; multi-outcome `d > 2` registers generalize via entropic coherence trade-offs). Finally, **A3** separates kinetic orthogonalization time `τ_⊥ ≥ max(πħ/2ΔE, πħ/2(E − E₀)) > 0` from ensemble-averaged stochastic entropy **`⟨Σ_tot⟩ ≥ 0`** (**Seifert 2012; Albert 2000; Price 1996; Wallace 2010**), where reversible copying incurs zero heat while cyclic **erasure/`Reset`** triggers **Landauer’s (1961)** dissipation floor.'
        ]
      },
      {
        number: '11',
        title: 'Illustrative Empirical Boundary Benchmarks (C1–C4)',
        epistemicFocus: '[Conjectured / Argued] Reworking C1–C4 strictly as illustrative benchmarks (not falsifiers): Hensen/Giustina/Shalm (2015), Bong (2020), exact CH/CHSH efficiency formulas, ΔP_TV L₁ justification at N≥25000, Bancal (2012) theory, and C3–C4 scale separation',
        paragraphs: [
          'Consistent with **§3.1**, **C1–C4** below serve strictly as **illustrative empirical boundary benchmarks** mapping Tier-(ii) postulates onto published physical baselines—**not** as single-shot falsification experiments (**Table 7**). **(C1) Contextuality & Loophole-Free Bell Benchmarks (`A1` Contextual Background):** Loophole-free Bell experiments (**Hensen et al. 2015; Giustina et al. 2015; Shalm et al. 2015**) have already ruled out local non-contextual hidden variables, while proof-of-principle **Local Friendliness** tests (**Bong et al. 2020**) probe `AOE` in nested setups. To clarify detector bounds precisely: on maximally entangled two-qubit states with visibility `V` and uniform efficiency `η`, binning no-clicks to `+1` preserves symmetric CHSH violation whenever **`η > 2 / (1 + √2 V)`** (`≈ 82.84%` at `V = 1`), ternary `0`-abstain encoding scales observed CHSH visibility as **`η² V > 1 / √2`** (`≈ 84.09%` at `V = 1`; `≈ 91.2%` at `V = 0.85`), and **Eberhard’s (1993)** CH inequality permits non-maximally entangled states down to **`η > 2/3`**. Crucially, **C1 tests locality + non-contextuality, NOT `A1` directly**: Bohmian mechanics reproduces every loophole-free Bell count identically via non-local `Q(t)`, demonstrating that empirical Bell violations place pressure on local hidden-variable models while leaving global non-local ontologies untouched (**E1**).',
          '**(C2) Long-Baseline Parity Benchmarks (`A2`):** Moving-station Bell tests (**Stefanov et al. 2002; Salart et al. 2008**) probe covariant outcome agreement across separated stations in relative motion—a direct physical proxy for **`A2` frame parity**, complemented by the *theoretical* causal-speed bound of **Bancal et al. (2012, *theory*)** showing finite-speed hidden influences enable superluminal signaling. Why adopt `ΔP_TV ≤ 0.02` (expected covariant budget) versus `ΔP_TV ≥ 0.05` (preferred-frame flag) for `k = 4` joint Bell outcomes? Under standard `L₁` concentration (`E[‖P̂ − P‖₁] ≤ √(k / N)`), `N ≥ 25,000` coincidence events per setting caps finite-sample multinomial `L₁` fluctuation below **`√(4/25000) ≈ 0.0126`**, leaving `0.02` as a principled `~1.6×` systematic drift buffer and `0.05` (`> 3.9×` baseline error) as a clear conservative threshold signaling reproducible preferred-frame skew.',
          '**(C3–C4) Screening Collars and Multi-Scale Temporal Benchmarks (`A3`):** As illustrative boundary comparisons rather than novel experimental tests: **(C3)** macroscopic pointer einselection (**Zurek 2003, 2009; Brandão, Piani & Horodecki 2015**) decouples localized hardware registers from ambient thermal baths; and **(C4)** psychophysical studies robustly separate multisensory **temporal binding windows (`TBW ~ 100–300 ms`)** from forced-choice **temporal order judgments (`TOJ ~ 20–50 ms`)** (**Efron 1970; Fraisse 1984; Pöppel 1997, 2009; Varela 1999; van Wassenhove et al. 2007; Wittmann 2011; Love et al. 2013**). Comparing cortical `~100 ms` integration against optical-lattice clock stability (`~10⁻¹⁸` at `1 s`) and pulsar-timing nulls (`~10–100 ns` RMS—seven orders faster) strictly illustrates that human Husserlian retention/binding is a biological neuro-computational scale wholly distinct from both microphysical quantum speed limits (`τ_⊥`) and cosmic metric noise.'
        ]
      }
    ]
  },
  {
    id: 'chapter-5',
    number: 5,
    kicker: 'Section 5 · Enactivism, Structural Realism, and Three-Model Independence (§§12–13)',
    title: 'Autopoietic Closure, Guarded Structural Invariants, and Three-Condition Independence',
    epigraph: '“Anything said is said by an observer.” — Humberto Maturana (in Maturana & Varela, 1980, p. 8)',
    pullQuote: 'Separating constitutive biological membranes from passive statistical Markov blankets fits naturally with moderate structural realism, while three audited models (M_~A1..M_~A3) witness genuine mutual independence across {A1, A2, A3}.',
    leadSummary: 'Evaluates von Foerster, Luhmann, Maturana–Varela vs Friston Markov blankets (Bruineberg et al. 2022; Kirchhoff et al. 2018), Noë, Thompson, and moderate vs eliminative OSR (Esfeld & Lam 2008; Ladyman & Ross 2007); establishes three independent conditions {A1, A2, A3} with 3 partial-order models M_~A1..M_~A3 (Table 10).',
    chapterIntro: [
      'Section 5 situates biological self-production alongside **Ontic Structural Realism (`OSR`)** (§12) and reports the three-condition independence audit across **`{A1, A2, A3}`** (**Tables 8–10**, **Figure 2**, §13).'
    ],
    subsections: [
      {
        number: '12',
        title: 'Autopoiesis, Markov Blankets, Structural Realism, and Non-Full Functors',
        epistemicFocus: '[Argued] Von Foerster, Luhmann, Maturana–Varela vs Friston (Bruineberg et al. 2022; Kirchhoff et al. 2018); Noë, Thompson; Esfeld & Lam (2008) vs Ladyman & Ross (2007); F_C : C → Σ_Obs structural indexing & non-fullness',
        paragraphs: [
          'Second-order cybernetics (**von Foerster 1981; Spencer-Brown 1969; Luhmann 1995**) demonstrated that an observing system re-entering its own boundary distinction creates an operational blind spot (`Theorem 1`), while biological enactivism (**Maturana & Varela 1980; Noë 2004; Thompson 2020**) grounds that boundary metabolically through negentropic work (`Obs_bio`). Crucially, we follow **Bruineberg et al. (2022)** and **Kirchhoff et al. (2018)** in unmerging **Maturana–Varela** from **Karl Friston’s (2013)** statistical **Markov blankets** inside **Table 4**: statistical conditional independence in a state graph alone does not produce an active closed-loop observer (`Def. 1`) unless paired with physical boundary-maintenance and reset cycles (`A3`).',
          'Comparing phenomenology (`Phen`), quantum split stations (`Quant`, using normal completely positive unital Heisenberg maps), and biological systems (`Sys`) via structural-labelling functors `F_C : C → Σ_Obs` (**Mac Lane 1998; Awodey 2010; Table 9**) serves a deliberately modest anti-reductionist goal **[Argued]**. As underscored against the trivial-labelling objection, `F_C` acts as a structural invariant index rather than a reductive equivalence: its philosophical force lies in **non-fullness**—reversing entropy-exporting temporal order inside `Σ_Obs` lacks any valid physical preimage in `Quant` or `Phen`—and harmonizes with **Esfeld & Lam’s (2008)** *moderate structural realism* rather than **Ladyman & Ross’s (2007)** eliminative rejection of object variables.'
        ]
      },
      {
        number: '13',
        title: 'Three-Condition Independence Audit: Models M_~A1..M_~A3 (Table 10)',
        epistemicFocus: '[Proven] Clean 3-axiom architecture {A1, A2, A3} with M_~A1 (F,T,T), M_~A2 (T,F,T), M_~A3 (T,T,F); Silberstein, Stuckey & McDevitt (2018) RBW witnessing M_~A3; neutral finite-frame sanity check statement',
        paragraphs: [
          'Splitting spatial demarcation (`B_o`) and finite-duration dissipative recording into separate postulates would violate axiomatic minimality whenever dynamic recording physically requires spatial screening. Consolidating localized cut screening (`B_o`), closed-loop resettable registers (`Σ_o`), and finite-duration update physics (`τ_⊥ > 0`, `⟨Σ_tot⟩ ≥ 0`) into one unified **Condition A3 (Demarcated Dissipative Registration)** establishes **three genuinely independent Tier-(ii) framework conditions: `{A1, A2, A3}`** (**Table 10**, **Figure 2**). Over varying-domain `S4H-TI` partial-order models **[Proven for finite models]**: **(1) `M_~A1` `(F, T, T)`** isolates `A1` by stipulating external global valuations without finite-capacity encoding constraints; **(2) `M_~A2` `(T, F, T)`** models two solitary closed-loop `Def. 1` observers lacking public calibration (`Equiv_inv = F`); and **(3) `M_~A3` `(T, T, F)`** captures adynamical 4D **Relational Blockworld (`RBW`, Silberstein, Stuckey & McDevitt 2018)** slices or unscreened continua possessing situated coordinate indices and covariant parity without active finite-duration register resets. Finite Kripke countermodels witness model-theoretic independence across `{A1, A2, A3}` inside `S4H-TI`, whereas physical necessity remains governed by Tier-(ii) presupposition and empirical benchmarks (**§11**). Deterministic finite-frame arithmetic scripts confirm the partial-order checks and truth assignments without claiming interactive theorem proving.'
        ],
        theoremBox: {
          kind: 'Theorem',
          number: '3.1',
          title: 'Actualist S4H-TI Frame Soundness, Non-Barcan Domains & Three-Condition Independence [Proven for Finite Models]',
          statement: 'Over varying-domain hybrid partial orders M = ⟨W, R, U, D, T, τ, V⟩ obeying Strict Actualist Falsity, (a) the nominal rule @_i □(◇i → i) holds identically iff R is antisymmetric, (b) non-monotonic domains D(w) invalidate both Barcan (BF) and Converse Barcan (CBF) schemas explicitly, and (c) models M_~A1, M_~A2, and M_~A3 jointly prove that no subset of {A1, A2, A3} deduces the remaining Tier-(ii) condition.',
          proofSteps: [
            '1. [Partial-Order Nominal Law]: If wRw′ and w′Rw with w ≠ w′, naming i at w satisfies ◇i at w′ yet falsifies i at w′, refuting @_i □(◇i → i); thus S4 frames validate the hybrid law exactly when antisymmetric.',
            '2. [BF & CBF Blocking]: Growing domain D(w₀)={o₁} ⊊ D(w₁)={o₁,o₂} refutes ∀x□P(x) → □∀xP(x); shrinking domain D(w₀)={o₁,o₂} ⊋ D(w₁)={o₁} with Strict Actualist Falsity outside D(w₁) refutes □∀xP(x) → ∀x□P(x).',
            '3. [Independence Triple]: Evaluating {A1, A2, A3} over finite verified frames yields (F,T,T), (T,F,T), and (T,T,F) respectively across Table 10 without collapsing public parity into Def. 1.'
          ],
          sourceNote: 'Proven over finite Kripke frames via Blackburn (2001), Areces & ten Cate (2007), and Fitting & Mendelsohn (1998); first-order completeness stays Open Conjecture 1.'
        }
      }
    ]
  },
  {
    id: 'chapter-6',
    number: 6,
    kicker: 'Section 6 · Objections, Scope Limits, and Conclusion (§14)',
    title: 'Resolving Objections and Locating the Situated Observer',
    epigraph: '“I am, I exist, is necessarily true whenever it is put forward by me or conceived in my mind.” — René Descartes (Meditations, II, AT VII 25)',
    pullQuote: 'Where the observer stands is a closed-loop screening boundary inside a situated horizon, whose concurrent active transition drops out of exhaustive simultaneous readout even across pipelined hardware and temporal stages.',
    leadSummary: 'Answers six core objections (quines/pipelining, rocks/ice cores/film vs thermostats, stage theory, Bohmian mechanics, illusionism/introspection, Hard Problem); separates [Proven], [Argued], and [Conjectured] claims; summarizes where the observer stands.',
    chapterIntro: [
      'Section 6 addresses the six sharpest objections against **Theorem 1 (`NSOE`)**, **Definition 1**, and **`{A1, A2, A3}`**, summarizes each claim’s epistemic standing (`[Proven]`, `[Argued]`, `[Conjectured]`), and returns directly to the title’s question.'
    ],
    subsections: [
      {
        number: '14',
        title: 'Objections Answered and Conclusion: Where the Observer Stands',
        epistemicFocus: '[Argued] Concise replies to pipelining/quines, fossil traces (rocks/ice cores/film), Sider stage theory, Bohm/Advaita exclusions, illusionism/introspection, Hard Problem; final synthesis',
        paragraphs: [
          'Six concise replies consolidate the argument: **(1) Quines, Pipelined Hardware, and Temporal Stages:** Static program listings, ping-pong buffers storing completed prior steps (`Σ_A(t₁) → Σ_B(t₂)`), and later temporal stages (**Sider 2001**) genuinely encode *completed* prior transitions (`rep(o) ≠ o`), leaving only an intra-stage **concurrent arbiter lag** (`Trans_o^{(mux)}(I_now)`), which **Theorem 1** **[Proven]** bars from simultaneous 1:1 self-encoding. **(2) Rocks, Ice Cores, Film, and Panpsychism:** Passive fossils retain static traces (`Trace_phys`), whereas **Definition 1**’s closed-loop `Reset` requirement isolates active transducers (`Obs_phys`) rigorously from both mineral strata and promiscuous panpsychism. **(3) Instantaneous Projectors:** Ideal textbook projections at `[t, t]` omit physical orthogonalization floors `τ_⊥ > 0` (**Mandelstam & Tamm 1945; Margolus & Levitin 1998**) and Landauer erasure costs (**Landauer 1961; Seifert 2012**). **(4) Non-Local and Non-Bounded Alternatives (`E1–E3`):** Under explicit scope boundaries (**Figure 2**), Bohmian non-local trajectories (**Bohm 1952; Bell 1987**), Heideggerian *Dasein*, Henry/Levinas asymmetry, Marion’s saturation, and Advaita *sākṣin* stand outside our three local conditions—and benchmark **C1** cannot separate Bohm from QM. **(5) Illusionism & Introspective Error:** **Schwitzgebel’s (2008)** introspective unreliability and **Frankish’s (2016)** illusionism fit **NSOE** naturally whenever `Σ_o` constructs mediated retrospective proxies `rep(o)`. **(6) The Hard Problem:** Structural constraints illuminate why self-models exhibit blind spots, leaving felt consciousness (**Chalmers 1995**) wholly open.',
          '**Epistemic Standing Ledger:** **[Proven]:** Theorem 1 (`NSOE`) cardinality & diagonalization across single and multi-buffer arbiters (**Breuer 1995; Wolpert 2008**); binary (`d = 2`) Helstrom–Englert bound `D² + V² ≤ 1` (**Englert 1996**); finite-witness partial-order independence across `M_~A1..M_~A3` and `BF/CBF` actualist blocking (**Table 10**). **[Argued]:** Closed-loop `Def. 1` excluding fossil traces; Friedman **Tier-(ii)** role of `{A1, A2, A3}` (**Eq. (1)**); seven-interlocutor syntheses (**Metzinger**, **Kriegel/Zahavi**, **Rosenthal**, **Husserl**, **Breuer/Wolpert**, **Rovelli**) plus **Candrakīrti**, **Śaṅkara**, **Vidyāraṇya**, and **Harding**; 32-row qualitative rubric (**Table 4**). **[Conjectured]:** First-order completeness of `S4H-TI` (**Appendix A, Open Conjecture 1**) and illustrative benchmark regimes (`C1–C4`, **§11**).',
          '**Conclusion — Where Is the Observer?** Neither floating outside spacetime nor residing as an atomic datum inside its own simultaneous readout: any closed-loop physical or epistemic observer stands at a finite **situated horizon (`A1`)** anchored across a **demarcated, resettable screening boundary (`A3`)** over a nonzero transition window (`τ_⊥ > 0`, ensemble `⟨Σ_tot⟩ ≥ 0`) that generates persistent world records precisely by excluding its own concurrent arbiter execution (**Theorem 1 / NSOE**)—while public science aligns overlapping vantages covariantly through **intersubjective parity (`A2`)** without pretending to solve consciousness.'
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
    school: '1. Analytic Self-Models & Consciousness',
    keyThinkers: 'Metzinger, Kriegel, Zahavi, Rosenthal, Shoemaker, Evans, Bermúdez, G. Strawson, Schwitzgebel, Frankish, Parfit, Dennett',
    observerOntology: 'Deictic closed-loop locus or transparent self-model rep(o)',
    observationEpisteme: 'Transparency, same-order vs HOT, pre-reflective mineness, SESMETs (< 3 s)',
    derivedPhilosophies: 'Self-Model Theory, HOT, Phenomenological Mind, Illusionism',
    axiomProfile: 'Core Theorem 1 (NSOE) debate over simultaneous self-representation (§2)'
  },
  {
    school: '2. Continental Phenomenology',
    keyThinkers: 'Kant (P. F. Strawson, Brook), Husserl (Hua X/XXXIII/I), Sartre, Merleau-Ponty, Heidegger, Henry, Levinas',
    observerOntology: 'Transcendental horizon / embodied chiasm (or transcendent Ego-object)',
    observationEpisteme: 'Retention-based reflection, Paarung concordance, non-positional consciousness',
    derivedPhilosophies: 'Phenomenology, Existentialism, Alterity Ethics',
    axiomProfile: 'Heidegger omitted (E1); Henry & Levinas mark counter-systematic limits (E2)'
  },
  {
    school: '3. Post-Structuralism & Saturation',
    keyThinkers: 'Derrida, Foucault (1977/1980), Lacan, Deleuze, Nancy, Marion',
    observerOntology: 'Divided locus across trace, dispositif, split $, or fold',
    observationEpisteme: 'Trace deferral (analogy to A3 breadth) & capacity overflow',
    derivedPhilosophies: 'Deconstruction, Genealogy, Saturated Phenomenology',
    axiomProfile: 'Derrida qualified as analogy; Marion marks overflow limit (E3)'
  },
  {
    school: '4. Comparative Asian & Standpoint Epistemology',
    keyThinkers: 'Dignāga, Dharmakīrti, Candrakīrti, Śaṅkara, Vidyāraṇya, Nāgārjuna, Zhuangzi, Haraway, Harding, Longino, Fricker',
    observerOntology: 'Relational convention vs. non-bounded sākṣin or shifting Daoist pivot',
    observationEpisteme: 'Svasaṃvedana vs. irreflexivity (Madhyamakāvatāra); strong objectivity',
    derivedPhilosophies: 'Yogācāra, Prāsaṅgika, Advaita, Daoism, Feminist Epistemology',
    axiomProfile: 'Advaita (✗ A1–A3) unmerged from Zhuangzi (✓ A1–A2); Harding stresses A2 (§7)'
  },
  {
    school: '5. Quantum Foundations & Inference Limits',
    keyThinkers: 'Breuer, Wolpert, Bohr, von Neumann, Rovelli, Di Biagio, Adlam, Cavalcanti, Healey, Wiseman, Doplicher–Longo, Fewster–Verch',
    observerOntology: 'Model-relative split register Σ_o (or Bohm non-local Q)',
    observationEpisteme: 'Breuer–Wolpert limits, stable facts, ¬AOE, binary (d=2) D²+V² ≤ 1',
    derivedPhilosophies: 'RQM, Local Friendliness, Everettian Emergence, QBism',
    axiomProfile: 'Fewster–Verch qualifies Type III₁; Bohm outside E1 scope (§10)'
  },
  {
    school: '6. Second-Order Systems & OSR',
    keyThinkers: 'MacKay, Rosen, Rössler, von Foerster, Luhmann, Maturana–Varela, Friston, Bruineberg, Noë, Thompson, Esfeld–Lam, Ladyman–Ross',
    observerOntology: 'Closed-loop resettable autopoietic unit / relational observer station',
    observationEpisteme: 'Active Reset work vs. statistical Markov blankets; non-full F_C',
    derivedPhilosophies: 'Endophysics, Autopoiesis, Enactivism, Moderate OSR',
    axiomProfile: 'Unmerges Maturana–Varela from Friston; guards F_C against triviality (§12)'
  }
];

export const TABLE_2_1_PHENOMENOLOGY = [
  { theory: '§4 Kant / Strawson / Brook', coreClaim: 'Non-ascriptive synthesis ("I think") absent from inner sense', paradoxEncountered: 'Reifying synthetic unity generates Paralogisms', bundleCounterpart: 'Situated horizon A1 & Theorem 1' },
  { theory: '§4 Husserl (Hua X / XXXIII / Hua I)', coreClaim: 'Retention grasps just-past phase; Paarung coordinates horizons', paradoxEncountered: 'Live primal upsurge outruns retained edge (Ret_o)', bundleCounterpart: 'Challenges strict NSOE; Paarung models A2' },
  { theory: '§5 Sartre (Transcendence of Ego)', coreClaim: 'Ego is transcendent world-object, not an internal spectator', paradoxEncountered: 'Impure reflection confuses constituted Ego with live act', bundleCounterpart: 'Non-positional awareness without inner homunculus' },
  { theory: '§5 Heidegger (Lichtung — Omitted per E1)', coreClaim: 'Existential clearing precedes subject–object measurement cuts', paradoxEncountered: 'Measurement-cut matrix distorts fundamental ontology', bundleCounterpart: 'Explicitly omitted from Table 4 scoring (E1)' },
  { theory: '§5 Merleau-Ponty Chiasm', coreClaim: 'Touching–touched double sensation écart', paradoxEncountered: 'Non-coincidence between active touching and touched hand', bundleCounterpart: 'Embodied boundary A3 & operational lag' },
  { theory: '§6 Henry & Levinas', coreClaim: 'Worldless immanent auto-affection vs. asymmetrical Face', paradoxEncountered: 'Henry denies A1/A2 mediation; Levinas rejects A2/A3 symmetry', bundleCounterpart: 'Explicit counter-systematic boundaries (E2)' }
];

export const TABLE_3_0_RUPTURE_TYPES: SyntheseRuptureRow[] = [
  { section: '§6', thinker: 'Jacques Derrida', ruptureType: 'Deferral (Trace)', mechanism: 'Supplementarity undermines punctual presence (analogy only)', axiomStress: 'Parallels A3 non-punctual breadth (not formal identity)' },
  { section: '§6', thinker: 'Michel Foucault (1977/1980)', ruptureType: 'Dispersion (Dispositif)', mechanism: 'Historical apparatuses constitute epistemic vantage externally', axiomStress: 'Aligns with situated A1 & institutional A3 boundaries' },
  { section: '§6', thinker: 'Jacques Lacan', ruptureType: 'Splitting (Barred $)', mechanism: 'Symbolic entry sheds unassimilable remainder objet petit a', axiomStress: 'Parallels A3 structural remainder' },
  { section: '§6', thinker: 'Gilles Deleuze', ruptureType: 'Fracturing (Passive Synthesis)', mechanism: 'Passive temporal synthesis fractures self across intensive virtuals', axiomStress: 'Temporal asymmetry aligns partially with A3' },
  { section: '§6', thinker: 'Jean-Luc Nancy', ruptureType: 'Plurality (Être-avec)', mechanism: 'Co-appearing singularities ground spacing prior to solitary ego', axiomStress: 'Resonates with intersubjective A2 parity' },
  { section: '§6', thinker: 'Jean-Luc Marion', ruptureType: 'Saturation (Overflow)', mechanism: 'Intuitive excess overflows finite conceptual horizon', axiomStress: 'Upper capacity exclusion E3 (✗ A3)' }
];

export const TABLE_3_1_DECONSTRUCTION = TABLE_3_0_RUPTURE_TYPES.map((r) => ({
  theory: `${r.section} ${r.thinker}`,
  coreClaim: r.ruptureType,
  structuralDissolution: r.mechanism,
  bundleCounterpart: r.axiomStress
}));

export const TABLE_4_0_CUT_TAXONOMY: SyntheseCutTaxonomyRow[] = [
  { section: '§10', cutType: 'Bohr Pragmatic Cut', formalSeat: 'Classical reporting apparatus vs. quantum target', mathematicalStatus: 'Semantic prerequisite for unambiguous communicable outcomes', a3Mapping: 'Contextual A1 + A3 reporting partition' },
  { section: '§10', cutType: 'Von Neumann Process I Cut', formalSeat: 'Shift-invariant unitary boundary vs. Lüders update', mathematicalStatus: 'Movable Hilbert partition H_S ⊗ H_A | H_O', a3Mapping: 'Effective boundary between Ext_o and Σ_o' },
  { section: '§10 / App. A', cutType: 'Model-Relative Split vs. Fewster–Verch Probe', formalSeat: 'Massive QFT collar M(O₁) ⊊ N ⊊ M(O₂)′ vs. Type III₁ scattering probe', mathematicalStatus: 'Nuclearity restores N only when idealizing discrete registers; probes work globally without Type I', a3Mapping: 'Qualifies N as model-relative for discrete A3 memory' }
];

export const TABLE_4_1_QUANTUM = [
  { theory: '§10 Bohr & Von Neumann', observerSeat: 'Classical setup / movable Process I cut', cutStatus: 'Shift-invariant experimental frontier', bundleMapping: 'A1 horizon & covariant A3 demarcation' },
  { theory: '§10 Frauchiger–Renner & LF (Wiseman et al. 2023)', observerSeat: 'Nested agents testing Q, C, S, Locality, ¬AOE', cutStatus: 'Relinquishes global AOE across incompatible cuts', bundleMapping: 'Frame-indexed facts + Cross-Perspective A2' },
  { theory: '§10 Everett (Wallace 2012)', observerSeat: 'Emergent branching IGUS records', cutStatus: 'Dynamic branch einselection via environment', bundleMapping: 'Intra-branch A1/A2; effective emergent A3' },
  { theory: '§10 Rovelli RQM (Di Biagio & Rovelli 2021)', observerSeat: 'Macro-stabilized Obs_ep over decohered cuts', cutStatus: 'Answers Muciño–Okon–Sudarsky via stable facts', bundleMapping: 'Parity A2 + macroscopic split & cyclic entropy (A3)' },
  { theory: '§10 Bohmian Mechanics (Lazarovici & Hubert 2019)', observerSeat: 'Derivative subsystem inside global Q(t)', cutStatus: 'Reproduces C1 identically by dropping Locality', bundleMapping: 'Excluded via E1 scope boundary; zero C1 test separation' },
  { theory: '§10 Decoherence & RBW (Brandão et al. 2015)', observerSeat: 'Einselected pointers / adynamical 4D cut', cutStatus: 'Brandão bounds generality; RBW witnesses M_~A3', bundleMapping: 'Physical A3 mechanism vs. timeless M_~A3 contrast' }
];

export const TABLE_5_1_SYSTEMS = [
  { theory: '§12 Von Foerster & Luhmann', coreClaim: 'Eigenbehaviors O(O(x))=x* & operational blind spots', closureMechanism: 'Distinction re-entry across unmarked exterior', bundleCounterpart: 'A2 parity & operational A3 blind spot' },
  { theory: '§12 Maturana–Varela vs. Friston Blankets', coreClaim: 'Unmerged: active autopoiesis vs. statistical Markov factorization (Bruineberg et al. 2022)', closureMechanism: 'Driven cyclic maintenance & Reset across B_o', bundleCounterpart: 'Full Def. 1 + A3 vs. passive statistical partition' },
  { theory: '§12 Noë, Thompson & Metzinger', coreClaim: 'Enactive reafference & transparent self-models', closureMechanism: 'Sub-personal vehicle opacity & sensorimotor feedback loops', bundleCounterpart: 'Naturalistic realizations of Theorem 1 & A3' }
];

export const TABLE_6_1_RESOLUTION = [
  { formalObject: 'A1: Situated Horizon Postulate', mathematicalRole: 'Bounded horizon H_o + Theorem 1 subsystem limits (Breuer/Wolpert)', phenomenologicalCorrelate: 'Kant/Husserl horizon & Zhuangzi perspectival pivot', obstructionResolved: 'Marks explicit Tier-(ii) limit against omniscient simultaneous self-encoding' },
  { formalObject: 'A2: Intersubjective Frame Parity', mathematicalRole: 'Covariant translation Equiv_inv over Overlap(o, o′)', phenomenologicalCorrelate: 'Husserl Paarung & Rovelli–Adlam Cross-Perspective Links', obstructionResolved: 'Distinguishes public empirical calibration from solitary Def. 1 bubbles' },
  { formalObject: 'A3: Demarcated Dissipative Registration', mathematicalRole: 'Resettable register Σ_o across B_o; τ_⊥ > 0, average ⟨Σ_tot⟩ ≥ 0 (Landauer reset), Allen Dur(I_now) > 0', phenomenologicalCorrelate: 'Merleau-Ponty chiasm, Husserl retention–protention & Strawson SESMETs', obstructionResolved: 'Excludes passive fossils (Trace_phys) and zero-width [t, t] slices' }
];

export const TABLE_7_1_IDENTITY_SYNTHESIS = [
  { structuralCriterion: 'Situational Horizon (A1)', husserlPhenom: 'Nullpunkt & Abschattungen', rovelliRqm: 'State relative to subsystem O', autopoiesisBio: 'Sensorimotor cognitive niche', fiberBundleFormal: 'Bounded Horizon H_o (§10, App. A)' },
  { structuralCriterion: 'Frame Parity (A2)', husserlPhenom: 'Paarung concordance', rovelliRqm: 'Cross-Perspective Links', autopoiesisBio: 'Structural coupling', fiberBundleFormal: 'Equiv_inv (ΔP_TV bounded)' },
  { structuralCriterion: 'Demarcated Registration (A3)', husserlPhenom: 'Chiasm & retention–protention', rovelliRqm: 'Model-relative Type I register N + stable decohered record', autopoiesisBio: 'Autopoietic membrane B_o & cyclic work', fiberBundleFormal: 'Resettable Σ_o, τ_⊥ > 0 & ⟨Σ_tot⟩ ≥ 0' }
];

export const TABLE_8_1_TESTABLE_CORRELATION = [
  { channel: 'Benchmark C1 · Contextuality & LF (A1 Context)', targetObservable: 'Binning CHSH η > 2/(1+√2V); ternary η²V > 1/√2; Eberhard CH η > 2/3', predictedSignal: 'Already satisfied in loophole-free Bell runs (Hensen/Giustina/Shalm 2015); Bohm matches QM', nullConsequence: 'Tests locality + non-contextuality rather than directly testing A1' },
  { channel: 'Benchmark C2 · Covariant Parity (A2)', targetObservable: 'Bias-corrected 4-outcome divergence ΔP_TV across moving-station Bell baselines (N ≥ 25,000)', predictedSignal: 'L₁ noise √(4/25000) ≈ 0.0126 fits ΔP_TV ≤ 0.02 calibration budget', nullConsequence: 'Reproducible ΔP_TV ≥ 0.05 skew pressures preferred-frame parity' },
  { channel: 'Benchmark C3 · Collar Screening (A3)', targetObservable: 'Mutual information attenuation vs. d_B alongside driven pointer Reset stability', predictedSignal: 'Suppresses cross-collar leakage over λ_scr for discrete pointer registers', nullConsequence: 'Fewster–Verch probes remain valid directly on cut-free Type III₁' },
  { channel: 'Benchmark C4 · Neural TBW vs. Clock Nulls (A3)', targetObservable: 'Cortical TBW (~100–300 ms) vs. TOJ (~20–50 ms) & 10⁻¹⁸ optical / ~10–100 ns PTA', predictedSignal: 'Biological ~100 ms horizon stands 10⁷ slower than PTA nulls & decoupled from τ_⊥', nullConsequence: 'Clarifies cortical computation vs. fundamental microphysical speed limits' }
];

export const SYNTHESE_SYMBOL_GLOSSARY: SyntheseSymbolEntry[] = [
  { symbol: 'Obs_ep / Obs_phys / Trace_phys', name: 'Observer & Trace Typology', domain: '§1 (Def. 1)', definition: 'Epistemic subject, closed-loop resettable transducer, vs. passive fossils (rocks, ice cores, film).' },
  { symbol: 'Trans_o^{(mux)}, NSOE', name: 'Concurrent Arbiter Exclusion', domain: '§1 (Thm. 1)', definition: 'Live update/routing map excluded from concurrent exhaustive 1:1 encoding in Σ_o(t₂).' },
  { symbol: 'rep(o)', name: 'Mediated Self-Representation', domain: '§1 (Thm. 1)', definition: 'Completed prior stage, code dump, or trace numerically distinct from live concurrent execution.' },
  { symbol: 'A1–A3', name: 'Three Tier-(ii) Conditions', domain: '§3 (Eq. 1)', definition: 'Situated Horizon (A1), Intersubjective Frame Parity (A2), and Demarcated Dissipative Registration (A3).' },
  { symbol: 'τ_⊥ > 0, ⟨Σ_tot⟩ ≥ 0', name: 'Disentangled Temporal Scales', domain: '§§3, 10', definition: 'Quantum speed-limit floor vs. ensemble-averaged entropy production (Landauer reset vs. reversible write).' },
  { symbol: 'E1–E3 (Exclusions)', name: 'Scope Exclusions', domain: '§§5–7, Fig. 2', definition: 'Heidegger/Bohm non-locality (E1), Henry/Levinas ethical asymmetry (E2), and Marion saturation/Advaita sākṣin (E3).' },
  { symbol: 'Σ_Obs', name: 'Invariant Target Category', domain: '§12', definition: 'Category receiving non-full structural-indexing functors F_C from Phen, Quant, and Sys.' }
];

export const SYNTHESE_GLOSSARY: SyntheseGlossaryTerm[] = [
  { term: 'Non-Simultaneous Operational Exclusion (NSOE)', acronym: 'Theorem 1', definition: 'Formal result that no bounded closed-loop observer (single or double-buffered) can injectively and concurrently encode its active transition Trans_o^{(mux)}(I_now) alongside world states inside Σ_o(t₂).' },
  { term: 'Closed-Loop Physical Observer vs. Fossil Trace', acronym: 'Def. 1', definition: 'Requires differential coupling (D_TV ≥ δ), persistent retrieval (≥ δ/2), and driven Reset : States(Σ_o) → ρ_base, excluding inert rocks, ice cores, and photographic film.' },
  { term: 'Friedman Tier-(ii) Constitutive Conditions', acronym: 'Friedman 2001', definition: 'Three revisable framework conditions {A1, A2, A3} structuring public epistemic observation, open to historical replacement rather than single-experiment falsification.' },
  { term: 'Cycle-Averaged Entropy vs. Reversible Write', acronym: 'Seifert / Landauer', definition: 'Fluctuation theorems guarantee ⟨Σ_tot⟩ ≥ 0 only on average across trajectories; recording can be reversible while Landauer heat dissipation governs the cyclic Reset/erasure step.' },
  { term: 'Model-Relative AQFT Split Registers', acronym: 'Doplicher–Longo / Fewster–Verch', definition: 'Fewster–Verch dynamical probes operate directly on Type III₁ fields globally; intermediate Type I split factors N specifically model discrete localized persistent registers.' },
  { term: 'Strict Actualist Falsity (S4H-TI)', acronym: 'App. A (§10)', definition: 'Semantic clause evaluating atomic predications as false whenever witnesses lie outside world domain D(w), blocking Barcan and Converse Barcan derivations.' }
];

export const SYNTHESE_APPENDICES: SyntheseAppendix[] = [
  {
    letter: 'A',
    title: 'Concise Actualist S4H-TI Semantics, Theorem 1 Outline, AQFT Collars & Independence Models',
    summary: 'Self-contained formal appendix specifying actualist hybrid S4H-TI semantics, the non-circular Theorem 1 finite-capacity & arbiter-lag proof outline (replacing earlier Fitch regress derivations), binary (d=2) Helstrom–Englert bounds, Fewster–Verch vs. Doplicher–Longo qualifications, audited three-model independence (M_~A1..M_~A3), and Open Conjecture 1.',
    paragraphs: [
      '### 1. Varying-Domain Hybrid S4H-TI Semantics & Open Conjecture 1\nLet an actualist hybrid modal–interval model be `M = ⟨W, R, U, D, T, τ, V⟩` (**Fitting & Mendelsohn 1998; Blackburn 2001; Areces & ten Cate 2007**), where `(W, R)` is a non-empty partially ordered frame (`R` reflexive, antisymmetric, transitive enforcing `@_i □(◇i → i)`), `D : W → ℘(U)` assigns non-monotonic world domains with existence `E(o) ⇔ o ∈ D(w)`, `τ : W → Int(T)` maps states onto closed **Allen (1983)** intervals (`Nebel & Bürckert 1995`), and atomic valuation `V` obeys **Strict Actualist Falsity**: `M, w ⊨ P(t₁,…,t_n)` holds only when every `t_k ∈ D(w)`. Non-monotonic domains falsify both the Barcan Formula (`∀x□φ → □∀xφ`) and Converse Barcan Formula (`□∀xφ → ∀x□φ`). **Open Conjecture 1 [Conjectured]:** Complete first-order proof theory and decidability boundaries for full hybrid `S4H-TI` over interval anchors remain open; soundness over finite-frame partial orders holds directly.',
      '### 2. AQFT Model-Relativity, Binary (d=2) Duality, and Three-Model Independence\nIn algebraic QFT, local algebras `M(O)` are hyperfinite Type III₁ factors (**Takesaki 1970; Connes 1973; Haagerup 1987; Reeh & Schlieder 1961; Roos 1970; Summers 1990**). **Fewster & Verch (2020)** and **Buchholz & Verch (1995)** demonstrate dynamical probe measurements directly on Type III₁ fields without requiring Type I subfactors globally, whereas nuclear split inclusions `M(O₁) ⊊ N ⊊ M(O₂)′` (**Doplicher & Longo 1984; Buchholz & Wichmann 1986; Buchholz, D’Antoni & Fredenhagen 1987**) serve as model-relative idealizations whenever localized discrete persistent registers `Σ_o` are specified. Over a **binary (`d = 2`)** two-path pointer (`P_succ = ½(1 + D)`, **Helstrom 1976; Fuchs & van de Graaf 1999**), visibility satisfies `D² + V² ≤ 1` (**Greenberger & Yasin 1988; Jaeger, Shimony & Vaidman 1995; Englert 1996**) (`d > 2` generalizing via entropic bounds), while finite-energy orthogonalization demands `τ_⊥ ≥ max(πħ/2ΔE, πħ/2(E−E₀)) > 0` (**Mandelstam & Tamm 1945; Margolus & Levitin 1998**) and cyclic erasure satisfies ensemble-averaged `⟨Σ_tot⟩ ≥ 0` (**Seifert 2012; Landauer 1961**). Deterministic finite-frame arithmetic scripts confirm `M_~A1..M_~A3` partial orders and BF/CBF counterexamples directly.',
      '### 3. Four-Level Soundness & Anti-Equivocation Hierarchy\nTo guarantee strict logical rigor without category errors across disciplines, the four proof levels interlock strictly from bottom to top without claiming deductive derivation of qualia: **Level I** proves finite-state arbiter obstruction `Trans_o^{(mux)}(I_now)` for single and multi-buffered `Def. 1` devices; **Level II** proves `Lemma 2.1` (forcing Kriegel self-representation either toward coarse proxies or hardware impossibility) while pairing **Husserl**’s retentional delay (`Hua X`) with **Sider**’s (`2001`) intra-stage lag; **Level III** proves actualist `S4H-TI` partial-order soundness, `BF/CBF` domain blocking, and non-circular `{A1, A2, A3}` independence (**Theorem 3.1**); and **Level IV** certifies physical admissibility across **Fewster–Verch** Type III₁ compatibility, `d = 2` Helstrom–Englert duality, ensemble **Seifert** entropy, and non-full categorical invariants `F_C : C → Σ_Obs` (**Theorem A.2**).'
    ],
    fitchProofLines: [
      '=== THEOREM 1 PROOF OUTLINE: FINITE-CAPACITY & MULTI-BUFFER ARBITER LAG ===',
      '01 | Fix bounded observer o with finite register Σ_o and active transition Trans_o.',
      '02 | World-state discrimination requires |States(E)| >= 2; active transitions |State(Trans_o)| >= 2.',
      '03 | Injectively encoding joint (e, s_in, tau_act) into Sigma_o(t2) requires |Sigma_o| >= |E|*|Inside_o|*|Trans_o|.',
      '04 | Under Breuer (1995) & Wolpert (2008) proper-subsystem bounds, M_o(W1) = M_o(W2) for distinct W1, W2.',
      '05 | Multi-Buffer Case: Suppose double buffer (Sigma_A, Sigma_B) stores Sigma_A(t1) inside Sigma_B(t2).',
      '06 | Let Trans_o^{(mux)}(I2) be the concurrent arbiter selecting/updating (Sigma_A, Sigma_B) during I2.',
      '07 | By Step 04 applied to the composite state (Sigma_A, Sigma_B) during I2, Trans_o^{(mux)}(I2) collides.',
      '08 | Stage-Theory Case (Sider 2001): Stage o(t2) may encode o(t0), leaving concurrent step Trans_o(I_now) unencoded.',
      '09 | Therefore, no closed-loop bounded observer achieves simultaneous exhaustive self-encoding inside I_now.',
      '10 | QED [Proven under explicit finite-subsystem and arbiter-step assumptions].'
    ],
    equations: [
      {
        label: '(A.1)',
        unicodeHtml: 'M<sub>~A1</sub>: (F, T, T)  ;  M<sub>~A2</sub>: (T, F, T)  ;  M<sub>~A3</sub>: (T, T, F)',
        caption: 'Three-model independence profile establishing mutual independence of {A1, A2, A3} across partial-order S4 frames.',
        plainMeaning: 'Each Tier-(ii) condition (Situated Horizon, Frame Parity, Demarcated Cyclic Registration) can fail while the remaining two hold.'
      },
      {
        label: '(A.2)',
        unicodeHtml: 'D = 2P<sub>succ</sub> − 1 ,   D² + V² ≤ 1  [d=2] ,   τ<sub>⊥</sub> ≥ max( πℏ / 2ΔE , πℏ / 2(E − E<sub>0</sub>) ) &gt; 0 ,   ⟨Σ<sub>tot</sub>⟩ ≥ 0',
        caption: 'Binary (d=2) Helstrom–Englert duality trade-off, kinetic speed-limit floor, and ensemble-averaged cyclic dissipation.',
        plainMeaning: 'Binary path resolution limits phase visibility and demands strictly positive orthogonalization time plus average erasure work.'
      }
    ],
    theoremBoxes: [
      {
        kind: 'Theorem',
        number: 'A.1',
        title: 'Three-Condition Independence, Actualist Blocking & Scope Boundaries (E1–E3)',
        statement: 'Finite-capacity arbiter lag holds universally inside Theorem 1 [Proven]. Over partial-order S4H-TI models, M_~A1..M_~A3 confirm mutual independence among {A1, A2, A3} [Proven], while Heidegger/Bohm (E1), Henry/Levinas (E2), and Marion/Advaita sākṣin (E3) lie outside Σ_Obs [Argued].',
        proofSteps: [
          '1. Theorem 1 outline (lines 01–10 above) derives concurrent arbiter lag without circular hidden Fitch premises.',
          '2. Solitary witness M_~A2 satisfies closed-loop Def. 1 without A2 parity, showing A2 is substantive for public science.',
          '3. Adynamical witness M_~A3 satisfies A1 and A2 coordinates while lacking resettable finite-duration registration.'
        ],
        sourceNote: 'Complete within this standalone manuscript; first-order S4H-TI completeness remains open (Open Conjecture 1).'
      },
      {
        kind: 'Theorem',
        number: 'A.2',
        title: 'Four-Level Soundness & Anti-Equivocation Invariance (Levels I–IV)',
        statement: 'Let Obs_phys satisfy Def. 1 across bounded register array Σ_o and Tier-(ii) conditions {A1, A2, A3}. Then Levels I–IV hold jointly without logical circularity or cross-level conflation: operational cardinality lag (Level I), coarse-vs-capacity self-model separation (Level II), finite partial-order soundness and independence (Level III), and non-full categorical embedding F_C : C → Σ_Obs compatible with Type III₁ AQFT probes and ensemble Landauer reset bounds (Level IV).',
        proofSteps: [
          '1. [Level I -> Level II]: Theorem 1 constrains any bounded array Σ_o(t₂), entailing Lemma 2.1 without presupposing qualitative introspection or A2 public parity.',
          '2. [Level III Isolation]: M_~A1..M_~A3 verify {A1, A2, A3} mutual independence on finite antisymmetric partial-order S4H-TI frames while blocking BF/CBF.',
          '3. [Level IV Physical Consistency]: Binary (d=2) Helstrom–Englert duality (D²+V² ≤ 1), kinetic speed limit τ_⊥ > 0, and Seifert ensemble ⟨Σ_tot⟩ ≥ 0 hold compatibly alongside non-full functors F_Phen, F_Quant, F_Sys -> Σ_Obs (Awodey 2010; Mac Lane 1998).'
        ],
        sourceNote: 'Verified deterministically across all four proof levels in the bundled verification suite (Table 11).'
      }
    ],
    refereeObjections: [
      {
        objection: 'Objection R1 (Pipelined Buffers & Sider Stage Theory): Can alternating double buffers or four-dimensional stages dissolve NSOE?',
        reply: 'No. On Sider (2001) stage theory and double-buffered hardware, later stage Sigma_B(t2) can faithfully encode earlier stage Sigma_A(t1); yet Theorem 1 proves that the concurrent arbiter transition Trans_o^{(mux)}(I2) executing that handoff still suffers a non-eliminable one-step concurrent lag.'
      },
      {
        objection: 'Objection R2 (Rocks, Ice Cores & Film): Do mineral strata and photographic film satisfy naive persistence definitions of an observer?',
        reply: 'Naive persistence definitions would have admitted them, which is why Def. 1 adds driven closed-loop feedback Reset : States(Sigma_o) -> rho_base alongside Chernoff SNR bounds (delta, delta/2). Inert rocks, ice cores, and silver-halide film are classified systematically as passive traces (Trace_phys).'
      },
      {
        objection: 'Objection R3 (Cycle Thermodynamics & AQFT Relativity): Does stochastic entropy hold per shot, and does AQFT always require Type I factors?',
        reply: 'No on both counts. Per Seifert (2012), ⟨Σ_tot⟩ ≥ 0 holds only on ensemble average (single realizations can be negative), and copying can be reversible while Landauer (1961) governs erasure/Reset. In AQFT, Fewster & Verch (2020) establish direct Type III₁ measurement without global Type I factors.'
      }
    ],
    reproducibilityLedger: [
      { checkpoint: 'Def. 1 Closed Loop', formula: 'D_TV >= delta, >= delta/2 + Reset [Argued]', referenceConstants: 'Excludes basalt rocks, ice cores & film (Trace_phys)', computedOutput: 'Separates active observers from passive traces' },
      { checkpoint: 'Theorem 1 (NSOE)', formula: 'Trans_o^{(mux)}(I_now) collision [Proven]', referenceConstants: 'Breuer (1995) + Wolpert (2008) finite-capacity lag', computedOutput: 'Survives double-buffering & Sider 1-step lag' },
      { checkpoint: 'Three-Condition Model Suite', formula: 'M_~A1..M_~A3 across {A1, A2, A3} [Proven]', referenceConstants: '(F,T,T), (T,F,T), (T,T,F) partial-order S4 checks', computedOutput: 'Mutual independence verified without A4 clutter' }
    ]
  },
  {
    letter: 'B',
    title: 'Epistemic Stratification, Methodological Scope & Claim Registry',
    summary: 'Self-contained concordance aligning Sections 1–6 (§§1–14), Appendix A proofs, and illustrative boundary benchmarks (C1–C4), explicitly labeling Proven, Argued, and Conjectured claims.',
    paragraphs: [
      '### 1. Argument Concordance & Methodological Scope\nThis study develops a **self-contained argument** structured into two parts. Sections 1–3 (**§§1–9**) establish closed-loop **Definition 1**, prove **Theorem 1 (`NSOE`)** across multi-buffer hardware and stage theory, engage seven core interlocutors alongside primary Indian sources (**Candrakīrti, Śaṅkara, Vidyāraṇya, Dignāga, Dharmakīrti**) via **Dunne (2004)**, **Zhuangzi**, and **Harding**’s strong objectivity, and organize **32 unmerged accounts** under an explicit qualitative rubric (**Table 4**). Sections 4–6 (**§§10–14**) present concise actualist `S4H-TI` semantics, model-relative AQFT split collars (**Fewster–Verch** vs. **Doplicher–Longo**), binary (`d = 2`) Englert duality, **illustrative boundary benchmarks (C1–C4)**, autopoiesis vs. Markov blankets, three-condition independence (**Table 10**), and concise responses.',
      '**Methodological Scope:** This is a strictly theoretical and formal inquiry; illustrative benchmarks **C1–C4** (§11, **Table 7**) map Tier-(ii) framework conditions onto published experimental baselines (**Hensen et al. 2015; Giustina et al. 2015; Shalm et al. 2015; Stefanov et al. 2002; Salart et al. 2008; Zurek 2003; Love et al. 2013**) and theoretical constraints (**Eberhard 1993; Bancal et al. 2012, *theory***) without claiming single-experiment falsification.'
    ],
    equations: [
      {
        label: '(B.1)',
        unicodeHtml: '[Proven] Theorem 1 &amp; M<sub>~A1..~A3</sub>  ↔  [Argued] Def. 1, A1–A3 &amp; 32-Row Rubric  ↔  [Conjectured] Open Conj. 1 &amp; C1–C4 Regimes',
        caption: 'Epistemic status stratification unifying formal proofs, philosophical argument, and open illustrative benchmarks.',
        plainMeaning: 'Proven results, philosophical arguments, and open conjectures or benchmarks are separated throughout the text.'
      }
    ],
    reproducibilityLedger: [
      { checkpoint: 'Proven Core [Proven]', formula: 'Thm 1 NSOE, binary d=2 D²+V²≤1, M_~A1..~A3', referenceConstants: 'Section 1, Section 4, Section 5, Appendix A', computedOutput: 'Finite-capacity & 3-model proofs' },
      { checkpoint: 'Argued Synthesis [Argued]', formula: 'Closed-loop Def. 1, Tier-(ii) A1–A3, 7 interlocutors, Table 4', referenceConstants: 'Sections 1–3, 5–6 (32 unmerged accounts)', computedOutput: 'Primary-text & structural synthesis' },
      { checkpoint: 'Open / Illustrative [Conjectured]', formula: 'Open Conjecture 1 (S4H-TI) & Benchmarks C1–C4', referenceConstants: 'Theoretical synthesis; published experimental baselines only', computedOutput: 'Principled Tier-(ii) boundary illustrations' }
    ]
  }
];

// Alphabetical Author-Date Master Bibliography Pool filtered 1-to-1 per paper via getPaperReferences(paperId)
export const SYNTHESE_REFERENCES: SyntheseReference[] = [
  { id: 1, citation: 'Adlam, E., & Rovelli, C. (2023). Information is physical: Cross-perspective links in relational quantum mechanics. Philosophy of Physics, 1(1), 1–19. https://doi.org/10.31389/pop.8' },
  { id: 2, citation: 'Albert, D. Z. (2000). Time and chance. Harvard University Press.' },
  { id: 3, citation: 'Allen, J. F. (1983). Maintaining knowledge about temporal intervals. Communications of the ACM, 26(11), 832–843. https://doi.org/10.1145/182.358434' },
  { id: 4, citation: 'Ameriks, K. (2000). Kant’s theory of mind: An analysis of the paralogisms of pure reason (2nd ed.). Oxford University Press.' },
  { id: 5, citation: 'Areces, C., & ten Cate, B. (2007). Hybrid logics. In P. Blackburn, J. van Benthem, & F. Wolter (Eds.), Handbook of modal logic (pp. 821–868). Elsevier.' },
  { id: 6, citation: 'Arnold, D. (2005). Buddhists, Brahmins, and belief: Epistemology in South Asian philosophy of religion. Columbia University Press.' },
  { id: 7, citation: 'Awodey, S. (2010). Category theory (2nd ed.). Oxford University Press.' },
  { id: 8, citation: 'Bancal, J.-D., Pironio, S., Acín, A., Liang, Y.-C., Scarani, V., & Gisin, N. (2012). Quantum non-locality based on finite-speed causal influences leads to superluminal signalling. Nature Physics, 8(12), 867–870. https://doi.org/10.1038/nphys2460' },
  { id: 9, citation: 'Bassi, A., & Ghirardi, G. (2000). Decoherent histories and realism. Journal of Statistical Physics, 98(1–2), 457–494. https://doi.org/10.1023/A:1018647510799' },
  { id: 10, citation: 'Bell, J. S. (1987). Speakable and unspeakable in quantum mechanics. Cambridge University Press.' },
  { id: 11, citation: 'Bell, J. S. (1990). Against ‘measurement’. Physics World, 3(8), 33–40. https://doi.org/10.1088/2058-7058/3/8/26' },
  { id: 12, citation: 'Bermúdez, J. L. (1998). The paradox of self-consciousness. MIT Press.' },
  { id: 13, citation: 'Bitbol, M. (2007). Physical relations or functional relations? A non-metaphysical construal of Rovelli’s relational quantum mechanics. PhilSci-Archive. http://philsci-archive.pitt.edu/3506/' },
  { id: 14, citation: 'Bitbol, M. (2021). Is the life-world a quantum reality? Phenomenological reconstruction and relational mechanics. Synthese, 198(9), 8641–8662. https://doi.org/10.1007/s11229-020-02591-6' },
  { id: 15, citation: 'Blackburn, P. (2001). Representation, reasoning, and relational structures: A hybrid logic manifesto. Logic Journal of the IGPL, 9(3), 339–365. https://doi.org/10.1093/jigpal/9.3.339' },
  { id: 16, citation: 'Blanke, O., & Metzinger, T. (2009). Full-body illusions and minimal phenomenal selfhood. Trends in Cognitive Sciences, 13(1), 7–13. https://doi.org/10.1016/j.tics.2008.10.003' },
  { id: 17, citation: 'Bohm, D. (1952). A suggested interpretation of the quantum theory in terms of “hidden” variables, I & II. Physical Review, 85(2), 166–193. https://doi.org/10.1103/PhysRev.85.166' },
  { id: 18, citation: 'Bohr, N. (1935). Can quantum-mechanical description of physical reality be considered complete? Physical Review, 48(8), 696–702. https://doi.org/10.1103/PhysRev.48.696' },
  { id: 19, citation: 'Bong, K.-W., Utreras-Alarcón, A., Ghafari, F., Liang, Y.-C., Tischler, N., Cavalcanti, E. G., Pryde, G. J., & Wiseman, H. M. (2020). A strong no-go theorem on the Wigner’s friend paradox. Nature Physics, 16(12), 1199–1205. https://doi.org/10.1038/s41567-020-0990-x' },
  { id: 20, citation: 'Brandão, F. G. S. L., Piani, M., & Horodecki, P. (2015). Generic emergence of classical features in quantum Darwinism. Nature Communications, 6, 7908. https://doi.org/10.1038/ncomms8908' },
  { id: 21, citation: 'Breuer, T. (1995). The impossibility of accurate state self-measurements. Philosophy of Science, 62(2), 197–214. https://doi.org/10.1086/289852' },
  { id: 22, citation: 'Brook, A. (1994). Kant and the mind. Cambridge University Press.' },
  { id: 23, citation: 'Bruineberg, J., Dolega, K., Dewhurst, J., & Baltazar, M. (2022). The emperor’s new Markov blankets. Behavioral and Brain Sciences, 45, e183. https://doi.org/10.1017/S0140525X21002351' },
  { id: 24, citation: 'Brukner, Č. (2018). A no-go theorem for observer-independent facts. Entropy, 20(5), 350. https://doi.org/10.3390/e20050350' },
  { id: 25, citation: 'Brukner, Č. (2021). Qubits are not observers—A no-go theorem. arXiv:2107.03513.' },
  { id: 26, citation: 'Buchholz, D., D’Antoni, C., & Fredenhagen, K. (1987). The universal structure of local algebras. Communications in Mathematical Physics, 111(1), 123–135. https://doi.org/10.1007/BF01239019' },
  { id: 27, citation: 'Buchholz, D., & Verch, R. (1995). Scaling algebras and renormalization group in algebraic quantum field theory. Reviews in Mathematical Physics, 7(8), 1195–1239. https://doi.org/10.1142/S0129055X9500044X' },
  { id: 28, citation: 'Buchholz, D., & Wichmann, E. H. (1986). Causal independence and the energy-level density of states in local quantum field theory. Communications in Mathematical Physics, 106(2), 321–341. https://doi.org/10.1007/BF01215303' },
  { id: 29, citation: 'Candrakīrti. (c. 600 CE/1979). Lucid exposition of the middle way: The essential chapters from the Prasannapadā of Candrakīrti (M. Sprung, Trans.). Prajñā Press.' },
  { id: 30, citation: 'Candrakīrti. (c. 600 CE/1989). Madhyamakāvatāra (Entering the Middle Way; C. W. Huntington Jr. with G. N. Wangchen, Trans., The emptiness of emptiness). University of Hawaii Press.' },
  { id: 31, citation: 'Cavalcanti, E. G. (2021). The view from a Wigner bubble. Foundations of Physics, 51(2), 39. https://doi.org/10.1007/s10701-021-00417-0' },
  { id: 32, citation: 'Chalmers, D. J. (1995). Facing up to the problem of consciousness. Journal of Consciousness Studies, 2(3), 200–219.' },
  { id: 33, citation: 'Chalmers, D. J. (1996). The conscious mind: In search of a fundamental theory. Oxford University Press.' },
  { id: 34, citation: 'Connes, A. (1973). Une classification des facteurs de type III. Annales Scientifiques de l’École Normale Supérieure, 6(2), 133–252. https://doi.org/10.24033/asens.1247' },
  { id: 35, citation: 'Cramer, J. G. (1986). The transactional interpretation of quantum mechanics. Reviews of Modern Physics, 58(3), 647–687. https://doi.org/10.1103/RevModPhys.58.647' },
  { id: 36, citation: 'Dainton, B. (2000). Stream of consciousness: Unity and continuity in conscious experience. Routledge.' },
  { id: 37, citation: 'Deleuze, G. (1968). Différence et répétition. Presses Universitaires de France.' },
  { id: 38, citation: 'Dennett, D. C. (1991). Real patterns. Journal of Philosophy, 88(1), 27–51. https://doi.org/10.2307/2027085' },
  { id: 39, citation: 'Dennett, D. C. (1992). The self as a center of narrative gravity. In F. S. Kessel, P. M. Cole, & D. L. Johnson (Eds.), Self and consciousness: Multiple perspectives (pp. 103–115). Lawrence Erlbaum.' },
  { id: 40, citation: 'Derrida, J. (1967). La voix et le phénomène (Ch. 5, pp. 60–69). Presses Universitaires de France.' },
  { id: 41, citation: 'Descartes, R. (1641/1984). Meditations on first philosophy (AT VII; J. Cottingham, Trans.). Cambridge University Press.' },
  { id: 42, citation: 'd’Espagnat, B. (1976). Conceptual foundations of quantum mechanics (2nd ed.). Benjamin.' },
  { id: 43, citation: 'Di Biagio, A., & Rovelli, C. (2021). Stable facts, relative facts. Foundations of Physics, 51(1), 30. https://doi.org/10.1007/s10701-021-00429-w' },
  { id: 44, citation: 'Di Biagio, A., & Rovelli, C. (2022). Relational quantum mechanics is about facts, not states: A reply to Pienaar and Brukner. Foundations of Physics, 52(3), 62. https://doi.org/10.1007/s10701-022-00579-5' },
  { id: 45, citation: 'Dignāga. (c. 500 CE/1968). Pramāṇasamuccaya (Ch. 1; M. Hattori, Trans.). Harvard University Press.' },
  { id: 46, citation: 'Doplicher, S., & Longo, R. (1984). Standard and split inclusions of von Neumann factors. Inventiones Mathematicae, 75(3), 493–536. https://doi.org/10.1007/BF01388641' },
  { id: 47, citation: 'Dowker, F., & Kent, A. (1996). On the consistent histories approach to quantum mechanics. Journal of Statistical Physics, 82(5–6), 1575–1646. https://doi.org/10.1007/BF02183396' },
  { id: 48, citation: 'Dunne, J. D. (2004). Foundations of Dharmakīrti’s philosophy (with translations from Pramāṇavārttika). Wisdom Publications.' },
  { id: 49, citation: 'Eberhard, P. H. (1993). Background level and counter efficiencies required for a loophole-free Einstein-Podolsky-Rosen experiment. Physical Review A, 47(2), R747–R750. https://doi.org/10.1103/PhysRevA.47.R747' },
  { id: 50, citation: 'Efron, R. (1970). Effect of stimulus duration on perceptual onset and offset latencies. Perception & Psychophysics, 8(4), 231–234. https://doi.org/10.3758/BF03210211' },
  { id: 51, citation: 'Englert, B.-G. (1996). Fringe visibility and which-way information: An inequality. Physical Review Letters, 77(11), 2154–2157. https://doi.org/10.1103/PhysRevLett.77.2154' },
  { id: 52, citation: 'Esfeld, M., & Lam, V. (2008). Moderate structural realism about space-time. Synthese, 160(1), 27–46. https://doi.org/10.1007/s11229-006-9076-2' },
  { id: 53, citation: 'Evans, G. (1982). The varieties of reference (J. McDowell, Ed.). Oxford University Press.' },
  { id: 54, citation: 'Everett, H. III. (1957). “Relative state” formulation of quantum mechanics. Reviews of Modern Physics, 29(3), 454–462. https://doi.org/10.1103/RevModPhys.29.454' },
  { id: 55, citation: 'Fewster, C. J., & Verch, R. (2020). Quantum fields and local measurements. Communications in Mathematical Physics, 378(2), 851–889. https://doi.org/10.1007/s00220-020-03800-6' },
  { id: 56, citation: 'Fitting, M., & Mendelsohn, R. L. (1998). First-order modal logic (Ch. 4–5). Kluwer.' },
  { id: 57, citation: 'Foucault, M. (1977/1980). The confession of the flesh (Le jeu de Michel Foucault). In C. Gordon (Ed.), Power/knowledge: Selected interviews and other writings 1972–1977 (pp. 194–228). Pantheon Books.' },
  { id: 58, citation: 'Fraisse, P. (1984). Perception and estimation of time. Annual Review of Psychology, 35, 1–36. https://doi.org/10.1146/annurev.ps.35.020184.000245' },
  { id: 59, citation: 'Frankish, K. (2016). Illusionism as a theory of consciousness. Journal of Consciousness Studies, 23(11–12), 11–39.' },
  { id: 60, citation: 'Frauchiger, D., & Renner, R. (2018). Quantum theory cannot consistently describe the use of itself. Nature Communications, 9, 3711. https://doi.org/10.1038/s41467-018-05739-8' },
  { id: 61, citation: 'Fricker, M. (2007). Epistemic injustice: Power and the ethics of knowing. Oxford University Press.' },
  { id: 62, citation: 'Friedman, M. (2001). Dynamics of reason. CSLI Publications.' },
  { id: 63, citation: 'Friedman, M. (2008). Space, time, and geometry: Relativized a priori principles in physical theory. In M. Carrier, D. Howard, & J. Kourany (Eds.), The challenge of the social and the pressure of practice (pp. 221–240). University of Pittsburgh Press.' },
  { id: 64, citation: 'Friston, K. (2013). Life as we know it. Journal of the Royal Society Interface, 10(86), 20130475. https://doi.org/10.1098/rsif.2013.0475' },
  { id: 65, citation: 'Fuchs, C. A., & Schack, R. (2013). Quantum-Bayesian coherence. Reviews of Modern Physics, 85(4), 1693–1715. https://doi.org/10.1103/RevModPhys.85.1693' },
  { id: 66, citation: 'Fuchs, C. A., & van de Graaf, J. (1999). Cryptographic distinguishability measures for quantum-mechanical states. IEEE Transactions on Information Theory, 45(4), 1216–1227. https://doi.org/10.1109/18.761271' },
  { id: 67, citation: 'Gallagher, S. (2000). Philosophical conceptions of the self: Implications for cognitive science. Trends in Cognitive Sciences, 4(1), 14–21. https://doi.org/10.1016/S1364-6613(99)01417-5' },
  { id: 68, citation: 'Gallagher, S., & Zahavi, D. (2021). The phenomenological mind (3rd ed.). Routledge.' },
  { id: 69, citation: 'Garfield, J. L. (1995). The fundamental wisdom of the Middle Way: Nāgārjuna’s Mūlamadhyamakakārikā. Oxford University Press.' },
  { id: 70, citation: 'Ghirardi, G. C., Rimini, A., & Weber, T. (1986). Unified dynamics for microscopic and macroscopic systems. Physical Review D, 34(2), 470–491. https://doi.org/10.1103/PhysRevD.34.470' },
  { id: 71, citation: 'Giustina, M., Versteegh, M. A. M., Wengerowsky, S., Handsteiner, J., Hochrainer, A., Phelan, K., Steinlechner, F., Kofler, J., Larsson, J.-Å., Abellán, C., Amaya, W., Pruneri, V., Mitchell, M. W., Beyer, J., Gerrits, T., Lita, A. E., Shalm, L. K., Nam, S. W., Scheidl, T., Ursin, R., Wittmann, B., & Zeilinger, A. (2015). Significant-loophole-free test of Bell’s theorem with entangled photons. Physical Review Letters, 115(25), 250401. https://doi.org/10.1103/PhysRevLett.115.250401' },
  { id: 72, citation: 'Greenberger, D. M., & Yasin, A. (1988). Simultaneous wave and particle knowledge in a neutron interferometer. Physics Letters A, 128(8), 391–394. https://doi.org/10.1016/0375-9601(88)90114-4' },
  { id: 73, citation: 'Haagerup, U. (1987). Connes’ bicentralizer problem and uniqueness of the injective factor of type III₁. Acta Mathematica, 158, 95–148. https://doi.org/10.1007/BF02392257' },
  { id: 74, citation: 'Haraway, D. (1988). Situated knowledges: The science question in feminism and the privilege of partial perspective. Feminist Studies, 14(3), 575–599. https://doi.org/10.2307/3178066' },
  { id: 75, citation: 'Harding, S. (1991). Whose science? Whose knowledge? Thinking from women’s lives. Cornell University Press.' },
  { id: 76, citation: 'Healey, R. (2022). Securing the objectivity of relative facts in the quantum world. Foundations of Physics, 52(4), 88. https://doi.org/10.1007/s10701-022-00603-8' },
  { id: 77, citation: 'Heidegger, M. (1927/1962). Being and time (Sein und Zeit; J. Macquarrie & E. Robinson, Trans.). Harper & Row.' },
  { id: 78, citation: 'Heidegger, M. (1987/2001). Zollikon seminars (M. Boss, Ed.). Northwestern University Press.' },
  { id: 79, citation: 'Helstrom, C. W. (1976). Quantum detection and estimation theory. Academic Press.' },
  { id: 80, citation: 'Henry, M. (1963/1973). The essence of manifestation (G. Etzkorn, Trans.). Nijhoff.' },
  { id: 81, citation: 'Hensen, B., Bernien, H., Dréau, A. E., Reiserer, A., Kalb, N., Blok, M. S., Ruitenberg, J., Vermeulen, R. F. L., Schouten, R. N., Abellán, C., Amaya, W., Pruneri, V., Mitchell, M. W., Markham, M., Twitchen, D. J., Elkouss, D., Wehner, S., Taminiau, T. H., & Hanson, R. (2015). Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres. Nature, 526(7575), 682–686. https://doi.org/10.1038/nature15759' },
  { id: 82, citation: 'Hofstadter, D. R. (1979). Gödel, Escher, Bach: An eternal golden braid. Basic Books.' },
  { id: 83, citation: 'Husserl, E. (1900–1901/2001). Logical investigations (Vol. 2, Inv. V; J. N. Findlay, Trans.). Routledge.' },
  { id: 84, citation: 'Husserl, E. (1913/2014). Ideas for a pure phenomenology and phenomenological philosophy: First book (§57, Hua III/1; D. O. Dahlstrom, Trans.). Hackett.' },
  { id: 85, citation: 'Husserl, E. (1931/1960). Cartesian meditations (§§49–58, Hua I; D. Cairns, Trans.). Nijhoff.' },
  { id: 86, citation: 'Husserl, E. (1966/1991). On the phenomenology of the consciousness of internal time (Hua X; J. B. Brough, Trans.). Kluwer.' },
  { id: 87, citation: 'Husserl, E. (2001). Die Bernauer Manuskripte über das Zeitbewusstsein (1917/18, Hua XXXIII). Kluwer.' },
  { id: 88, citation: 'Jaeger, G., Shimony, A., & Vaidman, L. (1995). Two interferometric complementarities. Physical Review A, 51(1), 54–67. https://doi.org/10.1103/PhysRevA.51.54' },
  { id: 89, citation: 'Kant, I. (1781/1787/1998). Critique of pure reason (P. Guyer & A. W. Wood, Trans.). Cambridge University Press.' },
  { id: 90, citation: 'Kellner, B. (2010). Self-awareness (svasaṃvedana) in Dignāga’s Pramāṇasamuccaya and -vṛtti. Journal of Indian Philosophy, 38(3), 203–231. https://doi.org/10.1007/s10781-010-9091-y' },
  { id: 91, citation: 'Kim, J. (1998). Mind in a physical world: An essay on the mind-body problem and mental causation. MIT Press.' },
  { id: 92, citation: 'Kirchhoff, M., Parr, T., Palacios, E., Friston, K., & Kiverstein, J. (2018). Markov blankets and life: Entropy, boundaries, and the free energy principle. Journal of the Royal Society Interface, 15(138), 20170792. https://doi.org/10.1098/rsif.2017.0792' },
  { id: 93, citation: 'Kleene, S. C. (1938). On notation for ordinal numbers. Journal of Symbolic Logic, 3(4), 150–155. https://doi.org/10.2307/2267778' },
  { id: 94, citation: 'Kriegel, U. (2009). Subjective consciousness: A self-representational theory. Oxford University Press.' },
  { id: 95, citation: 'Lacan, J. (1966/2006). Écrits (B. Fink, Trans.). W. W. Norton.' },
  { id: 96, citation: 'Lacan, J. (1973/1978). The four fundamental concepts of psychoanalysis (Book XI; A. Sheridan, Trans.). W. W. Norton.' },
  { id: 97, citation: 'Ladyman, J., & Ross, D. (2007). Every thing must go: Metaphysics naturalized. Oxford University Press.' },
  { id: 98, citation: 'Landauer, R. (1961). Irreversibility and heat generation in the computing process. IBM Journal of Research and Development, 5(3), 183–191. https://doi.org/10.1147/rd.53.0183' },
  { id: 99, citation: 'Lazarovici, D., & Hubert, M. (2019). How quantum mechanics can consistently describe the use of itself. Scientific Reports, 9, 470. https://doi.org/10.1038/s41598-018-37535-1' },
  { id: 100, citation: 'Levinas, E. (1961/1969). Totality and infinity (A. Lingis, Trans.). Duquesne University Press.' },
  { id: 101, citation: 'Levinas, E. (1974/1981). Otherwise than being, or beyond essence (A. Lingis, Trans.). Nijhoff.' },
  { id: 102, citation: 'Longino, H. E. (1990). Science as social knowledge: Values and objectivity in scientific inquiry. Princeton University Press.' },
  { id: 103, citation: 'Longuenesse, B. (1998). Kant and the capacity to judge. Princeton University Press.' },
  { id: 104, citation: 'Love, S. A., Petrini, K., Cheng, A., & Pollick, F. E. (2013). A psychophysical investigation of differences between synchrony and temporal order judgments. PLoS ONE, 8(1), e54798. https://doi.org/10.1371/journal.pone.0054798' },
  { id: 105, citation: 'Luhmann, N. (1995). Social systems (J. Bednarz Jr., Trans.). Stanford University Press.' },
  { id: 106, citation: 'MacKay, D. M. (1956). The epistemological problem for automata. In C. E. Shannon & J. McCarthy (Eds.), Automata studies (pp. 235–251). Princeton University Press.' },
  { id: 107, citation: 'Mac Lane, S. (1998). Categories for the working mathematician (2nd ed.). Springer.' },
  { id: 108, citation: 'Mandelstam, L., & Tamm, I. (1945). The uncertainty relation between energy and time in nonrelativistic quantum mechanics. Journal of Physics (USSR), 9, 249–254.' },
  { id: 109, citation: 'Margolus, N., & Levitin, L. B. (1998). The maximum speed of dynamical evolution. Physica D, 120(1–2), 188–195. https://doi.org/10.1016/S0167-2789(98)00054-2' },
  { id: 110, citation: 'Marion, J.-L. (1997/2002). Being given: Toward a phenomenology of givenness (J. L. Kosky, Trans.). Stanford University Press.' },
  { id: 111, citation: 'Maturana, H. R., & Varela, F. J. (1980). Autopoiesis and cognition: The realization of the living. Reidel.' },
  { id: 112, citation: 'Merleau-Ponty, M. (1945/2012). Phenomenology of perception (D. A. Landes, Trans.). Routledge.' },
  { id: 113, citation: 'Merleau-Ponty, M. (1964/1968). The visible and the invisible (A. Lingis, Trans.). Northwestern University Press.' },
  { id: 114, citation: 'Metzinger, T. (2003). Being no one: The self-model theory of subjectivity. MIT Press.' },
  { id: 115, citation: 'Muciño, R., Okon, E., & Sudarsky, D. (2022). Assessing relational quantum mechanics. Synthese, 200(5), 399. https://doi.org/10.1007/s11229-022-03886-6' },
  { id: 116, citation: 'Nagel, T. (1986). The view from nowhere. Oxford University Press.' },
  { id: 117, citation: 'Nancy, J.-L. (1996/2000). Being singular plural (R. D. Richardson & A. E. O’Byrne, Trans.). Stanford University Press.' },
  { id: 118, citation: 'Nebel, B., & Bürckert, H.-J. (1995). Reasoning about temporal relations: A maximal tractable subclass of Allen’s interval algebra. Journal of the ACM, 42(1), 43–66. https://doi.org/10.1145/200836.200848' },
  { id: 119, citation: 'Noë, A. (2004). Action in perception. MIT Press.' },
  { id: 120, citation: 'Parfit, D. (1984). Reasons and persons. Oxford University Press.' },
  { id: 121, citation: 'Parrondo, J. M. R., Horowitz, J. M., & Sagawa, T. (2015). Thermodynamics of information. Nature Physics, 11(2), 131–139. https://doi.org/10.1038/nphys3230' },
  { id: 122, citation: 'Pienaar, J. (2021). A quintet of quandaries: Five no-go theorems for relational quantum mechanics. Foundations of Physics, 51(5), 97. https://doi.org/10.1007/s10701-021-00500-6' },
  { id: 123, citation: 'Pöppel, E. (1997). A hierarchical model of temporal perception. Trends in Cognitive Sciences, 1(2), 56–61. https://doi.org/10.1016/S1364-6613(97)01008-5' },
  { id: 124, citation: 'Pöppel, E. (2009). Pre-semantically defined temporal windows for cognitive processing. Philosophical Transactions of the Royal Society B, 364(1525), 1887–1896. https://doi.org/10.1098/rstb.2009.0015' },
  { id: 125, citation: 'Price, H. (1996). Time’s arrow and Archimedes’ point. Oxford University Press.' },
  { id: 126, citation: 'Putnam, H. (1981). Reason, truth and history. Cambridge University Press.' },
  { id: 127, citation: 'Quine, W. V. O. (1951). Two dogmas of empiricism. Philosophical Review, 60(1), 20–43. https://doi.org/10.2307/2181906' },
  { id: 128, citation: 'Reeh, H., & Schlieder, S. (1961). Bemerkungen zur Unitäräquivalenz von Lorentzinvarianten Feldern. Il Nuovo Cimento, 22(5), 1051–1068. https://doi.org/10.1007/BF02787889' },
  { id: 129, citation: 'Roos, H. (1970). Independence of local algebras in quantum field theory. Communications in Mathematical Physics, 16(3), 238–246. https://doi.org/10.1007/BF01646790' },
  { id: 130, citation: 'Rosen, R. (1991). Life itself: A comprehensive inquiry into the nature, origin, and fabrication of life. Columbia University Press.' },
  { id: 131, citation: 'Rosenthal, D. M. (2005). Consciousness and mind. Oxford University Press.' },
  { id: 132, citation: 'Rössler, O. E. (1987). Endophysics. In J. L. Casti & A. Karlqvist (Eds.), Real brains, artificial minds (pp. 25–46). North-Holland.' },
  { id: 133, citation: 'Rovelli, C. (1996). Relational quantum mechanics. International Journal of Theoretical Physics, 35(8), 1637–1678. https://doi.org/10.1007/BF02302261' },
  { id: 134, citation: 'Rovelli, C. (2021). Helgoland: Making sense of the quantum revolution. Riverhead Books.' },
  { id: 135, citation: 'Salart, D., Baas, A., Branciard, C., Gisin, N., & Zbinden, H. (2008). Testing the speed of “spooky action at a distance”. Nature, 454(7206), 861–864. https://doi.org/10.1038/nature07121' },
  { id: 136, citation: 'Śaṅkara. (c. 780 CE/1979). A thousand teachings: The Upadeśasāhasrī of Śaṅkara (S. Mayeda, Trans.). University of Tokyo Press.' },
  { id: 137, citation: 'Sartre, J.-P. (1936/1957). The transcendence of the ego (F. Williams & R. Kirkpatrick, Trans.). Noonday Press.' },
  { id: 138, citation: 'Schwitzgebel, E. (2008). The unreliability of naive introspection. Philosophical Review, 117(2), 245–273. https://doi.org/10.1215/00318108-2007-037' },
  { id: 139, citation: 'Seifert, U. (2012). Stochastic thermodynamics, fluctuation theorems and molecular machines. Reports on Progress in Physics, 75(12), 126001. https://doi.org/10.1088/0034-4885/75/12/126001' },
  { id: 140, citation: 'Shalm, L. K., Meyer-Scott, E., Christensen, B. G., Bierhorst, P., Wayne, M. A., Stevens, M. J., Gerrits, T., Glancy, S., Hamel, D. R., Allman, M. S., Coakley, K. J., Dyer, S. D., Hodge, C., Lita, A. E., Verma, V. B., Lambrocco, C., Tortorici, E., Migdall, A. L., Zhang, Y., Kumor, D. R., Farr, W. H., Marsili, F., Shaw, M. D., Stern, J. A., Abellán, C., Amaya, W., Pruneri, V., Jennewein, T., Mitchell, M. W., Kwiat, P. G., Bienfang, J. C., Mirin, R. P., Knill, E., & Nam, S. W. (2015). Strong loophole-free test of local realism. Physical Review Letters, 115(25), 250402. https://doi.org/10.1103/PhysRevLett.115.250402' },
  { id: 141, citation: 'Shoemaker, S. (1968). Self-reference and self-awareness. Journal of Philosophy, 65(19), 555–567. https://doi.org/10.2307/2024121' },
  { id: 142, citation: 'Sider, T. (2001). Four-dimensionalism: An ontology of persistence and time. Oxford University Press.' },
  { id: 143, citation: 'Silberstein, M., Stuckey, W. M., & McDevitt, T. (2018). Beyond the dynamical universe. Oxford University Press.' },
  { id: 144, citation: 'Spencer-Brown, G. (1969). Laws of form. Allen & Unwin.' },
  { id: 145, citation: 'Stefanov, A., Zbinden, H., Gisin, N., & Suarez, A. (2002). Quantum correlations with spacelike separated beam splitters in motion. Physical Review Letters, 88(12), 120404. https://doi.org/10.1103/PhysRevLett.88.120404' },
  { id: 146, citation: 'Strawson, G. (2009). Selves: An essay in revisionary metaphysics. Oxford University Press.' },
  { id: 147, citation: 'Strawson, P. F. (1966). The bounds of sense: An essay on Kant’s Critique of Pure Reason. Methuen.' },
  { id: 148, citation: 'Summers, S. J. (1990). On the independence of local algebras in quantum field theory. Reviews in Mathematical Physics, 2(2), 201–247. https://doi.org/10.1142/S0129055X90000090' },
  { id: 149, citation: 'Takesaki, M. (1970). Tomita’s theory of modular Hilbert algebras and its applications. Springer.' },
  { id: 150, citation: 'Thompson, E. (2020). Why I am not a Buddhist. Yale University Press.' },
  { id: 151, citation: 'Turing, A. M. (1936). On computable numbers, with an application to the Entscheidungsproblem. Proceedings of the London Mathematical Society, 42(2), 230–265.' },
  { id: 152, citation: 'van Fraassen, B. C. (2008). Scientific representation: Paradoxes of perspective. Oxford University Press.' },
  { id: 153, citation: 'van Wassenhove, V., Grant, K. W., & Poeppel, D. (2007). Temporal window of integration in auditory-visual speech perception. Neuropsychologia, 45(3), 598–607. https://doi.org/10.1016/j.neuropsychologia.2006.01.001' },
  { id: 154, citation: 'Varela, F. J. (1999). The specious present: A neurophenomenology of time consciousness. In J. Petitot et al. (Eds.), Naturalizing phenomenology (pp. 266–314). Stanford University Press.' },
  { id: 155, citation: 'Vidyāraṇya. (c. 1380 CE/1967). Pañcadaśī (Swami Swāhānanda, Trans.). Sri Ramakrishna Math.' },
  { id: 156, citation: 'von Foerster, H. (1981). Observing systems. Intersystems Publications.' },
  { id: 157, citation: 'von Neumann, J. (1932/1955). Mathematical foundations of quantum mechanics (R. T. Beyer, Trans.). Princeton University Press.' },
  { id: 158, citation: 'Wallace, D. (2010). Gravity, entropy, and cosmology: In search of clarity. British Journal for the Philosophy of Science, 61(3), 513–540. https://doi.org/10.1093/bjps/axp048' },
  { id: 159, citation: 'Wallace, D. (2012). The emergent multiverse: Quantum theory according to the Everett interpretation. Oxford University Press.' },
  { id: 160, citation: 'Westerhoff, J. (2009). Nāgārjuna’s Madhyamaka: A philosophical introduction. Oxford University Press.' },
  { id: 161, citation: 'Williford, K. (2006). The self-representational structure of consciousness. In U. Kriegel & K. Williford (Eds.), Self-representational approaches to consciousness (pp. 111–142). MIT Press.' },
  { id: 162, citation: 'Wiseman, H. M., Cavalcanti, E. G., & Rieffel, E. G. (2023). The “thoughtful” Local Friendliness no-go theorem: A prospective experiment with new assumptions to suit. Quantum, 7, 1112. https://doi.org/10.22331/q-2023-09-14-1112' },
  { id: 163, citation: 'Wittgenstein, L. (1921/1922). Tractatus logico-philosophicus (C. K. Ogden, Trans.). Kegan Paul.' },
  { id: 164, citation: 'Wittmann, M. (2011). Moments in time. Frontiers in Integrative Neuroscience, 5, 66. https://doi.org/10.3389/fnint.2011.00066' },
  { id: 165, citation: 'Wolpert, D. H. (2008). Physical limits of inference. Physica D: Nonlinear Phenomena, 237(9), 1257–1281. https://doi.org/10.1016/j.physd.2008.03.040' },
  { id: 166, citation: 'Zahavi, D. (1999). Self-awareness and alterity: A phenomenological investigation. Northwestern University Press.' },
  { id: 167, citation: 'Zhuangzi. (c. 300 BCE/2013). The complete works of Zhuangzi (Ch. 2, Qiwulun; B. Watson, Trans.). Columbia University Press.' },
  { id: 168, citation: 'Zurek, W. H. (2003). Decoherence, einselection, and the quantum origins of the classical. Reviews of Modern Physics, 75(3), 715–775. https://doi.org/10.1103/RevModPhys.75.715' },
  { id: 169, citation: 'Zurek, W. H. (2009). Quantum Darwinism. Nature Physics, 5(3), 181–188. https://doi.org/10.1038/nphys1202' }
];

export function filterReferencesForText(corpusText: string): SyntheseReference[] {
  const cleaned = corpusText.replace(/[’']s\b/g, '');
  return SYNTHESE_REFERENCES.filter((ref) => {
    const yearMatch = ref.citation.match(/\(((?:c\.\s*)?\d{3,4}(?:\s*(?:BCE|CE))?(?:\/\d{4})?[a-z]?)\)/i);
    const authorMatch = ref.citation.match(/^([^.(]+)/);
    const rawAuthor = authorMatch ? authorMatch[1] : '';
    const firstSurname = rawAuthor.split(',')[0].split('&')[0].trim().split(/\s+/).pop() || '';
    if (!firstSurname || !cleaned.includes(firstSurname)) return false;
    if (!yearMatch) return true;
    const years = yearMatch[1].match(/\d{4}[a-z]?|\b\d{3,4}\s*(?:BCE|CE)/gi) || [];
    return years.length === 0 || years.some((y) => cleaned.includes(y));
  }).map((r, idx) => ({ id: idx + 1, citation: r.citation }));
}

export function getPaperOneCorpusText(): string {
  return [
    ...SYNTHESE_ABSTRACT,
    ...SYNTHESE_PLAIN_SUMMARY,
    ...SYNTHESE_CHAPTERS.flatMap((c) => [
      c.title,
      c.epigraph,
      ...c.chapterIntro,
      ...c.subsections.flatMap((s) => [
        s.title,
        s.epistemicFocus,
        ...s.paragraphs,
        s.theoremBox?.statement ?? '',
        ...(s.theoremBox?.proofSteps ?? []),
        s.theoremBox?.sourceNote ?? ''
      ])
    ]),
    ...SYNTHESE_APPENDICES.flatMap((a) => [
      a.summary,
      ...a.paragraphs,
      ...(a.theoremBoxes?.flatMap((t) => [t.statement, ...t.proofSteps, t.sourceNote]) ?? []),
      ...(a.refereeObjections?.flatMap((o) => [o.objection, o.reply]) ?? []),
      ...(a.reproducibilityLedger?.flatMap((l) => [l.checkpoint, l.formula, l.referenceConstants, l.computedOutput]) ?? [])
    ]),
    ...SYNTHESE_AXIOM_TABLE.flatMap((a) => [a.logicalStatus, a.constitutiveStatus, a.empiricalStatus, a.reductioOnDenial, a.falsificationTrigger, a.operationalFalsifierSpec]),
    ...SYNTHESE_SORT_SIGNATURE.map((s) => `${s.sortSymbol} ${s.sortName} ${s.domainAndQuantification} ${s.axiomaticRole}`),
    ...SYNTHESE_NOTATION_TABLE.map((n) => `${n.symbol} ${n.role} ${n.firstDefined}`),
    ...SYNTHESE_32_MATRIX.map((m) => `${m.framework} ${m.statusNote}`),
    ...SYNTHESE_SYMBOL_GLOSSARY.map((s) => `${s.symbol} ${s.name} ${s.definition}`),
    ...SYNTHESE_GLOSSARY.map((g) => `${g.term} ${g.definition}`),
    ...TABLE_1_1_OBSERVER_TAXONOMY.map((r) => `${r.school} ${r.keyThinkers} ${r.observerOntology}`),
    ...TABLE_2_1_PHENOMENOLOGY.map((r) => `${r.theory} ${r.coreClaim} ${r.paradoxEncountered}`),
    ...TABLE_3_0_RUPTURE_TYPES.map((r) => `${r.thinker} ${r.mechanism}`),
    ...TABLE_4_0_CUT_TAXONOMY.map((r) => `${r.cutType} ${r.formalSeat} ${r.mathematicalStatus} ${r.a3Mapping}`),
    ...TABLE_4_1_QUANTUM.map((r) => `${r.theory} ${r.observerSeat}`),
    ...TABLE_5_1_SYSTEMS.map((r) => `${r.theory} ${r.coreClaim}`),
    ...TABLE_6_2_MODEL_DISCRIMINATION.map((r) => `${r.crucible} ${r.standardQmAndRqm} ${r.bohmianMechanics} ${r.everettianBranching} ${r.discriminatingSignal}`),
    ...TABLE_7_1_IDENTITY_SYNTHESIS.map((r) => `${r.structuralCriterion} ${r.husserlPhenom} ${r.rovelliRqm} ${r.autopoiesisBio} ${r.fiberBundleFormal}`),
    ...TABLE_8_1_TESTABLE_CORRELATION.map((r) => `${r.channel} ${r.targetObservable} ${r.predictedSignal} ${r.nullConsequence}`),
    ...TABLE_8_4_AUXILIARY_ASSUMPTIONS.map((r) => `${r.crucible} ${r.isolatedAuxiliaries} ${r.decouplingGuard} ${r.interdependenceNote}`),
    ...SYNTHESE_INDEPENDENCE_MODELS.map((m) => `${m.domainAndStructure} ${m.diagnosticProof}`)
  ].join(' ');
}
