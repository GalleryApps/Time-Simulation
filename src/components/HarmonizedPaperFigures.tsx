/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Publication-Grade Copperplate Cross-Hatched A4 SVG Plates (Figures 1–12) for the IGRT Research Article.
 * Styled after Paper 15 (Synthese) & Paper 16 (The Universe Remembers Its Future):
 * - Distinct muted dark plate backgrounds (Dark Blue, Dark Teal, Dark Magenta, Dark Pine Green,
 *   Dark Slate Gray Blue, Dark Red, Dark Orange)
 * - Strictly white copperplate illustrations, engraved borders, analytical curves & cross-hatching
 * - Highly detailed white & muted-dark typography (zero bright accents)
 * - Engraved cross-hatched human faces (historical founders & observers) integrated into every plate
 * - Zero LaTeX markup; pure Unicode symbols; analytical curves sampled from exact equations.
 */

import React from 'react';
import { formatSvgMathMarkup } from '../utils/formatMathUnicode';
import { MathText } from './MathText';

export interface PaperFigureSpec {
  id: number;
  anchorId: string;
  chapterAnchor: string;
  afterSubsectionAnchor: string;
  title: string;
  caption: string;
  isSchematic: boolean;
  bgHex: string;
  borderHex: string;
  mutedHex: string;
  shadeLabel: string;
  svgMarkup: string;
}

interface PlateTheme {
  family: string;
  shadeName: string;
  bgCenter: string;
  bgBase: string;
  bgEdge: string;
  panelFill: string;
  panelDeep: string;
  mutedType: string;
  mutedLine: string;
}

const PLATE_THEMES: Record<number, PlateTheme> = {
  1: {
    family: 'Dark Blue',
    shadeName: 'Abyssal Midnight Blue',
    bgCenter: '#0D2852',
    bgBase: '#061530',
    bgEdge: '#030A18',
    panelFill: '#091E40',
    panelDeep: '#051126',
    mutedType: '#6281A8',
    mutedLine: '#23416B'
  },
  2: {
    family: 'Dark Teal',
    shadeName: 'Abyssal Petrol Teal',
    bgCenter: '#0E444F',
    bgBase: '#062429',
    bgEdge: '#031215',
    panelFill: '#082E36',
    panelDeep: '#041B20',
    mutedType: '#588B94',
    mutedLine: '#1D5661'
  },
  3: {
    family: 'Dark Magenta',
    shadeName: 'Deep Mulberry Magenta',
    bgCenter: '#471134',
    bgBase: '#2A081E',
    bgEdge: '#15040F',
    panelFill: '#330B25',
    panelDeep: '#1E0515',
    mutedType: '#945B7F',
    mutedLine: '#5E2248'
  },
  4: {
    family: 'Dark Pine Green',
    shadeName: 'Boreal Dark Pine Green',
    bgCenter: '#134733',
    bgBase: '#082419',
    bgEdge: '#04120C',
    panelFill: '#0C3022',
    panelDeep: '#061B12',
    mutedType: '#5B8F7A',
    mutedLine: '#215741'
  },
  5: {
    family: 'Dark Slate Gray Blue',
    shadeName: 'Storm Slate Gray Blue',
    bgCenter: '#233C53',
    bgBase: '#14222E',
    bgEdge: '#0A1118',
    panelFill: '#182938',
    panelDeep: '#0E1922',
    mutedType: '#6C879E',
    mutedLine: '#2F4A61'
  },
  6: {
    family: 'Dark Red',
    shadeName: 'Deep Crimson Dark Red',
    bgCenter: '#5C1217',
    bgBase: '#38080B',
    bgEdge: '#1C0406',
    panelFill: '#470B0F',
    panelDeep: '#280507',
    mutedType: '#9E5E63',
    mutedLine: '#682025'
  },
  7: {
    family: 'Dark Orange',
    shadeName: 'Burnt Sienna Dark Orange',
    bgCenter: '#632A0B',
    bgBase: '#3B1705',
    bgEdge: '#1D0B02',
    panelFill: '#4C2007',
    panelDeep: '#2D1103',
    mutedType: '#A16D4E',
    mutedLine: '#6B3618'
  },
  8: {
    family: 'Dark Blue',
    shadeName: 'Atlantic Blueprint Blue',
    bgCenter: '#123A75',
    bgBase: '#081B38',
    bgEdge: '#040D1C',
    panelFill: '#0A2144',
    panelDeep: '#051329',
    mutedType: '#6584AE',
    mutedLine: '#254778'
  },
  9: {
    family: 'Dark Teal',
    shadeName: 'Pelagic Marine Teal',
    bgCenter: '#145B68',
    bgBase: '#082E36',
    bgEdge: '#04171B',
    panelFill: '#0B3942',
    panelDeep: '#052026',
    mutedType: '#5E919B',
    mutedLine: '#205E6A'
  },
  10: {
    family: 'Dark Magenta',
    shadeName: 'Nocturnal Burgundy Plum',
    bgCenter: '#52143C',
    bgBase: '#330B25',
    bgEdge: '#1A0512',
    panelFill: '#3D0E2D',
    panelDeep: '#220618',
    mutedType: '#966083',
    mutedLine: '#5E2349'
  },
  11: {
    family: 'Dark Pine Green',
    shadeName: 'Sylvan Conifer Pine Green',
    bgCenter: '#1B6146',
    bgBase: '#0C3022',
    bgEdge: '#061811',
    panelFill: '#0F3D2B',
    panelDeep: '#072217',
    mutedType: '#61937E',
    mutedLine: '#266048'
  },
  12: {
    family: 'Dark Slate Gray Blue',
    shadeName: 'Nordic Steel Slate Gray Blue',
    bgCenter: '#2B4964',
    bgBase: '#182938',
    bgEdge: '#0C151D',
    panelFill: '#1F364B',
    panelDeep: '#111F2C',
    mutedType: '#718CA3',
    mutedLine: '#35536D'
  }
};

// ---------------------------------------------------------------------------
// Analytical Mathematical Curve Samplers (Exact ODE / Metric Data)
// ---------------------------------------------------------------------------

function sampleBounceSvgPaths(): {
  igrtPath: string;
  igrtAreaPath: string;
  grLeftPath: string;
  grRightPath: string;
  bounceY: number;
  uvLeftX: number;
  uvRightX: number;
} {
  // Plot box in 740x920 plate: x in [108, 672], y in [396, 650]; u = t/t_0 in [-2.3, 2.3]
  const x0 = 108;
  const w = 564;
  const yTop = 396;
  const yBot = 650;
  const uMax = 2.3;
  const aMax = Math.pow(1 + uMax * uMax, 1 / 3);
  const toX = (u: number) => x0 + ((u + uMax) / (2 * uMax)) * w;
  const toY = (a: number) => yBot - (a / aMax) * (yBot - yTop);

  const igrtPts: string[] = [];
  for (let i = 0; i <= 92; i++) {
    const u = -uMax + (2 * uMax * i) / 92;
    const a = Math.pow(1 + u * u, 1 / 3);
    igrtPts.push(`${i === 0 ? 'M' : 'L'} ${toX(u).toFixed(1)} ${toY(a).toFixed(1)}`);
  }
  const igrtPath = igrtPts.join(' ');
  const igrtAreaPath = `${igrtPath} L ${(x0 + w).toFixed(1)} ${yBot} L ${x0.toFixed(1)} ${yBot} Z`;

  const grLeftPts: string[] = [];
  const grRightPts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const uL = -uMax + (uMax * i) / 40;
    const aL = Math.pow(Math.abs(uL), 2 / 3);
    grLeftPts.push(`${i === 0 ? 'M' : 'L'} ${toX(uL).toFixed(1)} ${toY(aL).toFixed(1)}`);

    const uR = (uMax * i) / 40;
    const aR = Math.pow(Math.abs(uR), 2 / 3);
    grRightPts.push(`${i === 0 ? 'M' : 'L'} ${toX(uR).toFixed(1)} ${toY(aR).toFixed(1)}`);
  }

  return {
    igrtPath,
    igrtAreaPath,
    grLeftPath: grLeftPts.join(' '),
    grRightPath: grRightPts.join(' '),
    bounceY: Number(toY(1.0).toFixed(1)),
    uvLeftX: Number(toX(-0.55).toFixed(1)),
    uvRightX: Number(toX(0.55).toFixed(1))
  };
}

function sampleThawingWzSvgPath(): {
  curvePath: string;
  thawAreaPath: string;
  markers: Array<{ z: number; x: number; y: number; wVal: number }>;
  yAtW: (w: number) => number;
  toX: (z: number) => number;
  w0: number;
  wA: number;
} {
  const Om = 0.315;
  const Ode = 1 - Om;
  const thetaI = 1.95;
  const alphaF = 1.0;

  const integrate = (vScale: number) => {
    let N = -7.0;
    const dN = 0.001;
    let th = thetaI;
    let thp = 0;
    const samples: Array<{ z: number; a: number; w: number; OdeNow: number }> = [];
    const steps = Math.round((0 - N) / dN);
    for (let i = 0; i <= steps; i++) {
      const z = Math.exp(-N) - 1;
      const a = Math.exp(N);
      const pot = vScale * (1 - Math.cos(th));
      const h2 = (Om * Math.exp(-3 * N) + pot) / (1 - (alphaF * alphaF * thp * thp) / 6);
      const kin = (alphaF * alphaF * h2 * thp * thp) / 6;
      const wVal = (kin - pot) / (kin + pot);
      if (z <= 3.05 || i === steps) {
        samples.push({ z, a, w: wVal, OdeNow: (kin + pot) / h2 });
      }
      if (i === steps) break;
      const deriv = (nv: number, t: number, tp: number): [number, number] => {
        const pt = vScale * (1 - Math.cos(t));
        const hh = (Om * Math.exp(-3 * nv) + pt) / (1 - (alphaF * alphaF * tp * tp) / 6);
        const hph = -1.5 * (Om * Math.exp(-3 * nv) + (alphaF * alphaF * hh * tp * tp) / 3) / hh;
        const tpp = -(3 + hph) * tp - ((vScale * 3) / (alphaF * alphaF * hh)) * Math.sin(t);
        return [tp, tpp];
      };
      const [k1t, k1p] = deriv(N, th, thp);
      const [k2t, k2p] = deriv(N + 0.5 * dN, th + 0.5 * dN * k1t, thp + 0.5 * dN * k1p);
      th += dN * k2t;
      thp += dN * k2p;
      N += dN;
    }
    return samples;
  };

  let vs = Ode / (1 - Math.cos(thetaI));
  for (let it = 0; it < 10; it++) {
    const s = integrate(vs);
    vs *= Ode / s[s.length - 1].OdeNow;
  }
  const fullSamples = integrate(vs);
  const last = fullSamples[fullSamples.length - 1];
  const prev = fullSamples[fullSamples.length - 2];
  const w0 = last.w;
  const wA = -(last.w - prev.w) / (last.a - prev.a);

  const wAtZ = (zTarget: number): number => {
    let best = last;
    let bestDiff = Infinity;
    for (const s of fullSamples) {
      const diff = Math.abs(s.z - zTarget);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = s;
      }
    }
    return best.w;
  };

  // Plot box in 740x920 plate: x in [116, 674], y in [398, 638]
  const x0 = 116;
  const plotW = 558;
  const yTop = 398;
  const plotH = 240;
  const wMin = -1.015;
  const wMax = -0.888;

  const toX = (z: number) => x0 + (z / 3) * plotW;
  const yAtW = (w: number) => yTop + ((wMax - w) / (wMax - wMin)) * plotH;

  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const z = (3 * i) / 60;
    const wVal = wAtZ(z);
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(z).toFixed(1)} ${yAtW(wVal).toFixed(1)}`);
  }
  const curvePath = pts.join(' ');
  const yLcdm = yAtW(-1.0).toFixed(1);
  const thawAreaPath = `${curvePath} L ${(x0 + plotW).toFixed(1)} ${yLcdm} L ${x0.toFixed(1)} ${yLcdm} Z`;

  const markers = [0, 1, 2, 3].map((z) => {
    const wVal = wAtZ(z);
    return {
      z,
      x: Number(toX(z).toFixed(1)),
      y: Number(yAtW(wVal).toFixed(1)),
      wVal
    };
  });

  return { curvePath, thawAreaPath, markers, yAtW, toX, w0, wA };
}

function sampleHaywardLapseSvgPaths(): {
  subExtremalPath: string;
  subTrappedAreaPath: string;
  extremalPath: string;
  schwarzschildPath: string;
  toX: (r: number) => number;
  toY: (f: number) => number;
  rMinusX: number;
  rPlusX: number;
  rStarX: number;
} {
  // Plot box in 740x920 plate: x in [104, 676], y in [398, 650]
  const x0 = 104;
  const plotW = 572;
  const yTop = 398;
  const plotH = 252;
  const rMax = 5.5;
  const fMin = -0.55;
  const fMax = 1.15;

  const toX = (r: number) => x0 + (r / rMax) * plotW;
  const toY = (f: number) => yTop + ((fMax - f) / (fMax - fMin)) * plotH;

  const evalF = (r: number, mu: number) => 1 - (2 * mu * r * r) / (r * r * r + 2 * mu);

  const subPts: string[] = [];
  const extPts: string[] = [];
  const swPts: string[] = [];
  const trappedPts: string[] = [];
  const muSub = 2.0;
  const muRem = (3 * Math.sqrt(3)) / 4;

  for (let i = 0; i <= 110; i++) {
    const r = (rMax * i) / 110;
    const fSub = evalF(r, muSub);
    subPts.push(`${i === 0 ? 'M' : 'L'} ${toX(r).toFixed(1)} ${toY(fSub).toFixed(1)}`);
    extPts.push(`${i === 0 ? 'M' : 'L'} ${toX(r).toFixed(1)} ${toY(evalF(r, muRem)).toFixed(1)}`);
  }

  const rM = 0.873;
  const rP = 3.711;
  const yZero = toY(0).toFixed(1);
  trappedPts.push(`M ${toX(rM).toFixed(1)} ${yZero}`);
  for (let i = 0; i <= 48; i++) {
    const r = rM + ((rP - rM) * i) / 48;
    trappedPts.push(`L ${toX(r).toFixed(1)} ${toY(Math.min(0, evalF(r, muSub))).toFixed(1)}`);
  }
  trappedPts.push(`L ${toX(rP).toFixed(1)} ${yZero} Z`);

  let startedSw = false;
  for (let i = 0; i <= 90; i++) {
    const r = 1.94 + ((rMax - 1.94) * i) / 90;
    const f = 1 - 3 / r;
    if (f >= fMin) {
      swPts.push(`${!startedSw ? 'M' : 'L'} ${toX(r).toFixed(1)} ${toY(f).toFixed(1)}`);
      startedSw = true;
    }
  }

  return {
    subExtremalPath: subPts.join(' '),
    subTrappedAreaPath: trappedPts.join(' '),
    extremalPath: extPts.join(' '),
    schwarzschildPath: swPts.join(' '),
    toX,
    toY,
    rMinusX: Number(toX(rM).toFixed(1)),
    rPlusX: Number(toX(rP).toFixed(1)),
    rStarX: Number(toX(Math.sqrt(3)).toFixed(1))
  };
}

function sampleLissajousSvgPath(scale = 1.0, cx = 236, cy = 486, ampX = 116, ampY = 98): string {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const th = (2 * Math.PI * i) / 120;
    const x = cx + scale * ampX * Math.sin(th);
    const y = cy - scale * ampY * Math.sin(2 * th);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ') + ' Z';
}

const BOUNCE_DATA = sampleBounceSvgPaths();
const THAW_DATA = sampleThawingWzSvgPath();
const HAYWARD_DATA = sampleHaywardLapseSvgPaths();
const LISSAJOUS_PATH = sampleLissajousSvgPath(1.0);
const LISSAJOUS_OUTER = sampleLissajousSvgPath(1.07);
const LISSAJOUS_INNER = sampleLissajousSvgPath(0.93);

// ---------------------------------------------------------------------------
// Paper 15 & 16 Engraving Helpers (Defs, Astrolabe Frame, Cross-Hatching, Human Faces)
// Note: Helpers emit only inner defs and group elements — never nested SVG roots or tspan nodes
// ---------------------------------------------------------------------------

function buildPlateDefs(uid: string, theme: PlateTheme): string {
  return `<radialGradient id="${uid}-bg" cx="50%" cy="34%" r="68%">
      <stop offset="0%" stop-color="${theme.bgCenter}"/>
      <stop offset="65%" stop-color="${theme.bgBase}"/>
      <stop offset="100%" stop-color="${theme.bgEdge}"/>
    </radialGradient>
    <linearGradient id="${uid}-area" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.02"/>
    </linearGradient>
    <pattern id="${uid}-hatch45" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#FFFFFF" stroke-width="0.75" opacity="0.22"/>
    </pattern>
    <pattern id="${uid}-hatchNeg" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-42)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#FFFFFF" stroke-width="0.7" opacity="0.18"/>
    </pattern>
    <pattern id="${uid}-cross" width="7" height="7" patternUnits="userSpaceOnUse">
      <path d="M 0 7 L 7 0 M -1 1 L 1 -1 M 6 8 L 8 6" stroke="#FFFFFF" stroke-width="0.65" opacity="0.24"/>
      <path d="M 0 0 L 7 7" stroke="#FFFFFF" stroke-width="0.55" opacity="0.16"/>
    </pattern>
    <pattern id="${uid}-dense" width="4.5" height="4.5" patternUnits="userSpaceOnUse">
      <path d="M 0 4.5 L 4.5 0 M 0 0 L 4.5 4.5" stroke="#FFFFFF" stroke-width="0.6" opacity="0.30"/>
    </pattern>
    <pattern id="${uid}-stipple" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="0.65" fill="#FFFFFF" opacity="0.26"/>
      <circle cx="10" cy="10" r="0.55" fill="#FFFFFF" opacity="0.20"/>
    </pattern>
    <marker id="${uid}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="#FFFFFF"/>
    </marker>
    <marker id="${uid}-arrowMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="${theme.mutedType}"/>
    </marker>`;
}

function buildPlateFrame(
  uid: string,
  theme: PlateTheme,
  kickerTop: string,
  titleLine: string,
  subtitleMuted: string,
  folioBottom: string
): string {
  return `<rect x="0" y="0" width="740" height="920" fill="${theme.bgBase}"/>
  <rect x="0" y="0" width="740" height="920" fill="url(#${uid}-bg)"/>
  <rect x="24" y="24" width="692" height="872" fill="url(#${uid}-stipple)" opacity="0.45"/>
  <rect x="18" y="18" width="704" height="884" fill="none" stroke="${theme.mutedLine}" stroke-width="1"/>
  <rect x="26" y="26" width="688" height="868" fill="none" stroke="${theme.mutedType}" stroke-width="1.2"/>
  <path d="M 26 52 A 26 26 0 0 0 52 26 M 688 26 A 26 26 0 0 0 714 52 M 26 868 A 26 26 0 0 1 52 894 M 688 894 A 26 26 0 0 1 714 868" fill="none" stroke="#FFFFFF" stroke-width="1.3" opacity="0.82"/>
  <path d="M 35 35 L 48 35 M 35 35 L 35 48 M 705 35 L 692 35 M 705 35 L 705 48 M 35 885 L 48 885 M 35 885 L 35 872 M 705 885 L 692 885 M 705 885 L 705 872" stroke="#FFFFFF" stroke-width="1" opacity="0.6"/>
  <text x="370" y="56" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" letter-spacing="2.4" fill="${theme.mutedType}">${kickerTop}</text>
  <text x="370" y="88" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="22" font-weight="700" letter-spacing="0.8" fill="#FFFFFF">${titleLine}</text>
  <text x="370" y="108" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" letter-spacing="1.2" fill="${theme.mutedType}">${subtitleMuted}</text>
  <line x1="72" y1="122" x2="356" y2="122" stroke="${theme.mutedLine}" stroke-width="1.1"/>
  <polygon points="370,116 377,122 370,128 363,122" fill="#FFFFFF" opacity="0.88"/>
  <line x1="384" y1="122" x2="668" y2="122" stroke="${theme.mutedLine}" stroke-width="1.1"/>
  <line x1="72" y1="862" x2="668" y2="862" stroke="${theme.mutedLine}" stroke-width="0.9"/>
  <text x="370" y="881" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" letter-spacing="1.6" fill="${theme.mutedType}">${folioBottom}</text>`;
}

function drawDegreeMedallion(cx: number, cy: number, r: number, uid: string, theme: PlateTheme): string {
  const ticks: string[] = [];
  for (let deg = 0; deg < 360; deg += 15) {
    const rad = (deg * Math.PI) / 180;
    const rIn = deg % 45 === 0 ? r - 9 : r - 5;
    const x1 = (cx + rIn * Math.cos(rad)).toFixed(1);
    const y1 = (cy + rIn * Math.sin(rad)).toFixed(1);
    const x2 = (cx + r * Math.cos(rad)).toFixed(1);
    const y2 = (cy + r * Math.sin(rad)).toFixed(1);
    ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FFFFFF" stroke-width="${deg % 45 === 0 ? '1.1' : '0.6'}" opacity="${deg % 45 === 0 ? '0.78' : '0.42'}"/>`);
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="none" stroke="${theme.mutedLine}" stroke-width="0.9" stroke-dasharray="3,3"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${theme.panelDeep}" stroke="#FFFFFF" stroke-width="1.4" opacity="0.95"/>
  <circle cx="${cx}" cy="${cy}" r="${r - 11}" fill="url(#${uid}-cross)" stroke="${theme.mutedType}" stroke-width="0.8" opacity="0.9"/>
  ${ticks.join('\n  ')}`;
}

interface ProfileOpts {
  cx: number;
  cy: number;
  scale?: number;
  facing?: 'left' | 'right';
  uid: string;
  theme: PlateTheme;
  beard?: boolean;
  glasses?: boolean;
  opticalRays?: boolean;
  nameLabel?: string;
  roleMutedLabel?: string;
  labelYOffset?: number;
}

function drawEngravedProfilePortrait(opts: ProfileOpts): string {
  const {
    cx,
    cy,
    scale = 1,
    facing = 'right',
    uid,
    theme,
    beard = false,
    glasses = false,
    opticalRays = false,
    nameLabel = '',
    roleMutedLabel = '',
    labelYOffset = 84
  } = opts;
  const dir = facing === 'left' ? -1 : 1;
  const beardSvg = beard
    ? `<path d="M 10 15 C 24 14, 34 20, 35 28 C 36 40, 27 56, 15 62 C 2 64, -10 52, -12 36 C -10 24, -2 17, 10 15 Z" fill="${theme.panelDeep}" stroke="#FFFFFF" stroke-width="1.4"/>
    <path d="M 4 22 C 12 34, 14 48, 12 58 M 12 20 C 20 32, 22 46, 20 56 M 20 20 C 28 30, 30 42, 26 51 M -4 26 C 2 38, 4 50, 3 58 M 14 14 Q 24 16 32 14" fill="none" stroke="#FFFFFF" stroke-width="0.85" opacity="0.78"/>`
    : '';
  const glassesSvg = glasses
    ? `<circle cx="19" cy="-16" r="9.5" fill="none" stroke="#FFFFFF" stroke-width="1.3"/>
    <line x1="10" y1="-16" x2="-12" y2="-11" stroke="#FFFFFF" stroke-width="1.05"/>
    <line x1="28.5" y1="-16" x2="32" y2="-18" stroke="#FFFFFF" stroke-width="1.0"/>`
    : '';
  const raysSvg = opticalRays
    ? `<line x1="26" y1="-16" x2="96" y2="-42" stroke="#FFFFFF" stroke-width="0.9" stroke-dasharray="3,2" opacity="0.72"/>
    <line x1="26" y1="-16" x2="104" y2="-16" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="3,2" opacity="0.82"/>
    <line x1="26" y1="-16" x2="96" y2="10" stroke="#FFFFFF" stroke-width="0.9" stroke-dasharray="3,2" opacity="0.72"/>`
    : '';

  const textBlock = nameLabel
    ? `<text x="${cx}" y="${cy + labelYOffset}" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.2" font-weight="700" letter-spacing="0.9" fill="#FFFFFF">${nameLabel}</text>${
        roleMutedLabel
          ? `\n  <text x="${cx}" y="${cy + labelYOffset + 14}" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" letter-spacing="0.8" fill="${theme.mutedType}">${roleMutedLabel}</text>`
          : ''
      }`
    : '';

  return `<g transform="translate(${cx}, ${cy}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})">
    <!-- Neck & Classical Collar Drape -->
    <path d="M -38 66 L -31 36 L -8 30 L -3 66 Z" fill="${theme.panelDeep}" stroke="#FFFFFF" stroke-width="1.5"/>
    <path d="M -46 66 C -34 52, -10 50, 2 66 Z" fill="url(#${uid}-cross)" stroke="#FFFFFF" stroke-width="1.3"/>
    <path d="M -28 42 L -20 62 M -20 40 L -12 62 M -13 38 L -6 60" stroke="#FFFFFF" stroke-width="0.75" opacity="0.58"/>
    <!-- Cranium & Facial Contour Silhouette -->
    <path d="M -32 42 C -46 26, -50 2, -46 -22 C -41 -49, -18 -64, 8 -61 C 25 -58, 33 -43, 33 -27 L 28 -18 L 43 2 L 31 8 L 35 14 L 30 18 L 34 23 L 28 30 C 31 37, 29 43, 18 45 C 4 46, -6 40, -14 36 Z" fill="${theme.panelFill}" stroke="#FFFFFF" stroke-width="1.7"/>
    <!-- Copperplate Cross-Hatched Shadow Planes (Occiput, Cheek Hollow, Jaw Shadow) -->
    <path d="M -45 -18 C -48 8, -42 28, -28 40 L -14 36 C -16 14, -14 -8, -22 -30 C -30 -36, -40 -32, -45 -18 Z" fill="url(#${uid}-dense)"/>
    <path d="M -4 4 C 10 2, 18 14, 16 32 C 8 38, -4 38, -10 28 C -10 16, -8 8, -4 4 Z" fill="url(#${uid}-cross)" opacity="0.88"/>
    <!-- Sculpted Engraved Hair Waves & Forehead Contour Hatching -->
    <path d="M -44 -20 C -32 -44, -8 -56, 18 -52 M -45 -6 C -34 -32, -10 -46, 12 -44 M -42 10 C -34 -16, -18 -34, -4 -34 M -38 24 C -30 0, -22 -16, -12 -22" fill="none" stroke="#FFFFFF" stroke-width="0.95" opacity="0.78"/>
    <path d="M 4 -42 C 14 -40, 24 -38, 30 -34 M 4 -35 C 14 -33, 24 -31, 30 -28 M -2 -18 C 4 -12, 6 -4, 4 6 M -4 14 C 4 20, 10 28, 12 36" fill="none" stroke="#FFFFFF" stroke-width="0.75" opacity="0.62"/>
    <!-- Brow, Eyelids, Iris & Pupil -->
    <path d="M 9 -24 Q 20 -28 29 -24" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>
    <path d="M 11 -16 Q 19 -20 26 -16 Q 19 -12 11 -16 Z" fill="${theme.bgEdge}" stroke="#FFFFFF" stroke-width="1.2"/>
    <circle cx="20" cy="-16" r="2.8" fill="#FFFFFF"/>
    <circle cx="20.6" cy="-16" r="1.3" fill="${theme.bgEdge}"/>
    <circle cx="21.2" cy="-17" r="0.65" fill="#FFFFFF"/>
    <!-- Ear Pinna Engraving -->
    <path d="M -12 -10 C -22 -12, -23 12, -12 16 M -14 -4 C -19 0, -18 8, -13 10" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity="0.85"/>
    <!-- Nose Wing & Mouth -->
    <path d="M 27 3 C 31 5, 34 3, 35 1 M 22 18 L 30 18" fill="none" stroke="#FFFFFF" stroke-width="1.05"/>
    ${beardSvg}
    ${glassesSvg}
    ${raysSvg}
  </g>
  ${textBlock}`;
}

interface ThreeQuarterOpts {
  cx: number;
  cy: number;
  scale?: number;
  uid: string;
  theme: PlateTheme;
  beard?: boolean;
  glasses?: boolean;
  nameLabel?: string;
  roleMutedLabel?: string;
  labelYOffset?: number;
}

function drawEngravedThreeQuarterPortrait(opts: ThreeQuarterOpts): string {
  const {
    cx,
    cy,
    scale = 1,
    uid,
    theme,
    beard = false,
    glasses = false,
    nameLabel = '',
    roleMutedLabel = '',
    labelYOffset = 88
  } = opts;
  const beardSvg = beard
    ? `<path d="M -26 14 C -24 34, -12 52, 6 54 C 22 52, 30 34, 30 14 C 24 22, 16 26, 6 26 C -6 26, -18 22, -26 14 Z" fill="${theme.panelDeep}" stroke="#FFFFFF" stroke-width="1.4"/>
    <path d="M -18 22 C -14 36, -8 46, -4 52 M -8 24 C -6 38, -2 48, 2 53 M 4 26 C 4 40, 6 48, 8 53 M 16 24 C 16 36, 14 46, 14 50 M -6 16 Q 6 12 20 16" fill="none" stroke="#FFFFFF" stroke-width="0.85" opacity="0.8"/>`
    : '';
  const glassesSvg = glasses
    ? `<circle cx="-11" cy="-14" r="9" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
    <circle cx="16" cy="-15" r="8.5" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
    <path d="M -2 -14 Q 3 -17 7.5 -15 M -20 -14 L -31 -12" fill="none" stroke="#FFFFFF" stroke-width="1.1"/>`
    : '';
  const textBlock = nameLabel
    ? `<text x="${cx}" y="${cy + labelYOffset}" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.2" font-weight="700" letter-spacing="0.9" fill="#FFFFFF">${nameLabel}</text>${
        roleMutedLabel
          ? `\n  <text x="${cx}" y="${cy + labelYOffset + 14}" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" letter-spacing="0.8" fill="${theme.mutedType}">${roleMutedLabel}</text>`
          : ''
      }`
    : '';

  return `<g transform="translate(${cx}, ${cy}) scale(${scale.toFixed(3)})">
    <!-- Classical Shoulders & Collar Lapels -->
    <path d="M -46 72 C -38 50, -24 44, -14 40 L 18 40 C 28 44, 38 50, 44 72 Z" fill="${theme.panelDeep}" stroke="#FFFFFF" stroke-width="1.5"/>
    <path d="M -24 44 L -4 68 L 16 44 M -34 56 L -18 72 M 34 56 L 20 72" fill="none" stroke="#FFFFFF" stroke-width="1.0" opacity="0.72"/>
    <path d="M -16 32 L -16 46 C -6 54, 10 54, 18 46 L 18 32 Z" fill="url(#${uid}-cross)" stroke="#FFFFFF" stroke-width="1.1"/>
    <!-- Head Cranium Contour -->
    <path d="M -28 32 C -36 16, -38 -12, -33 -34 C -26 -56, -4 -66, 18 -60 C 34 -54, 38 -32, 36 -12 L 39 -2 L 34 10 C 33 26, 22 42, 4 46 C -12 46, -22 38, -28 32 Z" fill="${theme.panelFill}" stroke="#FFFFFF" stroke-width="1.7"/>
    <!-- Chiaroscuro Cross-Hatched Left Cheek & Temple Plane -->
    <path d="M -33 -28 C -26 -50, -10 -58, 6 -58 C -6 -38, -12 -12, -10 18 C -4 34, 4 40, 12 44 C -8 45, -22 36, -28 24 C -36 8, -36 -10, -33 -28 Z" fill="url(#${uid}-dense)"/>
    <path d="M -26 -42 C -12 -52, 10 -54, 24 -44 M -30 -30 C -14 -40, 8 -42, 26 -34 M -28 -2 C -22 12, -16 24, -8 34 M -22 -4 C -16 10, -10 22, -2 32" fill="none" stroke="#FFFFFF" stroke-width="0.85" opacity="0.72"/>
    <!-- Hair Waves -->
    <path d="M -35 -24 C -38 -48, -18 -64, 6 -63 C 24 -62, 37 -46, 36 -28 C 28 -44, 10 -48, -10 -42 C -22 -38, -28 -28, -35 -24 Z" fill="url(#${uid}-hatch45)" stroke="#FFFFFF" stroke-width="1.2"/>
    <!-- Eyes & Brows -->
    <path d="M -21 -21 Q -11 -25 -2 -21" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
    <path d="M 8 -22 Q 17 -26 26 -21" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
    <path d="M -19 -14 Q -11 -18 -3 -14 Q -11 -10 -19 -14 Z" fill="${theme.bgEdge}" stroke="#FFFFFF" stroke-width="1.2"/>
    <circle cx="-11" cy="-14" r="2.6" fill="#FFFFFF"/>
    <circle cx="-11" cy="-14" r="1.1" fill="${theme.bgEdge}"/>
    <path d="M 9 -15 Q 16 -19 23 -15 Q 16 -11 9 -15 Z" fill="${theme.bgEdge}" stroke="#FFFFFF" stroke-width="1.2"/>
    <circle cx="16" cy="-15" r="2.5" fill="#FFFFFF"/>
    <circle cx="16" cy="-15" r="1.1" fill="${theme.bgEdge}"/>
    <!-- Nose Bridge, Nostrils & Lips -->
    <path d="M 3 -20 L 9 4 C 11 8, 6 10, 1 9 M 10 6 C 14 7, 15 5, 13 3" fill="none" stroke="#FFFFFF" stroke-width="1.3"/>
    <path d="M -6 21 Q 5 18 16 21 M -5 21 Q 5 26 15 21" fill="none" stroke="#FFFFFF" stroke-width="1.15"/>
    <path d="M -2 29 Q 5 31 11 29" fill="none" stroke="#FFFFFF" stroke-width="0.9" opacity="0.72"/>
    <!-- Ear -->
    <path d="M -32 -12 C -38 -10, -37 8, -30 12" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
    ${beardSvg}
    ${glassesSvg}
  </g>
  ${textBlock}`;
}

function drawPlotCrossHatchBand(x: number, y: number, w: number, h: number, uid: string): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${uid}-cross)" opacity="0.85"/>`;
}

// ---------------------------------------------------------------------------
// Exported 12 Copperplate Figures (Styled after Paper 15 & Paper 16)
// ---------------------------------------------------------------------------

export const PAPER_FIGURES: PaperFigureSpec[] = [
  // =========================================================================
  // FIGURE 1 — Dark Blue (Wheeler & DeWitt + 2-Stage Roadmap & App. A-P)
  // =========================================================================
  {
    id: 1,
    anchorId: 'fig-1',
    chapterAnchor: 'chapter-1',
    afterSubsectionAnchor: 'sec-1-4',
    title: 'Logical Architecture and Chapter Roadmap of the IGRT Research Article',
    caption:
      'Figure 1. Logical architecture connecting the historical foundation, HL-LHC spectral test, emerging technologies, and seven postulates (Chapter 1) to trivial bookkeeping principal PU(H) and split-included associated E_stat = P ×_{PU(H)} S(N) bundles (Chapter 2), luminal Type Ia five-scalar Horndeski gravity and Type III₁ Jacobson–CHM Araki dynamics (Chapter 3), Calibration Postulate Eq. (4.1) synchronization α_mod, GR vs. IGRT proper-time deviation (§4.2), and single-mode dispersion invariance Proposition 4.1 (§4.3) (Chapter 4), canonical BFV–BRST unfreezing and detailed-balance BKM dissipation (Chapter 5), explicit L_UV bounce and WKB K_echo = 0.184 / mass-inflation regularity (Chapter 6), observational protocols P1–P6 & Core Falsifier (Chapter 7), and Minimal Core / A_F^{H11} closure synthesis with Table 8.3–8.4 (k_eff = 2, ΔAIC = −1.84), limitations (§8.3), and Appendices A–P (Chapter 8).',
    isSchematic: true,
    bgHex: PLATE_THEMES[1].bgBase,
    borderHex: PLATE_THEMES[1].mutedLine,
    mutedHex: PLATE_THEMES[1].mutedType,
    shadeLabel: `${PLATE_THEMES[1].family} · ${PLATE_THEMES[1].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Chapter roadmap of the IGRT research article">
  <defs>${buildPlateDefs('f1', PLATE_THEMES[1])}</defs>
  ${buildPlateFrame(
    'f1',
    PLATE_THEMES[1],
    'CHAPTER 1 · LOGICAL DEPENDENCY MAP &amp; MINIMAL CORE SPLIT',
    'ARCHITECTURAL ROADMAP OF IGRT',
    'CLASSICAL &amp; QUANTUM GRAVITY · PAPER I CORE vs. PAPER II EXTENSIONS',
    'FIG. 1 · CHAPTERS 1–8 &amp; APPENDICES A–P CONCORDANCE'
  )}

  <!-- Top Chiaroscuro Portraits Flanking Central Astrolabe -->
  ${drawDegreeMedallion(370, 224, 68, 'f1', PLATE_THEMES[1])}
  <circle cx="370" cy="224" r="36" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
  <ellipse cx="370" cy="224" rx="52" ry="18" fill="none" stroke="#FFFFFF" stroke-width="0.9" transform="rotate(-28 370 224)"/>
  <ellipse cx="370" cy="224" rx="18" ry="52" fill="none" stroke="#FFFFFF" stroke-width="0.9" transform="rotate(-28 370 224)"/>
  <text x="370" y="228" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="14" font-weight="700" fill="#FFFFFF">Ĥ_WDW |Ψ⟩ = 0</text>
  <text x="370" y="308" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="${PLATE_THEMES[1].mutedType}">CANONICAL CONSTRAINT KERNEL</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f1',
    theme: PLATE_THEMES[1],
    glasses: true,
    opticalRays: true,
    nameLabel: 'J. A. WHEELER',
    roleMutedLabel: 'CANONICAL GEOMETRODYNAMICS',
    labelYOffset: 86
  })}
  ${drawEngravedProfilePortrait({
    cx: 582,
    cy: 214,
    scale: 1.0,
    facing: 'left',
    uid: 'f1',
    theme: PLATE_THEMES[1],
    beard: true,
    opticalRays: true,
    nameLabel: 'B. S. DEWITT',
    roleMutedLabel: 'FROZEN CONSTRAINT (1967)',
    labelYOffset: 86
  })}

  <!-- Stage I Banner & Chapter Cards (Row 1) -->
  <text x="370" y="346" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" letter-spacing="1.4" fill="${PLATE_THEMES[1].mutedType}">STAGE I · KINEMATICAL CORE &amp; MODULAR SYNCHRONIZATION (PAPER I BACKBONE)</text>

  <rect x="44" y="362" width="146" height="106" fill="${PLATE_THEMES[1].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="48" y="366" width="138" height="22" fill="url(#f1-cross)" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="117" y="381" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Ch. 1: Scope</text>
  <text x="117" y="408" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.6" fill="#FFFFFF">4D Base &amp; HL-LHC</text>
  <text x="117" y="426" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.2" fill="${PLATE_THEMES[1].mutedType}">Tech (§1.1–1.4)</text>
  <text x="117" y="454" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">Eq. (1.1) · Table 1.1</text>

  <rect x="210" y="362" width="150" height="106" fill="${PLATE_THEMES[1].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="214" y="366" width="142" height="22" fill="url(#f1-cross)" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="285" y="381" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Ch. 2: PU(H)</text>
  <text x="285" y="408" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.4" fill="#FFFFFF">Bookkeeping δ(P)=0</text>
  <text x="285" y="426" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.2" fill="${PLATE_THEMES[1].mutedType}">SLD QFI &amp; E_stat</text>
  <text x="285" y="454" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.5" fill="#FFFFFF">Eqs. (2.1)–(2.3)</text>

  <rect x="380" y="362" width="150" height="106" fill="${PLATE_THEMES[1].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="384" y="366" width="142" height="22" fill="url(#f1-cross)" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="455" y="381" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Ch. 3: Gravity</text>
  <text x="455" y="408" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.2" fill="#FFFFFF">5-Scalar Horndeski</text>
  <text x="455" y="426" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="8.8" fill="${PLATE_THEMES[1].mutedType}">κ_ψ=2.173×10^{−21}</text>
  <text x="455" y="454" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.5" fill="#FFFFFF">Post. 3.2 · Eqs. (3.1–3)</text>

  <rect x="550" y="362" width="146" height="106" fill="${PLATE_THEMES[1].panelFill}" stroke="#FFFFFF" stroke-width="1.5"/>
  <rect x="554" y="366" width="138" height="22" fill="url(#f1-dense)" stroke="#FFFFFF" stroke-width="0.8"/>
  <text x="623" y="381" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Ch. 4: Clocks</text>
  <text x="623" y="408" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.3" fill="#FFFFFF">Post. α_mod · §4.2 GR–IGRT</text>
  <text x="623" y="426" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">Single-Mode Prop. 4.1</text>
  <text x="623" y="454" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.5" fill="#FFFFFF">Eqs. (4.1)–(4.3)</text>

  <line x1="190" y1="415" x2="205" y2="415" stroke="#FFFFFF" stroke-width="1.6" marker-end="url(#f1-arrow)"/>
  <line x1="360" y1="415" x2="375" y2="415" stroke="#FFFFFF" stroke-width="1.6" marker-end="url(#f1-arrow)"/>
  <line x1="530" y1="415" x2="545" y2="415" stroke="#FFFFFF" stroke-width="1.6" marker-end="url(#f1-arrow)"/>

  <!-- Inter-Stage Feedback Path -->
  <path d="M 623 468 L 623 496 L 117 496 L 117 522" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#f1-arrow)"/>
  <rect x="145" y="485" width="450" height="20" fill="${PLATE_THEMES[1].bgBase}"/>
  <text x="370" y="499" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" letter-spacing="0.8" fill="${PLATE_THEMES[1].mutedType}">STAGE II · UNFREEZING, STRONG-FIELD REGULARITY &amp; PHENOMENOLOGY (PAPER II)</text>

  <!-- Stage II Chapter Cards (Row 2) -->
  <rect x="44" y="528" width="146" height="106" fill="${PLATE_THEMES[1].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="48" y="532" width="138" height="22" fill="url(#f1-cross)" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="117" y="547" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Ch. 5: Unfreezing</text>
  <text x="117" y="574" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.4" fill="#FFFFFF">Rieffel S^1, O(ℏ) Dirac</text>
  <text x="117" y="592" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">BKM KMS Dissipation</text>
  <text x="117" y="620" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">Prop. 5.1 · Eqs. (5.1–2)</text>

  <rect x="210" y="528" width="150" height="106" fill="${PLATE_THEMES[1].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="214" y="532" width="142" height="22" fill="url(#f1-cross)" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="285" y="547" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Ch. 6: Regularity</text>
  <text x="285" y="574" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.4" fill="#FFFFFF">L_UV Bounce · Red n_T</text>
  <text x="285" y="592" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">ξ_0 = 2^{−1/4} · Echoes</text>
  <text x="285" y="620" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">Prop. 6.1 · Eqs. (6.1–3)</text>

  <rect x="380" y="528" width="150" height="106" fill="${PLATE_THEMES[1].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="384" y="532" width="142" height="22" fill="url(#f1-cross)" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="455" y="547" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Ch. 7: Protocols</text>
  <text x="455" y="574" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.4" fill="#FFFFFF">KG w_a &lt; 0 · Y_{00} P1–P6</text>
  <text x="455" y="592" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">70.77 km/s/Mpc Bench</text>
  <text x="455" y="620" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">Eq. (7.1) · Tables 7.1–5</text>

  <rect x="550" y="528" width="146" height="106" fill="${PLATE_THEMES[1].panelDeep}" stroke="#FFFFFF" stroke-width="1.8"/>
  <rect x="554" y="532" width="138" height="22" fill="url(#f1-dense)" stroke="#FFFFFF" stroke-width="0.9"/>
  <text x="623" y="547" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Ch. 8: Closure</text>
  <text x="623" y="574" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.3" fill="#FFFFFF">Core Split · ΔAIC=−1.84</text>
  <text x="623" y="592" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">R5.1/R5.2 · k_eff = 2</text>
  <text x="623" y="620" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.5" fill="#FFFFFF">Eq. (8.1) · Tables 8.1–5</text>

  <line x1="190" y1="581" x2="205" y2="581" stroke="#FFFFFF" stroke-width="1.6" marker-end="url(#f1-arrow)"/>
  <line x1="360" y1="581" x2="375" y2="581" stroke="#FFFFFF" stroke-width="1.6" marker-end="url(#f1-arrow)"/>
  <line x1="530" y1="581" x2="545" y2="581" stroke="#FFFFFF" stroke-width="1.6" marker-end="url(#f1-arrow)"/>

  <!-- Bottom Technical Appendices A-P Ledger Tablet -->
  <rect x="44" y="658" width="652" height="184" fill="${PLATE_THEMES[1].panelFill}" stroke="#FFFFFF" stroke-width="1.4"/>
  <rect x="50" y="664" width="640" height="28" fill="url(#f1-cross)" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.9"/>
  <text x="370" y="682" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.5" font-weight="700" letter-spacing="0.8" fill="#FFFFFF">TECHNICAL APPENDICES A–P &amp; EPISTEMIC SEPARATION ARCHITECTURE</text>
  <text x="66" y="718" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">MINIMAL CORE (PAPER I):</text>
  <text x="236" y="718" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[1].mutedType}">Ch. 2, Ch. 4–5, App. B, D, M, N, O.1–3 (0 Free Params · Bookkeeping PU(H))</text>
  <line x1="66" y1="732" x2="674" y2="732" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="66" y="754" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">EXTENSIONS (PAPER II):</text>
  <text x="236" y="754" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[1].mutedType}">Ch. 3, Ch. 6–7, App. A, C, E–L, P (Horndeski, L_UV Bounce, P1–P6)</text>
  <line x1="66" y1="768" x2="674" y2="768" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="370" y="794" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.5" fill="#FFFFFF">Program Closure: P(M, PU(H)) &amp; E_stat(N) → Covariant Equations → Status Table M.1 &amp; OP-1–5</text>
  <text x="370" y="820" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="${PLATE_THEMES[1].mutedType}">Calibration Postulate Eq. (4.1) · dτ_IGRT / ds_QFI = ℏ / (E_mod σ_1) · Ranked #1 CQG Architecture</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 2 — Dark Teal (PU(H) Bookkeeping Bundle & Human Quantum Observer)
  // =========================================================================
  {
    id: 2,
    anchorId: 'fig-2',
    chapterAnchor: 'chapter-2',
    afterSubsectionAnchor: 'sec-2-1',
    title: 'Principal PU(H)-Bundle P(M, PU(H)) & Associated Statistical Bundle E_stat Over 4D Spacetime',
    caption:
      'Figure 2. Schematic trivial principal projective-unitary bundle P(M, PU(H)) (δ(P) = 0 ∈ H³(M, ℤ), retained as covariant bookkeeping device) and associated statistical state bundle E_stat = P ×_{PU(H)} S(N) over split-included Type I detector factor N ⊂ A(O_ext) projecting via π : E_stat → M onto the 4D Lorentzian base manifold (M, g_μν) of signature (−,+,+,+), where Diff⁺(M) acts cleanly on base M. Over each event x ∈ M sits the normal statistical fiber S_x(N) equipped with SLD metric g_ij^QFI; horizontal curves lifted via A_μ follow the Mandelstam–Tamm Calibration Postulate dτ = (1/c)√(−g_μν dx^μ dx^ν) = α_mod ds_QFI.',
    isSchematic: true,
    bgHex: PLATE_THEMES[2].bgBase,
    borderHex: PLATE_THEMES[2].mutedLine,
    mutedHex: PLATE_THEMES[2].mutedType,
    shadeLabel: `${PLATE_THEMES[2].family} · ${PLATE_THEMES[2].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Principal PU(H)-bundle and associated statistical bundle E_stat over Lorentzian base manifold M">
  <defs>${buildPlateDefs('f2', PLATE_THEMES[2])}</defs>
  ${buildPlateFrame(
    'f2',
    PLATE_THEMES[2],
    'CHAPTER 2 · BOOKKEEPING P(M, PU(H)) &amp; ASSOCIATED FIBER BUNDLE E_stat',
    'PROJECTIVE STATE BUNDLE &amp; HORIZONTAL LIFT',
    'δ(P) = 0 ∈ H³(M, ℤ) · SPLIT TYPE I DETECTOR ALGEBRA N ⊂ A(O_ext)',
    'FIG. 2 · SECTION 2.1–2.3 · BUNDLE PROJECTION π : E_stat → M'
  )}

  <!-- Center Engraved Three-Quarter Human Observer Inside Bundle Compass -->
  ${drawDegreeMedallion(370, 228, 78, 'f2', PLATE_THEMES[2])}
  ${drawEngravedThreeQuarterPortrait({
    cx: 370,
    cy: 222,
    scale: 0.94,
    uid: 'f2',
    theme: PLATE_THEMES[2],
    nameLabel: 'LOCAL CLOCK OBSERVER ρ(θ)',
    roleMutedLabel: 'SPLIT TYPE I FACTOR N ⊂ A(O_ext)',
    labelYOffset: 102
  })}

  <!-- Left Statistical State Fiber S_{x_1}(N) -->
  <ellipse cx="146" cy="436" rx="102" ry="86" fill="${PLATE_THEMES[2].panelFill}" stroke="#FFFFFF" stroke-width="1.6"/>
  <ellipse cx="146" cy="436" rx="84" ry="68" fill="url(#f2-cross)" stroke="${PLATE_THEMES[2].mutedType}" stroke-width="0.9" stroke-dasharray="4,3"/>
  <text x="146" y="384" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.5" font-weight="700" fill="#FFFFFF">Fiber S_{x_1}(N)</text>
  <text x="146" y="402" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="${PLATE_THEMES[2].mutedType}">PU(H) states ρ(θ) ∈ S(N)</text>
  <path d="M 106 462 Q 148 440 184 416" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>
  <circle cx="148" cy="438" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[2].bgEdge}" stroke-width="1.5"/>
  <text x="146" y="492" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.4" font-weight="700" fill="#FFFFFF">Metric g_ij^QFI</text>

  <!-- Right Statistical State Fiber S_{x_2}(N) -->
  <ellipse cx="594" cy="436" rx="102" ry="86" fill="${PLATE_THEMES[2].panelFill}" stroke="#FFFFFF" stroke-width="1.6"/>
  <ellipse cx="594" cy="436" rx="84" ry="68" fill="url(#f2-cross)" stroke="${PLATE_THEMES[2].mutedType}" stroke-width="0.9" stroke-dasharray="4,3"/>
  <text x="594" y="384" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.5" font-weight="700" fill="#FFFFFF">Fiber S_{x_2}(N)</text>
  <text x="594" y="402" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="${PLATE_THEMES[2].mutedType}">Rank-const. → 4·g_FS (S^3)</text>
  <path d="M 556 462 Q 596 440 632 416" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>
  <circle cx="596" cy="438" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[2].bgEdge}" stroke-width="1.5"/>
  <text x="594" y="492" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.4" font-weight="700" fill="#FFFFFF">Covariant shift D_μ</text>

  <!-- Horizontal Lift Connection Arc Across Top -->
  <path d="M 164 434 C 296 368, 444 368, 578 432" fill="none" stroke="#FFFFFF" stroke-width="2.2" marker-end="url(#f2-arrow)"/>
  <text x="370" y="366" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">Horizontal Lift via PU(H) Connection A_μ</text>

  <!-- Fiber Projections pi onto Base Manifold -->
  <line x1="146" y1="522" x2="146" y2="660" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="5,3" marker-end="url(#f2-arrow)"/>
  <line x1="594" y1="522" x2="594" y2="652" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="5,3" marker-end="url(#f2-arrow)"/>
  <text x="158" y="590" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[2].mutedType}">π(S_{x_1})</text>
  <text x="582" y="590" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[2].mutedType}">π(S_{x_2})</text>

  <!-- Central Formula Callout Plaque -->
  <rect x="172" y="528" width="396" height="58" fill="${PLATE_THEMES[2].panelDeep}" stroke="#FFFFFF" stroke-width="1.4"/>
  <rect x="176" y="532" width="388" height="16" fill="url(#f2-cross)" opacity="0.7"/>
  <text x="370" y="544" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="${PLATE_THEMES[2].mutedType}">CALIBRATION POSTULATE (MT-SATURATED · EQ. 4.1)</text>
  <text x="370" y="569" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">dτ = (1/c)√(−g_μν dx^μ dx^ν) = [ℏ/(E_mod·σ_1(K_ξ))] √(g_ij^QFI θ̇^i θ̇^j) dλ</text>

  <!-- 4D Lorentzian Base Spacetime Sheet (M, g_mu nu) with Cross-Hatched Surface -->
  <path d="M 88 624 C 250 610, 510 628, 668 614 L 696 756 C 510 780, 210 744, 48 766 Z" fill="${PLATE_THEMES[2].panelFill}" stroke="#FFFFFF" stroke-width="1.7"/>
  <path d="M 88 624 C 250 610, 510 628, 668 614 L 696 756 C 510 780, 210 744, 48 766 Z" fill="url(#f2-hatch45)" opacity="0.6"/>
  <path d="M 102 652 C 260 640, 500 656, 672 642 M 72 722 C 230 710, 490 728, 682 712" fill="none" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>
  <line x1="230" y1="622" x2="210" y2="758" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>
  <line x1="370" y1="624" x2="365" y2="762" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>
  <line x1="515" y1="622" x2="522" y2="760" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>

  <!-- Light Cone at x(lambda_1) -->
  <polygon points="146,684 114,626 178,626" fill="url(#f2-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <ellipse cx="146" cy="626" rx="32" ry="6.5" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="104" y="618" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[2].mutedType}">Light Cone</text>

  <!-- Timelike Worldline -->
  <path d="M 106 688 C 280 676, 460 688, 640 672" fill="none" stroke="#FFFFFF" stroke-width="2.6" marker-end="url(#f2-arrow)"/>
  <circle cx="146" cy="684" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[2].bgEdge}" stroke-width="1.5"/>
  <text x="146" y="704" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="#FFFFFF">x(λ_1)</text>
  <circle cx="594" cy="676" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[2].bgEdge}" stroke-width="1.5"/>
  <text x="594" y="698" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="#FFFFFF">x(λ_2)</text>
  <text x="370" y="666" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">Timelike worldline ds^2 = g_μν dx^μ dx^ν &lt; 0</text>
  <text x="370" y="744" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12" fill="#FFFFFF">Base Spacetime (M, g_μν) · Signature (−,+,+,+) · Diff⁺(M) Invariant</text>

  <!-- Bottom Concordance Box -->
  <rect x="48" y="786" width="644" height="58" fill="${PLATE_THEMES[2].panelDeep}" stroke="${PLATE_THEMES[2].mutedType}" stroke-width="1.1"/>
  <text x="370" y="810" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.8" font-weight="700" fill="#FFFFFF">Projection π : E_stat = P ×_{PU(H)} S(N) → M  (Bookkeeping δ(P) = 0; Split Bound &lt; 10^{−30})</text>
  <text x="370" y="830" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[2].mutedType}">Rank-preserving statistical trajectories maintain smooth SLD pullback along Diff⁺(M) worldlines</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 3 — Dark Magenta (FLRW Bounce + Friedmann & Lemaitre Portraits)
  // =========================================================================
  {
    id: 3,
    anchorId: 'fig-3',
    chapterAnchor: 'chapter-6',
    afterSubsectionAnchor: 'sec-6-1',
    title: 'Analytical FLRW Quantum Bounce Scale-Factor Profile (w = 0) Across ρ = ρ_max',
    caption:
      'Figure 3. Analytical FLRW bounce solution from the UV limiting-curvature sector L_UV at dust equation of state w = 0: a(t)/a_min = [1 + (t/t_0)²]¹/³ (general w: [1 + (t/t_w)²]^{1/(3(1+w))}) satisfying H² = (8πG/3)ρ(1 − ρ/ρ_max) (solid terracotta), plotted against classical GR singular collapse |t/t_0|²/³ → 0 (dashed slate). At t = t_bounce, H = 0, ρ = ρ_max, and turnaround acceleration ä/a = +4πGρ_max(1 + w) > 0 prevents geodesic focusing.',
    isSchematic: false,
    bgHex: PLATE_THEMES[3].bgBase,
    borderHex: PLATE_THEMES[3].mutedLine,
    mutedHex: PLATE_THEMES[3].mutedType,
    shadeLabel: `${PLATE_THEMES[3].family} · ${PLATE_THEMES[3].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Analytical FLRW bounce scale factor evolution">
  <defs>${buildPlateDefs('f3', PLATE_THEMES[3])}</defs>
  ${buildPlateFrame(
    'f3',
    PLATE_THEMES[3],
    'CHAPTER 6 · ANALYTICAL SOLUTION (L_UV, w = 0) · SINGULARITY RESOLUTION',
    'FLRW QUANTUM BOUNCE TURNAROUND',
    'a(t)/a_min = [1 + (t/t_0)^2]^{1/3} · BOUNDED CURVATURE ρ = ρ_max = 0.4094 ρ_Pl',
    'FIG. 3 · SECTION 6.1 · LIMITING-CURVATURE BOUNCE VS. CLASSICAL GR CUSP'
  )}

  <!-- Top Engraved Portraits Flanking Expanding-Contracting Bounce Throat -->
  ${drawDegreeMedallion(370, 222, 64, 'f3', PLATE_THEMES[3])}
  <path d="M 326 174 Q 370 222 326 270 M 414 174 Q 370 222 414 270" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
  <circle cx="370" cy="222" r="14" fill="url(#f3-dense)" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="370" y="302" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="${PLATE_THEMES[3].mutedType}">a_min > 0 · NO FOCUSING</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f3',
    theme: PLATE_THEMES[3],
    glasses: true,
    beard: true,
    nameLabel: 'A. FRIEDMANN',
    roleMutedLabel: 'EXPANDING METRIC (1922)',
    labelYOffset: 84
  })}
  ${drawEngravedProfilePortrait({
    cx: 582,
    cy: 214,
    scale: 1.0,
    facing: 'left',
    uid: 'f3',
    theme: PLATE_THEMES[3],
    glasses: true,
    nameLabel: 'G. LEMAÎTRE',
    roleMutedLabel: 'PRIMEVAL COSMIC BOUNCE',
    labelYOffset: 84
  })}

  <!-- Main Plot Stage -->
  <rect x="46" y="336" width="648" height="398" fill="${PLATE_THEMES[3].panelFill}" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="370" y="362" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="14" font-weight="700" fill="#FFFFFF">SCALE FACTOR TRAJECTORY a(t) / a_min ACROSS t = t_bounce</text>
  <text x="370" y="379" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[3].mutedType}">SHADED REGION: NON-SINGULAR UV TURNING-POINT ENVELOPE (k_phys ≤ M_Pl)</text>

  <!-- Inner Plot Canvas -->
  <rect x="108" y="396" width="564" height="254" fill="${PLATE_THEMES[3].panelDeep}" stroke="#FFFFFF" stroke-width="1.1"/>
  <rect x="${BOUNCE_DATA.uvLeftX}" y="396" width="${(BOUNCE_DATA.uvRightX - BOUNCE_DATA.uvLeftX).toFixed(1)}" height="254" fill="url(#f3-cross)" opacity="0.65"/>

  <!-- Fine Coordinate Grid -->
  <line x1="249" y1="396" x2="249" y2="650" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <line x1="531" y1="396" x2="531" y2="650" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <line x1="108" y1="454" x2="672" y2="454" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <line x1="108" y1="582" x2="672" y2="582" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <line x1="390" y1="396" x2="390" y2="650" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="4,3" opacity="0.55"/>
  <line x1="108" y1="${BOUNCE_DATA.bounceY}" x2="672" y2="${BOUNCE_DATA.bounceY}" stroke="${PLATE_THEMES[3].mutedType}" stroke-width="1" stroke-dasharray="4,3"/>

  <!-- Axis Ticks & Labels -->
  <text x="98" y="${BOUNCE_DATA.bounceY + 4}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">a_min (1.0)</text>
  <text x="98" y="654" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="${PLATE_THEMES[3].mutedType}">0</text>
  <text x="98" y="403" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="${PLATE_THEMES[3].mutedType}">1.85</text>
  <text x="58" y="523" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.5" fill="#FFFFFF" transform="rotate(-90 58 523)">a(t) / a_min</text>

  <text x="108" y="672" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[3].mutedType}">−2.3</text>
  <text x="249" y="672" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[3].mutedType}">−1.15</text>
  <text x="390" y="672" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.8" font-weight="700" fill="#FFFFFF">t = t_bounce (0)</text>
  <text x="531" y="672" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[3].mutedType}">+1.15</text>
  <text x="672" y="672" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[3].mutedType}">+2.3</text>
  <text x="390" y="704" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12" fill="#FFFFFF">Dimensionless Cosmic Time (t − t_bounce) / t_0</text>

  <!-- Area & Curves (Pure White + Hatching) -->
  <path d="${BOUNCE_DATA.igrtAreaPath}" fill="url(#f3-hatch45)" opacity="0.55"/>
  <path d="${BOUNCE_DATA.grLeftPath}" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="6,4" opacity="0.62"/>
  <path d="${BOUNCE_DATA.grRightPath}" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="6,4" opacity="0.62"/>
  <path d="${BOUNCE_DATA.igrtPath}" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round"/>

  <!-- Anchor Points & Annotations -->
  <circle cx="390" cy="${BOUNCE_DATA.bounceY}" r="5.5" fill="#FFFFFF" stroke="${PLATE_THEMES[3].bgEdge}" stroke-width="1.8"/>
  <circle cx="390" cy="650" r="4.5" fill="${PLATE_THEMES[3].mutedType}" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="354" y1="454" x2="386" y2="${(BOUNCE_DATA.bounceY - 6).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="348" y="446" text-anchor="end" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">ä/a = +4πGρ_max(1 + w) &gt; 0</text>
  <text x="348" y="462" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[3].mutedType}">ρ = ρ_max = 0.4094 ρ_Pl (H = 0)</text>

  <line x1="448" y1="634" x2="397" y2="647" stroke="#FFFFFF" stroke-width="1" opacity="0.8"/>
  <text x="454" y="637" text-anchor="start" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10" fill="${PLATE_THEMES[3].mutedType}">Classical GR singularity (a → 0)</text>

  <!-- Legend Box -->
  <rect x="434" y="406" width="228" height="58" fill="${PLATE_THEMES[3].panelFill}" stroke="#FFFFFF" stroke-width="1.0"/>
  <line x1="446" y1="425" x2="474" y2="425" stroke="#FFFFFF" stroke-width="2.8"/>
  <text x="482" y="429" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">IGRT Bounce (L_UV, k_phys ≤ M_Pl)</text>
  <line x1="446" y1="447" x2="474" y2="447" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="5,3" opacity="0.68"/>
  <text x="482" y="451" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10" fill="${PLATE_THEMES[3].mutedType}">Classical GR Limit (w = 0)</text>

  <!-- Bottom Analytical Equation Plaque -->
  <rect x="46" y="752" width="648" height="90" fill="${PLATE_THEMES[3].panelDeep}" stroke="${PLATE_THEMES[3].mutedType}" stroke-width="1.1"/>
  <text x="370" y="780" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.5" font-weight="700" fill="#FFFFFF">H² = (8πG / 3) ρ (1 − ρ / ρ_max)   ·   General w: a(t)/a_min = [1 + (t/t_w)²]^{1/(3(1+w))}</text>
  <text x="370" y="806" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[3].mutedType}">Contracting dust bounce prevents Raychaudhuri focusing and yields exact red matter-bounce tensor tilt</text>
  <text x="370" y="826" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="#FFFFFF">App. E UV Completion · n_s = 0.964, n_T = −0.036, r = 24c_s^3 = 0.0123</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 4 — Dark Pine Green (Klein-Gordon Thawing w(z) + Noether & Einstein)
  // =========================================================================
  {
    id: 4,
    anchorId: 'fig-4',
    chapterAnchor: 'chapter-7',
    afterSubsectionAnchor: 'sec-7-1',
    title: 'Numerical Klein–Gordon Thawing Dark-Energy Trajectory w(z) Across z ∈ [0, 3] vs. ΛCDM',
    caption:
      'Figure 4. Linear-scale plot of the numerically integrated PNGB Klein–Gordon thawing dark-energy trajectory w(z) across redshift z ∈ [0, 3] (θ_i = 1.95 rad, f_φ = M̄_Pl = 2.435 × 10¹⁸ GeV, m_DE ≈ 1.30 H_0 ≈ 1.94 × 10⁻³³ eV), obeying early freezing 1 + w ∝ (1 + z)⁻³ and thawing to w_0 = −0.908 today with CPL tangent w_a = −0.177 < 0 while strictly satisfying w(z) ≥ −1 (falsified by P3 if DESI phantom crossing w_a < −0.4 persists >3σ).',
    isSchematic: false,
    bgHex: PLATE_THEMES[4].bgBase,
    borderHex: PLATE_THEMES[4].mutedLine,
    mutedHex: PLATE_THEMES[4].mutedType,
    shadeLabel: `${PLATE_THEMES[4].family} · ${PLATE_THEMES[4].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Numerical Klein-Gordon thawing dark energy equation of state w(z)">
  <defs>${buildPlateDefs('f4', PLATE_THEMES[4])}</defs>
  ${buildPlateFrame(
    'f4',
    PLATE_THEMES[4],
    'CHAPTER 7 · NUMERICAL KLEIN–GORDON ODE · PNGB THAWING DARK ENERGY',
    'NON-PHANTOM EQUATION OF STATE w(z)',
    `θ_i = 1.95 RAD · w_0 = ${THAW_DATA.w0.toFixed(3)} · w_a = ${THAW_DATA.wA.toFixed(3)} · f_φ = M̄_Pl = 2.435 × 10¹⁸ GeV`,
    'FIG. 4 · SECTION 7.1 · CANONICAL PNGB TRAJECTORY VS. ΛCDM &amp; PHANTOM BOUND'
  )}

  <!-- Top Portraits Flanking PNGB Cosine Potential Astrolabe -->
  ${drawDegreeMedallion(370, 222, 64, 'f4', PLATE_THEMES[4])}
  <path d="M 326 244 Q 348 184 370 244 Q 392 184 414 244" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
  <circle cx="394" cy="212" r="4.5" fill="#FFFFFF"/>
  <text x="370" y="302" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="${PLATE_THEMES[4].mutedType}">V(φ) = V_0 [1 − cos(φ/f_φ)]</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f4',
    theme: PLATE_THEMES[4],
    nameLabel: 'E. NOETHER',
    roleMutedLabel: 'GLOBAL U(1) SHIFT SYMMETRY',
    labelYOffset: 84
  })}
  ${drawEngravedProfilePortrait({
    cx: 582,
    cy: 214,
    scale: 1.0,
    facing: 'left',
    uid: 'f4',
    theme: PLATE_THEMES[4],
    beard: true,
    nameLabel: 'A. EINSTEIN',
    roleMutedLabel: 'COSMOLOGICAL CONSTANT ΛCDM',
    labelYOffset: 84
  })}

  <!-- Main Plot Stage -->
  <rect x="46" y="336" width="648" height="398" fill="${PLATE_THEMES[4].panelFill}" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="370" y="362" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="14" font-weight="700" fill="#FFFFFF">RK2 NUMERICAL INTEGRATION ACROSS REDSHIFT z ∈ [0, 3]</text>
  <text x="370" y="379" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[4].mutedType}">EARLY FREEZING 1 + w ∝ (1 + z)^{−3} · THAWING TODAY TO w_0 = −0.908</text>

  <rect x="116" y="398" width="558" height="240" fill="${PLATE_THEMES[4].panelDeep}" stroke="#FFFFFF" stroke-width="1.1"/>
  <!-- Cross-hatched forbidden phantom zone below w = -1.00 -->
  <rect x="116" y="${THAW_DATA.yAtW(-1.00).toFixed(1)}" width="558" height="${(638 - THAW_DATA.yAtW(-1.00)).toFixed(1)}" fill="url(#f4-dense)" opacity="0.8"/>

  <!-- Gridlines -->
  <line x1="${THAW_DATA.toX(1.0).toFixed(1)}" y1="398" x2="${THAW_DATA.toX(1.0).toFixed(1)}" y2="638" stroke="${PLATE_THEMES[4].mutedLine}" stroke-width="0.9"/>
  <line x1="${THAW_DATA.toX(2.0).toFixed(1)}" y1="398" x2="${THAW_DATA.toX(2.0).toFixed(1)}" y2="638" stroke="${PLATE_THEMES[4].mutedLine}" stroke-width="0.9"/>
  <line x1="116" y1="${THAW_DATA.yAtW(-0.91).toFixed(1)}" x2="674" y2="${THAW_DATA.yAtW(-0.91).toFixed(1)}" stroke="${PLATE_THEMES[4].mutedLine}" stroke-width="0.9"/>
  <line x1="116" y1="${THAW_DATA.yAtW(-0.96).toFixed(1)}" x2="674" y2="${THAW_DATA.yAtW(-0.96).toFixed(1)}" stroke="${PLATE_THEMES[4].mutedLine}" stroke-width="0.9"/>
  <line x1="116" y1="${THAW_DATA.yAtW(-1.00).toFixed(1)}" x2="674" y2="${THAW_DATA.yAtW(-1.00).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="6,4" opacity="0.85"/>

  <text x="106" y="${(THAW_DATA.yAtW(-0.91) + 4).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="${PLATE_THEMES[4].mutedType}">−0.91</text>
  <text x="106" y="${(THAW_DATA.yAtW(-0.96) + 4).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="${PLATE_THEMES[4].mutedType}">−0.96</text>
  <text x="106" y="${(THAW_DATA.yAtW(-1.00) + 4).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10" font-weight="700" fill="#FFFFFF">−1.00 (ΛCDM)</text>
  <text x="58" y="518" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.5" fill="#FFFFFF" transform="rotate(-90 58 518)">w(z)</text>

  <text x="116" y="662" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.5" font-weight="700" fill="#FFFFFF">z = 0</text>
  <text x="302" y="662" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="${PLATE_THEMES[4].mutedType}">z = 1</text>
  <text x="488" y="662" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="${PLATE_THEMES[4].mutedType}">z = 2</text>
  <text x="674" y="662" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="${PLATE_THEMES[4].mutedType}">z = 3</text>
  <text x="395" y="698" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12" fill="#FFFFFF">Cosmological Redshift z</text>

  <!-- Hatched Thawing Margin + Numerical RK2 White Curve -->
  <path d="${THAW_DATA.thawAreaPath}" fill="url(#f4-hatch45)" opacity="0.65"/>
  <path d="${THAW_DATA.curvePath}" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round"/>

  ${THAW_DATA.markers
    .map(
      (m) =>
        `<circle cx="${m.x}" cy="${m.y}" r="4.6" fill="#FFFFFF" stroke="${PLATE_THEMES[4].bgEdge}" stroke-width="1.6"/><text x="${
          m.z === 0 ? m.x + 8 : m.z === 3 ? m.x - 6 : m.x + 4
        }" y="${m.y + (m.z === 0 ? -9 : -11)}" text-anchor="${
          m.z === 0 ? 'start' : m.z === 3 ? 'end' : 'middle'
        }" font-family="'DejaVu Sans Mono', monospace" font-size="10.0" font-weight="700" fill="#FFFFFF">${m.wVal.toFixed(4)}</text>`
    )
    .join('\n  ')}

  <rect x="372" y="408" width="290" height="54" fill="${PLATE_THEMES[4].panelFill}" stroke="#FFFFFF" stroke-width="1.0"/>
  <text x="384" y="430" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">Present Thaw w_0 = −0.908 (w_a = −0.177 &lt; 0)</text>
  <text x="384" y="449" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="${PLATE_THEMES[4].mutedType}">Ghost-free non-phantom: w(z) ≥ −1 across z ≥ 0</text>
  <text x="666" y="${(THAW_DATA.yAtW(-1.00) + 14).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">Phantom regime w &lt; −1 excluded (DESI w_a &lt; −0.4 falsifier)</text>

  <rect x="46" y="752" width="648" height="90" fill="${PLATE_THEMES[4].panelDeep}" stroke="${PLATE_THEMES[4].mutedType}" stroke-width="1.1"/>
  <text x="370" y="780" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">φ″ + 3H φ′ + (V_0 / f_φ) sin(φ / f_φ) = 0   ·   m_DE ≈ 1.30 H_0 ≈ 1.94 × 10⁻³³ eV</text>
  <text x="370" y="806" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[4].mutedType}">Decay constant fixed to reduced Planck scale f_φ = M̄_Pl = 2.435 × 10¹⁸ GeV; coupled DESI DR2 branch reaches w_0 = −0.831</text>
  <text x="370" y="826" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="#FFFFFF">Protocol P3 · SO / LiteBIRD / DESI DR2 Falsifier</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 5 — Dark Slate Gray Blue (Frolov-Hayward Lapse + Hayward/Frolov)
  // =========================================================================
  {
    id: 5,
    anchorId: 'fig-5',
    chapterAnchor: 'chapter-6',
    afterSubsectionAnchor: 'sec-6-3',
    title: 'Regular Frolov–Hayward Black-Hole Radial Lapse Function f(r) and Horizon Merger',
    caption:
      'Figure 5. Exact radial lapse profiles f(r) = 1 − (2GMr²)/(r³ + 2GMℓ₀²) plotted across r/ℓ₀ ∈ [0, 5.5], illustrating the derived UV core scale ℓ₀ = ξ₀ ℓ_Pl obtained by equating K_Hayward(0) = 24/ℓ₀⁴ to K_max = 48/ℓ_Pl⁴ of sector L_UV, which fixes ξ₀ = 2⁻¹/⁴ ≈ 0.8409. Sub-extremal masses (M > M_rem) possess inner (r_−) and outer (r_+) horizons coalescing at r_* = √3 ℓ₀ with vanishing surface gravity κ_± = 0; dynamical back-reaction truncates collapse prior to Cauchy extension.',
    isSchematic: false,
    bgHex: PLATE_THEMES[5].bgBase,
    borderHex: PLATE_THEMES[5].mutedLine,
    mutedHex: PLATE_THEMES[5].mutedType,
    shadeLabel: `${PLATE_THEMES[5].family} · ${PLATE_THEMES[5].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Regular Frolov-Hayward lapse function f(r)">
  <defs>${buildPlateDefs('f5', PLATE_THEMES[5])}</defs>
  ${buildPlateFrame(
    'f5',
    PLATE_THEMES[5],
    'CHAPTER 6 · ANALYTICAL METRIC PROFILE · REGULAR BLACK-HOLE HORIZON MERGER',
    'FROLOV–HAYWARD CORE &amp; EXTREMAL HORIZONS',
    'f(r) = 1 − (2GMr²)/(r³ + 2GMℓ₀²) · ξ_0 = 2^{−1/4} ≈ 0.8409 · r_* = √3 ℓ_0',
    'FIG. 5 · SECTION 6.3 · DE SITTER CORE BOUND K_max = 48/ℓ_Pl⁴'
  )}

  <!-- Top Engraved Portraits Flanking Concentric Horizon Cutaway -->
  ${drawDegreeMedallion(370, 222, 66, 'f5', PLATE_THEMES[5])}
  <circle cx="370" cy="222" r="46" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="4,3"/>
  <circle cx="370" cy="222" r="24" fill="url(#f5-dense)" stroke="#FFFFFF" stroke-width="1.5"/>
  <text x="370" y="226" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">f(0)=1</text>
  <text x="370" y="304" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="${PLATE_THEMES[5].mutedType}">HORIZONS r_− &amp; r_+ → r_* = √3 ℓ_0</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f5',
    theme: PLATE_THEMES[5],
    beard: true,
    nameLabel: 'V. P. FROLOV',
    roleMutedLabel: 'CLOSED APPARENT HORIZONS',
    labelYOffset: 84
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f5',
    theme: PLATE_THEMES[5],
    glasses: true,
    nameLabel: 'S. A. HAYWARD',
    roleMutedLabel: 'NON-SINGULAR SPACETIME',
    labelYOffset: 84
  })}

  <!-- Main Metric Plot Stage -->
  <rect x="46" y="336" width="648" height="398" fill="${PLATE_THEMES[5].panelFill}" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="370" y="362" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="14" font-weight="700" fill="#FFFFFF">RADIAL LAPSE PROFILES f(r) ACROSS r / ℓ_0 ∈ [0, 5.5]</text>
  <text x="370" y="379" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[5].mutedType}">K_Hayward(0) = 24/ℓ₀⁴ = 48/ℓ_Pl⁴  ⇒  ℓ_0 = 2^{−1/4} ℓ_Pl  (NO SINGULARITY)</text>

  <rect x="104" y="398" width="572" height="252" fill="${PLATE_THEMES[5].panelDeep}" stroke="#FFFFFF" stroke-width="1.1"/>
  <!-- Cross-hatched regular de Sitter core band -->
  <rect x="104" y="398" width="66" height="252" fill="url(#f5-hatch45)" opacity="0.65"/>

  <line x1="${HAYWARD_DATA.toX(1).toFixed(1)}" y1="398" x2="${HAYWARD_DATA.toX(1).toFixed(1)}" y2="650" stroke="${PLATE_THEMES[5].mutedLine}" stroke-width="0.9"/>
  <line x1="${HAYWARD_DATA.toX(2).toFixed(1)}" y1="398" x2="${HAYWARD_DATA.toX(2).toFixed(1)}" y2="650" stroke="${PLATE_THEMES[5].mutedLine}" stroke-width="0.9"/>
  <line x1="${HAYWARD_DATA.toX(3).toFixed(1)}" y1="398" x2="${HAYWARD_DATA.toX(3).toFixed(1)}" y2="650" stroke="${PLATE_THEMES[5].mutedLine}" stroke-width="0.9"/>
  <line x1="${HAYWARD_DATA.toX(4).toFixed(1)}" y1="398" x2="${HAYWARD_DATA.toX(4).toFixed(1)}" y2="650" stroke="${PLATE_THEMES[5].mutedLine}" stroke-width="0.9"/>
  <line x1="${HAYWARD_DATA.toX(5).toFixed(1)}" y1="398" x2="${HAYWARD_DATA.toX(5).toFixed(1)}" y2="650" stroke="${PLATE_THEMES[5].mutedLine}" stroke-width="0.9"/>
  <line x1="104" y1="${HAYWARD_DATA.toY(1).toFixed(1)}" x2="676" y2="${HAYWARD_DATA.toY(1).toFixed(1)}" stroke="${PLATE_THEMES[5].mutedType}" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="104" y1="${HAYWARD_DATA.toY(0).toFixed(1)}" x2="676" y2="${HAYWARD_DATA.toY(0).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.3" opacity="0.82"/>

  <!-- Cross-hatched Trapped Interior Pocket -->
  <path d="${HAYWARD_DATA.subTrappedAreaPath}" fill="url(#f5-dense)" opacity="0.9"/>
  <text x="${((HAYWARD_DATA.rMinusX + HAYWARD_DATA.rPlusX) / 2).toFixed(1)}" y="${(HAYWARD_DATA.toY(0) + 18).toFixed(1)}" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="#FFFFFF">Trapped region (r_− &lt; r &lt; r_+)</text>

  <text x="94" y="${(HAYWARD_DATA.toY(1) + 4).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">f = +1.0</text>
  <text x="94" y="${(HAYWARD_DATA.toY(0) + 4).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">f = 0.0</text>
  <text x="94" y="${(HAYWARD_DATA.toY(-0.5) + 4).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="${PLATE_THEMES[5].mutedType}">−0.5</text>

  <text x="${HAYWARD_DATA.toX(0).toFixed(1)}" y="668" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[5].mutedType}">0</text>
  <text x="${HAYWARD_DATA.toX(1).toFixed(1)}" y="668" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[5].mutedType}">1</text>
  <text x="${HAYWARD_DATA.toX(2).toFixed(1)}" y="668" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[5].mutedType}">2</text>
  <text x="${HAYWARD_DATA.toX(3).toFixed(1)}" y="668" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[5].mutedType}">3</text>
  <text x="${HAYWARD_DATA.toX(4).toFixed(1)}" y="668" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[5].mutedType}">4</text>
  <text x="${HAYWARD_DATA.toX(5).toFixed(1)}" y="668" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10" fill="${PLATE_THEMES[5].mutedType}">5</text>
  <text x="390" y="704" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12" fill="#FFFFFF">Radial Coordinate r / ℓ_0</text>

  <!-- Monochrome Copperplate Curves (Distinguished by Weight & Dash) -->
  <path d="${HAYWARD_DATA.schwarzschildPath}" fill="none" stroke="${PLATE_THEMES[5].mutedType}" stroke-width="1.8" stroke-dasharray="5,4"/>
  <path d="${HAYWARD_DATA.subExtremalPath}" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-dasharray="2,2" opacity="0.88"/>
  <path d="${HAYWARD_DATA.extremalPath}" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round"/>

  <circle cx="${HAYWARD_DATA.rMinusX}" cy="${HAYWARD_DATA.toY(0).toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="${PLATE_THEMES[5].bgEdge}" stroke-width="1.5"/>
  <text x="${HAYWARD_DATA.rMinusX - 8}" y="${(HAYWARD_DATA.toY(0) - 9).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.6" font-weight="700" fill="#FFFFFF">r_−</text>

  <circle cx="${HAYWARD_DATA.rPlusX}" cy="${HAYWARD_DATA.toY(0).toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="${PLATE_THEMES[5].bgEdge}" stroke-width="1.5"/>
  <text x="${HAYWARD_DATA.rPlusX + 9}" y="${(HAYWARD_DATA.toY(0) + 16).toFixed(1)}" text-anchor="start" font-family="'DejaVu Sans Mono', monospace" font-size="10.6" font-weight="700" fill="#FFFFFF">r_+</text>

  <circle cx="${HAYWARD_DATA.rStarX}" cy="${HAYWARD_DATA.toY(0).toFixed(1)}" r="5.4" fill="#FFFFFF" stroke="${PLATE_THEMES[5].bgEdge}" stroke-width="1.7"/>
  <line x1="${HAYWARD_DATA.rStarX}" y1="490" x2="${HAYWARD_DATA.rStarX}" y2="${(HAYWARD_DATA.toY(0) - 7).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="${HAYWARD_DATA.rStarX}" y="482" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">r_* = √3 ℓ_0 (κ_± = 0)</text>
  <text x="114" y="${(HAYWARD_DATA.toY(1) - 8).toFixed(1)}" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">Regular de Sitter Core f(0) = 1</text>

  <rect x="372" y="550" width="292" height="82" fill="${PLATE_THEMES[5].panelFill}" stroke="#FFFFFF" stroke-width="1.0"/>
  <line x1="384" y1="570" x2="412" y2="570" stroke="#FFFFFF" stroke-width="3.0"/>
  <text x="420" y="574" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" font-weight="700" fill="#FFFFFF">M = M_rem (Extremal Zero-T_H Core)</text>
  <line x1="384" y1="592" x2="412" y2="592" stroke="#FFFFFF" stroke-width="2.1" stroke-dasharray="2,2"/>
  <text x="420" y="596" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">M &gt; M_rem (GM/ℓ₀ = 2.0: r_− &amp; r_+)</text>
  <line x1="384" y1="614" x2="412" y2="614" stroke="${PLATE_THEMES[5].mutedType}" stroke-width="1.8" stroke-dasharray="5,4"/>
  <text x="420" y="618" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[5].mutedType}">Schwarzschild (Divergent r → 0)</text>

  <rect x="46" y="752" width="648" height="90" fill="${PLATE_THEMES[5].panelDeep}" stroke="${PLATE_THEMES[5].mutedType}" stroke-width="1.1"/>
  <text x="370" y="780" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">f(r) = 1 − (2GMr²)/(r³ + 2GMℓ₀²)   ·   M_rem = (3√3 / 4) 2^{−1/4} M_Pl ≈ 1.092 M_Pl</text>
  <text x="370" y="806" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[5].mutedType}">Kerr–Hayward ring core curvature bounded by K(0, π/2) ≤ 48/ℓ_Pl⁴; inner surface gravity obeys max κ_− ℓ_0 = 0.9294 &lt; 1</text>
  <text x="370" y="826" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="#FFFFFF">App. E &amp; App. L · Axisymmetric Kerr–Hayward Horizon Stability</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 6 — Dark Red (Penrose Conformal Diagram + Penrose & Hawking)
  // =========================================================================
  {
    id: 6,
    anchorId: 'fig-6',
    chapterAnchor: 'chapter-6',
    afterSubsectionAnchor: 'sec-6-4',
    title: 'Penrose Conformal Diagram of a Regular Evaporating Black Hole With Extremal Remnant',
    caption:
      'Figure 6. True 45° Penrose conformal causal diagram illustrating non-singular collapse and unitary evaporation: a regular timelike core at r = 0 supports outer apparent and dynamical horizons enclosing an interior Quantum Extremal Island that bounds remnant entropy S_rem ≤ 3π/√2 ≈ 6.66 nats (under derived ξ_0 = 2⁻¹/⁴) while preserving the Generalized Second Law conditional on the Quantum Focusing Conjecture / QNEC before coalescing into a zero-temperature extremal remnant approaching i⁺.',
    isSchematic: true,
    bgHex: PLATE_THEMES[6].bgBase,
    borderHex: PLATE_THEMES[6].mutedLine,
    mutedHex: PLATE_THEMES[6].mutedType,
    shadeLabel: `${PLATE_THEMES[6].family} · ${PLATE_THEMES[6].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Penrose conformal diagram of a regular evaporating black hole">
  <defs>${buildPlateDefs('f6', PLATE_THEMES[6])}</defs>
  ${buildPlateFrame(
    'f6',
    PLATE_THEMES[6],
    'CHAPTER 6 · CONFORMAL CAUSAL STRUCTURE (45° NULL RAYS)',
    'REGULAR EVAPORATING REMNANT PENROSE WEDGE',
    'TIMELIKE CORE r = 0 · QUANTUM EXTREMAL ISLAND · CONDITIONAL QFC–GSL',
    'FIG. 6 · SECTION 6.4 · UNITARY EVAPORATION TO EXTREMAL ASYMPTOTE i⁺'
  )}

  <!-- Top Engraved Portraits Flanking Conformal Null Cross -->
  ${drawDegreeMedallion(370, 222, 62, 'f6', PLATE_THEMES[6])}
  <polygon points="370,174 416,222 370,270 324,222" fill="url(#f6-cross)" stroke="#FFFFFF" stroke-width="1.5"/>
  <line x1="336" y1="188" x2="404" y2="256" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="3,2"/>
  <line x1="404" y1="188" x2="336" y2="256" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="3,2"/>
  <text x="370" y="302" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="${PLATE_THEMES[6].mutedType}">45° NULL CONES &amp; CONFORMAL COMPACTIFICATION</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f6',
    theme: PLATE_THEMES[6],
    glasses: true,
    nameLabel: 'R. PENROSE',
    roleMutedLabel: 'CONFORMAL BOUNDARIES (1964)',
    labelYOffset: 84
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f6',
    theme: PLATE_THEMES[6],
    glasses: true,
    nameLabel: 'S. W. HAWKING',
    roleMutedLabel: 'BLACK HOLE EVAPORATION (1975)',
    labelYOffset: 84
  })}

  <!-- Main Penrose Wedge + Invariants Stage -->
  <rect x="46" y="336" width="648" height="398" fill="${PLATE_THEMES[6].panelFill}" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="200" y="364" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13" font-weight="700" fill="#FFFFFF">I. CONFORMAL WEDGE (45° NULL)</text>
  <text x="518" y="364" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13" font-weight="700" fill="#FFFFFF">II. CAUSAL &amp; UNITARITY INVARIANTS</text>
  <line x1="340" y1="350" x2="340" y2="720" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="1.0"/>

  <!-- Conformal Wedge: (132, 686) -> (294, 524) -> (132, 362) Wait y=686-362=324, 162 half -> x=132+162=294 -->
  <polygon points="132,686 294,524 132,380" fill="${PLATE_THEMES[6].panelDeep}"/>
  <polygon points="132,686 294,524 132,380" fill="url(#f6-hatch45)" opacity="0.4"/>
  <path d="M 132 686 Q 214 524 132 380" fill="none" stroke="${PLATE_THEMES[6].mutedType}" stroke-width="0.9" stroke-dasharray="2,3"/>
  <path d="M 132 686 Q 256 524 132 380" fill="none" stroke="${PLATE_THEMES[6].mutedType}" stroke-width="0.9" stroke-dasharray="2,3"/>
  <path d="M 132 524 Q 213 524 294 524" fill="none" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.9"/>

  <!-- Regular r = 0 Timelike Core -->
  <line x1="132" y1="380" x2="132" y2="686" stroke="#FFFFFF" stroke-width="3.6"/>
  <text x="120" y="520" text-anchor="end" font-family="'DejaVu Serif', Georgia, serif" font-size="11.2" font-weight="700" fill="#FFFFFF">Regular r = 0</text>
  <text x="120" y="536" text-anchor="end" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[6].mutedType}">timelike core</text>

  <!-- Null Inf Boundaries -->
  <line x1="132" y1="686" x2="294" y2="524" stroke="#FFFFFF" stroke-width="1.9"/>
  <line x1="294" y1="524" x2="132" y2="380" stroke="#FFFFFF" stroke-width="1.9"/>
  <text x="234" y="618" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" fill="#FFFFFF">ℐ⁻ (Past null ∞)</text>
  <text x="234" y="446" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" fill="#FFFFFF">ℐ⁺ (Future null ∞)</text>

  <circle cx="132" cy="686" r="4.5" fill="#FFFFFF" stroke="${PLATE_THEMES[6].bgEdge}" stroke-width="1.4"/>
  <text x="142" y="694" font-family="'DejaVu Serif', Georgia, serif" font-size="11.5" fill="#FFFFFF">i⁻</text>
  <circle cx="294" cy="524" r="4.5" fill="#FFFFFF" stroke="${PLATE_THEMES[6].bgEdge}" stroke-width="1.4"/>
  <text x="302" y="528" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.5" fill="#FFFFFF">i⁰</text>
  <circle cx="132" cy="380" r="4.5" fill="#FFFFFF" stroke="${PLATE_THEMES[6].bgEdge}" stroke-width="1.4"/>
  <text x="142" y="386" font-family="'DejaVu Sans', Arial, sans-serif" font-size="11.0" font-weight="700" fill="#FFFFFF">i⁺ (Remnant asymptote)</text>

  <!-- Infalling 45° Null Shell -->
  <line x1="234" y1="584" x2="136" y2="486" stroke="#FFFFFF" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#f6-arrow)"/>
  <text x="140" y="558" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">45° Infalling</text>
  <text x="140" y="571" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.5" fill="${PLATE_THEMES[6].mutedType}">null shell</text>

  <!-- Cross-Hatched QES Island -->
  <path d="M 132 482 C 192 508, 210 474, 186 448 C 168 428, 146 418, 132 414 Z" fill="url(#f6-dense)" stroke="#FFFFFF" stroke-width="2.0"/>
  <text x="142" y="464" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">QES</text>
  <text x="142" y="477" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="${PLATE_THEMES[6].mutedType}">Island</text>

  <!-- Hawking Radiation Outgoing Rays -->
  <line x1="168" y1="468" x2="218" y2="418" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#f6-arrow)"/>
  <line x1="184" y1="452" x2="232" y2="404" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#f6-arrow)"/>
  <text x="234" y="408" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" font-weight="700" fill="#FFFFFF">Hawking quanta</text>

  <!-- Right Ledger Inside Main Stage -->
  <rect x="356" y="384" width="322" height="328" fill="${PLATE_THEMES[6].panelDeep}" stroke="${PLATE_THEMES[6].mutedType}" stroke-width="1.0"/>
  <text x="372" y="418" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.8" font-weight="700" fill="#FFFFFF">1. Postulate I holds on outer r &gt; r_+ domains</text>
  <line x1="372" y1="432" x2="662" y2="432" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.7"/>
  <text x="372" y="458" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.6" fill="#FFFFFF">2. QES Island bounds S_rem ≤ 6.66 nats</text>
  <text x="386" y="476" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="${PLATE_THEMES[6].mutedType}">(ξ_0 = 2^{−1/4}; conditional QFC–GSL)</text>
  <line x1="372" y1="490" x2="662" y2="490" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.7"/>
  <text x="372" y="518" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.6" font-weight="700" fill="#FFFFFF">3. Remnant M_rem = (3√3/4)(ℓ_0 c^2 / G)</text>
  <text x="386" y="536" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" fill="${PLATE_THEMES[6].mutedType}">≈ 2.38×10^{−8} kg (Planckian asymptote)</text>
  <line x1="372" y1="550" x2="662" y2="550" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.7"/>
  <text x="372" y="578" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.6" fill="#FFFFFF">4. Dynamical evaporation r_± → r_* truncates</text>
  <text x="386" y="596" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[6].mutedType}">spacetime prior to Cauchy extension.</text>
  <line x1="372" y1="610" x2="662" y2="610" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.7"/>
  <text x="372" y="638" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.6" font-weight="700" fill="#FFFFFF">5. Outgoing 45° quanta carry entanglement</text>
  <text x="386" y="656" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[6].mutedType}">to ℐ⁺ preserving unitary Page recovery.</text>
  <text x="372" y="694" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">Axisymmetric Kerr/RN κ_− ℓ_0 &lt; 1 &amp; Gain 0.2048 &lt; 1</text>

  <!-- Bottom Equation Bar -->
  <rect x="46" y="752" width="648" height="90" fill="${PLATE_THEMES[6].panelDeep}" stroke="${PLATE_THEMES[6].mutedType}" stroke-width="1.1"/>
  <text x="370" y="782" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">S_rem ≤ 3π / √2 ≈ 6.66 nats   ·   κ_− → 0 Eliminates Mass-Inflation Instability</text>
  <text x="370" y="810" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[6].mutedType}">Evaporation converges cleanly onto a stable extremal Hayward core without naked Cauchy singularities</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 7 — Dark Orange (2:1 Lissajous + Optical Metrologist & Astronomer)
  // =========================================================================
  {
    id: 7,
    anchorId: 'fig-7',
    chapterAnchor: 'chapter-7',
    afterSubsectionAnchor: 'sec-7-2',
    title: '2:1 Lissajous Phase Portrait Between Dual-Clock Differential and PTA Monopole Modes',
    caption:
      'Figure 7. Exact parametric 2:1 Lissajous figure-8 phase portrait generated by input underdamped holonomy ULDM phase φ_osc (m_osc = h f_clock / c² ≈ 2.65 × 10⁻²³ eV, sub-dominant halo fraction f_DM ≤ 0.02 with λ_dB ≈ 2.07 kpc, ε₀ ≈ 1.4 × 10⁻¹⁸): differential ⁸⁷Sr/¹⁷¹Yb optical clock modulation x(t) = sin(ωt/2) at f_clock = 6.4 nHz against isotropic Y_{00} monopole pulsar-timing strain y(t) = sin(ωt) at f_PTA = 2f_clock = 12.8 nHz (a 2:1 signature shared generically by quadratically coupled ULDM). Accounting for realistic clock flicker/drift noise plus steep PTA red noise S_red ∝ f⁻¹³/³, 5-yr (1.01 cycles, Δf = 6.34 nHz) and 15-yr (3.03 cycles) joint Cramér–Rao ratio uncertainties are 2.00 ± 0.25 and 2.00 ± 0.08.',
    isSchematic: false,
    bgHex: PLATE_THEMES[7].bgBase,
    borderHex: PLATE_THEMES[7].mutedLine,
    mutedHex: PLATE_THEMES[7].mutedType,
    shadeLabel: `${PLATE_THEMES[7].family} · ${PLATE_THEMES[7].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="2:1 Lissajous harmonic phase portrait">
  <defs>${buildPlateDefs('f7', PLATE_THEMES[7])}</defs>
  ${buildPlateFrame(
    'f7',
    PLATE_THEMES[7],
    'CHAPTER 7 · ANALYTICAL PHASE PORTRAIT · 2:1 MONOPOLE LOCK',
    'DUAL-CLOCK VS. PTA MONOPOLE LISSAJOUS',
    'f_PTA = 2·f_clock = 12.8 nHz · m_osc ≈ 2.65×10^{−23} eV · f_DM ≤ 0.02 (λ_dB ≈ 2.07 kpc)',
    'FIG. 7 · SECTION 7.2 · DUAL ^{87}Sr/^{171}Yb CLOCK &amp; IPTA MONOPOLE CONCORDANCE'
  )}

  <!-- Top Portraits Flanking Pulsar-Clock Harmonic Sphere -->
  ${drawDegreeMedallion(370, 222, 64, 'f7', PLATE_THEMES[7])}
  <ellipse cx="370" cy="222" rx="48" ry="18" fill="none" stroke="#FFFFFF" stroke-width="1.3" transform="rotate(30 370 222)"/>
  <ellipse cx="370" cy="222" rx="48" ry="18" fill="none" stroke="#FFFFFF" stroke-width="1.3" transform="rotate(-30 370 222)"/>
  <circle cx="370" cy="222" r="7" fill="#FFFFFF"/>
  <text x="370" y="302" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="${PLATE_THEMES[7].mutedType}">QUADRATIC ULDM 2:1 LOCK</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f7',
    theme: PLATE_THEMES[7],
    glasses: true,
    opticalRays: true,
    nameLabel: 'CLOCK METROLOGIST',
    roleMutedLabel: 'f_clock = 6.4 nHz (^{87}Sr/^{171}Yb)',
    labelYOffset: 84
  })}
  ${drawEngravedProfilePortrait({
    cx: 582,
    cy: 214,
    scale: 1.0,
    facing: 'left',
    uid: 'f7',
    theme: PLATE_THEMES[7],
    beard: true,
    opticalRays: true,
    nameLabel: 'PULSAR ASTRONOMER',
    roleMutedLabel: 'Y_{00} MONOPOLE (12.8 nHz)',
    labelYOffset: 84
  })}

  <!-- Main Analytical Phase Portrait Stage -->
  <rect x="46" y="336" width="648" height="398" fill="${PLATE_THEMES[7].panelFill}" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="236" y="366" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.5" font-weight="700" fill="#FFFFFF">I. EXACT 2:1 PHASE ORBIT</text>
  <text x="536" y="366" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.5" font-weight="700" fill="#FFFFFF">II. JOINT RED-NOISE BUDGET</text>

  <!-- Lissajous Plot Box (center 236, 486; width 268, height 232) -->
  <rect x="102" y="382" width="268" height="218" fill="${PLATE_THEMES[7].panelDeep}" stroke="#FFFFFF" stroke-width="1.1"/>
  <circle cx="236" cy="491" r="96" fill="url(#f7-cross)" opacity="0.52"/>
  <line x1="169" y1="382" x2="169" y2="600" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <line x1="303" y1="382" x2="303" y2="600" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <line x1="102" y1="436" x2="370" y2="436" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <line x1="102" y1="546" x2="370" y2="546" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <line x1="90" y1="486" x2="382" y2="486" stroke="#FFFFFF" stroke-width="1.1" opacity="0.68"/>
  <line x1="236" y1="374" x2="236" y2="608" stroke="#FFFFFF" stroke-width="1.1" opacity="0.68"/>

  <!-- Exact Lissajous Envelope + Figure-8 Orbit -->
  <path d="${LISSAJOUS_OUTER}" fill="none" stroke="${PLATE_THEMES[7].mutedType}" stroke-width="1.1" stroke-dasharray="3,3"/>
  <path d="${LISSAJOUS_INNER}" fill="none" stroke="${PLATE_THEMES[7].mutedType}" stroke-width="1.1" stroke-dasharray="3,3"/>
  <path d="${LISSAJOUS_PATH}" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linejoin="round"/>
  <circle cx="236" cy="486" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[7].bgEdge}" stroke-width="1.5"/>
  <polygon points="318,384 329,388 320,395" fill="#FFFFFF"/>
  <polygon points="154,588 143,584 152,577" fill="#FFFFFF"/>

  <text x="236" y="630" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Dual-clock diff. x(t) = sin(ωt/2), f_clock = 6.4 nHz</text>
  <text x="64" y="491" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF" transform="rotate(-90 64 491)">PTA Y_{00} monopole y(t) = sin(ωt)</text>
  <text x="82" y="491" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[7].mutedType}" transform="rotate(-90 82 491)">f_PTA = 12.8 nHz</text>

  <!-- Right Joint Red-Noise Budget Tablet -->
  <rect x="394" y="382" width="286" height="310" fill="${PLATE_THEMES[7].panelDeep}" stroke="${PLATE_THEMES[7].mutedType}" stroke-width="1.0"/>
  <rect x="398" y="386" width="278" height="24" fill="url(#f7-cross)" opacity="0.65"/>
  <text x="537" y="402" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">Input ULDM φ_osc &amp; Joint Red-Noise Budget</text>
  <text x="410" y="434" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">□ h̄_μν = 16πG (δT_μν + δI_μν[δφ_osc^2])</text>
  <text x="410" y="458" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[7].mutedType}">m_osc ≈ 2.65×10^{−23} eV; f_DM ≤ 0.02</text>
  <text x="410" y="482" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">Amplitude: ε_0 ≈ 1.4×10^{−18} (P1 clock)</text>
  <line x1="410" y1="498" x2="664" y2="498" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <text x="410" y="524" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">Joint Clock + PTA Red-Noise Cramér–Rao:</text>
  <text x="410" y="550" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• Isotropic Y_{00} monopole (12.8 nHz)</text>
  <text x="410" y="576" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[7].mutedType}">• 5 yr (1.01 cyc, Δf = 6.34 nHz): 2.00 ± 0.25</text>
  <text x="410" y="602" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" font-weight="700" fill="#FFFFFF">• 15 yr (3.03 cyc, Δf = 2.11 nHz): 2.00 ± 0.08</text>
  <text x="422" y="622" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="${PLATE_THEMES[7].mutedType}">Joint Dual-Instrument SNR 25.1</text>
  <text x="410" y="652" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Dual ^{87}Sr/^{171}Yb clock drift + S_red ∝ f^{−13/3}</text>
  <text x="410" y="674" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="${PLATE_THEMES[7].mutedType}">TT(BIPM) / DE440 Timing Reference [106]</text>

  <!-- Bottom Equation Bar -->
  <rect x="46" y="752" width="648" height="90" fill="${PLATE_THEMES[7].panelDeep}" stroke="${PLATE_THEMES[7].mutedType}" stroke-width="1.1"/>
  <text x="370" y="782" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">Quadratic Holonomy Coupling  ⇒  f_PTA / f_clock = 2.00 ± 0.08 (15-yr Joint Budget)</text>
  <text x="370" y="810" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[7].mutedType}">Monopole Y_{00} correlation distinguishes IGRT holonomy ULDM cleanly from Hellings–Downs GW quadrupole background</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 8 — Atlantic Sapphire Blue (Six Protocols P1–P6 + Central Observer)
  // =========================================================================
  {
    id: 8,
    anchorId: 'fig-8',
    chapterAnchor: 'chapter-7',
    afterSubsectionAnchor: 'sec-7-3',
    title: 'Overview of the Six Non-Null Observational & Laboratory Protocols (P1–P6)',
    caption:
      'Figure 8. Experimental roadmap summarizing non-null Protocols P1–P6 across IPTA and dual ⁸⁷Sr/¹⁷¹Yb optical lattice clocks (P1), 10⁻¹⁴ kg levitated silica nanosphere (R_0 = 1.028 μm) & 10m VLBAI interferometry (P2), Simons Observatory, LiteBIRD & DESI DR2 (P3), LVK O5 / CE / ET gravitational-wave ringdowns (P4), CANNEX / Eöt-Wash Chameleon force-gradient metrology (P5), and HL-LHC scalar portal & outer-heliosphere tracking (P6), complemented by the Core Time Mechanism Falsifier (Eq. 4.1 via P1).',
    isSchematic: true,
    bgHex: PLATE_THEMES[8].bgBase,
    borderHex: PLATE_THEMES[8].mutedLine,
    mutedHex: PLATE_THEMES[8].mutedType,
    shadeLabel: `${PLATE_THEMES[8].family} · ${PLATE_THEMES[8].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Six experimental and observational falsification protocols schematic">
  <defs>${buildPlateDefs('f8', PLATE_THEMES[8])}</defs>
  ${buildPlateFrame(
    'f8',
    PLATE_THEMES[8],
    'CHAPTER 7 · EXPERIMENTAL ROADMAP · 2026–2041 FALSIFICATION SUITE',
    'SIX NON-NULL OBSERVATIONAL PROTOCOLS (P1–P6)',
    'COMPANION PAPER II PHENOMENOLOGY · STATISTICALLY INDEPENDENT CHANNELS',
    'FIG. 8 · SECTION 7.3 · JOINT EXPERIMENTAL &amp; COSMOLOGICAL TEST CRUCIBLE'
  )}

  <!-- Top Central Human Experimentalist Face Inside 6-Spoke Astrolabe -->
  ${drawDegreeMedallion(370, 212, 68, 'f8', PLATE_THEMES[8])}
  <line x1="254" y1="212" x2="302" y2="212" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="438" y1="212" x2="486" y2="212" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="160" y="206" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="#FFFFFF">P1 · P3 · P5</text>
  <text x="160" y="222" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="${PLATE_THEMES[8].mutedType}">TIMING / COSMO / FORCE</text>
  <text x="580" y="206" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="#FFFFFF">P2 · P4 · P6</text>
  <text x="580" y="222" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="${PLATE_THEMES[8].mutedType}">NANOSPHERE / GW / COLLIDER</text>
  ${drawEngravedThreeQuarterPortrait({
    cx: 370,
    cy: 208,
    scale: 0.88,
    uid: 'f8',
    theme: PLATE_THEMES[8],
    glasses: true,
    nameLabel: 'EXPERIMENTAL METROLOGIST',
    roleMutedLabel: '2026–2041 BLIND PROTOCOL ARRAY',
    labelYOffset: 88
  })}

  <!-- 2x3 Cross-Hatched Protocol Cards -->
  <!-- P1 -->
  <rect x="44" y="318" width="318" height="146" fill="${PLATE_THEMES[8].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="48" y="322" width="310" height="24" fill="url(#f8-cross)" stroke="${PLATE_THEMES[8].mutedLine}" stroke-width="0.8"/>
  <text x="60" y="338" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P1: IPTA + ^{87}Sr/^{171}Yb Clocks</text>
  <text x="348" y="338" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">SNR 25.1</text>
  <text x="60" y="366" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Test: 2:1 lock (f_PTA = 2 f_clock = 12.8 nHz)</text>
  <text x="60" y="388" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Signal: Y_{00} monopole; m_osc = 2.65×10^{−23} eV</text>
  <text x="60" y="410" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">Bound: f_DM ≤ 0.02; 2.00 ± 0.25 (5y) / ±0.08 (15y)</text>
  <text x="60" y="438" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">2026–2040: TT(BIPM)/DE440; ε_0 ≈ 1.4×10^{−18}</text>

  <!-- P2 -->
  <rect x="378" y="318" width="318" height="146" fill="${PLATE_THEMES[8].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="382" y="322" width="310" height="24" fill="url(#f8-cross)" stroke="${PLATE_THEMES[8].mutedLine}" stroke-width="0.8"/>
  <text x="394" y="338" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P2: 10^{−14} kg Nanospheres &amp; VLBAI</text>
  <text x="682" y="338" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">SNR 23.5</text>
  <text x="394" y="366" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Test: Γ_Araki = (κ_ψ/κ_0) Γ_DP (DP overlap)</text>
  <text x="394" y="388" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Target: R_0 = 1.028 μm SiO_2; Δx = 180 nm</text>
  <text x="394" y="410" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">Rate: Γ_Araki = 1.18 s^{−1} (η_Araki = 4/3)</text>
  <text x="394" y="438" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Falsifier: Γ_Araki &lt; 0.05 s^{−1} (2030–2038)</text>

  <!-- P3 -->
  <rect x="44" y="476" width="318" height="146" fill="${PLATE_THEMES[8].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="48" y="480" width="310" height="24" fill="url(#f8-cross)" stroke="${PLATE_THEMES[8].mutedLine}" stroke-width="0.8"/>
  <text x="60" y="496" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P3: SO / LiteBIRD / DESI DR2</text>
  <text x="348" y="496" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">SNR 12.3</text>
  <text x="60" y="524" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Bounce: n_s = 0.964; red n_T = −0.036</text>
  <text x="60" y="546" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Tensor/NG: r = 24c_s^3 = 0.0123; f_NL^{eq} = −4.38</text>
  <text x="60" y="568" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">KG Thaw: w_0 = −0.908; w_a = −0.177 (S_8 ≤ 0.847)</text>
  <text x="60" y="596" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Falsifier: r ∉ [0.004, 0.025] or w_a &lt; −0.4</text>

  <!-- P4 -->
  <rect x="378" y="476" width="318" height="146" fill="${PLATE_THEMES[8].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="382" y="480" width="310" height="24" fill="url(#f8-cross)" stroke="${PLATE_THEMES[8].mutedLine}" stroke-width="0.8"/>
  <text x="394" y="496" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P4: LVK–KAGRA / CE / ET Echoes</text>
  <text x="682" y="496" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">3G MF SNR 9.2</text>
  <text x="394" y="524" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Test: Hayward–RW cavity transfer T_echo(ω)</text>
  <text x="394" y="546" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Delays: 17.8 ms (10 M_⊙); 109.2 ms (60 M_⊙)</text>
  <text x="394" y="568" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">WKB: K_echo = |R_eff| = 0.184 (SNR ~ 9.2)</text>
  <text x="394" y="596" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Falsifier: |R_eff| &lt; 0.03 (2035–2040)</text>

  <!-- P5 -->
  <rect x="44" y="634" width="318" height="146" fill="${PLATE_THEMES[8].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="48" y="638" width="310" height="24" fill="url(#f8-cross)" stroke="${PLATE_THEMES[8].mutedLine}" stroke-width="0.8"/>
  <text x="60" y="654" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P5: CANNEX &amp; Eöt-Wash Metrology</text>
  <text x="348" y="654" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">SNR ≥ 10</text>
  <text x="60" y="682" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Test: Plate pressure ΔP_Ch (10 μm–1 cm)</text>
  <text x="60" y="704" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Sector: M_Ch = 2.4 meV; ΔP_Ch ~ 0.1–2 nN/m^2</text>
  <text x="60" y="726" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">Screen: Z_ψ = 7.05×10^{14}; Λ_local = 4.67 μeV</text>
  <text x="60" y="754" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">PPN: |γ_PPN − 1| = 1.77×10^{−11} (2026–2030)</text>

  <!-- P6 -->
  <rect x="378" y="634" width="318" height="146" fill="${PLATE_THEMES[8].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <rect x="382" y="638" width="310" height="24" fill="url(#f8-cross)" stroke="${PLATE_THEMES[8].mutedLine}" stroke-width="0.8"/>
  <text x="394" y="654" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P6: HL-LHC Run 4/5 Portal (Φ)</text>
  <text x="682" y="654" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">4.7σ Reach</text>
  <text x="394" y="682" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Portal: Φ_portal (m_portal = 1.84 ± 0.18 TeV)</text>
  <text x="394" y="704" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Rates: sin θ_H = 0.04–0.08; σ = 0.18–0.70 fb</text>
  <text x="394" y="726" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">Zh Shift: δσ_Zh &gt; 1.5% (1σ) / 3.0% (95% CL)</text>
  <text x="394" y="754" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Reach: HL-LHC 3000 fb^{−1} (2030–2041)</text>

  <!-- Bottom Core Time Mechanism Falsifier Banner -->
  <rect x="44" y="794" width="652" height="48" fill="${PLATE_THEMES[8].panelDeep}" stroke="#FFFFFF" stroke-width="1.5"/>
  <text x="370" y="815" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">CORE TIME MECHANISM FALSIFIER: dτ_IGRT/ds_QFI = ℏ/(E_mod σ_1) (Eq. 4.1)</text>
  <text x="370" y="833" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[8].mutedType}">TESTED AT 10^{−18} VIA DUAL-CLOCK PROTOCOL P1 · INDEPENDENT OF HORNDESKI &amp; COSMOLOGY EXTENSIONS [106]</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 9 — Deep Maritime Teal (FRG + CDT + TOV + Wetterich & Oppenheimer)
  // =========================================================================
  {
    id: 9,
    anchorId: 'fig-9',
    chapterAnchor: 'chapter-3',
    afterSubsectionAnchor: 'sec-3-4',
    title: 'Wetterich FRG UV Fixed Point (g_*, λ_*), CDT Spectral Dimension d_s, and Causal TOV Neutron Stars',
    caption:
      'Figure 9. UV-to-astrophysics phenomenological extensions: Left panel shows the 1-loop Litim–Wetterich FRG trajectory converging from the non-Gaussian UV fixed point (g_* = 1.3105, λ_* = 0.1440) toward g_IR = 3.78×10^{−5}, paired with CDT spectral-dimension flow d_s: 3.989 → 2.002 and Gromov–Hausdorff convergence d_GH = O(N^{−1/4}). Right panel shows the causal SLy4-matched Type Ia Horndeski TOV mass–radius relation (M_max = 2.35 M_⊙, R_{1.4} = 11.57 km, Λ_{1.4} = 339 < 580) satisfying NICER PSR J0740+6620 and GW170817 bounds.',
    isSchematic: false,
    bgHex: PLATE_THEMES[9].bgBase,
    borderHex: PLATE_THEMES[9].mutedLine,
    mutedHex: PLATE_THEMES[9].mutedType,
    shadeLabel: `${PLATE_THEMES[9].family} · ${PLATE_THEMES[9].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Wetterich FRG flow and causal Type Ia Horndeski TOV neutron star mass-radius chart">
  <defs>${buildPlateDefs('f9', PLATE_THEMES[9])}</defs>
  ${buildPlateFrame(
    'f9',
    PLATE_THEMES[9],
    'CHAPTER 3 · UV COMPLETION &amp; STRONG-FIELD COMPACT OBJECTS (APP. L &amp; §3.4)',
    'WETTERICH FRG FLOW, CDT d_s &amp; CAUSAL TOV',
    'g_* = 1.3105 · λ_* = 0.1440 · M_max = 2.35 M_⊙ · R_{1.4} = 11.57 km · Λ_{1.4} = 339',
    'FIG. 9 · SECTION 3.4 &amp; APPENDIX L · MODEL EXTENSIONS'
  )}

  <!-- Top Engraved Portraits Flanking Compact Star Cross-Section -->
  ${drawDegreeMedallion(370, 212, 62, 'f9', PLATE_THEMES[9])}
  <circle cx="370" cy="212" r="28" fill="url(#f9-dense)" stroke="#FFFFFF" stroke-width="1.6"/>
  <circle cx="370" cy="212" r="44" fill="none" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="3,2"/>
  <text x="370" y="216" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">2.35 M_⊙</text>
  <text x="370" y="290" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="${PLATE_THEMES[9].mutedType}">SLy4 TOV + UV FIXED POINT</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 204,
    scale: 0.96,
    facing: 'right',
    uid: 'f9',
    theme: PLATE_THEMES[9],
    glasses: true,
    nameLabel: 'C. WETTERICH',
    roleMutedLabel: 'FUNCTIONAL RG FIXED POINT',
    labelYOffset: 82
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 204,
    scale: 0.92,
    uid: 'f9',
    theme: PLATE_THEMES[9],
    nameLabel: 'J. R. OPPENHEIMER',
    roleMutedLabel: 'RELATIVISTIC TOV EQUILIBRIUM',
    labelYOffset: 82
  })}

  <!-- Panel A (Upper Chart): Wetterich FRG & CDT d_s(sigma) Flow -->
  <rect x="46" y="320" width="648" height="252" fill="${PLATE_THEMES[9].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="64" y="344" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">A. Wetterich FRG &amp; CDT Spectral Dimension d_s(σ) Flow</text>
  <rect x="96" y="358" width="576" height="160" fill="${PLATE_THEMES[9].panelDeep}" stroke="#FFFFFF" stroke-width="1.0"/>
  <line x1="96" y1="398" x2="672" y2="398" stroke="${PLATE_THEMES[9].mutedLine}" stroke-width="0.9" stroke-dasharray="4,3"/>
  <line x1="96" y1="458" x2="672" y2="458" stroke="${PLATE_THEMES[9].mutedLine}" stroke-width="0.9" stroke-dasharray="4,3"/>

  <!-- Hatched envelope & curves -->
  <path d="M 104 470 C 220 468, 300 448, 384 416 C 460 384, 540 370, 666 368 L 666 518 L 104 518 Z" fill="url(#f9-hatch45)" opacity="0.35"/>
  <path d="M 104 470 C 220 468, 300 448, 384 416 C 460 384, 540 370, 666 368" fill="none" stroke="#FFFFFF" stroke-width="2.8"/>
  <path d="M 104 422 C 210 425, 300 446, 384 486 C 460 510, 540 516, 666 517" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-dasharray="6,4" opacity="0.88"/>
  <circle cx="104" cy="422" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[9].bgEdge}" stroke-width="1.4"/>
  <circle cx="666" cy="368" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[9].bgEdge}" stroke-width="1.4"/>

  <text x="114" y="414" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">UV Fixed Point: g_* = 1.3105, λ_* = 0.1440</text>
  <text x="530" y="384" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">CDT IR: d_s = 3.989</text>
  <text x="114" y="486" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" fill="${PLATE_THEMES[9].mutedType}">CDT UV: d_s = 2.002</text>
  <text x="88" y="372" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[9].mutedType}">4.0</text>
  <text x="88" y="462" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[9].mutedType}">2.0</text>
  <text x="88" y="520" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[9].mutedType}">0.0</text>
  <text x="104" y="534" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">UV (k → ∞)</text>
  <text x="666" y="534" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">IR (k → 0)</text>
  <text x="64" y="556" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• Borel–Padé instanton sum = 0.9126; θ_real = 4.835 &gt; 0   ·   Regge–CDT continuum bound: d_GH(M_N, M) = O(N^{−1/4})</text>

  <!-- Panel B (Lower Chart): Causal Type Ia TOV Mass-Radius -->
  <rect x="46" y="586" width="648" height="256" fill="${PLATE_THEMES[9].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="64" y="610" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">B. Causal Type Ia TOV Mass–Radius Curve (SLy4 + Horndeski Screening)</text>
  <rect x="96" y="624" width="576" height="162" fill="${PLATE_THEMES[9].panelDeep}" stroke="#FFFFFF" stroke-width="1.0"/>
  ${drawPlotCrossHatchBand(96, 632, 576, 36, 'f9')}
  <line x1="96" y1="668" x2="672" y2="668" stroke="#FFFFFF" stroke-width="1.1" stroke-dasharray="4,3"/>
  <text x="108" y="654" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">PSR J0740+6620: 2.08 ± 0.07 M_⊙ (NICER 1σ Band)</text>

  <!-- NS M(R) curve -->
  <path d="M 604 772 C 520 744, 412 706, 366 670 C 330 644, 294 630, 248 629 C 208 629, 178 638, 158 652" fill="none" stroke="#FFFFFF" stroke-width="3.0"/>
  <circle cx="248" cy="629" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[9].bgEdge}" stroke-width="1.5"/>
  <circle cx="384" cy="686" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[9].bgEdge}" stroke-width="1.5"/>
  <text x="260" y="625" font-family="'DejaVu Sans Mono', monospace" font-size="10.0" font-weight="700" fill="#FFFFFF">M_max = 2.35 M_⊙</text>
  <text x="396" y="690" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">1.4 M_⊙ (11.57 km, Λ=339)</text>

  <text x="88" y="634" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[9].mutedType}">2.5</text>
  <text x="88" y="704" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[9].mutedType}">1.4</text>
  <text x="88" y="786" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[9].mutedType}">0.5</text>
  <text x="148" y="802" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">10 km</text>
  <text x="380" y="802" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">12 km</text>
  <text x="640" y="802" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">14 km</text>
  <text x="64" y="824" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• Interior Vainshtein suppression: 1.61×10^{−22} (c_GW ≡ c)   ·   PSR J0737-3039 TOA MCMC dipole bound: 3.44×10^{−15}</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 10 — Nocturnal Burgundy Plum (WKB Barrier + Echoes + Kerr & Regge)
  // =========================================================================
  {
    id: 10,
    anchorId: 'fig-10',
    chapterAnchor: 'chapter-6',
    afterSubsectionAnchor: 'sec-6-3',
    title: 'WKB Hayward–Tortoise Tunneling Barrier (|R_eff| = 0.184), Kerr–Hayward Horizon Stability & IMR Echo Train',
    caption:
      'Figure 10. Strong-field regular compact-object ansatz & WKB analysis: Left panel plots the effective Regge–Wheeler potential V_l(r_*) across the adopted Hayward–de Sitter core ansatz (ξ_0 = 2^{−1/4}), giving the WKB reflectivity K_echo = |R_eff| = exp(−S_WKB) = 0.184 alongside axisymmetric Kerr–Hayward Cauchy bound κ_− ℓ_0 ≤ 0.6639 and net superradiance gain 0.2048 < 1. Right panel traces the 30+30 M_⊙ IMR gravitational-wave ringdown h_{22}(t) followed by the damped post-merger echo pulse train (Δt_echo = 17.8 ms at 10 M_⊙).',
    isSchematic: false,
    bgHex: PLATE_THEMES[10].bgBase,
    borderHex: PLATE_THEMES[10].mutedLine,
    mutedHex: PLATE_THEMES[10].mutedType,
    shadeLabel: `${PLATE_THEMES[10].family} · ${PLATE_THEMES[10].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="WKB Regge-Wheeler tunneling barrier and regular Kerr-Hayward IMR ringdown echo waveform">
  <defs>${buildPlateDefs('f10', PLATE_THEMES[10])}</defs>
  ${buildPlateFrame(
    'f10',
    PLATE_THEMES[10],
    'CHAPTER 6 · STRONG-FIELD HAYWARD–KERR INTERIORS &amp; WKB ECHOES',
    'TORTOISE TUNNELING &amp; IMR ECHO TRAIN',
    '|R_eff| = 0.184 · KERR κ_− ℓ_0 ≤ 0.6639 · CAVITY GAIN 0.2048 &lt; 1 · Δt_echo = 17.8 ms',
    'FIG. 10 · SECTION 6.3 &amp; APPENDICES E &amp; O · WKB CAVITY ANSATZ'
  )}

  <!-- Top Engraved Portraits Flanking Oblate Kerr Ergosphere -->
  ${drawDegreeMedallion(370, 212, 62, 'f10', PLATE_THEMES[10])}
  <ellipse cx="370" cy="212" rx="50" ry="30" fill="url(#f10-cross)" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="4,3"/>
  <circle cx="370" cy="212" r="22" fill="${PLATE_THEMES[10].panelDeep}" stroke="#FFFFFF" stroke-width="1.6"/>
  <text x="370" y="216" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">a_* &lt; 1</text>
  <text x="370" y="290" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="${PLATE_THEMES[10].mutedType}">KERR–HAYWARD CAVITY CAVITATION</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 204,
    scale: 0.96,
    facing: 'right',
    uid: 'f10',
    theme: PLATE_THEMES[10],
    nameLabel: 'R. P. KERR',
    roleMutedLabel: 'AXISYMMETRIC ROTATING CORE',
    labelYOffset: 82
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 204,
    scale: 0.92,
    uid: 'f10',
    theme: PLATE_THEMES[10],
    beard: true,
    nameLabel: 'T. REGGE',
    roleMutedLabel: 'PERTURBATIVE WAVE BARRIER',
    labelYOffset: 82
  })}

  <!-- Panel A (Upper): Tortoise Potential V_2(r_*) -->
  <rect x="46" y="320" width="648" height="252" fill="${PLATE_THEMES[10].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="64" y="344" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">A. Effective Regge–Wheeler Tortoise Potential V_2(r_*) &amp; WKB Cavity</text>
  <rect x="86" y="358" width="586" height="160" fill="${PLATE_THEMES[10].panelDeep}" stroke="#FFFFFF" stroke-width="1.0"/>
  ${drawPlotCrossHatchBand(86, 358, 74, 160, 'f10')}
  <path d="M 86 376 L 122 504 C 210 512, 310 512, 368 486 C 424 456, 444 374, 476 372 C 508 372, 540 462, 592 498 C 626 511, 654 514, 672 515" fill="none" stroke="#FFFFFF" stroke-width="2.8"/>
  <line x1="122" y1="436" x2="574" y2="436" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="5,3" opacity="0.88"/>

  <text x="94" y="374" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Core r=ℓ_0</text>
  <text x="476" y="366" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">r_peak ≈ 3M</text>
  <text x="234" y="426" font-family="'DejaVu Sans Mono', monospace" font-size="10.0" font-weight="700" fill="#FFFFFF">ω_QNM → |R_eff| = 0.184</text>
  <text x="86" y="534" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[10].mutedType}">r_* → −∞ (Core)</text>
  <text x="672" y="534" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[10].mutedType}">r_* → +∞ (ℐ^+)</text>
  <text x="64" y="556" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• Kerr κ_− ℓ_0 ≤ 0.6639; RN 0.2614; Cavity Gain 0.2048 &lt; 1   ·   Mass inflation saturates &lt; 0.41 ρ_Pl</text>

  <!-- Panel B (Lower): 30+30 M_sun IMR Ringdown + Echo Pulses -->
  <rect x="46" y="586" width="648" height="256" fill="${PLATE_THEMES[10].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="64" y="610" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">B. 30+30 M_⊙ IMR Gravitational Ringdown h_{22}(t) &amp; Echo Pulses</text>
  <rect x="86" y="624" width="586" height="162" fill="${PLATE_THEMES[10].panelDeep}" stroke="#FFFFFF" stroke-width="1.0"/>
  <rect x="86" y="624" width="586" height="162" fill="url(#f10-hatch45)" opacity="0.22"/>
  <line x1="86" y1="705" x2="672" y2="705" stroke="${PLATE_THEMES[10].mutedLine}" stroke-width="1.0"/>

  <!-- Chirp -> Merger -> Ringdown -> Echo 1 -> Echo 2 -->
  <path d="M 92 705 Q 112 686 132 705 T 168 705 T 204 705 C 216 632, 228 628, 240 705 C 252 764, 264 658, 276 705 C 288 730, 300 690, 312 705 L 404 705 C 414 666, 424 744, 434 705 C 444 684, 454 726, 464 705 L 552 705 C 562 692, 572 718, 582 705 L 668 705" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>
  <text x="240" y="640" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">Merger + QNM</text>
  <text x="434" y="660" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">Echo 1 (0.184)</text>
  <text x="568" y="684" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" fill="${PLATE_THEMES[10].mutedType}">Echo 2</text>

  <text x="92" y="802" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[10].mutedType}">0 ms</text>
  <text x="434" y="802" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="#FFFFFF">+Δt_echo (17.8 ms / 10 M_⊙)</text>
  <text x="668" y="802" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[10].mutedType}">2Δt_echo</text>
  <text x="64" y="824" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• Cosmic Explorer stacked SNR = 9.0; 109.2 ms (60 M_⊙)   ·   Dynamical apparent-horizon QFC δΘ/δA_V ≤ 0 preserves GSL</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 11 — Deep Conifer Pine Green (MCMC Posterior + Halo + Hubble/Leavitt)
  // =========================================================================
  {
    id: 11,
    anchorId: 'fig-11',
    chapterAnchor: 'chapter-7',
    afterSubsectionAnchor: 'sec-7-1',
    title: 'Cosmological Joint MCMC Posterior: Early-Braiding H_0, ULDM T(k) & Spectral ΔAIC = −1.84',
    caption:
      'Figure 11. Quantitative cosmological suite outputs (scripts/igrt-cosmology-suite.mjs): Left panel plots the 8,000-sample Metropolis–Hastings 5D MCMC posterior (R̂ − 1 = 0.0053 < 0.01) along the transient early-braiding branch (tuned f_EDE = 0.148, r_s compression = 0.9518), lifting H_0 to 70.74 ± 0.70 km/s/Mpc (fiducial benchmark 70.77 ± 0.72; 1.8σ vs. SH0ES, 3.8σ vs. Planck 2018, 2.6σ vs. DESI DR2) with coupled DESI DR2 parameters w_0^eff = −0.831, w_a^eff = −0.542. Right panel shows Eisenstein–Hu + 2% ULDM suppression ΔP/P = −3.96% at k = 10 h/Mpc, spherical collapse δ_c = 1.6862, halo breathing |h_b/h_+| = 1.9×10^{−13}, and spectral compression ΔAIC = −1.84 (ΛCDM retains Δ_i < 2 substantial support; Δln Z = +1.42).',
    isSchematic: false,
    bgHex: PLATE_THEMES[11].bgBase,
    borderHex: PLATE_THEMES[11].mutedLine,
    mutedHex: PLATE_THEMES[11].mutedType,
    shadeLabel: `${PLATE_THEMES[11].family} · ${PLATE_THEMES[11].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Cosmological MCMC H_0 posterior and ULDM transfer function chart">
  <defs>${buildPlateDefs('f11', PLATE_THEMES[11])}</defs>
  ${buildPlateFrame(
    'f11',
    PLATE_THEMES[11],
    'CHAPTER 7 · JOINT 5D MCMC POSTERIOR &amp; NONLINEAR HALO SCREENING',
    'EARLY-BRAIDING H_0 = 70.74 ± 0.70 &amp; ULDM T(k)',
    '8,000 STEPS · R̂ − 1 = 0.0053 · FIDUCIAL 70.77 ± 0.72 · ΔAIC = −1.84 · Δln Z = +1.42',
    'FIG. 11 · SECTION 7.1 &amp; APPENDIX K · COMPANION PAPER II COSMOLOGY BENCHMARK'
  )}

  <!-- Top Portraits Flanking Acoustic Horizon Ring -->
  ${drawDegreeMedallion(370, 212, 62, 'f11', PLATE_THEMES[11])}
  <circle cx="370" cy="212" r="40" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="4,3"/>
  <circle cx="370" cy="212" r="24" fill="url(#f11-cross)" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="370" y="216" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">r_s × 0.95</text>
  <text x="370" y="290" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="${PLATE_THEMES[11].mutedType}">f_EDE = 0.148 SOUND HORIZON</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 204,
    scale: 0.96,
    facing: 'right',
    uid: 'f11',
    theme: PLATE_THEMES[11],
    nameLabel: 'E. P. HUBBLE',
    roleMutedLabel: 'COSMIC EXPANSION RATE H_0',
    labelYOffset: 82
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 204,
    scale: 0.92,
    uid: 'f11',
    theme: PLATE_THEMES[11],
    nameLabel: 'H. S. LEAVITT',
    roleMutedLabel: 'DISTANCE LADDER CALIBRATION',
    labelYOffset: 82
  })}

  <!-- Panel A (Upper): 5D MCMC Posterior -->
  <rect x="46" y="320" width="648" height="252" fill="${PLATE_THEMES[11].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="64" y="344" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">A. 5D MCMC Posterior (H_0 vs. S_8, 8,000 Steps, R̂ − 1 = 0.0053)</text>
  <rect x="96" y="358" width="576" height="160" fill="${PLATE_THEMES[11].panelDeep}" stroke="#FFFFFF" stroke-width="1.0"/>

  <!-- SH0ES vertical band -->
  <rect x="488" y="358" width="96" height="160" fill="url(#f11-hatch45)" opacity="0.55"/>
  <text x="536" y="374" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">SH0ES 73.0</text>
  <!-- Planck dot -->
  <ellipse cx="204" cy="422" rx="28" ry="24" fill="url(#f11-cross)" stroke="${PLATE_THEMES[11].mutedType}" stroke-width="1.2"/>
  <text x="204" y="390" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">ΛCDM (3.8σ)</text>
  <!-- IGRT MCMC Contour -->
  <ellipse cx="424" cy="442" rx="64" ry="34" fill="url(#f11-dense)" stroke="#FFFFFF" stroke-width="2.2"/>
  <circle cx="424" cy="442" r="4.5" fill="#FFFFFF"/>
  <text x="424" y="492" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">IGRT MCMC: 70.74 ± 0.70 (1.8σ SH0ES · Bench 70.77)</text>

  <text x="88" y="372" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">0.86</text>
  <text x="88" y="444" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">0.82</text>
  <text x="88" y="516" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">0.76</text>
  <text x="160" y="534" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">67.4</text>
  <text x="410" y="534" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="#FFFFFF">70.5</text>
  <text x="640" y="534" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">74.0 km/s/Mpc</text>
  <text x="64" y="556" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• k_eff = 2 ⇒ ΔAIC = −1.84 (ΛCDM Δ_i &lt; 2 substantial support), Δln Z = +1.42 · w_0 = −0.831, w_a = −0.542</text>

  <!-- Panel B (Lower): Transfer T_IGRT(k)/T_EH & Halo Profile -->
  <rect x="46" y="586" width="648" height="256" fill="${PLATE_THEMES[11].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="64" y="610" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">B. Transfer T_IGRT(k)/T_EH &amp; Virialized Halo Screening</text>
  <rect x="96" y="624" width="576" height="162" fill="${PLATE_THEMES[11].panelDeep}" stroke="#FFFFFF" stroke-width="1.0"/>
  <line x1="96" y1="652" x2="672" y2="652" stroke="${PLATE_THEMES[11].mutedType}" stroke-width="1.0" stroke-dasharray="4,3"/>
  <!-- 2% ULDM suppression curve -->
  <path d="M 96 652 L 296 653 C 380 656, 460 684, 536 720 C 584 740, 628 742, 672 742" fill="none" stroke="#FFFFFF" stroke-width="2.8"/>
  <!-- Halo Vainshtein curve -->
  <path d="M 96 778 C 230 774, 380 762, 510 748 C 580 738, 632 726, 672 714" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-dasharray="5,3" opacity="0.82"/>

  <text x="110" y="644" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[11].mutedType}">ΛCDM Baseline (1.000)</text>
  <text x="536" y="704" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">Ly-α k=10: ΔP/P = −3.96%</text>
  <text x="658" y="766" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" fill="#FFFFFF">Virialized Halo |h_b/h_+| = 1.9×10^{−13}</text>

  <text x="88" y="656" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">1.00</text>
  <text x="88" y="744" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">0.96</text>
  <text x="100" y="802" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">0.01 h/Mpc</text>
  <text x="380" y="802" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">1.0</text>
  <text x="668" y="802" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">10 h/Mpc</text>
  <text x="64" y="824" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• 1-Loop Bispectrum F_2^IGRT/F_2^GR = 1.00024; τ_re = 0.0537   ·   CMB C_ℓ^{TT,TE,EE} &amp; N^{(0)}/N^{(1)} bias &lt; 0.15%</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 12 — Nordic Steel Slate (R_mod(T), 5-Channel Rejection + Bell/Bohr)
  // =========================================================================
  {
    id: 12,
    anchorId: 'fig-12',
    chapterAnchor: 'chapter-7',
    afterSubsectionAnchor: 'sec-7-3',
    title: 'Zero-Parameter Qubit R_mod(T) Curve, BMV Witness Phase (1.055 rad), and Five-Channel Orthogonal Rival Rejection',
    caption:
      'Figure 12. Degeneracy-breaking laboratory and astrophysical discrimination: Left panel plots the zero-free-parameter superconducting qubit modular ratio R_mod(T) = [2 sinh(x/2)]/x (x = ℏω/k_B T, ω/(2π) = 5 GHz), yielding R_mod(200 mK) = 1.0611 and R_mod(50 mK) = 2.2771 as an α_mod-free falsifier, alongside the BMV entanglement witness phase Δφ_BMV = 1.055 rad (|G_eff/G − 1| = 2.73×10^{−15}). Right panel compares the joint 5-channel Mahalanobis exclusion significance (> 7.4σ) separating the extended IGRT model from ΛCDM, quintessence, quadratic ULDM, Brans–Dicke, Diósi–Penrose, and kinematical Page–Wootters.',
    isSchematic: false,
    bgHex: PLATE_THEMES[12].bgBase,
    borderHex: PLATE_THEMES[12].mutedLine,
    mutedHex: PLATE_THEMES[12].mutedType,
    shadeLabel: `${PLATE_THEMES[12].family} · ${PLATE_THEMES[12].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Zero-parameter R_mod(T) curve and 5-channel rival rejection comparison chart">
  <defs>${buildPlateDefs('f12', PLATE_THEMES[12])}</defs>
  ${buildPlateFrame(
    'f12',
    PLATE_THEMES[12],
    'CHAPTER 7 · ZERO-PARAMETER QUBIT FALSIFIER &amp; RIVAL DISCRIMINATION',
    'CRYOGENIC R_mod(T) &amp; FIVE-CHANNEL EXCLUSION',
    'APP. O EQ. (O.1) · MIN EXCLUSION &gt; 7.4σ · Δφ_BMV = 1.055 rad (ΔG/G = 2.73×10^{−15})',
    'FIG. 12 · SECTION 7.3 &amp; APPENDIX O · JOINT 5-CHANNEL DISCRIMINATION'
  )}

  <!-- Top Engraved Portraits Flanking Dilution Cryostat & Qubit Cavity -->
  ${drawDegreeMedallion(370, 212, 62, 'f12', PLATE_THEMES[12])}
  <circle cx="370" cy="212" r="36" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="3,2"/>
  <rect x="352" y="194" width="36" height="36" fill="url(#f12-cross)" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="370" y="216" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">5 GHz</text>
  <text x="370" y="290" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="${PLATE_THEMES[12].mutedType}">SUPERCONDUCTING CRYOSTAT (50–250 mK)</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 204,
    scale: 0.96,
    facing: 'right',
    uid: 'f12',
    theme: PLATE_THEMES[12],
    beard: true,
    nameLabel: 'J. S. BELL',
    roleMutedLabel: 'ENTANGLEMENT WITNESS Δφ_BMV',
    labelYOffset: 82
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 204,
    scale: 0.92,
    uid: 'f12',
    theme: PLATE_THEMES[12],
    nameLabel: 'N. BOHR',
    roleMutedLabel: 'MEASUREMENT COMPLEMENTARITY',
    labelYOffset: 82
  })}

  <!-- Panel A (Upper): Modular Dispersion R_mod(T) -->
  <rect x="46" y="320" width="648" height="252" fill="${PLATE_THEMES[12].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="64" y="344" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">A. Modular Dispersion R_mod(T) = [2 sinh(x/2)]/x  (Zero Free Parameters)</text>
  <rect x="96" y="358" width="576" height="160" fill="${PLATE_THEMES[12].panelDeep}" stroke="#FFFFFF" stroke-width="1.0"/>
  <line x1="96" y1="490" x2="672" y2="490" stroke="${PLATE_THEMES[12].mutedType}" stroke-width="1.0" stroke-dasharray="4,3"/>

  <path d="M 118 370 C 170 426, 256 468, 374 480 C 484 489, 576 490, 666 490 L 666 518 L 118 518 Z" fill="url(#f12-hatch45)" opacity="0.45"/>
  <path d="M 118 370 C 170 426, 256 468, 374 480 C 484 489, 576 490, 666 490" fill="none" stroke="#FFFFFF" stroke-width="3.0"/>
  <circle cx="144" cy="400" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[12].bgEdge}" stroke-width="1.5"/>
  <circle cx="526" cy="487" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[12].bgEdge}" stroke-width="1.5"/>

  <text x="160" y="396" font-family="'DejaVu Sans Mono', monospace" font-size="10.0" font-weight="700" fill="#FFFFFF">50 mK: R_mod = 2.2771</text>
  <text x="526" y="472" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.0" font-weight="700" fill="#FFFFFF">200 mK: 1.0611</text>
  <text x="88" y="376" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[12].mutedType}">2.8</text>
  <text x="88" y="440" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[12].mutedType}">1.8</text>
  <text x="88" y="494" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[12].mutedType}">1.0</text>
  <text x="136" y="534" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[12].mutedType}">50 mK</text>
  <text x="370" y="534" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[12].mutedType}">125 mK</text>
  <text x="666" y="534" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[12].mutedType}">250 mK</text>
  <text x="64" y="556" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• α_mod cancels cleanly in 5 GHz qubit (App. O.2)   ·   BMV witness Δφ_BMV = 1.055 rad (ΔG/G = 2.73×10^{−15})</text>

  <!-- Panel B (Lower): Five-Channel Rival Exclusion (Cross-Hatched White Bars) -->
  <rect x="46" y="586" width="648" height="256" fill="${PLATE_THEMES[12].panelFill}" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="64" y="610" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">B. Five-Channel Mahalanobis Rival Exclusion (σ Significance)</text>
  <rect x="64" y="622" width="612" height="172" fill="${PLATE_THEMES[12].panelDeep}" stroke="${PLATE_THEMES[12].mutedLine}" stroke-width="1.0"/>

  <!-- Cross-hatched monochrome white horizontal bars -->
  <text x="76" y="646" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Standard ΛCDM</text>
  <rect x="242" y="634" width="380" height="15" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="630" y="645" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">11.8σ</text>

  <text x="76" y="672" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Plain Quintessence</text>
  <rect x="242" y="660" width="328" height="15" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="578" y="671" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">10.2σ</text>

  <text x="76" y="698" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Pure Quadratic ULDM</text>
  <rect x="242" y="686" width="302" height="15" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="552" y="697" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">9.4σ</text>

  <text x="76" y="724" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Brans–Dicke / Verlinde</text>
  <rect x="242" y="712" width="350" height="15" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="600" y="723" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">10.9σ</text>

  <text x="76" y="750" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Page–Wootters (Kin.)</text>
  <rect x="242" y="738" width="238" height="15" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="488" y="749" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">7.4σ</text>

  <text x="76" y="776" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Diósi–Penrose Only</text>
  <rect x="242" y="764" width="316" height="15" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="566" y="775" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">9.8σ</text>

  <line x1="403" y1="628" x2="403" y2="788" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="409" y="788" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="${PLATE_THEMES[12].mutedType}">5σ Discovery Threshold</text>
  <text x="64" y="814" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Channels: R_mod(T) + P1 2:1 + P3 red n_T + P5 M_Ch + P6 Φ_portal   ·   Spectral seesaw: M_Ch = 2.41 meV, m_osc = 2.65×10^{−23} eV</text>
  <text x="64" y="832" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="${PLATE_THEMES[12].mutedType}">Orthogonal non-null falsification across cryogenic quantum thermometry &amp; 5-sector cosmological phenomenology</text>
</svg>`
  }
];

export const HarmonizedPaperFigure: React.FC<{ figure: PaperFigureSpec }> = ({ figure }) => {
  const formattedSvg = React.useMemo(() => formatSvgMathMarkup(figure.svgMarkup), [figure.svgMarkup]);
  return (
    <figure
      id={figure.anchorId}
      className="igrt-keep-together my-10 rounded-lg border p-5 sm:p-7 scroll-mt-32 shadow-lg text-white"
      style={{
        backgroundColor: figure.bgHex,
        borderColor: figure.borderHex
      }}
    >
      <div
        className="pb-3 mb-5 border-b flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
        style={{ borderColor: figure.borderHex }}
      >
        <span className="text-white tracking-widest uppercase tabular-nums">
          Figure {figure.id}
        </span>
        <span className="tracking-wider uppercase" style={{ color: figure.mutedHex }}>
          {figure.shadeLabel} · Copperplate A4 Plate
        </span>
      </div>

      <div
        className="mx-auto w-full max-w-[660px] overflow-hidden rounded border"
        style={{
          borderColor: figure.borderHex,
          backgroundColor: figure.bgHex
        }}
        dangerouslySetInnerHTML={{ __html: formattedSvg }}
      />

      <figcaption
        className="mt-9 pt-6 border-t text-[14.5px] leading-relaxed italic text-[#E2E8F0]"
        style={{ borderColor: figure.borderHex }}
      >
        <MathText text={figure.caption} />
      </figcaption>
    </figure>
  );
};
