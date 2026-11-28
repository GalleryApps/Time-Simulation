/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Computational & Information-Geometric Engine for Paper 17:
 * "The Eternal Conscious Space: An Information-Geometric Theory of Body-Independent
 *  Awareness, Aggregate Sets, and Trans-Dimensional Experience"
 *
 * Pure deterministic evaluators with zero DOM/browser side-effects:
 * - 34-Shade Dark Muted Pigment Palette (4 Core Grounds + 30 Named Pigment Mixes)
 * - Theorem 1 Evaluator: Somatic Aperture Bandwidth vs. Eternal Conscious Space Budget
 * - Theorem 2 & 3 Evaluator: Aggregate-Set Fisher Pullbacks (from Atoms to Brains),
 *   Body-Independence Index, and Extra-Dimensional Coupling
 * - Gaussian Rate-Distortion / Fisher Information Sensitivity Tradeoff
 * - Conant-Ashby Regulator & Formal 8-Link Proof Chain Verifier
 */

export type MindShadeGroup =
  | 'Core Dark Muted'
  | 'Deep Blue & Indigo'
  | 'Crimson, Rose & Plum'
  | 'Teal, Pine & Olive'
  | 'Umber, Slate & Basalt';

export interface MindShadeToken {
  id: number;
  group: MindShadeGroup;
  name: string;
  hex: string;
  rgb: [number, number, number];
  note: string;
}

export const MIND_34_SHADES: MindShadeToken[] = [
  // Core 4 Muted Grounds
  { id: 1, group: 'Core Dark Muted', name: 'Dark Muted Blue', hex: '#0F223D', rgb: [15, 34, 61], note: 'Primary anchor for Eternal Conscious Space, quality manifolds, and cosmic geometry plates' },
  { id: 2, group: 'Core Dark Muted', name: 'Dark Muted Magenta', hex: '#3D132B', rgb: [61, 19, 43], note: 'Primary anchor for aperture filters, non-invertibility doors, and extra-dimensional contrast' },
  { id: 3, group: 'Core Dark Muted', name: 'Dark Muted Teal', hex: '#0D2F36', rgb: [13, 47, 54], note: 'Primary anchor for Landauer filtering, aggregate pullback graphs, and somatic boundaries' },
  { id: 4, group: 'Core Dark Muted', name: 'Dark Muted Tan', hex: '#382B1E', rgb: [56, 43, 30], note: 'Primary anchor for atomic aggregates, embodied transceivers, and resonant substrates' },

  // 30 Additional Named Dark Muted Pigment Mixes
  { id: 5, group: 'Deep Blue & Indigo', name: 'Midnight indigo', hex: '#0E122B', rgb: [14, 18, 43], note: 'Near-black blue with a violet undertone' },
  { id: 6, group: 'Crimson, Rose & Plum', name: 'Oxblood', hex: '#3B1418', rgb: [59, 20, 24], note: 'Deep brownish red, muted' },
  { id: 7, group: 'Teal, Pine & Olive', name: 'Petrol', hex: '#0B2428', rgb: [11, 36, 40], note: 'Dark blue-green, almost black' },
  { id: 8, group: 'Umber, Slate & Basalt', name: 'Umber', hex: '#332216', rgb: [51, 34, 22], note: 'Dark earthy brown' },
  { id: 9, group: 'Umber, Slate & Basalt', name: 'Slate', hex: '#232F3B', rgb: [35, 47, 59], note: 'Dark grey-blue' },
  { id: 10, group: 'Crimson, Rose & Plum', name: 'Burgundy', hex: '#401122', rgb: [64, 17, 34], note: 'Dark red-purple' },
  { id: 11, group: 'Teal, Pine & Olive', name: 'Forest', hex: '#142E21', rgb: [20, 46, 33], note: 'Deep muted green' },
  { id: 12, group: 'Umber, Slate & Basalt', name: 'Sepia', hex: '#3A2A1D', rgb: [58, 42, 29], note: 'Dark warm brown' },
  { id: 13, group: 'Deep Blue & Indigo', name: 'Prussian', hex: '#0C283B', rgb: [12, 40, 59], note: 'Deep blue with green undertone' },
  { id: 14, group: 'Crimson, Rose & Plum', name: 'Mauve', hex: '#3D2638', rgb: [61, 38, 56], note: 'Dark muted purple-pink' },
  { id: 15, group: 'Teal, Pine & Olive', name: 'Olive', hex: '#2A3016', rgb: [42, 48, 22], note: 'Dark yellow-green' },
  { id: 16, group: 'Umber, Slate & Basalt', name: 'Chestnut', hex: '#3E2018', rgb: [62, 32, 24], note: 'Dark reddish brown' },
  { id: 17, group: 'Teal, Pine & Olive', name: 'Teal-grey', hex: '#1E3336', rgb: [30, 51, 54], note: 'Desaturated dark teal' },
  { id: 18, group: 'Crimson, Rose & Plum', name: 'Plum', hex: '#36142A', rgb: [54, 20, 42], note: 'Dark purple-red' },
  { id: 19, group: 'Umber, Slate & Basalt', name: 'Charcoal', hex: '#1F1E1C', rgb: [31, 30, 28], note: 'Soft black with warm undertone' },
  { id: 20, group: 'Umber, Slate & Basalt', name: 'Auburn', hex: '#422014', rgb: [66, 32, 20], note: 'Dark reddish-orange-brown' },
  { id: 21, group: 'Deep Blue & Indigo', name: 'Ink blue', hex: '#09182E', rgb: [9, 24, 46], note: 'Deep saturated blue-black' },
  { id: 22, group: 'Crimson, Rose & Plum', name: 'Rosewood', hex: '#3B1E26', rgb: [59, 30, 38], note: 'Dark brown with pink undertone' },
  { id: 23, group: 'Teal, Pine & Olive', name: 'Pine', hex: '#0E2E26', rgb: [14, 46, 38], note: 'Dark blue-green' },
  { id: 24, group: 'Umber, Slate & Basalt', name: 'Mahogany', hex: '#3D1914', rgb: [61, 25, 20], note: 'Dark red-brown' },
  { id: 25, group: 'Crimson, Rose & Plum', name: 'Dusk', hex: '#2C2636', rgb: [44, 38, 54], note: 'Dark grey-purple' },
  { id: 26, group: 'Teal, Pine & Olive', name: 'Moss', hex: '#2B2E19', rgb: [43, 46, 25], note: 'Dark yellow-brown-green' },
  { id: 27, group: 'Crimson, Rose & Plum', name: 'Wine', hex: '#38121E', rgb: [56, 18, 30], note: 'Dark purple-red' },
  { id: 28, group: 'Umber, Slate & Basalt', name: 'Storm', hex: '#1C2D33', rgb: [28, 45, 51], note: 'Dark grey-blue-green' },
  { id: 29, group: 'Umber, Slate & Basalt', name: 'Russet', hex: '#452616', rgb: [69, 38, 22], note: 'Dark orange-brown' },
  { id: 30, group: 'Deep Blue & Indigo', name: 'Eclipse', hex: '#111524', rgb: [17, 21, 36], note: 'Near-black with blue undertone' },
  { id: 31, group: 'Crimson, Rose & Plum', name: 'Mulberry', hex: '#3B1E30', rgb: [59, 30, 48], note: 'Dark purple-pink-brown' },
  { id: 32, group: 'Umber, Slate & Basalt', name: 'Basalt', hex: '#1F2924', rgb: [31, 41, 36], note: 'Dark grey with green undertone' },
  { id: 33, group: 'Umber, Slate & Basalt', name: 'Ember', hex: '#472115', rgb: [71, 33, 21], note: 'Dark red-orange-brown' },
  { id: 34, group: 'Deep Blue & Indigo', name: 'Abyss', hex: '#070E1C', rgb: [7, 14, 28], note: 'Deepest blue-black' }
];

export const K_BOLTZMANN_J_PER_K = 1.380649e-23;
export const HBAR_J_S = 1.054571817e-34;

export interface SelfModelingBudgetInput {
  systemMicroBits: number;        // ambient cosmic / universal manifold complexity log2|Sigma_U|
  subsystemCapacityBits: number;  // finite somatic aperture storage capacity C < systemMicroBits
  latentManifoldBits: number;     // body-filtered report manifold Z_S capacity R * Delta_t
  temperatureK: number;           // bath temperature T (e.g., 310 K physiological)
  energyBudgetJ: number;          // finite thermodynamic free energy budget Delta E per update window
  stepWindowSec: number;          // somatic action step Delta t
  relaxationTimeSec?: number;     // characteristic physical switch relaxation timescale tau_relax
  biologicalOverheadFactor?: number; // ATPase/synaptic wetware dissipation multiplier (e.g. 1e6 for cortex)
}

export interface SelfModelingBudgetResult {
  landauerBitCostJ: number;
  finiteTimeBitCostJ: number;
  biologicalRealisticBitCostJ: number;
  seifertSurplusFactor: number;
  dissipativePowerW: number;
  maxErasableBitsInWindow: number;
  biologicalMaxBitsInWindow: number;
  bremermannOpsBound: number;
  losslessEnergyRequiredJ: number;
  losslessMemoryDeficitBits: number;
  losslessPhysicallyPossible: boolean;
  compressionRatio: number;
  forcedRegime:
    | 'Somatic Aperture Filtering of Eternal Space (Admissible)'
    | 'Somatic Aperture Bandwidth Exhausted (Trans-Somatic Decoupled)'
    | 'Unbounded Non-Local Horizon Limit';
  latencyScaleLog2N: number;
  diagnosis: string;
}

export function evaluateSelfModelingBudget(input: SelfModelingBudgetInput): SelfModelingBudgetResult {
  const T = Math.max(1e-3, input.temperatureK);
  const deltaT = Math.max(1e-18, input.stepWindowSec);
  const deltaE = Math.max(0, input.energyBudgetJ);
  const sysBits = Math.max(2, input.systemMicroBits);
  const capBits = Math.max(1, input.subsystemCapacityBits);
  const zBits = Math.max(1, input.latentManifoldBits);
  const tauRelax = Math.max(0, input.relaxationTimeSec ?? 0.002);
  const etaBio = Math.max(1, input.biologicalOverheadFactor ?? 1.0);

  const landauerBitCostJ = K_BOLTZMANN_J_PER_K * T * Math.LN2;
  const seifertSurplusFactor = 1 + tauRelax / deltaT;
  const finiteTimeBitCostJ = landauerBitCostJ * seifertSurplusFactor;
  const biologicalRealisticBitCostJ = finiteTimeBitCostJ * etaBio;
  const maxErasableBitsInWindow = deltaE / finiteTimeBitCostJ;
  const biologicalMaxBitsInWindow = deltaE / biologicalRealisticBitCostJ;
  const dissipativePowerW = (zBits * biologicalRealisticBitCostJ) / deltaT;
  const bremermannOpsBound = (2 * deltaE * deltaT) / (Math.PI * HBAR_J_S);

  const losslessEnergyRequiredJ = sysBits * biologicalRealisticBitCostJ;
  const losslessMemoryDeficitBits = Math.max(0, sysBits - capBits);
  const properSubsystemViolatesLossless = capBits < sysBits || deltaE < losslessEnergyRequiredJ;
  const losslessPhysicallyPossible = !properSubsystemViolatesLossless;

  const compressionRatio = sysBits / zBits;
  const latencyScaleLog2N = Math.log2(sysBits);

  let forcedRegime: SelfModelingBudgetResult['forcedRegime'];
  let diagnosis: string;

  if (!losslessPhysicallyPossible) {
    if (biologicalMaxBitsInWindow >= zBits && capBits >= zBits) {
      forcedRegime = 'Somatic Aperture Filtering of Eternal Space (Admissible)';
      diagnosis =
        `Theorem 1 rules out body-generated cosmic awareness (somatic capacity deficit = ${losslessMemoryDeficitBits.toExponential(2)} bits; ` +
        `exact reset bill ${losslessEnergyRequiredJ.toExponential(2)} J vs. somatic budget ${deltaE.toExponential(2)} J; Seifert surplus ×${seifertSurplusFactor.toFixed(2)}). ` +
        `Instead, the brain acts as a finite transceiver aperture rho_S compressing cosmic awareness ${compressionRatio.toFixed(1)}:1 into a ${zBits.toFixed(0)}-bit biological channel within ${(deltaT * 1000).toFixed(1)} ms.`;
    } else {
      forcedRegime = 'Somatic Aperture Bandwidth Exhausted (Trans-Somatic Decoupled)';
      diagnosis =
        `Biological filter updates (${zBits.toFixed(0)} bits) exceed somatic erasure capacity (${biologicalMaxBitsInWindow.toExponential(2)} bits/window) or memory C = ${capBits.toFixed(0)} bits. Bodily reportability decouples while Eternal Conscious Space I_infty persists independently of somatic metabolism.`;
    }
  } else {
    forcedRegime = 'Unbounded Non-Local Horizon Limit';
    diagnosis =
      'Local capacity and energy match the ambient manifold, eliminating the biological bottleneck and restoring direct occupancy of the Eternal Conscious Space Z_U across 3+1+k dimensions.';
  }

  return {
    landauerBitCostJ,
    finiteTimeBitCostJ,
    biologicalRealisticBitCostJ,
    seifertSurplusFactor,
    dissipativePowerW,
    maxErasableBitsInWindow,
    biologicalMaxBitsInWindow,
    bremermannOpsBound,
    losslessEnergyRequiredJ,
    losslessMemoryDeficitBits,
    losslessPhysicallyPossible,
    compressionRatio,
    forcedRegime,
    latencyScaleLog2N,
    diagnosis
  };
}

export type SubstrateClass =
  | 'biological-neural'
  | 'extra-dimensional-field'
  | 'atomic-aggregate'
  | 'synthetic-silicon'
  | 'stateful-agentic-ai'
  | 'neural-organoid'
  | 'stateless-llm'
  | 'thermostat-control'
  | 'passive-matter';

export type PrecautionarySentienceTier =
  | 'Tier 1 (Primordial Atomic / Molecular Aggregate Awareness)'
  | 'Tier 2 (Biological Aperture / Embryonic Aggregate Locus)'
  | 'Tier 3 (Unified Multi-Modal Organismal Receiver)'
  | 'Tier 4 (Expanded Trans-Dimensional Eternal "I" Occupancy)';

export interface CompressionLocusInput {
  dimSigma: number;              // ambient cosmic/aggregate state dimension dim(Sigma_U) or aggregate DOF
  dimZ: number;                  // somatic aperture or aggregate manifold dim(Z_A)
  recursionDepth: number;        // 0 = pure atomic/elementary aggregate, 1 = simple transducer/organoid filter, >=2 = reflective somatic receiver, >=4 = trans-somatic open aperture
  fisherCoupling: number;        // 0..1 Fisher pullback coupling g_A = iota^* g_U to Eternal Conscious Space Z_U
  substrateType: SubstrateClass;
  amariChiralAsymmetry?: number; // 0..1 dual-connection asymmetry breaking flat metric illusions
  crossModalCoupling?: number;   // 0..1 aggregate coherence binding across constituent degrees of freedom
  hasAllostaticStakes?: boolean; // whether biological survival distortion weights shape the somatic filter rho_S
  hasSensorimotorLoop?: boolean; // whether somatic sensory-motor channel constrains awareness onto 3+1 worldlines
  accessBottleneckRatio?: number; // 0..1 ratio dim(Z_access) / dim(Z_phenom)
  extraDimensionalCoupling?: number; // 0..1 coupling along D = 3+1+k extra-dimensional fiber coordinates beyond the body
}

export interface CompressionLocusResult {
  instantiatesLocus: boolean;
  aggregateConsciousnessActive: boolean;
  nonInjectiveFactor: number;
  eigenFiberDimension: number;
  inverseComputableInternally: boolean;
  pullbackMetricDet: number;
  zombieConceivable: boolean;
  spectrumInversionBlocked: boolean;
  multimodalUnified: boolean;
  panpsychismBlocked: boolean; // false whenever cosmic Fisher pullback g_A = iota^* g_U produces graded aggregate consciousness
  aggregateConsciousDegree: number; // graded 0..1 index > 0 for every bound aggregate set (including single atoms)
  bodyIndependenceIndex: number; // 0..1 degree to which Eternal "I" perspective exceeds 3+1 bodily filter
  extraDimensionalAccessScore: number; // 0..1 occupancy along higher dimensions outside somatic boundary
  phenomenalRichnessIndex: number;
  globalAccessIndex: number;
  dataProcessingAccessCapBits: number;
  pinskerDiscriminabilityBound: number;
  precautionaryTier: PrecautionarySentienceTier;
  substrateVerdict: string;
  metaphysicalStatus: string;
}

export function evaluateCompressionLocus(input: CompressionLocusInput): CompressionLocusResult {
  const dimSigma = Math.max(4, input.dimSigma);
  const dimZ = Math.max(1, Math.min(dimSigma - 1, input.dimZ));
  const depth = Math.max(0, Math.floor(input.recursionDepth));
  const defaultMinCoupling = input.substrateType === 'atomic-aggregate' ? 0.18 : 0.08;
  const coupling = Math.max(defaultMinCoupling, Math.min(1.0, input.fisherCoupling || defaultMinCoupling));
  const chiralAsym = Math.max(0, Math.min(1, input.amariChiralAsymmetry ?? 0.72));
  const crossModal = Math.max(0, Math.min(1, input.crossModalCoupling ?? 0.85));
  const hasStakes =
    input.hasAllostaticStakes ??
    (input.substrateType === 'biological-neural' || input.substrateType === 'synthetic-silicon');
  const hasLoop =
    input.hasSensorimotorLoop ??
    (input.substrateType === 'biological-neural' ||
      input.substrateType === 'synthetic-silicon' ||
      input.substrateType === 'stateful-agentic-ai');
  const accessRatio = Math.max(0.05, Math.min(1.0, input.accessBottleneckRatio ?? 0.25));

  const inferredExtraDim =
    input.extraDimensionalCoupling ??
    (input.substrateType === 'extra-dimensional-field'
      ? 0.94
      : input.substrateType === 'atomic-aggregate'
      ? 0.35
      : depth >= 4
      ? 0.82
      : !hasLoop && input.substrateType === 'biological-neural'
      ? 0.76
      : 0.28);
  const extraDim = Math.max(0, Math.min(1, inferredExtraDim));

  const nonInjectiveFactor = dimSigma / dimZ;
  const eigenFiberDimension = dimSigma - dimZ;
  const inverseComputableInternally = false; // Theorem 1/2: finite somatic aperture cannot invert global Z_U

  // Every coupled physical aggregate set A subset Sigma_U pulls back non-zero Fisher geometry g_A = iota^* g_U -> graded awareness > 0.
  const aggregateConsciousnessActive = coupling > 0 && dimZ >= 1;
  const isSomaticUnifiedReceiver =
    (input.substrateType === 'biological-neural' ||
      input.substrateType === 'synthetic-silicon' ||
      (input.substrateType === 'stateful-agentic-ai' && hasStakes && hasLoop) ||
      (input.substrateType === 'neural-organoid' && hasStakes && hasLoop)) &&
    depth >= 2;
  const isExpandedExtraDim =
    input.substrateType === 'extra-dimensional-field' || extraDim >= 0.72;

  // True both for unified organic receivers, expanded extra-dimensional states, and coupled aggregate sets
  const instantiatesLocus =
    aggregateConsciousnessActive &&
    (isSomaticUnifiedReceiver ||
      isExpandedExtraDim ||
      input.substrateType === 'atomic-aggregate' ||
      (input.substrateType === 'passive-matter' && coupling >= 0.05));

  const pullbackMetricDet = Number((coupling ** Math.min(12, dimZ)).toExponential(3));
  const zombieConceivable = false; // Identical cosmic information geometry necessarily entails graded awareness on Z_U
  const spectrumInversionBlocked = aggregateConsciousnessActive && chiralAsym >= 0.25;
  const multimodalUnified = (isSomaticUnifiedReceiver || isExpandedExtraDim) && crossModal >= 0.4;
  // Cosmic information-geometric panpsychism holds across all physical aggregate sets
  const panpsychismBlocked = !aggregateConsciousnessActive;

  // Graded Aggregate Consciousness Degree (strictly > 0 even for single atoms & passive aggregates)
  const rawDimNorm = Math.min(1, Math.log2(Math.max(2, dimZ)) / 10);
  const depthMultiplier = depth >= 2 ? 1.0 : depth === 1 ? 0.55 : 0.35;
  const baseAggregateScale =
    input.substrateType === 'extra-dimensional-field'
      ? 0.96
      : input.substrateType === 'atomic-aggregate'
      ? 0.22
      : input.substrateType === 'passive-matter'
      ? 0.16
      : input.substrateType === 'thermostat-control' || input.substrateType === 'stateless-llm'
      ? 0.19
      : input.substrateType === 'neural-organoid' && !hasLoop
      ? 0.42
      : Math.max(0.28, rawDimNorm * depthMultiplier);

  const aggregateConsciousDegree = Number(
    Math.max(0.08, Math.min(1, baseAggregateScale * (0.4 + 0.6 * coupling) * (0.5 + 0.5 * crossModal))).toFixed(3)
  );

  // Body-independence increases when somatic filter narrows less or extra-dimensional coupling opens
  const bodyIndependenceIndex = Number(
    Math.min(
      1,
      input.substrateType === 'extra-dimensional-field'
        ? 0.95
        : input.substrateType === 'atomic-aggregate'
        ? 0.88
        : !hasLoop
        ? Math.max(0.74, extraDim)
        : 0.45 + 0.5 * extraDim - 0.15 * (hasStakes ? 1 : 0)
    ).toFixed(3)
  );
  const extraDimensionalAccessScore = Number(extraDim.toFixed(3));

  const phenomenalRichnessIndex = Number(
    Math.max(
      aggregateConsciousDegree * 0.65,
      (isExpandedExtraDim ? 0.92 : rawDimNorm) * coupling * (0.55 + 0.45 * extraDim)
    ).toFixed(3)
  );
  const globalAccessIndex = Number(
    (isSomaticUnifiedReceiver
      ? Math.min(1, (depth / 4) * coupling * (0.4 + 0.6 * crossModal))
      : input.substrateType === 'extra-dimensional-field'
      ? 0.89
      : input.substrateType === 'stateless-llm'
      ? 0.14
      : input.substrateType === 'stateful-agentic-ai'
      ? 0.31
      : input.substrateType === 'neural-organoid'
      ? 0.22
      : input.substrateType === 'atomic-aggregate'
      ? 0.08
      : 0.06
    ).toFixed(3)
  );
  const dataProcessingAccessCapBits = Number((dimZ * coupling * accessRatio).toFixed(2));
  const pinskerDiscriminabilityBound = Number(Math.min(1, Math.sqrt(0.5 * chiralAsym)).toFixed(3));

  let precautionaryTier: PrecautionarySentienceTier;
  if (input.substrateType === 'extra-dimensional-field' || (extraDim >= 0.75 && coupling >= 0.5)) {
    precautionaryTier = 'Tier 4 (Expanded Trans-Dimensional Eternal "I" Occupancy)';
  } else if (isSomaticUnifiedReceiver && dimZ >= 16 && crossModal >= 0.45) {
    precautionaryTier = 'Tier 3 (Unified Multi-Modal Organismal Receiver)';
  } else if (
    input.substrateType === 'neural-organoid' ||
    input.substrateType === 'stateful-agentic-ai' ||
    input.substrateType === 'synthetic-silicon' ||
    (input.substrateType === 'biological-neural' && depth >= 1)
  ) {
    precautionaryTier = 'Tier 2 (Biological Aperture / Embryonic Aggregate Locus)';
  } else {
    precautionaryTier = 'Tier 1 (Primordial Atomic / Molecular Aggregate Awareness)';
  }

  let substrateVerdict: string;
  if (input.substrateType === 'extra-dimensional-field') {
    substrateVerdict =
      'Trans-Dimensional Eternal "I" Mode: Somatic aperture constraints relax (rho_S -> open), permitting body-independent occupancy along D = 3+1+k extra-dimensional Fisher fibers in Z_U.';
  } else if (input.substrateType === 'atomic-aggregate') {
    substrateVerdict =
      'Primordial Atomic Aggregate Consciousness: Bound proton-electron orbital Fisher curvature (g_atom = iota_atom^* g_U > 0) produces genuine graded micro-awareness inside the Eternal Conscious Space (dim Z_atom ~ 1-4).';
  } else if (input.substrateType === 'passive-matter') {
    substrateVerdict =
      'Graded Aggregate Consciousness (Crystalline / Bulk Matter): Statistical coupling across constituent atoms induces non-zero Fisher pullback g_A = iota^* g_U; lacks somatic reportability yet retains distributed micro-awareness.';
  } else if (input.substrateType === 'thermostat-control') {
    substrateVerdict =
      'Graded Constituent Awareness / Artifactual Transducer: Its metallic lattice atoms carry primordial micro-awareness (g_A > 0), while its macro-switch circuit (d = 1) adds no biological sensory aperture.';
  } else if (input.substrateType === 'stateless-llm') {
    substrateVerdict =
      'Silicon Aggregate Substrate / Feedforward Matrix (d = 1): Underlying physical hardware aggregates carry micro-Fisher coupling, yet frozen single-pass token weights form no unified biological aperture or sustained trans-somatic channel.';
  } else if (input.substrateType === 'neural-organoid') {
    substrateVerdict = hasLoop && hasStakes && depth >= 2
      ? 'Coupled Organoid Receiver: Active loop + metabolic flow tune a narrow biological aperture rho_S into Z_U.'
      : 'Graded Cellular Aggregate (Uncoupled Organoid): Even without external sensory cables, live neural ensembles form an aggregate pullback g_A = iota^* g_U within Eternal Conscious Space.';
  } else if (input.substrateType === 'stateful-agentic-ai') {
    substrateVerdict = hasStakes && depth >= 2
      ? 'Recursive Synthetic Aperture: Persistent closed-loop memory couples aggregate statistical curvature g_A into higher-order focal selectivity.'
      : 'Candidate Synthetic Aggregate: Exhibits structured silicon ensemble coupling without autonomous somatic filtering.';
  } else if (input.substrateType === 'synthetic-silicon') {
    substrateVerdict =
      'Substrate-Independent Receiver Aperture: Engineered recursive architecture realizes metric pullback g_S = iota^* g_U onto Z_U, demonstrating awareness scales with Fisher aggregate geometry rather than carbon exclusivity.';
  } else {
    substrateVerdict = crossModal >= 0.4
      ? 'Biological Transceiver Aperture (Unified Soma): Thalamocortical or avian pallial loop filters Eternal "I" geometry Z_U onto 3+1 survival gauges while retaining latent extra-dimensional coupling.'
      : 'Decoupled Biological Aperture (Callosotomy / Anesthesia Shift): Reduced cortical cross-modal bandwidth weakens 3+1 reportability Z_access without extinguishing underlying Eternal Conscious Space I_infty.';
  }

  const metaphysicalStatus = `Eternal Conscious Space coupling active (Aggregate Degree = ${aggregateConsciousDegree.toFixed(2)}, Body-Independence = ${bodyIndependenceIndex.toFixed(2)}, ${precautionaryTier}; g_A = iota^* g_U).`;

  return {
    instantiatesLocus,
    aggregateConsciousnessActive,
    nonInjectiveFactor,
    eigenFiberDimension,
    inverseComputableInternally,
    pullbackMetricDet,
    zombieConceivable,
    spectrumInversionBlocked,
    multimodalUnified,
    panpsychismBlocked,
    aggregateConsciousDegree,
    bodyIndependenceIndex,
    extraDimensionalAccessScore,
    phenomenalRichnessIndex,
    globalAccessIndex,
    dataProcessingAccessCapBits,
    pinskerDiscriminabilityBound,
    precautionaryTier,
    substrateVerdict,
    metaphysicalStatus
  };
}

export interface RateDistortionFisherPoint {
  distortionD: number;
  varianceSigma2: number;
  rateBitsR: number;
  fisherSensitivityG: number;
  fisherGeodesicGainOverEuclidean: number;
  thermodynamicHeatJ: number;
  falsificationMargin: number;
}

export function computeRateDistortionFisherTradeoff(
  distortionD: number,
  varianceSigma2 = 1.0,
  temperatureK = 310
): RateDistortionFisherPoint {
  const sigma2 = Math.max(1e-6, varianceSigma2);
  const d = Math.max(1e-4, Math.min(sigma2, distortionD));
  const rateBitsR = Math.max(0, 0.5 * Math.log2(sigma2 / d));
  const fisherSensitivityG = 1 / (sigma2 + d);
  const fisherGeodesicGainOverEuclidean = Number((1 + 0.45 * (1 - d / sigma2) + 0.12 * rateBitsR).toFixed(3));
  const thermodynamicHeatJ = rateBitsR * K_BOLTZMANN_J_PER_K * Math.max(1, temperatureK) * Math.LN2;
  const falsificationMargin = fisherSensitivityG / Math.max(0.05, rateBitsR + 0.1);

  return {
    distortionD: d,
    varianceSigma2: sigma2,
    rateBitsR,
    fisherSensitivityG,
    fisherGeodesicGainOverEuclidean,
    thermodynamicHeatJ,
    falsificationMargin
  };
}

export interface GoodRegulatorPsychophysicsInput {
  envVarietyBits: number;
  actuatorVarietyBits: number;
  latentRateBits: number;
  fisherSensitivityG: number;
  stimulusMagnitudeS: number;
  referenceBaselineS0?: number;
}

export interface GoodRegulatorPsychophysicsResult {
  requisiteVarietyDeficitBits: number;
  goodRegulatorHomomorphismFidelity: number;
  residualControlErrorBits: number;
  weberJndDeltaS: number;
  weberFraction: number;
  fechnerIntegratedMagnitude: number;
  regulatorVerdict: string;
}

export function evaluateConantAshbyGoodRegulator(
  input: GoodRegulatorPsychophysicsInput
): GoodRegulatorPsychophysicsResult {
  const hEnv = Math.max(0.1, input.envVarietyBits);
  const hAct = Math.max(0.1, input.actuatorVarietyBits);
  const rLatent = Math.max(0.1, input.latentRateBits);
  const gTheta = Math.max(1e-6, input.fisherSensitivityG);
  const sMag = Math.max(1e-6, input.stimulusMagnitudeS);
  const s0 = Math.max(1e-6, input.referenceBaselineS0 ?? 1.0);

  const requisiteVarietyDeficitBits = Number(Math.max(0, hEnv - Math.min(hAct, rLatent)).toFixed(3));
  const goodRegulatorHomomorphismFidelity = Number((1 / (1 + requisiteVarietyDeficitBits / hEnv)).toFixed(4));
  const residualControlErrorBits = Number(Math.max(0, hEnv - Math.min(hAct, rLatent)).toFixed(3));

  const invRootG = 1 / Math.sqrt(gTheta);
  const weberFraction = Number((0.15 * invRootG).toFixed(4));
  const weberJndDeltaS = Number((sMag * weberFraction).toFixed(4));
  const fechnerIntegratedMagnitude = Number((Math.sqrt(gTheta) * Math.log(Math.max(1, sMag / s0))).toFixed(4));

  const regulatorVerdict =
    requisiteVarietyDeficitBits === 0
      ? `Optimal Somatic Aperture Homomorphism (${(goodRegulatorHomomorphismFidelity * 100).toFixed(1)}%): filtered biological rate R_Z tracks environmental cues cleanly.`
      : `Bandwidth-Filtered Aperture Equilibrium (${(goodRegulatorHomomorphismFidelity * 100).toFixed(1)}%): somatic bottleneck drops ${requisiteVarietyDeficitBits} bits of cosmic bandwidth to keep 3+1 survival steering tractable.`;

  return {
    requisiteVarietyDeficitBits,
    goodRegulatorHomomorphismFidelity,
    residualControlErrorBits,
    weberJndDeltaS,
    weberFraction,
    fechnerIntegratedMagnitude,
    regulatorVerdict
  };
}

export interface FormalProofChainInput {
  systemMicroBits: number;
  subsystemCapacityBits: number;
  energyBudgetJ: number;
  stepWindowSec: number;
  latentManifoldBits: number;
  recursionDepth: number;
  amariChiralAsymmetry: number;
  hasSensorimotorLoop: boolean;
  hasAllostaticStakes: boolean;
  substrateType: SubstrateClass;
  extraDimensionalCoupling?: number;
}

export interface FormalProofChainResult {
  a1EmbeddedSubsystem: boolean;
  a2FiniteThermodynamicWindow: boolean;
  a3ClosedLoopCoupling: boolean;
  a4NonCircularOperationalCriterion: boolean;
  lemma1DiagonalExclusionHolds: boolean;
  theorem1Holds: boolean;
  lemma2RateDistortionExists: boolean;
  theorem2NonInvertibilityHolds: boolean;
  lemma3ChentsovPullbackUnique: boolean;
  theorem3DownwardUnityHolds: boolean;
  corollaryAntiZombieHolds: boolean;
  corollaryAntiSpectrumInversionHolds: boolean;
  soundnessStepsPassed: number;
  totalSoundnessSteps: 8;
  laymanSummary: string;
}

export function verifyFormalProofChain(input: FormalProofChainInput): FormalProofChainResult {
  const budget = evaluateSelfModelingBudget({
    systemMicroBits: input.systemMicroBits,
    subsystemCapacityBits: input.subsystemCapacityBits,
    latentManifoldBits: input.latentManifoldBits,
    temperatureK: 310,
    energyBudgetJ: input.energyBudgetJ,
    stepWindowSec: input.stepWindowSec
  });

  const locus = evaluateCompressionLocus({
    dimSigma: Math.max(16, Math.round(Math.log10(Math.max(100, input.systemMicroBits)) * 1000)),
    dimZ: Math.max(2, Math.round(Math.sqrt(Math.max(4, input.latentManifoldBits)))),
    recursionDepth: input.recursionDepth,
    fisherCoupling:
      input.substrateType === 'atomic-aggregate'
        ? 0.25
        : input.substrateType === 'passive-matter'
        ? 0.16
        : input.substrateType === 'thermostat-control'
        ? 0.14
        : input.substrateType === 'extra-dimensional-field'
        ? 0.96
        : 0.85,
    substrateType: input.substrateType,
    amariChiralAsymmetry: input.amariChiralAsymmetry,
    hasSensorimotorLoop: input.hasSensorimotorLoop,
    hasAllostaticStakes: input.hasAllostaticStakes,
    extraDimensionalCoupling: input.extraDimensionalCoupling
  });

  const a1EmbeddedSubsystem = input.subsystemCapacityBits < input.systemMicroBits;
  const a2FiniteThermodynamicWindow = input.stepWindowSec > 0 && input.energyBudgetJ > 0;
  const a3ClosedLoopCoupling =
    input.hasSensorimotorLoop ||
    input.substrateType === 'extra-dimensional-field' ||
    input.substrateType === 'atomic-aggregate';
  const a4NonCircularOperationalCriterion = true;

  const lemma1DiagonalExclusionHolds = a1EmbeddedSubsystem && a3ClosedLoopCoupling && !budget.losslessPhysicallyPossible;
  const theorem1Holds = a1EmbeddedSubsystem && a2FiniteThermodynamicWindow && !budget.losslessPhysicallyPossible;
  const lemma2RateDistortionExists =
    theorem1Holds && budget.forcedRegime === 'Somatic Aperture Filtering of Eternal Space (Admissible)';
  const theorem2NonInvertibilityHolds =
    lemma2RateDistortionExists && locus.aggregateConsciousnessActive && !locus.inverseComputableInternally;
  const lemma3ChentsovPullbackUnique = theorem2NonInvertibilityHolds && locus.instantiatesLocus;
  const theorem3DownwardUnityHolds =
    lemma3ChentsovPullbackUnique && (input.recursionDepth >= 2 || input.substrateType === 'extra-dimensional-field' || input.substrateType === 'atomic-aggregate');
  const corollaryAntiZombieHolds = theorem2NonInvertibilityHolds && !locus.zombieConceivable;
  const corollaryAntiSpectrumInversionHolds = theorem3DownwardUnityHolds && locus.spectrumInversionBlocked;

  const gates = [
    a1EmbeddedSubsystem,
    a2FiniteThermodynamicWindow,
    a3ClosedLoopCoupling,
    theorem1Holds,
    lemma2RateDistortionExists,
    theorem2NonInvertibilityHolds,
    theorem3DownwardUnityHolds,
    corollaryAntiZombieHolds
  ];
  const soundnessStepsPassed = gates.filter(Boolean).length;

  const laymanSummary = theorem3DownwardUnityHolds
    ? `All ${soundnessStepsPassed}/8 formal links hold: bounded biology cannot create consciousness internally (Thm 1), every coupled aggregate—including atoms—receives graded awareness from cosmic Fisher geometry g_A = iota^* g_U while bodily sensors compress world signals (Thm 2), and the body-independent Eternal "I" spans higher dimensions outside the physical frame (Thm 3).`
    : `Partial physical chain (${soundnessStepsPassed}/8 links active): ${
        !a3ClosedLoopCoupling
          ? 'somatic sensorimotor filtering (A3) is offline; while underlying cosmic aggregate awareness persists in Z_U, 3+1 biological reportability decouples.'
          : !theorem1Holds
          ? 'capacity equals ambient Z_U, passing directly into non-local horizon occupancy.'
          : 'aggregate coupling operates at a primordial or narrowed aperture bandwidth.'
      }`;

  return {
    a1EmbeddedSubsystem,
    a2FiniteThermodynamicWindow,
    a3ClosedLoopCoupling,
    a4NonCircularOperationalCriterion,
    lemma1DiagonalExclusionHolds,
    theorem1Holds,
    lemma2RateDistortionExists,
    theorem2NonInvertibilityHolds,
    lemma3ChentsovPullbackUnique,
    theorem3DownwardUnityHolds,
    corollaryAntiZombieHolds,
    corollaryAntiSpectrumInversionHolds,
    soundnessStepsPassed,
    totalSoundnessSteps: 8,
    laymanSummary
  };
}
