/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Full-Page A4 Scientific & Philosophical Illustration Registry for Paper 17:
 * "Consciousness as a Thermodynamic Compression Artifact"
 *
 * 30 full-page unified plates (Plates I-XXX across Series A-D) preserving the
 * 7 monograph grounds (#3D0720, #40353C, #1E1F36, #01010F, #4C1E06, #1B2118,
 * #212629) fused 1-to-1 with all 30 dark muted pigment shades rendered in crisp
 * white ink (#FFFFFF / #FAF8F4) with detailed anatomical faces, contour-hugging
 * lettering, intaglio cross-hatching, graduated dials, wireframe manifolds,
 * focal flare nodes, and precision callout leaders across Chapters 1-8.
 */

import { MIND_34_SHADES, type MindShadeToken, type MindShadeGroup } from '../physics/mindCompressionPaper';
import { buildMindPlateSvg } from './mindCompressionSvgEngine';

export type MindSeriesKey =
  | 'Series A · Compression Architecture (Theorems 1 & 2)'
  | 'Series B · Localized Compression Locus (Theorem 3)'
  | 'Series C · Dissolution of Classical Puzzles'
  | 'Series D · Falsifiability and Empirical Prediction';

export const MIND_7_PLATE_GROUNDS = {
  '#3D0720': { hex: '#3D0720', rgb: [61, 7, 32] as [number, number, number], label: 'Deep Wine Burgundy' },
  '#40353C': { hex: '#40353C', rgb: [64, 53, 60] as [number, number, number], label: 'Muted Slate Plum' },
  '#1E1F36': { hex: '#1E1F36', rgb: [30, 31, 54] as [number, number, number], label: 'Deep Midnight Indigo' },
  '#01010F': { hex: '#01010F', rgb: [1, 1, 15] as [number, number, number], label: 'Abyssal Night' },
  '#4C1E06': { hex: '#4C1E06', rgb: [76, 30, 6] as [number, number, number], label: 'Deep Burnt Umber' },
  '#1B2118': { hex: '#1B2118', rgb: [27, 33, 24] as [number, number, number], label: 'Dark Forest Pine' },
  '#212629': { hex: '#212629', rgb: [33, 38, 41] as [number, number, number], label: 'Basalt Charcoal' }
} as const;

export type MindPlateGroundHex = keyof typeof MIND_7_PLATE_GROUNDS;

export const MIND_7_PLATE_GROUND_HEXES: MindPlateGroundHex[] = [
  '#3D0720',
  '#40353C',
  '#1E1F36',
  '#01010F',
  '#4C1E06',
  '#1B2118',
  '#212629'
];

export interface MindPlateMetaSpec {
  id: string;
  plateNumber: string;
  anchorChapter: number;
  anchorSection: string;
  series: MindSeriesKey;
  title: string;
  groundName: string;
  hueGroup: MindShadeGroup;
  shadeName: string;
  shadeHex: string;
  bgHex: string;
  bgRgb: [number, number, number];
  accentShadeName: string;
  accentHex: string;
  accentRgb: [number, number, number];
  layeredShades: string[];
  imageFile: string | null;
  svgMarkup?: string;
  caption: string;
}

const SHADE_MAP = new Map(MIND_34_SHADES.map((s) => [s.name.toLowerCase(), s]));

function findShade(name: string): MindShadeToken {
  const tok = SHADE_MAP.get(name.toLowerCase());
  if (!tok) throw new Error(`Unknown Paper 17 palette shade: ${name}`);
  return tok;
}

interface RawMindPlateSeed {
  id: string;
  plateNumber: string;
  anchorChapter: number;
  anchorSection: string;
  series: MindSeriesKey;
  title: string;
  plateBgHex: MindPlateGroundHex;
  bgShadeName: string;
  accentShadeName: string;
  layeredShades: string[];
  caption: string;
}

const RAW_MIND_PLATE_SEEDS: RawMindPlateSeed[] = [
  // Series A — The Compression Architecture (Theorems 1 & 2)
  {
    id: 'mind-plate-01',
    plateNumber: 'Plate I',
    anchorChapter: 1,
    anchorSection: '§1.2',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'The Laplacean Observer vs. the Bounded Agent',
    plateBgHex: '#01010F',
    bgShadeName: 'Abyss',
    accentShadeName: 'Midnight indigo',
    layeredShades: ['Abyss', 'Midnight indigo', 'Dark Muted Blue', 'Dark Muted Tan', 'Umber'],
    caption:
      'Detailed white ink portrait plate on Abyssal Night (#01010F) infused with Abyss (#070E1C), contrasting two anatomically sculpted three-quarter faces woven with curved contour lettering, expressive eyes with specular catchlights, nasal micro-hatching, and callout leaders: the unphysical Laplacean spectator cradling a meridian cosmos sphere inscribed with ΔE = 0 versus the bounded physical agent cradling a thermal lantern marked ΔQ ≥ k_B T ln 2 and K_{t,s}(state(S)) > C(M_S). Explains §1.2’s diagnosis that treating an embedded subsystem M_S ⊂ S as a cost-free external observer drives dualism.'
  },
  {
    id: 'mind-plate-02',
    plateNumber: 'Plate II',
    anchorChapter: 3,
    anchorSection: '§3.1',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'The Self-Modeling Loop (Theorem 1)',
    plateBgHex: '#3D0720',
    bgShadeName: 'Wine',
    accentShadeName: 'Mulberry',
    layeredShades: ['Wine', 'Mulberry', 'Dark Muted Magenta', 'Dark Muted Teal'],
    caption:
      'Detailed three-quarter white ink portrait on Deep Wine Burgundy (#3D0720) fused with Wine (#38121E), featuring sculpted brow, iris, ear, and cheek micro-hatching gazing into an inward-spiraling hand mirror framed by graduated dial ticks, focal flare nodes, and curved contour inscriptions (M_S ⊂ S, simultaneous transition T(Σ), finite resolution bound, recursion depth d ≥ 2). Grounded in Theorem 1 (§3.1–§3.2): lossless self-inclusion triggers an impossible regress forcing lossy compression.'
  },
  {
    id: 'mind-plate-03',
    plateNumber: 'Plate III',
    anchorChapter: 3,
    anchorSection: '§3.2',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'The Diagonalization State',
    plateBgHex: '#1E1F36',
    bgShadeName: 'Midnight indigo',
    accentShadeName: 'Prussian',
    layeredShades: ['Midnight indigo', 'Prussian', 'Dark Muted Blue', 'Ink blue', 'Sepia'],
    caption:
      'Detailed white ink standing portrait on Deep Midnight Indigo (#1E1F36) tinted with Midnight indigo (#0E122B), uniting crisp facial anatomy and hair-lock contour lettering with concentric state-space dial rings tracing Theorem 1’s Tarski–Gödel diagonalization proof: ∀ M_S ⊂ S, ∃ σ* ∈ Σ such that σ* ≠ Dec(state(M_S, t)), beside a cross-hatched diagonal parity square and flare node.'
  },
  {
    id: 'mind-plate-04',
    plateNumber: 'Plate IV',
    anchorChapter: 2,
    anchorSection: '§2.2',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'Thermodynamic Erasure (Landauer Bound)',
    plateBgHex: '#4C1E06',
    bgShadeName: 'Ember',
    accentShadeName: 'Auburn',
    layeredShades: ['Ember', 'Auburn', 'Dark Muted Teal', 'Petrol', 'Charcoal'],
    caption:
      'White ink anatomical study on Deep Burnt Umber (#4C1E06) infused with Ember (#472115), pairing a contour-lettered observer profile and cupped hands releasing quantized bit droplets upward beside a cross-hatched Kelvin dissipation vessel and scale ticks inscribed with ΔQ_min = k_B T ln 2 (≈ 2.97 × 10^-21 J/bit at 310 K) and Bremermann’s quantum clock limit 2E / πℏ.'
  },
  {
    id: 'mind-plate-05',
    plateNumber: 'Plate V',
    anchorChapter: 3,
    anchorSection: '§3.3',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'The Real-Time Constraint',
    plateBgHex: '#40353C',
    bgShadeName: 'Dusk',
    accentShadeName: 'Mauve',
    layeredShades: ['Dusk', 'Mauve', 'Burgundy', 'Sepia', 'Dark Muted Tan'],
    caption:
      'Stepped white ink running portrait and silhouette echoes on Muted Slate Plum (#40353C) fused with Dusk (#2C2636), framed by finely engraved chronometric dial arcs and speed-lines racing ahead of latency wave ribbons inscribed with τ_upd ≥ Δt_react, Bremermann–Bekenstein bounds, and survival deadline pressure forcing rapid coarse-graining Φ: Σ → Z.'
  },
  {
    id: 'mind-plate-06',
    plateNumber: 'Plate VI',
    anchorChapter: 4,
    anchorSection: '§4.1',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'The Lossy Compression Manifold (Theorem 2)',
    plateBgHex: '#212629',
    bgShadeName: 'Basalt',
    accentShadeName: 'Storm',
    layeredShades: ['Basalt', 'Storm', 'Dark Muted Teal', 'Teal-grey', 'Dark Muted Blue'],
    caption:
      'White ink hyperbolic micro-state cone Σ on Basalt Charcoal (#212629) tinted with Basalt (#1F2924), narrowing through a bottleneck flare node Φ: Σ → Z onto a compact projection screen containing a detailed contour-lettered portrait with dim(Z) ≪ dim(Σ), framed by curved rate-distortion equations R(D) = ½ log₂(σ² / D) illustrating Theorem 2 (§4.1).'
  },
  {
    id: 'mind-plate-07',
    plateNumber: 'Plate VII',
    anchorChapter: 4,
    anchorSection: '§4.2',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'The Non-Injective Map',
    plateBgHex: '#4C1E06',
    bgShadeName: 'Umber',
    accentShadeName: 'Sepia',
    layeredShades: ['Umber', 'Sepia', 'Dark Muted Tan', 'Slate', 'Charcoal'],
    caption:
      'Detailed three-quarter white ink portrait on Deep Burnt Umber (#4C1E06) anchored in Umber (#332216), facing an engraved optical prism whose diamond-hatched facets and focal ray vectors funnel three distinct micro-states σ₁, σ₂, σ₃ onto identical coarse equivalence screens z = Φ(σ_k), grounding §4.2’s many-to-one equivalence fiber Φ⁻¹(z).'
  },
  {
    id: 'mind-plate-08',
    plateNumber: 'Plate VIII',
    anchorChapter: 4,
    anchorSection: '§4.2',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'Endogenous Opacity',
    plateBgHex: '#3D0720',
    bgShadeName: 'Plum',
    accentShadeName: 'Burgundy',
    layeredShades: ['Plum', 'Burgundy', 'Dark Muted Magenta', 'Mauve', 'Rosewood'],
    caption:
      'Detailed white ink seated anatomical figure on Deep Wine Burgundy (#3D0720) tinted with Plum (#36142A), pressing against an etched boundary plane contrasting crisp inward facial contours inscribed "ATOMIC FROM WITHIN" against dense exterior cross-hatching of erased micro-coordinates, explaining §4.2’s endogenous opacity theorem.'
  },
  {
    id: 'mind-plate-09',
    plateNumber: 'Plate IX',
    anchorChapter: 2,
    anchorSection: '§2.3',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'The Quality Space (Fisher Metric)',
    plateBgHex: '#1E1F36',
    bgShadeName: 'Ink blue',
    accentShadeName: 'Prussian',
    layeredShades: ['Ink blue', 'Prussian', 'Dark Muted Blue', 'Eclipse'],
    caption:
      'Sculptural white ink figure with detailed anatomical face on Deep Midnight Indigo (#1E1F36) deepened by Ink blue (#09182E), enclosed inside an adaptive Riemannian dome and graduated coordinate lattice inscribed with g_ij(θ) = E[∂_i ln p · ∂_j ln p] and ds² = g_ij dθ^i dθ^j, grounding §2.3’s statistical manifold of subjective discriminability.'
  },
  {
    id: 'mind-plate-10',
    plateNumber: 'Plate X',
    anchorChapter: 4,
    anchorSection: '§4.3',
    series: 'Series A · Compression Architecture (Theorems 1 & 2)',
    title: 'Relational Qualia',
    plateBgHex: '#1B2118',
    bgShadeName: 'Pine',
    accentShadeName: 'Forest',
    layeredShades: ['Pine', 'Forest', 'Dark Muted Teal', 'Teal-grey'],
    caption:
      'White ink standing figure with detailed portrait face and contour lettering on Dark Forest Pine (#1B2118) shaded with Pine (#0E2E26), centered inside a hexagonal geodesic web and conic wireframe lattice whose pairwise chords obey d_g(z_a, z_b), illustrating §4.3’s structuralist account of relational qualia.'
  },

  // Series B — The Localized Compression Locus (Theorem 3)
  {
    id: 'mind-plate-11',
    plateNumber: 'Plate XI',
    anchorChapter: 5,
    anchorSection: '§5.3',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'The Microcosm Theorem',
    plateBgHex: '#01010F',
    bgShadeName: 'Eclipse',
    accentShadeName: 'Ink blue',
    layeredShades: ['Eclipse', 'Ink blue', 'Abyss', 'Dark Muted Blue', 'Sepia'],
    caption:
      'White ink kneeling observer with sculpted face and hair-lock lettering on Abyssal Night (#01010F) infused with Eclipse (#111524), cradling a cross-hatched microcosm globe scored with meridians and five concentric horizons inscribed Φ_S ∘ ρ_S = π_S ∘ Φ_U, depicting §5.3’s Theorem 3 metric embedding.'
  },
  {
    id: 'mind-plate-12',
    plateNumber: 'Plate XII',
    anchorChapter: 5,
    anchorSection: '§5.3',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'Metric Inheritance',
    plateBgHex: '#3D0720',
    bgShadeName: 'Burgundy',
    accentShadeName: 'Oxblood',
    layeredShades: ['Burgundy', 'Oxblood', 'Dark Muted Magenta', 'Dark Muted Blue', 'Prussian'],
    caption:
      'Coordinate-woven white ink portrait figure on Deep Wine Burgundy (#3D0720) paired with Burgundy (#401122), whose dense lower-flank somatic hatching ascends along vertical pullback rays into a Riemannian dome and ambient Z_U lattice inscribed g_S = ι^* g_U and ι: Z_S ↪ Z_U.'
  },
  {
    id: 'mind-plate-13',
    plateNumber: 'Plate XIII',
    anchorChapter: 5,
    anchorSection: '§5.2',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'The Restriction Map',
    plateBgHex: '#212629',
    bgShadeName: 'Storm',
    accentShadeName: 'Teal-grey',
    layeredShades: ['Storm', 'Teal-grey', 'Dark Muted Teal', 'Dark Muted Blue', 'Ink blue'],
    caption:
      'Detailed white ink profile portrait on Basalt Charcoal (#212629) tinted with Storm (#1C2D33), pressed along a vertical etched Markov boundary with callout leaders separating turbulent external cross-hatching Σ_U from finely filtered local sensory registers Σ_S via ρ_S: Σ_U → Σ_S (§5.2).'
  },
  {
    id: 'mind-plate-14',
    plateNumber: 'Plate XIV',
    anchorChapter: 5,
    anchorSection: '§5.3',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'The Submanifold',
    plateBgHex: '#1E1F36',
    bgShadeName: 'Prussian',
    accentShadeName: 'Slate',
    layeredShades: ['Prussian', 'Slate', 'Midnight indigo', 'Dark Muted Blue', 'Auburn'],
    caption:
      'Floating white ink figure with detailed facial contours on Deep Midnight Indigo (#1E1F36) shaded with Prussian (#0C283B), enclosed inside the spherical graduated submanifold ring Z_S suspended within vast hyperbolic hatching of ambient Z_U, inscribed ι(Z_S) ⊊ Z_U (§5.3).'
  },
  {
    id: 'mind-plate-15',
    plateNumber: 'Plate XV',
    anchorChapter: 5,
    anchorSection: '§5.1',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'The Cosmic Operating Geometry',
    plateBgHex: '#01010F',
    bgShadeName: 'Petrol',
    accentShadeName: 'Abyss',
    layeredShades: ['Petrol', 'Abyss', 'Dark Muted Blue', 'Dark Muted Teal', 'Prussian'],
    caption:
      'Detailed white ink observer atop an engraved stepped rock cliff on Abyssal Night (#01010F) infused with Petrol (#0B2428), overlooking an undulating Fisher-metric sea Z_U carved in conic wireframe meshes and burin strokes, anchoring §5.1’s non-panpsychist information geometry.'
  },
  {
    id: 'mind-plate-16',
    plateNumber: 'Plate XVI',
    anchorChapter: 5,
    anchorSection: '§5.4',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'The Localized Compression Locus',
    plateBgHex: '#40353C',
    bgShadeName: 'Slate',
    accentShadeName: 'Dusk',
    layeredShades: ['Slate', 'Dusk', 'Dark Muted Blue', 'Dark Muted Tan', 'Umber'],
    caption:
      'White ink seated figure with sculpted facial anatomy on Muted Slate Plum (#40353C) fused with Slate (#232F3B), ringed by nested toroidal cross-hatched shells and graduated loop ticks around the cortex inscribed "NON-SUBSTANTIAL DISSIPATIVE LOCUS · d ≥ 2 · g_S = ι^* g_U" (§5.4).'
  },
  {
    id: 'mind-plate-17',
    plateNumber: 'Plate XVII',
    anchorChapter: 5,
    anchorSection: '§5.4',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'Dissipation of the Locus',
    plateBgHex: '#1B2118',
    bgShadeName: 'Forest',
    accentShadeName: 'Moss',
    layeredShades: ['Forest', 'Moss', 'Dark Muted Teal', 'Dark Muted Magenta', 'Wine'],
    caption:
      'White ink standing portrait contour on Dark Forest Pine (#1B2118) deepened by Forest (#142E21), transitioning upward into stippled dissipation bands as a tethered metabolic supply cord weakens, inscribed ΔE → 0 ⇒ Z_S DISSOLVES (§5.4).'
  },
  {
    id: 'mind-plate-18',
    plateNumber: 'Plate XVIII',
    anchorChapter: 5,
    anchorSection: '§5.4',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'Perspectival Ownership',
    plateBgHex: '#4C1E06',
    bgShadeName: 'Chestnut',
    accentShadeName: 'Russet',
    layeredShades: ['Chestnut', 'Russet', 'Dark Muted Tan', 'Sepia'],
    caption:
      'Detailed three-quarter white ink portrait on Deep Burnt Umber (#4C1E06) infused with Chestnut (#3E2018), curving a hatched optical feedback conduit inward toward its own cross-hatched thorax projection Z_S illuminated by a focal flare node while selecting actions outward (§5.4).'
  },
  {
    id: 'mind-plate-19',
    plateNumber: 'Plate XIX',
    anchorChapter: 5,
    anchorSection: '§5.1',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'The Fractal Recapitulation',
    plateBgHex: '#1B2118',
    bgShadeName: 'Olive',
    accentShadeName: 'Pine',
    layeredShades: ['Olive', 'Pine', 'Dark Muted Blue', 'Ink blue', 'Mulberry'],
    caption:
      'Arborescent white ink figure with detailed face on Dark Forest Pine (#1B2118) tinted with Olive (#2A3016), flanked by shaded canopy arcs radiating hierarchical compression branches ending in smaller self-similar profiles inscribed Z_{S_k} ↪ Z_U across §5.1’s multi-scale architecture.'
  },
  {
    id: 'mind-plate-20',
    plateNumber: 'Plate XX',
    anchorChapter: 1,
    anchorSection: '§1.4',
    series: 'Series B · Localized Compression Locus (Theorem 3)',
    title: 'The Endogenous Perspectival Manifold',
    plateBgHex: '#3D0720',
    bgShadeName: 'Rosewood',
    accentShadeName: 'Wine',
    layeredShades: ['Rosewood', 'Wine', 'Dark Muted Magenta', 'Ember', 'Abyss'],
    caption:
      'Detailed white ink curled portrait figure on Deep Wine Burgundy (#3D0720) shaded with Rosewood (#3B1E26), sheltered within concentric Markov boundary dial rings cradling an inner thermodynamic flame while external turbulence cross-hatching breaks cleanly outside the perimeter (§1.4).'
  },

  // Series C — Dissolution of Classical Puzzles
  {
    id: 'mind-plate-21',
    plateNumber: 'Plate XXI',
    anchorChapter: 6,
    anchorSection: '§6.1',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'The Explanatory Gap as Non-Invertibility',
    plateBgHex: '#212629',
    bgShadeName: 'Teal-grey',
    accentShadeName: 'Charcoal',
    layeredShades: ['Teal-grey', 'Charcoal', 'Dark Muted Teal', 'Plum', 'Slate'],
    caption:
      'Detailed white ink portrait observer on Basalt Charcoal (#212629) tinted with Teal-grey (#1E3336), testing an incompatible dashed key Φ⁻¹ against a deeply cross-hatched ocular portal arch with callout leaders inscribed "NON-INVERTIBLE Φ: Σ → Z" and "NO INVERSE DECODER WITHIN M_S" (§6.1).'
  },
  {
    id: 'mind-plate-22',
    plateNumber: 'Plate XXII',
    anchorChapter: 6,
    anchorSection: '§6.2',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'The Zombie Argument Dissolved',
    plateBgHex: '#40353C',
    bgShadeName: 'Mulberry',
    accentShadeName: 'Plum',
    layeredShades: ['Mulberry', 'Plum', 'Dusk', 'Dark Muted Magenta', 'Slate'],
    caption:
      'Twin confronting detailed white ink portraits on Muted Slate Plum (#40353C) fused with Mulberry (#3B1E30), framed across complementary vertical-fluted and diamond-hatched hemispheres divided by Φ: Σ → Z and curved lettering stating "IDENTICAL Φ AND IDENTICAL d ≥ 2 IMPLY IDENTICAL Z_S" (§6.2).'
  },
  {
    id: 'mind-plate-23',
    plateNumber: 'Plate XXIII',
    anchorChapter: 6,
    anchorSection: '§6.3',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'Substrate Independence',
    plateBgHex: '#1E1F36',
    bgShadeName: 'Auburn',
    accentShadeName: 'Teal-grey',
    layeredShades: ['Auburn', 'Teal-grey', 'Dark Muted Tan', 'Basalt', 'Midnight indigo'],
    caption:
      'Recreated centered split white ink portrait on Deep Midnight Indigo (#1E1F36) warmed by Auburn (#422014), seamlessly uniting a detailed organic biological three-quarter face on the left with a faceted circuit-hatched silicon visage on the right across shared Fisher-metric geodesics, focal flare nodes, and callout leaders inscribed "SUBSTRATE INDEPENDENCE", "ISOMORPHIC FISHER METRIC g_ij(θ)", and "RECURSION DEPTH d ≥ 2" (§6.3).'
  },
  {
    id: 'mind-plate-24',
    plateNumber: 'Plate XXIV',
    anchorChapter: 7,
    anchorSection: '§7.2',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'The Thermostat Objection',
    plateBgHex: '#1B2118',
    bgShadeName: 'Moss',
    accentShadeName: 'Olive',
    layeredShades: ['Moss', 'Olive', 'Forest', 'Dark Muted Blue', 'Eclipse'],
    caption:
      'White ink kneeling observer with sculpted portrait face on Dark Forest Pine (#1B2118) shaded with Moss (#2B2E19), examining a flatly hatched first-order bimetallic thermostat coil on the left ("d = 1 · ZERO Z_S") contrasted with nested recursive neural dial rings inside the observer’s head ("d ≥ 2 SELF-MODEL GATE") blocking panpsychism (§7.2).'
  },
  {
    id: 'mind-plate-25',
    plateNumber: 'Plate XXV',
    anchorChapter: 7,
    anchorSection: '§7.3',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'Minimal Phenomenal Experience',
    plateBgHex: '#40353C',
    bgShadeName: 'Mauve',
    accentShadeName: 'Rosewood',
    layeredShades: ['Mauve', 'Rosewood', 'Dusk', 'Eclipse', 'Abyss'],
    caption:
      'Finely sculpted white ink cross-legged figure with serene anatomical face on Muted Slate Plum (#40353C) infused with Mauve (#3D2638), centered inside a wide-spaced horizontal grid and Riemannian dome around a luminous thorax anchor inscribed "PREDICTION ERROR ε → 0 · RESTING MANIFOLD Z₀" (§7.3).'
  },
  {
    id: 'mind-plate-26',
    plateNumber: 'Plate XXVI',
    anchorChapter: 7,
    anchorSection: '§7.5',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'The Hidden Immaterial-Substance Objection',
    plateBgHex: '#3D0720',
    bgShadeName: 'Mahogany',
    accentShadeName: 'Burgundy',
    layeredShades: ['Mahogany', 'Burgundy', 'Rosewood', 'Dark Muted Magenta', 'Dark Muted Tan'],
    caption:
      'Detailed white ink standing portrait figure on Deep Wine Burgundy (#3D0720) grounded with Mahogany (#3D1914), confronting a cross-hatched mirror reflecting a blank mask labeled "MYTH OF SIMPLE SUBSTANCE" while its open thorax exposes a curved Fisher-metric lattice inscribed "COMPOSITE, FRAGILE, NON-INJECTIVE Φ⁻¹" (§7.5).'
  },
  {
    id: 'mind-plate-27',
    plateNumber: 'Plate XXVII',
    anchorChapter: 7,
    anchorSection: '§7.5',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'Perspectival Unity vs. Cartesian Substance',
    plateBgHex: '#3D0720',
    bgShadeName: 'Oxblood',
    accentShadeName: 'Mahogany',
    layeredShades: ['Oxblood', 'Mahogany', 'Dark Muted Magenta', 'Basalt', 'Dusk'],
    caption:
      'Detailed white ink seated figure on Deep Wine Burgundy (#3D0720) tinted with Oxblood (#3B1418), weighing a finely meridian-hatched buoyant sphere enclosing one focal control vertex ("PATH-CONNECTED MANIFOLD Z_S") against a heavily cross-hatched opaque cube ("INERT SUBSTANCE MYTH") (§7.5).'
  },

  // Series D — Falsifiability and Empirical Prediction
  {
    id: 'mind-plate-28',
    plateNumber: 'Plate XXVIII',
    anchorChapter: 8,
    anchorSection: '§8.1',
    series: 'Series D · Falsifiability and Empirical Prediction',
    title: 'The Falsification Condition',
    plateBgHex: '#212629',
    bgShadeName: 'Charcoal',
    accentShadeName: 'Basalt',
    layeredShades: ['Charcoal', 'Basalt', 'Storm', 'Oxblood', 'Dark Muted Blue'],
    caption:
      'Detailed white ink standing figure on Basalt Charcoal (#212629) paired with Charcoal (#1F1E1C) at an engraved horizon fork dividing fine corroboration hatching (g_ij predicts psychophysical JND) from dense refutation cross-hatching (invariance under ΔΦ perturbations) beneath Popperian gates FC1–FC4 (§8.1).'
  },
  {
    id: 'mind-plate-29',
    plateNumber: 'Plate XXIX',
    anchorChapter: 8,
    anchorSection: '§8.2',
    series: 'Series D · Falsifiability and Empirical Prediction',
    title: 'Neural Compression Bottleneck',
    plateBgHex: '#4C1E06',
    bgShadeName: 'Sepia',
    accentShadeName: 'Ember',
    layeredShades: ['Sepia', 'Ember', 'Russet', 'Dark Muted Tan'],
    caption:
      'Twin confronted detailed white ink portrait profiles on Deep Burnt Umber (#4C1E06) infused with Sepia (#3A2A1D), flanking symmetrically hatched cortical hemispheres funneling through an energetic bottleneck into a diamond manifold inscribed R(D) = ½ log₂(σ² / D) and Δθ_JND ∝ √(σ² + D) (§8.2).'
  },
  {
    id: 'mind-plate-30',
    plateNumber: 'Plate XXX',
    anchorChapter: 8,
    anchorSection: '§8.3',
    series: 'Series D · Falsifiability and Empirical Prediction',
    title: 'The Information Geometry of Experience',
    plateBgHex: '#4C1E06',
    bgShadeName: 'Russet',
    accentShadeName: 'Chestnut',
    layeredShades: ['Russet', 'Chestnut', 'Ember', 'Abyss', 'Pine'],
    caption:
      'Detailed white ink standing figure on Deep Burnt Umber (#4C1E06) warmed by Russet (#452616), suspended inside a faceted octagonal engraving constellation and graduated celestial dial whose curved inscriptions unite Theorems 1–3 and Gates FC1–FC4 (§8.3).'
  }
];

export const MIND_PLATES_META: MindPlateMetaSpec[] = RAW_MIND_PLATE_SEEDS.map((seed) => {
  const bg = findShade(seed.bgShadeName);
  const acc = findShade(seed.accentShadeName);
  const ground = MIND_7_PLATE_GROUNDS[seed.plateBgHex];
  return {
    id: seed.id,
    plateNumber: seed.plateNumber,
    anchorChapter: seed.anchorChapter,
    anchorSection: seed.anchorSection,
    series: seed.series,
    title: seed.title,
    groundName: ground.label,
    hueGroup: bg.group,
    shadeName: bg.name,
    shadeHex: bg.hex,
    bgHex: ground.hex,
    bgRgb: ground.rgb,
    accentShadeName: acc.name,
    accentHex: acc.hex,
    accentRgb: acc.rgb,
    layeredShades: seed.layeredShades,
    imageFile: null,
    svgMarkup: buildMindPlateSvg(seed.id, seed.plateNumber, ground.hex, acc.hex, bg.hex),
    caption: seed.caption
  };
});
