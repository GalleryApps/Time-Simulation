/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Publication-Grade Midnight Navy Calligram & Typographic Contour A4 SVG Plates (Figures 1–17)
 * for the IGRT Research Article:
 * - Deep Midnight Navy (#081B38 family) archival grounds with crisp white (#FFFFFF / #FAF8F4)
 *   calligram lettering, curved <textPath> contours, and open precision analytical plots.
 * - Sculptural white-ink typographic portraits where flowing left-to-right uppercase inscriptions
 *   form the hair curls, temples, cheek planes, jawlines, beards, and collars.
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

const NAVY_SHADES: Array<[string, string, string, string]> = [
  ['Abyssal Midnight Navy', '#0B234A', '#081B38', '#040E21'],
  ['Deep Pelagic Navy', '#0C264F', '#071A36', '#040D1F'],
  ['Nocturnal Cobalt Navy', '#0D2854', '#081D3D', '#041024'],
  ['Atlantic Blueprint Navy', '#0B244C', '#071935', '#030C1D'],
  ['Astronomical Slate Navy', '#0E2952', '#091E3F', '#051025'],
  ['Prussian Midnight Navy', '#0B2145', '#061630', '#030B1A']
];

const PLATE_THEMES: Record<number, PlateTheme> = Object.fromEntries(
  Array.from({ length: 17 }, (_, idx) => {
    const id = idx + 1;
    const [shadeName, bgCenter, bgBase, bgEdge] = NAVY_SHADES[idx % NAVY_SHADES.length];
    return [
      id,
      {
        family: 'Midnight Navy Calligram',
        shadeName,
        bgCenter,
        bgBase,
        bgEdge,
        panelFill: bgCenter,
        panelDeep: bgBase,
        mutedType: '#84A7D4',
        mutedLine: '#1D4175'
      }
    ];
  })
);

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
// Midnight Navy & White Calligram Typographic Contour Engine
// ---------------------------------------------------------------------------

function escSvg(raw: string): string {
  return raw
    .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPlateDefs(uid: string, theme: PlateTheme): string {
  return `<radialGradient id="${uid}-bg" cx="50%" cy="36%" r="68%">
      <stop offset="0%" stop-color="${theme.bgCenter}"/>
      <stop offset="66%" stop-color="${theme.bgBase}"/>
      <stop offset="100%" stop-color="${theme.bgEdge}"/>
    </radialGradient>
    <pattern id="${uid}-hatch45" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="#FFFFFF" stroke-width="0.65" opacity="0.20"/>
    </pattern>
    <pattern id="${uid}-cross" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M 0 8 L 8 0 M -1 1 L 1 -1 M 7 9 L 9 7" stroke="#FFFFFF" stroke-width="0.58" opacity="0.19"/>
      <path d="M 0 0 L 8 8" stroke="#FFFFFF" stroke-width="0.48" opacity="0.12"/>
    </pattern>
    <pattern id="${uid}-dense" width="5.5" height="5.5" patternUnits="userSpaceOnUse">
      <path d="M 0 5.5 L 5.5 0 M 0 0 L 5.5 5.5" stroke="#FFFFFF" stroke-width="0.55" opacity="0.24"/>
    </pattern>
    <pattern id="${uid}-stipple" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="0.6" fill="#FFFFFF" opacity="0.22"/>
      <circle cx="10" cy="10" r="0.5" fill="#FFFFFF" opacity="0.16"/>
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
  <rect x="24" y="24" width="692" height="872" fill="url(#${uid}-stipple)" opacity="0.32"/>
  <path d="M 26 52 L 26 26 L 52 26 M 688 26 L 714 26 L 714 52 M 26 868 L 26 894 L 52 894 M 688 894 L 714 894 L 714 868" fill="none" stroke="#FFFFFF" stroke-width="1.35" opacity="0.72"/>
  <rect x="26" y="26" width="688" height="868" fill="none" stroke="${theme.mutedLine}" stroke-width="0.85" opacity="0.78"/>
  <text x="370" y="54" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" letter-spacing="2.2" fill="${theme.mutedType}">${kickerTop}</text>
  <text x="370" y="86" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="20.5" font-weight="800" letter-spacing="1.2" fill="#FFFFFF">${titleLine}</text>
  <text x="370" y="106" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" letter-spacing="1.1" fill="${theme.mutedType}">${subtitleMuted}</text>
  <line x1="68" y1="120" x2="356" y2="120" stroke="${theme.mutedLine}" stroke-width="1.0"/>
  <polygon points="370,115 376,120 370,125 364,120" fill="#FFFFFF" opacity="0.9"/>
  <line x1="384" y1="120" x2="672" y2="120" stroke="${theme.mutedLine}" stroke-width="1.0"/>
  <line x1="68" y1="866" x2="672" y2="866" stroke="${theme.mutedLine}" stroke-width="0.9"/>
  <text x="370" y="884" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" letter-spacing="1.5" fill="${theme.mutedType}">${folioBottom}</text>`;
}

/**
 * Draws a crisp white curved calligram text ribbon with midnight-navy halo along any quadratic/cubic path.
 */
function drawCalligramRibbon(
  pathId: string,
  d: string,
  text: string,
  bgHex: string,
  fontSize = 9.5,
  letterSpacing = 0.65,
  opacity = 0.96,
  startOffset = '50%',
  anchor: 'start' | 'middle' | 'end' = 'middle'
): string {
  const safe = escSvg(text);
  return `<defs><path id="${pathId}" d="${d}" fill="none"/></defs>
  <text fill="none" stroke="${bgHex}" stroke-width="3.4" stroke-linejoin="round" stroke-opacity="0.9" font-family="'DejaVu Sans', Arial, sans-serif" font-size="${fontSize.toFixed(1)}" font-weight="800" letter-spacing="${letterSpacing}"><textPath href="#${pathId}" startOffset="${startOffset}" text-anchor="${anchor}">${safe}</textPath></text>
  <text fill="#FFFFFF" fill-opacity="${opacity.toFixed(2)}" font-family="'DejaVu Sans', Arial, sans-serif" font-size="${fontSize.toFixed(1)}" font-weight="800" letter-spacing="${letterSpacing}"><textPath href="#${pathId}" startOffset="${startOffset}" text-anchor="${anchor}">${safe}</textPath></text>`;
}

function drawDegreeMedallion(
  cx: number,
  cy: number,
  r: number,
  uid: string,
  theme: PlateTheme,
  topText = '',
  botText = ''
): string {
  const ticks: string[] = [];
  for (let deg = 0; deg < 360; deg += 15) {
    const rad = (deg * Math.PI) / 180;
    const rIn = deg % 45 === 0 ? r - 8 : r - 4.5;
    const x1 = (cx + rIn * Math.cos(rad)).toFixed(1);
    const y1 = (cy + rIn * Math.sin(rad)).toFixed(1);
    const x2 = (cx + r * Math.cos(rad)).toFixed(1);
    const y2 = (cy + r * Math.sin(rad)).toFixed(1);
    ticks.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#FFFFFF" stroke-width="${deg % 45 === 0 ? '1.1' : '0.6'}" opacity="${deg % 45 === 0 ? '0.72' : '0.34'}"/>`
    );
  }
  const rRing = r + 10;
  const topArc = topText
    ? drawCalligramRibbon(
        `${uid}-med-top`,
        `M ${(cx - rRing).toFixed(1)} ${cy.toFixed(1)} A ${rRing} ${rRing} 0 0 1 ${(cx + rRing).toFixed(1)} ${cy.toFixed(1)}`,
        topText,
        theme.bgBase,
        7.8,
        0.9,
        0.9
      )
    : '';
  const botArc = botText
    ? drawCalligramRibbon(
        `${uid}-med-bot`,
        `M ${(cx - rRing).toFixed(1)} ${(cy + 2).toFixed(1)} A ${rRing} ${rRing} 0 0 0 ${(cx + rRing).toFixed(1)} ${(cy + 2).toFixed(1)}`,
        botText,
        theme.bgBase,
        7.4,
        0.9,
        0.84
      )
    : '';
  return `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="none" stroke="${theme.mutedLine}" stroke-width="0.9" stroke-dasharray="3,3"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFFFFF" stroke-width="1.4" opacity="0.92"/>
  <circle cx="${cx}" cy="${cy}" r="${r - 12}" fill="none" stroke="${theme.mutedType}" stroke-width="0.7" opacity="0.55"/>
  ${ticks.join('\n  ')}
  ${topArc}
  ${botArc}`;
}

function renderCalligramRibbonsBlock(
  uid: string,
  prefix: string,
  cx: number,
  cy: number,
  scaleX: number,
  scaleY: number,
  theme: PlateTheme,
  ribbons: Array<{ pts: Array<[number, number]>; cmd: 'C' | 'Q'; text: string; size: number; opacity?: number }>
): string {
  const defs: string[] = [];
  const texts: string[] = [];
  ribbons.forEach((rb, idx) => {
    const worldPts = rb.pts.map(([lx, ly]): [number, number] => [cx + lx * scaleX, cy + ly * scaleY]);
    const ordered = worldPts[0][0] > worldPts[worldPts.length - 1][0] ? [...worldPts].reverse() : worldPts;
    let dStr = `M ${ordered[0][0].toFixed(1)} ${ordered[0][1].toFixed(1)}`;
    if (rb.cmd === 'C' && ordered.length === 4) {
      dStr += ` C ${ordered[1][0].toFixed(1)} ${ordered[1][1].toFixed(1)}, ${ordered[2][0].toFixed(1)} ${ordered[2][1].toFixed(1)}, ${ordered[3][0].toFixed(1)} ${ordered[3][1].toFixed(1)}`;
    } else if (ordered.length >= 3) {
      dStr += ` Q ${ordered[1][0].toFixed(1)} ${ordered[1][1].toFixed(1)}, ${ordered[2][0].toFixed(1)} ${ordered[2][1].toFixed(1)}`;
    }
    const pid = `${uid}-${prefix}-tp-${idx}`;
    const fs = Math.max(5.4, rb.size * Math.abs(scaleY)).toFixed(1);
    const op = (rb.opacity ?? 0.96).toFixed(2);
    const safe = escSvg(rb.text);
    defs.push(`<path id="${pid}" d="${dStr}" fill="none"/>`);
    texts.push(
      `<text fill="none" stroke="${theme.bgBase}" stroke-width="2.6" stroke-linejoin="round" font-family="'DejaVu Sans', Arial, sans-serif" font-size="${fs}" font-weight="800" letter-spacing="0.45"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${safe}</textPath></text>`,
      `<text fill="#FAF8F4" fill-opacity="${op}" font-family="'DejaVu Sans', Arial, sans-serif" font-size="${fs}" font-weight="800" letter-spacing="0.45"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${safe}</textPath></text>`
    );
  });
  return `<defs>${defs.join('')}</defs>\n  ${texts.join('\n  ')}`;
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
  phrases?: string[];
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
    labelYOffset = 84,
    phrases = [
      'INFORMATION GEOMETRY',
      'RESONANT TIME',
      'MODULAR FLOW',
      'SPLIT TYPE I',
      'SLD METRIC',
      'CALIBRATION',
      'LOCAL CLOCK'
    ]
  } = opts;
  const dir = facing === 'left' ? -1 : 1;
  const ph = (i: number) => phrases[i % phrases.length];
  const prefix = `prof${Math.round(cx)}${Math.round(cy)}`;

  const ribbons: Array<{ pts: Array<[number, number]>; cmd: 'C' | 'Q'; text: string; size: number; opacity?: number }> = [
    { pts: [[-40, -34], [-14, -64], [14, -58], [30, -36]], cmd: 'C', text: ph(0), size: 6.4 },
    { pts: [[-44, -20], [-20, -50], [8, -48], [28, -28]], cmd: 'C', text: ph(1), size: 6.1 },
    { pts: [[-45, -6], [-26, -36], [-2, -36], [16, -24]], cmd: 'C', text: ph(2), size: 5.9 },
    { pts: [[-42, 10], [-28, -14], [-14, -18], [-4, -6]], cmd: 'C', text: ph(3), size: 5.7, opacity: 0.9 },
    { pts: [[-36, 26], [-24, 6], [-12, 4], [-2, 18]], cmd: 'C', text: ph(4), size: 5.6, opacity: 0.88 },
    { pts: [[2, -34], [14, -36], [26, -32]], cmd: 'Q', text: ph(5), size: 5.5 },
    { pts: [[-2, 16], [12, 10], [26, 22]], cmd: 'Q', text: ph(6), size: 5.8 },
    { pts: [[-2, 28], [12, 26], [25, 34]], cmd: 'Q', text: ph(0), size: 5.6, opacity: 0.9 },
    { pts: [[-36, 56], [-18, 46], [-2, 60]], cmd: 'Q', text: ph(1), size: 6.3 },
    { pts: [[-42, 64], [-22, 54], [-4, 66]], cmd: 'Q', text: nameLabel || ph(2), size: 6.5 }
  ];
  if (beard) {
    ribbons.push(
      { pts: [[4, 28], [16, 36], [26, 50]], cmd: 'Q', text: ph(3), size: 5.5 },
      { pts: [[-2, 34], [8, 46], [14, 58]], cmd: 'Q', text: ph(4), size: 5.4 }
    );
  }

  const beardSvg = beard
    ? `<path d="M 10 15 C 24 14, 34 20, 35 28 C 36 40, 27 56, 15 62 C 2 64, -10 52, -12 36" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>`
    : '';
  const glassesSvg = glasses
    ? `<circle cx="19" cy="-16" r="9.2" fill="none" stroke="#FFFFFF" stroke-width="1.35"/>
    <line x1="10" y1="-16" x2="-12" y2="-11" stroke="#FFFFFF" stroke-width="1.05"/>`
    : '';
  const raysSvg = opticalRays
    ? `<line x1="26" y1="-16" x2="90" y2="-40" stroke="#FFFFFF" stroke-width="0.9" stroke-dasharray="3,2" opacity="0.72"/>
    <line x1="26" y1="-16" x2="98" y2="-16" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="3,2" opacity="0.82"/>
    <line x1="26" y1="-16" x2="90" y2="8" stroke="#FFFFFF" stroke-width="0.9" stroke-dasharray="3,2" opacity="0.72"/>`
    : '';

  const textBlock = nameLabel
    ? `<text x="${cx}" y="${cy + labelYOffset}" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="11.0" font-weight="800" letter-spacing="1.0" fill="#FFFFFF">${nameLabel}</text>${
        roleMutedLabel
          ? `\n  <text x="${cx}" y="${cy + labelYOffset + 14}" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" letter-spacing="0.7" fill="${theme.mutedType}">${roleMutedLabel}</text>`
          : ''
      }`
    : '';

  return `<g transform="translate(${cx}, ${cy}) scale(${(dir * scale).toFixed(3)}, ${scale.toFixed(3)})" fill="none" stroke="#FFFFFF" stroke-linecap="round">
    <path d="M -46 66 C -34 50, -10 48, 2 66 M -38 66 L -31 36 L -8 30 L -3 66" stroke-width="1.5"/>
    <path d="M -32 42 C -46 26, -50 2, -46 -22 C -41 -49, -18 -64, 8 -61 C 25 -58, 33 -43, 33 -27 L 28 -18 L 43 2 L 31 8 L 35 14 L 30 18 L 34 23 L 28 30 C 31 37, 29 43, 18 45 C 4 46, -6 40, -14 36 Z" stroke-width="1.9"/>
    <path d="M -42 -28 C -30 -48, -6 -58, 20 -52 M -44 -14 C -32 -36, -8 -48, 16 -44" stroke-width="0.95" opacity="0.72"/>
    <path d="M 9 -24 Q 20 -28 29 -24" stroke-width="1.6"/>
    <path d="M 11 -16 Q 19 -20 26 -16 Q 19 -12 11 -16 Z" fill="${theme.bgEdge}" stroke-width="1.25"/>
    <circle cx="20" cy="-16" r="2.7" fill="#FFFFFF" stroke="none"/>
    <circle cx="20.6" cy="-16" r="1.1" fill="${theme.bgEdge}" stroke="none"/>
    <path d="M -12 -10 C -22 -12, -23 12, -12 16 M -14 -4 C -19 0, -18 8, -13 10" stroke-width="1.2" opacity="0.88"/>
    <path d="M 27 3 C 31 5, 34 3, 35 1 M 22 18 L 30 18" stroke-width="1.1"/>
    ${beardSvg}
    ${glassesSvg}
    ${raysSvg}
  </g>
  ${renderCalligramRibbonsBlock(uid, prefix, cx, cy, dir * scale, scale, theme, ribbons)}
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
  phrases?: string[];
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
    labelYOffset = 84,
    phrases = [
      'SPECTRAL ACTION',
      'QUANTUM METRIC',
      'THERMAL HORIZON',
      'SPLIT NUCLEARITY',
      'BOHR CONTOUR',
      'CLOCK HYPOTHESIS'
    ]
  } = opts;
  const ph = (i: number) => phrases[i % phrases.length];
  const prefix = `tq${Math.round(cx)}${Math.round(cy)}`;

  const ribbons: Array<{ pts: Array<[number, number]>; cmd: 'C' | 'Q'; text: string; size: number; opacity?: number }> = [
    { pts: [[-34, -36], [0, -64], [34, -36]], cmd: 'Q', text: ph(0), size: 6.4 },
    { pts: [[-32, -26], [0, -50], [32, -26]], cmd: 'Q', text: ph(1), size: 5.9 },
    { pts: [[-32, -2], [-20, 14], [-8, 28]], cmd: 'Q', text: ph(2), size: 5.6, opacity: 0.9 },
    { pts: [[-28, 12], [-16, 26], [-2, 38]], cmd: 'Q', text: ph(3), size: 5.5, opacity: 0.88 },
    { pts: [[-38, 62], [-18, 48], [-2, 66]], cmd: 'Q', text: ph(4), size: 6.2 },
    { pts: [[2, 66], [18, 48], [38, 62]], cmd: 'Q', text: nameLabel || ph(5), size: 6.2 }
  ];
  if (beard) {
    ribbons.push({ pts: [[-18, 28], [4, 48], [22, 28]], cmd: 'Q', text: ph(2), size: 5.6 });
  }

  const beardSvg = beard
    ? `<path d="M -26 14 C -24 34, -12 52, 6 54 C 22 52, 30 34, 30 14" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>`
    : '';
  const glassesSvg = glasses
    ? `<circle cx="-11" cy="-14" r="8.8" fill="none" stroke="#FFFFFF" stroke-width="1.25"/>
    <circle cx="16" cy="-15" r="8.4" fill="none" stroke="#FFFFFF" stroke-width="1.25"/>
    <path d="M -2 -14 Q 3 -17 7.5 -15 M -20 -14 L -31 -12" stroke-width="1.1"/>`
    : '';
  const textBlock = nameLabel
    ? `<text x="${cx}" y="${cy + labelYOffset}" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="11.0" font-weight="800" letter-spacing="1.0" fill="#FFFFFF">${nameLabel}</text>${
        roleMutedLabel
          ? `\n  <text x="${cx}" y="${cy + labelYOffset + 14}" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" letter-spacing="0.7" fill="${theme.mutedType}">${roleMutedLabel}</text>`
          : ''
      }`
    : '';

  return `<g transform="translate(${cx}, ${cy}) scale(${scale.toFixed(3)})" fill="none" stroke="#FFFFFF" stroke-linecap="round">
    <path d="M -46 72 C -38 50, -24 44, -14 40 L 18 40 C 28 44, 38 50, 44 72" stroke-width="1.6"/>
    <path d="M -24 44 L -4 68 L 16 44" stroke-width="1.15" opacity="0.82"/>
    <path d="M -28 32 C -36 16, -38 -12, -33 -34 C -26 -56, -4 -66, 18 -60 C 34 -54, 38 -32, 36 -12 L 39 -2 L 34 10 C 33 26, 22 42, 4 46 C -12 46, -22 38, -28 32 Z" stroke-width="1.9"/>
    <path d="M -21 -21 Q -11 -25 -2 -21 M 8 -22 Q 17 -26 26 -21" stroke-width="1.5"/>
    <path d="M -19 -14 Q -11 -18 -3 -14 Q -11 -10 -19 -14 Z" fill="${theme.bgEdge}" stroke-width="1.2"/>
    <circle cx="-11" cy="-14" r="2.5" fill="#FFFFFF" stroke="none"/>
    <path d="M 9 -15 Q 16 -19 23 -15 Q 16 -11 9 -15 Z" fill="${theme.bgEdge}" stroke-width="1.2"/>
    <circle cx="16" cy="-15" r="2.4" fill="#FFFFFF" stroke="none"/>
    <path d="M 3 -20 L 9 4 C 11 8, 6 10, 1 9 M -6 21 Q 5 18 16 21 M -5 21 Q 5 26 15 21" stroke-width="1.25"/>
    <path d="M -32 -12 C -38 -10, -37 8, -30 12" stroke-width="1.2"/>
    ${beardSvg}
    ${glassesSvg}
  </g>
  ${renderCalligramRibbonsBlock(uid, prefix, cx, cy, scale, scale, theme, ribbons)}
  ${textBlock}`;
}

function drawPlotCrossHatchBand(x: number, y: number, w: number, h: number, uid: string): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${uid}-cross)" opacity="0.72"/>`;
}

// ---------------------------------------------------------------------------
// Exported 17 Midnight-Navy Calligram Figures
// ---------------------------------------------------------------------------

export const PAPER_FIGURES: PaperFigureSpec[] = [
  // =========================================================================
  // FIGURE 1 — Abyssal Midnight Navy (Wheeler & DeWitt + 2-Stage Calligram Arcs)
  // =========================================================================
  {
    id: 1,
    anchorId: 'fig-1',
    chapterAnchor: 'chapter-1',
    afterSubsectionAnchor: 'sec-1-4',
    title: 'Logical Architecture and Chapter Roadmap of the IGRT Research Article',
    caption:
      'Figure 1. Logical architecture connecting the historical foundation, HL-LHC spectral test, emerging technologies, and seven postulates (Chapter 1) to trivial bookkeeping principal PU(H) and split-included associated E_stat = P ×_{PU(H)} S(N) bundles (Chapter 2), luminal Type Ia five-scalar Horndeski gravity and Type III₁ Jacobson–CHM Araki dynamics (Chapter 3), Calibration Postulate Eq. (4.1) synchronization α_mod, GR vs. IGRT proper-time deviation (§4.2), and single-mode dispersion invariance Proposition 4.1 (§4.3) (Chapter 4), canonical BFV–BRST unfreezing and detailed-balance BKM dissipation (Chapter 5), explicit L_UV bounce and WKB barrier |T_bar|² = 0.0338 (|T_bar| = 0.184) / mass-inflation regularity (Chapter 6), observational protocols P1–P6 & Core Falsifier (Chapter 7), and Minimal Core / A_F^{H11} closure synthesis with Table 8.3–8.4 (k_eff = 2, ΔAIC = −1.84), limitations (§8.3), and Appendices A–P (Chapter 8, Figures 1–17).',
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

  <!-- Top Calligram Portraits Flanking Central Constraint Medallion -->
  ${drawDegreeMedallion(370, 224, 66, 'f1', PLATE_THEMES[1], 'WHEELER–DEWITT CONSTRAINT', 'MODULAR SYNCHRONIZATION')}
  <circle cx="370" cy="224" r="36" fill="none" stroke="#FFFFFF" stroke-width="1.15"/>
  <ellipse cx="370" cy="224" rx="52" ry="18" fill="none" stroke="#FFFFFF" stroke-width="0.9" transform="rotate(-28 370 224)"/>
  <ellipse cx="370" cy="224" rx="18" ry="52" fill="none" stroke="#FFFFFF" stroke-width="0.9" transform="rotate(-28 370 224)"/>
  <text x="370" y="228" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="14" font-weight="700" fill="#FFFFFF">Ĥ_WDW |Ψ⟩ = 0</text>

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
    labelYOffset: 86,
    phrases: ['GEOMETRODYNAMICS', 'SUPERSPACE FLOW', 'WHEELER DEWITT', 'QUANTUM FOAM', 'IT FROM BIT', 'FOUR MANIFOLD', 'CAUSAL CLOCK']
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
    labelYOffset: 86,
    phrases: ['FROZEN FORMALISM', 'CONSTRAINT KERNEL', 'DIFF INVARIANCE', 'BRYCE DEWITT', 'TIME PROBLEM', 'CANONICAL GR', 'UNITARY FLOW']
  })}

  <!-- Stage I Calligram Arc & Open Nodes (No Heavy Boxes) -->
  <path d="M 56 348 Q 370 326 684 348" fill="none" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="1.0"/>
  ${drawCalligramRibbon('f1-st1', 'M 64 346 Q 370 324 676 346', 'STAGE I · KINEMATICAL CORE &amp; MODULAR SYNCHRONIZATION (PAPER I BACKBONE)', PLATE_THEMES[1].bgBase, 8.6, 1.0, 0.92)}

  <!-- Row 1 Open Arches & Calligram Nodes -->
  <path d="M 54 374 Q 117 356 180 374" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
  <path d="M 54 456 Q 117 466 180 456" fill="none" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.9"/>
  <text x="117" y="392" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">Ch. 1: Scope</text>
  <text x="117" y="412" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.6" fill="#FFFFFF">4D Base &amp; HL-LHC</text>
  <text x="117" y="429" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.2" fill="${PLATE_THEMES[1].mutedType}">Tech (§1.1–1.4)</text>
  <text x="117" y="447" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">Eq. (1.1) · Table 1.1</text>

  <path d="M 220 374 Q 285 356 350 374" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
  <path d="M 220 456 Q 285 466 350 456" fill="none" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.9"/>
  <text x="285" y="392" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">Ch. 2: PU(H)</text>
  <text x="285" y="412" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.4" fill="#FFFFFF">Bookkeeping δ(P)=0</text>
  <text x="285" y="429" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.2" fill="${PLATE_THEMES[1].mutedType}">SLD QFI &amp; E_stat</text>
  <text x="285" y="447" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.5" fill="#FFFFFF">Eqs. (2.1)–(2.3)</text>

  <path d="M 390 374 Q 455 356 520 374" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
  <path d="M 390 456 Q 455 466 520 456" fill="none" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.9"/>
  <text x="455" y="392" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">Ch. 3: Gravity</text>
  <text x="455" y="412" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.2" fill="#FFFFFF">5-Scalar Horndeski</text>
  <text x="455" y="429" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="8.8" fill="${PLATE_THEMES[1].mutedType}">κ_ψ=2.173×10^{−21}</text>
  <text x="455" y="447" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.5" fill="#FFFFFF">Post. 3.2 · Eqs. (3.1–3)</text>

  <path d="M 560 374 Q 623 356 686 374" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
  <path d="M 560 456 Q 623 466 686 456" fill="none" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.9"/>
  <text x="623" y="392" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">Ch. 4: Clocks</text>
  <text x="623" y="412" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.3" fill="#FFFFFF">Post. α_mod · §4.2 GR–IGRT</text>
  <text x="623" y="429" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">Single-Mode Prop. 4.1</text>
  <text x="623" y="447" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.5" fill="#FFFFFF">Eqs. (4.1)–(4.3)</text>

  <path d="M 186 416 Q 200 408 214 416" fill="none" stroke="#FFFFFF" stroke-width="1.5" marker-end="url(#f1-arrow)"/>
  <path d="M 356 416 Q 370 408 384 416" fill="none" stroke="#FFFFFF" stroke-width="1.5" marker-end="url(#f1-arrow)"/>
  <path d="M 526 416 Q 540 408 554 416" fill="none" stroke="#FFFFFF" stroke-width="1.5" marker-end="url(#f1-arrow)"/>

  <!-- Inter-Stage S-Curve Calligram Ribbon -->
  <path d="M 623 466 C 623 502, 117 480, 117 522" fill="none" stroke="#FFFFFF" stroke-width="1.35" stroke-dasharray="4,3" marker-end="url(#f1-arrow)"/>
  ${drawCalligramRibbon('f1-st2', 'M 100 496 Q 370 478 640 496', 'STAGE II · UNFREEZING, STRONG-FIELD REGULARITY &amp; PHENOMENOLOGY (PAPER II)', PLATE_THEMES[1].bgBase, 8.4, 0.9, 0.94)}

  <!-- Row 2 Open Arches -->
  <path d="M 54 542 Q 117 524 180 542" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
  <path d="M 54 624 Q 117 634 180 624" fill="none" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.9"/>
  <text x="117" y="560" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">Ch. 5: Unfreezing</text>
  <text x="117" y="580" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.4" fill="#FFFFFF">Rieffel S^1, O(ℏ) Dirac</text>
  <text x="117" y="597" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">BKM KMS Dissipation</text>
  <text x="117" y="615" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">Prop. 5.1 · Eqs. (5.1–2)</text>

  <path d="M 220 542 Q 285 524 350 542" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
  <path d="M 220 624 Q 285 634 350 624" fill="none" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.9"/>
  <text x="285" y="560" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">Ch. 6: Regularity</text>
  <text x="285" y="580" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.4" fill="#FFFFFF">L_UV Bounce · Red n_T</text>
  <text x="285" y="597" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">ξ_0 = 2^{−1/4} · Echoes</text>
  <text x="285" y="615" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">Prop. 6.1 · Eqs. (6.1–3)</text>

  <path d="M 390 542 Q 455 524 520 542" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
  <path d="M 390 624 Q 455 634 520 624" fill="none" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.9"/>
  <text x="455" y="560" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">Ch. 7: Protocols</text>
  <text x="455" y="580" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.4" fill="#FFFFFF">KG w_a &lt; 0 · Y_{00} P1–P6</text>
  <text x="455" y="597" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">70.77 km/s/Mpc Bench</text>
  <text x="455" y="615" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">Eq. (7.1) · Tables 7.1–5</text>

  <path d="M 560 542 Q 623 524 686 542" fill="none" stroke="#FFFFFF" stroke-width="2.0"/>
  <path d="M 560 624 Q 623 634 686 624" fill="none" stroke="#FFFFFF" stroke-width="1.0" opacity="0.6"/>
  <text x="623" y="560" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">Ch. 8: Closure</text>
  <text x="623" y="580" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.3" fill="#FFFFFF">Core Split · ΔAIC=−1.84</text>
  <text x="623" y="597" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.0" fill="${PLATE_THEMES[1].mutedType}">R5.1/R5.2 · k_eff = 2</text>
  <text x="623" y="615" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.5" fill="#FFFFFF">Eq. (8.1) · Tables 8.1–5</text>

  <path d="M 186 584 Q 200 576 214 584" fill="none" stroke="#FFFFFF" stroke-width="1.5" marker-end="url(#f1-arrow)"/>
  <path d="M 356 584 Q 370 576 384 584" fill="none" stroke="#FFFFFF" stroke-width="1.5" marker-end="url(#f1-arrow)"/>
  <path d="M 526 584 Q 540 576 554 584" fill="none" stroke="#FFFFFF" stroke-width="1.5" marker-end="url(#f1-arrow)"/>

  <!-- Bottom Open Appendices A-P Calligram Arc & Synthesis -->
  <path d="M 56 668 Q 370 644 684 668" fill="none" stroke="#FFFFFF" stroke-width="1.3"/>
  ${drawCalligramRibbon('f1-app', 'M 64 666 Q 370 642 676 666', 'TECHNICAL APPENDICES A–P &amp; EPISTEMIC SEPARATION ARCHITECTURE', PLATE_THEMES[1].bgBase, 9.2, 0.9, 0.98)}
  <text x="66" y="712" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">MINIMAL CORE (PAPER I):</text>
  <text x="236" y="712" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[1].mutedType}">Ch. 2, Ch. 4–5, App. B, D, M, N, O.1–3 (0 Free Params · Bookkeeping PU(H))</text>
  <line x1="66" y1="728" x2="674" y2="728" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="66" y="750" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">EXTENSIONS (PAPER II):</text>
  <text x="236" y="750" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[1].mutedType}">Ch. 3, Ch. 6–7, App. A, C, E–L, P (Horndeski, L_UV Bounce, P1–P6)</text>
  <line x1="66" y1="766" x2="674" y2="766" stroke="${PLATE_THEMES[1].mutedLine}" stroke-width="0.8"/>
  <text x="370" y="794" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.5" fill="#FFFFFF">Program Closure: P(M, PU(H)) &amp; E_stat(N) → Covariant Equations → Status Table M.1 &amp; OP-1–6</text>
  <text x="370" y="820" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="${PLATE_THEMES[1].mutedType}">Calibration Postulate Eq. (4.1) · dτ_IGRT / ds_QFI = ℏ / (E_mod σ_1) · Ranked #1 CQG Architecture</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 2 — Deep Pelagic Navy (PU(H) Bookkeeping Bundle & Human Observer)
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

  <!-- Center Calligram Observer Inside Bundle Medallion -->
  ${drawDegreeMedallion(370, 224, 76, 'f2', PLATE_THEMES[2], 'PRINCIPAL PU(H) BUNDLE', 'SPLIT TYPE I FACTOR N')}
  ${drawEngravedThreeQuarterPortrait({
    cx: 370,
    cy: 218,
    scale: 0.94,
    uid: 'f2',
    theme: PLATE_THEMES[2],
    nameLabel: 'LOCAL CLOCK OBSERVER ρ(θ)',
    roleMutedLabel: 'SPLIT TYPE I FACTOR N ⊂ A(O_ext)',
    labelYOffset: 102,
    phrases: ['BOOKKEEPING BUNDLE', 'SLD QFI METRIC', 'LOCAL OBSERVER', 'SPLIT INCLUSION', 'HORIZONTAL LIFT', 'STATE FIBER']
  })}

  <!-- Left & Right Statistical Fibers (Open Contour Rings) -->
  <ellipse cx="146" cy="436" rx="100" ry="82" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
  <ellipse cx="146" cy="436" rx="82" ry="64" fill="url(#f2-cross)" stroke="${PLATE_THEMES[2].mutedType}" stroke-width="0.9" stroke-dasharray="4,3"/>
  ${drawCalligramRibbon('f2-fib1', 'M 68 394 Q 146 356 224 394', 'FIBER S(N) AT EVENT x₁', PLATE_THEMES[2].bgBase, 8.2, 0.7, 0.95)}
  <text x="146" y="408" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">Fiber S_{x_1}(N)</text>
  <text x="146" y="424" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.6" fill="${PLATE_THEMES[2].mutedType}">PU(H) states ρ(θ) ∈ S(N)</text>
  <path d="M 104 466 Q 148 442 186 420" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>
  <circle cx="148" cy="442" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[2].bgEdge}" stroke-width="1.5"/>
  <text x="146" y="490" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">Metric g_ij^QFI</text>

  <ellipse cx="594" cy="436" rx="100" ry="82" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
  <ellipse cx="594" cy="436" rx="82" ry="64" fill="url(#f2-cross)" stroke="${PLATE_THEMES[2].mutedType}" stroke-width="0.9" stroke-dasharray="4,3"/>
  ${drawCalligramRibbon('f2-fib2', 'M 516 394 Q 594 356 672 394', 'FIBER S(N) AT EVENT x₂', PLATE_THEMES[2].bgBase, 8.2, 0.7, 0.95)}
  <text x="594" y="408" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">Fiber S_{x_2}(N)</text>
  <text x="594" y="424" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.6" fill="${PLATE_THEMES[2].mutedType}">Rank-const. → 4·g_FS (S^3)</text>
  <path d="M 554 466 Q 596 442 634 420" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>
  <circle cx="596" cy="442" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[2].bgEdge}" stroke-width="1.5"/>
  <text x="594" y="490" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" font-weight="700" fill="#FFFFFF">Covariant shift D_μ</text>

  <!-- Horizontal Lift Calligram Arc -->
  <path d="M 164 434 C 296 364, 444 364, 578 432" fill="none" stroke="#FFFFFF" stroke-width="2.2" marker-end="url(#f2-arrow)"/>
  ${drawCalligramRibbon('f2-lift', 'M 210 388 Q 370 344 530 388', 'HORIZONTAL LIFT VIA PU(H) CONNECTION Aμ', PLATE_THEMES[2].bgBase, 8.8, 0.65, 0.98)}

  <!-- Fiber Projections -->
  <line x1="146" y1="518" x2="146" y2="660" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="5,3" marker-end="url(#f2-arrow)"/>
  <line x1="594" y1="518" x2="594" y2="652" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="5,3" marker-end="url(#f2-arrow)"/>
  <text x="158" y="592" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[2].mutedType}">π(S_{x_1})</text>
  <text x="582" y="592" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[2].mutedType}">π(S_{x_2})</text>

  <!-- Central Floating Calibration Formula (Open Hairlines) -->
  <path d="M 184 528 Q 370 518 556 528" fill="none" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>
  <text x="370" y="544" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="${PLATE_THEMES[2].mutedType}">CALIBRATION POSTULATE (MT-SATURATED · EQ. 4.1)</text>
  <text x="370" y="568" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">dτ = (1/c)√(−g_μν dx^μ dx^ν) = [ℏ/(E_mod·σ_1(K_ξ))] √(g_ij^QFI θ̇^i θ̇^j) dλ</text>
  <path d="M 184 580 Q 370 590 556 580" fill="none" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>

  <!-- 4D Lorentzian Base Spacetime Sheet -->
  <path d="M 88 624 C 250 610, 510 628, 668 614 L 696 756 C 510 780, 210 744, 48 766 Z" fill="url(#f2-hatch45)" stroke="#FFFFFF" stroke-width="1.7" opacity="0.88"/>
  <path d="M 102 652 C 260 640, 500 656, 672 642 M 72 722 C 230 710, 490 728, 682 712" fill="none" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>
  <line x1="230" y1="622" x2="210" y2="758" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>
  <line x1="370" y1="624" x2="365" y2="762" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>
  <line x1="515" y1="622" x2="522" y2="760" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>

  <polygon points="146,684 114,626 178,626" fill="url(#f2-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <ellipse cx="146" cy="626" rx="32" ry="6.5" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="104" y="618" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[2].mutedType}">Light Cone</text>

  <!-- Timelike Worldline + Calligram Contour -->
  <path d="M 106 688 C 280 676, 460 688, 640 672" fill="none" stroke="#FFFFFF" stroke-width="2.6" marker-end="url(#f2-arrow)"/>
  ${drawCalligramRibbon('f2-wl', 'M 180 670 C 310 660, 440 670, 565 660', 'TIMELIKE WORLDLINE ds² = gμν dxμ dxν < 0', PLATE_THEMES[2].bgBase, 8.6, 0.5, 0.96)}
  <circle cx="146" cy="684" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[2].bgEdge}" stroke-width="1.5"/>
  <text x="146" y="704" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="#FFFFFF">x(λ_1)</text>
  <circle cx="594" cy="676" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[2].bgEdge}" stroke-width="1.5"/>
  <text x="594" y="698" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="10.2" fill="#FFFFFF">x(λ_2)</text>
  <text x="370" y="744" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="12" fill="#FFFFFF">Base Spacetime (M, g_μν) · Signature (−,+,+,+) · Diff⁺(M) Invariant</text>

  <!-- Bottom Open Synthesis -->
  <line x1="68" y1="786" x2="672" y2="786" stroke="${PLATE_THEMES[2].mutedLine}" stroke-width="0.9"/>
  <text x="370" y="810" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.8" font-weight="700" fill="#FFFFFF">Projection π : E_stat = P ×_{PU(H)} S(N) → M  (Bookkeeping δ(P) = 0; Split Bound &lt; 10^{−30})</text>
  <text x="370" y="832" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[2].mutedType}">Rank-preserving statistical trajectories maintain smooth SLD pullback along Diff⁺(M) worldlines</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 3 — Nocturnal Cobalt Navy (FLRW Bounce + Friedmann & Lemaitre)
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

  <!-- Top Calligram Portraits Flanking Bounce Throat Medallion -->
  ${drawDegreeMedallion(370, 222, 64, 'f3', PLATE_THEMES[3], 'NON-SINGULAR FLRW BOUNCE', 'aₘᵢₙ > 0 · NO FOCUSING')}
  <path d="M 326 174 Q 370 222 326 270 M 414 174 Q 370 222 414 270" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
  <circle cx="370" cy="222" r="14" fill="url(#f3-dense)" stroke="#FFFFFF" stroke-width="1.3"/>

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
    labelYOffset: 84,
    phrases: ['FRIEDMANN METRIC', 'DYNAMIC COSMOS', 'HUBBLE EXPANSION', 'DUST EQUATION', 'SCALE FACTOR', 'TURNAROUND', 'UV BOUND']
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
    labelYOffset: 84,
    phrases: ['PRIMEVAL ATOM', 'COSMIC BOUNCE', 'GEORGES LEMAÎTRE', 'LIMIT CURVATURE', 'MATTER BOUNCE', 'RED TILT', 'NO CUSP']
  })}

  <!-- Open Analytical Plot Stage -->
  <text x="370" y="352" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="14" font-weight="700" fill="#FFFFFF">SCALE FACTOR TRAJECTORY a(t) / a_min ACROSS t = t_bounce</text>
  <text x="370" y="370" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[3].mutedType}">SHADED REGION: NON-SINGULAR UV TURNING-POINT ENVELOPE (k_phys ≤ M_Pl)</text>

  <rect x="${BOUNCE_DATA.uvLeftX}" y="396" width="${(BOUNCE_DATA.uvRightX - BOUNCE_DATA.uvLeftX).toFixed(1)}" height="254" fill="url(#f3-cross)" opacity="0.65"/>

  <!-- Open L-Axes & Hairline Grid -->
  <line x1="108" y1="396" x2="108" y2="650" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="108" y1="650" x2="672" y2="650" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="249" y1="396" x2="249" y2="650" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <line x1="531" y1="396" x2="531" y2="650" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <line x1="108" y1="454" x2="672" y2="454" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <line x1="108" y1="582" x2="672" y2="582" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <line x1="390" y1="396" x2="390" y2="650" stroke="#FFFFFF" stroke-width="1" stroke-dasharray="4,3" opacity="0.55"/>
  <line x1="108" y1="${BOUNCE_DATA.bounceY}" x2="672" y2="${BOUNCE_DATA.bounceY}" stroke="${PLATE_THEMES[3].mutedType}" stroke-width="1" stroke-dasharray="4,3"/>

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

  <!-- Area & Exact Bounce Curves + Calligram Curve Contour -->
  <path d="${BOUNCE_DATA.igrtAreaPath}" fill="url(#f3-hatch45)" opacity="0.52"/>
  <path d="${BOUNCE_DATA.grLeftPath}" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="6,4" opacity="0.62"/>
  <path d="${BOUNCE_DATA.grRightPath}" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="6,4" opacity="0.62"/>
  <path d="${BOUNCE_DATA.igrtPath}" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round"/>
  ${drawCalligramRibbon('f3-curv1', 'M 122 410 Q 220 462 326 488', 'CONTRACTING BRANCH · LIMITING CURVATURE', PLATE_THEMES[3].bgBase, 8.2, 0.5, 0.94)}
  ${drawCalligramRibbon('f3-curv2', 'M 454 488 Q 560 462 658 410', 'EXPANDING IGRT BOUNCE · NO FOCUSING', PLATE_THEMES[3].bgBase, 8.2, 0.5, 0.94)}

  <!-- Anchor Points & Open Callouts -->
  <circle cx="390" cy="${BOUNCE_DATA.bounceY}" r="5.5" fill="#FFFFFF" stroke="${PLATE_THEMES[3].bgEdge}" stroke-width="1.8"/>
  <circle cx="390" cy="650" r="4.5" fill="${PLATE_THEMES[3].mutedType}" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="354" y1="454" x2="386" y2="${(BOUNCE_DATA.bounceY - 6).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="348" y="446" text-anchor="end" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">ä/a = +4πGρ_max(1 + w) &gt; 0</text>
  <text x="348" y="462" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[3].mutedType}">ρ = ρ_max = 0.4094 ρ_Pl (H = 0)</text>

  <line x1="448" y1="634" x2="397" y2="647" stroke="#FFFFFF" stroke-width="1" opacity="0.8"/>
  <text x="454" y="637" text-anchor="start" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10" fill="${PLATE_THEMES[3].mutedType}">Classical GR singularity (a → 0)</text>

  <!-- Open Legend -->
  <line x1="446" y1="414" x2="474" y2="414" stroke="#FFFFFF" stroke-width="2.8"/>
  <text x="482" y="418" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">IGRT Bounce (L_UV, k_phys ≤ M_Pl)</text>
  <line x1="446" y1="436" x2="474" y2="436" stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="5,3" opacity="0.68"/>
  <text x="482" y="440" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10" fill="${PLATE_THEMES[3].mutedType}">Classical GR Limit (w = 0)</text>

  <!-- Bottom Analytical Equation -->
  <line x1="68" y1="744" x2="672" y2="744" stroke="${PLATE_THEMES[3].mutedLine}" stroke-width="0.9"/>
  <text x="370" y="776" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.5" font-weight="700" fill="#FFFFFF">H² = (8πG / 3) ρ (1 − ρ / ρ_max)   ·   General w: a(t)/a_min = [1 + (t/t_w)²]^{1/(3(1+w))}</text>
  <text x="370" y="802" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[3].mutedType}">Contracting dust bounce prevents Raychaudhuri focusing and yields exact red matter-bounce tensor tilt</text>
  <text x="370" y="824" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="#FFFFFF">App. E UV Completion · n_s = 0.964, n_T = −0.036, r = 24c_s^3 = 0.0123</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 4 — Atlantic Blueprint Navy (Klein-Gordon Thawing w(z) + Noether/Einstein)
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

  <!-- Top Calligram Portraits Flanking PNGB Potential Medallion -->
  ${drawDegreeMedallion(370, 222, 64, 'f4', PLATE_THEMES[4], 'SHIFT SYMMETRIC PNGB', 'V(φ) = V₀ [1 − cos(φ/f)]')}
  <path d="M 326 244 Q 348 184 370 244 Q 392 184 414 244" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
  <circle cx="394" cy="212" r="4.5" fill="#FFFFFF"/>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f4',
    theme: PLATE_THEMES[4],
    nameLabel: 'E. NOETHER',
    roleMutedLabel: 'GLOBAL U(1) SHIFT SYMMETRY',
    labelYOffset: 84,
    phrases: ['EMMY NOETHER', 'CONSERVED CHARGE', 'SHIFT SYMMETRY', 'PNGB POTENTIAL', 'GHOST FREE', 'THAWING FIELD', 'NON PHANTOM']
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
    labelYOffset: 84,
    phrases: ['GENERAL RELATIVITY', 'LAMBDA CDM', 'VACUUM ENERGY', 'DE SITTER LIMIT', 'REDSHIFT DRIFT', 'COSMIC HORIZON', 'FIELD EQUATION']
  })}

  <!-- Open Plot Stage -->
  <text x="370" y="352" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="14" font-weight="700" fill="#FFFFFF">RK2 NUMERICAL INTEGRATION ACROSS REDSHIFT z ∈ [0, 3]</text>
  <text x="370" y="370" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[4].mutedType}">EARLY FREEZING 1 + w ∝ (1 + z)^{−3} · THAWING TODAY TO w_0 = −0.908</text>

  <!-- Cross-hatched forbidden phantom zone below w = -1.00 -->
  <rect x="116" y="${THAW_DATA.yAtW(-1.00).toFixed(1)}" width="558" height="${(638 - THAW_DATA.yAtW(-1.00)).toFixed(1)}" fill="url(#f4-dense)" opacity="0.8"/>

  <!-- Open L-Axes & Hairline Gridlines -->
  <line x1="116" y1="398" x2="116" y2="638" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="116" y1="638" x2="674" y2="638" stroke="#FFFFFF" stroke-width="1.3"/>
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

  <!-- Hatched Thawing Margin + Numerical RK2 White Curve + Calligram Contour -->
  <path d="${THAW_DATA.thawAreaPath}" fill="url(#f4-hatch45)" opacity="0.62"/>
  <path d="${THAW_DATA.curvePath}" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round"/>
  ${drawCalligramRibbon('f4-thaw', 'M 190 482 Q 360 554 580 594', 'NON-PHANTOM THAWING · GHOST-FREE w(z) ≥ −1', PLATE_THEMES[4].bgBase, 8.4, 0.55, 0.95)}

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

  <text x="390" y="426" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">Present Thaw w_0 = −0.908 (w_a = −0.177 &lt; 0)</text>
  <text x="390" y="444" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="${PLATE_THEMES[4].mutedType}">Ghost-free non-phantom: w(z) ≥ −1 across z ≥ 0</text>
  <text x="666" y="${(THAW_DATA.yAtW(-1.00) + 14).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">Phantom regime w &lt; −1 excluded (DESI w_a &lt; −0.4 falsifier)</text>

  <line x1="68" y1="744" x2="672" y2="744" stroke="${PLATE_THEMES[4].mutedLine}" stroke-width="0.9"/>
  <text x="370" y="776" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">φ″ + 3H φ′ + (V_0 / f_φ) sin(φ / f_φ) = 0   ·   m_DE ≈ 1.30 H_0 ≈ 1.94 × 10⁻³³ eV</text>
  <text x="370" y="802" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[4].mutedType}">Decay constant fixed to reduced Planck scale f_φ = M̄_Pl = 2.435 × 10¹⁸ GeV; coupled DESI DR2 branch reaches w_0 = −0.831</text>
  <text x="370" y="824" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="#FFFFFF">Protocol P3 · SO / LiteBIRD / DESI DR2 Falsifier</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 5 — Astronomical Slate Navy (Frolov-Hayward Lapse + Frolov & Hayward)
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

  <!-- Top Calligram Portraits Flanking Concentric Horizon Cutaway Medallion -->
  ${drawDegreeMedallion(370, 222, 66, 'f5', PLATE_THEMES[5], 'DE SITTER CORE f(0) = 1', 'HORIZONS r₋ &amp; r₊ → √3 ℓ₀')}
  <circle cx="370" cy="222" r="46" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="4,3"/>
  <circle cx="370" cy="222" r="24" fill="url(#f5-dense)" stroke="#FFFFFF" stroke-width="1.5"/>
  <text x="370" y="226" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">f(0)=1</text>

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
    labelYOffset: 84,
    phrases: ['VALERY FROLOV', 'REGULAR CORE', 'APPARENT HORIZON', 'LIMIT CURVATURE', 'DE SITTER CORE', 'NO SINGULARITY', 'EXTREMAL MASS']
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
    labelYOffset: 84,
    phrases: ['SEAN HAYWARD', 'HAYWARD METRIC', 'TRAPPED POCKET', 'REMNANT Mᵣₑₘ', 'SURFACE GRAVITY', 'CORE STABILITY']
  })}

  <!-- Open Metric Plot Stage -->
  <text x="370" y="352" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="14" font-weight="700" fill="#FFFFFF">RADIAL LAPSE PROFILES f(r) ACROSS r / ℓ_0 ∈ [0, 5.5]</text>
  <text x="370" y="370" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[5].mutedType}">K_Hayward(0) = 24/ℓ₀⁴ = 48/ℓ_Pl⁴  ⇒  ℓ_0 = 2^{−1/4} ℓ_Pl  (NO SINGULARITY)</text>

  <!-- Cross-hatched regular de Sitter core band -->
  <rect x="104" y="398" width="66" height="252" fill="url(#f5-hatch45)" opacity="0.62"/>

  <!-- Open L-Axes & Hairlines -->
  <line x1="104" y1="398" x2="104" y2="650" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="104" y1="650" x2="676" y2="650" stroke="#FFFFFF" stroke-width="1.3"/>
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

  <!-- Monochrome White Curves + Calligram Contour Ribbons Along Trajectories -->
  <path d="${HAYWARD_DATA.schwarzschildPath}" fill="none" stroke="${PLATE_THEMES[5].mutedType}" stroke-width="1.8" stroke-dasharray="5,4"/>
  <path d="${HAYWARD_DATA.subExtremalPath}" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-dasharray="2,2" opacity="0.88"/>
  <path d="${HAYWARD_DATA.extremalPath}" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linecap="round"/>

  ${drawCalligramRibbon('f5-ext-rib', 'M 330 554 Q 440 492 610 454', 'EXTREMAL ZERO-T CORE  M = Mᵣₑₘ', PLATE_THEMES[5].bgBase, 8.2, 0.55, 0.96)}
  ${drawCalligramRibbon('f5-sw-rib', 'M 326 642 Q 355 588 394 548', 'SCHWARZSCHILD r → 0', PLATE_THEMES[5].bgBase, 7.6, 0.45, 0.85)}

  <circle cx="${HAYWARD_DATA.rMinusX}" cy="${HAYWARD_DATA.toY(0).toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="${PLATE_THEMES[5].bgEdge}" stroke-width="1.5"/>
  <text x="${HAYWARD_DATA.rMinusX - 8}" y="${(HAYWARD_DATA.toY(0) - 9).toFixed(1)}" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="10.6" font-weight="700" fill="#FFFFFF">r_−</text>

  <circle cx="${HAYWARD_DATA.rPlusX}" cy="${HAYWARD_DATA.toY(0).toFixed(1)}" r="4.5" fill="#FFFFFF" stroke="${PLATE_THEMES[5].bgEdge}" stroke-width="1.5"/>
  <text x="${HAYWARD_DATA.rPlusX + 9}" y="${(HAYWARD_DATA.toY(0) + 16).toFixed(1)}" text-anchor="start" font-family="'DejaVu Sans Mono', monospace" font-size="10.6" font-weight="700" fill="#FFFFFF">r_+</text>

  <circle cx="${HAYWARD_DATA.rStarX}" cy="${HAYWARD_DATA.toY(0).toFixed(1)}" r="5.4" fill="#FFFFFF" stroke="${PLATE_THEMES[5].bgEdge}" stroke-width="1.7"/>
  <line x1="${HAYWARD_DATA.rStarX}" y1="490" x2="${HAYWARD_DATA.rStarX}" y2="${(HAYWARD_DATA.toY(0) - 7).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="${HAYWARD_DATA.rStarX}" y="482" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">r_* = √3 ℓ_0 (κ_± = 0)</text>
  <text x="114" y="${(HAYWARD_DATA.toY(1) - 8).toFixed(1)}" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">Regular de Sitter Core f(0) = 1</text>

  <!-- Open Legend -->
  <line x1="406" y1="576" x2="434" y2="576" stroke="#FFFFFF" stroke-width="3.0"/>
  <text x="442" y="580" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" font-weight="700" fill="#FFFFFF">M = M_rem (Extremal Zero-T_H Core)</text>
  <line x1="406" y1="598" x2="434" y2="598" stroke="#FFFFFF" stroke-width="2.1" stroke-dasharray="2,2"/>
  <text x="442" y="602" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">M &gt; M_rem (GM/ℓ₀ = 2.0: r_− &amp; r_+)</text>
  <line x1="406" y1="620" x2="434" y2="620" stroke="${PLATE_THEMES[5].mutedType}" stroke-width="1.8" stroke-dasharray="5,4"/>
  <text x="442" y="624" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[5].mutedType}">Schwarzschild (Divergent r → 0)</text>

  <line x1="68" y1="744" x2="672" y2="744" stroke="${PLATE_THEMES[5].mutedLine}" stroke-width="0.9"/>
  <text x="370" y="776" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.0" font-weight="700" fill="#FFFFFF">f(r) = 1 − (2GMr²)/(r³ + 2GMℓ₀²)   ·   M_rem = (3√3 / 4) 2^{−1/4} M_Pl ≈ 1.092 M_Pl</text>
  <text x="370" y="802" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[5].mutedType}">Kerr–Hayward ring core curvature bounded by K(0, π/2) ≤ 48/ℓ_Pl⁴; inner surface gravity obeys max κ_− ℓ_0 = 0.9294 &lt; 1</text>
  <text x="370" y="824" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="#FFFFFF">App. E &amp; App. L · Axisymmetric Kerr–Hayward Horizon Stability</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 6 — Prussian Midnight Navy (Penrose Conformal Wedge + Penrose & Hawking)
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

  <!-- Top Calligram Portraits Flanking Conformal Null Cross Medallion -->
  ${drawDegreeMedallion(370, 222, 62, 'f6', PLATE_THEMES[6], '45° NULL COMPACTIFICATION', 'UNITARY REMNANT ISLAND')}
  <polygon points="370,174 416,222 370,270 324,222" fill="url(#f6-cross)" stroke="#FFFFFF" stroke-width="1.5"/>
  <line x1="336" y1="188" x2="404" y2="256" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="3,2"/>
  <line x1="404" y1="188" x2="336" y2="256" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="3,2"/>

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
    labelYOffset: 84,
    phrases: ['ROGER PENROSE', 'CONFORMAL WEDGE', 'NULL INFINITY', 'CAUSAL HORIZON', 'TRAPPED SURFACE', 'TIMELIKE CORE', 'EXTREMAL END']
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
    labelYOffset: 84,
    phrases: ['STEPHEN HAWKING', 'THERMAL QUANTA', 'QUANTUM ISLAND', 'UNITARY PAGE', 'REMNANT ENTROPY', 'NO SINGULARITY']
  })}

  <!-- Open Conformal Wedge + Causal Invariants Stage -->
  <text x="200" y="352" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13" font-weight="700" fill="#FFFFFF">I. CONFORMAL WEDGE (45° NULL)</text>
  <text x="518" y="352" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13" font-weight="700" fill="#FFFFFF">II. CAUSAL &amp; UNITARITY INVARIANTS</text>
  <line x1="342" y1="340" x2="342" y2="718" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.9"/>

  <polygon points="132,686 294,524 132,380" fill="url(#f6-hatch45)" opacity="0.52"/>
  <path d="M 132 686 Q 214 524 132 380" fill="none" stroke="${PLATE_THEMES[6].mutedType}" stroke-width="0.9" stroke-dasharray="2,3"/>
  <path d="M 132 686 Q 256 524 132 380" fill="none" stroke="${PLATE_THEMES[6].mutedType}" stroke-width="0.9" stroke-dasharray="2,3"/>
  <path d="M 132 524 Q 213 524 294 524" fill="none" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.9"/>

  <!-- Regular r = 0 Timelike Core -->
  <line x1="132" y1="380" x2="132" y2="686" stroke="#FFFFFF" stroke-width="3.6"/>
  <text x="120" y="520" text-anchor="end" font-family="'DejaVu Serif', Georgia, serif" font-size="11.2" font-weight="700" fill="#FFFFFF">Regular r = 0</text>
  <text x="120" y="536" text-anchor="end" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[6].mutedType}">timelike core</text>

  <!-- Null Inf Boundaries + Calligram Ribbons -->
  <line x1="132" y1="686" x2="294" y2="524" stroke="#FFFFFF" stroke-width="1.9"/>
  <line x1="294" y1="524" x2="132" y2="380" stroke="#FFFFFF" stroke-width="1.9"/>
  ${drawCalligramRibbon('f6-scri-m', 'M 146 686 L 298 534', 'ℐ⁻ PAST NULL INFINITY', PLATE_THEMES[6].bgBase, 8.2, 0.55, 0.95)}
  ${drawCalligramRibbon('f6-scri-p', 'M 146 376 L 298 514', 'ℐ⁺ FUTURE NULL INFINITY', PLATE_THEMES[6].bgBase, 8.2, 0.55, 0.95)}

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

  <!-- Open Right Ledger (Hairline Rules Only) -->
  <text x="366" y="410" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.8" font-weight="700" fill="#FFFFFF">1. Postulate I holds on outer r &gt; r_+ domains</text>
  <line x1="366" y1="426" x2="674" y2="426" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.7"/>
  <text x="366" y="454" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.6" fill="#FFFFFF">2. QES Island bounds S_rem ≤ 6.66 nats</text>
  <text x="380" y="472" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="${PLATE_THEMES[6].mutedType}">(ξ_0 = 2^{−1/4}; conditional QFC–GSL)</text>
  <line x1="366" y1="488" x2="674" y2="488" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.7"/>
  <text x="366" y="516" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.6" font-weight="700" fill="#FFFFFF">3. Remnant M_rem = (3√3/4)(ℓ_0 c^2 / G)</text>
  <text x="380" y="534" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" fill="${PLATE_THEMES[6].mutedType}">≈ 2.38×10^{−8} kg (Planckian asymptote)</text>
  <line x1="366" y1="550" x2="674" y2="550" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.7"/>
  <text x="366" y="578" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.6" fill="#FFFFFF">4. Dynamical evaporation r_± → r_* truncates</text>
  <text x="380" y="596" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[6].mutedType}">spacetime prior to Cauchy extension.</text>
  <line x1="366" y1="612" x2="674" y2="612" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.7"/>
  <text x="366" y="640" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.6" font-weight="700" fill="#FFFFFF">5. Outgoing 45° quanta carry entanglement</text>
  <text x="380" y="658" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[6].mutedType}">to ℐ⁺ preserving unitary Page recovery.</text>
  <text x="366" y="694" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">Axisymmetric Kerr/RN κ_− ℓ_0 &lt; 1 &amp; Gain 0.2048 &lt; 1</text>

  <!-- Bottom Equation -->
  <line x1="68" y1="744" x2="672" y2="744" stroke="${PLATE_THEMES[6].mutedLine}" stroke-width="0.9"/>
  <text x="370" y="778" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">S_rem ≤ 3π / √2 ≈ 6.66 nats   ·   κ_− → 0 Eliminates Mass-Inflation Instability</text>
  <text x="370" y="808" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[6].mutedType}">Evaporation converges cleanly onto a stable extremal Hayward core without naked Cauchy singularities</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 7 — Abyssal Midnight Navy (2:1 Lissajous + Metrologist & Astronomer)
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

  <!-- Top Calligram Portraits Flanking Harmonic Medallion -->
  ${drawDegreeMedallion(370, 222, 64, 'f7', PLATE_THEMES[7], 'QUADRATIC ULDM 2:1 LOCK', 'fₚₜₐ = 2 f_clock = 12.8 nHz')}
  <ellipse cx="370" cy="222" rx="48" ry="18" fill="none" stroke="#FFFFFF" stroke-width="1.3" transform="rotate(30 370 222)"/>
  <ellipse cx="370" cy="222" rx="48" ry="18" fill="none" stroke="#FFFFFF" stroke-width="1.3" transform="rotate(-30 370 222)"/>
  <circle cx="370" cy="222" r="7" fill="#FFFFFF"/>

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
    labelYOffset: 84,
    phrases: ['OPTICAL LATTICE', 'SR YTTERBIUM', 'DUAL CLOCK', 'PHASE LOCK', 'SIX POINT FOUR', 'HOLONOMY ULDM', 'METROLOGY']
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
    labelYOffset: 84,
    phrases: ['PULSAR TIMING', 'ISOTROPIC Y₀₀', 'TWELVE POINT EIGHT', 'IPTA MONOPOLE', 'RED NOISE', 'CRAMER RAO', 'SNR TWENTY FIVE']
  })}

  <!-- Open Phase Portrait Stage -->
  <text x="236" y="354" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.5" font-weight="700" fill="#FFFFFF">I. EXACT 2:1 PHASE ORBIT</text>
  <text x="536" y="354" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.5" font-weight="700" fill="#FFFFFF">II. JOINT RED-NOISE BUDGET</text>
  <line x1="386" y1="340" x2="386" y2="718" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>

  <circle cx="236" cy="491" r="96" fill="url(#f7-cross)" opacity="0.48"/>
  <line x1="169" y1="382" x2="169" y2="600" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <line x1="303" y1="382" x2="303" y2="600" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <line x1="102" y1="436" x2="370" y2="436" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <line x1="102" y1="546" x2="370" y2="546" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <line x1="90" y1="486" x2="382" y2="486" stroke="#FFFFFF" stroke-width="1.1" opacity="0.68"/>
  <line x1="236" y1="374" x2="236" y2="608" stroke="#FFFFFF" stroke-width="1.1" opacity="0.68"/>

  <!-- Exact Lissajous Envelope + Figure-8 Orbit + Calligram Contour -->
  <path d="${LISSAJOUS_OUTER}" fill="none" stroke="${PLATE_THEMES[7].mutedType}" stroke-width="1.1" stroke-dasharray="3,3"/>
  <path d="${LISSAJOUS_INNER}" fill="none" stroke="${PLATE_THEMES[7].mutedType}" stroke-width="1.1" stroke-dasharray="3,3"/>
  <path d="${LISSAJOUS_PATH}" fill="none" stroke="#FFFFFF" stroke-width="3.0" stroke-linejoin="round"/>
  ${drawCalligramRibbon('f7-liss', 'M 134 388 Q 236 352 338 388', 'EXACT 2:1 HARMONIC LISSAJOUS ORBIT', PLATE_THEMES[7].bgBase, 7.8, 0.55, 0.94)}
  <circle cx="236" cy="486" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[7].bgEdge}" stroke-width="1.5"/>
  <polygon points="318,384 329,388 320,395" fill="#FFFFFF"/>
  <polygon points="154,588 143,584 152,577" fill="#FFFFFF"/>

  <text x="236" y="630" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Dual-clock diff. x(t) = sin(ωt/2), f_clock = 6.4 nHz</text>
  <text x="64" y="491" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF" transform="rotate(-90 64 491)">PTA Y_{00} monopole y(t) = sin(ωt)</text>
  <text x="82" y="491" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[7].mutedType}" transform="rotate(-90 82 491)">f_PTA = 12.8 nHz</text>

  <!-- Right Joint Red-Noise Budget (Open Hairline Ledger) -->
  <text x="542" y="396" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">Input ULDM φ_osc &amp; Joint Red-Noise Budget</text>
  <line x1="408" y1="408" x2="674" y2="408" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <text x="408" y="434" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">□ h̄_μν = 16πG (δT_μν + δI_μν[δφ_osc^2])</text>
  <text x="408" y="458" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[7].mutedType}">m_osc ≈ 2.65×10^{−23} eV; f_DM ≤ 0.02</text>
  <text x="408" y="482" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">Amplitude: ε_0 ≈ 1.4×10^{−18} (P1 clock)</text>
  <line x1="408" y1="498" x2="674" y2="498" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <text x="408" y="524" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.5" font-weight="700" fill="#FFFFFF">Joint Clock + PTA Red-Noise Cramér–Rao:</text>
  <text x="408" y="550" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• Isotropic Y_{00} monopole (12.8 nHz)</text>
  <text x="408" y="576" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[7].mutedType}">• 5 yr (1.01 cyc, Δf = 6.34 nHz): 2.00 ± 0.25</text>
  <text x="408" y="602" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" font-weight="700" fill="#FFFFFF">• 15 yr (3.03 cyc, Δf = 2.11 nHz): 2.00 ± 0.08</text>
  <text x="420" y="622" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="${PLATE_THEMES[7].mutedType}">Joint Dual-Instrument SNR 25.1</text>
  <text x="408" y="652" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Dual ^{87}Sr/^{171}Yb clock drift + S_red ∝ f^{−13/3}</text>
  <text x="408" y="674" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="${PLATE_THEMES[7].mutedType}">TT(BIPM) / DE440 Timing Reference [106]</text>

  <line x1="68" y1="744" x2="672" y2="744" stroke="${PLATE_THEMES[7].mutedLine}" stroke-width="0.9"/>
  <text x="370" y="778" text-anchor="middle" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">Quadratic Holonomy Coupling  ⇒  f_PTA / f_clock = 2.00 ± 0.08 (15-yr Joint Budget)</text>
  <text x="370" y="808" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="${PLATE_THEMES[7].mutedType}">Monopole Y_{00} correlation distinguishes IGRT holonomy ULDM cleanly from Hellings–Downs GW quadrupole background</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 8 — Deep Pelagic Navy (Six Protocols P1–P6 + Central Metrologist)
  // =========================================================================
  {
    id: 8,
    anchorId: 'fig-8',
    chapterAnchor: 'chapter-7',
    afterSubsectionAnchor: 'sec-7-3',
    title: 'Overview of the Six Non-Null Observational & Laboratory Protocols (P1–P6)',
    caption:
      'Figure 8. Experimental roadmap summarizing non-null Protocols P1–P6 across IPTA and dual ⁸⁷Sr/¹⁷¹Yb optical lattice clocks (P1), 10⁻¹⁴ kg levitated silica nanosphere (R_sph = 1.028 μm) & 10m VLBAI interferometry (P2), Simons Observatory, LiteBIRD & DESI DR2 (P3), LVK O5 / CE / ET gravitational-wave ringdowns (P4), CANNEX / Eöt-Wash Chameleon force-gradient metrology (P5), and HL-LHC scalar portal & outer-heliosphere tracking (P6), complemented by the Core Time Mechanism Falsifier (Eq. 4.1 via P1).',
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

  <!-- Top Central Calligram Metrologist Inside 6-Spoke Astrolabe -->
  ${drawDegreeMedallion(370, 212, 68, 'f8', PLATE_THEMES[8], 'BLIND PROTOCOL SUITE P1–P6', 'INDEPENDENT FALSIFICATION')}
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
    labelYOffset: 88,
    phrases: ['PROTOCOL SUITE', 'NON NULL TESTS', 'CORE FALSIFIER', 'PRECISION CLOCK', 'NANOSPHERE', 'COSMOLOGY']
  })}

  <!-- Open 2x3 Calligram Arched Sectors (No Heavy Boxes) -->
  <line x1="370" y1="322" x2="370" y2="774" stroke="${PLATE_THEMES[8].mutedLine}" stroke-width="0.9"/>

  <!-- P1 -->
  <path d="M 54 334 Q 204 314 352 334" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="60" y="348" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P1: IPTA + ^{87}Sr/^{171}Yb Clocks</text>
  <text x="348" y="348" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">SNR 25.1</text>
  <text x="60" y="372" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Test: 2:1 lock (f_PTA = 2 f_clock = 12.8 nHz)</text>
  <text x="60" y="394" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Signal: Y_{00} monopole; m_osc = 2.65×10^{−23} eV</text>
  <text x="60" y="416" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">Bound: f_DM ≤ 0.02; 2.00 ± 0.25 (5y) / ±0.08 (15y)</text>
  <text x="60" y="442" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">2026–2040: TT(BIPM)/DE440; ε_0 ≈ 1.4×10^{−18}</text>

  <!-- P2 -->
  <path d="M 388 334 Q 538 314 686 334" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="394" y="348" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P2: 10^{−14} kg Nanospheres &amp; VLBAI</text>
  <text x="682" y="348" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">SNR 23.5</text>
  <text x="394" y="372" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Test: Γ_Araki = (κ_ψ/κ_0) Γ_DP (DP overlap)</text>
  <text x="394" y="394" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Target: R_sph = 1.028 μm SiO_2; Δx = 180 nm</text>
  <text x="394" y="416" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">Rate: Γ_Araki = 1.18 s^{−1} (η_Araki = 4/3)</text>
  <text x="394" y="442" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Falsifier: Γ_Araki &lt; 0.05 s^{−1} (2030–2038)</text>

  <!-- P3 -->
  <path d="M 54 490 Q 204 470 352 490" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="60" y="504" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P3: SO / LiteBIRD / DESI DR2</text>
  <text x="348" y="504" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">SNR 12.3</text>
  <text x="60" y="528" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Bounce: n_s = 0.964; red n_T = −0.036</text>
  <text x="60" y="550" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Tensor/NG: r = 24c_s^3 = 0.0123; f_NL^{eq} = −4.38</text>
  <text x="60" y="572" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">KG Thaw: w_0 = −0.908; w_a = −0.177 (S_8 ≤ 0.847)</text>
  <text x="60" y="598" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Falsifier: r ∉ [0.004, 0.025] or w_a &lt; −0.4</text>

  <!-- P4 -->
  <path d="M 388 490 Q 538 470 686 490" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="394" y="504" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P4: LVK–KAGRA / CE / ET Echoes</text>
  <text x="682" y="504" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">Z_global 8.57σ</text>
  <text x="394" y="528" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Test: Hayward barrier + assumed inner R_core(ω)</text>
  <text x="394" y="550" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Delays: 17.8 ms (10 M_⊙); 109.2 ms (60 M_⊙)</text>
  <text x="394" y="572" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">|T_bar|²=0.034 (int 0.184 SNR 9.2; ext ~1.7)</text>
  <text x="394" y="598" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">OP-5: 3+1D NR; GR [110] / echo [136]</text>

  <!-- P5 -->
  <path d="M 54 646 Q 204 626 352 646" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="60" y="660" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P5: CANNEX &amp; Eöt-Wash Metrology</text>
  <text x="348" y="660" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">SNR ≥ 10</text>
  <text x="60" y="684" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Test: Plate pressure ΔP_Ch (10 μm–1 cm)</text>
  <text x="60" y="706" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Sector: M_Ch = 2.44 meV; ΔP_Ch ~ 0.1–2 nN/m^2</text>
  <text x="60" y="728" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">Screen: Z_ψ = 7.05×10^{14}; Λ_local = 4.67 μeV</text>
  <text x="60" y="754" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">PPN: |γ_PPN − 1| = 1.77×10^{−11} (2026–2030)</text>

  <!-- P6 -->
  <path d="M 388 646 Q 538 626 686 646" fill="none" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="394" y="660" font-family="'DejaVu Serif', Georgia, serif" font-size="12.2" font-weight="700" fill="#FFFFFF">P6: HL-LHC Run 4/5 Portal (Φ)</text>
  <text x="682" y="660" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[8].mutedType}">&lt;0.5σ dir.</text>
  <text x="394" y="684" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Portal: Φ_portal (m_portal = 1.84 ± 0.18 TeV)</text>
  <text x="394" y="706" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Rates: σ = 0.0022–0.0087 fb (FCC-hh target)</text>
  <text x="394" y="728" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[8].mutedType}">Zh: κ_V=cos θ_H; δσ_Zh^(tree) ∈ [−0.16%, −0.64%]</text>
  <text x="394" y="754" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">EWPO ΔS=+0.00091; 3 TeV Unitarity (3000 fb⁻¹)</text>

  <!-- Bottom Core Time Mechanism Falsifier -->
  <path d="M 56 786 Q 370 766 684 786" fill="none" stroke="#FFFFFF" stroke-width="1.3"/>
  <text x="370" y="814" text-anchor="middle" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.4" font-weight="700" fill="#FFFFFF">CORE TIME MECHANISM FALSIFIER: dτ_IGRT/ds_QFI = ℏ/(E_mod σ_1) (Eq. 4.1)</text>
  <text x="370" y="834" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[8].mutedType}">TESTED AT 10^{−18} VIA P1 + TOMOGRAPHY F_Q(T) · INDEPENDENT OF HORNDESKI &amp; COSMOLOGY [106]</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 9 — Midnight Navy Calligram (FRG + CDT + TOV + Wetterich & Oppenheimer)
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

  <!-- Top Calligram Portraits Flanking Compact Star Cross-Section Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f9', PLATE_THEMES[9], 'UV FIXED POINT (g*, λ*)', 'SLy4 TOV Mₘₐₓ = 2.35 M⊙')}
  <circle cx="370" cy="220" r="28" fill="url(#f9-dense)" stroke="#FFFFFF" stroke-width="1.6"/>
  <circle cx="370" cy="220" r="44" fill="none" stroke="#FFFFFF" stroke-width="1.0" stroke-dasharray="3,2"/>
  <text x="370" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">2.35 M_⊙</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f9',
    theme: PLATE_THEMES[9],
    glasses: true,
    nameLabel: 'C. WETTERICH',
    roleMutedLabel: 'FUNCTIONAL RG FIXED POINT',
    labelYOffset: 84,
    phrases: ['C. WETTERICH', 'LITIM REGULATOR', 'UV FIXED POINT', 'g* = 1.3105', 'λ* = 0.1440', 'CDT dₛ → 2.002', 'ASYMPTOTIC SAFETY']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f9',
    theme: PLATE_THEMES[9],
    nameLabel: 'J. R. OPPENHEIMER',
    roleMutedLabel: 'RELATIVISTIC TOV EQUILIBRIUM',
    labelYOffset: 84,
    phrases: ['OPPENHEIMER', 'CAUSAL TOV', 'SLy4 NEUTRON', 'Mₘₐₓ = 2.35 M⊙', 'R₁.₄ = 11.57 km', 'TIDAL Λ = 339']
  })}

  <!-- Panel A (Open Axis Plot): Wetterich FRG & CDT d_s(sigma) Flow -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[9].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. Wetterich FRG &amp; CDT Spectral Dimension d_s(σ) Flow</text>
  <line x1="96" y1="364" x2="96" y2="522" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="522" x2="672" y2="522" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="404" x2="672" y2="404" stroke="${PLATE_THEMES[9].mutedLine}" stroke-width="0.85" stroke-dasharray="4,3"/>
  <line x1="96" y1="464" x2="672" y2="464" stroke="${PLATE_THEMES[9].mutedLine}" stroke-width="0.85" stroke-dasharray="4,3"/>

  <!-- Hatched envelope & curves -->
  <path d="M 104 472 C 220 470, 300 450, 384 418 C 460 386, 540 372, 666 370 L 666 522 L 104 522 Z" fill="url(#f9-hatch45)" opacity="0.34"/>
  <path d="M 104 472 C 220 470, 300 450, 384 418 C 460 386, 540 372, 666 370" fill="none" stroke="#FFFFFF" stroke-width="2.9"/>
  <path d="M 104 424 C 210 427, 300 448, 384 488 C 460 512, 540 518, 666 519" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-dasharray="6,4" opacity="0.88"/>
  <circle cx="104" cy="424" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[9].bgEdge}" stroke-width="1.4"/>
  <circle cx="666" cy="370" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[9].bgEdge}" stroke-width="1.4"/>

  ${drawCalligramRibbon('f9-cdt-rib', 'M 218 462 C 304 440, 392 400, 528 370', 'CDT SPECTRAL DIMENSION dₛ : 3.989 → 2.002', PLATE_THEMES[9].bgBase, 7.9, 0.5, 0.96)}
  ${drawCalligramRibbon('f9-frg-rib', 'M 228 450 C 314 472, 396 502, 544 514', 'WETTERICH FLOW g(k) → gᵢᵣ = 3.78×10⁻⁵', PLATE_THEMES[9].bgBase, 7.6, 0.45, 0.88)}

  <text x="114" y="410" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">UV Fixed Point: g_* = 1.3105, λ_* = 0.1440</text>
  <text x="536" y="392" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">CDT IR: d_s = 3.989</text>
  <text x="114" y="494" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="${PLATE_THEMES[9].mutedType}">CDT UV: d_s = 2.002</text>
  <text x="88" y="376" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[9].mutedType}">4.0</text>
  <text x="88" y="466" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[9].mutedType}">2.0</text>
  <text x="88" y="524" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[9].mutedType}">0.0</text>
  <text x="104" y="538" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">UV (k → ∞)</text>
  <text x="666" y="538" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">IR (k → 0)</text>
  <text x="64" y="560" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Borel–Padé instanton sum = 0.9126; θ_real = 4.835 &gt; 0   ·   Regge–CDT continuum bound: d_GH(M_N, M) = O(N^{−1/4})</text>

  <!-- Panel B (Open Axis Plot): Causal Type Ia TOV Mass-Radius -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[9].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. Causal Type Ia TOV Mass–Radius Curve (SLy4 + Horndeski Screening)</text>
  <line x1="96" y1="620" x2="96" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="788" x2="672" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  ${drawPlotCrossHatchBand(96, 632, 576, 36, 'f9')}
  <line x1="96" y1="668" x2="672" y2="668" stroke="#FFFFFF" stroke-width="1.1" stroke-dasharray="4,3"/>
  <text x="412" y="654" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">PSR J0740+6620: 2.08 ± 0.07 M_⊙ (NICER 1σ)</text>

  <!-- NS M(R) curve -->
  <path d="M 604 774 C 520 746, 412 708, 366 672 C 330 646, 294 632, 248 631 C 208 631, 178 640, 158 654" fill="none" stroke="#FFFFFF" stroke-width="3.0"/>
  ${drawCalligramRibbon('f9-tov-rib', 'M 332 634 C 378 666, 444 710, 568 748', 'CAUSAL SLy4 TOV · Mₘₐₓ = 2.35 M⊙', PLATE_THEMES[9].bgBase, 7.9, 0.5, 0.96)}
  <circle cx="248" cy="631" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[9].bgEdge}" stroke-width="1.5"/>
  <circle cx="384" cy="688" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[9].bgEdge}" stroke-width="1.5"/>
  <text x="116" y="625" font-family="'DejaVu Sans Mono', monospace" font-size="9.8" font-weight="700" fill="#FFFFFF">M_max = 2.35 M_⊙</text>
  <text x="396" y="692" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">1.4 M_⊙ (11.57 km, Λ=339)</text>

  <text x="88" y="636" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[9].mutedType}">2.5</text>
  <text x="88" y="704" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[9].mutedType}">1.4</text>
  <text x="88" y="788" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[9].mutedType}">0.5</text>
  <text x="148" y="806" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">10 km</text>
  <text x="380" y="806" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">12 km</text>
  <text x="640" y="806" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[9].mutedType}">14 km</text>
  <text x="64" y="832" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Interior Vainshtein suppression: 1.61×10^{−22} (c_GW ≡ c)   ·   PSR J0737-3039 TOA MCMC dipole bound: 3.44×10^{−15}</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 10 — Midnight Navy Calligram (WKB Barrier + Echoes + Kerr & Regge)
  // =========================================================================
  {
    id: 10,
    anchorId: 'fig-10',
    chapterAnchor: 'chapter-6',
    afterSubsectionAnchor: 'sec-6-3',
    title: 'WKB Hayward Barrier Power Transmission (|T_bar|² = 0.0338), Assumed Wall R_core(ω) & IMR Echo Train',
    caption:
      'Figure 10. Strong-field regular compact-object ansatz & WKB barrier transmission analysis: Left panel plots the effective Regge–Wheeler potential V_l(r_*) across the adopted Hayward–de Sitter core ansatz (ξ_0 = 2^{−1/4}), giving barrier power transmission |T_bar|² = exp(−3.386) = 0.0338 (|T_bar| = 0.184, |R_bar|² = 0.9662) paired with an assumed inner core wall R_core(ω), Kerr–Hayward Cauchy bound κ_− ℓ_0 ≤ 0.6639, and superradiance gain 0.2048 < 1. Right panel contrasts the exterior double-pass echo pulse train |T_bar|² = 0.034 (SNR_local ≈ 1.7; unobservable in current LVK O3 data with O(1) bounds [110, 136]) against interior single-pass transfer SNR_local = 9.2 (Z_global = 8.57σ 1D / 8.20σ phase-marginalized, N_trials = 280), with Δt_echo = 17.8 ms at 10 M_⊙ and OP-5 3+1D NR required before physical detection claims.',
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
    'CHAPTER 6 · STRONG-FIELD HAYWARD–KERR INTERIORS &amp; WKB BARRIER',
    'TORTOISE BARRIER |T_bar|² = 0.0338 &amp; ECHO TRAIN',
    '|T_bar|² = 0.0338 (|T_bar| = 0.184) · ASSUMED WALL R_core(ω) · KERR κ_− ℓ_0 ≤ 0.6639 · Δt_echo = 17.8 ms',
    'FIG. 10 · SECTION 6.3 &amp; APPENDICES E, O, P · WKB CAVITY ANSATZ'
  )}

  <!-- Top Calligram Portraits Flanking Oblate Kerr Ergosphere Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f10', PLATE_THEMES[10], 'KERR–HAYWARD κ₋ ℓ₀ ≤ 0.6639', 'ASSUMED CAVITY WALL Rcore(ω)')}
  <ellipse cx="370" cy="220" rx="50" ry="30" fill="url(#f10-cross)" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="4,3"/>
  <circle cx="370" cy="220" r="22" fill="${PLATE_THEMES[10].panelDeep}" stroke="#FFFFFF" stroke-width="1.6"/>
  <text x="370" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">a_* &lt; 1</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f10',
    theme: PLATE_THEMES[10],
    nameLabel: 'R. P. KERR',
    roleMutedLabel: 'AXISYMMETRIC ROTATING CORE',
    labelYOffset: 84,
    phrases: ['ROY P. KERR', 'ROTATING METRIC', 'CAUCHY BOUND', 'GAIN 0.2048 < 1', 'ERGOSPHERE', 'RING HORIZON']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f10',
    theme: PLATE_THEMES[10],
    beard: true,
    nameLabel: 'T. REGGE',
    roleMutedLabel: 'PERTURBATIVE WAVE BARRIER',
    labelYOffset: 84,
    phrases: ['TULLIO REGGE', 'TORTOISE r*', 'WKB BARRIER', '|T̄|² = 0.0338', 'ECHO Δt = 17.8 ms', 'RINGDOWN QNM']
  })}

  <!-- Panel A (Open Axis Plot): Tortoise Potential V_2(r_*) -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[10].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. Effective Regge–Wheeler Barrier V_2(r_*) &amp; Assumed R_core(ω) Wall</text>
  <line x1="86" y1="364" x2="86" y2="522" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="86" y1="522" x2="672" y2="522" stroke="#FFFFFF" stroke-width="1.3"/>
  ${drawPlotCrossHatchBand(86, 364, 74, 158, 'f10')}
  <path d="M 86 378 L 122 506 C 210 514, 310 514, 368 488 C 424 458, 444 376, 476 374 C 508 374, 540 464, 592 500 C 626 513, 654 516, 672 517" fill="none" stroke="#FFFFFF" stroke-width="2.9"/>
  <line x1="122" y1="438" x2="574" y2="438" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="5,3" opacity="0.88"/>

  ${drawCalligramRibbon('f10-tun-rib', 'M 176 426 Q 340 424 504 426', '|T̄|² = 0.0338  ·  |T̄| = 0.184  ·  ASSUMED CORE WALL', PLATE_THEMES[10].bgBase, 7.9, 0.5, 0.96)}

  <text x="94" y="378" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Wall R_core</text>
  <text x="476" y="366" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">r_peak ≈ 3M</text>
  <text x="196" y="458" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">|T_bar|² = 0.0338 (|T_bar| = 0.184)</text>
  <text x="86" y="538" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[10].mutedType}">r_* → −∞ (Core Wall)</text>
  <text x="672" y="538" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[10].mutedType}">r_* → +∞ (ℐ^+)</text>
  <text x="64" y="560" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Kerr κ_− ℓ_0 ≤ 0.6639; Gain 0.2048 &lt; 1; Mass inflation &lt; 0.41 ρ_Pl   ·   LVK O3 echo limits O(1) [110, 136]</text>

  <!-- Panel B (Open Axis Waveform): 30+30 M_sun IMR Ringdown + Echo Pulses -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[10].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. 30+30 M_⊙ IMR Ringdown h_{22}(t) &amp; Double-Pass vs. Single-Pass Echoes</text>
  <line x1="86" y1="622" x2="86" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="86" y1="788" x2="672" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="86" y1="705" x2="672" y2="705" stroke="${PLATE_THEMES[10].mutedLine}" stroke-width="0.95"/>

  <!-- Chirp -> Merger -> Ringdown -> Echo 1 -> Echo 2 -->
  <path d="M 92 705 Q 112 686 132 705 T 168 705 T 204 705 C 216 632, 228 628, 240 705 C 252 764, 264 658, 276 705 C 288 730, 300 690, 312 705 L 404 705 C 414 666, 424 744, 434 705 C 444 684, 454 726, 464 705 L 552 705 C 562 692, 572 718, 582 705 L 668 705" fill="none" stroke="#FFFFFF" stroke-width="2.6"/>
  ${drawCalligramRibbon('f10-echo-rib', 'M 284 654 Q 428 640 584 676', 'IMR RINGDOWN + DOUBLE / SINGLE ECHO CAVITY', PLATE_THEMES[10].bgBase, 7.8, 0.48, 0.94)}

  <text x="240" y="636" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">Merger + QNM</text>
  <text x="434" y="668" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Echo 1 (ext 0.034 / int 0.184)</text>
  <text x="568" y="690" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="${PLATE_THEMES[10].mutedType}">Echo 2</text>

  <text x="92" y="806" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[10].mutedType}">0 ms</text>
  <text x="434" y="806" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="#FFFFFF">+Δt_echo (17.8 ms / 10 M_⊙)</text>
  <text x="668" y="806" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[10].mutedType}">2Δt_echo</text>
  <text x="64" y="832" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Int SNR 9.2 (Z=8.57σ / 8.20σ, N=280) vs. Ext SNR~1.7   ·   OP-5: Full 3+1D NR required before detection claim</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 11 — Midnight Navy Calligram (MCMC Posterior + Halo + Hubble/Leavitt)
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

  <!-- Top Calligram Portraits Flanking Acoustic Horizon Ring Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f11', PLATE_THEMES[11], 'SOUND HORIZON rₛ × 0.9518', 'JOINT 5D MCMC · ΔAIC = −1.84')}
  <circle cx="370" cy="220" r="40" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="4,3"/>
  <circle cx="370" cy="220" r="24" fill="url(#f11-cross)" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="370" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">r_s × 0.95</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f11',
    theme: PLATE_THEMES[11],
    nameLabel: 'E. P. HUBBLE',
    roleMutedLabel: 'COSMIC EXPANSION RATE H_0',
    labelYOffset: 84,
    phrases: ['EDWIN HUBBLE', 'H₀ = 70.74 ± 0.70', 'fₑdₑ = 0.148', '5D MCMC CHAIN', 'R̂ − 1 = 0.0053', 'DESI DR2 FIT']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f11',
    theme: PLATE_THEMES[11],
    nameLabel: 'H. S. LEAVITT',
    roleMutedLabel: 'DISTANCE LADDER CALIBRATION',
    labelYOffset: 84,
    phrases: ['H. S. LEAVITT', 'CEPHEID LADDER', 'SH0ES 1.8σ', 'SOUND HORIZON', '2% ULDM HALO', 'TRANSFER T(k)']
  })}

  <!-- Panel A (Open Axis Plot): 5D MCMC Posterior -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[11].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. 5D MCMC Posterior (H_0 vs. S_8, 8,000 Steps, R̂ − 1 = 0.0053)</text>
  <line x1="96" y1="364" x2="96" y2="522" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="522" x2="672" y2="522" stroke="#FFFFFF" stroke-width="1.3"/>

  <!-- SH0ES vertical band -->
  <rect x="488" y="364" width="96" height="158" fill="url(#f11-hatch45)" opacity="0.48"/>
  <line x1="488" y1="364" x2="488" y2="522" stroke="${PLATE_THEMES[11].mutedLine}" stroke-width="0.9" stroke-dasharray="3,3"/>
  <line x1="584" y1="364" x2="584" y2="522" stroke="${PLATE_THEMES[11].mutedLine}" stroke-width="0.9" stroke-dasharray="3,3"/>
  <text x="536" y="378" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">SH0ES 73.0</text>
  <!-- Planck contour -->
  <ellipse cx="204" cy="424" rx="28" ry="24" fill="url(#f11-cross)" stroke="${PLATE_THEMES[11].mutedType}" stroke-width="1.2"/>
  <text x="204" y="392" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">ΛCDM (3.8σ)</text>
  <!-- IGRT MCMC Contour -->
  <ellipse cx="424" cy="444" rx="64" ry="34" fill="url(#f11-dense)" stroke="#FFFFFF" stroke-width="2.2"/>
  <circle cx="424" cy="444" r="4.5" fill="#FFFFFF"/>
  ${drawCalligramRibbon('f11-mcmc-rib', 'M 364 408 Q 424 396 484 408', 'EARLY-BRAIDING H₀ = 70.74 ± 0.70', PLATE_THEMES[11].bgBase, 7.8, 0.5, 0.96)}
  <text x="424" y="496" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">IGRT MCMC: 70.74 ± 0.70 (1.8σ SH0ES · Bench 70.77)</text>

  <text x="88" y="376" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">0.86</text>
  <text x="88" y="446" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">0.82</text>
  <text x="88" y="520" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">0.76</text>
  <text x="160" y="538" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">67.4</text>
  <text x="410" y="538" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="#FFFFFF">70.5</text>
  <text x="640" y="538" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">74.0 km/s/Mpc</text>
  <text x="64" y="560" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• k_eff = 2 ⇒ ΔAIC = −1.84 (ΛCDM Δ_i &lt; 2 substantial support), Δln Z = +1.42 · w_0 = −0.831, w_a = −0.542 (DESI DR2)</text>

  <!-- Panel B (Open Axis Plot): Transfer T_IGRT(k)/T_EH & Halo Profile -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[11].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. Transfer T_IGRT(k)/T_EH &amp; Virialized Halo Screening</text>
  <line x1="96" y1="622" x2="96" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="788" x2="672" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="654" x2="672" y2="654" stroke="${PLATE_THEMES[11].mutedType}" stroke-width="1.0" stroke-dasharray="4,3"/>
  <!-- 2% ULDM suppression curve -->
  <path d="M 96 654 L 296 655 C 380 658, 460 686, 536 722 C 584 742, 628 744, 672 744" fill="none" stroke="#FFFFFF" stroke-width="2.9"/>
  <!-- Halo Vainshtein curve -->
  <path d="M 96 778 C 230 774, 380 762, 510 748 C 580 738, 632 726, 672 714" fill="none" stroke="#FFFFFF" stroke-width="2.0" stroke-dasharray="5,3" opacity="0.82"/>

  ${drawCalligramRibbon('f11-tk-rib', 'M 332 652 C 424 672, 494 704, 608 734', '2% ULDM TRANSFER T(k) · ΔP/P = −3.96%', PLATE_THEMES[11].bgBase, 7.8, 0.45, 0.96)}

  <text x="110" y="644" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" fill="${PLATE_THEMES[11].mutedType}">ΛCDM Baseline (1.000)</text>
  <text x="518" y="704" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">Ly-α k=10: ΔP/P = −3.96%</text>
  <text x="658" y="770" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" fill="#FFFFFF">Virialized Halo |h_b/h_+| = 1.9×10^{−13}</text>

  <text x="88" y="658" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">1.00</text>
  <text x="88" y="746" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[11].mutedType}">0.96</text>
  <text x="100" y="806" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">0.01 h/Mpc</text>
  <text x="380" y="806" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">1.0</text>
  <text x="668" y="806" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[11].mutedType}">10 h/Mpc</text>
  <text x="64" y="832" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• 1-Loop Bispectrum F_2^IGRT/F_2^GR = 1.00024; τ_re = 0.0537   ·   CMB C_ℓ^{TT,TE,EE} &amp; N^{(0)}/N^{(1)} bias &lt; 0.15%</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 12 — Midnight Navy Calligram (Tomography F_Q(T) & Var(n̂), 5-Channel Rejection)
  // =========================================================================
  {
    id: 12,
    anchorId: 'fig-12',
    chapterAnchor: 'chapter-7',
    afterSubsectionAnchor: 'sec-7-3',
    title: 'Cryogenic Qubit Tomography F_Q(T) = tanh²(x/2) & Bosonic Var(n̂), BMV Phase, and Five-Channel Discrimination',
    caption:
      'Figure 12. Reconciled cryogenic thermometry and orthogonal rival discrimination (Triage 1): Left panel plots exact two-level unitary precession Fisher information F_Q(T) = tanh²(x/2) (solid: 0.9676 at 50 mK, V = 0.9837 → 0.2883 at 200 mK, V = 0.5370; σ_1^(qubit) = 0.4320 → 0.5061) alongside bosonic cavity variance Var(n̂) = 1/[4 sinh²(x/2)] (dashed: 0.00837 → 0.6170) at 5 GHz, replacing retracted transmon frequency shifts with Eq. (O.1) tomography plus BMV witness Δφ_BMV = 1.055 rad. Right panel shows joint 5-channel rival rejection.',
    isSchematic: false,
    bgHex: PLATE_THEMES[12].bgBase,
    borderHex: PLATE_THEMES[12].mutedLine,
    mutedHex: PLATE_THEMES[12].mutedType,
    shadeLabel: `${PLATE_THEMES[12].family} · ${PLATE_THEMES[12].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Qubit F_Q(T) tomography and bosonic Var(n-hat) curve plus 5-channel rival rejection comparison chart">
  <defs>${buildPlateDefs('f12', PLATE_THEMES[12])}</defs>
  ${buildPlateFrame(
    'f12',
    PLATE_THEMES[12],
    'CHAPTER 7 · CRYO-QUBIT F_Q(T) TOMOGRAPHY &amp; RIVAL DISCRIMINATION',
    'F_Q(T) = tanh²(x/2), Var(n̂) &amp; FIVE CHANNELS',
    'APP. O EQ. (O.1) · F_Q(50 mK) = 0.9676 · Var(n̂) = 0.00837→0.6170 · Δφ_BMV = 1.055 rad',
    'FIG. 12 · SECTION 7.3 &amp; APPENDIX O · JOINT 5-CHANNEL DISCRIMINATION'
  )}

  <!-- Top Calligram Portraits Flanking Dilution Cryostat & Qubit Cavity Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f12', PLATE_THEMES[12], 'RAMSEY TOMOGRAPHY 50–250 mK', 'BMV WITNESS Δφ = 1.055 RAD')}
  <circle cx="370" cy="220" r="36" fill="none" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="3,2"/>
  <circle cx="370" cy="220" r="22" fill="url(#f12-cross)" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="370" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">5 GHz</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f12',
    theme: PLATE_THEMES[12],
    beard: true,
    nameLabel: 'J. S. BELL',
    roleMutedLabel: 'ENTANGLEMENT WITNESS Δφ_BMV',
    labelYOffset: 84,
    phrases: ['JOHN S. BELL', 'BMV WITNESS', 'Δφ = 1.055 RAD', 'QUANTUM FISHER', 'FQ(T) = tanh²', 'NON-CLASSICAL']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f12',
    theme: PLATE_THEMES[12],
    nameLabel: 'N. BOHR',
    roleMutedLabel: 'MEASUREMENT COMPLEMENTARITY',
    labelYOffset: 84,
    phrases: ['NIELS BOHR', 'COMPLEMENTARITY', '5 GHz CAVITY', 'VAR(n̂) BOSONIC', 'CRYO RAMSEY', '5-CHANNEL TEST']
  })}

  <!-- Panel A (Open Axis Plot): Qubit Tomography F_Q(T) & Bosonic Var(n̂) -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[12].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. Qubit F_Q(T) = tanh²(x/2) [Solid] &amp; Bosonic Var(n̂) [Dashed] at 5 GHz</text>
  <line x1="96" y1="364" x2="96" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="520" x2="672" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="440" x2="672" y2="440" stroke="${PLATE_THEMES[12].mutedLine}" stroke-width="0.85" stroke-dasharray="4,3"/>

  <!-- F_Q(T) curve (solid + cross-hatch area) -->
  <path d="M 116 371 C 190 388, 280 420, 391 449 C 475 466, 560 477, 666 485 L 666 520 L 116 520 Z" fill="url(#f12-hatch45)" opacity="0.34"/>
  <path d="M 116 371 C 190 388, 280 420, 391 449 C 475 466, 560 477, 666 485" fill="none" stroke="#FFFFFF" stroke-width="3.0"/>
  <!-- Bosonic Var(n_hat) rising curve (dashed) -->
  <path d="M 116 513 C 190 509, 280 494, 391 469 C 475 446, 560 411, 666 367" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-dasharray="6,4" opacity="0.9"/>

  ${drawCalligramRibbon('f12-fq-rib', 'M 176 382 C 254 404, 326 426, 408 446', 'QUBIT FQ(T) = tanh²(x/2)', PLATE_THEMES[12].bgBase, 7.8, 0.5, 0.96)}
  ${drawCalligramRibbon('f12-var-rib', 'M 218 494 C 314 480, 412 454, 526 410', 'BOSONIC CAVITY VAR(n̂)', PLATE_THEMES[12].bgBase, 7.6, 0.45, 0.9)}

  <circle cx="116" cy="371" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[12].bgEdge}" stroke-width="1.4"/>
  <circle cx="528" cy="471" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[12].bgEdge}" stroke-width="1.4"/>
  <circle cx="528" cy="423" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[12].bgEdge}" stroke-width="1.4"/>

  <text x="128" y="382" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">50 mK: F_Q=0.9676 (V=0.9837)</text>
  <text x="528" y="497" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">200 mK: F_Q=0.2883</text>
  <text x="528" y="394" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Var(n̂)=0.6170</text>

  <text x="88" y="370" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[12].mutedType}">1.0</text>
  <text x="88" y="443" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[12].mutedType}">0.5</text>
  <text x="88" y="516" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[12].mutedType}">0.0</text>
  <text x="116" y="538" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[12].mutedType}">50 mK</text>
  <text x="391" y="538" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[12].mutedType}">150 mK</text>
  <text x="666" y="538" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[12].mutedType}">250 mK</text>
  <text x="64" y="560" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• σ_1^(qubit) = 0.4320→0.5061 (bosonic 0.4392→0.9424)   ·   BMV witness Δφ_BMV = 1.055 rad (ΔG/G = 2.73×10^{−15})</text>

  <!-- Panel B (Open Horizontal Hatched Bars): Five-Channel Rival Exclusion -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[12].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. Five-Channel Mahalanobis Rival Exclusion (σ Significance)</text>
  <line x1="242" y1="624" x2="242" y2="790" stroke="#FFFFFF" stroke-width="1.2"/>

  <!-- Cross-hatched monochrome white horizontal bars -->
  <text x="68" y="644" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Standard ΛCDM</text>
  <rect x="242" y="632" width="380" height="14" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="630" y="643" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">11.8σ</text>

  <text x="68" y="670" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Plain Quintessence</text>
  <rect x="242" y="658" width="328" height="14" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="578" y="669" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">10.2σ</text>

  <text x="68" y="696" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Pure Quadratic ULDM</text>
  <rect x="242" y="684" width="302" height="14" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="552" y="695" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">9.4σ</text>

  <text x="68" y="722" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Brans–Dicke / Verlinde</text>
  <rect x="242" y="710" width="350" height="14" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="600" y="721" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">10.9σ</text>

  <text x="68" y="748" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Page–Wootters (Kin.)</text>
  <rect x="242" y="736" width="238" height="14" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="488" y="747" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">7.4σ</text>

  <text x="68" y="774" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Diósi–Penrose Only</text>
  <rect x="242" y="762" width="316" height="14" fill="url(#f12-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="566" y="773" font-family="'DejaVu Sans Mono', monospace" font-size="9.6" font-weight="700" fill="#FFFFFF">9.8σ</text>

  <line x1="403" y1="624" x2="403" y2="790" stroke="#FFFFFF" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="409" y="794" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="${PLATE_THEMES[12].mutedType}">5σ Discovery Threshold</text>
  <text x="64" y="818" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Channels: Eq.(O.1) F_Q(T) + P1 2:1 + P3 red n_T + P5 M_Ch + P6 Φ_portal   ·   M_Ch = 2.44 meV, m_osc = 2.65×10^{−23} eV</text>
  <text x="64" y="838" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="${PLATE_THEMES[12].mutedType}">Orthogonal non-null falsification across Ramsey tomography &amp; 5-sector phenomenological channels</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 13 — Midnight Navy Calligram (Split Nuclearity c_DL & Massless Cavity)
  // =========================================================================
  {
    id: 13,
    anchorId: 'fig-13',
    chapterAnchor: 'chapter-2',
    afterSubsectionAnchor: 'sec-2-1',
    title: 'Split Type I Nuclearity Bound f(c_DL) < 10⁻³⁰ and Massless Cavity Polynomial Leakage',
    caption:
      'Figure 13. Split inclusion stability over local Type III₁ algebras (Table 2.1): Panel A plots the parameterized Buchholz–Wichmann nuclearity corridor bound f(c_DL) = c_DL (ℓ_Pl/ε_det)² exp(−Δm δr_eff) across sensitivity window c_DL ∈ [10⁻⁴, 10⁴] at ε_det = 1 μm, demonstrating robust satisfaction of f(c_DL) ≪ 10⁻³⁰ in gapped sectors. Panel B illustrates massless Δm → 0 polynomial tail decay O((ε_det/δr_eff)^p) (p ≥ 4) regulated by cavity IR gap ω_min ~ c/L_cav: a benchtop 1.0 cm cavity yields leakage < 10⁻¹² while KAGRA (3 km, F ~ 1500) maps into ω_min ~ 33 Hz alongside Type II_∞ crossed-product A(V) ⋊ ℝ regularization [36, 120, 121, 126].',
    isSchematic: false,
    bgHex: PLATE_THEMES[13].bgBase,
    borderHex: PLATE_THEMES[13].mutedLine,
    mutedHex: PLATE_THEMES[13].mutedType,
    shadeLabel: `${PLATE_THEMES[13].family} · ${PLATE_THEMES[13].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Split Type I nuclearity corridor bound f(c_DL) and massless cavity leakage chart">
  <defs>${buildPlateDefs('f13', PLATE_THEMES[13])}</defs>
  ${buildPlateFrame(
    'f13',
    PLATE_THEMES[13],
    'CHAPTER 2 · SPLIT TYPE I NUCLEARITY CORRIDOR &amp; CROSSED-PRODUCT BRIDGE',
    'f(c_DL) &lt; 10^{−30} &amp; MASSLESS CAVITY IR GAP',
    'c_DL ∈ [10^{−4}, 10^4] · L_cav = 1.0 cm (&lt; 10^{−12}) · KAGRA 3 km F~1500 · A(V) ⋊ ℝ',
    'FIG. 13 · SECTION 2.1 · TABLE 2.1 &amp; APPENDIX D'
  )}

  <!-- Top Calligram Portraits Flanking Split Inclusion Wedges Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f13', PLATE_THEMES[13], 'DOPLICHER–LONGO CORRIDOR δrₑff', 'SPLIT TYPE I FACTOR N ⊂ Ã')}
  <circle cx="370" cy="220" r="38" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="3,2"/>
  <polygon points="370,192 400,220 370,248 340,220" fill="url(#f13-cross)" stroke="#FFFFFF" stroke-width="1.5"/>
  <text x="370" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">N ⊂ Ã</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f13',
    theme: PLATE_THEMES[13],
    glasses: true,
    nameLabel: 'D. BUCHHOLZ',
    roleMutedLabel: 'MODULAR NUCLEARITY [121]',
    labelYOffset: 84,
    phrases: ['DETLEV BUCHHOLZ', 'NUCLEARITY', 'CORRIDOR f(cDL)', 'f < 10⁻³⁰ BOUND', 'GAPPED QFT', 'TYPE III₁ SPLIT']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f13',
    theme: PLATE_THEMES[13],
    nameLabel: 'S. DOPLICHER',
    roleMutedLabel: 'SPLIT TYPE I FACTOR N [120]',
    labelYOffset: 84,
    phrases: ['SERGIO DOPLICHER', 'FACTOR N ⊂ Ã', 'CAVITY IR GAP', 'KAGRA 3 km F1500', 'TYPE II∞ BRIDGE', 'TRACE IDENTITY']
  })}

  <!-- Panel A (Open Axis Plot): f(c_DL) log-log window -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[13].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. Gapped Nuclearity Bound log₁₀ f(c_DL) Across c_DL ∈ [10⁻⁴, 10⁴]</text>
  <line x1="96" y1="364" x2="96" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="520" x2="672" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <!-- 10^-30 Ceiling Threshold -->
  <line x1="96" y1="384" x2="672" y2="384" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="664" y="376" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">Admissible Ceiling f = 10^{−30}</text>

  <!-- Gapped lines scaling linearly in log-log (log f = const + log c_DL) -->
  <polygon points="116,492 652,420 652,520 116,520" fill="url(#f13-hatch45)" opacity="0.34"/>
  <line x1="116" y1="492" x2="652" y2="420" stroke="#FFFFFF" stroke-width="2.9"/>
  <line x1="116" y1="506" x2="652" y2="450" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="6,3"/>
  ${drawCalligramRibbon('f13-nuc-rib', 'M 148 476 Q 384 446 620 416', 'GAPPED NUCLEARITY WINDOW f(cDL) ≪ 10⁻³⁰', PLATE_THEMES[13].bgBase, 7.8, 0.5, 0.96)}
  <circle cx="384" cy="456" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[13].bgEdge}" stroke-width="1.4"/>
  <text x="384" y="438" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">c_DL = 1 (Δm δr_eff = 20): f ~ 10^{−66}</text>
  <text x="530" y="488" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[13].mutedType}">Δm δr_eff = 36 (≪ 10^{−30})</text>

  <text x="88" y="388" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[13].mutedType}">−30</text>
  <text x="88" y="456" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[13].mutedType}">−66</text>
  <text x="88" y="516" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[13].mutedType}">−80</text>
  <text x="116" y="538" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[13].mutedType}">c_DL = 10^{−4}</text>
  <text x="384" y="538" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[13].mutedType}">c_DL = 1</text>
  <text x="652" y="538" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[13].mutedType}">c_DL = 10⁴</text>
  <text x="64" y="560" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Full window c_DL ∈ [10^{−4}, 10⁴] stays &gt;30 decades below f = 10^{−30} across ε_det = 1 μm (Table 2.1)</text>

  <!-- Panel B (Open Axis Plot): Massless Cavity Polynomial Leakage & Type II_infty Bridge -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[13].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. Massless Sector O((ε_det/δr_eff)^p) Decay &amp; Crossed-Product Regularization</text>
  <line x1="96" y1="622" x2="96" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="788" x2="672" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <path d="M 116 644 L 360 706 L 652 780" fill="none" stroke="#FFFFFF" stroke-width="2.9"/>
  <path d="M 116 660 L 360 736 L 652 784" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-dasharray="5,3"/>
  ${drawCalligramRibbon('f13-cav-rib', 'M 148 646 Q 350 694 596 756', 'MASSLESS POLYNOMIAL TAIL p ≥ 4 · L_cav = 1.0 cm', PLATE_THEMES[13].bgBase, 7.8, 0.45, 0.96)}
  <circle cx="480" cy="737" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[13].bgEdge}" stroke-width="1.4"/>
  <text x="480" y="718" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">L_cav = 1.0 cm (&lt; 10^{−12})</text>
  <text x="130" y="694" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="#FFFFFF">p = 4: O((ε_det/δr_eff)⁴)</text>
  <text x="130" y="762" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[13].mutedType}">KAGRA 3 km (F~1500): ω_min ~ 33 Hz; Type II_∞ A(V)⋊ℝ</text>
  <text x="88" y="644" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[13].mutedType}">10^{−4}</text>
  <text x="88" y="738" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[13].mutedType}">10^{−12}</text>
  <text x="116" y="806" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[13].mutedType}">ε_det/δr_eff = 10^{−1}</text>
  <text x="652" y="806" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[13].mutedType}">ε_det/δr_eff = 10^{−4}</text>
  <text x="64" y="832" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Unitary trace identity Tr̂(a e^{−h/T}) = ⟨Ω|π_0(a) e^{−β(H_obs+H_0)}|Ω⟩ (Type II_∞ bridge, OP-2)</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 14 — Midnight Navy Calligram (Accelerated Clock & Bailey Muon Bounds)
  // =========================================================================
  {
    id: 14,
    anchorId: 'fig-14',
    chapterAnchor: 'chapter-4',
    afterSubsectionAnchor: 'sec-4-2',
    title: 'Accelerated Clock Shift δτ/τ_GR and Optical, BBR, Rotor & Bailey Muon Empirical Bounds',
    caption:
      'Figure 14. Relativistic clock synchronization under proper acceleration (Table 4.2, §4.2): Panel A plots exact smooth quadrature E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] against dimensionless acceleration a/a_* (a_* = c ω_0), eliminating any corner singularity at a_* and generating quadratic correction |δτ/τ_GR| = ½(a/a_*)² at sub-critical accelerations. Panel B compares empirical fractional timing floors across optical lattice clocks (< 10⁻¹⁸), 300 K blackbody-radiation Stark shifts (~10⁻¹⁵–10⁻¹⁶), Mössbauer rotors (< 10⁻¹⁵ vs. IGRT 10⁻⁴⁴), and CERN Bailey muon storage rings (a ≈ 1.0×10¹⁸ m/s², < 10⁻³ vs. IGRT ~−2.2×10⁻²⁸) [83, 84, 90, 106, 124, 125].',
    isSchematic: false,
    bgHex: PLATE_THEMES[14].bgBase,
    borderHex: PLATE_THEMES[14].mutedLine,
    mutedHex: PLATE_THEMES[14].mutedType,
    shadeLabel: `${PLATE_THEMES[14].family} · ${PLATE_THEMES[14].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Accelerated clock shift smooth quadrature and Bailey muon empirical clock bounds chart">
  <defs>${buildPlateDefs('f14', PLATE_THEMES[14])}</defs>
  ${buildPlateFrame(
    'f14',
    PLATE_THEMES[14],
    'CHAPTER 4 · PROPER-ACCELERATION CLOCK SHIFT &amp; EMPIRICAL FLOORS',
    'ACCELERATED δτ/τ_GR &amp; BAILEY MUON BOUNDS',
    'E_mod^(smooth) = √[(ℏω_0)² + (2π k_B T_U)²] · BAILEY a ~ 10¹⁸ m/s² (&lt; 10⁻³) · OPTICAL &lt; 10⁻¹⁸',
    'FIG. 14 · SECTION 4.2 · TABLE 4.2 &amp; EQUATION (4.2)'
  )}

  <!-- Top Calligram Portraits Flanking Rindler Hyperbola Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f14', PLATE_THEMES[14], 'FERMI–WALKER ACCELERATION a', 'UNRUH BATH Tᵤ = ℏa / (2π kBc)')}
  <line x1="330" y1="250" x2="410" y2="190" stroke="${PLATE_THEMES[14].mutedLine}" stroke-width="1.2" stroke-dasharray="3,2"/>
  <path d="M 384 188 Q 398 220, 384 252" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>
  <text x="352" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">T_U</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f14',
    theme: PLATE_THEMES[14],
    beard: true,
    nameLabel: 'W. G. UNRUH',
    roleMutedLabel: 'ACCELERATION BATH T_U [124]',
    labelYOffset: 84,
    phrases: ['WILLIAM G. UNRUH', 'RINDLER HORIZON', 'BATH Tᵤ = ℏa/2πkBc', 'SMOOTH QUADRATURE', 'NO CORNER AT a*', 'FERMI–WALKER']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f14',
    theme: PLATE_THEMES[14],
    glasses: true,
    nameLabel: 'J. BAILEY (CERN)',
    roleMutedLabel: 'CLOCK HYPOTHESIS MUON RING [125]',
    labelYOffset: 84,
    phrases: ['J. BAILEY CERN', 'MUON RING g−2', 'a ≈ 10¹⁸ m/s²', 'FLOOR < 10⁻³', 'IGRT ~ 2×10⁻²⁸', 'OPTICAL < 10⁻¹⁸']
  })}

  <!-- Panel A (Open Axis Plot): Smooth Quadrature Crossover -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[14].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. Smooth Quadrature E_mod^(smooth) / (ℏω_0) = √[1 + (a/a_*)²]</text>
  <line x1="96" y1="364" x2="96" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="520" x2="672" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="490" x2="672" y2="490" stroke="${PLATE_THEMES[14].mutedLine}" stroke-width="1.0" stroke-dasharray="4,3"/>
  <!-- Corner-free sqrt(1 + u^2) -->
  <path d="M 116 490 C 200 488, 280 478, 360 448 C 440 416, 540 382, 656 364 L 656 520 L 116 520 Z" fill="url(#f14-hatch45)" opacity="0.34"/>
  <path d="M 116 490 C 200 488, 280 478, 360 448 C 440 416, 540 382, 656 364" fill="none" stroke="#FFFFFF" stroke-width="2.9"/>
  ${drawCalligramRibbon('f14-quad-rib', 'M 250 472 C 330 448, 434 408, 594 366', 'SMOOTH QUADRATURE √[1 + (a/a*)²]', PLATE_THEMES[14].bgBase, 7.8, 0.45, 0.96)}
  <circle cx="360" cy="448" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[14].bgEdge}" stroke-width="1.4"/>
  <text x="352" y="424" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">a = a_* = c ω_0: √2 (Smooth)</text>
  <text x="128" y="474" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="#FFFFFF">Inertial (a=0): E_mod = ℏω_0 ⇒ δτ = 0</text>
  <text x="88" y="494" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[14].mutedType}">1.0</text>
  <text x="88" y="448" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[14].mutedType}">√2</text>
  <text x="116" y="538" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[14].mutedType}">a/a_* = 0</text>
  <text x="360" y="538" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[14].mutedType}">a/a_* = 1</text>
  <text x="656" y="538" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[14].mutedType}">a/a_* = 2.5</text>
  <text x="64" y="560" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• For optical clocks at a_* ~ 10²⁴ m/s², terrestrial 1g shift |δτ/τ_GR| ≈ 7.4×10⁻⁴⁷ lies 29 decades below 10⁻¹⁸ floors</text>

  <!-- Panel B (Open Horizontal Hatched Bars): Empirical Floors vs IGRT -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[14].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. Empirical Fractional Timing Bounds vs. Eq. (4.2) Magnitude</text>
  <line x1="300" y1="624" x2="300" y2="788" stroke="#FFFFFF" stroke-width="1.2"/>

  <text x="68" y="650" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Bailey Muon Ring (a ~ 10¹⁸ m/s²)</text>
  <rect x="300" y="638" width="276" height="14" fill="url(#f14-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="672" y="649" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="#FFFFFF">&lt;10⁻³ vs 2×10⁻²⁸</text>

  <text x="68" y="688" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Mössbauer Rotor (a ~ 10⁶ m/s²)</text>
  <rect x="300" y="676" width="170" height="14" fill="url(#f14-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="672" y="687" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="#FFFFFF">&lt;10⁻¹⁵ vs 10⁻⁴⁴</text>

  <text x="68" y="726" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">300 K BBR Stark Shift (⁸⁷Sr)</text>
  <rect x="300" y="714" width="160" height="14" fill="url(#f14-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="672" y="725" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="#FFFFFF">4.8×10⁻¹⁵ floor</text>

  <text x="68" y="764" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.2" fill="#FFFFFF">Optical Lattice Clocks (1g)</text>
  <rect x="300" y="752" width="128" height="14" fill="url(#f14-dense)" stroke="#FFFFFF" stroke-width="1.1"/>
  <text x="672" y="763" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="#FFFFFF">&lt;10⁻¹⁸ vs 10⁻⁴⁷</text>

  <text x="64" y="824" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Acceleration Unruh T_U = ℏa/(2π k_B c) relies on standard Fermi–Walker kinematics (unperturbed origin tracked in OP-3)</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 15 — Midnight Navy Calligram (Petz BKM-SLD Ordering & O(N^-2) Table N.1)
  // =========================================================================
  {
    id: 15,
    anchorId: 'fig-15',
    chapterAnchor: 'chapter-2',
    afterSubsectionAnchor: 'sec-2-2',
    title: 'Petz SLD–BKM–RLD Correspondence (g^SLD ≤ g^BKM ≤ g^RLD), S³/S² Geodesic π/4, and O(N⁻²) Convergence',
    caption:
      'Figure 15. Information-geometric metric separation on full-rank manifold S_reg (Proposition 2.4, App. B & N): Panel A plots operator-monotone Morozova–Chentsov–Petz functions f_RLD(t) = 2t/(1+t) ≤ f_BKM(t) = (t−1)/ln t ≤ f_SLD(t) = (1+t)/2 across eigenvalue ratio t = p_m/p_n ∈ [0.1, 4.0], inverting pointwise to g_ij^SLD ≤ g_ij^BKM ≤ g_ij^RLD (reversible SLD clock metric bounded strictly below irreversible BKM Araki Hessian). Panel B confirms exact O(N⁻²) asymptotic Uhlmann–Frobenius convergence |S_N − π/4| = (π³/1536) N⁻² across N = 10..10⁴ (Table N.1).',
    isSchematic: false,
    bgHex: PLATE_THEMES[15].bgBase,
    borderHex: PLATE_THEMES[15].mutedLine,
    mutedHex: PLATE_THEMES[15].mutedType,
    shadeLabel: `${PLATE_THEMES[15].family} · ${PLATE_THEMES[15].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Petz operator monotone ordering and O(N^-2) Uhlmann-Frobenius convergence chart">
  <defs>${buildPlateDefs('f15', PLATE_THEMES[15])}</defs>
  ${buildPlateFrame(
    'f15',
    PLATE_THEMES[15],
    'CHAPTER 2 · PROPOSITION 2.4 &amp; APPENDIX N CONVERGENCE',
    'g^SLD ≤ g^BKM ≤ g^RLD &amp; O(N⁻²) GEODESIC π/4',
    'f_RLD ≤ f_BKM ≤ f_SLD · |S_N − π/4| = (π³/1536) N⁻² · TANGENT ONLY AT t = 1',
    'FIG. 15 · SECTION 2.2 · APPENDICES B &amp; N'
  )}

  <!-- Top Calligram Portraits Flanking Bloch S^3 Geodesic Arc Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f15', PLATE_THEMES[15], 'BLOCH S³ PURIFICATION ARC', 'gˢᴸᴰ ≤ gᴮᴷᴹ ≤ gᴿᴸᴰ ORDERING')}
  <circle cx="370" cy="220" r="36" fill="url(#f15-cross)" stroke="#FFFFFF" stroke-width="1.3"/>
  <path d="M 340 234 A 38 22 0 0 1 400 206" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>
  <text x="370" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">L = π/4</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f15',
    theme: PLATE_THEMES[15],
    glasses: true,
    nameLabel: 'D. PETZ',
    roleMutedLabel: 'MONOTONE METRIC THEOREM [16]',
    labelYOffset: 84,
    phrases: ['DÉNES PETZ', 'MONOTONE METRIC', 'fRLD ≤ fBKM ≤ fSLD', 'ARAKI HESSIAN', 'TANGENT AT t = 1', 'FULL-RANK Sᵣₑg']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f15',
    theme: PLATE_THEMES[15],
    nameLabel: 'A. UHLMANN',
    roleMutedLabel: 'BURES–FROBENIUS PURIFICATION',
    labelYOffset: 84,
    phrases: ['ARMIN UHLMANN', 'PURIFICATION', 'GEODESIC π/4', 'LEMMA 4.1 O(N⁻²)', 'π³/1536 CONST', 'TABLE N.1']
  })}

  <!-- Panel A (Open Axis Plot): f_SLD >= f_BKM >= f_RLD -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[15].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. Morozova–Chentsov–Petz Functions f(t)  (Inverting to g^SLD ≤ g^BKM ≤ g^RLD)</text>
  <line x1="96" y1="364" x2="96" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="520" x2="672" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="116" y1="484" x2="656" y2="375" stroke="#FFFFFF" stroke-width="2.8"/>
  <path d="M 116 493 C 200 473, 240 459, 380 434 C 490 415, 570 403, 656 394" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-dasharray="6,3"/>
  <path d="M 116 505 C 190 475, 240 459, 380 440 C 490 431, 570 427, 656 425" fill="none" stroke="${PLATE_THEMES[15].mutedType}" stroke-width="2.2"/>
  ${drawCalligramRibbon('f15-petz-rib', 'M 290 434 Q 440 406 600 374', 'fSLD(t) ≥ fBKM(t) ≥ fRLD(t)', PLATE_THEMES[15].bgBase, 7.8, 0.45, 0.96)}
  <circle cx="241" cy="459" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[15].bgEdge}" stroke-width="1.4"/>
  <text x="241" y="442" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">t = 1 (Commuting)</text>
  <text x="580" y="384" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" font-weight="700" fill="#FFFFFF">f_SLD = (1+t)/2</text>
  <text x="580" y="412" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="#FFFFFF">f_BKM = (t−1)/ln t</text>
  <text x="580" y="440" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[15].mutedType}">f_RLD = 2t/(1+t)</text>
  <text x="88" y="376" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[15].mutedType}">2.5</text>
  <text x="88" y="460" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="${PLATE_THEMES[15].mutedType}">1.0</text>
  <text x="116" y="538" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[15].mutedType}">t = 0.1</text>
  <text x="241" y="538" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[15].mutedType}">t = 1.0</text>
  <text x="656" y="538" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[15].mutedType}">t = 4.0</text>
  <text x="64" y="560" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Proposition 2.4: Araki Hessian g^BKM exceeds reversible SLD clock metric g^SLD whenever eigenvectors do not commute</text>

  <!-- Panel B (Open Axis Plot): O(N^-2) Uhlmann-Frobenius Convergence (Table N.1) -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[15].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. Table N.1: Discrete Uhlmann–Frobenius Residual |S_N − π/4| = O(N⁻²)</text>
  <line x1="96" y1="622" x2="96" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="788" x2="672" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="140" y1="644" x2="620" y2="772" stroke="#FFFFFF" stroke-width="2.9"/>
  ${drawCalligramRibbon('f15-uhl-rib', 'M 178 644 L 580 752', 'ASYMPTOTIC SLOPE −2 · |Sₙ − π/4| = (π³/1536) N⁻²', PLATE_THEMES[15].bgBase, 7.6, 0.45, 0.94)}
  <circle cx="140" cy="644" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[15].bgEdge}" stroke-width="1.4"/>
  <circle cx="300" cy="687" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[15].bgEdge}" stroke-width="1.4"/>
  <circle cx="460" cy="729" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[15].bgEdge}" stroke-width="1.4"/>
  <circle cx="620" cy="772" r="5" fill="#FFFFFF" stroke="${PLATE_THEMES[15].bgEdge}" stroke-width="1.4"/>
  <text x="150" y="642" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" font-weight="700" fill="#FFFFFF">N=10: 2.02×10⁻⁴</text>
  <text x="306" y="704" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="#FFFFFF">N=10²: 2.02×10⁻⁶</text>
  <text x="466" y="746" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="#FFFFFF">N=10³: 2.02×10⁻⁸</text>
  <text x="615" y="762" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" font-weight="700" fill="#FFFFFF">N=10⁴: 2.02×10⁻¹⁰</text>
  <text x="140" y="806" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[15].mutedType}">10¹</text>
  <text x="300" y="806" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[15].mutedType}">10²</text>
  <text x="460" y="806" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[15].mutedType}">10³</text>
  <text x="620" y="806" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[15].mutedType}">10⁴</text>
  <text x="64" y="832" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Exact quadratic slope −2 confirmed by Lemma 4.1 &amp; scripts/verify-igrt-monograph.mjs (asymptotic constant π³/1536)</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 16 — Midnight Navy Calligram (EFT Cutoffs, P2 R_sph vs Nuc, P1-P6)
  // =========================================================================
  {
    id: 16,
    anchorId: 'fig-16',
    chapterAnchor: 'chapter-1',
    afterSubsectionAnchor: 'sec-1-3',
    title: 'EFT Cutoff Hierarchy (Λ_3 → Λ_local), DP vs. CSL Collapse (R_sph = 1.028 μm) & Protocol Independence',
    caption:
      'Figure 16. Extended phenomenological scale hierarchy and mutual independence (Companion Paper II): Panel A maps the EFT scale ladder from cosmological Type Ia Galileon scale Λ_3 = 1.758×10⁻¹³ eV lifted via terrestrial Vainshtein screening Z_ψ = 7.05×10¹⁴ to Λ_local = 4.67 μeV, spectral Chameleon M_Ch = 2.44 meV, EW scale v = 246.22 GeV, and portal m_Φ = 1.84 ± 0.18 TeV (S-wave unitarity up to 3 TeV). Panel B contrasts Protocol P2 nanosphere target R_sph = 1.028 μm (Γ_Araki = 1.18 s⁻¹) against Gran Sasso nuclear regularization R_0^(nuc) > 0.54 μm [103] and independent P1–P6 channel budgets (Table 7.5).',
    isSchematic: true,
    bgHex: PLATE_THEMES[16].bgBase,
    borderHex: PLATE_THEMES[16].mutedLine,
    mutedHex: PLATE_THEMES[16].mutedType,
    shadeLabel: `${PLATE_THEMES[16].family} · ${PLATE_THEMES[16].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="EFT cutoff hierarchy, P2 nanosphere collapse comparison, and P1-P6 protocol independence">
  <defs>${buildPlateDefs('f16', PLATE_THEMES[16])}</defs>
  ${buildPlateFrame(
    'f16',
    PLATE_THEMES[16],
    'CHAPTER 1 &amp; 7 · EFT CUTOFF LADDER &amp; P2 COLLAPSE REGULARIZATION',
    'Λ_3 → Λ_local, R_sph = 1.028 μm &amp; P1–P6 MATRIX',
    'Z_ψ = 7.05×10^{14} · M_Ch = 2.44 meV · m_Φ = 1.84 ± 0.18 TeV (3 TeV UNITARITY) · TABLE 7.5',
    'FIG. 16 · SECTION 1.3 &amp; SECTION 7.3'
  )}

  <!-- Top Calligram Portraits Flanking Scale Ladder Compass Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f16', PLATE_THEMES[16], 'VAINSHTEIN &amp; SPECTRAL HIERARCHY', 'P2 Rsph = 1.028 μm · TABLE 7.5')}
  <circle cx="370" cy="220" r="32" fill="url(#f16-cross)" stroke="#FFFFFF" stroke-width="1.5"/>
  <text x="370" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">10⁻³³→10¹⁸</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f16',
    theme: PLATE_THEMES[16],
    nameLabel: 'J. KHOURY',
    roleMutedLabel: 'CHAMELEON SCREENING [43, 104]',
    labelYOffset: 84,
    phrases: ['JUSTIN KHOURY', 'CHAMELEON FIELD', 'MCh = 2.44 meV', 'Zψ = 7.05×10¹⁴', 'Λlocal = 4.67 μeV', 'mΦ = 1.84 TeV']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f16',
    theme: PLATE_THEMES[16],
    beard: true,
    nameLabel: 'L. DIÓSI',
    roleMutedLabel: 'ARAKI–DP OVERLAP Γ [103]',
    labelYOffset: 84,
    phrases: ['LAJOS DIÓSI', 'NANOSPHERE P2', 'Rsph = 1.028 μm', 'ΓAraki = 1.18 s⁻¹', 'GRAN SASSO BOUND', 'P1–P6 INDEP.']
  })}

  <!-- Panel A (Open Scale Ladder): EFT Ladder -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[16].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. Cosmological-to-TeV Scale Hierarchy (Screened &amp; Unitarity-Safe)</text>
  <line x1="90" y1="444" x2="650" y2="444" stroke="#FFFFFF" stroke-width="1.8"/>
  <path d="M 110 444 Q 218 378 326 444 Q 434 378 542 444 Q 588 408 634 444" fill="none" stroke="${PLATE_THEMES[16].mutedLine}" stroke-width="1.1" stroke-dasharray="4,3"/>
  ${drawCalligramRibbon('f16-ladder-rib', 'M 140 392 Q 370 364 600 392', 'VAINSHTEIN LIFT Zψ = 7.05×10¹⁴  ·  4-FORM CC CANCELLATION', PLATE_THEMES[16].bgBase, 7.8, 0.5, 0.94)}

  <circle cx="110" cy="444" r="5" fill="#FFFFFF"/><text x="110" y="424" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">m_osc</text><text x="110" y="468" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="${PLATE_THEMES[16].mutedType}">2.65×10⁻²³ eV</text>
  <circle cx="218" cy="444" r="5" fill="#FFFFFF"/><text x="218" y="424" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">Λ_3</text><text x="218" y="468" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="${PLATE_THEMES[16].mutedType}">1.76×10⁻¹³ eV</text>
  <circle cx="326" cy="444" r="5" fill="#FFFFFF"/><text x="326" y="424" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" font-weight="700" fill="#FFFFFF">Λ_local</text><text x="326" y="468" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="#FFFFFF">4.67 μeV</text>
  <circle cx="434" cy="444" r="5" fill="#FFFFFF"/><text x="434" y="424" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" font-weight="700" fill="#FFFFFF">M_Ch</text><text x="434" y="468" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="#FFFFFF">2.44 meV</text>
  <circle cx="542" cy="444" r="5" fill="#FFFFFF"/><text x="542" y="424" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" font-weight="700" fill="#FFFFFF">m_Φ</text><text x="542" y="468" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="#FFFFFF">1.84 TeV</text>
  <circle cx="634" cy="444" r="5" fill="#FFFFFF"/><text x="634" y="424" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.8" fill="#FFFFFF">s_max</text><text x="634" y="468" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.4" fill="${PLATE_THEMES[16].mutedType}">3 TeV Unitarity</text>
  <text x="64" y="556" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Kaloper–Padilla 4-form cancels bare CC shift while ℤ_2 keeps |ε_{ψ,Ch}| = 4.42×10⁻¹⁶ and ΔS = +0.00091 safe</text>

  <!-- Panel B (Open Ledger): P2 Nanosphere vs Gran Sasso & P1-P6 Independence -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[16].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. Nanosphere R_sph = 1.028 μm vs. R_0^(nuc) &amp; P1–P6 Channel Matrix</text>
  <text x="68" y="646" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="#FFFFFF">• P2 Macroscopic Target: R_sph = 1.028 μm (10⁻¹⁴ kg SiO_2, Δx = 180 nm) ⇒ Γ_Araki = 1.18 s⁻¹ (η = 4/3)</text>
  <text x="68" y="672" font-family="'DejaVu Sans', Arial, sans-serif" font-size="10.0" fill="${PLATE_THEMES[16].mutedType}">• Distinct from Donadi et al. Gran Sasso nuclear regularization R_0^(nuc) &gt; 0.54 μm (X-ray bound [103])</text>
  <line x1="68" y1="696" x2="672" y2="696" stroke="${PLATE_THEMES[16].mutedLine}" stroke-width="0.9"/>
  <text x="68" y="724" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="#FFFFFF">P1: 2:1 ULDM–PTA (SNR 25.1)   |   P2: Nanosphere (SNR 23.5)   |   P3: CMB/DESI (SNR 12.3)</text>
  <text x="68" y="752" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" fill="#FFFFFF">P4: Echo Z_global 8.57σ int / 1.7 ext   |   P5: CANNEX ≥ 10   |   P6: κ_V / FCC-hh (&lt;0.5σ dir)</text>
  <line x1="68" y1="774" x2="672" y2="774" stroke="${PLATE_THEMES[16].mutedLine}" stroke-width="0.7" stroke-dasharray="3,3"/>
  <text x="68" y="802" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Mutual independence (Table 7.5): Failure of any single extension leaves Core Eq. (4.1) &amp; orthogonal sectors intact.</text>
</svg>`
  },

  // =========================================================================
  // FIGURE 17 — Midnight Navy Calligram (Early-Braiding H(z) & BO WDW S^1 Flow)
  // =========================================================================
  {
    id: 17,
    anchorId: 'fig-17',
    chapterAnchor: 'chapter-5',
    afterSubsectionAnchor: 'sec-5-2',
    title: 'Born–Oppenheimer WDW S¹ Unfreezing Spectrum, Araki Log-Sobolev Flow & Early-Braiding H(z)',
    caption:
      'Figure 17. Canonical clock unfreezing (Chapter 5) and cosmological comparison (Chapter 7): Panel A sketches the doubly unbounded Born–Oppenheimer S¹ Fisher spectrum H_Fisher = −i E_mod σ_1 (∂_{s_QFI} − i A_Berry) at A_Berry = 0.35, circumventing Pauli’s bounded-from-below objection across k ∈ ℤ alongside Carlen–Maas log-Sobolev decay S_Araki(τ) [99, 100]. Panel B overlays early-braiding H(z)/(1+z) trajectories (H_0 = 70.74 ± 0.70, ΔAIC = −1.84) against ΛCDM and DESI DR2 [74], displaying residual Planck (3.8σ) and DESI DR2 (2.6σ) tensions candidly (OP-1).',
    isSchematic: false,
    bgHex: PLATE_THEMES[17].bgBase,
    borderHex: PLATE_THEMES[17].mutedLine,
    mutedHex: PLATE_THEMES[17].mutedType,
    shadeLabel: `${PLATE_THEMES[17].family} · ${PLATE_THEMES[17].shadeName}`,
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 920" width="100%" style="display:block;width:100%;height:auto;" role="img" aria-label="Born-Oppenheimer WDW S^1 clock spectrum and early-braiding H(z) vs DESI DR2 chart">
  <defs>${buildPlateDefs('f17', PLATE_THEMES[17])}</defs>
  ${buildPlateFrame(
    'f17',
    PLATE_THEMES[17],
    'CHAPTER 5 &amp; 7 · CANONICAL WDW S¹ UNFREEZING &amp; EARLY-BRAIDING H(z)',
    'BO SPECTRUM E_k = E_mod σ_1(k − 0.35) &amp; H(z)',
    'PAULI CIRCUMVENTION (k ∈ ℤ) · ARAKI LSI DECAY · EARLY-BRAIDING H_0 = 70.74 ± 0.70 (ΔAIC=−1.84)',
    'FIG. 17 · SECTION 5.2 &amp; SECTION 7.1'
  )}

  <!-- Top Calligram Portraits Flanking S^1 Berry Holo Ring Medallion -->
  ${drawDegreeMedallion(370, 220, 64, 'f17', PLATE_THEMES[17], 'S¹ SELF-ADJOINT EXTENSION', 'BERRY HOLONOMY A = 0.35')}
  <circle cx="370" cy="220" r="34" fill="none" stroke="#FFFFFF" stroke-width="2.0"/>
  <circle cx="370" cy="220" r="18" fill="url(#f17-cross)" stroke="#FFFFFF" stroke-width="1.0"/>
  <text x="370" y="224" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.5" font-weight="700" fill="#FFFFFF">A=0.35</text>

  ${drawEngravedProfilePortrait({
    cx: 158,
    cy: 214,
    scale: 1.0,
    facing: 'right',
    uid: 'f17',
    theme: PLATE_THEMES[17],
    nameLabel: 'W. PAULI',
    roleMutedLabel: 'TIME OPERATOR OBJECTION [55]',
    labelYOffset: 84,
    phrases: ['WOLFGANG PAULI', 'TIME OBJECTION', 'S¹ UNFREEZING', 'H¹(S¹) SPECTRUM', 'A_Berry = 0.35', 'ARAKI LSI FLOW']
  })}
  ${drawEngravedThreeQuarterPortrait({
    cx: 582,
    cy: 214,
    scale: 0.94,
    uid: 'f17',
    theme: PLATE_THEMES[17],
    glasses: true,
    nameLabel: 'G. W. HORNDESKI',
    roleMutedLabel: 'LUMINAL TYPE Ia BRAIDING [25]',
    labelYOffset: 84,
    phrases: ['G. HORNDESKI', 'EARLY BRAIDING', 'H₀ = 70.74 ± 0.70', 'DESI DR2 2.6σ', 'PLANCK 3.8σ', 'ΔAIC = −1.84']
  })}

  <!-- Panel A (Open Axis Spectrum): Doubly Unbounded S^1 Spectrum -->
  <line x1="64" y1="322" x2="676" y2="322" stroke="${PLATE_THEMES[17].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="346" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">A. Born–Oppenheimer S¹ Spectrum E_k = E_mod σ_1 (k − 0.35)  (k ∈ ℤ)</text>
  <line x1="96" y1="364" x2="96" y2="520" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="438" x2="672" y2="438" stroke="${PLATE_THEMES[17].mutedLine}" stroke-width="1.1" stroke-dasharray="4,3"/>
  ${drawCalligramRibbon('f17-bo-rib', 'M 140 494 Q 370 434 600 374', 'DOUBLY UNBOUNDED S¹ SPECTRUM Eₖ = Eₘₒd σ₁(k − 0.35)', PLATE_THEMES[17].bgBase, 7.6, 0.45, 0.92)}
  <!-- Discrete ladder bars k = -3 .. +3 -->
  <line x1="150" y1="438" x2="150" y2="508" stroke="#FFFFFF" stroke-width="4.0"/><text x="150" y="524" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">k=−3 (−3.35)</text>
  <line x1="224" y1="438" x2="224" y2="486" stroke="#FFFFFF" stroke-width="4.0"/><text x="224" y="502" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">−2</text>
  <line x1="298" y1="438" x2="298" y2="465" stroke="#FFFFFF" stroke-width="4.0"/><text x="298" y="481" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">−1</text>
  <line x1="372" y1="438" x2="372" y2="446" stroke="#FFFFFF" stroke-width="4.0"/><text x="372" y="424" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" font-weight="700" fill="#FFFFFF">k=0 (−0.35)</text>
  <line x1="446" y1="438" x2="446" y2="424" stroke="#FFFFFF" stroke-width="4.0"/><text x="446" y="414" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">+1</text>
  <line x1="520" y1="438" x2="520" y2="402" stroke="#FFFFFF" stroke-width="4.0"/><text x="520" y="392" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">+2</text>
  <line x1="594" y1="438" x2="594" y2="380" stroke="#FFFFFF" stroke-width="4.0"/><text x="594" y="370" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="8.6" fill="#FFFFFF">k=+3 (+2.65)</text>
  <text x="64" y="560" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Essential self-adjointness on H¹(S¹) with Berry offset A_Berry = 0.35 avoids semiboundedness and triggers LSI decay</text>

  <!-- Panel B (Open Axis Plot): Early-Braiding H(z)/(1+z) vs DESI DR2 & Planck residuals -->
  <line x1="64" y1="582" x2="676" y2="582" stroke="${PLATE_THEMES[17].mutedLine}" stroke-width="0.9"/>
  <text x="64" y="606" font-family="'DejaVu Serif', Georgia, serif" font-size="13.2" font-weight="700" fill="#FFFFFF">B. Early-Braiding Expansion H(z)/(1+z) vs. ΛCDM (Candidate Extension [OP-1])</text>
  <line x1="96" y1="622" x2="96" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <line x1="96" y1="788" x2="672" y2="788" stroke="#FFFFFF" stroke-width="1.3"/>
  <!-- Smooth convex curve dipping near z ~ 0.65 (turnaround z_acc) -->
  <path d="M 116 696 C 180 718, 250 732, 310 730 C 420 726, 540 676, 656 642" fill="none" stroke="#FFFFFF" stroke-width="2.9"/>
  <path d="M 116 710 C 180 728, 250 738, 310 736 C 420 732, 540 684, 656 650" fill="none" stroke="${PLATE_THEMES[17].mutedType}" stroke-width="1.8" stroke-dasharray="5,3"/>
  ${drawCalligramRibbon('f17-hz-rib', 'M 250 718 C 360 714, 480 676, 626 636', 'EARLY-BRAIDING H(z)/(1+z) · DESI DR2', PLATE_THEMES[17].bgBase, 7.8, 0.45, 0.96)}
  <circle cx="116" cy="696" r="4.8" fill="#FFFFFF" stroke="${PLATE_THEMES[17].bgEdge}" stroke-width="1.4"/>
  <text x="128" y="688" font-family="'DejaVu Sans Mono', monospace" font-size="9.4" font-weight="700" fill="#FFFFFF">H_0 = 70.74 ± 0.70</text>
  <text x="128" y="728" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="${PLATE_THEMES[17].mutedType}">Planck ΛCDM (67.4): 3.8σ tension</text>
  <text x="480" y="746" font-family="'DejaVu Sans Mono', monospace" font-size="9.0" fill="#FFFFFF">DESI DR2: 2.6σ residual (OP-1)</text>
  <text x="116" y="806" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[17].mutedType}">z = 0</text>
  <text x="310" y="806" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[17].mutedType}">z = 0.65 (Acceleration)</text>
  <text x="656" y="806" text-anchor="end" font-family="'DejaVu Sans Mono', monospace" font-size="9.2" fill="${PLATE_THEMES[17].mutedType}">z = 2.5</text>
  <text x="64" y="832" font-family="'DejaVu Sans', Arial, sans-serif" font-size="9.8" fill="#FFFFFF">• Statistically inconclusive fit (ΔAIC = −1.84, Δln Z = +1.42) — requires external CLASS/hi_class against unbinned DESI/ACT/SPT</text>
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
          {figure.shadeLabel} · Midnight Navy Calligram A4 Plate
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
