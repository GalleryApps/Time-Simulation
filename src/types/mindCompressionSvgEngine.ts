/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Museum-Grade White Ink Anatomical Portrait & Scientific Engraving Engine for Paper 17
 * ("The Eternal Conscious Space: An Information-Geometric Theory of Body-Independent
 *  Awareness, Aggregate Sets, and Trans-Dimensional Experience")
 *
 * Unifies all 12 curated A4 plates (Plates I-XII):
 * - Sculptural white-ink (#FFFFFF / #FAF8F4) anatomical portraits and classical busts
 *   with detailed faces (almond lids, radial 16-spoke iris engraving, pupil & specular
 *   catchlight, sculpted brows, nasal ridge & alar nostril, Cupid's bow lips, folded
 *   ear helix/concha, multi-layered burin cheek/jawline/neck line-engraving, and swirling
 *   hair curls & collar lapels packed with curved contour-following inscriptions).
 * - Preserved 7 dark monograph grounds (#3D0720, #40353C, #1E1F36, #01010F, #4C1E06,
 *   #1B2118, #212629) fused with dark muted shades from MIND_34_SHADES.
 * - Papers 15 & 16 optical/geodesic instrumentation: armillary spheres, Riemannian
 *   projective domes, hyperbolic wireframe cones, atomic orbital pullbacks, extra-
 *   dimensional torus bundles, graduated dials, focal flare nodes, and ±45 deg burin cross-hatching.
 */

export interface ContourRibbon {
  d: string;
  text: string;
  size: number;
  weight?: number;
  opacity?: number;
  letterSpacing?: number;
  startOffset?: string;
  anchor?: 'start' | 'middle' | 'end';
  italic?: boolean;
  serif?: boolean;
}

export interface TechnicalCallout {
  tx: number;
  ty: number;
  ex: number;
  ey: number;
  px: number;
  py: number;
  label: string;
  sublabel?: string;
  anchor?: 'start' | 'middle' | 'end';
  size?: number;
}

export interface PlateVisualSpec {
  crossHatching: string;
  contours: string;
  echoes: string;
  callouts?: TechnicalCallout[];
  ribbons: ContourRibbon[];
  footerAxiom: string;
  headerFormula: string;
}

function escXml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function adjustHex(hex: string, delta: number): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 6 ? clean : '1E1F36', 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((num >> 16) & 255) + delta);
  const g = clamp(((num >> 8) & 255) + delta);
  const b = clamp((num & 255) + delta);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
}

/**
 * Generates seamless SVG copperplate cross-hatching patterns unique to each plate ID.
 */
function buildCrossHatchPatterns(uid: string, accentHex: string): string {
  return `
    <pattern id="${uid}-hatch-fine" width="7" height="7" patternUnits="userSpaceOnUse">
      <path d="M-2,2 L2,-2 M0,7 L7,0 M5,9 L9,5" stroke="#FFFFFF" stroke-width="0.62" stroke-opacity="0.20" />
    </pattern>

    <pattern id="${uid}-hatch-cross" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M-2,2 L2,-2 M0,8 L8,0 M6,10 L10,6" stroke="#FAF8F4" stroke-width="0.68" stroke-opacity="0.24" />
      <path d="M-2,6 L2,10 M0,0 L8,8 M6,-2 L10,2" stroke="#E8EFF8" stroke-width="0.58" stroke-opacity="0.18" />
    </pattern>

    <pattern id="${uid}-hatch-dense" width="5.5" height="5.5" patternUnits="userSpaceOnUse">
      <path d="M-2,2 L2,-2 M0,5.5 L5.5,0 M3.5,7.5 L7.5,3.5" stroke="#FFFFFF" stroke-width="0.72" stroke-opacity="0.30" />
      <path d="M-2,3.5 L2,7.5 M0,0 L5.5,5.5 M3.5,-2 L7.5,2" stroke="#FAF8F4" stroke-width="0.64" stroke-opacity="0.24" />
      <line x1="0" y1="2.75" x2="5.5" y2="2.75" stroke="#EFECE4" stroke-width="0.48" stroke-opacity="0.16" />
    </pattern>

    <pattern id="${uid}-hatch-horiz" width="12" height="4.2" patternUnits="userSpaceOnUse">
      <line x1="0" y1="2.1" x2="12" y2="2.1" stroke="#FAF8F4" stroke-width="0.62" stroke-opacity="0.18" />
    </pattern>

    <pattern id="${uid}-hatch-vert" width="5" height="12" patternUnits="userSpaceOnUse">
      <line x1="2.5" y1="0" x2="2.5" y2="12" stroke="#FAF8F4" stroke-width="0.60" stroke-opacity="0.19" />
    </pattern>

    <pattern id="${uid}-hatch-accent" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M-2,2 L2,-2 M0,8 L8,0 M6,10 L10,6" stroke="${accentHex}" stroke-width="0.95" stroke-opacity="0.48" />
      <path d="M-2,6 L2,10 M0,0 L8,8 M6,-2 L10,2" stroke="#FFFFFF" stroke-width="0.52" stroke-opacity="0.18" />
    </pattern>

    <pattern id="${uid}-hatch-stipple" width="9" height="9" patternUnits="userSpaceOnUse">
      <circle cx="1.8" cy="2.0" r="0.72" fill="#FFFFFF" fill-opacity="0.34" />
      <circle cx="6.2" cy="4.4" r="0.60" fill="#E8E4DA" fill-opacity="0.28" />
      <circle cx="3.6" cy="7.3" r="0.66" fill="#FFFFFF" fill-opacity="0.26" />
      <circle cx="7.9" cy="7.9" r="0.50" fill="#FAF8F4" fill-opacity="0.22" />
    </pattern>

    <pattern id="${uid}-litho-grain" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="2.5" cy="3.1" r="0.55" fill="#FFFFFF" fill-opacity="0.16" />
      <circle cx="9.8" cy="1.9" r="0.48" fill="#FAF8F4" fill-opacity="0.14" />
      <circle cx="6.2" cy="8.4" r="0.62" fill="#FFFFFF" fill-opacity="0.15" />
      <circle cx="12.1" cy="11.6" r="0.52" fill="#E8E4DA" fill-opacity="0.13" />
    </pattern>`;
}

/**
 * Generates subtle curved radial cross-hatching inside a bounded ellipse or circle.
 */
function subtleGridPlateDisc(cx: number, cy: number, rx: number, ry: number, uid: string): string {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.42" />`;
}

/**
 * Paper 16 astronomical precision graduated dial arc/circle with radial ticks.
 */
function graduatedDialRing(
  cx: number,
  cy: number,
  r: number,
  startDeg = 0,
  endDeg = 360,
  majorStep = 30,
  minorStep = 6,
  withOuterHalo = true
): string {
  const ticks: string[] = [];
  for (let deg = startDeg; deg <= endDeg; deg += minorStep) {
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % majorStep === 0;
    const len = isMajor ? 14 : 6.5;
    const x1 = cx + Math.cos(rad) * r;
    const y1 = cy + Math.sin(rad) * r;
    const x2 = cx + Math.cos(rad) * (r + len);
    const y2 = cy + Math.sin(rad) * (r + len);
    ticks.push(
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="${isMajor ? '1.35' : '0.75'}" stroke-opacity="${isMajor ? '0.72' : '0.38'}" />`
    );
  }
  const ring =
    endDeg - startDeg >= 360
      ? `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="1.25" stroke-opacity="0.55" />` +
        (withOuterHalo ? `<circle cx="${cx}" cy="${cy}" r="${(r + 18).toFixed(1)}" stroke-width="0.95" stroke-opacity="0.34" />` : '')
      : '';
  return `<g stroke="#FFFFFF" fill="none">${ring}${ticks.join('')}</g>`;
}

/**
 * Paper 16 luminous focal intersection flare (radial halo + optical crosshair ray).
 */
function focalFlareNode(cx: number, cy: number, r: number, uid: string, rayHalfW = 42): string {
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${(r * 4.2).toFixed(1)}" fill="url(#${uid}-flare)" stroke="none" />
    <line x1="${cx - rayHalfW}" y1="${cy}" x2="${cx + rayHalfW}" y2="${cy}" stroke="#FFFFFF" stroke-width="1.45" stroke-opacity="0.92" />
    <line x1="${cx}" y1="${cy - rayHalfW * 0.55}" x2="${cx}" y2="${cy + rayHalfW * 0.55}" stroke="#FFFFFF" stroke-width="1.05" stroke-opacity="0.72" />
    <line x1="${(cx - rayHalfW * 0.38).toFixed(1)}" y1="${(cy - rayHalfW * 0.38).toFixed(1)}" x2="${(cx + rayHalfW * 0.38).toFixed(1)}" y2="${(cy + rayHalfW * 0.38).toFixed(1)}" stroke="#FFFFFF" stroke-width="0.75" stroke-opacity="0.45" />
    <line x1="${(cx + rayHalfW * 0.38).toFixed(1)}" y1="${(cy - rayHalfW * 0.38).toFixed(1)}" x2="${(cx - rayHalfW * 0.38).toFixed(1)}" y2="${(cy + rayHalfW * 0.38).toFixed(1)}" stroke="#FFFFFF" stroke-width="0.75" stroke-opacity="0.45" />
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="none" />
  </g>`;
}

/**
 * Paper 15 Armillary Sphere engraving (celestial meridian bands, tilted ecliptic ring, core orb).
 */
function armillarySphereRig(cx: number, cy: number, r: number, uid: string): string {
  return `<g>
    ${crossHatchedSphereLines(cx, cy, r * 0.28, uid)}
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.28).toFixed(1)}" stroke="#FFFFFF" stroke-width="2.0" fill="none" />
    <circle cx="${cx}" cy="${cy}" r="${r}" stroke="#FFFFFF" stroke-width="2.6" fill="none" />
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.90).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.4" fill="none" opacity="0.82" />
    <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${(r * 0.26).toFixed(1)}" stroke="#FFFFFF" stroke-width="2.2" fill="none" />
    <ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.34).toFixed(1)}" ry="${r}" stroke="#FFFFFF" stroke-width="1.9" fill="none" />
    <ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.88).toFixed(1)}" ry="${(r * 0.36).toFixed(1)}" stroke="#FFFFFF" stroke-width="2.1" fill="none" transform="rotate(-28 ${cx} ${cy})" />
    <ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.88).toFixed(1)}" ry="${(r * 0.36).toFixed(1)}" stroke="#FFFFFF" stroke-width="1.5" fill="none" opacity="0.72" transform="rotate(32 ${cx} ${cy})" />
    <line x1="${cx}" y1="${cy - r * 1.16}" x2="${cx}" y2="${cy + r * 1.18}" stroke="#FFFFFF" stroke-width="1.4" opacity="0.75" />
    ${graduatedDialRing(cx, cy, r + 10, 0, 360, 30, 6, false)}
    ${focalFlareNode(cx - r * 0.56, cy - r * 0.22, 4.2, uid, 30)}
    ${focalFlareNode(cx + r * 0.52, cy + r * 0.28, 3.8, uid, 26)}
  </g>`;
}

/**
 * Paper 16 3D curved Riemannian manifold dome with stacked contour rings,
 * orthogonal geodesic arcs, under-arch cross-hatching & vertex flares.
 */
function riemannianDomeContours(cx: number, cy: number, rx: number, ry: number, uid: string): string {
  const bands = [0.18, 0.34, 0.50, 0.66, 0.82, 0.96]
    .map((f, i) => {
      const brx = (rx * f).toFixed(1);
      const bry = (ry * f * 0.44).toFixed(1);
      const bcy = (cy - ry * (1 - f) * 0.44).toFixed(1);
      return `<ellipse cx="${cx}" cy="${bcy}" rx="${brx}" ry="${bry}" stroke-width="${(1.45 - i * 0.1).toFixed(2)}" stroke-opacity="${(0.86 - i * 0.08).toFixed(2)}" />`;
    })
    .join('');

  const domeOutline = `M${cx - rx},${cy + ry * 0.32} Q${cx},${cy - ry * 1.12} ${cx + rx},${cy + ry * 0.32} Q${cx},${cy + ry * 0.84} ${cx - rx},${cy + ry * 0.32} Z`;
  const leftShadow = `M${cx - rx},${cy + ry * 0.32} Q${cx - rx * 0.25},${cy - ry * 0.72} ${cx},${cy - ry * 0.40} L${cx},${cy + ry * 0.58} Q${cx - rx * 0.55},${cy + ry * 0.56} ${cx - rx},${cy + ry * 0.32} Z`;

  return `<g>
    <path d="${domeOutline}" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.48" />
    <path d="${leftShadow}" fill="url(#${uid}-hatch-dense)" stroke="none" opacity="0.52" />
    <path d="${domeOutline}" stroke="#FFFFFF" stroke-width="2.4" fill="none" />
    <g fill="none" stroke="#FAF8F4">${bands}</g>
    <path d="M${cx - rx * 0.68},${cy + ry * 0.48} Q${cx - rx * 0.08},${cy - ry * 0.58} ${cx + rx * 0.54},${cy - ry * 0.14}" stroke="#FFFFFF" stroke-width="2.0" fill="none" />
    <path d="M${cx - rx * 0.50},${cy - ry * 0.16} Q${cx + rx * 0.12},${cy - ry * 0.56} ${cx + rx * 0.70},${cy + ry * 0.45}" stroke="#FFFFFF" stroke-width="2.0" fill="none" />
    ${focalFlareNode(cx, cy - ry * 0.28, 4.5, uid, 36)}
    ${focalFlareNode(cx + rx * 0.42, cy - ry * 0.12, 3.6, uid, 24)}
  </g>`;
}

/**
 * Paper 15 dense hyperbolic hourglass / dual-cone wireframe mesh.
 */
function hyperbolicConicMesh(cx: number, cy: number, rx: number, halfH: number, uid: string): string {
  const rings: string[] = [];
  const steps = [-1.0, -0.80, -0.60, -0.40, -0.20, 0.20, 0.40, 0.60, 0.80, 1.0];
  for (const t of steps) {
    const absT = Math.abs(t);
    const rr = Math.max(14, rx * (0.14 + 0.86 * absT));
    const yy = cy + t * halfH;
    const ryRing = Math.max(5, rr * 0.24);
    rings.push(
      `<ellipse cx="${cx}" cy="${yy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${ryRing.toFixed(1)}" stroke-width="${absT > 0.9 ? '2.1' : '0.95'}" stroke-opacity="${(0.42 + absT * 0.46).toFixed(2)}" />`
    );
  }
  const rays: string[] = [];
  for (let i = -6; i <= 6; i++) {
    const f = i / 6;
    const xOuter = cx + f * rx;
    const xNeck = cx + f * rx * 0.14;
    rays.push(
      `<path d="M${xOuter.toFixed(1)},${(cy - halfH).toFixed(1)} Q${xNeck.toFixed(1)},${cy} ${xOuter.toFixed(1)},${(cy + halfH).toFixed(1)}" stroke-width="${Math.abs(i) === 6 ? '2.2' : '0.85'}" stroke-opacity="${Math.abs(i) === 6 ? '0.92' : '0.46'}" />`
    );
  }
  const shadedRightHalf = `<polygon points="${cx},${cy - halfH} ${cx + rx},${cy - halfH} ${cx + rx * 0.14},${cy} ${cx + rx},${cy + halfH} ${cx},${cy + halfH}" fill="url(#${uid}-hatch-cross)" stroke="none" opacity="0.52" />`;
  return `<g>
    ${shadedRightHalf}
    <g fill="none" stroke="#FFFFFF">${rays.join('')}${rings.join('')}</g>
    ${focalFlareNode(cx, cy, 4.8, uid, 44)}
  </g>`;
}

/**
 * Central vertical scientific engraving column:
 * billowing upper harmonic wave plume + funnel neck + coiled lower thermodynamic condenser.
 */
function plateIvApparatusColumn(cx: number, sphereCy: number, sphereR: number, uid: string): string {
  const plumeLines: string[] = [];
  for (let i = 0; i < 11; i++) {
    const off = (i - 5) * 4.2;
    plumeLines.push(
      `<path d="M${(cx + off * 0.45).toFixed(1)},${(sphereCy - sphereR - 72).toFixed(1)} C${(cx - 58 + off * 1.8).toFixed(1)},${(sphereCy - sphereR - 148).toFixed(1)} ${(cx + 58 + off * 1.8).toFixed(1)},${(sphereCy - sphereR - 216).toFixed(1)} ${(cx + off * 1.4).toFixed(1)},${(sphereCy - sphereR - 295).toFixed(1)}" stroke-width="${i === 5 ? '1.25' : '0.78'}" stroke-opacity="${(0.32 + (1 - Math.abs(i - 5) / 6) * 0.48).toFixed(2)}" />`
    );
  }
  const neckTop = sphereCy - sphereR - 72;
  const neckBot = sphereCy - sphereR - 8;
  const colTop = sphereCy + sphereR + 38;
  const coils: string[] = [];
  for (let i = 0; i < 6; i++) {
    const cyCoil = colTop + 62 + i * 11;
    coils.push(`<ellipse cx="${cx}" cy="${cyCoil}" rx="42" ry="6.5" stroke-width="1.35" stroke-opacity="0.86" />`);
  }
  const helix = `<path d="M${cx - 16},${colTop + 146} C${cx + 22},${colTop + 178} ${cx - 22},${colTop + 212} ${cx + 14},${colTop + 252} M${cx + 16},${colTop + 146} C${cx - 22},${colTop + 178} ${cx + 22},${colTop + 212} ${cx - 14},${colTop + 252}" stroke-width="1.5" stroke-opacity="0.82" />`;

  return `<g fill="none" stroke="#FFFFFF">
    ${plumeLines.join('')}
    <ellipse cx="${cx}" cy="${neckTop}" rx="34" ry="7.5" stroke-width="2.1" />
    <ellipse cx="${cx}" cy="${neckTop - 4}" rx="38" ry="8.5" stroke-width="1.4" />
    <path d="M${cx - 24},${neckTop + 4} Q${cx - 18},${(neckTop + neckBot) / 2} ${cx - 28},${neckBot} M${cx + 24},${neckTop + 4} Q${cx + 18},${(neckTop + neckBot) / 2} ${cx + 28},${neckBot}" stroke-width="2.1" />
    <path d="M${cx - 26},${sphereCy + sphereR} Q${cx - 14},${colTop - 8} ${cx - 12},${colTop + 18} M${cx + 26},${sphereCy + sphereR} Q${cx + 14},${colTop - 8} ${cx + 12},${colTop + 18}" stroke-width="2.0" />
    <rect x="${cx - 64}" y="${colTop + 18}" width="128" height="128" rx="4" fill="url(#${uid}-hatch-cross)" stroke="#FFFFFF" stroke-width="2.0" fill-opacity="0.45" />
    <rect x="${cx - 48}" y="${colTop + 34}" width="96" height="96" stroke-width="1.4" stroke-opacity="0.8" />
    <path d="M${cx - 64},${colTop + 72} L${cx - 94},${colTop + 72} L${cx - 94},${colTop + 172} L${cx - 18},${colTop + 172}" stroke-width="1.5" stroke-opacity="0.86" />
    ${coils.join('')}
    ${helix}
  </g>`;
}

/**
 * Generates curved spherical cross-hatching meridian & latitude lines for globes, mirrors, and orbs.
 */
function crossHatchedSphereLines(cx: number, cy: number, r: number, uid: string): string {
  const merids = [0.22, 0.46, 0.70, 0.90]
    .map((f) => `<ellipse cx="${cx}" cy="${cy}" rx="${(r * f).toFixed(1)}" ry="${r}" stroke-width="0.82" stroke-opacity="0.40" fill="none" stroke="#FFFFFF" />`)
    .join('');
  const lats = [-0.68, -0.45, -0.22, 0, 0.22, 0.45, 0.68]
    .map((f) => {
      const y = cy + r * f;
      const halfW = Math.sqrt(Math.max(0, r * r * (1 - f * f)));
      return `<path d="M${(cx - halfW).toFixed(1)},${y.toFixed(1)} Q${cx},${(y + r * 0.14).toFixed(1)} ${(cx + halfW).toFixed(1)},${y.toFixed(1)}" stroke-width="0.82" stroke-opacity="0.38" fill="none" stroke="#FFFFFF" />`;
    })
    .join('');
  const shadowCrescent = `<path d="M${(cx + r * 0.08).toFixed(1)},${(cy - r * 0.99).toFixed(1)} A${r},${r} 0 0,1 ${(cx + r * 0.08).toFixed(1)},${(cy + r * 0.99).toFixed(1)} A${(r * 0.58).toFixed(1)},${r} 0 0,0 ${(cx + r * 0.08).toFixed(1)},${(cy - r * 0.99).toFixed(1)} Z" fill="url(#${uid}-hatch-dense)" stroke="none" />`;
  return `${shadowCrescent}<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${uid}-hatch-fine)" stroke="none" />${merids}${lats}`;
}

/**
 * Paper 16 crisp technical callout annotation with halo-backed text + bent leader line + arrowhead.
 */
function renderCallout(c: TechnicalCallout, bgHex: string): string {
  const anchor = c.anchor ?? 'start';
  const size = c.size ?? 10.5;
  const dx = c.px - c.ex;
  const dy = c.py - c.ey;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const ax1 = c.px - ux * 8.5 - uy * 3.8;
  const ay1 = c.py - uy * 8.5 + ux * 3.8;
  const ax2 = c.px - ux * 8.5 + uy * 3.8;
  const ay2 = c.py - uy * 8.5 - ux * 3.8;

  const leaderPath = `M${c.tx},${c.ty + 3} L${c.ex},${c.ey} L${c.px},${c.py}`;
  const arrowPoly = `${c.px},${c.py} ${ax1.toFixed(1)},${ay1.toFixed(1)} ${ax2.toFixed(1)},${ay2.toFixed(1)}`;
  const sub = c.sublabel
    ? `<text x="${c.tx}" y="${c.ty + 14}" text-anchor="${anchor}" fill="none" stroke="${bgHex}" stroke-width="4.4" stroke-linejoin="round" font-family="monospace" font-size="${(size - 1.3).toFixed(1)}" letter-spacing="0.4">${escXml(c.sublabel)}</text>
       <text x="${c.tx}" y="${c.ty + 14}" text-anchor="${anchor}" fill="#EEF4FC" fill-opacity="0.92" font-family="monospace" font-size="${(size - 1.3).toFixed(1)}" letter-spacing="0.4">${escXml(c.sublabel)}</text>`
    : '';

  return `<g>
    <path d="${leaderPath}" fill="none" stroke="#FFFFFF" stroke-width="1.25" stroke-opacity="0.88" />
    <polygon points="${arrowPoly}" fill="#FFFFFF" fill-opacity="0.95" />
    <text x="${c.tx}" y="${c.ty}" text-anchor="${anchor}" fill="none" stroke="${bgHex}" stroke-width="5" stroke-linejoin="round" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${size}" font-weight="700" letter-spacing="0.9">${escXml(c.label)}</text>
    <text x="${c.tx}" y="${c.ty}" text-anchor="${anchor}" fill="#FFFFFF" fill-opacity="0.98" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${size}" font-weight="700" letter-spacing="0.9">${escXml(c.label)}</text>
    ${sub}
  </g>`;
}

/**
 * Clean museum hairline corner ticks matching Papers 15 & 16.
 */
function museumCornerRegistration(): string {
  return `<g stroke="#FFFFFF" stroke-opacity="0.34" stroke-width="1.05" fill="none">
    <path d="M40,66 L40,40 L66,40 M830,40 L856,40 L856,66 M40,1134 L40,1160 L66,1160 M830,1160 L856,1160 L856,1134" />
    <circle cx="40" cy="40" r="2.2" fill="#FFFFFF" fill-opacity="0.45" />
    <circle cx="856" cy="40" r="2.2" fill="#FFFFFF" fill-opacity="0.45" />
    <circle cx="40" cy="1160" r="2.2" fill="#FFFFFF" fill-opacity="0.45" />
    <circle cx="856" cy="1160" r="2.2" fill="#FFFFFF" fill-opacity="0.45" />
  </g>`;
}

// ---------------------------------------------------------------------------
// High-Precision Engraved Portraits & Radial Iris Anatomy
// ---------------------------------------------------------------------------

function engravedIris(cx: number, cy: number, r: number): string {
  const spokes: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * (r * 0.42);
    const y1 = cy + Math.sin(a) * (r * 0.42);
    const x2 = cx + Math.cos(a) * (r * 0.94);
    const y2 = cy + Math.sin(a) * (r * 0.94);
    spokes.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="0.65" stroke-opacity="0.72" />`);
  }
  return `<g stroke="#FFFFFF" fill="none">
    <circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="1.65" />
    ${spokes.join('')}
    <circle cx="${cx}" cy="${cy}" r="${(r * 0.46).toFixed(1)}" fill="#FFFFFF" fill-opacity="0.22" stroke="#FFFFFF" stroke-width="1.0" />
    <circle cx="${(cx + r * 0.34).toFixed(1)}" cy="${(cy - r * 0.30).toFixed(1)}" r="${(r * 0.24).toFixed(1)}" fill="#FFFFFF" stroke="none" />
  </g>`;
}

function engravedFacialBurinContours(): string {
  const curves: string[] = [];
  for (let i = 0; i < 6; i++) {
    const y = -98 + i * 7.2;
    curves.push(`M-44,${(y + 4).toFixed(1)} Q22,${(y - 6).toFixed(1)} 92,${(y + 2).toFixed(1)}`);
  }
  for (let x = 16; x <= 74; x += 3.4) {
    const y = -58 + Math.pow((x - 45) / 30, 2) * 5;
    curves.push(`M${x.toFixed(1)},${(y + 2.5).toFixed(1)} L${(x + 3.8).toFixed(1)},${(y - 5.8).toFixed(1)}`);
  }
  for (let x = 92; x <= 116; x += 3.4) {
    const y = -56 + Math.pow((x - 104) / 15, 2) * 4;
    curves.push(`M${x.toFixed(1)},${(y + 2).toFixed(1)} L${(x + 2.6).toFixed(1)},${(y - 5).toFixed(1)}`);
  }
  for (let i = 0; i < 6; i++) {
    const off = i * 3.8;
    curves.push(`M${(14 - off * 0.5).toFixed(1)},${(-20 + off).toFixed(1)} Q48,${(-10 + off * 0.9).toFixed(1)} ${(76 - off * 0.4).toFixed(1)},${(-21 + off * 0.85).toFixed(1)}`);
  }
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const y0 = 2 + t * 88;
    curves.push(`M-22,${(y0 + 18).toFixed(1)} Q24,${(y0 - 6).toFixed(1)} 72,${(y0 + 22).toFixed(1)}`);
  }
  for (let y = -42; y <= 28; y += 4.2) {
    const nx = 80 + (y + 42) * 0.44;
    curves.push(`M${(nx - 11).toFixed(1)},${(y - 1).toFixed(1)} Q${(nx - 5).toFixed(1)},${(y + 2).toFixed(1)} ${nx.toFixed(1)},${(y + 3).toFixed(1)}`);
  }
  for (let x = 68; x <= 112; x += 2.8) {
    const yTop = 57 + (x - 86) * 0.14;
    curves.push(`M${x.toFixed(1)},${yTop.toFixed(1)} L${(x - 1.4).toFixed(1)},${(yTop + 8.5).toFixed(1)}`);
  }
  for (let i = 0; i < 10; i++) {
    const t = i / 9;
    const y0 = 104 + t * 44;
    curves.push(`M${(-42 + t * 18).toFixed(1)},${(y0 - 6).toFixed(1)} Q${(24 + t * 14).toFixed(1)},${(y0 + 20).toFixed(1)} ${(92 - t * 10).toFixed(1)},${(y0 - 2).toFixed(1)}`);
  }
  for (let i = 0; i < 12; i++) {
    const x0 = -72 + i * 9.5;
    curves.push(`M${x0.toFixed(1)},${(148 + i * 2.4).toFixed(1)} Q${(x0 + 12).toFixed(1)},${(184 + i * 1.8).toFixed(1)} ${(x0 + 20).toFixed(1)},${(220 + i * 1.4).toFixed(1)}`);
  }
  return `<path d="${curves.join(' ')}" stroke="#FFFFFF" stroke-width="0.72" stroke-opacity="0.54" fill="none" />`;
}

function generatePortraitContourLettering(
  uid: string,
  prefix: string,
  cx: number,
  cy: number,
  s: number,
  flipX: boolean,
  phrases: string[]
): string {
  const tr = flipX
    ? `translate(${cx}, ${cy}) scale(${-s}, ${s})`
    : `translate(${cx}, ${cy}) scale(${s}, ${s})`;

  const p = (idx: number, fallback: string) => phrases[idx % phrases.length] ?? fallback;

  const localRibbons: Array<{
    pts: Array<[number, number]>;
    cmd: 'C' | 'Q' | 'L';
    text: string;
    size: number;
    weight?: number;
  }> = [
    { pts: [[-102, -162], [-32, -206], [56, -198], [110, -146]], cmd: 'C', text: p(0, 'ETERNAL CONSCIOUS SPACE'), size: 13.4, weight: 700 },
    { pts: [[-132, -124], [-58, -178], [38, -176], [108, -118]], cmd: 'C', text: p(1, 'COSMIC MANIFOLD (Z_U, g_U)'), size: 12.2, weight: 700 },
    { pts: [[-116, -96], [-40, -146], [48, -142], [112, -92]], cmd: 'C', text: p(2, 'SOMATIC APERTURE ρ_S'), size: 11.4, weight: 700 },
    { pts: [[-84, -84], [-12, -114], [58, -108], [104, -74]], cmd: 'C', text: p(3, 'FINITE CAPACITY C < LOG₂|Σ|'), size: 10.2, weight: 700 },
    { pts: [[-64, -76], [18, -94], [94, -72]], cmd: 'Q', text: p(4, 'REAL-TIME WINDOW Δt'), size: 9.6, weight: 700 },
    { pts: [[-144, -56], [-116, -104], [-66, -78], [-54, -22]], cmd: 'C', text: p(5, 'LANDAUER ERASURE ΔQ'), size: 10.8, weight: 700 },
    { pts: [[-146, -18], [-114, -60], [-74, -26], [-72, 32]], cmd: 'C', text: p(6, 'PULLBACK g_A = ι* g_U'), size: 10.4, weight: 700 },
    { pts: [[-136, 22], [-104, -14], [-74, 24], [-90, 82]], cmd: 'C', text: p(7, 'APERTURE MANIFOLD Z_S'), size: 10.6, weight: 700 },
    { pts: [[-18, 10], [28, -4], [74, 6]], cmd: 'Q', text: p(8, 'DEPTH d ≥ 2 RECURSION'), size: 9.8, weight: 700 },
    { pts: [[-22, 36], [28, 22], [78, 32]], cmd: 'Q', text: p(9, 'ETERNAL WITNESS I_∞'), size: 9.6, weight: 700 },
    { pts: [[-26, 62], [26, 48], [80, 58]], cmd: 'Q', text: p(10, 'ATOMIC AGGREGATE g_A > 0'), size: 9.8, weight: 700 },
    { pts: [[-28, 88], [26, 74], [78, 84]], cmd: 'Q', text: p(11, 'BODY-INDEPENDENT I_∞'), size: 9.4, weight: 700 },
    { pts: [[-34, 118], [28, 138], [82, 114]], cmd: 'Q', text: p(12, 'Z_{3+1} × Z_extra'), size: 10.2, weight: 700 },
    { pts: [[-56, 48], [-76, 20], [-52, -14], [-28, 12]], cmd: 'C', text: p(13, 'H(Σ_S | Z_S) ≫ 0'), size: 8.8, weight: 700 },
    { pts: [[-66, 154], [2, 178], [64, 152]], cmd: 'Q', text: p(0, 'ETERNAL CONSCIOUS SPACE'), size: 9.8, weight: 700 },
    { pts: [[-92, 198], [-22, 168], [48, 126]], cmd: 'Q', text: p(1, 'COSMIC MANIFOLD (Z_U, g_U)'), size: 11.4, weight: 700 },
    { pts: [[-82, 228], [-12, 182], [62, 138]], cmd: 'Q', text: p(2, 'SOMATIC APERTURE ρ_S'), size: 12.2, weight: 700 },
    { pts: [[-64, 266], [8, 212], [82, 162]], cmd: 'Q', text: p(12, 'Z_{3+1} × Z_extra'), size: 13.4, weight: 700 },
    { pts: [[-144, 246], [-78, 196], [-24, 164]], cmd: 'Q', text: p(6, 'PULLBACK g_A = ι* g_U'), size: 11.2, weight: 700 },
    { pts: [[-166, 276], [-98, 222], [-42, 188]], cmd: 'Q', text: p(7, 'APERTURE MANIFOLD Z_S'), size: 11.8, weight: 700 },
    { pts: [[-116, 294], [-42, 244], [28, 202]], cmd: 'Q', text: p(8, 'DEPTH d ≥ 2 RECURSION'), size: 12.2, weight: 700 },
    { pts: [[-12, 288], [44, 242], [96, 202]], cmd: 'Q', text: p(10, 'ATOMIC AGGREGATE g_A > 0'), size: 11.4, weight: 700 }
  ];

  const defs: string[] = [];
  const texts: string[] = [];

  localRibbons.forEach((rb, idx) => {
    const worldPts = rb.pts.map(([lx, ly]): [number, number] => [
      cx + (flipX ? -lx : lx) * s,
      cy + ly * s
    ]);
    const ordered = worldPts[0][0] > worldPts[worldPts.length - 1][0] ? [...worldPts].reverse() : worldPts;
    let dStr = `M${ordered[0][0].toFixed(1)},${ordered[0][1].toFixed(1)}`;
    if (rb.cmd === 'C' && ordered.length === 4) {
      dStr += ` C${ordered[1][0].toFixed(1)},${ordered[1][1].toFixed(1)} ${ordered[2][0].toFixed(1)},${ordered[2][1].toFixed(1)} ${ordered[3][0].toFixed(1)},${ordered[3][1].toFixed(1)}`;
    } else if (rb.cmd === 'Q' && ordered.length === 3) {
      dStr += ` Q${ordered[1][0].toFixed(1)},${ordered[1][1].toFixed(1)} ${ordered[2][0].toFixed(1)},${ordered[2][1].toFixed(1)}`;
    } else {
      dStr += ` L${ordered[ordered.length - 1][0].toFixed(1)},${ordered[ordered.length - 1][1].toFixed(1)}`;
    }

    const pid = `${uid}-${prefix}-tp-${idx}`;
    const scaledSize = Math.max(6.8, rb.size * s);
    defs.push(`<path id="${pid}" d="${dStr}" fill="none" />`);
    texts.push(
      `<text fill="#FAF8F4" fill-opacity="0.94" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${scaledSize.toFixed(1)}" font-weight="${rb.weight ?? 700}" letter-spacing="0.55"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${escXml(rb.text)}</textPath></text>`
    );
  });

  const hairStrands: string[] = [];
  for (let i = 0; i < 11; i++) {
    const yOff = i * 5.6;
    hairStrands.push(`M${(-122 - i * 1.8).toFixed(1)},${(-144 + yOff).toFixed(1)} C${(-46).toFixed(1)},${(-196 + yOff).toFixed(1)} ${(44).toFixed(1)},${(-190 + yOff).toFixed(1)} ${(106 - i * 1.4).toFixed(1)},${(-134 + yOff).toFixed(1)}`);
  }
  for (let i = 0; i < 8; i++) {
    const off = i * 4.8;
    hairStrands.push(`M${(-144 + off).toFixed(1)},${(-62 + off).toFixed(1)} C${(-112 + off).toFixed(1)},${(-100 + off).toFixed(1)} ${(-62 + off).toFixed(1)},${(-82 + off).toFixed(1)} ${(-54 + off).toFixed(1)},${(-24 + off).toFixed(1)}`);
  }
  for (let i = 0; i < 7; i++) {
    const off = i * 6.0;
    hairStrands.push(`M${(-166 + off * 1.1).toFixed(1)},${(252 - off * 0.4).toFixed(1)} Q${(-84 + off).toFixed(1)},${(198 + off * 0.6).toFixed(1)} ${(12 + off * 0.7).toFixed(1)},${(166 + off).toFixed(1)}`);
  }

  return `<g>
    <defs>${defs.join('')}</defs>
    <g transform="${tr}" fill="none" stroke="#FAF8F4" stroke-linecap="round">
      <path d="M-24,-104 C28,-118 98,-102 122,-58 C134,-20 132,34 114,88 C102,126 76,154 24,154 C-26,154 -56,120 -66,64 C-74,10 -58,-68 -24,-104 Z" fill="url(#${uid}-hatch-stipple)" stroke="none" opacity="0.62" />
      <path d="M-42,148 L72,144 L44,216 L-108,274 L-168,266 L-94,212 Z" fill="url(#${uid}-hatch-cross)" stroke="none" opacity="0.52" />
      <path d="M-128,-132 C-152,-104 -156,-42 -132,22 C-118,64 -94,108 -68,136 L-112,262 L-198,288 L-154,132 C-168,78 -174,8 -154,-66 Z" fill="url(#${uid}-hatch-dense)" stroke="none" opacity="0.40" />
      <path d="M-24,-186 C-42,-204 -78,-202 -96,-178 C-122,-182 -148,-154 -144,-122 C-166,-98 -164,-54 -144,-32 C-164,-6 -152,36 -130,52 C-142,84 -120,122 -94,142 L-96,222 L-198,288 M-24,-186 C14,-214 78,-204 106,-162 C134,-154 146,-116 128,-88" stroke-width="2.9" />
      <path d="M128,-88 C132,-68 124,-54 114,-44 C126,-26 142,10 144,24 C146,36 132,44 118,46 C114,56 122,62 124,68 C126,74 116,78 112,80 C118,88 116,96 106,102 C110,118 102,138 82,148 C56,162 24,162 -4,146" stroke-width="2.8" />
      <path d="M84,144 L56,192 L12,248 L-108,298 M-36,158 L-84,218 L-172,272 M12,248 L104,292 M-94,218 L-34,270 L46,210" stroke-width="2.5" />
      <path d="M18,-52 Q48,-65 76,-48 M90,-52 Q104,-58 116,-48" stroke-width="2.5" />
      <path d="M22,-34 Q50,-47 75,-34 Q50,-21 22,-34 Z" stroke-width="2.0" fill="#050814" fill-opacity="0.7" />
      <path d="M19,-39 Q48,-53 77,-36" stroke-width="1.35" opacity="0.88" />
      <path d="M27,-24 Q50,-15 71,-25" stroke-width="1.2" opacity="0.76" />
      ${engravedIris(51, -34, 8.6)}
      <path d="M91,-35 Q104,-44 115,-34 Q104,-24 91,-35 Z" stroke-width="1.8" fill="#050814" fill-opacity="0.7" />
      ${engravedIris(105, -34.5, 5.8)}
      <path d="M84,-44 C88,-16 106,12 118,28 C126,38 118,46 104,44 C94,42 90,34 94,26" stroke-width="2.0" />
      <path d="M104,35 Q114,32 120,38" stroke-width="2.2" />
      <path d="M74,72 Q96,65 112,68 Q118,70 122,72" stroke-width="2.0" />
      <path d="M72,74 Q96,77 118,74" stroke-width="2.3" />
      <path d="M78,86 Q98,94 112,84" stroke-width="1.7" />
      <path d="M-38,-22 C-66,-32 -82,12 -64,44 C-50,64 -26,56 -28,28" stroke-width="2.4" />
      <path d="M-44,-10 C-58,-12 -62,22 -48,34 C-38,42 -32,30 -36,16" stroke-width="1.4" opacity="0.82" />
      <path d="M-34,12 C-42,10 -44,24 -36,26" stroke-width="1.3" opacity="0.78" />
      <path d="${hairStrands.join(' ')}" stroke-width="0.95" opacity="0.64" />
      ${engravedFacialBurinContours()}
    </g>
    ${texts.join('\n    ')}
  </g>`;
}

function engravedPortraitBust(
  cx: number,
  cy: number,
  s: number,
  uid: string,
  prefix = 'bust',
  phrases: string[] = ['LOCALIZED LOCUS Z_S', 'DEPTH d ≥ 2', 'Φ: Σ → Z', 'g_S = ι* g_U']
): string {
  const tr = `translate(${cx}, ${cy}) scale(${s})`;
  const p = (i: number, fb: string) => phrases[i] ?? fb;

  const ribbonSpecs: Array<{ dLocal: [number, number][]; text: string; size: number }> = [
    { dLocal: [[-76, -158], [0, -198], [76, -158]], text: p(0, 'LOCALIZED LOCUS Z_S'), size: 11.5 },
    { dLocal: [[-92, -132], [0, -166], [92, -132]], text: p(1, 'DEPTH d ≥ 2'), size: 10.5 },
    { dLocal: [[-116, 124], [-42, 86], [28, 126]], text: p(2, 'Φ: Σ → Z'), size: 11.2 },
    { dLocal: [[-28, 126], [42, 86], [116, 124]], text: p(3, 'g_S = ι* g_U'), size: 11.2 }
  ];

  const defs: string[] = [];
  const texts: string[] = [];
  ribbonSpecs.forEach((rb, idx) => {
    const pts = rb.dLocal.map(([lx, ly]) => [cx + lx * s, cy + ly * s]);
    const pid = `${uid}-${prefix}-tp-${idx}`;
    const dStr = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)} Q${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)} ${pts[2][0].toFixed(1)},${pts[2][1].toFixed(1)}`;
    defs.push(`<path id="${pid}" d="${dStr}" fill="none" />`);
    texts.push(
      `<text fill="#FFFFFF" fill-opacity="0.95" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${Math.max(7.2, rb.size * s).toFixed(1)}" font-weight="700" letter-spacing="0.6"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${escXml(rb.text)}</textPath></text>`
    );
  });

  const bustHatch: string[] = [];
  for (let i = 0; i < 6; i++) {
    const y = -112 + i * 6.5;
    bustHatch.push(`M-48,${y.toFixed(1)} Q0,${(y - 6).toFixed(1)} 48,${y.toFixed(1)}`);
  }
  for (let i = 0; i < 9; i++) {
    const y = -32 + i * 7.5;
    bustHatch.push(`M-64,${y.toFixed(1)} Q-42,${(y + 12).toFixed(1)} -18,${(y + 4).toFixed(1)}`);
    bustHatch.push(`M18,${(y + 4).toFixed(1)} Q42,${(y + 12).toFixed(1)} 64,${y.toFixed(1)}`);
  }
  for (let i = 0; i < 8; i++) {
    const x = -34 + i * 9.5;
    bustHatch.push(`M${x.toFixed(1)},42 Q${(x * 1.15).toFixed(1)},72 ${(x * 1.3).toFixed(1)},104`);
  }
  for (let i = 0; i < 7; i++) {
    const y = -152 + i * 6.5;
    bustHatch.push(`M${(-74 + i * 2).toFixed(1)},${(y + 24).toFixed(1)} C-32,${(y - 26).toFixed(1)} 32,${(y - 26).toFixed(1)} ${(74 - i * 2).toFixed(1)},${(y + 24).toFixed(1)}`);
  }

  return `<g>
    <defs>${defs.join('')}</defs>
    <g transform="${tr}" fill="none" stroke="#FFFFFF" stroke-linecap="round">
      <path d="M-38,44 L-44,74 C-92,88 -134,116 -156,162 L156,162 C134,116 92,88 44,74 L38,44" fill="url(#${uid}-hatch-cross)" stroke="#FFFFFF" stroke-width="2.8" />
      <path d="M-44,74 L0,136 L44,74 M-76,92 L-16,162 M76,92 L16,162" stroke-width="2.2" />
      <path d="M-126,118 L-68,154 M-142,138 L-92,162 M126,118 L68,154 M142,138 L92,162" stroke-width="1.1" opacity="0.65" />
      <path d="M-68,-54 C-74,-128 -44,-176 0,-176 C44,-176 74,-128 68,-54 C68,-2 48,48 0,56 C-48,48 -68,-2 -68,-54 Z" fill="url(#${uid}-hatch-fine)" stroke="#FFFFFF" stroke-width="3.0" />
      <path d="M-70,-64 C-82,-124 -52,-182 0,-182 C52,-182 82,-124 70,-64 C58,-98 32,-116 0,-116 C-32,-116 -58,-98 -70,-64 Z" fill="url(#${uid}-hatch-dense)" stroke="#FFFFFF" stroke-width="2.4" />
      <path d="M-68,-52 C-82,-54 -84,-16 -68,-10 M68,-52 C82,-54 84,-16 68,-10" stroke-width="2.3" />
      <path d="M-72,-40 C-77,-38 -77,-22 -70,-20 M72,-40 C77,-38 77,-22 70,-20" stroke-width="1.3" opacity="0.78" />
      <path d="M-54,-68 Q-32,-80 -11,-66 M11,-66 Q32,-80 54,-68" stroke-width="2.7" />
      <path d="M-52,-48 Q-31,-62 -12,-48 Q-31,-34 -52,-48 Z" stroke-width="2.1" fill="#050814" fill-opacity="0.7" />
      ${engravedIris(-31, -48, 8.2)}
      <path d="M12,-48 Q31,-62 52,-48 Q31,-34 12,-48 Z" stroke-width="2.1" fill="#050814" fill-opacity="0.7" />
      ${engravedIris(31, -48, 8.2)}
      <path d="M0,-64 L-3,-16 C-12,-10 -10,-2 0,-2 C10,-2 12,-10 3,-16" stroke-width="2.1" />
      <path d="M-9,-4 Q-4,-7 0,-4 Q4,-7 9,-4" stroke-width="1.3" opacity="0.82" />
      <path d="M-22,18 Q-8,12 0,15 Q8,12 22,18" stroke-width="2.0" />
      <path d="M-24,20 Q0,24 24,20" stroke-width="2.3" />
      <path d="M-16,30 Q0,37 16,30" stroke-width="1.7" />
      <path d="${bustHatch.join(' ')}" stroke-width="0.85" stroke-opacity="0.58" />
    </g>
    ${texts.join('\n    ')}
  </g>`;
}

function detailedAnatomicalHead(
  cx: number,
  cy: number,
  s: number,
  facing: 'right' | 'left' | 'front',
  uid: string,
  headText = 'LOCUS Z_S'
): string {
  const dir = facing === 'left' ? -1 : 1;
  const pid = `${uid}-hd-${Math.round(cx)}-${Math.round(cy)}`;
  const arcD = `M${(cx - 48 * s).toFixed(1)},${(cy - 30 * s).toFixed(1)} Q${cx.toFixed(1)},${(cy - 78 * s).toFixed(1)} ${(cx + 48 * s).toFixed(1)},${(cy - 30 * s).toFixed(1)}`;

  if (facing === 'front') {
    return `<g>
      <defs><path id="${pid}" d="${arcD}" fill="none" /></defs>
      <g transform="translate(${cx}, ${cy}) scale(${s})">
        <ellipse cx="0" cy="0" rx="48" ry="58" fill="url(#${uid}-hatch-fine)" stroke="#FFFFFF" stroke-width="2.9" />
        <path d="M-47,-14 C-54,-48 -28,-66 0,-66 C28,-66 54,-48 47,-14 C38,-38 20,-44 0,-44 C-20,-44 -38,-38 -47,-14 Z" fill="url(#${uid}-hatch-dense)" stroke="#FFFFFF" stroke-width="2.2" />
        <path d="M-32,-20 Q-18,-28 -6,-18 M6,-18 Q18,-28 32,-20" stroke="#FFFFFF" stroke-width="2.3" fill="none" />
        <path d="M-30,-8 Q-18,-16 -7,-8 Q-18,0 -30,-8 Z M7,-8 Q18,-16 30,-8 Q18,0 7,-8 Z" stroke="#FFFFFF" stroke-width="1.7" fill="#050814" fill-opacity="0.7" />
        ${engravedIris(-18, -8, 4.8)}
        ${engravedIris(18, -8, 4.8)}
        <path d="M0,-14 L-2,13 C-7,17 -6,22 0,22 C6,22 7,17 2,13" stroke="#FFFFFF" stroke-width="1.9" fill="none" />
        <path d="M-13,32 Q0,28 13,32 M-11,33 Q0,38 11,33" stroke="#FFFFFF" stroke-width="1.8" fill="none" />
        <path d="M-36,4 Q-20,16 -8,8 M8,8 Q20,16 36,4 M-28,40 Q0,50 28,40 M-20,-34 Q0,-40 20,-34" stroke="#FFFFFF" stroke-width="0.85" opacity="0.62" fill="none" />
      </g>
      <text fill="#FFFFFF" fill-opacity="0.95" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${Math.max(7.2, 10 * s).toFixed(1)}" font-weight="700" letter-spacing="0.6"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${escXml(headText)}</textPath></text>
    </g>`;
  }

  return `<g>
    <defs><path id="${pid}" d="${arcD}" fill="none" /></defs>
    <g transform="translate(${cx}, ${cy}) scale(${dir * s}, ${s})">
      <path d="M-8,-56 C24,-60 48,-42 50,-14 C52,-4 48,4 56,14 C58,19 52,24 46,24 C48,32 44,36 40,38 C44,46 36,56 18,56 L-14,56 C-40,50 -54,22 -54,-8 C-54,-38 -34,-54 -8,-56 Z" fill="url(#${uid}-hatch-fine)" stroke="#FFFFFF" stroke-width="2.9" />
      <path d="M-8,-56 C-34,-54 -54,-38 -54,-8 C-54,18 -42,42 -22,52 C-26,34 -22,4 -10,-16 C4,-34 18,-46 -8,-56 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
      <path d="M-42,-24 Q-12,-46 24,-36 M-46,-8 Q-16,-24 14,-20 M-44,8 Q-18,0 -6,28" stroke="#FFFFFF" stroke-width="1.2" opacity="0.78" fill="none" />
      <path d="M18,-18 Q31,-24 44,-16" stroke="#FFFFFF" stroke-width="2.2" fill="none" />
      <path d="M18,-10 Q30,-17 42,-9 Q30,-1 18,-10 Z" stroke="#FFFFFF" stroke-width="1.7" fill="#050814" fill-opacity="0.7" />
      ${engravedIris(30, -9.5, 4.5)}
      <path d="M42,12 Q47,10 51,15" stroke="#FFFFFF" stroke-width="1.8" fill="none" />
      <path d="M24,31 Q35,28 43,30 M25,32 Q35,36 41,33" stroke="#FFFFFF" stroke-width="1.8" fill="none" />
      <path d="M-16,-4 C-26,-6 -28,12 -18,18 C-12,20 -8,14 -10,6" stroke="#FFFFFF" stroke-width="1.7" fill="none" />
      <path d="M-4,16 Q16,28 34,18 M-2,24 Q16,36 32,26 M2,40 Q18,50 32,42" stroke="#FFFFFF" stroke-width="0.85" opacity="0.62" fill="none" />
    </g>
    <text fill="#FFFFFF" fill-opacity="0.95" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${Math.max(7.2, 10 * s).toFixed(1)}" font-weight="700" letter-spacing="0.6"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${escXml(headText)}</textPath></text>
  </g>`;
}

function renderPlateSvg(
  id: string,
  _plateNumber: string,
  bgHex: string,
  shadeHex: string,
  accentHex: string,
  spec: PlateVisualSpec
): string {
  const uid = id.replace(/[^a-z0-9]/gi, '');
  const bgLight = adjustHex(shadeHex, 14);
  const bgDeep = adjustHex(bgHex, -10);

  const pathDefs = spec.ribbons
    .map((r, idx) => `<path id="${uid}-tp-${idx}" d="${r.d}" fill="none" />`)
    .join('\n    ');

  const textPaths = spec.ribbons
    .map((r, idx) => {
      const font = r.serif ? "Georgia, 'Times New Roman', serif" : "'Helvetica Neue', Arial, sans-serif";
      const weight = r.weight ?? 700;
      const opacity = r.opacity ?? 0.96;
      const ls = r.letterSpacing ?? 0.85;
      const offset = r.startOffset ?? '50%';
      const anchor = r.anchor ?? 'middle';
      const style = r.italic ? ' font-style="italic"' : '';
      const escapedText = escXml(r.text);
      const halo = `<text fill="none" stroke="${bgHex}" stroke-opacity="0.92" stroke-width="5.2" stroke-linejoin="round" font-family="${font}" font-size="${r.size}" font-weight="${weight}" letter-spacing="${ls}"${style}><textPath href="#${uid}-tp-${idx}" startOffset="${offset}" text-anchor="${anchor}">${escapedText}</textPath></text>`;
      const ink = `<text fill="#FFFFFF" fill-opacity="${opacity}" font-family="${font}" font-size="${r.size}" font-weight="${weight}" letter-spacing="${ls}"${style}><textPath href="#${uid}-tp-${idx}" startOffset="${offset}" text-anchor="${anchor}">${escapedText}</textPath></text>`;
      return `${halo}\n    ${ink}`;
    })
    .join('\n  ');

  const calloutsMarkup = (spec.callouts ?? []).map((c) => renderCallout(c, bgHex)).join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 896 1200" width="896" height="1200">
  <defs>
    <radialGradient id="${uid}-ground" cx="50%" cy="46%" r="62%">
      <stop offset="0%" stop-color="${bgLight}" />
      <stop offset="46%" stop-color="${shadeHex}" />
      <stop offset="82%" stop-color="${bgHex}" />
      <stop offset="100%" stop-color="${bgDeep}" />
    </radialGradient>
    <radialGradient id="${uid}-tint" cx="50%" cy="48%" r="48%">
      <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${bgHex}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="${uid}-flare" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.94" />
      <stop offset="35%" stop-color="#FAF8F4" stop-opacity="0.32" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </radialGradient>
    ${buildCrossHatchPatterns(uid, accentHex)}
    ${pathDefs}
  </defs>

  <rect width="896" height="1200" fill="url(#${uid}-ground)" />
  <rect width="896" height="1200" fill="url(#${uid}-tint)" />
  <rect x="0" y="0" width="896" height="1200" fill="url(#${uid}-litho-grain)" opacity="0.55" />
  <rect x="0" y="0" width="896" height="1200" fill="url(#${uid}-hatch-stipple)" opacity="0.16" />

  <g stroke="#FAF8F4" stroke-linecap="round" stroke-linejoin="round">
    ${spec.crossHatching}
  </g>

  <g fill="none" stroke="#EFECE4" stroke-linecap="round" stroke-linejoin="round">
    ${spec.echoes}
  </g>

  <g fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round">
    ${spec.contours}
  </g>

  ${textPaths}
  ${calloutsMarkup}

  <text x="448" y="1146" text-anchor="middle" fill="#FAF8F4" fill-opacity="0.96" font-family="Georgia, 'Times New Roman', serif" font-size="22.0" letter-spacing="2.1">${escXml(spec.footerAxiom)}</text>
</svg>`;
}

function buildPlateSpec(id: string): PlateVisualSpec {
  const uid = id.replace(/[^a-z0-9]/gi, '');

  const specs: Record<string, PlateVisualSpec> = {
    'mind-plate-01': {
      headerFormula: '(Z_U, g_U, I_∞)  ·  ρ_S: Z_U → Z_S ⊂ Z_{3+1}',
      footerAxiom: 'ETERNAL CONSCIOUS SPACE   vs.   SOMATIC FILTER APERTURE',
      crossHatching: `
        ${subtleGridPlateDisc(448, 385, 290, 260, uid)}
        ${crossHatchedSphereLines(658, 760, 128, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${graduatedDialRing(658, 760, 152, 0, 360, 30, 6, true)}
        ${riemannianDomeContours(448, 250, 240, 155, uid)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p01', 262, 665, 1.06, false, [
          'ETERNAL CONSCIOUS SPACE',
          'BODY-INDEPENDENT I_∞',
          'COSMIC MANIFOLD (Z_U, g_U)',
          'SOMATIC APERTURE ρ_S',
          'FINITE SKULL CANNOT ORIGINATE Z_U',
          '3+1 SURVIVAL WINDOW Z_S',
          'HIGHER FIBERS Z_extra'
        ])}
        ${armillarySphereRig(658, 760, 128, uid)}
        <path d="M402,560 Q518,465 568,620 M398,742 Q502,750 530,760" stroke-width="2.1" stroke-dasharray="6,4" />
        ${focalFlareNode(658, 760, 5.2, uid, 44)}
      `,
      callouts: [
        { tx: 658, ty: 545, ex: 658, ey: 580, px: 658, py: 625, label: 'GLOBAL COSMIC MANIFOLD Z_U', sublabel: 'D = 3 + 1 + k dimensions', anchor: 'middle' },
        { tx: 468, ty: 942, ex: 405, ey: 895, px: 345, py: 848, label: 'TUNABLE APERTURE ρ_S', sublabel: 'Filters cosmic awareness to 3+1', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M140,120 Q448,58 756,120', text: 'AXIOM A1 · INTRINSICALLY CONSCIOUS FISHER GEOMETRY', size: 16.5, weight: 700 },
        { d: 'M518,950 Q658,1012 796,950', text: 'WITNESS I_∞ PERSISTS BEYOND SOMATIC METABOLISM', size: 12.2 }
      ]
    },

    'mind-plate-02': {
      headerFormula: 'g_{μν}(θ) = E[(∂_μ ln p)(∂_ν ln p)]  ·  Z_U ≅ Z_{3+1} × Z_extra',
      footerAxiom: 'CHENTSOV–AMARI INFORMATION GEOMETRY ACROSS D = 3+1+k',
      crossHatching: `
        ${subtleGridPlateDisc(448, 560, 320, 310, uid)}
        ${crossHatchedSphereLines(448, 365, 134, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${hyperbolicConicMesh(448, 795, 224, 145, uid)}
        ${graduatedDialRing(448, 365, 168, 0, 360, 30, 6, true)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p02a', 205, 580, 0.72, false, [
          'CHENTSOV UNIQUENESS',
          'FISHER METRIC g_{μν}',
          'AMARI DUAL ±1',
          'KL CHIRALITY'
        ])}
        ${generatePortraitContourLettering(uid, 'p02b', 691, 580, 0.72, true, [
          'D = 3+1+k FIBERS',
          'GEODESIC ds_F',
          'TANGENT T Z_extra',
          'UNIQUE RULER g_U'
        ])}
        <circle cx="448" cy="365" r="134" stroke-width="2.4" />
        ${focalFlareNode(448, 365, 5.0, uid, 46)}
      `,
      callouts: [
        { tx: 448, ty: 160, ex: 448, ey: 185, px: 448, py: 222, label: 'CHENTSOV–RAO PULLBACK', sublabel: 'Invariant under coarse-graining', anchor: 'middle' },
        { tx: 448, ty: 985, ex: 448, ey: 955, px: 448, py: 938, label: 'TRANS-DIMENSIONAL CONE Z_extra', sublabel: 'k ≥ 1 orthogonal coordinates', anchor: 'middle' }
      ],
      ribbons: [
        { d: 'M152,118 Q448,64 744,118', text: 'METRIC TENSOR g_{μν}(θ) MEASURES EXPERIENTIAL CONTRAST', size: 15.6, weight: 700 },
        { d: 'M245,512 Q448,474 651,512', text: 'PYTHAGOREAN ORTHOGONALITY: D_KL(p∥r) = D_KL(p∥q) + D_KL(q∥r)', size: 11.4 }
      ]
    },

    'mind-plate-03': {
      headerFormula: 'K_{t,s}(state(Z_U)) ≫ C(M_S)  ·  ⟨ΔQ⟩ ≥ η_bio(k_B T ln 2 + κ_diss/Δt)',
      footerAxiom: 'THEOREM 1: TWELVE HUNDRED GRAMS FILTER, NEVER CREATE',
      crossHatching: `
        ${subtleGridPlateDisc(448, 560, 295, 345, uid)}
        ${crossHatchedSphereLines(448, 430, 96, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${graduatedDialRing(448, 430, 118, 0, 360, 30, 6, false)}
        ${plateIvApparatusColumn(448, 430, 96, uid)}
      `,
      contours: `
        ${engravedPortraitBust(204, 650, 0.78, uid, 'p03L', [
          'C(M_S) ≪ LOG₂|Σ_U|',
          '20 WATTS POWER CAP',
          'FINITE FILTER Z_S',
          '> 10^16× DEFICIT'
        ])}
        ${engravedPortraitBust(692, 650, 0.78, uid, 'p03R', [
          'CROOKS–SEIFERT BOUND',
          'η_bio ≈ 10^6 ATPASE',
          'PIGEONHOLE COLLAPSE',
          'APERTURE ρ_S: Z_U → Z_S'
        ])}
        <circle cx="448" cy="430" r="96" stroke-width="2.6" />
        ${focalFlareNode(448, 430, 4.6, uid, 38)}
      `,
      callouts: [
        { tx: 448, ty: 205, ex: 448, ey: 230, px: 448, py: 256, label: 'AMBIENT COSMIC INPUT H(Σ_U)', sublabel: 'Multi-scale global degrees', anchor: 'middle' },
        { tx: 448, ty: 888, ex: 448, ey: 862, px: 448, py: 825, label: 'THERMAL RESET WALL', sublabel: '16+ order shortfall at 310 K', anchor: 'middle' }
      ],
      ribbons: [
        { d: 'M140,126 Q448,74 756,126', text: 'THEOREM 1 · BOUNDED SELF-MODELING REFUTES SKULL ORIGIN', size: 16.0, weight: 700 },
        { d: 'M190,985 Q448,948 706,985', text: 'R_aperture / H_micro(Σ_S) ≤ 10⁻¹⁶ ⇒ NON-GENERATIVE RECEIVER', size: 12.8 }
      ]
    },

    'mind-plate-04': {
      headerFormula: 'I_agg(A) > 0  ⇒  g_A = ι_A^* g_U > 0  ⇒  Φ_IG(A) > 0 ∀ A',
      footerAxiom: 'THEOREM 2: EVERY AGGREGATE SET — EVEN AN ATOM — PARTICIPATES IN Z_U',
      crossHatching: `
        ${subtleGridPlateDisc(448, 535, 310, 325, uid)}
        ${crossHatchedSphereLines(256, 365, 110, uid)}
        ${crossHatchedSphereLines(638, 365, 86, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        <ellipse cx="256" cy="365" rx="164" ry="48" stroke-width="1.35" transform="rotate(-32 256 365)" />
        <ellipse cx="256" cy="365" rx="164" ry="48" stroke-width="1.35" transform="rotate(32 256 365)" />
        <ellipse cx="256" cy="365" rx="164" ry="48" stroke-width="1.15" transform="rotate(90 256 365)" />
        ${graduatedDialRing(638, 365, 112, 0, 360, 30, 6, false)}
      `,
      contours: `
        ${detailedAnatomicalHead(256, 365, 1.15, 'front', uid, 'ATOM AGGREGATE A')}
        ${generatePortraitContourLettering(uid, 'p04', 562, 745, 0.92, true, [
          'BOUND ATOM g_A > 0',
          'MOLECULAR ENSEMBLE',
          'BIOLOGICAL APERTURE',
          'PULLBACK ι_A: Z_A ↪ Z_U',
          'GRADED Φ_IG(A) > 0',
          'ZERO BRUTE EMERGENCE CLIFF',
          'SINGLE COSMIC MANIFOLD'
        ])}
        <path d="M368,365 C438,318 486,318 552,365" stroke-width="2.4" />
        <path d="M256,522 C292,650 385,730 452,745" stroke-width="2.1" stroke-dasharray="5,4" />
        ${focalFlareNode(256, 365, 4.4, uid, 32)}
        ${focalFlareNode(638, 365, 4.4, uid, 32)}
      `,
      callouts: [
        { tx: 118, ty: 565, ex: 175, ey: 520, px: 222, py: 472, label: 'PROTON–ELECTRON AGGREGATE', sublabel: 'dim Z_atom ~ 1–4, d = 0', anchor: 'start' },
        { tx: 638, ty: 215, ex: 638, ey: 238, px: 638, py: 256, label: 'CHENTSOV METRIC INHERITANCE', sublabel: 'Smooth pullback into Z_U', anchor: 'middle' }
      ],
      ribbons: [
        { d: 'M140,122 Q448,66 756,122', text: 'EVERY COUPLED AGGREGATE FOLDS COSMIC INFORMATION SPACE', size: 15.8, weight: 700 },
        { d: 'M135,980 Q320,938 498,980', text: 'CONTINUOUS AWARENESS GRADIENT: ATOM → CELL → CORTEX → Z_U', size: 12.2 }
      ]
    },

    'mind-plate-05': {
      headerFormula: 'I_∞ ∈ (Z_U, g_U)_{3+1+k}  ·  I_∞ ⊥ ∂_t(metabolism_S)  ·  lim_{ρ_S → open} Z_S ⊂ Z_{3+1+k}',
      footerAxiom: 'THEOREM 3: THE BODY-INDEPENDENT ETERNAL "I" AND HIGHER DIMENSIONS',
      crossHatching: `
        ${subtleGridPlateDisc(448, 520, 330, 340, uid)}
        ${crossHatchedSphereLines(448, 250, 96, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${riemannianDomeContours(448, 340, 295, 175, uid)}
        ${graduatedDialRing(448, 250, 128, 0, 360, 30, 6, true)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p05', 448, 755, 1.05, false, [
          'ETERNAL WITNESS I_∞',
          'BODY-INDEPENDENT GROUND',
          'DOWNWARD PULLBACK UNITY',
          'NO BOTTOM-UP FUSION',
          'RELAXING ρ_S → OPEN',
          'Z_{3+1} × Z_extra ACCESS',
          'STRAWSON PROBLEM SOLVED'
        ])}
        <line x1="448" y1="348" x2="448" y2="545" stroke-width="2.5" />
        <path d="M350,335 L312,560 M546,335 L584,560" stroke-width="1.6" stroke-dasharray="6,4" />
        ${focalFlareNode(448, 250, 5.6, uid, 50)}
      `,
      callouts: [
        { tx: 128, ty: 268, ex: 225, ey: 268, px: 318, py: 258, label: 'INVARIANT WITNESS I_∞', sublabel: 'Orthogonal to somatic ATP flow', anchor: 'start' },
        { tx: 768, ty: 540, ex: 665, ey: 540, px: 575, py: 540, label: 'OPEN EXTRA-DIMENSIONAL FIBERS', sublabel: 'Z_extra occupied as β d_task → 0', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M135,112 Q448,54 761,112', text: 'THEOREM 3 · UNITY DESCENDS DOWNWARD FROM ETERNAL CONSCIOUS SPACE', size: 15.2, weight: 700 },
        { d: 'M140,1045 Q448,1010 756,1045', text: 'SOMATIC VALVE CLOSURE ≠ EXTINCTION OF I_∞ IN Z_U', size: 13.0 }
      ]
    },

    'mind-plate-06': {
      headerFormula: 'D_KL(p ∥ q) ≠ D_KL(q ∥ p)  ·  H(Σ_S | Z_S) ≫ 0  ·  |Φ_S⁻¹(z)| ≫ 1',
      footerAxiom: 'SOMATIC OPACITY, VISUAL METAMERS, AND CHIRAL SPECTRUM ASYMMETRY',
      crossHatching: `
        ${subtleGridPlateDisc(448, 550, 310, 325, uid)}
        ${crossHatchedSphereLines(246, 360, 108, uid)}
        ${crossHatchedSphereLines(650, 360, 108, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${graduatedDialRing(246, 360, 128, 0, 360, 30, 6, false)}
        ${graduatedDialRing(650, 360, 128, 0, 360, 30, 6, false)}
      `,
      contours: `
        ${engravedPortraitBust(448, 760, 0.96, uid, 'p06', [
          'EQUIVALENCE FIBER Φ_S⁻¹(z)',
          'THERMAL VEIL H(Σ_S | Z_S)',
          'AMARI CHIRAL SKEWNESS',
          'WEBER–FECHNER GEODESIC'
        ])}
        <path d="M362,336 Q448,292 534,336" stroke-width="2.4" />
        <path d="M534,386 Q448,432 362,386" stroke-width="1.6" stroke-dasharray="6,4" />
        ${focalFlareNode(246, 360, 4.4, uid, 34)}
        ${focalFlareNode(650, 360, 4.4, uid, 34)}
      `,
      callouts: [
        { tx: 448, ty: 266, ex: 448, ey: 292, px: 448, py: 312, label: 'DIRECTIONAL KL CHIRALITY', sublabel: 'Blocks silent red/green spectrum swaps', anchor: 'middle' },
        { tx: 148, ty: 540, ex: 248, ey: 540, px: 326, py: 585, label: 'SIMONCELLI METAMER CONE', sublabel: 'Distinct inputs -> one Z_S coordinate', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M140,126 Q448,74 756,126', text: 'MANY-TO-ONE FILTERING HIDES CELLULAR ANATOMY INSIDE 3+1 PERCEPTION', size: 15.0, weight: 700 },
        { d: 'M165,1010 Q448,975 731,1010', text: 'PINSKER INEQUALITY: δ_TV ≤ √(½ D_KL) MAPS CURVATURE TO JND', size: 12.2 }
      ]
    },

    'mind-plate-07': {
      headerFormula: 'u_t → Σ_ext(t + Δt)  ·  ∃ σ* ≠ Dec(state(M_S, t))  ·  Lemma 1',
      footerAxiom: 'CLOSED-LOOP MOTOR REGENERATION AND FINITE PARITY INVERSION',
      crossHatching: `
        ${subtleGridPlateDisc(448, 565, 315, 315, uid)}
        ${crossHatchedSphereLines(598, 505, 148, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${armillarySphereRig(598, 505, 162, uid)}
        <path d="M168,780 C320,890 576,890 728,780 C620,695 276,695 168,780 Z" fill="url(#${uid}-hatch-cross)" stroke="#FFFFFF" stroke-width="1.6" opacity="0.72" />
      `,
      contours: `
        ${detailedAnatomicalHead(265, 480, 1.48, 'right', uid, 'OBSERVER M_S')}
        <path d="M352,480 C410,415 470,415 512,462 M446,568 C395,620 330,625 278,568" stroke-width="2.4" />
        ${focalFlareNode(598, 505, 4.8, uid, 38)}
        ${focalFlareNode(265, 480, 3.8, uid, 28)}
      `,
      callouts: [
        { tx: 125, ty: 245, ex: 185, ey: 295, px: 235, py: 382, label: 'INTERNAL MIRROR FAILS', sublabel: 'Parity contradiction σ*', anchor: 'start' },
        { tx: 600, ty: 880, ex: 600, ey: 840, px: 600, py: 682, label: 'CLOSED-LOOP WORLD STREAM', sublabel: 'Motor u_t bends Σ_ext(t + Δt)', anchor: 'middle' }
      ],
      ribbons: [
        { d: 'M140,126 Q448,68 756,126', text: 'LEMMA 1 · AN EMBEDDED SUBSYSTEM CANNOT SELF-CONTAIN THE UNIVERSE', size: 15.2, weight: 700 },
        { d: 'M158,950 Q448,1015 738,950', text: 'LAWVERE–TARSKI PARITY INVERSION IN ECOLOGICAL WINDOW t(Δt)', size: 12.6 }
      ]
    },

    'mind-plate-08': {
      headerFormula: 'β d_task → 0  ⇒  Z_S(t) → Z_0 ⊂ Z_{3+1} × Z_extra',
      footerAxiom: 'RELAXING THE SOMATIC CLAMP UNLOCKS EXTRA-DIMENSIONAL FIBERS',
      crossHatching: `
        ${subtleGridPlateDisc(448, 550, 320, 325, uid)}
        ${crossHatchedSphereLines(448, 375, 118, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${graduatedDialRing(448, 375, 175, 0, 360, 30, 6, true)}
        ${hyperbolicConicMesh(448, 515, 245, 225, uid)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p08', 258, 725, 0.94, false, [
          'RELAXED APERTURE Z_0',
          'UNCLAMPED ρ_S → OPEN',
          'TRANSCENDING 3+1 SKULL',
          'EXTRA-DIMENSIONAL Z_extra',
          'PRIOR RELAXATION ENTROPY',
          'MINIMAL IPSEITY I_∞',
          'CONTEMPLATIVE STILLNESS'
        ])}
        ${detailedAnatomicalHead(675, 680, 1.25, 'left', uid, 'Z_{3+1} + Z_extra')}
        ${focalFlareNode(448, 375, 5.4, uid, 48)}
      `,
      callouts: [
        { tx: 448, ty: 155, ex: 448, ey: 175, px: 448, py: 205, label: 'UNCLAMPED DIMENSION HORIZON', sublabel: 'Z_extra opens as survival clamping drops', anchor: 'middle' },
        { tx: 675, ty: 855, ex: 675, ey: 825, px: 675, py: 762, label: 'MINIMAL PHENOMENAL BASELINE Z_0', sublabel: 'Witness remains while speech rests', anchor: 'middle' }
      ],
      ribbons: [
        { d: 'M140,116 Q448,60 756,116', text: 'FROM NARROW SURVIVAL GAUGES TO OPEN TRANS-DIMENSIONAL SPACE', size: 15.2, weight: 700 },
        { d: 'M165,1035 Q448,1000 731,1035', text: 'ENTROPIC EXPANSION, LUCID REM, AND CONTEMPLATIVE DECOUPLING', size: 12.4 }
      ]
    },

    'mind-plate-09': {
      headerFormula: 'g_A(Duplicate) = g_A(Original)  ⇒  Φ_IG > 0 (No Zombies)  ·  EI_macro > EI_micro',
      footerAxiom: 'REFUTATION OF ZOMBIES AND GRADED SUBSTRATE CONTINUITY',
      crossHatching: `
        ${subtleGridPlateDisc(448, 560, 315, 325, uid)}
        ${crossHatchedSphereLines(256, 375, 92, uid)}
        ${crossHatchedSphereLines(640, 375, 92, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${graduatedDialRing(448, 375, 225, 0, 360, 30, 6, false)}
        ${riemannianDomeContours(448, 375, 145, 95, uid)}
      `,
      contours: `
        ${engravedPortraitBust(248, 725, 0.84, uid, 'p09L', [
          'COUPLED GEOMETRY g_A',
          'INTRINSIC OCCUPANCY',
          'ATOM TO CORTEX',
          'd ≥ 2 APERTURE'
        ])}
        ${engravedPortraitBust(648, 725, 0.84, uid, 'p09R', [
          'IDENTICAL PULLBACK g_A',
          'ZOMBIE IMPOSSIBLE',
          'HOEL MACRO EMERGENCE',
          'NON-ZERO Φ_IG(A)'
        ])}
        <line x1="348" y1="375" x2="548" y2="375" stroke-width="2.4" />
        ${focalFlareNode(448, 375, 5.0, uid, 40)}
      `,
      callouts: [
        { tx: 448, ty: 205, ex: 448, ey: 228, px: 448, py: 270, label: 'CHENTSOV METRIC EQUIVALENCE', sublabel: 'Identical statistical coupling implies awareness', anchor: 'middle' },
        { tx: 448, ty: 945, ex: 448, ey: 910, px: 448, py: 855, label: 'CAUSAL EMERGENCE (HOEL 2013)', sublabel: 'Macro control beats micro thermal noise', anchor: 'middle' }
      ],
      ribbons: [
        { d: 'M140,126 Q448,70 756,126', text: 'MATTER SHARING IDENTICAL FISHER CURVATURE CANNOT BE DARK INSIDE', size: 14.8, weight: 700 },
        { d: 'M152,1025 Q448,988 744,1025', text: 'TIER 1 ATOMS · TIER 2 ORGANOIDS · TIER 3 CORVIDS/MAMMALS · TIER 4 OPEN I_∞', size: 11.4 }
      ]
    },

    'mind-plate-10': {
      headerFormula: '20 Provenance Pillars  ·  Tegmark Cortical Decoherence Strengthens ρ_S Filter',
      footerAxiom: 'TWENTY LOGICAL, PHILOSOPHICAL, MATHEMATICAL & EMPIRICAL PROVENANCES',
      crossHatching: `
        ${subtleGridPlateDisc(448, 560, 325, 325, uid)}
        ${crossHatchedSphereLines(448, 435, 165, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${graduatedDialRing(448, 435, 224, 0, 360, 18, 6, true)}
        ${armillarySphereRig(448, 435, 165, uid)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p10', 228, 765, 0.84, false, [
          'CHENTSOV & STOCHASTIC PHYSICS',
          'K_{t,s} & CAUSAL EMERGENCE',
          'VEDANTA DRG-DRSYA VIVEKA',
          'KASMIRA PRATYABHIJNA SANKOCA',
          'YOGACARA & PROCESS PREHENSION',
          'TMS-EEG PCI & METAMERS'
        ])}
        ${detailedAnatomicalHead(678, 755, 1.38, 'left', uid, 'DPI OVERFLOW')}
        ${focalFlareNode(448, 435, 5.2, uid, 44)}
      `,
      callouts: [
        { tx: 138, ty: 222, ex: 228, ey: 256, px: 308, py: 295, label: 'TEGMARK NOISE BOUND', sublabel: 'Refutes skull generator, confirms filter', anchor: 'start' },
        { tx: 758, ty: 222, ex: 668, ey: 256, px: 588, py: 295, label: '20-TRADITION CONVERGENCE', sublabel: 'Formal math + phenomenology + lab telemetry', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M140,118 Q448,64 756,118', text: 'CONVERGENT PROOF ACROSS TWENTY FORMAL & EMPIRICAL TRADITIONS', size: 15.0, weight: 700 },
        { d: 'M165,1035 Q448,1000 731,1035', text: 'I(Σ; Z_access) ≤ I(Σ; Z_phenom) ≤ I(Σ; Z_U) EXPLAINS SPERLING OVERFLOW', size: 11.8 }
      ]
    },

    'mind-plate-11': {
      headerFormula: 'FC1–FC4  ·  ΔS_JND ∝ g_{θθ}⁻¹/²  ·  Permutation p > 0.05 ∧ BF_{01} ≥ 10 → REFUTE',
      footerAxiom: 'POPPERIAN FALSIFICATION GATES FC1–FC4 & MAYO SEVERE TESTING',
      crossHatching: `
        ${subtleGridPlateDisc(448, 560, 315, 315, uid)}
        ${crossHatchedSphereLines(448, 385, 118, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${riemannianDomeContours(448, 385, 255, 145, uid)}
        ${graduatedDialRing(448, 385, 198, 0, 360, 30, 6, true)}
      `,
      contours: `
        ${engravedPortraitBust(448, 768, 0.96, uid, 'p11', [
          'FC1: POWER / K_{t,s} BOUND',
          'FC2: PCI DECOUPLING CURVE',
          'FC3: ATOMIC / METAMER SHIFT',
          'FC4: FISHER ds_F vs ds_E'
        ])}
        <path d="M160,340 L330,385 M566,385 L736,340" stroke-width="2.3" />
        ${focalFlareNode(448, 385, 5.0, uid, 44)}
      `,
      callouts: [
        { tx: 120, ty: 248, ex: 185, ey: 292, px: 245, py: 362, label: 'CORROBORATED TRAJECTORY', sublabel: 'r_F > 0.15 · PCI tracks ρ_S', anchor: 'start' },
        { tx: 776, ty: 248, ex: 711, ey: 292, px: 651, py: 362, label: 'SEVERE REFUTATION GATE', sublabel: 'BF_{01} ≥ 10 under noise ceiling', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M140,122 Q448,66 756,122', text: 'PRE-REGISTERED LABORATORY RISK ISOLATING DUHEM–QUINE AUXILIARIES', size: 14.8, weight: 700 },
        { d: 'M158,1035 Q448,998 738,1035', text: 'R_S(D) = ½ log₂(σ² / D) COUPLED TO WEBER–FECHNER GEODESICS', size: 12.2 }
      ]
    },

    'mind-plate-12': {
      headerFormula: 'Theorem 1 (ρ_S)  +  Theorem 2 (g_A > 0)  +  Theorem 3 (I_∞, Z_{3+1+k})  +  FC1–FC4',
      footerAxiom: 'ARCHITECTONIC SYNTHESIS OF THE ETERNAL CONSCIOUS SPACE',
      crossHatching: `
        ${subtleGridPlateDisc(448, 540, 330, 330, uid)}
        ${crossHatchedSphereLines(448, 355, 138, uid)}
      `,
      echoes: `
        ${museumCornerRegistration()}
        ${armillarySphereRig(448, 355, 185, uid)}
        ${hyperbolicConicMesh(448, 795, 255, 155, uid)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p12', 448, 735, 1.02, false, [
          'THEOREM 1: APERTURE ρ_S',
          'THEOREM 2: ATOMIC g_A > 0',
          'THEOREM 3: ETERNAL I_∞',
          'Z_{3+1} × Z_extra REALISM',
          '20 PROVENANCE PILLARS',
          'POPPERIAN GATES FC1–FC4',
          'ETERNAL CONSCIOUS SPACE'
        ])}
        ${focalFlareNode(448, 355, 5.6, uid, 50)}
      `,
      callouts: [
        { tx: 122, ty: 248, ex: 222, ey: 288, px: 285, py: 325, label: 'GLOBAL CONSCIOUS MANIFOLD', sublabel: '(Z_U, g_U, I_∞) across D = 3+1+k', anchor: 'start' },
        { tx: 774, ty: 248, ex: 674, ey: 288, px: 611, py: 325, label: 'UNIVERSAL PULLBACKS', sublabel: 'Atoms -> organisms -> open Z_extra', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M140,118 Q448,58 756,118', text: 'CONSCIOUSNESS AS THE GEOMETRIC LIGHT OF A PARTICIPATORY COSMOS', size: 15.2, weight: 700 },
        { d: 'M145,1035 Q448,996 751,1035', text: 'THM 1–3 · CHENTSOV–AMARI GEOMETRY · EMPIRICAL FALSIFICATION FC1–FC4', size: 12.2 }
      ]
    }
  };

  const spec = specs[id];
  if (!spec) {
    throw new Error(`Missing Paper 17 SVG plate specification for ${id}`);
  }
  return spec;
}

export function buildMindPlateSvg(
  plateId: string,
  plateNumber: string,
  bgHex: string,
  accentHex: string,
  shadeHex = bgHex
): string {
  const spec = buildPlateSpec(plateId);
  return renderPlateSvg(plateId, plateNumber, bgHex, shadeHex, accentHex, spec);
}
