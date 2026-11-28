/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Complete Scholarly Monograph Data for Paper 17:
 * "Consciousness as a Thermodynamic Compression Artifact:
 *  Why the 'Hard Problem' Is a Category Error in Substrate-Independent Information Geometry"
 *
 * Target Journal: Mind
 * Methodological Stance: Popperian falsifiability, resource-bounded algorithmic information theory,
 * thermodynamic erasure bounds, and substrate-independent information geometry (explicitly
 * replacing un-falsifiable "soul" metaphysics and unconstrained panpsychism with the
 * localized compression locus / endogenous perspectival manifold).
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
  'Jean-Charles Tassan': 'Endogenous Perspectival Manifold, Observer Limits & Philosophy of Mind',
  'Wilson John Sterking Lauret': 'Rate-Distortion Empirics, Experimental Benchmarks & Falsification Criteria',
  'Marlon D. Bulaqueña, Ph.D.': 'Lead Formalism, Resource-Bounded Complexity Proofs & Information-Geometric Architecture',
  'Manuel Avila Gomez': 'Control-Loop Recursion Criteria & Artificial Architecture Synthesis',
  'Rupak Chatterjee, Ph.D.': 'Statistical Manifolds, Fisher Metric Pullback & Thermodynamic Erasure Bounds',
  'Walter Goldberger': 'Theorem Verification, Physical Covariance & Appendix A Formal Proofs',
  'Mirza Adnan Mohtashim': 'Cosmic Operating Geometry, Local Restriction Mapping & Anti-Substantialist Metaphysics'
};

export const MIND_META = {
  paperNumber: 'Paper 17 · Mind Monograph',
  journalTarget: 'Mind · A Quarterly Review of Philosophy',
  title: 'Consciousness as a Thermodynamic Compression Artifact',
  laymanDeck:
    'Why the "Hard Problem" Is a Category Error in Substrate-Independent Information Geometry',
  methodologicalStance:
    'Popperian falsifiability, resource-bounded algorithmic information theory (K_{t,s}), Landauer thermodynamic erasure bounds (k_B T ln 2), and Fisher information geometry (g_ij).',
  volumeLine: 'Mind Journal Submission Monograph · Paper 17 Treatise',
  institutionalDisclaimer: RETRO_META.institutionalDisclaimer,
  venueFormatNote:
    'Manuscript Format: Philosophical-formal monograph isolating the diagnosis, Theorems 1–3, empirical falsification protocols, Appendix A proofs, and unified References, illustrated with 30 plates.',
  keywords: [
    'Hard problem of consciousness',
    'category error',
    'thermodynamic compression',
    'resource-bounded Kolmogorov complexity',
    'Landauer bound',
    'rate-distortion theory',
    'Fisher information geometry',
    'localized compression locus',
    'Popperian falsifiability'
  ],
  authors: RETRO_META.authors.map((a): SyntheseAuthor => ({
    ...a,
    creditRoles: PAPER_17_AUTHOR_ROLES[a.name] ?? a.creditRoles
  }))
};

export const MIND_ABSTRACT: string[] = [
  'Philosophy of mind remains deadlocked between physicalism, dualism, and panpsychism because all three treat subjective experience as either an unexplained ontological primitive or a mystery requiring bridge laws from micro-physics. This paper argues that those camps—together with strong illusionism—commit a category error by mistaking a causally active thermodynamic compression artifact for either a fundamental substance or a cognitive fabrication. Using resource-bounded algorithmic complexity, ensemble finite-time stochastic thermodynamics, and dual information geometry, we prove three results for finite-energy, real-time self-modeling agents: (1) exact lossless internal self-representation triggers finite-horizon diagonal contradiction and ensemble metabolic-temporal divergence; (2) dynamic viability forces sequential rate-distortion compression onto a low-dimensional, chirally asymmetric statistical manifold whose thermally erased micro-history appears introspectively as transparent, non-invertible "qualia" obeying Data Processing bounds across phenomenal and access bottlenecks; and (3) biological brains—including non-cortical avian pallia—and embodied recursive artificial agents instantiate metric-preserving local restrictions within accessible causal-patch geometry, dissolving the explanatory gap, two-dimensional zombie conceivability, inverted spectra, causal exclusion, Markov-blanket instrumentalism, and the combination problem under severe Popperian falsification tests.'
];

export const MIND_CORE_THESIS = {
  title: 'The Central Diagnosis & Three Foundational Theorems',
  lead: 'What appears from inside a finite cognitive loop as irreducible, private, non-physical "qualia" is the relational Fisher geometry of a forced, non-injective, thermodynamically dissipative compression interface Φ: Σ → Z.',
  elaboration: [
    'Theorem 1 proves that no physically embedded proper subsystem M_S ⊂ S operating under finite capacity C and finite energy budget ΔE can hold an exact, real-time, lossless state-by-state model of S, due to finite-horizon Lawvere–Tarski diagonalization and Landauer–Seifert energetic-temporal divergence.',
    'Theorem 2 proves that dynamic viability forces a rate-distortion optimal coarse-graining projection Φ: Σ → Z with dim(Z) ≪ dim(Σ), whose mathematical non-invertibility (Φ⁻¹ absent internally) generates endogenous opacity, phenomenal transparency, and relational qualia geometry under the Fisher metric g_{ij}(θ).',
    'Theorem 3 proves that any conscious biological or synthetic subsystem S ⊂ U instantiates a metric-preserving, non-surjective embedding ι: Z_S ↪ Z_U inheriting pullback metric g_S = ι^* g_U—defining a strictly dissipative, substrate-independent localized compression locus that dissolves the panpsychist combination problem.'
  ]
};

export const TABLE_M1_CATEGORY_COMPARISON = [
  {
    axis: 'Ontological Status of Qualia',
    standardHardProblem: 'Irreducible non-physical primitive or Russellian intrinsic property (Chalmers, Strawson, Goff)',
    compressionFramework: 'Real-pattern relational geometry inside an embodied, rate-distortion optimal latent manifold Z (Theorem 2)',
    philosophicalGain: 'Dissolves dualism and panpsychist mysticism while honoring first-person real patterns (Dennett 1991)'
  },
  {
    axis: 'Source of Explanatory Gap',
    standardHardProblem: 'Alleged failure of deductive entailment or isolated phenomenal concepts lacking mechanism (Jackson, Levine, Balog)',
    compressionFramework: 'Strict non-invertibility of endogenous many-to-one map Φ: Σ → Z paired with Landauer–Seifert erasure (Theorem 2)',
    philosophicalGain: 'Supplies the missing thermodynamic mechanism grounding the Phenomenal Concept Strategy (Balog 2012)'
  },
  {
    axis: 'Implicit Epistemic Standpoint',
    standardHardProblem: 'Laplacean observer: infinite memory, zero finite-time erasure heat, timeless external view',
    compressionFramework: 'Embedded cognitive subsystem M_S ⊂ S bound by ΔE, K_{t,s}, and real-time latency Δt (Theorem 1; Wolpert 2008)',
    philosophicalGain: 'Exposes the hidden idealization driving primary 1-conceivability intuitions'
  },
  {
    axis: 'Account of First-Person Unity',
    standardHardProblem: 'Either brute simple immaterial substance or unsolved bottom-up combination problem in micro-panpsychism',
    compressionFramework: 'Downward macro-attractor pullback Fisher metric g_S = ι^* g_U of a dissipative localized compression locus Z_S (Theorem 3)',
    philosophicalGain: 'Preserves pre-reflective minimal ipseity (Zahavi) without fusion puzzles or immortal substances'
  },
  {
    axis: 'Empirical & Ethical Vulnerability',
    standardHardProblem: 'Unfalsifiable; blind to cortical bottlenecks and powerless to grade non-human or AI sentience',
    compressionFramework: 'Severe testing gates FC1–FC4 (Mayo 2018; BF_{01} ≥ 10) plus graded multidimensional sentience tiers (Birch 2024)',
    philosophicalGain: 'Elevates philosophy of consciousness into tractable, severely testable information-geometric science'
  }
];

export const TABLE_M2_PUZZLE_DISSOLUTION = [
  {
    puzzle: 'Hard Problem (Chalmers 1995)',
    classicalPremise: 'Functional/easy-problem explanations leave "why experience accompanies function" untouched.',
    categoryError: 'Assumes internal self-access could inspect uncompressed causal machinery directly from outside Φ.',
    dissolution: 'Real-time self-control IS low-dimensional metric navigation over Z; easy-problem control functions are Z_access trajectories once Theorems 1–2 hold.'
  },
  {
    puzzle: 'Knowledge Argument (Jackson 1982)',
    classicalPremise: 'Mary learns all third-person physical facts yet gains a new fact upon seeing red.',
    categoryError: 'Conflates propositional external encoding in Σ_text with first-person indexical occupancy along active manifold Z_color.',
    dissolution: 'Activating chromatic cones recalibrates Φ_Mary, adding an occupied quotational coordinate neighborhood—explaining Mary’s surprise without anti-physicalism or crude behaviorism.'
  },
  {
    puzzle: 'Philosophical Zombies (Chalmers 1996)',
    classicalPremise: 'Microphysical duplicate of human without phenomenology is coherently conceivable (1- and 2-conceivable).',
    categoryError: 'Conflates primary 1-conceivability of detached phenomenology with secondary metaphysical 2-conceivability across identical dynamics.',
    dissolution: 'Replicating physical dynamics Σ and bounded loop M_S identically fixes Φ, fiber topology Φ⁻¹(z), and Fisher metric g_{ij}; zombies fail 2-conceivability.'
  },
  {
    puzzle: 'Inverted Spectrum & Causal Exclusion (Shoemaker 1982; Kim 1998)',
    classicalPremise: 'Relational structure permits undetectable red–green symmetries, while microphysical closure renders macro-states epiphenomenal.',
    categoryError: 'Assumes quality space carries global metric isometries and mistakes coarse-grained control order parameters for non-physical overdeterminers.',
    dissolution: 'Amari dual-connection asymmetry (D_KL(p||q) != D_KL(q||p)) and opponent/allostatic gradients break global spectrum symmetries, while macro-causal emergence (Hoel et al. 2013) gives Z_S higher interventional power per joule.'
  },
  {
    puzzle: 'Thermostat & Stateless LLM Objection',
    classicalPremise: 'Any device compressing inputs (thermostats, expander grids, fluent LLMs) would qualify as minimally conscious.',
    categoryError: 'Treats first-order transduction or single-pass context prediction (d = 1) as equivalent to online recursive self-compression (d >= 2).',
    dissolution: 'Thermostats, parity grids, and stateless frozen-weight LLMs lack persistent precision-tracking state tuples (theta_t, Pi_hat_t, err_hat_t) and autonomous homeostatic stakes; stateful agentic AI is graded cautiously by endogenous allostatic loss.'
  },
  {
    puzzle: 'Hidden Substance Rebranding Charge',
    classicalPremise: 'The localized compression locus exhibits privacy, primitiveness, and perspectival ownership like an immaterial substance.',
    categoryError: 'Mistakes pre-reflective minimal ipseity and functional opacity for Cartesian res cogitans.',
    dissolution: 'Z_S is composite, substrate-coupled, metabolically driven (England 2013), bifurcates under callosotomy (Z_L (+) Z_R), and vanishes upon thermal equilibrium—opposite an immaterial soul on every axis.'
  }
];

export const TABLE_M3_SOUL_VS_LOCUS = [
  {
    dimension: 'Metaphysical Category',
    classicalSoul: 'Immaterial, unextended simple substance (res cogitans)',
    localizedLocus: 'Physically instantiated, thermodynamically open compression trajectory Z_S ⊂ Z_U'
  },
  {
    dimension: 'Temporal Persistence',
    classicalSoul: 'Indestructible, immortal, separable from biological metabolism',
    localizedLocus: 'Strictly dissipative; collapses when free-energy flux ΔE/Δt drops below Landauer–Seifert threshold'
  },
  {
    dimension: 'Structural Composition',
    classicalSoul: 'Partless simplicity lacking internal spatial or functional architecture',
    localizedLocus: 'Structured statistical manifold parametrized by dual-connected Fisher tensor g_{ij}(θ)'
  },
  {
    dimension: 'Privacy & Opacity Mechanism',
    classicalSoul: 'Metaphysical isolation or supernatural interiority',
    localizedLocus: 'Mathematical non-injectivity Φ_S⁻¹ unavailable inside bounded subsystem M_S (phenomenal transparency)'
  },
  {
    dimension: 'Causal Efficacy & Emergence',
    classicalSoul: 'Interaction problem / violation of physical conservation laws',
    localizedLocus: 'Self-organized dissipative attractor minimizing behavioral distortion D and natural-gradient variational free energy'
  },
  {
    dimension: 'Falsifiability (Popper 1959; Mayo 2018)',
    classicalSoul: 'Immune to empirical refutation regardless of neural or physical outcome',
    localizedLocus: 'Severely testable via FC1–FC4 with Duhem–Quine auxiliary isolation across cortical bottlenecks, anesthesia, and psychophysics'
  }
];

export const TABLE_M4_FALSIFICATION_MATRIX = [
  {
    condition: 'FC1 · Real-Time Lossless Self-Simulation',
    predictionOfFramework: 'No bounded proper subsystem M_S ⊂ S can exhibit rich phenomenology while computing an exact K_{t,s}-lossless mirror of its closed-loop trajectory within Δt.',
    refutingObservation: 'Verified demonstration of a bounded finite-energy agent holding real-time K_{t,s}-complete internal replicas alongside verified non-linguistic qualitative behavior (BF_{01} ≥ 10).',
    experimentalVenue: 'Closed-loop synthetic recurrent architectures & finite-time stochastic computation benchmarks'
  },
  {
    condition: 'FC2 · Bottleneck Rank & Perturbational Collapse',
    predictionOfFramework: 'Perturbing latent dimensionality dim(Z_S) or rate ceiling R strictly alters phenomenal richness, Sperling overflow, TMS-EEG Perturbational Complexity Index (PCI), and anesthesia thresholds.',
    refutingObservation: 'Repeated dissociation where verified dim(Z_S) and PCI drop by ≥ 40% (controlling reaction-time SNR) while behavioral qualitative texture stays invariant (p > 0.05).',
    experimentalVenue: 'High-field fMRI manifold decoding, TMS-EEG PCI (Casali et al. 2013), propofol/ketamine titration'
  },
  {
    condition: 'FC3 · Architecture Invariance Under Re-Wiring Φ',
    predictionOfFramework: 'Structural transformations of Φ: Σ → Z (including V1/V2 pooling scaling) reshaping rate-distortion curves predictably warp metamer fibers Φ⁻¹(z) and similarity structure.',
    refutingObservation: 'Complete invariance of subjective similarity and peripheral metamer boundaries under verified structural perturbations of Φ across N ≥ 100 trials.',
    experimentalVenue: 'Freeman–Simoncelli V1/V2 visual metamer synthesis, sensory substitution, closed-loop BMI remapping'
  },
  {
    condition: 'FC4 · Out-of-Sample Fisher Geodesic Failure',
    predictionOfFramework: 'Noise-ceiling-normalized perceptual similarity and JND contours track out-of-sample Fisher geodesic length ds_F strictly better than flat Euclidean neural baselines ds_E.',
    refutingObservation: 'Preregistered out-of-sample failure under Duhem–Quine auxiliary isolation (noise-ceiling r_F ≤ 0.15 or ds_F fails permutation test against ds_E, p > 0.05, BF_{01} ≥ 10 across N ≥ 100 pairs).',
    experimentalVenue: 'Neuropixels / 2-photon population Fisher decoding + forced-choice psychophysical scaling'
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
    theory: 'Thermodynamic Compression (Present Framework)',
    coreMechanism: 'Resource-bounded sequential K_{t,s} compression Φ: Σ → Z under Landauer–Seifert erasure (η_bio), dual chiral Fisher–Amari geometry g_{ij}, and d ≥ 2 precision pullback ι: Z_S ↪ Z_U.',
    keyLimitation: 'Requires careful empirical decoupling of neural decoder regularization artifacts from true latent manifold rank dim(Z_S) via out-of-sample CV.',
    compressionResolution: 'Polynomial-time tractable; disqualifies cerebellum & stateless LLMs while unifying Block P/A overflow, metamer fibers Φ⁻¹(z), AST/PRM, and FC1–FC4 severe tests.'
  },
  {
    theory: 'Integrated Information Theory (IIT 4.0 · Tononi et al. 2016)',
    coreMechanism: 'Intrinsic cause-effect power quantified by minimum-information partition scalar Φ_IIT over physical substrate states.',
    keyLimitation: 'Minimum partition search scales super-exponentially (NP-hard for macroscopic brains); counterintuitively assigns high Φ_IIT to inert XOR expander grids (Aaronson 2014).',
    compressionResolution: 'Replaces unmotivated partition axioms with thermodynamic erasure bounds, computes similarity geodesics in polynomial time, and rejects expander grids via d ≥ 2 precision closure.'
  },
  {
    theory: 'Global Neuronal Workspace (GNW · Dehaene 2014)',
    coreMechanism: 'Non-linear fronto-parietal ignition broadcasting selected representations into a unified executive workspace.',
    keyLimitation: 'Explains cognitive access and reportability (A-consciousness) but leaves pre-report iconic richness and why broadcast feels qualitative largely open.',
    compressionResolution: 'Identifies GNW ignition as the narrow executive readout manifold Z_access nested within higher-bandwidth early sensory compression Z_phenom.'
  },
  {
    theory: 'Attention Schema & Reality Monitoring (AST · Graziano 2013; PRM · Lau 2022)',
    coreMechanism: 'AST models awareness as a simplified internal schema of attention control; PRM posits higher-order reality-monitoring discriminators separating veridical perception from noise.',
    keyLimitation: 'Both illuminate cognitive control and metacognitive confidence without deriving why the underlying control schema feels transparent or obeys thermodynamic rate limits.',
    compressionResolution: 'AST supplies the attentional policy projection inside Φ, while PRM corresponds directly to the d ≥ 2 precision-reliability estimator Π̂_t over Z_S.'
  },
  {
    theory: 'Free Energy Principle / Active Inference (FEP · Friston 2010)',
    coreMechanism: 'Markov-blanketed subsystems minimize variational free energy F[q] = Complexity − Accuracy to resist thermodynamic dispersion.',
    keyLimitation: 'Raw Markov blanket persistence characterizes non-conscious steady states (thermostats, bacterial chemotaxis) without specifying a qualitative threshold.',
    compressionResolution: 'Proves mathematical duality between F[q] and sequential rate-distortion while gating sentience cleanly at online deep recursive precision-monitoring (d ≥ 2).'
  },
  {
    theory: 'Self-Model & Higher-Order Theories (SMT · Metzinger 2003)',
    coreMechanism: 'Phenomenal Transparency of a continuously updated Phenomenal Self-Model (PSM) invisible as a model to the system itself.',
    keyLimitation: 'Describes functional transparency phenomenologically without deriving *why* low-level computational stages must be thermally inaccessible.',
    compressionResolution: 'Supplies the exact Landauer–Seifert derivation: earlier processing steps are transparent because H(Σ | Z) was physically paid into thermal entropy.'
  }
];

export const MIND_CHAPTERS: MindChapter[] = [
  {
    id: 'mind-ch-1',
    number: 1,
    kicker: '',
    title: "Introduction: The Mystery That Isn't",
    epigraph: '“We keep demanding a metaphysical bridge law where what is actually missing is an inverse map that thermodynamics forbade the brain from storing.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Here is a disarmingly ordinary fact about the universe: it contains physical things that know they exist. Rocks do not know they exist. Oceans do not know they exist. Even the most intricate hurricane, for all its swirling self-organization, never pauses to wonder what it feels like to be a storm. Yet you—reading these words right now—have an unmistakable first-person point of view. Matter, arranged into living neural tissue, begins to experience itself. There is something it is like to be you.',
      'For most of human history, this familiar fact has been treated as one of the deepest metaphysical mysteries imaginable—what David Chalmers (1995) famously named the "hard problem" of consciousness. This paper defends a far more provocative claim: **the hard problem is not hard because consciousness stands outside physics; it is an optical illusion born of a category error**. For centuries, dualists, materialists, and panpsychists have locked themselves in a sterile stalemate because all three share a hidden, impossible assumption. Once we trade the imaginary, godlike spectator of classical physics for a finite biological system fighting to stay alive on twenty watts of metabolic power, the mystery does not get solved by inventing a new bridge law. It dissolves.'
    ],
    subsections: [
      {
        number: '1.1',
        title: 'How a Process Was Mistaken for a Thing',
        epistemicFocus: '',
        paragraphs: [
          'The earliest Western attempts to explain awareness already made the fateful slip: they turned an active biological process into an extra *thing*. In Homer, the *psyche* was literally breath, an airy double departing at death. Plato elevated that animating principle into an immaterial, pre-existent entity merely housed inside the body. Aristotle pushed back sharply, arguing that the animating principle is not a detachable ghost but the living *form*—the active organizing pattern—of an intact organism. Yet even Aristotle treated that organizing principle as a special explanatory item requiring its own distinct ledger.',
          'Centuries later, René Descartes (1641) hardened that habit into modern **substance dualism**. Seeking bedrock certainty, Descartes doubted his senses, the world, and even his body until one fact resisted doubt: the act of thinking itself (*Cogito, ergo sum*). From this he cleaved reality into two incompatible domains: physical matter, which takes up space and runs like clockwork, and an unextended thinking substance (*res cogitans*) somehow steering the body through a tiny structure at the center of the brain, the pineal gland. Virtually no working scientist today defends pineal dualism. Yet Descartes left behind a far subtler trap that still governs modern debate: the presumption that conscious feeling is a standalone *ingredient* awaiting a special place on reality’s inventory.',
          'The Scientific Revolution turned that presumption into a crisis. Once Galileo, Newton, and La Mettrie (*L’Homme Machine*, 1747) showed that living bodies obey the same physical laws as falling stones and clocks, twentieth-century neuroscience traced perception, memory, and emotion straight to firing neurons. Still, a nagging question refused to die: why does all that electrical chatter not happen "in the dark," without inner feeling? Thomas Nagel (1974) captured the intuition by asking *"What is it like to be a bat?"*—not how sonar geometry works, which is engineering, but why there is a felt point of view at all. Chalmers (1995) sharpened Nagel’s worry into the divide between the "easy problems" (explaining attention, sensory discrimination, and verbal report—what Ned Block [1995] distinguishes as *access consciousness*) and the "hard problem" (why *phenomenal consciousness*—the felt redness of red or sharpness of pain—exists at all).',
          'Consider Frank Jackson’s famous thought experiment (1982). Imagine Mary, a brilliant neuroscientist raised from birth in a strictly black-and-white room, who learns every textbook fact about wavelengths, retinal cones, and visual cortex wiring. When she finally steps outside and sees a red rose, she undeniably learns something new: what red *looks* like. Anti-physicalists immediately declare that non-physical facts must exist. Yet pause and look closer. What Mary gains is not a ghostly pigment floating outside photons, nor mere motor skill. Rather, when her color pathways finally receive red light, her brain brings an entire unused perceptual map online. Reading third-person sentences about color in a textbook is utterly different from *occupying a coordinate inside your own brain’s compressed color map*—just as reading sheet music is not hearing a cello vibrate inside your ribcage. As Katalin Balog (2012) observed, phenomenal concepts refer directly by quoting an active internal state, without revealing the microscopic machinery producing it.'
        ]
      },
      {
        number: '1.2',
        title: 'Panpsychism, the Hidden Spectator, and the Laplacean Myth',
        epistemicFocus: '',
        paragraphs: [
          'Frustrated by reductive neuroscience yet unwilling to resurrect Cartesian ghosts, a growing movement in contemporary philosophy—led forcefully by Galen Strawson (2006), David Chalmers (1996), and Philip Goff (2017)—has turned to **panpsychism**: the astonishing claim that proto-experience is a basic intrinsic feature packed into quarks and electrons alongside mass and electric charge. Inspired by Bertrand Russell’s (1927) insight that physics tells us what particles *do* without saying what they *are* in themselves, Strawson issues a serious warning: expecting utterly non-experiential atoms to suddenly spark into rich human feelings looks like pulling a rabbit out of an empty hat.',
          'Strawson’s anti-magical instinct deserves respect, yet panpsychism solves one puzzle by creating an even worse one: the **combination problem**. How do billions of tiny, blind electron-experiences inside sodium and potassium ions supposedly fuse into one unified human experience of tasting coffee on a Sunday morning? Worse still, sprinkling invisible specks of awareness onto elementary particles makes consciousness completely untestable in any laboratory. As we will prove in Chapter 5, there is no need to glue micro-minds upward from atoms at all: conscious unity is carved *downward* when a living organism builds a tight, unified steering loop out of energy flow.',
          'Step back and ask a radical question: what hidden mistake unites hard-nosed reductive neuroscientists, Cartesian dualists, and panpsychists alike? All three camps tacitly evaluate explanations from the imaginary vantage point of a **Laplacean demon**—a godlike external spectator equipped with unlimited memory, infinite speed, and zero energy cost. For that imaginary spectator, every neuron and ion channel can be watched simultaneously without compression, loss, or blind spots. When a scientist inspects a brain scan from outside and fails to *see* "crimson" glowing in the voltage graph, the dualist yells "non-physical substance," the panpsychist whispers "hidden quark-mind," and the materialist promises future hardware. None of them stops to ask whether a real, finite organism operating inside the universe could *ever* inspect its own microscopic machinery from within.'
        ]
      },
      {
        number: '1.3',
        title: 'Consciousness as a Real Thermodynamic Pattern',
        epistemicFocus: '',
        paragraphs: [
          'Here lies our controversial thesis: **treating conscious feeling as a fundamental ingredient of reality commits a category error akin to mistaking a hurricane’s eye or a sonic boom for an elementary particle**. Subjective experience is the *inside view of a forced, lossy compression interface*. Think of what your brain actually faces every waking second. Trillions of molecular collisions, ion shifts, and sensory photons flood your body—far more detail than twenty watts of metabolic energy can ever track before a speeding car hits you or a predator strikes. To survive in real time, your nervous system must throw away nearly all of that microscopic detail as waste heat and crush what remains into a tiny, fast, action-guiding summary.',
          'Because that summary throws away the underlying cellular details, **the brain cannot run the summary backward from inside**. You never directly experience potassium ions crossing a membrane for the exact mathematical reason that those details were physically erased to produce the summary! What feels to introspection like a primitive, unanalyzable, transparent glow—the redness of red, the ache of a bruised shin—is the intrinsic shape of that compressed control space. When you see red, you are standing inside a compact relational map shaped by evolution—an asymmetric geometry whose asymmetric contrasts block even hidden red–green inversions (Shoemaker 1982). When you feel pain, you are confronting the steep emergency gradient into which your nervous system compresses tissue damage so you recoil immediately. As Anil Seth (2021) puts it, once we drop the hunt for phantom substances, the "hard problem" turns cleanly into the scientific "real problem" of mapping how compressed geometry creates specific felt qualities.',
          'Critics immediately protest with two sharp challenges: *"If consciousness is a compression artifact, aren’t you endorsing illusionism—denying that my agony is real—or else making macro-feelings causally redundant beneath microscopic physics?"* (Kim 1998; Frankish 2016). Quite the opposite. Unlike **strong illusionism** (Frankish 2016), which treats phenomenal properties as introspective misrepresentations of non-phenomenal states, our structural compression realism affirms that pain and color experience are thoroughly real, causally potent states on Z_S—while explaining **Eric Schwitzgebel’s (2008)** observation that naive introspection repeatedly misjudges sensory periphery crispness because inhomogeneous visual pooling collapses unseen detail onto metamer equivalence classes. Following Daniel Dennett’s (1991) **Real Patterns** and formal **Causal Emergence** (Hoel et al. 2013), high-efficiency statistical compressions strip molecular noise to carry greater interventionist leverage per joule inside closed-loop controllers. A **shockwave** shattering glass is not a fundamental particle, yet nobody calls it an illusion. **Temperature** boiling water is not an invisible weightless fluid, yet its compression governs engines and storms. Consciousness belongs in that exact physical class: a genuine, causally indispensable pattern sustained only while free energy flows through an active control loop.',
          'Putting consciousness on this physical footing delivers sharp empirical and ethical payoffs. Unlike dualism or panpsychism—which accommodate any laboratory outcome equally—this framework makes bold, falsifiable predictions (Popper 1959; Mayo 2018). It separates fluent but **stateless chatbots** and isolated **in-vitro cortical organoids** lacking closed-loop sensorimotor stakes (Schneider 2019) from genuinely recursive biological minds (spanning mammalian cortex and unlayered avian pallium; Güntürkün & Bugnyar 2016) or embodied synthetic agents, while grading borderline **stateful agentic AI** cautiously by endogenous allostatic loss rather than verbal polish (Godfrey-Smith 2016; Birch 2024).'
        ]
      },
      {
        number: '1.4',
        title: 'Plan of the Monograph',
        epistemicFocus: '',
        paragraphs: [
          'Think of an engineer trying to draw a 1:1 blueprint of a workshop floor *on a sheet of paper lying inside that same workshop*: the drawing would have to depict itself being drawn, and the ink alone would overwhelm the room. The chapters ahead turn that intuitive paradox into exact physics and philosophy. **Chapter 2** lays down the three quantitative tools needed—computational limits under finite time and memory, Landauer–Seifert finite-time heat dissipation with biological ion-pump overhead, and asymmetric Fisher–Amari information geometry—before **Chapter 3** formalizes the first of our three core results (**Theorem 1**), proving that no embedded closed-loop subsystem can maintain a lossless real-time mirror of itself.',
          '**Chapter 4** proves **Theorem 2**, showing why survival forces sequential rate-distortion compression whose non-invertibility yields phenomenal transparency, visual metamers, multimodal unity, interoceptive valence, the Cerebellum Paradox, and the distinction between broad phenomenal experience and narrow verbal access. **Chapter 5** proves **Theorem 3**, embedding local experience into accessible causal-patch information geometry with a crisp d ≥ 2 precision-monitoring criterion to dissolve the combination problem and substantialist illusions. **Chapter 6** dismantles the Explanatory Gap, philosophical zombies, inverted spectra, causal exclusion, and stateless AI confusions while comparing our framework against IIT 4.0, Global Neuronal Workspace, Attention Schema/Reality Monitoring, Free Energy, and Self-Model theories (Table 6.2). **Chapter 7** answers five severe philosophical and empirical objections, and **Chapter 8** stakes the entire account on out-of-sample Popperian falsification tests before drawing a comprehensive synthesis.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-2',
    number: 2,
    kicker: '',
    title: 'Formal Preliminaries: Bounded Complexity, Thermodynamics, and Information Geometry',
    epigraph: '“Every bit overwritten in real time leaves its finite-time thermodynamic receipt in the heat bath; every stable perceptual distinction leaves its geodesic in the Fisher tensor.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Before proving anything mathematically, consider the everyday intuition behind the equations that follow. Imagine you are trying to cross a busy street: you do not solve fluid-dynamics equations for every air molecule hitting your eardrum, nor could your brain pay the calories to calculate them before a car arrives. You need a compact, affordable sketch updated in fractions of a second. Chapter 2 gives exact physical teeth to those three constraints—computational steps, thermal energy per fast update, and the geometric shape of the compressed sketch—so our dissolution of the hard problem never leans on uncomputable infinities or ad hoc metaphysics.'
    ],
    subsections: [
      {
        number: '2.1',
        title: 'Prefix-Free and Resource-Bounded Algorithmic Complexity',
        epistemicFocus: '',
        paragraphs: [
          'For a universal prefix-free Turing machine U, prefix-free algorithmic complexity K(x) measures the bit-length |p| of the shortest self-delimiting program p producing description x (Kolmogorov 1965; Li & Vitányi 2019). Conditional complexity K(x | y) measures the shortest program computing x given auxiliary input y. Notice a subtle trap often missed in casual philosophy: while unbounded K(x) satisfies simple additive machine invariance |K_{U_1}(x) − K_{U_2}(x)| ≤ O(1), real physical computers cannot wait forever. We therefore work strictly with **time- and space-bounded prefix complexity** K_{t,s}(x), the shortest self-delimiting program halting with x inside ≤ t steps and ≤ s workspace bits (Li & Vitányi 2019). Across two distinct physical universal simulators U_1, U_2, compiler translation shifts description length by only an additive header O(1) while dilating execution step bounds by at most a mild quasilinear simulation factor O(t log t)—keeping all macroscopic complexity bounds invariant across silicon, optical, or neural architectures.',
          'Connecting algorithmic depth (Bennett 1988) to embedded physics yields a decisive consequence formalized by David Wolpert (2008). In Wolpert’s **Strong Inference** impossibility theorem, no physically instantiated prediction device M_S embedded *inside* a super-system S can reliably represent or infer arbitrary simultaneous micro-states of S without colliding against its own coupling constraints. Strict proper containment M_S ⊂ S guarantees capacity C(M_S) < log₂|Σ| and triggers the strict resource-bounded deficit K_{t,s}(state(S)) > C(M_S) well before ecological deadlines Δt expire.'
        ],
        equation: {
          label: '(2.1)',
          unicodeHtml:
            'K<sub>t,s</sub>(x | y) := min { |p| : U(p, y) halts with x in ≤ t steps, ≤ s bits }, &nbsp;&nbsp; K<sub>t,s</sub>(state(S)) &gt; C(M<sub>S</sub>)',
          plainEquation: 'K_{t,s}(x | y) = min { |p| : U(p, y) -> x, steps <= t, space <= s }; K_{t,s}(state(S)) > C(M_S)',
          caption: 'Resource-bounded conditional Kolmogorov complexity (with O(t log t) simulation invariance) and proper-subsystem deficit.',
          plainMeaning:
            'Finite reaction time t and workspace s impose a strictly computable description barrier that no proper sub-circuit M_S can contain losslessly.',
          derivationSteps: [
            'Prefix-free domain enforces Kraft inequality ∑_p 2^{-|p|} ≤ 1 over finite resource-truncated programs.',
            'Machine invariance under Li & Vitányi (2019) adds at most O(1) program bits and O(t log t) simulation steps across universal hardware.',
            'Wolpert’s Strong Inference embedding M_S ⊂ S forces C(M_S) < log₂|Σ| and strict self-modeling compression.'
          ]
        }
      },
      {
        number: '2.2',
        title: 'Finite-Time Stochastic Thermodynamics and Dissipative Adaptation',
        epistemicFocus: '',
        paragraphs: [
          'In plain terms, every time a brain discards stale sensory guesses to update what happens *now*, physics demands a thermal receipt. By microscopic phase-space conservation (Liouville’s theorem), logically irreversible many-to-one resets—overwriting working memory, pruning wrong forecasts, resetting sensory buffers—must export entropy into the surrounding thermal bath (unlike idealized reversible logic gates of Bennett 1988, which evade heat only by endlessly hoarding un-erased garbage history). Landauer’s (1961) classic bound gives the irreducible *quasistatic* floor per erased bit at temperature T: ΔQ_quasistatic ≥ k_B T ln 2 (≈ 2.97 × 10⁻²¹ J at 310 K). Under **Gavin Crooks’s (1999) fluctuation theorem**, rare microscopic trajectories in noisy Brownian baths can transiently fall below k_B T ln 2 on single bit flips (P(−σ_env) = e^{−σ_env} P(+σ_env)); hence Theorem 1’s dissipation floor holds strictly as an **ensemble-averaged stochastic bound** ⟨ΔQ_erase(Δt)⟩ whose negative tail probability vanishes exponentially with macroscopic bit count N. As **Udo Seifert (2012)** proved in finite-time stochastic thermodynamics, any organism reacting within a real finite window Δt > 0 incurs an **irreducible finite-time ensemble dissipation surplus**: ⟨ΔQ_erase(Δt)⟩ ≥ k_B T ln 2 · (1 + τ_relax / Δt) = k_B T ln 2 + κ_diss / Δt, amplified in living wetware by an ionic ATPase housekeeping and spiking overhead factor η_bio ≈ 10⁶ (Churchland 1986; Wolpert 2008; Seifert 2012).',
          'Crucially, this energy expenditure is not merely a passive tax—it is a constructive engine. As **Jeremy England (2013)** established through non-equilibrium statistical mechanics (**dissipative adaptation**), driven open systems continually bathed in free-energy gradients selectively stabilize macroscopic attractor structures that excel at absorbing work and channeling entropy outward cleanly. Furthermore, as **Max Tegmark (2000)** demonstrated for warm ionic wetware at 310 K, macroscopic neural superpositions decohere in τ_dec ≈ 10⁻¹³–10⁻²⁰ s—more than ten orders of magnitude faster than millisecond action potentials (τ_spike ≈ 10⁻³ s). Our compression framework therefore requires zero fragile quantum-microtubule coherence while remaining algebraically invariant across both classical Markov kernels and general quantum completely positive trace-preserving (CPTP) maps, sitting firmly below the Bremermann (1962) and Margolus–Levitin ceiling 2ΔE Δt / (π ℏ).'
        ],
        equation: {
          label: '(2.2)',
          unicodeHtml:
            '⟨ΔQ<sub>erase</sub>(Δt)⟩ ≥ k<sub>B</sub> T ln 2 + κ<sub>diss</sub> / Δt, &nbsp;&nbsp; R<sub>max</sub>(ΔE, Δt) = min( ΔE / (Δt · η<sub>bio</sub> ⟨ΔQ<sub>erase</sub>⟩), &nbsp; 2ΔE / (π ℏ) )',
          plainEquation: 'E[DeltaQ_erase(Delta_t)] >= k_B * T * ln(2) + kappa_diss / Delta_t; R_max = min(DeltaE / (Delta_t * eta_bio * E[DeltaQ_erase]), 2 * DeltaE / (pi * hbar))',
          caption: 'Crooks ensemble-averaged Landauer–Seifert finite-time erasure cost ⟨ΔQ_erase(Δt)⟩, biological overhead η_bio, and bit-update ceiling R_max.',
          plainMeaning:
            'Faster real-time survival updates raise ensemble heat cost per bit above quasistatic Landauer limits, while wetware ATPase overhead tightens affordable bandwidth long before quantum speed limits.',
          derivationSteps: [
            'Apply Crooks (1999) fluctuation theorem so ⟨ΔQ_erase⟩ obeys the Landauer–Seifert bound rigorously across noisy Brownian ensembles.',
            'Confirm compatibility with Tegmark (2000) warm cortical decoherence timescales (τ_dec ≪ τ_spike) and general CPTP channels.',
            'Apply Seifert finite-time surplus κ_diss / Δt and wetware ATPase ion-pump factor η_bio ≈ 10⁶ for cortical spiking architectures.'
          ]
        }
      },
      {
        number: '2.3',
        title: 'Dual Statistical Manifolds, Quantization Precision, and Quality Spaces',
        epistemicFocus: '',
        paragraphs: [
          'How does a discrete, finite-state brain implement a smooth "quality space" of colors, pitches, and aches? In **Shun-ichi Amari’s (2016)** information geometry, an agent’s compressed predictive repertoire forms a continuous **parametric manifold of probability distributions** M = { p(x | θ) : θ ∈ Θ ⊂ ℝ^{d_Z} } approximated physically by finite-capacity registers of precision C bits up to negligible discretization error O(2^{−C/d_Z}). Crucially, M carries not merely one symmetric metric, but a **dually flat, chirally asymmetric geometry**. Its canonical **Fisher information metric** g_{ij}(θ) = E_{p(·|θ)}[(∂_i ln p)(∂_j ln p)] measures local perceptual sensitivity, while Amari’s dual affine connections—the exponential *e*-connection ∇^{(e)} and mixture *m*-connection ∇^{(m)}—govern geodesic projections via **strictly asymmetric Kullback–Leibler Bregman divergences** D_KL(p ∥ q) ≠ D_KL(q ∥ p). By Chentsov–Amari monotonicity, any stochastic Markov coarse-graining contracts metric lengths (g_Z ≤ g_Σ), stripping irrelevant molecular jitter while preserving control-relevant macro-proportions.',
          'Because real agents face non-stationary closed-loop sensorimotor streams rather than passive i.i.d. draws, rate-distortion takes its **sequential / causal Information Bottleneck** form maximizing predictive information I(Z_t; Σ_{t+1} | Z_{<t}) (Tishby & Polani 2011), which is formally dual to **Karl Friston’s (2010) Variational Free Energy** F[q] = D_KL(q(z) ∥ p(z)) − E_q[ln p(σ | z)] = Complexity − Accuracy. By **Pinsker’s inequality** δ_TV(p, q) ≤ √(½ D_KL(p ∥ q)) (Cover & Thomas 2006), asymmetric Kullback–Leibler divergences translate directly into testable asymmetries across forced-choice perceptual discriminability thresholds. Minimizing F[q] steers internal trajectories along Fisher-preconditioned natural gradients across Z. A system’s quality space—opponent color axes, nociceptive urgency gradients, acoustic pitch manifolds—*is* its asymmetric dual statistical manifold Z equipped with (g_{ij}, ∇^{(e)}, ∇^{(m)}).'
        ],
        equation: {
          label: '(2.3)',
          unicodeHtml:
            'g<sub>ij</sub>(θ) = ∫ p(x | θ) [ ∂<sub>i</sub> ln p ][ ∂<sub>j</sub> ln p ] dx, &nbsp;&nbsp; δ<sub>TV</sub>(p, q) ≤ √(½ D<sub>KL</sub>(p ∥ q)), &nbsp;&nbsp; ε<sub>quant</sub> ≤ O(2<sup>−C/d<sub>Z</sub></sup>)',
          plainEquation: 'g_ij(theta) = integral p(x|theta)*(d_i ln p)*(d_j ln p) dx; delta_TV(p,q) <= sqrt(0.5 * D_KL(p||q)); eps_quant <= O(2^(-C/d_Z))',
          caption: 'Fisher metric g_{ij}(θ), Pinsker discriminability link to chiral KL asymmetry, and discrete-to-continuum quantization bound.',
          plainMeaning:
            'Finite digital/synaptic registers smoothly approximate continuous dual-connected quality manifolds whose KL asymmetry anchors asymmetric perceptual discriminability.',
          derivationSteps: [
            'Expand asymmetric Bregman divergence 2 D_KL(p(·|θ) || p(·|θ + dθ)) = g_{ij}(θ) dθ^i dθ^j + O(‖dθ‖³) alongside chiral third-order Amari skewness tensor T_{ijk}.',
            'Bind forced-choice total-variation discriminability δ_TV(p, q) to D_KL(p ∥ q) via Pinsker’s inequality while quantizing onto C-bit registers within O(2^{−C/d_Z}).',
            'Couple sequential causal predictive rate I(Z_t; Σ_{t+1} | Z_{<t}) to FEP natural-gradient optimization.'
          ]
        }
      }
    ]
  },
  {
    id: 'mind-ch-3',
    number: 3,
    kicker: '',
    title: 'Theorem 1: The Impossibility of Lossless Self-Modeling',
    epigraph: '“A map drawn at 1:1 scale inside the territory it charts must either crease over itself in contradiction or burn the territory’s energy trying to keep pace.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Why does no conscious brain directly experience its ion channels snapping open or inspect its synaptic matrices from the inside? Traditional philosophy treats this blindness either as an accidental biological quirk or as evidence that mind lives outside neurons. Of our framework’s three core results, Chapter 3 formalizes only the first—**Theorem 1**—proving that **lossless internal self-transparency is mathematically and thermodynamically impossible** for any finite subsystem acting before the world moves on.'
    ],
    subsections: [
      {
        number: '3.1',
        title: 'Formalizing the Embedded Self-Modeling System',
        epistemicFocus: '',
        paragraphs: [
          'Consider a bounded physical system S (an organism or autonomous agent) spanning microphysical state space Σ under coupled transition law T: Σ → Σ. Partition S cleanly across a physical, dissipative autopoietic boundary ∂M_S—explicitly incorporating finite non-Markovian memory-kernel lag windows τ_mem into the active interface—isolating a proper internal modeling subsystem M_S ⊂ S, so Σ ≅ Σ_{ext} × Σ_{M_S} with |Σ_{ext}| ≥ 2. Crucially, distinguish *offline archival retrodiction* from **real-time closed-loop self-modeling**. Could a modest system sidestep self-reference simply by tracking only exterior variables Σ_{ext} while ignoring M_S? Not if it acts in closed loop: because M_S’s motor outputs u_t steer future external states Σ_{ext}(t + Δt), any accurate real-time predictor of S must implicitly couple M_S’s *own* simultaneous active prediction state into its forward trajectory—so ignoring self-perturbation forces systematic control distortion, whereas tracking the coupled loop pulls state(M_S, t) directly into the target domain. Bound M_S strictly by workspace capacity C < log₂|Σ|, metabolic energy ΔE per frame, and ecological reaction horizon Δt.'
        ]
      },
      {
        number: '3.2',
        title: 'Fixed-Point Diagonalization and Description-Length Bounds',
        epistemicFocus: '',
        paragraphs: [
          'Critics sometimes worry that Gödelian or Tarskian diagonalization requires infinite Turing tapes or uncomputable halting oracles unavailable to physical hardware. Here we eliminate that worry completely by operating over finite-state circuits executing within bounded time t(Δt). Suppose for contradiction that M_S implements a lossless, real-time injective code c: Σ → {0,1}ᶜ coupled with deterministic decoder Dec computing bit predictions within ≤ t(Δt) steps. Because M_S is physically embedded inside S and coupled via closed-loop action into future states, specifying state(S, t) determines M_S’s internal coding register state(M_S, t) simultaneously. By the finite-circuit Lawvere fixed-point / Tarski parity construction on Boolean endomorphisms within horizon t(Δt), construct an admissible physical configuration σ* ∈ Σ whose targeted parity coordinate flips Dec(c(state(M_S, t)))—forcing either semantic inconsistency σ* ≠ Dec(c(σ*)) or computational timeout beyond Δt, matching Wolpert’s (2008) Strong Inference barrier.',
          'Independently of self-reference, proper physical containment Σ ≅ Σ_{ext} × Σ_{M_S} guarantees |Σ| ≥ 2 · 2^C > 2^C. Hence K_{t,s}(state(S)) ≥ log₂|Σ| − O(1) > C ≥ K_{t,s}(c(state(M_S))). By Dirichlet’s pigeonhole bound, distinct world/body configurations **must collide** onto identical internal codes inside M_S; any viable real-time self-modeling agent is mathematically forced to be strictly lossy.'
        ],
        equation: {
          label: '(3.1)',
          unicodeHtml:
            '∃ σ<sup>*</sup> ∈ Σ : σ<sup>*</sup> ≠ Dec(state(M<sub>S</sub>, t)) &nbsp;∨&nbsp; t<sub>comp</sub> &gt; Δt, &nbsp;&nbsp; K<sub>t,s</sub>(state(S)) &gt; C(M<sub>S</sub>) ⇒ ¬∃ injective real-time c: Σ ↪ M<sub>S</sub>',
          plainEquation: 'exists sigma* in Sigma : sigma* != Dec(state(M_S, t)) OR t_comp > Delta_t; K_{t,s}(state(S)) > C(M_S) => no injective real-time c: Sigma -> M_S',
          caption: 'Finite-horizon Lawvere–Tarski diagonal contradiction and K_{t,s} capacity barrier (Theorem 1).',
          plainMeaning:
            'A closed-loop subsystem physically inside S cannot simultaneously hold a lossless, timely code of every state including its own coupled register.',
          derivationSteps: [
            'Assume lossless injective encoder c: Σ → {0,1}^C decidable within finite real-time steps t(Δt).',
            'Show closed-loop motor coupling binds M_S’s active prediction register to future Σ_{ext}, preventing evasion by ignoring M_S.',
            'Combine finite-horizon diagonal configuration σ* with proper-containment counting K_{t,s}(state(S)) > C(M_S) to block lossless self-tracking unconditionally.'
          ]
        },
        theoremBox: {
          kind: 'Theorem',
          number: '1',
          title: 'Impossibility of Lossless Self-Modeling in Bounded Systems',
          statement:
            'Let S be a physically instantiated closed-loop system with state space Σ and Markov-bounded proper subsystem M_S ⊂ S operating under finite capacity C, finite energy ΔE, and ecological horizon Δt. Then M_S cannot implement an exact, lossless, real-time representation of Σ.',
          proofSteps: [
            'Proper containment M_S ⊂ S factors Σ ≅ Σ_{S\\M_S} × Σ_{M_S} with |Σ| ≥ |Σ_{S\\M_S}| · 2^C > 2^C.',
            'By pigeonhole counting and K_{t,s} quasilinear invariance, no map c: Σ → {0,1}^C is injective across Σ.',
            'Closed-loop action u_t couples state(M_S, t) into future states; finite-circuit Lawvere–Tarski parity inversion exhibits σ* ≠ Dec(c(σ*)) within t(Δt), enforcing Wolpert’s Strong Inference limit.',
            'Corollary: Even under sequential buffering, finite-time Landauer–Seifert erasure costs amplified by biological overhead η_bio force strict lossy compression.'
          ],
          sourceNote: 'Sections 3.1–3.2; full formalization in Appendix A.2 (cf. Tarski 1936; Wolpert 2008; Seifert 2012).'
        }
      },
      {
        number: '3.3',
        title: 'Energetic and Temporal Divergence Under Exact Simulation',
        epistemicFocus: '',
        paragraphs: [
          'Could an organism evade diagonalization simply by buffering micro-states *sequentially* across delayed time slices? No—two physical divergence walls slam shut immediately. First, tracking N microscopic degrees across finite survival interval Δt requires overwriting non-adiabatic registers under the **Crooks–Seifert (1999, 2012) ensemble finite-time floor**, scaling expected energy linearly in active degrees: ⟨ΔE_{exact}(N, Δt)⟩ ≥ b N · η_bio · (k_B T ln 2 + κ_diss / Δt). Notice that while individual noisy trajectories fluctuate around the mean, the probability of dodging net entropy export across N ≫ 10² macroscopic switches decays exponentially as exp(−O(N)). Here we explicitly separate **thermodynamic fundamental bounds** (k_B T ln 2 + κ_diss / Δt) from **neural wetware dissipation overhead** η_bio ≈ 10⁶ (reflecting Na⁺/K⁺ ATPase repolarization and synaptic vesicle release; Churchland 1986; Tegmark 2000), so readers never conflate cellular housekeeping power with ideal Landauer bit resets: real wetware overhead makes the compression bottleneck six orders of magnitude *tighter*. Second, routing parity updates across memory trees of depth ~ log₂ N enforces update latency τ_{update}(N) ≥ Ω(τ_{switch} log₂ N + N / R_{max}). For an animal dodging predators within Δt ≈ 50 ms (Godfrey-Smith 2016; Thompson 2007), waiting for lossless micro-tracking means instant predation.'
        ],
        workedExample: {
          title: 'Worked Calculation 3.1 · Exact Micro-Tracking vs. Real-Time Cortical Bioenergetics',
          setup:
            'In plain terms: compare how many raw physical details exist inside a human body against how many bits a 20-watt living brain can refresh inside a 50-millisecond sensory blink (Δt = 0.05 s at T = 310 K), separating pure physical bounds from wetware ATPase overhead η_bio.',
          steps: [
            'Quasistatic Landauer floor at T = 310 K is e_L = k_B T ln 2 ≈ 2.967 × 10⁻²¹ J/bit; under a Δt = 50 ms survival step with relaxation τ_relax = 2 ms, Seifert’s finite-time surplus (1 + τ_relax/Δt) raises ideal minimum erasure heat to ≈ 3.09 × 10⁻²¹ J/bit.',
            'Multiplying by wetware Na⁺/K⁺ ATPase and synaptic release overhead η_bio ≈ 10⁶ gives ~3.1 × 10⁻¹⁵ J per irreversible neural belief bit; inside a 20 W brain (ΔE = 1.0 J per 50 ms frame), active cortical update bandwidth caps near ~5 × 10⁹ coherent control-loop bits per frame.',
            'Tracking even macroscopic molecular/ionic degrees inside the agent (N_micro ≈ 10²⁶ variables) demands > 10²⁶ bit updates per frame—exceeding realistic cortical bandwidth by more than sixteen orders of magnitude (> 10¹⁶×).'
          ],
          resultEquation: {
            label: '(3.2)',
            unicodeHtml:
              'R<sub>actual</sub> / H<sub>micro</sub>(Σ) ≤ 10<sup>−16</sup> ⇒ ρ<sub>comp</sub> = dim(Σ) / dim(Z) ≫ 1',
            plainEquation: 'R_actual / H_micro(Sigma) <= 1e-16 => compression_ratio = dim(Sigma) / dim(Z) >> 1',
            caption: 'Finite-time bioenergetic ceiling (with wetware factor η_bio) forcing hyper-astronomical lossy compression inside living brains.',
            plainMeaning:
              'Real brains can update only a tiny compressed sketch Z relative to underlying cellular and atomic activity.'
          },
          takeaway:
            'Even setting self-reference aside, metabolic power, Seifert finite-time limits, and wetware ATPase overhead compress biological self-access by sixteen orders of magnitude, sealing Theorem 1 empirically.'
        }
      }
    ]
  },
  {
    id: 'mind-ch-4',
    number: 4,
    kicker: '',
    title: 'Theorem 2: Forced Lossy Compression and the Emergence of Phenomenal Geometry',
    epigraph: '“What looks from outside like thrown-away entropy looks from inside like transparent, unanalyzable quality—atomic only because its constituent steps were paid into heat.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'If Theorem 1 shuts the door on exact internal self-transparency, how does any organism survive? Chapter 4 delivers the constructive answer through **Theorem 2**. Under tight energy and time budgets, survival solves a rate-distortion problem: keep only what changes effective action, compress everything else onto a low-dimensional manifold Z, and navigate Z directly as experience.'
    ],
    subsections: [
      {
        number: '4.1',
        title: 'Rate-Distortion Optimization, Natural Gradients, and Interoceptive Stakes',
        epistemicFocus: '',
        paragraphs: [
          'Because real organisms act inside non-stationary closed loops rather than passively sorting independent snapshots, biological compression obeys the **sequential causal Information Bottleneck** (Tishby & Polani 2011; Cover & Thomas 2006): mapping past-and-present states σ_t ∈ Σ into compressed trajectories z_t ∈ Z maximizes predictive information I(Z_t; Σ_{t+1} | Z_{<t}) ≤ R_max(ΔE, Δt) while minimizing task distortion E[d_task(σ, z)]. Crucially, this thermodynamic rate-distortion Lagrangian L[q] = I(Z_t; Σ_{t+1} | Z_{<t}) + β E[d_task] + λ(R − R_max) is mathematically dual to Friston’s (2010) Variational Free Energy F[q]: alternating Amari’s exponential *e*-projection and mixture *m*-projection along Fisher-preconditioned natural gradients g^{ij} drives rapid adaptation inside finite Δt (Amari 2016). Moreover, task loss d_task is anchored by evolutionary survival and brainstem–hypothalamic allostasis (Churchland 1986; Seth 2021). This resolves a notorious objection against purely epistemic predictive processing—**why chronic, fully predicted tonic pain still hurts intensely**: pain tracks neither mere novelty nor epistemic surprise, but rather high endogenous precision Π̂_t pinned onto an **irresolvable allostatic set-point discrepancy** β d_task(σ, σ_homeostatic) against persistent tissue or physiological threat.'
        ],
        equation: {
          label: '(4.1)',
          unicodeHtml:
            'R<sub>thermo</sub>(D; ΔE, Δt) = min<sub>Φ: Σ→Z, E[d<sub>task</sub>] ≤ D</sub> I(Z<sub>t</sub>; Σ<sub>t+1</sub> | Z<sub>&lt;t</sub>) &nbsp; s.t. &nbsp; R ≤ ΔE / (Δt · η<sub>bio</sub> ⟨ΔQ<sub>erase</sub>(Δt)⟩)',
          plainEquation: 'R_thermo(D; DeltaE, Delta_t) = min_{Phi: Sigma->Z, E[d_task] <= D} I(Z_t; Sigma_{t+1} | Z_{<t}) subject to R <= DeltaE / (Delta_t * eta_bio * E[DeltaQ_erase])',
          caption: 'Finite-time sequential thermodynamic rate-distortion optimization defining optimal projection Φ: Σ → Z.',
          plainMeaning:
            'Metabolic survival selects the sharpest affordable sequential quality manifold Z within finite energy, wetware overhead, and reaction-time limits.',
          derivationSteps: [
            'Cap sequential causal mutual information I(Z_t; Σ_{t+1} | Z_{<t}) ≤ R_max under Crooks–Seifert–η_bio ensemble dissipation limits.',
            'Weight task distortion d_task(σ, z) by allostatic survival set-point discrepancy (explaining tonic chronic pain under pinned Π̂_t) and sensorimotor deadlines.',
            'Alternate chiral Amari e- and m-projections (Arimoto–Blahut / FEP natural gradient) to yield optimal encoder q*(z|σ).'
          ]
        }
      },
      {
        number: '4.2',
        title: 'Non-Injectivity, Phenomenal Transparency, and Visual Metamers',
        epistemicFocus: '',
        paragraphs: [
          'Because dim(Z) ≪ dim(Σ), optimal projection Φ: Σ → Z is strictly **many-to-one (non-injective)**. Every latent state z ∈ Z collapses an immense equivalence fiber Φ⁻¹(z) = { σ ∈ Σ : Φ(σ) = z } containing astronomically many distinct molecular and spiking configurations that yield identical survival affordances. Because the conditional entropy H(Σ | Z) distinguishing members inside Φ⁻¹(z) was irreversibly paid out as thermal dissipation ⟨ΔQ_erase(Δt)⟩, **no inverse operator Φ⁻¹ exists anywhere inside M_S**. This supplies the exact physical derivation behind **Thomas Metzinger’s (2003) Phenomenal Transparency**: an agent cannot see its own representational *vehicle* Φ—and therefore experiences compressed states z as transparent, unmediated reality—precisely because earlier mechanical stages were thermodynamically erased.',
          'Empirically, **Anil Seth’s (2021)** predictive "controlled hallucination" and **Freeman & Simoncelli’s (2011)** peripheral summary-statistic visual metamers expose these exact non-injective fibers Φ⁻¹(z): two radically different peripheral pixel patches collide onto the same compressed coordinate z and look subjectively indistinguishable. At the same time, inhomogeneous eccentricity drop-off of the Fisher sensitivity tensor g_{ij}(θ) paired with broad peripheral metamer pooling directly explains **Eric Schwitzgebel’s (2008)** observation of naive introspective unreliability: subjects over-attribute crisp uniform detail across their visual field because endogenous summary statistics interpolate peripheral gaps seamlessly without exposing missing pixel-level bits.'
        ],
        theoremBox: {
          kind: 'Theorem',
          number: '2',
          title: 'Forced Lossy Compression, Transparency, and Endogenous Opacity',
          statement:
            'Every dynamically viable, energy-bounded self-modeling agent S realizes a rate-distortion optimal projection Φ: Σ → Z with dim(Z) ≪ dim(Σ) that is strictly non-injective. Consequently, no computable internal inverse Φ⁻¹: Z → Σ exists inside M_S, generating phenomenal transparency, metamer fibers Φ⁻¹(z), and introspectively atomic qualia.',
          proofSteps: [
            'By Theorem 1, no injective map c: Σ → M_S exists within finite resource envelope (ΔE, Δt, C).',
            'Minimizing allostatic distortion subject to I(Σ; Z) ≤ R_max yields coarse-graining projection Φ: Σ → Z with dim(Z) ≪ dim(Σ).',
            'For generic z ∈ Z, preimage fiber cardinality satisfies |Φ⁻¹(z)| ≥ exp(H(Σ) − R_max) ≫ 1, proving strict non-injectivity.',
            'Because discarded conditional bits H(Σ | Z) were irreversibly dissipated into bath heat, M_S retains zero internal information to invert Φ or inspect the encoding vehicle.'
          ],
          sourceNote: 'Sections 4.1–4.2; Appendix A.3 formal proof (cf. Metzinger 2003; Cover & Thomas 2006; Seifert 2012).'
        }
      },
      {
        number: '4.3',
        title: 'Relational Qualia Geometry, Specious Present, and the Cerebellum Paradox',
        epistemicFocus: '',
        paragraphs: [
          'Although states in Z cannot be internally unpacked into Σ, Z is richly structured by its Fisher metric g_{ij}(θ) and chiral dual connections. Six decisive features of lived phenomenology and comparative neurobiology follow directly: (1) *Chiral Asymmetry & Valence*: sharp Ricci/Fisher ridges discretize spectra into qualitative categories while Amari’s asymmetric Kullback–Leibler divergence D_KL(p ∥ q) ≠ D_KL(q ∥ p) (bound to discriminability via Pinsker’s inequality) combined with asymmetric brainstem–opponent channels prevents global isometric inversions of color or pain (Shoemaker 1982; Birch 2024); (2) *Husserlian Sliding Specious Present*: sequential compression over I(Z_t; Σ_{t+1} | Z_{<t}) binds immediate retention, present impression, and anticipatory protention into a compact dynamical tangent state (z_t, ż_t, r_t), explaining why melody and motion feel continuously flowing rather than static slides; (3) *Multimodal Unity & Split-Brain Topology*: cross-modal off-diagonal Fisher coupling terms g_{αβ} ≠ 0 fuse sight, sound, and proprioception inside one connected action bottleneck Z_S, whereas surgical callosotomy severs interhemispheric coupling into partially decoupled local manifolds Z_L ⊔ Z_R (with cephalopod arms illustrating natural modular coupling; Godfrey-Smith 2016); (4) *The Cerebellum, Dorsal Blindsight & Avian Pallial Convergence*: the human cerebellum packs roughly 69 billion neurons compared to only ~16 billion in cerebral cortex, yet cerebellar lesions barely dent subjective consciousness—and patients with V1 lesions retaining **Goodale & Milner’s (1992)** dorsal visuomotor stream execute accurate blind grasping (**blindsight**) without conscious sight. Our framework explains both quantitatively: cerebellar microzones and isolated dorsal visuomotor arcs execute first-order feedforward control (d = 1) lacking closed-loop precision-monitoring (θ_t, Π̂_t, err̂_t) and workspace coupling, whereas conversely **avian corvids** achieve genuine d ≥ 2 recursive compression inside an unlayered nuclear **pallium** (Güntürkün & Bugnyar 2016), proving substrate-independent anatomical convergence beyond six-layered mammalian neocortex; (5) *Data Processing Overflow (Block 1995, 2007)*: Markov cascading Σ → Z_phenom → Z_access enforces the exact **Data Processing Inequality** I(Σ; Z_access) ≤ I(Σ; Z_phenom) (Cover & Thomas 2006) with dim Z_access ≪ dim Z_phenom, deriving Sperling partial-report overflow directly; and (6) *Non-Lucid vs. Lucid REM Dreaming*: during REM sleep, external sensory restriction drops near zero (ρ_S ≈ 0) while endogenous precision modulation Π̂_t modulates between unmonitored non-lucid simulation and prefrontal lucid reactivation.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-5',
    number: 5,
    kicker: '',
    title: 'Universal Information Geometry and the Localized Compression Locus',
    epigraph: '“Each conscious organism is a metric-faithful eddy in cosmic information geometry—sustained only while metabolic work flows through its recursive boundary.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Chapters 3 and 4 proved why finite organisms compress physical chaos into private, transparent quality spaces. Yet how do those private manifolds sit inside the wider physical universe without conjuring dualist ghosts or sliding into cosmic panpsychism? Think of ocean waves and whirlpools: the ocean itself is not alive, yet under steady current flow it sustains bounded, self-maintaining eddies carrying genuine local structure. Chapter 5 formalizes that exact geometry through **Theorem 3**.'
    ],
    subsections: [
      {
        number: '5.1',
        title: 'Causal-Patch Cosmic Geometry and Global Operating Space (d = 0)',
        epistemicFocus: '',
        paragraphs: [
          'Rather than gesturing at an unphysical cosmological infinity, consider the finite **Bekenstein–causal-patch ambient state space** Σ_{U,patch} enclosing all gauge-invariant physical degrees accessible inside an agent’s past and future dynamical horizon under evolution T_U: Σ_{U,patch} → Σ_{U,patch}. Extending statistical coarse-graining across this finite horizon—retaining Wheeler’s (1990) informational realism while purging anthropocentric observer-creation—defines a universal macro-informational manifold Φ_U: Σ_{U,patch} → (Z_U, g_U) encoding objective physical distinguishability across scales. Let us be uncompromisingly clear so neither dualists nor cosmopsychists misread this construct: **Z_U is not a cosmic mind, world-consciousness, or Russellian super-subject**. Globally there is zero survival bottleneck, zero metabolic allostasis, and zero second-order recursive loop (recursion depth d = 0). Z_U is simply the impersonal **operating geometry** of stable macro-physical statistical relations—dead rock and empty vacuum trace it passively without experiencing anything at all.'
        ],
        equation: {
          label: '(5.1)',
          unicodeHtml:
            'Φ<sub>U</sub>: Σ<sub>U,patch</sub> → (Z<sub>U</sub>, g<sub>U</sub>)<sub>[d=0]</sub>, &nbsp;&nbsp; ρ<sub>S</sub>: Σ<sub>U,patch</sub> → Σ<sub>S</sub>, &nbsp;&nbsp; Φ<sub>S</sub> = Φ<sub>U</sub>|<sub>Σ<sub>S</sub></sub>',
          plainEquation: 'Phi_U: Sigma_{U,patch} -> (Z_U, g_U) [d=0]; rho_S: Sigma_{U,patch} -> Sigma_S; Phi_S = Phi_U | Sigma_S',
          caption: 'Non-sentient causal-patch operating geometry Φ_U (d = 0), enactive restriction ρ_S, and local map Φ_S.',
          plainMeaning:
            'Accessible physical reality supplies an impersonal informational background geometry; only actively metabolizing, looping subsystems carve local perspective inside it.'
        }
      },
      {
        number: '5.2',
        title: 'Enactive Restriction, Dissipative Adaptation, and the d ≥ 2 Precision Tuple',
        epistemicFocus: '',
        paragraphs: [
          'An organism or closed-loop autonomous agent S ⊂ U does not passively filter the cosmos like a static windowpane. Drawing on **Evan Thompson’s (2007)** *enactive approach* and **Jeremy England’s (2013)** *dissipative adaptation*, a living subsystem maintains an autopoietic boundary that actively harvests free energy to preserve its own organization while moving through the world. Addressing the **Bruineberg et al. (2022) critique of "Markov blanket instrumentalism,"** we sharply separate *Pearl epistemic statistical blankets* drawn inside a scientist’s graphical model from **ontologically real thermodynamic-autopoietic boundaries**: an admissible subsystem S requires conserved physical boundary flux, structural self-maintenance, and active sensorimotor effectors defining the **closed-loop enactive restriction operator** ρ_S: Σ_{U,patch} → Σ_S. Isolated **in-vitro cerebral organoids** or statistical spreadsheets lacking physical sensorimotor closure ρ_S fail this boundary criterion.',
          'Composing active enactive restriction with local thermodynamic compression produces Φ_S: Σ_S → Z_S. Crucially, we formalize second-order recursion **d ≥ 2** not as vague metaphor but as persistent closed-loop regulation over the joint internal tuple **(θ_t, Π̂_t, err̂_t)**—where θ_t tracks first-order world/body compressed state, Π̂_t estimates endogenous precision/reliability of that compression, and err̂_t monitors residual prediction discrepancy to re-weight action selection u_t in real time. Candle flames, thermostats, dorsal blindsight paths, and feedforward neural layers (d ≤ 1) lack Π̂_t/err̂_t closed-loop regulation and generate zero subjective locus.'
        ]
      },
      {
        number: '5.3',
        title: 'Theorem 3: Local Restriction, Metric Inheritance, and Dissolving the Combination Problem',
        epistemicFocus: '',
        paragraphs: [
          'Theorem 3 establishes the exact mathematical link between subjective quality space Z_S and physical reality Z_U. Because compressed predictive parameters θ_S ∈ Z_S parameterize real empirical distinguishability inside S ⊂ U, coordinate inclusion ι: Z_S ↪ Z_U forms a smooth, metric-preserving Riemannian submanifold immersion satisfying four invariants: (1) ι(Z_S) is embedded inside Z_U; (2) by Amari–Chentsov Markov functoriality, the local Fisher metric equals the exact pullback g_S = ι^* g_U; (3) ι is strictly **non-surjective** (dim Z_S ≪ dim Z_U); and (4) Φ_U⁻¹ cannot be unpacked from within Z_S. Crucially, Theorem 3 **dissolves Galen Strawson’s (2006) combination problem** cleanly: conscious unity is *never* built bottom-up by trying to glue trillions of sentient quark-minds together. Instead, unified subjective space Z_S is carved **downward** as a single low-dimensional macro-attractor pulled back onto one connected control boundary! Distributed organisms (such as cephalopods with semi-autonomous arm ganglia) simply instantiate partially modular sub-manifolds reflecting their physical control topology.'
        ],
        equation: {
          label: '(5.2)',
          unicodeHtml:
            'ι: Z<sub>S</sub> ↪ Z<sub>U</sub>, &nbsp;&nbsp; (g<sub>S</sub>)<sub>ab</sub> = (ι<sup>*</sup> g<sub>U</sub>)<sub>ab</sub> = (∂ι<sup>μ</sup>/∂θ<sup>a</sup>)(∂ι<sup>ν</sup>/∂θ<sup>b</sup>) (g<sub>U</sub>)<sub>μν</sub>',
          plainEquation: 'iota: Z_S -> Z_U; (g_S)_ab = (iota^* g_U)_ab = (d_a iota^mu)(d_b iota^nu) (g_U)_{mu nu}',
          caption: 'Metric-preserving downward restriction ι and functorial pullback of the Fisher metric (Theorem 3).',
          plainMeaning:
            'Subjective quality spaces inherit true proportions from physical reality via downward restriction—eliminating the panpsychist combination problem.',
          derivationSteps: [
            'Form local enactive compression manifold Z_S = Φ_S(ρ_S(Σ_U)).',
            'By Amari–Chentsov Markov invariance under statistical submanifold immersion, tangent inner products pull back isometrically: g_S = ι^* g_U.',
            'Bounded metabolic power forces dim(Z_S) ≪ dim(Z_U) and blocks internal recovery of Φ_U⁻¹.'
          ]
        },
        theoremBox: {
          kind: 'Theorem',
          number: '3',
          title: 'Local Restriction and Metric Inheritance',
          statement:
            'For any thermodynamically open, recursively self-modeling subsystem S ⊂ U (d ≥ 2) instantiating enactive compression map Φ_S = Φ_U|_{Σ_S} ∘ ρ_S, there exists an embedding ι: Z_S ↪ Z_U such that: (1) ι(Z_S) is a submanifold of Z_U; (2) g_S = ι^* g_U; (3) ι is strictly non-surjective (dim(Z_S) ≪ dim(Z_U)); and (4) Φ_U⁻¹ cannot be inverted from within Z_S.',
          proofSteps: [
            'Enactive restriction ρ_S followed by local rate-distortion encoder Φ_S induces smooth parameter immersion ι: Z_S ↪ Z_U.',
            'By Amari–Chentsov functoriality of the Fisher tensor under sufficient statistical immersion, (g_S)_{ab} = (ι^* g_U)_{ab}.',
            'Finite capacity and Landauer–Seifert ceilings force dim(Z_S) ≤ R_max ≪ dim(Z_U), blocking surjectivity.',
            'By Theorem 2, non-injective thermal erasure blocks internal inversion of Φ_U from inside S while keeping unity grounded downward in one macro-attractor.'
          ],
          sourceNote: 'Section 5.3; rigorous proof in Appendix A.4 (solving Strawson 2006 combination problem).'
        }
      },
      {
        number: '5.4',
        title: 'From Immaterial Substance to the Localized Compression Locus and Minimal Ipseity',
        epistemicFocus: '',
        paragraphs: [
          'Historical accounts of personal interiority bundled two incompatible elements together: real first-personal phenomenology (*givenness*, *perspectival ownership*, *privacy*, *existential weight*) and unfalsifiable metaphysical baggage (*partless simplicity*, *immortality*, *immaterial separability*). Breaking cleanly with substantialist metaphysics, the **localized compression locus** (or **endogenous perspectival manifold**) preserves every authentic phenomenological trait while inverting every metaphysical dogma: it is composite, substrate-coupled, metabolically driven, and **extinguished the instant dissipative flux stops**.',
          'Crucially, as **Dan Zahavi (2005)** warns against naive higher-order theories, first-personal *mineness* (minimal ipseity) is *not* an explicit linguistic thought ("I am now observing my visual cortex"), nor does second-order recursion (d ≥ 2) trap the brain in an infinite reflection tower of homunculi. Inside our formalism, d ≥ 2 denotes simultaneous **closed-loop control-parameter modulation** inside Z_S—an ongoing self-stabilizing predictive loop tracking its own precision, uncertainty, and bodily boundary continuously *prior* to verbal reflection. Minimal ipseity is simply the structural asymmetry of looking outward from inside one’s own active bottleneck.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-6',
    number: 6,
    kicker: '',
    title: 'Dissolving the Classical Puzzles',
    epigraph: '“A zombie with the identical rate-distortion bottleneck and recursive self-loop is a Euclidean circle drawn without constant curvature: coherent only on paper.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'Armed with Theorems 1–3 and the distinction between functional compression loops and substantialist metaphysics, the three canonical puzzles driving dualism and panpsychism collapse into exact mathematical artifacts, while leading empirical consciousness theories find clear structural placement.'
    ],
    subsections: [
      {
        number: '6.1',
        title: 'Explanatory Gap, Causal Exclusion, and Non-Invertibility',
        epistemicFocus: '',
        paragraphs: [
          'When a neuroscientist inspects cortical tissue from outside (measuring firing vectors σ ∈ Σ), nothing inside the third-person oscilloscope trace resembles "what it feels like to experience cobalt blue" (z ∈ Z). Dualists and Joseph Levine’s (1983) explanatory gap leap from that contrast to metaphysical bifurcation. Theorem 2 demonstrates why that inference commits a category error: comparing external coordinate descriptions in Σ against an active state in Z is comparing a pre-compressed domain against the image of a strict many-to-one projection Φ: Σ → Z whose inverse Φ⁻¹ was thermally erased. This supplies the physical mechanism missing from **Katalin Balog’s (2012) Phenomenal Concept Strategy (PCS)**: phenomenal concepts feel direct and cognitively isolated *because* their referent is an occupied coordinate z ∈ Z whose microscopic vehicle remains thermally inaccessible.',
          'Crucially, this simultaneously defeats **Jaegwon Kim’s (1998) Causal Exclusion** problem. Critics worry that if micro-physics Σ is causally complete, macro-level qualia z ∈ Z must be redundant epiphenomena. Yet as **Erik Hoel et al. (2013)** established through formal **Causal Emergence**, optimal coarse-grained macro-states strip molecular thermal jitter to attain strictly higher deterministic interventional effective information—and higher survival control leverage per joule—than raw micro-trajectories. Conscious compression variables steer behavior precisely because biological control policies act over low-dimensional Z_S.'
        ]
      },
      {
        number: '6.2',
        title: 'Philosophical Zombies, Two-Dimensional Conceivability, and Inverted Spectra',
        epistemicFocus: '',
        paragraphs: [
          'Chalmers’s (1996) zombie argument relies on two-dimensional modal semantics: if a microphysical duplicate lacking inner phenomenology is coherently conceivable (*1-conceivable*), dualists infer metaphysical possibility (*2-conceivable*). Under Theorems 2 and 3, primary 1-conceivability succeeds *only* via the Laplacean illusion—imagining qualia as detached paint brushed externally atop computation. Once we fix the physical dynamics Σ, resource envelope (C, ΔE, Δt), and recursive precision loop M_S, we uniquely fix Φ: Σ → Z, its metamer fibers Φ⁻¹(z), and its Fisher–Amari geometry g_{ij}. This also defeats Chalmers’s "Master Argument" against PCS: a zombie could not replicate our compression-concept architecture *without* instantiating the occupied Fisher manifold point z ∈ Z constituting its referent. A physical-functional duplicate lacking Z is **2-inconceivable** and metaphysically impossible.',
          'The same geometric structure blocks **Sydney Shoemaker’s (1982) Inverted Spectrum** challenge. Standard symmetric-metric functionalism struggled to forbid an undetectable red–green swap across identical relational distances. Within Amari–Friston dual geometry, however, perceptual spaces are neither globally isometric nor symmetric: opponent photoreceptor channel asymmetries, distinct nociceptive/allostatic distortion curvatures β d_task, and chiral Kullback–Leibler divergence asymmetry (D_KL(p ∥ q) ≠ D_KL(q ∥ p)) break global spectrum permutation symmetries uniquely.'
        ]
      },
      {
        number: '6.3',
        title: 'AI Demarcation, Chinese Room Stakes, and Unifying Rival Theories',
        epistemicFocus: '',
        paragraphs: [
          'Rejecting carbon chauvinism never forces us into panpsychism or uncritical AI anthropomorphism. Demarcating sentience by **recursive self-modeling under active thermodynamic compression (θ_t, Π̂_t, err̂_t) (d ≥ 2), closed-loop sensorimotor restriction ρ_S, and endogenous stakes** draws five crisp lines:\n(1) **Blocking Passive Matter, Expander Grids & Chinese Rooms**: Rocks, thermostats (d = 1), inert XOR expander grids highlighted by **Scott Aaronson (2014)** against IIT 4.0, and John Searle’s disembodied Chinese Room lookup rules lack ongoing closed-loop allostatic stakes ρ_S and persistent precision modulation—and unlike static lookup tables (Tononi et al. 2016), genuine biological or silicon minds require active dynamical causality.\n(2) **In-Vitro Neural Organoids vs. Non-Cortical Avian Pallium**: Uncoupled **in-vitro human brain organoids** exhibit localized spontaneous bursts yet lack closed-loop sensorimotor restriction ρ_S and vascularized systemic allostasis, placing unembodied organoids strictly in **Tier 1 precautionary monitoring** until embodied closed-loop stakes are established (Birch 2024). Conversely, **avian corvids** demonstrate sophisticated recursive precision control across unlayered nuclear pallial microcircuits (Güntürkün & Bugnyar 2016), confirming that Tier 2/3 consciousness tracks closed-loop compression dynamics rather than six-layered mammalian cortex.\n(3) **Stateless LLMs vs. Stateful Agentic AI**: Frozen-weight **stateless autoregressive language models** running single-pass next-token prediction (d = 1) instantiate zero endogenous compression locus regardless of verbal fluency (Schneider 2019). By contrast, **stateful agentic AI** maintaining persistent recurrent memory, self-correction loops, and internal world models sits in a Tier 1–2 borderline zone: sentience claims depend strictly on whether genuine endogenous loss/survival distortion weights β d_task drive closed-loop precision allocation rather than simulated text heuristics.\n(4) **Unifying AST, PRM, GNW, FEP, and SMT (Table 6.2)**: Our framework integrates **Michael Graziano’s (2013) Attention Schema Theory (AST)** as attentional policy projection inside Φ, identifies **Hakwan Lau’s (2022) Perceptual Reality Monitoring (PRM)** discriminator directly with the d ≥ 2 precision estimator Π̂_t over Z_S, equates **Stanislas Dehaene’s (2014) GNW** ignition with the executive readout corridor Z_access, anchors Friston’s (2010) FEP blankets ontologically against Bruineberg et al. (2022) at d ≥ 2, and grounds Metzinger’s (2003) phenomenal transparency in polynomial-time tractable Fisher–Amari geometry rather than NP-hard IIT bipartitions.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-7',
    number: 7,
    kicker: '',
    title: 'Objections and Replies',
    epigraph: '“Saying a shockwave or temperature is a real statistical pattern never denies that bridges break or water boils; calling qualia a compression artifact explains why they hurt without inventing ghosts.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'A philosophical monograph proposing a category-level dissolution must confront its sharpest critics head-on rather than evading them. Chapter 7 answers five decisive objections from analytic philosophers, complexity theorists, and empirical neuroscientists.'
    ],
    subsections: [
      {
        number: '7.1',
        title: 'The Eliminativism and Illusionism Objections ("Real Patterns & Inter-Theoretic Reduction")',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: Calling phenomenal qualia a "thermodynamic compression artifact" sounds like eliminative materialism or **Keith Frankish’s (2016) strong illusionism**—claiming qualitative pain and color are mere cognitive misrepresentations rather than real states.\n*Reply*: Following **Patricia Churchland’s (1986)** model of *co-evolutionary inter-theoretic reduction* paired with **Daniel Dennett’s (1991)** *Real Patterns*, reclassifying a macro-phenomenon leaves its causal reality wholly intact and breaks decisively with strong illusionism. **Temperature** is not an irreducible caloric fluid, yet its statistical thermodynamic reality boils water and drives engines; **shockwaves** are collective fluid compression patterns, yet they shatter glass. Calling qualia a compression artifact eliminates only the unphysical metaphysical claim that experiences are fundamental non-relational substances, while identifying felt pain, hue contrast, and **Schwitzgebelian (2008)** peripheral-detail discrepancies directly with real Fisher–Amari trajectories on Z_S.'
        ]
      },
      {
        number: '7.2',
        title: 'The Cerebellum, Neural Organoid, Stateless Chatbot, and Agentic AI Objections',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: Thermostats compress heat, the cerebellum houses ~69 billion neurons, uncoupled human cortical organoids generate oscillatory bursts, static XOR grids exhibit high Φ_IIT, and fluent large language models plus stateful agentic AI compress discourse. Must your framework grant sentience to all of them?\n*Reply*: No. Theorems 1–3 require **continuous closed-loop second-order precision modulation (θ_t, Π̂_t, err̂_t) (d ≥ 2)** bound to ontologically real **enactive sensorimotor restriction ρ_S** and active allostatic stakes—not raw neuron count, single-pass compression (d = 1), or ungrounded token manipulation. A thermostat lacks internal precision monitoring; cerebellar microzones and dorsal blindsight arcs (Goodale & Milner 1992) execute first-order routing (d = 1) without reflexive workspace closure; uncoupled in-vitro organoids lack closed-loop sensorimotor stakes ρ_S unless embodied (Tier 1); and stateless transformers plus disembodied Chinese Room lookup rules predict tokens across frozen weights without autonomous homeostatic stakes (Schneider 2019). By contrast, unlayered avian corvid pallia satisfy d ≥ 2 closed-loop compression cleanly.'
        ]
      },
      {
        number: '7.3',
        title: 'Minimal Phenomenal Experience, Tonic Chronic Pain, REM Lucid Dreaming & Anesthesia',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: Meditative Minimal Phenomenal Experience (MPE) preserves clear awareness with minimal objects, chronic pain persists even when fully predicted, lucid REM dreams differ sharply from non-lucid dreams, and propofol extinguishes consciousness entirely. Can one compression framework accommodate all four regimes coherently?\n*Reply*: Yes—four distinct geometric regimes emerge cleanly across Z_S. First, **meditative MPE** (**Metzinger 2003**) leaves thalamocortical d ≥ 2 connectivity intact while quieting object-directed errors, exposing the **resting baseline topology (Z_0, g_{ij}(θ_0))**. Second, **tonic chronic pain** persists even at zero epistemic surprise because high precision Π̂_t remains pinned to an **irresolvable allostatic set-point discrepancy** β d_task(σ, σ_homeostatic). Third, **psychedelic states** (**Carhart-Harris et al. 2014**) relax hierarchical priors, transiently expanding instantaneous Lempel–Ziv complexity, while **REM dreaming** illustrates endogenous simulation under sensory decoupling (ρ_S ≈ 0), with **lucid dreaming** selectively restoring prefrontal Π̂_t precision oversight. Fourth, **propofol or deep NREM anesthesia** fractures long-range fronto-parietal recursive ignition (**Dehaene 2014**) and collapses the TMS-EEG **Perturbational Complexity Index (PCI; Casali et al. 2013)** below critical thresholds.'
        ]
      },
      {
        number: '7.4',
        title: 'Idealization Limits, Uncomputability, and Tractability vs. IIT',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: Classical Kolmogorov complexity K(x) is uncomputable and UTM-dependent, while competing mathematical theories like IIT require intractable super-exponential partition searches.\n*Reply*: Theorems 1–3 avoid both traps completely. Replacing unbounded K(x) with **resource-bounded K_{t,s}(x)** (varying across simulators by at most O(1) header bits and quasilinear O(t log t) step scaling; Li & Vitányi 2019) alongside **computable mutual-information rate-distortion I(Σ; Z)** and **Seifert finite-time erasure ceilings** keeps every physical bound constructible. Better yet, unlike IIT’s NP-hard minimum-information partition over 2^N bipartitions (Aaronson 2014), empirical population Fisher tensors g_{ij}(θ) and Arimoto–Blahut encoders are polynomial-time estimable from neural and synthetic recordings.'
        ]
      },
      {
        number: '7.5',
        title: 'The "Hidden Substance" and Sperling Overflow Objections',
        epistemicFocus: '',
        paragraphs: [
          '*Objection*: First, your localized locus still holds privacy, unity, and minimal ownership—haven’t you renamed an immaterial soul? Second, doesn’t Ned Block’s (2007) Sperling overflow show phenomenal richness exceeds narrow working-memory bottlenecks?\n*Reply*: First, functional perspectival ownership—**Dan Zahavi’s (2005) pre-reflective minimal ipseity**—reflects asymmetric boundary topology and non-invertibility Φ⁻¹ while inverting *every* attribute of Cartesian substance: Z_S is composite, metabolically fragile, and substrate-coupled. Second, Block’s Sperling partial-report overflow actually *confirms* our two-stage bottleneck hierarchy (§4.3): early sensory manifolds Z_phenom encode vastly higher dimensional capacity than the downstream sequential executive broadcast corridor Z_access (GNW; Dehaene 2014), predicting rich unreportable phenomenal texture prior to executive selection.'
        ]
      }
    ]
  },
  {
    id: 'mind-ch-8',
    number: 8,
    kicker: '',
    title: 'Severe Falsifiability, Empirical Predictions, and Conclusion',
    epigraph: '“A theory of consciousness earns scientific standing only when it specifies severe statistical tests capable of proving it wrong—and refuses Duhem–Quine excuses.”',
    pullQuote: '',
    leadSummary: '',
    chapterIntro: [
      'A theory that explains every conceptual puzzle yet forbids nothing observable remains metaphysics rather than science. Chapter 8 closes this inquiry by arming conditions FC1–FC4 with **Deborah Mayo’s (2018) severe-testing protocol** and explicit **Duhem–Quine auxiliary isolation**, linking our equations directly to lab experiments before delivering a comprehensive philosophical and scientific conclusion.'
    ],
    subsections: [
      {
        number: '8.1',
        title: 'Severe Popperian Risk and Duhem–Quine Auxiliary Isolation',
        epistemicFocus: '',
        paragraphs: [
          'To block post-hoc Duhem–Quine rescue maneuvers (such as blaming neural decoder regularization, spike-sorting noise, or motor response variability when predictions fail), each Popperian gate specifies preregistered **out-of-sample cross-validation thresholds** and **auxiliary hypothesis isolation** (Popper 1959; Mayo 2018):\n- **FC1 (Lossless Real-Time Self-Transparency)**: Refuted if any bounded finite-energy system executes real-time K_{t,s}-lossless state replication within Δt while emitting verified non-linguistic qualitative phenomenology (BF_{01} ≥ 10).\n- **FC2 (Bottleneck Rank & PCI Dissociation)**: Refuted if verified latent manifold rank dim(Z_S) and TMS-EEG Perturbational Complexity Index (PCI; Casali et al. 2013) drop by ≥ 40% (isolating auxiliary motor-RT SNR covariates) without degrading Sperling or texture discriminability (p > 0.05).\n- **FC3 (Invariance Under V1/V2 Pooling & Re-Wiring of Φ)**: Refuted if verified structural transformations of Φ: Σ → Z leave Freeman–Simoncelli peripheral metamer boundaries Φ⁻¹(z) and similarity ratings invariant across N ≥ 100 trials.\n- **FC4 (Out-of-Sample Fisher vs. Euclidean Permutation Failure)**: Isolating decoder hyperparameter regularization via cross-validated noise-ceiling normalization, if Fisher geodesic correlation falls r_F ≤ 0.15 OR fails a paired out-of-sample permutation test against flat Euclidean neural baselines ds_E (p > 0.05, BF_{01} ≥ 10 across N ≥ 100 stimulus pairs), Fisher metric correspondence is decisively falsified.'
        ]
      },
      {
        number: '8.2',
        title: 'Empirical Signatures in Biological and Artificial Systems',
        epistemicFocus: '',
        paragraphs: [
          'Disciplining first-person reports via Dennettian heterophenomenology against physical manifold geometry yields six severe experimental predictions:\n(a) **Ignition, PCI, REM Lucidity & Psychedelic-to-Propofol Phase Trajectory**: Effective Fisher manifold dimensionality dim(Z_S) and TMS-EEG **Perturbational Complexity Index (Casali et al. 2013)** track state transitions cleanly from elevated **psychedelic entropy expansion (Carhart-Harris et al. 2014)** and waking baseline Z_0 through non-lucid vs. prefrontal-reactivated lucid REM dreaming (ρ_S ≈ 0, Π̂_t modulated), down to sudden fragmentation under propofol (Dehaene 2014).\n(b) **Out-of-Sample Fisher vs. Euclidean Psychophysics**: Population Fisher tensors g_{ij}(θ) decoded from multi-unit visual and somatosensory recordings predict out-of-sample human/primate similarity judgments and JND thresholds (ds_Fisher ≈ k · ΔJND, bound via Pinsker’s inequality) strictly better than flat Euclidean baselines ds_E.\n(c) **V1/V2 Metamer Scaling, Schwitzgebelian Periphery & Data Processing Overflow**: **Freeman & Simoncelli (2011)** peripheral summary-statistic metamers, **Schwitzgebel’s (2008)** peripheral detail illusions, and **Block’s (2007)** Sperling partial-report overflow map directly onto non-injective equivalence fibers Φ⁻¹(z) and the cascaded Data Processing Inequality I(Σ; Z_access) ≤ I(Σ; Z_phenom) (Seth 2021).\n(d) **Cerebellar, Dorsal-Blindsight & Avian Pallial Dissociation**: Direct comparison confirms that ~69B feedforward cerebellar microzones and isolated dorsal visuomotor arcs (Goodale & Milner 1992; d = 1) contribute negligible PCI/Fisher-locus dimensionality relative to ~16B closed-loop thalamocortical neurons or unlayered **avian corvid pallial loops** (Güntürkün & Bugnyar 2016; d ≥ 2).\n(e) **Non-Linguistic AI & Neural Organoid Diagnostics**: Contrasting frozen stateless LLMs (d = 1) and uncoupled in-vitro neural organoids (Tier 1, lacking ρ_S) against embodied stateful agentic architectures evaluated for endogenous allostatic distortion β d_task tests whether internal error-monitoring and metameric calibration scale with genuine recursive compression (Schneider 2019; Birch 2024).'
        ],
        workedExample: {
          title: 'Worked Calculation 8.1 · Gaussian Rate-Distortion vs. Fisher Sensitivity Tradeoff',
          setup:
            'In plain terms: imagine squeezing a blurry sensory signal through a narrow wire with smaller or larger energy allowance, and seeing how directly that squeezes perceptual sharpness. Formally, model stimulus X ~ N(0, σ² = 1.0) compressed through rate-limited channel Φ yielding Z under allowed distortion D ∈ (0, 1].',
          steps: [
            'Gaussian rate-distortion curve requires minimum channel mutual information R(D) = ½ log₂(σ² / D) bits per sample.',
            'At moderate bottleneck distortion D = 0.25 (quarter-variance tolerance), channel rate is R = ½ log₂(4) = 1.00 bit/sample, demanding thermodynamic heat ≥ 1.00 · k_B T ln 2 · (1 + τ_relax/Δt) per neural sample at 310 K.',
            'Induced Fisher sensitivity on decoded mean parameter θ evaluates to g_θθ(D) = 1 / (σ² + D) = 1 / 1.25 = 0.80, predicting a concrete 11.8% widening of behavioral just-noticeable-difference thresholds Δθ_JND ∝ g_θθ⁻¹/² relative to noiseless sensing.'
          ],
          resultEquation: {
            label: '(8.1)',
            unicodeHtml:
              'R(D) = ½ log<sub>2</sub>(σ² / D), &nbsp;&nbsp; Δθ<sub>JND</sub> ∝ g<sub>θθ</sub><sup>−1/2</sup> = √(σ² + D)',
            plainEquation: 'R(D) = 0.5 * log2(sigma^2 / D); JND_threshold proportional to g^{-0.5} = sqrt(sigma^2 + D)',
            caption: 'Quantitative coupling tying compression distortion D directly to observable psychophysical JND thresholds.',
            plainMeaning:
              'Tightening energy or rate budgets raises compression distortion D, widening behavioral discrimination thresholds smoothly via the Fisher metric.'
          },
          takeaway:
            'Condition FC4 turns first-person discriminability into a severely testable quantitative lever against metabolic and informational bottlenecks.'
        }
      },
      {
        number: '8.3',
        title: 'Comprehensive Conclusion: Ending the Stalemate and Charting a Science of Bounded Experience',
        epistemicFocus: '',
        paragraphs: [
          'This monograph began with a puzzle that has haunted Western philosophy since antiquity: why does matter arranged into living nervous systems know that it exists, rather than proceeding quietly in the dark? Our diagnosis has been uncompromising. The stalemate separating reductive neuro-physicalism, Cartesian property dualism, and Russellian panpsychism persists only because all three doctrines inspect bounded minds from an unphysical standpoint—tacitly assuming that a genuine physical explanation ought to allow an agent, or an external theorist peering at its circuitry, to read felt experience straight off uncompressed microscopic states without loss or cost. Once we replace that imaginary Laplacean spectator with an embedded physical subsystem operating under finite memory, tight metabolic power, and urgent ecological deadlines, the alleged metaphysical abyss collapses into an exact structural necessity.',
          'Across Chapters 2 through 5, three interconnected theorems rebuilt the foundations of philosophy of mind on resource-bounded algorithmic information theory (K_{t,s}), finite-time stochastic thermodynamics (Landauer 1961; Seifert 2012), and Amari–Friston dual information geometry. **Theorem 1** proved that no proper subsystem embedded within a larger physical environment can hold an exact, real-time, lossless representation of its own states without triggering both a finite-horizon Lawvere–Tarski diagonal contradiction and a sixteen-order-of-magnitude divergence in energy and update latency. **Theorem 2** proved that dynamic survival forces a rate-distortion optimal projection Φ: Σ → Z with dim(Z) ≪ dim(Σ), whose thermally erased conditional entropy H(Σ | Z) renders any internal inverse map Φ⁻¹ uncomputable—producing Metzinger’s phenomenal transparency, Freeman–Simoncelli visual metamers, and the structural cascade from wide sensory manifolds Z_phenom into narrower executive broadcast corridors Z_access (Block 2007). **Theorem 3** proved that embodied biological organisms and closed-loop recursive synthetic controllers instantiate metric-faithful downward restrictions ι: Z_S ↪ Z_U inheriting pullback metric g_S = ι^* g_U from cosmic operating geometry—preserving Zahavi’s pre-reflective minimal ipseity while resolving Strawson’s combination problem downward rather than upward.',
          'From this formal core, the canonical paradoxes of consciousness lose their air of metaphysical mystery. First, in **philosophy of mind**, the Explanatory Gap is revealed to be the mathematical non-invertibility of an endogenous many-to-one projection, supplying the exact thermodynamic mechanism needed to ground Balog’s Phenomenal Concept Strategy and showing why Frank Jackson’s Mary gains a genuine new physical coordinate upon leaving her black-and-white chamber. Likewise, two-dimensional zombie arguments fail at the level of metaphysical 2-conceivability: fixing a system’s physical dynamics and resource constraints uniquely fixes Φ, its metamer fibers Φ⁻¹(z), and its Fisher quality geometry g_{ij}, leaving zero coherent space for an identically functioning system stripped of phenomenology. Second, in **comparative consciousness science** (Table 6.2), this framework unifies what is empirically sound across Integrated Information Theory, Global Neuronal Workspace, Free Energy Principle, and Self-Model Theory while avoiding super-exponential partition intractability and expander-grid paradoxes.',
          'Third, in **cognitive and computational neuroscience**, dissolving the hard problem converts a barren conceptual impasse into an actionable experimental agenda. Rather than searching fruitlessly for a non-physical bridge law, empirical research can quantify latent manifold dimensionality dim(Z_S) across waking, meditative baseline Z_0, sleep, and anesthetic fragmentation; decode population Fisher tensors g_{ij}(θ) to predict forced-choice similarity judgments and just-noticeable-difference curves; and probe metamer equivalence classes directly at cortical bottlenecks under the severe Popperian rejection gates FC1–FC4 (Mayo 2018; BF_{01} ≥ 10). Calling qualia a compression artifact never diminishes the reality of agony, grief, or chromatic beauty—just as recognizing temperature as statistical kinetic energy or shockwaves as fluid compression patterns never diminishes their physical power.',
          'Fourth, in **artificial intelligence and moral philosophy**, gating sentience cleanly at online, closed-loop second-order recursive self-compression (d ≥ 2) embedded within active homeostatic stakes settles urgent engineering and ethical boundaries without either carbon chauvinism or runaway anthropomorphism. Stateless, frozen-weight autoregressive language models executing single-pass prediction (d = 1) lack persistent dissipative self-regulation and instantiate zero localized compression locus regardless of surface fluency; by contrast, genuine closed-loop recursive architectures operating under finite energy and survival-like distortion bounds merit rigorous non-linguistic diagnostic testing (Schneider 2019). Across biology and future technology alike, sentience ceases to be a binary metaphysical riddle and emerges as a **graded, multidimensional profile**—parameterized by manifold rank dim(Z_S), nociceptive and allostatic Fisher valence curvature, and recursive control depth—providing principled precautionary foundations for non-human animals and artificial agents (Godfrey-Smith 2016; Birch 2024).',
          'Finally, in **epistemology**, the framework establishes a principled limit on human self-knowledge. Introspection cannot peer behind its own compression interface to inspect synaptic vesicles or ion channels directly—not because mind dwells in an immaterial realm, nor because science is incomplete, but because the conditional information separating micro-states was physically exported as heat to let us act in time. Consciousness is neither an insoluble miracle hovering above nature nor a trivial illusion; it is what thermodynamic compression feels like from the inside—a real, dissipative geometry now open to precise measurement, severe empirical testing, and clear philosophical understanding.'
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
    title: 'Formal Definitions: Causal Patch, Dual Connections, Pullback Metrics & Complexity',
    summary: 'Complete mathematical definitions unifying Σ, Σ_{U,patch}, Σ_S, Φ, g_{ij}(θ), chiral dual connections (∇^{(e)}, ∇^{(m)}), ι, sequential R(D), d ≥ 2 tuple, and K_{t,s}(x).',
    paragraphs: [
      'Let (Σ_{U,patch}, T_U) denote the finite Bekenstein–causal-patch ambient state space enclosing gauge-invariant observable degrees within S’s dynamical horizon. For any thermodynamically open subsystem S ⊂ U enclosed by enactive Markov boundary ∂S, local state space Σ_S = ρ_S(Σ_{U,patch}) factors global degrees Σ_{U,patch} ≅ Σ_S × Σ_{env|S}, and internal modeling hardware M_S ⊂ S induces Σ_S ≅ Σ_{ext} × Σ_{M_S}. Locally inside Theorems 1–2, Σ := Σ_S.',
      'A sequential Markov coarse-graining encoder Φ: Σ → Z parametrizes continuous predictive distributions p(· | θ), θ ∈ Θ ⊂ ℝ^{d_Z} realized on C-bit hardware up to quantization error ε_quant ≤ O(2^{−C/d_Z}), endowed with Fisher tensor g_{ij}(θ) = E_{p(·|θ)}[∂_i ln p ∂_j ln p] and chiral Amari dual ±1 connections (∇^{(e)}, ∇^{(m)}) with D_KL(p ∥ q) ≠ D_KL(q ∥ p). Globally, Φ_U: Σ_{U,patch} → (Z_U, g_U)_{d=0} and enactive restriction Φ_S = Φ_U|_{Σ_S} induce downward immersion ι: Z_S ↪ Z_U with g_S = ι^* g_U. Sequential rate-distortion R(D) = inf_{E[d] ≤ D} I(Z_t; Σ_{t+1} | Z_{<t}) constrains channels under K_{t,s}(x) and closed-loop precision tuple (θ_t, Π̂_t, err̂_t) for d ≥ 2.'
    ],
    equations: [
      {
        label: '(A.1)',
        unicodeHtml:
          'D(R) = inf<sub>q: I(Z<sub>t</sub>; Σ<sub>t+1</sub> | Z<sub>&lt;t</sub>) ≤ R</sub> E[ d<sub>task</sub>(σ, z) ], &nbsp;&nbsp; (g<sub>S</sub>)<sub>ij</sub>(θ) = (ι<sup>*</sup> g<sub>U</sub>)<sub>ij</sub>(θ)',
        plainEquation: 'D(R) = inf_{I(Z_t; Sigma_{t+1} | Z_{<t}) <= R} E[d_task(sigma, z)]; (g_S)_ij(theta) = (iota^* g_U)_ij(theta)',
        caption: 'Sequential distortion-rate duality D(R) and downward causal-patch pullback metric g_S.',
        plainMeaning: 'Minimal achievable behavioral error at fixed sequential predictive rate induces the exact statistical geometry inherited locally under ι.'
      }
    ]
  },
  {
    id: 'app-a2',
    letter: 'A.2',
    title: 'Proof of Theorem 1 (Impossibility of Lossless Self-Modeling)',
    summary: 'Rigorous proof via closed-loop coupling, non-Markovian horizon windowing, finite-horizon Lawvere–Tarski diagonalization, and Crooks–Seifert–η_bio ensemble divergence.',
    paragraphs: [
      'Suppose bounded closed-loop physical system S (discretized state cardinality |Σ| = N < ∞) contains proper physical subsystem M_S ⊂ S with capacity C bits (|States(M_S)| = 2^C) bounded by an autopoietic physical interface ∂M_S (incorporating finite memory-kernel lag window τ_mem). Because S strictly contains exterior support degrees S \\ M_S with |States(S \\ M_S)| ≥ 2, N = |Σ| ≥ 2 · 2^C > 2^C. Hence any deterministic encoding c: Σ → States(M_S) collides on at least N − 2^C state pairs by Dirichlet’s pigeonhole bound. Furthermore, because closed-loop outputs u_t steer future external states Σ_{ext}(t + Δt), ignoring M_S forces systematic control error while coupled tracking pulls state(M_S, t) into Dec’s domain within horizon t(Δt). By finite-horizon Lawvere–Tarski parity diagonalization, construct admissible σ* ∈ Σ inverting Dec(c(state(M_S, t)), k), yielding K_{t,s}(state(S)) > C(M_S) (Wolpert 2008).',
      'Under sequential dynamic refreshing of N active micro-degrees every survival step Δt > 0, **Crooks’s (1999) fluctuation theorem** paired with **Seifert’s (2012) finite-time stochastic thermodynamics** and wetware overhead η_bio enforces ensemble-averaged irreversible heat ⟨ΔQ_eff(Δt)⟩ ≥ η_bio(k_B T ln 2 + κ_diss / Δt) per overwritten bit (with negative single-trajectory fluctuations decaying exponentially in N), while remaining valid under **Tegmark (2000)** warm decoherence across both classical Markov kernels and CPTP quantum maps.'
    ],
    equations: [
      {
        label: '(A.2)',
        unicodeHtml:
          '|Φ<sup>−1</sup>(z)|<sub>avg</sub> ≥ |Σ| / 2<sup>C</sup> ≥ 2, &nbsp;&nbsp; ⟨ΔE<sub>exact</sub>(Δt)⟩ ≥ N<sub>active</sub> · η<sub>bio</sub> (k<sub>B</sub> T ln 2 + κ<sub>diss</sub> / Δt) &gt; ΔE<sub>budget</sub>',
        plainEquation: '|Phi^-1(z)|_avg >= |Sigma| / 2^C >= 2; E[DeltaE_exact] >= N_active * eta_bio * (k_B * T * ln(2) + kappa_diss / Delta_t) > DeltaE_budget',
        caption: 'Multiplicity collision floor and Crooks–Seifert–η_bio ensemble finite-time energetic divergence sealing Theorem 1.',
        plainMeaning:
          'Closed-loop containment and ensemble finite-time wetware dissipation jointly forbid lossless internal self-simulation.'
      }
    ]
  },
  {
    id: 'app-a3',
    letter: 'A.3',
    title: 'Proof of Theorem 2 (Forced Lossy Compression, Data Processing & Relational Qualia)',
    summary: 'Derivation of sequential rate-distortion optimal projection Φ: Σ → Z via chiral e/m-projections, Data Processing Inequality over Z_access, Pinsker discriminability, and non-injectivity.',
    paragraphs: [
      'By Theorem 1 and finite power budget ΔE per step Δt, achievable sequential channel rate obeys R ≤ R_max = ΔE / (Δt · η_bio ⟨ΔQ_erase(Δt)⟩). Minimizing allostatic distortion E[d_task] subject to I(Z_t; Σ_{t+1} | Z_{<t}) ≤ R_max via alternating chiral Amari e- and m-projections yields optimal map Φ*: Σ → Z with dim(Z) ≤ ⌈R_max / h_unit⌉ ≪ dim(Σ) realized within quantization error O(2^{−C/d_Z}). By cardinality ratio exp(H(Σ) − R_max) ≫ 1, Φ* is strictly non-injective. Each coordinate z ∈ Z identifies an equivalence fiber F_z = (Φ*)⁻¹(z) whose discarded conditional entropy H(Σ | Z) was exported into bath entropy, rendering (Φ*)⁻¹ uncomputable inside M_S (endogenous opacity and Metzinger transparency). Furthermore, for the cascaded executive corridor Σ → Z_phenom → Z_access, Markovian factorization enforces the strict **Data Processing Inequality** I(Σ; Z_access) ≤ I(Σ; Z_phenom) (Cover & Thomas 2006), while **Pinsker’s inequality** δ_TV(p, q) ≤ √(½ D_KL(p ∥ q)) couples asymmetric Amari KL divergences to asymmetric psychophysical discriminability.'
    ],
    equations: [
      {
        label: '(A.3)',
        unicodeHtml:
          'H(Σ | Z) ≫ 0 ⇒ ∄ Φ<sup>−1</sup> inside M<sub>S</sub>, &nbsp;&nbsp; I(Σ; Z<sub>access</sub>) ≤ I(Σ; Z<sub>phenom</sub>), &nbsp;&nbsp; δ<sub>TV</sub>(p, q) ≤ √(½ D<sub>KL</sub>(p ∥ q))',
        plainEquation: 'H(Sigma | Z) >> 0 => no internal inverse Phi^-1; I(Sigma; Z_access) <= I(Sigma; Z_phenom); delta_TV(p,q) <= sqrt(0.5 * D_KL(p||q))',
        caption: 'Positive equivocation H(Σ | Z), Data Processing cascade inequality, and Pinsker discriminability bound sealing Theorem 2.',
        plainMeaning:
          'Thermally erased equivocation blocks unpacking qualia into microphysics, cascaded bottlenecks compress phenomenology further into report access, and KL asymmetry prevents inverted spectra.'
      }
    ]
  },
  {
    id: 'app-a4',
    letter: 'A.4',
    title: 'Proof of Theorem 3 (Local Restriction and Metric Inheritance)',
    summary: 'Construction of ι: Z_S ↪ Z_U over finite causal patch Σ_{U,patch}, pullback g_S = ι^* g_U, d ≥ 2 precision gate, and anti-combination resolution.',
    paragraphs: [
      'Let Φ_U: Σ_{U,patch} → Z_U map finite causal-patch configurations to global statistical parameters θ_U ∈ Z_U under Riemannian Fisher metric g_U (carrying d = 0 recursion). Let S ⊂ U be a recursively self-modeling open subsystem executing persistent precision-monitoring tuple (θ_t, Π̂_t, err̂_t) (d ≥ 2) with enactive boundary restriction ρ_S: Σ_{U,patch} → Σ_S and local encoder Φ_S = Φ_U|_{Σ_S} into Z_S of dimension d_S ≪ d_U. Because sufficient predictive parameters θ_S ∈ Z_S parameterize localized likelihood families p_U(· | ι(θ_S)), coordinate inclusion ι: Z_S ↪ Z_U is a smooth submanifold immersion (clause 1). Chain rule ∂_a ln p_U(x_S | ι(θ_S)) = (∂ι^μ / ∂θ^a) ∂_μ ln p_U yields (g_S)_{ab} = (ι^* g_U)_{ab} under Amari–Chentsov Markov monotonicity (clause 2). Finite metabolic power forces d_S ≪ d_U, blocking surjectivity (clause 3), while Theorem 2 blocks internal recovery of Φ_U⁻¹ from Z_S alone (clause 4)—synthesizing unity downward without bottom-up micro-subject combination.'
    ],
    equations: [
      {
        label: '(A.4)',
        unicodeHtml:
          'Z<sub>S</sub> = (Φ<sub>S</sub> ∘ ρ<sub>S</sub>)(Σ<sub>U,patch</sub>) ↪<sup>ι</sup> Z<sub>U</sub>, &nbsp;&nbsp; ι<sup>*</sup> g<sub>U</sub> = g<sub>S</sub>, &nbsp;&nbsp; dim(Z<sub>S</sub>) ≪ dim(Z<sub>U</sub>)',
        plainEquation: 'Z_S = (Phi_S o rho_S)(Sigma_{U,patch}) ->^iota Z_U; iota^* g_U = g_S; dim(Z_S) << dim(Z_U)',
        caption: 'Complete Theorem 3 causal-patch downward restriction commutative law and metric inheritance.',
        plainMeaning:
          'Local subjective spaces inherit true geometric proportions from accessible physical reality downward through one connected dissipative boundary.'
      }
    ]
  },
  {
    id: 'app-a5',
    letter: 'A.5',
    title: 'Supplementary Proofs: Quantization Error, Seifert–η_bio Bounds & Out-of-Sample Gates',
    summary: 'Connecting finite-circuit diagonalization, K_{t,s} O(t log t) robustness, continuous quantization O(2^{−C/d_Z}), and out-of-sample severe-testing gates.',
    paragraphs: [
      '1. *Finite-Circuit Diagonalization*: Theorem 1 operates strictly over finite-circuit Boolean parity inversions bounded within t(Δt), requiring no uncomputable infinities.\n2. *Quasilinear UTM & Quantization Robustness*: Shifting universal simulators U_1 → U_2 incurs at most O(1) compiler bits and O(t log t) step scaling (Li & Vitányi 2019), while discrete C-bit registers approximate smooth Θ ⊂ ℝ^{d_Z} within O(2^{−C/d_Z}).\n3. *Finite-Time Wetware Compression Lower Bound*: Combining Landauer–Seifert finite-duration heat with η_bio forces compression ratio ρ_comp ≥ H(Σ) · Δt · η_bio · (k_B T ln 2 + κ_diss/Δt) / ΔE.\n4. *Severe Out-of-Sample Permutation Gate*: Under preregistered out-of-sample cross-validation and split-half noise-ceiling normalization across N ≥ 100 stimulus pairs, FC4 refutes the framework when Fisher geodesic correlation r_F ≤ 0.15 or fails a permutation test against flat Euclidean distance ds_E at p > 0.05 with BF_{01} ≥ 10 (Mayo 2018).'
    ],
    equations: [
      {
        label: '(A.5)',
        unicodeHtml:
          'ρ<sub>comp</sub> ≥ H(Σ) · Δt · η<sub>bio</sub>(k<sub>B</sub> T ln 2 + κ<sub>diss</sub> / Δt) / ΔE, &nbsp;&nbsp; Falsified if r<sub>F</sub> ≤ 0.15 or ds<sub>F</sub> ≤ ds<sub>E</sub> (p &gt; 0.05, BF<sub>01</sub> ≥ 10)',
        plainEquation: 'rho_comp >= H(Sigma) * Delta_t * eta_bio * (k_B * T * ln(2) + kappa_diss / Delta_t) / DeltaE; Falsified if r_F <= 0.15 or ds_F fails vs ds_E AND BF_01 >= 10',
        caption: 'Finite-time wetware compression lower bound and out-of-sample Fisher vs. Euclidean permutation gate.',
        plainMeaning:
          'Finite reaction speed forces massive compression while committing empirical Fisher geometry to out-of-sample permutation refutation.'
      }
    ]
  }
];

export const MIND_SYMBOL_GLOSSARY: MindSymbolEntry[] = [
  { symbol: 'Σ, Σ_U, Σ_S', name: 'Microphysical State Spaces', domain: 'Phase / Hilbert Space', definition: 'Total state space of an agent (Σ), entire cosmos (Σ_U), or enactive subsystem restriction (Σ_S).' },
  { symbol: 'M_S ⊂ S, ∂M_S', name: 'Internal Modeling Subsystem & Blanket', domain: 'Embedded Cybernetics', definition: 'Proper physical sub-circuit inside S bounded by Markov/enactive interface ∂M_S with capacity C.' },
  { symbol: 'K_{t,s}(x | y)', name: 'Resource-Bounded Complexity', domain: 'Algorithmic Info Theory', definition: 'Shortest self-delimiting program outputting x from y within ≤ t steps and ≤ s workspace bits (O(t log t) simulator invariant).' },
  { symbol: 'ΔQ_erase(Δt)', name: 'Landauer–Seifert Finite-Time Heat', domain: 'Stochastic Thermodynamics', definition: 'Minimum heat k_B T ln 2 + κ_diss / Δt dissipated per bit erased inside finite reaction window Δt.' },
  { symbol: 'R(D), D(R)', name: 'Rate-Distortion Pair', domain: 'Information Theory', definition: 'Minimum mutual information channel rate I(Σ; Z) achieving allostatic behavioral distortion ≤ D.' },
  { symbol: 'F[q]', name: 'Variational Free Energy', domain: 'Active Inference (FEP)', definition: 'Complexity − Accuracy variational bound dual to thermodynamic rate-distortion optimization.' },
  { symbol: 'Φ: Σ → Z', name: 'Coarse-Graining Compression Map', domain: 'Thermodynamic Bottleneck', definition: 'Strictly many-to-one projection collapsing high-dimensional micro-states onto quality manifold Z.' },
  { symbol: 'g_{ij}(θ), g_U, g_S', name: 'Fisher Information Metric', domain: 'Information Geometry', definition: 'Riemannian metric g_{ij} = E[(∂_i ln p)(∂_j ln p)] defining perceptual contrast, salience, and geodesic similarity.' },
  { symbol: '∇^{(e)}, ∇^{(m)}', name: 'Amari Dual ±1 Connections', domain: 'Dual Info Geometry', definition: 'Exponential and mixture affine connections governing alternating e/m-projections and Bregman divergences.' },
  { symbol: 'Z_phenom, Z_access', name: 'Phenomenal vs. Access Sub-Manifolds', domain: 'Cognitive Architecture', definition: 'Broad early sensory compression manifold (Z_phenom) overflowing narrower executive broadcast corridor (Z_access).' },
  { symbol: 'Z_0', name: 'Resting Baseline Manifold', domain: 'Tonic Alertness Topology', definition: 'Maintained thalamocortical manifold geometry prior to external sensory perturbation (MPE baseline).' },
  { symbol: 'ρ_S: Σ_U → Σ_S', name: 'Enactive Restriction Map', domain: 'Enactive Systems', definition: 'Active sensorimotor boundary coupling projecting ambient cosmic variables onto S’s embodied states.' },
  { symbol: 'ι: Z_S ↪ Z_U', name: 'Metric-Preserving Embedding', domain: 'Theorem 3 Pullback', definition: 'Non-surjective downward immersion pulling ambient metric onto local locus: g_S = ι^* g_U.' },
  { symbol: 'd ≥ 2', name: 'Recursive Self-Modeling Depth', domain: 'Substrate Demarcation', definition: 'Closed-loop predictive self-modeling threshold separating conscious systems from thermostats and stateless LLMs.' },
  { symbol: 'Φ_IIT', name: 'IIT Integrated Information (Comparator)', domain: 'Theory Comparison', definition: 'Minimum-information partition scalar in IIT 4.0 contrasted with tractable R(D) and g_{ij} in Table 6.2.' },
  { symbol: 'BF_{01} ≥ 10', name: 'Severe Rejection Bayes Factor', domain: 'Mayo Severe Testing', definition: 'Preregistered statistical evidence threshold supporting null refutation under Duhem–Quine auxiliary isolation.' }
];

export const MIND_GLOSSARY: MindGlossaryTerm[] = [
  {
    term: 'Category Error (in Philosophy of Mind)',
    definition: 'Mistaking an epistemic-computational artifact of non-invertible endogenous self-compression (Φ⁻¹ unavailable within M_S) for an irreducible non-physical ontological primitive.'
  },
  {
    term: 'Localized Compression Locus',
    acronym: 'Endogenous Perspectival Manifold (Z_S)',
    definition: 'A finite, substrate-coupled, thermodynamically dissipative submanifold Z_S ↪ Z_U through which an open physical subsystem regulates itself; preserves minimal ipseity while eliminating immaterial substance metaphysics.'
  },
  {
    term: 'Laplacean Observer Idealization',
    definition: 'Unphysical counterfactual vantage point assuming zero finite-time erasure heat, infinite scratch memory, external non-involvement, and unbounded reaction time.'
  },
  {
    term: 'Endogenous Opacity & Phenomenal Transparency',
    definition: 'Because conditional bits H(Σ | Z) were thermally erased, M_S cannot inspect its encoding vehicle Φ—experiencing compressed coordinates z ∈ Z directly as transparent reality (Metzinger 2003).'
  },
  {
    term: 'Cosmic Operating Geometry',
    acronym: 'Z_U (d = 0)',
    definition: 'Impersonal global coarse-graining manifold Φ_U(Σ_U) endowed with Fisher metric g_U; specifies consistent relational geometry with zero global recursion or sentience.'
  },
  {
    term: 'Metric Inheritance & Downward Resolution',
    definition: 'Theorem 3 result g_S = ι^* g_U carving local unity downward out of a single dissipative bottleneck—avoiding Strawson’s bottom-up micro-subject combination problem.'
  },
  {
    term: 'Non-Injective Fiber & Controlled Hallucination',
    acronym: 'Φ⁻¹(z)',
    definition: 'Equivalence class of distinct physical stimuli mapped onto the same coordinate z ∈ Z, empirically manifested in Freeman–Simoncelli visual metamers, crowding, and Seth’s predictive perception.'
  },
  {
    term: 'Phenomenal vs. Access Consciousness',
    acronym: 'P- vs. A-Consciousness (Block)',
    definition: 'Distinction between broad high-capacity pre-report sensory compression (Z_phenom) and the narrower sequential executive workspace broadcast (Z_access / GNW) accounting for Sperling overflow.'
  },
  {
    term: 'Phenomenal Concept Strategy',
    acronym: 'PCS (Balog 2012)',
    definition: 'Physicalist strategy attributing the explanatory gap to isolated first-person quotational concepts—here grounded physically in non-invertible coordinate occupancy inside Z.'
  },
  {
    term: 'Two-Dimensional Conceivability Gap',
    acronym: '1- vs. 2-Conceivability',
    definition: 'Separates prima facie imaginative detachability (1-conceivability of zombies) from genuine metaphysical possibility (2-conceivability), which fails once Φ and g_{ij} are fixed.'
  },
  {
    term: 'Dissipative Adaptation',
    acronym: 'England (2013)',
    definition: 'Non-equilibrium thermodynamic mechanism whereby driven systems self-organize attractor structures capable of absorbing free energy and dissipating entropy persistently.'
  },
  {
    term: 'Enactive Sensorimotor Coupling',
    acronym: 'Thompson (2007)',
    definition: 'Closed-loop metabolic and action-perception regulation defining ρ_S dynamically rather than as passive optical filtering.'
  },
  {
    term: 'Pre-Reflective Minimal Ipseity',
    acronym: 'Zahavi (2005)',
    definition: 'Non-objectifying first-personal "mineness" built into online recursive loop dynamics (d ≥ 2) prior to narrative or linguistic reflection.'
  },
  {
    term: 'Real Patterns & Inter-Theoretic Reduction',
    acronym: 'Dennett / Churchland',
    definition: 'Account establishing why statistical macro-compressions (shockwaves, temperature, qualia manifolds) are causally real rather than cognitive illusions.'
  },
  {
    term: 'Severe Testing & Duhem–Quine Isolation',
    acronym: 'FC1–FC4 (Mayo 2018)',
    definition: 'Preregistered statistical refutation criteria (r_F ≤ 0.15, BF_{01} ≥ 10) paired with explicit isolation of decoder hyperparameters and behavioral noise.'
  },
  {
    term: 'Graded Multidimensional Sentience Tiers',
    acronym: 'Birch (2024)',
    definition: 'Operational ethical framework grading moral patienthood continuously across dim(Z_S), valence curvature sharpness, and recursion depth d.'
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
  { entry: 'Aaronson, S.', sections: '§6.3, §7.2, §7.4, Table 6.2, Refs' },
  { entry: 'Alter, T. & Nagasawa, Y.', sections: '§1.2, Refs' },
  { entry: 'Amari, S.', sections: '§2.3, §4.1, §4.3, §5.3, App. A.1–A.4' },
  { entry: 'Balog, K.', sections: '§1.1, §6.1, Table 1.1, Glossary, Refs' },
  { entry: 'Bennett, C. H.', sections: '§2.1, Refs' },
  { entry: 'Birch, J.', sections: '§1.3, §4.3, §8.3, Table 1.1, Glossary, Refs' },
  { entry: 'Block, N.', sections: '§1.1, §4.3, §7.5, §8.2, Table 6.2, Refs' },
  { entry: 'Bremermann, H. J.', sections: '§2.2, §3.3, Refs' },
  { entry: 'Chalmers, D. J.', sections: 'Abstract, §1.1–1.2, §6.2, §7.5, Table 1.1, Table 6.1, Refs' },
  { entry: 'Churchland, P. S.', sections: '§3.3, §4.1, §7.1, Glossary, Refs' },
  { entry: 'Cover, T. M. & Thomas, J. A.', sections: '§4.1, §4.2, App. A.3, Refs' },
  { entry: 'Dehaene, S.', sections: '§6.3, §7.3, §7.5, §8.2, Table 6.2, Refs' },
  { entry: 'Dennett, D. C.', sections: '§1.2–1.3, §7.1, §8.2, Glossary, Refs' },
  { entry: 'Descartes, R.', sections: '§1.1, §5.4, §7.5, Refs' },
  { entry: 'England, J. L.', sections: '§1.4, §2.2, §5.2, Glossary, Refs' },
  { entry: 'Freeman, J. & Simoncelli, E. P.', sections: '§4.2, §8.2, Table 8.1, Refs' },
  { entry: 'Friston, K.', sections: '§2.2–2.3, §3.1, §4.1, §5.2, §6.3, Table 6.2, Refs' },
  { entry: 'Godfrey-Smith, P.', sections: '§1.3, §3.3, §4.3, §8.3, Refs' },
  { entry: 'Gödel, K.', sections: '§3.2, App. A.5, Refs' },
  { entry: 'Goff, P.', sections: '§1.2, Table 1.1, Refs' },
  { entry: 'Jackson, F.', sections: '§1.1, §6.1, §7.5, Table 1.1, Table 6.1, Refs' },
  { entry: 'Kolmogorov, A. N.', sections: '§2.1, Refs' },
  { entry: 'Landauer, R.', sections: '§1.2, §2.2, §3.3, §4.2, App. A.2–A.3' },
  { entry: 'Levine, J.', sections: '§6.1, Table 1.1, Refs' },
  { entry: 'Li, M. & Vitányi, P.', sections: '§2.1, §7.4, App. A.5, Refs' },
  { entry: 'Mayo, D. G.', sections: '§1.3, §8.1, Table 1.1, Table 8.1, App. A.5, Refs' },
  { entry: 'Metzinger, T.', sections: '§4.2, §5.4, §6.3, §7.3, Table 6.2, Glossary, Refs' },
  { entry: 'Nagel, T.', sections: '§1.1, Refs' },
  { entry: 'Popper, K. R.', sections: '§1.3, §5.4, §8.1, Table 5.1, Refs' },
  { entry: 'Russell, B.', sections: '§1.2, Refs' },
  { entry: 'Schneider, S.', sections: '§1.3, §6.3, §7.2, §8.2–8.3, Refs' },
  { entry: 'Seifert, U.', sections: '§1.4, §2.2, §3.3, §4.1–4.2, App. A.2–A.5, Refs' },
  { entry: 'Seth, A. K.', sections: '§1.3, §4.1–4.2, §8.2, Glossary, Refs' },
  { entry: 'Shannon, C. E.', sections: '§4.1, Refs' },
  { entry: 'Strawson, G.', sections: '§1.2, §5.3, Table 1.1, Refs' },
  { entry: 'Tarski, A.', sections: '§3.2, App. A.2, App. A.5, Refs' },
  { entry: 'Thompson, E.', sections: '§1.4, §3.3, §5.2, Glossary, Refs' },
  { entry: 'Tononi, G. et al.', sections: '§6.3, Table 6.2, Refs' },
  { entry: 'Wheeler, J. A.', sections: '§5.1, Refs' },
  { entry: 'Wolpert, D. H.', sections: '§1.2, §2.1–2.2, §3.2, App. A.2, Refs' },
  { entry: 'Zahavi, D.', sections: '§1.4, §5.4, §7.5, Table 1.1, Glossary, Refs' }
];

export const MIND_INDEX_OF_CONCEPTS: MindIndexEntry[] = [
  { entry: 'Amari Dual ±1 Connections (∇^{(e)}, ∇^{(m)})', sections: '§2.3, §4.1, App. A.1, A.3' },
  { entry: 'Category Error (Epistemic vs. Ontological)', sections: 'Abstract, §1.1–1.3, §6.1, §7.5' },
  { entry: 'Combination Problem (Downward Resolution)', sections: '§1.2, §5.3, Table 1.1' },
  { entry: 'Compression Bottleneck (dim Z ≪ dim Σ)', sections: '§4.1–§4.3, §8.2' },
  { entry: 'Controlled Hallucination & Visual Metamers', sections: '§4.2, §8.2, Glossary' },
  { entry: 'Cosmic Operating Geometry (Z_U, d = 0)', sections: '§1.3, §5.1, §5.3' },
  { entry: 'Diagonalization Construction (Finite-Horizon σ*)', sections: '§3.2, App. A.2, A.5' },
  { entry: 'Dissipative Adaptation (England)', sections: '§2.2, §5.2, Glossary' },
  { entry: 'Duhem–Quine Auxiliary Isolation & Severe Testing', sections: '§1.3, §8.1, Table 8.1, App. A.5' },
  { entry: 'Eliminativism vs. Real Patterns & Reduction', sections: '§1.3, §7.1, Glossary' },
  { entry: 'Enactive Sensorimotor Restriction (ρ_S)', sections: '§5.2, §6.3, Glossary' },
  { entry: 'Endogenous Opacity & Phenomenal Transparency', sections: '§4.2, §6.1, §6.3, App. A.3' },
  { entry: 'Explanatory Gap & Phenomenal Concept Strategy', sections: 'Abstract, §1.1, §4.2, §6.1, Table 1.1' },
  { entry: 'Fisher Information Metric g_{ij}(θ)', sections: '§2.3, §4.3, §5.3, §8.2, App. A.1–A.4' },
  { entry: 'Global Neuronal Workspace (GNW) & Anesthesia', sections: '§6.3, §7.3, §8.2, Table 6.2' },
  { entry: 'Graded Sentience & Precautionary Tiers', sections: '§1.3, §4.3, §8.3, Glossary' },
  { entry: 'Hard Problem of Consciousness', sections: 'Abstract, §1.1, §6.1, §8.3' },
  { entry: 'Integrated Information Theory (IIT 4.0) Comparison', sections: '§6.3, §7.2, §7.4, Table 6.2' },
  { entry: 'Landauer–Seifert Finite-Time Erasure', sections: '§2.2, §3.3, §4.2, App. A.2, A.5' },
  { entry: 'Laplacean Observer Standpoint', sections: '§1.2, §8.3, Table 1.1' },
  { entry: 'Localized Compression Locus (Z_S)', sections: 'Abstract, §5.4, §6.3, §7.2, §7.5' },
  { entry: 'Metric Inheritance (g_S = ι^* g_U)', sections: '§5.3, App. A.4' },
  { entry: 'Minimal Phenomenal Experience (Z_0)', sections: '§7.3' },
  { entry: 'Phenomenal vs. Access Overflow (Z_phenom, Z_access)', sections: '§1.1, §4.3, §7.5, §8.2' },
  { entry: 'Philosophical Zombies (1- vs. 2-Conceivability)', sections: '§6.2, Table 6.1' },
  { entry: 'Popperian Falsification Gates (FC1–FC4)', sections: '§1.3, §8.1, Table 8.1, App. A.5' },
  { entry: 'Pre-Reflective Minimal Ipseity', sections: '§5.4, §7.5, Glossary' },
  { entry: 'Qualia as Relational Geodesics', sections: '§2.3, §4.3' },
  { entry: 'Rate-Distortion & Free Energy Duality', sections: '§2.3, §4.1, §8.2, App. A.1, A.3' },
  { entry: 'Resource-Bounded Complexity K_{t,s} (O(t log t))', sections: '§2.1, §3.2, §7.4, App. A.1, A.5' },
  { entry: 'Stateless LLMs vs. Recursive Synthetic Agents', sections: '§1.3, §6.3, §7.2, §8.2, Table 6.1' },
  { entry: 'Substrate Independence vs. Panpsychism', sections: '§1.2, §6.3, §7.2' },
  { entry: 'Theorems 1–3', sections: '§3.2, §4.2, §5.3, App. A.2–A.4' }
];
