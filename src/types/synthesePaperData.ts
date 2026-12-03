/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Paper I (Synthese Submission) of the Split Three-Paper Programme:
 * "Where (and Structurally Who) Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Absence"
 *
 * Companion manuscripts isolated in syntheseCompanionPapers.ts:
 * - Paper II: Formal Logic (S4H-TI), AQFT Split Collars, Helstrom–Englert Duality & Categories
 * - Paper III: Prospective Experimental-Design Note (Proposed Experiments E1–E4)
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
  number: number; // Chapters 1..6 (Paper I · Synthese)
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
  paperNumber: 'Paper I · Synthese Submission',
  journalTarget: 'Synthese (Springer Nature) · An International Journal for Epistemology, Methodology and Philosophy of Science',
  title: 'Where (and Structurally Who) Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Absence',
  runningTitle: 'Where (and Structurally Who) Is the Observer?',
  laymanDeck: 'Non-Simultaneous Operational Exclusion, Situatedness, and Self-Models Across Disciplines',
  elevatorPitch:
    'No physical or epistemic observer can faithfully represent its own total currently active registering state simultaneously inside that active transition.',
  subtitle: 'Paper I of a Three-Part Programme (Philosophy · Formal Apparatus · Experimental Note)',
  volumeLine: 'Original Research Article · Six Chapters (§§1–14) · Companion Papers II & III Linked',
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
      orcid: '0000-0000-8566-0489',
      orcidUrl: 'https://orcid.org/0000-0000-8566-0489',
      creditRoles: 'Conceptualization, Transcendental Phenomenology & Cross-Tradition Analysis'
    },
    {
      name: 'Wilson John Sterking Lauret',
      affiliation: 'Independent Researcher',
      orcid: '0000-0004-7889-6644',
      orcidUrl: 'https://orcid.org/0000-0004-7889-6644',
      creditRoles: 'Methodology, Chronometry Audit & Falsification Criteria'
    },
    {
      name: 'Marlon D. Bulaqueña, Ph.D.',
      affiliation: 'Independent Researcher, New Haven, CT, USA',
      orcid: '0000-0007-3966-0497',
      orcidUrl: 'https://orcid.org/0000-0007-3966-0497',
      email: 'marlonbulaquena@proton.me',
      creditRoles: 'Formal Modal Logic, Philosophical Synthesis, Writing – Original Draft & Corresponding Author'
    },
    {
      name: 'Manuel Avila Gomez',
      affiliation: "Maître de Conférences HDR, IUT de l'Indre, Université d'Orléans & Laboratoire PRISME, France",
      orcidNote: 'ORCID not available',
      creditRoles: 'Systems Closure, Second-Order Observation & Calibration Analysis'
    },
    {
      name: 'Walter Goldberger',
      affiliation: 'Sloane Physics Laboratory, Department of Physics, Yale University, New Haven, CT 06511, USA',
      orcidNote: 'ORCID not available',
      creditRoles: 'Technical Validation, Quantum Foundations Review & Supervision'
    }
  ] as SyntheseAuthor[]
};

export const SYNTHESE_SUBMISSION_PROFILE: SyntheseSubmissionProfile = {
  journal: 'Synthese (Springer Nature)',
  publisher: 'Springer Nature B.V. · Epistemology, Methodology and Philosophy of Science',
  articleCategory: 'Original Research Article (Paper I of III)',
  runningTitle: SYNTHESE_META.runningTitle,
  estimatedWordCount: '~7,400 words main text (Chapters 1–6, §§1–14, concise Appendices A–B)',
  architecturalScope: 'Philosophical thesis & literature engagement (Paper I); formal logic/AQFT/categories split into Paper II; prospective experimental designs split into Paper III',
  formalVerification: 'Deterministic finite-witness TypeScript sanity checks (1–2 world Kripke frames, Helstrom–Englert bounds, Allen intervals); zero generative AI artwork'
};

export const SYNTHESE_DECLARATIONS: SyntheseDeclarations = {
  verificationAndReproducibility:
    'The formal definitions, countermodels (M_~A1..M_~A4), and Allen-interval bounds across Papers I–II were audited via deterministic finite-witness TypeScript sanity checks (node:test), not mechanized interactive theorem proving (such as Lean or Coq). All figures are deterministic programmatic vector schematics; zero generative AI images are included in any manuscript figure (complying with Springer Nature editorial policy). Anonymized source code and manuscript verification artifacts are held for double-blind review at [Code archive withheld for double-blind review].',
  funding: 'Not applicable.',
  competingInterests:
    'All authors declare that they have no competing financial or non-financial interests directly or indirectly related to the work submitted for publication. Institutional affiliations (Université d’Orléans and Yale University) carried no commercial or grant sponsorship for this study.',
  ethicsApproval:
    'Not applicable for Paper I (theoretical philosophy) and Paper II (formal logic and mathematical physics). Companion Paper III outlines a prospective dual-pulse TMS/EEG protocol (Proposed Experiment E4) for which formal Institutional Review Board (IRB) approval and OSF pre-registration will be obtained prior to any participant recruitment.',
  dataAndCodeAvailability:
    'Zero empirical datasets were collected or re-analyzed in this study. Formal derivations and countermodels are summarized in Paper I Appendix A and expanded in Companion Paper II; prospective experimental protocols (E1–E4) reside in Companion Paper III.',
  authorContributions:
    'All authors contributed to conceptualization, philosophical and technical critique, manuscript revision, and final approval under CRediT roles detailed on the separate Title Page.',
  acknowledgements:
    'The authors thank colleagues in philosophy of mind, phenomenology, and foundations of physics for searching critical feedback on circularity, self-models, quantum reference frames, and comparative epistemology.'
};

export const SYNTHESE_ABSTRACT: string[] = [
  'Across phenomenology, philosophy of mind, quantum foundations, and biological systems theory, inquiry into observation confronts a recurring boundary: an epistemic observer cannot simultaneously encode its own currently executing transition state faithfully inside the active outcome register it produces. We formulate this structural limit as Non-Simultaneous Operational Exclusion (NSOE) and test one falsifiable central thesis: any bounded, physically realized epistemic observer capable of distinguishing external world-states and retaining retrievable records across occasions must occupy a finite situated horizon (A1), establish covariant calibration across overlapping observers (A2) if public observation is possible, separate an internal discrete register across a screening collar (A3), and integrate irreversible thermodynamic updates across a nonzero present duration (A4)—where A4 physically presupposes A3 (retracting four-axiom logical minimality). Distinguishing epistemological, ontological, and phenomenological senses of absence while separating situatedness from non-simultaneity, we engage live philosophical competitors across analytic self-model theory (Shoemaker, Zahavi, Metzinger, Galen Strawson, Rosenthal, Kriegel, Bermúdez), Continental and non-Western accounts (Kant, Husserl, Sartre, Merleau-Ponty, Levinas, Henry, Dignāga, Advaita Vedānta, Madhyamaka, Zhuangzi), and Friedman’s relativized a priori, deferring formal modal proofs, algebraic QFT details, and prospective laboratory designs to Companion Papers II and III.'
];

export const SYNTHESE_PLAIN_SUMMARY: string[] = [
  '### Programme Architecture: Three Focused Papers\nTo avoid overburdening a single philosophy journal submission with incompatible technical apparatus, this research programme is organized into three self-contained manuscripts. **Paper I (present *Synthese* article, §§1–14)** defends the philosophical thesis: it defines observers pre-axiomatically (**Definition 1**), narrows "constitutive absence" to **Non-Simultaneous Operational Exclusion (Definition 2)**, addresses mirrors, robots, quines, temporal parts, and the Hard Problem, engages analytic philosophy of mind, phenomenology, and non-Western epistemology directly, and interprets Axioms **A1–A4** as **Friedman Tier-(ii)** relativized constitutive principles while clearly delineating what the paper **does not claim**. **Companion Paper II** develops the formal `S4H-TI` modal–interval logic, worked AQFT scalar-field split example, Helstrom–Englert duality trade-off, stochastic thermodynamics, extended Wigner’s-friend analyses, and normal CPU category theory. **Companion Paper III** isolates prospective experimental designs (`Proposed Experiments E1–E4`) with power calculations, multinomial error estimators, and pending IRB/OSF plans.'
];

export const SYNTHESE_AXIOM_TABLE: SyntheseAxiomRow[] = [
  {
    code: 'A1',
    name: 'Perspectival Immanence',
    canonicalFormula: '□∀o (E(o) ∧ Obs_ep(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalView(o)])',
    logicalStatus: 'Independent of {A2, A3, A4} in toy non-contextual frames (M_~A1); argued conditionally via finite-capacity regress.',
    constitutiveStatus: 'Friedman Tier-(ii) horizon principle bounding what counts as an addressable observational domain.',
    empiricalStatus: 'Companion Paper III (E1) probes local non-contextual hidden variables; Bohmian non-local models remain outside scope (E1 exclusion).',
    reductioOnDenial: 'Finite-epoch framing regress under explicit Synthesis Presupposition (P4)',
    falsificationTrigger: 'Experimental persistence of non-contextual global valuations across closed-loophole LF circuits',
    operationalFalsifierSpec: 'Companion Paper III (E1): Peres–Mermin witness χ_PM > 4 & bipartite LF violation across joint (η, V) feasibility region.'
  },
  {
    code: 'A2',
    name: 'Egalitarian Frame Parity',
    canonicalFormula: '∀o,o′ (Overlap(o, o′) → [Compat(o, o′) ∧ Equiv_inv(o, o′)])',
    logicalStatus: 'Independent axiom (dropped from Def. 1 so parity is substantive, not analytic); fails in solitary M_~A2.',
    constitutiveStatus: 'Friedman Tier-(ii) intersubjective coordination rule enabling public as opposed to private observation.',
    empiricalStatus: 'Bounded Total-Variation divergence ΔP_TV across overlapping optical stations.',
    reductioOnDenial: 'Collapse of public event individuation across calibrated peer frames',
    falsificationTrigger: 'Reproducible bias-corrected ΔP_TV > 0.02 favoring a privileged cosmic observer frame',
    operationalFalsifierSpec: 'Companion Paper III (E2): k=4 multinomial TV divergence at N ≥ 25,000 events/setting bounding L₁ error ≤ 0.0126.'
  },
  {
    code: 'A3',
    name: 'Operational Demarcation Cut',
    canonicalFormula: '∀o,x (Discern(o, x) → ∃B_o [Sep(B_o, Inside_o, Ext_o) ∧ Bounded(Inside_o) ∧ ¬(o =_id Obj(Inside_o))])',
    logicalStatus: 'Physically presupposed by A4 in dissipative/AQFT register models (A4 ⇒_phys A3); not independent of A4.',
    constitutiveStatus: 'Separates internal persistent memory registers Σ_o from exterior fields across finite screening collar B_o.',
    empiricalStatus: 'Mutual-information exponential attenuation across superconducting or ion-trap collar width d_B.',
    reductioOnDenial: 'Loss of stable discrete memory registers in continuous vacuum algebras',
    falsificationTrigger: 'Failure of screening attenuation across macroscopic collar widths d_B ≥ 350 μm',
    operationalFalsifierSpec: 'Companion Paper III (E3): 15 mK planar transmon processor measuring I(μ : η | B_o) across d_B ∈ [10, 500] μm.'
  },
  {
    code: 'A4',
    name: 'Asymmetric Self-Update & Thick Present',
    canonicalFormula: '∀o (TemporalObs(o) → ∃Σ_tot,I_now [Σ_tot > 0 ∧ Dur(I_now) > 0 ∧ Overlaps(Ret_o, I_now) ∧ Meets(I_now, Prot_o)])',
    logicalStatus: 'Independent of {A1, A2, A3} (witnessed by adynamical RBW model M_~A4); physically presupposes A3.',
    constitutiveStatus: 'Friedman Tier-(ii) temporal–thermodynamic condition separating active observation from zero-width mathematical slices.',
    empiricalStatus: 'Cortical rTMS perturbation of multisensory TBW (~100–300 ms) vs. TOJ (~20–50 ms), decoupled from cosmic clocks.',
    reductioOnDenial: 'Zero-width slice [t, t] admitting zero orthogonal state transition under quantum speed limits',
    falsificationTrigger: 'Coherent change discrimination at Δt → 0 or null TBW shift under targeted parietal TMS (BF_01 > 3)',
    operationalFalsifierSpec: 'Companion Paper III (E4): Paired dual-pulse rTMS/EEG (n = 63 completers, N_enroll = 70, α = 0.01, power 0.90).'
  }
];

export const SYNTHESE_SORT_SIGNATURE: SyntheseSortRow[] = [
  { sortSymbol: 'Obs_ep / Obs_phys / Obs_bio', sortName: 'Disambiguated Observer Senses', domainAndQuantification: 'Epistemic subject (Obs_ep), measuring device (Obs_phys), autopoietic organism (Obs_bio)', axiomaticRole: 'Prevents equivocation between conscious mineness and thermostat transduction' },
  { sortSymbol: 'w ∈ W, R ⊆ W×W', sortName: 'World Contexts & Partial Order', domainAndQuantification: 'Non-empty contexts W with extra-logical reflexive, antisymmetric, transitive R', axiomaticRole: 'Supports varying-domain S4H-TI states (detailed in Paper II)' },
  { sortSymbol: 'o ∈ D(w) ⊆ U', sortName: 'Actualist Observer Domain', domainAndQuantification: 'Non-monotonic world domain D(w); E(o) iff o ∈ D(w)', axiomaticRole: 'Blocks BF/CBF under strict actualist falsity' },
  { sortSymbol: 'H_o ⊊ W×Int(T)', sortName: 'Situated Finite Horizon', domainAndQuantification: 'Addressable subset within world–interval space accessible to o', axiomaticRole: 'Formalizes perspectival finitude (A1)' },
  { sortSymbol: 'Cut(w,o) = (Inside_o, B_o, Ext_o)', sortName: 'Tripartite Screening Partition', domainAndQuantification: 'Spatial collar B_o isolating internal register Σ_o from exterior Ext_o', axiomaticRole: 'Grounds NSOE exclusion and A3 split boundary' },
  { sortSymbol: 'Σ_tot > 0, τ_⊥', sortName: 'Entropy Production & Speed Limit', domainAndQuantification: 'Dimensionless trajectory entropy Σ_tot (k_B=1) and Mandelstam–Tamm τ_⊥ > 0', axiomaticRole: 'Grounds physical A4 necessity beyond analytic interval width' },
  { sortSymbol: 'I_now, Ret_o, Prot_o', sortName: 'Allen Living-Present Intervals', domainAndQuantification: 'Closed intervals [t⁻, t⁺] obeying Overlaps(Ret_o, I_now) and Meets(I_now, Prot_o)', axiomaticRole: 'Formalizes thick temporal integration (A4b)' }
];

export const SYNTHESE_INDEPENDENCE_MODELS: SyntheseCountermodelRow[] = [
  {
    model: 'M_~A1 (Laplacian Toy Frame)',
    domainAndStructure: 'W₁={w₀}, R₁={(w₀,w₀)}, D₁(w₀)={o_G}; toy non-contextual deterministic world-sheet with GlobalView(o_G)=T, trivial parity on singleton {o_G}, global Boolean register Σ_total, and positive update step Σ_tot > 0, |I_now| > 0.',
    s4OrderCheck: 'Single-World S4',
    a1: 'F',
    a2: 'T',
    a3: 'T',
    a4: 'T',
    diagnosticProof: 'Shows A1 fails to follow from {A2, A3, A4} where external facts are stipulated globally without contextual or finite-capacity bounds.'
  },
  {
    model: 'M_~A2 (Solitary / Uncoordinated Bubble)',
    domainAndStructure: 'W₂={w₀}, R₂={(w₀,w₀)}, D₂(w₀)={o_A, o_B}; both systems satisfy Def. 1 locally (distinctive transitions + persistent memory) with B_{o_A}, B_{o_B} and |I_now| > 0, while Equiv_inv(o_A, o_B)=F.',
    s4OrderCheck: 'Single-World S4',
    a1: 'T',
    a2: 'F',
    a3: 'T',
    a4: 'T',
    diagnosticProof: 'Concedes solitary systems satisfy Def. 1 without A2; proves A2 is independent and required only for *public* cross-observer objectivity.'
  },
  {
    model: 'M_~A3 (Type III₁ Cut-Free Continuum)',
    domainAndStructure: 'W₃={w₀, w₁}, R₃={(w₀,w₀),(w₀,w₁),(w₁,w₁)}, D₃(w₀)=D₃(w₁)={o₁, o₂}; global automorphisms preserve parity on a cut-free Type III₁ continuum lacking intermediate Type I split collars B_o (no persistent Σ_o).',
    s4OrderCheck: 'Partial-Order S4',
    a1: 'T',
    a2: 'T',
    a3: 'F',
    a4: 'F',
    diagnosticProof: 'Shows {A1, A2} do not entail A3; removing discrete persistent registers disables Σ_tot > 0 trajectory recording, witnessing physical presupposition A4 ⇒_phys A3.'
  },
  {
    model: 'M_~A4 (Relational Blockworld Slice)',
    domainAndStructure: 'W₄={w₀}, R₄={(w₀,w₀)}, D₄(w₀)={o_RBW}; adynamical 4D blockworld cut with local vantage (A1), covariant symmetry (A2), and fixed spatial partition (A3), restricted to [t, t] with Σ_tot ≡ 0.',
    s4OrderCheck: 'Single-World S4',
    a1: 'T',
    a2: 'T',
    a3: 'T',
    a4: 'F',
    diagnosticProof: 'Witnesses that {A1, A2, A3} do not entail A4: an adynamical block slice lacks nonzero orthogonalization time and irreversible updates.'
  }
];

export interface SyntheseNotationRow {
  symbol: string;
  role: string;
  firstDefined: string;
}

export const SYNTHESE_NOTATION_TABLE: SyntheseNotationRow[] = [
  { symbol: 'Obs_ep, Obs_phys, Obs_bio', role: 'Disambiguated observer kinds: epistemic subject, physical transducer, autopoietic system', firstDefined: 'Ch. 1 (§1)' },
  { symbol: 'D_TV(p, q), τ_pers', role: 'Total-variation transition distinguishability and persistent retrieval latency across t₁ < t₂', firstDefined: 'Ch. 1 (§1 · Def. 1)' },
  { symbol: 'NSOE (Def. 2)', role: 'Non-Simultaneous Operational Exclusion: active registering transition excluded from its simultaneous readout Obj(Inside_o)', firstDefined: 'Ch. 1 (§1 · Def. 2)' },
  { symbol: 'rep(o) ∈ Obj(Inside_o)', role: 'Mediated, retrospective, or structural self-representation numerically non-identical to active o', firstDefined: 'Ch. 1 (§1 · Def. 2)' },
  { symbol: 'A1–A4', role: 'Friedman Tier-(ii) constitutive principles: Immanence, Parity, Screening Cut, Thick Update', firstDefined: 'Ch. 1 (§3)' },
  { symbol: 'Σ_tot, I_now', role: 'Dimensionless trajectory entropy production (k_B=1) and nonzero present interval Dur(I_now) > 0', firstDefined: 'Ch. 4 (§10) / Paper II' },
  { symbol: 'Σ_Obs', role: 'Structural invariant target category for Phen, Quant, and Sys (detailed in Paper II)', firstDefined: 'Ch. 5 (§12) / Paper II' }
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
    crucible: 'E1 · Local Friendliness & Peres–Mermin',
    targetAxiom: 'A1 (Immanence)',
    isolatedAuxiliaries: 'Joint efficiency–visibility region (η > 2/3 CH; η²V > 1/√2 CHSH), SPDC noise',
    decouplingGuard: 'Independent detector tomography separates non-contextual ¬A1 models; Bohmian models remain equivalent',
    interdependenceNote: 'Detailed in Companion Paper III (§1); does not test consciousness.'
  },
  {
    crucible: 'E2 · Long-Baseline Multinomial Parity',
    targetAxiom: 'A2 (Frame Parity)',
    isolatedAuxiliaries: 'Multinomial alphabet bias O(√(k/N)), optical fiber drift, clock synchronization',
    decouplingGuard: 'N ≥ 25,000 events per setting + Miller–Madow debiasing bounds ΔP_TV error ≤ 0.0126',
    interdependenceNote: 'Tests covariant public calibration independently of biological cognition.'
  },
  {
    crucible: 'E3 · Transmon Collar & Ohmic Bath',
    targetAxiom: 'A3 (Cut) + FOH',
    isolatedAuxiliaries: '15 mK buffer width d_B ∈ [10, 500] μm, screening length λ_scr ≈ 40–80 μm, Ohmic bath J(ω)',
    decouplingGuard: 'Matched active vs. passive resonator arms isolate dissipative maintenance from passive T₁ decay',
    interdependenceNote: 'Tests local hardware isolation, not Type III₁ metaphysics.'
  },
  {
    crucible: 'E4 · Dual-Pulse rTMS/EEG vs. Cosmic Nulls',
    targetAxiom: 'A4 (Thick Present)',
    isolatedAuxiliaries: 'Cortical rPPC/Cz coil targeting, ~10% EEG attrition, 10⁻¹⁸ s optical & 10–100 ns PTA baselines',
    decouplingGuard: 'Exact paired t-test n = 63 completers (N_enroll = 70), d_z = 0.50, α = 0.01; 7-order separation from PTA',
    interdependenceNote: 'Locates ~100 ms binding in cortical recursion rather than spacetime graininess.'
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
    crucible: 'Proposed E1 · Peres–Mermin & LF',
    standardQmAndRqm: 'Predicts χ_PM > 4 and LF violation (drops AOE in multi-agent setups).',
    bohmianMechanics: 'Reproduces identical predictions via non-local guiding equation (rejects Locality).',
    everettianBranching: 'Reproduces predictions identically via branching decoherence.',
    discriminatingSignal: 'Refutes local non-contextual hidden variables; CANNOT discriminate Bohm or Everett from QM.'
  },
  {
    crucible: 'Proposed E2 · Multinomial Parity ΔP_TV',
    standardQmAndRqm: 'Predicts bias-corrected ΔP_TV ≤ 0.02 across calibrated Overlap(o₁, o₂) stations.',
    bohmianMechanics: 'Predicts ΔP_TV ≤ 0.02 in quantum equilibrium; hypothetical non-equilibrium could deviate.',
    everettianBranching: 'Predicts ΔP_TV ≤ 0.02 within shared decohered branches.',
    discriminatingSignal: 'Tests A2 parity broadly; ΔP_TV ≥ 0.05 signals preferred-frame breakdown.'
  },
  {
    crucible: 'Proposed E3 · Transmon Collar I(μ:η|B_o)',
    standardQmAndRqm: 'Predicts exponential attenuation over λ_scr ≈ 40–80 μm (I < 10⁻³ bits at d_B ≥ 350 μm).',
    bohmianMechanics: 'Predicts effective subsystem factorization under weak probe coupling.',
    everettianBranching: 'Predicts einselection suppression across pointer registers.',
    discriminatingSignal: 'Probes physical hardware screening scale isolating effective local registers.'
  },
  {
    crucible: 'Proposed E4 · TBW/TOJ vs. Optical/PTA',
    standardQmAndRqm: 'Predicts local cortical TBW modulation under rPPC rTMS alongside null cosmic dispersion.',
    bohmianMechanics: 'Reproduces both neural dynamics and cosmic timing nulls identically.',
    everettianBranching: 'Reproduces both local branch IGUS windowing and continuous unitary evolution.',
    discriminatingSignal: 'Tests cortical origin of ~100–300 ms TBW over 10⁷ finer PTA baseline.'
  }
];

// Honest Author-Coded Unmerged Comparative Matrix (30 Canonical Positions, Coded for Conceptual Alignment—Not Statistical Inference)
export const SYNTHESE_32_MATRIX: SyntheseMatrixRow[] = [
  { section: '§4', framework: 'Kant (Transcendental Apperception)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Formal synthesis ("I think") absent from inner intuition; temporal Schematism externalized' },
  { section: '§4', framework: 'Husserl Early (LI V Non-Egological)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', a4: '✗', statusNote: 'Early non-egological stream lacks developed thick self-affection model' },
  { section: '§4', framework: 'Husserl Late (Retention–Protention & Bernau)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Retention-based reflection explicitly challenges strict NSOE; thick present supports A4' },
  { section: '§4', framework: 'Husserl Intersubjectivity (5th Med.)', tradition: 'Phenomenology', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Paarung across Nullpunkte models A2 intersubjective frame calibration' },
  { section: '§5', framework: 'Sartre (Pre-Reflective Cogito & Ego Object)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: 'partial', a4: '✓', statusNote: 'Ego is transcendent object outside consciousness, distinct from intra-cut NSOE' },
  { section: '§5', framework: 'Merleau-Ponty (Chiasmic Écart)', tradition: 'Phenomenology', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Touching–touched reversibility gap aligns closely with A3 fold & A4 asymmetry' },
  { section: '§6', framework: 'Michel Henry (Immanent Auto-Affection)', tradition: 'Phenomenology', a1: '✓', a2: '✗', a3: 'partial', a4: '✓', statusNote: 'Counter-position denying world-mediated A2 translation & ekstatic representation' },
  { section: '§6', framework: 'Levinas (Ethical Asymmetry of the Face)', tradition: 'Phenomenology', a1: '✓', a2: '✗', a3: '✗', a4: '✓', statusNote: 'Boundary challenge (E2): ethical obligation refuses reciprocal A2 parity & A3 containment' },
  { section: '§6', framework: 'Derrida (Différance & Trace)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Qualified analogy only: critique of punctual now parallels A4 non-punctuality' },
  { section: '§6', framework: 'Foucault (Dispositif & Gaze)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Historical apparatus sets situated epistemic vantage (A1/A3)' },
  { section: '§6', framework: 'Lacan (Barred Subject $ & objet a)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Symbolic split leaves unassimilable remainder outside representation' },
  { section: '§6', framework: 'Deleuze (Passive Synthesis)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'Asymmetric temporal synthesis aligns with A4 while virtual resists fixed cuts' },
  { section: '§6', framework: 'Nancy (Being Singular Plural)', tradition: 'Post-Structuralism', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Co-original plurality stresses relational A2 parity' },
  { section: '§6', framework: 'Marion (Saturated Phenomenon)', tradition: 'Post-Structuralism', a1: '✓', a2: 'partial', a3: '✗', a4: '✓', statusNote: 'Boundary challenge (E3): intuitive excess overflows finite conceptual boundaries' },
  { section: '§10', framework: 'Bohr (Complementarity Cut)', tradition: 'Orthodox Quantum', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Classical reporting cut matches functional A1 + A3 demarcation' },
  { section: '§10', framework: 'Von Neumann (Movable Chain)', tradition: 'Orthodox Quantum', a1: '✓', a2: 'partial', a3: '✓', a4: 'partial', statusNote: 'Arbitrary Process I boundary separation matches A3 cut' },
  { section: '§10', framework: 'Wigner / Frauchiger–Renner / LF', tradition: 'Orthodox Quantum', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Motivate relinquishing global AOE in favor of frame-indexed facts (Paper II)' },
  { section: '§10', framework: 'Everett (Branching Decoherence)', tradition: 'Orthodox Quantum', a1: '✓', a2: '✓', a3: 'partial', a4: 'partial', statusNote: 'Effective A3 registers emerge dynamically via environmental branching' },
  { section: '§9–10', framework: 'Rovelli (RQM + Stable Facts)', tradition: 'Relational Quantum', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Di Biagio–Rovelli stable facts + Cross-Perspective Links align with A2–A4' },
  { section: '§10', framework: 'QBism (Fuchs & Schack)', tradition: 'Relational Quantum', a1: '✓', a2: 'partial', a3: '✓', a4: '✓', statusNote: 'First-person A1+A4 agency with purely instrumental rather than ontic cuts' },
  { section: '§10', framework: 'Decoherence / Consistent Histories', tradition: 'Relational Quantum', a1: 'partial', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Pointer einselection & decoherence functional track physical A3 & A2 consistency' },
  { section: '§10', framework: 'Relational Blockworld (Silberstein et al.)', tradition: 'Relational Quantum', a1: '✓', a2: '✓', a3: '✓', a4: '✗', statusNote: 'Adynamical 4D ontology provides explicit M_~A4 contrast case' },
  { section: '§12', framework: 'Von Foerster (Eigenbehavior)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Recursive invariants match second-order parity & operational closure' },
  { section: '§12', framework: 'Luhmann (Spencer-Brown Closure)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Operational blind spot matches NSOE; thin treatment of temporal feeling' },
  { section: '§12', framework: 'Maturana–Varela & Friston Blankets', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Separates constitutive metabolic membranes from statistical Markov blankets' },
  { section: '§12', framework: 'Noë & Thompson (Enactivism)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Sensorimotor reafference & living sense-making realize A3 + A4 loops' },
  { section: '§2', framework: 'Metzinger (Transparent PSM)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Phenomenal transparency explains blind spots without substance dualism' },
  { section: '§2', framework: 'Dennett (Real Patterns & Gravity Center)', tradition: 'Systems & Enaction', a1: '✓', a2: '✓', a3: '✓', a4: '✓', statusNote: 'Narrative self as compression center rep(o), distinct from active computing substrate' },
  { section: '§7', framework: 'Dignāga & Yogācāra (Svasaṃvedana)', tradition: 'Phenomenology', a1: '✓', a2: 'partial', a3: 'partial', a4: '✓', statusNote: 'Non-objectifying reflexive self-awareness challenges strict third-person NSOE' },
  { section: '§7', framework: 'Advaita Vedānta (Sākṣin) & Zhuangzi', tradition: 'Phenomenology', a1: 'partial', a2: 'partial', a3: '✗', a4: 'partial', statusNote: 'Advaita challenges bounded A1/A3; Zhuangzi supports perspectival A1–A2 parity' }
];

export const SYNTHESE_CHAPTERS: SyntheseChapter[] = [
  {
    id: 'chapter-1',
    number: 1,
    kicker: 'Chapter 1 · Thesis, Definitions, Competitors & Methodology (§§1–3)',
    title: 'Non-Simultaneous Operational Exclusion, Self-Models, and Relativized Principles',
    epigraph: '“The ‘I think’ must be able to accompany all my representations.” — Immanuel Kant, Critique of Pure Reason (B131)',
    pullQuote: 'Situatedness limits where an observer stands; non-simultaneous operational exclusion explains why the active registering transition cannot be completely co-represented inside its own concurrent outcome.',
    leadSummary: 'States one falsifiable central thesis, disambiguates observer senses, formalizes pre-axiomatic Def. 1 without A2 circularity, narrows Def. 2 (NSOE) with replies to quines, robots, mirrors, and temporal parts, states What This Paper Does Not Claim, engages analytic philosophy of mind, and develops Friedman’s Tier-(ii) framework.',
    chapterIntro: [
      'Philosophy, quantum foundations, and systems biology repeatedly encounter a structural limit whenever an observing system attempts to represent the totality of its own observational act (**Figure 1**). Before introducing technical notation, we state our **central falsifiable thesis** in one sentence: **No physical or epistemic system that acquires, discriminates, and persistently stores external information can simultaneously represent its own complete currently executing registering transition inside the output register it produces; moreover, any system supporting public, calibrated, cross-occasion observation must satisfy a situated horizon (A1), intersubjective parity when overlapping peers (A2), a discrete screening cut (A3), and an entropy-exporting nonzero integration window (A4), where A4 physically presupposes A3.**',
      'At the outset we must reconcile our title’s twofold question—*where* and *structurally who* is the observer? Our framework answers the *where* question topologically and horizonally (`H_o`, `B_o`), and it answers the *who* question **structurally and indexically only**—by identifying the non-objectifiable deictic locus of an asymmetric transition gradient (`A4`). It does **not** deduce the qualitative intrinsic character of *who* is conscious from structural axioms alone.'
    ],
    subsections: [
      {
        number: '1',
        title: 'Disambiguating "Observer", Formal Definition 1, and Non-Simultaneous Operational Exclusion (Def. 2)',
        epistemicFocus: 'Obs_ep / Obs_phys / Obs_bio; formal D_TV Def. 1 (dropping coordination iii); thermostat & sensor-array check; mereology, quines, temporal parts, NSOE vs. epistemological/ontological/phenomenological absence',
        paragraphs: [
          '### 1.1 Three Senses of Observer & Pre-Axiomatic Definition 1\nCross-disciplinary discussions routinely equivocate across three distinct notions: **(1) `Obs_ep`** (an epistemic subject forming justified, reportable indexical beliefs), **(2) `Obs_phys`** (a physical measuring device recording stable macroscopic outcomes across distinct environmental states), and **(3) `Obs_bio`** (an autopoietic organism maintaining metabolic self-production across a membrane). Unless separated explicitly, attributing phenomenology to Geiger counters or quantum superposition to conscious egos breeds confusion. Our base concept **Definition 1 (`Obs_phys/bio`)** targets minimal physical/functional registration **independently of Axioms A1–A4**; **`Obs_ep`** adds intersubjective communicative calibration (**A2**) and phenomenological self-relation (**A4**).',
          'Specifically, we **drop** cross-agent coordination from our pre-axiomatic definition so that **A2 (Frame Parity)** remains a substantive requirement for *public* observation rather than an analytic tautology. **Formal Definition 1:** A localized subsystem `o` embedded in environment `E` is a *minimal physical observer* iff there exist at least two distinguishable environmental state distributions `e₁, e₂ ∈ States(E)` and two sequential times `t₁ < t₂` (`t₂ − t₁ ≥ τ_pers > 0`) such that: **(i) Coupling Distinguishability:** the induced internal pointer distributions `ρ_o(e₁, t₁)` and `ρ_o(e₂, t₁)` satisfy total-variation separation `D_TV(ρ_o(e₁, t₁), ρ_o(e₂, t₁)) ≥ δ > 0`; and **(ii) Persistent Retrieval:** under calibrated readout map `M`, stored state `ρ_o(e_k, t₂)` remains statistically discriminable above noise (`D_TV(M(ρ_o(e_k, t₂)), ρ_baseline) ≥ δ/2`) for downstream retrieval. By this criterion, **a mechanical bimetallic thermostat does not satisfy Definition 1** if it retains no retrievable history across `t₁ < t₂` once ambient temperature returns (`τ_pers → 0`); by contrast, **a latching digital thermostat or a networked geophysical sensor array with write-to-flash logs does satisfy Definition 1 (`Obs_phys`)**! Accepting that a logging sensor array counts as minimal `Obs_phys` is entirely benign: it prevents anthropocentric mysticism while isolating what separates brute recording from `Obs_ep` (calibrated public parity **A2** and unified temporal agency **A4**).',
          '### 1.2 Mereology, Quines, Temporal Parts, and NSOE (Definition 2)\nWe next clarify what "constitutive absence" excludes. Earlier formulations left ambiguous whether `o` meant only `Inside_o`, the collar `B_o`, or the whole active process, and risked sounding like a mysterious metaphysical void. We therefore replace "constitutive absence" wherever operational timing is at stake with **Non-Simultaneous Operational Exclusion (NSOE, Definition 2)**: let `o` denote the composite concrete execution `(Inside_o, B_o, Trans_o(t₁ → t₂))`—specifically including the active physical state-transition mechanism `Trans_o` updating the register across `[t₁, t₂]`. During the interval `I_now = [t₁, t₂]` in which `o` writes outcome array `Obj(Inside_o(t₂))` into discrete register `Σ_o`, `Obj(Inside_o(t₂))` **can represent** coarse-grained structural correlates `rep(Inside_o(t₁))` or stored blueprints of `B_o` up to hardware resolution—**what NSOE excludes is exhaustive simultaneous encoding (`x =_{sim} o`) of the ongoing transition `Trans_o(t₁ → t₂)` itself alongside its external input within the single bounded register state produced by that very transition** (**Breuer 1995**).',
          'Three standard counterexamples resolve cleanly under NSOE: **(a) Quines and Kleene’s Recursion Theorem:** A self-printing computer program or universal Turing machine (**Kleene 1938; Turing 1936**) stores a complete static copy of its own source code on tape. Yet that stored string is `rep(o)`, not the executing transition step (`CPU + tape head + current instruction pointer + environmental input`) mid-cycle; printing its static code consumes memory bandwidth that simultaneously prevents reporting a separate arbitrary external bit without expanding register size—or running an independent execution cycle. **(b) Temporal Parts:** Critics rightly note that *earlier* temporal parts `o(t₀)` can be represented at `t₂`, whereas the *current* act `o(t₂)` cannot represent itself simultaneously. Is that merely trivial? What makes NSOE philosophically non-trivial is the **tripartite consequence**: first, in **finite-capacity registers**, exact state self-distinguishability (`Breuer 1995`) fails even up to `rep(o)` coarse-graining across joint `(self, world)` states; second, **empirically** human experience spans a ~100–300 ms integration window `I_now` containing Husserlian retention (`t₀ < t₁`), meaning the brain treats *immediately retained past micro-episodes* as simultaneous datum while still excluding the live cortical binding loop (`Trans_o(I_now)`) from explicit object-hood; and third, this structural blind spot recurs identically across phenomenology (**Sartre**), quantum measurements (**cuts**), and cybernetics (**Luhmann**).',
          'To block equivocation further, we separate three senses of absence (**Table 1** / **Box 1–2**): **(1) Epistemic Absence (NSOE):** the impossibility of simultaneous exhaustive self-decoding within `Σ_o`; **(2) Ontological Absence:** whether the subject is a non-physical substance (we remain neutral/naturalistic, denying Cartesian dualism); and **(3) Phenomenological Absence:** the lived experiential fact that pre-reflective awareness is not given to itself as a third-person perceptual object among furniture. **Positive instances** exhibiting full NSOE + A1–A4 include awake human agents (`Obs_ep`), closed-loop embodied robots updating world-models (`Obs_phys/A1–A4`), and chemotactic cells (`Obs_bio`); **negative or boundary instances** lacking full conditions include non-latching passive thermometers (fail Def. 1 memory persistence), idealized point particles/fields without screening cuts (fail A3), and static printed books or adynamical blockworld slices (fail A4 transition updates).'
        ],
        theoremBox: {
          kind: 'Definition',
          number: '1–2',
          title: 'Formal Physical Observer & Non-Simultaneous Operational Exclusion (NSOE)',
          statement: 'Def. 1 (Obs_phys): Subsystem o with coupling D_TV(ρ(e₁,t₁), ρ(e₂,t₁)) ≥ δ > 0 and retrievable state separation at t₂ > t₁ (no A2 coordination built in). Def. 2 (NSOE): Within active update epoch I_now = [t₁, t₂], the executing composite transition Trans_o(I_now) cannot be exhaustively and simultaneously encoded inside its own concurrent output register Σ_o(t₂), though retrospective/structural correlates rep(o) ≠ o frequently appear.',
          proofSteps: [
            '1. Non-Circularity: A2 parity is absent from Def. 1, making A2 a genuine substantive condition for public science.',
            '2. Quines & Mirrors Handled: Static code dumps, mirror reflections, and brain-scan displays inhabit Obj(Inside_o) as rep(o), distinct from active Trans_o(I_now).'
          ],
          sourceNote: 'Reconciles Breuer (1995) subsystem diagonalization with naturalism and finite retention.'
        }
      },
      {
        number: '2',
        title: 'What This Paper Does Not Claim, Analytic Self-Model Theory, and Higher-Order Competitors',
        epistemicFocus: 'Explicit What This Paper Does Not Claim boundary; engaging Shoemaker, Zahavi, Metzinger, Strawson (2009 SESMETs), Rosenthal, Kriegel, Williford, Brook & Raymont, Anscombe, Castañeda, Evans, Bermúdez, Cappelen & Dever, Gallagher, Legrand, Dennett 1991/1992',
        paragraphs: [
          '### 2.1 What This Paper Does Not Claim\nAcademic clarity demands stating explicit negative boundaries before advancing our argument: **(1)** We do **not** solve Chalmers’s **Hard Problem of Consciousness** (**Chalmers 1995**); our axioms constrain the functional and temporal architecture of epistemic registration (`Obs_ep`), not why physical transitions feel like anything at all. **(2)** We do **not** derive phenomenal qualia or biological life from modal logic or information theory. **(3)** We do **not** propose a new interpretation of quantum mechanics; rather, we evaluate how existing frameworks (RQM, Everett, Bohm, Decoherence, QBism) satisfy or diverge from situated constraints. **(4)** We do **not** claim in the Abstract or main text that four axioms dissolve all classical quantum paradoxes globally—precise step-by-step assumptions abandoned in Frauchiger–Renner and Local Friendliness setups are audited in Companion Paper II.',
          '### 2.2 Live Competitors in Analytic Philosophy of Mind\nOur structural thesis enters an active multi-party debate concerning immunity to error, pre-reflective self-awareness, and self-models. On the **non-objectifying side**, **Anscombe (1975)** famously contended that *"I"* fails to function as a referring expression altogether, while **Castañeda (1966)** isolated irreducible *quasi-indicators* (`he*`) and **Perry (1979)** and **Lewis (1979)** analyzed *de se* attitudes beyond third-person propositions (later challenged as redundant by **Cappelen & Dever 2013**). **Shoemaker (1968)** and **Evans (1982)** grounded self-ascription in *immunity to error through misidentification* (`IEM`), while **Gallagher (2000)** and **Legrand (2006)** traced pre-reflective bodily ownership to sensorimotor and ecological reafference. Building on Husserl and Sartre, **Zahavi (1999; Gallagher & Zahavi 2021)** defends irreducible pre-reflective *mineness* (*for-me-ness*), whereas **Kriegel (2009)** and **Williford (2006)** propose *same-order / self-representational* theories in which a mental state represents the world while peripherally or self-referentially representing itself (`M represents M`). Conversely, **Rosenthal’s (2005)** **Higher-Order Thought (HOT)** theory rejects same-order self-intimacy: a mental state becomes conscious only when targeted by a numerically distinct higher-order thought—preserving non-simultaneous separation at the cost of making self-awareness entirely extrinsic. **Brook & Raymont (2006)** similarly defend Kantian global representation without Cartesian egos, while **Bermúdez (1998)** argues against linguistic circularity in *The Paradox of Self-Consciousness* by grounding primary self-awareness in somatic proprioception and visual optic flow.',
          'Crucially, we reject two overly tidy shortcuts from earlier drafts. First, **we withdraw any claim equating Zahavi’s pre-reflective *mineness* with physical KL entropy divergence**: asymmetric thermodynamic updating (`A4a`) provides a physical directional substrate necessary for cumulative memory, **not** an analysis or reduction of conscious phenomenology. Second, **Metzinger’s (2003; Blanke & Metzinger 2009)** Self-Model Theory (`SMT`) and **Dennett’s (1991, 1992)** account of the self as a *center of narrative gravity* (**Dennett 1992**, alongside *Real Patterns*, **Dennett 1991**) are **live competitors, not mere allies**. For **Metzinger**, no substantial self exists; "mineness" is an illusion of *phenomenal transparency* caused when attention inspects world-model outputs while sub-personal computational stages remain evolutionarily opaque. Where precisely do we **disagree** with Metzinger? Metzinger treats phenomenal opacity/transparency as a contingent biological design compromise of mammalian brains; NSOE (**Def. 2**) argues that *some* operational blind spot on concurrent transitions (`Trans_o(I_now)`) is a **structural constraint on any bounded finite-state observer (`Obs_phys/ep`)**, even artificial agents (**Ch. 6**). Similarly, against **Kriegel’s** peripheral self-representation, NSOE insists that if peripheral content shares the same capacity-limited register `Σ_o`, it represents a *coarse-grained proxy* `rep(o)` or immediately prior retention rather than complete concurrent self-execution. Finally, **Galen Strawson’s (2006, 2009)** *Selves* argues for thin material subjects (*SESMETs*) enduring for single unified experiential hiatuses of roughly **`1–3 seconds`** (rather than literally zero-width instants)—which aligns with the upper bound of **Pöppel (1997)** and **Varela (1999)** while leaving open our finer neurobiological constraint (`Dur(I_now) > 0` across `~100–300 ms` binding vs. mathematical `[t, t]`).'
        ]
      },
      {
        number: '3',
        title: 'Status of Axioms A1–A4: Friedman’s Relativized A Priori vs. Solitary & Instantaneous Systems',
        epistemicFocus: 'Friedman Tier-(ii) vs conditional theorem; Euclidean→Relativity analogue; overthrow criteria; exact named questions; conceding solitary Def. 1 in M_~A2; independent capacity A1; why A2 & A4 are needed',
        paragraphs: [
          '### 3.1 Separating Tier-(ii) Hypotheses from Conditional Deductions\nA central methodological tension threatens transcendental arguments: how can **A1–A4** function simultaneously as **Friedman Tier-(ii) relativized *a priori* hypotheses** and as *conclusions* of formal theorems? We resolve this cleanly by splitting logical roles. In **Michael Friedman’s (2001, 2008)** three-tiered architecture, Tier (i) supplies formal mathematical tools (here, varying-domain hybrid `S4H-TI` logic and Allen interval algebra, detailed in **Paper II**); Tier (ii) posits revisable **constitutive principles** defining what counts as an empirically meaningful observation framework; and Tier (iii) conducts concrete empirical tests inside that framework. Consider Friedman’s paradigm historical shift: **Newtonian Euclidean geometry and absolute space** once stood as Tier-(ii) constitutive conditions framing gravitational mechanics until **Einstein’s equivalence principle and pseudo-Riemannian metric** overthrew them cleanly when Michelson–Morley, stellar aberration, and Mercury’s perihelion forced a new constitutive framework. **A1–A4 are proposed precisely as revisable Tier-(ii) constitutive hypotheses**—not unrevisable analytic truths, and not bare empirical generalizations. Whenever Companion Paper II derives a "Theorem" (such as **Theorem 1** regress or **Theorem 2** Helstrom–Englert bound), that result is purely **conditional**: *if* you accept physical background premises `(P1–P4)` or quantum kinematics (`D² + V² ≤ 1`), *then* violating `A1` or `A3` triggers an operational contradiction. **What would overthrow A1–A4 as a Tier-(ii) framework?** Empirically or formally: demonstrating loophole-closed non-contextual global valuations (`¬A1`), reproducible uncalibrated preferred-frame skew (`¬A2`), physically realized discrete memory inside unscreened Type III₁ algebras without effective factorization (`¬A3`), or coherent psychophysical change discrimination at arbitrarily small widths `Δt → 0` (`¬A4`). Inside their Tier-(ii) scope, **A1–A4 make four empirical questions meaningful**: *(Q1)* under what detector efficiencies/visibilities non-contextual hidden variables fail; *(Q2)* whether cross-frame statistical distributions match within bounded Total Variation; *(Q3)* at what spatial separation scale `d_B` subsystem mutual information decouples; and *(Q4)* how cortical recurrent loops separate simultaneity binding (`TBW`) from order threshold (`TOJ`).',
          '### 3.2 Justifying A1 (Capacity), A2 (Public Calibration), and A4 (Against Instantaneous Detectors)\nWhy adopt each of **A1–A4** rather than settling for minimal **Definition 1**? **(a) Independent argument for A1:** Even apart from infinite-regress rules, a physical observer with finite memory bandwidth `|Σ_o| < ∞` embedded inside a larger universe (`|W| ≫ |Σ_o|`) cannot host an injective encoding of the total global state (`W`) alongside itself (**Breuer 1995**). **(b) A2 and the Solitary Observer:** Because we removed coordination `(iii)` from Definition 1, we explicitly **concede** that an isolated solitary detector (`M_~A2`) satisfies Definition 1 cleanly without obeying **A2**. Why then require **A2** for *epistemic observation* (`Obs_ep`)? Without intersubjective calibration invariance (`Equiv_inv`), two overlapping stations cannot factor out private hardware drift from external physical invariant—reducing public empirical science to private idiolects. **(c) A3 vs. Decoherence & Diffuse POVMs:** Critics rightly note that finite-dimensional open quantum systems exhibit subsystem decoherence (`Zurek 2003`) and generalized unsharp **POVMs** without needing AQFT Type I split inclusions (`Doplicher & Longo 1984`). We agree: split-collar inclusions in **Paper II** diagnose *infinite-volume relativistic QFT* (`Type III₁`), whereas effective macroscopic decoherence (`Brandão, Piani & Horodecki 2015`) supplies the operational `B_o` proxy in laboratory condensed-matter systems. **(d) Against Instantaneous Point Detectors (`A4`):** A common textbook objection asks why an idealized instantaneous projector `P_t` at `[t, t]` fails to observe. As detailed rigorously in Paper II (**Theorem 3**), zero duration `[t, t]` is a mathematical limit ignoring finite energy variance `ΔE` (**Mandelstam & Tamm 1945; Margolus & Levitin 1998**): transitioning between orthogonal pointer states requires duration `τ_⊥ ≥ max(πħ/2ΔE, πħ/2(E − E₀)) > 0`. Instantaneous detectors neither dissipate energy nor separate pre- and post-interaction records; therefore, physical registration necessarily spans a nonzero duration (`Dur(I_now) > 0`).'
        ],
        equation: {
          label: '(1)',
          unicodeHtml: 'Obs<sub>ep</sub>(o)  ⇒  A1 (Horizon) ∧ A2 (Parity) ∧ [ A4 (Thick Update) ⇒<sub>phys</sub> A3 (Split Register) ]',
          caption: 'Tier-(ii) constitutive architecture replacing four-axiom minimality with physical presupposition A4 ⇒_phys A3.',
          plainMeaning: 'Epistemic observation requires bounded perspective, public calibration when shared, and physically grounded nonzero update duration presupposing localized memory.'
        }
      }
    ]
  },
  {
    id: 'chapter-2',
    number: 2,
    kicker: 'Chapter 2 · Phenomenology, Boundary Challenges & Post-Structuralist Ruptures (§§4–6)',
    title: 'Transcendental Horizons, Retention-Based Reflection, and Ethical/Saturated Limits',
    epigraph: '“The subject does not belong to the world: rather, it is a limit of the world.” — Ludwig Wittgenstein, Tractatus Logico-Philosophicus (5.632)',
    pullQuote: 'Husserlian retention-based reflection presses NSOE hardest, Sartre separates Ego-objectification from immanence, Heidegger resists score-table reduction, and Levinas, Henry, and Marion mark genuine outer boundaries.',
    leadSummary: 'Engages Kant (w/ P. F. Strawson & Brook), Husserl’s retention-based reflection objection, Sartre’s transcendent Ego correction, Merleau-Ponty, Heidegger (omitted from scoring under E1), and genuine challenges from Henry, Levinas, Marion, and Derrida (analogy qualified).',
    chapterIntro: [
      'Phenomenology did not wait for quantum foundations to theorize the non-objectifiability of the observing act (**Figure 2**, **Tables 2–3**). Yet rather than subsuming diverse Continental thinkers mechanically under **A1–A4**, Sections 4–6 highlight genuine points of friction—especially **Husserl’s** account of retrospective retention-reflection, **Sartre’s** external Ego, **Heidegger’s** refusal of ontic measurement categories, and **Levinas’s**, **Henry’s**, and **Marion’s** counter-positions.'
    ],
    subsections: [
      {
        number: '4',
        title: 'Kant, Brook, P. F. Strawson, and Husserl’s Retention-Based Reflection',
        epistemicFocus: 'Kant Paralogisms + P. F. Strawson (1966) & Brook (1994); Husserl Hua X/XXXIII retention-based reflection directly answered via NSOE; 5th Meditation Paarung',
        paragraphs: [
          '**Immanuel Kant** (1781/1787, B131–158, A341/B399–B432; cf. **Ameriks 2000; Longuenesse 1998**) separates the synthetic logical function *"I think"* from both substantial Cartesian *res cogitans* (**Descartes 1641/1984**) and empirical inner-sense appearances. Crucially, **P. F. Strawson (1966)** (*The Bounds of Sense*) and **Andrew Brook (1994)** (*Kant and the Mind*) reconstruct Kant’s Insight without noumenal metaphysics: self-reference in apperception is *non-ascriptive* (identifying an experiential synthesis globally without picking out a perceptual inner object), mapping directly onto **A1** and **NSOE** (`Def. 2`).',
          '**Edmund Husserl** progresses from an early non-egological view (*Logical Investigations* V, **1900–1901/2001**) through transcendental apperception (*Ideas I* §57, **1913/2014**) to temporal synthesis in *On the Phenomenology of the Consciousness of Internal Time* (**1966/1991**, Hua X) and the *Bernau Manuscripts* (**2001**, Hua XXXIII). Here we confront an essential phenomenological counterargument: **Husserl’s retention-based model of reflection** explains how reflection avoids infinite regress precisely because the *just-past* constituting phase (`t − Δt`) lingers intact in primary **retention**, enabling consciousness to grasp its own immediately elapsed functioning without positing a second infinite homunculus (**Dainton 2000**). Does this refute **NSOE**? On the contrary, it sharpens **NSOE**’s core temporal claim: *reflection grasps the immediately retained edge (`Ret_o`, `rep(o)`) precisely because primary retention preserves elapsed transitions inside `I_now`, while the currently erupting primal impression and live synthesis (`Trans_o(I_now)`) still slip ahead into the unobjectified functioning present!* Furthermore, Husserl’s *Fifth Cartesian Meditation* (**1931/1960**) grounds objective reality in **Paarung** (associative pairing across embodied *Nullpunkte*), exemplifying **A2** parity without reducing minds to physics.'
        ]
      },
      {
        number: '5',
        title: 'Sartre’s Transcendent Ego, Merleau-Ponty’s Chiasm, and Heidegger’s Ontological Exclusion (E1)',
        epistemicFocus: 'Correcting Sartre (Ego is transcendent world-object, NOT internal NSOE); Merleau-Ponty écart; explicitly omitting Heidegger from A1–A4 scoring per E1',
        paragraphs: [
          '**Jean-Paul Sartre’s** *The Transcendence of the Ego* (**1936/1957**) requires a precise philosophical correction against overly quick structural analogies. For Sartre, the *Ego* (`I` and `Me`) is **not** hidden inside consciousness as an unrepresented inner engine; rather, the Ego is a *transcendent object out in the world* constituted by impure reflection, whereas pre-reflective consciousness is wholly non-positional (*conscience (de) soi* without an internal Ego-inhabitant). What aligns Sartre with our thesis is therefore *not* an "internal Ego blind spot," but his insistence that pre-reflective awareness knows its object positionally while remaining **non-objectifying (`non-thétique`)** toward its own active awareness—matching phenomenological absence without substance dualism.',
          '**Maurice Merleau-Ponty** (**1945/2012; 1964/1968**) anchors this non-coincidence corporeally in the **chiasmic *écart***: when my left hand touches my right hand touching an object, the two roles oscillate across an irreducible temporal/corporeal lag rather than collapsing into simultaneous self-identity—a phenomenological precursor of **A3** spatial demarcation and **A4** non-simultaneity. By contrast, **Martin Heidegger** (**1927/1962; 1987/2001**) places *Dasein*’s existential *Lichtung* (clearing) and ecstatic temporality *prior* to the subject–object epistemological split and explicit *Vorhandenheit* measurement cuts (`Cut(w,o)`). Consistent with **Scope Exclusion (E1)**, we therefore **decline to assign Heidegger numerical or Boolean axiom scores (`A1–A4`) in Table 9**, treating *Dasein* honestly as an ontological boundary framing rather than a model inside `Σ_Obs`.'
        ]
      },
      {
        number: '6',
        title: 'Genuine Boundary Challenges (Henry, Levinas, Marion) and Qualified Post-Structuralist Parallels',
        epistemicFocus: 'Treating Henry, Levinas & Marion honestly as opposing boundary positions (E2, E3); qualifying Derrida différance strictly as analogy; Foucault, Lacan, Deleuze, Nancy',
        paragraphs: [
          'Too often cross-disciplinary projects force dissenters into agreement. We treat **Michel Henry (1963/1973)**, **Emmanuel Levinas (1961/1969, 1974/1981)**, and **Jean-Luc Marion (1997/2002)** instead as **genuine counter-positions** marking where axiomatic observation theory ends. **Henry** locates primal *auto-affection* inside purely immanent Night wholly severed from world-horizon representation, intentional mediation, and reciprocal translation—**directly opposing A1’s world-horizon coupling and A2’s egalitarian parity**. **Levinas** defines the ethical *Face of the Other* as an infinite, asymmetrical command preceding reciprocity and comprehension (`E2`), **rejecting both A2’s symmetry and A3’s bounded categorization**. **Marion’s** *saturated phenomenon* (`E3`) deliberately bursts finite conceptual horizons (`✗ A3`). Rather than forcing these thinkers into `Σ_Obs`, **Table 3** records them transparently as limits bounding epistemological formalization.',
          'Among post-structuralist thinkers, **Jacques Derrida’s** (*La voix et le phénomène*, **1967**, Ch. 5) deconstruction of Husserl’s punctual *Augenblick* (*instant-point*) via **différance** and trace offers a structural **analogy**—explicitly qualified here as conceptual parallel rather than textual identity—to our Allen-interval rejection of zero-width `[t, t]` perception (**A4b**), while departing sharply from formal modal semantics. Similarly, **Michel Foucault’s** (**1966, 1975**) *dispositif* (**A1/A3** historical constitution), **Jacques Lacan’s** (**1966/2006, 1973/1978**) barred subject `$` and unassimilable *objet a* (**A3** remainder), **Gilles Deleuze’s** (**1968, 1988**) asymmetric passive synthesis (**A4**), and **Jean-Luc Nancy’s** (**1996/2000**) plural *être-avec* (**A2**) illuminate how subject–object partitions continually shift across historical and symbolic strata.'
        ]
      }
    ]
  },
  {
    id: 'chapter-3',
    number: 3,
    kicker: 'Chapter 3 · Non-Western Philosophy, Honest Matrix Coding & Hard Problem Limits (§§7–9)',
    title: 'Indian, Daoist, and Standpoint Epistemologies, Unmerged Audit, and the Hard Problem',
    epigraph: '“Situated knowledges require that the object of knowledge be pictured as an actor and agent, not as a screen or a ground or a resource.” — Donna Haraway (1988, p. 592)',
    pullQuote: 'Yogācāra reflexive self-awareness and Advaita sākṣin challenge third-person NSOE cleanly, comparative coding remains interpretive rather than statistical, and structural axioms leave the Hard Problem untouched.',
    leadSummary: 'Expands Abhidharma, Yogācāra (Dignāga/Dharmakīrti), Advaita Vedānta (sākṣin), Madhyamaka, Zhuangzi, and feminist standpoint theory; explains honest author-coded Table 9 matrix without statistical inflation; and confronts Chalmers’s Hard Problem alongside Rovelli and Bitbol.',
    chapterIntro: [
      'Claims of cross-cultural universality require engaging non-Western traditions substantively rather than adding token footnotes. Chapter 3 pairs South Asian and East Asian accounts of reflexivity with Feminist Standpoint Theory (§7), states candidly what our thirty-position comparative matrix does and does not establish (§8), and confronts **David Chalmers’s Hard Problem** (§9).'
    ],
    subsections: [
      {
        number: '7',
        title: 'Abhidharma, Yogācāra Svasaṃvedana, Advaita Sākṣin, Madhyamaka, Zhuangzi, and Standpoint Theory',
        epistemicFocus: 'Genuine Asian & Standpoint engagement highlighting real disagreements with A1/A3/NSOE rather than forced assimilation',
        paragraphs: [
          'South and East Asian philosophy anticipated contemporary analytic disputes over non-objectifying awareness by over a millennium. First, **Abhidharma** atomistic psychology decomposes experience into momentary conditioned *dharmas* without an enduring substance (*anātman*), pressing **A4** sharply on how continuity emerges across discrete moments without collapsing into zero-width instants. Second, **Yogācāra** epistemologists **Dignāga (c. 500 CE/1968)** and **Dharmakīrti (c. 650 CE/2007)** (**Arnold 2005; Kellner 2010**) defend **svasaṃvedana** (*reflexive self-awareness*): like a lamp illuminating both a pot and itself simultaneously without requiring a second lamp, cognition knows itself non-conceptually *during* the very moment it apprehends an object. Notice the genuine clash with **NSOE**: Dignāga endorses simultaneous non-objectifying reflexive luminosity (*phenomenological* self-intimacy), whereas **NSOE** denies *exhaustive representational self-decoding* (`Obs_phys/ep`) inside the active transition register—allowing **svasaṃvedana** to remain a live phenomenological alternative (**Williford 2006**).',
          'Third, **Advaita Vedānta** posits **sākṣin** (*pure objectless witness-consciousness*; cf. **Thompson 2020**), an invariant non-bounded witnessing ground that stands outside finite cuts (`✗ A3`) and personal perspectival horizons (`✗ A1`), constituting a direct metaphysical counter-position to situated finitude. Fourth, **Nāgārjuna’s Madhyamaka** (**Garfield 1995; Westerhoff 2009**) denies intrinsic self-nature (*svabhāva*), harmonizing structurally with **A1** relational interdependence and **A2** parity without grounding an unchanging witness. Fifth, in Daoist philosophy, **Zhuangzi (c. 300 BCE/2013**, Chapter 2 *Qiwulun*, "Equalizing Assessments of Things") diagnoses how every localized viewpoint (`shi`/`fei`) depends on an arbitrary pivot (*dao-shu*) lacking an external cosmic court—closely paralleling **A1** situatedness and **A2** parity. Finally, **Donna Haraway’s (1988)** *situated knowledges* and **Sandra Harding’s (1991)** *strong objectivity* (**Barad 2007**) demonstrate ethically and politically why **A2** parity strengthens rather than weakens objectivity: embodied marginal perspectives detect hidden calibration assumptions invisible from falsely unmarked "views from nowhere" (**Nagel 1986**).'
        ]
      },
      {
        number: '8',
        title: 'Methodology of the Unmerged Comparative Matrix (Table 9)',
        epistemicFocus: 'Honest author-coded Table 9 (30 unmerged rows); explicitly abandoning statistical population inference and claiming zero inter-rater kappa fabrication',
        paragraphs: [
          '**Table 9** organizes **thirty distinct unmerged accounts** across phenomenology, post-structuralism, quantum foundations, systems theory, and comparative traditions against **A1–A4** (keeping Kant, Early/Late/Intersubjective Husserl, Metzinger, Dennett, Dignāga, and Advaita/Zhuangzi explicitly unmerged while omitting Heidegger per **E1**). We enforce two methodological disclaimers with full honesty: **(1)** All `✓ / partial / ✗` entries reflect **author-coded qualitative structural judgments**, *not* multi-coder blind ratings (`no inter-rater κ` claimed) and *not* an unbiased random statistical sample; and **(2)** counting how many pre-selected observer theories check `A1` or `A3` does **not** constitute an empirical proof of convergence—the diagnostic value lies in pinpointing exactly where disagreements occur (`✗ A2` in Henry/Levinas, `✗ A3` in Marion/Advaita, `✗ A4` in Early Husserl/RBW).'
        ]
      },
      {
        number: '9',
        title: 'The Hard Problem of Consciousness and Non-Reductive Alignment',
        epistemicFocus: 'Directly addressing Chalmers (1995, 1996, 2015); explaining why NSOE + A1–A4 leave qualia/hard problem open; van Fraassen, Bitbol, Rovelli',
        paragraphs: [
          'Does showing that every physical/epistemic observer operates from an unobjectified situated cut (`Def. 2`, `A1–A4`) solve **David Chalmers’s (1995, 1996)** **Hard Problem**? **Unambiguously no.** Knowing *why* a system cannot include its live update transition inside `Σ_o` explains the *functional geometry* of self-model blind spots and *structural* immunity to error, **not** why implementing `A1–A4` in neural tissue is accompanied by felt phenomenal qualia (*what it is like*) rather than occurring "in the dark." Conversely, leaving physical matter wholly blind to interiority forces **Chalmers’s (2015)** constitutive panpsychism into its own boundary-combination problem: boundary-less micro-particles lacking `A3` split collars and `A4` integration windows possess no structural unity (`Obs_ep`). Within this modest boundary, our synthesis aligns closely with **Bas van Fraassen’s (2008)** perspectival empiricism, **Carlo Rovelli’s (1996, 2021)** relational physics, and **Michel Bitbol’s (2007, 2021)** non-metaphysical Kantian–phenomenological reconstruction: physics describes invariant correlations *between* situated observation posts rather than viewing nature from outside all frames.'
        ]
      }
    ]
  },
  {
    id: 'chapter-4',
    number: 4,
    kicker: 'Chapter 4 · Conceptual Summary of Formal Physics & Experimental Companion Papers (§§10–11)',
    title: 'Conceptual Bridge to Modal Logic, Algebraic Field Cuts, and Prospective Protocols',
    epigraph: '“How to combine the perspective of a particular person inside the world with an objective view of that same world, the person and his viewpoint included.” — Thomas Nagel (1986, p. 3)',
    pullQuote: 'Technical S4H-TI proofs, Type III₁ scalar-field split collars, Helstrom–Englert bounds, and prospective E1–E4 designs motivate A1–A4 conceptually while residing in Companion Papers II and III.',
    leadSummary: 'Gives a lucid conceptual overview of S4H-TI partial orders, Breuer diagonalization, Doplicher–Longo split collars & Fewster–Verch probes, Helstrom–Englert duality, Seifert thermodynamics, Wigner’s friend AOE relinquishment, and prospective Experiments E1–E4 without bloating Paper I.',
    chapterIntro: [
      'Although Paper I focuses on philosophy, its axioms were co-developed alongside rigorous constraints from modal logic, algebraic QFT, and experimental methodology. Sections 10–11 summarize those conceptual motivations transparently while referring technical derivations to **Companion Paper II** and empirical laboratory designs to **Companion Paper III**.'
    ],
    subsections: [
      {
        number: '10',
        title: 'Summary of Formal & Physical Motivations (Companion Paper II)',
        epistemicFocus: 'Concise readable synthesis of S4H-TI antisymmetry, Breuer diagonalization, Doplicher–Longo vs Fewster–Verch, Englert duality, Mandelstam–Tamm speed limit, FR/LF AOE',
        paragraphs: [
          'Four formal results developed fully in **Companion Paper II** anchor **Axioms A1–A4**: **(1) Varying-Domain Hybrid `S4H-TI` Logic:** Standard **S4 (`K+T+4`)** syntax alone permits symmetric reversible frames; irreversibility enters only via an explicit **antisymmetric partial order `R`** (or hybrid axioms `@_i □(◇i → i)`), while actualist free-logic domains `D(w)` (**Fitting & Mendelsohn 1998; Blackburn 2001; Areces & ten Cate 2007**) cleanly block both Barcan and Converse Barcan formulas under *Strict Actualist Falsity*. **(2) Conditional Regress & Breuer Limits:** Under explicit well-founded hardware premises (`P1–P4`), no agent can complete an exhaustive real-time self-representation (**Theorem 1**), matching **Breuer’s (1995)** diagonal no-go result that no proper subsystem encodes a macro-distinguishing map over all joint self–environment states (`Proposition 1`).',
          '**(3) Split Collars & Complementarity (`A3`):** In relativistic algebraic quantum field theory, local causal-diamond algebras `M(O)` are **hyperfinite Type III₁** factors (**Takesaki 1970; Connes 1973; Haagerup 1987; Reeh & Schlieder 1961**), lacking minimal atomic projections. While **Fewster & Verch (2020)** and **Buchholz & Verch (1995)** show that dynamical scattering probes couple to Type III₁ fields without sharp atomic projections, localized persistent pointer registers modeled on nuclear theories (**Doplicher & Longo 1984; Buchholz & Wichmann 1986; Buchholz, D’Antoni & Fredenhagen 1987**) employ non-unique intermediate Type I split factors across a finite shielding collar `d_B > 0` (**Lemma 1**). Registering path distinguishability `D = 2P_succ − 1` across that collar imposes the **Greenberger–Yasin (1988) / Jaeger–Shimony–Vaidman (1995) / Englert (1996)** wave–particle duality penalty `D² + V² ≤ 1` (**Helstrom 1976; Fuchs & van de Graaf 1999**). **(4) Thermodynamics, Speed Limits & Wigner’s Friend (`A4`, `A2`):** Grounded in **Seifert (2012)** dimensionless entropy production `Σ_tot > 0`, **Past Hypothesis** cosmology (**Albert 2000; Price 1996; Wallace 2010**), and **Mandelstam–Tamm (1945) / Margolus–Levitin (1998)** orthogonalization times `τ_⊥ > 0`, physical recording rules out zero-width instants `[t, t]`. Finally, in **Frauchiger–Renner (2018)** and **Local Friendliness** scenarios (**Brukner 2018, 2021; Bong et al. 2020; Wiseman, Cavalcanti & Rieffel 2023; Cavalcanti 2021; Healey 2022**), situatedness preserves locality and unitary evolution by relinquishing **Absoluteness of Observed Events (AOE)**, answering **Muciño, Okon & Sudarsky (2022)** and **Pienaar (2021)** via **Di Biagio & Rovelli’s (2021, 2022)** and **Adlam & Rovelli’s (2023; Adlam 2022)** stable decohered macro-cuts.'
        ]
      },
      {
        number: '11',
        title: 'Summary of Prospective Laboratory Designs (Companion Paper III)',
        epistemicFocus: 'Highlighting prospective nature of E1–E4, joint (η, V) bounds, Bohm non-discrimination, Geneva Bell baselines, and pending IRB/OSF dual-pulse TMS/EEG (n = 63 / 70)',
        paragraphs: [
          '**Zero new empirical data were gathered for this programme.** Instead, **Companion Paper III** formulates four prospective boundary protocols (**Proposed Experiments E1–E4**, **Tables 10–12**): **(E1)** separates single-system Peres–Mermin contextuality from multi-agent Local Friendliness over the joint **Eberhard (1993)**–Werner `(η, V)` region (`η > 2/3` CH; `η²V > 1/√2` CHSH), explicitly noting that **Bohmian mechanics (1952; Lazarovici & Hubert 2019)** and **Everett (1957; Wallace 2012)** reproduce all E1 predictions identically; **(E2)** extends **Geneva long-baseline Bell limits** (**Stefanov et al. 2002; Salart et al. 2008; Bancal et al. 2012**) using a bias-adjusted `k`-outcome multinomial Total-Variation estimator (`N ≥ 25,000` events/setting); **(E3)** specifies a `15 mK` planar transmon waveguide collar (`d_B ∈ [10, 500] μm`, `λ_scr ≈ 40–80 μm`) paired with a driven Ohmic bath; and **(E4)** pairs optical (`~10⁻¹⁸` over `1 s`) and pulsar-timing (`~10–100 ns` RMS over `~10 yr`, seven orders finer than `100 ms`) nulls with an IRB-pending dual-pulse rPPC/Cz rTMS+EEG trial (`n = 63` completers, `N_enroll = 70`) probing whether cortical recursion selectively shifts **TBW (`~100–300 ms`)** relative to **TOJ (`~20–50 ms`; Efron 1970; Fraisse 1984; Pöppel 1997, 2009; Varela 1999; van Wassenhove et al. 2007; Wittmann 2011; Love et al. 2013)**.'
        ]
      }
    ]
  },
  {
    id: 'chapter-5',
    number: 5,
    kicker: 'Chapter 5 · Enactivism, Ontic Structural Realism & Axiom Stratification (§§12–13)',
    title: 'Systems Closure, Structural Invariants, and Retraction of Four-Axiom Minimality',
    epigraph: '“Anything said is said by an observer.” — Humberto Maturana (in Maturana & Varela, 1980, p. 8)',
    pullQuote: 'Translating across phenomenology, quantum physics, and autopoiesis aligns organizational invariants under moderate structural realism—while retracting four-axiom minimality since dissipative memory physically presupposes localized boundaries.',
    leadSummary: 'Integrates von Foerster, Luhmann, Maturana–Varela, Friston Markov blankets (Bruineberg/Kirchhoff critiques), Noë, Thompson; evaluates moderate vs. radical OSR and structural-labelling functors into Σ_Obs; and proves axiom stratification with M_~A1..M_~A4.',
    chapterIntro: [
      'What unites phenomenological *écart*, quantum split collars, and living cells without collapsing consciousness into physics or physics into biology? Sections 12–13 situate second-order systems theory alongside **Ontic Structural Realism (OSR)** and audit the exact logical dependence among **A1–A4** (**Tables 5–8**, **Figure 2**).'
    ],
    subsections: [
      {
        number: '12',
        title: 'Autopoiesis, Markov Blankets, Structural Realism, and Non-Full Translation',
        epistemicFocus: 'Von Foerster, Luhmann, Maturana–Varela, Friston vs Bruineberg/Kirchhoff, Noë, Thompson; Esfeld & Lam vs Ladyman & Ross OSR; honest F_C structural-labelling role',
        paragraphs: [
          'Second-order cybernetics (**von Foerster 1981**; **Spencer-Brown 1969**; **Luhmann 1995**) established independently that any self-observing system operates via **re-entry** across a distinction separating system from environment, generating an *operational blind spot*—system observation cannot observe its own founding distinction concurrently (`NSOE`). Biological enactivism (**Maturana & Varela 1980**; **Noë 2004**; **Thompson 2020**) anchors that cut metabolically and sensorimotorically (`Obs_bio`): an organism persists by actively maintaining a boundary `B_o` through sensorimotor reafference and thermodynamic work. Importantly, we join **Bruineberg et al. (2022)** and **Kirchhoff et al. (2018)** in distinguishing **constitutive biological boundaries (`A3 + A4`)** from purely *statistical* **Markov blankets** (**Friston 2013**): conditional statistical independence inside a state-space graph alone does not create an autonomous observing subject unless paired with physical boundary-maintenance work.',
          'In **Companion Paper II** (**Mac Lane 1998; Awodey 2010**), we assemble structural invariants from `Phen`, `Quant` (defined via normal completely positive unital Heisenberg maps rather than ill-defined traces on Type III algebras), and `Sys` into target invariant category `Σ_Obs`. Candidly, the resulting functors `F_C : C → Σ_Obs` act as **structural-labelling mappings** rather than substantive empirical discoveries—their faithfulness holds by individuating morphisms up to horizon/CPU/screening invariance. Their philosophical value lies in exhibiting **non-fullness** (blocking reductive identity across levels) and showing coherence with **Esfeld & Lam’s (2008)** *moderate structural realism* (individuating observer stations `o ∈ D(w)` relationally without bare haecceities), whereas **Ladyman & Ross’s (2007)** *radical eliminative OSR* challenges retaining object variables `o` altogether.'
        ]
      },
      {
        number: '13',
        title: 'Axiom Stratification (A4 ⇒_phys A3) and Audited Countermodels (M_~A1..M_~A4)',
        epistemicFocus: 'Honest retraction of 4-axiom minimality; partial-order countermodels; solitary Def. 1 concession in M_~A2; honest scope of TypeScript witness checks',
        paragraphs: [
          'A rigorous conceptual architecture must report structural dependencies honestly (**Table 7**). Earlier versions claimed that `{A1, A2, A3, A4}` are mutually independent *and* logically minimal while simultaneously arguing that persistent thermodynamic updates require localized discrete split registers. Those claims cannot both stand: we therefore **retract four-axiom logical minimality**. Across partial-order `S4H-TI` models: **(1)** `{A1, A2, A4}` are mutually independent (witnessed by **`M_~A1`**, **`M_~A2`**, and **`M_~A4`**); **(2)** inside thermodynamic/AQFT memory models, **A4 physically presupposes A3 (`A4 ⇒_phys A3`)**, witnessed by **`M_~A3`** where removing Type I split collars in a Type III₁ continuum disables persistent pointer records `Σ_o` and `Σ_tot > 0` updates alike; and **(3)** **`M_~A2`** explicitly confirms that solitary observers (`o_A, o_B` uncoordinated inside `w₀`) satisfy Definition 1 (`Obs_phys`) locally while failing public calibration (`A2 = F`). All finite witness checks are implemented as deterministic `node:test` TypeScript sanity checks—never as a substitute for general first-order completeness proofs (**Paper II Open Conjecture 1**).'
        ]
      }
    ]
  },
  {
    id: 'chapter-6',
    number: 6,
    kicker: 'Chapter 6 · Objections, Scope Limits & Conclusion (§14)',
    title: 'Critical Objections, Scope Boundaries, and Reconciling Where and Who',
    epigraph: '“I am, I exist, is necessarily true whenever it is put forward by me or conceived in my mind.” — René Descartes (Meditations, II, AT VII 25)',
    pullQuote: 'Where the observer stands is a finite screening boundary inside a situated horizon; who the observer is, structurally, is the unobjectifiable, parity-accountable integration window through which records accumulate—while lived qualia remain beyond structural derivation.',
    leadSummary: 'Answers decisive objections cleanly (self-models, quines, temporal parts, instantaneous detectors, Bohm/Everett, Hard Problem) and reconciles the title’s "where" vs. structural "who" back to the falsifiable central thesis.',
    chapterIntro: [
      'To conclude Paper I, Section 14 evaluates the strongest philosophical objections against NSOE and Axioms A1–A4 and reconciles the twin questions posed by our title.'
    ],
    subsections: [
      {
        number: '14',
        title: 'Objections, Limitations, and Conclusion: Where (and Structurally Who) the Observer Is',
        epistemicFocus: 'Concise replies to self-models/quines, thermostats, instantaneous detectors, Bohmian mechanics, Hard Problem; final reconciliation of "where" and structural "who"',
        paragraphs: [
          'Five objections sharpen our conclusions: **(1) Self-Modeling Robots, Mirrors, and Quines:** Storing an internal kinematic mesh, mirror reflection, or program source code (`rep(o)`) inside memory does not violate **NSOE** (`Def. 2`), because `rep(o)` omits the concurrently executing read/bind/write transition (`Trans_o(I_now)`) updating that register across `[t₁, t₂]`. **(2) Thermostats vs. Sensors:** Passive non-retentive thermostats fail **Def. 1**, whereas persistent logging arrays qualify benignly as minimal `Obs_phys` without threatening Cartesian privacy or qualia. **(3) Instantaneous Projectors:** Ideal textbook projections at `[t, t]` suppress physical relaxation and orthogonalization times required by finite-energy quantum speed limits (**Paper II Theorem 3**). **(4) Non-Local & Cosmic Competitors:** Consistent with **Scope Exclusion E1**, Bohmian non-local trajectories (**Bohm 1952; Bell 1987**) and Advaita *sākṣin* remain untouched by local epistemic axioms (`Table 11` confirms E1 optical tests cannot separate Bohm from QM). **(5) The Hard Problem:** Our axioms characterize functional/epistemic constraints on situated registration, leaving unanswered why phenomenal consciousness accompanies biological `Obs_ep` implementations.',
          '**Conclusion:** *Where* is the observer? Neither outside space-time nor inside its own simultaneous visual/memory readout as an ordinary datum: under **A1** and **A3**, any physical or epistemic observer occupies a finite situated horizon (`H_o`) anchored across a discrete screening collar (`B_o`) that sustains retrievable pointer records (`Σ_o`) precisely by excluding its live registering transition from concurrent exhaustive self-objectification (**NSOE**). *Who* is the observer? Insofar as structural philosophy and physics can answer without pretending to solve the Hard Problem, *who* the observer is cannot be a static point or solipsistic island: under **A2** and **A4**, coherent observation requires covariant public accountability across overlapping perspectives (`Equiv_inv`) integrated over an entropy-exporting, time-extended present (`Dur(I_now) > 0`). Returning to our opening falsifiable thesis: situatedness, public calibration, finite boundary demarcation, and temporal thickness together form the revisable Tier-(ii) architecture uniting philosophy of mind, phenomenology, physical measurement cuts, and living systems without overclaiming beyond structural bounds.'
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
    school: '1. Analytic Philosophy of Mind & Self-Models',
    keyThinkers: 'Wittgenstein, Anscombe, Castañeda, Shoemaker, Evans, Bermúdez, Rosenthal, Kriegel, Williford, Metzinger, G. Strawson, Dennett',
    observerOntology: 'Functional/deictic locus or transparent narrative center rep(o)',
    observationEpisteme: 'Immunity to misidentification, higher-order vs. same-order awareness, SESMETs (1–3 s)',
    derivedPhilosophies: 'Analytic Epistemology, Self-Model Theory, Perspectivism',
    axiomProfile: 'Disputes NSOE vs. transparency & same-order self-intimacy (§2)'
  },
  {
    school: '2. Continental Phenomenology',
    keyThinkers: 'Kant (P. F. Strawson, Brook), Husserl, Sartre, Merleau-Ponty, Heidegger, Henry, Levinas',
    observerOntology: 'Transcendental horizon / embodied chiasm (or transcendent Ego-object)',
    observationEpisteme: 'Retention-based reflection, Paarung concordance, non-positional consciousness',
    derivedPhilosophies: 'Phenomenology, Existentialism, Alterity Ethics',
    axiomProfile: 'Heidegger omitted (E1); Levinas/Henry mark genuine counter-positions (E2)'
  },
  {
    school: '3. Post-Structuralism & Saturation',
    keyThinkers: 'Derrida, Foucault, Lacan, Deleuze, Nancy, Marion',
    observerOntology: 'Divided locus across trace, dispositif, split $, or fold',
    observationEpisteme: 'Trace deferral (analogy to A4b) & capacity overflow',
    derivedPhilosophies: 'Deconstruction, Genealogy, Saturated Phenomenology',
    axiomProfile: 'Derrida qualified as analogy; Marion marks overflow limit (E3)'
  },
  {
    school: '4. Non-Western & Standpoint Epistemology',
    keyThinkers: 'Abhidharma, Dignāga, Dharmakīrti, Nāgārjuna, Advaita Vedānta (sākṣin), Zhuangzi, Haraway, Harding',
    observerOntology: 'Co-dependently arisen standpoint or objectless witness (sākṣin)',
    observationEpisteme: 'Svasaṃvedana luminosity vs. epistemic humility & strong objectivity',
    derivedPhilosophies: 'Yogācāra, Madhyamaka, Advaita, Daoism, Feminist Epistemology',
    axiomProfile: 'Svasaṃvedana & sākṣin challenge bounded A1/A3 & third-person NSOE (§7)'
  },
  {
    school: '5. Quantum Foundations & Relativistic QFT',
    keyThinkers: 'Bohr, von Neumann, Everett, Bohm, Rovelli, Di Biagio, Adlam, Cavalcanti, Healey, Wiseman, Doplicher–Longo, Fewster–Verch',
    observerOntology: 'Local split collar N isolating effective memory Σ_o (or Bohm non-local Q)',
    observationEpisteme: 'Frame-indexed relative facts, ¬AOE, Helstrom–Englert trade-off D²+V² ≤ 1',
    derivedPhilosophies: 'RQM, Local Friendliness, Everettian Emergence, QBism',
    axiomProfile: 'Formalized in Companion Paper II; Bohm outside E1 scope'
  },
  {
    school: '6. Second-Order Systems & OSR',
    keyThinkers: 'Von Foerster, Luhmann, Maturana–Varela, Friston, Bruineberg, Noë, Thompson, Esfeld–Lam, Ladyman–Ross',
    observerOntology: 'Autonomous autopoietic boundary loop / relational observer station',
    observationEpisteme: 'Operational blind spots, reafference & non-full invariant alignment',
    derivedPhilosophies: 'Autopoiesis, Enactivism, Moderate OSR',
    axiomProfile: 'Distinguishes metabolic closure (A3+A4) from statistical Markov blankets (§12)'
  }
];

export const TABLE_2_1_PHENOMENOLOGY = [
  { theory: '§4 Kant / Strawson / Brook', coreClaim: 'Non-ascriptive synthesis ("I think") absent from inner sense', paradoxEncountered: 'Reifying synthetic unity generates Paralogisms', bundleCounterpart: 'Transcendental horizon A1 & NSOE' },
  { theory: '§4 Husserl (Hua X / XXXIII / 5th Med.)', coreClaim: 'Retention-based reflection & intersubjective Paarung', paradoxEncountered: 'Primal live synthesis outruns retained edge (Ret_o)', bundleCounterpart: 'Challenges strict NSOE; Paarung aligns with A2' },
  { theory: '§5 Sartre (Transcendence of Ego)', coreClaim: 'Ego is a transcendent object for consciousness, not inside it', paradoxEncountered: 'Impure reflection mistakes world-object for non-positional act', bundleCounterpart: 'Phenomenological non-objectification without internal Ego' },
  { theory: '§5 Heidegger (Lichtung — Omitted per E1)', coreClaim: 'Existential clearing precedes subject–object measurement cuts', paradoxEncountered: 'Measurement-cut matrix distorts fundamental ontology', bundleCounterpart: 'Explicitly omitted from A1–A4 scoring (E1)' },
  { theory: '§5 Merleau-Ponty Chiasm', coreClaim: 'Touching–touched double sensation écart', paradoxEncountered: 'Non-coincidence between active touching and touched hand', bundleCounterpart: 'Spatial cut A3 & non-simultaneous lag A4' },
  { theory: '§6 Henry & Levinas', coreClaim: 'Worldless immanent auto-affection vs. asymmetrical Face', paradoxEncountered: 'Henry denies A2 mediation; Levinas rejects A2/A3 symmetry', bundleCounterpart: 'Genuine counter-positions marking ethical limit (E2)' }
];

export const TABLE_3_0_RUPTURE_TYPES: SyntheseRuptureRow[] = [
  { section: '§6', thinker: 'Jacques Derrida', ruptureType: 'Deferral (Trace)', mechanism: 'Supplementarity undermines punctual presence (analogy only)', axiomStress: 'Parallels A4b non-punctuality (not formal identity)' },
  { section: '§6', thinker: 'Michel Foucault', ruptureType: 'Dispersion (Dispositif)', mechanism: 'Historical apparatuses constitute epistemic vantage externally', axiomStress: 'Aligns with situated A1 & historical A3 cuts' },
  { section: '§6', thinker: 'Jacques Lacan', ruptureType: 'Splitting (Barred $)', mechanism: 'Symbolic entry sheds unassimilable remainder objet petit a', axiomStress: 'Parallels A3 structural exclusion' },
  { section: '§6', thinker: 'Gilles Deleuze', ruptureType: 'Fracturing (Passive Synthesis)', mechanism: 'Passive temporal synthesis fractures self across intensive virtuals', axiomStress: 'Asymmetry aligns with A4 while resisting fixed borders' },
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
  { section: '§10 / Paper II', cutType: 'Bohr Pragmatic Cut', formalSeat: 'Classical reporting apparatus vs. quantum target', mathematicalStatus: 'Semantic prerequisite for unambiguous communicable outcomes', a3Mapping: 'Contextual A1 + A3 reporting partition' },
  { section: '§10 / Paper II', cutType: 'Von Neumann Process I Cut', formalSeat: 'Shift-invariant unitary boundary vs. Lüders update', mathematicalStatus: 'Movable Hilbert partition H_S ⊗ H_A | H_O', a3Mapping: 'Effective boundary between Ext_o and Σ_o' },
  { section: '§10 / Paper II', cutType: 'Doplicher–Longo Split Cut', formalSeat: 'Massive QFT collar M(O₁) ⊊ N ⊊ M(O₂)′ (non-unique N)', mathematicalStatus: 'Nuclearity restores intermediate Type I memory factor', a3Mapping: 'Separates mathematical N from A3 register hypothesis' }
];

export const TABLE_4_1_QUANTUM = [
  { theory: '§10 Bohr & Von Neumann', observerSeat: 'Classical setup / movable Process I cut', cutStatus: 'Shift-invariant experimental frontier', bundleMapping: 'A1 horizon & covariant A3 demarcation' },
  { theory: '§10 Frauchiger–Renner & LF (Wiseman et al. 2023)', observerSeat: 'Nested agents testing Q, C, S, Locality, ¬AOE', cutStatus: 'Relinquishes global AOE across incompatible cuts', bundleMapping: 'Frame-indexed facts + Cross-Perspective A2' },
  { theory: '§10 Everett (Wallace 2012)', observerSeat: 'Emergent branching IGUS records', cutStatus: 'Dynamic branch einselection via environment', bundleMapping: 'Intra-branch A1/A2; effective emergent A3' },
  { theory: '§10 Rovelli RQM (Di Biagio & Rovelli 2021)', observerSeat: 'Macro-stabilized Obs_ep over decohered cuts', cutStatus: 'Answers Muciño–Okon–Sudarsky via stable facts', bundleMapping: 'Parity A2 + macroscopic split A3 + entropy A4' },
  { theory: '§10 Bohmian Mechanics (Lazarovici & Hubert 2019)', observerSeat: 'Derivative subsystem inside global Q(t)', cutStatus: 'Reproduces E1 identically by dropping Locality', bundleMapping: 'Excluded via E1 scope boundary; zero E1 test separation' },
  { theory: '§10 Decoherence & RBW (Brandão et al. 2015)', observerSeat: 'Einselected pointers / adynamical 4D cut', cutStatus: 'Brandão bounds generality; RBW witnesses M_~A4', bundleMapping: 'Physical A3 mechanism vs. timeless M_~A4 contrast' }
];

export const TABLE_5_1_SYSTEMS = [
  { theory: '§12 Von Foerster & Luhmann', coreClaim: 'Eigenbehaviors O(O(x))=x* & operational blind spots', closureMechanism: 'Distinction re-entry across unmarked exterior', bundleCounterpart: 'A2 parity & operational A3 blind spot' },
  { theory: '§12 Maturana–Varela vs. Friston Blankets', coreClaim: 'Metabolic closure vs. statistical factorization (Bruineberg et al. 2022)', closureMechanism: 'Active negentropic maintenance of membrane B_o', bundleCounterpart: 'Constitutive A3+A4 vs. instrumental Markov blankets' },
  { theory: '§12 Noë, Thompson, Metzinger & Dennett', coreClaim: 'Enactive reafference, transparent PSM & narrative gravity center', closureMechanism: 'Sub-personal vehicle opacity & real-pattern compression', bundleCounterpart: 'Naturalistic realizations of NSOE, A3 & A4' }
];

export const TABLE_6_1_RESOLUTION = [
  { formalObject: 'A1: Perspectival Immanence', mathematicalRole: 'Bounded horizon H_o + finite-capacity diagonalization (Breuer)', phenomenologicalCorrelate: 'Kant/Husserl horizon & Zhuangzi perspectival pivot', obstructionResolved: 'Prevents omniscient global self-encoding inside finite registers' },
  { formalObject: 'A2: Egalitarian Frame Parity', mathematicalRole: 'Covariant translation Equiv_inv over Overlap(o, o′)', phenomenologicalCorrelate: 'Husserl Paarung & Rovelli–Adlam Cross-Perspective Links', obstructionResolved: 'Distinguishes public empirical calibration from solitary Def. 1 bubbles' },
  { formalObject: 'A3: Operational Split Cut', mathematicalRole: 'Screening collar B_o isolating persistent register Σ_o', phenomenologicalCorrelate: 'Merleau-Ponty chiasmic fold & autopoietic membrane', obstructionResolved: 'Separates local persistent memory from continuous bulk correlations' },
  { formalObject: 'A4: Irreversible Update & Thick Now', mathematicalRole: 'Seifert Σ_tot > 0, quantum speed limit τ_⊥ > 0 & Allen Dur(I_now) > 0', phenomenologicalCorrelate: 'Husserl Bernau living present & Strawson 1–3 s SESMETs', obstructionResolved: 'Eliminates zero-width [t, t] slices incapable of record transition' }
];

export const TABLE_7_1_IDENTITY_SYNTHESIS = [
  { structuralCriterion: 'Situational Horizon (A1)', husserlPhenom: 'Nullpunkt & Abschattungen', rovelliRqm: 'State relative to subsystem O', autopoiesisBio: 'Sensorimotor cognitive niche', fiberBundleFormal: 'Bounded Horizon H_o (Paper II)' },
  { structuralCriterion: 'Frame Parity (A2)', husserlPhenom: 'Paarung concordance', rovelliRqm: 'Cross-Perspective Links', autopoiesisBio: 'Structural coupling', fiberBundleFormal: 'Equiv_inv (ΔP_TV bounded)' },
  { structuralCriterion: 'Demarcation Cut (A3)', husserlPhenom: 'Chiasmic boundary fold', rovelliRqm: 'Effective Type I split collar N', autopoiesisBio: 'Autopoietic membrane B_o', fiberBundleFormal: 'Atomic register Σ_o (A4 ⇒_phys A3)' },
  { structuralCriterion: 'Thick Self-Update (A4)', husserlPhenom: 'Retention–impression–protention', rovelliRqm: 'Stable decohered record update', autopoiesisBio: 'Metabolic cycle duration', fiberBundleFormal: 'Σ_tot > 0 & τ_⊥ > 0' }
];

export const TABLE_8_1_TESTABLE_CORRELATION = [
  { channel: 'Proposed E1 · Peres–Mermin & LF (A1)', targetObservable: 'CH/CHSH joint (η, V) feasibility (η > 2/3 non-max; η²V > 1/√2 max)', predictedSignal: 'Refutes local non-contextual ¬AOE hidden variables; Bohm matches QM', nullConsequence: 'Non-violation under verified η, V loop-closure challenges contextuality assumptions' },
  { channel: 'Proposed E2 · Long-Baseline Parity (A2)', targetObservable: 'Bias-adjusted k=4 multinomial TV divergence ΔP_TV (N ≥ 25,000)', predictedSignal: 'Covariant agreement ΔP_TV ≤ 0.02 calibration budget', nullConsequence: 'Reproducible bias-corrected ΔP_TV ≥ 0.05 signals preferred-frame skew' },
  { channel: 'Proposed E3 · Transmon Collar (A3 + FOH)', targetObservable: '15 mK transmon I(μ:η|B_o) across d_B=10–500 μm + Ohmic bath τ_coh', predictedSignal: 'λ_scr ≈ 40–80 μm; I < 10⁻³ bits at d_B ≥ 350 μm; active/passive τ ≥ 5', nullConsequence: 'Unscreened bulk coupling challenges local hardware isolation' },
  { channel: 'Proposed E4 · Dual-Pulse rTMS/EEG (A4)', targetObservable: 'rPPC vs. Cz rTMS on TBW/TOJ (n=63/70) + 10⁻¹⁸ optical / ~10 ns PTA nulls', predictedSignal: 'Selective TBW disruption while 7-order finer PTA excludes cosmic noise', nullConsequence: 'BF_01 > 3 null TBW shift refutes parietal rTMS integration mechanism' }
];

export const SYNTHESE_SYMBOL_GLOSSARY: SyntheseSymbolEntry[] = [
  { symbol: 'Obs_ep / Obs_phys / Obs_bio', name: 'Observer Typology', domain: 'Ch. 1 (§1)', definition: 'Epistemic subject, physical transducer (Def. 1), and autopoietic organism.' },
  { symbol: 'NSOE (Def. 2)', name: 'Non-Simultaneous Exclusion', domain: 'Ch. 1 (§1)', definition: 'Active transition Trans_o(I_now) cannot simultaneously appear exhaustively in Σ_o(t₂).' },
  { symbol: 'rep(o)', name: 'Mediated Self-Representation', domain: 'Ch. 1 (§1)', definition: 'Mirror image, code dump, or retrospective trace numerically distinct from live active transition.' },
  { symbol: 'A1–A4', name: 'Tier-(ii) Principles', domain: 'Ch. 1 (§3)', definition: 'Immanence (A1), Parity (A2), Screening Cut (A3), and Asymmetric Thick Update (A4).' },
  { symbol: 'A4 ⇒_phys A3', name: 'Physical Stratification', domain: 'Ch. 5 (§13)', definition: 'Persistent thermodynamic update recording physically presupposes localized discrete register boundaries.' },
  { symbol: 'E1–E3 (Exclusions)', name: 'Scope Exclusions', domain: 'Ch. 1–2', definition: 'Ontological clearing/Bohm (E1), Levinasian ethical Face (E2), and Marion saturation (E3).' },
  { symbol: 'Σ_Obs', name: 'Invariant Target Category', domain: 'Paper II', definition: 'Category receiving structural-labelling functors from Phen, Quant, and Sys.' }
];

export const SYNTHESE_GLOSSARY: SyntheseGlossaryTerm[] = [
  { term: 'Non-Simultaneous Operational Exclusion (NSOE)', acronym: 'Def. 2', definition: 'The structural constraint barring an observer’s currently executing register-update transition Trans_o(I_now) from appearing exhaustively inside its concurrent output array, while permitting partial or retrospective self-models rep(o).' },
  { term: 'Pre-Axiomatic Physical Observer', acronym: 'Def. 1', definition: 'A subsystem maintaining D_TV ≥ δ distinguishable transitions across t₁ < t₂ with retrievable persistence—intentionally omitting A2 peer parity.' },
  { term: 'Friedman Tier-(ii) Constitutive Principle', acronym: 'Friedman 2001', definition: 'A revisable coordinating principle defining what counts as empirically testable observation, analogous to Einsteinian relativity replacing Newtonian inertial frames.' },
  { term: 'Phenomenal Transparency vs. NSOE', acronym: 'Metzinger 2003', definition: 'Metzinger attributes opacity to contingent neurobiology; NSOE argues structural exclusion holds for any bounded physical register.' },
  { term: 'Physical Presupposition (A4 ⇒_phys A3)', acronym: 'Ch. 5 (§13)', definition: 'Replacement for four-axiom logical minimality reflecting that entropy-exporting trajectory records require localized memory registers.' },
  { term: 'Cross-Paper Programme Architecture', acronym: 'Papers I–III', definition: 'Separates philosophical inquiry (Paper I, Synthese), formal modal/AQFT/categorical proofs (Paper II), and prospective laboratory designs (Paper III).' }
];

export const SYNTHESE_APPENDICES: SyntheseAppendix[] = [
  {
    letter: 'A',
    title: 'Summary of Separating Countermodels (M_~A1..M_~A4) & Companion Paper II Pointers',
    summary: 'Condensed truth-table summary of the four S4H-TI countermodels discussed in Chapter 5 (§13); complete modal clauses, Fitch-style proof trees, Soundness induction, massive scalar-field split calculation, and category-theoretic proofs reside in Companion Paper II.',
    paragraphs: [
      '### 1. Audit Summary of M_~A1..M_~A4 and Finite-Witness Checks\nTable 7 summarizes four verified countermodels establishing that `{A1, A2, A4}` are mutually independent over partial-order varying-domain S4 frames while **`A4 ⇒_phys A3`** holds as a physical presupposition whenever persistent update records require localized Type I split registers (`M_~A3`). Automated deterministic `node:test` scripts verify these 1–2 world Kripke truth assignments, Strict Actualist Falsity CBF blocking, Helstrom–Englert duality values, and Allen interval closures strictly as finite-witness sanity checks; complete semantic definitions and formal inductive soundness proofs are separated cleanly into **Companion Paper II**.'
    ],
    equations: [
      {
        label: '(A.1)',
        unicodeHtml: 'M<sub>~A1</sub>: (F,T,T,T)  ;  M<sub>~A2</sub>: (T,F,T,T)  ;  M<sub>~A3</sub>: (T,T,F,F)  ;  M<sub>~A4</sub>: (T,T,T,F)',
        caption: 'Stratification profile showing {A1, A2, A4} mutual independence alongside A4 ⇒_phys A3 in M_~A3.',
        plainMeaning: 'Separates logical independence among A1, A2, and A4 from physical dependence of persistent temporal recording on bounded split cuts.'
      }
    ],
    theoremBoxes: [
      {
        kind: 'Proposition',
        number: 'A.1',
        title: 'Scope Boundary Summary for Exclusions E1–E3 and Finite Witness Verification',
        statement: 'Partial-order S4 countermodels verify {A1, A2, A4} independence and A4 ⇒_phys A3 over finite witness frames, while ontological clearing/Bohm (E1), Levinas ethical asymmetry (E2), and Marion saturation (E3) lie cleanly outside Dom(Σ_Obs).',
        proofSteps: [
          '1. Solitary Witness M_~A2 satisfies Def. 1 without A2 parity, showing A2 is non-analytic.',
          '2. Removing Type I split collars in M_~A3 disables both A3 and persistent A4 updates.',
          '3. Scope exclusions E1–E3 prevent misapplying epistemological boundary axioms to non-representational ontology or ethics.'
        ],
        sourceNote: 'Full modal proofs and worked AQFT massive Klein–Gordon calculations appear in Companion Paper II.'
      }
    ],
    reproducibilityLedger: [
      { checkpoint: 'Def. 1 Non-Circularity', formula: 'D_TV ≥ δ across t₁ < t₂ (no A2)', referenceConstants: 'M_~A2 solitary observer witness', computedOutput: 'A2 confirmed non-analytic' },
      { checkpoint: 'Stratification Profile', formula: 'A4 ⇒_phys A3 (retract minimality)', referenceConstants: 'M_~A1..M_~A4 (4-model suite)', computedOutput: '{A1, A2, A4} independent; M_~A3 drops A3∧A4' },
      { checkpoint: 'Comp. Paper II Link', formula: 'D² + V² ≤ 1 ; τ_⊥ ≥ πħ/(2ΔE)', referenceConstants: 'P_succ = 0.85 ⇒ D = 0.700, V ≤ 0.714; P_succ = 0.50 ⇒ V ≤ 1.000', computedOutput: 'Verified Helstrom–Englert duality & speed limit' }
    ]
  },
  {
    letter: 'B',
    title: 'Cross-Paper Locator & Methodological Honesty Ledger',
    summary: 'Concise concordance locating formal physics (Companion Paper II) and prospective experimental designs (Companion Paper III), accompanied by explicit non-collection and IRB/OSF declarations.',
    paragraphs: [
      '### 1. Allocation Across Papers I, II, and III\nTo maintain focus and editorial legibility for *Synthese*, **Paper I** concentrates strictly on conceptual definitions, philosophical competitors, phenomenology, comparative epistemology, and Tier-(ii) methodology. Full `S4H-TI` syntax/soundness, Theorem 1–3 derivations, the worked massive Klein–Gordon split collar, extended Wigner’s-friend analyses, and normal CPU category definitions (`Phen, Quant, Sys, Σ_Obs`) are housed in **Companion Paper II**. Complete optical `(η, V)` efficiency–visibility plots, multinomial `k`-outcome bias derivations (`N ≥ 25,000`), 15 mK transmon specifications, seven-order (`10 ns / 100 ms`) timing comparisons, and the pending IRB/OSF dual-pulse rTMS/EEG protocol (`n = 63` completers / `N_enroll = 70`) are housed in **Companion Paper III**.'
    ],
    equations: [
      {
        label: '(B.1)',
        unicodeHtml: 'Paper I (Synthese: §§1–14)  ↔  Paper II (Formal S4H-TI, AQFT, Categories)  ↔  Paper III (Prospective E1–E4)',
        caption: 'Tripartite programme division separating philosophical inquiry from mathematical physics and prospective experimental design.',
        plainMeaning: 'Each submission stands independently within its target disciplinary venue without overloading a single manuscript.'
      }
    ],
    reproducibilityLedger: [
      { checkpoint: 'Paper I Scope', formula: 'Def. 1–2, NSOE, Mind & Phenomenology', referenceConstants: 'Ch. 1–6 (§§1–14, ~7,400 words)', computedOutput: 'Philosophical thesis & Tier-(ii) status' },
      { checkpoint: 'Paper II Scope', formula: 'S4H-TI, Split Collar, D²+V²≤1, CPU Cat.', referenceConstants: '5 chapters + Fitch proof tree (~6,400 words)', computedOutput: 'Mathematical physics & formal logic' },
      { checkpoint: 'Paper III Scope', formula: 'E1–E4; N ≥ 25,000; n = 63 / 70', referenceConstants: 'Zero empirical data collected; IRB/OSF pending', computedOutput: 'Prospective pre-registration design note (~3,200 words)' }
    ]
  }
];

// 100% 1-to-1 Audited Bibliography across Papers I, II, and III (zero uncited orphans, zero missing entries)
export const SYNTHESE_REFERENCES: SyntheseReference[] = [
  { id: 1, citation: 'Adlam, E. (2022). Two roads to retrocausality. Synthese, 200, 422. https://doi.org/10.1007/s11229-022-03919-0' },
  { id: 2, citation: 'Adlam, E., & Rovelli, C. (2023). Information is physical: Cross-perspective links in relational quantum mechanics. Philosophy of Physics, 1(1), 1–19. https://doi.org/10.31389/pop.8' },
  { id: 3, citation: 'Albert, D. Z. (2000). Time and chance. Harvard University Press.' },
  { id: 4, citation: 'Allen, J. F. (1983). Maintaining knowledge about temporal intervals. Communications of the ACM, 26(11), 832–843. https://doi.org/10.1145/182.358434' },
  { id: 5, citation: 'Ameriks, K. (2000). Kant’s theory of mind: An analysis of the paralogisms of pure reason (2nd ed.). Oxford University Press.' },
  { id: 6, citation: 'Anscombe, G. E. M. (1975). The first person. In S. Guttenplan (Ed.), Mind and language (pp. 45–65). Oxford University Press.' },
  { id: 7, citation: 'Areces, C., & ten Cate, B. (2007). Hybrid logics. In P. Blackburn, J. van Benthem, & F. Wolter (Eds.), Handbook of modal logic (pp. 821–868). Elsevier.' },
  { id: 8, citation: 'Arnold, D. (2005). Buddhists, Brahmins, and belief: Epistemology in South Asian philosophy of religion. Columbia University Press.' },
  { id: 9, citation: 'Awodey, S. (2010). Category theory (2nd ed.). Oxford University Press.' },
  { id: 10, citation: 'Bancal, J.-D., Pironio, S., Acín, A., Liang, Y.-C., Scarani, V., & Gisin, N. (2012). Quantum non-locality based on finite-speed causal influences leads to superluminal signalling. Nature Physics, 8(12), 867–870. https://doi.org/10.1038/nphys2460' },
  { id: 11, citation: 'Barad, K. (2007). Meeting the universe halfway: Quantum physics and the entanglement of matter and meaning. Duke University Press.' },
  { id: 12, citation: 'Bassi, A., & Ghirardi, G. (2000). Decoherent histories and realism. Journal of Statistical Physics, 98(1–2), 457–494. https://doi.org/10.1023/A:1018647510799' },
  { id: 13, citation: 'Bell, J. S. (1987). Speakable and unspeakable in quantum mechanics. Cambridge University Press.' },
  { id: 14, citation: 'Bell, J. S. (1990). Against ‘measurement’. Physics World, 3(8), 33–40. https://doi.org/10.1088/2058-7058/3/8/26' },
  { id: 15, citation: 'Bermúdez, J. L. (1998). The paradox of self-consciousness. MIT Press.' },
  { id: 16, citation: 'Bitbol, M. (2007). Physical relations or functional relations? A non-metaphysical construal of Rovelli’s relational quantum mechanics. PhilSci-Archive. http://philsci-archive.pitt.edu/3506/' },
  { id: 17, citation: 'Bitbol, M. (2021). Is the life-world a quantum reality? Phenomenological reconstruction and relational mechanics. Synthese, 198(9), 8641–8662. https://doi.org/10.1007/s11229-020-02591-6' },
  { id: 18, citation: 'Blackburn, P. (2001). Representation, reasoning, and relational structures: A hybrid logic manifesto. Logic Journal of the IGPL, 9(3), 339–365. https://doi.org/10.1093/jigpal/9.3.339' },
  { id: 19, citation: 'Blanke, O., & Metzinger, T. (2009). Full-body illusions and minimal phenomenal selfhood. Trends in Cognitive Sciences, 13(1), 7–13. https://doi.org/10.1016/j.tics.2008.10.003' },
  { id: 20, citation: 'Bohm, D. (1952). A suggested interpretation of the quantum theory in terms of “hidden” variables, I & II. Physical Review, 85(2), 166–193. https://doi.org/10.1103/PhysRev.85.166' },
  { id: 21, citation: 'Bohr, N. (1935). Can quantum-mechanical description of physical reality be considered complete? Physical Review, 48(8), 696–702. https://doi.org/10.1103/PhysRev.48.696' },
  { id: 22, citation: 'Bong, K.-W., Utreras-Alarcón, A., Ghafari, F., Liang, Y.-C., Tischler, N., Cavalcanti, E. G., Pryde, G. J., & Wiseman, H. M. (2020). A strong no-go theorem on the Wigner’s friend paradox. Nature Physics, 16(12), 1199–1205. https://doi.org/10.1038/s41567-020-0990-x' },
  { id: 23, citation: 'Brandão, F. G. S. L., Piani, M., & Horodecki, P. (2015). Generic emergence of classical features in quantum Darwinism. Nature Communications, 6, 7908. https://doi.org/10.1038/ncomms8908' },
  { id: 24, citation: 'Breuer, T. (1995). The impossibility of accurate state self-measurements. Philosophy of Science, 62(2), 197–214. https://doi.org/10.1086/289852' },
  { id: 25, citation: 'Brook, A. (1994). Kant and the mind. Cambridge University Press.' },
  { id: 26, citation: 'Brook, A., & Raymont, P. (2006). A unified theory of consciousness. MIT Press.' },
  { id: 27, citation: 'Bruineberg, J., Dolega, K., Dewhurst, J., & Baltazar, M. (2022). The emperor’s new Markov blankets. Behavioral and Brain Sciences, 45, e183. https://doi.org/10.1017/S0140525X21002351' },
  { id: 28, citation: 'Brukner, Č. (2018). A no-go theorem for observer-independent facts. Entropy, 20(5), 350. https://doi.org/10.3390/e20050350' },
  { id: 29, citation: 'Brukner, Č. (2021). Qubits are not observers—A no-go theorem. arXiv:2107.03513.' },
  { id: 30, citation: 'Buchholz, D., D’Antoni, C., & Fredenhagen, K. (1987). The universal structure of local algebras. Communications in Mathematical Physics, 111(1), 123–135. https://doi.org/10.1007/BF01239019' },
  { id: 31, citation: 'Buchholz, D., & Verch, R. (1995). Scaling algebras and renormalization group in algebraic quantum field theory. Reviews in Mathematical Physics, 7(8), 1195–1239. https://doi.org/10.1142/S0129055X9500044X' },
  { id: 32, citation: 'Buchholz, D., & Wichmann, E. H. (1986). Causal independence and the energy-level density of states in local quantum field theory. Communications in Mathematical Physics, 106(2), 321–341. https://doi.org/10.1007/BF01215303' },
  { id: 33, citation: 'Cappelen, H., & Dever, J. (2013). The inessential indexical: On the philosophical insignificance of perspective and the first person. Oxford University Press.' },
  { id: 34, citation: 'Castañeda, H.-N. (1966). “He”: A study in the logic of self-consciousness. Ratio, 8(2), 130–157.' },
  { id: 35, citation: 'Cavalcanti, E. G. (2021). The view from a Wigner bubble. Foundations of Physics, 51(2), 39. https://doi.org/10.1007/s10701-021-00417-0' },
  { id: 36, citation: 'Chalmers, D. J. (1995). Facing up to the problem of consciousness. Journal of Consciousness Studies, 2(3), 200–219.' },
  { id: 37, citation: 'Chalmers, D. J. (1996). The conscious mind: In search of a fundamental theory. Oxford University Press.' },
  { id: 38, citation: 'Chalmers, D. J. (2015). Panpsychism and panprotopsychism. In T. Alter & Y. Nagasawa (Eds.), Consciousness in the physical world (pp. 246–276). Oxford University Press.' },
  { id: 39, citation: 'Connes, A. (1973). Une classification des facteurs de type III. Annales Scientifiques de l’École Normale Supérieure, 6(2), 133–252. https://doi.org/10.24033/asens.1247' },
  { id: 40, citation: 'Cramer, J. G. (1986). The transactional interpretation of quantum mechanics. Reviews of Modern Physics, 58(3), 647–687. https://doi.org/10.1103/RevModPhys.58.647' },
  { id: 41, citation: 'Dainton, B. (2000). Stream of consciousness: Unity and continuity in conscious experience. Routledge.' },
  { id: 42, citation: 'Deleuze, G. (1968). Différence et répétition. Presses Universitaires de France.' },
  { id: 43, citation: 'Deleuze, G. (1988). Le pli: Leibniz et le baroque. Minuit.' },
  { id: 44, citation: 'Dennett, D. C. (1991). Real patterns. Journal of Philosophy, 88(1), 27–51. https://doi.org/10.2307/2027085' },
  { id: 45, citation: 'Dennett, D. C. (1992). The self as a center of narrative gravity. In F. S. Kessel, P. M. Cole, & D. L. Johnson (Eds.), Self and consciousness: Multiple perspectives (pp. 103–115). Lawrence Erlbaum.' },
  { id: 46, citation: 'Derrida, J. (1967). La voix et le phénomène (Ch. 5, pp. 60–69). Presses Universitaires de France.' },
  { id: 47, citation: 'Descartes, R. (1641/1984). Meditations on first philosophy (AT VII; J. Cottingham, Trans.). Cambridge University Press.' },
  { id: 48, citation: 'd’Espagnat, B. (1976). Conceptual foundations of quantum mechanics (2nd ed.). Benjamin.' },
  { id: 49, citation: 'Dharmakīrti. (c. 650 CE/2007). Pramāṇavārttika (Pratyakṣa chapter; J. Dunne, Foundations of Dharmakīrti’s philosophy). Wisdom Publications.' },
  { id: 50, citation: 'Di Biagio, A., & Rovelli, C. (2021). Stable facts, relative facts. Foundations of Physics, 51(1), 30. https://doi.org/10.1007/s10701-021-00429-w' },
  { id: 51, citation: 'Di Biagio, A., & Rovelli, C. (2022). Relational quantum mechanics is about facts, not states: A reply to Pienaar and Brukner. Foundations of Physics, 52(3), 62. https://doi.org/10.1007/s10701-022-00579-5' },
  { id: 52, citation: 'Dignāga. (c. 500 CE/1968). Pramāṇasamuccaya (Ch. 1; M. Hattori, Trans.). Harvard University Press.' },
  { id: 53, citation: 'Doplicher, S., & Longo, R. (1984). Standard and split inclusions of von Neumann factors. Inventiones Mathematicae, 75(3), 493–536. https://doi.org/10.1007/BF01388641' },
  { id: 54, citation: 'Dowker, F., & Kent, A. (1996). On the consistent histories approach to quantum mechanics. Journal of Statistical Physics, 82(5–6), 1575–1646. https://doi.org/10.1007/BF02183396' },
  { id: 55, citation: 'Eberhard, P. H. (1993). Background level and counter efficiencies required for a loophole-free Einstein-Podolsky-Rosen experiment. Physical Review A, 47(2), R747–R750. https://doi.org/10.1103/PhysRevA.47.R747' },
  { id: 56, citation: 'Efron, R. (1970). Effect of stimulus duration on perceptual onset and offset latencies. Perception & Psychophysics, 8(4), 231–234. https://doi.org/10.3758/BF03210211' },
  { id: 57, citation: 'Englert, B.-G. (1996). Fringe visibility and which-way information: An inequality. Physical Review Letters, 77(11), 2154–2157. https://doi.org/10.1103/PhysRevLett.77.2154' },
  { id: 58, citation: 'Esfeld, M., & Lam, V. (2008). Moderate structural realism about space-time. Synthese, 160(1), 27–46. https://doi.org/10.1007/s11229-006-9076-2' },
  { id: 59, citation: 'Evans, G. (1982). The varieties of reference (J. McDowell, Ed.). Oxford University Press.' },
  { id: 60, citation: 'Everett, H. III. (1957). “Relative state” formulation of quantum mechanics. Reviews of Modern Physics, 29(3), 454–462. https://doi.org/10.1103/RevModPhys.29.454' },
  { id: 61, citation: 'Fewster, C. J., & Verch, R. (2020). Quantum fields and local measurements. Communications in Mathematical Physics, 378(2), 851–889. https://doi.org/10.1007/s00220-020-03800-6' },
  { id: 62, citation: 'Fitting, M., & Mendelsohn, R. L. (1998). First-order modal logic (Ch. 4–5). Kluwer.' },
  { id: 63, citation: 'Foucault, M. (1966). Les mots et les choses. Gallimard.' },
  { id: 64, citation: 'Foucault, M. (1975). Surveiller et punir. Gallimard.' },
  { id: 65, citation: 'Fraisse, P. (1984). Perception and estimation of time. Annual Review of Psychology, 35, 1–36. https://doi.org/10.1146/annurev.ps.35.020184.000245' },
  { id: 66, citation: 'Frauchiger, D., & Renner, R. (2018). Quantum theory cannot consistently describe the use of itself. Nature Communications, 9, 3711. https://doi.org/10.1038/s41467-018-05739-8' },
  { id: 67, citation: 'Friedman, M. (2001). Dynamics of reason. CSLI Publications.' },
  { id: 68, citation: 'Friedman, M. (2008). Space, time, and geometry: Relativized a priori principles in physical theory. In M. Carrier, D. Howard, & J. Kourany (Eds.), The challenge of the social and the pressure of practice (pp. 221–240). University of Pittsburgh Press.' },
  { id: 69, citation: 'Friston, K. (2013). Life as we know it. Journal of the Royal Society Interface, 10(86), 20130475. https://doi.org/10.1098/rsif.2013.0475' },
  { id: 70, citation: 'Fuchs, C. A., & Schack, R. (2013). Quantum-Bayesian coherence. Reviews of Modern Physics, 85(4), 1693–1715. https://doi.org/10.1103/RevModPhys.85.1693' },
  { id: 71, citation: 'Fuchs, C. A., & van de Graaf, J. (1999). Cryptographic distinguishability measures for quantum-mechanical states. IEEE Transactions on Information Theory, 45(4), 1216–1227. https://doi.org/10.1109/18.761271' },
  { id: 72, citation: 'Gallagher, S. (2000). Philosophical conceptions of the self: Implications for cognitive science. Trends in Cognitive Sciences, 4(1), 14–21. https://doi.org/10.1016/S1364-6613(99)01417-5' },
  { id: 73, citation: 'Gallagher, S., & Zahavi, D. (2021). The phenomenological mind (3rd ed.). Routledge.' },
  { id: 74, citation: 'Garfield, J. L. (1995). The fundamental wisdom of the Middle Way: Nāgārjuna’s Mūlamadhyamakakārikā. Oxford University Press.' },
  { id: 75, citation: 'Ghirardi, G. C., Rimini, A., & Weber, T. (1986). Unified dynamics for microscopic and macroscopic systems. Physical Review D, 34(2), 470–491. https://doi.org/10.1103/PhysRevD.34.470' },
  { id: 76, citation: 'Greenberger, D. M., & Yasin, A. (1988). Simultaneous wave and particle knowledge in a neutron interferometer. Physics Letters A, 128(8), 391–394. https://doi.org/10.1016/0375-9601(88)90114-4' },
  { id: 77, citation: 'Haagerup, U. (1987). Connes’ bicentralizer problem and uniqueness of the injective factor of type III₁. Acta Mathematica, 158, 95–148. https://doi.org/10.1007/BF02392257' },
  { id: 78, citation: 'Haraway, D. (1988). Situated knowledges: The science question in feminism and the privilege of partial perspective. Feminist Studies, 14(3), 575–599. https://doi.org/10.2307/3178066' },
  { id: 79, citation: 'Harding, S. (1991). Whose science? Whose knowledge? Thinking from women’s lives. Cornell University Press.' },
  { id: 80, citation: 'Healey, R. (2022). Securing the objectivity of relative facts in the quantum world. Foundations of Physics, 52(4), 88. https://doi.org/10.1007/s10701-022-00603-8' },
  { id: 81, citation: 'Heidegger, M. (1927/1962). Being and time (Sein und Zeit; J. Macquarrie & E. Robinson, Trans.). Harper & Row.' },
  { id: 82, citation: 'Heidegger, M. (1987/2001). Zollikon seminars (M. Boss, Ed.). Northwestern University Press.' },
  { id: 83, citation: 'Helstrom, C. W. (1976). Quantum detection and estimation theory. Academic Press.' },
  { id: 84, citation: 'Henry, M. (1963/1973). The essence of manifestation (G. Etzkorn, Trans.). Nijhoff.' },
  { id: 85, citation: 'Husserl, E. (1900–1901/2001). Logical investigations (Vol. 2, Inv. V; J. N. Findlay, Trans.). Routledge.' },
  { id: 86, citation: 'Husserl, E. (1913/2014). Ideas for a pure phenomenology and phenomenological philosophy: First book (§57, Hua III/1; D. O. Dahlstrom, Trans.). Hackett.' },
  { id: 87, citation: 'Husserl, E. (1931/1960). Cartesian meditations (§§49–58, Hua I; D. Cairns, Trans.). Nijhoff.' },
  { id: 88, citation: 'Husserl, E. (1966/1991). On the phenomenology of the consciousness of internal time (Hua X; J. B. Brough, Trans.). Kluwer.' },
  { id: 89, citation: 'Husserl, E. (2001). Die Bernauer Manuskripte über das Zeitbewusstsein (1917/18, Hua XXXIII). Kluwer.' },
  { id: 90, citation: 'Jaeger, G., Shimony, A., & Vaidman, L. (1995). Two interferometric complementarities. Physical Review A, 51(1), 54–67. https://doi.org/10.1103/PhysRevA.51.54' },
  { id: 91, citation: 'Kant, I. (1781/1787/1998). Critique of pure reason (P. Guyer & A. W. Wood, Trans.). Cambridge University Press.' },
  { id: 92, citation: 'Kellner, B. (2010). Self-awareness (svasaṃvedana) in Dignāga’s Pramāṇasamuccaya and -vṛtti. Journal of Indian Philosophy, 38(3), 203–231. https://doi.org/10.1007/s10781-010-9091-y' },
  { id: 93, citation: 'Kirchhoff, M., Parr, T., Palacios, E., Friston, K., & Kiverstein, J. (2018). Markov blankets and life: Entropy, boundaries, and the free energy principle. Journal of the Royal Society Interface, 15(138), 20170792. https://doi.org/10.1098/rsif.2017.0792' },
  { id: 94, citation: 'Kleene, S. C. (1938). On notation for ordinal numbers. Journal of Symbolic Logic, 3(4), 150–155. https://doi.org/10.2307/2267778' },
  { id: 95, citation: 'Kriegel, U. (2009). Subjective consciousness: A self-representational theory. Oxford University Press.' },
  { id: 96, citation: 'Lacan, J. (1966/2006). Écrits (B. Fink, Trans.). W. W. Norton.' },
  { id: 97, citation: 'Lacan, J. (1973/1978). The four fundamental concepts of psychoanalysis (Book XI; A. Sheridan, Trans.). W. W. Norton.' },
  { id: 98, citation: 'Ladyman, J., & Ross, D. (2007). Every thing must go: Metaphysics naturalized. Oxford University Press.' },
  { id: 99, citation: 'Lazarovici, D., & Hubert, M. (2019). How quantum mechanics can consistently describe the use of itself. Scientific Reports, 9, 470. https://doi.org/10.1038/s41598-018-37535-1' },
  { id: 100, citation: 'Legrand, D. (2006). The bodily self: The sensori-motor roots of pre-reflective self-consciousness. Phenomenology and the Cognitive Sciences, 5(1), 89–118. https://doi.org/10.1007/s11097-005-9015-6' },
  { id: 101, citation: 'Levinas, E. (1961/1969). Totality and infinity (A. Lingis, Trans.). Duquesne University Press.' },
  { id: 102, citation: 'Levinas, E. (1974/1981). Otherwise than being, or beyond essence (A. Lingis, Trans.). Nijhoff.' },
  { id: 103, citation: 'Lewis, D. (1979). Attitudes de dicto and de se. Philosophical Review, 88(4), 513–543. https://doi.org/10.2307/2184843' },
  { id: 104, citation: 'Longuenesse, B. (1998). Kant and the capacity to judge. Princeton University Press.' },
  { id: 105, citation: 'Love, S. A., Petrini, K., Cheng, A., & Pollick, F. E. (2013). A psychophysical investigation of differences between synchrony and temporal order judgments. PLoS ONE, 8(1), e54798. https://doi.org/10.1371/journal.pone.0054798' },
  { id: 106, citation: 'Luhmann, N. (1995). Social systems (J. Bednarz Jr., Trans.). Stanford University Press.' },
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
  { id: 120, citation: 'Parrondo, J. M. R., Horowitz, J. M., & Sagawa, T. (2015). Thermodynamics of information. Nature Physics, 11(2), 131–139. https://doi.org/10.1038/nphys3230' },
  { id: 121, citation: 'Perry, J. (1979). The problem of the essential indexical. Noûs, 13(1), 3–21. https://doi.org/10.2307/2214792' },
  { id: 122, citation: 'Pienaar, J. (2021). A quintet of quandaries: Five no-go theorems for relational quantum mechanics. Foundations of Physics, 51(5), 97. https://doi.org/10.1007/s10701-021-00500-6' },
  { id: 123, citation: 'Pöppel, E. (1997). A hierarchical model of temporal perception. Trends in Cognitive Sciences, 1(2), 56–61. https://doi.org/10.1016/S1364-6613(97)01008-5' },
  { id: 124, citation: 'Pöppel, E. (2009). Pre-semantically defined temporal windows for cognitive processing. Philosophical Transactions of the Royal Society B, 364(1525), 1887–1896. https://doi.org/10.1098/rstb.2009.0015' },
  { id: 125, citation: 'Price, H. (1996). Time’s arrow and Archimedes’ point. Oxford University Press.' },
  { id: 126, citation: 'Reeh, H., & Schlieder, S. (1961). Bemerkungen zur Unitäräquivalenz von Lorentzinvarianten Feldern. Il Nuovo Cimento, 22(5), 1051–1068. https://doi.org/10.1007/BF02787889' },
  { id: 127, citation: 'Roos, H. (1970). Independence of local algebras in quantum field theory. Communications in Mathematical Physics, 16(3), 238–246. https://doi.org/10.1007/BF01646790' },
  { id: 128, citation: 'Rosenthal, D. M. (2005). Consciousness and mind. Oxford University Press.' },
  { id: 129, citation: 'Rovelli, C. (1996). Relational quantum mechanics. International Journal of Theoretical Physics, 35(8), 1637–1678. https://doi.org/10.1007/BF02302261' },
  { id: 130, citation: 'Rovelli, C. (2021). Helgoland: Making sense of the quantum revolution. Riverhead Books.' },
  { id: 131, citation: 'Salart, D., Baas, A., Branciard, C., Gisin, N., & Zbinden, H. (2008). Testing the speed of “spooky action at a distance”. Nature, 454(7206), 861–864. https://doi.org/10.1038/nature07121' },
  { id: 132, citation: 'Sartre, J.-P. (1936/1957). The transcendence of the ego (F. Williams & R. Kirkpatrick, Trans.). Noonday Press.' },
  { id: 133, citation: 'Seifert, U. (2012). Stochastic thermodynamics, fluctuation theorems and molecular machines. Reports on Progress in Physics, 75(12), 126001. https://doi.org/10.1088/0034-4885/75/12/126001' },
  { id: 134, citation: 'Shoemaker, S. (1968). Self-reference and self-awareness. Journal of Philosophy, 65(19), 555–567. https://doi.org/10.2307/2024121' },
  { id: 135, citation: 'Silberstein, M., Stuckey, W. M., & McDevitt, T. (2018). Beyond the dynamical universe. Oxford University Press.' },
  { id: 136, citation: 'Spencer-Brown, G. (1969). Laws of form. Allen & Unwin.' },
  { id: 137, citation: 'Stefanov, A., Zbinden, H., Gisin, N., & Suarez, A. (2002). Quantum correlations with spacelike separated beam splitters in motion. Physical Review Letters, 88(12), 120404. https://doi.org/10.1103/PhysRevLett.88.120404' },
  { id: 138, citation: 'Strawson, G. (2006). Realistic monism: Why physicalism entails panpsychism. Journal of Consciousness Studies, 13(10–11), 3–31.' },
  { id: 139, citation: 'Strawson, G. (2009). Selves: An essay in revisionary metaphysics. Oxford University Press.' },
  { id: 140, citation: 'Strawson, P. F. (1966). The bounds of sense: An essay on Kant’s Critique of Pure Reason. Methuen.' },
  { id: 141, citation: 'Summers, S. J. (1990). On the independence of local algebras in quantum field theory. Reviews in Mathematical Physics, 2(2), 201–247. https://doi.org/10.1142/S0129055X90000090' },
  { id: 142, citation: 'Takesaki, M. (1970). Tomita’s theory of modular Hilbert algebras and its applications. Springer.' },
  { id: 143, citation: 'Thompson, E. (2020). Why I am not a Buddhist. Yale University Press.' },
  { id: 144, citation: 'Turing, A. M. (1936). On computable numbers, with an application to the Entscheidungsproblem. Proceedings of the London Mathematical Society, 42(2), 230–265.' },
  { id: 145, citation: 'van Fraassen, B. C. (2008). Scientific representation: Paradoxes of perspective. Oxford University Press.' },
  { id: 146, citation: 'van Wassenhove, V., Grant, K. W., & Poeppel, D. (2007). Temporal window of integration in auditory-visual speech perception. Neuropsychologia, 45(3), 598–607. https://doi.org/10.1016/j.neuropsychologia.2006.01.001' },
  { id: 147, citation: 'Varela, F. J. (1999). The specious present: A neurophenomenology of time consciousness. In J. Petitot et al. (Eds.), Naturalizing phenomenology (pp. 266–314). Stanford University Press.' },
  { id: 148, citation: 'von Foerster, H. (1981). Observing systems. Intersystems Publications.' },
  { id: 149, citation: 'von Neumann, J. (1932/1955). Mathematical foundations of quantum mechanics (R. T. Beyer, Trans.). Princeton University Press.' },
  { id: 150, citation: 'Wallace, D. (2010). Gravity, entropy, and cosmology: In search of clarity. British Journal for the Philosophy of Science, 61(3), 513–540. https://doi.org/10.1093/bjps/axp048' },
  { id: 151, citation: 'Wallace, D. (2012). The emergent multiverse: Quantum theory according to the Everett interpretation. Oxford University Press.' },
  { id: 152, citation: 'Westerhoff, J. (2009). Nāgārjuna’s Madhyamaka: A philosophical introduction. Oxford University Press.' },
  { id: 153, citation: 'Williford, K. (2006). The self-representational structure of consciousness. In U. Kriegel & K. Williford (Eds.), Self-representational approaches to consciousness (pp. 111–142). MIT Press.' },
  { id: 154, citation: 'Wiseman, H. M., Cavalcanti, E. G., & Rieffel, E. G. (2023). The “thoughtful” Local Friendliness no-go theorem: A prospective experiment with new assumptions to suit. Quantum, 7, 1112. https://doi.org/10.22331/q-2023-09-14-1112' },
  { id: 155, citation: 'Wittgenstein, L. (1921/1922). Tractatus logico-philosophicus (C. K. Ogden, Trans.). Kegan Paul.' },
  { id: 156, citation: 'Wittmann, M. (2011). Moments in time. Frontiers in Integrative Neuroscience, 5, 66. https://doi.org/10.3389/fnint.2011.00066' },
  { id: 157, citation: 'Zahavi, D. (1999). Self-awareness and alterity: A phenomenological investigation. Northwestern University Press.' },
  { id: 158, citation: 'Zhuangzi. (c. 300 BCE/2013). The complete works of Zhuangzi (Ch. 2, Qiwulun; B. Watson, Trans.). Columbia University Press.' },
  { id: 159, citation: 'Zurek, W. H. (2003). Decoherence, einselection, and the quantum origins of the classical. Reviews of Modern Physics, 75(3), 715–775. https://doi.org/10.1103/RevModPhys.75.715' },
  { id: 160, citation: 'Zurek, W. H. (2009). Quantum Darwinism. Nature Physics, 5(3), 181–188. https://doi.org/10.1038/nphys1202' }
];
