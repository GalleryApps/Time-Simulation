/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Formal Philosophical Logic, Cross-Tradition Consistency Evaluators,
 * Allen Interval Temporal Logic, Faithful Functorial Embedding (FFE) Functors, No-Go Theorem 5.1,
 * and 40-Shade Dark Blue / Slate / Muted Blue-Green Color System for Paper 15:
 * "Where or Who Is the Observer? The Observer in Phenomenology,
 *  Quantum Foundations, and Systems Theory" (*Synthese*)
 *
 * Zero DOM dependencies — deterministic logical proofs verified via node:test.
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
  { id: 9, family: 'Slate Blue', name: 'Deep Harbor Slate', hex: '#101D2D', rgb: [16, 29, 45], role: 'Dark figure subpanel & recessed shadow' },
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
  { id: 23, family: 'Deep Sea Blue-Green', name: 'Bathyal Teal', hex: '#13383B', rgb: [19, 56, 59], role: 'Dark-mode interactive witness panel ground' },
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
  { id: 39, family: 'Frost & Mist Slate', name: 'Folio Frost Ice', hex: '#F0F6FA', rgb: [240, 246, 250], role: 'Primary white vector ink on #08182E plates' },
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
  perspectivalImmanence: boolean;   // A1: □(Obs(o) → ∃H_o Situated(o, H_o))
  relationalParity: boolean;        // A2: ∀o,o′ (Overlap(o, o′) → Compat(o, o′) ∧ Equiv_inv(o, o′))
  operationalBoundary: boolean;     // A3: ∀o,x (Discern(o, x) → ∃B_o Sep(B_o, Inside_o, Ext_o))
  asymmetricSelfAffection: boolean; // A4: ∀o (TemporalObs(o) → ∃S_o,I_now (S_o ≥ 0 ∧ Asym(S_o) ∧ |I_now| > 0))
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
    | 'Resolved: Situated Perspective Without Global Privilege'
    | 'Reductio: Archimedean Regress (Objectification Antinomy)'
    | 'Reductio: Solipsistic Privilege (Intersubjective Collapse)'
    | 'Reductio: Unbounded Indistinction (Infinite Boundary Regress)'
    | 'Reductio: Punctual Freeze (Absence of Living Present)';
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
    label: 'Transcendental Phenomenology (§§2–9)',
    exemplars: 'Kant, Husserl, Heidegger, Merleau-Ponty, Henry, Levinas',
    primaryInsight:
      'Any observer constituting an objective manifold cannot appear globally as a simple object inside that same manifold.',
    structuralCorrelate:
      'Local horizon H_o (A1), Paarung concordance Compat(o, o′) (A2), operational demarcation B_o (A3), and pre-objective Urstrom/auto-affection (A4).'
  },
  deconstruction: {
    label: 'Deconstruction & Critique (§§10–15a)',
    exemplars: 'Derrida, Foucault, Lacan, Deleuze, Nancy, Marion',
    primaryInsight:
      'No punctual, self-identical “now” or sovereign unmediated ego exists free of differential traces, extimate splitting, dispositif cuts, and co-original exposure.',
    structuralCorrelate:
      'Non-punctual trace thickness |I_now| > 0 (A4), boundary remainders such as objet petit a outside Inside_o (A3), and co-original plurality (A2).'
  },
  'quantum-foundations': {
    label: 'Quantum Foundations (§§16–27)',
    exemplars: 'Bohr, Von Neumann, Wigner, Everett, Wheeler, Rovelli, QBism, Zurek, Griffiths, Cramer, RBW, FOH',
    primaryInsight:
      'Observation requires a contextual demarcation cut B_o whose placement is movable across perspectives without privileging any single agent.',
    structuralCorrelate:
      'Frame-indexed facts (A1), Cross-Perspective Links Compat(o, o′) (A2), einselected split boundary B_o (A3), and dissipative FOH cycles (A4).'
  },
  'systems-enaction': {
    label: 'Second-Order Systems & Enaction (§§28–33)',
    exemplars: 'Von Foerster, Luhmann, Maturana & Varela, Noë, Metzinger, Dennett',
    primaryInsight:
      'Every observing system constitutes itself via operative closure across an enacted boundary Sep(B_o, Inside_o, Ext_o) that stays invisible from within.',
    structuralCorrelate:
      'Autopoietic Markov-blanket closure (A3), structural coupling & double contingency (A2), transparent PSM (A4), and endogenous niche H_o (A1).'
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
      paradoxName: 'Archimedean Regress',
      reductioFormula: '¬A1 ∧ R_obs ⊢ Rep(o_g, o_g) ∧ ¬Rep(o_g, o_g) → ⊥'
    });
  }
  if (!axioms.relationalParity) {
    missingAxioms.push('A2 (Egalitarian Frame Parity)');
    triggeredReductios.push({
      axiom: 'A2',
      paradoxName: 'Solipsistic Privilege',
      reductioFormula: '¬A2 ⊢ Objective(p) ∧ ¬Objective(p) → ⊥'
    });
  }
  if (!axioms.operationalBoundary) {
    missingAxioms.push('A3 (Operational Demarcation Cut)');
    triggeredReductios.push({
      axiom: 'A3',
      paradoxName: 'Unbounded Indistinction',
      reductioFormula: '¬A3 ⊢ Discern(o, x) ∧ ¬Discern(o, x) → ⊥'
    });
  }
  if (!axioms.asymmetricSelfAffection) {
    missingAxioms.push('A4 (Asymmetric Self-Relation)');
    triggeredReductios.push({
      axiom: 'A4',
      paradoxName: 'Punctual Freeze',
      reductioFormula: '¬A4 ⊢ ChangeObs(o) ∧ ¬ChangeObs(o) → ⊥'
    });
  }

  const count = 4 - missingAxioms.length;
  const violatesStratification = axioms.asymmetricSelfAffection && !axioms.operationalBoundary;
  const stratificationNote = violatesStratification
    ? 'Stratification Warning (A4 ⊢ A3): Asserting temporal mineness S_o ≥ 0 and |I_now| > 0 while denying boundary Sep(B_o, Inside_o, Ext_o) violates stratified presupposition order (Fig. 7.1).'
    : 'Stratification Preserved (A1 ∧ A2 ← A3 ← A4): Epistemic-relational strata support boundary demarcation and temporal self-affection without illicit inversion.';

  let paradoxStatus: PhilosophicalConsistencyAudit['paradoxStatus'] =
    'Resolved: Situated Perspective Without Global Privilege';
  let matchingCountermodel = 'M* Canonical Four-Axiom Model (A1 ∧ A2 ∧ A3 ∧ A4)';
  const formalInferenceChain: string[] = [];

  if (!axioms.perspectivalImmanence) {
    paradoxStatus = 'Reductio: Archimedean Regress (Objectification Antinomy)';
    matchingCountermodel = 'M_~A1 (God’s-Eye Global View Frame · Table 7.2)';
    formalInferenceChain.push(
      '1. [Assumption for Reductio ¬A1] Over varying-domain S4 frame ⟨W, R, D(w)⟩ (blocking Barcan universalism), suppose ∃o_global ∀x Rep(o_global, x) without a situated horizon H_o.'
    );
    formalInferenceChain.push(
      '2. [Transcendental Rule — Kant B131 / Von Neumann / Breuer] ∀o [Rep(o, W) → ∃o′ (Prior(o′, o) ∧ ¬ContainsGlobal(o, o′))].'
    );
    formalInferenceChain.push(
      '3. [Vicious Regress & Diagonal Contradiction] Iterating Universal Instantiation forces an irreflexive ascent o₀ ≺ o₁ ≺ o₂ ≺ …; global self-inclusion yields Rep(o_global, o_global) ∧ ¬Rep(o_global, o_global) → ⊥.'
    );
    formalInferenceChain.push(
      '4. [Conclusion ⊢ A1] By Reductio ad Absurdum and S4 necessitation, □∀o (Obs(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalView(o)]) holds necessarily.'
    );
  } else if (!axioms.relationalParity) {
    paradoxStatus = 'Reductio: Solipsistic Privilege (Intersubjective Collapse)';
    matchingCountermodel = 'M_~A2 (Monopolistic Privileged Frame o* · Table 7.2)';
    formalInferenceChain.push(
      '1. [Assumption for Reductio A1 ∧ ¬A2] Suppose ∃o* ∀o≠o* Privileged(o*) ∧ ¬Equiv_inv(o*, o), granting one ego metaphysical monopoly over truth predicates.'
    );
    formalInferenceChain.push(
      '2. [Rule — Husserl 5th Med. Paarung / Adlam–Rovelli Links] Objective(p) ↔ ∀o,o′ [Overlap(o, o′) → (Compat(o, o′) ∧ Equiv_inv(o, o′))].'
    );
    formalInferenceChain.push(
      '3. [Coherence Collapse] Under ¬A2, cross-frame translation rules vanish; o* cannot distinguish objective p from private stipulation (Objective(p) ∧ ¬Objective(p) → ⊥).'
    );
    formalInferenceChain.push(
      '4. [Conclusion ⊢ A2] By Modus Tollens and Reductio, normative-structural parity Compat(o, o′) ∧ Equiv_inv(o, o′) is mandatory.'
    );
  } else if (!axioms.operationalBoundary) {
    paradoxStatus = 'Reductio: Unbounded Indistinction (Infinite Boundary Regress)';
    matchingCountermodel = 'M_~A3 (Cut-Free Continuum Field · Table 7.2)';
    formalInferenceChain.push(
      '1. [Assumption for Reductio A1 ∧ A2 ∧ ¬A3] Suppose ∃o,x [Discern(o, x) ∧ ¬∃B_o Sep(B_o, Inside_o, Ext_o)] with zero separation buffer.'
    );
    formalInferenceChain.push(
      '2. [Rule — Lemma 35.1 Topological Anti-Continuum / Doplicher–Longo Split Property] ¬∃B_o Sep(B_o, Inside_o, Ext_o) → Inside_o = Continuum(W) → ∀r∈Σ_o [Blur(r, ¬r) ∧ ∀x,y Indistinguishable_o(x, y)].'
    );
    formalInferenceChain.push(
      '3. [Sigma-Algebra Collapse] Discrete memory records Σ_o diffuse globally into ambient noise, yielding Discern(o, x) ∧ ¬Discern(o, x) → ⊥.'
    );
    formalInferenceChain.push(
      '4. [Conclusion ⊢ A3] By Reductio ad Absurdum, every discerning observer maintains a finite boundary Sep(B_o, Inside_o, Ext_o) registering Ext_o via re-entry traces.'
    );
  } else if (!axioms.asymmetricSelfAffection) {
    paradoxStatus = 'Reductio: Punctual Freeze (Absence of Living Present)';
    matchingCountermodel = 'M_~A4 (Zero-Width Reversible Snapshot · Table 7.2)';
    formalInferenceChain.push(
      '1. [Assumption for Reductio A1..A3 ∧ ¬A4] Suppose an observer maintains B_o purely at zero-width instant I₀ = [t, t] with full symmetric shift invariance T_c(S_o) ≡ T_{-c}(S_o).'
    );
    formalInferenceChain.push(
      '2. [Rule — Allen Interval Logic & Henry A4a] ChangeObs(o, A→B) → ∃S_o,I_now [NonNeg(S_o) ∧ Asym(S_o) ∧ Dur(I_now) > 0 ∧ Overlaps(Ret_o, I_now) ∧ Meets(I_now, Prot_o)].'
    );
    formalInferenceChain.push(
      '3. [Degenerate Slice Contradiction] On [t, t], Overlaps(Ret_o, [t, t]) = ∅ and symmetric shift erases mineness polarity, yielding ChangeObs(o) ∧ ¬ChangeObs(o) → ⊥.'
    );
    formalInferenceChain.push(
      '4. [Conclusion ⊢ A4] Asymmetric self-relation S_o ≥ 0 generating a thick living present (|I_now| > 0) is deductively indispensable.'
    );
  } else {
    formalInferenceChain.push(
      '1. [Premise P1 — Varying-Domain S4 A1] □∀o (Obs(o) → ∃H_o [Situated(o, H_o) ∧ ¬GlobalView(o)]), blocking Barcan existential overreach.'
    );
    formalInferenceChain.push(
      '2. [Premise P2 — Structural Covariance A2] ∀o,o′ (Overlap(o, o′) → Compat(o, o′) ∧ Equiv_inv(o, o′)) without metaphysical frame privilege.'
    );
    formalInferenceChain.push(
      '3. [Premise P3 — Stratified Closure A3 ∧ A4] ∀o (TemporalObs(o) → ∃B_o Sep(B_o, Inside_o, Ext_o) ∧ ∃S_o,I_now [Asym(S_o) ∧ |I_now| > 0]).'
    );
    formalInferenceChain.push(
      '4. [Conclusion ⊢ FFE] The Constitutive-Absence Paradox resolves into faithful functorial embeddings across Phenomenology, Quantum Foundations, and Systems Theory.'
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
    traditionResolution: `${profile.exemplars}: ${profile.primaryInsight} Structural alignment: ${profile.structuralCorrelate}`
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
      sharedProblem: 'Internal coherence of observer conditions within tradition',
      deductiveBridge: `A1 ∧ A2 ∧ A3 ∧ A4 ⊢ Faithful reconstruction over signature Σ_Obs for ${p.label}.`,
      unifiedThesis: p.primaryInsight
    };
  }
  const pair = [from, to].sort().join('::');
  switch (pair) {
    case 'deconstruction::phenomenology':
      return {
        from,
        to,
        sharedProblem: 'Can presence coincide with itself in an uncontaminated instantaneous “now”?',
        deductiveBridge: 'Husserlian Bernau Retention–Protention ∧ Derridean Différance ⊢ ¬ZeroWidthInstant([t, t]) (Thick Living Present |I_now| > 0).',
        unifiedThesis:
          'Phenomenology uncovers temporal synthesis via pre-objective Urstrom; deconstruction proves that synthesis presupposes non-instantaneous trace deferral rather than pure punctual self-coincidence.'
      };
    case 'phenomenology::quantum-foundations':
      return {
        from,
        to,
        sharedProblem: 'Why is the observer constitutive of phenomena yet excluded as an intra-worldly object?',
        deductiveBridge: 'Transcendental Apperception Syn(o, R) ∧ Movable Heisenberg–Von Neumann Cut B_o ⊢ Perspectival Immanence (A1 ∧ A3).',
        unifiedThesis:
          'Kant’s Paralogisms and von Neumann’s movable cut express one structural law: a situated perspective H_o cannot objectify the total cut condition generating Rep_o.'
      };
    case 'phenomenology::systems-enaction':
      return {
        from,
        to,
        sharedProblem: 'How does lived embodiment generate stable objectivity without a Cartesian inner theater?',
        deductiveBridge: 'Merleau-Ponty Chiasmic Écart ∧ Autopoietic Operational Closure Sep(B_o, Inside_o, Ext_o) ⊢ Embodied Boundary Coupling (A3 ∧ A4).',
        unifiedThesis:
          'Chiasmic reversibility and biological sense-making show that perspective emerges strictly through recursive boundary coupling between living body and cognitive niche.'
      };
    case 'deconstruction::quantum-foundations':
      return {
        from,
        to,
        sharedProblem: 'Do non-commuting measurements and deferred traces destroy objectivity or prove relational dependence?',
        deductiveBridge: 'Lacan Extimacy ($ / objet a) ∧ Barad–Bohr Agential Cut / Wigner’s Friend ⊢ ¬∃AbsoluteFact ∧ Compat(o, o′) (A1 ∧ A2 ∧ A3).',
        unifiedThesis:
          'Both traditions prove via non-commutativity and movable dispositifs that every finite cut produces an excluded remainder outside the local record.'
      };
    case 'deconstruction::systems-enaction':
      return {
        from,
        to,
        sharedProblem: 'Why is the act of observing structurally blind to its own founding distinction?',
        deductiveBridge: 'Derridean Trace & Autoimmunity ∧ Luhmann Unmarked Exterior Re-Entry ⊢ Second-Order Cut Shift (A3).',
        unifiedThesis:
          'Every distinction marks an inside by leaving B_o unmarked; only second-order re-entry perturbations or counterfactual sensorimotor exploration reveal that prior cut.'
      };
    default:
      return {
        from,
        to,
        sharedProblem: 'What rigorously separates a genuine observer from a passive inanimate detector?',
        deductiveBridge: 'First Observer Autonomy (IGUS) ∧ Autopoietic Markov-Blanket Closure ⊢ Dissipative Regulatory Cycle (A3 ∧ A4).',
        unifiedThesis:
          'Unlike passive transducers undergoing improper decoherence mixtures, First Observers actively export entropy across B_o to sustain asymmetric memory records over time.'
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
    'A positive primal impression exists, yet retention overlap or protentional anticipation vanishes, severing continuous synthesis across the living present.';

  if (isZeroWidthDegenerate) {
    bandClassification = 'Zero-Width Slice [t, t] (Temporal Freeze · ¬A4 Reductio)';
    diagnosis =
      'Punctual instant collapse (|I_now| = 0 ms): Overlaps(I_ret, [t, t]) = ∅ and Meets([t, t], I_prot) loses finite succession width, reproducing Zeno-style temporal freeze.';
  } else if (isCoherentTemporalObservation) {
    if (totalHorizonMs >= 100 && totalHorizonMs <= 3000) {
      bandClassification = 'Varela–Pöppel Thick Present Band (100–3000 ms · A4 Satisfied)';
      diagnosis =
        'Overlaps(I_ret, I_now) and Meets(I_now, I_prot) jointly bind neural integration inside the ~100–3000 ms Temporal Binding Window without collapsing into a zero-width instant.';
    } else if (totalHorizonMs < 100) {
      bandClassification = 'Sub-Threshold Micro-Switch (< 100 ms · Pre-Conscious τ_min Band)';
      diagnosis =
        'Structurally connected Allen intervals inside the forced-choice sensory order range (τ_min ≈ 20–100 ms), below full phenomenological Temporal Binding Window integration.';
    } else {
      bandClassification = 'Extended Narrative Horizon (> 3000 ms · Secondary Memory Coupling)';
      diagnosis =
        'Allen succession holds continuously beyond the ~3000 ms primary binding window by recruiting working-memory / narrative retention scaffolding.';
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
        targetSignature: 'Σ_Obs (Many-Sorted Hybrid S4 Observer Category)',
        objectsDefinition: 'Ob(Phen) = ⟨(M, ≺_H), H_o, B_act, I_ret-now-prot⟩ (Situated intentional horizons)',
        morphismsDefinition: 'Hom(Phen): Horizon-preserving phenomenological reductions & Paarung concordance maps τ : o₁ → o₂',
        axiomMappings: [
          { axiom: 'A1', imageText: 'Transcendental apperception & unthematized horizon H_o ↦ ¬GlobalView(o)' },
          { axiom: 'A2', imageText: 'Husserlian Paarung & intersubjective constitution ↦ Equiv_inv(o₁, o₂)' },
          { axiom: 'A3', imageText: 'Noetic-noematic intentional cut & Flesh écart ↦ Sep(B_o, Inside_o, Ext_o)' },
          { axiom: 'A4', imageText: 'Henry auto-affection & Husserlian Urstrom ↦ Asym(S_o) ∧ Dur(I_now) > 0' }
        ],
        functorLaws: [
          'Identity: F_Phen(id_o) = id_{F_Phen(o)} (Epoché idempotence)',
          'Composition: F_Phen(g ∘ f) = F_Phen(g) ∘ F_Phen(f) across nested passive syntheses'
        ],
        anomalousBoundaryNotes:
          'Derridean différance and Marion’s saturated phenomenon operate at the limit boundary where A4a auto-affection resists full objectifying reflection without falsifying A1–A4.'
      };
    case 'Quant':
      return {
        sourceCategory: 'Quant',
        functorName: 'F_Quant : Quant → Σ_Obs',
        targetSignature: 'Σ_Obs (Many-Sorted Hybrid S4 Observer Category)',
        objectsDefinition: 'Ob(Quant) = ⟨A(O), B_cut, ρ_S|o, ε_split⟩ (Local algebraic contexts & split collars)',
        morphismsDefinition: 'Hom(Quant): Covariant CPTP transition & Adlam–Rovelli cross-perspective link maps T_{o₁→o₂}',
        axiomMappings: [
          { axiom: 'A1', imageText: 'Relativized quantum state ρ_S|o (Breuer theorem) ↦ Situated(o, H_o)' },
          { axiom: 'A2', imageText: 'Cross-Perspective Links & ΔP_TV = 0 covariance ↦ Compat(o₁, o₂)' },
          { axiom: 'A3', imageText: 'Doplicher–Longo split M(O₁) ⊊ N ⊊ M(O₂)′ & einselection ↦ Sep(B_o, Inside_o, Ext_o)' },
          { axiom: 'A4', imageText: 'IGUS / First Observer dissipative entropy export ↦ S_o ≥ 0 ∧ Asym(S_o)' }
        ],
        functorLaws: [
          'Identity: F_Quant(id_{A(O)}) = id_{Σ_Obs} (Frame covariance reflexivity)',
          'Composition: F_Quant(T₂ ∘ T₁) = F_Quant(T₂) ∘ F_Quant(T₁) modulo Type I split factorization'
        ],
        anomalousBoundaryNotes:
          'QBist radical subjectivity and Copenhagen classical-boundary stipulations are partial projections highlighting A1/A3 while leaving inter-agent bridge rules under-specified.'
      };
    case 'Sys':
      return {
        sourceCategory: 'Sys',
        functorName: 'F_Sys : Sys → Σ_Obs',
        targetSignature: 'Σ_Obs (Many-Sorted Hybrid S4 Observer Category)',
        objectsDefinition: 'Ob(Sys) = ⟨(Ω_int, B_o, Ω_ext), Φ_closure, τ_TBW⟩ (Autopoietic & Markov-blanket systems)',
        morphismsDefinition: 'Hom(Sys): Structural coupling & second-order distinction re-entry morphisms σ : Σ₁ → Σ₂',
        axiomMappings: [
          { axiom: 'A1', imageText: 'Luhmannian blind spot & second-order observation ↦ ¬GlobalView(o)' },
          { axiom: 'A2', imageText: 'Double contingency & structural coupling ↦ Equiv_inv(o₁, o₂)' },
          { axiom: 'A3', imageText: 'Autopoietic membrane & Markov blanket B_o ↦ Sep(B_o, Inside_o, Ext_o)' },
          { axiom: 'A4', imageText: 'Varela–Pöppel 100–3000 ms binding & negentropy loop ↦ Asym(S_o) ∧ |I_now| > 0' }
        ],
        functorLaws: [
          'Identity: F_Sys(id_Σ) = id_{F_Sys(Σ)} (Recursive autopoietic homeostatic invariance)',
          'Composition: F_Sys(σ₂ ∘ σ₁) = F_Sys(σ₂) ∘ F_Sys(σ₁) across sensorimotor re-entry loops'
        ],
        anomalousBoundaryNotes:
          'Strict behaviorist or eliminativist sub-positions (e.g., hyper-deflationary Dennett readings) challenge A4a intrinsic mineness while preserving A1–A3 functional closure.'
      };
  }
}

export const evaluateFfeFunctor = evaluateSitFunctor;

export interface NoGoTheorem51Audit {
  channelFidelity: number;
  crossCutVisibility: number;
  statisticalLowerBound: number;
  twoQubitTraceDistance: number;
  statisticalClauseTriggered: boolean;
  deterministicSatisfied: boolean;
  doplicherLongoSplitRequired: boolean;
  noSignallingHoldsOnMarginals: boolean;
  verdict: string;
}

export function evaluateNoGoTheorem51(
  channelFidelity: number,
  crossCutVisibility: number
): NoGoTheorem51Audit {
  const f = Math.min(1, Math.max(0, channelFidelity));
  const v = Math.min(1, Math.max(0, crossCutVisibility));
  const statisticalLowerBound = f > 0.5 ? Math.max(0, 2 * f - 1) : 0;
  const twoQubitTraceDistance = statisticalLowerBound;
  const statisticalClauseTriggered = f > 0.5;
  const deterministicSatisfied = f >= 1.0 - 1e-9 && v <= 0.05;
  const doplicherLongoSplitRequired = statisticalClauseTriggered;
  const noSignallingHoldsOnMarginals = true;

  let verdict: string;
  if (deterministicSatisfied) {
    verdict =
      'Deterministic Clause Triggered (r = m, F = 1.00): Global unitary reconstruction across both observers vanishes (V_coh → 0), enforcing a Type I Doplicher–Longo split cut separating internal records from external environment.';
  } else if (statisticalClauseTriggered) {
    verdict =
      `Statistical Clause Triggered (F = ${f.toFixed(2)} > 1/2): By the Fidelity Lemma, P(r = m) ≥ ${statisticalLowerBound.toFixed(3)}, bounding cross-cut superobserver coherence V_coh ≤ ${(2 * Math.sqrt(f * (1 - f))).toFixed(3)} and requiring an operational split boundary.`;
  } else {
    verdict =
      'Null Signalling Regime (F ≤ 1/2): Channel carries zero reliable message readout (P(r = m) lower bound = 0); note the Converse Fallacy guard—V_coh = 0 can occur from purely classical dephasing without message encoding.';
  }

  return {
    channelFidelity: f,
    crossCutVisibility: v,
    statisticalLowerBound,
    twoQubitTraceDistance,
    statisticalClauseTriggered,
    deterministicSatisfied,
    doplicherLongoSplitRequired,
    noSignallingHoldsOnMarginals,
    verdict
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
