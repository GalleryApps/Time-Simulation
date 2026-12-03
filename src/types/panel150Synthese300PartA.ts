/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * 150-Expert Synthese Publishability & Multi-Level Proof Stress-Test Panel
 * Part A: Sub-Panels SYN-SP01 .. SYN-SP05 | Experts SYN150-001 .. SYN150-075 | Recs S300-001 .. S300-150
 * Strictly 2 critical recommendations per expert (75 x 2 = 150 recommendations in Part A).
 */

export type P150SynSubPanelId =
  | 'SYN-SP01'
  | 'SYN-SP02'
  | 'SYN-SP03'
  | 'SYN-SP04'
  | 'SYN-SP05'
  | 'SYN-SP06'
  | 'SYN-SP07'
  | 'SYN-SP08'
  | 'SYN-SP09'
  | 'SYN-SP10';

export type P150ProofLevel =
  | 'Level I · Operational & Hardware Limits'
  | 'Level II · Transcendental & Phenomenological Necessity'
  | 'Level III · Formal Modal-Temporal Logic (S4H-TI)'
  | 'Level IV · Physical, AQFT, Thermodynamic & Categorical Grounding'
  | 'Editorial · Synthese Journal, Blind PDF & Title Page';

export type P150RecPair = [
  critique: string,
  recommendation: string,
  verificationGate: string,
  appliedSurface: string,
  proofLevel?: P150ProofLevel
];

export interface P150ExpertSeed {
  expertId: string;
  subPanelId: P150SynSubPanelId;
  name: string;
  affiliation: string;
  specialty: string;
  scoreBefore: number;
  recs: [P150RecPair, P150RecPair];
}

export interface P150SubPanelMeta {
  id: P150SynSubPanelId;
  name: string;
  shortLabel: string;
  leadLevel: P150ProofLevel;
  focusScope: string;
}

export const P150_SYN_SUBPANEL_META: P150SubPanelMeta[] = [
  {
    id: 'SYN-SP01',
    name: 'Level I: Finite-Capacity Hardware, Diagonalization & Closed-Loop Def. 1',
    shortLabel: 'Hardware & Def. 1',
    leadLevel: 'Level I · Operational & Hardware Limits',
    focusScope: 'Theorem 1 non-triviality, k-buffer mux invariance, Chernoff delta/2 & trace exclusion'
  },
  {
    id: 'SYN-SP02',
    name: 'Level II: Analytic Self-Models, Phenomenal Transparency & Same-Order Dilemmas',
    shortLabel: 'Analytic Mind',
    leadLevel: 'Level II · Transcendental & Phenomenological Necessity',
    focusScope: 'Lemma 2.1 against Kriegel same-order awareness, Metzinger PSM, Zahavi, Rosenthal HOT'
  },
  {
    id: 'SYN-SP03',
    name: 'Level II–III: Friedman Relativized A Priori, Meta-Epistemology & Skepticism',
    shortLabel: 'Relativized A Priori',
    leadLevel: 'Level II · Transcendental & Phenomenological Necessity',
    focusScope: 'Theorem 1 vs Tier-(ii) A1–A3 separation, Quine holism, Putnam BIV & deictic locus'
  },
  {
    id: 'SYN-SP04',
    name: 'Level III: Formal Modal-Temporal Hybrid Logic (S4H-TI) & Actualism',
    shortLabel: 'Modal Logic S4H-TI',
    leadLevel: 'Level III · Formal Modal-Temporal Logic (S4H-TI)',
    focusScope: 'Partial-order soundness, Strict Actualist Falsity, BF/CBF blocking & M_~A1..M_~A3'
  },
  {
    id: 'SYN-SP05',
    name: 'Level II: Continental Phenomenology & Counter-Systematic Limits',
    shortLabel: 'Phenomenology',
    leadLevel: 'Level II · Transcendental & Phenomenological Necessity',
    focusScope: 'Kant apperception, Husserl Hua X retention challenge, Sartre, Merleau-Ponty & E1–E3'
  },
  {
    id: 'SYN-SP06',
    name: 'Level II: Comparative South/East Asian & Social/Standpoint Epistemology',
    shortLabel: 'Asian & Standpoint',
    leadLevel: 'Level II · Transcendental & Phenomenological Necessity',
    focusScope: 'Candrakirti vs Dignaga, Advaita saksin vs Zhuangzi, Harding/Longino/Fricker vs A2'
  },
  {
    id: 'SYN-SP07',
    name: 'Level IV: Quantum Foundations, AQFT Split Collars & Binary Duality',
    shortLabel: 'Quantum & AQFT',
    leadLevel: 'Level IV · Physical, AQFT, Thermodynamic & Categorical Grounding',
    focusScope: 'RQM stable facts, Local Friendliness, Fewster-Verch vs Doplicher-Longo & d=2 Englert'
  },
  {
    id: 'SYN-SP08',
    name: 'Level IV: Stochastic Thermodynamics, Neural Chronometry & Benchmarks C1–C4',
    shortLabel: 'Thermo & Benchmarks',
    leadLevel: 'Level IV · Physical, AQFT, Thermodynamic & Categorical Grounding',
    focusScope: 'Disentangled A3 tau_perp, Seifert ensemble average, Landauer reset, C1–C4 bounds'
  },
  {
    id: 'SYN-SP09',
    name: 'Level IV: Enactivism, Category Functors, OSR & Hard Problem Restraint',
    shortLabel: 'Enaction & OSR',
    leadLevel: 'Level IV · Physical, AQFT, Thermodynamic & Categorical Grounding',
    focusScope: 'Autopoiesis vs Friston blankets, non-full F_C -> Sigma_Obs, Moderate OSR & Chalmers'
  },
  {
    id: 'SYN-SP10',
    name: 'Synthese Editorial Compliance, Exports, Blind Copy & 2-Page Title Page PDF',
    shortLabel: 'Editorial & PDFs',
    leadLevel: 'Editorial · Synthese Journal, Blind PDF & Title Page',
    focusScope: 'Synthese formatting, zero leaks, 7-bit ASCII LaTeX, Blind PDF & strict 2-page Title Page'
  }
];

function mkPair(
  critique: string,
  recommendation: string,
  gate: string,
  surface: string,
  level?: P150ProofLevel
): P150RecPair {
  return [critique, recommendation, gate, surface, level];
}

export const P150_PART_A_EXPERTS: P150ExpertSeed[] = [
  // === SYN-SP01 (Experts 001–015) ===
  {
    expertId: 'SYN150-001',
    subPanelId: 'SYN-SP01',
    name: 'Prof. Albrecht König',
    affiliation: 'ETH Zürich',
    specialty: 'Subsystem State-Inference Limits',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Finite pigeonhole arguments risk reading as trivial if the joint domain is not partitioned into equivalence classes.',
        'Specify macro-equivalence distinguishability over E x Inside_o x Trans_o inside Theorem 1 and Lemma 1.1.',
        'Equivalent readout collisions verified in Theorem 1',
        'Section 1 (§1.2) Theorem 1 & App. A'
      ),
      mkPair(
        'Double-buffered hardware seems to capture a full transition unless the arbiter step itself is formalized.',
        'Prove invariance by induction across k alternating buffers via composite multiplexer map Trans_o^{(mux)}(I_now).',
        'Multi-buffer arbiter lag verified computationally',
        'Section 1 (§1.2), App. A & evaluateTheorem1MultiBuffer'
      )
    ]
  },
  {
    expertId: 'SYN150-002',
    subPanelId: 'SYN-SP01',
    name: 'Dr. Priya Ramanathan',
    affiliation: 'Indian Institute of Science, Bengaluru',
    specialty: 'Statistical Discrimination & Chernoff Bounds',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Threshold values delta and delta/2 appear arbitrary without an error-exponent derivation.',
        'Anchor delta and >= delta/2 explicitly to Helstrom single-shot discrimination P_succ = (1+D_TV)/2 and Chernoff bounds.',
        'P_succ(t2) >= 0.5 + delta/4 bound checked',
        'Section 1 (§1.1) & verifyMultiLevelProofArchitecture'
      ),
      mkPair(
        'Channel relaxation might leave passive minerals temporarily distinguishable above noise.',
        'Require closed-loop driven Reset : States(Sigma_o) -> rho_base alongside t2 - t1 >= tau_pers.',
        'Reset criterion isolates Obs_phys from Trace_phys',
        'Section 1 (§1.1) Def. 1 & Fig. 1'
      )
    ]
  },
  {
    expertId: 'SYN150-003',
    subPanelId: 'SYN-SP01',
    name: 'Prof. Henrik Lindholm',
    affiliation: 'Uppsala University',
    specialty: 'Four-Dimensionalism & Stage Metaphysics',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Four-dimensional stage theory lets a later stage represent an earlier stage completely.',
        'Concede faithful cross-temporal representation rep(o(t0)) inside o(t2) and prove NSOE collapses to intra-stage I_now lag.',
        'Stage-theory lag concession explicit in §1.3 & §14',
        'Section 1 (§1.3), Section 6 (§14) & App. A'
      ),
      mkPair(
        'Lossy compression must be distinguished cleanly from operational exclusion.',
        'Contrast benign lossy geometric self-models against Theorem 1 macro-equivalence collisions over concurrent transitions.',
        'Lossy vs Theorem 1 distinction isolated in §1.2',
        'Section 1 (§1.2) & Table 12'
      )
    ]
  },
  {
    expertId: 'SYN150-004',
    subPanelId: 'SYN-SP01',
    name: 'Dr. Matteo Ferretti',
    affiliation: 'Politecnico di Milano',
    specialty: 'Asynchronous Arbiter Logic',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Asynchronous handoff arbiters still consume internal latches that observers assume are transparent.',
        'Model arbitration latches explicitly inside State(Trans_o^{(mux)}) so k-buffer handoffs cannot self-monitor at zero lag.',
        'Latches accounted inside Trans_o^{(mux)}',
        'Section 1 (§1.2) & evaluateTheorem1MultiBuffer'
      ),
      mkPair(
        'Separating prior completed buffer writes from live dispatcher cycles needs an explicit timing interval.',
        'Bind the multiplexer collision to closed interval I_now = [t1, t2] with completion readout at t2.',
        'Closed interval [t1, t2] notation unified',
        'Section 1 (§1.2) & Table 13'
      )
    ]
  },
  {
    expertId: 'SYN150-005',
    subPanelId: 'SYN-SP01',
    name: 'Prof. Claire Beaulieu',
    affiliation: 'Sorbonne Université',
    specialty: 'Philosophy of Geology & Paleoclimatology',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Remanent magnetization in basalt satisfies static differential coupling across geological epochs.',
        'Classify basalt remanence formally as Trace_phys rather than Obs_phys via missing cyclic Reset control.',
        'Basalt classified under Trace_phys',
        'Section 1 (§1.1), Section 6 (§14) & App. A Obj. R2'
      ),
      mkPair(
        'Glacial ice cores and exposed film maintain retrievable biochemical/chemical states without agency.',
        'List ice cores and silver-halide film explicitly alongside basalt as one-shot fixation media failing Def. 1 clause (iii).',
        'Ice cores and film explicitly excluded in Def. 1',
        'Abstract, Section 1 (§1.1) & Glossary'
      )
    ]
  },
  {
    expertId: 'SYN150-006',
    subPanelId: 'SYN-SP01',
    name: 'Dr. Kenji Takahashi',
    affiliation: 'University of Tokyo',
    specialty: 'Computability & Diagonalization',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Readers often conflate Wolpert subsystem limits with Turing halting undecidability.',
        'Separate syntactic arithmetization limits (Turing 1936; Kleene 1938) from causal hardware inference limits (Breuer 1995; Wolpert 2008).',
        'Turing/Kleene vs Breuer/Wolpert contrast stated',
        'Section 1 (§1.2) & Bibliography'
      ),
      mkPair(
        'Self-replicating quines seem to display complete live self-description at runtime.',
        'Explain in §14 why static quine code strings represent stored text rep(o) distinct from live CPU micro-architectural execution.',
        'Quine counterexample answered in Section 6',
        'Section 6 (§14) Reply 1'
      )
    ]
  },
  {
    expertId: 'SYN150-007',
    subPanelId: 'SYN-SP01',
    name: 'Prof. Hannah O’Connor',
    affiliation: 'Trinity College Dublin',
    specialty: 'Causal Exclusion & Supervenience',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Downward observer language threatens Kim causal-exclusion paradoxes against microphysics.',
        'State explicit physical supervenience of Obs_phys register dynamics on microphysics citing Kim (1998).',
        'Zero anti-physical causal rupture asserted',
        'Section 1 (§1.1, §1.3) & Bibliography'
      ),
      mkPair(
        'Epistemic, ontological, and phenomenological absences risk equivocation across interdisciplinary sections.',
        'Disambiguate those three senses explicitly in §1.3 and enforce consistent terminology throughout §§2–14.',
        'Three-sense absence disambiguation verified',
        'Section 1 (§1.3) & Appendix A Theorem A.2'
      )
    ]
  },
  {
    expertId: 'SYN150-008',
    subPanelId: 'SYN-SP01',
    name: 'Dr. Tariq Al-Mansoor',
    affiliation: 'American University of Beirut',
    specialty: 'Endophysics & Control Systems',
    scoreBefore: 12,
    recs: [
      mkPair(
        'MacKay (1956) anticipated prediction-altering feedback blindness for finite automata long before quantum self-measurement.',
        'Integrate MacKay (1956), Hofstadter (1979), Rössler (1987), and Rosen (1991) into Theorem 1 lineage.',
        'All four prior-art sources cited & indexed',
        'Section 1 (§1.2), Table 5 & References'
      ),
      mkPair(
        'Closed-loop transducers like thermostats require crisp separation from conscious epistemic agents.',
        'Preserve strict disambiguation between Obs_ep, Obs_phys, Obs_bio, and Trace_phys from §1.1 onward.',
        'Four-way observer/trace taxonomy enforced',
        'Section 1 (§1.1), Table 13 & Table 14'
      )
    ]
  },
  {
    expertId: 'SYN150-009',
    subPanelId: 'SYN-SP01',
    name: 'Prof. Ingrid Solberg',
    affiliation: 'University of Bergen',
    specialty: 'Hardware Fault Tolerance',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Triple-modular redundancy uses voting circuits whose own consensus transition might appear self-verifying.',
        'Demonstrate via Corollary 1.2 that majority-voter hardware plays the exact arbiter role Trans_o^{(mux)} subject to Theorem 1.',
        'Voter/arbiter reduction covered by Corollary 1.2',
        'Section 1 (§1.2) Theorem 1 Box & App. A'
      ),
      mkPair(
        'Computational verification should test both single-register and multi-buffer regimes numerically.',
        'Add evaluateTheorem1MultiBuffer unit tests confirming prior-stage encodability alongside concurrent mux collision.',
        'Theorem 1 multi-buffer test green in tsx suite',
        'synthesePhilosophyPaper.ts & .test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-010',
    subPanelId: 'SYN-SP01',
    name: 'Dr. Samuel Osei-Mensah',
    affiliation: 'University of Ghana',
    specialty: 'Information Theory & Discrete Channels',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Total-variation separation must allow realistic partial attenuation without collapsing into asymptotic idealization.',
        'Keep finite-time window t2 - t1 >= tau_pers > 0 paired with explicit noise floor >= delta/2.',
        'Finite-window retrieval criterion unambiguous',
        'Section 1 (§1.1) Def. 1 & Fig. 1'
      ),
      mkPair(
        'Single-bit external indicators cannot encode multi-state internal router configurations.',
        'State explicit cardinality lower bound |States(Sigma_o)| >= |E|*|Inside_o|*|Trans_o| for injective simultaneous coding.',
        'Product lower-bound inequality verified',
        'Section 1 (§1.2) & Appendix A lines 01–04'
      )
    ]
  },
  {
    expertId: 'SYN150-011',
    subPanelId: 'SYN-SP01',
    name: 'Prof. Viktor Petrov',
    affiliation: 'Charles University Prague',
    specialty: 'Cybernetics & Finite Automata',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Mealy machines output symbols as functions of current state and input yet still omit simultaneous gate readout.',
        'Interpret Trans_o(I_now) explicitly as the state-transition functor writing Sigma_o(t2) so output latches lag internal transition.',
        'Automaton transition vs output latch clarified',
        'Section 1 (§1.2) & Glossary'
      ),
      mkPair(
        'Distinguish Theorem 1 proof assumptions clearly from philosophical extrapolations.',
        'Tag every formal statement [Proven], philosophical thesis [Argued], and open hypothesis [Conjectured] consistently.',
        '[Proven]/[Argued]/[Conjectured] tags audited',
        'Section 1 Intro, §14 Ledger & Table 12'
      )
    ]
  },
  {
    expertId: 'SYN150-012',
    subPanelId: 'SYN-SP01',
    name: 'Dr. Mei-Ling Chen',
    affiliation: 'National Taiwan University',
    specialty: 'Formal Hardware Verification',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Claiming mechanized theorem proving when scripts only check finite tables risks editorial rejection.',
        'State plainly in Declarations and Appendix A that verification uses deterministic finite-frame arithmetic scripts, not Lean/Isabelle.',
        'Verification scope disclaimer accurate everywhere',
        'Declarations, §13 & Table 12'
      ),
      mkPair(
        'Hardware arbiter state spaces must remain strictly non-trivial (cardinality >= 2) in proofs.',
        'Include |State(Trans_o)| >= 2 explicitly in Theorem 1 preconditions and automated tests.',
        '|Trans_o| >= 2 precondition enforced',
        'Appendix A line 02 & evaluateTheorem1MultiBuffer'
      )
    ]
  },
  {
    expertId: 'SYN150-013',
    subPanelId: 'SYN-SP01',
    name: 'Prof. David McAllister',
    affiliation: 'University of Edinburgh',
    specialty: 'Foundations of Computation',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Pipelined CPUs expose hazard-forwarding registers that approximate self-inspection.',
        'Show that hazard-forwarding paths still require a subsequent clock phase to commit into inspectable architectural registers.',
        'Pipeline commit-lag alignment noted',
        'Section 1 (§1.2) & Section 6 (§14)'
      ),
      mkPair(
        'Panpsychism objections arise whenever rocks pass bare persistence tests.',
        'Invoke Def. 1 clause (iii) directly in §14 Reply 2 to block panpsychist conflation of persistence with agency.',
        'Anti-panpsychism reply grounded in Reset',
        'Section 6 (§14) Reply 2'
      )
    ]
  },
  {
    expertId: 'SYN150-014',
    subPanelId: 'SYN-SP01',
    name: 'Dr. Sofia Alvarez',
    affiliation: 'UNAM, Mexico City',
    specialty: 'Systems Engineering & Measurement',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Reset cycles in real sensors consume finite settling time overlapping prior tail transients.',
        'Specify sequential write–retrieve–reset alternation over disjoint cycle boundaries within I_now.',
        'Cycle phases cleanly ordered in §1.1 & Fig. 1',
        'Section 1 (§1.1) & Figure 1 schematic'
      ),
      mkPair(
        'Separate descriptive pre-axiomatic criteria from constitutive norms right from page one.',
        'Present Def. 1 as pre-axiomatic demarcation before introducing Friedman Tier-(ii) conditions A1–A3 in §3.',
        'Def. 1 precedes Eq. (1) without circularity',
        'Section 1 (§1.1 -> §3)'
      )
    ]
  },
  {
    expertId: 'SYN150-015',
    subPanelId: 'SYN-SP01',
    name: 'Prof. Lukas Lindqvist',
    affiliation: 'Lund University',
    specialty: 'Causal Modeling & Interventionism',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Structural interventions by an observer onto its own transition node alter the graph being measured.',
        'Connect Wolpert intervention-device limits to the Level I operational proof in verifyMultiLevelProofArchitecture.',
        'Level I self-intervention obstruction verified',
        'synthesePhilosophyPaper.ts & Section 1'
      ),
      mkPair(
        'Keep the four-level proof architecture visible right from the Abstract and Section 1.',
        'Summarize how Level I (hardware NSOE) motivates Level II (Tier-ii conditions) and Level III–IV formal/physical invariance.',
        'Four-level progression articulated cleanly',
        'Section 1 Intro & Appendix A Theorem A.2'
      )
    ]
  },

  // === SYN-SP02 (Experts 016–030) ===
  {
    expertId: 'SYN150-016',
    subPanelId: 'SYN-SP02',
    name: 'Prof. Amara Chatterjee-Gupta',
    affiliation: 'University of Warwick',
    specialty: 'Same-Order Representationalism',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Kriegel same-order theory is too central to be answered merely in passing prose.',
        'Formalize Lemma 2.1 (Self-Representation Dilemma): same-order peripheral self-monitoring is either lossy/retentional or violates Theorem 1.',
        'Lemma 2.1 boxed cleanly inside Section 1 (§2)',
        'Section 1 (§2.2) Lemma 2.1 Box'
      ),
      mkPair(
        'Distinguish non-objectifying pre-reflective awareness from exhaustive self-representation.',
        'Concede qualitative pre-reflective for-me-ness while denying concurrent exhaustive encoding inside Sigma_o(t2).',
        'Pre-reflective caveat explicit in §2.2 & §9',
        'Section 1 (§2.2) & Section 3 (§9)'
      )
    ]
  },
  {
    expertId: 'SYN150-017',
    subPanelId: 'SYN-SP02',
    name: 'Dr. Lukas Hartmann',
    affiliation: 'Johannes Gutenberg-Universität Mainz',
    specialty: 'Self-Model Theory & Phenomenal Transparency',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Metzinger already traces self-illusions to vehicle opacity in neural PSMs.',
        'Pinpoint exact disagreement: Metzinger treats transparency as neuro-biological contingency whereas Theorem 1 proves hardware-general exclusion.',
        'Metzinger agreement vs disagreement boxed',
        'Section 1 (§2.2) & Table 4'
      ),
      mkPair(
        'Bodily ownership illusions (Blanke & Metzinger 2009) clarify how rep(o) detaches from execution.',
        'Cite Blanke & Metzinger (2009) alongside Metzinger (2003) on minimal phenomenal selfhood vs deictic locus.',
        'Blanke & Metzinger (2009) cited & matched',
        'Section 1 (§2.2) & References'
      )
    ]
  },
  {
    expertId: 'SYN150-018',
    subPanelId: 'SYN-SP02',
    name: 'Prof. Rachel Goldstein',
    affiliation: 'CUNY Graduate Center',
    specialty: 'Higher-Order Thought (HOT) Theory',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Rosenthal HOT already guarantees numerical non-identity between M2 and M1.',
        'Highlight how HOT escapes Theorem 1 via M2 != M1 separation while contrasting sub-conceptual autonomous Reset lags.',
        'Rosenthal HOT alignment and divergence sharp',
        'Section 1 (§2.2) & Table 4'
      ),
      mkPair(
        'Targetless higher-order thoughts challenge naive inner-perception metaphors.',
        'Note targetless HOT misrepresentation as corroborating mediated rep(o) constructions over direct self-presence.',
        'Targetless HOT integrated cleanly',
        'Section 1 (§2.2)'
      )
    ]
  },
  {
    expertId: 'SYN150-019',
    subPanelId: 'SYN-SP02',
    name: 'Dr. Søren Vestergaard',
    affiliation: 'University of Copenhagen',
    specialty: 'Pre-Reflective Self-Awareness',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Equating Zahavi mineness with physical KL-divergence or thermodynamic arrows is a category mistake.',
        'Explicitly repudiate equating for-me-ness with entropy gradients and restrict A3 to physical boundary directionality.',
        'Entropy-mineness conflation explicitly rejected',
        'Section 1 (§2.2) & Section 3 (§9)'
      ),
      mkPair(
        'Gallagher & Zahavi (2021) separate minimal embodied self from narrative selfhood.',
        'Cite Gallagher & Zahavi (2021) alongside Zahavi (1999) and Gallagher (2000) cleanly in §2.2.',
        'All three primary works cited accurately',
        'Section 1 (§2.2) & References'
      )
    ]
  },
  {
    expertId: 'SYN150-020',
    subPanelId: 'SYN-SP02',
    name: 'Prof. Miranda Ashworth',
    affiliation: 'University of Sheffield',
    specialty: 'Introspective Unreliability & Illusionism',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Schwitzgebel challenges anyone claiming privileged error-free self-reading.',
        'Integrate Schwitzgebel (2008) to show NSOE predicts why concurrent introspection relies on error-prone retrospective proxies.',
        'Schwitzgebel integrated in §2.2 & §14',
        'Section 1 (§2.2) & Section 6 (§14)'
      ),
      mkPair(
        'Frankish illusionism denies phenomenal qualia outright; avoid taking an unnecessary metaphysical stand.',
        'Treat Frankish (2016) neutrally as compatible with functional self-modeling rep(o) without endorsing eliminativism.',
        'Illusionism compatibility noted neutrally',
        'Section 6 (§14) Reply 5'
      )
    ]
  },
  {
    expertId: 'SYN150-021',
    subPanelId: 'SYN-SP02',
    name: 'Dr. Olivier Rochefort',
    affiliation: 'ENS Paris',
    specialty: 'Immunity to Error Through Misidentification',
    scoreBefore: 14,
    recs: [
      mkPair(
        'First-person self-reference obeys immunity to error through misidentification (Shoemaker 1968; Evans 1982).',
        'Clarify how deictic locus "who" secures indexical anchoring without positing an inner inspectable homunculus object.',
        'Shoemaker/Evans anchored to deictic locus',
        'Section 1 (§2.1–2.2)'
      ),
      mkPair(
        'Title and prose must align cleanly if "who" is reduced strictly to a deictic locus.',
        'Maintain exact title "Where Is the Observer?" and state explicitly in Abstract/§1 why "who" reduces to deictic operation locus.',
        'Title–thesis alignment strictly consistent',
        'Meta Title, Abstract & Section 1 Intro'
      )
    ]
  },
  {
    expertId: 'SYN150-022',
    subPanelId: 'SYN-SP02',
    name: 'Prof. Tessa Van Der Berg',
    affiliation: 'University of Amsterdam',
    specialty: 'Ecological Self & Indexicality',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Bermúdez non-conceptual ecological selfhood bridges sensorimotor navigation and conceptual I-thoughts.',
        'Acknowledge Bermúdez (1998) in §2.2 for sensorimotor invariance before propositional self-ascription.',
        'Bermúdez (1998) linked to sensorimotor loop',
        'Section 1 (§2.2) & Table 5'
      ),
      mkPair(
        'Narrative selfhood risks obscuring minimal cyclic transition loops.',
        'Separate Dennett (1991, 1992) narrative gravity from low-level closed-loop Def. 1 cycles.',
        'Narrative self vs Def. 1 demarcation clear',
        'Section 1 (§2.2) & Table 5'
      )
    ]
  },
  {
    expertId: 'SYN150-023',
    subPanelId: 'SYN-SP02',
    name: 'Dr. Galen Strawson-Scholar (D. MacLeod)',
    affiliation: 'University of St Andrews',
    specialty: 'Minimal Subjectivity & Thin Subjects',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Episodic SESMETs last under three seconds, dovetailing with finite neural integration windows.',
        'Pair Strawson (2009) SESMET spans with Varela–Pöppel integration windows in Table 5 and §4/§11 benchmarks.',
        'SESMET <3s correlation aligned cleanly',
        'Table 5, Table 3-resolution & §11'
      ),
      mkPair(
        'Thin subjects differ from Cartesian substance souls by lacking cross-episode permanence.',
        'Distinguish thin episodic observers explicitly from substantial ego substrates.',
        'Substance dualism excluded in §4 & §14',
        'Section 2 (§4) & Section 6 (§14)'
      )
    ]
  },
  {
    expertId: 'SYN150-024',
    subPanelId: 'SYN-SP02',
    name: 'Prof. Nadine Kouri',
    affiliation: 'McGill University',
    specialty: 'Personal Identity & Reductionism',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Parfitian reductionism treats diachronic continuity as overlapping psychological connectedness rather than an extra fact.',
        'Connect Parfit (1984) psychological overlapping chains to Allen retention–protention continuity across cycles.',
        'Parfit (1984) indexed in Table 5 & Refs',
        'Table 5 & References'
      ),
      mkPair(
        'Keep structural talk strictly free of overclaiming metaphysical personal-identity persistence.',
        'Restrict Observer continuity to closed-loop operational persistence tau_pers and Reset cycles.',
        'No unsupported personal-identity metaphysics',
        'Section 1 (§1.1, §2.1)'
      )
    ]
  },
  {
    expertId: 'SYN150-025',
    subPanelId: 'SYN-SP02',
    name: 'Dr. Felipe Moraes',
    affiliation: 'University of São Paulo',
    specialty: 'Consciousness & Scope Discipline',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Readers frequently mistake structural blind spots for solutions to subjective experience.',
        'Open §2.1 with an explicit four-point "What This Study Does Not Claim" box covering qualia, life, QM collapse, and homunculi.',
        'Four negative scope bounds explicit in §2.1',
        'Section 1 (§2.1) & Section 3 (§9)'
      ),
      mkPair(
        'Same-order theories often smuggle homuncular observation under "peripheral" labels.',
        'Use Lemma 2.1 to force every peripheral monitor to declare its grain/lag or violate Theorem 1.',
        'Lemma 2.1 Horn dilemma airtight',
        'Section 1 (§2.2) Lemma 2.1'
      )
    ]
  },
  {
    expertId: 'SYN150-026',
    subPanelId: 'SYN-SP02',
    name: 'Prof. Petra Lindström',
    affiliation: 'Stockholm University',
    specialty: 'Epistemic Agency & Self-Knowledge',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Self-knowledge via inference vs outer sense requires careful differentiation from Def. 1 bit retrieval.',
        'Show how Obs_ep builds normative second-order reports on top of Def. 1 retrieval plus A2 calibration.',
        'Obs_ep vs Obs_phys bridge explicit in §3.2',
        'Section 1 (§3.2) & Level II proof'
      ),
      mkPair(
        'Level II transcendental necessity must verify non-circularity between Def. 1 and A2.',
        'Add explicit Level II consistency gate verifying solitary Def. 1 holds while Obs_ep fails under ¬A2.',
        'Level II ¬A2 parity separation verified',
        'synthesePhilosophyPaper.ts Level II'
      )
    ]
  },
  {
    expertId: 'SYN150-027',
    subPanelId: 'SYN-SP02',
    name: 'Dr. Omar Hassan',
    affiliation: 'University of Cairo / Oxford',
    specialty: 'Higher-Order Perception vs HOT',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Inner-sense models treat introspection analogously to proprioceptive perceptual scanning.',
        'Show that inner-sense scanners operate causally via M2 != M1 and therefore obey the exact NSOE lag predicted by Theorem 1.',
        'Inner-sense lag covered by Theorem 1',
        'Section 1 (§2.2)'
      ),
      mkPair(
        'Compare analytic representationalism alongside South Asian reflexive awareness debates cleanly.',
        'Cross-reference Kriegel (2009) explicitly in §7 when discussing Dignāga svasaṃvedana.',
        'Cross-tradition citation link verified',
        'Section 3 (§7)'
      )
    ]
  },
  {
    expertId: 'SYN150-028',
    subPanelId: 'SYN-SP02',
    name: 'Prof. Elena Volkov',
    affiliation: 'LMU Munich',
    specialty: 'Neural Correlates & Access Consciousness',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Conflating functional global-workspace access with phenomenal qualia weakens philosophical credibility.',
        'Restrict NSOE strictly to operational/access encoding inside Σ_o, reserving phenomenal consciousness as open (§9).',
        'Access vs phenomenal boundary respected',
        'Section 1 (§2.1) & Section 3 (§9)'
      ),
      mkPair(
        'Cortical temporal binding spans need clear empirical distinction from sub-personal neuronal firing.',
        'Keep cortical TBW (~100–300 ms) labeled specifically as A3 Sense (iii) distinct from τ_⊥.',
        'Three A3 senses kept disjoint',
        'Section 1 (§3.2) & Section 4 (§11)'
      )
    ]
  },
  {
    expertId: 'SYN150-029',
    subPanelId: 'SYN-SP02',
    name: 'Dr. Arthur Pendelton',
    affiliation: 'Rutgers University',
    specialty: 'Mind-Body Reduction & Physicalism',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Functionalism leaves open zombie-style conceivability even under optimal cyclic architectures.',
        'Concede in §9 that cyclic NSOE constrains functional self-models without closing Chalmers conceivability gaps.',
        'Chalmers Hard Problem concession explicit',
        'Section 3 (§9) & Section 6 (§14)'
      ),
      mkPair(
        'Avoid rhetorically dismissing rival analytic positions without structural diagnosis.',
        'Present fair interpretive summaries of Metzinger, Kriegel, Zahavi, and Rosenthal before stating targeted disagreements.',
        'Balanced scholarly tone verified',
        'Section 1 (§2.2)'
      )
    ]
  },
  {
    expertId: 'SYN150-030',
    subPanelId: 'SYN-SP02',
    name: 'Prof. Naomi Bernstein',
    affiliation: 'University of British Columbia',
    specialty: 'First-Person Perspective & De Se Thought',
    scoreBefore: 13,
    recs: [
      mkPair(
        'De se belief cannot be eliminated into third-person coordinates without losing action-guiding indexicality.',
        'Identify the non-objectifiable deictic locus of Trans_o(I_now) as the operational anchor of de se indexicality.',
        'Deictic locus grounded operationally',
        'Section 1 Intro & §2.1'
      ),
      mkPair(
        'Lemma 2.1 should explicitly enumerate both horns so referees can audit validity at a glance.',
        'Format Lemma 2.1 with numbered proof steps covering Horn 1 (coarse/lagged proxy) and Horn 2 (capacity collision).',
        'Lemma 2.1 formatted as TheoremBox',
        'Section 1 (§2.2) & LaTeX/HTML/PDF'
      )
    ]
  },

  // === SYN-SP03 (Experts 031–045) ===
  {
    expertId: 'SYN150-031',
    subPanelId: 'SYN-SP03',
    name: 'Prof. Jonathan Crane',
    affiliation: 'University of Chicago',
    specialty: 'Michael Friedman & Relativized A Priori',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Describing Friedman Tier-(ii) principles as single-shot falsifiable confuses constitutive conditions with Tier-(iii) laws.',
        'Eliminate "falsifiable central thesis"; cast Theorem 1 as formal deduction and A1–A3 as revisable Tier-(ii) conditions.',
        'Zero "falsifiable central thesis" strings left',
        'Section 1 (§3.1) & Table 1'
      ),
      mkPair(
        'Explain how Tier-(ii) axioms ever change if isolated tests never refute them.',
        'Trace historical paradigm pressure (Newton -> Einstein) showing A1–A3 undergo structural replacement under cumulative empirical strain.',
        'Paradigm replacement dynamic explained in §3.1',
        'Section 1 (§3.1)'
      )
    ]
  },
  {
    expertId: 'SYN150-032',
    subPanelId: 'SYN-SP03',
    name: 'Dr. Miriam Goldstein',
    affiliation: 'Hebrew University of Jerusalem',
    specialty: 'Quinean Holism vs Analytic–Synthetic',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Quine’s web of belief dissolves any sharp boundary between constitutive stipulations and empirical hypotheses.',
        'Engage Quine (1951) explicitly in §3.1, defending functional role-stratification inside Friedman’s dynamic architecture.',
        'Quine (1951) vs Friedman (2001) tension handled',
        'Section 1 (§3.1) & References'
      ),
      mkPair(
        'Prevent Tier-(i), Tier-(ii), and Tier-(iii) roles from blurring in Summary Tables.',
        'Include dedicated columns in Table 1 distinguishing Logical (Tier i), Constitutive (Tier ii), and Empirical Benchmark status.',
        'Table 1 columns explicitly separated',
        'Table 1 & Section 1 (§3)'
      )
    ]
  },
  {
    expertId: 'SYN150-033',
    subPanelId: 'SYN-SP03',
    name: 'Prof. Alistair Finch',
    affiliation: 'University of Oxford',
    specialty: 'External-World Skepticism & Putnam BIV',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Global brain-in-a-vat simulations preserve internal sensory regularity while falsifying external reference.',
        'Clarify via Putnam (1981) that A1–A2 govern intra-framework coordination without refuting external-world skepticism.',
        'Putnam (1981) scope caveat explicit',
        'Section 1 (§3.2) & References'
      ),
      mkPair(
        'Acknowledge explicitly where postulating A1 stops short of deriving situatedness from nothing.',
        'Label A1 unambiguously as a Tier-(ii) postulate motivated by Theorem 1 rather than claiming a deduction from logic alone.',
        'A1 explicitly labeled Tier-(ii) postulate',
        'Section 1 (§3.2) & Table 1'
      )
    ]
  },
  {
    expertId: 'SYN150-034',
    subPanelId: 'SYN-SP03',
    name: 'Dr.Beatrice Moretti',
    affiliation: 'Università di Bologna',
    specialty: 'Agrippan Trilemma & Epistemic Justification',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Founding observer axioms on an empirical premise creates circularity; positing them unargued invites dogmatism.',
        'Defuse the Agrippan trilemma by pairing proven conditional limits (Theorem 1) with fallible revisable coordination conditions (A1–A3).',
        'Theorem vs postulate stratification clean',
        'Section 1 Intro, §3 & App. B'
      ),
      mkPair(
        'Provide a single transparent ledger sorting proven theorems from philosophical arguments and open conjectures.',
        'Maintain [Proven], [Argued], and [Conjectured] labels in §1, §14 Epistemic Standing Ledger, and Table 12.',
        'Three-way status ledger consistent across paper',
        'Section 1 Intro, §14 & Table 12'
      )
    ]
  },
  {
    expertId: 'SYN150-035',
    subPanelId: 'SYN-SP03',
    name: 'Prof. Kenneth MacIntyre',
    affiliation: 'University of St Andrews',
    specialty: 'Pragmatism & Perspectival Empiricism',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Van Fraassen (2008) stresses perspectival representation without ontological baggage.',
        'Align structural observer invariants in §9 explicitly with van Fraassen’s perspectival empiricism.',
        'Van Fraassen (2008) citation contextualized',
        'Section 3 (§9) & References'
      ),
      mkPair(
        'Bitbol (2007, 2021) bridges transcendental pragmatics and RQM.',
        'Show how A1–A3 reconstruct situated scientific coordination pragmatically without ontologizing bare observer-independent states.',
        'Bitbol transcendental-pragmatic link clear',
        'Section 3 (§9) & References'
      )
    ]
  },
  {
    expertId: 'SYN150-036',
    subPanelId: 'SYN-SP03',
    name: 'Dr. Yael Rosenberg',
    affiliation: 'Tel Aviv University',
    specialty: 'Philosophy of Measurement & Coordination',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Scientific objectivity requires proving why A2 parity is mandatory for Obs_ep yet optional for bare physical detectors.',
        'Demonstrate via M_~A2 how Def. 1 permits solitary transducers whereas public calibration (Equiv_inv) defines Obs_ep science.',
        'Solitary vs public distinction sharpened',
        'Section 1 (§3.2) & Table 10'
      ),
      mkPair(
        'Conflating A2 calibration with social neutrality draws fatal fire from social epistemology.',
        'Clarify that Equiv_inv specifies post-calibration covariance while Harding & Longino govern bias detection beforehand.',
        'Post-calibration scope isolated cleanly',
        'Section 1 (§3.2) & Section 3 (§7)'
      )
    ]
  },
  {
    expertId: 'SYN150-037',
    subPanelId: 'SYN-SP03',
    name: 'Prof. Etienne Thibault',
    affiliation: 'Université de Montréal',
    specialty: 'Philosophy of Time & Epistemology',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Lumping quantum speed limits, entropy production, and psychological TBW inside A3 breeds conceptual confusion.',
        'Disentangle A3 explicitly into Sense (i) τ_⊥ > 0, Sense (ii) ensemble ⟨Σ_tot⟩ ≥ 0 + Landauer reset, and Sense (iii) TBW.',
        'Three A3 senses numbered and separated',
        'Section 1 (§3.2) & Section 4 (§10–11)'
      ),
      mkPair(
        'Readers may assume A3 implies physical determinism or single-shot irreversibility.',
        'Note explicitly that copying can be thermodynamically reversible while closed-loop erasure requires Landauer work on average.',
        'Copy vs erasure distinction explicit',
        'Section 1 (§3.2), §10 & App. A R3'
      )
    ]
  },
  {
    expertId: 'SYN150-038',
    subPanelId: 'SYN-SP03',
    name: 'Dr. Grace Adedayo',
    affiliation: 'University of Ibadan / Cambridge',
    specialty: 'Normative Epistemology & Testimony',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Public observation depends on testimonial reliability not captured by bare signal fidelity.',
        'Link A2 coordination in §7 to Longino’s transformative criticism and Fricker’s testimonial/hermeneutical justice.',
        'Social norms integrated cleanly with A2',
        'Section 3 (§7) & Table 5'
      ),
      mkPair(
        'Avoid hiding value-laden starting assumptions behind formal neutrality.',
        'Acknowledge Harding’s asymmetry regarding who gets recognized inside calibrated Overlap(o, o′).',
        'Standpoint asymmetry explicit',
        'Section 3 (§7)'
      )
    ]
  },
  {
    expertId: 'SYN150-039',
    subPanelId: 'SYN-SP03',
    name: 'Prof. Martin Lindner',
    affiliation: 'Humboldt-Universität zu Berlin',
    specialty: 'Kantian Constructivism & Categories',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Kant’s conditions differ from empirical hypotheses because they make experience itself possible.',
        'Use Friedman’s relativized a priori to preserve Kantian constitutive priority while keeping A1–A3 historically revisable.',
        'Friedmanized Kantian stance consistent',
        'Section 1 (§3.1) & Section 2 (§4)'
      ),
      mkPair(
        'Avoid reducing constitutive conditions to four when A4 entails A3.',
        'Consolidate spatial cut screening and finite-duration reset into single Condition A3, reducing axioms cleanly from four to three.',
        'Exact 3-axiom signature {A1, A2, A3} across text',
        'Title, Abstract, Schema 1, Table 1 & Table 10'
      )
    ]
  },
  {
    expertId: 'SYN150-040',
    subPanelId: 'SYN-SP03',
    name: 'Dr. Catarina Vasconcelos',
    affiliation: 'University of Lisbon',
    specialty: 'Naturalized Epistemology',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Quineans demand continuity with psychology and physics rather than armchair necessity.',
        'Pair formal results with empirical benchmark bounds (C1–C4) illustrating consistency without claiming single-shot falsification.',
        'Empirical benchmarks aligned cleanly with Tier-(ii)',
        'Section 4 (§11) & Table 7'
      ),
      mkPair(
        'Ensure no speculative biological speculation slips in under philosophical labels.',
        'Tag neural TBW claims with peer-reviewed psychophysics citations (Pöppel, Efron, Varela, Love et al.).',
        'Every empirical benchmark anchored to literature',
        'Section 4 (§11) & References'
      )
    ]
  },
  {
    expertId: 'SYN150-041',
    subPanelId: 'SYN-SP03',
    name: 'Prof. Robert Whitmore',
    affiliation: 'University of Notre Dame',
    specialty: 'Conceptual Analysis & Modality',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Metaphysical necessity should not be claimed for revisable epistemic framework postulates.',
        'Restrict □ to frame-relative modal contexts inside S4H-TI while describing A1–A3 physically as revisable Tier-(ii) conditions.',
        'Modal operator vs physical necessity separated',
        'Section 1 (§3.1) & Section 5 (§13)'
      ),
      mkPair(
        'Clarify how Level II necessity bridges Def. 1 and Theorem 1 into A1–A3.',
        'Synthesize Level II proof step explicitly inside verifyMultiLevelProofArchitecture.',
        'Level II verification gate automated',
        'synthesePhilosophyPaper.ts & Section 1'
      )
    ]
  },
  {
    expertId: 'SYN150-042',
    subPanelId: 'SYN-SP03',
    name: 'Dr. Ananya Deshmukh',
    affiliation: 'Jawaharlal Nehru University',
    specialty: 'Comparative Epistemology',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Universal observer claims often erase non-Western epistemological counter-positions.',
        'Build E1–E3 exclusions explicitly for Advaita sākṣin alongside Henry, Levinas, Marion, and Heidegger.',
        'E1–E3 exclusions uniform across prose & Figs',
        'Section 2 (§5–6), Section 3 (§7) & Fig. 2'
      ),
      mkPair(
        'State single central thesis prominently before branching into intercultural comparisons.',
        'Place the single bolded central thesis in Paragraph 1 of Section 1 prior to the roadmap.',
        'Central thesis appears once at opening of Section 1',
        'Section 1 Intro'
      )
    ]
  },
  {
    expertId: 'SYN150-043',
    subPanelId: 'SYN-SP03',
    name: 'Prof. Simon Boudreau',
    affiliation: 'Laval University',
    specialty: 'Scientific Realism & Underdetermination',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Underdetermination across QM/RQM, Bohm, and Everett makes empirical discrimination claims hazardous.',
        'State bluntly in Table 7 and §2.1 that C1–C4 cannot discriminate Bohm or Everett from standard QM/RQM.',
        'Zero overclaiming of inter-interpretation testability',
        'Section 1 (§2.1), §11 & Table 7'
      ),
      mkPair(
        'Isolate auxiliary assumptions required for every illustrative benchmark C1–C4.',
        'Document detector thresholds, sample N >= 25,000, and bath coupling in Appendix/Benchmark auxiliary ledger.',
        'Auxiliaries isolated systematically',
        'TABLE_8_4_AUXILIARY_ASSUMPTIONS & §11'
      )
    ]
  },
  {
    expertId: 'SYN150-044',
    subPanelId: 'SYN-SP03',
    name: 'Dr. Nina Sokolova',
    affiliation: 'University of Vienna',
    specialty: 'Philosophy of Science Methodology',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Roadmaps at the start of articles often clutter when chapter titles shift.',
        'Provide an exact 6-section (§§1–14) plus 2-appendix roadmap in Section 1 matching HTML, LaTeX, and PDF titles identically.',
        'Exact 6-section roadmap parity verified',
        'Section 1 Intro & TOC/Sections'
      ),
      mkPair(
        'Avoid unverified claims of conceptual completeness.',
        'Include Open Conjecture 1 transparently inside Abstract, §10, §14 Ledger, Appendix A, and Declarations.',
        'Open Conjecture 1 flagged consistently everywhere',
        'Abstract, §10, §14, App. A & Declarations'
      )
    ]
  },
  {
    expertId: 'SYN150-045',
    subPanelId: 'SYN-SP03',
    name: 'Prof. Gregory Vance',
    affiliation: 'Duke University',
    specialty: 'Epistemic Logic & Justification',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Epistemic observers are implicitly assumed rational unless bounded capacity constrains belief updates.',
        'Tie situated finite horizon H_o ⊊ W x Int(T) to bounded finite-state memory capacity rather than idealized logical omniscience.',
        'Horizon finitude grounded without logical omniscience',
        'Section 1 (§3.2) & Table 14'
      ),
      mkPair(
        'Verify that no hidden circularity sneaks into epistemic justification from modal premises.',
        'Keep Theorem 1 purely finite-capacity / diagonalization and remove circular Fitch P4 derivations completely.',
        'Deprecated Fitch P4 absent across corpus',
        'Section 1, §10 & Appendix A'
      )
    ]
  },

  // === SYN-SP04 (Experts 046–060) ===
  {
    expertId: 'SYN150-046',
    subPanelId: 'SYN-SP04',
    name: 'Prof. Carlos Areces-Fellow (M. Morales)',
    affiliation: 'Universidad Nacional de Córdoba',
    specialty: 'Hybrid Modal Logic & Nominals',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Pure S4 frames cannot enforce antisymmetry without hybrid nominal machinery.',
        'Include hybrid nominal axiom @_i □(◇i -> i) explicitly in S4H-TI to enforce antisymmetry syntactically alongside partial-order frames.',
        'Hybrid nominal antisymmetry formula audited',
        'Section 4 (§10), App. A & Level III check'
      ),
      mkPair(
        'Separate hybrid proof theory from finite-frame semantics clearly.',
        'State Open Conjecture 1 for full first-order S4H-TI completeness while proving finite-frame soundness in Theorem 3.1.',
        'Theorem 3.1 + Open Conjecture 1 clean separation',
        'Section 5 (§13) Theorem 3.1 & App. A'
      )
    ]
  },
  {
    expertId: 'SYN150-047',
    subPanelId: 'SYN-SP04',
    name: 'Prof. Melisa Fitting-Reader (R. Klein)',
    affiliation: 'University of Bonn',
    specialty: 'First-Order Modal Logic & Varying Domains',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Constant-domain modal logic trivializes observer existence across possible contexts.',
        'Enforce varying domains D : W -> P(U) with E(o) <-> o in D(w) and Strict Actualist Falsity for out-of-domain witnesses.',
        'Strict Actualist Falsity blocks BF and CBF',
        'App. A & verifyS4CountermodelsAndBarcan'
      ),
      mkPair(
        'Growing and shrinking domain countermodels are needed separately to refute both Barcan and Converse Barcan.',
        'Check both growing domain D(w0) ⊊ D(w1) (BF) and shrinking domain D(w0) ⊋ D(w1) (CBF) inside Level III verifier.',
        'Both BF and CBF counterexamples pass',
        'verifyS4CountermodelsAndBarcan & Table 14'
      )
    ]
  },
  {
    expertId: 'SYN150-048',
    subPanelId: 'SYN-SP04',
    name: 'Dr. Hans-Jürgen Nebel-Scholar (B. Richter)',
    affiliation: 'University of Freiburg',
    specialty: 'Allen Interval Temporal Algebra',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Punctual instant operators [t, t] conflict with non-zero retention overlaps.',
        'Formalize Allen (1983) interval relations Overlaps(Ret_o, I_now) and Meets(I_now, Prot_o) collapsing analytically at |I_now|=0.',
        'Allen degenerate [t, t] collapse verified',
        'evaluateAllenThickPresent & Section 2 (§4)'
      ),
      mkPair(
        'Hybrid modal anchors onto interval structures risk decidability blowups unless flagged.',
        'Cite Nebel & Bürckert (1995) maximal tractable Allen fragment alongside Open Conjecture 1.',
        'Nebel & Bürckert (1995) cited in §10 & App. A',
        'Section 4 (§10), App. A & References'
      )
    ]
  },
  {
    expertId: 'SYN150-049',
    subPanelId: 'SYN-SP04',
    name: 'Prof. Krzysztof Wójcik',
    affiliation: 'University of Warsaw',
    specialty: 'Modal Countermodels & Independence',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Earlier M_~A3 matrix (T,T,F,F) failed to witness A4 -> A3 independence.',
        'Replace four axioms by minimal independent triad {A1, A2, A3} with explicit witnesses M_~A1 (F,T,T), M_~A2 (T,F,T), M_~A3 (T,T,F).',
        'Strictly three independent witnesses verified',
        'Table 10, §13 & verifyS4CountermodelsAndBarcan'
      ),
      mkPair(
        'Countermodels must be concrete Kripke structures rather than unverified truth tables.',
        'Specify exact world sets W, partial-order edges R, domains D(w), and valuation failures in Table 10 and verify them computationally.',
        'Partial-order S4 edges checked for all 3 models',
        'Table 10 & synthesePhilosophyPaper.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-050',
    subPanelId: 'SYN-SP04',
    name: 'Dr. Beatrix Lindqvist-Holm',
    affiliation: 'KTH Stockholm',
    specialty: 'Fitch Knowability & Paradox Prevention',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Using Fitch P4 that already encodes an infinite regress yields a vicious circle for GlobalSelfRep != ¬A1.',
        'Eliminate the circular Fitch knowability derivation completely; replace Appendix A with the direct 10-step Theorem 1 capacity/arbiter outline.',
        'Deprecated Fitch regress purged from Appendix A',
        'Appendix A lines 01–10 & §13'
      ),
      mkPair(
        'Ensure Theorem 1 conclusion matches non-modal operational exclusion without sneaking modal necessity into P4.',
        'Derive NSOE constructively inside lines 01–10 using only finite states |Sigma_o| and multiplexer map Trans_o^{(mux)}.',
        'Clean 10-step capacity derivation verified',
        'Appendix A fitchProofLines'
      )
    ]
  },
  {
    expertId: 'SYN150-051',
    subPanelId: 'SYN-SP04',
    name: 'Prof. Davide Santoro',
    affiliation: 'University of Padua',
    specialty: 'Partial-Order Frames & Constructive Modalities',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Antisymmetry must be checked explicitly across every finite witness frame.',
        'Compute reflexivity, antisymmetry, and transitivity booleans programmatically on M_~A1, M_~A2, and M_~A3.',
        'All three S4 partial-order checks pass',
        'verifyS4CountermodelsAndBarcan'
      ),
      mkPair(
        'Clearly separate semantic model construction from axiomatic derivability.',
        'Pair model-theoretic independence in §13 directly with Theorem 3.1 soundness statement.',
        'Theorem 3.1 captures soundness cleanly',
        'Section 5 (§13) Theorem 3.1 Box'
      )
    ]
  },
  {
    expertId: 'SYN150-052',
    subPanelId: 'SYN-SP04',
    name: 'Dr. Mei-Hua Wu',
    affiliation: 'Academia Sinica',
    specialty: 'Free Logic & Non-Denoting Terms',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Existential generalization over uninstantiated observers breaks actualist commitments.',
        'Restrict quantification to active world domain D(w) via existence predicate E(o) <-> o in D(w).',
        'Sorted signature Table 14 preserves E(o)',
        'Table 14 & Appendix A §1'
      ),
      mkPair(
        'Make sort distinctions explicit so observers, intervals, and cuts cannot suffer type confusions.',
        'Enforce 7-sort typed signature across Table 14 and all symbolic schemas.',
        'Seven sorted domains consistent throughout',
        'SYNTHESE_SORT_SIGNATURE (Table 14)'
      )
    ]
  },
  {
    expertId: 'SYN150-053',
    subPanelId: 'SYN-SP04',
    name: 'Prof. Alistair Reid',
    affiliation: 'University of St Andrews',
    specialty: 'Formal Semantics & Model Theory',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Toy models such as M_~A1 could mislead readers into thinking global observers are physically possible.',
        'Annotate M_~A1 explicitly as an external meta-table specification bypassing finite-capacity encoding constraints.',
        'M_~A1 toy status noted in Table 10 & §13',
        'Table 10, §13 & evaluatePhilosophicalConsistency'
      ),
      mkPair(
        'Single-world M_~A2 must verify reflexivity and antisymmetry vacuously and transparently.',
        'List R2 = {(w0, w0)} explicitly in Table 10 and verify it as Single-World S4.',
        'M_~A2 single-world check confirmed',
        'Table 10 & verifyS4CountermodelsAndBarcan'
      )
    ]
  },
  {
    expertId: 'SYN150-054',
    subPanelId: 'SYN-SP04',
    name: 'Dr. Fatima Al-Jamil',
    affiliation: 'University of Leeds',
    specialty: 'Automated Reasoning & Proof Audits',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Claiming automated theorem proving overstates simple finite checks.',
        'State accurately across UI, Appendix A, and Declarations that sanity checks run finite arithmetic scripts.',
        'Finite-witness scope label verified',
        'SynthesePaperView.tsx & Declarations'
      ),
      mkPair(
        'Unify Levels I–IV checks into one inspectable verification function.',
        'Implement verifyMultiLevelProofArchitecture covering Levels I–IV deterministically in code and unit tests.',
        'verifyMultiLevelProofArchitecture returns allFourLevelsVerified',
        'synthesePhilosophyPaper.ts & .test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-055',
    subPanelId: 'SYN-SP04',
    name: 'Prof. Janek Kowalczyk',
    affiliation: 'Jagiellonian University',
    specialty: 'Polish School of Logic & Mereology',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Tripartite cut (Inside_o, B_o, Ext_o) requires disjointness so boundaries do not overlap interior registers.',
        'State explicit topological/algebraic separation Sep(B_o, Inside_o, Ext_o) inside Condition A3 and Table 14.',
        'Partition disjointness stated in Table 14',
        'SYNTHESE_AXIOM_TABLE & SYNTHESE_SORT_SIGNATURE'
      ),
      mkPair(
        'Relate formal modal apparatus back to ordinary philosophical prose without over-notation.',
        'Retain concise readable S4H-TI clauses in Appendix A while keeping main sections §§1–14 philosophically accessible.',
        'Main text readability preserved cleanly',
        'Sections 1–6 & Appendix A'
      )
    ]
  },
  {
    expertId: 'SYN150-056',
    subPanelId: 'SYN-SP04',
    name: 'Dr. Clara Nyström',
    affiliation: 'Stockholm University',
    specialty: 'Temporal Logic & Precedence',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Temporal intervals in Allen algebra require uniform closed bounds [t-, t+] across definitions.',
        'Standardize closed interval notation I_now = [t1, t2] and Ret/Prot interval display consistently.',
        'Closed Allen intervals uniform across UI & text',
        'evaluateAllenThickPresent & Section 1'
      ),
      mkPair(
        'Connect Allen zero-width collapse directly to Mandelstam–Tamm speed limits without equational conflation.',
        'Keep logical zero-width Allen collapse analytic (Tier i) and finite-energy orthogonalization τ_⊥ > 0 physical (Tier ii A3).',
        'Analytic vs physical time floors separated',
        'evaluateAllenThickPresent & §3.2'
      )
    ]
  },
  {
    expertId: 'SYN150-057',
    subPanelId: 'SYN-SP04',
    name: 'Prof. Edward Langford',
    affiliation: 'Australian National University',
    specialty: 'Non-Classical & Intuitionistic Modals',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Ensure antisymmetry holds structurally without distorting S4 semantics for readers expecting arbitrary preorders.',
        'Explain in §10 and Appendix A that R represents partial-order causal/epistemic progression enforced by hybrid @_i □(◇i -> i).',
        'Antisymmetry motive clear in §10 & App. A',
        'Section 4 (§10) & Appendix A §1'
      ),
      mkPair(
        'Verify non-monotonic domains do not break substitution inside modal contexts.',
        'Restrict atomic satisfaction strictly via Strict Actualist Falsity checking t_k in D(w) at evaluation world w.',
        'Actualist substitution clause verified',
        'Appendix A §1 & Glossary'
      )
    ]
  },
  {
    expertId: 'SYN150-058',
    subPanelId: 'SYN-SP04',
    name: 'Dr. Giulia Romano',
    affiliation: 'Scuola Normale Superiore, Pisa',
    specialty: 'Proof Theory & Sequent Systems',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Prove that eliminating A4 genuinely removes redundancy without losing spatial screening.',
        'Document explicitly in §13 why spatial collar B_o and finite-duration update Σ_o mutually require one another inside A3.',
        'A3 consolidation rationale explicit in §13',
        'Section 5 (§13) & Theorem 3.1'
      ),
      mkPair(
        'Check all ASCII proof lines render cleanly in LaTeX verbatim blocks without UTF-8 corruption.',
        'Verify toAsciiVerbatimCode preserves 7-bit ASCII purity on Appendix A Theorem 1 proof lines.',
        '7-bit ASCII LaTeX passes test check',
        'generateSynthesePaperExports.ts & .test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-059',
    subPanelId: 'SYN-SP04',
    name: 'Prof. Samuel Takahashi-Reed',
    affiliation: 'UCLA',
    specialty: 'Meta-Logic & Completeness',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Philosophical journals reject unproved claims of decidability or completeness.',
        'Highlight Open Conjecture 1 transparently inside Appendix A, Section 4 (§10), Section 6 (§14), and Declarations.',
        'Completeness explicitly left open',
        'Declarations, §10, §14 & App. A'
      ),
      mkPair(
        'Make Theorem 3.1 state strictly what IS proven: finite partial-order soundness and 3-condition independence.',
        'Phrase Theorem 3.1 with surgical precision separating proven finite-frame soundness from open first-order completeness.',
        'Theorem 3.1 scope accurate and modest',
        'Section 5 (§13) Theorem 3.1 Box'
      )
    ]
  },
  {
    expertId: 'SYN150-060',
    subPanelId: 'SYN-SP04',
    name: 'Dr. Helena Novak',
    affiliation: 'Czech Academy of Sciences',
    specialty: 'Hybrid Semantics & Frame Correspondence',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Cross-verify that Table 10 truth values align one-to-one with evaluatePhilosophicalConsistency outputs.',
        'Check matchingCountermodel labels across Table 10, evaluatePhilosophicalConsistency, and verifyS4CountermodelsAndBarcan.',
        'M_~A1..M_~A3 identifiers 100% consistent',
        'synthesePhilosophyPaper.ts & Table 10'
      ),
      mkPair(
        'Pair every formal symbol introduced in Appendix A with its definition in Table 13 and Table 15.',
        'Maintain 1-to-1 coverage across Notation Index Table 13 and Symbol Glossary Table 15.',
        'Zero undefined formal symbols',
        'Table 13, Table 14 & Table 15'
      )
    ]
  },

  // === SYN-SP05 (Experts 061–075) ===
  {
    expertId: 'SYN150-061',
    subPanelId: 'SYN-SP05',
    name: 'Prof. Arnaud Lefebvre',
    affiliation: 'Université Paris 1 Panthéon-Sorbonne',
    specialty: 'Husserlian Time-Consciousness',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Husserl’s Hua X retention-based reflection specifically rejects infinite-regress objections against inner self-awareness.',
        'Engage Hua X (§§11–16, App. IX) and Hua XXXIII closely, proving retention grasps just-elapsed phase t-Delta t rather than live primal upsurge.',
        'Hua X & Hua XXXIII primary citations verified',
        'Section 2 (§4) & Bibliography'
      ),
      mkPair(
        'Hua I Fifth Meditation intersubjectivity must not be conflated with raw physical channel signals.',
        'Cite Hua I §§49–58 (Paarung) as phenomenological analogue for A2 intersubjective coordination without reducing life-world to physics.',
        'Paarung mapped carefully to A2',
        'Section 2 (§4) & Table 9'
      )
    ]
  },
  {
    expertId: 'SYN150-062',
    subPanelId: 'SYN-SP05',
    name: 'Dr. Astrid Lindholm-Kerr',
    affiliation: 'Heidelberg University',
    specialty: 'Kant’s Paralogisms & Transcendental Deduction',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Kantian apperception must not rely solely on secondary textbooks.',
        'Cite Critique of Pure Reason (B131–158, A341/B399–B432) alongside Strawson (1966), Brook (1994), Ameriks (2000), and Longuenesse (1998).',
        'Kant primary + 4 major commentators cited',
        'Section 2 (§4) & References'
      ),
      mkPair(
        'Connect non-ascriptive apperception carefully to deictic locus without psychologizing Kant.',
        'Contrast functional unifying "I think" against substantial Cartesian res cogitans in §4 and Table 2.',
        'Paralogism link accurate in §4 & Table 2',
        'Section 2 (§4) & Table 2'
      )
    ]
  },
  {
    expertId: 'SYN150-063',
    subPanelId: 'SYN-SP05',
    name: 'Prof. Benoît Mercier',
    affiliation: 'Université de Strasbourg',
    specialty: 'Michel Henry & Phenomenology of Life',
    scoreBefore: 10,
    recs: [
      mkPair(
        'Table 4 previously coded Michel Henry A1 ✓, contradicting text stating Henry rejects horizon manifestation.',
        'Correct Henry row in Table 4 to (✗, ✗, partial), aligning completely with §6 and Scope Exclusion E2.',
        'Henry row (✗, ✗, partial) asserted in tests',
        'Section 2 (§6), Table 4 & .test.ts'
      ),
      mkPair(
        'Preserve Henry’s genuine dissent rather than assimilating auto-affection into situated horizons.',
        'Explain Henry (1963/1973) worldless Night explicitly as theoretical boundary counter-position E2.',
        'Henry E2 boundary defense sharp',
        'Section 2 (§6) & Table 2'
      )
    ]
  },
  {
    expertId: 'SYN150-064',
    subPanelId: 'SYN-SP05',
    name: 'Dr. Lucia Benedetti',
    affiliation: 'Università degli Studi di Milano',
    specialty: 'Heidegger & Fundamental Ontology',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Scoring Heidegger numerically across axioms built on Vorhandenheit cuts betrays Sein und Zeit.',
        'Omit Heidegger from Table 4 scoring via Scope Exclusion E1 while analyzing Lichtung in §5 and Table 2.',
        'Heidegger omitted from Table 4 per E1',
        'Section 2 (§5), Table 2 & §8'
      ),
      mkPair(
        'Keep E1–E3 taxonomy identical across text, Table 3, and Figure 2.',
        'Align E1 (Heidegger/Bohm), E2 (Henry/Levinas), and E3 (Marion/Advaita) strictly across prose, Tables, Glossary, and Figure 2.',
        'E1–E3 alignment verified across SVG and text',
        'Section 2 (§5–6), Glossary & Fig. 2'
      )
    ]
  },
  {
    expertId: 'SYN150-065',
    subPanelId: 'SYN-SP05',
    name: 'Prof. Mathieu Delacroix',
    affiliation: 'Université catholique de Louvain',
    specialty: 'Levinas & Marion (Saturated Phenomena)',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Levinasian ethics rejects symmetric egalitarian reciprocity at its foundation.',
        'Code Levinas (✓, ✗, ✗) in Table 4 and classify asymmetrical alterity under Scope Exclusion E2.',
        'Levinas row matches §6 text and E2',
        'Section 2 (§6) & Table 4'
      ),
      mkPair(
        'Jean-Luc Marion’s saturated phenomenon overflows every finite bounding concept.',
        'Code Marion (✓, partial, ✗) in Table 4 and treat intuitive excess as Scope Exclusion E3.',
        'Marion row matches Table 3, Table 4 & E3',
        'Section 2 (§6), Table 3 & Table 4'
      )
    ]
  },
  {
    expertId: 'SYN150-066',
    subPanelId: 'SYN-SP05',
    name: 'Dr. Chloe Dubois',
    affiliation: 'Université de Toulouse',
    specialty: 'Sartre & Pre-Reflective Cogito',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Sartre’s Transcendence of the Ego is often misread as eliminative materialism.',
        'State clearly that Sartre places the Ego out in the world as transcendent constituted unity while preserving non-positional self-awareness.',
        'Sartre Ego distinction accurate in §5',
        'Section 2 (§5) & Table 2'
      ),
      mkPair(
        'Distinguish non-positional awareness (conscience (de) soi) cleanly from positional reflection.',
        'Align non-positional consciousness with non-objectifiable execution without attributing internal bit-registers to Sartre.',
        'Non-reductive Sartre alignment preserved',
        'Section 2 (§5)'
      )
    ]
  },
  {
    expertId: 'SYN150-067',
    subPanelId: 'SYN-SP05',
    name: 'Prof. Marco Bellini',
    affiliation: 'University of Turin',
    specialty: 'Merleau-Ponty & Embodied Phenomenology',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Touching–touched reversibility involves a real bodily gap rather than purely logical recursion.',
        'Present chiasmic écart in §5 and Table 2 as embodied non-coincidence paralleling A3 demarcation.',
        'Merleau-Ponty chiasm mapped accurately',
        'Section 2 (§5), Table 2 & Table 4'
      ),
      mkPair(
        'Keep phenomenological écart distinct from physical thermal dissipation.',
        'Frame F_Phen -> Sigma_Obs in §12 as non-reductive structural indexing rather than reduction of lived flesh.',
        'Non-reductive F_Phen functor emphasized',
        'Section 5 (§12) & Table 9'
      )
    ]
  },
  {
    expertId: 'SYN150-068',
    subPanelId: 'SYN-SP05',
    name: 'Dr. Céline Laurent',
    affiliation: 'Université Paris-Nanterre',
    specialty: 'Derrida & Deconstruction',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Treating Derridean différance as identical to biophysical temporal binding invites scholarly ridicule.',
        'Frame Derrida (1967, Ch. 5) explicitly as a qualified conceptual analogy—not textual identity—in §6, Table 3, and Table 4.',
        'Explicit "conceptual analogy" caveat present',
        'Section 2 (§6), Table 3 & Table 4'
      ),
      mkPair(
        'Cite exact primary chapter (La voix et le phénomène, Ch. 5) rather than vague secondary claims.',
        'Reference Derrida (1967), Ch. 5, pp. 60–69 cleanly in bibliography and §6.',
        'Derrida primary page span verified',
        'Section 2 (§6) & Bibliography'
      )
    ]
  },
  {
    expertId: 'SYN150-069',
    subPanelId: 'SYN-SP05',
    name: 'Prof. Stefan Lindemann',
    affiliation: 'Goethe-Universität Frankfurt',
    specialty: 'Foucault & Dispositif Analysis',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Foucault’s dispositif must trace to an actual primary interview/text rather than generic summaries.',
        'Cite Foucault (1977/1980) "The Confession of the Flesh" (Power/Knowledge, pp. 194–228) across text, Table 3, and references.',
        'Foucault (1977/1980) citation matched 1:1',
        'Section 2 (§6), Table 3 & References'
      ),
      mkPair(
        'Clarify how historical–institutional apparatuses shape A1 horizon and A3 admissibility boundaries.',
        'Integrate dispositif external constitution cleanly alongside Lacan $, Deleuze synthesis, and Nancy plural being.',
        'Table 3 rupture entries coherent',
        'Section 2 (§6) & Table 3'
      )
    ]
  },
  {
    expertId: 'SYN150-070',
    subPanelId: 'SYN-SP05',
    name: 'Dr. Olivier Gauthier',
    affiliation: 'Université de Genève',
    specialty: 'Phenomenology of Consciousness & Inner Time',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Explain why early Husserl (LI V) scores differently from late Bernau Husserl in Table 4.',
        'Unmerge Early Husserl (LI V Non-Egological, ✗ A3), Late Husserl (Bernau Retention, ✓ A3), and 5th Med. Paarung in Table 4.',
        'Three separate Husserl rows maintained in Table 4',
        'Table 4 & Section 2 (§4)'
      ),
      mkPair(
        'Ensure Husserl’s Urimpression vs Retention distinction illuminates NSOE rather than obscuring it.',
        'Show how reflection inspects retentional modification rather than capturing raw punctual origin concurrently.',
        'Hua X App. IX analysis concise and accurate',
        'Section 2 (§4)'
      )
    ]
  },
  {
    expertId: 'SYN150-071',
    subPanelId: 'SYN-SP05',
    name: 'Prof. Teresa Morales-Ruiz',
    affiliation: 'Complutense University of Madrid',
    specialty: 'Continental Ethics & Alterity',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Post-structuralist entries in Table 3 need clear structural mappings without forcing uniformity.',
        'Detail exact rupture mechanism and stress polarity for Derrida, Foucault, Lacan, Deleuze, Nancy, and Marion.',
        'All 6 Table 3 rows differentiated cleanly',
        'Table 3 & Section 2 (§6)'
      ),
      mkPair(
        'Emphasize in Section 2 that E1–E3 demarcate genuine counter-positions, not failures of rigor.',
        'Present E1–E3 respectfully as philosophical outer boundaries marking limits of operational modeling.',
        'Respectful boundary framing across §5–6 & §14',
        'Section 2 (§5–6) & Section 6 (§14)'
      )
    ]
  },
  {
    expertId: 'SYN150-072',
    subPanelId: 'SYN-SP05',
    name: 'Dr. Hélène Moreau',
    affiliation: 'Université de Lyon',
    specialty: 'French Contemporary Philosophy (Nancy & Deleuze)',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Jean-Luc Nancy’s singular plural co-existence anticipates intersubjective spacing prior to isolated subjects.',
        'Cite Nancy (1996/2000) Being Singular Plural explicitly under A2 co-exposition in §6, Table 3, and Table 4.',
        'Nancy (1996/2000) cited accurately',
        'Section 2 (§6), Table 3 & Table 4'
      ),
      mkPair(
        'Deleuze’s passive synthesis resists rigid binary cut boundaries.',
        'Code Deleuze (✓, partial, partial) in Table 4 and note virtual divergence in §6.',
        'Deleuze partial coding aligned with §6',
        'Section 2 (§6) & Table 4'
      )
    ]
  },
  {
    expertId: 'SYN150-073',
    subPanelId: 'SYN-SP05',
    name: 'Prof. Kaspar Hoffmann',
    affiliation: 'University of Basel',
    specialty: 'Stream of Consciousness & Specious Present',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Dainton (2000) overlap models of the specious present deserve explicit bridge to Husserlian retention.',
        'Cite Dainton (2000) inside §4 when mapping retentional overlap onto Allen algebra.',
        'Dainton (2000) integrated in §4 & Refs',
        'Section 2 (§4) & References'
      ),
      mkPair(
        'Differentiate phenomenological duration clearly from clock-time sampling bins.',
        'Preserve qualitative distinction between experiential thick present and neuro-chronometric TBW bounds.',
        'Phenomenal vs neural spans distinct',
        'Section 2 (§4) & Section 4 (§11)'
      )
    ]
  },
  {
    expertId: 'SYN150-074',
    subPanelId: 'SYN-SP05',
    name: 'Dr. Sabine Richter-Klein',
    affiliation: 'Albert-Ludwigs-Universität Freiburg',
    specialty: 'Lacanian Psychoanalysis & Philosophy',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Lacanian split subject $ and objet a mark symbolic non-closure rather than biological computation.',
        'Present Lacan (1966/2006; 1973/1978) structural remainder in §6 and Table 3 without psychologizing or physicalizing $.',
        'Lacan citation & symbolic scope accurate',
        'Section 2 (§6) & Table 3'
      ),
      mkPair(
        'Ensure diacritics and accents in French/German titles survive pure ASCII LaTeX compilation.',
        'Verify every accented French/German title converts via TEXT_LATIN_ACCENTS to clean 7-bit LaTeX commands.',
        'LaTeX ASCII filter preserves diacritics properly',
        'generateSynthesePaperExports.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-075',
    subPanelId: 'SYN-SP05',
    name: 'Prof. Nicolas Girard',
    affiliation: 'Université de Nantes',
    specialty: 'Transcendental Idealism & Phenomenology',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Justify why Level II phenomenological-transcendental arguments complement rather than duplicate Level I capacity proofs.',
        'Demonstrate how Level I establishes sub-personal hardware lag while Level II (Husserl/Kant/Lemma 2.1) establishes intentional horizon necessity.',
        'Level I vs Level II division explicit',
        'Section 1 (§2–3), Section 2 & verifyMultiLevelProofArchitecture'
      ),
      mkPair(
        'Maintain Wittgenstein Tractatus 5.632 epigraph as non-psychological framing limit for Section 2.',
        'Keep Tractatus 5.632 epigraph on Section 2 while clarifying structural limit of world against Cartesian res cogitans.',
        'Wittgenstein epigraph & text citation aligned',
        'Section 2 Epigraph & §6'
      )
    ]
  }
];
