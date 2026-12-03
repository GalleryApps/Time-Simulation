/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Standalone Synthese Submission:
 * "Where (and Structurally Who) Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Absence"
 *
 * Self-contained philosophical, logical, quantum-foundational, and empirical-criteria treatise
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
  paperNumber: 'Original Research Article · Synthese Submission',
  journalTarget: 'Synthese (Springer Nature) · An International Journal for Epistemology, Methodology and Philosophy of Science',
  title: 'Where (and Structurally Who) Is the Observer? Situatedness, Self-Models, and Non-Simultaneous Absence',
  runningTitle: 'Where (and Structurally Who) Is the Observer?',
  laymanDeck: 'Non-Simultaneous Operational Exclusion, Situatedness, and Self-Models Across Disciplines',
  elevatorPitch:
    'No physical or epistemic observer can faithfully represent its own total currently active registering state simultaneously inside that active transition.',
  subtitle: 'A Standalone Study in Epistemology, Phenomenology, Modal Semantics, and Philosophy of Physics',
  volumeLine: 'Original Research Article · Six Chapters (§§1–14) · Self-Contained Formal Appendix A & Methodological Ledger B',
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
  articleCategory: 'Original Research Article (Standalone Manuscript)',
  runningTitle: SYNTHESE_META.runningTitle,
  estimatedWordCount: '~7,200 words main prose (~11,400 words incl. Tables 1–15 & Appendices A–B)',
  architecturalScope: 'Self-contained Synthese study integrating philosophical analysis, comparative phenomenology & Asian/standpoint epistemology, actualist S4H-TI semantics, AQFT split collars, structural realism, and conceptual empirical criteria (C1–C4)',
  formalVerification: 'Deterministic finite-witness TypeScript checks (partial-order S4 frames, BF/CBF actualist blocking, Helstrom–Englert bounds, Allen intervals); zero generative AI artwork'
};

export const SYNTHESE_DECLARATIONS: SyntheseDeclarations = {
  verificationAndReproducibility:
    'All formal definitions, countermodels (M_~A1..M_~A4), BF/CBF actualist blocking models, Helstrom–Englert complementarity bounds, and Allen-interval calculations in this manuscript were audited via deterministic finite-witness TypeScript sanity checks (node:test), rather than mechanized interactive theorem proving (such as Lean or Coq); first-order S4H-TI completeness remains explicitly open (Appendix A). All figures are deterministic programmatic vector schematics; zero generative AI images are included in any manuscript figure (complying with Springer Nature editorial policy). Anonymized source code and manuscript verification artifacts are held for double-blind review at [Code archive withheld for double-blind review].',
  funding: 'Not applicable.',
  competingInterests:
    'All authors declare that they have no competing financial or non-financial interests directly or indirectly related to the work submitted for publication. Institutional affiliations (Université d’Orléans and Yale University) carried no commercial or grant sponsorship for this study.',
  ethicsApproval:
    'Not applicable. This is a purely theoretical and conceptual philosophical study; zero human participants, animal subjects, or clinical interventions were involved, and no empirical data were collected.',
  dataAndCodeAvailability:
    'Zero empirical datasets were collected or re-analyzed in this study. All formal derivations, S4H-TI model clauses, the ten-line Conditional Regress Fitch proof, and the four separating countermodels (M_~A1..M_~A4) are contained completely within Sections 10–13 and Appendix A of this manuscript.',
  authorContributions:
    'All authors contributed to conceptualization, philosophical and technical critique, manuscript revision, and final approval under CRediT roles detailed on the separate Title Page.',
  acknowledgements:
    'The authors thank colleagues in philosophy of mind, phenomenology, and foundations of physics for searching critical feedback on circularity, self-models, quantum reference frames, and comparative epistemology.'
};

export const SYNTHESE_ABSTRACT: string[] = [
  'Across analytic philosophy of mind, phenomenology, quantum foundations, and biological systems theory, inquiry into observation confronts a recurring boundary: an epistemic observer cannot simultaneously encode its own currently executing transition state exhaustively inside the active outcome register it produces. We formulate this structural constraint as Non-Simultaneous Operational Exclusion (NSOE) and test one falsifiable central thesis: any bounded, physically realized epistemic observer capable of distinguishing external world-states and retaining retrievable records across occasions must occupy a finite situated horizon (A1), establish covariant calibration across overlapping observers (A2) when public observation obtains, separate an internal discrete register across a screening collar (A3), and integrate irreversible thermodynamic updates across a nonzero present duration (A4)—where A4 physically presupposes A3 (retracting four-axiom logical minimality). Distinguishing epistemological, ontological, and phenomenological senses of absence while separating situatedness from non-simultaneity, we defend NSOE against causal-exclusion, four-dimensionalist, illusionist, and introspective objections; engage analytic competitors (Shoemaker, Zahavi, Metzinger, Galen Strawson, Rosenthal, Kriegel, Parfit, Dennett, Frankish, Schwitzgebel, Putnam), Continental phenomenology (Kant, Husserl, Sartre, Merleau-Ponty, Heidegger, Levinas, Henry, Marion), non-Western and standpoint traditions (Dignāga, Candrakīrti, Advaita Vedānta, Zhuangzi, Haraway, Harding, Fricker, Longino), and Friedman’s relativized a priori; provide a self-contained actualist S4H-TI modal–interval apparatus, algebraic QFT nuclearity framing, and non-reductive category mapping; and state conceptual empirical criteria (C1–C4) anchored to published physics and psychophysics without claiming new data collection.'
];

export const SYNTHESE_PLAIN_SUMMARY: string[] = [
  '### Standalone Synthese Architecture: Thesis, Formal Apparatus, and Criteria\nThis self-contained manuscript defends a single philosophical and structural thesis across six chapters (**§§1–14**) and two technical appendices (**Appendices A–B**). **Chapter 1 (§§1–3)** states the central thesis, defines minimal physical observers pre-axiomatically (**Definition 1**) without circular peer-parity assumptions, formalizes **Non-Simultaneous Operational Exclusion (NSOE, Definition 2)**, addresses mirrors, robots, quines, temporal parts, causal exclusion, illusionism, and the Hard Problem, engages analytic philosophy of mind and epistemological skepticism, and interprets Axioms **A1–A4** as **Friedman Tier-(ii)** relativized constitutive principles against Quinean holism. **Chapters 2 and 3 (§§4–9)** engage Continental phenomenology (Kant, Husserl, Sartre, Merleau-Ponty, Heidegger under exclusion **E1**, and counter-positions **Henry, Levinas, Marion** under **E2–E3**), non-Western philosophy (Abhidharma, **Dignāga/Candrakīrti**, Advaita *sākṣin*, Zhuangzi), and feminist/social standpoint epistemology (**Haraway, Harding, Fricker, Longino**), accompanied by candid non-statistical matrix discipline (**Table 4**). **Chapters 4–6 (§§10–14)** integrate the self-contained `S4H-TI` actualist modal–interval semantics, a ten-line Fitch Conditional Regress derivation (**Appendix A**), algebraic QFT split collars (**Doplicher–Longo** vs. **Fewster–Verch**), Helstrom–Englert duality (`D² + V² ≤ 1`), conceptual empirical falsification criteria (**C1–C4**, **§11**, anchored to published experiments with zero new data collected), autopoiesis and structural realism (**§12**), the explicit retraction of four-axiom logical minimality in favor of **`A4 ⇒_phys A3`** (**§13, Table 10**), and decisive replies reconciling *where* and *structurally who* the observer is (**§14**).'
];

export const SYNTHESE_AXIOM_TABLE: SyntheseAxiomRow[] = [
  {
    code: 'A1',
    name: 'Perspectival Immanence',
    canonicalFormula: '□∀o (E(o) ∧ Obs_ep(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalView(o)])',
    logicalStatus: 'Independent of {A2, A3, A4} in toy non-contextual frames (M_~A1); derived conditionally via finite-capacity regress (Appendix A).',
    constitutiveStatus: 'Friedman Tier-(ii) horizon principle bounding what counts as an addressable observational domain.',
    empiricalStatus: 'Criterion C1 (§11) evaluates Local Friendliness & contextuality bounds; Bohmian non-local models remain outside scope (E1 exclusion).',
    reductioOnDenial: 'Finite-epoch framing regress under explicit Synthesis Presupposition (P4)',
    falsificationTrigger: 'Experimental persistence of non-contextual global valuations across closed-loophole Local Friendliness circuits',
    operationalFalsifierSpec: 'Criterion C1 (§11): Joint Eberhard–Werner efficiency–visibility boundary (η > 2/3 CH; η²V > 1/√2 CHSH) & Peres–Mermin witness.'
  },
  {
    code: 'A2',
    name: 'Egalitarian Frame Parity',
    canonicalFormula: '∀o,o′ (Overlap(o, o′) → [Compat(o, o′) ∧ Equiv_inv(o, o′)])',
    logicalStatus: 'Independent axiom (dropped from Def. 1 so parity is substantive, not analytic); fails in solitary M_~A2.',
    constitutiveStatus: 'Friedman Tier-(ii) intersubjective coordination rule enabling public as opposed to private observation.',
    empiricalStatus: 'Bounded Total-Variation divergence ΔP_TV across overlapping observational stations.',
    reductioOnDenial: 'Collapse of public event individuation across calibrated peer frames',
    falsificationTrigger: 'Reproducible bias-corrected ΔP_TV exceeding calibration bounds favoring a privileged cosmic observer frame',
    operationalFalsifierSpec: 'Criterion C2 (§11): Covariant statistical concordance anchored to moving-detector Bell baselines (Stefanov et al. 2002; Salart et al. 2008).'
  },
  {
    code: 'A3',
    name: 'Operational Demarcation Cut',
    canonicalFormula: '∀o,x (Discern(o, x) → ∃B_o [Sep(B_o, Inside_o, Ext_o) ∧ Bounded(Inside_o) ∧ ¬(o =_id Obj(Inside_o))])',
    logicalStatus: 'Physically presupposed by A4 in dissipative/AQFT register models (A4 ⇒_phys A3); not independent of A4.',
    constitutiveStatus: 'Separates internal persistent memory registers Σ_o from exterior fields across finite screening collar B_o.',
    empiricalStatus: 'Exponential mutual-information attenuation across macroscopic shielding collars isolating stable pointer registers.',
    reductioOnDenial: 'Loss of stable discrete memory registers in continuous vacuum algebras',
    falsificationTrigger: 'Persistent unscreened register readout where exterior correlation fails to attenuate across macroscopic collar widths',
    operationalFalsifierSpec: 'Criterion C3 (§11): Hardware screening & environmental einselection separation (Zurek 2003; Brandão et al. 2015; Doplicher & Longo 1984).'
  },
  {
    code: 'A4',
    name: 'Asymmetric Self-Update & Thick Present',
    canonicalFormula: '∀o (TemporalObs(o) → ∃Σ_tot,I_now [Σ_tot > 0 ∧ Dur(I_now) > 0 ∧ Overlaps(Ret_o, I_now) ∧ Meets(I_now, Prot_o)])',
    logicalStatus: 'Independent of {A1, A2, A3} (witnessed by adynamical RBW model M_~A4); physically presupposes A3.',
    constitutiveStatus: 'Friedman Tier-(ii) temporal–thermodynamic condition separating active observation from zero-width mathematical slices.',
    empiricalStatus: 'Published temporal binding window (TBW ~100–300 ms) vs. temporal order judgment (TOJ ~20–50 ms), decoupled from cosmic clock dispersion.',
    reductioOnDenial: 'Zero-width slice [t, t] admitting zero orthogonal state transition under quantum speed limits',
    falsificationTrigger: 'Coherent change discrimination at Δt → 0 or falsification of neuro-cognitive integration windows independent of spacetime dispersion',
    operationalFalsifierSpec: 'Criterion C4 (§11): Psychophysical TBW/TOJ dissociation (Efron 1970; Pöppel 1997; Love et al. 2013) contrasted with optical/PTA timing nulls.'
  }
];

export const SYNTHESE_SORT_SIGNATURE: SyntheseSortRow[] = [
  { sortSymbol: 'Obs_ep / Obs_phys / Obs_bio', sortName: 'Disambiguated Observer Senses', domainAndQuantification: 'Epistemic subject (Obs_ep), measuring device (Obs_phys), autopoietic organism (Obs_bio)', axiomaticRole: 'Prevents equivocation between conscious mineness and thermostat transduction' },
  { sortSymbol: 'w ∈ W, R ⊆ W×W', sortName: 'World Contexts & Partial Order', domainAndQuantification: 'Non-empty contexts W with extra-logical reflexive, antisymmetric, transitive R', axiomaticRole: 'Supports varying-domain S4H-TI states (formalized in §10 & Appendix A)' },
  { sortSymbol: 'o ∈ D(w) ⊆ U', sortName: 'Actualist Observer Domain', domainAndQuantification: 'Non-monotonic world domain D(w); E(o) iff o ∈ D(w)', axiomaticRole: 'Blocks BF/CBF under strict actualist falsity' },
  { sortSymbol: 'H_o ⊊ W×Int(T)', sortName: 'Situated Finite Horizon', domainAndQuantification: 'Addressable subset within world–interval space accessible to o', axiomaticRole: 'Formalizes perspectival finitude (A1)' },
  { sortSymbol: 'Cut(w,o) = (Inside_o, B_o, Ext_o)', sortName: 'Tripartite Screening Partition', domainAndQuantification: 'Spatial collar B_o isolating internal register Σ_o from exterior Ext_o', axiomaticRole: 'Grounds NSOE exclusion and A3 split boundary' },
  { sortSymbol: 'Σ_tot > 0, τ_⊥', sortName: 'Entropy Production & Speed Limit', domainAndQuantification: 'Dimensionless trajectory entropy Σ_tot (k_B=1) and Mandelstam–Tamm τ_⊥ > 0', axiomaticRole: 'Grounds physical A4 necessity beyond analytic interval width' },
  { sortSymbol: 'I_now, Ret_o, Prot_o', sortName: 'Allen Living-Present Intervals', domainAndQuantification: 'Closed intervals [t⁻, t⁺] obeying Overlaps(Ret_o, I_now) and Meets(I_now, Prot_o)', axiomaticRole: 'Formalizes thick temporal integration (A4)' }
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
  { symbol: 'Σ_tot, I_now', role: 'Dimensionless trajectory entropy production (k_B=1) and nonzero present interval Dur(I_now) > 0', firstDefined: 'Ch. 4 (§10)' },
  { symbol: 'Σ_Obs', role: 'Structural invariant target category for Phen, Quant, and Sys (Mac Lane 1998; Awodey 2010)', firstDefined: 'Ch. 5 (§12)' }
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
    crucible: 'Criterion C1 · Local Friendliness & Contextuality',
    targetAxiom: 'A1 (Immanence)',
    isolatedAuxiliaries: 'Joint efficiency–visibility boundary (η > 2/3 CH; η²V > 1/√2 CHSH) & SPDC channel noise',
    decouplingGuard: 'Detector tomography (Eberhard 1993) isolates non-contextual ¬A1 models; Bohmian models remain unaffected',
    interdependenceNote: 'Evaluates contextual observation constraints (§11); makes no claim about qualia.'
  },
  {
    crucible: 'Criterion C2 · Long-Baseline Frame Parity',
    targetAxiom: 'A2 (Frame Parity)',
    isolatedAuxiliaries: 'Finite-sample multinomial dispersion, optical fiber drift, relativistic frame synchronization',
    decouplingGuard: 'Moving-detector Bell protocols (Stefanov et al. 2002; Salart et al. 2008) test covariant outcome invariance',
    interdependenceNote: 'Tests covariant public calibration independently of biological cognition (§11).'
  },
  {
    crucible: 'Criterion C3 · Screening Collar & Register Decoupling',
    targetAxiom: 'A3 (Cut) + A4 ⇒_phys A3',
    isolatedAuxiliaries: 'Collar width d_B vs. screening length λ_scr, thermal bath spectral density, pointer decoherence rate',
    decouplingGuard: 'Distinguishes physical hardware isolation (Zurek 2003; Brandão et al. 2015) from continuum vacuum fields',
    interdependenceNote: 'Operationalizes localized memory separation across macroscopic screening lengths (§10–11).'
  },
  {
    crucible: 'Criterion C4 · Cognitive Binding Windows vs. Cosmic Nulls',
    targetAxiom: 'A4 (Thick Present)',
    isolatedAuxiliaries: 'Multisensory TBW (~100–300 ms) vs. TOJ (~20–50 ms) psychophysics; 10⁻¹⁸ s optical & ~10 ns PTA bounds',
    decouplingGuard: 'Seven-order separation between cortical ~100 ms integration (Pöppel 1997; Love et al. 2013) and relativistic clock nulls',
    interdependenceNote: 'Locates human subjective binding in recurrent neural computation rather than spacetime graininess (§11).'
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
    crucible: 'Criterion C1 · Contextuality & Local Friendliness',
    standardQmAndRqm: 'Predicts Peres–Mermin contextuality and LF violation (drops global AOE in nested setups).',
    bohmianMechanics: 'Reproduces identical statistics via non-local guiding equation (rejects Locality).',
    everettianBranching: 'Reproduces predictions identically via branching decoherence.',
    discriminatingSignal: 'Refutes local non-contextual hidden variables; CANNOT discriminate Bohm or Everett from QM.'
  },
  {
    crucible: 'Criterion C2 · Covariant Parity Divergence ΔP_TV',
    standardQmAndRqm: 'Predicts covariant agreement ΔP_TV ≤ 0.02 across calibrated Overlap(o₁, o₂) stations.',
    bohmianMechanics: 'Predicts ΔP_TV ≤ 0.02 in quantum equilibrium; hypothetical non-equilibrium could deviate.',
    everettianBranching: 'Predicts ΔP_TV ≤ 0.02 within shared decohered branches.',
    discriminatingSignal: 'Tests A2 parity broadly; reproducible ΔP_TV ≥ 0.05 signals preferred-frame breakdown.'
  },
  {
    crucible: 'Criterion C3 · Collar Mutual-Information Screening',
    standardQmAndRqm: 'Predicts exponential attenuation over screening length λ_scr, isolating persistent pointers.',
    bohmianMechanics: 'Predicts effective subsystem factorization under weak probe coupling.',
    everettianBranching: 'Predicts einselection suppression across pointer registers.',
    discriminatingSignal: 'Probes physical screening scale isolating effective local registers.'
  },
  {
    crucible: 'Criterion C4 · Neural TBW/TOJ vs. Optical/PTA Nulls',
    standardQmAndRqm: 'Predicts ~100–300 ms cortical TBW modulation alongside null cosmic dispersion.',
    bohmianMechanics: 'Reproduces both neural dynamics and cosmic timing nulls identically.',
    everettianBranching: 'Reproduces both local branch IGUS windowing and continuous unitary evolution.',
    discriminatingSignal: 'Establishes cortical origin of ~100–300 ms TBW over 10⁷ finer PTA baseline.'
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
  { section: '§10', framework: 'Wigner / Frauchiger–Renner / LF', tradition: 'Orthodox Quantum', a1: '✓', a2: '✓', a3: '✓', a4: 'partial', statusNote: 'Motivate relinquishing global AOE in favor of frame-indexed facts (§10)' },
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
    leadSummary: 'States one falsifiable central thesis, disambiguates observer senses, formalizes pre-axiomatic Def. 1 without A2 circularity, narrows Def. 2 (NSOE) with replies to quines, robots, mirrors, Kim causal exclusion, and Sider stage theory, states What This Study Does Not Claim, engages analytic philosophy of mind (incl. Parfit, Frankish, Schwitzgebel), and defends Friedman’s Tier-(ii) framework against Quine and Putnam.',
    chapterIntro: [
      'Philosophy of mind, phenomenology, quantum foundations, and systems biology repeatedly encounter a structural limit whenever an observing system attempts to represent the totality of its own observational act (**Figure 1**). Before introducing technical notation, we state our **central falsifiable thesis** in one sentence: **No physical or epistemic system that acquires, discriminates, and persistently stores external information can simultaneously represent its own complete currently executing registering transition inside the output register it produces; moreover, any system supporting public, calibrated, cross-occasion observation must satisfy a situated horizon (A1), intersubjective parity when overlapping peers (A2), a discrete screening cut (A3), and an entropy-exporting nonzero integration window (A4), where A4 physically presupposes A3.**',
      'At the outset we must reconcile our title’s twofold question—*where* and *structurally who* is the observer? Our framework answers the *where* question topologically and horizonally (`H_o`, `B_o`), and it answers the *who* question **structurally and indexically only**—by identifying the non-objectifiable deictic locus of an asymmetric transition gradient (`A4`). It does **not** deduce the qualitative intrinsic character of *who* is conscious from structural axioms alone. **Wittgenstein (1921/1922**, *Tractatus* §5.632–5.641) captured the geometric intuition cleanly: the subject does not belong inside the world as an observed item, any more than the eye sits inside its own visual field, but stands as a limit of that field.',
      'To make the philosophical argument self-contained across disciplines, the remainder of this study unfolds in six integrated chapters: **Chapter 1 (§§1–3)** states Definitions 1–2, answers mereological, causal-exclusion, four-dimensionalist, illusionist, and introspective objections, engages analytic self-model competitors, and defends Axioms A1–A4 as revisable Friedman Tier-(ii) principles against Quinean confirmational holism and Cartesian skepticism; **Chapter 2 (§§4–6)** traces Kantian, Husserlian, Sartrean, Merleau-Pontian, Heideggerian (`E1`), and counter-systematic (`E2`, `E3`) phenomenology alongside qualified post-structuralist analogies; **Chapter 3 (§§7–9)** engages Abhidharma, Yogācāra, Prāsaṅgika Madhyamaka, Advaita, Daoist, and feminist/social standpoint epistemologies, explains the non-statistical methodology of Table 4, and honors the Hard Problem boundary; **Chapter 4 (§§10–11)** develops the self-contained actualist `S4H-TI` modal–interval semantics, algebraic QFT split-collar physics, Helstrom–Englert duality, multi-agent quantum paradoxes, and conceptual empirical criteria (`C1–C4`) anchored to published baselines; **Chapter 5 (§§12–13)** evaluates autopoiesis, Markov blankets, Ontic Structural Realism, and the retraction of four-axiom minimality under **`A4 ⇒_phys A3`** (`Table 10`); and **Chapter 6 (§14)** answers decisive objections and reconciles *where* with *structurally who*, backed by full formal clauses and a ten-line Fitch proof in **Appendix A**.'
    ],
    subsections: [
      {
        number: '1',
        title: 'Disambiguating "Observer", Formal Definition 1, and Non-Simultaneous Operational Exclusion (Def. 2)',
        epistemicFocus: 'Obs_ep / Obs_phys / Obs_bio; formal D_TV Def. 1 (dropping coordination iii); Kim (1998) causal-exclusion & panpsychism demarcation; Sider (2001) temporal stages; quines, NSOE vs. epistemological/ontological/phenomenological absence',
        paragraphs: [
          '### 1.1 Three Senses of Observer, Pre-Axiomatic Definition 1, and Naturalistic Physicalism\nCross-disciplinary discussions routinely equivocate across three distinct notions: **(1) `Obs_ep`** (an epistemic subject forming justified, reportable indexical beliefs), **(2) `Obs_phys`** (a physical measuring device recording stable macroscopic outcomes across distinct environmental states), and **(3) `Obs_bio`** (an autopoietic organism maintaining metabolic self-production across a membrane). Unless separated explicitly, attributing phenomenology to Geiger counters or quantum superposition to conscious egos breeds confusion. Our base concept **Definition 1 (`Obs_phys/bio`)** targets minimal physical/functional registration **independently of Axioms A1–A4**; **`Obs_ep`** adds intersubjective communicative calibration (**A2**) and phenomenological temporal integration (**A4**).',
          'Specifically, we **drop** cross-agent coordination from our pre-axiomatic definition so that **A2 (Frame Parity)** remains a substantive requirement for *public* observation rather than an analytic tautology. **Formal Definition 1:** A localized subsystem `o` embedded in environment `E` is a *minimal physical observer* iff there exist at least two distinguishable environmental state distributions `e₁, e₂ ∈ States(E)` and two sequential times `t₁ < t₂` (`t₂ − t₁ ≥ τ_pers > 0`) such that: **(i) Coupling Distinguishability:** the induced internal pointer distributions `ρ_o(e₁, t₁)` and `ρ_o(e₂, t₁)` satisfy total-variation separation `D_TV(ρ_o(e₁, t₁), ρ_o(e₂, t₁)) ≥ δ > 0`; and **(ii) Persistent Retrieval:** under calibrated readout map `M`, stored state `ρ_o(e_k, t₂)` remains statistically discriminable above noise (`D_TV(M(ρ_o(e_k, t₂)), ρ_baseline) ≥ δ/2`) for downstream retrieval. By this criterion, **a mechanical bimetallic thermostat does not satisfy Definition 1** if it retains no retrievable history across `t₁ < t₂` once ambient temperature returns (`τ_pers → 0`); by contrast, **a latching digital thermostat or a networked geophysical sensor array with write-to-flash logs satisfies Definition 1 (`Obs_phys`)**. Crucially, **Definition 1 (`D_TV ≥ δ` with `τ_pers > 0`) demarcates minimal recording from panpsychist micro-qualia**: inert rocks or unscreened elementary couplings neither possess retrievable pointer states nor satisfy **A3–A4**, blocking promiscuous panpsychism at the threshold. Moreover, consistent with **Jaegwon Kim’s (1998)** *causal-exclusion* critique of non-reductive mental causation, our `Obs_phys` and `Obs_ep` characterizations posit **zero** anti-physical "downward" causal forces hovering above microphysics: coarse-grained macro-registers `Σ_o` supervene cleanly on underlying physical micro-dynamics while capturing structural constraints invisible without macro-partitioning.',
          '### 1.2 Mereology, Quines, Four-Dimensionalism, and NSOE (Definition 2)\nWe next clarify what "constitutive absence" excludes. Earlier formulations left ambiguous whether `o` meant only `Inside_o`, the collar `B_o`, or the whole active process, and risked sounding like a mysterious metaphysical void. We therefore replace "constitutive absence" wherever operational timing is at stake with **Non-Simultaneous Operational Exclusion (NSOE, Definition 2)**: let `o` denote the composite concrete execution `(Inside_o, B_o, Trans_o(t₁ → t₂))`—specifically including the active physical state-transition mechanism `Trans_o` updating the register across `[t₁, t₂]`. During the interval `I_now = [t₁, t₂]` in which `o` writes outcome array `Obj(Inside_o(t₂))` into discrete register `Σ_o`, `Obj(Inside_o(t₂))` **can represent** coarse-grained structural correlates `rep(Inside_o(t₁))` or stored blueprints of `B_o` up to hardware resolution—**what NSOE excludes is exhaustive simultaneous encoding (`x =_{sim} o`) of the ongoing transition `Trans_o(t₁ → t₂)` itself alongside its external input within the single bounded register state produced by that very transition** (**Breuer 1995**).',
          'Four standard challenges clarify how NSOE operates without mysticism. **(a) Quines and Kleene’s Recursion Theorem:** A self-printing computer program or universal Turing machine (**Kleene 1938; Turing 1936**) stores a complete static copy of its own source code on tape. Yet that stored string is `rep(o)`, not the executing transition step (`CPU + tape head + current instruction pointer + environmental input`) mid-cycle; printing its static code consumes memory capacity that simultaneously precludes reporting an independent external variable without expanding state space—or executing a subsequent read cycle. **(b) Temporal Parts and Stage Theory:** Critics invoking four-dimensional perdurantism or **Theodore Sider’s (2001)** *stage theory* note that *earlier* temporal parts `o(t₀)` can straightforwardly be represented by later stages `o(t₂)`, tempting one to dismiss NSOE as trivial numerical difference (`t₁ ≠ t₂`). Why is NSOE philosophically non-trivial even on stage theory? First, **Breuer’s (1995) diagonalization holds *within* a single active stage `I_now`**, showing that no proper subsystem can map one-to-one onto joint self-plus-environment states simultaneously regardless of whether cross-time identity is endurance or perdurance; second, **empirically** human experience spans a ~100–300 ms integration window `I_now` containing Husserlian retention (`t₀ < t₁`), meaning the brain treats *immediately retained past micro-stages* as simultaneous datum while still excluding the live cortical binding loop (`Trans_o(I_now)`) from explicit object-hood; and third, this structural blind spot recurs identically across phenomenology (**Sartre 1936/1957**), quantum measurement cuts (**von Neumann 1932/1955**), and second-order cybernetics (**Luhmann 1995**). **(c) Logical vs. Physical Diagonalization:** Unlike Gödelian or Tarskian semantic self-reference, which concerns formal provability or truth predicates inside an expressive arithmetic language, NSOE diagonalizes over *bounded physical maps* `f : States(E × o) → States(Σ_o)`: whenever `|States(Σ_o)| < |States(E × o)|`, two distinct joint world-and-observer transitions necessarily map to the same output register value.',
          'To block equivocation further, we separate three senses of absence (**Table 1** / **Definitions 1–2**): **(1) Epistemic/Operational Absence (NSOE):** the impossibility of simultaneous exhaustive self-decoding within `Σ_o`; **(2) Ontological Absence:** whether the subject is a non-physical substance (we remain naturalistic under **Kim 1998**, rejecting Cartesian substance dualism); and **(3) Phenomenological Absence:** the lived experiential fact that pre-reflective awareness is not given to itself as a third-person perceptual object among furniture. **Positive instances** exhibiting full NSOE + A1–A4 include awake human agents (`Obs_ep`), closed-loop embodied robots updating world-models (`Obs_phys` satisfying A1–A4), and chemotactic cells (`Obs_bio`); **negative or boundary instances** lacking full conditions include non-latching passive thermometers (fail Def. 1 memory persistence), idealized point particles or unscreened bulk fields (fail A3), and static printed books or adynamical blockworld slices (fail A4 transition updates).'
        ],
        theoremBox: {
          kind: 'Definition',
          number: '1–2',
          title: 'Formal Physical Observer & Non-Simultaneous Operational Exclusion (NSOE)',
          statement: 'Def. 1 (Obs_phys): Subsystem o with coupling D_TV(ρ(e₁,t₁), ρ(e₂,t₁)) ≥ δ > 0 and retrievable state separation at t₂ > t₁ (no A2 coordination built in). Def. 2 (NSOE): Within active update epoch I_now = [t₁, t₂], the executing composite transition Trans_o(I_now) cannot be exhaustively and simultaneously encoded inside its own concurrent output register Σ_o(t₂), though retrospective/structural correlates rep(o) ≠ o frequently appear.',
          proofSteps: [
            '1. Non-Circularity & Demarcation: A2 parity is absent from Def. 1, making A2 a substantive condition for public science, while D_TV ≥ δ and τ_pers > 0 exclude inert panpsychist specks.',
            '2. Quines, Mirrors & Stages Handled: Static code dumps, mirror reflections, and earlier temporal stages inhabit Obj(Inside_o) as rep(o), distinct from live active Trans_o(I_now).'
          ],
          sourceNote: 'Reconciles Breuer (1995) subsystem diagonalization with naturalism (Kim 1998) and finite retention.'
        }
      },
      {
        number: '2',
        title: 'What This Study Does Not Claim, Analytic Self-Model Theory, Illusionism, and Introspection',
        epistemicFocus: 'Explicit negative boundaries; engaging Shoemaker, Zahavi, Metzinger, G. Strawson (2009), Parfit (1984), Frankish (2016), Schwitzgebel (2008), Rosenthal, Kriegel, Williford, Brook & Raymont, Anscombe, Castañeda, Evans, Bermúdez, Cappelen & Dever, Dennett',
        paragraphs: [
          '### 2.1 What This Study Does Not Claim\nAcademic clarity demands stating explicit negative boundaries before advancing our argument: **(1)** We do **not** solve Chalmers’s **Hard Problem of Consciousness** (**Chalmers 1995**); our axioms constrain the functional and temporal architecture of epistemic registration (`Obs_ep`), not why physical transitions feel like anything at all. **(2)** We do **not** derive phenomenal qualia or biological life from modal logic or information theory. **(3)** We do **not** propose a new interpretation of quantum mechanics; rather, we evaluate how existing frameworks (RQM, Everett, Bohm, Decoherence, QBism) satisfy or diverge from situated constraints. **(4)** We do **not** claim that four structural axioms dissolve all quantum paradoxes globally—Section 10 specifies precisely which classical assumptions (`AOE` vs. `Locality`) are relinquished in Frauchiger–Renner and Local Friendliness scenarios.',
          '### 2.2 Indexicality, Immunity to Error, and Pre-Reflective Self-Awareness\nOur structural thesis enters a multi-party analytic debate over indexical self-reference and personal identity. On the **non-objectifying side**, **Anscombe (1975)** famously contended that *"I"* fails to function as an ordinary referring term anchored by criteria of recognition, while **Castañeda (1966)** isolated irreducible *quasi-indicators* (`he*`) and **Perry (1979)** and **Lewis (1979)** analyzed *de se* attitudes beyond third-person propositions. **Cappelen & Dever (2013)** later challenged the semantic indispensability of the essential indexical, arguing that action explanations do not require irreducibly perspectival propositional contents. Our operational framework accommodates **Cappelen & Dever’s** semantic deflation without loss: even if *propositional semantics* can paraphrase first-person utterances externally from a third-person metalanguage, an *embodied finite agent* updating a local register across `B_o` still confronts **NSOE** (`Def. 2`)—no semantic paraphrase eliminates the asymmetric physical separation between active transducer update (`Trans_o(I_now)`) and stored pointer output (`Σ_o(t₂)`). Complementing this, **Shoemaker (1968)** and **Evans (1982)** grounded first-person self-ascription in *immunity to error through misidentification* (`IEM`): in first-person judgments made on the basis of introspection or proprioception, one cannot mistakenly apply a predicate to the wrong subject because no internal identification component separates observer from target. **Gallagher (2000)** and **Legrand (2006)** further grounded this minimal selfhood ecologically in sensorimotor reafference, while **Bermúdez (1998)** dissolved the apparent circularity of self-consciousness in *The Paradox of Self-Consciousness* by tracing non-conceptual point-of-view awareness to somatic proprioception and optical flow invariants. On our structural reading, `IEM` reflects precisely **A1** and **NSOE**: whatever sits on the active framing side of the cut (`Inside_o`, `Trans_o`) cannot appear alongside candidate third-person targets inside `Obj(Inside_o)` to be misidentified.',
          '### 2.3 Phenomenological Mineness, Self-Models, Illusionism, and Introspective Unreliability\nWithin theories of consciousness and personal identity, **Zahavi (1999; Gallagher & Zahavi 2021)** defends irreducible pre-reflective *mineness* (*for-me-ness*) as an intrinsic phenomenological feature of experience rather than an inferential achievement, whereas **Kriegel (2009)** and **Williford (2006)** advance *same-order / self-representational* theories in which a single conscious state simultaneously represents an outer object focally while peripherally or self-referentially representing itself (`M represents M`). Conversely, **Rosenthal’s (2005)** **Higher-Order Thought (HOT)** theory rejects same-order self-intimacy: a mental state becomes conscious only when targeted by a numerically distinct higher-order thought—preserving non-simultaneous separation at the cost of making self-awareness entirely extrinsic and allowing targetless misrepresentation. **Brook & Raymont (2006)** reconstruct a Kantian global-representation alternative that rejects both Cartesian inner-eye homunculi and extrinsic HOT disconnection. At the metaphysical level of personhood, **Derek Parfit’s (1984)** *Reasons and Persons* reduces personal identity over time to overlapping chains of psychological connectedness (*Relation R*) without a Cartesian further fact, whereas **Galen Strawson’s (2006, 2009)** *Selves* argues for thin material subjects (*SESMETs*) enduring for single unified experiential hiatuses of roughly **`1–3 seconds`**—which aligns naturally with the upper bound of **Pöppel (1997)** and **Varela (1999)** while leaving room for our finer neuro-temporal threshold (`Dur(I_now) > 0` across `~100–300 ms` binding vs. mathematical `[t, t]`). **NSOE remains deliberately neutral between Parfitian long-range bundle reductionism and Strawsonian episodic SESMETs**: what `Def. 2` requires is only an integrated transition window `I_now` (`A4`), not a deep substantial soul persisting across decades.',
          'Crucially, we reject two overly tidy shortcuts from earlier formulations of observer theory, and we directly confront two radical recent challenges. First, **we withdraw any claim equating Zahavi’s pre-reflective *mineness* with physical KL entropy divergence**: asymmetric thermodynamic updating (**A4**) provides a physical directional substrate necessary for cumulative memory, **not** an analysis or reduction of conscious phenomenology. Second, **Metzinger’s (2003; Blanke & Metzinger 2009)** Self-Model Theory (`SMT`) and **Dennett’s (1991, 1992)** account of the self as a *center of narrative gravity* (**Dennett 1992**, alongside *Real Patterns*, **Dennett 1991**) are **live competitors, not mere allies**. For **Metzinger**, no substantial self exists; phenomenal "mineness" is an artifact of *phenomenal transparency* generated when attention inspects world-model outputs while earlier sub-personal processing stages remain inaccessible. Pushing that anti-realist line further, **Keith Frankish’s (2016)** *strong illusionism* holds that phenomenal consciousness itself is an introspective illusion generated by sub-personal representational machinery, while **Eric Schwitzgebel’s (2008)** empirical and philosophical critique documents pervasive *unreliability of naive introspection* even regarding ongoing visual and emotional experience. Far from undermining our thesis, **NSOE predicts Schwitzgebel’s introspective unreliability and operates symmetrically under either Zahavi’s realism or Frankish’s illusionism**: because any bounded physical observer inspecting itself encounters only mediated retrospective traces `rep(o)` across finite-bandwidth register `Σ_o` (`Def. 2`) while executing transition `Trans_o(I_now)` remains veiled behind the operational blind spot, self-reports are intrinsically prone to confabulation and schematic distortion. Where precisely do we **disagree** with Metzinger and Kriegel? First, Metzinger treats phenomenal opacity/transparency as a contingent biological design compromise of mammalian brains (`PSM`); **NSOE (Def. 2)** argues by contrast that *some* operational blind spot on concurrent transitions (`Trans_o(I_now)`) is a **domain-general structural constraint on any finite-capacity observer (`Obs_phys/ep`)**, including engineered closed-loop agents. Second, against **Kriegel’s** same-order self-representation, NSOE notes that if peripheral content shares the same capacity-limited register `Σ_o`, it represents a *coarse-grained indexical proxy* `rep(o)` or immediately prior retention rather than complete concurrent self-execution.'
        ]
      },
      {
        number: '3',
        title: 'Status of Axioms A1–A4: Friedman’s Relativized A Priori vs. Quinean Holism, Skepticism, and Point Detectors',
        epistemicFocus: 'Friedman Tier-(ii) vs conditional theorem; Quine (1951) confirmational holism reply; Putnam (1981) BIV external-world skepticism boundary; Münchhausen trilemma; conceding solitary Def. 1 in M_~A2; independent capacity A1; A4 vs instantaneous detectors',
        paragraphs: [
          '### 3.1 Separating Tier-(ii) Hypotheses from Conditional Deductions\nA central methodological tension threatens transcendental arguments: how can **A1–A4** function simultaneously as **Friedman Tier-(ii) relativized *a priori* hypotheses** and as *conclusions* of formal theorems? We resolve this cleanly by splitting logical roles (**Table 1**). In **Michael Friedman’s (2001, 2008)** three-tiered architecture, Tier (i) supplies formal mathematical tools (here, varying-domain hybrid `S4H-TI` logic and Allen interval algebra, formalized in **§10** and **Appendix A**); Tier (ii) posits revisable **constitutive principles** defining what counts as an empirically meaningful observation framework; and Tier (iii) evaluates concrete empirical criteria inside that framework (**§11**). Consider Friedman’s paradigm historical shift: **Newtonian Euclidean geometry and absolute space** once stood as Tier-(ii) constitutive conditions framing gravitational mechanics until **Einstein’s equivalence principle and pseudo-Riemannian metric** overthrew them cleanly when Michelson–Morley, stellar aberration, and Mercury’s perihelion forced a new constitutive framework. **A1–A4 are proposed precisely as revisable Tier-(ii) constitutive hypotheses**—neither unrevisable analytic truths nor unconstrained empirical generalizations. Whenever Section 10 or Appendix A derives a formal "Theorem" (such as **Theorem 1** Conditional Regress or **Theorem 2** Helstrom–Englert bound), that result is purely **conditional**: *if* you accept physical background premises `(P1–P4)` or quantum kinematics (`D² + V² ≤ 1`), *then* violating `A1` or `A3` triggers an operational contradiction. **What would overthrow A1–A4 as a Tier-(ii) framework?** Empirically or formally: demonstrating loophole-closed non-contextual global valuations (`¬A1`), reproducible uncalibrated preferred-frame skew (`¬A2`), physically realized discrete memory inside unscreened Type III₁ algebras without effective factorization (`¬A3`), or coherent psychophysical change discrimination at arbitrarily small widths `Δt → 0` (`¬A4`). Inside their Tier-(ii) scope, **A1–A4 sharpen four constitutive questions**: *(Q1)* under what detector efficiencies/visibilities non-contextual hidden variables fail; *(Q2)* whether cross-frame statistical distributions match within bounded Total Variation; *(Q3)* at what spatial separation scale `d_B` subsystem mutual information decouples; and *(Q4)* how cortical recurrent loops separate simultaneity binding (`TBW`) from temporal order judgment (`TOJ`).',
          '### 3.2 Answering Quinean Holism, Münchhausen Circularity, and Brain-in-a-Vat Skepticism\nThree classical epistemological objections challenge any transcendental or constitutive proposal. First, drawing on **W. V. O. Quine’s (1951)** *"Two Dogmas of Empiricism"* confirmational holism, critics ask: if the boundary between constitutive principles and empirical claims is merely pragmatic centrality inside one shared web of belief, why accord **A1–A4** distinct **Tier-(ii)** status rather than treating them as well-entrenched **Tier-(iii)** generalizations? Following **Friedman (2001, Ch. 2; 2008)**, we reply that **Quinean holism flattens *inferential* revisability with *presuppositional* possibility**: Tier-(ii) principles supply the **calibration and individuation rules without which Tier-(iii) empirical hypotheses cannot even be assigned unambiguous truth values or disagreement protocols**. For example, one cannot interpret a Bell coincidence count or a psychophysical `TOJ` curve as evidence *for or against* an empirical law unless one presupposes bounded local stations (**A1**), cross-station clock and outcome translation (**A2**), isolated memory registers (**A3**), and nonzero recording windows (**A4**). Second, regarding the **Münchhausen trilemma** (infinite regress, arbitrary dogma, or circularity), treating **A1–A4** as *revisable* Tier-(ii) framework conditions rather than Cartesian self-evident foundations avoids dogmatism cleanly: we test empirical coherence *within* the coordinated framework while exposing the coordination layer itself to historical replacement under persistent anomaly. Third, how do **A1–A2** respond to **Hilary Putnam’s (1981)** *brain-in-a-vat* (`BIV`) external-world skepticism? Frankly, **A1–A2 do not furnish a deductive proof refuting external-world skepticism**: a systematically envatted brain whose sensory inputs are modulated across a coherent virtual interface `B_o` by an external simulator would still satisfy local `A1`, `A3`, and `A4` internally while its `A2` peer parity remains simulated. Rather than promising anti-skeptical infallibility, **A1–A2 regulate intra-framework intersubjective calibration** once public observational practice is already on the table.',
          '### 3.3 Justifying A1 (Capacity), A2 (Public Calibration), and A4 (Against Instantaneous Detectors)\nWhy adopt each of **A1–A4** rather than settling for minimal **Definition 1**? **(a) Independent argument for A1:** Even apart from infinite-regress rules, a physical observer with finite memory bandwidth `|Σ_o| < ∞` embedded inside a larger universe (`|W| ≫ |Σ_o|`) cannot host an injective encoding of the total global state (`W`) alongside itself (**Breuer 1995**). **(b) A2 and the Solitary Observer:** Because we removed coordination `(iii)` from Definition 1, we explicitly **concede** that an isolated solitary detector (`M_~A2`) satisfies Definition 1 cleanly without obeying **A2**. Why then require **A2** for *epistemic observation* (`Obs_ep`)? Without intersubjective calibration invariance (`Equiv_inv`), two overlapping stations cannot factor out private hardware drift from external physical invariants—reducing public empirical science to private idiolects. **(c) A3 vs. Decoherence & Diffuse POVMs:** Critics rightly note that finite-dimensional open quantum systems exhibit subsystem decoherence (**Zurek 2003, 2009**) and generalized unsharp **POVMs** without needing AQFT Type I split inclusions (**Doplicher & Longo 1984**). We agree: split-collar inclusions in **§10** diagnose *infinite-volume relativistic QFT* (`Type III₁`), whereas effective macroscopic decoherence (**Brandão, Piani & Horodecki 2015**) supplies the operational `B_o` proxy in finite laboratory condensed-matter systems. **(d) Against Instantaneous Point Detectors (`A4`):** A common textbook objection asks why an idealized instantaneous projector `P_t` at `[t, t]` fails to observe. As shown via quantum speed limits in **§10** (**Theorem 2b**), zero duration `[t, t]` is a mathematical limit ignoring finite energy variance `ΔE` (**Mandelstam & Tamm 1945; Margolus & Levitin 1998**): transitioning between orthogonal pointer states requires duration `τ_⊥ ≥ max(πħ/2ΔE, πħ/2(E − E₀)) > 0`. Instantaneous detectors neither dissipate energy nor separate pre- and post-interaction records; therefore, physical registration necessarily spans a nonzero duration (`Dur(I_now) > 0`).'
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
        epistemicFocus: 'Kant Paralogisms + P. F. Strawson (1966) & Brook (1994); Husserl Hua X/XXXIII retention-based reflection directly answered via NSOE and Allen interval overlap; 5th Meditation Paarung',
        paragraphs: [
          '**Immanuel Kant** (**1781/1787**, B131–158, A341/B399–B432; cf. **Ameriks 2000; Longuenesse 1998**) separates the synthetic logical function *"I think"* from both substantial Cartesian *res cogitans* (**Descartes 1641/1984**) and empirical inner-sense appearances. Crucially, **P. F. Strawson (1966)** (*The Bounds of Sense*) and **Andrew Brook (1994)** (*Kant and the Mind*) reconstruct Kant’s Transcendental Deduction without noumenal metaphysics: self-reference in apperception is *non-ascriptive* (identifying an experiential synthesis globally without picking out a perceptual inner object), mapping directly onto **A1** and **NSOE** (`Def. 2`). Whenever rational psychology mistakes that formal unifying horizon for a perceivable simple substance inside inner sense, it commits the Fourth Paralogism—the exact transcendental analogue of confusing a live framing condition `Trans_o` with an intra-cut object `rep(o)`.',
          '**Edmund Husserl** progresses from an early non-egological view (*Logical Investigations* V, **1900–1901/2001**) through transcendental apperception (*Ideas I* §57, **1913/2014**) to temporal synthesis in *On the Phenomenology of the Consciousness of Internal Time* (**1966/1991**, Hua X) and the *Bernau Manuscripts* (**2001**, Hua XXXIII). Here we confront an essential phenomenological counterargument: **Husserl’s retention-based model of reflection** explains how reflection avoids infinite regress precisely because the *just-past* constituting phase (`t − Δt`) lingers intact in primary **retention**, enabling consciousness to grasp its own immediately elapsed functioning without positing a second infinite homunculus (**Dainton 2000**). Does this refute **NSOE**? On the contrary, it sharpens **NSOE**’s core temporal claim: *reflection grasps the immediately retained edge (`Ret_o`, `rep(o)`) precisely because primary retention preserves elapsed transitions inside `I_now`, while the currently erupting primal impression and live synthesis (`Trans_o(I_now)`) still slip ahead into the unobjectified functioning present.* Formally, mapping **Allen’s (1983)** temporal-interval relation `Overlaps(Ret_o, I_now)` and `Meets(I_now, Prot_o)` onto Husserl’s tripartite horizon clarifies why zero-width instants cannot sustain retention at all, while Husserl’s *Fifth Cartesian Meditation* (**1931/1960**) grounds objective reality in **Paarung** (associative pairing across embodied *Nullpunkte*), exemplifying **A2** parity without reducing minds to physics.'
        ]
      },
      {
        number: '5',
        title: 'Sartre’s Transcendent Ego, Merleau-Ponty’s Chiasm, and Heidegger’s Ontological Exclusion (E1)',
        epistemicFocus: 'Correcting Sartre (Ego is transcendent world-object, NOT internal NSOE); Merleau-Ponty écart; explicitly omitting Heidegger from A1–A4 scoring per E1',
        paragraphs: [
          '**Jean-Paul Sartre’s** *The Transcendence of the Ego* (**1936/1957**) requires a precise philosophical correction against overly quick structural analogies. For Sartre, the *Ego* (`I` and `Me`) is **not** hidden inside consciousness as an unrepresented inner engine; rather, the Ego is a *transcendent object out in the world* constituted by impure reflection, whereas pre-reflective consciousness is wholly non-positional (*conscience (de) soi* without an internal Ego-inhabitant). What aligns Sartre with our thesis is therefore *not* an "internal Ego blind spot," but his insistence that pre-reflective awareness knows its object positionally while remaining **non-objectifying (`non-thétique`)** toward its own active awareness—matching phenomenological absence without substance dualism.',
          '**Maurice Merleau-Ponty** (**1945/2012; 1964/1968**) anchors this non-coincidence corporeally in the **chiasmic *écart***: when my left hand touches my right hand touching an object, the two roles oscillate across an irreducible temporal/corporeal lag rather than collapsing into simultaneous self-identity—a phenomenological precursor of **A3** spatial demarcation and **A4** non-simultaneity. By contrast, **Martin Heidegger** (**1927/1962; 1987/2001**) places *Dasein*’s existential *Lichtung* (clearing) and ecstatic temporality *prior* to the subject–object epistemological split and explicit *Vorhandenheit* measurement cuts (`Cut(w,o)`). Consistent with **Scope Exclusion (E1)**, we therefore **decline to assign Heidegger numerical or Boolean axiom scores (`A1–A4`) in Table 4**, treating *Dasein* honestly as an ontological boundary framing rather than a model inside `Σ_Obs`.'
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
    leadSummary: 'Expands Abhidharma, Yogācāra (Dignāga/Dharmakīrti), Advaita Vedānta (sākṣin), Madhyamaka, Zhuangzi, and feminist standpoint theory; explains honest author-coded Table 4 matrix without statistical inflation; and confronts Chalmers’s Hard Problem alongside Rovelli and Bitbol.',
    chapterIntro: [
      'Claims of cross-cultural universality require engaging non-Western traditions substantively rather than adding token footnotes. Chapter 3 pairs South Asian and East Asian accounts of reflexivity with Feminist Standpoint Theory (§7), states candidly what our thirty-position comparative matrix (**Tables 4–5**) does and does not establish (§8), and confronts **David Chalmers’s Hard Problem** (§9).'
    ],
    subsections: [
      {
        number: '7',
        title: 'Abhidharma, Yogācāra Svasaṃvedana, Candrakīrti, Advaita Sākṣin, Zhuangzi, and Standpoint Epistemology',
        epistemicFocus: 'Genuine Asian & Standpoint engagement adding Candrakīrti critique of svasaṃvedana plus Fricker (2007) epistemic injustice and Longino (1990) transformative criticism under A2',
        paragraphs: [
          'South and East Asian philosophy anticipated contemporary analytic disputes over non-objectifying awareness by over a millennium. First, **Abhidharma** atomistic psychology decomposes experience into momentary conditioned *dharmas* without an enduring substance (*anātman*), pressing **A4** sharply on how continuity emerges across discrete moments without collapsing into zero-width instants. Second, **Yogācāra** epistemologists **Dignāga (c. 500 CE/1968)** and **Dharmakīrti (c. 650 CE/2007)** (**Arnold 2005; Kellner 2010**) defend **svasaṃvedana** (*reflexive self-awareness*): like a lamp illuminating both a pot and itself simultaneously without requiring a second lamp, cognition knows itself non-conceptually *during* the very moment it apprehends an object. Crucially, the Indian Buddhist tradition already staged a razor-sharp internal reply to this thesis: **Candrakīrti’s Prāsaṅgika Madhyamaka** (**Arnold 2005; Kellner 2010**) dismantles *svasaṃvedana* on relational and irreflexive grounds—arguing that a sword cannot cut itself and a fingertip cannot touch its own tip without reifying an intrinsic self-illuminating nature (*svabhāva*). Notice how this split mirrors our distinction between *phenomenological* and *operational* absence: Dignāga’s *svasaṃvedana* defends simultaneous non-objectifying luminosity, whereas **Candrakīrti’s relational irreflexivity converges structurally with NSOE (`Def. 2`)** in denying exhaustive concurrent self-representation inside `Σ_o`—while leaving *svasaṃvedana* as a live phenomenological competitor (**Williford 2006**).',
          'Third, **Advaita Vedānta** posits **sākṣin** (*pure objectless witness-consciousness*; cf. **Thompson 2020**), an invariant non-bounded witnessing ground that stands outside finite cuts (`✗ A3`) and personal perspectival horizons (`✗ A1`), constituting a direct metaphysical counter-position to situated finitude. Fourth, **Nāgārjuna’s Madhyamaka** (**Garfield 1995; Westerhoff 2009**) denies intrinsic self-nature (*svabhāva*), harmonizing structurally with **A1** relational interdependence and **A2** parity without grounding an unchanging witness. Fifth, in Daoist philosophy, **Zhuangzi (c. 300 BCE/2013**, Chapter 2 *Qiwulun*, "Equalizing Assessments of Things") diagnoses how every localized viewpoint (`shi`/`fei`) depends on an arbitrary pivot (*dao-shu*) lacking an external cosmic court—closely paralleling **A1** situatedness and **A2** parity. Finally, feminist and social epistemology deepens **A2** beyond abstract physics symmetries: **Donna Haraway’s (1988)** *situated knowledges* and **Sandra Harding’s (1991)** *strong objectivity* (**Barad 2007**) demonstrate why embodied standpoints detect hidden calibration assumptions invisible from falsely unmarked "views from nowhere" (**Nagel 1986**), while **Helen Longino’s (1990)** social empiricism embeds **A2 parity** in institutional norms of *transformative criticism* and **Miranda Fricker’s (2007)** analysis of *testimonial and hermeneutical injustice* exposes how systematic power asymmetries violate **A2** in practice by silencing marginalized overlapping observers.'
        ]
      },
      {
        number: '8',
        title: 'Methodology of the Unmerged Comparative Matrix (Table 4)',
        epistemicFocus: 'Honest author-coded Table 4 (30 unmerged rows); explicitly abandoning statistical population inference and claiming zero inter-rater kappa fabrication',
        paragraphs: [
          '**Table 4** organizes **thirty distinct unmerged accounts** across phenomenology, post-structuralism, quantum foundations, systems theory, and comparative traditions against **A1–A4** (keeping Kant, Early/Late/Intersubjective Husserl, Metzinger, Dennett, Dignāga, and Advaita/Zhuangzi explicitly unmerged while omitting Heidegger per **E1**). We enforce two methodological disclaimers with full honesty: **(1)** All `✓ / partial / ✗` entries reflect **author-coded qualitative structural judgments**, *not* multi-coder blind ratings (`no inter-rater κ` claimed) and *not* an unbiased random statistical sample; and **(2)** counting how many pre-selected observer theories check `A1` or `A3` does **not** constitute an empirical proof of convergence—the diagnostic value lies in pinpointing exactly where substantive philosophical disagreements occur (`✗ A2` in Henry/Levinas, `✗ A3` in Marion/Advaita, `✗ A4` in Early Husserl/RBW).'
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
    kicker: 'Chapter 4 · Modal Semantics, Algebraic Field Cuts & Empirical Criteria (§§10–11)',
    title: 'Actualist S4H-TI Logic, Relativistic Split Collars, Quantum Paradoxes, and Conceptual Falsification Criteria',
    epigraph: '“How to combine the perspective of a particular person inside the world with an objective view of that same world, the person and his viewpoint included.” — Thomas Nagel (1986, p. 3)',
    pullQuote: 'Actualist S4H-TI semantics, Doplicher–Longo split collars, Helstrom–Englert duality, quantum speed limits, and Wigner-friend AOE relinquishment ground A1–A4 technically, paired with strictly conceptual empirical criteria C1–C4.',
    leadSummary: 'Presents the self-contained S4H-TI actualist modal–interval logic (with BF/CBF blocking and Appendix A Fitch proof), Doplicher–Longo vs Fewster–Verch AQFT split collars, Helstrom–Englert D²+V²≤1, Seifert Σ_tot > 0 & speed limits, Frauchiger–Renner/Local Friendliness ¬AOE, and conceptual empirical criteria C1–C4 anchored to published physics and psychophysics.',
    chapterIntro: [
      'A philosophically rigorous observer framework cannot treat physics and formal logic merely as vague metaphors. Sections 10–11 present the complete, self-contained formal-physical apparatus grounding **Axioms A1–A4** (**Tables 6–7**, technical clauses and Fitch proof in **Appendix A**) alongside four strictly conceptual empirical falsification criteria (**C1–C4**) anchored to published experimental baselines—while stating unambiguously that **zero new laboratory or human-subjects data were collected** in this study.'
    ],
    subsections: [
      {
        number: '10',
        title: 'Actualist S4H-TI Semantics, AQFT Split Collars, Duality Bounds, and Quantum Reference Frames',
        epistemicFocus: 'Self-contained S4H-TI partial order + BF/CBF blocking; Conditional Regress Theorem 1 (10-line Fitch proof in App. A); Bohr/von Neumann/Bell cuts; Doplicher–Longo vs Fewster–Verch; Helstrom–Englert D²+V²≤1; Seifert & speed limit; FR/LF AOE',
        paragraphs: [
          'Four interlocking formal results inside this manuscript anchor **Axioms A1–A4** (**Table 6**, **Appendix A**): **(1) Varying-Domain Hybrid `S4H-TI` Modal–Interval Logic:** Standard modal **S4 (`K+T+4`)** permits bidirectional cycles where irreversible temporal ordering collapses. We therefore work over varying-domain hybrid frames `M = ⟨W, R, U, D, T, τ, V⟩` (**Blackburn 2001; Areces & ten Cate 2007**), where `R ⊆ W × W` is a reflexive, **antisymmetric** partial order indexing non-reversible epistemic state updates, nominals `i` and satisfaction operators `@_i` enforce asymmetry `@_i □(◇i → i)`, `τ` maps worlds onto closed **Allen (1983)** intervals (`Nebel & Bürckert 1995`), and *Strict Actualist Falsity* on non-monotonic domains `D(w)` (**Fitting & Mendelsohn 1998**) blocks both the Barcan Formula (`∀x□φ → □∀xφ`) and Converse Barcan Formula (`□∀xφ → ∀x□φ`), ensuring observers only quantify over what actually exists in context `w`. Complete first-order completeness of `S4H-TI` remains an explicitly disclosed open conjecture (**Appendix A**). **(2) Conditional Regress (`Theorem 1`) & Breuer Capacity Bounds:** Under explicit physical and epistemic premises (`P1–P4`: strict irreflexive well-founded prior synthesis `Prior(o′, o)` together with the Synthesis Presupposition Rule), assuming `GlobalSelfRep(o₀)` generates an infinite descending chain contradicting well-foundedness (**Theorem 1**, derived line-by-line in the ten-line Fitch proof of **Appendix A**). Independently, **Breuer’s (1995)** diagonalization establishes that no bounded subsystem `o` can injectively encode all joint world-and-observer transitions simultaneously (`Proposition 1`).',
          '**(3) Measurement Cuts, AQFT Split Collars & Wave–Particle Duality (`A3`):** Classical quantum measurement analysis introduced a pragmatic semantic boundary between classical reporting apparatus and quantum target (**Bohr 1935**), formalized by **von Neumann (1932/1955)** as a shift-invariant *Process I* cut (`H_S ⊗ H_A | H_O`) whose placement remained famously underdetermined—prompting **Bell’s (1990)** sharp critique (*"Against \'measurement\'"*) against treating measurement as an unanalyzed primitive. In relativistic algebraic quantum field theory, this boundary becomes mathematically acute: local causal-diamond algebras `M(O)` are **hyperfinite Type III₁** factors (**Takesaki 1970; Connes 1973; Haagerup 1987; Reeh & Schlieder 1961**), which admit diffuse atomless commutative subalgebras (`L^∞([0,1])`) but **lack minimal atomic projections and normal product states** across sharp touching boundaries (**Roos 1970; Summers 1990**). While **Fewster & Verch (2020)** and **Buchholz & Verch (1995)** demonstrate that dynamical scattering probes couple to Type III₁ fields cleanly without requiring discrete atomic projections, modeling localized *persistent pointer memory registers* under nuclear theories (**Doplicher & Longo 1984; Buchholz & Wichmann 1986; Buchholz, D’Antoni & Fredenhagen 1987**) restores non-unique intermediate **Type I split factors** `M(O₁) ⊊ N ⊊ M(O₂)′` across a finite screening collar `d_B > 0` (**Lemma 1**). Registering path distinguishability `D = 2P_succ − 1` across that split collar immediately incurs the **Greenberger–Yasin (1988) / Jaeger–Shimony–Vaidman (1995) / Englert (1996)** wave–particle complementarity bound `D² + V² ≤ 1` (**Helstrom 1976; Fuchs & van de Graaf 1999**; **Theorem 2a**): maximal pointer resolution (`P_succ = 1.0`) forces phase visibility `V = 0`, while partial resolution (`P_succ = 0.85`, `D = 0.700`) restricts coherent interference strictly below `V ≤ 0.714`. **(4) Thermodynamics, Speed Limits & Multi-Agent Quantum Paradoxes (`A4`, `A2`):** Grounded in **Seifert (2012)** stochastic thermodynamics with dimensionless trajectory entropy production `Σ_tot = ΔS_sys + ΔS_env > 0` (setting `k_B = 1`), low-entropy cosmological boundary conditions (**Albert 2000; Price 1996; Wallace 2010**), and **Mandelstam–Tamm (1945) / Margolus–Levitin (1998)** orthogonalization bounds `τ_⊥ ≥ max(πħ/(2ΔE), πħ/(2(E − E₀))) > 0` (**Theorem 2b**), physical observation strictly rules out zero-width mathematical slices `[t, t]`. Finally, in **Frauchiger–Renner (2018)** and **Local Friendliness** scenarios (**Brukner 2018, 2021; Bong et al. 2020; Wiseman, Cavalcanti & Rieffel 2023; Cavalcanti 2021; Healey 2022**), situatedness preserves locality and unitary evolution by explicitly relinquishing **Absoluteness of Observed Events (AOE)**, answering **Muciño, Okon & Sudarsky (2022)** and **Pienaar (2021)** via **Di Biagio & Rovelli’s (2021, 2022)** and **Adlam & Rovelli’s (2023; Adlam 2022)** decohered relative facts.'
        ]
      },
      {
        number: '11',
        title: 'Conceptual Empirical Criteria (C1–C4) and Non-Collection Honesty',
        epistemicFocus: 'Reframing empirical tests strictly as conceptual falsification criteria C1–C4 anchored to published physics/psychophysics baselines; zero data collected; Bohm/Everett non-discrimination honesty',
        paragraphs: [
          '**Zero empirical data—laboratory, clinical, or survey—were collected or re-analyzed for this theoretical study.** Instead, to demonstrate how Friedman **Tier-(ii)** axioms carry genuine conceptual falsifiability rather than unfalsifiable metaphysical insulation, **Table 7** and **Tables 14–15** specify four **Conceptual Empirical Criteria (`C1–C4`)** anchored directly to established experimental baselines: **(C1) Situated Contextuality & Local Friendliness (`A1`):** If closed-loophole multi-agent circuits inside the joint **Eberhard (1993)**–Werner `(η, V)` efficiency–visibility threshold (`η > 2/3` CH; `η²V > 1/√2` CHSH) validated universal non-contextual observer-independent assignments (`AOE`), situated **`A1`** would face direct refutation—noting candidly (**Table 15**) that both **Bohmian mechanics (1952; Lazarovici & Hubert 2019)** and **Everettian branching (1957; Wallace 2012)** reproduce quantum statistics identically under C1. **(C2) Covariant Frame Parity (`A2`):** Reproducible preferred-frame statistical divergence (`ΔP_TV ≥ 0.05`) across moving-station Bell baselines (**Stefanov et al. 2002; Salart et al. 2008; Bancal et al. 2012**) would overturn egalitarian frame parity. **(C3) Hardware Screening & Register Decoupling (`A3`):** Persistence of atomic discrete pointer readouts without mutual-information attenuation across macroscopic shielding collars would falsify localized **`A3`** cut assumptions (**Zurek 2003; Brandão, Piani & Horodecki 2015**). **(C4) Thick Integration Windows vs. Spacetime Nulls (`A4`):** Published psychophysics cleanly distinguishes multisensory simultaneity **temporal binding windows (`TBW ~ 100–300 ms`)** from **temporal order judgments (`TOJ ~ 20–50 ms`)** (**Efron 1970; Fraisse 1984; Pöppel 1997, 2009; Varela 1999; van Wassenhove et al. 2007; Wittmann 2011; Love et al. 2013**); comparing that `~100 ms` neural horizon against optical clock stability (`~10⁻¹⁸` over `1 s`) and pulsar-timing nulls (`~10–100 ns` RMS—seven orders of magnitude finer) establishes that subjective thick presentness originates in recurrent bio-computational loops rather than cosmic graininess, while coherent change detection at `Δt → 0` would refute **`A4`**.'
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
    leadSummary: 'Integrates von Foerster, Luhmann, Maturana–Varela, Friston Markov blankets (Bruineberg/Kirchhoff critiques), Parrondo–Horowitz–Sagawa, Noë, Thompson; evaluates moderate vs. radical OSR and addresses the trivial-labelling objection to F_C : C → Σ_Obs; and proves axiom stratification with M_~A1..M_~A4 (Table 10).',
    chapterIntro: [
      'What unites phenomenological *écart*, quantum split collars, and living cells without collapsing consciousness into physics or physics into biology? Sections 12–13 situate second-order systems theory alongside **Ontic Structural Realism (OSR)** and audit the exact logical dependence among **A1–A4** (**Tables 8–10**, **Figure 2**).'
    ],
    subsections: [
      {
        number: '12',
        title: 'Autopoiesis, Markov Blankets, Structural Realism, and Non-Full Translation',
        epistemicFocus: 'Von Foerster, Luhmann, Maturana–Varela, Friston vs Bruineberg/Kirchhoff, Parrondo–Horowitz–Sagawa, Noë, Thompson; Esfeld & Lam vs Ladyman & Ross OSR; answering the trivial-labelling objection to F_C : C → Σ_Obs',
        paragraphs: [
          'Second-order cybernetics (**von Foerster 1981**; **Spencer-Brown 1969**; **Luhmann 1995**) established independently that any self-observing system operates via **re-entry** across a distinction separating system from environment, generating an *operational blind spot*—system observation cannot observe its own founding distinction concurrently (`NSOE`). Biological enactivism (**Maturana & Varela 1980**; **Noë 2004**; **Thompson 2020**) anchors that cut metabolically and sensorimotorically (`Obs_bio`): an organism persists by actively maintaining a boundary `B_o` through sensorimotor reafference and thermodynamic work. Within non-equilibrium statistical mechanics, **Parrondo, Horowitz & Sagawa (2015)** formalize why autonomous feedback-driven information-to-work engines incur unavoidable entropy production (`Σ_tot > 0`) when writing and resetting localized physical memory registers, bridging **Seifert (2012)** with metabolic self-maintenance. Importantly, we join **Bruineberg et al. (2022)** and **Kirchhoff et al. (2018)** in distinguishing **constitutive biological boundaries (`A3 + A4`)** from purely *statistical* **Markov blankets** (**Friston 2013**): conditional statistical independence inside a state-space graph alone does not create an autonomous observing subject unless paired with active negentropic boundary-maintenance work.',
          'To compare phenomenological (`Phen`), quantum (`Quant`, defined via normal completely positive unital Heisenberg maps rather than ill-defined traces on Type III algebras), and biological (`Sys`) architectures without reductive collapse, we introduce structural translation functors `F_C : C → Σ_Obs` into an invariant target category (**Mac Lane 1998; Awodey 2010**; **Table 9**). **Answering the trivial-labelling objection candidly:** Critics rightly object that if objects in `Σ_Obs` are merely abstract four-tuples verifying `{A1–A4}`, then `F_C` risks behaving as a vacuous relabelling dictionary rather than a substantive theorem. We explicitly accept that **`F_C` is a structural-indexing functor rather than a reductive equivalence**: its faithfulness holds by separating observational morphisms up to horizon, parity, and screening invariance, while its philosophical bite lies specifically in **non-fullness** (showing why `Σ_Obs` *cannot* reverse-reconstruct phenomenology from physics or neural dynamics from modal logic) and in **parity-flip invariance** (`Equiv_inv`), enforcing concrete cross-station compatibility rather than arbitrary relabelling. This guarded stance coheres cleanly with **Esfeld & Lam’s (2008)** *moderate structural realism* (individuating observer stations `o ∈ D(w)` relationally without bare haecceities), whereas **Ladyman & Ross’s (2007)** *radical eliminative OSR* challenges retaining object variables `o` altogether.'
        ]
      },
      {
        number: '13',
        title: 'Axiom Stratification (A4 ⇒_phys A3) and Audited Countermodels (M_~A1..M_~A4)',
        epistemicFocus: 'Honest retraction of 4-axiom minimality; partial-order countermodels (Table 10); solitary Def. 1 concession in M_~A2; RBW M_~A4 contrast; honest scope of TypeScript witness checks',
        paragraphs: [
          'A rigorous conceptual architecture must report structural dependencies honestly (**Table 10**). Earlier formulations claimed that `{A1, A2, A3, A4}` are mutually independent *and* logically minimal while simultaneously arguing that persistent thermodynamic updates require localized discrete split registers. Those claims cannot both stand: we therefore **retract four-axiom logical minimality**. Across partial-order `S4H-TI` models: **(1)** `{A1, A2, A4}` are mutually independent (witnessed by **`M_~A1`**, **`M_~A2`**, and **`M_~A4`**, where **Silberstein, Stuckey & McDevitt’s (2018)** adynamical **Relational Blockworld (RBW)** supplies a concrete contrast case satisfying **A1–A3** without fundamental **A4** becoming); **(2)** inside thermodynamic/AQFT memory models, **A4 physically presupposes A3 (`A4 ⇒_phys A3`)**, witnessed by **`M_~A3`** where removing Type I split collars in a Type III₁ continuum disables persistent pointer records `Σ_o` and `Σ_tot > 0` updates alike; and **(3)** **`M_~A2`** explicitly confirms that solitary observers (`o_A, o_B` uncoordinated inside `w₀`) satisfy Definition 1 (`Obs_phys`) locally while failing public calibration (`A2 = F`). All finite witness checks are implemented as deterministic `node:test` TypeScript sanity checks—never as a substitute for general first-order completeness proofs (**Appendix A Open Conjecture 1**).'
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
    leadSummary: 'Answers decisive objections cleanly (self-models, quines, temporal parts, instantaneous detectors, Bohm/Everett, illusionism, Hard Problem) and reconciles the title’s "where" vs. structural "who" back to the falsifiable central thesis.',
    chapterIntro: [
      'To conclude this study, Section 14 evaluates the strongest philosophical objections against NSOE and Axioms A1–A4, summarizes explicit claims versus non-claims, and reconciles the twin questions posed by our title.'
    ],
    subsections: [
      {
        number: '14',
        title: 'Objections, Limitations, and Conclusion: Where (and Structurally Who) the Observer Is',
        epistemicFocus: 'Concise replies to self-models/quines/stages, thermostats, instantaneous detectors, Bohmian mechanics, Hard Problem; final reconciliation of "where" and structural "who"',
        paragraphs: [
          'Six objections sharpen our conclusions: **(1) Self-Modeling Robots, Mirrors, Quines, and Temporal Stages:** Storing an internal kinematic mesh, mirror reflection, program source code, or earlier temporal stage (`rep(o)`) inside memory does not violate **NSOE** (`Def. 2`), because `rep(o)` omits the concurrently executing read/bind/write transition (`Trans_o(I_now)`) updating that register across `[t₁, t₂]`, even within a single four-dimensionalist stage (**Sider 2001; Breuer 1995**). **(2) Thermostats vs. Sensors & Panpsychism:** Passive non-retentive thermostats fail **Def. 1**, whereas persistent logging arrays qualify benignly as minimal `Obs_phys` without threatening Cartesian privacy or qualia, and inert micro-particles fail `D_TV ≥ δ` + `τ_pers > 0` demarcation. **(3) Instantaneous Projectors:** Ideal textbook projections at `[t, t]` suppress physical relaxation and orthogonalization times required by finite-energy quantum speed limits (**§10, Theorem 2b**). **(4) Non-Local & Cosmic Competitors:** Consistent with **Scope Exclusion E1**, Bohmian non-local trajectories (**Bohm 1952; Bell 1987**) and Advaita *sākṣin* remain untouched by local epistemic axioms (**Table 15** confirms C1 optical tests cannot separate Bohm from QM). **(5) Illusionism & Introspective Unreliability:** Both **Frankish’s (2016)** illusionism and **Schwitzgebel’s (2008)** introspective skepticism comport symmetrically with **NSOE**, which expects schematic confabulation whenever `Σ_o` inspects mediated `rep(o)` traces. **(6) The Hard Problem:** Our axioms characterize functional/epistemic constraints on situated registration (**Kim 1998** physical supervenience respected), leaving unanswered why phenomenal consciousness accompanies biological `Obs_ep` implementations.',
          '**Summary of What Is Established vs. Left Open:** Across six chapters and two technical appendices, we have established **(i)** a non-circular physical definition of minimal registration (**Def. 1**), **(ii)** a precise operational formulation of Non-Simultaneous Operational Exclusion (**Def. 2**) immune to trivial self-model, quine, and causal-exclusion counterexamples, **(iii)** a stratified Friedman Tier-(ii) axiom architecture (**Eq. (1)**) backed by self-contained `S4H-TI` clauses, a ten-line Fitch derivation (**Appendix A**), AQFT split collars, and `A4 ⇒_phys A3` stratification (**Table 10**), **(iv)** an unmerged thirty-position cross-traditional map (**Table 4**) separating convergent structural patterns from genuine oppositions (`E1–E3`, *svasaṃvedana* vs. Candrakīrti, *sākṣin*, RBW), and **(v)** four conceptual falsification criteria (**C1–C4**) anchored to published baselines with zero empirical data collected. What remains deliberately unreduced are experiential qualia (**Chalmers 1995**), unformalizable ethical and ontological excess (**Levinas, Henry, Marion, Heidegger**), and complete first-order proof theory for `S4H-TI` (**Appendix A**).',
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
    axiomProfile: 'Formalized in §10 & Appendix A; Bohm outside E1 scope'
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
  { section: '§10', cutType: 'Bohr Pragmatic Cut', formalSeat: 'Classical reporting apparatus vs. quantum target', mathematicalStatus: 'Semantic prerequisite for unambiguous communicable outcomes', a3Mapping: 'Contextual A1 + A3 reporting partition' },
  { section: '§10', cutType: 'Von Neumann Process I Cut', formalSeat: 'Shift-invariant unitary boundary vs. Lüders update', mathematicalStatus: 'Movable Hilbert partition H_S ⊗ H_A | H_O', a3Mapping: 'Effective boundary between Ext_o and Σ_o' },
  { section: '§10 / App. A', cutType: 'Doplicher–Longo Split Cut', formalSeat: 'Massive QFT collar M(O₁) ⊊ N ⊊ M(O₂)′ (non-unique N)', mathematicalStatus: 'Nuclearity restores intermediate Type I memory factor', a3Mapping: 'Separates mathematical N from A3 register hypothesis' }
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
  { structuralCriterion: 'Situational Horizon (A1)', husserlPhenom: 'Nullpunkt & Abschattungen', rovelliRqm: 'State relative to subsystem O', autopoiesisBio: 'Sensorimotor cognitive niche', fiberBundleFormal: 'Bounded Horizon H_o (§10, App. A)' },
  { structuralCriterion: 'Frame Parity (A2)', husserlPhenom: 'Paarung concordance', rovelliRqm: 'Cross-Perspective Links', autopoiesisBio: 'Structural coupling', fiberBundleFormal: 'Equiv_inv (ΔP_TV bounded)' },
  { structuralCriterion: 'Demarcation Cut (A3)', husserlPhenom: 'Chiasmic boundary fold', rovelliRqm: 'Effective Type I split collar N', autopoiesisBio: 'Autopoietic membrane B_o', fiberBundleFormal: 'Atomic register Σ_o (A4 ⇒_phys A3)' },
  { structuralCriterion: 'Thick Self-Update (A4)', husserlPhenom: 'Retention–impression–protention', rovelliRqm: 'Stable decohered record update', autopoiesisBio: 'Metabolic cycle duration', fiberBundleFormal: 'Σ_tot > 0 & τ_⊥ > 0' }
];

export const TABLE_8_1_TESTABLE_CORRELATION = [
  { channel: 'Criterion C1 · Contextuality & LF (A1)', targetObservable: 'CH/CHSH joint (η, V) feasibility (η > 2/3 non-max; η²V > 1/√2 max)', predictedSignal: 'Refutes local non-contextual ¬AOE hidden variables; Bohm matches QM', nullConsequence: 'Non-violation under verified η, V loop-closure challenges contextuality assumptions' },
  { channel: 'Criterion C2 · Covariant Parity (A2)', targetObservable: 'Normalized cross-station outcome divergence ΔP_TV across moving frames', predictedSignal: 'Covariant agreement ΔP_TV ≤ 0.02 calibration budget', nullConsequence: 'Reproducible ΔP_TV ≥ 0.05 skew signals preferred-frame breakdown' },
  { channel: 'Criterion C3 · Collar Screening (A3)', targetObservable: 'Mutual information I(μ : η | B_o) attenuation vs. macroscopic separation d_B', predictedSignal: 'Exponential isolation over λ_scr, decoupling persistent pointer Σ_o', nullConsequence: 'Unscreened bulk coupling challenges local hardware isolation' },
  { channel: 'Criterion C4 · Psychophysical TBW vs. Nulls (A4)', targetObservable: 'Multisensory TBW (~100–300 ms) vs. TOJ (~20–50 ms) & 10⁻¹⁸ optical / ~10 ns PTA', predictedSignal: 'Neural cortical binding horizon 10⁷ slower than relativistic clock nulls', nullConsequence: 'Coherent change discrimination as Δt → 0 would refute A4 thick-now threshold' }
];

export const SYNTHESE_SYMBOL_GLOSSARY: SyntheseSymbolEntry[] = [
  { symbol: 'Obs_ep / Obs_phys / Obs_bio', name: 'Observer Typology', domain: 'Ch. 1 (§1)', definition: 'Epistemic subject, physical transducer (Def. 1), and autopoietic organism.' },
  { symbol: 'NSOE (Def. 2)', name: 'Non-Simultaneous Exclusion', domain: 'Ch. 1 (§1)', definition: 'Active transition Trans_o(I_now) cannot simultaneously appear exhaustively in Σ_o(t₂).' },
  { symbol: 'rep(o)', name: 'Mediated Self-Representation', domain: 'Ch. 1 (§1)', definition: 'Mirror image, code dump, or retrospective trace numerically distinct from live active transition.' },
  { symbol: 'A1–A4', name: 'Tier-(ii) Principles', domain: 'Ch. 1 (§3)', definition: 'Immanence (A1), Parity (A2), Screening Cut (A3), and Asymmetric Thick Update (A4).' },
  { symbol: 'A4 ⇒_phys A3', name: 'Physical Stratification', domain: 'Ch. 5 (§13)', definition: 'Persistent thermodynamic update recording physically presupposes localized discrete register boundaries.' },
  { symbol: 'E1–E3 (Exclusions)', name: 'Scope Exclusions', domain: 'Ch. 1–2', definition: 'Ontological clearing/Bohm (E1), Levinasian ethical Face (E2), and Marion saturation (E3).' },
  { symbol: 'Σ_Obs', name: 'Invariant Target Category', domain: 'Ch. 5 (§12)', definition: 'Category receiving structural-indexing functors F_C from Phen, Quant, and Sys.' }
];

export const SYNTHESE_GLOSSARY: SyntheseGlossaryTerm[] = [
  { term: 'Non-Simultaneous Operational Exclusion (NSOE)', acronym: 'Def. 2', definition: 'The structural constraint barring an observer’s currently executing register-update transition Trans_o(I_now) from appearing exhaustively inside its concurrent output array, while permitting partial or retrospective self-models rep(o).' },
  { term: 'Pre-Axiomatic Physical Observer', acronym: 'Def. 1', definition: 'A subsystem maintaining D_TV ≥ δ distinguishable transitions across t₁ < t₂ with retrievable persistence—intentionally omitting A2 peer parity.' },
  { term: 'Friedman Tier-(ii) Constitutive Principle', acronym: 'Friedman 2001', definition: 'A revisable coordinating principle defining what counts as empirically testable observation, analogous to Einsteinian relativity replacing Newtonian inertial frames.' },
  { term: 'Phenomenal Transparency vs. NSOE', acronym: 'Metzinger 2003', definition: 'Metzinger attributes opacity to contingent neurobiology; NSOE argues structural exclusion holds for any bounded physical register.' },
  { term: 'Physical Presupposition (A4 ⇒_phys A3)', acronym: 'Ch. 5 (§13)', definition: 'Replacement for four-axiom logical minimality reflecting that entropy-exporting trajectory records require localized memory registers.' },
  { term: 'Strict Actualist Falsity (S4H-TI)', acronym: 'App. A (§10)', definition: 'Semantic clause evaluating atomic predications as false whenever witnesses lie outside world domain D(w), blocking Barcan and Converse Barcan derivations.' }
];

export const SYNTHESE_APPENDICES: SyntheseAppendix[] = [
  {
    letter: 'A',
    title: 'Actualist S4H-TI Semantics, Conditional Regress Proof, Duality Bounds & Countermodels',
    summary: 'Self-contained formal appendix specifying varying-domain hybrid S4H-TI model clauses, Strict Actualist Falsity BF/CBF blocking, the ten-line Fitch Conditional Regress derivation (Theorem 1), Helstrom–Englert duality and quantum speed limits (Theorems 2a–2b), Doplicher–Longo vs. Fewster–Verch AQFT qualifications, audited countermodels M_~A1..M_~A4, and Open Conjecture 1.',
    paragraphs: [
      '### 1. Varying-Domain Hybrid S4H-TI Semantics & BF/CBF Blocking\nLet an actualist hybrid modal–interval model be `M = ⟨W, R, U, D, T, τ, V⟩` (**Fitting & Mendelsohn 1998; Blackburn 2001; Areces & ten Cate 2007**), where `(W, R)` is a non-empty partially ordered frame (`R` reflexive, antisymmetric, and transitive enforcing `@_i □(◇i → i)`), `D : W → ℘(U)` assigns non-monotonic context-specific actual domains with existence predicate `E(o) ⇔ o ∈ D(w)`, `τ : W → Int(T)` maps states to closed **Allen (1983)** intervals obeying **Nebel & Bürckert (1995)** tractability (`Overlaps(Ret_o, I_now)`, `Meets(I_now, Prot_o)`), and valuation `V` satisfies **Strict Actualist Falsity**: `M, w ⊨ P(t₁,…,t_n)` holds only if all `t_k ∈ D(w)`. Because `D(w)` need not increase monotonically along `R` (`M_~A3` / domain contraction `w₀ R w₁` with `D(w₀) ≠ D(w₁)`), both the Barcan Formula (`∀x□φ → □∀xφ`) and Converse Barcan Formula (`□∀xφ → ∀x□φ`) fail cleanly. **Open Conjecture 1:** While sound finite-witness Kripke countermodels (`Table 10`) are verified deterministically, complete first-order proof theory and decidability boundaries for full hybrid `S4H-TI` with interval anchors remain open.',
      '### 2. Countermodels M_~A1..M_~A4, Duality Bounds, and Scope Boundaries\n**Table 10** exhibits four partial-order S4 models establishing that `{A1, A2, A4}` are mutually independent while **`A4 ⇒_phys A3`** holds as a physical presupposition in persistent dissipative/AQFT register models (`M_~A3`). In continuum quantum field theory, local causal-diamond algebras `M(O)` are hyperfinite Type III₁ factors (**Takesaki 1970; Connes 1973; Haagerup 1987; Reeh & Schlieder 1961; Roos 1970; Summers 1990**). Whereas **Fewster & Verch (2020)** and **Buchholz & Verch (1995)** analyze scattering probes directly on Type III₁ without atomic projectors, localized persistent registers invoke nuclear split inclusions `M(O₁) ⊊ N ⊊ M(O₂)′` (**Doplicher & Longo 1984; Buchholz & Wichmann 1986; Buchholz, D’Antoni & Fredenhagen 1987**) incurring `D² + V² ≤ 1` (**Helstrom 1976; Englert 1996**) and finite orthogonalization speed limits `τ_⊥ ≥ max(πħ/2ΔE, πħ/2(E−E₀))` (**Mandelstam & Tamm 1945; Margolus & Levitin 1998; Seifert 2012**). Finite-witness TypeScript `node:test` suites verify Kripke truth assignments, BF/CBF blocking, Helstrom–Englert bounds, and Allen interval closures cleanly as sanity checks without claiming mechanized theorem proving.'
    ],
    fitchProofLines: [
      '01 | ∀o∀o′ (SynPresup(o, o′) → Prior(o′, o) ∧ Observer(o′))      [Premise P1: Synthesis Presupposition Rule]',
      '02 | ∀x∀y∀z (Prior(x,y) ∧ Prior(y,z) → Prior(x,z)) ∧ ∀x ¬Prior(x,x) [Premise P2: Strict Partial Order]',
      '03 | WF(Prior)  (No infinite descending chain … Prior(o₂,o₁) Prior(o₁,o₀)) [Premise P3: Finite Well-Foundedness]',
      '04 | ∀o (GlobalSelfRep(o) → ∃o′ [Prior(o′,o) ∧ GlobalSelfRep(o′)]) [Premise P4: Live Register Self-Encoding Clause]',
      '05 |   | o₀ ∈ D(w) ∧ GlobalSelfRep(o₀)                           [Assumption for Reductio: ¬A1 Witness]',
      '06 |   | ∃o₁ [Prior(o₁, o₀) ∧ GlobalSelfRep(o₁)]                 [∀E, →E: 04, 05]',
      '07 |   | o₁ ≠ o₀ ∧ Prior(o₁, o₀) ∧ GlobalSelfRep(o₁)             [∃E + Irreflexivity 02]',
      '08 |   | Inductively: ∀k ∈ ℕ ∃o_{k+1} [Prior(o_{k+1}, o_k) ∧ …]  [Repeated ∀E, →E on 04]',
      '09 |   | Infinite strictly descending Prior-chain contradicts WF  [Contradiction ⊥: 03, 08]',
      '10 | ¬∃o₀ (o₀ ∈ D(w) ∧ GlobalSelfRep(o₀))                        [¬I: 05–09 (Theorem 1 · Conditional Regress)]'
    ],
    equations: [
      {
        label: '(A.1)',
        unicodeHtml: 'M<sub>~A1</sub>: (F,T,T,T)  ;  M<sub>~A2</sub>: (T,F,T,T)  ;  M<sub>~A3</sub>: (T,T,F,F)  ;  M<sub>~A4</sub>: (T,T,T,F)',
        caption: 'Stratification profile showing {A1, A2, A4} mutual independence alongside A4 ⇒_phys A3 in M_~A3.',
        plainMeaning: 'Separates logical independence among A1, A2, and A4 from physical dependence of persistent temporal recording on bounded split cuts.'
      },
      {
        label: '(A.2)',
        unicodeHtml: 'D = 2P<sub>succ</sub> − 1 ,   D² + V² ≤ 1 ,   τ<sub>⊥</sub> ≥ max( πℏ / 2ΔE , πℏ / 2(E − E<sub>0</sub>) ) &gt; 0',
        caption: 'Helstrom–Englert split-register duality penalty (Theorem 2a) and quantum speed-limit floor (Theorem 2b).',
        plainMeaning: 'Sharp path discrimination degrades phase interference visibility and requires strictly positive energy-bounded evolution time.'
      }
    ],
    theoremBoxes: [
      {
        kind: 'Theorem',
        number: 'A.1',
        title: 'Conditional Regress, Actualist Domain Independence & Scope Boundaries (E1–E3)',
        statement: 'Under P1–P4 in actualist S4H-TI frames, exhaustive concurrent self-representation yields contradiction (Theorem 1). Finite countermodels establish {A1, A2, A4} independence and A4 ⇒_phys A3, while Heideggerian clearing/Bohm (E1), Levinas ethical asymmetry (E2), and Marion saturation (E3) remain outside Dom(Σ_Obs).',
        proofSteps: [
          '1. Ten-line Fitch proof (lines 01–10 above) derives ¬GlobalSelfRep conditionally without informal circularity.',
          '2. Solitary Witness M_~A2 satisfies Def. 1 without A2 parity, showing A2 is non-analytic.',
          '3. Removing Type I split collars in M_~A3 disables both A3 and persistent A4 updates.'
        ],
        sourceNote: 'Complete within this standalone manuscript; first-order S4H-TI completeness remains open (Open Conjecture 1).'
      }
    ],
    refereeObjections: [
      {
        objection: 'Objection R1 (Temporal-Parts / Stage-Theory Dismissal): On four-dimensionalist stage theory (Sider 2001), is NSOE merely the banal fact that stage o(t₂) is numerically distinct from o(t₁)?',
        reply: 'No. First, Breuer’s (1995) finite-capacity diagonalization forbids exact self-encoding within the single active stage I_now itself. Second, empirically I_now spans ~100–300 ms enclosing primary retention (Rep), yet the live cortical binding loop Trans_o(I_now) remains non-objectifiable concurrently.'
      },
      {
        objection: 'Objection R2 (Causal Exclusion & Panpsychism): Does assigning causal/epistemic roles to Obs_phys/Obs_ep introduce downward anti-physical causation (Kim 1998) or attribute consciousness to thermostats?',
        reply: 'Neither. Coarse-grained registers Σ_o supervene cleanly on microphysics without independent downward forces (Kim 1998), and Def. 1 (D_TV ≥ δ with τ_pers > 0) explicitly excludes passive non-retentive thermostats and unscreened micro-particles while remaining silent on qualia (Chalmers 1995).'
      },
      {
        objection: 'Objection R3 (Trivial Category Labelling): Is F_C : C → Σ_Obs anything more than relabelling four axioms?',
        reply: 'We embrace guarded moderation (§12): F_C functions as a structural-indexing functor rather than a reductive equivalence, deriving analytical leverage from non-fullness (blocking cross-level reductions) and covariant parity-flip invariance consistent with Esfeld & Lam (2008).'
      }
    ],
    reproducibilityLedger: [
      { checkpoint: 'Def. 1 Non-Circularity', formula: 'D_TV ≥ δ across t₁ < t₂ (no A2)', referenceConstants: 'M_~A2 solitary observer witness', computedOutput: 'A2 confirmed non-analytic' },
      { checkpoint: 'Stratification Profile', formula: 'A4 ⇒_phys A3 (retract minimality)', referenceConstants: 'M_~A1..M_~A4 (4-model suite)', computedOutput: '{A1, A2, A4} independent; M_~A3 drops A3∧A4' },
      { checkpoint: 'Duality & Speed Limit', formula: 'D² + V² ≤ 1 ; τ_⊥ ≥ πħ/(2ΔE)', referenceConstants: 'P_succ = 0.85 ⇒ D = 0.700, V ≤ 0.714; P_succ = 0.50 ⇒ V ≤ 1.000', computedOutput: 'Verified Helstrom–Englert duality & speed limit' }
    ]
  },
  {
    letter: 'B',
    title: 'Manuscript Concordance, Concept-to-Criterion Ledger & Methodological Honesty',
    summary: 'Self-contained concordance aligning philosophical chapters (§§1–14), formal derivations (Appendix A), and conceptual empirical criteria (C1–C4), accompanied by explicit non-collection and boundary disclosures.',
    paragraphs: [
      '### 1. Standalone Manuscript Concordance & Non-Collection Disclosure\nThis manuscript presents a **completely self-contained argument for *Synthese*** without relying on external companion texts. Chapters 1–3 (**§§1–9**) establish Definitions 1–2 (`NSOE`), address analytic self-models, illusionism, causal exclusion, skepticism, Continental phenomenology (`E1–E3`), Indian/Daoist reflexivity (Dignāga vs. Candrakīrti), and feminist/social standpoint epistemology. Chapters 4–6 (**§§10–14**) integrate varying-domain `S4H-TI` semantics, AQFT nuclearity split collars, Helstrom–Englert duality, quantum reference frames (`¬AOE`), conceptual empirical criteria (**C1–C4**), autopoiesis and structural realism (`F_C : C → Σ_Obs`), and the retraction of four-axiom logical minimality (**`A4 ⇒_phys A3`**, **Table 10**), supported in full by **Appendix A**.',
      '**Empirical Honesty Statement:** Zero new laboratory, clinical, or survey data were collected or re-analyzed for this study. Conceptual Criteria **C1–C4** (§11, Tables 7 & 14–15) map abstract **Tier-(ii)** principles onto published experimental baselines (**Eberhard 1993; Stefanov et al. 2002; Salart et al. 2008; Bancal et al. 2012; Zurek 2003; Pöppel 1997; Love et al. 2013**) solely to verify principled falsifiability, not to report newly acquired measurements.'
    ],
    equations: [
      {
        label: '(B.1)',
        unicodeHtml: 'Philosophy (§§1–9, 12–14)  ↔  Formal S4H-TI & AQFT (§10, App. A)  ↔  Conceptual Criteria C1–C4 (§11, Tables 7 & 14–15)',
        caption: 'Tripartite internal structure unifying philosophical inquiry, formal semantics, and conceptual falsifiability in one standalone article.',
        plainMeaning: 'Conceptual analysis, modal/quantum rigor, and published empirical benchmarks operate cleanly inside one self-contained manuscript.'
      }
    ],
    reproducibilityLedger: [
      { checkpoint: 'Philosophical Core (§§1–9, 14)', formula: 'Def. 1–2, NSOE, Mind, Phenom., Asian, OSR', referenceConstants: 'Ch. 1–3 & 6 (~5,900 words core philosophy)', computedOutput: 'Self-model, skepticism & E1–E3 boundaries' },
      { checkpoint: 'Formal & Physical Bridge (§10, §12–13, App. A)', formula: 'S4H-TI, Fitch Thm 1, Split Collar, D²+V²≤1', referenceConstants: 'Full clauses, 10-line Fitch proof, Table 10', computedOutput: 'Independent {A1,A2,A4}; A4 ⇒_phys A3' },
      { checkpoint: 'Conceptual Criteria C1–C4 (§11, App. B)', formula: 'C1 contextuality · C2 parity · C3 collar · C4 TBW', referenceConstants: 'Zero new data collected; published baselines only', computedOutput: 'Principled Tier-(ii) falsifiability without IRB/data overclaim' }
    ]
  }
];

// Standalone Bibliography filtered 1-to-1 via getPaperReferences('paper-1') for exact inline citation parity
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
  { id: 66, citation: 'Frankish, K. (2016). Illusionism as a theory of consciousness. Journal of Consciousness Studies, 23(11–12), 11–39.' },
  { id: 67, citation: 'Frauchiger, D., & Renner, R. (2018). Quantum theory cannot consistently describe the use of itself. Nature Communications, 9, 3711. https://doi.org/10.1038/s41467-018-05739-8' },
  { id: 68, citation: 'Fricker, M. (2007). Epistemic injustice: Power and the ethics of knowing. Oxford University Press.' },
  { id: 69, citation: 'Friedman, M. (2001). Dynamics of reason. CSLI Publications.' },
  { id: 70, citation: 'Friedman, M. (2008). Space, time, and geometry: Relativized a priori principles in physical theory. In M. Carrier, D. Howard, & J. Kourany (Eds.), The challenge of the social and the pressure of practice (pp. 221–240). University of Pittsburgh Press.' },
  { id: 71, citation: 'Friston, K. (2013). Life as we know it. Journal of the Royal Society Interface, 10(86), 20130475. https://doi.org/10.1098/rsif.2013.0475' },
  { id: 72, citation: 'Fuchs, C. A., & Schack, R. (2013). Quantum-Bayesian coherence. Reviews of Modern Physics, 85(4), 1693–1715. https://doi.org/10.1103/RevModPhys.85.1693' },
  { id: 73, citation: 'Fuchs, C. A., & van de Graaf, J. (1999). Cryptographic distinguishability measures for quantum-mechanical states. IEEE Transactions on Information Theory, 45(4), 1216–1227. https://doi.org/10.1109/18.761271' },
  { id: 74, citation: 'Gallagher, S. (2000). Philosophical conceptions of the self: Implications for cognitive science. Trends in Cognitive Sciences, 4(1), 14–21. https://doi.org/10.1016/S1364-6613(99)01417-5' },
  { id: 75, citation: 'Gallagher, S., & Zahavi, D. (2021). The phenomenological mind (3rd ed.). Routledge.' },
  { id: 76, citation: 'Garfield, J. L. (1995). The fundamental wisdom of the Middle Way: Nāgārjuna’s Mūlamadhyamakakārikā. Oxford University Press.' },
  { id: 77, citation: 'Ghirardi, G. C., Rimini, A., & Weber, T. (1986). Unified dynamics for microscopic and macroscopic systems. Physical Review D, 34(2), 470–491. https://doi.org/10.1103/PhysRevD.34.470' },
  { id: 78, citation: 'Greenberger, D. M., & Yasin, A. (1988). Simultaneous wave and particle knowledge in a neutron interferometer. Physics Letters A, 128(8), 391–394. https://doi.org/10.1016/0375-9601(88)90114-4' },
  { id: 79, citation: 'Haagerup, U. (1987). Connes’ bicentralizer problem and uniqueness of the injective factor of type III₁. Acta Mathematica, 158, 95–148. https://doi.org/10.1007/BF02392257' },
  { id: 80, citation: 'Haraway, D. (1988). Situated knowledges: The science question in feminism and the privilege of partial perspective. Feminist Studies, 14(3), 575–599. https://doi.org/10.2307/3178066' },
  { id: 81, citation: 'Harding, S. (1991). Whose science? Whose knowledge? Thinking from women’s lives. Cornell University Press.' },
  { id: 82, citation: 'Healey, R. (2022). Securing the objectivity of relative facts in the quantum world. Foundations of Physics, 52(4), 88. https://doi.org/10.1007/s10701-022-00603-8' },
  { id: 83, citation: 'Heidegger, M. (1927/1962). Being and time (Sein und Zeit; J. Macquarrie & E. Robinson, Trans.). Harper & Row.' },
  { id: 84, citation: 'Heidegger, M. (1987/2001). Zollikon seminars (M. Boss, Ed.). Northwestern University Press.' },
  { id: 85, citation: 'Helstrom, C. W. (1976). Quantum detection and estimation theory. Academic Press.' },
  { id: 86, citation: 'Henry, M. (1963/1973). The essence of manifestation (G. Etzkorn, Trans.). Nijhoff.' },
  { id: 87, citation: 'Husserl, E. (1900–1901/2001). Logical investigations (Vol. 2, Inv. V; J. N. Findlay, Trans.). Routledge.' },
  { id: 88, citation: 'Husserl, E. (1913/2014). Ideas for a pure phenomenology and phenomenological philosophy: First book (§57, Hua III/1; D. O. Dahlstrom, Trans.). Hackett.' },
  { id: 89, citation: 'Husserl, E. (1931/1960). Cartesian meditations (§§49–58, Hua I; D. Cairns, Trans.). Nijhoff.' },
  { id: 90, citation: 'Husserl, E. (1966/1991). On the phenomenology of the consciousness of internal time (Hua X; J. B. Brough, Trans.). Kluwer.' },
  { id: 91, citation: 'Husserl, E. (2001). Die Bernauer Manuskripte über das Zeitbewusstsein (1917/18, Hua XXXIII). Kluwer.' },
  { id: 92, citation: 'Jaeger, G., Shimony, A., & Vaidman, L. (1995). Two interferometric complementarities. Physical Review A, 51(1), 54–67. https://doi.org/10.1103/PhysRevA.51.54' },
  { id: 93, citation: 'Kant, I. (1781/1787/1998). Critique of pure reason (P. Guyer & A. W. Wood, Trans.). Cambridge University Press.' },
  { id: 94, citation: 'Kellner, B. (2010). Self-awareness (svasaṃvedana) in Dignāga’s Pramāṇasamuccaya and -vṛtti. Journal of Indian Philosophy, 38(3), 203–231. https://doi.org/10.1007/s10781-010-9091-y' },
  { id: 95, citation: 'Kim, J. (1998). Mind in a physical world: An essay on the mind-body problem and mental causation. MIT Press.' },
  { id: 96, citation: 'Kirchhoff, M., Parr, T., Palacios, E., Friston, K., & Kiverstein, J. (2018). Markov blankets and life: Entropy, boundaries, and the free energy principle. Journal of the Royal Society Interface, 15(138), 20170792. https://doi.org/10.1098/rsif.2017.0792' },
  { id: 97, citation: 'Kleene, S. C. (1938). On notation for ordinal numbers. Journal of Symbolic Logic, 3(4), 150–155. https://doi.org/10.2307/2267778' },
  { id: 98, citation: 'Kriegel, U. (2009). Subjective consciousness: A self-representational theory. Oxford University Press.' },
  { id: 99, citation: 'Lacan, J. (1966/2006). Écrits (B. Fink, Trans.). W. W. Norton.' },
  { id: 100, citation: 'Lacan, J. (1973/1978). The four fundamental concepts of psychoanalysis (Book XI; A. Sheridan, Trans.). W. W. Norton.' },
  { id: 101, citation: 'Ladyman, J., & Ross, D. (2007). Every thing must go: Metaphysics naturalized. Oxford University Press.' },
  { id: 102, citation: 'Lazarovici, D., & Hubert, M. (2019). How quantum mechanics can consistently describe the use of itself. Scientific Reports, 9, 470. https://doi.org/10.1038/s41598-018-37535-1' },
  { id: 103, citation: 'Legrand, D. (2006). The bodily self: The sensori-motor roots of pre-reflective self-consciousness. Phenomenology and the Cognitive Sciences, 5(1), 89–118. https://doi.org/10.1007/s11097-005-9015-6' },
  { id: 104, citation: 'Levinas, E. (1961/1969). Totality and infinity (A. Lingis, Trans.). Duquesne University Press.' },
  { id: 105, citation: 'Levinas, E. (1974/1981). Otherwise than being, or beyond essence (A. Lingis, Trans.). Nijhoff.' },
  { id: 106, citation: 'Lewis, D. (1979). Attitudes de dicto and de se. Philosophical Review, 88(4), 513–543. https://doi.org/10.2307/2184843' },
  { id: 107, citation: 'Longino, H. E. (1990). Science as social knowledge: Values and objectivity in scientific inquiry. Princeton University Press.' },
  { id: 108, citation: 'Longuenesse, B. (1998). Kant and the capacity to judge. Princeton University Press.' },
  { id: 109, citation: 'Love, S. A., Petrini, K., Cheng, A., & Pollick, F. E. (2013). A psychophysical investigation of differences between synchrony and temporal order judgments. PLoS ONE, 8(1), e54798. https://doi.org/10.1371/journal.pone.0054798' },
  { id: 110, citation: 'Luhmann, N. (1995). Social systems (J. Bednarz Jr., Trans.). Stanford University Press.' },
  { id: 111, citation: 'Mac Lane, S. (1998). Categories for the working mathematician (2nd ed.). Springer.' },
  { id: 112, citation: 'Mandelstam, L., & Tamm, I. (1945). The uncertainty relation between energy and time in nonrelativistic quantum mechanics. Journal of Physics (USSR), 9, 249–254.' },
  { id: 113, citation: 'Margolus, N., & Levitin, L. B. (1998). The maximum speed of dynamical evolution. Physica D, 120(1–2), 188–195. https://doi.org/10.1016/S0167-2789(98)00054-2' },
  { id: 114, citation: 'Marion, J.-L. (1997/2002). Being given: Toward a phenomenology of givenness (J. L. Kosky, Trans.). Stanford University Press.' },
  { id: 115, citation: 'Maturana, H. R., & Varela, F. J. (1980). Autopoiesis and cognition: The realization of the living. Reidel.' },
  { id: 116, citation: 'Merleau-Ponty, M. (1945/2012). Phenomenology of perception (D. A. Landes, Trans.). Routledge.' },
  { id: 117, citation: 'Merleau-Ponty, M. (1964/1968). The visible and the invisible (A. Lingis, Trans.). Northwestern University Press.' },
  { id: 118, citation: 'Metzinger, T. (2003). Being no one: The self-model theory of subjectivity. MIT Press.' },
  { id: 119, citation: 'Muciño, R., Okon, E., & Sudarsky, D. (2022). Assessing relational quantum mechanics. Synthese, 200(5), 399. https://doi.org/10.1007/s11229-022-03886-6' },
  { id: 120, citation: 'Nagel, T. (1986). The view from nowhere. Oxford University Press.' },
  { id: 121, citation: 'Nancy, J.-L. (1996/2000). Being singular plural (R. D. Richardson & A. E. O’Byrne, Trans.). Stanford University Press.' },
  { id: 122, citation: 'Nebel, B., & Bürckert, H.-J. (1995). Reasoning about temporal relations: A maximal tractable subclass of Allen’s interval algebra. Journal of the ACM, 42(1), 43–66. https://doi.org/10.1145/200836.200848' },
  { id: 123, citation: 'Noë, A. (2004). Action in perception. MIT Press.' },
  { id: 124, citation: 'Parfit, D. (1984). Reasons and persons. Oxford University Press.' },
  { id: 125, citation: 'Parrondo, J. M. R., Horowitz, J. M., & Sagawa, T. (2015). Thermodynamics of information. Nature Physics, 11(2), 131–139. https://doi.org/10.1038/nphys3230' },
  { id: 126, citation: 'Perry, J. (1979). The problem of the essential indexical. Noûs, 13(1), 3–21. https://doi.org/10.2307/2214792' },
  { id: 127, citation: 'Pienaar, J. (2021). A quintet of quandaries: Five no-go theorems for relational quantum mechanics. Foundations of Physics, 51(5), 97. https://doi.org/10.1007/s10701-021-00500-6' },
  { id: 128, citation: 'Pöppel, E. (1997). A hierarchical model of temporal perception. Trends in Cognitive Sciences, 1(2), 56–61. https://doi.org/10.1016/S1364-6613(97)01008-5' },
  { id: 129, citation: 'Pöppel, E. (2009). Pre-semantically defined temporal windows for cognitive processing. Philosophical Transactions of the Royal Society B, 364(1525), 1887–1896. https://doi.org/10.1098/rstb.2009.0015' },
  { id: 130, citation: 'Price, H. (1996). Time’s arrow and Archimedes’ point. Oxford University Press.' },
  { id: 131, citation: 'Putnam, H. (1981). Reason, truth and history. Cambridge University Press.' },
  { id: 132, citation: 'Quine, W. V. O. (1951). Two dogmas of empiricism. Philosophical Review, 60(1), 20–43. https://doi.org/10.2307/2181906' },
  { id: 133, citation: 'Reeh, H., & Schlieder, S. (1961). Bemerkungen zur Unitäräquivalenz von Lorentzinvarianten Feldern. Il Nuovo Cimento, 22(5), 1051–1068. https://doi.org/10.1007/BF02787889' },
  { id: 134, citation: 'Roos, H. (1970). Independence of local algebras in quantum field theory. Communications in Mathematical Physics, 16(3), 238–246. https://doi.org/10.1007/BF01646790' },
  { id: 135, citation: 'Rosenthal, D. M. (2005). Consciousness and mind. Oxford University Press.' },
  { id: 136, citation: 'Rovelli, C. (1996). Relational quantum mechanics. International Journal of Theoretical Physics, 35(8), 1637–1678. https://doi.org/10.1007/BF02302261' },
  { id: 137, citation: 'Rovelli, C. (2021). Helgoland: Making sense of the quantum revolution. Riverhead Books.' },
  { id: 138, citation: 'Salart, D., Baas, A., Branciard, C., Gisin, N., & Zbinden, H. (2008). Testing the speed of “spooky action at a distance”. Nature, 454(7206), 861–864. https://doi.org/10.1038/nature07121' },
  { id: 139, citation: 'Sartre, J.-P. (1936/1957). The transcendence of the ego (F. Williams & R. Kirkpatrick, Trans.). Noonday Press.' },
  { id: 140, citation: 'Schwitzgebel, E. (2008). The unreliability of naive introspection. Philosophical Review, 117(2), 245–273. https://doi.org/10.1215/00318108-2007-037' },
  { id: 141, citation: 'Seifert, U. (2012). Stochastic thermodynamics, fluctuation theorems and molecular machines. Reports on Progress in Physics, 75(12), 126001. https://doi.org/10.1088/0034-4885/75/12/126001' },
  { id: 142, citation: 'Shoemaker, S. (1968). Self-reference and self-awareness. Journal of Philosophy, 65(19), 555–567. https://doi.org/10.2307/2024121' },
  { id: 143, citation: 'Sider, T. (2001). Four-dimensionalism: An ontology of persistence and time. Oxford University Press.' },
  { id: 144, citation: 'Silberstein, M., Stuckey, W. M., & McDevitt, T. (2018). Beyond the dynamical universe. Oxford University Press.' },
  { id: 145, citation: 'Spencer-Brown, G. (1969). Laws of form. Allen & Unwin.' },
  { id: 146, citation: 'Stefanov, A., Zbinden, H., Gisin, N., & Suarez, A. (2002). Quantum correlations with spacelike separated beam splitters in motion. Physical Review Letters, 88(12), 120404. https://doi.org/10.1103/PhysRevLett.88.120404' },
  { id: 147, citation: 'Strawson, G. (2006). Realistic monism: Why physicalism entails panpsychism. Journal of Consciousness Studies, 13(10–11), 3–31.' },
  { id: 148, citation: 'Strawson, G. (2009). Selves: An essay in revisionary metaphysics. Oxford University Press.' },
  { id: 149, citation: 'Strawson, P. F. (1966). The bounds of sense: An essay on Kant’s Critique of Pure Reason. Methuen.' },
  { id: 150, citation: 'Summers, S. J. (1990). On the independence of local algebras in quantum field theory. Reviews in Mathematical Physics, 2(2), 201–247. https://doi.org/10.1142/S0129055X90000090' },
  { id: 151, citation: 'Takesaki, M. (1970). Tomita’s theory of modular Hilbert algebras and its applications. Springer.' },
  { id: 152, citation: 'Thompson, E. (2020). Why I am not a Buddhist. Yale University Press.' },
  { id: 153, citation: 'Turing, A. M. (1936). On computable numbers, with an application to the Entscheidungsproblem. Proceedings of the London Mathematical Society, 42(2), 230–265.' },
  { id: 154, citation: 'van Fraassen, B. C. (2008). Scientific representation: Paradoxes of perspective. Oxford University Press.' },
  { id: 155, citation: 'van Wassenhove, V., Grant, K. W., & Poeppel, D. (2007). Temporal window of integration in auditory-visual speech perception. Neuropsychologia, 45(3), 598–607. https://doi.org/10.1016/j.neuropsychologia.2006.01.001' },
  { id: 156, citation: 'Varela, F. J. (1999). The specious present: A neurophenomenology of time consciousness. In J. Petitot et al. (Eds.), Naturalizing phenomenology (pp. 266–314). Stanford University Press.' },
  { id: 157, citation: 'von Foerster, H. (1981). Observing systems. Intersystems Publications.' },
  { id: 158, citation: 'von Neumann, J. (1932/1955). Mathematical foundations of quantum mechanics (R. T. Beyer, Trans.). Princeton University Press.' },
  { id: 159, citation: 'Wallace, D. (2010). Gravity, entropy, and cosmology: In search of clarity. British Journal for the Philosophy of Science, 61(3), 513–540. https://doi.org/10.1093/bjps/axp048' },
  { id: 160, citation: 'Wallace, D. (2012). The emergent multiverse: Quantum theory according to the Everett interpretation. Oxford University Press.' },
  { id: 161, citation: 'Westerhoff, J. (2009). Nāgārjuna’s Madhyamaka: A philosophical introduction. Oxford University Press.' },
  { id: 162, citation: 'Williford, K. (2006). The self-representational structure of consciousness. In U. Kriegel & K. Williford (Eds.), Self-representational approaches to consciousness (pp. 111–142). MIT Press.' },
  { id: 163, citation: 'Wiseman, H. M., Cavalcanti, E. G., & Rieffel, E. G. (2023). The “thoughtful” Local Friendliness no-go theorem: A prospective experiment with new assumptions to suit. Quantum, 7, 1112. https://doi.org/10.22331/q-2023-09-14-1112' },
  { id: 164, citation: 'Wittgenstein, L. (1921/1922). Tractatus logico-philosophicus (C. K. Ogden, Trans.). Kegan Paul.' },
  { id: 165, citation: 'Wittmann, M. (2011). Moments in time. Frontiers in Integrative Neuroscience, 5, 66. https://doi.org/10.3389/fnint.2011.00066' },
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
    const years = yearMatch[1].match(/\d{4}[a-z]?|\b\d{3}\s*(?:BCE|CE)/gi) || [];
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
