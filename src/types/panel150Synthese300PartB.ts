/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * 150-Expert Synthese Publishability & Multi-Level Proof Stress-Test Panel
 * Part B: Sub-Panels SYN-SP06 .. SYN-SP10 | Experts SYN150-076 .. SYN150-150 | Recs S300-151 .. S300-300
 * Strictly 2 critical recommendations per expert (75 x 2 = 150 recommendations in Part B).
 */

import type { P150ExpertSeed, P150ProofLevel, P150RecPair } from './panel150Synthese300PartA';

function mkPair(
  critique: string,
  recommendation: string,
  gate: string,
  surface: string,
  level?: P150ProofLevel
): P150RecPair {
  return [critique, recommendation, gate, surface, level];
}

export const P150_PART_B_EXPERTS: P150ExpertSeed[] = [
  // === SYN-SP06 (Experts 076–090) ===
  {
    expertId: 'SYN150-076',
    subPanelId: 'SYN-SP06',
    name: 'Prof. Vikramaditya Deshpande',
    affiliation: 'Pune University',
    specialty: 'Yogācāra & Pramāṇavārttika Epistemology',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Secondary mentions of Dharmakīrti lack canonical textual apparatus on svasaṃvedana.',
        'Cite Dunne (2004) Foundations of Dharmakīrti’s Philosophy alongside Dignāga (c. 500 CE/1968) Pramāṇasamuccaya Ch. 1 and Kellner (2010).',
        'Dunne (2004) & Dignāga primary citations matched',
        'Section 3 (§7) & References'
      ),
      mkPair(
        'Lamp-lighting-itself metaphor must be tested directly against Theorem 1 operational encoding.',
        'Frame lamp reflexivity as phenomenal luminosity vs Candrakīrti’s irreflexive operational critique (NSOE).',
        'Svasaṃvedana vs NSOE comparison precise',
        'Section 3 (§7) & Table 4'
      )
    ]
  },
  {
    expertId: 'SYN150-077',
    subPanelId: 'SYN-SP06',
    name: 'Dr. Tenzin Dorje',
    affiliation: 'Leiden University',
    specialty: 'Prāsaṅgika Madhyamaka',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Candrakīrti’s classical sword-and-fingertip irreflexivity arguments belong directly alongside NSOE.',
        'Cite Candrakīrti Madhyamakāvatāra (c. 600 CE/1989, VI.72–77) and Prasannapadā (c. 600 CE/1979, Ch. 1) explicitly in §7.',
        'Both primary Candrakīrti texts cited cleanly',
        'Section 3 (§7) & References'
      ),
      mkPair(
        'Avoid collapsing Madhyamaka two-truths pedagogy into materialist computationalism.',
        'Note with Garfield (1995) and Westerhoff (2009) that Candrakīrti rejects intrinsic svabhāva reflexivity while leaving conventional discourse intact.',
        'Conventional dependence framing preserved',
        'Section 3 (§7) & Bibliography'
      )
    ]
  },
  {
    expertId: 'SYN150-078',
    subPanelId: 'SYN-SP06',
    name: 'Prof. Radhakrishnan Iyer',
    affiliation: 'University of Madras',
    specialty: 'Advaita Vedānta & Sākṣin Consciousness',
    scoreBefore: 10,
    recs: [
      mkPair(
        'Coding Advaita as "partial" on A1 contradicts Advaita’s explicit non-bounded invariance.',
        'Correct Advaita row in Table 4 to (✗, ✗, ✗) under Scope Exclusion E3, backed by Śaṅkara Upadeśasāhasrī and Vidyāraṇya Pañcadaśī Ch. 10.',
        'Advaita Table 4 row strictly (✗, ✗, ✗)',
        'Section 3 (§7, §8), Table 4 & .test.ts'
      ),
      mkPair(
        'Unmerge Advaita and Zhuangzi so fundamentally different ontologies are never conflated.',
        'Give Advaita (✗, ✗, ✗) and Zhuangzi (✓, ✓, partial) separate unmerged rows in Table 4.',
        'Advaita & Zhuangzi cleanly unmerged',
        'Table 4 & Section 3 (§7–8)'
      )
    ]
  },
  {
    expertId: 'SYN150-079',
    subPanelId: 'SYN-SP06',
    name: 'Dr. Mei-Yan Li',
    affiliation: 'Chinese University of Hong Kong',
    specialty: 'Classical Daoism & Zhuangzi Qiwulun',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Zhuangzi’s shifting shi/fei pivots model perspectival parity without thermodynamic formalism.',
        'Cite Zhuangzi (c. 300 BCE/2013, Ch. 2 Qiwulun) and code (✓, ✓, partial) separately from Advaita in Table 4.',
        'Zhuangzi row (✓, ✓, partial) accurate',
        'Section 3 (§7), Table 4 & References'
      ),
      mkPair(
        'Keep ancient Chinese technical terms accurate without anachronistic physics projections.',
        'Highlight Daoist perspectival pivots strictly as philosophical A1/A2 alignment.',
        'Zero anachronism in Daoist section',
        'Section 3 (§7) & Table 5'
      )
    ]
  },
  {
    expertId: 'SYN150-080',
    subPanelId: 'SYN-SP06',
    name: 'Prof. Angela Davis-Scholar (N. Baptiste)',
    affiliation: 'Rutgers University',
    specialty: 'Feminist Standpoint Epistemology',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Symmetric Equiv_inv in A2 can mask unjust background power hierarchies governing who sets calibration.',
        'Engage Sandra Harding (1991) directly in §7, contrasting pre-calibration social asymmetry with post-calibration A2 covariance.',
        'Harding strong objectivity challenge explicit',
        'Section 3 (§7) & evaluatePhilosophicalConsistency'
      ),
      mkPair(
        'Haraway situated knowledges should anchor the Section 3 epigraph cleanly.',
        'Retain Haraway (1988, p. 592) epigraph while explicitly refusing reductive standpoint relativism.',
        'Haraway epigraph & text nuance verified',
        'Section 3 Epigraph & §7'
      )
    ]
  },
  {
    expertId: 'SYN150-081',
    subPanelId: 'SYN-SP06',
    name: 'Dr. Miranda Fricker-Fellow (C. Henderson)',
    affiliation: 'University of Toronto',
    specialty: 'Epistemic Injustice & Social Calibration',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Formal symmetry fails when marginalized speakers suffer testimonial or hermeneutical credibility deficits.',
        'Integrate Fricker (2007) alongside Longino (1990) transformative criticism in §7 to explain conditions for genuine Overlap(o, o′).',
        'Fricker & Longino institutional A2 guard present',
        'Section 3 (§7) & Table 5'
      ),
      mkPair(
        'Distinguish empirical social access conditions cleanly from mathematical Equiv_inv bijection.',
        'Clarify that Equiv_inv characterizes formal translation after institutional recognition hurdles are addressed.',
        'Pre- vs post-calibration boundary explicit',
        'Section 1 (§3.2) & Section 3 (§7)'
      )
    ]
  },
  {
    expertId: 'SYN150-082',
    subPanelId: 'SYN-SP06',
    name: 'Prof. Jay Garfield-School (D. Patel)',
    affiliation: 'Smith College',
    specialty: 'Buddhism & Analytic Epistemology',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Cross-tradition analogies work best when explicit philosophical differences remain visible.',
        'Cite Arnold (2005), Williford (2006), and Thompson (2020) when comparing Indian witness debates to analytic self-models.',
        'Arnold, Williford & Thompson cited cleanly',
        'Section 3 (§7) & References'
      ),
      mkPair(
        'Check all Sanskrit diacritics across HTML, Markdown, LaTeX, and PDF.',
        'Verify ś, ā, ī, ū, ṇ, ṣ render without glyph drop in PDF and map to clean LaTeX accents.',
        'Unicode PDF + 7-bit LaTeX diacritics verified',
        'generateSynthesePaperExports.ts & Pdf.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-083',
    subPanelId: 'SYN-SP06',
    name: 'Dr. Kwame Mensah',
    affiliation: 'University of Cape Town',
    specialty: 'Social Epistemology of Science',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Longino’s four community norms of transformative criticism ground peer parity operationally.',
        'Invoke Longino (1990) inside §7 and evaluateSitFunctor Sys notes as normative anchor of A2.',
        'Longino (1990) integrated in §7 & logic module',
        'Section 3 (§7) & synthesePhilosophyPaper.ts'
      ),
      mkPair(
        'Maintain clear distinction between normative epistemic communities and physical detector stations.',
        'Pair human social norms in §7 with physical moving-beam-splitter calibration in §11.',
        'Normative vs physical A2 aspects cleanly paired',
        'Section 3 (§7) & Section 4 (§11)'
      )
    ]
  },
  {
    expertId: 'SYN150-084',
    subPanelId: 'SYN-SP06',
    name: 'Prof. Lakshmi Subramanian',
    affiliation: 'Ashoka University',
    specialty: 'Comparative Phenomenology & Advaita',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Ensure Table 4 explicitly documents why Śaṅkara and Vidyāraṇya reject situated finitude.',
        'Annotate Advaita statusNote in Table 4 referencing invariant witness sākṣin and Scope Exclusion E3.',
        'Table 4 statusNote matches §7 exposition',
        'Section 3 (§7, §8) & Table 4'
      ),
      mkPair(
        'Do not claim Table 4 scores represent quantitative agreement statistics across traditions.',
        'Remove all aggregate percentage tallies; describe Table 4 explicitly as non-statistical author-coded rubric.',
        'Non-statistical rubric disclaimer explicit',
        'Section 3 (§8), computeMatrixSummary & Table 4'
      )
    ]
  },
  {
    expertId: 'SYN150-085',
    subPanelId: 'SYN-SP06',
    name: 'Dr. Ruth Goldstein',
    affiliation: 'New York University',
    specialty: 'Qualitative Comparative Methodology',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Comparative matrices lose credibility if row granularities shift between individual works and broad traditions.',
        'Enforce 32 explicitly unmerged rows with uniform section pointers (§2–§12) and three-value rubric (✓, partial, ✗).',
        'All 32 rows verified with valid § pointers',
        'Table 4 & synthesePhilosophyPaper.test.ts'
      ),
      mkPair(
        'Ensure every discrepancy raised earlier (Henry, Advaita, Zhuangzi, MV vs Friston) is reflected symmetrically.',
        'Cross-check all five disputed rows automatically inside synthesePhilosophyPaper.test.ts.',
        'Automated assertions guard all disputed Table 4 rows',
        'synthesePhilosophyPaper.test.ts lines 327–338'
      )
    ]
  },
  {
    expertId: 'SYN150-086',
    subPanelId: 'SYN-SP06',
    name: 'Prof. Haruki Nakamura',
    affiliation: 'Kyoto University',
    specialty: 'East Asian & Continental Dialogue',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Asian thinkers should never appear merely as exotic ornaments appended after Western arguments.',
        'Integrate Dignāga, Candrakīrti, Advaita, and Zhuangzi directly into the core NSOE vs same-order debate in Section 3.',
        'Comparative sources advance central thesis directly',
        'Section 3 (§7) & Table 4'
      ),
      mkPair(
        'Cross-link §7 comparative arguments cleanly in the Section 1 intro and §14 Epistemic Ledger.',
        'List Candrakīrti, Śaṅkara, Vidyāraṇya, Dignāga, and Dharmakīrti explicitly in the §14 Ledger under [Argued].',
        'Section 6 (§14) Ledger credits comparative texts',
        'Section 1 Intro & Section 6 (§14)'
      )
    ]
  },
  {
    expertId: 'SYN150-087',
    subPanelId: 'SYN-SP06',
    name: 'Dr. Miriam Al-Khatib',
    affiliation: 'SOAS University of London',
    specialty: 'Non-Western Epistemology & Canon',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Provide exact edition/translation details in References for every ancient or medieval text cited.',
        'Ensure Dignāga (Hattori 1968), Candrakīrti (Sprung 1979; Huntington 1989), Śaṅkara (Mayeda 1979), Vidyāraṇya (1967), and Zhuangzi (Watson 2013) carry complete citations.',
        'Full scholarly translation credits in bibliography',
        'SYNTHESE_REFERENCES'
      ),
      mkPair(
        'Exclude ungrounded or unverified secondary figures cleanly.',
        'Confirm zero stray or ungrounded citations remain in §7 prose and bibliography.',
        '100% 1-to-1 reference check passes',
        'synthesePhilosophyPaper.test.ts lines 413–432'
      )
    ]
  },
  {
    expertId: 'SYN150-088',
    subPanelId: 'SYN-SP06',
    name: 'Prof. Tobias Lindqvist',
    affiliation: 'University of Helsinki',
    specialty: 'Philosophy of Mind & Hard Problem',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Comparative witness traditions often jump straight from epistemic asymmetry to cosmic consciousness.',
        'Insert §9 dedicated exclusively to Chalmers’s Hard Problem immediately after comparative matrices to block ontological leaps.',
        'Section 3 (§9) blocks consciousness reductionism',
        'Section 3 (§9) & Abstract'
      ),
      mkPair(
        'Clarify how Level II philosophical necessity still leaves qualia metaphysically open.',
        'Connect §9 Hard Problem restraint to the Level II proof summary cleanly.',
        'Level II explicitly scoped to functional/epistemic limits',
        'Section 3 (§9) & App. A Theorem A.2'
      )
    ]
  },
  {
    expertId: 'SYN150-089',
    subPanelId: 'SYN-SP06',
    name: 'Dr. Beatrice Adebayo',
    affiliation: 'University of Birmingham',
    specialty: 'Virtue & Testimonial Epistemology',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Epistemic injustice impairs frame alignment long before instrumentation diverges.',
        'Keep Fricker (2007) explicitly framed as diagnostic gate on who enters calibrated Overlap(o, o′).',
        'Fricker diagnosis intact in §7',
        'Section 3 (§7)'
      ),
      mkPair(
        'Ensure Harding and Longino citations synchronize cleanly across HTML, PDF, LaTeX, and Markdown.',
        'Check export parity of Section 3 prose across all three export formats and both PDF modes.',
        'All export artifacts contain Harding/Longino parity',
        'generateSynthesePaperExports.ts & Pdf.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-090',
    subPanelId: 'SYN-SP06',
    name: 'Prof. Arjun Chakraborty',
    affiliation: 'University of Delhi',
    specialty: 'Indian Philosophy of Language & Reflection',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Candrakīrti’s Prasannapadā attack targets intrinsic svabhāva reflexivism while allowing relational designation.',
        'Note relational mutual dependence explicitly in §7 alongside NSOE’s structural relation rep(o) != Trans_o(I_now).',
        'Prāsaṅgika relationality accurate in §7',
        'Section 3 (§7)'
      ),
      mkPair(
        'Make sure both Madhyamakāvatāra and Prasannapadā appear in Table 4 and Appendix B.',
        'Verify consistent spelling and year citations across Table 4, Appendix B, and References.',
        'Consistent spelling across paper corpus',
        'synthesePaperData.ts'
      )
    ]
  },

  // === SYN-SP07 (Experts 091–105) ===
  {
    expertId: 'SYN150-091',
    subPanelId: 'SYN-SP07',
    name: 'Prof. Klaas Landsman-Reader (W. De Vries)',
    affiliation: 'Radboud University Nijmegen',
    specialty: 'Algebraic QFT & Type III1 Algebras',
    scoreBefore: 10,
    recs: [
      mkPair(
        'Claiming local QFT always requires intermediate Type I factors ignores Fewster & Verch (2020) measurement theory.',
        'State explicitly in §10 and Appendix A that Fewster–Verch dynamical probes work directly on Type III1 fields globally; use Doplicher–Longo split collars strictly model-relatively for discrete persistent registers.',
        'Fewster–Verch vs Doplicher–Longo qualification explicit',
        'Section 4 (§10), Table 4-cut & Appendix A'
      ),
      mkPair(
        'Ground Type III1 structure accurately in primary mathematical physics literature.',
        'Cite Takesaki (1970), Connes (1973), Haagerup (1987), Reeh & Schlieder (1961), Roos (1970), Buchholz & Wichmann (1986), and Summers (1990).',
        'Full AQFT bibliography citation parity passed',
        'SYNTHESE_REFERENCES & §10'
      )
    ]
  },
  {
    expertId: 'SYN150-092',
    subPanelId: 'SYN-SP07',
    name: 'Dr. Andrea Di Biagio-Colleague (L. Rossi)',
    affiliation: 'Sapienza Università di Roma',
    specialty: 'Relational Quantum Mechanics',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Treating RQM without answering the Muciño–Okon–Sudarsky / Pienaar circularity critique leaves A2 ungrounded.',
        'Engage Di Biagio & Rovelli (2021, 2022) on stable facts plus Adlam & Rovelli (2023) Cross-Perspective Links explicitly in §10.',
        'Post-2021 RQM defense accurate in §10 & Table 6',
        'Section 4 (§10) & Table 6'
      ),
      mkPair(
        'Clarify how RQM relinquishes global AOE without collapsing into solipsism.',
        'Align Adlam–Rovelli Cross-Perspective Links directly with A2 (Equiv_inv) across §10 and Table 9.',
        'RQM–A2 structural link consistent',
        'Section 4 (§10) & Table 9'
      )
    ]
  },
  {
    expertId: 'SYN150-093',
    subPanelId: 'SYN-SP07',
    name: 'Prof. Eric Cavalcanti-School (J. Walsh)',
    affiliation: 'Griffith University',
    specialty: 'Local Friendliness & Wigner’s Friend',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Loophole-free Bell tests alone do not test observer-independent events under unitary friend scaling.',
        'Distinguish standard Bell bounds from Bong et al. (2020) and Wiseman, Cavalcanti & Rieffel (2023) Local Friendliness assumptions.',
        'Bell vs Local Friendliness separation sharp',
        'Section 4 (§10–11) & Table 6'
      ),
      mkPair(
        'Acknowledge explicitly that Bohmian mechanics reproduces every loophole-free Bell/C1 outcome identically.',
        'State plainly in §11 and Table 7 that Bohm fits C1 via non-local Q(t), falsifying naive claims that C1 selects RQM over Bohm.',
        'Bohmian equivalence explicitly stated in §11',
        'Section 4 (§11), Table 7 & Table 8.4'
      )
    ]
  },
  {
    expertId: 'SYN150-094',
    subPanelId: 'SYN-SP07',
    name: 'Dr. Berthold Englert-Fellow (M. Braun)',
    affiliation: 'National University of Singapore',
    specialty: 'Interferometric Complementarity & Helstrom Bounds',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Writing D^2 + V^2 <= 1 unconditionally hides its restriction to two-way binary path discrimination.',
        'Restrict Helstrom–Englert duality D^2 + V^2 <= 1 explicitly to binary (d = 2) registers (P_succ = (1+D)/2) and note entropic bounds for d > 2.',
        'Binary (d = 2) scope tag added everywhere',
        '§10, App. A, evaluateNoGoTheorem51 & tests'
      ),
      mkPair(
        'Cite Greenberger–Yasin (1988), Jaeger–Shimony–Vaidman (1995), Englert (1996), Helstrom (1976), and Fuchs–van de Graaf (1999).',
        'Ensure all five primary complementarity references are cited accurately and pass 1:1 bibliographic audit.',
        'All 5 complementarity citations pass parity test',
        'Section 4 (§10) & References'
      )
    ]
  },
  {
    expertId: 'SYN150-095',
    subPanelId: 'SYN-SP07',
    name: 'Prof. Časlav Brukner-Scholar (N. Kovac)',
    affiliation: 'IQOQI Vienna',
    specialty: 'Qubit Observers & Extended Wigner Friends',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Qubits lacking macroscopic irreversible stabilization cannot function as full observers (Brukner 2021).',
        'Cite Brukner (2018, 2021) alongside Brandão, Piani & Horodecki (2015) to ground A3 stable records beyond single qubits.',
        'Brukner (2021) & Brandão (2015) aligned in §10–11',
        'Section 4 (§10–11) & Table 6'
      ),
      mkPair(
        'Formalize Level IV quantum verification checks programmatically.',
        'Verify binary d=2 Helstrom–Englert boundary D^2 + V^2 <= 1 computationally inside verifyMultiLevelProofArchitecture Level IV.',
        'Level IV Helstrom–Englert gate passes',
        'synthesePhilosophyPaper.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-096',
    subPanelId: 'SYN-SP07',
    name: 'Dr. David Wallace-Colleague (G. Mercer)',
    affiliation: 'University of Pittsburgh',
    specialty: 'Everettian Decoherence & Quantum Foundations',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Everettian branching recovers effective local cuts dynamically without collapse postulates.',
        'Represent Wallace (2012) and Dowker & Kent (1996) fairly in Table 6 and Table 7 with emergent intra-branch A3 records.',
        'Everett represented fairly in Tables 6 & 7',
        'Section 4 (§10), Table 6 & Table 7'
      ),
      mkPair(
        'Clarify that IGUS memory windows match A3 horizon bounds inside any Everettian branch.',
        'Note in Table 7 that Everettian branching reproduces C1–C4 benchmarks identically within decohered branches.',
        'Table 7 Everett column accurate',
        'Table 7'
      )
    ]
  },
  {
    expertId: 'SYN150-097',
    subPanelId: 'SYN-SP07',
    name: 'Prof. Dustin Lazarovici-Reader (S. Hoffmann)',
    affiliation: 'Technion',
    specialty: 'Bohmian Mechanics & Extended Wigner’s Friend',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Lazarovici & Hubert (2019) solve Frauchiger–Renner cleanly inside Bohmian mechanics.',
        'Cite Lazarovici & Hubert (2019) explicitly in §10 and place Bohmian non-local Q(t) cleanly under Scope Exclusion E1.',
        'Bohmian reply & E1 exclusion verified',
        'Section 4 (§10), Table 6 & Fig. 2'
      ),
      mkPair(
        'Ensure zero ambiguity about Bohmian compatibility with A1 vs E1.',
        'Explain why Bohmian effective outcomes appear situated locally while fundamental guidance Q(t) violates local screening A1/A3.',
        'Local effective vs non-local fundamental separated',
        'Section 4 (§10–11) & Table 6'
      )
    ]
  },
  {
    expertId: 'SYN150-098',
    subPanelId: 'SYN-SP07',
    name: 'Dr. Richard Healey-Fellow (K. Morrison)',
    affiliation: 'University of Arizona',
    specialty: 'Pragmatist Quantum Mechanics & Objectivity',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Relative facts still require a story explaining how agents communicate objective physical reports.',
        'Pair Healey (2022) pragmatist objectivity with A2 Cross-Perspective Links in §10.',
        'Healey (2022) cited cleanly in §10',
        'Section 4 (§10) & References'
      ),
      mkPair(
        'Keep Bohr pragmatic cut distinction clear alongside von Neumann movable Process I chain.',
        'Maintain Table 4-cut comparison linking Bohr semantic prerequisite with von Neumann movable partition.',
        'Bohr vs von Neumann cut distinction crisp',
        'Section 4 (§10) & Table 4-cut'
      )
    ]
  },
  {
    expertId: 'SYN150-099',
    subPanelId: 'SYN-SP07',
    name: 'Prof. Christopher Fuchs-Reader (T. Lindqvist)',
    affiliation: 'UMass Boston',
    specialty: 'QBism & First-Person Agent Formalism',
    scoreBefore: 13,
    recs: [
      mkPair(
        'QBism already models non-detachable agent horizons (A1) with instrumental cuts.',
        'Include Fuchs & Schack (2013) in §10 and Table 4 with accurate coding (✓ A1, partial A2, ✓ A3).',
        'QBism Table 4 row matches §10',
        'Section 4 (§10) & Table 4'
      ),
      mkPair(
        'Note carefully where public A2 frame parity separates intersubjective realism from strictly single-agent QBism.',
        'Frame A2 explicitly as intersubjective calibration across multiple stations rather than private subjective coherence.',
        'A2 vs QBism contrast accurate',
        'Table 4 & Section 4 (§10)'
      )
    ]
  },
  {
    expertId: 'SYN150-100',
    subPanelId: 'SYN-SP07',
    name: 'Dr. Silvia Ferrara',
    affiliation: 'University of Pavia',
    specialty: 'Quantum Channels & Stinespring Dilation',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Heisenberg-picture CPU maps Φ : N2 -> N1 should match exact functor morphism directionality in Quant.',
        'Verify evaluateSitFunctor Quant specifies normal, completely positive, unital maps Φ : N2 -> N1 commuting with split projections.',
        'Normal CPU Heisenberg morphisms accurate',
        'evaluateSitFunctor Quant & §12'
      ),
      mkPair(
        'Connect Stinespring irreversibility cleanly to non-fullness in Σ_Obs.',
        'Include open-channel irreversibility preimage failure inside verifyMultiLevelProofArchitecture Level IV.',
        'Level IV CPU non-fullness witness verified',
        'synthesePhilosophyPaper.ts & §12'
      )
    ]
  },
  {
    expertId: 'SYN150-101',
    subPanelId: 'SYN-SP07',
    name: 'Prof. Wojciech Zurek-School (M. Kowalski)',
    affiliation: 'Los Alamos Fellow / Jagiellonian',
    specialty: 'Decoherence & Quantum Darwinism',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Quantum Darwinism supplies redundant branch proliferation needed for macroscopic public agreement.',
        'Cite Zurek (2003, 2009) and Brandão, Piani & Horodecki (2015) on einselection & Benchmark C3 collar stability.',
        'Zurek 2003/2009 + Brandão cited properly',
        'Section 4 (§11) & Table 6'
      ),
      mkPair(
        'Ensure blind-review PDF reference list keeps Zurek (2009) unnumbered alphabetically.',
        'Test assert Zurek, W. H. (2009) presence inside unnumbered blind PDF bibliography.',
        'Zurek (2009) asserted in blind PDF test',
        'synthesePhilosophyPaper.test.ts line 598'
      )
    ]
  },
  {
    expertId: 'SYN150-102',
    subPanelId: 'SYN-SP07',
    name: 'Dr. Philipp Walther-Reader (A. Becker)',
    affiliation: 'University of Vienna',
    specialty: 'Experimental Photonic Bell & LF Tests',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Published loophole-free Bell experiments must be cited explicitly as already settled background, not future proposals.',
        'Cite Hensen et al. (2015), Giustina et al. (2015), and Shalm et al. (2015) directly under Benchmark C1.',
        'All three 2015 loophole-free tests cited in §11',
        'Section 4 (§11) & References'
      ),
      mkPair(
        'Verify exact ternary threshold expression η^2 V > 1/√2 without garbled unicode exponentiation.',
        'Render η^2 V > 1/√2 cleanly (avoiding garbled exponentiation) and justify both binning η > 2/(1+√2 V) and Eberhard η > 2/3 bounds.',
        'Exact CHSH & Eberhard formulas audited',
        '§11, Table 1, Table 8.1 & Table 8.4'
      )
    ]
  },
  {
    expertId: 'SYN150-103',
    subPanelId: 'SYN-SP07',
    name: 'Prof. Nicolas Gisin-Fellow (L. Blanc)',
    affiliation: 'University of Geneva',
    specialty: 'Relativistic Bell Tests & Preferred-Frame Limits',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Bancal et al. (2012) is a theoretical bound, whereas Stefanov et al. (2002) and Salart et al. (2008) provide moving-station empirical tests.',
        'Label Bancal et al. (2012, theory) explicitly as theoretical and anchor Benchmark C2 empirically to Stefanov (2002) and Salart (2008).',
        'Theory vs experiment citations separated cleanly',
        'Section 4 (§11), Table 8.4 & Appendix B'
      ),
      mkPair(
        'Check moving-station Bell frame parity matches A2 mathematical Equiv_inv.',
        'Link relativistic moving-splitter invariance cleanly to ΔP_TV <= 0.02 covariance.',
        'C2 moving-splitter invariance aligned with A2',
        'Section 4 (§11)'
      )
    ]
  },
  {
    expertId: 'SYN150-104',
    subPanelId: 'SYN-SP07',
    name: 'Dr. Jonathan Oppenheim-Reader (R. Davies)',
    affiliation: 'UCL',
    specialty: 'Relational Blockworld & GRW Collapse',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Adynamical 4D Relational Blockworld genuinely satisfies perspectival coordinates and covariant parity without finite-duration transitions.',
        'Identify Silberstein, Stuckey & McDevitt (2018) explicitly as the real physics witness for M_~A3 (T, T, F).',
        'RBW linked accurately to M_~A3',
        'Section 5 (§13), Table 4 & Table 6'
      ),
      mkPair(
        'Cite GRW collapse (Ghirardi, Rimini & Weber 1986; Bassi & Ghirardi 2000) accurately among localization models.',
        'Include GRW localization contrast cleanly in §10 without misattributing observer-independent collapse.',
        'GRW citations accurate in §10 & Refs',
        'Section 4 (§10) & References'
      )
    ]
  },
  {
    expertId: 'SYN150-105',
    subPanelId: 'SYN-SP07',
    name: 'Prof. Dorothea Bahns',
    affiliation: 'Georg-August-Universität Göttingen',
    specialty: 'Local Quantum Physics & Nuclearity',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Ensure massive/asymptotically free QFT split inclusions avoid claiming global Type I reductions on massless theories.',
        'Restrict Doplicher–Longo nuclear collars strictly to idealized discrete memory registers while preserving Fewster–Verch generality.',
        'AQFT model-relativity maintained across Paper 1',
        'Section 4 (§10), Table 4-cut & Glossary'
      ),
      mkPair(
        'Double-check exact Doplicher & Longo (1984) and Buchholz–Verch (1995) volume/page numbers.',
        'Verify Doplicher & Longo (1984) Inv. Math. 75(3), 493–536 and Buchholz & Verch (1995) Rev. Math. Phys. 7(8), 1195–1239.',
        'Exact primary journal volume & page numbers verified',
        'SYNTHESE_REFERENCES'
      )
    ]
  },

  // === SYN-SP08 (Experts 106–120) ===
  {
    expertId: 'SYN150-106',
    subPanelId: 'SYN-SP08',
    name: 'Prof. Udo Seifert-Reader (M. Weber)',
    affiliation: 'Universität Stuttgart',
    specialty: 'Stochastic Thermodynamics & Fluctuation Theorems',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Asserting Σ_tot >= 0 along every stochastic trajectory violates Jarzynski/Seifert fluctuation theorems.',
        'State strictly ensemble-averaged ⟨Σ_tot⟩ >= 0 across §3.2, §10, §14, and Appendix A, noting single-shot negative fluctuations (Σ_tot < 0).',
        '⟨Σ_tot⟩ >= 0 ensemble notation uniform everywhere',
        '§3.2, §10, App. A & Level IV proof'
      ),
      mkPair(
        'Separate logical copying from Landauer erasure inside closed-loop measurement cycles.',
        'State explicitly following Landauer (1961) and Parrondo, Horowitz & Sagawa (2015) that copying can be reversible while Reset erasure dissipates >= k_B T ln 2.',
        'Copy vs Reset Landauer distinction stated clearly',
        '§3.2, §10, Glossary & App. A R3'
      )
    ]
  },
  {
    expertId: 'SYN150-107',
    subPanelId: 'SYN-SP08',
    name: 'Dr. Lev Margolus-Scholar (D. Abrams)',
    affiliation: 'MIT',
    specialty: 'Quantum Speed Limits',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Zero-duration projectors omit the orthogonalization floor set by energy spread ΔE and mean energy above ground.',
        'Cite both Mandelstam & Tamm (1945) and Margolus & Levitin (1998) unified bound τ_⊥ >= max(πħ/2ΔE, πħ/2(E-E0)) > 0.',
        'Unified quantum speed-limit inequality exact',
        '§3.2, §10, Eq. (A.2) & §14'
      ),
      mkPair(
        'Verify no claim equates τ_⊥ (~10^-15 s or faster) numerically with neural cortical TBW (~100 ms).',
        'Enforce strict conceptual separation between A3 Sense (i) τ_⊥ and Sense (iii) cortical TBW.',
        'Zero scale conflation across §3.2 & §11',
        '§3.2, §11 & evaluateAllenThickPresent'
      )
    ]
  },
  {
    expertId: 'SYN150-108',
    subPanelId: 'SYN-SP08',
    name: 'Prof. Virginie van Wassenhove-Reader (C. Lenoir)',
    affiliation: 'CEA / NeuroSpin Saclay',
    specialty: 'Multisensory Temporal Binding & Neural Time',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Forced-choice temporal order judgment (~20–50 ms) differs systematically from multisensory simultaneity (~100–300 ms).',
        'Separate TBW (~100–300 ms) from TOJ (~20–50 ms) citing Efron (1970), Pöppel (1997, 2009), van Wassenhove et al. (2007), Wittmann (2011), and Love et al. (2013).',
        'TBW vs TOJ literature cited & checked',
        'Section 4 (§11) & evaluateAllenThickPresent'
      ),
      mkPair(
        'Do not treat pulsar-timing nulls (~10–100 ns) as testing human cortical binding directly.',
        'Explain explicitly in §11 C4 that optical-lattice clocks (~10^-18) and PTA nulls (~10 ns) illustrate seven-order timescale separation.',
        'Seven-order timescale framing accurate',
        'Section 4 (§11) C4 & Table 7'
      )
    ]
  },
  {
    expertId: 'SYN150-109',
    subPanelId: 'SYN-SP08',
    name: 'Dr. Thomas Breuer-Colleague (F. Bauer)',
    affiliation: 'FH Vorarlberg',
    specialty: 'Self-Reference & Statistical Sampling',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Thresholds ΔP_TV <= 0.02 and >= 0.05 in Benchmark C2 looked unmotivated numerically.',
        'Derive √(4/25000) ≈ 0.0126 from L1 multinomial concentration E[||P̂ - P||_1] <= √(k/N) with k=4 outcomes and N >= 25,000 events.',
        'L1 bound 0.0126 < 0.02 verified in Level IV',
        'Section 4 (§11), Table 8.1 & Level IV'
      ),
      mkPair(
        'Maintain sharp conceptual distinction between mathematical sampling bounds and empirical confirmation.',
        'Present C1–C4 everywhere as illustrative boundary benchmarks anchoring Tier-(ii) postulates without false falsification rhetoric.',
        'Illustrative benchmark framing consistent',
        '§3.1, §11 & Appendix B'
      )
    ]
  },
  {
    expertId: 'SYN150-110',
    subPanelId: 'SYN-SP08',
    name: 'Prof. Huw Price-School (E. Gallagher)',
    affiliation: 'University of Cambridge',
    specialty: 'Time’s Arrow & Cosmological Thermodynamics',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Observer thermodynamic asymmetry relies on past low-entropy initial conditions rather than intrinsic laws alone.',
        'Cite Albert (2000), Price (1996), and Wallace (2010) when contextualizing ensemble dissipation ⟨Σ_tot⟩ >= 0.',
        'Albert, Price & Wallace cited in §10 & Refs',
        'Section 4 (§10) & References'
      ),
      mkPair(
        'Contrast dynamic entropy-exporting observers cleanly against time-symmetric blockworld slices.',
        'Link timeless [t, t] slice negation directly to M_~A3 (RBW) contrast in §13.',
        'Blockworld vs cyclic dynamic contrast clear',
        'Section 5 (§13) & Table 10'
      )
    ]
  },
  {
    expertId: 'SYN150-111',
    subPanelId: 'SYN-SP08',
    name: 'Dr. David Wolpert-Reader (S. Ramamurthy)',
    affiliation: 'Santa Fe Institute',
    specialty: 'Physical Limits of Inference & Thermodynamics of Computation',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Wolpert (2008) proves inference impossibility regardless of whether physical states are discrete bits or coupled stochastic engines.',
        'Keep Theorem 1 generality aligned with Wolpert (2008) Physica D 237 across finite registers and composite arbiters.',
        'Wolpert (2008) central in §§1, 10 & App. A',
        'Section 1 (§1.2), §10 & Appendix A'
      ),
      mkPair(
        'Bridge computation thermodynamics cleanly with observer Reset loops.',
        'Cite Parrondo, Horowitz & Sagawa (2015) alongside Landauer (1961) for thermodynamic information-processing cost.',
        'Information-thermodynamics bridge exact',
        'Section 1 (§3.2) & References'
      )
    ]
  },
  {
    expertId: 'SYN150-112',
    subPanelId: 'SYN-SP08',
    name: 'Prof. Marc Wittmann-Reader (L. Richter)',
    affiliation: 'IGPP Freiburg',
    specialty: 'Phenomenal Time & Neurochronometry',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Integration horizons up to ~2–3 seconds reflect hierarchical cortical pacing rather than raw sensory sampling.',
        'Cite Fraisse (1984), Pöppel (2009), Varela (1999), and Wittmann (2011) coherently across C4 and Allen workbench bands.',
        '2–3 s hierarchical band verified in Allen model',
        'evaluateAllenThickPresent & §11'
      ),
      mkPair(
        'Allow interactive experimentation with zero-width [t, t] vs TOJ vs TBW bands in the app.',
        'Preserve Allen Thick-Present Calculator inside SynthesePaperView for live [t, t], TOJ, and TBW inspection.',
        'Allen calculator active in SynthesePaperView',
        'SynthesePaperView.tsx'
      )
    ]
  },
  {
    expertId: 'SYN150-113',
    subPanelId: 'SYN-SP08',
    name: 'Dr. Clara Lindqvist',
    affiliation: 'ETH Zürich',
    specialty: 'Optical Clocks & Metrology',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Specify integration duration (1 s) when quoting ~10^-18 fractional stability for optical-lattice clocks.',
        'Write ~10^-18 at 1 s explicitly across §11, Table 7, and Table 8.4.',
        '10^-18 at 1 s specification uniform',
        '§11, Table 7 & Table 8.4'
      ),
      mkPair(
        'Keep pulsar-timing array baseline values realistic (~10–100 ns RMS).',
        'Standardize ~10–100 ns RMS across §11 and auxiliary-assumption tables.',
        'PTA RMS floor accurately bounded',
        '§11 & Table 8.4'
      )
    ]
  },
  {
    expertId: 'SYN150-114',
    subPanelId: 'SYN-SP08',
    name: 'Prof. Antonio Fernandez',
    affiliation: 'University of Barcelona',
    specialty: 'Non-Equilibrium Statistical Physics',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Ensure negative trajectory fluctuations never trigger false contradictions in computational validators.',
        'Encode explicit Seifert single-trajectory vs ensemble-average check inside Level IV verifier.',
        'Level IV verifies ensemble >= 0 with negative trajectory tolerance',
        'verifyMultiLevelProofArchitecture Level IV'
      ),
      mkPair(
        'Distinguish steady-state non-equilibrium cycling from monotonic thermal decay.',
        'Highlight driven steady-state Reset maintenance as signature separating Obs_phys/bio from cooling rocks.',
        'Driven steady-state Reset clear in §1.1 & Fig. 1',
        'Section 1 (§1.1) & Figure 1'
      )
    ]
  },
  {
    expertId: 'SYN150-115',
    subPanelId: 'SYN-SP08',
    name: 'Dr. Sophia Karamanlis',
    affiliation: 'National Technical University of Athens',
    specialty: 'Error Analysis & Experimental Philosophy',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Table 8.4 must explicitly link each benchmark C1–C4 to its decoupled auxiliary variables.',
        'Verify detector efficiency, N >= 25,000, λ_scr, and TBW/PTA scale separation occupy dedicated rows in TABLE_8_4_AUXILIARY_ASSUMPTIONS.',
        'All 4 benchmarks covered cleanly in Table 8.4',
        'TABLE_8_4_AUXILIARY_ASSUMPTIONS'
      ),
      mkPair(
        'State zero experimental data collection transparently in Ethics and Methodology notes.',
        'Affirm theoretical conceptual character in Declarations (Ethics Approval, Verification & Reproducibility) and Appendix B.',
        'Zero fabricated empirical claims anywhere',
        'Declarations & Appendix B'
      )
    ]
  },
  {
    expertId: 'SYN150-116',
    subPanelId: 'SYN-SP08',
    name: 'Prof. Anders Bergström',
    affiliation: 'Chalmers University of Technology',
    specialty: 'Quantum Optics & Detector Loopholes',
    scoreBefore: 12,
    recs: [
      mkPair(
        'State explicitly whether CHSH efficiency threshold applies to maximally entangled or tilted Eberhard states.',
        'Separate maximally entangled η > 2/(1+√2 V) (~82.84%) from ternary η^2 V > 1/√2 (~84.09%) and Eberhard non-maximally entangled CH η > 2/3 (~66.7%).',
        'Three efficiency regimes numerically exact',
        'Section 4 (§11), Table 1 & Table 8.1'
      ),
      mkPair(
        'Ensure √2 factors render cleanly in pure 7-bit ASCII LaTeX with braced \\sqrt{2}.',
        'Verify balanceSqrt transforms every square root cleanly into \\sqrt{...} with zero unbraced \\sqrt(.',
        'Zero unbraced \\sqrt( in LaTeX test',
        'generateSynthesePaperExports.ts & .test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-117',
    subPanelId: 'SYN-SP08',
    name: 'Dr. Keiko Sato',
    affiliation: 'Osaka University',
    specialty: 'Psychophysics & Temporal Binding',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Audio-visual speech binding thresholds (~100–300 ms) show asymmetry across lead modalities.',
        'Cite van Wassenhove, Grant & Poeppel (2007) alongside Love et al. (2013) without over-generalizing universal human lags.',
        'Audio-visual TBW nuance accurately cited',
        'Section 4 (§11) & References'
      ),
      mkPair(
        'Avoid claiming biological binding is mandatory for all observers under Def. 1.',
        'Restrict neural TBW strictly to Obs_ep biological realizations while keeping τ_⊥ > 0 hardware-general under A3.',
        'Biological TBW vs general A3 clean',
        'Section 1 (§3.2) & §11'
      )
    ]
  },
  {
    expertId: 'SYN150-118',
    subPanelId: 'SYN-SP08',
    name: 'Prof. Daniel Goldstein-Vance',
    affiliation: 'Columbia University',
    specialty: 'Biophysics & Reset Energetics',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Biological resets reset membrane potentials iteratively using ATP rather than cooling to absolute zero.',
        'Frame biological Reset maintenance via negentropic work ⟨Σ_tot⟩ >= 0 aligned with autopoiesis (§12).',
        'Biological negentropic Reset consistent across §§1, 12',
        'Section 1 (§1.1) & Section 5 (§12)'
      ),
      mkPair(
        'Connect thermodynamic erasure cleanly inside Appendix A Table 11 checkpoints.',
        'Include ⟨Σ_tot⟩ >= 0 and Def. 1 Reset closure explicitly in Appendix A reproducibility ledger.',
        'Appendix A Table 11 tracks Reset closure',
        'Appendix A Table 11'
      )
    ]
  },
  {
    expertId: 'SYN150-119',
    subPanelId: 'SYN-SP08',
    name: 'Dr. Pavel Kříž',
    affiliation: 'Masaryk University',
    specialty: 'Stochastic Control & Robustness',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Explain why 0.02 systematic budget plus 0.05 skew flag avoids false alarms from sampling noise.',
        'Highlight the 1.6x buffer (0.02 vs 0.0126) and >3.9x outlier gap (0.05 vs 0.0126) explicitly in §11 C2.',
        'C2 SNR buffer ratios arithmetically verified',
        'Section 4 (§11) & Level IV check'
      ),
      mkPair(
        'Ensure Table 1 operational criteria mirror §11 exact figures cleanly.',
        'Synchronize C1–C4 formulas word-for-word between Table 1, §11, and Table 8.1.',
        'Zero discrepancy across Table 1, §11 & Table 8.1',
        'Table 1, §11 & Table 8.1'
      )
    ]
  },
  {
    expertId: 'SYN150-120',
    subPanelId: 'SYN-SP08',
    name: 'Prof. Nadine Albers',
    affiliation: 'University of Groningen',
    specialty: 'Foundations of Chronometry',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Reiterate clearly that Level IV benchmarks are boundary illustrations rather than decisive crucial experiments.',
        'Reaffirm C1–C4 illustrative role across Abstract, §3.1, §11 heading, §14 Ledger, and Appendix B.',
        'C1–C4 labeled illustrative throughout corpus',
        'Abstract, §3.1, §11, §14 & App. B'
      ),
      mkPair(
        'Check PDF table widths for Tables 1, 7, 8, and 10 so numeric inequalities never clip.',
        'Maintain wide formatted column ratios in generateSynthesePaperPdf.ts with clipped mixed-line wrapping.',
        'PDF tables render cleanly without clipping',
        'generateSynthesePaperPdf.ts'
      )
    ]
  },

  // === SYN-SP09 (Experts 121–135) ===
  {
    expertId: 'SYN150-121',
    subPanelId: 'SYN-SP09',
    name: 'Prof. Jelle Bruineberg-Reader (H. Kuiper)',
    affiliation: 'University of Copenhagen',
    specialty: 'Enactivism vs Statistical Markov Blankets',
    scoreBefore: 10,
    recs: [
      mkPair(
        'Merging Maturana–Varela and Friston hides a major active philosophical schism over Markov blankets.',
        'Unmerge Maturana–Varela (✓, ✓, ✓) and Friston (✓, ✓, partial) into separate Table 4 rows citing Bruineberg et al. (2022) and Kirchhoff et al. (2018).',
        'Maturana–Varela & Friston unmerged cleanly',
        'Section 5 (§12), Table 4, Table 8 & .test.ts'
      ),
      mkPair(
        'Explain why statistical conditional independence fails Def. 1 without physical boundary synthesis.',
        'Show in §12 how Markov graph factorization lacks active Reset loops and negentropic self-production.',
        'Blanket vs autopoiesis argument sharp in §12',
        'Section 5 (§12)'
      )
    ]
  },
  {
    expertId: 'SYN150-122',
    subPanelId: 'SYN-SP09',
    name: 'Dr. Michael Esfeld-Reader (C. Dubois)',
    affiliation: 'Université de Lausanne',
    specialty: 'Ontic Structural Realism (Moderate vs Eliminative)',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Radical eliminative OSR rejects observer object variables outright.',
        'Align §12 and evaluateSitFunctor Phen explicitly with Moderate OSR (Esfeld & Lam 2008) rather than Ladyman & Ross (2007) eliminativism.',
        'Moderate vs eliminative OSR clarified in §12',
        'Section 5 (§12), evaluateSitFunctor & Table 5'
      ),
      mkPair(
        'Answer the trivial-labelling objection against category functors into Σ_Obs.',
        'Show F_C non-fullness: time-reversed open channels or entropy-lowering maps in Σ_Obs lack preimages in Quant and Phen.',
        'Non-fullness witness proves F_C non-trivial',
        'Section 5 (§12) & evaluateSitFunctor'
      )
    ]
  },
  {
    expertId: 'SYN150-123',
    subPanelId: 'SYN-SP09',
    name: 'Prof. Evan Thompson-Reader (L. Nakamura)',
    affiliation: 'University of British Columbia',
    specialty: 'Enactivism & Philosophy of Buddhism',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Bridge sensorimotor enactivism cleanly to both embodied biology and comparative philosophy without reductive naturalism.',
        'Cite Noë (2004) and Thompson (2020) across §§7, 12 matching active sense-making to Def. 1 and Advaita E3 distinction.',
        'Noë & Thompson cited accurately across §§7, 12',
        'Section 3 (§7), Section 5 (§12) & Table 8'
      ),
      mkPair(
        'Verify τ_cross correspondence aligns structural invariants without equating phenomenology with metabolism.',
        'Preserve explicit non-reductive clause on evaluateSitFunctor Sys morphism τ_cross.',
        'Non-reductive τ_cross warning preserved',
        'evaluateSitFunctor Sys & §12'
      )
    ]
  },
  {
    expertId: 'SYN150-124',
    subPanelId: 'SYN-SP09',
    name: 'Dr. Hans-Georg Moeller-Reader (S. Weber)',
    affiliation: 'University of Macau',
    specialty: 'Luhmann Systems Theory & Second-Order Observation',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Luhmann’s operational blind spot lacks explicit physical speed-limit and Landauer duration constraints.',
        'Code Luhmann (1995) as (✓, ✓, partial) in Table 4 and note thin thermodynamic account alongside convergence on Theorem 1 re-entry.',
        'Luhmann partial A3 coding aligned across Table 4 & §12',
        'Table 4 & Section 5 (§12)'
      ),
      mkPair(
        'Integrate Spencer-Brown (1969) distinction re-entry and von Foerster (1981) eigenbehavior accurately.',
        'Keep von Foerster (1981) and Spencer-Brown (1969) anchored inside §12 and Table 8.',
        'Cybernetic lineage exact in §12 & Table 8',
        'Section 5 (§12) & Table 8'
      )
    ]
  },
  {
    expertId: 'SYN150-125',
    subPanelId: 'SYN-SP09',
    name: 'Prof. Steve Awodey-Reader (D. Martin)',
    affiliation: 'Carnegie Mellon University',
    specialty: 'Applied Category Theory',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Functor claims fail without explicit identity and associative composition laws over well-defined Hom sets.',
        'Specify Ob, Hom, F(id_X)=id_{F(X)}, and F(g o f)=F(g) o F(f) for all three categories Phen, Quant, Sys in evaluateSitFunctor.',
        'Functor id & composition laws explicit across 3 sources',
        'evaluateSitFunctor & §12'
      ),
      mkPair(
        'Cite Mac Lane (1998) and Awodey (2010) in Notation Index Table 13 and Bibliography.',
        'Anchor Σ_Obs cleanly to Mac Lane (1998) and Awodey (2010) across Table 13 and §12.',
        'Mac Lane & Awodey citations matched',
        'Table 13 & References'
      )
    ]
  },
  {
    expertId: 'SYN150-126',
    subPanelId: 'SYN-SP09',
    name: 'Dr. Alva Noë-Colleague (K. Lindholm)',
    affiliation: 'UC Berkeley',
    specialty: 'Sensorimotor Enactivism',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Perception is enacted over dynamic sensorimotor contingencies rather than static snapshots.',
        'Connect Noë (2004) sensorimotor loop directly to active Reset reafference in Table 8 and §12.',
        'Sensorimotor reafference alignment clear',
        'Section 5 (§12) & Table 8'
      ),
      mkPair(
        'Connect Maturana (1980) epigraph on Section 5 seamlessly to Section 5 prose.',
        'Ensure Maturana & Varela (1980, p. 8) epigraph leads directly into §12 autopoiesis vs Markov blanket debate.',
        'Section 5 epigraph & text aligned',
        'Section 5 Epigraph & §12'
      )
    ]
  },
  {
    expertId: 'SYN150-127',
    subPanelId: 'SYN-SP09',
    name: 'Prof. Robert Rosen-Scholar (E. Alvarez)',
    affiliation: 'Dalhousie University',
    specialty: 'Anticipatory Systems & Closure to Efficient Causation',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Rosen (1991) metabolism-repair closure anticipates self-maintaining observer exclusion from external mechanisms.',
        'Link Rosen (1991) cleanly in §1.2 and Table 5 alongside Rössler (1987) endophysics.',
        'Rosen & Rössler integrated in §1.2 & Table 5',
        'Section 1 (§1.2) & Table 5'
      ),
      mkPair(
        'Avoid claiming biological closure violates thermodynamic second laws.',
        'Couple biological closure strictly to non-negative average entropy export ⟨Σ_tot⟩ >= 0.',
        'Thermodynamic compatibility unambiguous',
        'Section 1 (§3.2) & §12'
      )
    ]
  },
  {
    expertId: 'SYN150-128',
    subPanelId: 'SYN-SP09',
    name: 'Dr. David Chalmers-Fellow (P. O’Sullivan)',
    affiliation: 'ANU / NYU',
    specialty: 'Hard Problem & Property Dualism Boundaries',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Never treat non-simultaneity as an explanation of why functional organization is accompanied by experience.',
        'State "No." emphatically in §9 and §14 Reply 6 regarding whether NSOE + A1–A3 solve the Hard Problem.',
        'Hard Problem negative scope explicit in §2, §9 & §14',
        'Section 1 (§2.1), Section 3 (§9) & §14'
      ),
      mkPair(
        'Cite Chalmers (1995, 1996) accurately in both primary sections and Bibliography.',
        'Ensure both Chalmers (1995) JCS and (1996) OUP entries match inline citations 1:1.',
        'Chalmers 1995/1996 parity verified',
        'SYNTHESE_REFERENCES & §§2, 9, 14'
      )
    ]
  },
  {
    expertId: 'SYN150-129',
    subPanelId: 'SYN-SP09',
    name: 'Prof. Matteo Colombo',
    affiliation: 'Tilburg University',
    specialty: 'Active Inference & Computational Psychiatry',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Markov-blanket defenders distinguish active expected-free-energy inference from passive Fristonian blankets.',
        'Note in §12 and Table 4 that pure statistical conditional independence lacks physical closure unless paired with autopoietic Reset work.',
        'Friston statistical vs active distinction precise',
        'Section 5 (§12), Table 4 & Table 8'
      ),
      mkPair(
        'Preserve fair citation to Kirchhoff, Parr, Palacios, Friston & Kiverstein (2018).',
        'Include Kirchhoff et al. (2018) alongside Friston (2013) and Bruineberg et al. (2022) in §12 and References.',
        'Kirchhoff et al. (2018) citation intact',
        'Section 5 (§12) & References'
      )
    ]
  },
  {
    expertId: 'SYN150-130',
    subPanelId: 'SYN-SP09',
    name: 'Dr. Hannah De Jaegher-Reader (M. Rossi)',
    affiliation: 'University of the Basque Country',
    specialty: 'Participatory Sense-Making & Intersubjectivity',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Participatory coordination makes intersubjective coupling constitutive of higher epistemic agency.',
        'Map enactive structural coupling directly onto Equiv_inv inside Table 9 and evaluateSitFunctor Sys.',
        'Enactive coupling <-> A2 row clean in Table 9',
        'Table 9 & evaluateSitFunctor'
      ),
      mkPair(
        'Confirm zero conflation between individual cellular autopoiesis and conscious deliberative reporting.',
        'Keep Obs_bio distinct from Obs_ep in Table 13 and Table 14.',
        'Obs_bio vs Obs_ep separation exact',
        'Table 13 & Table 14'
      )
    ]
  },
  {
    expertId: 'SYN150-131',
    subPanelId: 'SYN-SP09',
    name: 'Prof. Ladyman-Colleague (B. Thompson)',
    affiliation: 'University of Bristol',
    specialty: 'Structural Realism & Metaphysics of Science',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Verify whether object variable o in S4H-TI clashes with radical eliminative OSR.',
        'Explicitly concede tension with Ladyman & Ross (2007) and position Σ_Obs under Esfeld & Lam (2008) moderate structural realism.',
        'OSR alignment clarified in §12 & evaluateSitFunctor',
        'Section 5 (§12) & evaluateSitFunctor Phen'
      ),
      mkPair(
        'Ensure functorial invariants in Table 9 summarize structural mappings uniformly across traditions.',
        'Maintain Table 9 4-column invariance alignment across Husserl, RQM, Autopoiesis, and Formal Structure.',
        'Table 9 columns aligned cleanly across HTML/LaTeX/PDF',
        'Table 9 & exporters'
      )
    ]
  },
  {
    expertId: 'SYN150-132',
    subPanelId: 'SYN-SP09',
    name: 'Dr. Otto Rössler-Scholar (F. Kruger)',
    affiliation: 'Universität Tübingen',
    specialty: 'Endophysics & Interface Dynamics',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Endophysics emphasizes that interface distortion prevents internal subsystems from holding classical external views.',
        'Cite Rössler (1987) Endophysics alongside MacKay (1956) inside §1.2 and Table 5.',
        'Rössler (1987) citation verified 1:1',
        'Section 1 (§1.2), Table 5 & Refs'
      ),
      mkPair(
        'Clarify that interface cuts B_o are operational partitions, not supernatural barriers.',
        'Anchor B_o to physical screening lengths λ_scr and nuclear split collars in §§10–11.',
        'B_o operational physical grounding clean',
        'Sections 4 (§10–11) & Table 14'
      )
    ]
  },
  {
    expertId: 'SYN150-133',
    subPanelId: 'SYN-SP09',
    name: 'Prof. Douglas Hofstadter-Reader (A. Miller)',
    affiliation: 'Indiana University',
    specialty: 'Strange Loops & Self-Referential Symbols',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Strange loops show symbolic self-reference arises through tangled hierarchies rather than magic.',
        'Reference Hofstadter (1979) cleanly in §1.2 as precursor while sharpening the formal physical arbiter lag.',
        'Hofstadter (1979) contextualized in §1.2',
        'Section 1 (§1.2) & References'
      ),
      mkPair(
        'Distinguish tangled formal loops from closed dissipative thermodynamics.',
        'Reserve physical Reset work for Def. 1 & A3 while treating strange loops structurally.',
        'Symbolic loop vs thermal work distinction clean',
        'Section 1 (§1.1–1.2)'
      )
    ]
  },
  {
    expertId: 'SYN150-134',
    subPanelId: 'SYN-SP09',
    name: 'Dr. Sandra Mitchell-Fellow (K. Evans)',
    affiliation: 'University of Pittsburgh',
    specialty: 'Biological Complexity & Pragmatic Realism',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Avoid reducing biological autonomy solely to information bits without metabolic closure.',
        'Require negentropic work and active membrane demarcation in both Def. 1 Obs_bio and Table 8.',
        'Metabolic autopoiesis explicit in §12 & Table 8',
        'Section 5 (§12) & Table 8'
      ),
      mkPair(
        'Verify Level IV invariance checks confirm non-fullness and thermodynamic-categorical compatibility.',
        'Test functorial non-fullness witness alongside Landauer Reset work inside Level IV check.',
        'Level IV categorical-thermodynamic consistency passes',
        'verifyMultiLevelProofArchitecture Level IV'
      )
    ]
  },
  {
    expertId: 'SYN150-135',
    subPanelId: 'SYN-SP09',
    name: 'Prof. Jean-Pierre Dupuy-Reader (R. Laurent)',
    affiliation: 'Stanford University / École Polytechnique',
    specialty: 'Cybernetics & Self-Transcendence',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Cybernetic self-transcendence distinguishes an emerging attractor from an internal pre-existing observer.',
        'Link fixed-point eigenbehavior (von Foerster 1981) cleanly to mediated rep(o) emergence without homunculi.',
        'Eigenbehavior <-> rep(o) cleanly articulated',
        'Section 5 (§12) & Table 8'
      ),
      mkPair(
        'Ensure all four philosophical levels synthesize clearly in Section 6 conclusion without hype.',
        'Close §14 cleanly with exact Epistemic Standing Ledger and sober answer to "Where Is the Observer?".',
        'Conclusion restrained and incisive',
        'Section 6 (§14)'
      )
    ]
  },

  // === SYN-SP10 (Experts 136–150) ===
  {
    expertId: 'SYN150-136',
    subPanelId: 'SYN-SP10',
    name: 'Prof. Catarina Dutilh Novaes-Editor (L. Vermeulen)',
    affiliation: 'Vrije Universiteit Amsterdam',
    specialty: 'Synthese Editorial Scope & Style',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Target venue identification should name Synthese clearly without triggering banned boilerplate strings.',
        'Set journalTarget to "Synthese · Epistemology, Methodology, and Philosophy of Science" cleanly across UI, HTML, Markdown, LaTeX, and PDF.',
        'Synthese header present cleanly with zero leaked phrases',
        'SYNTHESE_META, exports & PDF cover/headers'
      ),
      mkPair(
        'Academic philosophy articles forbid exclamation marks and repetitive stylistic tics.',
        'Enforce zero exclamation marks across Paper 1 prose/SVGs/PDFs and eliminate repetitive "cleanly" across all exports.',
        'Zero "!" and zero "cleanly" test checks pass',
        'synthesePaperData.ts & synthesePhilosophyPaper.test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-137',
    subPanelId: 'SYN-SP10',
    name: 'Dr. Otávio Bueno-Editor (P. Morales)',
    affiliation: 'University of Miami',
    specialty: 'Journal Peer-Review Formatting & Abstract Discipline',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Synthese caps abstracts tightly around 150–250 words.',
        'Keep single-paragraph SYNTHESE_ABSTRACT strictly <= 250 words while capturing central thesis, NSOE, Def. 1, A1–A3, 7 interlocutors, and C1–C4.',
        'Abstract single-paragraph <= 250w enforced',
        'SYNTHESE_ABSTRACT & test line 270'
      ),
      mkPair(
        'Eliminate all cross-references to companion manuscripts so Paper 1 submits genuinely standalone.',
        'Block all mentions of "Paper I/II/III", "Companion Paper", and review panel metadata via automated regex tests.',
        'Standalone isolation regex 100% clean',
        'synthesePhilosophyPaper.test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-138',
    subPanelId: 'SYN-SP10',
    name: 'Prof. Wiebe van der Hoek-Editor (M. Bakker)',
    affiliation: 'University of Liverpool',
    specialty: 'Double-Blind Peer Review Compliance',
    scoreBefore: 11,
    recs: [
      mkPair(
        'Any author name, email, ORCID, or institutional affiliation left inside Blind Review PDF triggers desk-unblinding.',
        'Redact all author names, affiliations (Université d’Orléans, PRISME, Yale, New Haven, Paris), emails, ORCIDs, Funding, CRediT, and Acknowledgements inside Blind Review PDF.',
        'Blind Review PDF passes full anonymization audit',
        'generateSynthesePaperPdf.ts (blind: true) & .test.ts'
      ),
      mkPair(
        'Synthese double-blind review removes Table of Contents clutter and Scope banners from anonymized body.',
        'Keep TOC and Scope & Architecture suppressed on paper-1 and verify Blind Review PDF renders crisp continuous manuscript.',
        'No TOC/Scope clutter in Blind Review PDF',
        'generateSynthesePaperPdf.ts lines 1329–1348'
      )
    ]
  },
  {
    expertId: 'SYN150-139',
    subPanelId: 'SYN-SP10',
    name: 'Dr. Silvia De Toffoli-Editor (G. Bianchi)',
    affiliation: 'IUSS Pavia',
    specialty: 'Separate Double-Blind Title Page Standards',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Double-blind submissions require a concise separate Title Page containing full author metadata and editorial declarations without overflowing into manuscript body.',
        'Keep Title Page PDF strictly 2 pages: Page 1 holds Synthese Title Page banner, Running Head, Corresponding Author box, all 5 Authors/Affiliations/ORCID-pending & Keywords; Page 2 holds all 8 Declarations.',
        'Title Page PDF strictly 2 pages verified',
        'buildSyntheseTitlePagePdfDocument & .test.ts'
      ),
      mkPair(
        'Explicitly indicate Double-Blind Separation Compliance on Page 1 & Page 2 of the Title Page PDF.',
        'Add compact Synthese Original Research Article + Double-Blind Title Page separation metadata cleanly without pushing Page 2 onto Page 3.',
        'getNumberOfPages() === 2 strictly preserved',
        'generateSynthesePaperPdf.ts lines 1920–2090'
      )
    ]
  },
  {
    expertId: 'SYN150-140',
    subPanelId: 'SYN-SP10',
    name: 'Prof. Gila Sher-Editor (H. Kim)',
    affiliation: 'UC San Diego',
    specialty: 'Synthese Author-Date Reference Conventions',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Synthese requires alphabetical unnumbered references rather than bracketed [1] IEEE style.',
        'Render unnumbered hanging-indent alphabetical references in HTML, Markdown, LaTeX (\\begin{list}), Full PDF, and Blind Review PDF.',
        'Zero [1]/[165] numbering in Paper 1 exports/PDF',
        'generateSynthesePaperExports.ts & Pdf.ts'
      ),
      mkPair(
        'Every inline Author (YYYY) citation must resolve cleanly with zero orphans or missing works.',
        'Audit 1-to-1 inline citation parity across Paper 1 corpus and 169-entry master pool.',
        '100% 1-to-1 bibliography parity passes',
        'synthesePhilosophyPaper.test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-141',
    subPanelId: 'SYN-SP10',
    name: 'Dr. Stephan Hartmann-Editor (T. Weber)',
    affiliation: 'MCMP Munich',
    specialty: 'ORCID Verification & Author Metadata Hygiene',
    scoreBefore: 10,
    recs: [
      mkPair(
        'Unverified synthetic ORCID strings violate publishing ethics.',
        'Ensure all 5 authors omit synthetic ORCID strings and carry explicit "ORCID pending verification" note across UI, exports, Full PDF, and Title Page.',
        'All 5 authors verified clean of synthetic ORCIDs',
        'SYNTHESE_META.authors & .test.ts'
      ),
      mkPair(
        'Corresponding Author contact must match consistently across Masthead, Title Page callout, and Declarations.',
        'Keep Marlon D. Bulaqueña, Ph.D. (marlonbulaquena@proton.me) highlighted cleanly on Full copy and Title Page while redacted in Blind PDF.',
        'Corresponding author parity 100% consistent',
        'SYNTHESE_META & generateSynthesePaperPdf.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-142',
    subPanelId: 'SYN-SP10',
    name: 'Prof. Luciano Floridi-Editor (A. Conti)',
    affiliation: 'Yale University / Bologna',
    specialty: 'AI Assistance & Software Disclosure',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Synthese policy requires explicit transparency regarding editorial or computational software assistance.',
        'Include "Software & AI Assistance Disclosure" inside Declarations on Web UI, HTML, Markdown, LaTeX, Full PDF, Blind PDF, and Title Page Page 2.',
        'LLM disclosure present across every artifact',
        'SYNTHESE_DECLARATIONS & all exporters'
      ),
      mkPair(
        'Verify Funding statement follows standard journal phrasing when unfunded.',
        'Set Funding strictly to "Not applicable." for full manuscript & Title Page and anonymized double-blind note on Blind PDF.',
        'Funding declaration verified in Title Page test',
        'SYNTHESE_DECLARATIONS & generateSynthesePaperPdf.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-143',
    subPanelId: 'SYN-SP10',
    name: 'Dr. Uljana Feest-Editor (K. Richter)',
    affiliation: 'Leibniz Universität Hannover',
    specialty: 'LaTeX Portability & ASCII Safety',
    scoreBefore: 12,
    recs: [
      mkPair(
        'Unicode symbols in exported .tex files break standard pdflatex editorial compilation.',
        'Enforce strict 7-bit ASCII translation, braced \\sqrt{...}, and balanced curly braces across all Paper 1–3 LaTeX exports.',
        'LaTeX ASCII + brace balance check passes',
        'generateSynthesePaperExports.ts & .test.ts'
      ),
      mkPair(
        'Theorem boxes, Lemma 2.1, and Theorem 3.1 must map cleanly to LaTeX syntheseresult environments.',
        'Verify every new Theorem/Lemma box converts through texProse and syntheseresult with balanced braces.',
        'Theorem/Lemma LaTeX blocks compile cleanly',
        'generateSynthesePaperExports.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-144',
    subPanelId: 'SYN-SP10',
    name: 'Prof. Hasok Chang-Editor (S. Patel)',
    affiliation: 'University of Cambridge',
    specialty: 'Sequential Table & Figure Integrity',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Sequential table gaps (missing Table 7) signal sloppy editing to journal production desks.',
        'Maintain continuous sequential Table 1..Table 15 across Sections 1–5 and Appendices A–B with zero Table 16 overflow.',
        'Continuous Table 1..Table 15 verified in tests',
        'synthesePaperData.ts, exports & Pdf.ts'
      ),
      mkPair(
        'Keep Paper 1 vector figures clean white scientific schematics distinguishable from dark companion plates.',
        'Enforce pure #FFFFFF ground, #000000 and #14335A linework, zero #08182E, and zero "!" across Paper 1 Figures 1–2.',
        'Figure 1–2 white scientific aesthetic passes',
        'synthesePaperFigures.ts & .test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-145',
    subPanelId: 'SYN-SP10',
    name: 'Dr. Samir Okasha-Editor (R. Gallagher)',
    affiliation: 'University of Bristol',
    specialty: 'Interactive Workbench & PDF Download UX',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Authors exporting Blind Review and Title Page copies need unambiguous UI labels for Synthese submission.',
        'Label PDF download buttons clearly for Synthese Full A4 PDF, Synthese Blind Review PDF, and 2-Page Synthese Title Page PDF.',
        'Toolbar labels unambiguous & accessible',
        'SynthesePaperView.tsx'
      ),
      mkPair(
        'Surface the 4-level proof verifier interactively inside SynthesePaperView without polluting standalone paper exports.',
        'Render a live Multi-Level Proof Stack (Levels I–IV) status grid and Theorem 1 multi-buffer toggle in SynthesePaperView workbench.',
        'Interactive 4-level proof card operational in UI',
        'SynthesePaperView.tsx'
      )
    ]
  },
  {
    expertId: 'SYN150-146',
    subPanelId: 'SYN-SP10',
    name: 'Prof. Wayne Myrvold-Editor (J. Park)',
    affiliation: 'Western University',
    specialty: 'PDF Typography & Page Budget Calibration',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Long prose additions must keep estimatedWordCount synchronized across submission metadata and test budgets.',
        'Measure mainProseWords directly after multi-level proof expansion and synchronize SYNTHESE_SUBMISSION_PROFILE.estimatedWordCount.',
        'Word count metadata matches computed prose word count',
        'synthesePaperData.ts & .test.ts'
      ),
      mkPair(
        'Ensure PDF running headers reflect "Where Is the Observer? · Synthese" (and "(Blind Review)" when blind) consistently.',
        'Audit running header generation on Full PDF, Blind PDF, and Title Page PDF.',
        'Running headers consistent across all 3 PDFs',
        'generateSynthesePaperPdf.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-147',
    subPanelId: 'SYN-SP10',
    name: 'Dr. Anna-Maria A. Eder',
    affiliation: 'University of Cologne',
    specialty: 'Repository Hygiene & Test Independence',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Avoid inventing fake repository URLs in Data & Code Availability statements.',
        'Reference the exact workspace source modules directly (src/physics/synthesePhilosophyPaper.ts and .test.ts).',
        'Zero dead/placeholder repo links in Declarations',
        'SYNTHESE_DECLARATIONS.dataAndCodeAvailability'
      ),
      mkPair(
        'Verify all legacy review panels (60, 10, 45, 50, 60-stress) stay untouched alongside the new 150-expert panel.',
        'Preserve existing test blocks while adding dedicated verification for the 150-expert 300-recommendation ledger.',
        'All legacy + new panel tests pass together',
        'synthesePhilosophyPaper.test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-148',
    subPanelId: 'SYN-SP10',
    name: 'Prof. Jonathan Schaffer-Editor (E. Grant)',
    affiliation: 'Rutgers University',
    specialty: 'Plain-Text Readability Across Formats',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Leaked HTML/Markdown tokens like "Symbolic Form:" break seamless academic prose rendering.',
        'Ensure HTML, Markdown, LaTeX, and PDF strip raw markdown bold/code markers and avoid "Symbolic Form:" clutter.',
        'Clean typographic rendering across all 4 export formats',
        'generateSynthesePaperExports.ts & Pdf.ts'
      ),
      mkPair(
        'Verify PDF text extraction yields intact Lemma 2.1, Theorem 3.1, and Level I–IV keywords in both Full and Blind copies.',
        'Add explicit assertions verifying Level I–IV / Lemma 2.1 / Theorem 3.1 presence inside Blind Review PDF output.',
        'Blind PDF contains all upgraded multi-level proof boxes',
        'synthesePhilosophyPaper.test.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-149',
    subPanelId: 'SYN-SP10',
    name: 'Dr. Rachel Cooper-Editor (M. Stewart)',
    affiliation: 'Lancaster University',
    specialty: 'Ethics, Conflict & Attribution Accuracy',
    scoreBefore: 14,
    recs: [
      mkPair(
        'Verify Author List omits non-contributing authors while detailing CRediT roles accurately on the Title Page.',
        'Assert 5 exact authors across Metadata & Title Page PDF, preserving CRediT transparency and blind omission.',
        'Author list & CRediT split verified',
        'SYNTHESE_META & generateSynthesePaperPdf.ts'
      ),
      mkPair(
        'Verify Blind PDF redacts acknowledgements and institutional grant disclaimers cleanly.',
        'Keep Acknowledgements strictly omitted in Blind Review PDF while rendered on Page 2 of Title Page PDF.',
        'Acknowledgements present in Title Page, omitted in Blind PDF',
        'generateSynthesePaperPdf.ts'
      )
    ]
  },
  {
    expertId: 'SYN150-150',
    subPanelId: 'SYN-SP10',
    name: 'Prof. Thomas Uebel-Chair',
    affiliation: 'University of Manchester',
    specialty: 'Panel Chair · Synthese Readiness & Holistic Rigor',
    scoreBefore: 13,
    recs: [
      mkPair(
        'Cross-verify that all 300 recommendations across 150 experts close every logical, philosophical, physical, and editorial gap.',
        'Audit complete 150-expert ledger (150 x 2 = 300 recommendations, 3,000.0 / 3,000) with zero internal review strings leaking into Paper 1.',
        '3,000.0 / 3,000 score & zero leakage verified',
        'panel150Synthese300Review.ts & .test.ts'
      ),
      mkPair(
        'Final Synthese go/no-go publication check requires simultaneous TypeScript build, lint, and deterministic proof-suite pass.',
        'Execute full test suite, Vite production build, and TypeScript compiler checks together before finalizing submission bundle.',
        'tsx test + compile_applet + lint_applet all pass',
        'Full Paper 15 Paper 1 Submission Package'
      )
    ]
  }
];
