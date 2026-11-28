/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Full-Page A4 Scientific & Philosophical Illustration Registry for Paper 17:
 * "The Eternal Conscious Space: An Information-Geometric Theory of Body-Independent
 *  Awareness, Aggregate Sets, and Trans-Dimensional Experience"
 *
 * 12 full-page unified plates (Plates I-XII across Series A-D, covering Chapters 1-8)
 * preserving the 7 curated monograph grounds (#3D0720, #40353C, #1E1F36, #01010F,
 * #4C1E06, #1B2118, #212629) paired with 12 distinct dark muted pigment shades,
 * combining 6 generated plates (Plates I-VI) and 6 custom vector plates (Plates VII-XII).
 */

import { MIND_34_SHADES, type MindShadeToken, type MindShadeGroup } from '../physics/mindCompressionPaper';
import { buildMindPlateSvg } from './mindCompressionSvgEngine';

export type MindSeriesKey =
  | 'Series A · Somatic Aperture & Aggregate Pullback (Theorems 1 & 2)'
  | 'Series B · The Eternal "I" & Trans-Dimensional Space (Theorem 3)'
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
  imageFile?: string | null;
  caption: string;
}

const RAW_MIND_PLATE_SEEDS: RawMindPlateSeed[] = [
  {
    id: 'mind-plate-01',
    plateNumber: 'Plate I',
    anchorChapter: 1,
    anchorSection: '§1.2',
    series: 'Series A · Somatic Aperture & Aggregate Pullback (Theorems 1 & 2)',
    title: 'Eternal Conscious Space vs. the Somatic Aperture',
    plateBgHex: '#01010F',
    bgShadeName: 'Abyss',
    accentShadeName: 'Midnight indigo',
    layeredShades: ['Abyss', 'Midnight indigo', 'Dark Muted Blue', 'Umber'],
    imageFile: 'mind_p01_eternal_space_1795896233410.jpg',
    caption:
      'Contrasts the global information-geometric manifold $(Z_U, g_U)$ anchored by the body-independent Eternal "I" ($\\mathcal{I}_\\infty$) against a finite-energy biological organ constrained by storage capacity $C(M_S) < \\log_2|\\Sigma_U|$ and Landauer–Seifert erasure costs. Rather than generating conscious space inside cranial tissue, the living brain narrows ambient awareness into an action-tractable $3+1$ window via somatic aperture $\\rho_S$.'
  },
  {
    id: 'mind-plate-02',
    plateNumber: 'Plate II',
    anchorChapter: 2,
    anchorSection: '§2.3',
    series: 'Series A · Somatic Aperture & Aggregate Pullback (Theorems 1 & 2)',
    title: 'Cosmic Fisher–Rao Manifold (D = 3 + 1 + k)',
    plateBgHex: '#1E1F36',
    bgShadeName: 'Midnight indigo',
    accentShadeName: 'Prussian',
    layeredShades: ['Midnight indigo', 'Prussian', 'Dark Muted Blue', 'Ink blue'],
    imageFile: 'mind_p02_fisher_manifold_1795896235291.jpg',
    caption:
      'Formulates cosmic quality geometry (§2.3) as a Chentsov-unique Riemannian statistical manifold equipped with Fisher–Rao metric $g_{\\mu\\nu}(\\theta) = E[(\\partial_\\mu \\ln p)(\\partial_\\nu \\ln p)]$ spanning $3+1$ spacetime coordinates alongside $k$ extra-dimensional resonant fibers $Z_{\\text{extra}}$, governing experiential contrast across atoms, bodies, and non-local states.'
  },
  {
    id: 'mind-plate-03',
    plateNumber: 'Plate III',
    anchorChapter: 3,
    anchorSection: '§3.3',
    series: 'Series A · Somatic Aperture & Aggregate Pullback (Theorems 1 & 2)',
    title: 'Somatic Aperture Bandwidth Gap (Theorem 1)',
    plateBgHex: '#3D0720',
    bgShadeName: 'Wine',
    accentShadeName: 'Mulberry',
    layeredShades: ['Wine', 'Mulberry', 'Dark Muted Magenta', 'Burgundy'],
    imageFile: 'mind_p03_somatic_aperture_1795896235442.jpg',
    caption:
      'Synthesizes Theorem 1 (§3.2–§3.3): finite-horizon Lawvere–Tarski diagonalization ($\\sigma^* \\neq \\mathrm{Dec}(\\mathrm{state}(M_S, t))$) and Crooks–Seifert–$\\eta_{\\text{bio}}$ dissipation at $T = 310\\text{ K}$ expose a $> 10^{16}\\times$ bioenergetic deficit ($R_{\\text{aperture}} / H_{\\text{micro}}(\\Sigma_S) \\le 10^{-16}$), proving twenty watts of nervous tissue filters Eternal Conscious Space rather than fabricating it.'
  },
  {
    id: 'mind-plate-04',
    plateNumber: 'Plate IV',
    anchorChapter: 4,
    anchorSection: '§4.1',
    series: 'Series A · Somatic Aperture & Aggregate Pullback (Theorems 1 & 2)',
    title: 'Aggregate-Set Pullback Consciousness (Theorem 2)',
    plateBgHex: '#4C1E06',
    bgShadeName: 'Ember',
    accentShadeName: 'Auburn',
    layeredShades: ['Ember', 'Auburn', 'Dark Muted Tan', 'Sepia'],
    imageFile: 'mind_p04_atomic_aggregate_1795896236316.jpg',
    caption:
      'Illustrates Theorem 2 (§4.1): every coupled physical aggregate set $A \\subset \\Sigma_{U,\\text{patch}}$ with mutual coupling $I_{\\text{agg}}(A) > 0$—down to a single bound atom—inherits a positive Chentsov–Fisher pullback metric $g_A = \\iota_A^* g_U > 0$ and strictly positive graded awareness volume $\\Phi_{\\text{IG}}(A) = \\int_{Z_A} \\sqrt{\\det g_A}\\, d\\theta > 0$.'
  },
  {
    id: 'mind-plate-05',
    plateNumber: 'Plate V',
    anchorChapter: 5,
    anchorSection: '§5.3',
    series: 'Series B · The Eternal "I" & Trans-Dimensional Space (Theorem 3)',
    title: 'Eternal "I" Invariance and Trans-Dimensional Access (Theorem 3)',
    plateBgHex: '#1B2118',
    bgShadeName: 'Pine',
    accentShadeName: 'Forest',
    layeredShades: ['Pine', 'Forest', 'Dark Muted Teal', 'Moss'],
    imageFile: 'mind_p05_eternal_witness_1795896238169.jpg',
    caption:
      'Establishes Theorem 3 (§5.3–§5.4): unity descends downward from the body-independent Eternal "I" ($\\mathcal{I}_\\infty \\perp \\partial_t(\\text{metabolism}_S)$) via Chentsov embeddings $\\iota_A: Z_A \\hookrightarrow Z_U$, dissolving bottom-up combination paradoxes while allowing conscious trajectories to occupy $D = 3+1+k$ dimensions ($Z_{\\text{extra}}$) whenever somatic clamping $\\rho_S$ relaxes.'
  },
  {
    id: 'mind-plate-06',
    plateNumber: 'Plate VI',
    anchorChapter: 4,
    anchorSection: '§4.3',
    series: 'Series A · Somatic Aperture & Aggregate Pullback (Theorems 1 & 2)',
    title: 'Chiral Geodesics, Non-Injectivity & DPI Overflow',
    plateBgHex: '#40353C',
    bgShadeName: 'Dusk',
    accentShadeName: 'Mauve',
    layeredShades: ['Dusk', 'Mauve', 'Dark Muted Magenta', 'Slate'],
    imageFile: 'mind_p06_chiral_synthesis_1795896238728.jpg',
    caption:
      'Unifies somatic equivalence fibers $\\Phi_S^{-1}(z)$, Weber–Fechner discriminability geodesics $\\Delta S_{\\text{JND}} \\propto g_{\\theta\\theta}^{-1/2}$, Amari’s chiral asymmetry $D_{\\text{KL}}(p \\parallel q) \\neq D_{\\text{KL}}(q \\parallel p)$ (precluding undetectable spectrum inversions), and the Data Processing cascade $I(\\Sigma; Z_{\\text{access}}) \\le I(\\Sigma; Z_{\\text{phenom}}) \\le I(\\Sigma; Z_U)$.'
  },
  {
    id: 'mind-plate-07',
    plateNumber: 'Plate VII',
    anchorChapter: 3,
    anchorSection: '§3.1',
    series: 'Series A · Somatic Aperture & Aggregate Pullback (Theorems 1 & 2)',
    title: 'Closed-Loop Somatic Transceiver & Finite Diagonalization',
    plateBgHex: '#212629',
    bgShadeName: 'Basalt',
    accentShadeName: 'Storm',
    layeredShades: ['Basalt', 'Storm', 'Dark Muted Teal', 'Charcoal'],
    imageFile: null,
    caption:
      'Formalizes Lemma 1 (§3.1–§3.2): because closed-loop motor commands $u_t$ steer future bodily stimuli, any hypothetical brain-only lossless generator inside $M_S$ must mirror itself within ecological deadline $\\Delta t$, collapsing into finite-circuit Lawvere–Tarski contradiction $\\sigma^* \\notin \\mathrm{Dec}(\\mathrm{state}(M_S, t))$.'
  },
  {
    id: 'mind-plate-08',
    plateNumber: 'Plate VIII',
    anchorChapter: 5,
    anchorSection: '§5.2',
    series: 'Series B · The Eternal "I" & Trans-Dimensional Space (Theorem 3)',
    title: 'Somatic Clamping & Extra-Dimensional Fiber Release',
    plateBgHex: '#01010F',
    bgShadeName: 'Eclipse',
    accentShadeName: 'Ink blue',
    layeredShades: ['Eclipse', 'Ink blue', 'Abyss', 'Dark Muted Blue'],
    imageFile: null,
    caption:
      'Models the local decomposition $Z_U \\cong Z_{3+1} \\times Z_{\\text{extra}}$ (§5.2): during active survival steering, precision weight $\\beta d_{\\text{task}}$ pins somatic filter $\\rho_S$ onto $3+1$ survival corridors, whereas lowering $\\beta d_{\\text{task}} \\to 0$ ($\\rho_S \\to \\text{open}$) releases continuous geodesic trajectories into higher dimensions beyond bodily boundaries.'
  },
  {
    id: 'mind-plate-09',
    plateNumber: 'Plate IX',
    anchorChapter: 6,
    anchorSection: '§6.2',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'Chentsov Refutation of Zombies & Substrate Gradedness',
    plateBgHex: '#3D0720',
    bgShadeName: 'Burgundy',
    accentShadeName: 'Oxblood',
    layeredShades: ['Burgundy', 'Oxblood', 'Dark Muted Magenta', 'Plum'],
    imageFile: null,
    caption:
      'Demonstrates the geometric dissolution of classical puzzles (§6.1–§6.3): any physical aggregate matching statistical curvature $g_A = \\iota_A^* g_U$ already participates in Eternal Conscious Space (making unconscious duplicates incoherent), while $d \\ge 2$ biological receivers (cortex, avian pallium) separate cleanly from $d=1$ stateless circuits and Tier 1 atomic aggregates.'
  },
  {
    id: 'mind-plate-10',
    plateNumber: 'Plate X',
    anchorChapter: 7,
    anchorSection: '§7.3',
    series: 'Series C · Dissolution of Classical Puzzles',
    title: 'Contemplative Minimal Phenomenal Space vs. Somatic Valve Closure',
    plateBgHex: '#1E1F36',
    bgShadeName: 'Prussian',
    accentShadeName: 'Slate',
    layeredShades: ['Prussian', 'Slate', 'Midnight indigo', 'Dark Muted Blue'],
    imageFile: null,
    caption:
      'Reconciles anesthesia, minimal phenomenal experience ($Z_0$), and Warm Cortical Decoherence (§7.2–§7.3): Tegmark’s femtosecond ion noise limits the local biological receiver rather than cosmic geometry $(Z_U, g_U)$, explaining why propofol suppresses $3+1$ verbal access ($\\text{PCI}$ collapse) while relaxing somatic noise uncovers open witness continuity.'
  },
  {
    id: 'mind-plate-11',
    plateNumber: 'Plate XI',
    anchorChapter: 8,
    anchorSection: '§8.1',
    series: 'Series D · Falsifiability and Empirical Prediction',
    title: 'Popperian Severe-Testing Gates (FC1–FC4)',
    plateBgHex: '#212629',
    bgShadeName: 'Charcoal',
    accentShadeName: 'Teal-grey',
    layeredShades: ['Charcoal', 'Teal-grey', 'Basalt', 'Dark Muted Teal'],
    imageFile: null,
    caption:
      'Specifies the four pre-registered empirical gates FC1–FC4 calibrated at $\\text{BF}_{01} \\ge 10$ (§8.1–§8.2): testing sixteen-order cortical power ceilings, propofol/REM aperture bandwidth curves, atomic-to-metamer Fisher metrology, and out-of-sample permutation superiority of curved geodesics $ds_F$ over flat Euclidean baselines $ds_E$.'
  },
  {
    id: 'mind-plate-12',
    plateNumber: 'Plate XII',
    anchorChapter: 8,
    anchorSection: '§8.3',
    series: 'Series D · Falsifiability and Empirical Prediction',
    title: 'Unified Provenance Synthesis of Eternal Conscious Space',
    plateBgHex: '#4C1E06',
    bgShadeName: 'Sepia',
    accentShadeName: 'Russet',
    layeredShades: ['Sepia', 'Russet', 'Chestnut', 'Umber'],
    imageFile: null,
    caption:
      'Concludes the unified synthesis (§8.3), binding somatic aperture bounds (Theorem 1), universal atomic-to-organismal aggregate pullbacks (Theorem 2), and the body-independent Eternal "I" across $D = 3+1+k$ dimensions (Theorem 3) to twenty independent logical, philosophical, mathematical, and empirical provenance checks.'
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
    imageFile: seed.imageFile ?? null,
    svgMarkup: buildMindPlateSvg(seed.id, seed.plateNumber, ground.hex, acc.hex, bg.hex),
    caption: seed.caption
  };
});
