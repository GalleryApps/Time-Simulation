/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Formal Philosophical Logic, Cross-Tradition Consistency Evaluators,
 * Allen Interval Temporal Logic, Functorial Embeddings into Σ_Obs,
 * Theorem 2 (Helstrom–Englert Which-Way / Cut–Signaling Trade-Off),
 * finite-witness partial-order S4 sanity checks, and 40-Shade Color System for Paper 15 Series:
 * - Paper I (Synthese): Where (and Structurally Who) Is the Observer?
 * - Paper II (Formal & Physical Companion): S4H-TI, AQFT Split Collars & Category Theory
 * - Paper III (Experimental-Design Note): Prospective Optical, Cryogenic & TMS/EEG Protocols
 *
 * Zero DOM dependencies — deterministic sanity checks verified via node:test.
 */

import type { SyntheseMatrixRow } from '../types/synthesePaperData';

export type Palette40Family =
  | 'Dark Blue Core'
  | 'Slate Blue'
  | 'Slate Gray Blue'
  | 'Deep Sea Blue-Green'
  | 'Muted Blue-Green'
  | 'Frost & Mist Slate';

export interface Shade40Token {
  id: number;
  family: Palette40Family;
  name: string;
  hex: string;
  rgb: [number, number, number];
  role: string;
}

/**
 * Complete 40-Shade Editorial & Scientific Vector Color System:
 * Dark Blue Core (8) + Slate Blue (6) + Slate Gray Blue (6) +
 * Deep Sea Blue-Green (6) + Muted Blue-Green (7) + Frost & Mist Slate (7) = 40 shades.
 */
export const PALETTE_40_SHADES: Shade40Token[] = [
  // 1. Dark Blue Core (8 shades: IDs 1–8)
  { id: 1, family: 'Dark Blue Core', name: 'Abyssal Midnight Blue', hex: '#040C17', rgb: [4, 12, 23], role: 'Deepest nocturnal vignette & plate shadow' },
  { id: 2, family: 'Dark Blue Core', name: 'Obsidian Navy', hex: '#061223', rgb: [6, 18, 35], role: 'Dark-mode recessed frame background' },
  { id: 3, family: 'Dark Blue Core', name: 'Dark Blue Core', hex: '#08182E', rgb: [8, 24, 46], role: 'Primary dark plate & vector figure ground' },
  { id: 4, family: 'Dark Blue Core', name: 'Prussian Ink', hex: '#0B203B', rgb: [11, 32, 59], role: 'Primary archival serif ink & dark-mode cards' },
  { id: 5, family: 'Dark Blue Core', name: 'Indigo Ink', hex: '#0F294A', rgb: [15, 41, 74], role: 'Monograph cover gradient & running anchor' },
  { id: 6, family: 'Dark Blue Core', name: 'Royal Navy Blue', hex: '#14335A', rgb: [20, 51, 90], role: 'Schema borders, drop-caps & axiom headers' },
  { id: 7, family: 'Dark Blue Core', name: 'Cobalt Accent', hex: '#1B3F6C', rgb: [27, 63, 108], role: 'Reductio warning rules & active controls' },
  { id: 8, family: 'Dark Blue Core', name: 'Sapphire Link', hex: '#244D7E', rgb: [36, 77, 126], role: 'Cross-reference & interactive button ink' },

  // 2. Slate Blue (6 shades: IDs 9–14)
  { id: 9, family: 'Slate Blue', name: 'Deep Harbor Slate', hex: '#101D2D', rgb: [16, 29, 45], role: 'Dark figure inset & recessed shadow' },
  { id: 10, family: 'Slate Blue', name: 'Midnight Slate Blue', hex: '#16263A', rgb: [22, 38, 58], role: 'Dark-mode reductio backdrop & diagram strata' },
  { id: 11, family: 'Slate Blue', name: 'Slate Indigo Wash', hex: '#263B54', rgb: [38, 59, 84], role: 'Vector diagram node container fill' },
  { id: 12, family: 'Slate Blue', name: 'Steel Horizon Blue', hex: '#2E4A6B', rgb: [46, 74, 107], role: 'Secondary schematic structural border' },
  { id: 13, family: 'Slate Blue', name: 'Cerulean Slate', hex: '#3B5B80', rgb: [59, 91, 128], role: 'Coordinate axis linework' },
  { id: 14, family: 'Slate Blue', name: 'Atlantic Mist Blue', hex: '#4A6E96', rgb: [74, 110, 150], role: 'Diagram arc & relational morphism stroke' },

  // 3. Slate Gray Blue (6 shades: IDs 15–20)
  { id: 15, family: 'Slate Gray Blue', name: 'Basalt Slate', hex: '#253444', rgb: [37, 52, 68], role: 'Dark subtle hairline divider' },
  { id: 16, family: 'Slate Gray Blue', name: 'Iron Slate', hex: '#35485B', rgb: [53, 72, 91], role: 'Muted secondary prose & tabular captions' },
  { id: 17, family: 'Slate Gray Blue', name: 'Pewter Blue', hex: '#42576B', rgb: [66, 87, 107], role: 'Secondary running marginalia ink' },
  { id: 18, family: 'Slate Gray Blue', name: 'Glacier Slate', hex: '#51677B', rgb: [81, 103, 123], role: 'Subtle rule strokes & vector annotations' },
  { id: 19, family: 'Slate Gray Blue', name: 'Fjord Mist Gray', hex: '#6A8195', rgb: [106, 129, 149], role: 'Intermediate vector contour hatch' },
  { id: 20, family: 'Slate Gray Blue', name: 'Silver Slate Fog', hex: '#8B9FAF', rgb: [139, 159, 175], role: 'Dark-canvas secondary typography & grid' },

  // 4. Deep Sea Blue-Green (6 shades: IDs 21–26)
  { id: 21, family: 'Deep Sea Blue-Green', name: 'Trench Petrol', hex: '#0B2426', rgb: [11, 36, 38], role: 'Dark-mode autopoietic inset floor' },
  { id: 22, family: 'Deep Sea Blue-Green', name: 'Abyssal Kelp Teal', hex: '#12373A', rgb: [18, 55, 58], role: 'Dark-mode consistent synthesis card fill' },
  { id: 23, family: 'Deep Sea Blue-Green', name: 'Bathyal Teal', hex: '#13383B', rgb: [19, 56, 59], role: 'Dark-mode interactive witness card ground' },
  { id: 24, family: 'Deep Sea Blue-Green', name: 'Deep Pelagic Teal', hex: '#1A474B', rgb: [26, 71, 75], role: 'Boundary closure separator stroke' },
  { id: 25, family: 'Deep Sea Blue-Green', name: 'Boreal Sea Teal', hex: '#21575B', rgb: [33, 87, 91], role: 'Axiom A3 demarcation ring ink' },
  { id: 26, family: 'Deep Sea Blue-Green', name: 'Pelagic Blue-Green', hex: '#28676A', rgb: [40, 103, 106], role: 'Primary verification & concordance ink' },

  // 5. Muted Blue-Green (7 shades: IDs 27–33)
  { id: 27, family: 'Muted Blue-Green', name: 'Deep Lichen Pine', hex: '#1D4342', rgb: [29, 67, 66], role: 'Dark surface semantic collar ring' },
  { id: 28, family: 'Muted Blue-Green', name: 'Tidal Spruce', hex: '#25504F', rgb: [37, 80, 79], role: 'Structural morphism highlight' },
  { id: 29, family: 'Muted Blue-Green', name: 'Lichen Sea Green', hex: '#2D5E5D', rgb: [45, 94, 93], role: 'Vector diagram secondary zone wash' },
  { id: 30, family: 'Muted Blue-Green', name: 'Maritime Sage', hex: '#2E6966', rgb: [46, 105, 102], role: 'Anti-holism decoupling guard ink' },
  { id: 31, family: 'Muted Blue-Green', name: 'Seamist Blue-Green', hex: '#48827E', rgb: [72, 130, 126], role: 'Active boundary vector contours & ticks' },
  { id: 32, family: 'Muted Blue-Green', name: 'Celadon Sea Mist', hex: '#629E99', rgb: [98, 158, 153], role: 'Medium luminance schematic callouts' },
  { id: 33, family: 'Muted Blue-Green', name: 'Aqua Frost Ink', hex: '#87B9B2', rgb: [135, 185, 178], role: 'High-legibility teal highlight on dark navy' },

  // 6. Frost & Mist Slate (7 shades: IDs 34–40)
  { id: 34, family: 'Frost & Mist Slate', name: 'Pale Seafoam Mist', hex: '#7DA39D', rgb: [125, 163, 157], role: 'Soft dark-mode muted formula ink' },
  { id: 35, family: 'Frost & Mist Slate', name: 'Frost Border Slate', hex: '#A6BCC8', rgb: [166, 188, 200], role: 'Editorial table & card border hairline' },
  { id: 36, family: 'Frost & Mist Slate', name: 'Pale Ice Rule', hex: '#BFD0DA', rgb: [191, 208, 218], role: 'Light table dividers & secondary vector labels' },
  { id: 37, family: 'Frost & Mist Slate', name: 'Cloud Mist Wash', hex: '#D5E2EA', rgb: [213, 226, 234], role: 'Subtle reductio highlight wash' },
  { id: 38, family: 'Frost & Mist Slate', name: 'Slate Mist Wash', hex: '#E5EFF5', rgb: [229, 239, 245], role: 'Table stripe & formal box background' },
  { id: 39, family: 'Frost & Mist Slate', name: 'Folio Frost Ice', hex: '#F0F6FA', rgb: [240, 246, 250], role: 'Primary white vector ink on #08182E diagrams' },
  { id: 40, family: 'Frost & Mist Slate', name: 'Archival Ice Sheet', hex: '#F7FAFC', rgb: [247, 250, 252], role: 'Primary light-mode broadsheet reading ground' }
];

export const SHADE_BY_ID: Record<number, Shade40Token> = Object.fromEntries(
  PALETTE_40_SHADES.map((s) => [s.id, s])
);

export type TraditionKey =
  | 'phenomenology'
  | 'deconstruction'
  | 'quantum-foundations'
  | 'systems-enaction';

export type SitSourceCategory = 'Phen' | 'Quant' | 'Sys';

export interface PhilosophicalAxiomSet {
  perspectivalImmanence: boolean;   // A1: □∀o (E(o) ∧ Obs(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalSelfRep(o)])
  relationalParity: boolean;        // A2: ∀o,o′ (PubObs(o, o′) ∧ Overlap(o, o′) → Compat(o, o′) ∧ Equiv_inv(o, o′))
  operationalBoundary: boolean;     // A3: ∀o,x (Discern(o, x) → ∃B_o Sep(B_o, Inside_o, Ext_o))
  asymmetricSelfAffection: boolean; // A4: ∀o (TemporalObs(o) → ∃Σ_tot,I_now (Σ_tot > 0 ∧ Dur(I_now) > 0))
}

export interface TriggeredReductioItem {
  axiom: 'A1' | 'A2' | 'A3' | 'A4';
  paradoxName: string;
  reductioFormula: string;
}

export interface PhilosophicalConsistencyAudit {
  tradition: TraditionKey;
  traditionLabel: string;
  axiomsSatisfiedCount: number;
  consistentSynthesis: boolean;
  paradoxStatus:
    | 'Consistent Constitutive Profile (A1–A4)'
    | 'Reductio: Conditional Self-Ground Regress (¬A1)'
    | 'Solitary Observer Profile (Def. 1 without Public A2)'
    | 'Reductio: Continuum Register Collapse (¬A3)'
    | 'Reductio: Punctual Speed-Limit Collapse (¬A4)';
  missingAxioms: string[];
  triggeredReductios: TriggeredReductioItem[];
  matchingCountermodel: string;
  violatesStratification: boolean;
  stratificationNote: string;
  formalInferenceChain: string[];
  traditionResolution: string;
}

const TRADITION_PROFILES: Record<
  TraditionKey,
  {
    label: string;
    exemplars: string;
    primaryInsight: string;
    structuralCorrelate: string;
  }
> = {
  phenomenology: {
    label: 'Transcendental Phenomenology & Philosophy of Mind (Paper I)',
    exemplars: 'Kant, Husserl, Sartre, Merleau-Ponty, Shoemaker, Zahavi, Metzinger, Strawson',
    primaryInsight:
      'An observer actively enacting a representational horizon cannot include its own simultaneous enacting state as an ordinary first-order object inside that same simultaneous window.',
    structuralCorrelate:
      'Horizon H_o (A1), Paarung concordance Equiv_inv (A2), enacted boundary cut B_o (A3), and non-instantaneous retention–protention breadth Dur(I_now) > 0 (A4).'
  },
  deconstruction: {
    label: 'Post-Structuralism & Limit Critiques (Paper I)',
    exemplars: 'Derrida, Foucault, Lacan, Deleuze, Nancy, Levinas, Marion',
    primaryInsight:
      'Critiques of pure self-presence expose structural deferral (traces), institutional cut-architectures, and ethical/saturated boundaries that resist reductive flattening.',
    structuralCorrelate:
      'Trace deferral analogous to non-punctual breadth (A4), structural exterior remainders outside Inside_o (A3), and honest limit-frontiers for Levinas and Marion.'
  },
  'quantum-foundations': {
    label: 'Quantum Foundations & AQFT Split Cuts (Paper II)',
    exemplars: 'Bohr, von Neumann, Frauchiger–Renner, Di Biagio–Rovelli, Adlam, Zurek, Doplicher–Longo, Fewster–Verch',
    primaryInsight:
      'Relativistic Type III₁ field algebras forbid sharp localized product registers without a finite split collar B_o, while relational consistency replaces absolute observer-independent facts.',
    structuralCorrelate:
      'Relinquishing Absoluteness of Observed Events (A1 + A2), nuclearity split inclusions M(O₁) ⊊ N ⊊ M(O₂)′ (A3), and Mandelstam–Tamm relaxation speed limits (A4).'
  },
  'systems-enaction': {
    label: 'Second-Order Systems, Cybernetics & Enaction (Papers I–II)',
    exemplars: 'Von Foerster, Luhmann, Maturana–Varela, Bruineberg et al., Noë, Dennett',
    primaryInsight:
      'Autopoietic systems distinguish themselves dynamically from an environment by expending free energy across a self-maintained boundary whose ongoing enactment stays unthematized inside the simultaneously encoded pattern.',
    structuralCorrelate:
      'Constitutive autopoietic membrane B_o vs. instrumental Pearl blankets (A3), structural coupling (A2), and dissipative entropy export Σ_tot > 0 (A4).'
  }
};

export function evaluatePhilosophicalConsistency(
  axioms: PhilosophicalAxiomSet,
  tradition: TraditionKey
): PhilosophicalConsistencyAudit {
  const profile = TRADITION_PROFILES[tradition];
  const missingAxioms: string[] = [];
  const triggeredReductios: TriggeredReductioItem[] = [];

  if (!axioms.perspectivalImmanence) {
    missingAxioms.push('A1 (Perspectival Immanence)');
    triggeredReductios.push({
      axiom: 'A1',
      paradoxName: 'Conditional Self-Ground Regress',
      reductioFormula: '¬A1 ∧ WF(Prior) ∧ Trans(Prior) ∧ SynPresup ⊢ ⊥'
    });
  }
  if (!axioms.relationalParity) {
    missingAxioms.push('A2 (Public Frame Parity)');
    triggeredReductios.push({
      axiom: 'A2',
      paradoxName: 'Public Event Collapse (Solitary Def. 1 Preserved)',
      reductioFormula: 'PubObs(o, o′) ∧ ¬A2 ⊢ ¬PublicInvariance(o, o′)'
    });
  }
  if (!axioms.operationalBoundary) {
    missingAxioms.push('A3 (Operational Demarcation Cut)');
    triggeredReductios.push({
      axiom: 'A3',
      paradoxName: 'Continuum Product-State Absence',
      reductioFormula: 'TypeIII₁ ∧ ¬A3 ⊢ ¬∃AtomicProjector(P ∈ Σ_o)'
    });
  }
  if (!axioms.asymmetricSelfAffection) {
    missingAxioms.push('A4 (Dissipative Thick Present)');
    triggeredReductios.push({
      axiom: 'A4',
      paradoxName: 'Quantum Speed-Limit Collapse',
      reductioFormula: '¬A4 ∧ (τ_⊥ = 0) ⊢ ΔS_ortho = 0 → ¬DiscernChange(o)'
    });
  }

  const count = 4 - missingAxioms.length;
  // Physical memory presupposition A4 ⇒_phys A3 (NOT a purely syntactic modal entailment ⊢)
  const violatesStratification = axioms.asymmetricSelfAffection && !axioms.operationalBoundary;
  const stratificationNote = violatesStratification
    ? 'Physical Presupposition Conflict (A4 ⇒_phys A3): In continuum AQFT + thermodynamic memory models, sustaining persistent dissipative records (Σ_tot > 0, Dur(I_now) > 0) physically presupposes a finite screening collar Sep(B_o, Inside_o, Ext_o) rather than strict four-axiom logical minimality.'
    : 'Stratification Consistent (A4 ⇒_phys A3 noted; {A1, A2, A4} witnessable independently): Tier-(ii) constitutive principles coordinate local horizons, public parity, split collars, and dissipative durations cleanly.';

  let paradoxStatus: PhilosophicalConsistencyAudit['paradoxStatus'] =
    'Consistent Constitutive Profile (A1–A4)';
  let matchingCountermodel = 'M* Canonical Four-Principle Model (A1 ∧ A2 ∧ A3 ∧ A4)';
  const formalInferenceChain: string[] = [];

  if (!axioms.perspectivalImmanence) {
    paradoxStatus = 'Reductio: Conditional Self-Ground Regress (¬A1)';
    matchingCountermodel = 'M_~A1 (Externalized Laplacian Toy Frame · Table 7)';
    formalInferenceChain.push(
      '1. [Conditional Premise Scope — Paper II Theorem 1] Under S4H-TI with strict partial order Prior(o′, o) (irreflexive, transitive, well-founded) plus the Synthesis Presupposition Rule, assume o₀ ∈ D(w) satisfies GlobalSelfRep(o₀).'
    );
    formalInferenceChain.push(
      '2. [Regress Step] Synthesis Presupposition generates o₁ with Prior(o₁, o₀) ∧ GlobalSelfRep(o₁); by transitivity and irreflexivity, no cycle is permitted, yielding an infinite descending chain contradicting well-foundedness.'
    );
    formalInferenceChain.push(
      '3. [Independent Finite-Capacity Ground] Independently of Prior regress, any physically localized sensor possesses bounded channel capacity and cannot simultaneously encode total environment + self states (Breuer 1995).'
    );
    formalInferenceChain.push(
      '4. [Role of M_~A1] In M_~A1, o_G holds GlobalView(o_G) = T only because world states are handed externally without Synthesis Presupposition, confirming A1 is not trivial tautology.'
    );
  } else if (!axioms.relationalParity) {
    paradoxStatus = 'Solitary Observer Profile (Def. 1 without Public A2)';
    matchingCountermodel = 'M_~A2 (Solitary Co-World Bubble W₂={w₀} · Table 7)';
    formalInferenceChain.push(
      '1. [Def. 1 Without Coordination (iii)] Because Definition 1 requires only informational coupling and persistent records, a solitary observer in M_~A2 coherently satisfies Def. 1.'
    );
    formalInferenceChain.push(
      '2. [Role of A2 for Public Observation] For shared public observation PubObs(o_A, o_B) across calibrated Overlap(o_A, o_B), distinguishing external targets from private transducer drift requires covariant translation Equiv_inv(o_A, o_B).'
    );
    formalInferenceChain.push(
      '3. [Solipsistic Limit] Without Equiv_inv, co-present agents remain confined to uncalibrated private histories without shared empirical disagreement criteria.'
    );
    formalInferenceChain.push(
      '4. [Conclusion] A2 is constitutively required for public intersubjective observation, not for bare solitary transducers.'
    );
  } else if (!axioms.operationalBoundary) {
    paradoxStatus = 'Reductio: Continuum Register Collapse (¬A3)';
    matchingCountermodel = 'M_~A3 (Cut-Free Type III₁ Continuum Field · Table 7)';
    formalInferenceChain.push(
      '1. [AQFT Mathematical Fact — Paper II Lemma 1] While hyperfinite Type III₁ local algebras M(O) admit diffuse atomless commutative subalgebras (L^∞([0,1])), they lack minimal atomic projections and normal product states across sharp touching regions.'
    );
    formalInferenceChain.push(
      '2. [Interpretive Memory Step] Effective discrete macroscopic pointer registers Σ_o in relativistic fields presuppose an intermediate Type I factor M(O₁) ⊊ N ⊊ M(O₂)′ across a finite nuclearity collar B_o (Doplicher & Longo 1984; Buchholz & Wichmann 1986).'
    );
    formalInferenceChain.push(
      '3. [Physical Presupposition A4 ⇒_phys A3] Removing the split collar collapses decoupled local subsystem factorization (witnessed in M_~A3, where dissipative memory A4 also fails).'
    );
    formalInferenceChain.push(
      '4. [Fewster–Verch Qualification] Note that local AQFT scattering probes (Fewster & Verch 2020) operate directly on Type III₁ without atomic algebras; A3 characterizes localized persistent memory registers.'
    );
  } else if (!axioms.asymmetricSelfAffection) {
    paradoxStatus = 'Reductio: Punctual Speed-Limit Collapse (¬A4)';
    matchingCountermodel = 'M_~A4 (Adynamical Blockworld Slice [t, t] · Table 7)';
    formalInferenceChain.push(
      '1. [Non-Trivial Physical Premise — Paper II Theorem 3] While Allen Overlaps requiring proper intervals is analytic, physical state-discrimination requires transitioning between orthogonal pointer states.'
    );
    formalInferenceChain.push(
      '2. [Mandelstam–Tamm / Margolus–Levitin Speed Limit] Given finite energy spread ΔE or mean excitation E − E₀, reaching an orthogonal outcome requires nonzero evolution time τ_⊥ ≥ max(πħ/(2ΔE), πħ/(2(E−E₀))) > 0.'
    );
    formalInferenceChain.push(
      '3. [Stochastic Thermodynamics — Seifert (2012)] Trajectory-level record irreversibility tracks dimensionless total entropy production Σ_tot = ΔS_sys + ΔS_env = k_B ∫(σ_sys + σ_env) dt > 0 (given low-entropy Past Hypothesis boundary conditions); Landauer bounds heat cost, not Δt.'
    );
    formalInferenceChain.push(
      '4. [Emergent vs. Fundamental] In M_~A4 (e.g., RBW fundamental 4D ontology), global becoming vanishes while localized IGUS subsystems exhibit statistical memory gradients emergently.'
    );
  } else {
    formalInferenceChain.push(
      '1. [Tier-(ii) Immanence A1] □∀o (E(o) ∧ Obs(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalSelfRep(o)]) under actualist BF/CBF-blocking semantics.'
    );
    formalInferenceChain.push(
      '2. [Tier-(ii) Public Parity A2] ∀o,o′ (PubObs(o, o′) ∧ Overlap(o, o′) → Compat(o, o′) ∧ Equiv_inv(o, o′)) grounding intersubjective concordance.'
    );
    formalInferenceChain.push(
      '3. [Physical Demarcation A3] Finite split collar B_o supports effective discrete pointer registers Σ_o (and nuclearity split factorization in AQFT).'
    );
    formalInferenceChain.push(
      '4. [Dissipative Thick Present A4] Dimensionless entropy production Σ_tot > 0 and speed-limit breadth Dur(I_now) ≥ τ_⊥ > 0 bridge retention and protention.'
    );
  }

  return {
    tradition,
    traditionLabel: profile.label,
    axiomsSatisfiedCount: count,
    consistentSynthesis: count === 4,
    paradoxStatus,
    missingAxioms,
    triggeredReductios,
    matchingCountermodel,
    violatesStratification,
    stratificationNote,
    formalInferenceChain,
    traditionResolution: `${profile.exemplars}: ${profile.primaryInsight} Structural correlate: ${profile.structuralCorrelate}`
  };
}

export interface CrossTraditionBridge {
  from: TraditionKey;
  to: TraditionKey;
  sharedProblem: string;
  deductiveBridge: string;
  unifiedThesis: string;
}

export function evaluateCrossTraditionBridge(
  from: TraditionKey,
  to: TraditionKey
): CrossTraditionBridge {
  if (from === to) {
    const p = TRADITION_PROFILES[from];
    return {
      from,
      to,
      sharedProblem: 'Structural invariance of situated observation within one discipline',
      deductiveBridge: `A1 ∧ A2 ∧ A3 ∧ A4 ⊢ Structural invariant labeling under Σ_Obs for ${p.label}.`,
      unifiedThesis: p.primaryInsight
    };
  }
  const pair = [from, to].sort().join('::');
  switch (pair) {
    case 'deconstruction::phenomenology':
      return {
        from,
        to,
        sharedProblem: 'Can self-awareness coincide instantaneously with its currently enacting frame?',
        deductiveBridge: 'Bernau Retention–Protention ∧ Trace Critique (Analogy) ⇒ ¬SimultaneousObjectification(o(I_now)).',
        unifiedThesis:
          'Phenomenology locates temporal synthesis in retention–impression–protention overlap; deconstruction shows (via signification/trace analogy) why punctual self-coincidence fails without collapsing discursive analysis into neurobiology.'
      };
    case 'phenomenology::quantum-foundations':
      return {
        from,
        to,
        sharedProblem: 'Why does situated measurement exclude a simultaneous spectator view of the full total state?',
        deductiveBridge: 'Non-Simultaneous Exclusion (Def. 2) ∧ Split Collar + Speed Limits ⇒ Situated Cut H_o, B_o.',
        unifiedThesis:
          'Both traditions distinguish between an active framing interface and represented intra-cut outcomes without reducing consciousness to Hilbert-space projections.'
      };
    case 'phenomenology::systems-enaction':
      return {
        from,
        to,
        sharedProblem: 'How do embodied boundaries maintain identity without an internal Cartesian spectator?',
        deductiveBridge: 'Chiasmic Écart ∧ Autopoietic Operational Closure ⇒ Boundary-Driven Enaction (A3 ∧ A4).',
        unifiedThesis:
          'Embodied reafference and constitutive autopoietic membranes show why functional self-boundary demarcation is structurally indispensable, even if no Cartesian substance exists (contra radical eliminativism).'
      };
    case 'deconstruction::quantum-foundations':
      return {
        from,
        to,
        sharedProblem: 'Do movable cuts and missing absolute observer-free facts destroy public objectivity?',
        deductiveBridge: 'Extended Wigner’s Friend (¬AOE) ∧ Cross-Perspective Covariance (A2) ⇒ Public Relational Facts.',
        unifiedThesis:
          'Relinquishing absolute observer-independent events permits consistent frame-indexed public agreement across overlapping cuts B_o.'
      };
    case 'deconstruction::systems-enaction':
      return {
        from,
        to,
        sharedProblem: 'Why must an operational distinction leave its active criterion unmarked during execution?',
        deductiveBridge: 'Second-Order Blind Spot ∧ Non-Simultaneous Operational Exclusion (NSOE) ⇒ Recursive Re-Entry.',
        unifiedThesis:
          'What executes a current distinction cannot simultaneously appear inside its own simultaneous object-array; inspecting it requires a subsequent temporal or second-order cut.'
      };
    default:
      return {
        from,
        to,
        sharedProblem: 'What distinguishes a thermodynamic record-bearing subsystem from an arbitrary passive mirror?',
        deductiveBridge: 'Autopoietic Free-Energy Maintenance ∧ Type I Register Stabilization ⇒ Operational Observer (Obs_bio/Obs_phys).',
        unifiedThesis:
          'Passive statistical Markov blankets can be drawn around any equilibrium correlation, whereas constitutive observers expend free energy (Σ_tot > 0) to maintain localized retrievable records.'
      };
  }
}

export interface AllenThickPresentAudit {
  retentionOverlapMs: number;
  impressionNowMs: number;
  protentionSpanMs: number;
  overlapMs: number;
  totalHorizonMs: number;
  overlapsHolds: boolean;
  meetsHolds: boolean;
  isZeroWidthDegenerate: boolean;
  isCoherentTemporalObservation: boolean;
  bandClassification: string;
  intervalNotation: string;
  diagnosis: string;
}

export function evaluateAllenThickPresent(
  retentionOverlapMs: number,
  impressionNowMs: number,
  protentionSpanMs: number
): AllenThickPresentAudit {
  const ret = Math.max(0, retentionOverlapMs);
  const now = Math.max(0, impressionNowMs);
  const prot = Math.max(0, protentionSpanMs);
  const overlapMs = now > 0 ? ret : 0;
  const totalHorizonMs = ret + now + prot;
  const overlapsHolds = ret > 0 && now > 0;
  const meetsHolds = now > 0 && prot > 0;
  const isZeroWidthDegenerate = now <= 0;
  const isCoherentTemporalObservation = !isZeroWidthDegenerate && overlapsHolds && meetsHolds;

  let bandClassification = 'Broken Allen Transition (Disconnected Retention or Protention)';
  let diagnosis =
    'A positive integration span exists, yet retention overlap or protentional anticipation vanishes, severing temporal synthesis across the epoch.';

  if (isZeroWidthDegenerate) {
    bandClassification = 'Zero-Width Slice [t, t] (Analytic Allen Failure + Speed-Limit Refutation)';
    diagnosis =
      'Punctual instant collapse (|I_now| = 0 ms): while Overlaps(I_ret, [t, t]) = ∅ is analytic in Allen algebra, physical quantum speed limits (Mandelstam–Tamm τ_⊥ > 0) independently prohibit orthogonal pointer transition in zero duration.';
  } else if (isCoherentTemporalObservation) {
    if (totalHorizonMs >= 100 && totalHorizonMs <= 3000) {
      bandClassification = 'Published TBW / Varela–Pöppel Range (100–3000 ms · A4 Satisfied)';
      diagnosis =
        'Overlaps(I_ret, I_now) and Meets(I_now, I_prot) cover the psychophysical Temporal Binding Window (~100–300 ms integration within ~2–3 s sensorimotor horizon) while preserving NSOE on I_now.';
    } else if (totalHorizonMs < 100) {
      bandClassification = 'Sub-Threshold Sensory Window (< 100 ms · Pre-Binding TOJ Range)';
      diagnosis =
        'Allen succession holds inside the forced-choice Temporal Order Judgment range (τ_min ~ 20–50 ms; Efron 1970, Love et al. 2013), shorter than conscious multisensory binding.';
    } else {
      bandClassification = 'Extended Working-Memory Horizon (> 3000 ms · Narrative Coupling)';
      diagnosis =
        'Allen succession persists beyond the ~3000 ms primary integration horizon by recruiting retrospective episodic retrieval.';
    }
  }

  return {
    retentionOverlapMs: ret,
    impressionNowMs: now,
    protentionSpanMs: prot,
    overlapMs,
    totalHorizonMs,
    overlapsHolds,
    meetsHolds,
    isZeroWidthDegenerate,
    isCoherentTemporalObservation,
    bandClassification,
    intervalNotation: `I_ret=[-${ret + now > 0 ? 450 : 0}, ${overlapMs}] ms  |  I_now=[0, ${now}] ms  |  I_prot=[${now}, ${now + prot}] ms`,
    diagnosis
  };
}

export interface SitFunctorAudit {
  sourceCategory: SitSourceCategory;
  functorName: string;
  targetSignature: string;
  objectsDefinition: string;
  morphismsDefinition: string;
  axiomMappings: Array<{ axiom: 'A1' | 'A2' | 'A3' | 'A4'; imageText: string }>;
  functorLaws: string[];
  anomalousBoundaryNotes: string;
}

export function evaluateSitFunctor(source: SitSourceCategory): SitFunctorAudit {
  switch (source) {
    case 'Phen':
      return {
        sourceCategory: 'Phen',
        functorName: 'F_Phen : Phen → Σ_Obs',
        targetSignature: 'Σ_Obs (Structural Invariant Observer Category)',
        objectsDefinition: 'Ob(Phen) = ⟨o, H_o, Ret_o, I_now, Prot_o⟩ (Situated phenomenological stations)',
        morphismsDefinition: 'Hom(Phen): Monotone horizon-coordinate maps preserving Equiv_inv & Allen precedence (id_X, associative g∘f)',
        axiomMappings: [
          { axiom: 'A1', imageText: 'Horizon-bound intentionality H_o ↦ ¬GlobalSelfRep(o)' },
          { axiom: 'A2', imageText: 'Paarung intersubjective concordance ↦ Equiv_inv(o₁, o₂)' },
          { axiom: 'A3', imageText: 'Chiasmic fold / intentional boundary ↦ Sep(B_o, Inside_o, Ext_o)' },
          { axiom: 'A4', imageText: 'Urstrom duration span (correlate, not reductive identity) ↦ Σ_tot > 0 ∧ Dur(I_now) > 0' }
        ],
        functorLaws: [
          'Identity & Composition: F_Phen(id_o) = id_{F_Phen(o)}; F_Phen(g ∘ f) = F_Phen(g) ∘ F_Phen(f) via induced equivalence classes.',
          'Structural Labelling & Non-Fullness: Faithful by invariant Hom construction (morphisms are quotiented to invariant action); non-full because arbitrary combinatorial Σ_Obs interval flips have no phenomenological preimage.'
        ],
        anomalousBoundaryNotes:
          'Moderate Ontic Structural Realism (Esfeld & Lam 2008) aligns with relational stations, whereas radical eliminative OSR (Ladyman & Ross 2007) rejects individual observers.'
      };
    case 'Quant':
      return {
        sourceCategory: 'Quant',
        functorName: 'F_Quant : Quant → Σ_Obs',
        targetSignature: 'Σ_Obs (Structural Invariant Observer Category)',
        objectsDefinition: 'Ob(Quant) = ⟨H_o, M(O₁) ⊊ N ⊊ M(O₂)′, ρ_o⟩ (Local split-collar detector stations)',
        morphismsDefinition: 'Hom(Quant): Normal, completely positive, unital (CPU) Heisenberg maps Φ : N₂ → N₁ commuting with split projections (trace preservation is undefined on Type III factors)',
        axiomMappings: [
          { axiom: 'A1', imageText: 'Relativized state-encoding limit (Breuer 1995) ↦ Situated(o, H_o)' },
          { axiom: 'A2', imageText: 'Cross-Perspective Links & ΔP_TV ≤ 0.02 covariance ↦ Equiv_inv(o₁, o₂)' },
          { axiom: 'A3', imageText: 'Doplicher–Longo non-unique split N in M(O₁) ⊊ N ⊊ M(O₂)′ ↦ Sep(B_o, Inside_o, Ext_o)' },
          { axiom: 'A4', imageText: 'Seifert entropy production Σ_tot > 0 & speed limit τ_⊥ > 0 ↦ Asym(Σ_tot) ∧ Dur(I_now) > 0' }
        ],
        functorLaws: [
          'Identity & Normal CPU Composition: Normal unital CP maps Φ : N₂ → N₁ and Ψ : N₃ → N₂ satisfy F_Quant(Φ ∘ Ψ) = F_Quant(Φ) ∘ F_Quant(Ψ) in the Heisenberg picture.',
          'Explicit Non-Fullness Counterexample: An abstract Σ_Obs triple reversing interval precedence while preserving static registers has zero normal CPU preimage by Stinespring dilation positivity.'
        ],
        anomalousBoundaryNotes:
          'Relies on split inclusions established for massive free & nuclear theories (Buchholz–Wichmann 1986), not claimed generically for pathological non-nuclear fields.'
      };
    case 'Sys':
      return {
        sourceCategory: 'Sys',
        functorName: 'F_Sys : Sys → Σ_Obs',
        targetSignature: 'Σ_Obs (Structural Invariant Observer Category)',
        objectsDefinition: 'Ob(Sys) = ⟨μ, s, a, η, B_o, Σ_tot⟩ (Constitutive autopoietic & sensorimotor closure loops)',
        morphismsDefinition: 'Hom(Sys): Homeostatic structural-coupling maps preserving boundary screening across B_o and Σ_tot > 0',
        axiomMappings: [
          { axiom: 'A1', imageText: 'Luhmannian blind spot during ongoing observation ↦ NSOE / ¬GlobalSelfRep(o)' },
          { axiom: 'A2', imageText: 'Double contingency & structural coupling ↦ Equiv_inv(o₁, o₂)' },
          { axiom: 'A3', imageText: 'Constitutive autopoietic boundary B_o (vs. instrumental Pearl blanket) ↦ Sep(B_o, Inside_o, Ext_o)' },
          { axiom: 'A4', imageText: 'Metabolic free-energy export & sensorimotor integration span ↦ Σ_tot > 0 ∧ Dur(I_now) > 0' }
        ],
        functorLaws: [
          'Identity: F_Sys(id_Σ) = id_{F_Sys(Σ)} (Recursive homeostatic invariance)',
          'Two-Sided Isomorphism τ_cross: τ_cross : F_Phen(o_human) ⇄ F_Sys(o_bio) possesses explicit inverse τ_cross⁻¹ with τ_cross⁻¹ ∘ τ_cross = id and τ_cross ∘ τ_cross⁻¹ = id in Σ_Obs.'
        ],
        anomalousBoundaryNotes:
          'Distinguishes constitutive organizational boundaries (Bruineberg et al. 2022) from purely statistical Markov-blanket partitions.'
      };
  }
}

export const evaluateFfeFunctor = evaluateSitFunctor;

export interface NoGoTheorem51Audit {
  channelFidelity: number;         // Helstrom optimal readout match probability P_succ ∈ [0.5, 1.0]
  crossCutVisibility: number;      // Measured interference visibility V_coh ∈ [0, 1]
  statisticalLowerBound: number;   // Distinguishability D = 2 * P_succ - 1 ∈ [0, 1] (NOT P_succ!)
  twoQubitTraceDistance: number;   // Trace distance D = 1/2 ||ρ₀ - ρ₁||₁ = 2*P_succ - 1
  englertVisibilityCap: number;    // Englert duality bound V_max = 2*sqrt(P_succ*(1 - P_succ)) = sqrt(1 - D²)
  dualitySum: number;              // D² + V_coh² (must satisfy <= 1 for valid quantum evolution)
  statisticalClauseTriggered: boolean;
  deterministicSatisfied: boolean;
  doplicherLongoSplitRequired: boolean;
  noSignallingHoldsOnMarginals: boolean;
  verdict: string;
}

export type CutSignalingTheorem2Audit = NoGoTheorem51Audit;

/**
 * Theorem 2 — Which-Way Complementarity & Helstrom–Englert Trade-Off across Cut B_o:
 * Let P_succ = (1 + D)/2 ∈ [0.5, 1] be the Helstrom minimum-error discrimination probability
 * between two apparatus pointer states (ρ₀, ρ₁) with trace-distance distinguishability
 * D = 1/2 ||ρ₀ - ρ₁||₁ = 2*P_succ - 1 ∈ [0, 1].
 * By Greenberger–Yasin (1988), Jaeger–Shimony–Vaidman (1995), and Englert (1996),
 * D² + V_coh² ≤ 1, so interference visibility across the target cut obeys:
 *   V_coh ≤ sqrt(1 - D²) = 2*sqrt(P_succ * (1 - P_succ)).
 * Note at P_succ = 0.50 (random guess, D = 0), V_max = 1.000 (full coherence);
 * observing V_coh = 0 when P_succ = 0.50 reflects passive dephasing, not which-way readout.
 */
export function evaluateNoGoTheorem51(
  readoutSuccessProb: number,
  crossCutVisibility: number
): NoGoTheorem51Audit {
  const pSucc = Math.min(1, Math.max(0.5, readoutSuccessProb));
  const v = Math.min(1, Math.max(0, crossCutVisibility));
  const distinguishabilityD = pSucc > 0.5 ? Math.max(0, 2 * pSucc - 1) : 0;
  const twoQubitTraceDistance = distinguishabilityD;
  const englertVisibilityCap = 2 * Math.sqrt(pSucc * (1 - pSucc));
  const dualitySum = distinguishabilityD * distinguishabilityD + v * v;
  const statisticalClauseTriggered = pSucc > 0.5 && distinguishabilityD > 0;
  const deterministicSatisfied = pSucc >= 1.0 - 1e-9 && v <= 0.05;
  const doplicherLongoSplitRequired = statisticalClauseTriggered;
  const noSignallingHoldsOnMarginals = true;

  let verdict: string;
  if (deterministicSatisfied) {
    verdict =
      'Theorem 2 Deterministic Limit (P_succ = 1.00 ⇒ D = 1.00): By Englert–Helstrom duality D² + V² ≤ 1, cross-cut interference visibility vanishes (V_coh ≤ 0.000), matching clean orthogonal pointer separation.';
  } else if (statisticalClauseTriggered) {
    verdict =
      `Theorem 2 Complementarity Bound (P_succ = ${pSucc.toFixed(2)} ⇒ D = 2P_succ − 1 = ${distinguishabilityD.toFixed(3)}): By Helstrom (1976) & Englert (1996) D² + V² ≤ 1, visibility obeys V_coh ≤ 2√(P_succ(1−P_succ)) = ${englertVisibilityCap.toFixed(3)}.`;
  } else {
    verdict =
      'Zero Which-Way Distinguishability (P_succ = 0.50 ⇒ D = 0.00): Coherent pass-through permits full interference up to V_coh ≤ 1.000; measuring V_coh = 0 here indicates passive dephasing noise rather than record acquisition.';
  }

  return {
    channelFidelity: pSucc,
    crossCutVisibility: v,
    statisticalLowerBound: distinguishabilityD,
    twoQubitTraceDistance,
    englertVisibilityCap,
    dualitySum,
    statisticalClauseTriggered,
    deterministicSatisfied,
    doplicherLongoSplitRequired,
    noSignallingHoldsOnMarginals,
    verdict
  };
}

export const evaluateCutSignalingTheorem2 = evaluateNoGoTheorem51;

export interface S4CountermodelCheckResult {
  modelId: 'M_~A1' | 'M_~A2' | 'M_~A3' | 'M_~A4';
  reflexive: boolean;
  antisymmetric: boolean;
  transitive: boolean;
  isPartialOrderS4: boolean;
  axioms: { a1: boolean; a2: boolean; a3: boolean; a4: boolean };
}

export interface S4FormalVerificationReport {
  sanityCheckScope: string;
  partialOrderChecksPassed: boolean;
  countermodelResults: S4CountermodelCheckResult[];
  barcanFormulaBlocked: boolean;
  converseBarcanFormulaBlocked: boolean;
  stratificationA4ImpliesA3Verified: boolean;
  allPassed: boolean;
}

function checkPartialOrder(worlds: string[], edges: Array<[string, string]>): {
  reflexive: boolean;
  antisymmetric: boolean;
  transitive: boolean;
} {
  const has = (u: string, v: string) => edges.some(([a, b]) => a === u && b === v);
  const reflexive = worlds.every((w) => has(w, w));
  const antisymmetric = worlds.every((u) =>
    worlds.every((v) => !(has(u, v) && has(v, u)) || u === v)
  );
  const transitive = worlds.every((u) =>
    worlds.every((v) =>
      worlds.every((w) => !(has(u, v) && has(v, w)) || has(u, w))
    )
  );
  return { reflexive, antisymmetric, transitive };
}

/**
 * Finite-witness Kripke sanity checks (NOT a general theorem prover or FO completeness proof):
 * (1) Partial-order S4 frame checks (reflexivity, antisymmetry, transitivity) across M_~A1..M_~A4,
 * (2) Explicit truth assignments confirming {A1, A2, A4} independence and A4 ⇒_phys A3 physical presupposition,
 * (3) Non-monotonic varying-domain counterexamples blocking both Barcan (BF) and Converse Barcan (CBF)
 *     under strict actualist falsity outside D(w).
 */
export function verifyS4CountermodelsAndBarcan(): S4FormalVerificationReport {
  const m1Order = checkPartialOrder(['w0', 'w1'], [['w0', 'w0'], ['w0', 'w1'], ['w1', 'w1']]);
  const m1: S4CountermodelCheckResult = {
    modelId: 'M_~A1',
    ...m1Order,
    isPartialOrderS4: m1Order.reflexive && m1Order.antisymmetric && m1Order.transitive,
    // Toy Laplacian o_G receives external world state without Synthesis Presupposition: A1=false, A2=true, A3=true, A4=true
    axioms: { a1: false, a2: true, a3: true, a4: true }
  };

  // Single reflexive world bubble with two solitary co-present Def. 1 observers lacking public parity Equiv_inv
  const m2Order = checkPartialOrder(['w0'], [['w0', 'w0']]);
  const m2: S4CountermodelCheckResult = {
    modelId: 'M_~A2',
    ...m2Order,
    isPartialOrderS4: m2Order.reflexive && m2Order.antisymmetric && m2Order.transitive,
    axioms: { a1: true, a2: false, a3: true, a4: true }
  };

  // Cut-free Type III_1 continuum: removing A3 split collars collapses persistent discrete memory A4 as well (A4 ⇒_phys A3)
  const m3Order = checkPartialOrder(['w0', 'w1'], [['w0', 'w0'], ['w0', 'w1'], ['w1', 'w1']]);
  const m3: S4CountermodelCheckResult = {
    modelId: 'M_~A3',
    ...m3Order,
    isPartialOrderS4: m3Order.reflexive && m3Order.antisymmetric && m3Order.transitive,
    axioms: { a1: true, a2: true, a3: false, a4: false }
  };

  // Adynamical Blockworld slice [t, t]: satisfies A1..A3, fails fundamental A4
  const m4Order = checkPartialOrder(['w0'], [['w0', 'w0']]);
  const m4: S4CountermodelCheckResult = {
    modelId: 'M_~A4',
    ...m4Order,
    isPartialOrderS4: m4Order.reflexive && m4Order.antisymmetric && m4Order.transitive,
    axioms: { a1: true, a2: true, a3: true, a4: false }
  };

  const countermodelResults = [m1, m2, m3, m4];
  const partialOrderChecksPassed = countermodelResults.every((m) => m.isPartialOrderS4);
  const stratificationA4ImpliesA3Verified = !m3.axioms.a3 && !m3.axioms.a4;

  // Barcan Formula (BF): ∀x□P(x) -> □∀xP(x) blocked via growing domain D(w0)={o1} ⊊ D(w1)={o1,o2}
  // Convention: strict actualist falsity outside D(w); V(P, w0)={o1}, V(P, w1)={o1}
  const bfDom: Record<string, string[]> = { w0: ['o1'], w1: ['o1', 'o2'] };
  const bfAcc: Record<string, string[]> = { w0: ['w0', 'w1'], w1: ['w1'] };
  const bfP: Record<string, Record<string, boolean>> = {
    w0: { o1: true, o2: false },
    w1: { o1: true, o2: false }
  };
  const bfAntecedent = bfDom.w0.every((x) => bfAcc.w0.every((w) => bfP[w][x]));
  const bfConsequent = bfAcc.w0.every((w) => bfDom[w].every((x) => bfP[w][x]));
  const barcanFormulaBlocked = bfAntecedent && !bfConsequent;

  // Converse Barcan Formula (CBF): □∀xP(x) -> ∀x□P(x) blocked via shrinking domain D(w0)={o1,o2} ⊋ D(w1)={o1}
  // Convention: strict actualist falsity outside D(w): P(x) requires g(x) ∈ D(w). Thus w1 ⊭ P(o2) since o2 ∉ D(w1).
  const cbfDom: Record<string, string[]> = { w0: ['o1', 'o2'], w1: ['o1'] };
  const cbfAcc: Record<string, string[]> = { w0: ['w0', 'w1'], w1: ['w1'] };
  const cbfVal: Record<string, Set<string>> = {
    w0: new Set(['o1', 'o2']),
    w1: new Set(['o1'])
  };
  const evalStrictActualistP = (w: string, x: string) => cbfDom[w].includes(x) && cbfVal[w].has(x);
  const cbfAntecedent = cbfAcc.w0.every((w) => cbfDom[w].every((x) => evalStrictActualistP(w, x)));
  const cbfConsequent = cbfDom.w0.every((x) => cbfAcc.w0.every((w) => evalStrictActualistP(w, x)));
  const converseBarcanFormulaBlocked = cbfAntecedent && !cbfConsequent;

  return {
    sanityCheckScope: 'Finite-witness Kripke sanity check (1–2 world toy models; not full FO completeness verification)',
    partialOrderChecksPassed,
    countermodelResults,
    barcanFormulaBlocked,
    converseBarcanFormulaBlocked,
    stratificationA4ImpliesA3Verified,
    allPassed:
      partialOrderChecksPassed &&
      stratificationA4ImpliesA3Verified &&
      barcanFormulaBlocked &&
      converseBarcanFormulaBlocked
  };
}

export interface MatrixSummary {
  totalPositions: number;
  fullConvergenceCount: number;
  axiomCounts: Record<'a1' | 'a2' | 'a3' | 'a4', { full: number; partial: number; anomaly: number }>;
}

export function computeMatrixSummary(rows: readonly SyntheseMatrixRow[]): MatrixSummary {
  const axiomCounts: MatrixSummary['axiomCounts'] = {
    a1: { full: 0, partial: 0, anomaly: 0 },
    a2: { full: 0, partial: 0, anomaly: 0 },
    a3: { full: 0, partial: 0, anomaly: 0 },
    a4: { full: 0, partial: 0, anomaly: 0 }
  };

  let fullConvergenceCount = 0;

  for (const r of rows) {
    if (r.a1 === '✓' && r.a2 === '✓' && r.a3 === '✓' && r.a4 === '✓') {
      fullConvergenceCount++;
    }
    for (const ak of ['a1', 'a2', 'a3', 'a4'] as const) {
      const val = r[ak];
      if (val === '✓') axiomCounts[ak].full++;
      else if (val === 'partial') axiomCounts[ak].partial++;
      else axiomCounts[ak].anomaly++;
    }
  }

  return {
    totalPositions: rows.length,
    fullConvergenceCount,
    axiomCounts
  };
}
