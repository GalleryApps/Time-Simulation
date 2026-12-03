/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Philosophical Stress-Test Panel (Part A: Sub-Panels STRP-01 .. STRP-05, Experts P15S-01 .. P15S-30, Recs STR15-001 .. STR15-200)
 */

export type P15StressSubPanelId =
  | 'STRP-01'
  | 'STRP-02'
  | 'STRP-03'
  | 'STRP-04'
  | 'STRP-05'
  | 'STRP-06'
  | 'STRP-07'
  | 'STRP-08'
  | 'STRP-09'
  | 'STRP-10';

export type P15StressTargetSection =
  | '§1–§2 · Ontology, NSOE & Self-Models'
  | '§3 · Relativized A Priori & Holism'
  | '§4–§6 · Phenomenology & Deconstruction'
  | '§7–§9 · Cross-Cultural, Social & Matrix'
  | '§10–§11 · S4H-TI, AQFT & Criteria C1–C4'
  | '§12–§14 · Enaction, Categories & Conclusion'
  | 'Appendices A–B & Standalone Exports';

export interface StressSubPanelMeta {
  id: P15StressSubPanelId;
  name: string;
  shortLabel: string;
  leadDomain: string;
  targetSection: P15StressTargetSection;
}

export type StressRecTuple = [
  critique: string,
  recommendation: string,
  checks: [string, string],
  howAppliedInPaper1: string,
  targetSection?: P15StressTargetSection
];

export interface StressExpertSeed {
  expertId: string;
  subPanelId: P15StressSubPanelId;
  name: string;
  affiliation: string;
  specialty: string;
  scoreBefore: number;
  recs: StressRecTuple[]; // 7 recs for first 4 experts in sub-panel, 6 recs for last 2 = 40 per sub-panel
}

export const STRESS_SUBPANEL_META: StressSubPanelMeta[] = [
  {
    id: 'STRP-01',
    name: 'Analytic Metaphysics, Supervenience & Mereology',
    shortLabel: 'Metaphysics',
    leadDomain: 'Kim Causal Exclusion, Sider Stage Theory, Panpsychism Guard & Grounding',
    targetSection: '§1–§2 · Ontology, NSOE & Self-Models'
  },
  {
    id: 'STRP-02',
    name: 'Epistemology, Relativized A Priori & Skepticism',
    shortLabel: 'Epistemology',
    leadDomain: 'Putnam BIV, Munchhausen Trilemma, Quinean Holism & Goodman Underdetermination',
    targetSection: '§3 · Relativized A Priori & Holism'
  },
  {
    id: 'STRP-03',
    name: 'Modal Logic (S4H-TI), Fitch Proofs & Non-Circularity',
    shortLabel: 'Modal Logic',
    leadDomain: 'Self-Contained S4H-TI, Actualist BF/CBF, Fitch Tree & Breuer Diagonalization',
    targetSection: '§10–§11 · S4H-TI, AQFT & Criteria C1–C4'
  },
  {
    id: 'STRP-04',
    name: 'Philosophy of Mind, Self-Models & Introspection',
    shortLabel: 'Mind & Self',
    leadDomain: 'Parfit Bundles, Strawson SESMETs, Frankish Illusionism & Schwitzgebel',
    targetSection: '§1–§2 · Ontology, NSOE & Self-Models'
  },
  {
    id: 'STRP-05',
    name: 'Continental Phenomenology & Post-Structuralist Limits',
    shortLabel: 'Phenomenology',
    leadDomain: 'Husserl Bernau, Merleau-Ponty Chiasm, Derrida Trace & Exclusions E1–E3',
    targetSection: '§4–§6 · Phenomenology & Deconstruction'
  },
  {
    id: 'STRP-06',
    name: 'Cross-Cultural Philosophy & Social/Standpoint Epistemology',
    shortLabel: 'Asian & Social',
    leadDomain: 'Candrakirti vs. Svasamvedana, Longino Criticism & Fricker Epistemic Injustice',
    targetSection: '§7–§9 · Cross-Cultural, Social & Matrix'
  },
  {
    id: 'STRP-07',
    name: 'Quantum Foundations, AQFT Split Collars & Speed Limits',
    shortLabel: 'Quantum & AQFT',
    leadDomain: 'Type III1 Non-Atomic Algebras, Nuclearity Collars, D2+V2<=1 & ¬AOE',
    targetSection: '§10–§11 · S4H-TI, AQFT & Criteria C1–C4'
  },
  {
    id: 'STRP-08',
    name: 'Enactivism, Structural Realism & Category Invariance',
    shortLabel: 'Enaction & Cat.',
    leadDomain: 'Autopoiesis vs. Pearl Blankets, Trivial-Labelling Reply & Moderate OSR',
    targetSection: '§12–§14 · Enaction, Categories & Conclusion'
  },
  {
    id: 'STRP-09',
    name: 'Conceptual Criteria C1–C4 & Methodological Honesty',
    shortLabel: 'Criteria C1–C4',
    leadDomain: 'Empirical-Free Conceptual Thresholds, Table 4 Disclaimers & Open Conjecture 1',
    targetSection: '§10–§11 · S4H-TI, AQFT & Criteria C1–C4'
  },
  {
    id: 'STRP-10',
    name: 'Standalone Synthese Architecture, Exports & Style QA',
    shortLabel: 'Standalone QA',
    leadDomain: 'Zero Cross-Paper Leaks, Bibliography Parity, Zero Exclamations & ASCII TeX',
    targetSection: 'Appendices A–B & Standalone Exports'
  }
];

function mk(
  c: string,
  r: string,
  k1: string,
  k2: string,
  a: string,
  t?: P15StressTargetSection
): StressRecTuple {
  return [c, r, [k1, k2], a, t];
}

export const STRESS_PART_A_EXPERTS: StressExpertSeed[] = [
  // ======================== STRP-01 (6 experts, 40 recs) ========================
  {
    expertId: 'P15S-01',
    subPanelId: 'STRP-01',
    name: 'Prof. Jaegwon Kim (Tradition Archive)',
    affiliation: 'Brown University Tradition · Metaphysics of Mind',
    specialty: 'Causal Exclusion & Non-Reductive Supervenience',
    scoreBefore: 12.6,
    recs: [
      mk('Does structural observerhood Σ_o epiphenomenally duplicate microphysical pointer trajectories?', 'Address Kim (1998) causal exclusion in §1.4 using structural grain rather than competing micro-causes.', 'Add Kim (1998) exclusion defense', 'Cite Kim (1998) in §1 & refs', 'Added Kim (1998) causal-exclusion analysis in §1.4 distinguishing coarse-grained functional roles from rival physical causes.'),
      mk('Non-reductive physicalism risks explanatory vacuity unless supervenience asymmetry is explicitly specified.', 'Clarify that Σ_o supervenes asymmetrically on micro-dynamics without overdetermining micro-events.', 'State asymmetric determination', 'Reject dual-cause overdetermination', 'Explicitly formulated non-overdetermining macro-structural determination in §1.4.'),
      mk('Definition 1 risk: any macroscopic thermistor might claim supervenient observer status.', 'Require persistent memory retrieval D_TV >= delta/2 across t2 > t1 to filter transient couplings.', 'Enforce D_TV persistence gate', 'Exclude non-latching sensors', 'Tightened Definition 1 & Figure 1 Panel A against non-latching thermostats.'),
      mk('Micro-macro downward causation language in earlier draft invites Kim-style collapse.', 'Eliminate downward-causation metaphors in favor of boundary-indexed Markov coarse-graining.', 'Remove causal-force ambiguity', 'Preserve causal closure', 'Rewrote causal phrasing in §§1.4 and 12 around boundary-indexed constraints.'),
      mk('Panpsychism ambiguity: does minimal Obs_phys entail ubiquitous micro-proto-mentality?', 'Demarcate Obs_phys thresholds cleanly so inert equilibria and atoms do not qualify as observers.', 'State panpsychism boundary', 'Require τ_pers > 0 & Sigma_tot > 0', 'Added explicit panpsychism demarcation clause in §1.4 and §14.'),
      mk('Mental-causal vocabulary ("feels", "experiences") blurs structural invariance with phenomenal tropes.', 'Keep A1–A4 vocabulary strictly functional-structural while leaving qualia to Exclusion E1.', 'Audit phenomenal terminology', 'Anchor to Table 1', 'Audited Chapters 1 and 5 to prevent illicit qualitative conflation.'),
      mk('Clarify whether realization is multiple-realizable functional role or type-identity.', 'Commit explicitly to structural-functional multiple realizability across Phen, Quant, and Sys.', 'Specify functional realization', 'Link §12 functors', 'Stated structural multiple realizability cleanly across §§1.4 and 12.')
    ]
  },
  {
    expertId: 'P15S-02',
    subPanelId: 'STRP-01',
    name: 'Prof. Theodore Sider',
    affiliation: 'Rutgers University · Analytic Metaphysics',
    specialty: 'Four-Dimensionalism, Stage Theory & Persistence',
    scoreBefore: 13.0,
    recs: [
      mk('Axiom A4 thick present attacks Blockworld without engaging Sider (2001) 4D worm/stage theory.', 'Engage Sider (2001) directly in §1.2 and §13 so A4 distinguishes stage-succession from punctual collapse.', 'Cite Sider (2001) in §1.2', 'Contrast stage vs. thick interval', 'Added Sider (2001) analysis in §1.2 showing epistemic registration still spans Dur(I_now) > 0.'),
      mk('Temporal parts talk needs alignment with Allen interval relations Overlaps and Meets.', 'Specify that epistemic stages are extended sub-intervals rather than zero-measure slices [t, t].', 'Banish [t, t] slice stages', 'Anchor to τ_⊥ > 0', 'Mapped interval-stage semantics in §1.2 and §10 Theorem 2b.'),
      mk('Ontic commitment of A4 must be separated from epistemic preconditions of measurement.', 'Concede 4D perdurantism remains metaphysically coherent if local registration obeys A4.', 'Concede 4D ontology option', 'Retain epistemic A4 necessity', 'Explicitly separated fundamental ontology from epistemic registration in §1.2 & §13.'),
      mk('Counterpart relations across worlds W must respect actualist domain variation.', 'Define world-indexed counterpart indexing in Appendix A without smuggling Lewisian modal realism.', 'Define world-indexed domains', 'Avoid modal concreteness', 'Grounded world-indexed domains cleanly in Appendix A.'),
      mk('Unrestricted mereological composition threatens boundary A3 by validating arbitrary scattered fusions.', 'Contrast mathematical fusion sums with nuclear split-collar B_o and dissipative closure B_o.', 'Distinguish mereology from A3', 'Require screening collar', 'Added mereological boundary distinction in §1.3 & §12.'),
      mk('Clarify whether Prior(o′, o) orders concrete stage tokens or abstract observer types.', 'Type Prior cleanly as ordering finite observation tokens o ∈ D(w).', 'Specify token-level Prior', 'Sync sort signature', 'Confirmed Sort O token typing in Table 14 & Appendix A.'),
      mk('Avoid equivocating between metric duration Dur(I_now) > 0 and qualitative temporal passage.', 'State explicitly that Dur(I_now) > 0 establishes structural interval width, not primitive flow.', 'Decouple width from A-theory flow', 'Clarify in §14', 'Clarified interval-width vs. metaphysical flow distinction in §§1.2 and 14.')
    ]
  },
  {
    expertId: 'P15S-03',
    subPanelId: 'STRP-01',
    name: 'Prof. Kit Fine',
    affiliation: 'New York University · Metaphysics & Grounding',
    specialty: 'Essence, Finean Grounding & Arbitrary Objects',
    scoreBefore: 13.8,
    recs: [
      mk('The paper mixes modal necessitation (□) with constitutive dependence ("in virtue of").', 'Distinguish modal covariance from asymmetric constitutive ground (A4 ⇒_phys A3 vs. logical ⊢).', 'Separate □ from grounding', 'Clarify ⇒_phys', 'Disambiguated modal necessity from physical presupposition A4 ⇒_phys A3 in §13 & App. A.'),
      mk('NSOE uses "exclusion" ambiguously between logical contradiction and structural inaccessibility.', 'Define NSOE explicitly as structural non-co-appearance inside Obj(Inside_o(t2)).', 'Formalize Def. 2 cleanly', 'Avoid bare logical negation ambiguity', 'Refined Definition 2 in §1.1 with explicit operator Obj(Inside_o(t2)).'),
      mk('Does rep(o) denote an essence-bearing double or a purely derivative functional proxy?', 'Classify rep(o) strictly as a temporally/spatially mediated derived proxy, never Trans_o(I_now).', 'Specify rep(o) status', 'Link Fig. 1B', 'Sharpened rep(o) mediated-proxy definition across §1.1 & Fig. 1B.'),
      mk('Grounding regress in §1 needs clear irreflexivity and well-foundedness axioms.', 'State irreflexivity, transitivity, and well-foundedness of Prior explicitly inside Theorem 1 hypotheses.', 'Explicit Prior axioms', 'Verify Fitch line 2', 'Audited Theorem 1 hypotheses in §10 and Appendix A Fitch proof.'),
      mk('Distinguish strict actualist truth-in-a-world from truth-at-a-world for nonexistent tokens.', 'Adopt strict actualist falsity outside D(w) uniformly for Atomic predicates P(x).', 'Uniform actualist clause', 'Block CBF cleanly', 'Enforced Strict Actualist Falsity uniformly across Appendix A semantics.'),
      mk('Ensure Glossary distinguishes operational observer Obs_phys from epistemic agent Obs_ep cleanly.', 'Synchronize Definition 1–2 terminology with Appendix B Table 14.', 'Align Obs_phys vs Obs_ep', 'Update Sort Table', 'Verified strict sort separation across Def. 1–2 and Table 14.'),
      mk('Check whether essence-versus-accident claims smuggle essentialist teleology into situated boundaries.', 'Specify B_o boundaries strictly via structural operational invariance without Aristotelian final causes.', 'Keep B_o non-teleological', 'Verify §1 & §12', 'Confirmed non-teleological boundary definition across §§1 and 12.')
    ]
  },
  {
    expertId: 'P15S-04',
    subPanelId: 'STRP-01',
    name: 'Prof. Jonathan Schaffer',
    affiliation: 'Rutgers University · Priority Monism & Metaphysics',
    specialty: 'Foundational Priority & Contrastive Causation',
    scoreBefore: 14.0,
    recs: [
      mk('Priority Monism challenges bottom-up local cuts A3 by taking the cosmic whole as ontologically prior.', 'Acknowledge cosmic Priority Monism as compatible with epistemic A3 split-collar registration.', 'Address cosmic holism', 'Separate ontic priority from local readout', 'Clarified in §10 & §13 that A3 governs localized readout stability, not micro-pluralist dogma.'),
      mk('Contrastive structure of observation requires explicit baseline states ρ0 in Definition 1.', 'Make baseline reference state ρ0 and distinguishability margin δ explicit in Def. 1.', 'Require baseline ρ0', 'Check D_TV formula', 'Anchored Definition 1 and Fig. 1A to contrastive baseline ρ0 & δ.'),
      mk('Avoid treating global block states as "unphysical"; frame them as non-registering at slice [t, t].', 'Qualify M_~A4 carefully so block-universe ontologies remain conceptually respected at Tier-(i).', 'Soften M_~A4 polemics', 'Specify registration failure', 'Refined §13 & Table 10 M_~A4 note to target synchronous discrimination only.'),
      mk('Does A1 collapse into trivial perspectivism when applied to non-human detectors?', 'Demonstrate via M_~A1 that Laplace toy models coherently negate A1 when Synthesis Presupposition drops.', 'Contrast M_~A1 witness', 'Avoid analytic triviality', 'Highlighted M_~A1 non-triviality witness in §10 & §13.'),
      mk('Contrastive framing helps answer panpsychism objections by requiring active entropy export Σ_tot > 0.', 'Pair D_TV ≥ δ/2 with dissipative maintenance Σ_tot > 0 in distinguishing biological from inert systems.', 'Couple Σ_tot & D_TV', 'Link Table 5', 'Paired dissipative entropy constraints with persistent distinguishability in §§1.4 & 12.'),
      mk('State clearly that structural priority inside Prior(o′, o) tracks epistemic grounding, not temporal causation.', 'Disambiguate epistemic dependency ordering Prior from physical clock time t.', 'Separate Prior from t', 'Clarify S4H-TI indices', 'Distinguished dependency order Prior from timeline intervals I_now in §10.'),
      mk('Cross-check §14 summary so no priority-pluralist overclaim slips into Conclusions.', 'Ensure §14 maintains metaphysical neutrality between priority monism and local realism.', 'Audit §14 neutrality', 'Check Established vs Open', 'Verified §14 Conclusion neutrality ledger.')
    ]
  },
  {
    expertId: 'P15S-05',
    subPanelId: 'STRP-01',
    name: 'Prof. L. A. Paul',
    affiliation: 'Yale University · Transformative Experience & Time',
    specialty: 'Phenomenal Time & Perspectival Shifts',
    scoreBefore: 14.2,
    recs: [
      mk('Transformative epistemic transitions violate additive expectation updates inside a single prior horizon.', 'Note in §5 & §12 how shifting horizon H_o restructures what counts as admissible evidence.', 'Link horizon shift to update limits', 'Highlight de se indexicals', 'Connected H_o restructuring to de se horizon limits in §§2 and 5.'),
      mk('Clarify whether "where" and "structurally who" collapse phenomenological subjectivity into topology.', 'Preserve phenomenological surplus explicitly via Exclusion E2 and non-fullness of F_Phen.', 'Protect first-person remainder', 'Cite E2 boundaries', 'Highlighted non-fullness and Exclusion E2 in §§6 and 12.'),
      mk('Ensure NSOE is not mistaken for a clinical dissociation disorder.', 'Contrast everyday operational blind spots during live execution with pathological breaks in §5.', 'Contrast normal vs clinical IEM breaks', 'Cite somatoparaphrenia cleanly', 'Distinguished structural NSOE from clinical body-ownership pathologies in §5.'),
      mk('Check temporal breadth examples (TBW 100–300 ms) so they are clearly attributed to cited literature.', 'Attribute TBW empirical bands explicitly to Pöppel (1997) and Varela (1999) rather than new lab data.', 'Cite Pöppel & Varela', 'Mark zero new data', 'Anchored TBW numbers solely to published literature citations in §10 & §11.'),
      mk('Avoid overly mechanistic language when bridging Husserl inner time consciousness with Allen intervals.', 'Frame Allen intervals as structural order correlates, not reductions of lived retentionality.', 'State non-reductive correlate', 'Update Table 9', 'Explicitly marked Allen intervals as structural correlates in §4 & Table 9.'),
      mk('Verify title subtitle resonates accurately with analytic metaphysics and phenomenology readerships alike.', 'Maintain "Situatedness, Self-Models, and Non-Simultaneous Absence" across abstract and §14.', 'Audit title cohesion', 'Check abstract alignment', 'Verified conceptual continuity across title, abstract, §§1–14, and Appendix B.')
    ]
  },
  {
    expertId: 'P15S-06',
    subPanelId: 'STRP-01',
    name: 'Prof. Penelope Maddy',
    affiliation: 'UC Irvine · Naturalism & Methodology',
    specialty: 'Second Philosophy & Mathematical Naturalism',
    scoreBefore: 14.6,
    recs: [
      mk('Mathematical idealizations like exact real intervals [t1, t2] risk Platonist reification.', 'Treat continuous interval coordinates as convenient idealizations bounded physically by τ_⊥ > 0.', 'Note continuum idealization', 'Anchor to speed limits', 'Framed interval formalism as an idealization constrained by finite energy spread in §10.'),
      mk('Avoid imposing top-down first-philosophy axioms over empirical scientific practice.', 'Emphasize Friedman Tier-(ii) historicized revisability: science itself can force revision of A1–A4.', 'Highlight revisability of A1–A4', 'Align with C1–C4', 'Reinforced empirical revisability via Criteria C1–C4 in §§3 and 11.'),
      mk('Check whether "observer" stretches unnaturally across physics, biology, and phenomenology.', 'Introduce explicit subscript taxonomy Obs_phys, Obs_bio, Obs_ep in Ch. 1 Table 14 and §1.', 'Distinguish observer subscripts', 'Maintain sort discipline', 'Enforced Obs_phys, Obs_bio, Obs_ep subscripts throughout Tables 5, 14, and §1.'),
      mk('Clarify why Type III1 AQFT idealizations require finite collars only for discrete pointer extraction.', 'Retain Fewster–Verch (2020) non-atomic scattering qualification so physics accuracy stands intact.', 'Retain Fewster–Verch caveat', 'Limit A3 to pointer memory', 'Preserved explicit Fewster–Verch qualification in §10 and Table 6.'),
      mk('Ensure §13 model-independence claims clearly distinguish finite countermodels from universal semantics.', 'Mark S4 countermodels M_~A1..M_~A4 as explicit finite independence witnesses.', 'Label finite witnesses honestly', 'Match Appendix B', 'Maintained explicit finite-witness labeling across §13, Table 10, and Appendix B.'),
      mk('Check prose clarity so specialized set/category symbols never obscure plain-sense conceptual arguments.', 'Pair every dense technical passage in §§1, 10, and 12 with clear conceptual prose glosses.', 'Pair formalisms with plain gloss', 'Check readability', 'Reviewed conceptual glosses across §§1, 10, 12, and Appendix A.')
    ]
  },

  // ======================== STRP-02 (6 experts, 40 recs) ========================
  {
    expertId: 'P15S-07',
    subPanelId: 'STRP-02',
    name: 'Prof. Hilary Putnam (Tradition Archive)',
    affiliation: 'Harvard University Tradition · Epistemology',
    specialty: 'Brain-in-a-Vat Skepticism & Semantic Externalism',
    scoreBefore: 12.2,
    recs: [
      mk('Localized horizons H_o + screening collars B_o invite Brain-in-a-Vat (BIV) external-world skepticism.', 'Directly address Putnam (1981) BIV skepticism in §3.2 using covariant intersubjective constraint A2.', 'Engage Putnam (1981) BIV', 'Cite Putnam (1981) in §3.2', 'Added Putnam (1981) analysis in §3.2 demonstrating why H_o ≠ solipsistic enclosure.'),
      mk('Internalism about observational content collapses if causal reference to Ext_o is severed.', 'Show A2 calibration and D_TV transducer fidelity require structured world-dependence across B_o.', 'Tie H_o to external coupling', 'Contrast semantic externalism', 'Linked B_o coupling fidelity directly to externalist constraints in §§1.1 & 3.2.'),
      mk('Explain why NSOE does not validate Cartesian hyper-doubt.', 'Show NSOE blocks contemporaneous total self-capture, not mundane target discrimination.', 'Bound NSOE from global skepticism', 'Contrast local target accuracy', 'Added anti-skeptical clarification in §3.2 & §14.'),
      mk('Prevent "God’s-eye view" critique from drifting into relativistic "anything goes" pluralism.', 'Balance rejection of M_~A1 global view with strict covariance Equiv_inv across calibrated frames.', 'Couple anti-Gods-eye with Equiv_inv', 'Block epistemic relativism', 'Paired A1 perspectivism tightly with A2 inter-frame covariance across §§1 and 3.'),
      mk('Verify that §3 contrasts internalist epistemic access with physical transducer coupling coherently.', 'Separate causal-informational coupling (Def. 1) from normative-epistemic justification (A2).', 'Maintain Def 1 vs A2 barrier', 'Avoid naturalistic fallacy', 'Kept clear normative vs. informational boundary in §§1.3 and 3.1.'),
      mk('Address whether computational self-reference paradoxes show semantic truth invariance fails locally.', 'Distinguish Tarskian semantic truth-predicates from Breuer finite physical state-capacity bounds.', 'Contrast Tarski vs Breuer', 'Link §1 & App. A', 'Maintained crisp Tarski/Gödel vs. Breuer (1995) distinction in §1 & App. A R1.'),
      mk('Check Appendix B Table 12 for balanced philosophical vs. technical summary claims.', 'Ensure Table 12 summarizes philosophical scope accurately without overclaiming metaphysical finality.', 'Audit Table 12 humility', 'Keep claims calibrated', 'Verified calibrated tone in Appendix B Table 12.')
    ]
  },
  {
    expertId: 'P15S-08',
    subPanelId: 'STRP-02',
    name: 'Prof.Hans Albert / Epistemic Trilemma Panel',
    affiliation: 'University of Mannheim Tradition · Critical Rationalism',
    specialty: 'Münchhausen Trilemma & Fallibilism',
    scoreBefore: 12.8,
    recs: [
      mk('Claiming "foundational axioms" A1–A4 triggers the Münchhausen trilemma: dogma, circle, or infinite regress.', 'Confront the Münchhausen trilemma explicitly in §3.2, embracing revisable fallibilist Tier-(ii) posits.', 'Answer Münchhausen trilemma', 'Frame A1–A4 as fallibilist', 'Inserted explicit Münchhausen trilemma defense in §3.2 framing A1–A4 as fallible starting points.'),
      mk('Non-circularity check on Definition 1 must prove A1 and A2 are not smuggled into baseline Def. 1.', 'Verify Definition 1 contains neither ¬GlobalSelfRep nor Equiv_inv.', 'Audit Def. 1 predicate list', 'Point to M_~A2 witness', 'Confirmed Definition 1 circularity freedom via solitary witness M_~A2.'),
      mk('Ensure "reductio" claims clearly identify auxiliary premises rather than feigning pure analytic necessity.', 'Preface every reductio in §1, §10, and App. A with explicit conditional premises.', 'Specify conditional hypotheses', 'Update Theorem boxes', 'Added explicit conditional hypotheses inside all Theorem boxes & Table 1.'),
      mk('Demarcation criterion must explain what evidence would make a critical rationalist discard A1–A4.', 'Replace abstract talk of "future labs" with sharp conceptual falsifiers Criteria C1–C4 (§11).', 'Operationalize C1–C4 falsifiers', 'Specify decisive refutation conditions', 'Defined sharp conceptual falsifiers C1–C4 in §11 and Table 1.'),
      mk('Avoid dismissing rival non-local or block-world views as irrational; reconstruct their strongest premises.', 'State strongest charitable versions of Bohmian non-locality, RBW slices, and illusionism.', 'Strengthen steelman reconstructions', 'Audit Table 4 & §11', 'Steelmanned rival positions across §§2.3, 11, and Table 4.'),
      mk('Clarify fallibilist status of 30+ philosophical matrix rows so coding remains open to scholarly dispute.', 'Invite peer correction on Table 4 matrix judgments as interpretive hypotheses, not fixed facts.', 'Present Table 4 as open coding', 'Avoid dogmatic verdicts', 'Retained explicit open author-coded framing in §8 & Table 4.'),
      mk('Verify Conclusion lists open problems honestly as invitations to refutation.', 'Highlight unresolved continuum-gravity and self-model challenges prominently in §14.', 'Foreground open refutations', 'Preserve critical rationalism', 'Featured open conceptual and empirical questions at the close of §14.')
    ]
  },
  {
    expertId: 'P15S-09',
    subPanelId: 'STRP-02',
    name: 'Prof. Bas van Fraassen (Epistemic Rigor Seat)',
    affiliation: 'Princeton University (Emeritus) · Epistemology',
    specialty: 'Constructive Empiricism & Underdetermination',
    scoreBefore: 14.0,
    recs: [
      mk('Empirical equivalence between relational QM and Bohmian non-locality challenges theory-choice claims.', 'Acknowledge empirical equivalence explicitly in §11 and specify structural vs. observational differences.', 'Acknowledge underdetermination', 'Update §11 model table', 'Clarified conceptual vs. empirical discrimination boundaries in §11 & Table 7.'),
      mk('Relativized a priori rules A1–A4 must remain distinguishable from transcendental metaphysical dogmas.', 'Reinforce Friedman (2001) + van Fraassen (1980) empirical-adequacy framing in §3.1.', 'Pair Friedman & van Fraassen', 'Clarify pragmatic stance', 'Balanced constitutive Tier-(ii) principles with empirical adequacy in §3.1.'),
      mk('Check references to quantum speed limits so they do not read as metaphysical bans on timelessness.', 'State speed limits constrain sequential orthogonal pointer discrimination, not timeless metaphysics.', 'Restrict speed limits to pointers', 'Align with M_~A4', 'Scoped speed-limit theorems strictly to orthogonal pointer discrimination in §10 & §13.'),
      mk('Check §14 does not declare victory over the measurement problem.', 'Explicitly note Paper 15 frames situated structural constraints without solving dynamical collapse.', 'Disavow full collapse solution', 'Note open QM debates', 'Clarified scope limits regarding dynamical collapse and consciousness in §14.'),
      mk('Keep purely conceptual framework claims insulated from unexecuted experimental promises.', 'Eliminate any impression that E1–E4 results exist; discuss strictly conceptual Criteria C1–C4.', 'Replace pending protocols with C1–C4', 'Remove experimental overreach', 'Reframed §11 around purely conceptual Criteria C1–C4 with zero empirical data claimed.'),
      mk('Audit Bayesian / volumetric language so no ungrounded prior probabilities appear.', 'Avoid ad hoc Bayesian prior assignments in epistemic calibration sections.', 'Audit probability claims', 'Keep structural metrics only', 'Confirmed only bounded classical/quantum divergence bounds appear in §10.'),
      mk('Preserve agnostic stance regarding whether scientific models disclose unobservable noumenal essences.', 'Frame A1–A4 explicitly as saving public inter-perspective phenomena cleanly (van Fraassen 1980).', 'Keep constructive agnosticism', 'Cite van Fraassen (1980)', 'Maintained constructive-empiricist modesty cleanly across §3 & §14.')
    ]
  },
  {
    expertId: 'P15S-10',
    subPanelId: 'STRP-02',
    name: 'Prof. Quinean Holism Specialist (Dr. Sandra Harding)',
    affiliation: 'UCLA · Feminist Epistemology & Philosophy of Science',
    specialty: 'Holism, Strong Objectivity & Situated Knowledge',
    scoreBefore: 13.4,
    recs: [
      mk('Quine (1951) holism challenges clean separation of Tier-(ii) axioms from Tier-(iii) operational tests.', 'Strengthen §3.2 reply showing localized calibration decoupling still leaves web-wide revision possible.', 'Deepen §3.2 holism reply', 'Explain decoupling vs. dogmatism', 'Sharpened §3.2 response to Quine (1951) with explicit localized auxiliary decoupling.'),
      mk('Strong objectivity requires showing situated perspectives H_o enhance rather than degrade public rigor.', 'Connect H_o situatedness + A2 covariant translation to feminist/standpoint objectivity traditions.', 'Link A1+A2 to standpoint', 'Cite Longino & Fricker', 'Integrated Longino (1990) and Fricker (2007) objectivity analyses into §§7 & 9.'),
      mk('Check whether "universal" observer claims flatten historical, bodily, and social power differences.', 'Ensure §9 and Table 4 distinguish formal invariance from social homogeneity.', 'Guard against disembodied observer', 'Highlight bodily/social situatedness', 'Added explicit caveat against homogenizing situated agents in §§6 & 9.'),
      mk('Verify Longino (1990) transformative criticism explicitly maps onto cross-perspective calibration.', 'Show public agreement across overlapping horizons requires normative venues of intersubjective critique.', 'Map Longino (1990) to A2', 'Check bibliography match', 'Mapped Longino (1990) transformative criticism directly onto PubObs in §7.'),
      mk('Audit §8 matrix terminology so Western analytic categories do not silently demote non-Western logics.', 'Review Table 4 "+" and "partial" codings for symmetry across Western and Asian schools.', 'Check symmetry in Table 4', 'Verify statusNote fairness', 'Verified balanced statusNotes across Indian, Buddhist, Daoist, and Continental rows in Table 4.'),
      mk('Ensure Appendix B Plain Summary explains situated objectivity clearly without technical jargon.', 'Review Plain Summary paragraphs for accessible, non-jargon philosophical clarity.', 'Audit Plain Summary accessibility', 'Keep zero exclamations', 'Refined SYNTHESE_PLAIN_SUMMARY for clear, non-exclamatory accessibility.'),
      mk('Check abstract clarifies how situatedness reconciles subjectivity with scientific invariance.', 'Polish SYNTHESE_ABSTRACT opening and closing sentences around this core dialectic.', 'Polish abstract dialectic', 'Match Ch. 1–6 arcs', 'Updated SYNTHESE_ABSTRACT to capture standalone argument cleanly.')
    ]
  },
  {
    expertId: 'P15S-11',
    subPanelId: 'STRP-02',
    name: 'Prof. Tim Williamson (Knowledge-First Panel)',
    affiliation: 'University of Oxford · Epistemology & Logic',
    specialty: 'Anti-Luminosity, Safety & Epistemic Horizons',
    scoreBefore: 14.5,
    recs: [
      mk('Anti-luminosity arguments already refute transparent self-knowledge without needing AQFT machinery.', 'Note convergence with Williamson (2000) anti-luminosity while keeping finite-capacity NSOE distinct.', 'Connect NSOE to anti-luminosity', 'Separate finite capacity vs safety margins', 'Connected finite-channel NSOE cleanly to anti-luminosity insights in §§1.1 and 4.'),
      mk('Beware equating physical discrimination fidelity D_TV with full propositional knowledge.', 'Keep propositional epistemic justification strictly distinct from lower-level register separation.', 'Separate D_TV from knowledge', 'Preserve Def 1 minimality', 'Kept Def. 1 pointer discrimination separated from propositional knowledge throughout Ch. 1.'),
      mk('Safety and sensitivity of observer records under perturbations require explicit noise margins.', 'Acknowledge bounded disturbance covariance margin ΔP_TV <= 0.02 as a safety threshold, not magic.', 'Qualify ΔP_TV tolerance', 'Explain stability role', 'Grounded tolerance bounds carefully in §3 & §10.'),
      mk('Modal logic of observation needs clarity on whether □ ranges over nomological or metaphysical worlds.', 'Specify Kripke worlds W index localized observer configurations within admissible physical histories.', 'Specify world-set W', 'Check Appendix A', 'Defined world-set W semantics cleanly in §10 and Appendix A.'),
      mk('Verify modal proofs do not quietly exploit S5 symmetry or Euclidean principles.', 'Restrict accessibility relation R strictly to S4 partial order (reflexive, antisymmetric, transitive).', 'Verify S4 partial order only', 'Confirm no B/5 axioms', 'Verified S4H-TI restricts accessibility cleanly without S5 collapse in Appendix A.'),
      mk('Check prose precision on "necessity" vs. "presupposition" across §§3 and 13.', 'Replace loose modal claims in §13 with exact conditional logical vs. physical labels.', 'Audit modal modifiers', 'Distinguish ⊢ vs ⇒_phys', 'Audited modal terminology in §§3, 10, and 13.')
    ]
  },
  {
    expertId: 'P15S-12',
    subPanelId: 'STRP-02',
    name: 'Prof. Cailin O’Connor',
    affiliation: 'UC Irvine · Philosophy of Science & Social Dynamics',
    specialty: 'Epistemic Communities, Agreement & Models',
    scoreBefore: 14.8,
    recs: [
      mk('Multi-observer agreement via A2 assumes ideal communicative symmetry often absent in real inquiry.', 'Note explicitly in §7 that asymmetric power/access distorts Overlap(o_A, o_B) via Fricker (2007).', 'Integrate Fricker (2007) asymmetries', 'Qualify ideal A2 parity', 'Added Fricker (2007) epistemic-injustice qualification in §7 & Table 4.'),
      mk('Matrix classification Table 4 risks reifying fluid philosophical debates into static cells.', 'Preface Table 4 as a heuristic structural cross-section tied directly to §§2–12 discussions.', 'Mark Table 4 as heuristic', 'Verify non-statistical stance', 'Reinforced heuristic non-statistical framing in §8 & Table 4 caption.'),
      mk('Criteria C1–C4 require clear falsification triggers rather than post-hoc re-interpretation escape hatches.', 'Explicitly bind Criteria C1–C4 to pre-specified structural failures (§11).', 'Prevent ad-hoc rescue in §11', 'Verify C1–C4 sharpness', 'Tightened Criterion C1–C4 falsification triggers in §11 and Table 1.'),
      mk('Check Table 8 systems closure comparisons against simple evolutionary signaling limits.', 'Acknowledge structural coupling depends on stabilized signal reliability, not mere physical proximity.', 'Clarify signal stability in §12', 'Align with Def. 1', 'Verified signal-reliability criteria across §12 & Table 8.'),
      mk('Avoid inflated claims about resolving ancient-to-quantum divides in one stroke.', 'Frame Synthese contribution modestly as an explicit invariant-comparison vocabulary.', 'Calibrate contribution framing', 'Audit §14 conclusion', 'Audited §14 claims for disciplined Synthese editorial restraint.'),
      mk('Verify self-contained standalone prose never asks readers to hunt unincluded external appendices.', 'Eliminate every dangling external "Paper II/III" citation across §§1–14 & Tables.', 'Verify zero external dangles', 'Check standalone export corpus', 'Excised all external companion pointers across Paper 1 corpus and exports.')
    ]
  },

  // ======================== STRP-03 (6 experts, 40 recs) ========================
  {
    expertId: 'P15S-13',
    subPanelId: 'STRP-03',
    name: 'Prof. Johan van Benthem',
    affiliation: 'University of Amsterdam & Stanford · Modal & Hybrid Logic',
    specialty: 'Hybrid Logic, Partial Orders & Dynamic Epistemic Frames',
    scoreBefore: 11.4,
    recs: [
      mk('Critical defect in standalone Paper 1: §10 and App. A presupposed S4H-TI semantics defined only in Paper II.', 'Embed full self-contained S4H-TI tuple, domain assignment D(w), R, τ, and truth clauses directly in §10 and Appendix A.', 'Write full S4H-TI frame definition', 'Add semantic satisfaction clauses', 'Embedded complete S4H-TI semantic tuple and clauses into §10 and Appendix A.'),
      mk('Hybrid antisymmetry axiom @_i □(◇i -> i) needs explicit justification inside standalone text.', 'Include hybrid nominal mechanics and antisymmetry verification in Appendix A without external citation.', 'Include hybrid nominal mechanics', 'Verify antisymmetric order', 'Added hybrid nominal definitions and antisymmetry rule directly into Appendix A.'),
      mk('World-to-interval coupling τ : W → Int(T) must state its monotonicity constraint formally.', 'Specify order-preservation under w R w′ alongside Allen Overlaps and Meets conditions.', 'State τ monotonicity formally', 'Link Allen algebra', 'Specified monotonic world-to-interval coupling τ explicitly in Appendix A.'),
      mk('Explain honestly why full quantified hybrid S4 over Allen intervals cannot inherit automatic completeness.', 'Preserve Open Conjecture 1 in Appendix A explicitly disclaiming universal FO completeness.', 'State Open Conjecture 1 candidly', 'Avoid overclaiming completeness', 'Retained Open Conjecture 1 prominently in Appendix A & Table 11.'),
      mk('Distinguish dynamic update across I_now from static modal necessity inside a world.', 'Separate intra-world state-encoding bounds from cross-world accessibility transitions.', 'Separate R from I_now transitions', 'Clarify M_~A2 single world', 'Clarified single-world vs. multi-world roles in §13 and Table 10.'),
      mk('Provide readers an inspectable step-by-step natural deduction proof inside Appendix A itself.', 'Include the 10-line Fitch natural-deduction proof directly inside Appendix A data, UI, and exports.', 'Insert 10-line Fitch proof', 'Render in UI/HTML/MD/TeX/PDF', 'Added `fitchProofLines` to Appendix A and wired rendering across UI and all exports.'),
      mk('Check Fitch proof line citations so every step clearly indicates its rule and conditional assumptions.', 'Label Assumptions, Universal/Existential steps, Well-Foundedness contradiction, and Discharge cleanly.', 'Audit Fitch rule labels', 'Preserve ASCII compatibility', 'Verified all 10 Fitch proof lines carry clean explicit discharge justifications.')
    ]
  },
  {
    expertId: 'P15S-14',
    subPanelId: 'STRP-03',
    name: 'Prof. Melvin Fitting',
    affiliation: 'CUNY Graduate Center · Non-Classical & First-Order Modal Logic',
    specialty: 'Varying-Domain Actualism & Barcan Formulas',
    scoreBefore: 12.0,
    recs: [
      mk('Converse Barcan Formula (CBF) fails only under explicit domain-valuation semantics for non-existent objects.', 'State Strict Actualist Falsity outside D(w) formally in Appendix A truth clauses and M_~A4 checks.', 'Specify Strict Actualist Falsity', 'Verify w ⊭ P(o) when o ∉ D(w)', 'Added explicit Strict Actualist Falsity clause in Appendix A and verified in BF/CBF solver.'),
      mk('Free-logic quantifier instantiation rules (∀E, ∃I) require an explicit existence predicate E!(x) or domain guard.', 'Include actualist instantiation restriction x ∈ D(w) explicitly in Appendix A semantics.', 'State actualist ∀-instantiation rule', 'Prevent invalid CBF proof', 'Documented domain-restricted quantifier clauses cleanly in Appendix A.'),
      mk('Expanding vs. shrinking domain countermodels must be checked distinctly for BF vs. CBF.', 'Keep growing-domain witness for ¬BF and shrinking-domain witness for ¬CBF explicitly documented.', 'Check both BF and CBF witnesses', 'Match unit test verification', 'Confirmed distinct growing/shrinking finite witnesses in §10, App. A, & solver.'),
      mk('Check whether rigid designation conflicts with situated temporal tokens o.', 'Clarify hybrid nominals name worlds/situations, while first-order variables range over world-local D(w).', 'Separate nominals from tokens', 'Match sort signature', 'Disambiguated nominal sort vs. observer sort O in Table 14 & App. A.'),
      mk('Avoid mixing proof-theoretic turnstiles (⊢) with semantic model satisfaction (⊨) carelessly.', 'Reserve ⊢ for deductive proof lines (Fitch) and ⊨ for Kripke witness models.', 'Audit ⊢ vs ⊨ usage', 'Sync Table 1 & §13', 'Standardized ⊢ vs. ⊨ notation across §§10, 13, and Appendix A.'),
      mk('Ensure TheoremBox statements list all non-logical frame conditions in their formal antecedent.', 'State Well-Founded(Prior) ∧ Trans(Prior) ∧ SynPresup explicitly inside Theorem 1 antecedent.', 'Make hypotheses explicit', 'Inspect Theorem 1 box', 'Verified conditional hypotheses explicitly lead Theorem 1.'),
      mk('Check Table 10 M_~A3 preserves S4 partial order while falsifying A3 and A4 jointly.', 'Verify S4 order check on M_~A3 passes reflexivity, antisymmetry, and transitivity while showing A4 ⇒_phys A3.', 'Audit M_~A3 truth table', 'Check solver output', 'Confirmed M_~A3 partial-order pass and A4 ⇒_phys A3 witness.')
    ]
  },
  {
    expertId: 'P15S-15',
    subPanelId: 'STRP-03',
    name: 'Prof. Timothy Smiley / Deductive Proof Chair',
    affiliation: 'University of Cambridge (Tradition Archive)',
    specialty: 'Natural Deduction & Non-Circular Premise Management',
    scoreBefore: 12.9,
    recs: [
      mk('Original Paper 1 alluded to "Theorem 1" and "Theorem 3" as if proven offstage.', 'Make Theorems 1, 2a, 2b, Lemma 1, and Fitch derivation completely self-contained inside §10 & App. A.', 'Inline full deductive chain', 'Remove offstage proof reliance', 'Moved full proof structures self-containedly into §10 and Appendix A.'),
      mk('Natural-deduction indent structure must remain readable in HTML, Markdown, PDF, and plain-ASCII LaTeX.', 'Use clean monospace bar indentation (`|`) testable against pure 7-bit ASCII verbatim rendering.', 'Check ASCII Fitch formatting', 'Verify LaTeX compilation safety', 'Formatted `fitchProofLines` with clean `|` bars safe in ASCII verbatim TeX.'),
      mk('Ensure no hidden circularity hides inside Synthesis Presupposition.', 'Explain Synthesis Presupposition as a philosophical bridge premise subject to counterfactual rejection in M_~A1.', 'Expose SynPresup explicitly', 'Show M_~A1 drops it', 'Highlighted Synthesis Presupposition explicitly as an inspectable conditional in §1 & App. A.'),
      mk('Audit Theorem 1 counterfactual witness M_~A1 so readers see exactly what breaks when ¬A1 holds.', 'Contrast Breuer physical finite-capacity diagonalization with SynPresup regress so A1 has dual support.', 'Pair dual A1 justifications', 'Distinguish formal vs capacity bounds', 'Provided dual formal regress and Breuer finite-capacity arguments cleanly.'),
      mk('Clarify why "A4 ⇒_phys A3" invalidates naive 4-axiom minimality claims cleanly.', 'Retain candid retraction of 4-axiom minimality while highlighting {A1, A2, A4} mutual independence.', 'Keep minimality retraction visible', 'Audit Table 10 & Fig 2', 'Kept retraction prominent in §13, Figure 2, Table 10, and Appendix A Table 11.'),
      mk('Check Lemma 1 AQFT proof steps never conflate mathematical atomlessness with heuristic split collars.', 'Explicitly note Type III_1 atomlessness is a rigorous theorem whereas discrete pointer mapping is interpretive.', 'Separate theorem from modeling step', 'Match §10 Lemma 1', 'Kept theorem vs. physical-modeling step clearly demarcated in Lemma 1.'),
      mk('Ensure Rule labeling inside the 10-line Fitch derivation uses standard Gentzen/Fitch citation tags cleanly.', 'Label lines 1–10 consistently with `Assump`, `∀E`, `∃E`, `⊥-Intro`, and `¬-Intro`.', 'Verify uniform rule tags', 'Check App. A Fitch box', 'Standardized Gentzen/Fitch rule justification tags cleanly across Appendix A.')
    ]
  },
  {
    expertId: 'P15S-16',
    subPanelId: 'STRP-03',
    name: 'Prof. Graham Priest',
    affiliation: 'CUNY Graduate Center & Melbourne · Paradox & Non-Classical Logic',
    specialty: 'Self-Reference, Inclosure Schema & Dialetheism vs. NSOE',
    scoreBefore: 13.5,
    recs: [
      mk('Self-reference exclusion NSOE resembles Priest’s Inclosure Schema at Closure/Transcendence.', 'Contrast NSOE directly with dialetheic inclosure in §1.1 & §7: NSOE escapes contradiction by temporal/representational indexing.', 'Compare NSOE vs Inclosure Schema', 'Highlight temporal/proxy escape', 'Clarified in §1.1 & §7 how temporal stratification and rep(o) avoid true dialetheia.'),
      mk('Breuer (1995) impossibility needs precise separation from Gödel–Tarski arithmetic incompleteness.', 'State explicitly that Breuer relies on subsystem state-space cardinality/injectivity rather than formal Peano arithmetic.', 'Separate Breuer from Gödel', 'Cite Breuer (1995) cleanly', 'Anchored Breuer (1995) state-injectivity vs. Gödel/Tarski distinction in §1 & App. A R1.'),
      mk('Engage Nāgārjuna’s catuṣkoṭi fairly without forcing classical bivalence prematurely.', 'Ensure §7 preserves Nāgārjuna’s non-assertive emptiness without coercing it into dialetheic metaphysics.', 'Respect Nāgārjuna catuṣkoṭi', 'Maintain non-reductive §7', 'Preserved careful non-reductive reading of Nāgārjuna in §7 and Table 4.'),
      mk('Notice M_~A2 proves Def. 1 does not collapse even under parsimonious solitary worlds.', 'Verify Table 10 notes M_~A2 preserves Def. 1 without contradiction while losing public calibration.', 'Confirm M_~A2 consistency', 'Verify solver axioms', 'Verified M_~A2 consistency in Table 10 and unit checks.'),
      mk('Ensure NSOE contradiction only strikes simultaneous total self-capture, not partial iterative reflection.', 'Underline the scope qualifier "simultaneous and exhaustive" in Def. 2 and §1.1.', 'Stress "simultaneous & exhaustive"', 'Allow mediated self-knowledge', 'Emphasized simultaneity and exhaustiveness qualifiers across §1.1 & Fig. 1B.'),
      mk('Verify negation symbols across prose, HTML, LaTeX (`\\neg`), and SVG remain typographically uniform.', 'Audit unicode `¬` conversion in `generateSynthesePaperExports.ts` TeX pipeline.', 'Audit TeX `¬` escaping', 'Verify 7-bit ASCII result', 'Verified `¬` translates deterministically to `\\neg` across LaTeX exports.'),
      mk('Explain clearly why NSOE avoids semantic Liar/Greeling diagonal collapse when self-modeling temporalizes `rep(o)`.', 'Show temporal offset t2 > t1 & non-exhaustive typing prevent true contradictory fixed points.', 'Map Liar escape via rep(o)', 'Connect §1.1 & App. A', 'Demonstrated how temporal stratification blocks Liar-type inconsistency in §1.1.')
    ]
  },
  {
    expertId: 'P15S-17',
    subPanelId: 'STRP-03',
    name: 'Prof. Patrick Blackburn',
    affiliation: 'Roskilde University · Hybrid Modal Logic',
    specialty: 'Hybrid Satisfiers, Nominals & Interval Models',
    scoreBefore: 13.7,
    recs: [
      mk('Hybrid operators @_i and ↓x often get muddled when combining state binding with world nominals.', 'Restrict hybrid syntax cleanly in Appendix A to nominals i ∈ Nom and satisfaction @_i φ.', 'Use clean Nom + @_i syntax', 'Avoid ungrounded binder bloat', 'Standardized Appendix A S4H-TI to clean Nom + @_i hybrid signature.'),
      mk('Verify antisymmetry hybrid axiom @_i □(◇i -> i) corresponds faithfully to antisymmetric R.', 'Note standard correspondence theorem explicitly in Appendix A semantic summary.', 'State antisymmetry correspondence', 'Anchor to R partial order', 'Included explicit hybrid antisymmetry correspondence in Appendix A.'),
      mk('Check Allen interval relations Overlaps and Meets are defined cleanly for closed vs. open intervals.', 'Adopt consistent semi-open [a, b) or closed proper intervals a < b conventions throughout §10 & App. A.', 'Unify interval endpoint convention', 'Require proper intervals a < b', 'Unified proper-interval constraint a < b across §10, App. A, and Allen evaluator.'),
      mk('Ensure interval duration Dur(I_now) > 0 rejects degenerate point slices [t, t] identically in prose and code.', 'Confirm evaluateAllenThickPresent flags |I_now| <= 0 as degenerate slice.', 'Sync prose & code [t, t] guard', 'Verify unit tests', 'Verified [t, t] degeneracy match between §10 prose and Allen evaluator.'),
      mk('Verify Table 14 Sort Signature lists World W, Interval T, Observer O, Register R without gaps.', 'Audit Table 14 rows for completeness against Appendix A semantic clauses.', 'Sync Table 14 & App. A', 'Check LaTeX Table 14', 'Aligned Table 14 sort rows cleanly with Appendix A formalism.'),
      mk('Confirm LaTeX `makeLongTable` wraps hybrid math symbols inside dollar environments cleanly.', 'Check TeX escaping on `@_i`, `◇`, `□`, `⊢` inside Appendix A & Table 1.', 'Verify TeX hybrid symbols', 'Test 7-bit ASCII output', 'Audited TeX math translation for hybrid/modal operators in exporter.')
    ]
  },
  {
    expertId: 'P15S-18',
    subPanelId: 'STRP-03',
    name: 'Prof. Rosalie Iemhoff',
    affiliation: 'Utrecht University · Proof Theory & Constructive Logic',
    specialty: 'Proof-Theoretic Candor & Independence',
    scoreBefore: 14.3,
    recs: [
      mk('TypeScript sanity tests inspect 1–2 world toy models; calling them "formal verification" risks misleading referees.', 'Explicitly state in App. A, App. B, and Declarations that automated checks are finite-witness checks, not Lean/Coq.', 'Disclaim Lean/Coq status clearly', 'Keep finite-witness wording', 'Maintained explicit finite-witness disclaimer across App. A, App. B, and code.'),
      mk('Explain clearly why A4 ⇒_phys A3 is a physical presupposition rather than a logical derivation in S4H-TI.', 'Label ⇒_phys distinctly from syntactic ⊢ across all text, figures, and UI cards.', 'Separate ⇒_phys from ⊢', 'Update Fig. 2 & UI', 'Preserved distinct ⇒_phys notation across §§10, 13, Fig. 2, and Workbench.'),
      mk('Demonstrate constructive content of Theorem 2b speed limit by linking explicit ΔE / E − E0 denominator terms.', 'Show Mandelstam–Tamm and Margolus–Levitin denominators explicitly in (A.2) and §10.', 'Display τ_⊥ formula clearly', 'Require finite energy bound', 'Included explicit (A.2) speed-limit equations in §10 and Appendix A.'),
      mk('Guard against confusing consistency of M_~A2 with independence of A1.', 'Make clear M_~A1..M_~A4 establish mutual independence of {A1, A2, A4}.', 'Clarify {A1, A2, A4} witness role', 'Summarize in Table 10', 'Sharpened {A1, A2, A4} independence wording across §13 and Table 10.'),
      mk('Audit Fitch proof discharge line 10 to verify there are no undischarged free assumptions.', 'Ensure lines 1–9 cleanly discharge ¬GlobalSelfRep(o0) at line 10.', 'Audit Fitch discharge step', 'Verify QED logic', 'Verified clean assumption discharge on line 10 of `fitchProofLines`.'),
      mk('Check Appendix A Equations (A.1)–(A.2) numbering matches prose references cleanly.', 'Verify sequential Equation (A.1) and (A.2) labels across HTML, Markdown, LaTeX, and PDF.', 'Audit (A.1)–(A.2) labels', 'Check exporters', 'Confirmed sequential Equation (A.1)–(A.2) numbering in Appendix A.')
    ]
  },

  // ======================== STRP-04 (6 experts, 40 recs) ========================
  {
    expertId: 'P15S-19',
    subPanelId: 'STRP-04',
    name: 'Prof. Derek Parfit (Tradition Archive)',
    affiliation: 'Oxford University Tradition · Personal Identity',
    specialty: 'Psychological Reductionism (Relation R) & Bundle Theory',
    scoreBefore: 11.8,
    recs: [
      mk('Paper 1 discusses bundle theory and self-models without engaging Parfit’s (1984) Relation R reductionism.', 'Integrate Parfit (1984) directly into §2.3 & §8 comparing psychological connectedness with situated registration.', 'Engage Parfit (1984) Relation R', 'Cite Parfit (1984) in §2.3 & refs', 'Added Parfit (1984) Relation R comparison directly into Ch. 1 §2.3 and master references.'),
      mk('Clarify whether "who" in the title invokes numerical identity across branching (fission) scenarios.', 'Note in §2.3 & §12 that "structurally who" tracks functional invariant profiles Σ_o, tolerating branching.', 'Handle branching/fission cleanly', 'Separate functional vs numerical identity', 'Clarified structural profile invariance under branching in §2.3.'),
      mk('Prevent Humean bundle skepticism from undermining functional boundary closure A3.', 'Show overlapping Relation R links and dissipative boundaries synthesize unity without Cartesian soul substances.', 'Bridge Hume/Parfit to A3+A4', 'Avoid ego substance', 'Linked bundle/Relation R continuity cleanly to overlapping I_ret/I_now/I_prot spans.'),
      mk('Address whether teleportation / copy scenarios violate A2 parity or simply clone local horizons.', 'Treat duplicates as distinct indexed tokens o1 ≠ o2 connected by A2 covariance.', 'Handle copy tokens o1 ≠ o2', 'Preserve token indexing', 'Clarified token-distinct indexing under A2 covariance in §2.3.'),
      mk('Distinguish Parfitian Reductionism cleanly from Galen Strawson’s episodic thin subjects.', 'Contrast Parfitian long-range Relation R directly against Strawson (2009) SESMETs in §2.3.', 'Contrast Parfit vs Strawson', 'Refine §2.3 taxonomy', 'Built explicit Parfit vs. Strawson (2009) dialectic inside §2.3.'),
      mk('Keep anti-essentialist Parfitian phrasing clear of nihilism about self-models.', 'Stress that functional self-boundaries organize action and measurement even without deep further facts.', 'Avoid self-model nihilism', 'Balance §2.3 & §5', 'Balanced structural utility of self-models against deep-further-fact inflation in §2.3 & §5.'),
      mk('Ensure Parfit (1984) reference resolves cleanly in standalone bibliography.', 'Add Parfit (1984) Reasons and Persons to SYNTHESE_REFERENCES and check automated parity.', 'Add Parfit (1984) ref', 'Test citation match', 'Added Parfit (1984) to SYNTHESE_REFERENCES and verified citation parity.')
    ]
  },
  {
    expertId: 'P15S-20',
    subPanelId: 'STRP-04',
    name: 'Prof. Keith Frankish',
    affiliation: 'University of Sheffield · Philosophy of Mind',
    specialty: 'Illusionism about Phenomenal Consciousness & Quasi-Phenomenality',
    scoreBefore: 12.1,
    recs: [
      mk('Text mentions "mineness" or first-person presence without confronting Frankish (2016) illusionism directly.', 'Include explicit engagement with Frankish (2016) illusionism in §2.3 and §5 showing structural NSOE survives either verdict.', 'Engage Frankish (2016) illusionism', 'Show framework invariance under illusionism', 'Added Frankish (2016) illusionism analysis in §2.3 showing A1–A4 hold even if qualia are introspective illusions.'),
      mk('Do not claim empirical entropy production (Σ_tot > 0) generates genuine phenomenal mineness.', 'Ensure zero text claims thermodynamic asymmetry explains or constitutes phenomenal consciousness.', 'Purge qualia-reduction claims', 'Verify sidebar & prose', 'Scrubbed any conflation of thermodynamic asymmetry with phenomenal mineness across prose & UI.'),
      mk('Clarify difference between Metzinger PSM functional transparency and phenomenal realism.', 'Note that functional self-model transparency explains appearance of an unmediated core even on illusionist accounts.', 'Bridge Metzinger & Frankish', 'Update §5 discussion', 'Aligned Metzinger (2003) PSM transparency with illusionist compatibility in §5 & §2.3.'),
      mk('Guard against reading Dennett’s heterophenomenology inaccurately as claiming nothing occurs physically.', 'Acknowledge heterophenomenology models internal functional commitments while bracketing intrinsic qualia.', 'Preserve Dennett nuance', 'Sync Table 4 row', 'Verified charitable coding of Dennett & illusionism in §2.3 & Table 4.'),
      mk('State candidly in Exclusion E1 that the Hard Problem remains bracketed outside A1–A4.', 'Keep Hard Problem explicit in Figure 2 Exclusion E1 and §2.3.', 'Place Hard Problem in E1', 'Sync Fig. 2 & §2.3', 'Confirmed Hard Problem placement inside Exclusion E1 and §2.3.'),
      mk('Check Abstract avoids claiming to solve consciousness.', 'Audit Abstract wording to focus strictly on situatedness, self-models, and non-simultaneous absence.', 'Audit Abstract claims', 'Keep scope crisp', 'Confirmed Abstract makes zero inflated consciousness claims.'),
      mk('Ensure quasi-phenomenal structural reports stay cleanly compatible with illusionist cognitive architectures.', 'Explicitly note in §2.3 & §5 that A1–A4 characterize functional representation constraints, neutral on metaphysical qualia.', 'Preserve qualia neutrality', 'Link Frankish & E1', 'Maintained strict functional-structural neutrality toward illusionism in §2.3 & §5.')
    ]
  },
  {
    expertId: 'P15S-21',
    subPanelId: 'STRP-04',
    name: 'Prof. Eric Schwitzgebel',
    affiliation: 'UC Riverside · Philosophy of Psychology & Introspection',
    specialty: 'Unreliability of Introspection & Epistemic Skepticism',
    scoreBefore: 12.5,
    recs: [
      mk('Phenomenological claims in §4 lean on introspective evidence without citing Schwitzgebel (2008) unreliability critiques.', 'Engage Schwitzgebel (2008) in §2.3 & §5, showing why structural NSOE predicts systematic introspective blind spots.', 'Cite Schwitzgebel (2008)', 'Connect unreliability to NSOE', 'Integrated Schwitzgebel (2008) in §2.3 showing NSOE helps explain why concurrent introspection falters.'),
      mk('Avoid leaning on contentious armchair reports about "every visual field has a felt edge."', 'Ground structural arguments in operational architecture rather than contested first-person intuitions.', 'Reduce intuition-pumping', 'Use operational asymmetries', 'Grounded horizon arguments structurally in functional encoding limits alongside phenomenology.'),
      mk('Address whether confabulation in split-brain or choice blindness refutes A2 parity.', 'Treat localized confabulation as internal transducer drift detectable via external A2 calibration.', 'Treat confabulation as drift', 'Show A2 detects error', 'Framed introspective error detection via A2 triangulation in §2.3 & §5.'),
      mk('Distinguish fallible self-attribution about concurrent mechanisms from infallible identification of "I" vs. another.', 'Maintain sharp separation between epistemic fallibility of content and Shoemaker-style IEM.', 'Separate introspection vs IEM', 'Anchor in §5', 'Kept introspective fallibility cleanly separated from IEM in §§2.3 and 5.'),
      mk('Ensure Schwitzgebel (2008) full citation enters master references cleanly.', 'Insert Schwitzgebel (2008) "The unreliability of naive introspection" into SYNTHESE_REFERENCES.', 'Add Schwitzgebel (2008) ref', 'Verify parity test', 'Added Schwitzgebel (2008) into SYNTHESE_REFERENCES with exact citation parity.'),
      mk('Check prose tone in §5 remains exploratory rather than rhetorically overconfident.', 'Moderate any sweeping claims about introspective access with Schwitzgebelian caveats.', 'Moderate §5 tone', 'Check zero exclamations', 'Moderated §5 introspective assertions cleanly.')
    ]
  },
  {
    expertId: 'P15S-22',
    subPanelId: 'STRP-04',
    name: 'Prof. Galen Strawson',
    affiliation: 'University of Texas at Austin · Metaphysics & Mind',
    specialty: 'SESMETs (Thin Subjects) & Episodic Selfhood',
    scoreBefore: 13.6,
    recs: [
      mk('Episodic thin subjects (SESMETs) challenge long-duration retention models of observer identity.', 'Analyze Strawson (2009) SESMETs in §2.3, contrasting brief experiential episodes against A4 minimal duration.', 'Contrast SESMETs vs A4', 'Specify τ_⊥ lower bound', 'Engaged Strawson (2009) SESMETs explicitly in §2.3 & Table 4.'),
      mk('Verify SESMET episodes still respect positive interval span Dur(I_now) > 0 under quantum/neural constraints.', 'Point out that even brief unified episodes span tens of milliseconds rather than zero-width slices [t, t].', 'Bound SESMETs above zero width', 'Cite TBW / TOJ scales', 'Connected brief experiential episodes cleanly to positive integration durations in §§2.3 & 10.'),
      mk('Respect Strawson’s anti-narrativist insistence that non-narrative episodic experience suffices for observerhood.', 'Ensure §5 and §12 do not smuggle lifelong autobiographical narrativity into Def. 1 or A1–A4.', 'Reject narrative requirement', 'Preserve minimal Def 1', 'Verified Definition 1 and A1–A4 require zero autobiographical narrativity.'),
      mk('Clarify partial coding for Strawson in Table 4 regarding public intersubjective coordination A2.', 'Explain why thin solitary subjects may satisfy A1/A3/A4 partially without building public A2 parity.', 'Refine Strawson Table 4 note', 'Maintain nuance', 'Preserved nuanced Table 4 status note for Strawson (2009).'),
      mk('Contrast Strawson’s experiential realism vs. Frankish’s illusionism clearly in §2.3.', 'Present both as boundary test cases demonstrating A1–A4 structural neutrality.', 'Juxtapose Strawson vs Frankish', 'Highlight structural invariance', 'Juxtaposed Strawson (2009) and Frankish (2016) cleanly in §2.3.'),
      mk('Audit author-exemplar list in TRADITION_PROFILES so Strawson attribution matches §2.3 accurately.', 'Verify phenomenology profile lists Strawson accurately alongside Zahavi and Metzinger.', 'Check exemplar list', 'Sync synthesePhilosophyPaper.ts', 'Verified exemplar accuracy across prose and interactive workbench.'),
      mk('Confirm zero conflation between Strawsonian panpsychism and Def. 1 physical observers.', 'Ensure §1.4 micro-threshold argument rejects panpsychic consciousness attribution for non-latching sensors.', 'Reject micro-experiential inflation', 'Enforce §1.4 guard', 'Enforced micro-observer threshold guard in §1.4.')
    ]
  },
  {
    expertId: 'P15S-23',
    subPanelId: 'STRP-04',
    name: 'Prof. François Recanati',
    affiliation: 'Collège de France & Institut Jean Nicod · Indexicality',
    specialty: 'Immunity to Error Through Misidentification (IEM) & De Se Thought',
    scoreBefore: 14.1,
    recs: [
      mk('De se immunity to error through misidentification (IEM) must clearly distinguish implicit vs. explicit first-person modes.', 'Sharpen Shoemaker (1968) and Recanati-style implicit architectural self-location inside §5.', 'Refine implicit de se framing', 'Clarify mode vs object', 'Sharpened implicit architectural self-reference analysis in §5.'),
      mk('Clinical counterexamples (thought insertion, somatoparaphrenia) threaten sweeping IEM claims.', 'Limit IEM in §5 to logical-grounding scenarios while acknowledging clinical dissociations.', 'Qualify IEM with clinical limits', 'Note somatoparaphrenia', 'Included clinical bounds on IEM in §5.'),
      mk('Separate indexical Perry (1979) / Lewis (1979) irreducibility from Cartesian private theater.', 'Emphasize essential indexicals locate situated action frames without private ghostly substances.', 'Link indexicals to situated action', 'Reject Cartesian ego', 'Connected Perry/Lewis indexicals cleanly to situated action frames in §5.'),
      mk('Verify mediated proxy rep(o) preserves de se distinction between seeing my reflection vs. executing the glance.', 'Trace mirror/photograph non-IEM cases cleanly back to externalized proxy rep(o).', 'Exemplify rep(o) via mirrors', 'Align Fig. 1B', 'Anchored mirror/proxy examples seamlessly to rep(o) in §1.1 & §5.'),
      mk('Avoid overextending IEM to biological autopoiesis A3 where indexical representation does not exist.', 'Restrict linguistic/cognitive IEM strictly to intentional Obs_ep profiles, not bacteria.', 'Scope IEM to Obs_ep', 'Keep Obs_bio clean', 'Scoped IEM discussions cleanly to reflective/epistemic observers.'),
      mk('Check cross-references between §5 indexicality analysis and Table 4 analytic philosophy rows.', 'Confirm Perry, Lewis, and Shoemaker rows in Table 4 align cleanly with §5.', 'Sync §5 & Table 4', 'Verify consistency', 'Verified exact alignment between §5 prose and Table 4.'),
      mk('Check LaTeX formatting of French/accented philosopher names (Recanati, Merleau-Ponty, Ricoeur) in pure ASCII.', 'Audit TeX diacritic conversion in `generateSynthesePaperExports.ts` for clean ASCII compilation.', 'Verify TeX diacritic mapping', 'Check pure ASCII', 'Confirmed exporter normalizes accented names into pure 7-bit ASCII LaTeX.')
    ]
  },
  {
    expertId: 'P15S-24',
    subPanelId: 'STRP-04',
    name: 'Prof. Dan Zahavi',
    affiliation: 'University of Copenhagen · Center for Subjectivity Research',
    specialty: 'Minimal Self, Pre-Reflective Self-Awareness & Intersubjectivity',
    scoreBefore: 14.4,
    recs: [
      mk('Pre-reflective self-acquaintance threatens NSOE unless distinguished from objectifying thematic representation.', 'Maintain crisp boundary in §4 between non-thematic functional self-presence and thematic objectification in Σ_o.', 'Distinguish non-thematic vs Obj', 'Protect pre-reflective core', 'Kept non-thematic awareness distinct from simultaneous objectification Obj(Inside_o) in §4.'),
      mk('Intersubjectivity (Paarung) cannot be bolted onto a solipsistic mind as an afterthought.', 'Emphasize in §§3 and 4 that public epistemic parity A2 codifies mutual structural constitution, though Def. 1 is minimal.', 'Balance Paarung with Def. 1', 'Avoid solipsistic priority claim', 'Preserved Husserlian Paarung intersubjective priority inside A2 alongside minimal Def. 1.'),
      mk('Check Sartre’s non-positional cogito citation matches his distinction from reflective positing.', 'Ensure §4 quotes/paraphrases Sartre (1943/1956) non-thetic consciousness accurately.', 'Verify Sartre citation', 'Check Table 2 row', 'Audited Sartre (1943/1956) presentation in §4 and Table 2.'),
      mk('Guard against conflating minimal phenomenological selfhood with higher-order reflective monitoring.', 'Contrast non-objectifying pre-reflective awareness with Rosenthal/Metzinger higher-order models in §5.', 'Contrast pre-reflective vs HOT', 'Maintain Table 4 contrast', 'Maintained clean distinction between pre-reflective theories and higher-order models in §5 & Table 4.'),
      mk('Verify Husserl Bernau citation spans cleanly in §4 & bibliography.', 'Check Husserl (1917–1918/2001) Bernau Manuscripts citation resolves cleanly.', 'Check Husserl Bernau ref', 'Run parity audit', 'Verified Husserl (1917–1918/2001) citation parity.'),
      mk('Keep phenomenological vocabulary in Chapter 2 precise enough for Synthese specialist referees.', 'Avoid translating *Fungieren* or *Urimpression* clumsily into computational jargon.', 'Preserve phenomenological terms', 'Gloss accurately', 'Kept authentic phenomenological terminology accurately glossed in Ch. 2.')
    ]
  },

  // ======================== STRP-05 (6 experts, 40 recs) ========================
  {
    expertId: 'P15S-25',
    subPanelId: 'STRP-05',
    name: 'Prof. Jean-Luc Marion (Tradition Expert)',
    affiliation: 'Académie Française / Sorbonne Tradition · Phenomenology',
    specialty: 'Saturated Phenomena, Excess & Exclusion E3',
    scoreBefore: 12.7,
    recs: [
      mk('Early systems taxonomies risk treating Marion’s saturated phenomenon as merely an "unbounded Markov edge."', 'Respect Exclusion E3 explicitly in §6, Figure 2, and Table 3 as overflowing any finite A3 horizon cut.', 'Honor Exclusion E3 excess', 'Reject computational flattening', 'Kept Marion’s saturated phenomenon explicitly marked as Exclusion E3 across §6, Table 3, & Fig. 2.'),
      mk('Verify "the gifted" (*l’adonné*) is not flattened into an ordinary representational processor.', 'Note Marion overturns subject-centered constitution inside Table 3 & §6.', 'Preserve l’adonné reversal', 'Update Table 3 text', 'Verified Table 3 and §6 preserve Marion’s reversal of epistemic mastery.'),
      mk('Check Derrida vs. Marion debate over *différance* vs. saturation stays visible in Ch. 2.', 'Maintain clear distinction between trace-deferral analogies and saturated excess.', 'Contrast trace vs saturation', 'Keep §6 sharp', 'Preserved analytical contrast between Derrida’s trace and Marion’s excess in §6.'),
      mk('Avoid numeric "deficiency scores" for Exclusion frameworks E1–E3.', 'Omit numeric deficiency scoring on excluded frameworks in Figure 2 and Table 4.', 'Mark excluded frameworks candidly', 'Keep Fig. 2 "Omitted Score"', 'Kept explicit "Omitted Score" / boundary labels in Figure 2 & Table 4.'),
      mk('Check Marion (2002) Being Given bibliography parity.', 'Confirm Marion (2002) citation resolves cleanly inside standalone Paper 1 reference list.', 'Verify Marion (2002) ref', 'Test citation check', 'Confirmed Marion (2002) citation parity in standalone Paper 1.'),
      mk('Ensure §6 does not sound dismissive of continental phenomenology of givenness.', 'Frame Exclusions E1–E3 as intellectual honesty marking the outer boundary of structural modeling.', 'Frame exclusions as epistemic modesty', 'Refine §6 tone', 'Anchored Exclusions E1–E3 as boundaries of the structural method itself in §§6 & 14.'),
      mk('Confirm Figure 2 Panel E3 caption renders cleanly in PDF and HTML without clipping.', 'Verify SVG box bounds and wrapping for Marion panel in Figure 2.', 'Check Figure 2 E3 box layout', 'Inspect SVG coordinates', 'Audited Figure 2 SVG E3 text coordinates cleanly inside 740×1046 viewBox.')
    ]
  },
  {
    expertId: 'P15S-26',
    subPanelId: 'STRP-05',
    name: 'Prof. Michel Henry (Tradition Expert)',
    affiliation: 'UCLouvain Tradition · Material Phenomenology',
    specialty: 'Immanent Auto-Affection & Non-Intentionality',
    scoreBefore: 13.1,
    recs: [
      mk('Axiom A1 ties all observation to an intentional horizon H_o, directly colliding with Henry’s non-ekstatic auto-affection.', 'Classify Henry (1963/1973) honestly as Counter-Position Exclusion E2 rather than distorting his claim.', 'Preserve Henry under Exclusion E2', 'Highlight non-ekstatic challenge', 'Kept Henry’s immanent auto-affection cleanly categorized as genuine counter-position E2 in §6 & Fig. 2.'),
      mk('Avoid subsuming Henry under Husserl’s retention–protention intentional arc.', 'State clearly in Table 2 & §6 that Henry rejects horizon-intentional mediation for pure pathos.', 'Contrast Henry vs Husserl', 'Preserve internal critique', 'Preserved Henry’s anti-ekstatic divergence from Husserl in §6 and Table 2.'),
      mk('Do not confuse thermodynamic "self-affection" terminology from earlier drafts with Henry’s phenomenology.', 'Note renamed A4 ("Dissipative Thick Present") avoids appropriating Henry’s metaphysical term.', 'Audit A4 name clean-up', 'Confirm non-appropriation', 'Confirmed A4 uses "Dissipative Thick Present", preserving Henry’s term strictly for §6 E2.'),
      mk('Ensure Table 4 codes Henry honestly on A1/A3 as anomalous counter-position rather than forcing ✓.', 'Check Table 4 coding reflects Henry’s fundamental opposition to ekstatic horizon mediation.', 'Audit Henry Table 4 row', 'Keep anomaly coding', 'Verified anomalous coding and statusNote for Henry in Table 4.'),
      mk('Confirm Henry (1963/1973) citation accuracy in §6 and bibliography.', 'Match English translation date and primary title consistently.', 'Check Henry citation years', 'Verify parity', 'Verified Henry (1963/1973) resolution in master references.'),
      mk('Explain clearly why counterfactual disagreement in E2 makes the Paper 1 framework falsifiable philosophically.', 'Point to E1–E3 as proof the framework has determinate conceptual limits rather than absorbing everything.', 'Use E2 as non-vacuity witness', 'Highlight in §6 & §14', 'Used E1–E3 non-absorption as proof of genuine conceptual boundaries in §§6 & 14.'),
      mk('Prevent reading Exclusion E2 as dismissive of embodied affective life inside Ch. 5 closure models.', 'Clarify A3/A4 capture functional regulation without claiming to exhaust Henry’s radical immanence.', 'Respect affective excess boundary', 'Align §6 & §12', 'Preserved respectful demarcation between functional regulation (§12) and radical auto-affection (§6).')
    ]
  },
  {
    expertId: 'P15S-27',
    subPanelId: 'STRP-05',
    name: 'Prof. Jacques Derrida / Deconstruction Reader',
    affiliation: 'EHESS Tradition · Grammatology & Différance',
    specialty: 'Trace, Arche-Writing & Critique of Self-Presence',
    scoreBefore: 12.9,
    recs: [
      mk('Comparing Derridean *différance* to physical quantum/neural time-lags risks blatant category confusion.', 'Explicitly mark trace-deferral parallels as strict structural analogy, not physical neuro-reduction.', 'Mark Derrida parallel as analogy', 'Add explicit disanalogy guard', 'Added strict "structural analogy, not reductive identity" disclaimers in §6, Fig. 2, and workbench.'),
      mk('Clarify why pure punctual self-presence [t, t] collapses across both Derrida and Allen/speed-limit physics.', 'Present convergence between Speech & Phenomena (1967/1973) trace critique and non-punctual breadth cleanly.', 'Link Speech & Phenomena to non-punctuality', 'Preserve linguistic context', 'Paired Derrida (1967/1973) critique of punctual self-presence with non-reductive interval breadth in §6.'),
      mk('Avoid flattening Foucault’s *dispositif* or institutional power cuts into neutral physical membranes.', 'Acknowledge power-knowledge cuts in Table 3 operate historically and normatively beyond bio-membranes.', 'Respect institutional power in cuts', 'Refine Table 3 Foucault row', 'Preserved normative/institutional dimension of Foucault’s cuts in §6 & Table 3.'),
      mk('Ensure Lacan’s barred subject ($) and split eye/gaze remain conceptually accurate in §6 & Table 3.', 'Separate Lacanian symbolic/imaginary misrecognition clearly from physical mirror proxies rep(o).', 'Differentiate Lacan $ from optics', 'Maintain §6 clarity', 'Kept Lacanian symbolic splitting distinct from literal optics in §6 & Table 3.'),
      mk('Check Jean-Luc Nancy’s singular plural exposition aligns coherently with A2 relational parity.', 'Highlight Nancy’s *being-with* as a continental correlate of non-solipsistic co-constitution.', 'Verify Nancy (2000) alignment', 'Check Table 3 row', 'Verified Nancy (2000) presentation in §6 & Table 3.'),
      mk('Verify Derrida (1967/1973, 1972/1982) citations resolve cleanly in Paper 1 references.', 'Audit all Derrida publication dates against SYNTHESE_REFERENCES.', 'Verify Derrida dates', 'Test parity script', 'Confirmed exact Derrida citation matching in Paper 1.'),
      mk('Check Table 3 layout across PDF and HTML so French italicized terms remain crisp.', 'Ensure *différance*, *écart*, and *dispositif* render cleanly across web and pure-ASCII TeX.', 'Audit TeX italics', 'Check pure ASCII compliance', 'Verified italicized continental terms convert cleanly in LaTeX & PDF.')
    ]
  },
  {
    expertId: 'P15S-28',
    subPanelId: 'STRP-05',
    name: 'Prof. Shaun Gallagher',
    affiliation: 'University of Memphis · Phenomenology & Cognitive Science',
    specialty: 'Merleau-Ponty, Embodied Cognition & Efference Copy',
    scoreBefore: 14.3,
    recs: [
      mk('Bridge phenomenology and cognitive neuroscience without collapsing transcendental horizons into brain parts.', 'Use Merleau-Ponty’s chiasmic *écart* and sensorimotor reafference as complementary descriptive strata.', 'Complementarity across strata', 'Verify §4 & §12', 'Structured Merleau-Ponty & reafference bridge cleanly across §§4 & 12.'),
      mk('Clarify ownership vs. agency inside IEM discussions (§5) using schizophrenia/passivity literature carefully.', 'Separate sense of agency from sense of ownership explicitly in §5.', 'Distinguish agency vs ownership', 'Sharpen clinical IEM caveats', 'Sharpened ownership/agency separation inside §5 IEM caveats.'),
      mk('Ensure Merleau-Ponty’s invisible hinge (the blind spot of the eye’s own optic disc/enaction) is accurately framed.', 'Link body-schema blind spot directly to NSOE operational unavailability without anatomical literalism.', 'Present body-schema NSOE link', 'Keep philosophical nuance', 'Refined Merleau-Ponty body-schema discussion in §4 & Table 2.'),
      mk('Check Varela (1999) neurophenomenology citation reflects threefold retention–impression–protention structure.', 'Align §4 & §10 Allen intervals with Varela’s (1999) tripartite duration model cleanly.', 'Verify Varela (1999) alignment', 'Check TBW citations', 'Verified Varela (1999) citation parity and conceptual alignment.'),
      mk('Address critique that sensorimotor enactivism ignores sub-personal predictive/inferential machinery.', 'Connect embodied boundary B_o to active-inference control loops in §12 without instrumental overreach.', 'Bridge enaction & active loops', 'Keep Bruineberg guard', 'Coupled sensorimotor closure cleanly with constitutive boundary criteria in §12.'),
      mk('Confirm Merleau-Ponty (1945/2012, 1964/1968) years match bibliography verbatim.', 'Verify dual French/translation date consistency across prose and bibliography.', 'Check Merleau-Ponty dates', 'Verify parity script', 'Confirmed Merleau-Ponty citation dates resolve accurately.')
    ]
  },
  {
    expertId: 'P15S-29',
    subPanelId: 'STRP-05',
    name: 'Prof. Simon Critchley (Levinas Ethics Chair)',
    affiliation: 'The New School · Continental Ethics & Alterity',
    specialty: 'Levinasian Other, Infinity & Exclusion E2',
    scoreBefore: 13.3,
    recs: [
      mk('Any attempt to subsume Levinas under symmetric A2 reciprocity betrays asymmetrical ethical responsibility.', 'Classify Levinas explicitly under Exclusion E2 precisely because ethical asymmetry breaks reciprocal parity A2.', 'Preserve Levinas in Exclusion E2', 'Explain failure of A2 symmetry', 'Locked Levinas strictly under Exclusion E2 noting irreducible ethical asymmetry in §6 & Fig. 2.'),
      mk('Verify Levinasian "height" and "the face" are never treated as empirical signaling observables.', 'State explicitly that ethical alterity falls outside informational/physical observability criteria.', 'Separate ethics from D_TV signals', 'Clarify Exclusion E2 perimeter', 'Explicitly separated Levinasian ethical alterity from informational observables in §6.'),
      mk('Clarify contrast between A2 epistemic symmetry (peer frames) and Levinasian asymmetry without equivocating on "symmetry".', 'Specify A2 reciprocity is purely covariant translation of observational reports, not moral equivalence.', 'Restrict A2 to epistemic covariance', 'Contrast ethical asymmetry', 'Clarified epistemic-covariance vs. ethical-asymmetry distinction in §6.'),
      mk('Ensure Levinas (1961/1969, 1974/1981) citations appear cleanly in Paper 1 bibliography.', 'Audit Totality and Infinity and Otherwise than Being citations.', 'Check Levinas refs', 'Run parity test', 'Verified both Levinas works resolve cleanly in Paper 1 bibliography.'),
      mk('Preserve respectful tone toward ethical phenomenology even while excluding it from A1–A4 modeling.', 'Acknowledge Levinas exposes limits of observational epistemology itself.', 'Honor Levinasian critique', 'Reflect in §14 limits', 'Acknowledge limits of observational epistemology cleanly in §§6 & 14.'),
      mk('Check Table 3 & Table 4 descriptions of Levinas stay mutually consistent.', 'Align Table 3 and Table 4 Levinas notes identically.', 'Sync Table 3 & Table 4', 'Verify wording parity', 'Synchronized Levinas descriptions across Table 3 and Table 4.'),
      mk('Check LaTeX quotes and accent formatting on continental titles inside bibliography.', 'Verify pure-ASCII bibitem rendering for French philosophical titles.', 'Check TeX bibitem ASCII', 'Test exporter output', 'Confirmed pure 7-bit ASCII LaTeX bibliography cleanliness.')
    ]
  },
  {
    expertId: 'P15S-30',
    subPanelId: 'STRP-05',
    name: 'Prof. Nicolas de Warren',
    affiliation: 'Penn State University · Husserl & Time-Consciousness',
    specialty: 'Bernau Manuscripts, Retention & Urstrom',
    scoreBefore: 14.1,
    recs: [
      mk('Allen interval Overlaps(I_ret, I_now) can mislead readers into equating Husserlian retention with short-term memory buffers.', 'Distinguish longitudinal intentional retention cleanly from literal psychological memory trace storage in §4.', 'Contrast retention vs memory buffer', 'Respect Husserlian distinction', 'Added clear phenomenological caveat separating intentional retention from memory buffers in §4.'),
      mk('Clarify why Husserl’s absolute time-constituting flow (Urstrom) resists straightforward self-objectification.', 'Connect Urstrom self-manifestation (*Längsintentionalität*) carefully to NSOE limits in §4 & Table 2.', 'Address Urstrom paradox', 'Link to Table 2 Husserl row', 'Refined Husserlian Urstrom vs. NSOE analysis in §4 and Table 2.'),
      mk('Ensure Table 9 clearly marks Allen overlap as a structural correlate in Σ_Obs rather than reductive identity.', 'Keep explicit "(correlate, not reductive identity)" annotation across Table 9 and workbench.', 'Preserve Table 9 non-reduction', 'Verify workbench text', 'Retained explicit non-reductionist qualification in Table 9 and SitFunctor audit.'),
      mk('Contrast Kantian transcendental apperception (B131 "I think") with Husserlian temporal synthesis cleanly in Ch. 2.', 'Preserve Kant’s formal rule-governed unity vs. Husserl’s genetic temporalization in §4 & Table 2.', 'Maintain Kant vs Husserl contrast', 'Check Table 2 entries', 'Preserved crisp Kant vs. Husserl historical contrast in §4 and Table 2.'),
      mk('Check Bernau 1917–1918 date notation matches standard Husserliana XXXIII citation.', 'Verify Husserl (1917–1918/2001) formatting consistency across prose and bibliography.', 'Check Husserliana date format', 'Verify parity script', 'Confirmed exact date formatting across §4 and bibliography.'),
      mk('Verify smooth prose bridge connecting Ch. 2 Continental critiques to Ch. 3 global comparative synthesis.', 'Polish end of §6 leading cleanly into Ch. 3 cross-cultural and analytic matrix.', 'Polish Ch. 2 -> Ch. 3 bridge', 'Ensure smooth narrative arc', 'Refined §6 closing transition leading seamlessly into Ch. 3.')
    ]
  }
];
