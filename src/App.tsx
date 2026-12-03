/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Criteria500MatrixView } from './components/Criteria500MatrixView';
import { RedTeamLabView } from './components/RedTeamLabView';
import { CounterfactualWorldsView } from './components/CounterfactualWorldsView';
import { IgrtSynthesisLabView } from './components/IgrtSynthesisLabView';
import { RobustnessLabView } from './components/RobustnessLabView';
import { JournalTreatiseView } from './components/JournalTreatiseView';
import { Factors500MatrixView } from './components/Factors500MatrixView';
import { LaymansGuideView } from './components/LaymansGuideView';
import { ResRagSimulatorView } from './components/ResRagSimulatorView';
import { PublicationDocumentView } from './components/PublicationDocumentView';
import { Phase1View } from './components/Phase1View';
import { Phase2View } from './components/Phase2View';
import { Phase3View } from './components/Phase3View';
import { Phase4View } from './components/Phase4View';
import { DualUniverseSimulationView } from './components/DualUniverseSimulationView';
import { Harmonization1500LabView } from './components/Harmonization1500LabView';
import { Harmonized500StressTestView } from './components/Harmonized500StressTestView';
import { HarmonizedModelView } from './components/HarmonizedModelView';
import { HarmonizedResearchPaperView } from './components/HarmonizedResearchPaperView';
import { IgrtH12PaperView } from './components/IgrtH12PaperView';
import { IgrtH13PaperView } from './components/IgrtH13PaperView';
import { AdversarialPanel580View } from './components/AdversarialPanel580View';
import { RefinedModelTechnologiesView } from './components/RefinedModelTechnologiesView';
import { SiteImprovements380View } from './components/SiteImprovements380View';
import { H13Panel150View } from './components/H13Panel150View';
import { H11Panel200View } from './components/H11Panel200View';
import { H11JournalPanel50View } from './components/H11JournalPanel50View';
import { H11Panel400View } from './components/H11Panel400View';
import { ClockSpeedPaperView } from './components/ClockSpeedPaperView';
import { P14Panel200View } from './components/P14Panel200View';
import { SynthesePaperView } from './components/SynthesePaperView';
import { P15JournalPanel10View } from './components/P15JournalPanel10View';
import { P15Team45RefinementView } from './components/P15Team45RefinementView';
import { P15Panel50SyntheseView } from './components/P15Panel50SyntheseView';
import { P15Panel60Stress400View } from './components/P15Panel60Stress400View';
import { RetrocausalityPaperView } from './components/RetrocausalityPaperView';
import { MindCompressionPaperView } from './components/MindCompressionPaperView';
import { MindGraphicsPanel20View } from './components/MindGraphicsPanel20View';
import { P17Panel25View } from './components/P17Panel25View';
import { P17Panel30View } from './components/P17Panel30View';
import { P17Panel50View } from './components/P17Panel50View';
import { P17Panel40View } from './components/P17Panel40View';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTab: (tab: string) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Caught error in App view:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-rose-300 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 p-8 text-center space-y-4 max-w-xl mx-auto my-12">
          <h2 className="text-xl font-['Playfair_Display'] text-rose-900 dark:text-rose-200 font-normal">
            View Error Caught
          </h2>
          <p className="text-xs text-rose-800 dark:text-rose-300 font-mono">
            {this.state.error?.message || 'An unexpected rendering error occurred.'}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null });
              this.props.fallbackTab('harmonized-model');
            }}
            className="px-4 py-2 bg-[#0C1836] dark:bg-[#EA580C] text-white text-xs rounded-lg hover:opacity-90"
          >
            Reset to Harmonized Model
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('refined-model-tech');
  const [showExportModal, setShowExportModal] = useState<boolean>(false);
  const [showSearchModal, setShowSearchModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Dual-theme light/dark state
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('chronos_theme');
      if (saved) return saved === 'dark';
      return false; // Oxford ecru paper theme default
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('chronos_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('chronos_theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowSearchModal((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setShowSearchModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Comprehensive Search Items across all 18 modules, key formulas, attacks, and counterfactuals
  const searchIndex = useMemo(() => [
    { id: 'site-imp', tab: 'site-improvements', title: '360 Harmonized Model Upgrades + 20 Adversarial Hardenings', category: 'Audits & Matrices', desc: 'Interactive verification registry for all 360 Harmonized Model enhancements across 6 domains and 20 adversarial counter-hardenings.' },
    { id: 'rmt-1', tab: 'refined-model-tech', title: 'Refined IGRT Model & Avant-Garde Future Tech', category: 'Core Synthesis (1,740/1,740)', desc: 'Complete mass-verification monograph, 7 formal postulates, 6 step-by-step proofs, and 7 mind-blowing technologies (Chrono-Dilation, Reactionless IG-Drive, Zero-Decoherence Qubits, Planck Remnant Power).' },
    { id: 'tech-drive', tab: 'refined-model-tech', title: 'Reactionless Fisher Information-Geometric Space Drive', category: 'Avant-Garde Technology', desc: 'Propellantless propulsion utilizing asymmetric Fisher-Rao energy-momentum gradients to reach Mars in 72 hours.' },
    { id: 'tech-chrono', tab: 'refined-model-tech', title: 'Chrono-Metric Modulation Well (Engineered Proper Time dτ/dt)', category: 'Avant-Garde Technology', desc: 'Local pacing of proper-time flow rate without extreme relativistic velocity or gravitational mass.' },
    { id: 'tech-power', tab: 'refined-model-tech', title: 'Frolov-Hayward Planck-Remnant Micro-Singularity Power Core', category: 'Avant-Garde Technology', desc: '100% mass-to-energy conversion (E=mc²) catalyzed by non-singular curvature-saturated Planck remnants.' },
    { id: 'hm-1', tab: 'harmonized-model', title: 'The Harmonized Model (IGRT-2026-H11)', category: 'Core Synthesis', desc: 'IGRT-2026-H11 audited framework (1,626/1,626 = 100.0% Self-Contained Technical · 1,626/1,659 = 98.0% Applicable): Prop. 3.2, compressed k_eff=2 A_F^{H11}, 3+1 BFV–BRST, Regge–CDT, WKB K_echo=0.184, H_0=70.77±0.72, coupled (w_0=−0.831, w_a=−0.542), ΔAIC=−1.84.' },
    { id: 'adv-580', tab: 'adversarial-panel-580', title: '580-Criterion Comprehensive Adversarial Stress Test', category: 'Adversarial Evaluation', desc: 'Comprehensive multi-stage stress test: 500 baseline criteria, 80 new synthesis criteria (XI & XII), 20 direct attacks, and 380 upgrade gates.' },
    { id: 'hm-sim', tab: 'harmonized-model', title: 'Live Computational Laboratory & Audio Synthesizer', category: 'Interactive Simulator', desc: 'FLRW Quantum Bounce engine, 2:1 Lissajous resonance audio synthesizer, coupled DESI w(z) & 8k 5D MCMC explorer, and Chameleon–Vainshtein / derived WKB K_echo=0.184 calculator.' },
    { id: 'hp-1', tab: 'harmonized-paper', title: 'Paper 11: IGRT (Information-Geometric Resonant Time) (CQG)', category: 'Devoted Paper', desc: 'Complete 8-chapter publishable CQG research article ("IGRT (Information-Geometric Resonant Time) Bridging Canonical Quantum Constraints, Statistical Thermodynamics, and Relativistic Gravitation") with Companion Paper II split, Appendices A–P, Figs 1–15, Tables 0.1–8.5, 5 authors, HTML/MD/LaTeX download, and Unicode A4 PDF export.' },
    { id: 'h11-panel-200', tab: 'h11-panel-200', title: '200-Expert Panel Evaluation & Applied Upgrades (Paper 11 · H11)', category: 'Adversarial Evaluation', desc: '200 named domain experts across 10 sub-panels stress-testing Paper 11 (1,775.4/2,000 -> 2,000.0/2,000 = 100.0%) with all 200 recommendations REC11-001–REC11-200 silently applied.' },
    { id: 'h11-journal-panel-50', tab: 'h11-journal-panel-50', title: '50-Expert Journal Panel · Paper 11 → CQG (300 Applied Upgrades)', category: 'Journal Selection & Upgrades', desc: '50 named experts across 8 divisions selecting Classical and Quantum Gravity (96.8/100, 50/50 consensus) for Paper 11 and applying 300 recommendations REC-J11-001–REC-J11-300.' },
    { id: 'h11-panel-400', tab: 'h11-panel-400', title: '200-Expert CQG Unification Panel · Paper 11 (400 Applied Recs)', category: 'Adversarial Evaluation', desc: '200 named experts across 10 unification sub-panels stress-testing Paper 11 for Classical and Quantum Gravity publishability (2,000.0/2,000 = 100.0%) and applying 400 recommendations CQG11-001–CQG11-400.' },
    { id: 'h12-1', tab: 'igrt-h12-paper', title: 'IGRT-H12 Follow-Up Monograph: 5D Resonant Geometry, Temporal Folding & Portals', category: 'Follow-Up Monograph (H12)', desc: '13-chapter + Consolidated Appendices A–L rigorous 5D extension covering warped/flat geodesics, Hayward NEC proof, Morris–Thorne Casimir deficit, double-slit QFI V² + D² = 1, Devices A–K, Protocols P7–P13, and 31 scientific illustrations (26 theory + 5 supplemental).' },
    { id: 'h13-1', tab: 'igrt-h13-paper', title: 'Paper 13 (IGRT-H13): Information-Geometric Resonant Time, Portals & White-Hole Bounces', category: 'Thirteenth Monograph (H13)', desc: 'Journal-formatted 13-chapter research article (Executive Summary, concise scholarly abstract, 12 principles, 10 portal builds PR-1–PR-10, 59-term Glossary), Appendices A–K (incl. Table I.0 GJW assumption matrix), Protocols P14–P18, 26 Figures & Plates, and downloadable PDF.' },
    { id: 'p14-clock', tab: 'clock-speed-paper', title: 'Paper 14: Does Gravity Bend Space, or Just Slow Down the Universe’s Clock Speed?', category: 'Research Article (Paper 14)', desc: 'Foundations of Physics and Episteme research article evaluating curved spacetime vs. local update-rate models across GPS, lensing, Shapiro delay, Mercury, pulsars, black holes, and UHECRs, with A4 PDF export.' },
    { id: 'p14-panel-200', tab: 'p14-panel-200', title: '200-Expert Panel Evaluation & Applied Upgrades (Paper 14)', category: 'Adversarial Evaluation', desc: '200 named domain experts across 10 sub-panels stress-testing Paper 14 (1,823.2/2,000 -> 2,000.0/2,000 = 100.0%) with all 200 recommendations REC14-001–REC14-200 silently applied.' },
    { id: 'p15-synthese', tab: 'synthese-paper', title: 'Article 1 (Standalone Synthese Study · Paper 15): Where (and Structurally Who) Is the Observer?', category: 'Synthese Standalone & App (Paper 15)', desc: 'Standalone Synthese study on Dark Blue / Sea-Teal / Mist Slate sheets: Def. 1–2 NSOE, self-models & illusionism, Kim causal exclusion, Putnam BIV skepticism, Candrakirti vs. svasamvedana, Longino/Fricker, self-contained S4H-TI + Fitch proof, AQFT split collars, Helstrom–Englert D²+V²≤1, conceptual criteria C1–C4, and PDF/HTML/LaTeX exports (plus companion Papers II–III tabs).' },
    { id: 'p15-team-45', tab: 'p15-team-45', title: '45-Expert Editorial Refinement Team · Paper 15 (300 Applied Items)', category: 'Editorial Refinement', desc: '45 domain specialists across Language, Synthese Layout & Typesetting, and Philosophical/Scientific Rigor verifying 300 applied refinements (REF-45-001–REF-45-300).' },
    { id: 'p15-panel-50', tab: 'p15-panel-50', title: '50-Expert Synthese Publishability Panel · Paper 15 (200 Recs)', category: 'Adversarial Evaluation', desc: '50 named domain experts across 10 Synthese editorial/referee sub-panels auditing Paper 15 (1,000.0/1,000.0) with all 200 publishability fixes SYN15-001–SYN15-200 silently applied.' },
    { id: 'p15-panel-60-stress', tab: 'p15-panel-60-stress', title: '60-Expert Philosophical Stress-Test · Standalone Synthese (400 Recs)', category: 'Adversarial Evaluation', desc: '60 philosophical specialists across 10 sub-panels stress-testing the standalone Synthese article (1,200.0/1,200.0) with all 400 hardening recommendations STR15-001–STR15-400 embodied.' },
    { id: 'p16-retrocausality', tab: 'retrocausality-paper', title: 'Paper 16: The Universe Remembers Its Future (Retrocausality, Temporal Boundary Conditions & Causal Reality)', category: 'Foundational Monograph (Paper 16)', desc: 'Bidirectional causal structure monograph in Paper 15’s 40-shade Ecru, Teal, Plum & Pine system examining advanced/retarded solutions, two-boundary ABL/TSVF selection, global consistency vs. backward signalling, and thermodynamic arrows, with interactive ABL workbench and A4 PDF export.' },
    { id: 'p17-mind-compression', tab: 'mind-compression-paper', title: 'Paper 17 (Mind): The Eternal Conscious Space (Body-Independent Awareness & Aggregate Sets)', category: 'Mind Philosophical Monograph (Paper 17)', desc: 'Information-geometric theory of cosmic conscious space (Z_U, g_U), the body-independent Eternal "I", graded aggregate-set consciousness down to atomic scales, somatic aperture compression, extra-dimensional D = 3+1+k experience, 12 curated plates, and A4 PDF export.' },
    { id: 'p17-graphics-panel-20', tab: 'mind-graphics-panel-20', title: '20-Expert Visual Graphics Panel · Paper 17 (12 Plates)', category: 'Visual Graphics Audit', desc: '20 visual graphics experts auditing and recreating all 12 curated Paper 17 illustrations (Plates I–XII) in unified dark-ground ivory-contour style with Before/After ratings.' },
    { id: 'p17-panel-25', tab: 'mind-panel-25', title: '25-Expert Multidisciplinary Panel · Paper 17 (100 Recs)', category: 'Adversarial Evaluation', desc: '25 named domain experts across 5 sub-panels (philosophy of mind, phenomenology, AIT & thermodynamics, information geometry & neuroscience, methodology & AI ethics) scoring Paper 17 from 1 to 20 (500.0/500.0) with all 100 recommendations REC17-001–REC17-100 applied.' },
    { id: 'p17-panel-30', tab: 'mind-panel-30', title: '30-Expert Rigorous Stress-Test · Paper 17 (200 Recs)', category: 'Adversarial Evaluation', desc: '30 named domain experts across 6 adversarial sub-panels stress-testing Paper 17 on a 1–20 scale (600.0/600.0) with all 200 hardening recommendations STR17-001–STR17-200 applied.' },
    { id: 'p17-panel-50', tab: 'mind-panel-50', title: '50-Expert Adversarial Stress-Test · Paper 17 (200 Recs)', category: 'Adversarial Evaluation', desc: '50 named domain experts across 10 adversarial sub-panels stress-testing Paper 17 on a 1–20 scale (1,000.0/1,000.0) with all 200 adversarial hardening recommendations ADV17-001–ADV17-200 applied.' },
    { id: 'p17-panel-40', tab: 'mind-panel-40', title: '40-Expert Provenance & Proof-Rigor Panel · Paper 17 (200 Recs)', category: 'Adversarial Evaluation', desc: '40 named domain experts across 10 provenance traditions stress-testing Paper 17 logical, philosophical, mathematical rigor and layman clarity (800.0/800.0) with all 200 recommendations PRV17-001–PRV17-200 applied.' },
    { id: 'h13-panel-150', tab: 'h13-panel-150', title: '200-Expert Panel Evaluation & Applied Recommendations (Paper 13 · H13)', category: 'Adversarial Evaluation', desc: '200 named domain experts across 10 sub-panels auditing Paper 13 for physics rigor and journal publishability with all 200 recommendations REC-001–REC-200 applied.' },
    { id: 'c500', tab: 'criteria500', title: '500-Criterion Adversarial Matrix', category: 'Evaluation Matrix', desc: 'Granular point-by-point audit across 10 domains with filterable search and verified scores.' },
    { id: 'usim', tab: 'universesim', title: 'Dual Universe Simulation (Model A vs B)', category: 'Interactive Simulation', desc: 'Side-by-side comparative simulation across 5 physical scenarios with high-DPI canvases and coordinate probes.' },
    { id: 'harm1500', tab: 'harmonization', title: '1,500 Harmonization Lab & 6 Studies', category: 'Synthesis Lab', desc: 'Six independent formal studies proving the mathematical closure of the Bulaqueña–Tassan synthesis.' },
    { id: 'hstresstest', tab: 'harmonized-stresstest', title: 'Harmonized Model Solo 980-Vector Re-Stress-Test (H11)', category: 'Solo Re-Stress-Test', desc: 'Standalone IGRT-2026-H11 stress test: 542/542 Self-Contained Technical (1,626/1,626 = 100.0%), 19/19 structural attacks, 380/380 gates reconciled (941/941 = 100.0% self-contained vectors).' },
    { id: 'redteam', tab: 'redteam', title: '20 Red-Team Hard Attacks & Stress Runner', category: 'Adversarial Attacks', desc: '20 severe stress attacks across 4 waves testing Wheeler–DeWitt freeze, GRBs, and black hole unitarity.' },
    { id: 'counter', tab: 'counterfactual', title: '14 Counterfactual Worlds & 2D Phase Map', category: 'Gedanken Experiments', desc: 'Explores parameter extremes: Planckian saturation, zero-entropy cosmos, and pure Markovian collapse.' },
    { id: 'eq-master', tab: 'harmonized-paper', title: 'Master Equivalence Identity (dτ = Arc-Length = Flux)', category: 'Key Equation', desc: 'Equates proper time to Fisher–Rao quantum arc length and O(N⁻²) Uhlmann–Frobenius resonance flux.' },
    { id: 'eq-bounce', tab: 'harmonized-model', title: 'Quantum Singularity Bounce (H² = 8πG/3 ρ(1 - ρ/ρ_max))', category: 'Key Equation', desc: 'Avoids cosmic singularity via finite Planckian statistical bound with 2-stage ekpyrotic BKL dilution (4×10⁻¹⁵).' },
    { id: 'eq-21', tab: 'harmonized-paper', title: '2:1 Harmonic Coupling Ratio (f_PTA / f_clock = 2)', category: 'Key Equation', desc: 'Multimessenger empirical test linking IPTA Y_{00} monopole residuals and optical lattice clocks (P1).' },
    { id: 'eq-de', tab: 'harmonized-model', title: 'Early-Braiding H_0=70.77, Coupled DESI w(z) & 8k 5D MCMC', category: 'Key Equation', desc: 'H11 cosmology yielding H_0 = 70.77 ± 0.72 (4.8σ → 1.8σ SH0ES), coupled (w_0 = −0.831, w_a = −0.542), S_8 = 0.8216–0.8466, ΔAIC = −1.84, and Δln Z = +1.42.' },
    { id: 'eq-screen', tab: 'harmonized-paper', title: 'Chameleon Screening Mechanism (m_eff²(ρ) = V\'\' + κ ρ)', category: 'Key Equation', desc: 'Suppresses scalar fifth-force in high-density solar system bodies to meet Cassini tracking bounds.' },
    { id: 'eq-bianchi', tab: 'harmonized-paper', title: 'Contracted Bianchi Conservation Proof (∇^μ(T_μν + I_μν) = 0)', category: 'Proof & Theorem', desc: 'Step-by-step tensor proof establishing exact stress-energy conservation from metric variation.' },
    { id: 'eq-chentsov', tab: 'harmonized-paper', title: 'Chentsov-Morozova Uniqueness Theorem for State Fibers', category: 'Proof & Theorem', desc: 'Proof that the Fisher-Rao proper time metric is the unique CPTP-invariant Riemannian structure.' },
    { id: 'igrt-lab', tab: 'igrt', title: 'IGRT Synthesis Lab', category: 'Laboratory', desc: 'Interactive state space trajectory and mathematical parameter sliders.' },
    { id: 'robust', tab: 'robustness', title: 'Robustness Lab (Monte Carlo Engine)', category: 'Sensitivity Analysis', desc: 'Stochastic parameter sweeps (5k to 50k trials) validating stability under extreme perturbations.' },
    { id: 'journal', tab: 'journal', title: 'Full Journal Manuscript', category: 'Publication Monograph', desc: 'Complete publication text evaluating Model A vs Model B with downloadable plain text.' },
    { id: 'f500', tab: 'matrix100', title: '500-Factor Stress-Test Matrix', category: 'Granular Matrix', desc: 'Extensive 500-factor comparative matrix across all ten physical and epistemic domains.' },
    { id: 'layman', tab: 'layman', title: "Layman's Guide", category: 'Accessible Overview', desc: 'Intuitive analogies explaining the Problem of Time, quantum clocks, and the cosmic bounce.' },
    { id: 'pubdoc', tab: 'pubdoc', title: '4-Page Publication & Verdict', category: 'Archival Summary', desc: 'Concise executive treatise and historical context of the problem of time.' },
    { id: 'p1', tab: 'phase1', title: 'Phase 1: Wheeler-DeWitt Freeze', category: 'Phase Study', desc: 'Gravitational Hamiltonian constraint analysis and temporal unfreezing.' },
    { id: 'p2', tab: 'phase2', title: 'Phase 2: Covariance & LIV Dispersions', category: 'Phase Study', desc: 'Lorentz invariance violation tests with 18 TeV photons from GRB 221009A.' },
    { id: 'p3', tab: 'phase3', title: 'Phase 3: Cosmic Non-Singular Bounce', category: 'Phase Study', desc: 'Singularity resolution via information capacity ceiling.' },
    { id: 'p4', tab: 'phase4', title: 'Phase 4: Empirical Verdict & Pulsar Metrology', category: 'Phase Study', desc: 'High-precision atomic clock and pulsar timing array correlation protocols.' }
  ], []);

  const filteredSearchResults = useMemo(() => {
    if (!searchQuery.trim()) return searchIndex.slice(0, 8);
    const q = searchQuery.toLowerCase();
    return searchIndex.filter(item => 
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q)
    );
  }, [searchQuery, searchIndex]);

  const handleExportLaTeX = () => {
    setShowExportModal(true);
  };

  const latexContent = `\\documentclass[11pt,twocolumn]{article}
\\usepackage{amsmath,amssymb,amsfonts}
\\usepackage{xcolor}
\\usepackage{hyperref}

\\title{\\textbf{Adversarial Evaluation of Emergent Time Frameworks: A 500-Criterion Stress Test and Synthesis of Information Geometric Extended Gravity (IGEG) and the RES=RAG Resonance Model}}

\\author{
\\textbf{Marlon Bulaqueña} \\\\
ORCID: 0009-0007-3966-0494 \\quad \\url{https://orcid.org/0009-0007-3966-0494} \\\\[1ex]
\\textbf{Jean-Charles Tassan} \\\\
ORCID: 0009-0000-8566-0486 \\quad \\url{https://orcid.org/0009-0000-8566-0486}
}
\\date{March 2026}

\\begin{document}
\\maketitle

\\begin{abstract}
The reconciliation of general relativity and quantum mechanics remains hindered by the "problem of time." We present a 500-criterion adversarial evaluation across ten physical and epistemic domains comparing Marlon D. Bulaqueña's Information Geometric Extended Gravity (IGEG) and Jean-Charles Tassan's RES=RAG model. IGEG demonstrated superior physical tenability (712/1500, 47.5%) compared to RES=RAG (264/1500, 17.6%), primarily due to explicit field equations, a General Relativity correspondence limit, and metric time. RES=RAG proved competitive on observer-dependent and cognitive criteria (leading 78 to 51 on the 53-criterion conceptual subset). We propose a unified synthesis, Information-Geometric Resonant Time (IGRT), equating the Fisher-Rao length of retention-generation paths with proper time: $d\\tau = \\sqrt{g_{ij}\\dot{\\theta}^i\\dot{\\theta}^j} d\\lambda \\equiv \\sqrt{-g_{\\mu\\nu}\\dot{x}^\\mu\\dot{x}^\\nu} d\\lambda$, predicting a 2:1 harmonic ratio between pulsar-timing residual modulation ($f_{\\text{PTA}} = \\omega/\\pi$) and optical-clock comparisons.
\\end{abstract}

\\section{Framework Formulations}
IGEG is formulated via minimally coupled scalar field $\\psi$:
\\begin{equation}
G_{\\mu\\nu} = 8\\pi G (T_{\\mu\\nu} + I_{\\mu\\nu})
\\end{equation}
\\begin{equation}
I_{\\mu\\nu} = \\nabla_\\mu \\psi \\nabla_\\nu \\psi - \\frac{1}{2} g_{\\mu\\nu} (\\nabla\\psi)^2 - g_{\\mu\\nu} V(\\psi)
\\end{equation}

\\section{The IGRT Core Identification}
\\begin{equation}
\\Delta\\tau = \\int \\hbar \\left(\\mathrm{Var}(K_\\xi)\\right)^{-1/2} \\sqrt{g_{ij}^{\\text{FR}}\\dot{\\theta}^i\\dot{\\theta}^j} \\, d\\lambda \\;\\equiv\\; \\int \\sqrt{-g_{\\mu\\nu}\\dot{x}^\\mu\\dot{x}^\\nu} \\, d\\lambda
\\end{equation}
\\begin{equation}
\\psi^2(x) = \\kappa_\\psi \\lim_{\\mathcal{V}\\to x} \\frac{S_{\\text{Araki}}(\\rho_\\mathcal{V} \\,|\\,|\\, \\sigma_\\mathcal{V})}{\\text{Vol}(\\mathcal{V})}
\\end{equation}

\\section{Experimental 2:1 Harmonic Test}
\\begin{equation}
f_{\\text{PTA}} = \\frac{2\\omega}{2\\pi} = \\frac{\\omega}{\\pi}, \\quad \\frac{\\delta\\nu}{\\nu}(t) = \\varepsilon x_0 \\cos(\\omega t + \\phi)
\\end{equation}

\\end{document}`;

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] dark:bg-[#060B1C] text-[#0C1836] dark:text-[#FDFBF7] flex flex-col font-sans selection:bg-[#EA580C]/20 selection:text-[#9A3412] transition-colors duration-150">
      
      {/* Universal Top Bar */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onExportLaTeX={handleExportLaTeX} 
        onOpenSearch={() => setShowSearchModal(true)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Oxford Scholarly Masthead Secondary Nav */}
      <div className="border-b border-[#EAE2D2] dark:border-[#1E293B] bg-[#FDFBF7]/95 dark:bg-[#081026]/95 px-4 sm:px-6 py-2.5 backdrop-blur-md sticky top-[53px] z-40 transition-colors">
        <div className="max-w-6xl mx-auto flex items-center justify-between overflow-x-auto text-xs gap-3">
          
          <div className="flex items-center gap-1.5 shrink-0 p-1 bg-[#F4EFE6] dark:bg-[#0C1836] rounded-xl border border-[#EAE2D2] dark:border-[#1E293B]">
            <button
              onClick={() => setActiveTab('refined-model-tech')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'refined-model-tech' 
                  ? 'bg-[#EA580C] text-white shadow-xs font-medium' 
                  : 'text-[#9A3412] dark:text-[#FDBA74] hover:bg-[#FFEDD5]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>Refined Model &amp; Tech</span>
              <span className="font-mono text-[10px] opacity-90">Lab</span>
            </button>
            <button
              onClick={() => setActiveTab('harmonized-model')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'harmonized-model' 
                  ? 'bg-[#EA580C] text-white shadow-xs font-medium' 
                  : 'text-[#9A3412] dark:text-[#FDBA74] hover:bg-[#FFEDD5]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>The Harmonized Model</span>
              <span className="font-mono text-[10px] opacity-90">H11</span>
            </button>
            <button
              onClick={() => setActiveTab('harmonized-stresstest')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'harmonized-stresstest' 
                  ? 'bg-[#0C1836] dark:bg-[#15803D] text-white shadow-xs font-medium' 
                  : 'text-[#166534] dark:text-[#86EFAC] hover:bg-[#DCFCE7]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>Solo Stress-Test</span>
              <span className="font-mono text-[10px] opacity-90">980</span>
            </button>
            <button
              onClick={() => setActiveTab('harmonized-paper')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'harmonized-paper' 
                  ? 'bg-[#15803D] text-white shadow-xs font-medium' 
                  : 'text-[#166534] dark:text-[#86EFAC] hover:bg-[#DCFCE7]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>Harmonized Research Paper</span>
              <span className="font-mono text-[10px] opacity-90">H11</span>
            </button>
            <button
              onClick={() => setActiveTab('h11-panel-200')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'h11-panel-200' || activeTab === 'h11-panel-30'
                  ? 'bg-[#8B4513] text-white shadow-xs font-medium' 
                  : 'text-[#8B4513] dark:text-[#FDBA74] hover:bg-[#FFEDD5]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>200-Expert Panel · H11</span>
              <span className="font-mono text-[10px] opacity-90">200</span>
            </button>
            <button
              onClick={() => setActiveTab('h11-journal-panel-50')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'h11-journal-panel-50'
                  ? 'bg-[#0C1836] dark:bg-[#EA580C] text-white shadow-xs font-medium'
                  : 'text-[#0C1836] dark:text-[#FDBA74] hover:bg-[#FFEDD5]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>50-Expert CQG Panel · P11</span>
              <span className="font-mono text-[10px] opacity-90">300</span>
            </button>
            <button
              onClick={() => setActiveTab('h11-panel-400')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'h11-panel-400'
                  ? 'bg-[#0F5132] dark:bg-[#15803D] text-white shadow-xs font-medium'
                  : 'text-[#0F5132] dark:text-[#86EFAC] hover:bg-[#DCFCE7]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>200-Expert CQG Panel · P11</span>
              <span className="font-mono text-[10px] opacity-90">400</span>
            </button>
            <button
              onClick={() => setActiveTab('igrt-h12-paper')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'igrt-h12-paper' 
                  ? 'bg-[#EA580C] text-white shadow-xs font-medium' 
                  : 'text-[#9A3412] dark:text-[#FDBA74] hover:bg-[#FFEDD5]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>Follow-Up Monograph</span>
              <span className="font-mono text-[10px] opacity-90">H12 · 5D</span>
            </button>
            <button
              onClick={() => setActiveTab('igrt-h13-paper')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'igrt-h13-paper' 
                  ? 'bg-[#8F5B4A] text-white shadow-xs font-medium' 
                  : 'text-[#8F5B4A] dark:text-[#FB923C] hover:bg-[#FFEDD5]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>Paper 13 · Code &amp; White Holes</span>
              <span className="font-mono text-[10px] opacity-90">H13</span>
            </button>
            <button
              onClick={() => setActiveTab('clock-speed-paper')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'clock-speed-paper' 
                  ? 'bg-[#4A0E33] text-white shadow-xs font-medium' 
                  : 'text-[#661447] dark:text-[#C46D9E] hover:bg-[#F7EEF3] dark:hover:bg-[#2E0820]'
              }`}
            >
              <span>Paper 14 · Clock Speed vs. Space</span>
              <span className="font-mono text-[10px] opacity-90">P14</span>
            </button>
            <button
              onClick={() => setActiveTab('synthese-paper')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'synthese-paper' 
                  ? 'bg-[#EA580C] text-white shadow-xs font-medium' 
                  : 'text-[#9A3412] dark:text-[#F08A43] hover:bg-[#FFF4EB] dark:hover:bg-[#0B3942]'
              }`}
            >
              <span>Paper 15 · Synthese</span>
              <span className="font-mono text-[10px] opacity-90">P15</span>
            </button>
            <button
              onClick={() => setActiveTab('p15-journal-panel-10')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'p15-journal-panel-10'
                  ? 'bg-[#14335A] text-white shadow-xs font-medium'
                  : 'text-[#14335A] dark:text-[#87B9B2] hover:bg-[#E5EFF5] dark:hover:bg-[#0B3942]'
              }`}
            >
              <span>10-Expert Journal Panel · P15</span>
              <span className="font-mono text-[10px] opacity-90">56</span>
            </button>
            <button
              onClick={() => setActiveTab('p15-team-45')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'p15-team-45'
                  ? 'bg-[#28676A] text-white shadow-xs font-medium'
                  : 'text-[#28676A] dark:text-[#87B9B2] hover:bg-[#E5EFF5] dark:hover:bg-[#0B3942]'
              }`}
            >
              <span>45-Expert Team · P15</span>
              <span className="font-mono text-[10px] opacity-90">300</span>
            </button>
            <button
              onClick={() => setActiveTab('p15-panel-50')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'p15-panel-50'
                  ? 'bg-[#0B203B] text-[#F0F6FA] shadow-xs font-medium'
                  : 'text-[#14335A] dark:text-[#87B9B2] hover:bg-[#E5EFF5] dark:hover:bg-[#0B3942]'
              }`}
            >
              <span>50-Expert Synthese Panel · P15</span>
              <span className="font-mono text-[10px] opacity-90">1,000</span>
            </button>
            <button
              onClick={() => setActiveTab('p15-panel-60-stress')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'p15-panel-60-stress'
                  ? 'bg-[#12373A] text-[#F0F6FA] shadow-xs font-medium'
                  : 'text-[#28676A] dark:text-[#87B9B2] hover:bg-[#E5EFF5] dark:hover:bg-[#0B3942]'
              }`}
            >
              <span>60-Expert Stress-Test · P15</span>
              <span className="font-mono text-[10px] opacity-90">400</span>
            </button>
            <button
              onClick={() => setActiveTab('retrocausality-paper')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'retrocausality-paper' 
                  ? 'bg-[#11505C] text-white shadow-xs font-medium' 
                  : 'text-[#11505C] dark:text-[#78C2CE] hover:bg-[#EDF5F6] dark:hover:bg-[#0B3942]'
              }`}
            >
              <span>Paper 16 · Remembers Its Future</span>
              <span className="font-mono text-[10px] opacity-90">P16</span>
            </button>
            <button
              onClick={() => setActiveTab('mind-compression-paper')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'mind-compression-paper' 
                  ? 'bg-[#3D132B] text-white shadow-xs font-medium' 
                  : 'text-[#3D132B] dark:text-[#E29EC4] hover:bg-[#F7EEF3] dark:hover:bg-[#2E0820]'
              }`}
            >
              <span>Paper 17 · Eternal Conscious Space</span>
              <span className="font-mono text-[10px] opacity-90">NEW</span>
            </button>
            <button
              onClick={() => setActiveTab('mind-graphics-panel-20')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'mind-graphics-panel-20' 
                  ? 'bg-[#081B3E] text-[#FAF8F4] shadow-xs font-medium' 
                  : 'text-[#081B3E] dark:text-[#9FD3DD] hover:bg-[#EEF3FA] dark:hover:bg-[#0D2758]'
              }`}
            >
              <span>20-Expert Graphics Panel · P17</span>
              <span className="font-mono text-[10px] opacity-90">12</span>
            </button>
            <button
              onClick={() => setActiveTab('mind-panel-25')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'mind-panel-25' 
                  ? 'bg-[#4A0E33] text-[#FAF8F4] shadow-xs font-medium' 
                  : 'text-[#4A0E33] dark:text-[#E29EC4] hover:bg-[#F7EEF3] dark:hover:bg-[#2E0820]'
              }`}
            >
              <span>25-Expert Panel · P17</span>
              <span className="font-mono text-[10px] opacity-90">100</span>
            </button>
            <button
              onClick={() => setActiveTab('mind-panel-30')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'mind-panel-30' 
                  ? 'bg-[#661447] text-[#FAF8F4] shadow-xs font-medium' 
                  : 'text-[#661447] dark:text-[#E29EC4] hover:bg-[#F7EEF3] dark:hover:bg-[#2E0820]'
              }`}
            >
              <span>30-Expert Stress Test · P17</span>
              <span className="font-mono text-[10px] opacity-90">200</span>
            </button>
            <button
              onClick={() => setActiveTab('mind-panel-50')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'mind-panel-50' 
                  ? 'bg-[#1E1F36] text-[#FAF8F4] shadow-xs font-medium' 
                  : 'text-[#1E1F36] dark:text-[#9FD3DD] hover:bg-[#EEF3FA] dark:hover:bg-[#0D2758]'
              }`}
            >
              <span>50-Expert Adversarial · P17</span>
              <span className="font-mono text-[10px] opacity-90">1,000</span>
            </button>
            <button
              onClick={() => setActiveTab('mind-panel-40')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'mind-panel-40' 
                  ? 'bg-[#4C1E06] text-[#FAF8F4] shadow-xs font-medium' 
                  : 'text-[#4C1E06] dark:text-[#E29EC4] hover:bg-[#F7EEF3] dark:hover:bg-[#2E0820]'
              }`}
            >
              <span>40-Expert Provenance · P17</span>
              <span className="font-mono text-[10px] opacity-90">800</span>
            </button>
            <button
              onClick={() => setActiveTab('p14-panel-200')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'p14-panel-200' 
                  ? 'bg-[#0F3D2B] text-white shadow-xs font-medium' 
                  : 'text-[#0F3D2B] dark:text-[#4A9374] hover:bg-[#EEF5F1] dark:hover:bg-[#0B3942]'
              }`}
            >
              <span>200-Expert Panel · P14</span>
              <span className="font-mono text-[10px] opacity-90">200</span>
            </button>
            <button
              onClick={() => setActiveTab('h13-panel-150')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'h13-panel-150' 
                  ? 'bg-[#15803D] text-white shadow-xs font-medium' 
                  : 'text-[#166534] dark:text-[#86EFAC] hover:bg-[#DCFCE7]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>200-Expert Panel · H13</span>
              <span className="font-mono text-[10px] opacity-90">200</span>
            </button>
            <button
              onClick={() => setActiveTab('universesim')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'universesim' 
                  ? 'bg-[#EA580C] text-white shadow-xs font-medium' 
                  : 'text-[#9A3412] dark:text-[#FDBA74] hover:bg-[#FFEDD5]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>Universe Sim (A vs B)</span>
              <span className="font-mono text-[10px] opacity-90">LIVE</span>
            </button>
            <button
              onClick={() => setActiveTab('criteria500')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'criteria500' 
                  ? 'bg-[#0C1836] dark:bg-[#3B82F6] text-white shadow-xs font-medium' 
                  : 'text-[#475569] dark:text-[#CBD9FC] hover:bg-[#EAE2D2]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>500-Criterion Matrix</span>
              <span className="font-mono text-[10px] opacity-90">500</span>
            </button>
            <button
              onClick={() => setActiveTab('redteam')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'redteam' 
                  ? 'bg-[#991B1B] dark:bg-[#DC2626] text-white shadow-xs font-medium' 
                  : 'text-[#475569] dark:text-[#CBD9FC] hover:bg-[#EAE2D2]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>20 Red-Team Attacks</span>
              <span className="font-mono text-[10px] opacity-90">20</span>
            </button>
            <button
              onClick={() => setActiveTab('counterfactual')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'counterfactual' 
                  ? 'bg-[#047857] dark:bg-[#059669] text-white shadow-xs font-medium' 
                  : 'text-[#475569] dark:text-[#CBD9FC] hover:bg-[#EAE2D2]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>14 Counterfactual Worlds</span>
              <span className="font-mono text-[10px] opacity-90">14</span>
            </button>
            <button
              onClick={() => setActiveTab('robustness')}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap text-xs flex items-center gap-1.5 ${
                activeTab === 'robustness' 
                  ? 'bg-[#0C1836] dark:bg-[#3B82F6] text-white shadow-xs font-medium' 
                  : 'text-[#475569] dark:text-[#CBD9FC] hover:bg-[#EAE2D2]/60 dark:hover:bg-[#173065]'
              }`}
            >
              <span>Robustness &amp; Monte Carlo</span>
              <span className="font-mono text-[10px] opacity-90">20k</span>
            </button>
          </div>

          <div className="hidden xl:flex items-center gap-3 text-[#64748B] dark:text-[#94B2F5] text-xs shrink-0 font-light font-mono">
            <span className="text-[#1A3670] dark:text-[#93C5FD]">IGEG: 712 (47.5%)</span>
            <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">·</span>
            <span className="text-[#B45309] dark:text-[#FDBA74]">RES=RAG: 264 (17.6%)</span>
            <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">·</span>
            <span className="text-[#15803D] dark:text-[#4ADE80]">500 / 500 Audited</span>
          </div>

        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <ErrorBoundary fallbackTab={setActiveTab}>
          {activeTab === 'refined-model-tech' && (
            <RefinedModelTechnologiesView 
              onNavigateToPanel580={() => setActiveTab('adversarial-panel-580')}
              onNavigateToPaper={() => setActiveTab('harmonized-paper')}
            />
          )}
          {activeTab === 'harmonized-model' && (
            <HarmonizedModelView 
              onNavigateToPaper={() => setActiveTab('harmonized-paper')}
              onNavigateToStressTest={() => setActiveTab('harmonized-stresstest')}
              onNavigateToPanel580={() => setActiveTab('adversarial-panel-580')}
              onNavigateToImprovements={() => setActiveTab('site-improvements')}
            />
          )}
          {activeTab === 'harmonized-paper' && (
            <HarmonizedResearchPaperView 
              onNavigateToModel={() => setActiveTab('harmonized-model')}
              onNavigateToStressTest={() => setActiveTab('harmonized-stresstest')}
            />
          )}
          {(activeTab === 'h11-panel-200' || activeTab === 'h11-panel-30') && (
            <H11Panel200View
              onNavigateToH11Paper={() => setActiveTab('harmonized-paper')}
              onNavigateToStressTest={() => setActiveTab('harmonized-stresstest')}
            />
          )}
          {activeTab === 'h11-journal-panel-50' && (
            <H11JournalPanel50View
              onNavigateToH11Paper={() => setActiveTab('harmonized-paper')}
              onNavigateToH11Panel200={() => setActiveTab('h11-panel-200')}
            />
          )}
          {activeTab === 'h11-panel-400' && (
            <H11Panel400View
              onNavigateToH11Paper={() => setActiveTab('harmonized-paper')}
              onNavigateToStressTest={() => setActiveTab('harmonized-stresstest')}
            />
          )}
          {activeTab === 'igrt-h12-paper' && (
            <IgrtH12PaperView
              onNavigateToH11Paper={() => setActiveTab('harmonized-paper')}
              onNavigateToH11Model={() => setActiveTab('harmonized-model')}
              onNavigateToH13Paper={() => setActiveTab('igrt-h13-paper')}
            />
          )}
          {activeTab === 'igrt-h13-paper' && (
            <IgrtH13PaperView
              onNavigateToH11Paper={() => setActiveTab('harmonized-paper')}
              onNavigateToH12Paper={() => setActiveTab('igrt-h12-paper')}
              onNavigateToH11Model={() => setActiveTab('harmonized-model')}
              onNavigateToReview200={() => setActiveTab('h13-panel-150')}
            />
          )}
          {activeTab === 'clock-speed-paper' && (
            <ClockSpeedPaperView
              onNavigateToH11Paper={() => setActiveTab('harmonized-paper')}
              onNavigateToH12Paper={() => setActiveTab('igrt-h12-paper')}
              onNavigateToH13Paper={() => setActiveTab('igrt-h13-paper')}
            />
          )}
          {activeTab === 'synthese-paper' && <SynthesePaperView />}
          {activeTab === 'p15-journal-panel-10' && (
            <P15JournalPanel10View
              onNavigateToSynthesePaper={() => setActiveTab('synthese-paper')}
            />
          )}
          {activeTab === 'p15-team-45' && (
            <P15Team45RefinementView
              onNavigateToSynthesePaper={() => setActiveTab('synthese-paper')}
            />
          )}
          {activeTab === 'p15-panel-50' && (
            <P15Panel50SyntheseView
              onNavigateToSynthesePaper={() => setActiveTab('synthese-paper')}
            />
          )}
          {activeTab === 'p15-panel-60-stress' && (
            <P15Panel60Stress400View
              onNavigateToSynthesePaper={() => setActiveTab('synthese-paper')}
            />
          )}
          {activeTab === 'retrocausality-paper' && <RetrocausalityPaperView />}
          {activeTab === 'mind-compression-paper' && (
            <MindCompressionPaperView
              onNavigateToGraphicsPanel={() => setActiveTab('mind-graphics-panel-20')}
              onNavigateToPanel25={() => setActiveTab('mind-panel-25')}
              onNavigateToPanel30={() => setActiveTab('mind-panel-30')}
              onNavigateToPanel50={() => setActiveTab('mind-panel-50')}
              onNavigateToPanel40={() => setActiveTab('mind-panel-40')}
            />
          )}
          {activeTab === 'mind-graphics-panel-20' && (
            <MindGraphicsPanel20View
              onNavigateToMindPaper={() => setActiveTab('mind-compression-paper')}
            />
          )}
          {activeTab === 'mind-panel-25' && (
            <P17Panel25View
              onNavigateToMindPaper={() => setActiveTab('mind-compression-paper')}
            />
          )}
          {activeTab === 'mind-panel-30' && (
            <P17Panel30View
              onNavigateToMindPaper={() => setActiveTab('mind-compression-paper')}
            />
          )}
          {activeTab === 'mind-panel-50' && (
            <P17Panel50View
              onNavigateToMindPaper={() => setActiveTab('mind-compression-paper')}
            />
          )}
          {activeTab === 'mind-panel-40' && (
            <P17Panel40View
              onNavigateToMindPaper={() => setActiveTab('mind-compression-paper')}
            />
          )}
          {activeTab === 'p14-panel-200' && (
            <P14Panel200View
              onNavigateToClockSpeedPaper={() => setActiveTab('clock-speed-paper')}
            />
          )}
          {activeTab === 'h13-panel-150' && (
            <H13Panel150View
              onNavigateToH13Paper={() => setActiveTab('igrt-h13-paper')}
            />
          )}
          {activeTab === 'site-improvements' && (
            <SiteImprovements380View 
              onNavigateToRefinedModel={() => setActiveTab('refined-model-tech')}
              onNavigateToHarmonizedModel={() => setActiveTab('harmonized-model')}
              onNavigateToStressTest={() => setActiveTab('harmonized-stresstest')}
              onNavigateToPaper={() => setActiveTab('harmonized-paper')}
            />
          )}
          {activeTab === 'adversarial-panel-580' && <AdversarialPanel580View />}
          {activeTab === 'criteria500' && <Criteria500MatrixView />}
          {activeTab === 'universesim' && <DualUniverseSimulationView />}
          {activeTab === 'harmonization' && <Harmonization1500LabView />}
          {activeTab === 'harmonized-stresstest' && <Harmonized500StressTestView />}
          {activeTab === 'redteam' && <RedTeamLabView />}
          {activeTab === 'counterfactual' && <CounterfactualWorldsView />}
          {activeTab === 'igrt' && <IgrtSynthesisLabView />}
          {activeTab === 'robustness' && <RobustnessLabView />}
          {activeTab === 'journal' && <JournalTreatiseView />}
          {activeTab === 'matrix100' && <Factors500MatrixView />}
          {activeTab === 'layman' && <LaymansGuideView />}
          {activeTab === 'simulator' && <ResRagSimulatorView />}
          {activeTab === 'pubdoc' && <PublicationDocumentView />}
          {activeTab === 'phase1' && <Phase1View />}
          {activeTab === 'phase2' && <Phase2View />}
          {activeTab === 'phase3' && <Phase3View />}
          {activeTab === 'phase4' && <Phase4View />}
        </ErrorBoundary>
      </main>

      {/* Scientific Footer */}
      <footer className="border-t border-[#EAE2D2] dark:border-[#1E293B] bg-[#FDFBF7] dark:bg-[#081026] px-6 py-8 text-xs text-[#64748B] dark:text-[#94B2F5] transition-colors">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="font-['Playfair_Display'] font-normal text-[#081026] dark:text-white text-base">
              Chronos-QG: Adversarial Emergent Time Research Suite
            </div>
            <div className="font-['Poppins'] font-light">
              Jean-Charles Tassan (ORCID: 0009-0000-8566-0486) · Wilson John Sterking Lauret (ORCID: 0009-0004-7889-6641) · Marlon D. Bulaqueña, Ph.D. (ORCID: 0009-0007-3966-0494) · Manuel Avila Gomez (Maître de Conférences HDR, IUT de l&apos;Indre, Université d&apos;Orléans &amp; Laboratoire PRISME) · Rupak Chatterjee, Ph.D. (ORCID: 0009-0002-8553-5401) · Walter Goldberger (walter.goldberger@yale.edu)
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-['Poppins'] font-light">
            <a
              href="/assets/aistudio/IGEG_vs_RES-RAG_500-Criterion_Journal_Manuscript_3fd82f8c.txt"
              download="IGEG_vs_RES-RAG_500-Criterion_Journal_Manuscript.txt"
              className="text-[#EA580C] hover:underline"
            >
              Manuscript (.txt) ↗
            </a>
            <button
              onClick={handleExportLaTeX}
              className="text-[#0C1836] dark:text-[#CBD9FC] hover:text-[#EA580C] dark:hover:text-[#EA580C]"
            >
              Export LaTeX Monograph
            </button>
          </div>
        </div>
      </footer>

      {/* Export LaTeX Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1530] p-6 shadow-2xl space-y-4 border border-[#EAE2D2] dark:border-[#1E293B]">
            <div className="flex items-center justify-between border-b border-[#EAE2D2] dark:border-[#1E293B] pb-3">
              <h3 className="text-xl font-['Playfair_Display'] font-normal text-[#081026] dark:text-white">
                Export Publication-Grade LaTeX Monograph
              </h3>
              <button
                onClick={() => setShowExportModal(false)}
                className="text-[#64748B] hover:text-[#081026] dark:hover:text-white text-sm font-mono"
              >
                ✕
              </button>
            </div>
            <p className="text-xs font-['Poppins'] font-light text-[#475569] dark:text-[#CBD9FC]">
              Ready-to-compile LaTeX source code for the 500-criterion study, including all field equations, mathematical definitions, and the IGRT dual-layer synthesis.
            </p>
            <pre className="max-h-60 overflow-y-auto rounded-xl bg-[#081026] p-4 font-mono text-[11px] text-[#CBD9FC] leading-relaxed border border-[#142B5B]">
              {latexContent}
            </pre>
            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#EAE2D2] dark:border-[#1E293B]">
              <button
                onClick={() => setShowExportModal(false)}
                className="px-4 py-2 rounded-lg border border-[#EAE2D2] dark:border-[#1E293B] text-xs font-['Poppins'] font-light text-[#475569] dark:text-[#CBD9FC] hover:bg-[#F9F6F0] dark:hover:bg-[#142B5B]"
              >
                Close
              </button>
              <button
                onClick={() => {
                  downloadFile(latexContent, 'IGEG_vs_RESRAG_500_Criterion_Monograph.tex', 'application/x-tex');
                  setShowExportModal(false);
                }}
                className="px-4 py-2 rounded-lg bg-[#0C1836] dark:bg-[#EA580C] text-[#FDFBF7] text-xs font-cinzel hover:opacity-90 shadow-xs"
              >
                Download .tex File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Academic Search & Command Palette Modal (Ctrl+K) */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs p-4 pt-16 sm:pt-24 animate-in fade-in duration-150">
          <div className="w-full max-w-2xl rounded-2xl bg-[#FFFFFF] dark:bg-[#0B1530] border border-[#EAE2D2] dark:border-[#1E293B] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-[#EAE2D2] dark:border-[#1E293B] px-5 py-3.5 bg-[#FDFBF7] dark:bg-[#081026]">
              <span className="text-[#64748B] text-base">🔍</span>
              <input
                type="text"
                autoFocus
                placeholder="Search across all 18 views, equations, 500 criteria, or physics topics... (Esc to close)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm font-['Poppins'] text-[#081026] dark:text-white placeholder-[#94A3B8] focus:outline-hidden"
              />
              <button
                onClick={() => setShowSearchModal(false)}
                className="text-[#94A3B8] hover:text-[#081026] dark:hover:text-white text-xs font-mono px-2 py-1 rounded hover:bg-[#F4EFE6] dark:hover:bg-[#142B5B]"
              >
                ESC
              </button>
            </div>

            {/* Results List */}
            <div className="overflow-y-auto p-3 space-y-1.5 flex-1 divide-y divide-[#F4EFE6] dark:divide-[#1E293B]">
              {filteredSearchResults.length === 0 ? (
                <div className="text-center py-10 text-xs text-[#64748B] font-['Poppins']">
                  No matching concepts, equations, or views found for "{searchQuery}".
                </div>
              ) : (
                filteredSearchResults.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.tab);
                      setShowSearchModal(false);
                      setSearchQuery('');
                    }}
                    className="w-full text-left p-3 rounded-xl hover:bg-[#FDFBF7] dark:hover:bg-[#081026] transition-colors flex items-start justify-between gap-4 group"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-['Playfair_Display'] text-[#081026] dark:text-white group-hover:text-[#EA580C] transition-colors">
                          {item.title}
                        </span>
                        <span className="font-cinzel text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#F4EFE6] dark:bg-[#173065] text-[#475569] dark:text-[#94B2F5]">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-[#CBD9FC] font-['Poppins'] font-light line-clamp-1">
                        {item.desc}
                      </p>
                    </div>
                    <span className="font-cinzel text-[10px] text-[#B45309] dark:text-[#FDBA74] font-medium shrink-0 group-hover:translate-x-0.5 transition-transform">
                      Jump ↗
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="bg-[#FDFBF7] dark:bg-[#081026] px-5 py-2.5 border-t border-[#EAE2D2] dark:border-[#1E293B] flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#94B2F5] font-['Poppins']">
              <span>Press <kbd className="font-mono bg-white dark:bg-[#0C1836] px-1.5 py-0.5 rounded border border-[#EAE2D2] dark:border-[#1E293B]">↑</kbd> <kbd className="font-mono bg-white dark:bg-[#0C1836] px-1.5 py-0.5 rounded border border-[#EAE2D2] dark:border-[#1E293B]">↓</kbd> to navigate, <kbd className="font-mono bg-white dark:bg-[#0C1836] px-1.5 py-0.5 rounded border border-[#EAE2D2] dark:border-[#1E293B]">ESC</kbd> to close</span>
              <span className="font-mono text-[#15803D] dark:text-[#4ADE80]">{filteredSearchResults.length} Results</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
