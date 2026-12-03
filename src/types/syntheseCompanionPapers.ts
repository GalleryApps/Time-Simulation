/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Companion Manuscripts for the Split Observer-Theory Programme:
 * - Paper II: Formal Logic (S4H-TI), AQFT Split Collars, Which-Way Complementarity & Categories
 * - Paper III: Experimental-Design Note (Proposed Experiments E1–E4 & Dual-Pulse TMS/EEG Protocol)
 */

import {
  filterReferencesForText,
  getPaperOneCorpusText,
  SYNTHESE_INDEPENDENCE_MODELS,
  TABLE_4_0_CUT_TAXONOMY,
  TABLE_6_1_RESOLUTION,
  TABLE_6_2_MODEL_DISCRIMINATION,
  TABLE_7_1_IDENTITY_SYNTHESIS,
  TABLE_8_1_TESTABLE_CORRELATION,
  TABLE_8_4_AUXILIARY_ASSUMPTIONS,
  type SyntheseReference,
  type SyntheseWorkedExample
} from './synthesePaperData';

export type SynthesePaperId = 'paper-1' | 'paper-2' | 'paper-3';

export interface CompanionEquation {
  label: string;
  unicodeHtml: string;
  caption: string;
  plainMeaning: string;
  derivationSteps?: string[];
}

export interface CompanionTheoremBox {
  kind: 'Definition' | 'Proposition' | 'Theorem' | 'Lemma' | 'Corollary' | 'Conjecture';
  number: string;
  title: string;
  statement: string;
  proofSteps: string[];
  sourceNote: string;
}

export interface CompanionSubsection {
  number: string;
  title: string;
  epistemicFocus: string;
  paragraphs: string[];
  equation?: CompanionEquation;
  theoremBox?: CompanionTheoremBox;
  workedExample?: SyntheseWorkedExample;
}

export interface CompanionChapter {
  id: string;
  number: number;
  kicker: string;
  title: string;
  epigraph: string;
  leadSummary: string;
  chapterIntro: string[];
  subsections: CompanionSubsection[];
}

export interface CompanionTypedSymbolRow {
  symbol: string;
  sortAndArity: string;
  semanticRole: string;
  firstDefined: string;
}

export interface CompanionFreeLogicRuleRow {
  ruleName: string;
  schemaOrClause: string;
  domainCondition: string;
}

export interface CompanionQuantumPost2021Row {
  programme: string;
  droppedOrModified: string;
  statusOfCutsAndFacts: string;
  openCostOrChallenge: string;
}

export interface CompanionExperimentSpec {
  id: 'E1' | 'E2' | 'E3' | 'E4';
  title: string;
  platform: string;
  measuredObservables: string;
  quantitativeThreshold: string;
  interpretiveScope: string;
  falsificationOrNull: string;
}

export interface CompanionPaperSpec {
  id: 'paper-2' | 'paper-3';
  shortLabel: string;
  targetVenue: string;
  title: string;
  runningTitle: string;
  subtitle: string;
  estimatedWordCount: string;
  keywords: string[];
  abstract: string[];
  scopeNote: string;
  chapters: CompanionChapter[];
  typedNotation?: CompanionTypedSymbolRow[];
  freeLogicAxioms?: CompanionFreeLogicRuleRow[];
  post2021QuantumTable?: CompanionQuantumPost2021Row[];
  experimentSpecs?: CompanionExperimentSpec[];
  fitchProofLines?: string[];
}

export const PAPER_2_FORMAL_PHYSICS: CompanionPaperSpec = {
  id: 'paper-2',
  shortLabel: 'Paper II · Formal & Physical Apparatus',
  targetVenue: 'Foundations of Physics / Journal of Philosophical Logic (Companion Paper II)',
  title: 'A Modal–Algebraic–Interval Formalism for Situated Observers: Varying-Domain S4H-TI, AQFT Split Collars, Which-Way Complementarity, and Functorial Translation',
  runningTitle: 'Formal & Physical Apparatus for Situated Observers',
  subtitle: 'Companion Formal Logic, Mathematical Physics & Categorical Structure to Paper I',
  estimatedWordCount: '~6,400 words (Chapters 1–5 + Formal Proof Appendix)',
  keywords: [
    'hybrid varying-domain S4',
    'split property AQFT',
    'Helstrom–Englert duality',
    'stochastic thermodynamics',
    'Wigner’s friend'
  ],
  abstract: [
    'This companion paper develops the formal and physical apparatus motivating the philosophical thesis defended in Paper I. First, we specify the varying-domain hybrid modal–interval language S4H-TI under strict actualist falsity outside world domains, isolate why S4 frame axioms alone do not express irreversibility without explicit temporal or hybrid world constraints, correct prior Barcan and Converse Barcan countermodels, prove soundness over partial-order frames, and conjecture completeness only for a restricted propositional finite-domain fragment while retracting first-order decidability. Second, we examine conditional self-reference bounds (Theorem 1 and Breuer’s diagonal limitation), restate cut-readout complementarity strictly as the Greenberger–Yasin / Englert–Helstrom trade-off D² + V² ≤ 1 (Theorem 2), replace dimensional ambiguities in entropy updates with Seifert’s stochastic thermodynamics and Mandelstam–Tamm quantum speed limits (Theorem 3), and exhibit a concrete massive free scalar field split inclusion separating Type III₁ vacuum physics from localized effective Type I memory registers (Lemma 1). Third, we trace step by step how relinquishing Absoluteness of Observed Events accommodates extended Wigner’s-friend theorems alongside post-2021 relational and Everettian accounts, and construct categories Phen, Quant (using normal completely positive unital Heisenberg maps), Sys, and Σ_Obs as structural invariants.'
  ],
  scopeNote:
    'Companion Paper II supplies the technical modal logic, algebraic QFT, quantum information, and category-theoretic details referenced conceptually in Paper I (Synthese). Empirical laboratory designs are isolated in Companion Paper III.',
  chapters: [
    {
      id: 'p2-ch1',
      number: 1,
      kicker: 'Chapter 1 · Syntax, Actualist Semantics & Proof Theory of S4H-TI (§§1–3)',
      title: 'Hybrid Varying-Domain S4 Semantics, Irreversibility, and Free-Logic Rules',
      epigraph: '“A modal formula alone never detects antisymmetry; frame conditions carry what bare syntax omits.” — Semantic Grounding Principle',
      leadSummary: 'States full S4H-TI semantics, actualist E-predicate free logic, strict out-of-domain falsity, explicit BF/CBF countermodels, world-to-timeline coupling, and why FO decidability fails while Soundness holds.',
      chapterIntro: [
        'In Paper I, we distinguished pre-axiomatic observers (**Definition 1**) and non-simultaneous operational exclusion (**Definition 2**) from four proposed **Friedman Tier-(ii)** constitutive principles (**A1–A4**). Companion Paper II formalizes the underlying logic **S4H-TI** cleanly, separating extra-logical frame choices from provable syntactic theorems.'
      ],
      subsections: [
        {
          number: '1',
          title: 'Model Tuple, World–Timeline Coupling, and Strict Actualist Falsity',
          epistemicFocus: 'Exact mathematical definition of every symbol in M = ⟨W, R, U, D, T, τ, Cut, μ, V⟩ and out-of-domain predicate evaluation',
          paragraphs: [
            'A model for **S4H-TI** is a 9-tuple `M = ⟨W, R, U, D, T, τ, Cut, μ, V⟩`. Here `W ≠ ∅` is a set of epistemic–physical states, `R ⊆ W × W` is a **partial order (reflexive, antisymmetric, and transitive)**, `U` is a non-empty outer domain of objects/observer stations, and `D : W → P(U)` assigns an actual world domain `D(w)` at each `w ∈ W`. `(T, ≤)` is a linear timeline with closed intervals `Int(T) = {[t⁻, t⁺] : t⁻ ≤ t⁺}`. Crucially, worlds couple to the timeline via a monotonic anchor `τ : W → Int(T)` such that `wRw′ ⇒ inf τ(w) ≤ inf τ(w′)`.',
            'We define every domain predicate rigorously rather than leaving symbols informal: for `o ∈ D(w)`, `Cut(w, o) = (Inside_o, B_o, Ext_o)` assigns a tripartite spatial partition on a fixed time-slice where `B_o` separates internal state space `Inside_o` from exterior `Ext_o`. Local probability state assignment `μ_{w,o}` restricts to factorizable marginals up to tolerance `ε_split > 0` across `B_o` (**`Sep(B_o, Inside_o, Ext_o)`** holds iff `D_KL(μ_{w,o}|_{Inside ∪ Ext} ‖ μ_{Inside} ⊗ μ_{Ext}) < ε_split`). **`Situated(o, H_o)`** holds iff `H_o ⊊ W × Int(T)` is a proper finite addressable subset representable inside `Inside_o`; **`GlobalSelfRep(o)`** abbreviates `∀w′(wRw′ → RepMap_o(w′) encodes o(w′) faithfully inside Obj(Inside_o(w′)))`; **`Overlap(o, o′)`** holds iff `Ext_o ∩ Ext_{o′}` shares calibrated bidirectional communication links at `τ(w)`; **`Equiv_inv(o, o′)`** holds iff there exists a linear stochastic transition `T` relating posteriors with total variation divergence `ΔP_TV(μ_{o,w}, T_* μ_{o′,w}) ≤ ε_cal`; and **`Discern(o, x)`** holds iff distinct states of `x ∈ Ext_o` induce statistically separable internal states `p ≠ q` in `Inside_o`.',
            'Outside-domain evaluation determines free-logic behavior cleanly (**Fitting & Mendelsohn 1998**). We adopt **Strict Actualist Falsity** for atomic predicates: for any `n`-ary non-logical predicate `P` (including `Situated`, `Discern`, `Equiv_inv`), `M, w, g ⊨ P(t₁, …, t_n)` holds **only if `g(t_k) ∈ D(w)` for every `k ∈ {1, …, n}`** and `⟨g(t₁), …, g(t_n)⟩ ∈ V(P, w)`. Existence `E(x)` holds iff `g(x) ∈ D(w)`, and world-relative identity `x =_w y` holds iff `g(x) = g(y) ∧ g(x) ∈ D(w)`. Note the OSR scope nuance (**Esfeld & Lam 2008; Ladyman & Ross 2007**): elements of `D(w)` denote **relational observer stations** individuated structurally rather than bare primitive haecceities, harmonizing with moderate structural realism while noting radical eliminative OSR rejects individual variables outright.'
          ]
        },
        {
          number: '2',
          title: 'Choice of Modal Base, Irreversibility Syntax, and Free-Logic Axioms',
          epistemicFocus: 'Antisymmetry is not unimodal-definable; adding backward-past ⟨P⟩/hybrid nominals for irreversibility; S4 vs. S4.2/S4.3/LTL/DEL',
          paragraphs: [
            'Two standard technical points from modal correspondence theory (**Blackburn 2001; Areces & ten Cate 2007**) govern **S4H-TI**. First, the unimodal Hilbert system **S4 (`K + T + 4`)** is sound and complete both over arbitrary preorders (including symmetric clusters) and over partial orders; **antisymmetry is not modally definable in unimodal `□/◇`**. Choosing partial-order accessibility `R` is therefore an **extra-logical modeling convention**, not a syntactic consequence of `□`. Whenever irreversibility must be enforced *inside* the object language, hybrid nominals plus an inverse past diamond `⟨P⟩` (for `R⁻¹`) express antisymmetry directly via the axiom schema **`i → ¬◇(¬i ∧ ◇i)`** (or in pure future/past hybrid syntax: **`@_i □(◇i → i)`**, valid on a frame iff `R` is antisymmetric!).',
            'Why extend **S4 + hybrid `@_i / ↓x`** rather than adopting **S4.2**, **S4.3**, **LTL**, or **Dynamic Epistemic Logic (DEL)**? **S4.2** (`◇□φ → □◇φ`) enforces Church–Rosser convergence of all branches, foreclosing incompatible quantum/measurement histories (`Dowker & Kent 1996`); **S4.3** (`□(□φ → ψ) ∨ □(□ψ → φ)`) enforces total linearity, preventing co-existing counterfactual branch evolutions; pure **LTL** fixes a constant global domain of objects along a single clock, failing varying-domain observer emergence/cessation; and bare **DEL** lacks static topological cut and Allen interval predicates. We axiomatize actualist free quantification (**Fitting & Mendelsohn 1998**, Ch. 4–5) via `(UI-E): ∀x φ ∧ E(t) → φ[t/x]`, `(UG-E): (E(x) → φ) ⊢ ∀x φ` (with `x` not free in assumptions), `(E-Nec): E(x) → ∀y (x =_w y → E(y))`, standard hybrid `@_i` distribution/elimination and `↓x` nominal-binding rules, plus qualitative interval composition closure (**Allen 1983**).'
          ],
          equation: {
            label: '(II.1)',
            unicodeHtml: '@<sub>i</sub> □ (◇i → i)  [Antisymmetry via Hybrid Nominal]   ;   ∀x φ ∧ E(t) → φ[t/x]  [Actualist UI-E]',
            caption: 'Hybrid characterization of frame antisymmetry and free-logic actualist instantiation in S4H-TI.',
            plainMeaning: 'Hybrid nominals capture partial-order irreversibility inside syntax while E(t) restricts universal instantiation to actual world domains.'
          }
        },
        {
          number: '3',
          title: 'Clean BF/CBF Countermodels, Soundness Proof, and Decidability Scope',
          epistemicFocus: 'Fixing CBF countermodel under strict actualist falsity; full inductive Soundness; retracting FO decidability and framing completeness carefully',
          paragraphs: [
            'Over **the class of varying-domain (non-monotonic) partial-order frames**, both the **Barcan Formula (`BF`: `∀x□P(x) → □∀xP(x)`)** and the **Converse Barcan Formula (`CBF`: `□∀xP(x) → ∀x□P(x)`)** fail, because some frames expand along `R` and some shrink along `R` (**not** requiring every transition in every frame to do both). For **BF**, let `W = {w₀, w₁}`, `R = {(w₀,w₀), (w₀,w₁), (w₁,w₁)}`, `D(w₀) = {o₁}`, `D(w₁) = {o₁, o₂}`, with `V(P, w₀) = {o₁}` and `V(P, w₁) = {o₁}`. At `w₀`, the sole existing object `o₁` satisfies `P` at both `w₀` and `w₁`, so `w₀ ⊨ ∀x□P(x)`, yet at `w₁` new observer `o₂ ∈ D(w₁)` fails `P(o₂)`, falsifying `w₀ ⊨ □∀xP(x)`. For **CBF**, reverse domain monotonicity cleanly: take `D(w₀) = {o₁, o₂}`, `D(w₁) = {o₁}`, `V(P, w₀) = {o₁, o₂}`, `V(P, w₁) = {o₁}`. At every accessible world (`w₀` and `w₁`), every object *inside that world’s own domain* satisfies `P`, so `w₀ ⊨ □∀xP(x)`. However, for `o₂ ∈ D(w₀)`, at `w₁` we have `o₂ ∉ D(w₁)`, so under **Strict Actualist Falsity**, `w₁ ⊭ P(o₂)`, making `w₀ ⊭ ∀x□P(x)`.',
            'We state the meta-theoretic limits with complete precision (**Theorem 4**): **(1) Soundness** of every syntactic axiom and inference rule of `S4H-TI` over partial-order varying-domain frames holds by structural induction on derivation length (verified explicitly in Appendix A below, without invoking irrelevant interpretive scope caveats). **(2) Decidability is retracted for first-order `S4H-TI`**: varying-domain first-order modal logics combined with hybrid nominals and binder `↓x` are undecidable in full generality (**Areces & ten Cate 2007**); decidability holds **solely** for the **propositional, bounded-finite-domain, ORD-Horn interval restriction `S4H-TI_fin^prop`** (**Nebel & Bürckert 1995**). **(3) Completeness** of full first-order `S4H-TI` over partial-order split-interval frames remains an **Open Conjecture** rather than an established corollary of ORD-Horn constraint satisfaction.'
          ],
          theoremBox: {
            kind: 'Theorem',
            number: '4',
            title: 'Soundness of S4H-TI and Decidability Restriction',
            statement: 'Every theorem derivable in S4H-TI is valid across all partial-order varying-domain split-interval models; decidability holds for the bounded-domain propositional ORD-Horn fragment S4H-TI_fin^prop, while general first-order completeness remains open (Conjecture 1).',
            proofSteps: [
              '1. Soundness (Base & Modal): Atomic truth, reflexivity of R (validating □φ → φ), and transitivity of R (validating □φ → □□φ) hold for all assignments g.',
              '2. Soundness (Free Logic & Hybrid): (UI-E) holds because E(t) ensures g(t) ∈ D(w), matching the domain restriction of ∀x; @-rules hold since V(i) = {w_i} is world-invariant; @_i□(◇i → i) holds because R is antisymmetric.',
              '3. Decidability Boundary: Adding unbounded first-order quantification with ↓x encodes Turing computations (undecidable); fixing finite constant bound |U| ≤ N reduces modal checks to finite PSPACE tableau plus polynomial ORD-Horn Allen closure.'
            ],
            sourceNote: 'Fitting & Mendelsohn (1998); Blackburn (2001); Areces & ten Cate (2007); Nebel & Bürckert (1995).'
          }
        }
      ]
    },
    {
      id: 'p2-ch2',
      number: 2,
      kicker: 'Chapter 2 · Conditional Self-Reference Theorems & AQFT Split Collars (§§4–6)',
      title: 'Theorems 1–2, Breuer Diagonalization, and Type III₁ Worked Example',
      epigraph: '“Self-measurement impossibility is a measurable subsystem diagonalization, not merely finite set-counting.” — Structural Summary of Breuer (1995)',
      leadSummary: 'Presents conditional Theorem 1 (with GlobalView → GlobalSelfRep and Aczel caveat), reworked Proposition 1 (Breuer without injective fallacy), Lemma 1 with a concrete 1+1D massive scalar field example, and corrected Theorem 2 (Helstrom–Englert D²+V² ≤ 1).',
      chapterIntro: [
        'We now turn from pure semantics to the three quantitative constraints motivating **A1** and **A3**: conditional well-foundedness (**Theorem 1**), subsystem state-encoding limits (**Proposition 1**), which-way complementarity (**Theorem 2**), and localizable Type I memory factors in algebraic QFT (**Lemma 1**).'
      ],
      subsections: [
        {
          number: '4',
          title: 'Theorem 1 (Conditional Regress) and Reworked Proposition 1 (Breuer Limit)',
          epistemicFocus: 'Bridge GlobalView ⇒ GlobalSelfRep; justifying Synthesis Presupposition; addressing Aczel non-well-founded sets; dropping strawman injective encoding in Prop. 1',
          paragraphs: [
            '**Theorem 1** bridges `GlobalView(o)` and `GlobalSelfRep(o)` explicitly: if `o` is a world-immanent observer (`o ∈ D(w)`) whose horizon encompasses every actual fact (`GlobalView(o)`), then facts about `o`’s own total active state are among actual facts, yielding `GlobalSelfRep(o)`. To examine whether `GlobalSelfRep(o)` holds coherently, introduce a constitution ordering `Prior(o′, o)` ("`o′` supplies the framing apparatus outside `x` required for `x` to represent `o`’s total active transition"). Assume three explicit premises: **(P1)** `Prior` is **irreflexive (`∀x ¬Prior(x, x)`)**, **(P2)** `Prior` is **transitive (`∀x,y,z (Prior(x, y) ∧ Prior(y, z) → Prior(x, z))`)**, **(P3)** concrete sequential observation hardware is **well-founded (`¬∃(o_n)_{n∈ω} ∀n Prior(o_{n+1}, o_n)`)**, and **(P4 Synthesis Presupposition)** exhaustively framing `o`’s active transition requires a framing stance `o₁` with `Prior(o₁, o)`. Under `P1–P4`, `GlobalSelfRep(o)` yields a descending chain that either loops (violating `P1+P2`) or descends infinitely (violating `P3`).',
            'Why accept `P3` and `P4` rather than invoking Aczel’s non-well-founded hyperset theory? Coinductive hypersets consistently represent *syntactic* circular pointers `x = {x}`; however, physical signal decoding over finite clock cycles cannot evaluate infinitely deep ungrounded dependency stacks inside one finite integration epoch `I_now`. Note also how this reconciles `M_~A1`: in the toy model `M_~A1`, omniscient agent `o_G` enjoys `GlobalView(o_G) = T` **precisely because `P4` fails there**—world facts are supplied externally by model stipulation without causal/representational grounding inside `o_G`.',
            'On the physical side (**Proposition 1**), we drop any strawman requirement of an *injective map* from `Inside_o × Ext_o` into `Inside_o` (macro-observers discard microstates via many-to-one coarse-graining). What an observer actually requires is a **faithful macro-distinguishing readout map `M_o : States(W) → States(Inside_o)`** preserving relevant equivalence classes of the total system including `o`’s own macro-state. **Breuer (1995)** proves rigorously for both classical deterministic and unitary quantum systems that for any proper subsystem `o` embedded in `W`, there exist distinct global states `W₁ ≠ W₂` producing identical internal pointer mixtures (`M_o(W₁) = M_o(W₂)`), because no proper subsystem can encode a faithful indicator distinguishing all joint self-and-environment configurations simultaneously.'
          ]
        },
        {
          number: '5',
          title: 'Lemma 1: Massive Free Scalar Field Example and Split-Collar Interpretation',
          epistemicFocus: 'Distinguishing mathematical split theorem from memory interpretation; qualifying "generic"; non-uniqueness of N; worked 1+1D/3+1D massive Klein–Gordon calculation; Fewster–Verch',
          paragraphs: [
            'Relativistic local observable algebras `M(O)` on bounded causal diamonds `O` in **hyperfinite Type III₁** quantum field theory (**Takesaki 1970; Connes 1973; Haagerup 1987**) lack minimal atomic projections, finite normal traces, and normal product states across touching diamonds `O₁` and `O₂′` (**Roos 1970; Summers 1990**), because the **Reeh–Schlieder (1961)** theorem makes vacuum correlations non-factorizable across sharp zero-width borders. Note two strict qualifications: first, as noted in **Fewster & Verch (2020)** and **Buchholz & Verch (1995)**, algebraic quantum measurement theory can couple local dynamical probes directly to Type III₁ fields without requiring atomic minimal projections in `M(O)`; second, the **split property** is proven rigorously for **massive free fields and nuclear theories** (**Doplicher & Longo 1984; Buchholz & Wichmann 1986; Buchholz, D’Antoni & Fredenhagen 1987**), **not generically** across arbitrary non-nuclear or pathological interacting massless sectors.',
            '**Worked Concrete Model (Massive Free Klein–Gordon Field):** Consider a free scalar field of mass `m > 0` in `(3+1)`-dimensional Minkowski spacetime at inverse temperature `β`. Take concentric spatial spheres `O₁` of radius `R` and `O₂` of radius `R + d_B` forming a finite spacelike **separation collar `B_o = O₂ \ O₁`** of thickness `d_B > 0`. By the Buchholz–Wichmann nuclearity condition, the nuclearity map `Θ_{β, O₁}(A) = e^{-βH} A |Ω⟩` satisfies trace-norm bound `‖Θ_{β, O₁}‖₁ ≤ exp(c (R / d_B)³ + (m β)⁻¹ c′)`. Provided `d_B > 0` (e.g., laboratory apparatus shielding gaps on the scale of `~10–100 μm` vs. Compton wavelength `λ_C`), nuclearity guarantees an **intermediate Type I factor `M(O₁) ⊊ N ⊊ M(O₂)′`**. We separate cleanly what mathematics establishes from our interpretive proposal: mathematics yields **non-unique, non-canonically localized** intermediate Type I factors `N` (one canonical representative `N_Λ` being fixed by Doplicher–Longo modular conjugation `J_Λ`), whereas **A3 proposes** identifying a physical device’s coarse-grained operational memory register `Σ_o` with effective decoupled sub-factors inside `N` whenever localized persistent pointer readout is demanded.'
          ]
        },
        {
          number: '6',
          title: 'Theorem 2: Helstrom–Englert Which-Way Trade-Off & Consistent Thermodynamics',
          epistemicFocus: 'Citing Greenberger–Yasin, Jaeger–Shimony–Vaidman, Englert; fixing P_succ vs D and P_succ=0.50 ⇒ V_max=1; Seifert Σ_tot units and Mandelstam–Tamm speed limit (Theorem 3)',
          paragraphs: [
            'Across an observer’s readout boundary `B_o`, creating a classical-like pointer record enforces an unavoidable interference penalty (**Theorem 2**). This result applies the standard wave–particle duality inequality **`D² + V² ≤ 1`** (**Greenberger & Yasin 1988; Jaeger, Shimony & Vaidman 1995; Englert 1996**) to split-collar coupling (`M(O₁) ⊂ N`), rather than claiming an unprecedented mathematical law. Specifically, let an apparatus distinguish two target paths via reduced pointer states `ρ₀, ρ₁` with trace-distance distinguishability `D = ½‖ρ₀ − ρ₁‖₁ ∈ [0, 1]` and Uhlmann fidelity `F_U(ρ₀, ρ₁) ∈ [0, 1]` (satisfying `1 − F_U ≤ D ≤ √(1 − F_U²)`). By **Helstrom’s (1976)** optimal single-shot discrimination bound for equal priors, the maximum readout match probability is **`P_succ = ½(1 + D)`**, so **`D = 2 P_succ − 1`**. Substituting into Englert’s bound yields **`V_coh ≤ √(1 − D²) = 2√(P_succ (1 − P_succ))`** (**Fuchs & van de Graaf 1999**). At `P_succ = 0.85` (`D = 0.700`), cross-cut interference visibility obeys `V_coh ≤ 0.714`; crucially, at the random-guess limit **`P_succ = 0.50` (`D = 0`)**, **`V_coh ≤ 2√(0.5·0.5) = 1.000`** (coherent pass-through leaves visibility intact!). Observing `V_coh = 0` alongside `P_succ = 0.50` reflects uninformative environmental dephasing, not pointer record formation.',
            'To ground **A4** dimensionally without mixing quantities of incompatible units (**Theorem 3**), we adopt **Seifert (2012)** and **Parrondo, Horowitz, and Sagawa (2015)** stochastic thermodynamics. Over a cycle `γ : [t⁻, t⁺]`, **dimensionless total entropy production** (in units of `k_B = 1`) equals `Σ_tot(γ) = ΔS_sys(γ) + ΔS_env(γ) = ∫_{t⁻}^{t⁺} [σ_sys(t) + σ_env(t)] dt ≥ 0`, where `σ_sys, σ_env` are entropy production rates (`s⁻¹`). Given asymmetric low-entropy cosmological boundary conditions (**Past Hypothesis**; **Albert 2000; Price 1996; Wallace 2010**), strictly positive record stabilization `Σ_tot > 0` defines a forward record ordering `≺_Σ`. Why can an observer not record transitions across zero width `[t, t]`? That `[t, t]` fails Allen’s `Overlaps` is merely **analytic**; the non-trivial physical obstruction is the **quantum speed limit** (**Mandelstam & Tamm 1945; Margolus & Levitin 1998**): transforming an internal pointer between orthogonal record states (`⟨ψ₀|ψ₁⟩ = 0`) under finite energy variance `ΔE` or excitation `E − E₀` requires minimum duration **`τ_⊥ ≥ max(πħ/(2ΔE), πħ/(2(E − E₀))) > 0`**. (By contrast, **Landauer’s bound** `Q ≥ k_B T ln 2` constrains minimum *heat dissipation* per bit erased, not minimum evolution time `Δt`.)'
          ],
          equation: {
            label: '(II.2)',
            unicodeHtml: 'P<sub>succ</sub> = ½(1 + D)  ;  D = 2P<sub>succ</sub> − 1  ;  D² + V<sub>coh</sub>² ≤ 1  ;  τ<sub>⊥</sub> ≥ max(πħ/2ΔE , πħ/2(E−E<sub>0</sub>))',
            caption: 'Corrected Helstrom–Englert duality trade-off across B_o and Mandelstam–Tamm / Margolus–Levitin quantum speed limit.',
            plainMeaning: 'Reliable pointer readout requires D > 0 and nonzero orthogonalization time τ_⊥ > 0 while suppressing interferometric visibility.'
          }
        }
      ]
    },
    {
      id: 'p2-ch3',
      number: 3,
      kicker: 'Chapter 3 · Extended Wigner’s Friend, Post-2021 RQM & Decoherence (§§7–9)',
      title: 'Step-by-Step Analysis of Wigner’s Friend and Contemporary Quantum Foundations',
      epigraph: '“Relational facts become mutually comparable only when stabilized interaction records cross a shared physical environment.” — Di Biagio & Rovelli (2021)',
      leadSummary: 'Traces Frauchiger–Renner and Local Friendliness assumptions explicitly, engages post-2021 literature (Di Biagio–Rovelli, Cavalcanti, Healey, Adlam, Wiseman et al.), answers Muciño–Okon–Sudarsky without circularity, and addresses Bohm, Everett, Brandão–Piani–Horodecki, Consistent Histories, RBW, and QBism.',
      chapterIntro: [
        'Paper I strictly avoided claiming that A1–A4 resolve quantum paradoxes globally. Here we specify step by step which technical no-go assumptions our situated framework modifies, which alternatives remain live competitors, and what interpretive cost each choice pays.'
      ],
      subsections: [
        {
          number: '7',
          title: 'Step-by-Step Resolution Profile for Frauchiger–Renner and Local Friendliness',
          epistemicFocus: 'Exact status of Q, C, S, Locality, No-Superdeterminism, and Absoluteness of Observed Events (AOE) + post-2021 citations',
          paragraphs: [
            '**Frauchiger and Renner (2018)** derive a contradiction from three assumptions: universal validity of quantum theory (**Q**), single-world cross-agent inference (**C**), and single measurement outcomes (**S**). Under **A1–A2**, consistency is preserved by **restricting C across incompatible measurement cuts**: Wigner (`W`) and Friend (`F`) inhabit distinct observational frames separated by an active superposed boundary, so `F`’s recorded inside fact cannot be transported unproblematically into `W`’s complementary exterior observable basis without an actual physical joint-coupling record (`Cross-Perspective Link`; **Adlam & Rovelli 2023; Adlam 2022**). Notice the philosophical cost: this gives up an unrestricted single joint global truth-table (`¬C_unrestricted`) in favor of frame-indexed truth.',
            'Similarly, in **Brukner (2018)** and **Bong et al. (2020)**’s **Local Friendliness (LF)** no-go theorem (and recent extensions by **Wiseman, Cavalcanti & Rieffel 2023; Cavalcanti 2021; Healey 2022**), violations of LF inequalities force rejecting at least one of **(1) Locality**, **(2) No-Superdeterminism**, or **(3) Absoluteness of Observed Events (AOE)**. Accepting **A1 + A2** keeps universal unitary applicability (`Q`) and locality while **relinquishing AOE**: outcomes are real relative to bounded observer cuts (`A3`), synchronized covariantly when two agents actually establish physical overlap (`A2`).'
          ]
        },
        {
          number: '8',
          title: 'RQM Critics, Bohmian Non-Discrimination, Everettian Emergence & QBism',
          epistemicFocus: 'Muciño–Okon–Sudarsky (2022) non-circular reply via Di Biagio–Rovelli (2021) stable facts; Bohm exclusion vs E1; Everett (Wallace 2012); QBism anti-ontic cut tension; RBW',
          paragraphs: [
            '**Muciño, Okon, and Sudarsky (2022)** charge RQM with vicious circularity: if every interaction fixes a relative fact equally, invoking decoherence to stabilize macroscopic pointers presupposes classical preferred observers. Following **Di Biagio and Rovelli (2021, 2022)** on *stable facts*, we concede that bare micro-interactions (`Obs_rel`: `A1 + A2`) lack stable pointer records; answering **Pienaar (2021)** and **Brukner (2021)** (`"qubits are not observers"`) requires **emergent macroscopic split stabilization (`A3`) and entropy export (`A4`)**, which relinquishes strict micro/macro egalitarianism at the level of memory storage while remaining non-circular whenever environmental interactions dynamically suppress interference.',
            'Crucially, we reconcile **Bohmian mechanics**, **Everettian branching**, **Decoherence**, and **QBism** without inconsistent scope claims: **(1) Bohmian Mechanics** (**Bohm 1952; Lazarovici & Hubert 2019**; cf. objective collapse **Ghirardi, Rimini, & Weber (GRW, 1986); Bassi & Ghirardi 2000**): because global non-local particle configurations `Q(t)` drop Locality, Bohm reproduces *all* standard Bell/LF laboratory predictions identically; therefore photonic Bell/LF experiments in Companion Paper III **cannot discriminate Bohm from Standard QM**. **(2) Everett**: **Wallace (2012)** recovers emergent observer patterns via branching decoherence without fundamental collapse cuts, implementing effective `A3` dynamically once initial environment factorizations are analyzed. **(3) Quantum Darwinism & Consistent Histories**: following **Bell (1990)** and **d’Espagnat (1976)**—alongside **Brandão, Piani, and Horodecki (2015)**’s rigorous generality bounds and **Dowker & Kent (1996)**’s framework multiplicity critique—decoherence realizes pointer redundancy *given* a subsystem–environment split rather than explaining the partition ab initio; **Cramer’s (1986)** Transactional handshake faces relativistic foliation parity strain (`partial A2`), whereas **QBism** (**Fuchs & Schack 2013**) champions first-person `A1 + A4` while treating `B_o` strictly instrumentally rather than as a third-person ontological boundary. Finally, **Relational Blockworld (`Silberstein, Stuckey & McDevitt 2018`)** rejects fundamental `A4` becoming while explaining emergent statistical IGUS arrows inside a 4D spinfoam.'
          ]
        }
      ]
    },
    {
      id: 'p2-ch4',
      number: 4,
      kicker: 'Chapter 4 · Explicit Category Theory & Non-Fullness (§§9–10)',
      title: 'Formal Categories Phen, Quant, Sys, and Σ_Obs',
      epigraph: '“A functor measures invariance of structure, never ontological reduction of substrate.” — Structural Non-Fullness Criterion',
      leadSummary: 'Gives full object, Hom-set, identity, and composition proofs for Phen, Quant (using normal CP unital Heisenberg maps), Sys, and Σ_Obs, concedes F_C structural tagging role, proves non-fullness concretely, and verifies τ_cross⁻¹ ∘ τ_cross = id.',
      chapterIntro: [
        'To relate phenomenology, quantum field stations, and autopoietic biology without reducing one discipline to another, we specify all four categories rigorously and state candidly what functoriality does and does not show.'
      ],
      subsections: [
        {
          number: '9',
          title: 'Category Definitions, Normal Unital CP Maps in Quant, and Composition Proofs',
          epistemicFocus: 'Replacing CPTP with normal CPU Heisenberg maps on Type III/Type I algebras; full identity and associative composition axioms for Phen, Quant, Sys, and Σ_Obs',
          paragraphs: [
            '**(1) Category `Phen`**: Objects are situated phenomenological stations `X = ⟨o, H_o, Ret_o, I_now, Prot_o⟩`. A morphism `[f] : X → Y` is an equivalence class of continuous horizon-coordinate maps preserving concordance `Equiv_inv` and monotonic Allen interval precedence `(Ret < I_now < Prot)`. Identity `id_X` is `[id_{H_o}]` and composition `[g] ∘ [f] = [g ∘ f]` is associative by function composition.',
            '**(2) Category `Quant`**: Objects are localized split-inclusion detector stations `Q = ⟨H_o, M(O₁) ⊊ N ⊊ M(O₂)′, ρ_o⟩`. Crucially, because trace preservation is **undefined on general Type III von Neumann algebras** lacking finite normal traces, we define morphisms in the Heisenberg picture as equivalence classes of **normal, completely positive, unital (CPU) maps `Φ : N₂ → N₁`** (fixing predual state pullback `ρ₁ = ρ₂ ∘ Φ` and preserving split projections). Physically, an adiabatic spatial shift of the measurement collar (`N₁ ↦ N₂`) or probe update channel induces a normal CPU homomorphism whose Stinespring/Kraus representation composes associatively (`(Φ ∘ Ψ)(A) = Φ(Ψ(A))`) with unit `id_N(A) = A`.',
            '**(3) Category `Sys`**: Objects are dissipative closure architectures `S = ⟨μ, s, a, η, B_o, Σ_tot⟩` with homeostatic boundary-screening morphisms preserving Markov separation `I(μ : η | B_o) < ε` and `Σ_tot > 0`. **(4) Target Category `Σ_Obs`**: Objects are four-principle tuples `⟨D(w), H_o, B_o, Σ_o, Σ_tot, I_now⟩`; a morphism `α : Z₁ → Z₂` is a compatible quadruple `(α_H, α_B, α_Σ, α_I)` preserving horizon inclusion, collar screening tolerance, Boolean outcome homomorphisms on `Σ_o`, and Allen interval precedence, with componentwise identities `(id_H, id_B, id_Σ, id_I)` and componentwise associative composition.'
          ]
        },
        {
          number: '10',
          title: 'Honest Role of F_C, Explicit Non-Fullness Counterexample, and τ_cross Isomorphism',
          epistemicFocus: 'Conceding F_C is structural labelling; concrete non-fullness witness via Stinespring positivity; explicit two-sided inverse proof for τ_cross in Σ_Obs',
          paragraphs: [
            'We state with plain accuracy what the functors `F_C : C → Σ_Obs` (`C ∈ {Phen, Quant, Sys}`) accomplish: because morphisms in `C` are already individuated up to horizon/CPU/screening invariance, **faithfulness (`F_C(f) = F_C(g) ⇒ f = g`) holds by construction**—`F_C` acts as a **structural-labelling and invariant-extraction functor**, not an unexpected dynamical theorem. Its concrete analytical work lies in proving two claims: **(a) Non-Fullness (Anti-Reductionism)**: exhibit morphism `β = (id_H, id_B, id_Σ, α_I^{flip}) ∈ Hom_{Σ_Obs}(F_Quant(Q₁), F_Quant(Q₂))` where `α_I^{flip}` reverses temporal ordering `Ret ↔ Prot` while leaving pointer states `Σ_o` invariant. Because reverse-time unital evolution of an entropy-exporting Stinespring channel violates complete positivity on open thermodynamic registers, `β` has **no preimage in `Hom_Quant(Q₁, Q₂)`**, showing `F_Quant` is non-full.',
            '**(b) Explicit `τ_cross` Isomorphism in `Σ_Obs`**: define `τ_cross : F_Phen(o_human) → F_Sys(o_bio)` as the quadruple `(τ_H, τ_B, τ_Σ, τ_I)` identifying perceptual horizon bounds `H_o^{phen}` with sensorimotor niche `H_o^{bio}`, chiasmic boundary cut `B_body` with autopoietic membrane `B_bio`, perceptual categorical bins `Σ_perc` with stable sensorimotor eigenbehaviors `Σ_bio`, and Husserlian window `I_now` with neuro-metabolic integration cycle `I_bio` (each map bijective on structural invariants). Exhibiting the componentwise inverse `τ_cross⁻¹ = (τ_H⁻¹, τ_B⁻¹, τ_Σ⁻¹, τ_I⁻¹)` yields `τ_cross⁻¹ ∘ τ_cross = (id_H, id_B, id_Σ, id_I) = id_{F_Phen(o)}` and `τ_cross ∘ τ_cross⁻¹ = id_{F_Sys(o)}`, proving `τ_cross` is a genuine isomorphism inside `Σ_Obs` rather than informal tuple equality.'
          ]
        }
      ]
    },
    {
      id: 'p2-ch5',
      number: 5,
      kicker: 'Chapter 5 · Audited Countermodels & Verification Boundaries (§11)',
      title: 'Audited Separating Countermodels and Finite-Witness Sanity Checks',
      epigraph: '“Four-point finite witness checks confirm local consistency; they do not establish general completeness.” — Verification Scope Statement',
      leadSummary: 'Summarizes audited partial-order S4 models (M_~A1..M_~A4), clarifies A4 ⇒_phys A3 physical presupposition, and honestly characterizes the TypeScript deterministic sanity checks.',
      chapterIntro: [
        'We conclude Paper II by recording the exact truth-assignments of separating countermodels `M_~A1..M_~A4` and clarifying the exact scope of our automated verification checks.'
      ],
      subsections: [
        {
          number: '11',
          title: 'Separating Countermodels and Scope of TypeScript Sanity Checks',
          epistemicFocus: 'Partial-order frame verification, physical presupposition A4 ⇒_phys A3, honest distinction from Lean/Coq theorem proving',
          paragraphs: [
            'As audited in Paper I and detailed in **Table 7 (Series Ledger)**, `{A1, A2, A4}` are mutually independent across partial-order Kripke models (`M_~A1`, `M_~A2`, `M_~A4`), whereas in thermodynamic/AQFT memory models where persistent records require orthogonal split registers (`Σ_o`), **`A4 ⇒_phys A3`** holds as a physical presupposition (witnessed by `M_~A3` losing both `A3` and `A4` upon split removal), so we **do not claim four-axiom logical minimality**. Our computational companion uses deterministic **TypeScript (`node:test`)** unit checks strictly as **finite-witness sanity checks** over 1–2 world Kripke frames, Helstrom–Englert bounds, and Allen intervals—NOT as an interactive theorem prover or general FO completeness proof.'
          ]
        }
      ]
    }
  ],
  typedNotation: [
    { symbol: 'W, R', sortAndArity: 'Set (W ≠ ∅); binary relation R ⊆ W × W', semanticRole: 'Context states & extra-logical partial order (reflexive, antisymmetric, transitive)', firstDefined: 'Paper II Ch. 1 (§1)' },
    { symbol: 'U, D(w), E(x)', sortAndArity: 'Domain U; D : W → P(U); unary E(·)', semanticRole: 'Relational observer-station domain & actualist existence predicate', firstDefined: 'Paper II Ch. 1 (§1)' },
    { symbol: 'T, τ(w), Int(T)', sortAndArity: 'Linear order (T, ≤); τ : W → Int(T)', semanticRole: 'Timeline anchoring modal worlds monotonically to closed intervals', firstDefined: 'Paper II Ch. 1 (§1)' },
    { symbol: 'Cut(w, o) = (Inside_o, B_o, Ext_o)', sortAndArity: 'Tripartite spatial map on W × U', semanticRole: 'Separates local state space Inside_o from Ext_o across finite collar B_o', firstDefined: 'Paper II Ch. 1 (§1)' },
    { symbol: 'N, Σ_o', sortAndArity: 'Type I factor N; finite Boolean subalgebra Σ_o', semanticRole: 'Non-unique Doplicher–Longo split factor hosting effective pointer register', firstDefined: 'Paper II Ch. 2 (§5)' },
    { symbol: 'P_succ, D, V_coh', sortAndArity: 'Real scalars ∈ [0.5,1], [0,1], [0,1]', semanticRole: 'Helstrom match probability, trace-distance distinguishability (2P_succ−1), and visibility', firstDefined: 'Paper II Ch. 2 (§6)' },
    { symbol: 'Σ_tot, σ_env, τ_⊥', sortAndArity: 'Dimensionless real (k_B=1); rate (s⁻¹); duration (s)', semanticRole: 'Seifert trajectory entropy production & Mandelstam–Tamm speed limit', firstDefined: 'Paper II Ch. 2 (§6)' },
    { symbol: 'Phen, Quant, Sys, Σ_Obs', sortAndArity: 'Categories (Ob, Hom, id, ∘)', semanticRole: 'Domain categories (Quant with normal CPU maps) & structural invariant category', firstDefined: 'Paper II Ch. 4 (§9)' }
  ],
  freeLogicAxioms: [
    { ruleName: 'Modal Base (S4 + Hybrid)', schemaOrClause: 'K, T, 4; @-dist, @-elim, ↓-elim; @_i □(◇i → i)', domainCondition: 'Sound over antisymmetric partial-order frames ⟨W, R⟩' },
    { ruleName: 'UI-E (Actualist Instantiation)', schemaOrClause: '∀x φ ∧ E(t) → φ[t/x]', domainCondition: 'Term t only instantiated when g(t) ∈ D(w)' },
    { ruleName: 'UG-E (Actualist Generalization)', schemaOrClause: 'From ⊢ E(x) → φ infer ⊢ ∀x φ', domainCondition: 'Variable x not free in open assumptions' },
    { ruleName: 'Strict Actualist Falsity', schemaOrClause: 'P(t₁,…,t_n) → E(t₁) ∧ … ∧ E(t_n)', domainCondition: 'Predicates fail outside D(w); blocks CBF cleanly' }
  ],
  post2021QuantumTable: [
    { programme: 'RQM + Stable Facts (Di Biagio & Rovelli 2021, 2022; Adlam 2022)', droppedOrModified: 'Relinquishes global AOE; restricts stable facts to decohered correlations', statusOfCutsAndFacts: 'Relative facts across interacting systems; Cross-Perspective Links (A2) synchronize records', openCostOrChallenge: 'Answers Muciño–Okon–Sudarsky only by introducing an emergent macro-stabilization tier (A3+A4)' },
    { programme: 'Local Friendliness Program (Bong et al. 2020; Wiseman et al. 2023; Cavalcanti 2021)', droppedOrModified: 'Tests conjunction of Locality, No-Superdeterminism, and AOE', statusOfCutsAndFacts: 'Experimental violations motivate abandoning observer-independent absolute facts (¬AOE)', openCostOrChallenge: 'Requires clear criterion separating valid "friends" from coherent qubits (Brukner 2021)' },
    { programme: 'Pragmatist / Everettian Emergence (Healey 2022; Wallace 2012)', droppedOrModified: 'Rejects fundamental collapse cuts (Healey: normative prescription; Wallace: decoherent branches)', statusOfCutsAndFacts: 'Effective A3 branching patterns emerge dynamically from environmental monitoring', openCostOrChallenge: 'Environmental split-factorization still rests on tensor-product structure + Brandão–Piani–Horodecki conditions' },
    { programme: 'Bohmian Non-Local Guiding & GRW Collapse (Bohm 1952; Ghirardi, Rimini & Weber 1986; Lazarovici–Hubert 2019)', droppedOrModified: 'Bohm drops Locality (maintaining global Q(t)); GRW drops universal linearity Q', statusOfCutsAndFacts: 'Observers are derivative macro-patterns inside non-local ontology (excluded by E1)', openCostOrChallenge: 'Photonic Bell/LF setups cannot discriminate Bohmian predictions from standard QM' }
  ],
  fitchProofLines: [
    '=== FITCH-STYLE NATURAL DEDUCTION TREE: CONDITIONAL AXIOM A1 (WELL-FOUNDED REGRESS) ===',
    '1.  ∀x ¬Prior(x, x)                                                [Premise P1: Irreflexivity of Prior]',
    '2.  ∀x∀y∀z ((Prior(x, y) ∧ Prior(y, z)) → Prior(x, z))             [Premise P2: Transitivity of Prior]',
    '3.  ¬∃(o_n)_{n∈ω} ∀n Prior(o_{n+1}, o_n)                           [Premise P3: Well-Foundedness]',
    '4.  ∀o (GlobalSelfRep(o) → ∃o′ (Prior(o′, o) ∧ GlobalSelfRep(o′))) [Premise P4: Synthesis Presupposition]',
    '5.  | [o_0] GlobalSelfRep(o_0)                                     [Assumption for RAA]',
    '6.  | ∃o′ (Prior(o′, o_0) ∧ GlobalSelfRep(o′))                     [→-Elim: 4, 5]',
    '7.  | | Inductively construct chain (o_n)_{n∈ω} with Prior(o_{n+1}, o_n)',
    '8.  | | Case A: o_k = o_j for k > j ⇒ Prior(o_j, o_j) via P2 (contradicts P1)',
    '9.  | | Case B: all o_n distinct ⇒ infinite descending chain (contradicts P3)',
    '10. | | ⊥                                                          [⊥-Intro from Case A or B]',
    '11. ¬GlobalSelfRep(o_0)                                            [¬-Intro discharging 5–10]',
    '=== INDUCTIVE SOUNDNESS OUTLINE FOR S4H-TI (THEOREM 4, APPENDIX A) ===',
    'S1. Frame R is reflexive & transitive (standard S4 K, T, 4 hold); R antisymmetric validates @_i□(◇i → i).',
    'S2. UI-E valid: if w ⊨ ∀x φ ∧ E(t), then g(t) ∈ D(w), hence w ⊨ φ[t/x] by assignment substitution.',
    'S3. Actualist falsity preserves Soundness of atomic existence lifting P(t) → E(t).'
  ]
};

export const PAPER_3_EXPERIMENTAL_NOTE: CompanionPaperSpec = {
  id: 'paper-3',
  shortLabel: 'Paper III · Experimental-Design Note',
  targetVenue: 'Physics / Psychophysics Prospective Methods Note (Companion Paper III)',
  title: 'Prospective Optical, Cryogenic, and Dual-Pulse TMS/EEG Protocols for Testing Situated-Observer Constraints',
  runningTitle: 'Prospective Empirical Protocols for Observer Constraints',
  subtitle: 'Proposed Experiments E1–E4 with Statistical Power, Estimator Bias, and IRB Pre-Registration Plan',
  estimatedWordCount: '~3,200 words (Prospective Pre-Registration Design Note)',
  keywords: [
    'Local Friendliness',
    'Bell preferred-frame test',
    'split-property screening',
    'temporal binding window',
    'TMS/EEG protocol'
  ],
  abstract: [
    'We translate the theoretical boundaries formalized in Companion Papers I and II into four prospective experimental designs (Proposed Experiments E1–E4), explicitly separating established empirical benchmarks from untested future protocols. First, we separate single-system Peres–Mermin contextuality circuits from multi-agent Local Friendliness (LF) Bell protocols, plotting the joint Eberhard–Werner detection-efficiency and visibility feasibility region (distinguishing η > 2/3 non-maximally entangled bounds from η > 82.8% maximally entangled bounds) and noting that Bohmian mechanics matches these statistics identically. Second, we review Geneva long-baseline Bell limits and provide a bias-adjusted k-outcome multinomial total-variation estimator. Third, we specify a concrete planar superconducting waveguide QED platform (collar buffer d_B ∈ [10, 500] μm, screening length λ_scr ≈ 40–80 μm) and Markovian Ohmic bath protocol. Fourth, we compare optical-lattice (~10⁻¹⁸ at 1 s) and pulsar-timing (~10–100 ns RMS over ~10 yr, seven orders finer than 100 ms rather than twelve) nulls against Planck scales, and detail an IRB-pending dual-pulse rTMS/EEG protocol (paired t-test n = 63 completers, target N_enroll = 70 for attrition, α = 0.01 two-tailed, power 0.90) building transparently on published TOJ/TBW dissociations (Love et al. 2013).'
  ],
  scopeNote:
    'Honesty Disclosure: Zero new laboratory datasets were collected or analyzed for this note. Protocols E1–E4 are prospective methodological designs; formal OSF pre-registration and institutional IRB approval will be completed prior to any human or optical data acquisition.',
  chapters: [
    {
      id: 'p3-ch1',
      number: 1,
      kicker: 'Prospective Photonic & Quantum-Tomographic Protocols (§§1–2)',
      title: 'Proposed Experiments E1–E3: Contextuality vs. LF, Multinomial TV Parity, and Cryogenic Screening',
      epigraph: '“Experimental design must declare in advance both what an apparatus can discriminate and what competing theories reproduce identically.” — Methodological Standard',
      leadSummary: 'Separates Peres–Mermin from LF, derives joint (η, V) region accurately, cites Geneva Bell baselines, fixes k-outcome TV bias/variance, and defines exact superconducting platform scales for E3.',
      chapterIntro: [
        'Because Philosophical Axioms **A1–A4** operate at a high structural level (Paper I), **Proposed Experiments E1–E4** serve as *illustrative physical boundary probes* rather than direct binary tests of philosophical positions. Every design explicitly declares its apparatus, statistical estimators, and model degeneracies.'
      ],
      subsections: [
        {
          number: '1',
          title: 'E1 (Separated Contextuality vs. LF) and E2 (Geneva Baselines & k-Outcome TV Estimator)',
          epistemicFocus: 'Joint Eberhard–Werner feasibility (66.7% non-max vs 82.8% max entangled, dropping unsourced 0.78); Bohm non-discrimination; Geneva long-baseline Bell tests; multinomial TV bias',
          paragraphs: [
            '**Proposed Experiment E1 (Contextuality vs. Local Friendliness):** First, we separate **Peres–Mermin contextuality** (a single-system sequential state-independent witness on `2`-qubit ion-trap or photonic hyper-entangled states, non-contextual bound `χ_PM ≤ 4`) from **Local Friendliness (LF)** inequalities (**Bong et al. 2020; Wiseman et al. 2023**), which require multi-agent spatially separated Bell-type apparatuses testing Locality + No-Superdeterminism + Absoluteness of Observed Events (AOE)—distinct from **A1**’s situated horizon thesis. Second, we specify the **joint efficiency–visibility (`η, V`) feasibility region**: while **Eberhard’s (1993)** CH-inequality bound permits `η > 2/3 ≈ 66.7%` using tuned **non-maximally entangled states**, symmetric CHSH testing on **maximally entangled Bell pairs** requires `η > 2/(1 + √2) ≈ 82.8%`. Including isotropic Werner visibility `V` scales observed correlation visibility by `η² V` (symmetric CHSH inequality requiring `η² V > 1/√2 ≈ 0.7071`; thus at `V = 0.85`, maximally entangled fair-sampling closure requires `η > √(0.7071 / 0.85) ≈ 91.2%`!). Finally, as acknowledged in Paper II, **Bohmian mechanics reproduces these quantum predictions identically**, so E1 refutes local non-contextual hidden variables rather than discriminating Bohm from Standard QM.',
            '**Proposed Experiment E2 (Multinomial Parity Across Long-Baseline Bell Links):** Existing **Geneva long-baseline Bell experiments** (**Stefanov et al. 2002; Salart et al. 2008; Bancal et al. 2012**) already bound hypothetical preferred-frame quantum-information speeds (`v_QI > 10⁴ c` in CMB rest frame). E2 extends cross-frame calibration checking (`A2`) by comparing empirical `k`-outcome empirical distributions `P̂_{o₁}, P̂_{cov,o₂}` via Total Variation `ΔP_TV = ½‖P̂_{o₁} − P̂_{cov,o₂}‖₁`. Crucially, naive plug-in `ΔP_TV` suffers **positive finite-sample bias** growing with outcome alphabet size `k` (`E[ΔP_TV] ≥ O(√(k/N))`), and the single-proportion binomial deviation `σ ≈ 1/(2√N)` underestimates multinomial error. Using exact `L₁` concentration (`E[‖P̂ − P‖₁] ≤ √(k / N)`), bounding bias+error below `0.02` at `k = 4` joint outcomes requires **`N ≥ 25,000` coincidence events per setting** (`√(4/25000) ≈ 0.0126`), paired with Miller–Madow / jackknife bias subtraction.'
          ]
        },
        {
          number: '2',
          title: 'E3: Planar Superconducting Waveguide Collar Screening & FOH Bath Specification',
          epistemicFocus: 'Concrete 3D/planar transmon platform (d_B ∈ [10, 500] μm, λ_scr ≈ 40–80 μm); rigorous driven-vs-passive Markovian Ohmic bath FOH definition',
          paragraphs: [
            '**Proposed Experiment E3 (Spatial Screening & Driven Persistence):** To make mutual-information screening testable rather than qualitative, we specify a **planar superconducting transmon waveguide QED processor** operating at `15 mK`, where two readout resonator ensembles (`μ`, `η`) are separated across a variable coplanar ground-plane collar width **`d_B ∈ [10 μm, 500 μm]`**. Microwave waveguide cutoff attenuation yields a predictable exponential screening length **`λ_scr ≈ 40–80 μm`**, forecasting `I(μ : η | B_o) ∝ exp(−d_B / λ_scr)` dropping below `10⁻³ bits` for `d_B ≥ 350 μm`. For the auxiliary active-vs-passive FOH persistence test, both an **autonomously driven stabilizer qubit (`Active`)** and an **undriven idle resonator (`Passive`)** are coupled identically to an engineered **Markovian Ohmic cold-resistor bath** (`J(ω) = η ω e^{-ω/ω_c}`), comparing stabilized pointer lifetime `τ_coh(Active)` against passive `T₁` relaxation (`τ_coh(Active)/τ_coh(Passive) ≥ 5` confirming dissipative maintenance).'
          ]
        }
      ]
    },
    {
      id: 'p3-ch2',
      number: 2,
      kicker: 'Prospective Chronometry & Psychophysical TMS/EEG Protocol (§§3–4)',
      title: 'Proposed Experiment E4: Scale Corrections, Sample Size n = 63/70, and TMS/EEG Design',
      epigraph: '“Seven orders of magnitude separate 10 ns pulsar residuals from 100 ms binding windows; clarity about units prevents false cosmic analogies.” — E4 Design Guard',
      leadSummary: 'Corrects 10 ns / 100 ms to 7 orders of magnitude, explains optical/PTA dimensionless stability vs. Planck scale, computes n=63 completers / n=70 enrolled, details full TMS/EEG protocol, cites Love et al. (2013), and sets IRB & OSF plan.',
      chapterIntro: [
        'The final design note repairs arithmetic scale errors from earlier drafts, aligns neuro-chronometric power to exact paired-t values, and lays out a complete reproducible human neuroimaging plan pending ethics approval.'
      ],
      subsections: [
        {
          number: '3',
          title: 'Chronometric Scale Audit: Optical Clocks, PTAs, and Planck Limits',
          epistemicFocus: '10 ns / 100 ms = 10^7 (7 orders, NOT 12); dimensionless 10^-18 (1 s) & 10^-15 (10 yr) clarified vs Planck 10^-44 s null ceiling',
          paragraphs: [
            'Comparing human perceptual binding (**TBW ~ 100 ms = 10⁻¹ s**) against astrophysical and atomic timing benchmarks requires strict dimensional clarity. First, **`100 ms / 10 ns = 10⁻¹ s / 10⁻⁸ s = 10⁷`** (**seven orders of magnitude**, correcting prior overstated "twelve-order" phrasing). Second, optical-lattice fractional frequency instability (**`~10⁻¹⁸`**) and Pulsar Timing Array strain/dispersion bounds (**`~10⁻¹⁵`**) are **dimensionless ratios `Δν/ν` or `Δt/T_obs`** requiring explicit reference intervals: over **`τ = 1 s`**, `10⁻¹⁸` optical stability bounds timing jitter below **`~10⁻¹⁸ s`** (`17` orders below `100 ms`); over **`T_obs ≈ 10 yr ≈ 3×10⁸ s`**, PTA timing residuals of `~10–100 ns` constrain coherent cosmic dispersion far above Planckian spacetime graininess (**`t_P ≈ 5.4×10⁻⁴⁴ s`**). Consequently, optical and PTA nulls **do not test Planck-scale discreteness**; they solely confirm that `~100 ms` perceptual thickness originates inside local biological integration rather than macroscopic metric noise.'
          ]
        },
        {
          number: '4',
          title: 'Full Dual-Pulse rTMS/EEG Protocol (n = 63 / 70), IRB & Pre-Registration Plan',
          epistemicFocus: 'Exact paired-t sample size (n=60 normal, n=63 exact t-test, N=70 enrolled w/ attrition); full stimulus/coil/sham/exclusion/refutation design citing Love et al. (2013)',
          paragraphs: [
            'Because **Love et al. (2013)** already demonstrated empirically that **TBW** (`~100–300 ms`) and **TOJ** (`~20–50 ms`) dissociate behaviorally, showing behavioral decoupling alone is not novel. **Proposed Experiment E4** tests the narrower mechanistic hypothesis that disrupting recurrent parieto-frontal feedback selectively degrades multisensory **TBW** integration while sparing sub-threshold **TOJ** sensory ordering. For a two-tailed paired `t`-test assuming effect size `d_z = 0.50`, `α = 0.01`, and power `1 − β = 0.90`, the normal approximation yields `n ≈ 60`, and the exact non-central `t`-distribution requires **`n = 63` complete participants** (replacing the underpowered `n = 54` figure); enrolling **`N_enroll = 70`** accommodates ~10% EEG artifact/attrition loss.',
            '**Protocol Specification:** *(Stimuli & Tasks)* Random interleaved audiovisual flash-beep simultaneity judgment (SJ for `TBW` width via psychometric Gaussian fit) and forced-choice temporal order judgment (`TOJ` at SOAs `±20..±250 ms`). *(TMS & EEG)* Neuronavigated twin-pulse TMS (`120%` resting motor threshold, 50 ms IPI, centered at `100 ms` post-stimulus) delivered over **right posterior parietal cortex (rPPC / MNI `[44, -52, 48]`)** vs. active **Vertex (`Cz`)** sham control across counterbalanced sessions while recording 64-channel scalp EEG (`1000 Hz`, mastoid reference). *(Exclusions & Analysis)* Standard Rossi TMS safety screening (history of epilepsy, metallic implants, sleep deprivation, psychoactive medication); linear mixed-effects model comparing `TBW_rPPC − TBW_Cz` vs. `TOJ_rPPC − TOJ_Cz` (Bonferroni-corrected). *(Explicit Refutation Criterion)* Observing intact `TBW` invariance (`BF_01 > 3` under Bayesian paired `t`-test) or identical impairment of both `TOJ` and `TBW` refutes selective recurrent-window dissociation. *(Ethics & OSF Plan)* No human subjects have been recruited yet; formal **Institutional Review Board (IRB)** approval and timestamped **OSF pre-registration** will precede Phase-1 enrollment.'
          ]
        }
      ]
    }
  ],
  experimentSpecs: [
    {
      id: 'E1',
      title: 'E1 · Separated Peres–Mermin Contextuality & Local Friendliness',
      platform: 'Two-node heralded SPDC photonic circuit + separate ion-trap PM module',
      measuredObservables: 'Peres–Mermin witness χ_PM & multi-setting CHSH/LF score S_LF',
      quantitativeThreshold: 'Eberhard η > 2/3 (non-max entangled CH); η > 82.8% (max CHSH); η²V > 0.7071 at V=0.85 ⇒ η > 91.2%',
      interpretiveScope: 'Rules out local non-contextual ¬AOE hidden variables; Bohmian mechanics reproduces predictions identically',
      falsificationOrNull: 'Non-violation under verified η, V loop-closure undermines contextuality constraints'
    },
    {
      id: 'E2',
      title: 'E2 · Long-Baseline Multinomial Total-Variation Parity',
      platform: 'Separated entangled optical stations building on Geneva Bell bounds (Salart et al. 2008)',
      measuredObservables: 'Bias-corrected k-outcome divergence ΔP_TV = ½‖P̂_{o₁} − P̂_{cov,o₂}‖₁',
      quantitativeThreshold: 'N ≥ 25,000 events/setting (k=4 outcomes) bounding L₁ sampling error ≤ 0.0126 + Miller–Madow debias',
      interpretiveScope: 'Tests cross-frame covariance Equiv_inv for public observation (A2)',
      falsificationOrNull: 'Reproducible bias-corrected ΔP_TV ≥ 0.05 signals preferred-frame skew'
    },
    {
      id: 'E3',
      title: 'E3 · Planar Superconducting Collar Screening & Driven Bath Persistence',
      platform: '15 mK transmon waveguide QED (d_B = 10–500 μm) coupled to Markovian Ohmic bath',
      measuredObservables: 'Mutual information decay I(μ : η | B_o) vs d_B & τ_coh(Active)/τ_coh(Passive)',
      quantitativeThreshold: 'λ_scr ≈ 40–80 μm; I < 10⁻³ bits at d_B ≥ 350 μm; active/passive τ ratio ≥ 5',
      interpretiveScope: 'Quantifies localized split-collar screening scale and negentropic stability',
      falsificationOrNull: 'Unscreened bulk correlations at macroscopic d_B violate localized register assumptions'
    },
    {
      id: 'E4',
      title: 'E4 · Dual-Pulse rTMS/EEG Chronometry vs. Optical/PTA Background Nulls',
      platform: '64-ch EEG + rPPC vs Cz TMS; referenced to 10⁻¹⁸ optical (1 s) & ~10 ns PTA (7 orders < 100 ms)',
      measuredObservables: 'Psychometric TBW (~100–300 ms) vs. TOJ (~20–50 ms; Love et al. 2013 baseline)',
      quantitativeThreshold: 'Exact paired t-test n = 63 completers (N_enroll = 70 for attrition), d_z=0.50, α=0.01, power 0.90',
      interpretiveScope: 'Confirms ~100 ms binding is local cortical recursion, not cosmic Planck graininess',
      falsificationOrNull: 'Null selective TBW shift (BF_01 > 3) refutes parietal rTMS window model'
    }
  ]
};

export const PAPER_15_COMPANION_PAPERS: Record<'paper-2' | 'paper-3', CompanionPaperSpec> = {
  'paper-2': PAPER_2_FORMAL_PHYSICS,
  'paper-3': PAPER_3_EXPERIMENTAL_NOTE
};

export function getPaperReferences(paperId: SynthesePaperId): SyntheseReference[] {
  if (paperId === 'paper-1') {
    return filterReferencesForText(getPaperOneCorpusText());
  }
  const spec = PAPER_15_COMPANION_PAPERS[paperId];
  const baseChunks = [
    ...spec.abstract,
    spec.scopeNote,
    ...spec.chapters.flatMap((c) => [
      c.title,
      c.epigraph,
      c.leadSummary,
      ...c.chapterIntro,
      ...c.subsections.flatMap((s) => [
        s.title,
        s.epistemicFocus,
        ...s.paragraphs,
        s.theoremBox?.statement ?? '',
        ...(s.theoremBox?.proofSteps ?? []),
        s.theoremBox?.sourceNote ?? '',
        s.workedExample?.setup ?? '',
        ...(s.workedExample?.steps ?? []),
        s.workedExample?.takeaway ?? ''
      ])
    ]),
    ...(spec.fitchProofLines ?? []),
    ...(spec.post2021QuantumTable?.map((r) => `${r.programme} ${r.droppedOrModified} ${r.statusOfCutsAndFacts} ${r.openCostOrChallenge}`) ?? []),
    ...(spec.experimentSpecs?.map((e) => `${e.title} ${e.platform} ${e.measuredObservables} ${e.quantitativeThreshold} ${e.interpretiveScope} ${e.falsificationOrNull}`) ?? [])
  ];
  if (paperId === 'paper-2') {
    baseChunks.push(
      ...TABLE_6_1_RESOLUTION.map((r) => `${r.formalObject} ${r.mathematicalRole} ${r.phenomenologicalCorrelate} ${r.obstructionResolved}`),
      ...TABLE_4_0_CUT_TAXONOMY.map((r) => `${r.cutType} ${r.formalSeat} ${r.mathematicalStatus} ${r.a3Mapping}`),
      ...TABLE_7_1_IDENTITY_SYNTHESIS.map((r) => `${r.structuralCriterion} ${r.husserlPhenom} ${r.rovelliRqm} ${r.autopoiesisBio}`),
      ...SYNTHESE_INDEPENDENCE_MODELS.map((m) => `${m.domainAndStructure} ${m.diagnosticProof}`)
    );
  } else {
    baseChunks.push(
      ...TABLE_6_2_MODEL_DISCRIMINATION.map((r) => `${r.crucible} ${r.standardQmAndRqm} ${r.bohmianMechanics} ${r.everettianBranching} ${r.discriminatingSignal}`),
      ...TABLE_8_4_AUXILIARY_ASSUMPTIONS.map((r) => `${r.crucible} ${r.isolatedAuxiliaries} ${r.decouplingGuard} ${r.interdependenceNote}`),
      ...TABLE_8_1_TESTABLE_CORRELATION.map((r) => `${r.channel} ${r.targetObservable} ${r.predictedSignal} ${r.nullConsequence}`)
    );
  }
  return filterReferencesForText(baseChunks.join(' '));
}
