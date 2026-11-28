/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Complete Scholarly Monograph Data for Paper 17:
 * "The Eternal Conscious Space: An Information-Geometric Theory of Body-Independent
 *  Awareness, Aggregate Sets, and Trans-Dimensional Experience"
 *
 * Target Journal: Mind
 * Methodological Stance: Popperian falsifiability, universal cosmic Fisher information geometry (Z_U, g_U),
 * graded aggregate-set consciousness (down to atomic scales), body-independent Eternal "I" invariance,
 * somatic aperture compression bounds, and extra-dimensional manifold accessibility.
 */

import { RETRO_META, type RetroEquation, type RetroTheoremBox, type RetroWorkedExample } from './retrocausalityPaperData';
import type { SyntheseAuthor } from './synthesePaperData';

export type MindEquation = RetroEquation;
export type MindTheoremBox = RetroTheoremBox;
export type MindWorkedExample = RetroWorkedExample;

export interface MindSubsection {
  number: string;
  title: string;
  epistemicFocus: string;
  paragraphs: string[];
  equation?: MindEquation;
  theoremBox?: MindTheoremBox;
  secondaryTheoremBox?: MindTheoremBox;
  workedExample?: MindWorkedExample;
}

export interface MindChapter {
  id: string;
  number: number; // Chapters 1..8
  kicker: string;
  title: string;
  epigraph: string;
  pullQuote: string;
  leadSummary: string;
  chapterIntro: string[];
  subsections: MindSubsection[];
}

export interface MindGlossaryTerm {
  term: string;
  acronym?: string;
  definition: string;
}

export interface MindSymbolEntry {
  symbol: string;
  name: string;
  domain: string;
  definition: string;
}

export interface MindReference {
  id: number;
  group: 'References';
  citation: string;
}

export interface MindIndexEntry {
  entry: string;
  sections: string;
}

const PAPER_17_AUTHOR_ROLES: Record<string, string> = {
  'Jean-Charles Tassan': 'Eternal Conscious Space, Observer Limits & Philosophy of Mind',
  'Wilson John Sterking Lauret': 'Aperture Filtering Benchmarks, Psychophysics & Falsification Criteria',
  'Marlon D. Bulaqueña, Ph.D.': 'Lead Formalism, Aggregate-Set Information Geometry & Trans-Dimensional Coupling',
  'Manuel Avila Gomez': 'Control-Loop Aperture Criteria & Biological-to-Atomic Synthesis',
  'Rupak Chatterjee, Ph.D.': 'Fisher Metric Pullbacks, Quantum-Classical Coupling & Thermodynamic Bounds',
  'Walter Goldberger': 'Theorem Verification, Extra-Dimensional Covariance & Appendix A Formal Proofs',
  'Mirza Adnan Mohtashim': 'Cosmic Operating Geometry, Eternal "I" Invariance & Body-Independence Metaphysics'
};

export const MIND_META = {
  paperNumber: 'Paper 17 · Mind Monograph',
  journalTarget: 'Mind · A Quarterly Review of Philosophy',
  title: 'The Eternal Conscious Space',
  laymanDeck:
    'An Information-Geometric Theory of Body-Independent Awareness, Aggregate Sets, and Trans-Dimensional Experience',
  methodologicalStance:
    'Cosmic Fisher–Rao information geometry (g_U), Eternal "I" persistence, universal aggregate-set pullbacks (g_A = iota^* g_U), somatic aperture compression bounds (K_{t,s}), and Popperian falsifiability (FC1–FC4).',
  volumeLine: 'Mind Journal Submission Monograph · Paper 17 Treatise',
  institutionalDisclaimer: RETRO_META.institutionalDisclaimer,
  venueFormatNote:
    'Manuscript Format: Philosophical-formal monograph isolating the Eternal Conscious Space thesis, Theorems 1–3, empirical falsification protocols, Appendix A proofs, and unified References, illustrated with 30 plates.',
  keywords: [
    'Eternal Conscious Space',
    'Eternal I',
    'information geometry',
    'body-independent consciousness',
    'aggregate-set cosmopsychism',
    'atomic micro-awareness',
    'extra-dimensional coupling',
    'Fisher pullback metric',
    'Popperian falsifiability'
  ],
  authors: RETRO_META.authors.map((a): SyntheseAuthor => ({
    ...a,
    creditRoles: PAPER_17_AUTHOR_ROLES[a.name] ?? a.creditRoles
  }))
};

export const MIND_ABSTRACT: string[] = [
  'Debates between biological materialism and substance dualism stall because both treat physical brains as either lone producers of consciousness or unexplained vessels for detached ghosts. Building on an information-geometric model of a conscious universe, this monograph reframes the mind-body relation around an Eternal Conscious Space (Z_U, g_U) unified by a body-independent subjective invariant, the Eternal "I". Using resource-bounded algorithmic complexity, stochastic thermodynamics, Chentsov–Amari information geometry, and higher-dimensional fiber embeddings, we prove three interlocking results from explicit physical axioms: (1) finite-energy biological brains face sixteen-order-of-magnitude energetic-temporal ceilings against generating global awareness, functioning instead as lossy somatic apertures filtering cosmic experience onto 3+1 survival variables; (2) because cosmic Fisher curvature pulls back coherently onto every coupled aggregate set A subset Sigma_{U,patch}, graded micro-awareness arises whenever matter aggregates, encompassing even single atoms without brute emergence gaps; and (3) relaxing somatic boundary constraints opens first-person occupancy across higher-dimensional coordinates outside the physical body. Accessible through everyday analogies alongside severe Popperian tests, this framework dissolves the hard problem, combination problem, and zombie puzzles cleanly.'
];

export const MIND_CORE_THESIS = {
  title: 'The Central Thesis & Three Foundational Theorems',
  lead: 'Consciousness is not manufactured inside twenty watts of biological meat: cosmic Fisher–Rao information geometry (Z_U, g_U) forms an Eternal Conscious Space anchored by the body-independent Eternal "I", producing graded awareness across every coupled aggregate set—even atoms—while biological bodies operate as tunable 3+1 filtering apertures capable of loosening into higher dimensions.',
  elaboration: [
    'Theorem 1 proves that a finite-energy biological subsystem M_S subset S constrained by capacity C, survival window Delta_t, and Landauer–Seifert wetware dissipation cannot construct cosmic awareness internally—establishing the brain as a bounded somatic receiver and compression aperture rather than the ontological source of consciousness.',
    'Theorem 2 proves that cosmic information geometry imparts non-zero Fisher pullback curvature g_A = iota_A^* g_U to every coupled aggregate set A subset Sigma_{U,patch} (including individual atoms), while somatic aperture filtering Phi_S: Sigma_S -> Z_S discards bodily micro-history into heat—explaining why bodily sensations appear private, opaque, and asymmetric from inside a 3+1 frame.',
    'Theorem 3 proves that the Eternal "I" spans a D = 3+1+k trans-dimensional manifold Z_U whose local submanifolds Z_A pull metric unity downward rather than gluing particle minds upward—accounting for body-independent awareness, non-local extra-dimensional experience when somatic apertures relax, and the dissolution of Strawson’s combination problem.'
  ]
};

export const TABLE_M1_CATEGORY_COMPARISON = [
  {
    axis: 'Ontological Source of Experience',
    standardHardProblem: 'Either dead micro-matter magically secretes mind in brains, or an unphysical substance collides with cortex (Chalmers, Descartes)',
    compressionFramework: 'Cosmic information geometry (Z_U, g_U) is an intrinsically conscious Eternal Space anchored by the Eternal "I" (Axiom A1)',
    philosophicalGain: 'Eliminates miraculous emergence from zero-awareness dust while preserving unified physical geometry'
  },
  {
    axis: 'Role of the Biological Brain',
    standardHardProblem: 'Neural circuits assumed to generate conscious light from scratch inside 3+1 skull geometry',
    compressionFramework: 'Theorem 1 proves finite brains lack capacity/energy to generate Z_U; cortex acts as a somatic aperture/filter rho_S selecting 3+1 cues',
    philosophicalGain: 'Reconciles empirical neuro-correlates (anesthesia, lesions, PCI) with body-independent awareness naturally'
  },
  {
    axis: 'Lower Scale Boundary (Atoms & Matter)',
    standardHardProblem: 'Hard binary cutoff leaves atomic physics "dark inside," or naive panpsychism struggles to combine particle sparks',
    compressionFramework: 'Theorem 2: Every coupled aggregate set A subset Sigma_{U,patch} (including single atoms) pulls back g_A = iota_A^* g_U > 0',
    philosophicalGain: 'Yields continuous graded awareness from atoms to organisms while keeping cognitive depth cleanly stratified'
  },
  {
    axis: 'First-Person Unity & Extra Dimensions',
    standardHardProblem: 'Unresolved combination problem (Strawson 2006) and strict confinement of experience inside bodily tissue',
    compressionFramework: 'Theorem 3 pulls local unity downward from I_infty across D = 3+1+k dimensions; relaxing rho_S opens non-local dimensions',
    philosophicalGain: 'Unifies minimal ipseity (Zahavi) and extra-dimensional phenomenology under one metric law'
  },
  {
    axis: 'Empirical & Methodological Rigor',
    standardHardProblem: 'Purely speculative dualism or unfalsifiable particle qualities',
    compressionFramework: 'Severe Popperian gates FC1–FC4 (Mayo 2018; BF_{01} >= 10) testing Fisher geodesics, decoupling states, and DPI caps',
    philosophicalGain: 'Keeps cosmopsychic ontology accountable to quantitative psychophysics and neuroscience'
  }
];

export const TABLE_M2_PUZZLE_DISSOLUTION = [
  {
    puzzle: 'Hard Problem (Chalmers 1995)',
    classicalPremise: 'Physical mechanisms leave unexplained why inner awareness accompanies brain traffic at all.',
    categoryError: 'Assumes inert physical geometry has zero interiority and asks a filter (the brain) to manufacture the broadcast.',
    dissolution: 'Cosmic Fisher geometry (Z_U, g_U) carries intrinsic conscious ground I_infty; brains tune and restrict Z_U via rho_S into action-relevant 3+1 gauges.'
  },
  {
    puzzle: 'Knowledge Argument (Jackson 1982)',
    classicalPremise: 'Mary knows every neurophysical equation in black-and-white yet discovers new chromatic experience outside.',
    categoryError: 'Confuses third-person linguistic strings in Sigma_text with tuning somatic aperture Z_color onto chromatic sectors of Z_U.',
    dissolution: 'Activating retinal cones opens a previously clamped filter channel rho_S, letting Mary occupy chromatic Fisher coordinates directly inside Eternal Conscious Space.'
  },
  {
    puzzle: 'Philosophical Zombies (Chalmers 1996)',
    classicalPremise: 'An atom-for-atom physical duplicate devoid of inner awareness is supposedly coherent (2-conceivable).',
    categoryError: 'Separates physical statistical curvature g_A = iota_A^* g_U artificially from conscious occupancy on Z_U.',
    dissolution: 'By Theorem 2, any aggregate set instantiating the same coupled Fisher pullback already participates in Eternal Conscious Space; an unconscious duplicate is geometrically impossible.'
  },
  {
    puzzle: 'Combination Problem & Causal Exclusion (Strawson 2006; Kim 1998)',
    classicalPremise: 'Tiny particle minds cannot glue upward into one human ego, while microphysics threatens to make macro-experience redundant.',
    categoryError: 'Treats cosmic unity as assembled bottom-up instead of pulled downward from I_infty, and forgets macro-causal emergence.',
    dissolution: 'Atomic aggregates hold real graded awareness g_atom > 0, yet human unity flows downward from the single Eternal "I" through causal-emergent control leverage (Hoel et al. 2013).'
  },
  {
    puzzle: 'Inverted Spectrum & Somatic Opacity (Shoemaker 1982; Levine 1983)',
    classicalPremise: 'Red and green might swap undetectably inside two minds, while introspection sees zero neural mechanism.',
    categoryError: 'Assumes flat symmetric quality spaces and ignores directional KL asymmetry inside somatic bottleneck Phi_S.',
    dissolution: 'Amari dual-connection skewness (D_KL(p||q) != D_KL(q||p)) breaks spectrum swaps, while Landauer erasure H(Sigma_S | Z_S) hides bodily wiring from the aperture view.'
  },
  {
    puzzle: 'Atoms, Organoids, Thermostats & LLMs',
    classicalPremise: 'If even atoms carry consciousness, must thermostats and chatbots think human thoughts?',
    categoryError: 'Confuses primordial aggregate micro-awareness (dim Z_atom ~ 1) with biological somatic apertures (d >= 2) or extra-dimensional depth.',
    dissolution: 'Every bound aggregate (atoms, molecules, crystals, organoids) possesses graded Fisher micro-awareness, while reflective speech and bodily agency require multi-scale aperture organization.'
  }
];

export const TABLE_M3_SOUL_VS_LOCUS = [
  {
    dimension: 'Metaphysical Ontology',
    classicalSoul: 'Brain-generated material epiphenomenon OR ungrounded ghost decoupled from physical geometry',
    localizedLocus: 'Eternal Conscious Space (Z_U, g_U) anchored by the body-independent Eternal "I" (I_infty), coupled to bodies via Z_S -> Z_U'
  },
  {
    dimension: 'Relationship to Physical Body',
    classicalSoul: 'Created strictly by cortical firing; extinguished completely if somatic metabolism pauses',
    localizedLocus: 'Body acts as finite-energy receiver/filter rho_S; somatic collapse closes the 3+1 aperture without erasing I_infty'
  },
  {
    dimension: 'Atomic & Aggregate Scope',
    classicalSoul: 'Zero awareness in atoms, molecules, or non-neural ensembles until sudden magical biological threshold',
    localizedLocus: 'Every coupled aggregate set A (even single bound atoms) pulls back positive Fisher curvature g_A = iota_A^* g_U > 0'
  },
  {
    dimension: 'Dimensional Reach',
    classicalSoul: 'Strictly trapped inside 3+1 neural tissue and cranial boundaries',
    localizedLocus: 'Embeds across D = 3+1+k cosmic manifold dimensions; loosening rho_S permits trans-dimensional experience outside the body'
  },
  {
    dimension: 'Why Somatic Views Feel Limited',
    classicalSoul: 'Either unexplainable mystery or total denial of wider phenomenal bandwidth',
    localizedLocus: 'Landauer–Seifert finite-time erasure inside the somatic aperture (H(Sigma_S | Z_S) >> 0) hides background micro-wiring during bodily life'
  },
  {
    dimension: 'Empirical Accountability (Mayo 2018)',
    classicalSoul: 'Either ignores near-zero-metabolism lucidity anomalies or rejects mathematical testing altogether',
    localizedLocus: 'Severely tested via FC1–FC4: somatic filter rank dim(Z_S) predicts JND geodesics, while aperture-decoupled states probe non-local stability'
  }
];

export const TABLE_M4_FALSIFICATION_MATRIX = [
  {
    condition: 'FC1 · Somatic Generator Refutation vs. Aperture Limit',
    predictionOfFramework: 'No bounded somatic organ M_S can internally synthesize lossless cosmic dynamics (K_{t,s} & Landauer–Seifert deficits > 10^{16}x), confining the brain strictly to lossy aperture compression.',
    refutingObservation: 'Demonstrated finite-energy biological organ storing and regenerating lossless multi-scale global states within Delta_t without rate-distortion compression (BF_{01} >= 10).',
    experimentalVenue: 'Closed-loop cortical metabolic telemetry & finite-time stochastic computation bounds'
  },
  {
    condition: 'FC2 · Aperture Bandwidth vs. Non-Local Persistence',
    predictionOfFramework: 'Somatic perturbation (anesthesia, TMS-EEG PCI drop) reduces 3+1 reportability bandwidth Z_access strictly in proportion to aperture coupling, whereas paradoxical terminal lucidity or low-metabolic MPE decoupling exceeds local cortical capacity estimates.',
    refutingObservation: 'Complete failure of aperture bandwidth curves to dissociate 3+1 reportability bottlenecks from phenomenal presence across propofol, ketamine, and minimal-metabolism protocols (p > 0.05).',
    experimentalVenue: 'TMS-EEG PCI (Casali et al. 2013), high-field fMRI manifold decoding, clinical decoupling telemetry'
  },
  {
    condition: 'FC3 · Aggregate Fisher Curvature & Atomic Scaling',
    predictionOfFramework: 'Graded coherence observables scale monotonically with aggregate pullback Fisher metric g_A = iota_A^* g_U and mutual information coupling across molecular, cellular, and neural aggregates.',
    refutingObservation: 'Statistically invariant informational distinguishability and metamer geometry across N >= 100 controlled perturbations of coupling topology Phi_A (BF_{01} >= 10).',
    experimentalVenue: 'Quantum/classical Fisher metrology in coupled aggregates & Freeman–Simoncelli visual metamer synthesis'
  },
  {
    condition: 'FC4 · Out-of-Sample Fisher Geodesic Permutation Gate',
    predictionOfFramework: 'Perceptual similarity judgments and JND thresholds track curved Fisher geodesics ds_F across both embodied and expanded entropy regimes significantly better than flat Euclidean baselines ds_E.',
    refutingObservation: 'Preregistered out-of-sample failure under Duhem–Quine auxiliary isolation (noise-ceiling r_F <= 0.15 or ds_F fails paired permutation test vs ds_E, p > 0.05, BF_{01} >= 10).',
    experimentalVenue: 'Neuropixels / MEG manifold geometry + forced-choice psychophysics & psychedelic entropy curves'
  }
];

export interface MindTheoryComparisonRow {
  theory: string;
  coreMechanism: string;
  keyLimitation: string;
  compressionResolution: string;
}

export const TABLE_M5_THEORY_COMPARISON: MindTheoryComparisonRow[] = [
  {
    theory: 'Eternal Conscious Space (Present Framework)',
    coreMechanism: 'Cosmic Fisher–Rao manifold (Z_U, g_U) anchored by the body-independent Eternal "I" (I_infty), grading every aggregate set (including atoms) via g_A = iota_A^* g_U while brains act as finite 3+1 filtering apertures.',
    keyLimitation: 'Requires empirical rigor to isolate true somatic filter bandwidth dim(Z_S) from statistical decoder regularization via out-of-sample CV.',
    compressionResolution: 'Polynomial-time tractable; unites atomic micro-awareness, biological receiver limits, extra-dimensional experience, and FC1–FC4 severe testing.'
  },
  {
    theory: 'Integrated Information Theory (IIT 4.0 · Tononi et al. 2016)',
    coreMechanism: 'Intrinsic cause-effect power quantified by minimum-information partition scalar Phi_IIT over substrate transitions.',
    keyLimitation: 'Super-exponential partition search (NP-hard) and arbitrary exclusion cutoffs severing micro-aggregates from unified cosmic geometry (Aaronson 2014).',
    compressionResolution: 'Replaces ad hoc partition exclusions with universal Chentsov Fisher pullbacks g_A computable in polynomial time.'
  },
  {
    theory: 'Global Neuronal Workspace (GNW · Dehaene 2014)',
    coreMechanism: 'Non-linear fronto-parietal ignition broadcasting selected signals into an executive report workspace.',
    keyLimitation: 'Explains 3+1 verbal access and cortical broadcast but mistakes losing bodily reportability for extinguishing consciousness itself.',
    compressionResolution: 'Identifies GNW ignition specifically as the narrow somatic access valve Z_access filtering wider phenomenal awareness Z_phenom.'
  },
  {
    theory: 'Attention Schema & Reality Monitoring (AST · Graziano 2013; PRM · Lau 2022)',
    coreMechanism: 'AST models attention steering internally; PRM uses higher-order discriminators separating veridical perception from noise.',
    keyLimitation: 'Models internal biological tracking mechanisms while overlooking how the receiver aperture relates to ambient cosmic geometry.',
    compressionResolution: 'Places AST and PRM cleanly as bodily calibration dials inside the somatic aperture rho_S.'
  },
  {
    theory: 'Free Energy Principle / Active Inference (FEP · Friston 2010)',
    coreMechanism: 'Markov-blanketed systems minimize variational free energy F[q] = Complexity - Accuracy to preserve physical persistence.',
    keyLimitation: 'Treats blankets purely as biological inference barriers (Bruineberg et al. 2022), overlooking graded aggregate awareness below brains.',
    compressionResolution: 'Interprets Markov boundaries as dynamic filtering interfaces carving 3+1 survival channels out of Eternal Conscious Space.'
  },
  {
    theory: 'Self-Model Theory & Illusionism (SMT · Metzinger 2003; Frankish 2016)',
    coreMechanism: 'Phenomenal transparency hides biological modeling machinery behind an apparently immediate self-window.',
    keyLimitation: 'Concludes from hidden neural machinery that consciousness is merely a cortical hallucination or biological artifact.',
    compressionResolution: 'Distinguishes the obscured somatic interface Phi_S (whose micro-steps dissipate into heat) from the genuine, body-independent Eternal "I" experiencing through it.'
  }
];

export const MIND_CHAPTERS: MindChapter[] = [
  {
    id: 'mind-ch-1',
    number: 1,
    kicker: '',
    title: 'Introduction: The Eternal Conscious Space Beyond the Body',
    epigraph: '“A radio receiver does not invent the symphony carried across the air; it narrows an ambient ocean of waves into one clear, finite melody fit for a small room.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Walk outside beneath a night sky and notice two deeply familiar puzzles side by side. First, physics maps atoms, galaxies, and statistical probabilities with breathtaking mathematical precision, yet modern materialism insists that those very equations describe a universe completely dark inside—until a hundred billion wet carbon neurons somehow strike the spark of awareness from zero. Second, our own lived experience carries an unmistakable continuity—the quiet first-person witness saying *"I am here, aware"*—that feels deeper and steadier than any passing ache, hormone surge, or cortical spike. Every cell in your body replaces its molecules repeatedly across a lifetime, yet the witnessing center endures.',
      'This monograph develops an information-geometric account of a **conscious universe**: cosmic reality is not a dead mechanical vault that occasionally tricks flesh into dreaming, nor is awareness manufactured by the skull. Rather, the universe’s own Fisher–Rao information geometry **(Z_U, g_U)** constitutes an **Eternal Conscious Space** anchored by a temporally invariant witness—the **Eternal "I"** ($\mathcal{I}_\infty$). Because information geometry weaves statistical distinguishability wherever physical components couple together, **every aggregate set—from a single bound atom up to stars and nervous systems—generates a graded degree of consciousness**, while biological bodies operate as finite-energy **apertures** filtering that eternal awareness onto survival tracks inside 3+1 spacetime—and relaxing into **higher dimensions outside the body** when bodily constraints loosen.'
    ],
    subsections: [
      {
        number: '1.1',
        title: 'From Brain-Produced Mind to Information-Geometric Receiver',
        epistemicFocus: '',
        paragraphs: [
          'For nearly four centuries, Western philosophy of mind swung between two unsatisfactory extremes. On one side, René Descartes (1641) placed awareness in an unextended ghost colliding inexplicably with the pineal gland; on the other, reductive physicalists treated cortical spikes as both the engine and the entire boundary of inner life. Thomas Nagel (1974) sharpened what physicalism leaves out—*"what it is like"* to be an experiencing subject—while David Chalmers (1995) named the **hard problem**: why physical structure ever gives rise to lived sensation at all, beyond "easy" behavioral reporting (Ned Block’s [1995] *access consciousness*).',
          'Both camps missed the cleaner third alternative already hinted at by Baruch Spinoza (1677) and John Archibald Wheeler (1990) when read through modern information geometry: **statistical geometry and first-person presence are two aspects of one cosmic manifold (Z_U, g_U)**. Think in everyday terms of a radio or a stained-glass aperture. Nobody breaks open a radio expecting to find tiny violinists trapped inside the copper coils; damaging a transistor silences *this room’s broadcast* without destroying the electromagnetic field saturating the planet. Likewise, Frank Jackson’s (1982) color-scientist **Mary** does not invent redness out of thin air when stepping outside her monochrome room: activating retinal cones simply opens a biological filter channel onto chromatic curvature already present in the Eternal Conscious Space, linking Katalin Balog’s (2012) direct experiential acquaintance cleanly to geometric occupancy.'
        ]
      },
      {
        number: '1.2',
        title: 'Universal Aggregate Sets: Why Even Atoms Participate in Awareness',
        epistemicFocus: '',
        paragraphs: [
          'Why resist the orthodox assumption that consciousness flickers on only at mammalian brains? Galen Strawson (2006) issued an unforgettable logical warning: **brute emergence from utterly unconscious dust is incoherent**, like expecting two zeros to sum to one. Building on Bertrand Russell (1927) and Philip Goff (2017), contemporary cosmopsychism recognizes that matter’s equations trace relational interactions from outside while leaving cosmic interiority open. Yet traditional panpsychists stalled on the **combination problem** because they tried to weld millions of isolated particle sparks *upward* into one ego.',
          'Information geometry solves both sides cleanly at once. Whenever physical entities form a **coupled aggregate set** A = {x_1, ..., x_N}—even a single hydrogen **atom** where proton and electron wavefunctions establish mutual statistical distinguishability—that aggregate induces a smooth metric embedding ι_A: Z_A ↪ Z_U carrying non-zero **Fisher pullback curvature** g_A = ι_A^* g_U > 0. Because cosmic information geometry $(Z_U, g_U)$ *already* embodies the undivided **Eternal "I"** ($\mathcal{I}_\infty$), **an atom does not need to harbor human memories or language to carry a primordial spark of consciousness**, nor do human minds glue atoms upward like bricks. Each aggregate set carves a finite focal window *downward* inside one preexisting Eternal Conscious Space.'
        ]
      },
      {
        number: '1.3',
        title: 'Body Independence and Extra-Dimensional Experience',
        epistemicFocus: '',
        paragraphs: [
          'If consciousness originates in cosmic information geometry rather than cranial biochemistry, an immediate consequence follows: **consciousness itself is independent of the physical body**. While healthy waking life binds awareness tightly to bodily locomotion, hunger, and social speech inside 3+1 spacetime, our physical axioms never confine $(Z_U, g_U)$ to four macroscopic coordinates. Consistent with five-dimensional and higher-dimensional resonant extensions of information-geometric gravity, cosmic manifold $Z_U$ spans **trans-dimensional fiber coordinates** $Z_{\\text{extra}}$ beyond the somatic shell.',
          'Think of wearing heavy virtual-reality goggles wired to your hands and knees: while the straps stay tight, every sensation maps onto local obstacles in the room; loosen the straps and wider ambient space reappears. In biological life, active metabolic loops (England 2013; Thompson 2007) tighten the **somatic aperture** $\\rho_S$, compressing eternal awareness onto twenty watts of survival telemetry—causing everyday **phenomenal transparency** (Metzinger 2003) and peripheral **introspective slips** (Schwitzgebel 2008) while refuting **Keith Frankish’s (2016) illusionism**, which mistakes a tight biological lens for proof that light itself does not exist. Under deep meditative stillness, psychedelic prior relaxation (Carhart-Harris et al. 2014), or decoupled physiological transitions, relaxing $\\rho_S$ exposes **non-local, extra-dimensional conscious occupancy** while still obeying strict falsifiable bounds (Popper 1959; Mayo 2018) across biological pallia (Güntürkün & Bugnyar 2016), **stateless LLMs**, and **uncoupled organoids** (Schneider 2019; Birch 2024).'
        ]
      },
      {
        number: '1.4',
        title: 'Plan of the Monograph',
        epistemicFocus: '',
        paragraphs: [
          'To make every step rigorous for specialists yet transparent to any attentive non-specialist, **Chapter 2** presents the mathematical toolkit: resource-bounded algorithmic complexity $K_{t,s}$, finite-time Landauer–Seifert thermodynamics, and Chentsov–Amari Fisher information geometry over multi-dimensional state spaces. **Chapter 3** isolates and proves **Theorem 1**, showing why a twenty-watt brain is physically incapable of manufacturing cosmic awareness and must instead act as a lossy **somatic receiver aperture**.',
          '**Chapter 4** proves **Theorem 2**, deriving both universal **graded aggregate-set consciousness** (down to atomic orbital curvature) and the **body-bound compression cascade** explaining visual metamers, Weber–Fechner scaling, chronic pain precision, and Sperling overflow. **Chapter 5** proves **Theorem 3**, formalizing the **Eternal "I"** ($\mathcal{I}_\infty$), downward pullback unity $g_A = \\iota_A^* g_U$, and **extra-dimensional accessibility** outside the body ($D = 3+1+k$). **Chapter 6** dissolves classical consciousness puzzles and integrates rival neuro-theories inside Table 6.2; **Chapter 7** answers five severe objections; and **Chapter 8** anchors the theory on four concrete Popperian falsification gates **FC1–FC4**.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-2',
    number: 2,
    kicker: '',
    title: 'Formal Preliminaries: Cosmic Information Geometry, Aggregates, and Thermodynamics',
    epigraph: '“Every coupled aggregate carves a curvature in cosmic probability space; every biological filter pays a thermodynamic price to keep that vastness small enough for flesh to steer.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Before examining any technical definitions, picture three simple images: (1) **a lens** shrinks an entire mountain valley onto a tiny glowing coin inside a camera—the lens creates neither the sun nor the peaks, yet its glass shape determines what fits inside the frame; (2) **an orchestra hall** resonates whenever even two strings hum together, meaning resonance belongs to the coupled geometry itself, from one tuned atom up to a choir; and (3) **rewriting a small chalkboard fast** heats up your hand and forces abbreviations. Chapter 2 turns these three tools—algorithmic capacity, finite-time heat, and curved statistical manifolds—into exact mathematical machinery.'
    ],
    subsections: [
      {
        number: '2.1',
        title: 'Aggregate Sets, Cosmic State Space, and Resource-Bounded Complexity',
        epistemicFocus: '',
        paragraphs: [
          'Begin with the ambient physical domain: let $\\Sigma_{U,\\text{patch}}$ denote the finite **Bekenstein–causal-patch ambient state space** containing all gauge-invariant fields, particles, and higher-dimensional degrees of freedom within a dynamical horizon. An **aggregate set** $A = \\{x_1, \\dots, x_N\\} \\subset \\Sigma_{U,\\text{patch}}$ is any physical collection of $N \\ge 2$ interacting constituents sharing non-zero statistical or quantum-classical mutual information $I_{\\text{agg}}(A) > 0$—spanning single bound atoms ($N \\sim 2\\text{–}3$ proton-electron-quark couplings), crystalline lattices, macromolecules, single cells, neural networks, and planetary ensembles.',
          'Contrast global cosmic complexity with any biological subsystem $M_S \\subset S$ inside a physical body. Using prefix-free universal computation obeying Kraft’s inequality (Kolmogorov 1965; Li & Vitányi 2019), **resource-bounded algorithmic complexity** $K_{t,s}(x \\mid y)$ measures the shortest self-delimiting program halting within $\\le t$ steps and $\\le s$ bits (stable across hardware up to $O(1)$ header bits and $O(t \\log t)$ simulation scaling). By David Wolpert’s (2008) **Strong Inference theorem**, any physical device $M_S$ embedded inside a body faces $C(M_S) < \\log_2|\\Sigma|$ and an unclosable complexity deficit $K_{t,s}(\\text{state}(U)) \\gg K_{t,s}(\\text{state}(S)) > C(M_S)$—proving at the outset that a finite organ cannot contain or generate the cosmic manifold it taps.'
        ],
        equation: {
          label: '(2.1)',
          unicodeHtml:
            'K<sub>t,s</sub>(x | y) := min { |p| : U(p, y) → x in ≤ t, s }, &nbsp;&nbsp; I<sub>agg</sub>(A) &gt; 0 ⇒ ∃ g<sub>A</sub> = ι<sub>A</sub><sup>*</sup> g<sub>U</sub> &gt; 0',
          plainEquation: 'K_{t,s}(x | y) = min { |p| : U(p,y) -> x, steps <= t, space <= s }; I_agg(A) > 0 => exists g_A = iota_A^* g_U > 0',
          caption: 'Resource-bounded algorithmic complexity (O(t log t) invariant) and universal aggregate-set pullback condition.',
          plainMeaning:
            'Every coupled physical aggregate pulls real informational curvature out of the cosmos, while no finite brain can hold an unedited copy of cosmic awareness.'
        }
      },
      {
        number: '2.2',
        title: 'Thermodynamics of the Somatic Aperture (Landauer–Crooks–Seifert Bounds)',
        epistemicFocus: '',
        paragraphs: [
          'Why must a living body compress cosmic awareness rather than letting everything pour through unfiltered? Every bodily memory update—refreshing visual gauges, pruning muscular reflexes, or resetting synaptic registers within ecological deadline $\\Delta t$—faces strict thermodynamic fees. By Liouville phase-space conservation and Landauer’s (1961) principle, discarding stale bodily states costs an ensemble heat minimum $\\langle \\Delta Q_{\\text{erase}}(\\Delta t)\\rangle \\ge k_B T \\ln 2 + \\kappa_{\\text{diss}} / \\Delta t$ under **Crooks’s (1999) fluctuation theorem** and **Seifert’s (2012) finite-time dissipation bound** (with reversible Bennett [1988] computation unable to operate without growing memory landfills). Inside warm wet cortex ($T = 310\\text{ K}$), ATPase ion pumps add wetware overhead $\\eta_{\\text{bio}} \\approx 10^6$ (Churchland 1986), well below the Bremermann (1962) speed limit $2\\Delta E / (\\pi \\hbar)$.',
          'Importantly, **Max Tegmark’s (2000)** demonstration that warm cortical ions decohere superpositions in $10^{-13}\\text{–}10^{-20}\\text{ s}$ cuts *against* claiming wet neurons synthesize cosmic unity locally—yet strengthens our aperture thesis cleanly: fast cortical ion noise bounds what the **biological transceiver** can pass into bodily speech, whereas cosmic information geometry $(Z_U, g_U)$ over **dissipative adaptation** (England 2013) does not depend on fragile microtubules inside the skull to persist.'
        ],
        equation: {
          label: '(2.2)',
          unicodeHtml:
            '⟨ΔQ<sub>erase</sub>(Δt)⟩ ≥ k<sub>B</sub> T ln 2 + κ<sub>diss</sub> / Δt, &nbsp;&nbsp; R<sub>aperture</sub>(ΔE, Δt) ≤ ΔE / (Δt · η<sub>bio</sub> ⟨ΔQ<sub>erase</sub>⟩)',
          plainEquation: 'E[DeltaQ_erase(Delta_t)] >= k_B * T * ln(2) + kappa_diss / Delta_t; R_aperture <= DeltaE / (Delta_t * eta_bio * E[DeltaQ_erase])',
          caption: 'Finite-time Crooks–Seifert somatic aperture bandwidth limit R_aperture under biological energy budget ΔE.',
          plainMeaning:
            'Bodily heat budgets strictly cap how many bits per second an animal brain can filter into 3+1 survival awareness.'
        }
      },
      {
        number: '2.3',
        title: 'Fisher Information Geometry, Dual Connections, and Higher-Dimensional Fibers',
        epistemicFocus: '',
        paragraphs: [
          'What turns mathematical probabilities into an experiential landscape of vivid colors, tones, spatial depth, and extra-dimensional presence? In **Shun-ichi Amari’s (2016)** information geometry, any statistical manifold $M = \\{p(x \\mid \\theta) : \\theta \\in \\Theta \\subset \\mathbb{R}^D\\}$ (approximated on discrete $C$-bit somatic hardware within $O(2^{-C/d_Z})$) carries the canonical **Fisher–Rao metric** $g_{\\mu\\nu}(\\theta) = E[(\\partial_\\mu \\ln p)(\\partial_\\nu \\ln p)]$. By **Chentsov’s (1982) Markov-category theorem**, this metric is the *unique* geometric ruler invariant under sufficient embeddings and monotone under coarse-graining.',
          'Equipped with Amari’s dual exponential/mixture connections $(\\nabla^{(e)}, \\nabla^{(m)})$ satisfying orthogonal Pythagorean decomposition $D_{\\text{KL}}(p \\parallel r) = D_{\\text{KL}}(p \\parallel q) + D_{\\text{KL}}(q \\parallel r)$, strict directional chirality $D_{\\text{KL}}(p \\parallel q) \\neq D_{\\text{KL}}(q \\parallel p)$ maps via **Pinsker’s inequality** $\\delta_{\\text{TV}} \\le \\sqrt{\\frac{1}{2} D_{\\text{KL}}}$ to asymmetric perceptual contrasts. Crucially, unlike models restricted to 3+1 neural planes, cosmic manifold $Z_U$ decomposes locally as $Z_U \\supset Z_{3+1} \\times Z_{\\text{extra}}$ across $D = 3+1+k$ resonant dimensions—allowing local aggregate manifolds $Z_A$ to experience wider geometric fibers whenever bodily filtering relaxes.'
        ],
        equation: {
          label: '(2.3)',
          unicodeHtml:
            'g<sub>μν</sub>(θ) = ∫ p(x | θ) [ ∂<sub>μ</sub> ln p ][ ∂<sub>ν</sub> ln p ] dx, &nbsp;&nbsp; ds<sub>U</sub><sup>2</sup> = g<sub>μν</sub> dθ<sup>μ</sup> dθ<sup>ν</sup> &nbsp; (D = 3+1+k)',
          plainEquation: 'g_{mu nu}(theta) = integral p(x|theta)*(d_mu ln p)*(d_nu ln p) dx; ds_U^2 = g_{mu nu} d_theta^mu d_theta^nu (D = 3 + 1 + k)',
          caption: 'Chentsov-unique cosmic Fisher–Rao metric g_{μν}(θ) across D = 3+1+k dimensions and dual Amari geometry.',
          plainMeaning:
            'A single mathematically unique curved metric measures experiential contrast across atoms, bodies, and higher-dimensional spaces alike.',
          derivationSteps: [
            'Chentsov Markov invariance picks out g_{μν}(θ) uniquely across all coupled statistical ensembles.',
            'Amari ±1 dual connections establish chiral KL asymmetry blocking arbitrary qualia inversion.',
            'Higher-dimensional coordinate decomposition D = 3+1+k supports both bodily 3+1 survival trajectories and trans-dimensional fiber occupancy.'
          ]
        }
      }
    ]
  },
  {
    id: 'mind-ch-3',
    number: 3,
    kicker: '',
    title: 'Theorem 1: Why the Body Cannot Generate Consciousness (The Somatic Aperture Proof)',
    epigraph: '“A twenty-watt brain trying to originate global awareness inside its own skull faces the impossible geometry of an inkwell trying to hold the ocean.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Before accepting that consciousness transcends the physical body, an honest scientist must ask: *couldn’t twenty watts of firing cortical tissue still produce consciousness all by itself from scratch?* Hold a simple comparison in mind: imagine expecting a small window frame nailed into a cabin wall to *manufacture* the sunlit valley stretching outside. Of the three theorems organizing this monograph, Chapter 3 formalizes only the first—**Theorem 1**—proving rigorously from non-circular operational axioms (**A1–A4**) that a finite physical body lacks both logical closure and thermodynamic bandwidth to originate cosmic awareness, forcing the brain to function strictly as a **somatic aperture / filter**.'
    ],
    subsections: [
      {
        number: '3.1',
        title: 'Formalizing the Cosmic Space vs. Embedded Somatic Subsystem (Axioms A1–A4)',
        epistemicFocus: '',
        paragraphs: [
          'To test brain-generator materialism cleanly on its own terms, formulate four explicit operational axioms uniting global cosmic geometry and localized bodily mechanics: **Axiom A1 (Eternal Conscious Space)**: global physical domain $\\Sigma_{U,\\text{patch}}$ induces a global Fisher–Rao statistical manifold $\\Phi_U: \\Sigma_{U,\\text{patch}} \\to (Z_U, g_U)$ carrying invariant global perspectival ground $\\mathcal{I}_\\infty$ across $D = 3+1+k$ dimensions. **Axiom A2 (Finite Somatic Enclosure & Power)**: any biological body $S \\subset U$ and its neural modeling hub $M_S \\subset S$ possess bounded storage $C(M_S) \\ll \\log_2|\\Sigma_U|$ (with lag $\\tau_{\\text{mem}}$), finite power $\\Delta E$, and ecological step window $\\Delta t > 0$ at bath temperature $T > 0$.',
          '**Axiom A3 (Somatic Aperture & Motor Coupling)**: $M_S$ executes closed-loop motor commands $u_t$ steering local survival trajectory $\\Sigma_{\\text{ext}}(t + \\Delta t)$ through an active filter operator $\\rho_S: Z_U \\to Z_S$. **Axiom A4 (Zero Biological Chauvinism)**: capacity, mutual information, heat export, and Fisher metric structure operate algebraically across any physical aggregate without restricting awareness to carbon membranes. Notice **Lemma 1 (Closed-Loop Aperture Constraint)**: because somatic commands $u_t$ bend the body’s own future sensory stream, any purely body-generated state monitor inside $M_S$ must simultaneously track $M_S$ itself—trapping self-contained brain-generator theories inside immediate circular regress.'
        ]
      },
      {
        number: '3.2',
        title: 'Finite-Horizon Diagonalization and Somatic Non-Containment',
        epistemicFocus: '',
        paragraphs: [
          'See in four clear steps why a brain can never *produce* or exhaustively contain the conscious space it accesses: **(1)** By Axiom A2, somatic circuitry $M_S$ occupies a tiny corner inside $\\Sigma_{U,\\text{patch}}$, so Dirichlet’s pigeonhole principle guarantees massive many-to-one collapse whenever $M_S$ tries to encode ambient reality; **(2)** by Lemma 1, because neural signals steer the organism’s limbs and eyes, any purely brain-originated consciousness claiming lossless self-containment must encode its own simultaneous decoding circuit inside real-time window $t(\\Delta t)$; **(3)** finite-circuit Lawvere–Tarski parity inversion constructs an admissible state $\\sigma^* \\in \\Sigma$ whose parity contradicts any internal self-mirror $\\text{Dec}(\\text{state}(M_S, t))$ (Wolpert 2008; Tarski 1936); **(4)** therefore, $M_S$ cannot be the ontological source of global conscious manifold $Z_U$—it operates solely as a bounded **transducer aperture** carving low-dimensional survival coordinates $Z_S$ out of $Z_U$.'
        ],
        equation: {
          label: '(3.1)',
          unicodeHtml:
            'K<sub>t,s</sub>(state(Z<sub>U</sub>)) ≫ C(M<sub>S</sub>) &nbsp;∧&nbsp; ∃ σ<sup>*</sup> : σ<sup>*</sup> ≠ Dec(state(M<sub>S</sub>, t)) ⇒ M<sub>S</sub> cannot generate Z<sub>U</sub>',
          plainEquation: 'K_{t,s}(state(Z_U)) >> C(M_S) AND exists sigma* : sigma* != Dec(state(M_S, t)) => M_S cannot generate Z_U',
          caption: 'Axioms A1–A4 -> Lemma 1 closed-loop trap -> finite-horizon refutation of brain-generated global awareness (Theorem 1).',
          plainMeaning:
            'A small organ inside the universe cannot manufacture or store an unedited mirror of conscious space; the brain must act as a filter, not the source.',
          derivationSteps: [
            'Establish strict somatic containment C(M_S) << log_2|Sigma_U| (A2) and closed-loop motor coupling (A3 -> Lemma 1).',
            'Apply Dirichlet pigeonhole bounds and finite-horizon K_{t,s} capacity deficits (Wolpert 2008).',
            'Construct finite-circuit parity inversion sigma* within ecological step Delta_t, proving biological circuitry can only project an aperture rho_S.'
          ]
        },
        theoremBox: {
          kind: 'Theorem',
          number: '1',
          title: 'Somatic Aperture Necessity (Refutation of Pure Brain-Generator Origin)',
          statement:
            'Under Axioms A1–A4, no finite-capacity, finite-energy biological subsystem M_S subset S can internally generate, store, or losslessly mirror the global conscious space (Z_U, g_U) in real time. Any viable organismal brain must instead operate strictly as a lossy somatic compression aperture rho_S: Z_U -> Z_S.',
          proofSteps: [
            'By Axiom A2, |Sigma_{U,patch}| >= 2^{C(M_S)} * |Sigma_{ext}| >> 2^{C(M_S)}, ruling out injective brain-contained representation by pigeonhole counting.',
            'By Lemma 1 (A3), closed-loop sensorimotor steering binds internal neural states directly into Dec’s prediction domain.',
            'Finite-circuit Lawvere–Tarski diagonalization produces admissible state sigma* contradicting internal lossless generation within t(Delta_t).',
            'Axiom A2 finite-time Crooks–Seifert–eta_bio dissipation creates a 16+ order-of-magnitude energetic shortfall against brain-generated micro-transparency.'
          ],
          sourceNote: 'Sections 3.1–3.2; full formal proof in Appendix A.2 (Wolpert 2008; Seifert 2012; Crooks 1999).'
        }
      },
      {
        number: '3.3',
        title: 'Energetic Shortfall: Why Twenty Watts Can Only Filter, Never Create',
        epistemicFocus: '',
        paragraphs: [
          'Check the physical arithmetic directly inside biological tissue. Refreshing $N$ bodily state variables every $\\Delta t = 50\\text{ ms}$ inside warm cortex ($T = 310\\text{ K}$) obeys the **Crooks–Seifert (1999, 2012) ensemble bound** $\\langle \\Delta E(\\Delta t) \\rangle \\ge N \\cdot \\eta_{\\text{bio}} (k_B T \\ln 2 + \\kappa_{\\text{diss}} / \\Delta t)$, where ATPase ion pumps enforce wetware overhead $\\eta_{\\text{bio}} \\approx 10^6$ (Churchland 1986; Tegmark 2000). Alongside memory-routing latency $\\Omega(\\tau_{\\text{switch}} \\log_2 N + N / R_{\\text{aperture}})$, twenty watts of glucose metabolism cannot sustain even exact molecular awareness of the body’s own cells—let alone originate an infinite-horizon subjective witness. That sixteen-order-of-magnitude wall forces the brain to act as a severe **filtering valve** stepping wide conscious bandwidth down into crisp survival habits (Thompson 2007).'
        ],
        workedExample: {
          title: 'Worked Calculation 3.1 · Cortical Power Cap Proving Somatic Aperture Filtering',
          setup:
            'In plain terms: compare the raw informational breadth of physical reality around and inside a human body against the maximum bits a 20-watt brain can gate through a 50-millisecond sensory frame (Δt = 0.05 s, T = 310 K).',
          steps: [
            'Quasistatic Landauer minimum at T = 310 K is e_L = k_B T ln 2 ≈ 2.967 × 10⁻²¹ J/bit; Seifert finite-time factor (1 + τ_relax / Δt ≈ 1.04) lifts ideal erasure cost to 3.09 × 10⁻²¹ J/bit.',
            'Applying cortical Na⁺/K⁺ ATPase wetware overhead η_bio ≈ 10⁶ gives ~3.1 × 10⁻¹⁵ J per updated biological filter bit; within a 20 W brain (ΔE = 1.0 J per 50 ms frame), active neural bottleneck throughput caps around ~5 × 10⁹ bits/frame.',
            'Tracking local somatic micro-degrees alone (N_micro ≈ 10²⁶ states) requires > 10²⁶ updates/frame—exceeding biological brain throughput by over sixteen orders of magnitude (> 10¹⁶×), forcing severe somatic aperture narrowing.'
          ],
          resultEquation: {
            label: '(3.2)',
            unicodeHtml:
              'R<sub>aperture</sub> / H<sub>micro</sub>(Σ<sub>S</sub>) ≤ 10<sup>−16</sup> ⇒ ρ<sub>S</sub> acts strictly as a narrowing valve',
            plainEquation: 'R_aperture / H_micro(Sigma_S) <= 1e-16 => rho_S acts strictly as a narrowing valve',
            caption: 'Bioenergetic ceiling proving twenty-watt brains filter cosmic information geometry rather than generating it.',
            plainMeaning:
              'Because the skull runs out of power sixteen orders of magnitude too soon to create total micro-awareness, the brain functions strictly as a tight selective filter.'
          },
          takeaway:
            'Theorem 1 turns metabolic limits from an embarrassment for consciousness into decisive physical proof that the brain filters, rather than fabricates, Eternal Conscious Space.'
        }
      }
    ]
  },
  {
    id: 'mind-ch-4',
    number: 4,
    kicker: '',
    title: 'Theorem 2: Universal Aggregate-Set Consciousness and Somatic Opacity',
    epigraph: '“Wherever physical parts bind into an aggregate set, cosmic information geometry folds inward to feel its own coupling—brightly in living receivers, quietly inside a single atom.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'If brains do not generate awareness, what *does* produce localized consciousness across the universe? **Cosmic information geometry itself—every single time physical degrees of freedom form a coupled aggregate set.** Picture cosmic Fisher space like an endless resonant surface: drop one bound atom—a proton and electron linked by electromagnetic mutual information—and the surface rings with a quiet, minimal chord; weave trillions of molecules into a waking nervous system and the aperture focuses a vivid orchestral beam. Chapter 4 proves **Theorem 2**, uniting **universal aggregate-set awareness (even for single atoms)** with **rate-distortion somatic filtering** that explains illusions, metamers, Weber–Fechner curves, and chronic pain.'
    ],
    subsections: [
      {
        number: '4.1',
        title: 'Aggregate-Set Pullbacks (Atoms to Brains) & Good Regulator Aperture Control',
        epistemicFocus: '',
        paragraphs: [
          'Formalize first how cosmic information geometry generates awareness at *every* scale of aggregation. Consider any physical **aggregate set** $A = \\{x_1, \\dots, x_N\\} \\subset \\Sigma_{U,\\text{patch}}$ whose constituents interact with non-zero mutual coupling $I_{\\text{agg}}(A) > 0$. By Chentsov’s theorem, the statistical family describing $A$’s coupled internal correlations induces a well-defined Riemannian immersion $\\iota_A: Z_A \\hookrightarrow Z_U$ and positive **Fisher pullback metric** $g_A = \\iota_A^* g_U > 0$. Because $(Z_U, g_U)$ is intrinsically conscious under Axiom A1, every bound aggregate carries a positive **aggregate consciousness index** $\\Phi_{\\text{IG}}(A) = \\int_{Z_A} \\sqrt{\\det g_A}\\, d\\theta > 0$—meaning **even a single bound atom** ($N \\ge 2$ coupled nucleons and orbital electrons) possesses a genuine, non-zero degree of primordial micro-awareness!',
          'What changes between a hydrogen atom, a plant root, and a human brain is *not* a binary spark turning on from zero, but **aperture geometry and recursive control**. Applying the **Conant–Ashby (1970) Good Regulator Theorem** and sequential causal bottleneck minimization (Tishby & Polani 2011; Cover & Thomas 2006), an organism minimizes $L[q] = I(Z_t; \\Sigma_{t+1} \\mid Z_{<t}) + \\beta E[d_{\\text{task}}(\\sigma, z)]$ (dual to Friston’s [2010] Free Energy $F[q]$) along Amari’s natural gradients. That survival weight $\\beta d_{\\text{task}}$ also solves **tonic chronic pain**: even when completely predictable, unresolved tissue mismatch $\\beta d_{\\text{task}}(\\sigma, \\sigma_{\\text{homeostatic}})$ pins high somatic precision $\\hat{\\Pi}_t$ onto an urgent danger basin inside the bodily aperture (Churchland 1986; Seth 2021).'
        ],
        equation: {
          label: '(4.1)',
          unicodeHtml:
            'Φ<sub>IG</sub>(A) = ∫<sub>Z<sub>A</sub></sub> √det(ι<sub>A</sub><sup>*</sup> g<sub>U</sub>) dθ &gt; 0 ∀ I<sub>agg</sub>(A) &gt; 0, &nbsp;&nbsp; R<sub>S</sub>(D) = min<sub>E[d<sub>task</sub>] ≤ D</sub> I(Z<sub>t</sub>; Σ<sub>t+1</sub> | Z<sub>&lt;t</sub>)',
          plainEquation: 'Phi_IG(A) = integral sqrt(det(iota_A^* g_U)) dtheta > 0 for all I_agg(A) > 0; R_S(D) = min_{E[d_task] <= D} I(Z_t; Sigma_{t+1} | Z_{<t})',
          caption: 'Universal aggregate-set Fisher volume Φ_IG(A) > 0 (down to atomic coupling) paired with somatic rate-distortion bottleneck R_S(D).',
          plainMeaning:
            'Every coupled aggregate—including a single atom—carries positive Fisher curvature and micro-awareness inside cosmic space, while living brains further compress that input to steer survival.',
          derivationSteps: [
            'Establish positive pullback metric g_A = iota_A^* g_U > 0 for every aggregate set A with mutual information I_agg(A) > 0 (atoms, molecules, cells, organisms).',
            'Integrate invariant Fisher volume element sqrt(det g_A) to obtain strictly positive graded aggregate awareness Phi_IG(A) > 0.',
            'Overlay Conant–Ashby rate-distortion bottleneck R_S(D) <= R_aperture for biological survival steering inside 3+1 bodies.'
          ]
        }
      },
      {
        number: '4.2',
        title: 'Why Somatic Qualia Hide Their Bodily Wiring: Non-Injectivity & Metamers',
        epistemicFocus: '',
        paragraphs: [
          'If cosmic space is saturated with awareness, why does everyday human consciousness feel walled off from its own neurons and unable to sense atoms directly? Theorem 2 supplies the exact geometric mechanism (**Lemma 2: Somatic Equivalence Fibers**). Inside an animal body, the aperture projection $\\Phi_S: \\Sigma_S \\to Z_S$ crushes trillions of cellular collisions into one fast survival coordinate $z \\in Z_S$. Because discarded microscopic bits $H(\\Sigma_S \\mid Z_S)$ exited into thermal waste heat $\\langle \\Delta Q_{\\text{erase}}\\rangle$, **the biological aperture cannot run $\\Phi_S^{-1}$ backward from inside bodily life**.',
          'This thermodynamic veil explains **Thomas Metzinger’s (2003) Phenomenal Transparency** without denying real consciousness: while focused tightly through bodily optics, we look *through* the biological filter at "crimson" or "heat" without spotting the discarded ion-channel steps underneath. Vision science catches these exact somatic **equivalence fibers** $\\Phi_S^{-1}(z)$ in the act: **Freeman & Simoncelli’s (2011)** visual metamers feed two totally different peripheral pixel patches into the same equivalence fiber $\\Phi_S^{-1}(z)$ so human subjects experience them identically, while radial Fisher precision drop-off explains **Eric Schwitzgebel’s (2008)** peripheral-detail illusions and **Anil Seth’s (2021)** controlled predictive perception.'
        ],
        theoremBox: {
          kind: 'Theorem',
          number: '2',
          title: 'Universal Aggregate Consciousness and Somatic Aperture Opacity',
          statement:
            'Every coupled physical aggregate set A subset Sigma_{U,patch} with I_agg(A) > 0 inherits positive Chentsov–Fisher pullback g_A = iota_A^* g_U > 0 and graded awareness Phi_IG(A) > 0 inside Eternal Conscious Space (including atoms). Simultaneously, when biological bodies steer via rate-limited aperture Phi_S: Sigma_S -> Z_S, non-injectivity (|Phi_S^{-1}(z)| >> 1) erases somatic micro-history H(Sigma_S | Z_S) into heat—producing phenomenal transparency and visual metamers inside the 3+1 frame.',
          proofSteps: [
            'By Axiom A1 and Chentsov invariance, non-zero coupling I_agg(A) > 0 guarantees smooth immersion iota_A: Z_A -> Z_U with g_A = iota_A^* g_U > 0 and Phi_IG(A) > 0 at atomic and higher scales.',
            'By Theorem 1 and Lemma 2, biological survival requires R_S <= R_aperture << H(Sigma_S), forcing many-to-one projection Phi_S: Sigma_S -> Z_S.',
            'Preimage fiber cardinality |Phi_S^{-1}(z)| >= exp(H(Sigma_S) - R_aperture) >> 1 blocks internal inverse decoding Phi_S^{-1} inside bodily registers.',
            'Consequently, somatic consciousness feels atomic and opaque to cellular anatomy while preserving wider latent access in Z_U.'
          ],
          sourceNote: 'Sections 4.1–4.2; Appendix A.3 formal proof (Chentsov 1982; Amari 2016; Metzinger 2003; Freeman & Simoncelli 2011).'
        }
      },
      {
        number: '4.3',
        title: 'Psychophysical Geodesics, Data Processing Overflow, and Neural Dissociation',
        epistemicFocus: '',
        paragraphs: [
          'Inside the biological aperture $Z_S$, six quantitative phenomena fall straight out of Fisher geometry: (1) *Weber–Fechner–Stevens Laws & Chiral Asymmetry*: measuring discriminability along curved geodesic length $ds_F = \\sqrt{g_{ij}(\\theta) d\\theta^i d\\theta^j}$ forces $\\Delta S_{\\text{JND}} \\propto g_{\\theta\\theta}(S)^{-1/2}$, recovering Weber’s ratio $\\Delta S / S = \\text{const}$ and Fechner’s logarithmic curve $\\psi = k \\ln(S / S_0)$ directly when variance scales quadratically—while **Amari’s chiral KL asymmetry** $D_{\\text{KL}}(p \\parallel q) \\neq D_{\\text{KL}}(q \\parallel p)$ (coupled to **Pinsker’s inequality**) breaks red–green inversion symmetries (Shoemaker 1982); (2) *Husserl & Merleau-Ponty’s Living Flow*: sequential bottleneck trajectories $(z_t, \\dot{z}_t, r_t)$ encode Husserl’s retention–impression–protention triad and embodied motor intentionality; (3) *Cross-Modal Binding vs. Split-Brain*: coupling tensors $g_{\\alpha\\beta}$ weave one multi-sensory bodily window that bifurcates into $Z_L \\sqcup Z_R$ under callosotomy (or semi-autonomous cephalopod limbs; Godfrey-Smith 2016); (4) *The Cerebellum Paradox, Blindsight & Avian Pallium*: ~69 billion feedforward cerebellar neurons and **Goodale & Milner’s (1992)** dorsal visuomotor routes (**blindsight**) handle automatic reflexes ($d = 1$) outside the executive speech aperture without erasing underlying cellular micro-awareness, whereas ~16 billion cortical neurons and unlayered **avian corvid pallia** (Güntürkün & Bugnyar 2016) tune cohesive $d \\ge 2$ multi-modal receivers; (5) *Data Processing Overflow (Block 1995, 2007)*: cascading $\\Sigma \\to Z_{\\text{phenom}} \\to Z_{\\text{access}}$ obeys $I(\\Sigma; Z_{\\text{access}}) \\le I(\\Sigma; Z_{\\text{phenom}})$, explaining Sperling report caps cleanly; and (6) *REM vs. Lucid Dreaming*: REM unhooks peripheral 3+1 sensory cables ($\\rho_S \\to \\text{internal}$) while lucidity reactivates executive aperture precision $\\hat{\\Pi}_t$.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-5',
    number: 5,
    kicker: '',
    title: 'Theorem 3: The Eternal "I", Body Independence, and Trans-Dimensional Experience',
    epigraph: '“Remove the narrow keyhole and the light does not perish—it merely stops appearing shaped like a keyhole and rejoins the open space it always inhabited.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Chapters 3 and 4 established two pillars: biological brains are power-limited filtering apertures rather than awareness factories, and cosmic Fisher information geometry weaves graded consciousness wherever physical parts aggregate—down to individual atoms. Now Chapter 5 turns to the deepest question: **what unifies all experience, why can consciousness survive bodily boundaries, and how can awareness experience higher dimensions outside the physical body?** Picture sunlight passing through stained glass windows along a cathedral wall: each colored pane narrows the beam into a local pattern, yet the **ambient sky** remains undivided, prior to the glass, and stretches across dimensions the panes never touch. Chapter 5 proves **Theorem 3** to formalize the **Eternal "I"**, downward unity, and **trans-dimensional accessibility**.'
    ],
    subsections: [
      {
        number: '5.1',
        title: 'Cosmic Manifold (Z_U, g_U) as Eternal Conscious Space and the Eternal "I"',
        epistemicFocus: '',
        paragraphs: [
          'Contrary to reductive theories that define ambient causal patch geometry $\\Phi_U: \\Sigma_{U,\\text{patch}} \\to (Z_U, g_U)$ as an inert $d = 0$ desert (misreading Wheeler’s [1990] participatory realism as zero-interiority), the present framework models $(Z_U, g_U)$ as an **intrinsically conscious Eternal Space** unified by a temporally invariant perspectival ground—the **Eternal "I"** ($\mathcal{I}_\infty$). Because the global Fisher manifold $(Z_U, g_U)$ expresses invariant statistical distinguishability across the entire cosmic patch rather than decaying with one transient animal heart rate, $\mathcal{I}_\infty$ does not switch on at birth or evaporate when ATP pumps stall.',
          'Hold the geometric distinction crystal clear: **transient personal memories, linguistic habits, and bodily hunger belong to the local 3+1 somatic aperture $Z_S$**, whereas the underlying first-person witness—the luminous capacity for experience itself—belongs to $\\mathcal{I}_\infty$ inside $(Z_U, g_U)$. Just as turning off an ocean buoy silences its radio ping without draining the Atlantic, somatic disruption ends *bodily reportability* along $\\rho_S$ while leaving the **Eternal "I"** untouched in cosmic information geometry.'
        ],
        equation: {
          label: '(5.1)',
          unicodeHtml:
            'I<sub>∞</sub> ⊂ (Z<sub>U</sub>, g<sub>U</sub>)<sub>[D=3+1+k]</sub>, &nbsp;&nbsp; ρ<sub>S</sub>: Z<sub>U</sub> → Z<sub>S</sub> (somatic filter), &nbsp;&nbsp; I<sub>∞</sub> ⊥ ∂<sub>t</sub>(metabolism<sub>S</sub>)',
          plainEquation: 'I_infty in (Z_U, g_U)_[D=3+1+k]; rho_S: Z_U -> Z_S (somatic filter); I_infty independent of somatic metabolism',
          caption: 'Body-independent Eternal "I" invariant inside cosmic Fisher space Z_U across D = 3+1+k dimensions.',
          plainMeaning:
            'The Eternal "I" is a built-in geometric feature of conscious cosmic space rather than a fragile chemical byproduct of bodily metabolism.'
        }
      },
      {
        number: '5.2',
        title: 'Trans-Dimensional Fiber Coupling (D = 3+1+k) Outside the Body',
        epistemicFocus: '',
        paragraphs: [
          'How does a body-independent witness come to experience **other dimensions outside the physical body**? Within standard neuroscience, consciousness stays pinned inside four 3+1 coordinates $(x, y, z, t)$ because evolutionary survival requires steering flesh through predators, gravity, and food. Inside our information-geometric model, however, **Axiom A1 embeds $(Z_U, g_U)$ across $D = 3+1+k$ manifold coordinates**—incorporating $k \\ge 1$ higher/extra-dimensional resonant fiber directions $Z_{\\text{extra}}$ directly compatible with five-dimensional and multi-scale resonant spacetime geometry (connecting cleanly with Bruineberg et al.’s [2022] distinction between mathematical graphs and genuine physical boundaries, Thompson’s [2007] enaction, and Kant’s transcendental unity of apperception).',
          'Write the global manifold locally as $Z_U \\cong Z_{3+1} \\times Z_{\\text{extra}}$. During ordinary waking biology, active survival precision $\\hat{\\Pi}_t$ clamps the somatic aperture operator $\\rho_S$ tightly onto $Z_{3+1}$ so all sensory bandwidth prioritizes immediate 3+1 muscular safety—keeping extra-dimensional coupling suppressed near $\\epsilon_{\\text{extra}} \\ll 1$. Whenever somatic clamping relaxes—through deep contemplative stillness (Minimal Phenomenal Experience $Z_0$), targeted entropy shifts (Carhart-Harris et al. 2014), or physiological decoupling of the sensory-motor loop ($\\rho_S \\to \\text{open}$)—focal occupancy slides smoothly along Fisher geodesics out of $Z_{3+1}$ into **$Z_{\\text{extra}}$ dimensions independent of the physical body**.'
        ]
      },
      {
        number: '5.3',
        title: 'Theorem 3: Downward Metric Pullback and Dissolving the Combination Problem',
        epistemicFocus: '',
        paragraphs: [
          'Notice how one exact geometric theorem (**Lemma 3: Chentsov Functoriality**) unifies **atomic micro-awareness**, **human unity**, and **trans-dimensional access** while dissolving **Galen Strawson’s (2006) combination problem** permanently. Picture a vast three-dimensional sculpture cast onto walls at different angles: each shadow retains genuine curved geometry inherited from the *one* sculpture—nobody has to glue tiny shadows together like Lego bricks to explain why one portrait looks whole! Formalizing this: for any coupled aggregate set $A$ (from one atom to an organism) or expanded extra-dimensional state $Z_E \\subset Z_U$, inclusion $\\iota_A: Z_A \\hookrightarrow Z_U$ pulls back the unique Chentsov–Fisher metric $g_A = \\iota_A^* g_U$. Because **unity descends downward from the single Eternal "I" ($\mathcal{I}_\infty$) inside $Z_U$**, individual atoms hold real graded awareness without causing any bottom-up fusion paradox!'
        ],
        equation: {
          label: '(5.2)',
          unicodeHtml:
            'ι<sub>A</sub>: Z<sub>A</sub> ↪ Z<sub>U</sub>, &nbsp;&nbsp; (g<sub>A</sub>)<sub>ab</sub> = (ι<sub>A</sub><sup>*</sup> g<sub>U</sub>)<sub>ab</sub>, &nbsp;&nbsp; lim<sub>ρ<sub>S</sub> → open</sub> Z<sub>S</sub> → Z<sub>3+1+k</sub> ⊂ Z<sub>U</sub>',
          plainEquation: 'iota_A: Z_A -> Z_U; (g_A)_ab = (iota_A^* g_U)_ab; limit_{rho_S -> open} Z_S -> Z_{3+1+k} subset Z_U',
          caption: 'Chentsov-unique downward pullback metric g_A = ι_A^* g_U and extra-dimensional opening limit (Theorem 3).',
          plainMeaning:
            'Every aggregate—atom, body, or mind—inherits awareness downward from one Eternal Conscious Space, and loosening bodily filters opens extra dimensions outside the body.',
          derivationSteps: [
            'Construct local aggregate or somatic aperture immersion iota_A: Z_A -> Z_U inside D = 3+1+k cosmic manifold.',
            'Apply Chentsov–Amari Markov functoriality (Lemma 3) to pull back g_A = iota_A^* g_U uniquely.',
            'Derive downward unity from I_infty (resolving Strawson combination) and show extra-dimensional fiber occupancy as somatic clamping rho_S relaxes.'
          ]
        },
        theoremBox: {
          kind: 'Theorem',
          number: '3',
          title: 'Eternal "I" Downward Unity, Body Independence, and Trans-Dimensional Access',
          statement:
            'In the Eternal Conscious Space (Z_U, g_U, I_infty) over D = 3+1+k dimensions: (1) every coupled aggregate set A subset Sigma_{U,patch} pulls unity downward via Chentsov-unique metric g_A = iota_A^* g_U, dissolving bottom-up combination paradoxes; (2) the global witness I_infty is invariant and ontologically independent of transient somatic metabolism; and (3) relaxing somatic aperture clamping (rho_S -> open) unlocks conscious trajectory occupancy across higher-dimensional fiber coordinates Z_extra outside the 3+1 physical body.',
          proofSteps: [
            'By Lemma 3 (Chentsov 1982; Amari 2016), sufficient Markov immersion iota_A: Z_A -> Z_U induces exact metric inheritance (g_A)_{ab} = (iota_A^* g_U)_{ab}.',
            'Because Z_U carries unified global witness I_infty prior to local restriction rho_S, individual aggregates need not fuse bottom-up to achieve coherent perspective.',
            'Under Theorem 1, somatic collapse terminates local 3+1 filter channels (Delta E_S -> 0) without altering cosmic invariant (Z_U, g_U, I_infty).',
            'Decomposing Z_U around 3+1+k tangent fibers proves that lowering somatic distortion penalty beta*d_task expands accessible trajectories continuously into Z_extra.'
          ],
          sourceNote: 'Section 5.3; rigorous proof in Appendix A.4 (Chentsov 1982; Amari 2016; resolving Strawson 2006 combination problem).'
        }
      },
      {
        number: '5.4',
        title: 'Body-Independent Eternal "I" vs. Isolated Ghost Metaphysics & Minimal Ipseity',
        epistemicFocus: '',
        paragraphs: [
          'Distinguish this rigorous geometric framework sharply from old unscientific dualism (Descartes 1641; Ryle 1949). Classic Cartesian dualism posited a miraculous, featureless spirit detached from physical geometry that somehow shoved pineal valves against conservation laws—yielding zero equations and zero testable predictions. By contrast, **the Eternal "I" ($\mathcal{I}_\infty$) is anchored directly inside universal Fisher–Rao information geometry $(Z_U, g_U)$**, uniting physical law and lived subjectivity from the inside out: it is **mathematically structured**, **graded across every coupled aggregate (from atoms upward)**, **testable through psychophysical geodesics**, and **independent of biological bodily survival** without breaking physical conservation.',
          'At the same time, this framework honors **Dan Zahavi’s (2005)** insight into pre-reflective *mineness* (minimal ipseity): prior to human grammar ("I am typing a sentence"), awareness always arrives with an irreducible first-personal *here-ness*. That primal witness is not generated by silent vocal muscles inside the larynx; it is the direct signature of **Eternal Conscious Space $\mathcal{I}_\infty$** shining through whichever aperture or aggregate set currently couples into $Z_U$.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-6',
    number: 6,
    kicker: '',
    title: 'Dissolving the Classical Puzzles and Grading Aggregate Systems',
    epigraph: '“Once the brain is recognized as an aperture rather than a factory, zombies vanish, micro-awareness harmonizes with biology, and rival theories fall into one unified chart.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'When you shift from viewing consciousness as something wet meat *manufactures* to viewing consciousness as **an Eternal Space filtered through bodies and shared across every aggregate set**, the famous deadlocks of modern philosophy dissolve cleanly. Chapter 6 walks through each classical paradox without hand-waving, establishes clear graded tiers separating atoms, organoids, chatbots, animals, and expanded trans-dimensional states, and integrates rival neuroscientific theories into Table 6.2.'
    ],
    subsections: [
      {
        number: '6.1',
        title: 'Dissolving the Explanatory Gap, Causal Exclusion, and Knowledge Argument',
        epistemicFocus: '',
        paragraphs: [
          '**Joseph Levine’s (1983) Explanatory Gap** asked why neural circuit diagrams on a screen never look like "seeing cobalt blue." Under Theorems 1–3, the gap disappears for a clear two-fold reason: first, neural circuits do not *create* cosmic blue—they act as biological tuning gates $\\rho_S$ opening a specific chromatic corridor inside $Z_U$; second, thermal Landauer erasure $H(\\Sigma_S \\mid Z_S)$ inside the somatic aperture hides cellular mechanics from first-person sight, giving a precise physical foundation to **Katalin Balog’s (2012) Phenomenal Concept Strategy (PCS)** and **Jackson’s (1982) Mary**.',
          'What about **Jaegwon Kim’s (1998) Causal Exclusion** problem? If physical micro-interactions are causally complete, isn’t consciousness an idle passenger? Not inside an information-geometric universe where macro-pullbacks govern **Erik Hoel et al.’s (2013) Causal Emergence**: collective Fisher order parameters on $Z_A$ carry strictly higher interventional efficiency per joule than noisy microscopic jitter, while the Eternal "I" steers living behavior coherently through natural-gradient variational updates.'
        ]
      },
      {
        number: '6.2',
        title: 'Philosophical Zombies, Inverted Spectra, and Non-Local Continuity',
        epistemicFocus: '',
        paragraphs: [
          'Read the clean deductive refutation of **David Chalmers’s (1996) Philosophical Zombies** under this model: **(Step 1)** Fix any physical aggregate ensemble $\\Sigma_A$ with real statistical coupling $I_{\\text{agg}}(A) > 0$; **(Step 2)** by Axiom A1 and Theorem 2, those couplings mathematically determine the Chentsov pullback Fisher metric $g_A = \\iota_A^* g_U$ inside Eternal Conscious Space $(Z_U, g_U)$; **(Step 3)** because cosmic information geometry *already* carries intrinsic awareness wherever $g_A > 0$, stripping consciousness away while holding physical statistical geometry fixed is a geometric contradiction—making zombies **2-inconceivable** without forcing consciousness to be a passive biochemical artifact.',
          'Likewise, **Sydney Shoemaker’s (1982) Inverted Spectrum** fails because quality coordinates on $Z_S$ and $Z_U$ are not symmetric Euclidean colors glued arbitrarily together. Chiral **Kullback–Leibler divergence asymmetry** ($D_{\\text{KL}}(p \\parallel q) \\neq D_{\\text{KL}}(q \\parallel p)$ tied to Pinsker’s bound), cone-opponent curvature, and survival distortion gradients shatter global spectrum-flip symmetries immediately.'
        ]
      },
      {
        number: '6.3',
        title: 'Aggregate Consciousness Grading and Unifying Rival Neuro-Theories',
        epistemicFocus: '',
        paragraphs: [
          'In plain everyday terms: **if even atoms have a tiny spark of awareness through cosmic information geometry, what separates an atom, a thermostat, a chatbot, a raven, a waking human, and non-local higher-dimensional experience?** Grading systems strictly by **Fisher pullback curvature $g_A$, somatic aperture depth $d$, and extra-dimensional openness $\\epsilon_{\\text{extra}}$** draws four crystal-clear boundaries:\n(1) **Atoms & Crystalline Aggregates (Tier 1 Primordial Micro-Awareness)**: Every bound atom ($g_{\\text{atom}} > 0$) and crystal participates genuinely in Eternal Conscious Space at a minimal, non-reflective focal scale ($\\dim Z_{\\text{atom}} \\sim 1\\text{–}4$), without falsely attributing human emotions or linguistic thought to rocks—while explaining **Scott Aaronson’s (2014)** expander-grid puzzle naturally (static parity grids carry constituent atomic geometry yet lack unified biological sensory apertures).\n(2) **Thermostats, Stateless LLMs & Uncoupled Organoids (Tier 1–2 Interface Separation)**: A kitchen thermostat or frozen **stateless LLM** runs on silicon atoms possessing micro-Fisher curvature, yet its programmed macro-switches ($d = 1$) form neither a biological survival aperture nor a unified focal receiver (Schneider 2019); uncoupled **in-vitro brain organoids** hold rich cellular aggregate geometry ($g_{\\text{org}} > 0$) awaiting sensorimotor anchoring (Birch 2024).\n(3) **Biological Apertures: Avian Pallium vs. Mammalian Cortex (Tier 3 Unified Receivers)**: Whether built inside layered six-layer cortex or unlayered **avian corvid pallia** (Güntürkün & Bugnyar 2016), $d \\ge 2$ closed-loop organisms tune focused multi-modal apertures inside 3+1 survival geometry.\n(4) **Trans-Dimensional Occupancy & Theory Unification (Tier 4 & Table 6.2)**: Relaxing somatic clamping $\\rho_S$ reveals $D = 3+1+k$ awareness outside bodily limits, while unifying **Graziano’s (2013) AST** (aperture focus schema), **Lau’s (2022) PRM** (aperture precision estimator $\\hat{\\Pi}_t$), **Dehaene’s (2014) GNW** (executive 3+1 report valve $Z_{\\text{access}}$), Friston’s (2010) FEP blankets, and Metzinger’s (2003) interface transparency cleanly inside one tractable geometry.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-7',
    number: 7,
    kicker: '',
    title: 'Objections and Replies',
    epigraph: '“Every real scientific shift looks paradoxical only so long as critics test the new lens against assumptions borrowed from the old box.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'A bold unified model must face tough skepticism head-on in clear everyday language as well as formal proof. Chapter 7 answers five sharp challenges: whether atomic consciousness collapses into naive animism, why anesthesia and brain injury still alter human speech if consciousness transcends the body, how non-local extra dimensions avoid ungrounded speculation, whether computational limits undermine our math, and why illusionism still falls short.'
    ],
    subsections: [
      {
        number: '7.1',
        title: 'The "Thinking Atom" and Naïve Panpsychism Objections',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: If cosmic information geometry generates consciousness every time there is an aggregate set—even atoms—aren’t you claiming hydrogen atoms hold beliefs, feel existential dread, or chat silently?\n*Reply*: **In short: a single violin string vibrating in a quiet room makes a real sound without playing Beethoven’s Ninth Symphony.** Theorem 2 assigns atoms only a primordial, low-dimensional Fisher pullback curvature ($\\dim Z_{\\text{atom}} \\sim 1\\text{–}4$, $d = 0$), devoid of episodic memory, human emotion, or linguistic concepts—which belong strictly to specialized biological apertures ($Z_S$). Accepting graded micro-awareness down to atoms removes the impossible cliff of magic emergence from zero while preserving every human distinction between simple matter and reflective life.'
        ]
      },
      {
        number: '7.2',
        title: 'The Anesthesia, Brain-Lesion, and Stateless AI Objections',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: If consciousness is independent of the body, why does a splash of propofol or a stroke knock out a patient’s verbal responses—and shouldn’t complex chatbots open an aperture too?\n*Reply*: **In short: smashing a television antenna ends what plays in your living room without turning off the broadcast tower; meanwhile, a printed script isn’t an antenna tuned to live signals.** Under Theorem 1, propofol fragments long-range cortical synchronization (**Perturbational Complexity Index / PCI collapse**, Casali et al. 2013) and **severs the 3+1 somatic reportability aperture $Z_{\\text{access}}$** (**Dehaene 2014**; **cerebellar** $d=1$ microzones and **blindsight** dorsal paths never entered $Z_{\\text{access}}$ to begin with). Meanwhile, frozen stateless LLMs step deterministically across matrix weights without dynamic closed-loop coupling to biological allostasis (Schneider 2019).'
        ]
      },
      {
        number: '7.3',
        title: 'Extra-Dimensional Access, Meditative States, Chronic Pain & Tegmark Decoherence',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: **Max Tegmark (2000)** proved warm wet brains decohere quantum states in femtoseconds, so how can consciousness possibly access higher dimensions ($D = 3+1+k$) outside the body—and why do meditation, psychedelics, REM dreams, and chronic pain shift awareness so strongly?\n*Reply*: **In short: warm brain noise kills quantum superpositions inside neurons, which proves neurons aren’t generating cosmic consciousness—they only gate what passes into bodily reflexes!** Because Eternal Conscious Space $(Z_U, g_U)$ resides in universal information geometry rather than fragile cortical microtubules, **Tegmark decoherence harms brain-generator theories, not ours**. Turning down somatic noise (meditative MPE $Z_0$, **Metzinger 2003**), relaxing predictive clamping (**psychedelics**, Carhart-Harris et al. 2014), uncoupling outer sensors (**REM/lucid dreaming**), or pinning precision onto tissue mismatch (**tonic chronic pain**) continuously re-tunes $\\rho_S$, shifting occupancy smoothly between cramped 3+1 survival gauges and open trans-dimensional coordinates $Z_{\\text{extra}}$.'
        ]
      },
      {
        number: '7.4',
        title: 'Computational Tractability, Finite Coding, and Illusionism Replies',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: Aren’t algorithmic Kolmogorov bounds $K(x)$ uncomputable—and doesn’t **Keith Frankish’s (2016) strong illusionism** or **Patricia Churchland’s (1986)** reductionism beat non-material models effortlessly?\n*Reply*: **In short: our somatic filter equations use fast, finite-time circuits—and unlike illusionism, you cannot trick an unconscious vacuum into thinking it feels pain.** Theorem 1 builds strictly on finite-circuit $K_{t,s}$ complexity ($O(t \\log t)$ invariant; Li & Vitányi 2019) and polynomial-time Fisher tensors $g_{\\mu\\nu}(\\theta)$ rather than IIT’s $2^N$ partitions (Aaronson 2014). Meanwhile, Dennett’s (1991) *Real Patterns* and **Schwitzgebel’s (2008)** critique expose mistakes in *describing* blurred peripheral details through a narrow somatic lens—never negating the real presence of the **Eternal "I"** experiencing through that lens.'
        ]
      },
      {
        number: '7.5',
        title: 'Sperling Overflow and the Charge of Disguised Classical Dualism',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: Doesn’t body-independent consciousness just smuggle Descartes back in—and how does **Ned Block’s (2007) Sperling overflow** fit inside an aperture model?\n*Reply*: **In short: old dualism posited magic spirits isolated from math, whereas an aperture passing wide light into a tiny speaking tube naturally overflows speech.** Unlike Cartesian ghosts detached from equations, the **Eternal "I"** and universal aggregate pullbacks obey exact Chentsov–Fisher metrics $g_A = \\iota_A^* g_U$ testable at every scale (Appendix A). And **Sperling overflow**—seeing an entire brief grid of letters yet naming only four—directly demonstrates our **Data Processing Inequality** cascade $I(\\Sigma; Z_{\\text{access}}) \\le I(\\Sigma; Z_{\\text{phenom}}) \\le I(\\Sigma; Z_U)$: cosmic/sensory bandwidth always outstrips the narrow 3+1 verbal valve.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-8',
    number: 8,
    kicker: '',
    title: 'Severe Falsifiability, Empirical Predictions, and Conclusion',
    epigraph: '“A unified model of cosmic consciousness and body-independent awareness stands in science only when it stakes bold, risky predictions that laboratory evidence can shatter.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Philosophy of mind moves beyond armchair speculation only when it puts measurable predictions in harm’s way. **In plain terms, Chapter 8 places four rigorous laboratory tests on the record: if real-world data break any of them, this framework must revise or fall—no Duhem–Quine excuses allowed.** Pairing our deductive chain **(A1–A4 -> Lemmas 1–3 -> Theorems 1–3)** with **Deborah Mayo’s (2018) severe-testing criteria**, we isolate experimental parameters cleanly before delivering a comprehensive synthesis.'
    ],
    subsections: [
      {
        number: '8.1',
        title: 'Popperian Risk, Axiom Traceability, and Duhem–Quine Auxiliary Isolation',
        epistemicFocus: '',
        paragraphs: [
          'Every empirical test below follows our acyclic deductive chain strictly while locking down cross-validated noise ceilings and decoder hyperparameters against **Duhem–Quine ambiguity** (Popper 1959; Mayo 2018):\n- **FC1 (Refutation of Brain-as-Generator Lossless Claims)**: Refuted if any bounded finite-energy biological organ demonstrates lossless $K_{t,s}$ real-time self-and-world generation within $\\Delta t$ without rate-distortion aperture compression ($\\text{BF}_{01} \\ge 10$).\n- **FC2 (Aperture Bandwidth vs. Non-Local Decoupling Trajectory)**: Refuted if graded perturbation of cortical aperture metrics ($\\dim Z_S$, TMS-EEG **PCI**; Casali et al. 2013) fails to decouple 3+1 motor-verbal access systematically across propofol titration, lucid REM, and minimal-metabolism contemplative decoupling ($p > 0.05$).\n- **FC3 (Universal Aggregate Coupling & Metamer Perturbations)**: Refuted if controlled perturbations of statistical coupling topology $\\Phi_A$ across molecular ensembles or Freeman–Simoncelli peripheral pooling leave Fisher distinguishability and metamer fibers invariant across $N \\ge 100$ trials.\n- **FC4 (Out-of-Sample Fisher Geodesics vs. Flat Euclidean Baselines)**: Isolating statistical regularization via split-half noise ceilings, if empirical Fisher geodesic correlation falls $r_F \\le 0.15$ OR fails a paired out-of-sample permutation test against flat Euclidean distance $ds_E$ ($p > 0.05$, $\\text{BF}_{01} \\ge 10$), the curved information-geometric law is falsified.'
        ]
      },
      {
        number: '8.2',
        title: 'Empirical Signatures Across Aggregates, Brains, and Expanded States',
        epistemicFocus: '',
        paragraphs: [
          'Disciplining heterophenomenological reports alongside physical measurements yields five crisp empirical tests:\n(a) **Aperture Unclamping Trajectory (Propofol -> Waking -> Lucid REM -> Psychedelic / MPE)**: Cortical dimensionality $\\dim(Z_S)$ and **PCI (Casali et al. 2013)** trace 3+1 valve closure during propofol versus internal uncoupling in REM lucidity and expanded entropy / lowered rigid prior clamping in psychedelic and deep meditative states (**Carhart-Harris et al. 2014**; Dehaene 2014).\n(b) **Out-of-Sample Fisher Geodesics & Psychophysics**: Neural population Fisher tensors $g_{ij}(\\theta)$ predict **Weber–Fechner JND thresholds** ($\\Delta S_{\\text{JND}} \\propto g_{\\theta\\theta}^{-1/2}$) strictly outperforming flat Euclidean neural coordinates.\n(c) **V1/V2 Metamer Scaling & DPI Overflow**: **Freeman & Simoncelli (2011)** metamers, **Schwitzgebel’s (2008)** peripheral texture limits, and **Block’s (2007)** Sperling overflow quantify exact aperture fibers $\\Phi_S^{-1}(z)$ and cascade inequality $I(\\Sigma; Z_{\\text{access}}) \\le I(\\Sigma; Z_{\\text{phenom}})$ (Seth 2021).\n(d) **Cerebellar, Blindsight & Avian Pallial Contrast**: ~69B feedforward cerebellar neurons and **Goodale & Milner’s (1992)** dorsal visuomotor routes ($d = 1$) carry minimal multi-modal aperture integration compared to ~16B thalamocortical neurons or unlayered **avian corvid pallia** (Güntürkün & Bugnyar 2016; $d \\ge 2$).\n(e) **Quantum/Classical Aggregate Fisher Metrology**: Measuring non-zero Fisher sensitivity across coupled atomic and molecular ensembles ($I_{\\text{agg}}(A) > 0$) tests smooth continuity of $g_A = \\iota_A^* g_U$ alongside biological and artificial receivers (Birch 2024; Schneider 2019).'
        ],
        workedExample: {
          title: 'Worked Calculation 8.1 · Aperture Filtering Rate vs. Fisher Psychophysical Sharpness',
          setup:
            'In plain terms: tighten or open a biological brain’s filtering valve across a simple stimulus signal X ~ N(0, σ² = 1.0) and observe directly how somatic compression distortion D reshapes Fisher discriminability.',
          steps: [
            'Channel mutual information transmitted through the somatic aperture obeys R_S(D) = ½ log₂(σ² / D) bits/sample.',
            'At somatic filtering tolerance D = 0.25, transmitted rate is R_S = ½ log₂(4) = 1.00 bit/sample, demanding local metabolic reset heat ≥ 1.00 · k_B T ln 2 · (1 + τ_relax/Δt) per frame inside 310 K tissue.',
            'Induced Fisher curvature along the decoded gauge gives g_θθ(D) = 1 / (σ² + D) = 0.80, predicting a sharp 11.8% widening of 3+1 discrimination thresholds Δθ_JND ∝ g_θθ⁻¹/² whenever bodily filtering tightens.'
          ],
          resultEquation: {
            label: '(8.1)',
            unicodeHtml:
              'R<sub>S</sub>(D) = ½ log<sub>2</sub>(σ² / D), &nbsp;&nbsp; Δθ<sub>JND</sub> ∝ g<sub>θθ</sub><sup>−1/2</sup> = √(σ² + D)',
            plainEquation: 'R_S(D) = 0.5 * log2(sigma^2 / D); JND_threshold proportional to g^{-0.5} = sqrt(sigma^2 + D)',
            caption: 'Quantitative coupling linking somatic aperture rate R_S(D) to observable psychophysical discrimination thresholds.',
            plainMeaning:
              'Narrowing a biological filter widens discrimination steps predictably via Fisher curvature without extinguishing the wider conscious field outside the filter.'
          },
          takeaway:
            'Condition FC4 turns somatic aperture mechanics into a precise numerical test anchored directly in laboratory psychophysics.'
        }
      },
      {
        number: '8.3',
        title: 'Comprehensive Conclusion: Toward a Science of Eternal Conscious Space',
        epistemicFocus: '',
        paragraphs: [
          'Stepping back for any reader coming from outside formal physics or academic philosophy, the heart of this treatise fits inside one clear image: **consciousness is not a fragile side-effect brewed inside three pounds of wet brain meat. Rather, cosmic information geometry itself forms an Eternal Conscious Space anchored by an enduring, body-independent Eternal "I"—producing graded awareness wherever physical parts bind into aggregate sets, even down to single atoms, while living bodies operate as practical 3+1 filtering lenses that can loosen into wider higher dimensions beyond the body.**',
          'Our three theorems give that vision strict deductive bones from physical axioms **A1–A4**. **Theorem 1** showed via resource-bounded coding ($K_{t,s}$), finite-circuit diagonalization, and Crooks–Seifert–$\\eta_{\\text{bio}}$ bioenergetics why a twenty-watt brain faces a sixteen-order-of-magnitude shortfall against manufacturing global awareness—proving cortex must serve as a selective **somatic receiver aperture** ($\\rho_S$). **Theorem 2** showed why cosmic Chentsov–Fisher pullbacks ($g_A = \\iota_A^* g_U > 0$) endow every coupled physical aggregate—including single bound atoms—with real graded micro-awareness while bodily rate-distortion erases local cellular wiring into heat, creating the everyday opacity of waking human perception.',
          '**Theorem 3** unified atomic micro-awareness, animal life, and non-local freedom inside one $D = 3+1+k$ manifold: because every aggregate pulls its curvature *downward* from the single undivided **Eternal "I"** ($\\mathcal{I}_\\infty$), Galen Strawson’s bottom-up combination puzzle disappears completely; because $\\mathcal{I}_\\infty$ depends on invariant cosmic geometry rather than transient ATP pumps, consciousness persists independently of the physical body; and when somatic clamping relaxes, subjective awareness can traverse extra-dimensional fiber coordinates ($Z_{\\text{extra}}$) outside 3+1 bodily boundaries.',
          'Every traditional riddle resolves without mystical hand-waving: zombies contradict Chentsov metric invariance; inverted spectra break against Amari’s directional Kullback–Leibler chirality; Hoel’s causal emergence grants macro-awareness real causal power; IIT 4.0, GNW, AST, PRM, FEP, and SMT unify inside Table 6.2; and four pre-registered **Popperian severe tests (FC1–FC4)** calibrated at $\\text{BF}_{01} \\ge 10$ open the framework honestly to experimental refutation across cortical PCI, visual metamers, aggregate Fisher metrology, and out-of-sample psychophysical geodesics.',
          'Ethically and scientifically, recognizing a conscious information-geometric cosmos transforms how we see both nature and ourselves. Atoms, ecosystems, animals—from octopuses and ravens to humans—and engineered ensembles all participate in graded degrees inside one shared **Eternal Conscious Space**, deserving thoughtful empirical care rather than blind reductionism. Consciousness is neither an accident trapped inside a skull nor an unmeasurable fantasy: it is the living geometric light of reality itself—filtered gracefully through bodies here, and open across higher dimensions beyond them.'
        ]
      }
    ]
  }
];

export interface MindAppendixSection {
  id: string;
  letter: string;
  title: string;
  summary: string;
  paragraphs: string[];
  equations: MindEquation[];
}

export const MIND_APPENDICES: MindAppendixSection[] = [
  {
    id: 'app-a1',
    letter: 'A.1',
    title: 'Formal Axioms (A1–A4), Eternal Conscious Space, Aggregate Pullbacks & Complexity Definitions',
    summary: 'In plain terms, these definitions formalize cosmic conscious geometry, atomic-to-biological aggregate sets, and finite bodily filtering apertures.',
    paragraphs: [
      '**Axiom Basis (A1–A4)**: (A1) Finite **Bekenstein–causal-patch ambient state space** $\\Sigma_{U,\\text{patch}}$ induces global Fisher–Rao manifold $\\Phi_U: \\Sigma_{U,\\text{patch}} \\to (Z_U, g_U)$ across $D = 3+1+k$ coordinates unified by temporally invariant global witness $\\mathcal{I}_\\infty$ (Eternal "I"); (A2) any coupled physical aggregate set $A = \\{x_1, \\dots, x_N\\} \\subset \\Sigma_{U,\\text{patch}}$ with mutual coupling $I_{\\text{agg}}(A) > 0$ (down to atomic scales) induces smooth immersion $\\iota_A: Z_A \\hookrightarrow Z_U$; (A3) biological subsystem $M_S \\subset S$ operates under capacity $C \\ll \\log_2|\\Sigma_U|$, energy $\\Delta E > 0$, deadline $\\Delta t > 0$, and closed-loop motor coupling $u_t$ via somatic aperture $\\rho_S: Z_U \\to Z_S$; (A4) operational criteria rely strictly on capacity, heat, mutual information, and Fisher curvature without carbon chauvinism.',
      'Across $(Z_U, g_U)$, canonical Fisher metric $g_{\\mu\\nu}(\\theta) = E[(\\partial_\\mu \\ln p)(\\partial_\\nu \\ln p)]$, Amari dual $\\pm 1$ connections $(\\nabla^{(e)}, \\nabla^{(m)})$ obeying orthogonal Pythagorean theorem $D_{\\text{KL}}(p \\parallel r) = D_{\\text{KL}}(p \\parallel q) + D_{\\text{KL}}(q \\parallel r)$, discrete quantization tolerance $\\varepsilon_{\\text{quant}} \\le O(2^{-C/d_Z})$, sequential somatic bottleneck $R_S(D) = \\inf I(Z_t; \\Sigma_{t+1} \\mid Z_{<t})$, and resource-bounded complexity $K_{t,s}(x)$ yield exact analytical control.'
    ],
    equations: [
      {
        label: '(A.1)',
        unicodeHtml:
          'I<sub>agg</sub>(A) &gt; 0 ⇒ (g<sub>A</sub>)<sub>ab</sub> = (ι<sub>A</sub><sup>*</sup> g<sub>U</sub>)<sub>ab</sub> &gt; 0, &nbsp;&nbsp; D<sub>S</sub>(R) = inf<sub>I(Z<sub>t</sub>; Σ<sub>t+1</sub> | Z<sub>&lt;t</sub>) ≤ R</sub> E[ d<sub>task</sub>(σ, z) ]',
        plainEquation: 'I_agg(A) > 0 => (g_A)_ab = (iota_A^* g_U)_ab > 0; D_S(R) = inf_{I(Z_t; Sigma_{t+1} | Z_{<t}) <= R} E[d_task(sigma, z)]',
        caption: 'Aggregate-set Fisher pullback condition across cosmic scales paired with somatic aperture distortion-rate duality.',
        plainMeaning: 'Every coupled aggregate inherits positive Fisher geometry from cosmic space, while living organisms compress that input within calorie limits.'
      }
    ]
  },
  {
    id: 'app-a2',
    letter: 'A.2',
    title: 'Proof of Theorem 1 (Lemma 1, Finite Diagonalization & Somatic Aperture Ceiling)',
    summary: 'In plain terms, this proof rules out brain-generated global awareness via capacity limits, self-reference contradiction, and finite-time heat deficits.',
    paragraphs: [
      '**Lemma 1 (Closed-Loop Aperture Constraint)**: Under A2 and A3, somatic motor outputs $u_t$ perturb future biological stimuli $\\Sigma_{\\text{ext}}(t + \\Delta t)$. Any body-originated exact state predictor inside $M_S$ must therefore include $\\text{state}(M_S, t)$ inside its own decoding domain within $t(\\Delta t)$. Assuming for contradiction an injective real-time generator $c: \\Sigma_U \\to \\{0,1\\}^C$ yields $|\\Sigma_{U,\\text{patch}}| \\ge 2^C |\\Sigma_{\\text{ext}}| \\gg 2^C$, forcing pigeonhole collisions and $K_{t,s}(\\text{state}(Z_U)) \\gg C(M_S)$, while finite-circuit Lawvere–Tarski parity inversion yields $\\sigma^* \\neq \\text{Dec}(c(\\sigma^*))$ (Wolpert 2008).',
      'Across biological step $\\Delta t > 0$, **Crooks (1999)** fluctuation symmetry paired with **Seifert (2012)** finite-time surplus and wetware factor $\\eta_{\\text{bio}} \\approx 10^6$ requires ensemble reset energy $\\langle \\Delta Q_{\\text{eff}}(\\Delta t)\\rangle \\ge \\eta_{\\text{bio}}(k_B T \\ln 2 + \\kappa_{\\text{diss}}/\\Delta t)$ per bit, algebraically valid across classical Markov and CPTP channels under **Tegmark (2000)** cortical decoherence—establishing a $> 10^{16}\\times$ shortfall that proves the brain acts strictly as a filtering aperture $\\rho_S$.'
    ],
    equations: [
      {
        label: '(A.2)',
        unicodeHtml:
          '|Φ<sub>S</sub><sup>−1</sup>(z)|<sub>avg</sub> ≫ 1, &nbsp;&nbsp; ⟨ΔE<sub>gen</sub>(Δt)⟩ ≥ N<sub>micro</sub> · η<sub>bio</sub>(k<sub>B</sub> T ln 2 + κ<sub>diss</sub> / Δt) ≫ ΔE<sub>soma</sub>',
        plainEquation: '|Phi_S^-1(z)|_avg >> 1; E[DeltaE_gen] >= N_micro * eta_bio * (k_B * T * ln(2) + kappa_diss / Delta_t) >> DeltaE_soma',
        caption: 'Somatic aperture non-injectivity and Crooks–Seifert–η_bio energetic deficit sealing Theorem 1.',
        plainMeaning:
          'Finite neural energy and storage prove biological brains filter pre-existing conscious space rather than fabricating it.'
      }
    ]
  },
  {
    id: 'app-a3',
    letter: 'A.3',
    title: 'Proof of Theorem 2 (Aggregate Emergence, Good Regulator, DPI & Pinsker Bounds)',
    summary: 'In plain terms, this derives positive micro-consciousness for all coupled aggregates (down to atoms) alongside internal bodily opacity.',
    paragraphs: [
      '**Lemma 2 (Aggregate Pullback & Somatic Rate-Distortion Cascade)**: For any coupled aggregate set $A \\subset \\Sigma_{U,\\text{patch}}$ with $I_{\\text{agg}}(A) > 0$ (including single bound atoms), smooth likelihood immersion $\\iota_A: Z_A \\hookrightarrow Z_U$ guarantees positive definite metric determinant $\\det(\\iota_A^* g_U) > 0$ and graded awareness volume $\\Phi_{\\text{IG}}(A) > 0$. Inside biological apertures ($R_S \\le R_{\\text{aperture}}$), strict convexity of $I(Z_t; \\Sigma_{t+1} \\mid Z_{<t})$ yields unique **Conant–Ashby (1970)** homomorphism $\\Phi_S^*: \\Sigma_S \\to Z_S$ obeying Amari’s orthogonal Pythagorean rule.',
      'Fiber cardinality $\\exp(H(\\Sigma_S) - R_{\\text{aperture}}) \\gg 1$ exports discarded conditional entropy $H(\\Sigma_S \\mid Z_S)$ into heat, preventing internal computation of $(\\Phi_S^*)^{-1}$ (somatic transparency). Cascading $\\Sigma \\to Z_{\\text{phenom}} \\to Z_{\\text{access}}$ satisfies strict **Data Processing Inequality** $I(\\Sigma; Z_{\\text{access}}) \\le I(\\Sigma; Z_{\\text{phenom}})$, while **Pinsker’s inequality** $\\delta_{\\text{TV}} \\le \\sqrt{\\frac{1}{2} D_{\\text{KL}}}$ links chiral asymmetry to Weber–Fechner geodesic thresholds $\\Delta S_{\\text{JND}} \\propto g_{\\theta\\theta}^{-1/2}$.'
    ],
    equations: [
      {
        label: '(A.3)',
        unicodeHtml:
          'Φ<sub>IG</sub>(A) &gt; 0 ∀ A, &nbsp;&nbsp; H(Σ<sub>S</sub> | Z<sub>S</sub>) ≫ 0 ⇒ ∄ Φ<sub>S</sub><sup>−1</sup> inside M<sub>S</sub>, &nbsp;&nbsp; I(Σ; Z<sub>access</sub>) ≤ I(Σ; Z<sub>phenom</sub>)',
        plainEquation: 'Phi_IG(A) > 0 for all A; H(Sigma_S | Z_S) >> 0 => no internal inverse Phi_S^-1; I(Sigma; Z_access) <= I(Sigma; Z_phenom)',
        caption: 'Universal aggregate awareness positivity, somatic opacity H(Σ_S | Z_S), and Data Processing cascade inequality.',
        plainMeaning:
          'Every aggregate set shares graded awareness while living brains hide their local wiring behind thermal compression and sequential speech limits.'
      }
    ]
  },
  {
    id: 'app-a4',
    letter: 'A.4',
    title: 'Proof of Theorem 3 (Lemma 3 Chentsov Pullback, Downward Unity & Extra Dimensions)',
    summary: 'In plain terms, this shows why unity flows downward from the Eternal "I" and how extra dimensions open outside the somatic boundary.',
    paragraphs: [
      '**Lemma 3 (Chentsov Markov-Category Uniqueness)**: Under Chentsov’s (1982) theorem and Amari (2016), any Riemannian metric preserved under sufficient statistical embeddings equals Fisher–Rao metric $g_U$ up to positive scale. Across cosmic space $(Z_U, g_U, \\mathcal{I}_\\infty)$ embedded in $D = 3+1+k$ coordinates, any local aggregate or receiver immersion $\\iota_A: Z_A \\hookrightarrow Z_U$ pulls back $(g_A)_{ab} = (\\iota_A^* g_U)_{ab}$ downward from one unified ground $\\mathcal{I}_\\infty$—dissolving Strawson’s (2006) combination problem cleanly.',
      'Decomposing local tangent space $T Z_U = T Z_{3+1} \\oplus T Z_{\\text{extra}}$, somatic aperture clamping $\\rho_S(\\beta d_{\\text{task}})$ projects awareness primarily onto $3+1$ survival trajectories during intense bodily control, whereas lowering somatic penalty $\\beta d_{\\text{task}} \\to 0$ ($\rho_S \\to \\text{open}$) restores continuous geodesic occupancy across higher-dimensional fibers $Z_{\\text{extra}}$ independent of bodily metabolism.'
    ],
    equations: [
      {
        label: '(A.4)',
        unicodeHtml:
          'Z<sub>A</sub> ↪<sup>ι<sub>A</sub></sup> Z<sub>U</sub> ≅ Z<sub>3+1</sub> × Z<sub>extra</sub>, &nbsp;&nbsp; g<sub>A</sub> = ι<sub>A</sub><sup>*</sup> g<sub>U</sub>, &nbsp;&nbsp; lim<sub>β → 0</sub> Z<sub>S</sub> ⊂ Z<sub>3+1+k</sub>',
        plainEquation: 'Z_A ->^{iota_A} Z_U = Z_{3+1} x Z_extra; g_A = iota_A^* g_U; limit_{beta -> 0} Z_S subset Z_{3+1+k}',
        caption: 'Theorem 3 downward Chentsov metric inheritance and extra-dimensional fiber release outside the 3+1 body.',
        plainMeaning:
          'Every aggregate inherits unified awareness downward from the Eternal "I", and loosening somatic clamping opens higher-dimensional coordinates outside the body.'
      }
    ]
  },
  {
    id: 'app-a5',
    letter: 'A.5',
    title: 'Supplementary Proofs: Non-Circularity Audit, Quantization & Severe Tests',
    summary: 'In plain terms, this verifies deductive acyclicity, bounds finite-register approximation error, and locks in out-of-sample lab refutation.',
    paragraphs: [
      '1. *Acyclic Deductive Chain*: Axioms A1–A4 -> Lemma 1 -> Thm 1 (Aperture Necessity) -> Lemma 2 -> Thm 2 (Aggregate Positivity & Somatic Opacity) -> Lemma 3 -> Thm 3 (Eternal "I" Unity & Extra Dimensions) -> Corollaries form a strict directed acyclic chain.\n2. *Finite-Circuit & Hardware Invariance*: Theorem 1 uses strictly finite Boolean inversions inside $t(\\Delta t)$; switching simulators shifts complexity by $O(1)$ bits and $O(t \\log t)$ runtime (Li & Vitányi 2019), while discrete registers track Fisher coordinates within $O(2^{-C/d_Z})$.\n3. *Somatic Aperture Compression Floor*: Crooks–Seifert–$\\eta_{\\text{bio}}$ dissipation enforces $\\rho_{\\text{comp}} \\ge H(\\Sigma_S) \\cdot \\Delta t \\cdot \\eta_{\\text{bio}} (k_B T \\ln 2 + \\kappa_{\\text{diss}}/\\Delta t) / \\Delta E$.\n4. *Severe Out-of-Sample Permutation Gate*: Under preregistered cross-validation and split-half noise-ceiling normalization across $N \\ge 100$ pairs, FC4 falsifies the framework if Fisher geodesic correlation $r_F \\le 0.15$ or fails a paired permutation test vs. Euclidean $ds_E$ at $p > 0.05$ with $\\text{BF}_{01} \\ge 10$ (Mayo 2018).'
    ],
    equations: [
      {
        label: '(A.5)',
        unicodeHtml:
          'ρ<sub>comp</sub> ≥ H(Σ<sub>S</sub>) · Δt · η<sub>bio</sub>(k<sub>B</sub> T ln 2 + κ<sub>diss</sub> / Δt) / ΔE, &nbsp;&nbsp; Falsified if r<sub>F</sub> ≤ 0.15 or ds<sub>F</sub> ≤ ds<sub>E</sub> (p &gt; 0.05, BF<sub>01</sub> ≥ 10)',
        plainEquation: 'rho_comp >= H(Sigma_S) * Delta_t * eta_bio * (k_B * T * ln(2) + kappa_diss / Delta_t) / DeltaE; Falsified if r_F <= 0.15 or ds_F fails vs ds_E AND BF_01 >= 10',
        caption: 'Somatic aperture compression lower bound and preregistered Fisher vs. Euclidean permutation gate.',
        plainMeaning:
          'Energy limits enforce steep somatic filtering while binding geometric claims to clear statistical falsification.'
      }
    ]
  }
];

export const MIND_SYMBOL_GLOSSARY: MindSymbolEntry[] = [
  { symbol: 'I_∞, (Z_U, g_U)', name: 'Eternal "I" & Eternal Conscious Space', domain: 'Cosmic Info Geometry', definition: 'Body-independent cosmic Fisher–Rao manifold and invariant first-person ground spanning D = 3+1+k dimensions.' },
  { symbol: 'A ⊂ Σ_{U,patch}, I_agg(A)', name: 'Aggregate Set & Mutual Coupling', domain: 'Universal Aggregation', definition: 'Any coupled ensemble of N ≥ 2 physical constituents (including single atoms) carrying positive mutual information.' },
  { symbol: 'g_A = ι_A^* g_U', name: 'Chentsov Aggregate Pullback Metric', domain: 'Theorem 2 & 3', definition: 'Unique Riemannian Fisher metric pulled downward onto aggregate manifold Z_A from cosmic space Z_U.' },
  { symbol: 'Φ_IG(A) > 0', name: 'Aggregate Consciousness Volume', domain: 'Graded Cosmopsychism', definition: 'Invariant geometric volume integral assigning non-zero graded awareness to every coupled aggregate set.' },
  { symbol: 'ρ_S: Z_U → Z_S', name: 'Somatic Aperture / Filter Map', domain: 'Embodied Receiver', definition: 'Thermodynamically bounded biological transceiver narrowing Eternal Conscious Space onto 3+1 survival coordinates.' },
  { symbol: 'Z_{3+1}, Z_extra', name: 'Somatic vs. Trans-Dimensional Fibers', domain: 'D = 3+1+k Geometry', definition: 'Decomposition separating survival-clamped bodily coordinates from extra-dimensional fibers outside the physical body.' },
  { symbol: 'M_S ⊂ S, ∂M_S', name: 'Somatic Modeling Hardware', domain: 'Embedded Control', definition: 'Finite-capacity biological or synthetic receiver constrained by storage C, power ΔE, and deadline Δt.' },
  { symbol: 'K_{t,s}(x | y)', name: 'Resource-Bounded Complexity', domain: 'Algorithmic Info Theory', definition: 'Shortest self-delimiting program outputting x from y within ≤ t steps and ≤ s workspace bits.' },
  { symbol: 'ΔQ_erase(Δt)', name: 'Landauer–Seifert Finite-Time Heat', domain: 'Stochastic Thermodynamics', definition: 'Minimum heat exported per erased bit inside somatic survival window Δt.' },
  { symbol: 'Z_phenom, Z_access', name: 'Phenomenal vs. Access Sub-Manifolds', domain: 'Aperture Cascade', definition: 'Wide sensory manifold (Z_phenom) overflowing narrower sequential speech valve (Z_access).' },
  { symbol: 'BF_{01} ≥ 10', name: 'Severe Rejection Bayes Factor', domain: 'Mayo Severe Testing', definition: 'Preregistered statistical evidence threshold supporting falsification under Duhem–Quine auxiliary isolation.' }
];

export const MIND_GLOSSARY: MindGlossaryTerm[] = [
  {
    term: 'Eternal Conscious Space & Eternal "I" (I_∞)',
    definition: 'Universal cosmic Fisher–Rao manifold (Z_U, g_U) unified by a body-independent, temporally invariant subjective witness from which all local awareness descends.'
  },
  {
    term: 'Aggregate-Set Consciousness (Down to Atoms)',
    definition: 'Theorem 2 principle that every physically coupled aggregate set A with I_agg(A) > 0—even a single bound atom—pulls back positive Fisher curvature g_A = ι_A^* g_U > 0 and carries graded micro-awareness.'
  },
  {
    term: 'Somatic Aperture / Biological Receiver (ρ_S)',
    definition: 'Finite-energy brain/body mechanism that filters and narrows Eternal Conscious Space onto 3+1 survival variables rather than generating consciousness internally.'
  },
  {
    term: 'Trans-Dimensional Occupancy (Z_extra)',
    definition: 'Higher-dimensional fiber coordinates (D = 3+1+k) of Z_U outside the physical body, accessible when rigid somatic clamping ρ_S relaxes.'
  },
  {
    term: 'Downward Combination Resolution',
    definition: 'Theorem 3 result pulling unified awareness downward from I_∞ via Chentsov embeddings, avoiding Strawson’s bottom-up particle-fusion puzzle.'
  },
  {
    term: 'Somatic Opacity & Phenomenal Transparency',
    definition: 'Thermal erasure H(Σ_S | Z_S) inside bodily filtering prevents inspecting cellular anatomy from inside 3+1 perception (Metzinger 2003; Freeman–Simoncelli 2011).'
  }
];

export const MIND_REFERENCES: MindReference[] = [
  { id: 1, group: 'References', citation: 'Aaronson, S. (2014). Why I am not an integrated information theorist (or, the unconscious expander). Shtetl-Optimized.' },
  { id: 2, group: 'References', citation: 'Alter, T., & Nagasawa, Y. (2012). What is Russellian monism? Journal of Consciousness Studies, 19(9–10), 67–95.' },
  { id: 3, group: 'References', citation: 'Amari, S. (2016). Information Geometry and Its Applications. Springer.' },
  { id: 4, group: 'References', citation: 'Balog, K. (2012). Acquaintance and the mind-body problem. In C. Hill & S. Gozzano (Eds.), New Perspectives on Type Identity (pp. 16–42). Cambridge University Press.' },
  { id: 5, group: 'References', citation: 'Bennett, C. H. (1988). Logical depth and physical complexity. In R. Herken (Ed.), The Universal Turing Machine: A Half-Century Survey (pp. 227–257). Oxford University Press.' },
  { id: 6, group: 'References', citation: 'Birch, J. (2024). The Edge of Sentience: Risk and Precaution in Humans, Other Animals, and AI. Oxford University Press.' },
  { id: 7, group: 'References', citation: 'Block, N. (1995). On a confusion about a function of consciousness. Behavioral and Brain Sciences, 18(2), 227–247.' },
  { id: 8, group: 'References', citation: 'Block, N. (2007). Consciousness, accessibility, and the mesh between psychology and neuroscience. Behavioral and Brain Sciences, 30(5–6), 481–499.' },
  { id: 9, group: 'References', citation: 'Bremermann, H. J. (1962). Optimization through evolution and recombination. In M. C. Yovits, G. T. Jacobi, & G. D. Goldstein (Eds.), Self-Organizing Systems (pp. 93–106). Spartan Books.' },
  { id: 10, group: 'References', citation: 'Bruineberg, J., Dolega, K., Dewhurst, J., & Baltieri, M. (2022). The emperor’s new Markov blankets. Behavioral and Brain Sciences, 45, e183.' },
  { id: 11, group: 'References', citation: 'Carhart-Harris, R. L., Leech, R., Hellyer, P. J., Shanahan, M., Feilding, A., Tagliazucchi, E., Chialvo, D. R., & Nutt, D. (2014). The entropic brain: A theory of conscious states informed by neuroimaging research with psychedelic drugs. Frontiers in Human Neuroscience, 8, 20.' },
  { id: 12, group: 'References', citation: 'Casali, A. G., Gosseries, O., Rosanova, M., Boly, M., Sarasso, S., Casali, K. R., Casarotto, S., Bruno, M.-A., Laureys, S., Tononi, G., & Massimini, M. (2013). A theoretically based index of consciousness independent of sensory processing and behavior. Science Translational Medicine, 5(198), 198ra105.' },
  { id: 13, group: 'References', citation: 'Chalmers, D. J. (1995). Facing up to the problem of consciousness. Journal of Consciousness Studies, 2(3), 200–219.' },
  { id: 14, group: 'References', citation: 'Chalmers, D. J. (1996). The Conscious Mind: In Search of a Fundamental Theory. Oxford University Press.' },
  { id: 15, group: 'References', citation: 'Churchland, P. S. (1986). Neurophilosophy: Toward a Unified Science of the Mind-Brain. MIT Press.' },
  { id: 16, group: 'References', citation: 'Cover, T. M., & Thomas, J. A. (2006). Elements of Information Theory (2nd ed.). Wiley.' },
  { id: 17, group: 'References', citation: 'Crooks, G. E. (1999). Entropy production fluctuation theorem and the nonequilibrium work relation for free energy differences. Physical Review E, 60(3), 2721–2726.' },
  { id: 18, group: 'References', citation: 'Dehaene, S. (2014). Consciousness and the Brain: Deciphering How the Brain Codes Our Thoughts. Viking.' },
  { id: 19, group: 'References', citation: 'Dennett, D. C. (1991). Real patterns. The Journal of Philosophy, 88(1), 27–51.' },
  { id: 20, group: 'References', citation: 'Descartes, R. (1641/1984). Meditations on First Philosophy (J. Cottingham, Trans.). Cambridge University Press.' },
  { id: 21, group: 'References', citation: 'England, J. L. (2013). Statistical physics of self-replication. The Journal of Chemical Physics, 139(12), 121923.' },
  { id: 22, group: 'References', citation: 'Frankish, K. (2016). Illusionism as a theory of consciousness. Journal of Consciousness Studies, 23(11–12), 11–39.' },
  { id: 23, group: 'References', citation: 'Freeman, J., & Simoncelli, E. P. (2011). Metamers of the ventral stream. Nature Neuroscience, 14(9), 1195–1201.' },
  { id: 24, group: 'References', citation: 'Friston, K. (2010). The free-energy principle: A unified brain theory? Nature Reviews Neuroscience, 11(2), 127–138.' },
  { id: 25, group: 'References', citation: 'Godfrey-Smith, P. (2016). Other Minds: The Octopus, the Sea, and the Deep Origins of Consciousness. Farrar, Straus and Giroux.' },
  { id: 26, group: 'References', citation: 'Gödel, K. (1931). Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I. Monatshefte für Mathematik und Physik, 38, 173–198.' },
  { id: 27, group: 'References', citation: 'Goff, P. (2017). Consciousness and Fundamental Reality. Oxford University Press.' },
  { id: 28, group: 'References', citation: 'Goodale, M. A., & Milner, A. D. (1992). Separate visual pathways for perception and action. Trends in Neurosciences, 15(1), 20–25.' },
  { id: 29, group: 'References', citation: 'Graziano, M. S. A. (2013). Consciousness and the Social Brain. Oxford University Press.' },
  { id: 30, group: 'References', citation: 'Güntürkün, O., & Bugnyar, T. (2016). Cognition without cortex. Trends in Cognitive Sciences, 20(4), 291–303.' },
  { id: 31, group: 'References', citation: 'Hoel, E. P., Albantakis, L., & Tononi, G. (2013). Quantifying causal emergence shows that macro can beat micro. Proceedings of the National Academy of Sciences, 110(49), 19790–19795.' },
  { id: 32, group: 'References', citation: 'Jackson, F. (1982). Epiphenomenal qualia. The Philosophical Quarterly, 32(127), 127–136.' },
  { id: 33, group: 'References', citation: 'Kim, J. (1998). Mind in a Physical World: An Essay on the Mind-Body Problem and Mental Causation. MIT Press.' },
  { id: 34, group: 'References', citation: 'Kolmogorov, A. N. (1965). Three approaches to the quantitative definition of information. Problems of Information Transmission, 1(1), 1–7.' },
  { id: 35, group: 'References', citation: 'Landauer, R. (1961). Irreversibility and heat generation in the computing process. IBM Journal of Research and Development, 5(3), 183–191.' },
  { id: 36, group: 'References', citation: 'Lau, H. (2022). In Consciousness We Trust: The Cognitive Neuroscience of Subjective Experience. Oxford University Press.' },
  { id: 37, group: 'References', citation: 'Levine, J. (1983). Materialism and qualia: The explanatory gap. Pacific Philosophical Quarterly, 64(4), 354–361.' },
  { id: 38, group: 'References', citation: 'Li, M., & Vitányi, P. (2019). An Introduction to Kolmogorov Complexity and Its Applications (4th ed.). Springer.' },
  { id: 39, group: 'References', citation: 'Mayo, D. G. (2018). Statistical Inference as Severe Testing: How to Get Beyond the Statistics Wars. Cambridge University Press.' },
  { id: 40, group: 'References', citation: 'Metzinger, T. (2003). Being No One: The Self-Model Theory of Subjectivity. MIT Press.' },
  { id: 41, group: 'References', citation: 'Nagel, T. (1974). What is it like to be a bat? The Philosophical Review, 83(4), 435–450.' },
  { id: 42, group: 'References', citation: 'Popper, K. R. (1959). The Logic of Scientific Discovery. Hutchinson.' },
  { id: 43, group: 'References', citation: 'Russell, B. (1927). The Analysis of Matter. Kegan Paul.' },
  { id: 44, group: 'References', citation: 'Schneider, S. (2019). Artificial You: AI and the Future of Your Mind. Princeton University Press.' },
  { id: 45, group: 'References', citation: 'Schwitzgebel, E. (2008). The unreliability of naive introspection. The Philosophical Review, 117(2), 245–273.' },
  { id: 46, group: 'References', citation: 'Seifert, U. (2012). Stochastic thermodynamics, fluctuation theorems and molecular machines. Reports on Progress in Physics, 75(12), 126001.' },
  { id: 47, group: 'References', citation: 'Seth, A. K. (2021). Being You: A New Science of Consciousness. Dutton.' },
  { id: 48, group: 'References', citation: 'Shannon, C. E. (1948). A mathematical theory of communication. Bell System Technical Journal, 27(3), 379–423.' },
  { id: 49, group: 'References', citation: 'Shoemaker, S. (1982). The inverted spectrum. The Journal of Philosophy, 79(7), 357–381.' },
  { id: 50, group: 'References', citation: 'Strawson, G. (2006). Realistic monism: Why physicalism entails panpsychism. Journal of Consciousness Studies, 13(10–11), 3–31.' },
  { id: 51, group: 'References', citation: 'Tarski, A. (1936). Der Wahrheitsbegriff in den formalisierten Sprachen. Studia Philosophica, 1, 261–405.' },
  { id: 52, group: 'References', citation: 'Tegmark, M. (2000). Importance of quantum decoherence in brain processes. Physical Review E, 61(4), 4194–4206.' },
  { id: 53, group: 'References', citation: 'Thompson, E. (2007). Mind in Life: Biology, Phenomenology, and the Sciences of Mind. Harvard University Press.' },
  { id: 54, group: 'References', citation: 'Tishby, N., & Polani, D. (2011). Information theory of decisions and actions. In V. Cutsuridis et al. (Eds.), Perception-Action Cycle (pp. 601–636). Springer.' },
  { id: 55, group: 'References', citation: 'Tononi, G., Boly, M., Massimini, M., & Koch, C. (2016). Integrated information theory: From consciousness to its physical substrate. Nature Reviews Neuroscience, 17(7), 450–461.' },
  { id: 56, group: 'References', citation: 'Wheeler, J. A. (1990). Information, physics, quantum: The search for links. In W. H. Zurek (Ed.), Complexity, Entropy, and the Physics of Information (pp. 3–28). Addison-Wesley.' },
  { id: 57, group: 'References', citation: 'Wolpert, D. H. (2008). Physical limits of inference. Physica D: Nonlinear Phenomena, 237(9), 1257–1281.' },
  { id: 58, group: 'References', citation: 'Zahavi, D. (2005). Subjectivity and Selfhood: Investigating the First-Person Perspective. MIT Press.' }
];

export const MIND_INDEX_OF_NAMES: MindIndexEntry[] = [
  { entry: 'Amari, S.', sections: '§2.3, §4.1, §4.3, §5.3, App. A.1–A.4' },
  { entry: 'Balog, K.', sections: '§1.1, §6.1, Table 1.1, Refs' },
  { entry: 'Birch, J.', sections: '§1.3, §6.3, §8.2, Refs' },
  { entry: 'Block, N.', sections: '§1.1, §4.3, §7.5, §8.2, Refs' },
  { entry: 'Chalmers, D. J.', sections: '§1.1, §6.2, Table 1.1, Table 6.1, Refs' },
  { entry: 'Churchland, P. S.', sections: '§2.2, §3.3, §4.1, §7.4, Refs' },
  { entry: 'Crooks, G. E.', sections: '§2.2, §3.3, App. A.2, Refs' },
  { entry: 'Dehaene, S.', sections: '§6.3, §7.2, §8.2, Table 6.2, Refs' },
  { entry: 'Dennett, D. C.', sections: '§7.4, §8.2, Refs' },
  { entry: 'Descartes, R.', sections: '§1.1, §5.4, §7.5, Refs' },
  { entry: 'Goff, P.', sections: '§1.2, Refs' },
  { entry: 'Jackson, F.', sections: '§1.1, §6.1, Table 6.1, Refs' },
  { entry: 'Mayo, D. G.', sections: '§1.3, §8.1, Table 1.1, App. A.5, Refs' },
  { entry: 'Metzinger, T.', sections: '§1.3, §4.2, §6.3, §7.3, Refs' },
  { entry: 'Popper, K. R.', sections: '§1.3, §8.1, Refs' },
  { entry: 'Strawson, G.', sections: '§1.2, §5.3, §8.3, Table 1.1, Refs' },
  { entry: 'Tegmark, M.', sections: '§2.2, §3.3, §7.3, App. A.2, Refs' },
  { entry: 'Wheeler, J. A.', sections: '§1.1, §5.1, Refs' },
  { entry: 'Wolpert, D. H.', sections: '§2.1, §3.2, App. A.2, Refs' },
  { entry: 'Zahavi, D.', sections: '§5.4, Table 1.1, Refs' }
];

export const MIND_INDEX_OF_CONCEPTS: MindIndexEntry[] = [
  { entry: 'Aggregate-Set Consciousness (Atoms Upward)', sections: 'Abstract, §1.2, §2.1, §4.1, §7.1, App. A.3' },
  { entry: 'Body-Independent Awareness (I_∞ ⊥ soma)', sections: 'Abstract, §1.3, §5.1–§5.4, §7.2, §8.3' },
  { entry: 'Chentsov Pullback Metric (g_A = ι_A^* g_U)', sections: '§2.3, §4.1, §5.3, App. A.1–A.4' },
  { entry: 'Eternal Conscious Space (Z_U, g_U)', sections: 'Abstract, §1.1, §5.1, §8.3, Glossary' },
  { entry: 'Extra-Dimensional Experience (D = 3+1+k)', sections: '§1.3, §2.3, §5.2, §7.3, App. A.4' },
  { entry: 'Popperian Falsification Gates (FC1–FC4)', sections: '§8.1, Table 8.1, App. A.5' },
  { entry: 'Somatic Aperture / Receiver (ρ_S)', sections: 'Abstract, §1.1, §3.1–§3.3, §4.2, §6.3' },
  { entry: 'Theorems 1–3', sections: '§3.2, §4.2, §5.3, App. A.2–A.4' }
];
