/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Detailed White Ink Portrait & Technical Scientific Illustration Engine for Paper 17
 * ("Consciousness as a Thermodynamic Compression Artifact")
 *
 * Unifies:
 * - Sculptural white ink (#FFFFFF / #FAF8F4) anatomical portraits with hyper-detailed
 *   faces (expressive eyes, iris & specular catchlight, brows, sculpted nasal bridge
 *   & nostril, lips, cheekbone & jawline micro-hatching, folded ear helix/concha,
 *   swirling hair locks, and diagonal collar lapels) packed with curved contour-fitting
 *   white lettering modeled directly on the uploaded visual reference (d62_98a37301.jpg).
 * - Preserved 7 dark monograph grounds (#3D0720, #40353C, #1E1F36, #01010F, #4C1E06,
 *   #1B2118, #212629) fused 1-to-1 with all 30 unique dark muted shades from MIND_34_SHADES.
 * - Papers 15 & 16 precision optical/geodesic geometry: Riemannian domes, hyperbolic
 *   wireframe cones, graduated astronomical dials, focal flare nodes, callout leaders,
 *   and layered ±45° engraving cross-hatching.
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
  /** Detailed cross-hatching fills, burin shadow strokes & engraving shading */
  crossHatching: string;
  /** Primary bold white ink portrait silhouettes, detailed faces, apparatus & manifolds */
  contours: string;
  /** Secondary hairline contour-echoes, Paper 15 meshes & Paper 16 graduated dials */
  echoes: string;
  /** Paper 16 crisp technical callouts with bent leader lines & arrowheads */
  callouts?: TechnicalCallout[];
  /** Curved contour-hugging uppercase scientific inscriptions in crisp white ink */
  ribbons: ContourRibbon[];
  /** Footer theorem/concept banner line */
  footerAxiom: string;
  /** Header micro-formula */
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
 * Generates seamless SVG engraving cross-hatching patterns unique to each plate ID.
 */
function buildCrossHatchPatterns(uid: string, accentHex: string): string {
  return `
    <!-- Fine +45 deg parallel engraving hatch in crisp white ink -->
    <pattern id="${uid}-hatch-fine" width="7.5" height="7.5" patternUnits="userSpaceOnUse">
      <path d="M-2,2 L2,-2 M0,7.5 L7.5,0 M5.5,9.5 L9.5,5.5" stroke="#FFFFFF" stroke-width="0.72" stroke-opacity="0.26" />
    </pattern>

    <!-- Classic ±45 deg diamond cross-hatch -->
    <pattern id="${uid}-hatch-cross" width="8.5" height="8.5" patternUnits="userSpaceOnUse">
      <path d="M-2,2 L2,-2 M0,8.5 L8.5,0 M6.5,10.5 L10.5,6.5" stroke="#FAF8F4" stroke-width="0.76" stroke-opacity="0.29" />
      <path d="M-2,6.5 L2,10.5 M0,0 L8.5,8.5 M6.5,-2 L10.5,2" stroke="#E8EFF8" stroke-width="0.68" stroke-opacity="0.22" />
    </pattern>

    <!-- Dense triple-layer shadow cross-hatch (+45, -45, horizontal burin) -->
    <pattern id="${uid}-hatch-dense" width="6" height="6" patternUnits="userSpaceOnUse">
      <path d="M-2,2 L2,-2 M0,6 L6,0 M4,8 L8,4" stroke="#FFFFFF" stroke-width="0.80" stroke-opacity="0.36" />
      <path d="M-2,4 L2,8 M0,0 L6,6 M4,-2 L8,2" stroke="#FAF8F4" stroke-width="0.72" stroke-opacity="0.30" />
      <line x1="0" y1="3" x2="6" y2="3" stroke="#EFECE4" stroke-width="0.55" stroke-opacity="0.22" />
    </pattern>

    <!-- Horizontal copperplate burin line shading -->
    <pattern id="${uid}-hatch-horiz" width="12" height="4.4" patternUnits="userSpaceOnUse">
      <line x1="0" y1="2.2" x2="12" y2="2.2" stroke="#FAF8F4" stroke-width="0.74" stroke-opacity="0.24" />
    </pattern>

    <!-- Vertical architectural fluting hatch -->
    <pattern id="${uid}-hatch-vert" width="5.2" height="12" patternUnits="userSpaceOnUse">
      <line x1="2.6" y1="0" x2="2.6" y2="12" stroke="#FAF8F4" stroke-width="0.70" stroke-opacity="0.24" />
    </pattern>

    <!-- Accent-tinted cross-hatch linking each plate's muted color to white ink -->
    <pattern id="${uid}-hatch-accent" width="8" height="8" patternUnits="userSpaceOnUse">
      <path d="M-2,2 L2,-2 M0,8 L8,0 M6,10 L10,6" stroke="${accentHex}" stroke-width="1.05" stroke-opacity="0.55" />
      <path d="M-2,6 L2,10 M0,0 L8,8 M6,-2 L10,2" stroke="#FFFFFF" stroke-width="0.58" stroke-opacity="0.22" />
    </pattern>

    <!-- Stipple engraving grain -->
    <pattern id="${uid}-hatch-stipple" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.75" fill="#FFFFFF" fill-opacity="0.32" />
      <circle cx="7" cy="5" r="0.62" fill="#E8E4DA" fill-opacity="0.26" />
      <circle cx="4" cy="8.5" r="0.70" fill="#FFFFFF" fill-opacity="0.24" />
    </pattern>`;
}

/**
 * Generates procedural diagonal/cross-hatch lines inside an axis-aligned rectangle.
 */
function hatchBoxLines(
  x: number,
  y: number,
  w: number,
  h: number,
  step = 9,
  cross = true,
  opacity = 0.28
): string {
  const paths: string[] = [];
  for (let d = -h; d <= w + h; d += step) {
    const pts: Array<[number, number]> = [];
    if (d >= 0 && d <= w) pts.push([x + d, y]);
    if (d + h >= 0 && d + h <= w) pts.push([x + d + h, y + h]);
    if (-d > 0 && -d < h) pts.push([x, y - d]);
    if (w - d > 0 && w - d < h) pts.push([x + w, y + w - d]);
    if (pts.length >= 2) {
      paths.push(`M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)} L${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)}`);
    }
  }
  if (cross) {
    for (let d = 0; d <= w + h; d += step) {
      const pts: Array<[number, number]> = [];
      if (d >= 0 && d <= w) pts.push([x + d, y]);
      if (d - h >= 0 && d - h <= w) pts.push([x + d - h, y + h]);
      if (d > 0 && d < h) pts.push([x, y + d]);
      if (d - w > 0 && d - w < h) pts.push([x + w, y + d - w]);
      if (pts.length >= 2) {
        paths.push(`M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)} L${pts[1][0].toFixed(1)},${pts[1][1].toFixed(1)}`);
      }
    }
  }
  return `<path d="${paths.join(' ')}" stroke="#FFFFFF" stroke-width="0.72" stroke-opacity="${opacity}" />`;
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
  minorStep = 6
): string {
  const ticks: string[] = [];
  for (let deg = startDeg; deg <= endDeg; deg += minorStep) {
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % majorStep === 0;
    const len = isMajor ? 13 : 6.5;
    const x1 = cx + Math.cos(rad) * r;
    const y1 = cy + Math.sin(rad) * r;
    const x2 = cx + Math.cos(rad) * (r + len);
    const y2 = cy + Math.sin(rad) * (r + len);
    ticks.push(
      `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="${isMajor ? '1.35' : '0.8'}" stroke-opacity="${isMajor ? '0.68' : '0.38'}" />`
    );
  }
  const ring =
    endDeg - startDeg >= 360
      ? `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="1.1" stroke-opacity="0.48" />`
      : '';
  return `<g stroke="#FFFFFF">${ring}${ticks.join('')}</g>`;
}

/**
 * Paper 16 luminous focal intersection flare (radial halo + optical crosshair ray).
 */
function focalFlareNode(cx: number, cy: number, r: number, uid: string, rayHalfW = 46): string {
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${(r * 3.8).toFixed(1)}" fill="url(#${uid}-flare)" stroke="none" />
    <line x1="${cx - rayHalfW}" y1="${cy}" x2="${cx + rayHalfW}" y2="${cy}" stroke="#FFFFFF" stroke-width="1.4" stroke-opacity="0.90" />
    <line x1="${cx}" y1="${cy - rayHalfW * 0.45}" x2="${cx}" y2="${cy + rayHalfW * 0.45}" stroke="#FFFFFF" stroke-width="1.0" stroke-opacity="0.68" />
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="none" />
  </g>`;
}

/**
 * Paper 16 3D curved Riemannian manifold dome with stacked contour rings,
 * orthogonal geodesic arcs, under-arch cross-hatching & vertex flares.
 */
function riemannianDomeContours(cx: number, cy: number, rx: number, ry: number, uid: string): string {
  const bands = [0.22, 0.40, 0.58, 0.76, 0.92]
    .map((f, i) => {
      const brx = (rx * f).toFixed(1);
      const bry = (ry * f * 0.46).toFixed(1);
      const bcy = (cy - ry * (1 - f) * 0.42).toFixed(1);
      return `<ellipse cx="${cx}" cy="${bcy}" rx="${brx}" ry="${bry}" stroke-width="${(1.45 - i * 0.12).toFixed(2)}" stroke-opacity="${(0.84 - i * 0.08).toFixed(2)}" />`;
    })
    .join('');

  const domeOutline = `M${cx - rx},${cy + ry * 0.32} Q${cx},${cy - ry * 1.12} ${cx + rx},${cy + ry * 0.32} Q${cx},${cy + ry * 0.84} ${cx - rx},${cy + ry * 0.32} Z`;
  const leftShadow = `M${cx - rx},${cy + ry * 0.32} Q${cx - rx * 0.25},${cy - ry * 0.72} ${cx},${cy - ry * 0.40} L${cx},${cy + ry * 0.58} Q${cx - rx * 0.55},${cy + ry * 0.56} ${cx - rx},${cy + ry * 0.32} Z`;

  return `<g>
    <path d="${domeOutline}" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.58" />
    <path d="${leftShadow}" fill="url(#${uid}-hatch-dense)" stroke="none" opacity="0.62" />
    <path d="${domeOutline}" stroke="#FFFFFF" stroke-width="2.4" fill="none" />
    <g fill="none" stroke="#FAF8F4">${bands}</g>
    <path d="M${cx - rx * 0.65},${cy + ry * 0.48} Q${cx - rx * 0.08},${cy - ry * 0.58} ${cx + rx * 0.52},${cy - ry * 0.14}" stroke="#FFFFFF" stroke-width="2.0" fill="none" />
    <path d="M${cx - rx * 0.48},${cy - ry * 0.16} Q${cx + rx * 0.12},${cy - ry * 0.56} ${cx + rx * 0.68},${cy + ry * 0.45}" stroke="#FFFFFF" stroke-width="2.0" fill="none" />
    ${focalFlareNode(cx, cy - ry * 0.28, 4.5, uid, 36)}
    ${focalFlareNode(cx + rx * 0.42, cy - ry * 0.12, 3.6, uid, 24)}
  </g>`;
}

/**
 * Paper 15 dense hyperbolic hourglass / dual-cone wireframe mesh.
 */
function hyperbolicConicMesh(cx: number, cy: number, rx: number, halfH: number, uid: string): string {
  const rings: string[] = [];
  const steps = [-1.0, -0.78, -0.56, -0.34, -0.16, 0.16, 0.34, 0.56, 0.78, 1.0];
  for (const t of steps) {
    const absT = Math.abs(t);
    const rr = Math.max(14, rx * (0.14 + 0.86 * absT));
    const yy = cy + t * halfH;
    const ryRing = Math.max(5, rr * 0.24);
    rings.push(
      `<ellipse cx="${cx}" cy="${yy.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${ryRing.toFixed(1)}" stroke-width="${absT > 0.9 ? '2.1' : '0.95'}" stroke-opacity="${(0.42 + absT * 0.44).toFixed(2)}" />`
    );
  }
  const rays: string[] = [];
  for (let i = -5; i <= 5; i++) {
    const f = i / 5;
    const xOuter = cx + f * rx;
    const xNeck = cx + f * rx * 0.14;
    rays.push(
      `<path d="M${xOuter.toFixed(1)},${(cy - halfH).toFixed(1)} Q${xNeck.toFixed(1)},${cy} ${xOuter.toFixed(1)},${(cy + halfH).toFixed(1)}" stroke-width="${Math.abs(i) === 5 ? '2.2' : '0.88'}" stroke-opacity="${Math.abs(i) === 5 ? '0.92' : '0.46'}" />`
    );
  }
  const shadedRightHalf = `<polygon points="${cx},${cy - halfH} ${cx + rx},${cy - halfH} ${cx + rx * 0.14},${cy} ${cx + rx},${cy + halfH} ${cx},${cy + halfH}" fill="url(#${uid}-hatch-cross)" stroke="none" opacity="0.65" />`;
  return `<g>
    ${shadedRightHalf}
    <g fill="none" stroke="#FFFFFF">${rays.join('')}${rings.join('')}</g>
    ${focalFlareNode(cx, cy, 4.8, uid, 44)}
  </g>`;
}

/**
 * Generates curved spherical cross-hatching meridian & latitude lines for globes, mirrors, and orbs.
 */
function crossHatchedSphereLines(cx: number, cy: number, r: number, uid: string): string {
  const merids = [0.22, 0.45, 0.68, 0.88]
    .map((f) => `<ellipse cx="${cx}" cy="${cy}" rx="${(r * f).toFixed(1)}" ry="${r}" stroke-width="0.85" stroke-opacity="0.38" />`)
    .join('');
  const lats = [-0.66, -0.44, -0.22, 0, 0.22, 0.44, 0.66]
    .map((f) => {
      const y = cy + r * f;
      const halfW = Math.sqrt(Math.max(0, r * r * (1 - f * f)));
      return `<path d="M${(cx - halfW).toFixed(1)},${y.toFixed(1)} Q${cx},${(y + r * 0.14).toFixed(1)} ${(cx + halfW).toFixed(1)},${y.toFixed(1)}" stroke-width="0.82" stroke-opacity="0.36" />`;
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
  const ax1 = c.px - ux * 8 - uy * 3.8;
  const ay1 = c.py - uy * 8 + ux * 3.8;
  const ax2 = c.px - ux * 8 + uy * 3.8;
  const ay2 = c.py - uy * 8 - ux * 3.8;

  const leaderPath = `M${c.tx},${c.ty + 3} L${c.ex},${c.ey} L${c.px},${c.py}`;
  const arrowPoly = `${c.px},${c.py} ${ax1.toFixed(1)},${ay1.toFixed(1)} ${ax2.toFixed(1)},${ay2.toFixed(1)}`;
  const sub = c.sublabel
    ? `<text x="${c.tx}" y="${c.ty + 14}" text-anchor="${anchor}" fill="none" stroke="${bgHex}" stroke-width="4" stroke-linejoin="round" font-family="monospace" font-size="${(size - 1.4).toFixed(1)}" letter-spacing="0.4">${escXml(c.sublabel)}</text>
       <text x="${c.tx}" y="${c.ty + 14}" text-anchor="${anchor}" fill="#EEF4FC" fill-opacity="0.90" font-family="monospace" font-size="${(size - 1.4).toFixed(1)}" letter-spacing="0.4">${escXml(c.sublabel)}</text>`
    : '';

  return `<g>
    <path d="${leaderPath}" fill="none" stroke="#FFFFFF" stroke-width="1.25" stroke-opacity="0.88" />
    <polygon points="${arrowPoly}" fill="#FFFFFF" fill-opacity="0.94" />
    <text x="${c.tx}" y="${c.ty}" text-anchor="${anchor}" fill="none" stroke="${bgHex}" stroke-width="4.5" stroke-linejoin="round" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${size}" font-weight="700" letter-spacing="0.9">${escXml(c.label)}</text>
    <text x="${c.tx}" y="${c.ty}" text-anchor="${anchor}" fill="#FFFFFF" fill-opacity="0.97" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${size}" font-weight="700" letter-spacing="0.9">${escXml(c.label)}</text>
    ${sub}
  </g>`;
}

/**
 * Corner and perimeter architectural etching hatching + ground-plane perspective lines.
 */
function frameAndAtmosphereHatching(uid: string): string {
  return `
    <polygon points="40,94 205,94 40,250" fill="url(#${uid}-hatch-cross)" opacity="0.48" />
    <polygon points="856,94 691,94 856,250" fill="url(#${uid}-hatch-cross)" opacity="0.48" />
    <polygon points="40,1096 220,1096 40,945" fill="url(#${uid}-hatch-dense)" opacity="0.54" />
    <polygon points="856,1096 676,1096 856,945" fill="url(#${uid}-hatch-dense)" opacity="0.54" />
    <rect x="44" y="1028" width="808" height="72" fill="url(#${uid}-hatch-horiz)" opacity="0.50" />
    <rect x="44" y="96" width="808" height="40" fill="url(#${uid}-hatch-horiz)" opacity="0.32" />
  `;
}

// ---------------------------------------------------------------------------
// d62_98a37301.jpg Style Hyper-Detailed Anatomical Portraits & Faces
// ---------------------------------------------------------------------------

/**
 * Generates dense, directional short white ink anatomical micro-hatching ticks
 * (brow hairs, cheek hollow shading, mustache/lip cleft, jawline contour, chin shadow,
 * sternocleidomastoid neck shading) inspired directly by d62_98a37301.jpg.
 */
function generateFacialMicroHatching(): string {
  const strokes: string[] = [];
  // Upper brow hair hatching ticks (near eye & far eye)
  for (let x = 22; x <= 74; x += 4.2) {
    const y = -58 + Math.pow((x - 46) / 28, 2) * 5;
    strokes.push(`M${x.toFixed(1)},${(y + 2).toFixed(1)} L${(x + 3.5).toFixed(1)},${(y - 5.5).toFixed(1)}`);
  }
  for (let x = 92; x <= 116; x += 4.0) {
    const y = -57 + Math.pow((x - 103) / 16, 2) * 4;
    strokes.push(`M${x.toFixed(1)},${(y + 2).toFixed(1)} L${(x + 2.5).toFixed(1)},${(y - 5.0).toFixed(1)}`);
  }
  // Under-eye crow's-feet & orbital shadow contour ticks
  for (let i = 0; i < 11; i++) {
    const x = 18 + i * 5.4;
    const y = -18 + Math.sin(i * 0.45) * 4;
    strokes.push(`M${x.toFixed(1)},${y.toFixed(1)} L${(x - 3.5).toFixed(1)},${(y + 7.5).toFixed(1)}`);
  }
  // Nasal bridge & alar wing contour strokes
  for (let y = -42; y <= 24; y += 5.2) {
    const nx = 82 + (y + 42) * 0.42;
    strokes.push(`M${(nx - 7).toFixed(1)},${y.toFixed(1)} L${(nx - 2).toFixed(1)},${(y + 3.2).toFixed(1)}`);
  }
  // Cheekbone & malar shading stipple-ticks
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 11; col++) {
      const cx = -8 + col * 6.5 + row * 2.5;
      const cy = 6 + row * 9.5 + col * 1.4;
      strokes.push(`M${cx.toFixed(1)},${cy.toFixed(1)} L${(cx + 3.8).toFixed(1)},${(cy + 4.8).toFixed(1)}`);
    }
  }
  // Sub-nasal philtrum & upper-lip fine vertical shading ticks (d62 signature texture)
  for (let x = 66; x <= 110; x += 3.1) {
    const yTop = 58 + (x - 86) * 0.14;
    strokes.push(`M${x.toFixed(1)},${yTop.toFixed(1)} L${(x - 1.2).toFixed(1)},${(yTop + 8.5).toFixed(1)}`);
  }
  // Chin & mandibular beard/contour cross-ticks curving along jaw
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const jx = -46 + t * 144;
    const jy = 148 + Math.sin(t * Math.PI) * 26 - t * 6;
    strokes.push(`M${jx.toFixed(1)},${(jy - 8).toFixed(1)} L${(jx - 3.5).toFixed(1)},${(jy + 3.2).toFixed(1)}`);
    strokes.push(`M${(jx + 1.5).toFixed(1)},${(jy - 14).toFixed(1)} L${(jx - 1.5).toFixed(1)},${(jy - 6.5).toFixed(1)}`);
  }
  // Lower chin dimple & under-jaw neck hatch ribs
  for (let i = 0; i < 14; i++) {
    const nx = -68 + i * 7.8;
    const ny = 158 + i * 2.8;
    strokes.push(`M${nx.toFixed(1)},${ny.toFixed(1)} L${(nx + 6.5).toFixed(1)},${(ny + 24).toFixed(1)}`);
  }
  return `<path d="${strokes.join(' ')}" stroke="#FFFFFF" stroke-width="0.92" stroke-opacity="0.72" fill="none" />`;
}

/**
 * Generates curved hair-curl chambers & face-plane contours filled with crisp white ink
 * `<textPath>` inscriptions in the exact visual rhythm of d62_98a37301.jpg.
 */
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

  // Default 14 paper-grounded phrases if a plate supplies fewer
  const p = (idx: number, fallback: string) => phrases[idx] ?? fallback;

  // Contour ribbon geometry inside local [-200..200] portrait coordinate frame
  // Note: when flipX is true, mirror path x coordinates manually so text reads left-to-right!
  const localRibbons: Array<{
    pts: Array<[number, number]>;
    cmd: 'C' | 'Q' | 'L';
    text: string;
    size: number;
    weight?: number;
  }> = [
    // 1. Crown curling lock (top crest)
    { pts: [[-110, -148], [-35, -198], [58, -192], [116, -138]], cmd: 'C', text: p(0, 'THERMODYNAMIC COMPRESSION'), size: 13.5, weight: 700 },
    // 2. Upper temporal wave lock
    { pts: [[-136, -104], [-62, -162], [38, -166], [108, -108]], cmd: 'C', text: p(1, 'BOUNDED SUBSYSTEM M_S ⊂ S'), size: 12.2, weight: 700 },
    // 3. Forehead superior arc
    { pts: [[-98, -76], [-24, -124], [62, -122], [118, -78]], cmd: 'C', text: p(2, 'NON-INJECTIVE Φ: Σ → Z'), size: 11.4, weight: 700 },
    // 4. Lower forehead / brow ridge band
    { pts: [[-66, -78], [18, -96], [96, -74]], cmd: 'Q', text: p(3, 'FINITE MEMORY C < LOG₂|Σ|'), size: 10.2, weight: 600 },
    // 5. Occipital whorl sweeping back-to-cheek
    { pts: [[-144, -44], [-118, -94], [-68, -68], [-58, -12]], cmd: 'C', text: p(4, 'REAL-TIME LATENCY Δt'), size: 11.0, weight: 700 },
    // 6. Posterior hair lock downward cascade
    { pts: [[-138, 12], [-108, -28], [-78, 8], [-92, 68]], cmd: 'C', text: p(5, 'LANDAUER ERASURE ΔQ'), size: 10.6, weight: 600 },
    // 7. Cheekbone sweeping diagonal ridge
    { pts: [[-16, 12], [28, -4], [74, 4]], cmd: 'Q', text: p(6, 'FISHER METRIC g_{ij}'), size: 10.4, weight: 700 },
    // 8. Mid-cheek diagonal band toward jaw
    { pts: [[-24, 42], [24, 24], [76, 36]], cmd: 'Q', text: p(7, 'QUOTIENT MANIFOLD Z_S'), size: 10.6, weight: 700 },
    // 9. Lower cheek & zygomatic hollow
    { pts: [[-26, 74], [24, 56], [76, 68]], cmd: 'Q', text: p(8, 'DEPTH d ≥ 2 RECURSION'), size: 10.2, weight: 600 },
    // 10. Jawline curved arch
    { pts: [[-36, 118], [26, 142], [86, 116]], cmd: 'Q', text: p(9, 'ENDOGENOUS INTERIORITY'), size: 10.8, weight: 700 },
    // 11. Ear helix / concha loop text
    { pts: [[-56, 48], [-76, 20], [-52, -14], [-28, 12]], cmd: 'C', text: p(10, 'g_S = ι* g_U'), size: 9.2, weight: 700 },
    // 12. Upper diagonal neck & collar band (signature d62 sweeping diagonal collar script)
    { pts: [[-82, 224], [-14, 178], [58, 134]], cmd: 'Q', text: p(11, 'ANTI-DUALIST LOCUS'), size: 12.8, weight: 700 },
    // 13. Broad lapel bold diagonal ribbon (dominant d62 lapel typography)
    { pts: [[-64, 266], [8, 212], [82, 162]], cmd: 'Q', text: p(12, 'COMPRESS TO SURVIVE'), size: 14.5, weight: 700 },
    // 14. Outer shoulder sweep inscription
    { pts: [[-158, 256], [-92, 206], [-34, 174]], cmd: 'Q', text: p(13, 'H(Σ | Z) ≫ 0'), size: 11.5, weight: 600 }
  ];

  // Build mirrored or direct SVG paths in world space? No—we keep crisp non-backwards text
  // by transforming local coordinates directly to world coordinates (cx + mx*s, cy + py*s)
  // and ordering endpoints left-to-right!
  const defs: string[] = [];
  const texts: string[] = [];

  localRibbons.forEach((rb, idx) => {
    const worldPts = rb.pts.map(([lx, ly]): [number, number] => [
      cx + (flipX ? -lx : lx) * s,
      cy + ly * s
    ]);
    // Ensure left-to-right direction along x so text never renders upside-down/mirrored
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
    const scaledSize = Math.max(7.2, rb.size * s);
    defs.push(`<path id="${pid}" d="${dStr}" fill="none" />`);
    texts.push(
      `<text fill="#FFFFFF" fill-opacity="0.95" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${scaledSize.toFixed(1)}" font-weight="${rb.weight ?? 700}" letter-spacing="0.65"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${escXml(rb.text)}</textPath></text>`
    );
  });

  // Also add fine white hair curl separators matching d62_98a37301.jpg
  return `<g>
    <defs>${defs.join('')}</defs>
    <g transform="${tr}" fill="none" stroke="#FFFFFF" stroke-linecap="round">
      <!-- Outer expressive hair locks & portrait contour -->
      <path d="M-24,-186 C-42,-204 -78,-202 -96,-178 C-122,-182 -148,-154 -144,-122 C-166,-98 -164,-54 -144,-32 C-164,-6 -152,36 -130,52 C-142,84 -120,122 -94,142 L-96,222 L-198,288 M-24,-186 C14,-214 78,-204 106,-162 C134,-154 146,-116 128,-88" stroke-width="3.2" />
      <!-- Anterior three-quarter detailed facial silhouette (brow -> eye notch -> nose bridge -> nasal tip -> philtrum -> upper lip -> lower lip -> chin -> jawline -> neck) -->
      <path d="M128,-88 C132,-68 124,-54 114,-44 C126,-26 142,10 144,24 C146,36 132,44 118,46 C114,56 122,62 124,68 C126,74 116,78 112,80 C118,88 116,96 106,102 C110,118 102,138 82,148 C56,162 24,162 -4,146" stroke-width="3.1" />
      <!-- Sculptural neck, Adam's apple & collar lapel contours -->
      <path d="M84,144 L56,192 L12,248 L-108,298 M-36,158 L-84,218 L-172,272 M12,248 L104,292 M-94,218 L-34,270 L46,210" stroke-width="2.7" />
      <!-- Detailed Forehead Brow Ridge & Both Detailed Eyes (near full eye + three-quarter far eye) -->
      <path d="M20,-52 Q48,-64 76,-48 M90,-52 Q104,-58 116,-48" stroke-width="2.6" />
      <!-- Near Eye: upper lash crease, almond fissure, crisp circular iris, pupil & specular catchlight -->
      <path d="M24,-34 Q50,-46 74,-34 Q50,-22 24,-34 Z" stroke-width="2.1" fill="#050814" fill-opacity="0.7" />
      <path d="M21,-38 Q48,-52 76,-36" stroke-width="1.35" opacity="0.88" />
      <path d="M28,-25 Q50,-16 70,-26" stroke-width="1.2" opacity="0.76" />
      <circle cx="51" cy="-34" r="8.2" stroke="#FFFFFF" stroke-width="1.8" fill="none" />
      <circle cx="51" cy="-34" r="3.8" fill="#FFFFFF" fill-opacity="0.28" stroke="none" />
      <circle cx="54.2" cy="-36.5" r="2.1" fill="#FFFFFF" stroke="none" />
      <!-- Far Three-Quarter Eye -->
      <path d="M92,-35 Q104,-43 115,-34 Q104,-25 92,-35 Z" stroke-width="1.9" fill="#050814" fill-opacity="0.7" />
      <circle cx="105" cy="-34.5" r="5.6" stroke="#FFFFFF" stroke-width="1.5" fill="none" />
      <circle cx="107" cy="-36.2" r="1.6" fill="#FFFFFF" stroke="none" />
      <!-- Detailed Nasal Ridge, Alar Wing & Nostril -->
      <path d="M84,-44 C88,-16 106,12 118,28 C126,38 118,46 104,44 C94,42 90,34 94,26" stroke-width="2.0" />
      <path d="M104,35 Q114,32 120,38" stroke-width="2.4" />
      <!-- Detailed Cupid's Bow Upper Lip, Parting Cleft & Lower Lip -->
      <path d="M74,72 Q96,65 112,68 Q118,70 122,72" stroke-width="2.1" />
      <path d="M72,74 Q96,77 118,74" stroke-width="2.4" />
      <path d="M78,86 Q98,94 112,84" stroke-width="1.8" />
      <!-- Detailed Anatomical Ear (Helix, Antihelix, Tragus, Concha) -->
      <path d="M-38,-22 C-66,-32 -82,12 -64,44 C-50,64 -26,56 -28,28" stroke-width="2.5" />
      <path d="M-44,-10 C-58,-12 -62,22 -48,34 C-38,42 -32,30 -36,16" stroke-width="1.45" opacity="0.82" />
      <path d="M-34,12 C-42,10 -44,24 -36,26" stroke-width="1.35" opacity="0.78" />
      <!-- Flowing Hair Wave Separator Ribbons -->
      <path d="M-112,-142 C-44,-186 42,-182 102,-130 M-132,-102 C-68,-148 24,-148 92,-104 M-138,-56 C-110,-94 -64,-78 -56,-26 M-134,4 C-102,-24 -76,4 -88,64" stroke-width="1.5" opacity="0.82" />
      <!-- Cheekbone, Jaw & Collar Micro-Hatching -->
      ${generateFacialMicroHatching()}
    </g>
    ${texts.join('\n    ')}
  </g>`;
}

/**
 * Replaces the old blank-oval standing figure with an anatomically detailed standing figure
 * featuring a hyper-detailed frontal/three-quarter face (detailed brows, eyes with iris &
 * catchlight, sculpted nose ridge & nostril, lips, ears, jawline micro-hatching, swirling
 * hair curls with curved white lettering) AND chest/torso contour inscriptions.
 */
function detailedStandingFigure(
  cx: number,
  cy: number,
  s: number,
  uid: string,
  prefix = 'fig',
  phrases: string[] = ['LOCALIZED LOCUS Z_S', 'DEPTH d ≥ 2', 'Φ: Σ → Z']
): string {
  const tr = `translate(${cx}, ${cy}) scale(${s})`;
  const p = (i: number, fb: string) => phrases[i] ?? fb;

  const ribbonSpecs: Array<{ dLocal: [number, number][]; text: string; size: number }> = [
    { dLocal: [[-48, -252], [0, -282], [48, -252]], text: p(0, 'SELF-MODEL Z_S'), size: 10.5 },
    { dLocal: [[-74, -108], [0, -84], [74, -108]], text: p(1, 'DEPTH d ≥ 2'), size: 10.8 },
    { dLocal: [[-66, -54], [0, -32], [66, -54]], text: p(2, 'Φ: Σ → Z'), size: 10.5 },
    { dLocal: [[-56, 2], [0, 22], [56, 2]], text: p(3, 'g_S = ι* g_U'), size: 10.2 }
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

  // Micro facial ticks in local head space around cy = -215
  const faceTicks: string[] = [];
  for (let x = -28; x <= 28; x += 4.5) {
    faceTicks.push(`M${x},-176 L${(x * 0.92).toFixed(1)},-169`);
  }
  for (let x = -22; x <= 22; x += 4.5) {
    faceTicks.push(`M${x},-194 L${(x * 0.94).toFixed(1)},-188`);
  }

  return `<g>
    <defs>${defs.join('')}</defs>
    <g transform="${tr}">
      <!-- Body & Head cross-hatched under-layers -->
      <ellipse cx="0" cy="-218" rx="46" ry="56" fill="url(#${uid}-hatch-fine)" stroke="none" />
      <path d="M-16,-164 L-24,-144 C-66,-136 -96,-114 -108,-74 L-128,48 L-100,54 L-78,-56 L-68,60 L-84,242 L-46,242 L-12,88 L12,88 L46,242 L84,242 L68,60 L78,-56 L100,54 L128,48 L108,-74 C96,-114 66,-136 24,-144 L16,-164 Z" fill="url(#${uid}-hatch-fine)" stroke="none" />
      <path d="M-16,-164 L-24,-144 C-66,-136 -96,-114 -108,-74 L-128,48 L-100,54 L-78,-56 L-68,60 L-84,242 L-46,242 L-12,88 L-2,88 L-2,-164 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />

      <!-- Swirling Cranial Hair Locks Framing Detailed Face -->
      <path d="M-46,-222 C-54,-256 -32,-282 0,-282 C32,-282 54,-256 46,-222 C44,-242 26,-254 0,-252 C-26,-254 -44,-242 -46,-222 Z" stroke="#FFFFFF" stroke-width="2.4" fill="url(#${uid}-hatch-dense)" />
      <path d="M-36,-256 Q0,-278 36,-256 M-42,-242 Q0,-264 42,-242" stroke="#FFFFFF" stroke-width="1.35" opacity="0.84" fill="none" />

      <!-- Detailed Frontal / Slightly Turned Anatomical Face -->
      <ellipse cx="0" cy="-214" rx="44" ry="54" stroke="#FFFFFF" stroke-width="3.0" fill="none" />
      <!-- Left & Right Ears -->
      <path d="M-44,-222 C-54,-222 -55,-200 -44,-196 M44,-222 C54,-222 55,-200 44,-196" stroke="#FFFFFF" stroke-width="2.0" fill="none" />
      <!-- Sculpted Eyebrows -->
      <path d="M-32,-232 Q-18,-240 -6,-230 M6,-230 Q18,-240 32,-232" stroke="#FFFFFF" stroke-width="2.3" fill="none" />
      <!-- Detailed Left & Right Eyes (Lids, Iris, Pupil, Catchlight) -->
      <path d="M-30,-220 Q-18,-228 -7,-220 Q-18,-212 -30,-220 Z" stroke="#FFFFFF" stroke-width="1.7" fill="#050814" fill-opacity="0.7" />
      <circle cx="-18" cy="-220" r="4.6" stroke="#FFFFFF" stroke-width="1.4" fill="none" />
      <circle cx="-16.8" cy="-221.2" r="1.5" fill="#FFFFFF" stroke="none" />
      <path d="M7,-220 Q18,-228 30,-220 Q18,-212 7,-220 Z" stroke="#FFFFFF" stroke-width="1.7" fill="#050814" fill-opacity="0.7" />
      <circle cx="18" cy="-220" r="4.6" stroke="#FFFFFF" stroke-width="1.4" fill="none" />
      <circle cx="19.2" cy="-221.2" r="1.5" fill="#FFFFFF" stroke="none" />
      <!-- Sculpted Nose Bridge, Tip & Nostrils -->
      <path d="M0,-226 L-2,-200 C-7,-196 -6,-192 0,-192 C6,-192 7,-196 2,-200" stroke="#FFFFFF" stroke-width="1.9" fill="none" />
      <!-- Detailed Lips & Jawline Micro-Hatching -->
      <path d="M-13,-180 Q0,-184 13,-180 M-11,-179 Q0,-174 11,-179" stroke="#FFFFFF" stroke-width="1.8" fill="none" />
      <path d="${faceTicks.join(' ')}" stroke="#FFFFFF" stroke-width="0.9" stroke-opacity="0.72" fill="none" />

      <!-- Anatomical Ribcage, Clavicle & Limb Contour Strokes -->
      <path d="M-56,-96 Q0,-74 56,-96 M-54,-76 Q0,-54 54,-76 M-50,-56 Q0,-34 50,-56 M-46,-36 Q0,-14 46,-36 M-42,-16 Q0,6 42,-16 M-40,4 Q0,24 40,4 M-38,24 Q0,44 38,24" stroke="#FFFFFF" stroke-width="1.05" opacity="0.62" fill="none" />
      <path d="M-64,95 L-38,112 M-68,125 L-40,142 M-72,155 L-42,172 M-76,185 L-44,202 M38,112 L64,95 M40,142 L68,125 M42,172 L72,155 M44,202 L76,185" stroke="#FFFFFF" stroke-width="0.95" opacity="0.56" fill="none" />
      <path d="M-16,-164 L-24,-144 C-66,-136 -96,-114 -108,-74 L-128,48 L-100,54 L-78,-56 L-68,60 L-84,242 L-46,242 L-12,88 L12,88 L46,242 L84,242 L68,60 L78,-56 L100,54 L128,48 L108,-74 C96,-114 66,-136 24,-144 L16,-164" stroke="#FFFFFF" stroke-width="3.0" fill="none" />
    </g>
    ${texts.join('\n    ')}
  </g>`;
}

/**
 * Detailed Anatomical Head (for kneeling, seated, curling, or meditating figures
 * that previously rendered blank ellipses in Plates 8, 11, 16, 17, 20, 21, 24, 25, 26, 27).
 */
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
  const arcD = `M${(cx - 42 * s).toFixed(1)},${(cy - 26 * s).toFixed(1)} Q${cx.toFixed(1)},${(cy - 70 * s).toFixed(1)} ${(cx + 42 * s).toFixed(1)},${(cy - 26 * s).toFixed(1)}`;

  if (facing === 'front') {
    return `<g>
      <defs><path id="${pid}" d="${arcD}" fill="none" /></defs>
      <g transform="translate(${cx}, ${cy}) scale(${s})">
        <ellipse cx="0" cy="0" rx="46" ry="55" fill="url(#${uid}-hatch-fine)" stroke="#FFFFFF" stroke-width="2.9" />
        <path d="M-45,-12 C-52,-46 -26,-62 0,-62 C26,-62 52,-46 45,-12 C38,-36 20,-42 0,-42 C-20,-42 -38,-36 -45,-12 Z" fill="url(#${uid}-hatch-dense)" stroke="#FFFFFF" stroke-width="2.1" />
        <path d="M-30,-18 Q-17,-25 -6,-17 M6,-17 Q17,-25 30,-18" stroke="#FFFFFF" stroke-width="2.2" fill="none" />
        <path d="M-28,-7 Q-17,-14 -7,-7 Q-17,0 -28,-7 Z M7,-7 Q17,-14 28,-7 Q17,0 7,-7 Z" stroke="#FFFFFF" stroke-width="1.6" fill="#050814" fill-opacity="0.7" />
        <circle cx="-17" cy="-7" r="4.2" stroke="#FFFFFF" stroke-width="1.3" fill="none" />
        <circle cx="-15.8" cy="-8.2" r="1.4" fill="#FFFFFF" stroke="none" />
        <circle cx="17" cy="-7" r="4.2" stroke="#FFFFFF" stroke-width="1.3" fill="none" />
        <circle cx="18.2" cy="-8.2" r="1.4" fill="#FFFFFF" stroke="none" />
        <path d="M0,-12 L-2,12 C-6,16 -5,20 0,20 C5,20 6,16 2,12" stroke="#FFFFFF" stroke-width="1.8" fill="none" />
        <path d="M-12,30 Q0,27 12,30 M-10,31 Q0,36 10,31" stroke="#FFFFFF" stroke-width="1.8" fill="none" />
        <path d="M-24,38 L-20,46 M-12,41 L-10,49 M0,42 L0,50 M12,41 L10,49 M24,38 L20,46" stroke="#FFFFFF" stroke-width="0.95" opacity="0.72" />
      </g>
      <text fill="#FFFFFF" fill-opacity="0.95" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${Math.max(7.2, 10 * s).toFixed(1)}" font-weight="700" letter-spacing="0.6"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${escXml(headText)}</textPath></text>
    </g>`;
  }

  return `<g>
    <defs><path id="${pid}" d="${arcD}" fill="none" /></defs>
    <g transform="translate(${cx}, ${cy}) scale(${dir * s}, ${s})">
      <path d="M-8,-54 C22,-58 46,-40 48,-14 C50,-4 46,4 54,14 C56,19 50,24 44,24 C46,32 42,36 38,38 C42,46 34,55 18,55 L-14,55 C-38,48 -52,22 -52,-8 C-52,-38 -32,-52 -8,-54 Z" fill="url(#${uid}-hatch-fine)" stroke="#FFFFFF" stroke-width="2.9" />
      <path d="M-8,-54 C-32,-52 -52,-38 -52,-8 C-52,18 -40,40 -22,50 C-26,34 -22,4 -10,-16 C4,-34 18,-44 -8,-54 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
      <path d="M-40,-24 Q-12,-44 22,-34 M-44,-8 Q-16,-24 14,-20 M-42,8 Q-18,0 -6,28" stroke="#FFFFFF" stroke-width="1.3" opacity="0.78" fill="none" />
      <path d="M18,-18 Q30,-23 42,-16" stroke="#FFFFFF" stroke-width="2.1" fill="none" />
      <path d="M18,-10 Q30,-16 40,-9 Q30,-2 18,-10 Z" stroke="#FFFFFF" stroke-width="1.6" fill="#050814" fill-opacity="0.7" />
      <circle cx="30" cy="-9" r="4.0" stroke="#FFFFFF" stroke-width="1.3" fill="none" />
      <circle cx="31.3" cy="-10.2" r="1.4" fill="#FFFFFF" stroke="none" />
      <path d="M40,12 Q45,10 49,15" stroke="#FFFFFF" stroke-width="1.7" fill="none" />
      <path d="M24,30 Q34,27 42,29 M25,31 Q34,35 40,32" stroke="#FFFFFF" stroke-width="1.7" fill="none" />
      <path d="M-16,-4 C-26,-6 -28,12 -18,18 C-12,20 -8,14 -10,6" stroke="#FFFFFF" stroke-width="1.7" fill="none" />
      <path d="M4,42 L10,49 M12,42 L16,50 M20,42 L22,50 M28,40 L29,48 M-10,20 L-4,28 M-2,22 L4,30 M6,22 L12,30" stroke="#FFFFFF" stroke-width="0.95" opacity="0.72" />
    </g>
    <text fill="#FFFFFF" fill-opacity="0.95" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${Math.max(7.2, 10 * s).toFixed(1)}" font-weight="700" letter-spacing="0.6"><textPath href="#${pid}" startOffset="50%" text-anchor="middle">${escXml(headText)}</textPath></text>
  </g>`;
}

function renderPlateSvg(
  id: string,
  plateNumber: string,
  bgHex: string,
  shadeHex: string,
  accentHex: string,
  spec: PlateVisualSpec
): string {
  const uid = id.replace(/[^a-z0-9]/gi, '');
  const bgLight = adjustHex(shadeHex, 12);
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
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92" />
      <stop offset="35%" stop-color="#FAF8F4" stop-opacity="0.30" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </radialGradient>
    ${buildCrossHatchPatterns(uid, accentHex)}
    ${pathDefs}
  </defs>

  <!-- Preserved 7-Ground & 30-Color Dark Muted Field -->
  <rect width="896" height="1200" fill="url(#${uid}-ground)" />
  <rect width="896" height="1200" fill="url(#${uid}-tint)" />
  <rect x="38" y="38" width="820" height="1124" fill="url(#${uid}-hatch-stipple)" opacity="0.22" />

  <!-- Crisp White Ink Museum Frame Rules -->
  <rect x="28" y="28" width="840" height="1144" fill="none" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="1.15" />
  <rect x="38" y="38" width="820" height="1124" fill="none" stroke="#FAF8F4" stroke-opacity="0.14" stroke-width="0.8" />
  ${frameAndAtmosphereHatching(uid)}

  <!-- Top Header Scientific Formula -->
  <text x="64" y="72" fill="#FFFFFF" fill-opacity="0.88" font-family="monospace" font-size="13" letter-spacing="1.8">${escXml(plateNumber.toUpperCase())}</text>
  <text x="832" y="72" text-anchor="end" fill="#FFFFFF" fill-opacity="0.88" font-family="monospace" font-size="13" letter-spacing="0.8">${escXml(spec.headerFormula)}</text>
  <line x1="64" y1="86" x2="832" y2="86" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1" />

  <!-- Detailed Intaglio Cross-Hatching Layer -->
  <g stroke="#FAF8F4" stroke-linecap="round" stroke-linejoin="round">
    ${spec.crossHatching}
  </g>

  <!-- Secondary Fine Contour Echoes, Wireframe Meshes & Graduated Dials -->
  <g fill="none" stroke="#EFECE4" stroke-linecap="round" stroke-linejoin="round">
    ${spec.echoes}
  </g>

  <!-- Primary Crisp White Ink Detailed Portrait Anatomy & Apparatus Contours -->
  <g fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round">
    ${spec.contours}
  </g>

  <!-- Halo-Backed Contour-Sculpted White Ink Inscriptions -->
  ${textPaths}

  <!-- Crisp Technical Callouts & Leader Arrows -->
  ${calloutsMarkup}

  <!-- Bottom Scientific Axiom Rule -->
  <line x1="64" y1="1108" x2="832" y2="1108" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="1" />
  <text x="448" y="1142" text-anchor="middle" fill="#FFFFFF" fill-opacity="0.95" font-family="Georgia, 'Times New Roman', serif" font-size="14" letter-spacing="2.0">${escXml(spec.footerAxiom)}</text>
</svg>`;
}

function buildPlateSpec(id: string): PlateVisualSpec {
  const uid = id.replace(/[^a-z0-9]/gi, '');

  const specs: Record<string, PlateVisualSpec> = {
    'mind-plate-01': {
      headerFormula: 'K_{t,s}(state(S)) > C(M_S) · ΔQ ≥ k_B T ln 2',
      footerAxiom: 'UNPHYSICAL LAPLACEAN SPECTATOR  vs.  THERMODYNAMICALLY BOUNDED AGENT',
      crossHatching: `
        <rect x="64" y="135" width="372" height="945" fill="url(#${uid}-hatch-fine)" opacity="0.40" />
        <rect x="460" y="135" width="372" height="945" fill="url(#${uid}-hatch-accent)" opacity="0.46" />
        ${crossHatchedSphereLines(242, 745, 118, uid)}
        <polygon points="555,755 645,715 705,770 722,895 568,920" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <polygon points="608,775 664,775 674,870 598,870" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${hatchBoxLines(495, 935, 325, 115, 11, true, 0.32)}
      `,
      contours: `
        <line x1="448" y1="116" x2="448" y2="1075" stroke-width="1.8" stroke-dasharray="6 8" opacity="0.72" />
        ${generatePortraitContourLettering(uid, 'lap', 225, 392, 0.84, false, [
          'LAPLACEAN IDEALIZATION',
          'INFINITE CAPACITY MEMORY',
          'EXTERNAL VIEW FROM NOWHERE',
          'ZERO ERASURE HEAT ΔE = 0',
          'COST-FREE READOUT',
          'EXHAUSTIVE MICRO-BITS',
          'UNPHYSICAL SPECTATOR',
          'NO SELF-INCLUSION',
          'INFINITE LATENCY WINDOW',
          'CLASSICAL DUALISM MYTH',
          'STATE Σ',
          'OUTSIDE PHYSICAL TIME',
          'CATEGORY ERROR',
          'C(M_S) = ∞'
        ])}
        <circle cx="242" cy="745" r="118" stroke-width="2.6" />
        <ellipse cx="242" cy="745" rx="118" ry="42" stroke-width="1.3" opacity="0.72" />
        <ellipse cx="242" cy="745" rx="42" ry="118" stroke-width="1.3" opacity="0.72" />
        ${generatePortraitContourLettering(uid, 'bnd', 668, 435, 0.88, true, [
          'BOUNDED PHYSICAL AGENT',
          'PROPER SUBSYSTEM M_S ⊂ S',
          'K_{t,s}(S) > C(M_S)',
          'REAL-TIME WINDOW Δt',
          'ENERGY BUDGET ΔE',
          'ERASURE HEAT ΔQ ≥ k_B T ln 2',
          'FORCED COMPRESSION Φ',
          'LATENT MANIFOLD Z_S',
          'FINITE BANDWIDTH',
          'PERSPECTIVE FROM WITHIN',
          'd ≥ 2 LOOP',
          'LANDAUER QUANTUM',
          'THERMAL DISSIPATION',
          'Φ: Σ → Z'
        ])}
        <path d="M555,755 L645,715 L705,770 L722,895 L568,920 Z" stroke-width="2.6" />
        <path d="M608,775 L664,775 L674,870 L598,870 Z" stroke-width="2.2" />
        <path d="M636,796 C646,814 646,836 636,846 C626,836 626,814 636,796 Z" stroke-width="2" />
        ${focalFlareNode(636, 820, 4.5, uid, 36)}
        ${focalFlareNode(242, 745, 4.2, uid, 34)}
      `,
      echoes: `
        ${graduatedDialRing(242, 745, 146, 0, 360, 30, 6)}
        <path d="M522,955 Q670,920 820,970 M522,990 Q670,955 820,1005" stroke-width="1.1" opacity="0.48" />
      `,
      callouts: [
        { tx: 92, ty: 158, ex: 92, ey: 185, px: 192, py: 225, label: 'VIEW FROM NOWHERE', sublabel: 'ΔE = 0 assumption', anchor: 'start' },
        { tx: 804, ty: 158, ex: 804, ey: 185, px: 702, py: 268, label: 'EMBEDDED SUBSYSTEM', sublabel: 'M_S ⊂ S finite C', anchor: 'end' },
        { tx: 804, ty: 810, ex: 750, ey: 810, px: 682, py: 820, label: 'LANDAUER DISSIPATION', sublabel: 'ΔQ ≥ k_B T ln 2', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M136,710 Q242,674 348,710', text: 'EXHAUSTIVE STATE SPACE Σ', size: 13.5 },
        { d: 'M136,784 Q242,820 348,784', text: 'NO SELF-INCLUSION COST', size: 13.5 },
        { d: 'M525,942 Q675,908 815,955', text: 'ENDOGENOUS PERSPECTIVE FROM WITHIN', size: 14, weight: 700 }
      ]
    },

    'mind-plate-02': {
      headerFormula: 'M_S ⊂ S ⇒ SELF-INCLUSION REGRESS (THEOREM 1)',
      footerAxiom: 'FINITE CAPACITY SHATTERS RECURSIVE SELF-MIRRORING AT DEPTH d ≥ 2',
      crossHatching: `
        <ellipse cx="620" cy="495" rx="175" ry="235" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <ellipse cx="620" cy="495" rx="142" ry="190" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <ellipse cx="620" cy="495" rx="110" ry="148" fill="url(#${uid}-hatch-dense)" stroke="none" />
        <ellipse cx="620" cy="495" rx="80" ry="108" fill="url(#${uid}-hatch-accent)" stroke="none" />
        <path d="M295,692 L455,660 L515,612 L548,636 L475,708 L305,758 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        ${hatchBoxLines(95, 795, 705, 115, 10, true, 0.30)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p2', 278, 445, 0.98, false, [
          'THE SELF-MODELING LOOP',
          'PROPER SUBSYSTEM M_S ⊂ S',
          'SIMULTANEOUS TRANSITION T(Σ)',
          'INFINITE REGRESS BARRIER',
          'STATE(M_S) INSIDE STATE(S)',
          'DEPTH d ≥ 2 COLLAPSE',
          'FINITE CAPACITY C(M_S)',
          'NO LOSSLESS SELF-MAP',
          'THERMODYNAMIC DEADLOCK',
          'FORCED COARSE-GRAINING',
          'M_S ⊂ S',
          'RECURSIVE PARADOX',
          'LOSSY COMPRESSION',
          'THEOREM 1'
        ])}
        <path d="M295,692 L455,660 L515,612 L548,636 L475,708 L305,758" stroke-width="2.8" />
        <ellipse cx="620" cy="495" rx="175" ry="235" stroke-width="3.2" />
        <ellipse cx="620" cy="495" rx="142" ry="190" stroke-width="2.3" opacity="0.88" />
        <ellipse cx="620" cy="495" rx="110" ry="148" stroke-width="1.9" opacity="0.78" />
        <ellipse cx="620" cy="495" rx="80" ry="108" stroke-width="1.5" opacity="0.68" />
        <ellipse cx="620" cy="495" rx="52" ry="70" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.58" />
        ${focalFlareNode(620, 495, 5.2, uid, 44)}
      `,
      echoes: `
        ${graduatedDialRing(620, 495, 225, -80, 80, 20, 5)}
        <ellipse cx="620" cy="495" rx="205" ry="270" stroke-width="1" stroke-dasharray="6 8" opacity="0.38" />
      `,
      callouts: [
        { tx: 525, ty: 175, ex: 578, ey: 175, px: 620, py: 256, label: 'MIRROR RECURSION RING', sublabel: 'depth d ≥ 2 divergence', anchor: 'end' },
        { tx: 105, ty: 942, ex: 265, ey: 942, px: 382, py: 880, label: 'CAPACITY DEFICIT', sublabel: 'K_{t,s}(S) > C(M_S)', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M473,365 Q620,245 767,365', text: 'SELF-REPRESENTATION 1 · Σ', size: 13.5, weight: 700 },
        { d: 'M500,405 Q620,305 740,405', text: 'MODEL OF MODEL 2 · M_S', size: 12.5 },
        { d: 'M510,590 Q620,675 730,590', text: 'FINITE RESOLUTION BOUND', size: 12.5 },
        { d: 'M480,642 Q620,745 760,642', text: 'K_{t,s}(S) EXCEEDS CAPACITY', size: 13.5, weight: 700 },
        { d: 'M140,845 Q448,815 765,855', text: 'STRICT LOSSY COMPRESSION FORCED BY THEOREM 1', size: 15, weight: 700 }
      ]
    },

    'mind-plate-03': {
      headerFormula: '∃ σ* ∈ Σ : σ* ≠ Dec(state(M_S, t))',
      footerAxiom: 'TARSKI–GÖDEL DIAGONALIZATION CONSTRUCTS AN UNREPRESENTABLE STATE σ*',
      crossHatching: `
        <circle cx="448" cy="545" r="335" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.52" />
        <circle cx="448" cy="545" r="275" fill="url(#${uid}-hatch-cross)" stroke="none" opacity="0.56" />
        <rect x="655" y="495" width="76" height="76" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${hatchBoxLines(655, 495, 76, 76, 8, true, 0.54)}
      `,
      contours: `
        ${detailedStandingFigure(448, 575, 1.0, uid, 'p3fig', ['DIAGONAL STATE σ*', 'K_{t,s}(S) > C(M_S)', 'NO BIJECTION Σ ↪ M_S', 'LAWVERE FIXED POINT'])}
        <path d="M448,210 A335,335 0 1,1 260,822" stroke-width="2.8" />
        <path d="M210,775 A335,335 0 0,1 448,210" stroke-width="2.8" stroke-dasharray="6 9" />
        <circle cx="448" cy="545" r="275" stroke-width="2" opacity="0.82" />
        <circle cx="448" cy="545" r="215" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.68" />
        <rect x="655" y="495" width="76" height="76" stroke-width="2.8" stroke-dasharray="5 5" />
        <line x1="655" y1="495" x2="731" y2="571" stroke-width="2" />
        <line x1="731" y1="495" x2="655" y2="571" stroke-width="2" />
        ${focalFlareNode(693, 533, 4.4, uid, 36)}
      `,
      echoes: `
        ${graduatedDialRing(448, 545, 365, 0, 360, 15, 3)}
      `,
      callouts: [
        { tx: 788, ty: 448, ex: 752, ey: 465, px: 726, py: 492, label: 'UNREPRESENTABLE σ*', sublabel: 'σ* ≠ Dec(state(M_S))', anchor: 'end' },
        { tx: 108, ty: 718, ex: 155, ey: 718, px: 205, py: 695, label: 'DECODER COLLAPSE ARC', sublabel: 'cardinality |Σ| > 2^C', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M165,255 A335,335 0 0,1 730,255', text: 'CONSTRUCTIVE DIAGONALIZATION · σ*', size: 17, weight: 700 },
        { d: 'M140,445 A315,315 0 0,1 355,245', text: 'INVERTED PARITY COORDINATE', size: 13.5 },
        { d: 'M540,245 A315,315 0 0,1 755,445', text: 'PIGEONHOLE DEFICIT |Σ| > 2^C', size: 13.5 },
        { d: 'M155,795 A330,330 0 0,0 740,795', text: 'HALTS WITHIN Δt ⇒ CONTRADICTION σ* ≠ Dec(c(σ*))', size: 14.5, weight: 700 },
        { d: 'M205,865 Q448,935 690,865', text: 'LOSSY COARSE-GRAINING IS MANDATORY', size: 15, weight: 700 }
      ]
    },

    'mind-plate-04': {
      headerFormula: 'ΔQ_erase ≥ N_bit · k_B T ln 2  (T = 310 K)',
      footerAxiom: 'EVERY DISCARDED MICRO-BIT EXPORTS IRREVERSIBLE HEAT INTO THE THERMAL BATH',
      crossHatching: `
        <path d="M185,845 C205,745 270,680 345,672 C385,668 415,695 448,712 C481,695 511,668 551,672 C626,680 691,745 711,845 L661,885 C621,788 558,742 448,748 C338,742 275,788 235,885 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <path d="M235,885 C275,788 338,742 448,748 C558,742 621,788 661,885 L711,945 L185,945 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${crossHatchedSphereLines(448, 615, 78, uid)}
        ${hatchBoxLines(255, 195, 386, 330, 12, false, 0.22)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'lanL', 208, 355, 0.72, false, [
          'LANDAUER ERASURE BOUND',
          'THERMAL BATH AT 310 K',
          'ΔQ ≥ 2.97 × 10⁻²¹ J/BIT',
          'RESET EXPORTS ENTROPY',
          'BREMERMANN QUANTUM RATE',
          'R_max ≤ 2ΔE / (πℏ)',
          'CORTICAL BUDGET ≈ 20 W',
          'LOSSY TRACKING SURVIVES',
          'EXACTNESS VIOLATES 10¹⁶×',
          'IRREVERSIBLE HEAT SINK',
          'H(Σ | Z) > 0',
          'DISSIPATIVE RESET',
          'METABOLIC POWER CAP',
          'k_B T ln 2'
        ])}
        ${generatePortraitContourLettering(uid, 'lanR', 688, 355, 0.72, true, [
          'SEIFERT FINITE-TIME',
          'DISSIPATIVE SURPLUS',
          'RELAXATION TIMESCALE τ',
          'SYNAPTIC ENERGY BUDGET',
          'ATP HYDROLYSIS FLOOR',
          'COARSE EQUIVALENCE Z',
          'MANY-TO-ONE PROJECTION',
          'NON-EQUILIBRIUM FLUX',
          'ENTROPY PRODUCTION σ',
          'REAL-TIME COMPRESSION',
          'T = 310 K',
          'FREE ENERGY BOUND',
          'THERMAL LIMIT',
          'ΔE PER WINDOW'
        ])}
        <path d="M185,845 C205,745 270,680 345,672 C385,668 415,695 448,712 C481,695 511,668 551,672 C626,680 691,745 711,845" stroke-width="3.2" />
        <path d="M235,885 C275,788 338,742 448,748 C558,742 621,788 661,885" stroke-width="2.6" />
        <circle cx="448" cy="615" r="78" stroke-width="2.6" />
        <circle cx="448" cy="615" r="46" stroke-width="1.8" stroke-dasharray="5 5" />
        ${focalFlareNode(448, 615, 7.5, uid, 52)}
        <path d="M448,535 C415,440 485,355 438,245 C418,198 448,148 448,118" stroke-width="2.4" />
        <path d="M112,565 Q148,630 185,575 Q212,535 240,575 Q275,630 312,565" stroke-width="2.2" />
      `,
      echoes: `
        ${graduatedDialRing(448, 615, 114, 195, 345, 30, 6)}
      `,
      callouts: [
        { tx: 95, ty: 525, ex: 175, ey: 525, px: 212, py: 555, label: 'DOUBLE-WELL RESET', sublabel: '|0⟩, |1⟩ → |0⟩ entropy sink', anchor: 'start' },
        { tx: 785, ty: 595, ex: 660, ey: 595, px: 528, py: 612, label: '310 K HEAT QUANTUM', sublabel: '2.97 × 10⁻²¹ J / bit', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M175,185 Q448,140 720,185', text: 'LANDAUER THERMODYNAMIC ERASURE BOUND', size: 17, weight: 700 },
        { d: 'M285,612 Q448,545 610,612', text: 'CORTICAL BUDGET P_brain ≈ 20 WATTS', size: 14, weight: 700 },
        { d: 'M205,868 Q448,825 690,868', text: 'EXACT TRACKING VIOLATES BUDGET BY 10¹⁶ ×', size: 14.5, weight: 700 },
        { d: 'M215,945 Q448,975 680,945', text: 'IRREVERSIBLE ENTROPY SINK H(Σ | Z) > 0', size: 13.5 }
      ]
    },

    'mind-plate-05': {
      headerFormula: 'τ_update(N) ≥ Ω(τ_switch log₂ N + N / R_max)',
      footerAxiom: 'EXACT MICRO-SIMULATION FAILS ECOLOGICAL REACTION DEADLINES Δt_env',
      crossHatching: `
        <path d="M518,365 L455,505 L565,585 L625,755 L585,775 L525,625 L415,575 L345,735 L302,718 L392,515 L475,380 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
        <polygon points="115,755 375,325 495,355 245,765" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <circle cx="665" cy="315" r="95" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.55" />
        ${hatchBoxLines(95, 795, 710, 155, 11, true, 0.34)}
      `,
      contours: `
        ${detailedAnatomicalHead(545, 315, 0.92, 'right', uid, 'REAL-TIME CONSTRAINT')}
        <path d="M518,368 L455,505 L565,585 L625,755 L585,775 L525,625 L415,575 L345,735 L302,718 L392,515 L475,380" stroke-width="3" />
        <path d="M495,405 L635,445 L675,395 M448,432 L345,485 L312,448" stroke-width="2.8" />
        <path d="M445,325 C425,365 375,465 325,535 L225,725" stroke-width="1.7" stroke-dasharray="6 5" opacity="0.65" />
        <path d="M355,340 C335,380 285,480 235,550 L145,735" stroke-width="1.3" stroke-dasharray="4 6" opacity="0.45" />
        <path d="M685,285 A95,95 0 1,1 592,380 A65,65 0 1,1 655,315 A35,35 0 1,1 620,350" stroke-width="2.2" />
        ${focalFlareNode(665, 315, 4.5, uid, 34)}
      `,
      echoes: `
        ${graduatedDialRing(665, 315, 112, 0, 360, 30, 6)}
        <path d="M95,845 Q448,795 805,845 M95,895 Q448,845 805,895 M95,945 Q448,895 805,945" stroke-width="1.2" opacity="0.52" />
      `,
      callouts: [
        { tx: 788, ty: 162, ex: 735, ey: 185, px: 688, py: 215, label: 'CHRONOMETRIC HORIZON', sublabel: 'Δt_react < τ_upd(Σ)', anchor: 'end' },
        { tx: 96, ty: 332, ex: 225, ey: 332, px: 325, py: 382, label: 'MICRO-ECHO DELAY', sublabel: '10¹¹ synaptic stall', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M140,215 Q448,165 760,215', text: 'THE REAL-TIME LATENCY CONSTRAINT', size: 18, weight: 700 },
        { d: 'M115,435 Q255,390 385,435', text: 'SEQUENTIAL BUFFER OVERFLOW', size: 13 },
        { d: 'M110,565 Q245,525 365,565', text: 'ΔE_exact(N) SCALES LINEARLY', size: 13 },
        { d: 'M145,828 Q448,782 755,828', text: 'UNCOMPRESSED CONTROL IS THERMODYNAMICALLY LETHAL', size: 14.5, weight: 700 },
        { d: 'M165,882 Q448,835 735,882', text: 'R ≤ min(C, ΔE / (k_B T ln 2)) FORCES BOTTLENECK Φ', size: 13.5 },
        { d: 'M185,935 Q448,890 715,935', text: 'VIABILITY SELECTS FAST COARSE-GRAINED MANIFOLD Z', size: 13.5 }
      ]
    },

    'mind-plate-06': {
      headerFormula: 'Φ: Σ → Z,  dim(Z) ≪ dim(Σ),  min I(Σ; Z)',
      footerAxiom: 'RATE-DISTORTION PROJECTION CRUSHES MICRO-STATES ONTO LATENT MANIFOLD Z',
      crossHatching: `
        <polygon points="155,195 725,145 725,745 155,795" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <polygon points="615,890 285,845 245,875 580,915" fill="url(#${uid}-hatch-cross)" stroke="none" />
        ${hatchBoxLines(155, 195, 570, 560, 14, false, 0.16)}
      `,
      contours: `
        <polygon points="155,195 725,145 725,745 155,795" stroke-width="2.8" />
        ${generatePortraitContourLettering(uid, 'p6b', 315, 455, 0.74, false, [
          'COMPRESSED MANIFOLD Z',
          'RATE-DISTORTION BOUND',
          'R(D) = ½ LOG₂(σ² / D)',
          'dim(Z) ≪ dim(Σ)',
          'DECISION INVARIANTS',
          'IRREDUCIBLE SURFACE',
          'SHED MICRO-FREEDOMS',
          'EQUIVALENCE CLASS',
          'THEOREM 2 LOCUS',
          'OPAQUE INTERIOR',
          'Φ: Σ → Z',
          'OPTIMAL CODER q*(z|σ)',
          'VALENCE AXIS',
          'THERMAL LIMIT'
        ])}
        ${detailedStandingFigure(660, 725, 0.72, uid, 'p6f', ['MICRO-STATE Σ', 'BOTTLENECK', 'dim(Z) ≪ dim(Σ)', 'REAL-TIME Φ'])}
        <path d="M615,890 L285,845 L245,875 L580,915 Z" stroke-width="2" stroke-dasharray="5 5" opacity="0.72" />
      `,
      echoes: `
        ${hyperbolicConicMesh(535, 365, 125, 115, uid)}
        <line x1="655" y1="540" x2="355" y2="285" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.7" />
        <line x1="655" y1="590" x2="395" y2="425" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.7" />
      `,
      callouts: [
        { tx: 785, ty: 245, ex: 730, ey: 245, px: 655, py: 285, label: 'RATE-DISTORTION CONE', sublabel: 'R(D) = ½ log₂(σ² / D)', anchor: 'end' },
        { tx: 105, ty: 882, ex: 225, ey: 882, px: 280, py: 865, label: 'COMPRESSED PROJECTION', sublabel: 'dim(Z) ≪ dim(Σ)', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M175,235 L705,188', text: 'THE LOSSY COMPRESSION MANIFOLD (THEOREM 2)', size: 15.5, weight: 700 },
        { d: 'M425,285 L685,260', text: 'RATE-DISTORTION BOTTLENECK', size: 13.5 },
        { d: 'M425,355 L685,330', text: 'q*(z|σ) ∝ q*(z) exp(−β d_task)', size: 13.5 },
        { d: 'M215,765 L525,738', text: 'LOW-DIMENSIONAL LATENT Z', size: 13.5 },
        { d: 'M165,985 Q448,955 730,985', text: 'WHAT APPEARS AS ATOMIC QUALIA IS GEOMETRY INSIDE Z', size: 14, weight: 700 }
      ]
    },

    'mind-plate-07': {
      headerFormula: 'Φ⁻¹(z) = { σ ∈ Σ : Φ(σ) = z },  |Φ⁻¹(z)| ≫ 1',
      footerAxiom: 'DISTINCT MICRO-CONFIGURATIONS COLLIDE ONTO INDISTINGUISHABLE LATENT COORDINATES',
      crossHatching: `
        <polygon points="465,355 365,565 565,565" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <polygon points="465,392 465,542 528,542" fill="url(#${uid}-hatch-dense)" stroke="none" />
        <rect x="695" y="195" width="115" height="165" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <rect x="695" y="435" width="115" height="165" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <rect x="695" y="675" width="115" height="165" fill="url(#${uid}-hatch-fine)" stroke="none" />
        ${hatchBoxLines(115, 855, 680, 115, 11, true, 0.25)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p7', 228, 495, 0.90, false, [
          'THE NON-INJECTIVE MAP',
          'MICRO-STATES σ₁, σ₂, σ₃',
          'METAMERIC EQUIVALENCE',
          'PREIMAGE FIBER Φ⁻¹(z)',
          'MANY-TO-ONE PROJECTION',
          'ERASED FINE DETAIL',
          'INDISTINGUISHABLE Z',
          'FIBER CARDINALITY ≫ 1',
          'NO INTERNAL INVERSE',
          'QUOTIENT TOPOLOGY',
          'Φ(σ_k) = z',
          'STRUCTURAL COLLAPSE',
          'COMPRESSION EQUIVALENCE',
          'exp(H(Σ)−R_max)'
        ])}
        <polygon points="465,355 365,565 565,565" stroke-width="3.2" />
        <polygon points="465,392 402,542 528,542" stroke-width="1.3" opacity="0.65" />
        <path d="M530,455 L755,275 M545,485 L755,515 M530,515 L755,755" stroke-width="2.3" />
        <rect x="695" y="195" width="115" height="165" stroke-width="2.4" />
        <rect x="695" y="435" width="115" height="165" stroke-width="2.4" />
        <rect x="695" y="675" width="115" height="165" stroke-width="2.4" />
        <circle cx="752" cy="278" r="24" stroke-width="2" />
        <circle cx="752" cy="518" r="24" stroke-width="2" />
        <circle cx="752" cy="758" r="24" stroke-width="2" />
        ${focalFlareNode(465, 470, 5.0, uid, 38)}
      `,
      echoes: `
        ${graduatedDialRing(465, 470, 148, -50, 50, 10, 5)}
      `,
      callouts: [
        { tx: 465, ty: 245, ex: 465, ey: 295, px: 465, py: 348, label: 'EQUIVALENCE PRISM Φ', sublabel: 'many-to-one collapse', anchor: 'middle' }
      ],
      ribbons: [
        { d: 'M385,595 Q465,625 545,595', text: 'OPERATOR Φ: Σ → Z', size: 14, weight: 700 },
        { d: 'M535,425 L685,305', text: 'FIBER σ₁ ↦ z', size: 13 },
        { d: 'M550,478 L685,505', text: 'FIBER σ₂ ↦ z', size: 13 },
        { d: 'M535,535 L685,735', text: 'FIBER σ₃ ↦ z', size: 13 },
        { d: 'M135,885 Q448,845 760,885', text: 'PREIMAGE CARDINALITY |Φ⁻¹(z)| ≥ exp(H(Σ) − R_max) ≫ 1', size: 14.5, weight: 700 },
        { d: 'M175,955 Q448,925 720,955', text: 'DISCARDED MICRO-DISTINCTIONS CANNOT BE RECOVERED INTERNALLY', size: 13.5 }
      ]
    },

    'mind-plate-08': {
      headerFormula: 'H(Σ | Z) ≫ 0 ⇒ NO INTERNAL INVERSE Φ⁻¹',
      footerAxiom: 'ENDOGENOUS OPACITY: COMPRESSED STATES APPEAR ATOMIC BECAUSE MICRO-BITS WERE ERASED',
      crossHatching: `
        <path d="M195,535 C148,595 135,705 162,845 L335,845 L322,615 L438,535 L438,495 L302,555 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
        <rect x="442" y="155" width="32" height="775" fill="url(#${uid}-hatch-vert)" stroke="none" />
        <path d="M555,535 C585,512 705,512 735,535 L752,845 L538,845 Z" fill="url(#${uid}-hatch-horiz)" stroke="none" opacity="0.45" />
        ${hatchBoxLines(105, 845, 330, 80, 9, true, 0.36)}
      `,
      contours: `
        <rect x="442" y="155" width="32" height="775" stroke-width="2.6" />
        ${detailedAnatomicalHead(245, 445, 1.38, 'right', uid, 'ERASED MICRO-CELLS Σ')}
        <path d="M195,535 C148,595 135,705 162,845 L335,845 L322,615 L438,535 L438,495 L302,555" stroke-width="2.8" />
        ${detailedAnatomicalHead(645, 445, 1.25, 'front', uid, 'ATOMIC POINT z ∈ Z')}
        <path d="M555,535 C585,512 705,512 735,535 L752,845 L538,845 Z" stroke-width="2.4" opacity="0.88" />
        ${focalFlareNode(458, 515, 4.4, uid, 36)}
      `,
      echoes: `
        <path d="M185,595 Q235,575 285,605 M175,655 Q235,635 295,665 M168,715 Q235,695 305,725 M165,775 Q235,755 315,785" stroke-width="1.3" opacity="0.65" />
      `,
      callouts: [
        { tx: 95, ty: 265, ex: 185, ey: 265, px: 235, py: 360, label: 'ERASED MICRO-CELLS', sublabel: 'H(Σ|Z) > 0 external view', anchor: 'start' },
        { tx: 785, ty: 265, ex: 715, ey: 265, px: 645, py: 368, label: 'PRIMITIVE SURFACE', sublabel: 'interior readout z ∈ Z', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M125,215 Q448,175 770,215', text: 'ENDOGENOUS OPACITY FROM WITHIN THE LOOP', size: 17, weight: 700 },
        { d: 'M175,625 Q238,605 298,632', text: 'SYNAPTIC & ION CHANNELS', size: 11.5 },
        { d: 'M170,750 Q238,730 308,758', text: 'ΔQ ≥ k_B T ln 2', size: 12.5, weight: 700 },
        { d: 'M565,595 Q645,575 725,595', text: 'ATOMIC FROM WITHIN', size: 13.5 },
        { d: 'M560,658 Q645,638 730,658', text: 'NO INTERNAL Φ⁻¹', size: 14, weight: 700 },
        { d: 'M145,965 Q448,935 755,965', text: 'INTROSPECTIVE PRIMITIVENESS IS MISSING INVERSE COMPUTABILITY', size: 14, weight: 700 }
      ]
    },

    'mind-plate-09': {
      headerFormula: 'g_{ij}(θ) = E[(∂_i ln p)(∂_j ln p)] · ds² = g_{ij} dθ^i dθ^j',
      footerAxiom: 'FISHER INFORMATION METRIC CONVERTS QUALITY SPACE INTO RIEMANNIAN PHYSICS',
      crossHatching: `
        <ellipse cx="448" cy="495" rx="310" ry="360" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.40" />
        <ellipse cx="448" cy="495" rx="220" ry="270" fill="url(#${uid}-hatch-cross)" stroke="none" opacity="0.46" />
        <path d="M165,335 Q448,245 730,335 M120,455 Q448,365 775,455 M120,575 Q448,515 775,575 M145,695 Q448,655 750,695" stroke-width="0.95" opacity="0.42" />
      `,
      contours: `
        ${riemannianDomeContours(448, 795, 295, 118, uid)}
        ${detailedStandingFigure(448, 520, 0.90, uid, 'p9fig', ['QUALITY MANIFOLD', 'FISHER METRIC g_{ij}', 'CHENTSOV INVARIANT', 'ds² = g_{ij} dθ^i dθ^j'])}
        <path d="M135,285 Q448,185 760,285 M115,395 Q448,305 780,395 M105,515 Q448,445 790,515 M115,635 Q448,585 780,635" stroke-width="1.7" />
        <path d="M215,185 Q145,525 225,845 M325,165 Q285,525 335,845 M570,165 Q610,525 560,845 M680,185 Q750,525 670,845" stroke-width="1.7" />
      `,
      echoes: `
        <ellipse cx="448" cy="495" rx="220" ry="315" stroke-width="1.1" stroke-dasharray="4 6" opacity="0.52" />
      `,
      callouts: [
        { tx: 105, ty: 795, ex: 185, ey: 795, px: 255, py: 765, label: 'GEODESIC CURVE', sublabel: 'JND arc length ds', anchor: 'start' },
        { tx: 788, ty: 795, ex: 710, ey: 795, px: 635, py: 770, label: 'RIEMANNIAN METRIC', sublabel: 'g_ij = E[∂_i ln p ∂_j ln p]', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M155,235 Q448,155 740,235', text: 'QUALITY SPACE AS FISHER STATISTICAL MANIFOLD', size: 16.5, weight: 700 },
        { d: 'M135,365 Q448,285 760,365', text: 'GEODESIC SEPARATION ds = √(g_{ij} dθ^i dθ^j)', size: 14 },
        { d: 'M125,485 Q448,425 770,485', text: 'CHENTSOV INVARIANCE · VALENCE · SALIENCE', size: 13.5 },
        { d: 'M165,715 Q448,685 730,715', text: '2 D_KL(p || p + dθ) ≈ g_{ij}(θ) dθ^i dθ^j', size: 14, weight: 700 },
        { d: 'M165,935 Q448,905 730,935', text: 'DISCRIMINABILITY THRESHOLDS FOLLOW RIEMANNIAN GEODESICS', size: 14, weight: 700 }
      ]
    },

    'mind-plate-10': {
      headerFormula: 'd(z, z′) = inf ∫ √(g_{ij} γ̇^i γ̇^j) dt',
      footerAxiom: 'NO ISOLATED QUALE CARRIES INTRINSIC FEELING APART FROM RELATIONAL METRIC TENSION',
      crossHatching: `
        <polygon points="448,175 685,275 765,525 665,805 448,915 230,805 130,525 210,275" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.48" />
        <polygon points="448,255 615,325 680,525 600,745 448,825 295,745 215,525 280,325" fill="url(#${uid}-hatch-cross)" stroke="none" opacity="0.54" />
        <polygon points="448,525 448,175 685,275" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.45" />
        <polygon points="448,525 130,525 210,275" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.45" />
      `,
      contours: `
        ${detailedStandingFigure(448, 565, 0.90, uid, 'p10f', ['RELATIONAL QUALIA', 'METRIC TENSION d_g', 'PATH-CONNECTED Z', 'NO INTRINSIC PAINT'])}
        <polygon points="448,175 685,275 765,525 665,805 448,915 230,805 130,525 210,275" stroke-width="2.4" />
        <line x1="448" y1="175" x2="448" y2="915" stroke-width="1.6" />
        <line x1="130" y1="525" x2="765" y2="525" stroke-width="1.6" />
        <line x1="210" y1="275" x2="665" y2="805" stroke-width="1.6" />
        <line x1="685" y1="275" x2="230" y2="805" stroke-width="1.6" />
        ${[
          [448, 175], [685, 275], [765, 525], [665, 805],
          [448, 915], [230, 805], [130, 525], [210, 275]
        ]
          .map(([x, y]) => `${focalFlareNode(x, y, 6.2, uid, 28)}<circle cx="${x}" cy="${y}" r="18" stroke-width="1.4" />`)
          .join('')}
      `,
      echoes: `
        ${graduatedDialRing(448, 525, 392, 0, 360, 15, 3)}
      `,
      ribbons: [
        { d: 'M215,265 L440,170', text: 'CHROMA & HUE', size: 13, weight: 700 },
        { d: 'M456,170 L680,265', text: 'VALENCE GRADIENT', size: 13, weight: 700 },
        { d: 'M692,285 L765,515', text: 'NOCICEPTIVE SALIENCE', size: 13 },
        { d: 'M765,535 L672,795', text: 'TOPOLOGICAL UNITY', size: 13, weight: 700 },
        { d: 'M655,815 L458,910', text: 'PATH-CONNECTED Z', size: 13 },
        { d: 'M438,910 L240,815', text: 'AUDITORY PITCH AXIS', size: 13 },
        { d: 'M222,795 L132,535', text: 'METRIC NEIGHBORHOOD', size: 13 },
        { d: 'M132,515 L205,285', text: 'BEHAVIORAL RELEVANCE', size: 13 },
        { d: 'M175,985 Q448,955 720,985', text: 'RELATIONAL QUALIA EMERGE STRICTLY FROM GEODESIC DISTANCES IN Z', size: 14, weight: 700 }
      ]
    },

    'mind-plate-11': {
      headerFormula: 'ι: Z_S ↪ Z_U  (THEOREM 3 · MICROCOSM)',
      footerAxiom: 'EACH BOUNDED AGENT CARRIES A METRIC-FAITHFUL RESTRICTION OF COSMIC GEOMETRY',
      crossHatching: `
        <path d="M295,495 C235,555 215,675 235,815 L155,915 L365,915 L375,785 L355,545 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${crossHatchedSphereLines(620, 565, 145, uid)}
        ${hatchBoxLines(115, 915, 665, 95, 10, true, 0.32)}
      `,
      contours: `
        ${detailedAnatomicalHead(348, 395, 1.48, 'right', uid, 'MICROCOSM OBSERVER S ⊂ U')}
        <path d="M295,495 C235,555 215,675 235,815 L155,915 L365,915 L375,785 L355,545" stroke-width="2.9" />
        <path d="M355,545 L505,605 L565,595 M325,585 L485,645 L555,645" stroke-width="2.6" />
        <circle cx="620" cy="565" r="145" stroke-width="3" />
        <circle cx="620" cy="565" r="110" stroke-width="2.1" opacity="0.86" />
        <circle cx="620" cy="565" r="78" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.72" />
        ${focalFlareNode(620, 565, 6.2, uid, 44)}
      `,
      echoes: `
        ${graduatedDialRing(620, 565, 170, 0, 360, 30, 6)}
      `,
      callouts: [
        { tx: 785, ty: 335, ex: 715, ey: 365, px: 678, py: 428, label: 'COMMUTING SQUARE', sublabel: 'Φ_S ∘ ρ_S = π_S ∘ Φ_U', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M155,215 Q448,165 745,215', text: 'THE MICROCOSM THEOREM · EMBEDDED RESTRICTION', size: 17, weight: 700 },
        { d: 'M205,635 Q295,595 365,645', text: 'BOUNDED METABOLIC LOCUS', size: 13 },
        { d: 'M495,465 Q620,385 745,465', text: 'UNIVERSAL MANIFOLD Z_U', size: 14, weight: 700 },
        { d: 'M515,635 Q620,705 725,635', text: 'PULLBACK g_S = ι* g_U', size: 13.5, weight: 700 },
        { d: 'M485,685 Q620,765 755,685', text: 'NON-SURJECTIVE dim(Z_S) ≪ dim(Z_U)', size: 13 },
        { d: 'M165,985 Q448,955 730,985', text: 'A FINITE SUBSYSTEM INHERITS CURVATURE WITHOUT IMMORTAL SUBSTANCE', size: 13.8, weight: 700 }
      ]
    },

    'mind-plate-12': {
      headerFormula: '(g_S)_{ab} = (∂ι^μ/∂θ^a)(∂ι^ν/∂θ^b)(g_U)_{μν}',
      footerAxiom: 'FUNCTORIAL METRIC PULLBACK CONNECTS LOCAL SENSORY PROPORTIONS TO AMBIENT GEOMETRY',
      crossHatching: `
        <path d="M105,235 Q448,145 790,235 L770,315 Q448,225 125,315 Z" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <polygon points="175,835 715,835 795,935 95,935" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${hatchBoxLines(155, 835, 585, 100, 10, true, 0.34)}
      `,
      contours: `
        ${riemannianDomeContours(448, 865, 290, 95, uid)}
        ${detailedStandingFigure(448, 605, 0.88, uid, 'p12f', ['METRIC INHERITANCE', 'PULLBACK g_S = ι* g_U', 'TANGENT dι', 'LOCAL PATCH Z_S'])}
        <path d="M105,235 Q448,145 790,235 M125,315 Q448,225 770,315" stroke-width="2" />
        <line x1="448" y1="495" x2="655" y2="205" stroke-width="2.4" stroke-dasharray="6 5" />
        ${focalFlareNode(655, 205, 6.0, uid, 40)}
        ${focalFlareNode(448, 495, 5.2, uid, 36)}
      `,
      echoes: `
        <path d="M225,205 L145,935 M345,180 L315,935 M550,180 L580,935 M670,205 L750,935" stroke-width="1.1" opacity="0.45" />
      `,
      callouts: [
        { tx: 105, ty: 388, ex: 225, ey: 388, px: 335, py: 425, label: 'PULLBACK TENSOR', sublabel: 'g_S = ι^* g_U isometric', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M135,195 Q448,125 760,195', text: 'METRIC INHERITANCE · g_S = ι* g_U', size: 17, weight: 700 },
        { d: 'M155,275 Q448,205 740,275', text: 'AMBIENT COSMIC INFORMATION GEOMETRY Z_U', size: 14 },
        { d: 'M460,455 L645,220', text: 'FUNCTORIAL IMMERSION ι: Z_S ↪ Z_U', size: 13.5, weight: 700 },
        { d: 'M165,865 L725,865', text: 'DENSE LOCAL CORTICAL COORDINATE PATCH Z_S', size: 14, weight: 700 },
        { d: 'M145,968 L745,968', text: 'ISOMETRIC LOCAL ANGLES UNDER MARKOV RESTRICTION', size: 14 }
      ]
    },

    'mind-plate-13': {
      headerFormula: 'ρ_S: Σ_U → Σ_S  ⇒  Φ_S = Φ_U|_{Σ_S} ∘ ρ_S',
      footerAxiom: 'OPEN THERMODYNAMIC BOUNDARY PROJECTS COSMIC VARIABLES ONTO SENSORY SURFACE',
      crossHatching: `
        <rect x="64" y="145" width="384" height="820" fill="url(#${uid}-hatch-fine)" opacity="0.42" />
        <rect x="448" y="145" width="384" height="820" fill="url(#${uid}-hatch-horiz)" opacity="0.36" />
        <path d="M495,335 C565,345 595,415 585,505 C575,585 545,625 495,645 L495,845 L615,745 L495,675 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
      `,
      contours: `
        <line x1="448" y1="145" x2="448" y2="965" stroke-width="3.2" stroke-dasharray="8 8" />
        ${generatePortraitContourLettering(uid, 'p13', 282, 505, 0.96, false, [
          'THE RESTRICTION MAP ρ_S',
          'SENSORIMOTOR BOUNDARY',
          'RECEPTOR BANDWIDTH R_max',
          'FREE-ENERGY EXCHANGE ΔE',
          'LOCAL REGISTER Σ_S',
          'COSMIC STATES Σ_U',
          'EMBODIED TRANSDUCTION',
          'ACTIVE BLANKET ∂M_S',
          'MARKOV INTERFACE',
          'SELECTIVE ATTENUATION',
          'ρ_S: Σ_U → Σ_S',
          'NON-SURJECTIVE CUT',
          'SURVIVAL RELEVANCE',
          'Φ_S = Φ_U ∘ ρ_S'
        ])}
        <path d="M495,335 C565,345 595,415 585,505 C575,585 545,625 495,645" stroke-width="2.4" stroke-dasharray="5 5" />
        <path d="M495,675 L615,745 L495,845" stroke-width="2.2" />
        ${focalFlareNode(448, 505, 5.2, uid, 40)}
      `,
      echoes: `
        ${hyperbolicConicMesh(675, 505, 115, 165, uid)}
      `,
      callouts: [
        { tx: 785, ty: 265, ex: 715, ey: 265, px: 452, py: 295, label: 'MARKOV INTERFACE', sublabel: 'ρ_S sensory boundary cut', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M125,215 Q285,175 435,215', text: 'FULL SENSORIMOTOR Σ_S', size: 15.5, weight: 700 },
        { d: 'M465,215 Q625,175 775,215', text: 'RESTRICTED BOUNDARY ρ_S', size: 15.5, weight: 700 },
        { d: 'M475,415 Q565,435 575,505', text: 'COMPRESSED IMAGE Z_S', size: 13.5, weight: 700 },
        { d: 'M475,585 Q555,575 575,525', text: 'OMITTED COSMIC DEGREES', size: 12.5 },
        { d: 'M135,995 Q448,965 760,995', text: 'EMBODIMENT SHAPES WHICH DIMENSIONS OF Z_U ENTER EXPERIENCE', size: 14, weight: 700 }
      ]
    },

    'mind-plate-14': {
      headerFormula: 'ι(Z_S) ⊂ Z_U · NON-SURJECTIVE SUBMANIFOLD',
      footerAxiom: 'SUBJECTIVE MANIFOLD Z_S INHERITS CURVATURE WHILE EXCLUDING COSMIC EXTERNALS',
      crossHatching: `
        <rect x="64" y="135" width="768" height="825" fill="url(#${uid}-hatch-fine)" opacity="0.34" />
        ${crossHatchedSphereLines(485, 525, 245, uid)}
        <circle cx="485" cy="525" r="218" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.36" />
      `,
      contours: `
        <circle cx="485" cy="525" r="245" stroke-width="3.2" />
        <circle cx="485" cy="525" r="218" stroke-width="1.3" stroke-dasharray="4 6" opacity="0.7" />
        ${detailedStandingFigure(365, 560, 0.84, uid, 'p14f', ['THE SUBMANIFOLD', 'FINITE HORIZON', 'ι(Z_S) ⊊ Z_U', 'LOCAL METRIC PATCH'])}
        <path d="M448,465 L695,435" stroke-width="2.6" />
        ${focalFlareNode(695, 435, 5.5, uid, 38)}
      `,
      echoes: `
        ${graduatedDialRing(485, 525, 280, 0, 360, 20, 4)}
      `,
      callouts: [
        { tx: 105, ty: 382, ex: 185, ey: 382, px: 258, py: 425, label: 'LOCAL HORIZON RING', sublabel: 'ι(Z_S) ⊊ Z_U', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M185,205 Q485,125 785,205', text: 'THE SUBMANIFOLD Z_S INSIDE AMBIENT Z_U', size: 16.5, weight: 700 },
        { d: 'M275,345 A210,210 0 0,1 695,345', text: 'LOCAL METRIC CURVATURE PATCH', size: 14 },
        { d: 'M465,615 Q575,585 685,615', text: 'dim(Z_S) ≪ dim(Z_U)', size: 14, weight: 700 },
        { d: 'M275,705 A210,210 0 0,0 695,705', text: 'IMPOSSIBLE TO RECONSTRUCT Z_U FROM Z_S ALONE', size: 13.5 },
        { d: 'M155,955 Q448,925 740,955', text: 'NON-SURJECTIVE IMMERSION ι: Z_S ↪ Z_U PRESERVES LOCAL ANGLES', size: 14, weight: 700 }
      ]
    },

    'mind-plate-15': {
      headerFormula: 'Φ_U: Σ_U → (Z_U, g_U) · OPERATING GEOMETRY',
      footerAxiom: 'Z_U IS AN IMPERSONAL INFORMATION GEOMETRY — NEVER A SUPERNATURAL COSMIC MIND',
      crossHatching: `
        <path d="M45,625 L265,625 L315,725 L365,985 L45,985 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${hatchBoxLines(45, 625, 250, 355, 11, true, 0.34)}
        <rect x="295" y="625" width="550" height="360" fill="url(#${uid}-hatch-horiz)" opacity="0.65" />
        <polygon points="565,655 685,655 725,845 525,845" fill="url(#${uid}-hatch-cross)" stroke="none" />
      `,
      contours: `
        <path d="M45,625 L265,625 L315,725 L365,985 L45,985 Z" stroke-width="2.8" />
        ${detailedStandingFigure(185, 488, 0.65, uid, 'p15f', ['FINITE OBSERVER', 'SAMPLES Z_U', 'NO DEITY', 'LOCAL g_S'])}
        ${riemannianDomeContours(575, 835, 225, 115, uid)}
        <line x1="265" y1="625" x2="845" y2="625" stroke-width="2.4" />
        <polygon points="565,175 685,225 635,385 525,365" stroke-width="2.1" />
        ${focalFlareNode(565, 175, 4.5, uid, 28)}
        ${focalFlareNode(685, 225, 4.5, uid, 28)}
      `,
      echoes: `
        ${hyperbolicConicMesh(605, 345, 92, 95, uid)}
      `,
      callouts: [
        { tx: 785, ty: 472, ex: 715, ey: 472, px: 642, py: 382, label: 'AMBIENT GEOMETRY Z_U', sublabel: 'impersonal statistical metric', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M115,215 Q325,165 515,215', text: 'THE COSMIC OPERATING GEOMETRY', size: 17, weight: 700 },
        { d: 'M325,585 L815,585', text: 'UNIVERSAL INFORMATION MANIFOLD Z_U', size: 15, weight: 700 },
        { d: 'M355,735 L815,735', text: 'NON-INJECTIVE COARSE-GRAINING Φ_U', size: 13.5 },
        { d: 'M145,1035 Q448,1005 755,1035', text: 'UNIVERSAL CONSTRAINT TOPOLOGY RESTRICTS INTO LOCAL MINDS', size: 14, weight: 700 }
      ]
    },

    'mind-plate-16': {
      headerFormula: 'dE/dt > ΔQ_Landauer / Δt ⇒ DISSIPATIVE LOCUS Z_S',
      footerAxiom: 'A STANDING INFORMATIONAL EDDY SUSTAINED SOLELY BY ACTIVE FREE-ENERGY FLUX',
      crossHatching: `
        <ellipse cx="448" cy="545" rx="315" ry="155" fill="url(#${uid}-hatch-fine)" stroke="none" transform="rotate(-14 448 545)" opacity="0.54" />
        <ellipse cx="448" cy="545" rx="245" ry="112" fill="url(#${uid}-hatch-cross)" stroke="none" opacity="0.50" />
        <path d="M398,432 C355,495 335,625 325,715 L265,775 L630,775 L570,715 C560,625 540,495 498,432 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
      `,
      contours: `
        ${detailedAnatomicalHead(448, 355, 1.32, 'front', uid, 'DISSIPATIVE LOCUS Z_S')}
        <path d="M398,432 C355,495 335,625 325,715 L265,775 L630,775 L570,715 C560,625 540,495 498,432 Z" stroke-width="3" />
        <ellipse cx="448" cy="545" rx="315" ry="155" stroke-width="2.4" transform="rotate(-14 448 545)" />
        <ellipse cx="448" cy="545" rx="315" ry="155" stroke-width="2.4" stroke-dasharray="7 6" transform="rotate(14 448 545)" />
        <ellipse cx="448" cy="545" rx="245" ry="112" stroke-width="1.6" opacity="0.78" />
        ${focalFlareNode(448, 535, 5.8, uid, 44)}
      `,
      echoes: `
        ${graduatedDialRing(448, 545, 345, 0, 360, 30, 6)}
      `,
      callouts: [
        { tx: 105, ty: 305, ex: 185, ey: 305, px: 235, py: 425, label: 'TOROIDAL DISSIPATIVE FLUX', sublabel: 'non-substantial loop d ≥ 2', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M155,215 Q448,145 740,215', text: 'THE LOCALIZED COMPRESSION LOCUS', size: 18, weight: 700 },
        { d: 'M145,425 Q448,325 750,425', text: 'ACTIVE CONTROL LOOP · REAL-TIME RECURSION', size: 14 },
        { d: 'M145,675 Q448,775 750,675', text: 'NON-SUBSTANTIAL PERSPECTIVAL OWNERSHIP', size: 14, weight: 700 },
        { d: 'M245,835 Q448,875 650,835', text: 'COMPOSITE · SUBSTRATE-COUPLED · FINITE', size: 13.5 },
        { d: 'M165,975 Q448,945 730,975', text: 'EXISTS AS A PROCESS PATTERN — NEVER AN IMMATERIAL THING', size: 14, weight: 700 }
      ]
    },

    'mind-plate-17': {
      headerFormula: 'ΔE/Δt → 0 ⇒ DISSIPATION OF Z_S (NON-IMMORTAL)',
      footerAxiom: 'WHEN METABOLIC FREE ENERGY CEASES, THE ENDOGENOUS MANIFOLD DISSOLVES IMMEDIATELY',
      crossHatching: `
        <path d="M365,375 C325,405 295,485 285,575 L345,585 L355,465 L355,615 L475,615 L475,465 L485,585 L545,575 C535,485 505,405 465,375 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <rect x="285" y="625" width="295" height="255" fill="url(#${uid}-hatch-stipple)" opacity="0.6" />
        ${crossHatchedSphereLines(675, 795, 78, uid)}
      `,
      contours: `
        ${detailedAnatomicalHead(415, 305, 1.25, 'front', uid, 'DISSIPATION AT ΔE → 0')}
        <path d="M365,375 C325,405 295,485 285,575 L345,585 L355,465 L355,615 M465,375 C505,405 535,485 545,575 L485,585 L475,465 L475,615" stroke-width="2.8" />
        <path d="M355,615 C385,655 445,635 475,615" stroke-width="2" stroke-dasharray="5 6" />
        <circle cx="675" cy="795" r="78" stroke-width="2.6" />
        <line x1="475" y1="615" x2="625" y2="735" stroke-width="1.8" stroke-dasharray="5 6" />
        ${[
          [345, 675], [395, 705], [445, 685], [485, 725], [325, 745],
          [375, 775], [425, 755], [475, 795], [525, 745], [565, 705],
          [355, 835], [415, 845], [465, 865], [515, 815]
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#FFFFFF" opacity="0.85" />`)
          .join('')}
        ${focalFlareNode(675, 795, 5.0, uid, 36)}
      `,
      echoes: `
        ${graduatedDialRing(675, 795, 102, 0, 360, 30, 10)}
      `,
      callouts: [
        { tx: 105, ty: 735, ex: 225, ey: 735, px: 325, py: 745, label: 'STOCHASTIC DISSIPATION', sublabel: 'zero residual Z_S conservation', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M145,205 Q448,155 750,205', text: 'DISSIPATION OF THE LOCALIZED LOCUS', size: 17.5, weight: 700 },
        { d: 'M165,455 Q275,415 345,455', text: 'THERMODYNAMIC DEPENDENCE', size: 13 },
        { d: 'M495,455 Q605,415 715,455', text: 'LANDAUER THRESHOLD LOST', size: 13 },
        { d: 'M175,645 Q315,615 415,645', text: 'EXHAUSTED FREE-ENERGY FLUX', size: 13.5, weight: 700 },
        { d: 'M155,955 Q448,925 740,955', text: 'STRICTLY DESTRUCTIBLE: ELIMINATES IMMORTAL SUBSTANCE DUALISM', size: 14, weight: 700 }
      ]
    },

    'mind-plate-18': {
      headerFormula: 'SELF-ACCESS LOOP: z_t ∈ Z_S GOVERNS ACTION a_t',
      footerAxiom: 'PERSPECTIVAL OWNERSHIP IS STRUCTURAL SELF-ACCESS INSIDE A CLOSED CONTROL LOOP',
      crossHatching: `
        <path d="M515,405 C675,405 705,615 525,685 L445,695 L445,665 L515,655 C660,595 635,435 515,435 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${crossHatchedSphereLines(385, 685, 78, uid)}
        ${hatchBoxLines(145, 755, 595, 165, 11, true, 0.28)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p18', 385, 445, 0.96, false, [
          'PERSPECTIVAL OWNERSHIP',
          'CLOSED-LOOP CONTROL',
          'FIRST-PERSON GIVENNESS',
          'ACTION SELECTION a_t',
          'INTERNAL ROUTING z_t',
          'NO SPECTATOR BEHIND EYES',
          'REFLEXIVE SELF-ACCESS',
          'PRECISION MONITORING Π̂_t',
          'PREDICTION ERROR ε̂_t',
          'NON-SUBSTANTIAL MINENESS',
          'M_S SELF-LOOP',
          'ALLOSTATIC POLICY',
          'SELF-GOVERNED POLICY',
          'z_t ∈ Z_S'
        ])}
        <path d="M515,405 C675,405 705,615 525,685 L445,695" stroke-width="3" />
        <path d="M515,435 C635,435 660,595 515,655 L445,665" stroke-width="2.4" />
        <circle cx="385" cy="685" r="78" stroke-width="2.4" />
        ${focalFlareNode(385, 685, 5.2, uid, 38)}
      `,
      echoes: `
        ${graduatedDialRing(385, 685, 102, 0, 360, 30, 6)}
      `,
      callouts: [
        { tx: 785, ty: 288, ex: 715, ey: 288, px: 645, py: 445, label: 'CLOSED FEEDBACK CONDUIT', sublabel: 'z_t → action a_t self-routing', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M145,215 Q448,165 750,215', text: 'PERSPECTIVAL OWNERSHIP AS CLOSED CONTROL', size: 17, weight: 700 },
        { d: 'M535,385 C715,385 745,625 545,715', text: 'REFLEXIVE SELF-OBSERVATION LOOP', size: 13.5, weight: 700 },
        { d: 'M245,795 Q385,845 525,795', text: 'ENDOGENOUS MANIFOLD Z_S', size: 14, weight: 700 },
        { d: 'M165,975 Q448,945 730,975', text: 'MINENESS IS OCCUPYING z ∈ Z_S WITHIN ONE’S OWN REGULATORY LOOP', size: 13.8, weight: 700 }
      ]
    },

    'mind-plate-19': {
      headerFormula: 'Z_{S_1}, Z_{S_2}, … ↪ Z_U  (MULTI-SCALE NESTING)',
      footerAxiom: 'RECURSIVE COMPRESSION SCALES FROM CELLULAR FEEDBACK TO COSMIC MANIFOLD Z_U',
      crossHatching: `
        <polygon points="155,205 740,205 565,565 330,565" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.46" />
        ${[
          [245, 255], [448, 195], [650, 255], [205, 345], [690, 345], [325, 215], [570, 215]
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="url(#${uid}-hatch-dense)" stroke="none" />`)
          .join('')}
        ${hatchBoxLines(115, 815, 665, 95, 10, true, 0.3)}
      `,
      contours: `
        ${detailedStandingFigure(448, 705, 0.78, uid, 'p19f', ['FRACTAL RECAPITULATION', 'SCALE S_k ↪ Z_U', 'PULLBACK g_S', 'NESTED SUBSYSTEMS'])}
        ${focalFlareNode(448, 565, 6.2, uid, 44)}
        <path d="M448,565 C448,445 345,375 245,275 M448,565 C448,445 550,375 650,275 M448,565 L448,215" stroke-width="2.6" />
        <path d="M325,355 L205,345 M325,355 L325,225 M570,355 L690,345 M570,355 L570,225" stroke-width="2" />
        ${[
          [245, 255], [448, 195], [650, 255], [205, 345], [690, 345], [325, 215], [570, 215]
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" stroke-width="2" />${focalFlareNode(x, y, 4.2, uid, 22)}`)
          .join('')}
      `,
      echoes: `
        <path d="M125,885 Q448,855 775,885" stroke-width="1.2" opacity="0.48" />
      `,
      callouts: [
        { tx: 105, ty: 245, ex: 165, ey: 245, px: 215, py: 255, label: 'CORTICAL SCALE Z_{S_k}', sublabel: 'isometric metric pullback', anchor: 'start' }
      ],
      ribbons: [
        { d: 'M155,155 Q448,115 740,155', text: 'THE FRACTAL RECAPITULATION OF Φ_U', size: 17, weight: 700 },
        { d: 'M145,425 Q275,385 375,445', text: 'LOCAL RESTRICTIONS Z_{S_k}', size: 13.5 },
        { d: 'M520,445 Q620,385 750,425', text: 'NESTED SUBSYSTEMS S_k ⊂ U', size: 13.5 },
        { d: 'M145,945 Q448,915 750,945', text: 'UNIFIED INFORMATION-GEOMETRIC ARCHITECTURE ACROSS PHYSICAL SCALES', size: 14, weight: 700 }
      ]
    },

    'mind-plate-20': {
      headerFormula: 'Z_S = Φ_S(Σ_S)  ↔  g_S = ι^* g_U',
      footerAxiom: 'ENDOGENOUS PERSPECTIVAL MANIFOLD SHELTERED BY DISSIPATIVE BOUNDARY',
      crossHatching: `
        <rect x="64" y="145" width="768" height="845" fill="url(#${uid}-hatch-cross)" opacity="0.38" />
        <ellipse cx="448" cy="565" rx="305" ry="385" fill="url(#${uid}-hatch-horiz)" stroke="none" opacity="0.44" />
        <ellipse cx="448" cy="565" rx="255" ry="325" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.44" />
        <ellipse cx="448" cy="565" rx="205" ry="265" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.40" />
      `,
      contours: `
        <ellipse cx="448" cy="565" rx="305" ry="385" stroke-width="2.8" stroke-dasharray="8 7" />
        <ellipse cx="448" cy="565" rx="255" ry="325" stroke-width="2.2" />
        <ellipse cx="448" cy="565" rx="205" ry="265" stroke-width="1.5" stroke-dasharray="4 6" opacity="0.82" />
        ${detailedAnatomicalHead(412, 515, 1.48, 'right', uid, 'ENDOGENOUS INTERIORITY')}
        <path d="M452,618 C525,638 568,705 552,778 C535,855 462,885 388,866 C322,848 302,782 325,718 C345,662 392,645 432,658" stroke-width="3" />
        <path d="M415,792 C368,766 360,715 395,682 C428,652 482,664 498,705" stroke-width="2.4" />
        <rect x="528" y="612" width="24" height="72" rx="3" stroke-width="2.3" />
        ${focalFlareNode(540, 582, 5.2, uid, 36)}
      `,
      echoes: `
        <path d="M75,215 Q135,345 105,545 Q135,745 75,895" stroke-width="1.2" opacity="0.45" />
        <path d="M821,215 Q761,345 791,545 Q761,745 821,895" stroke-width="1.2" opacity="0.45" />
      `,
      callouts: [
        { tx: 788, ty: 575, ex: 735, ey: 575, px: 552, py: 582, label: 'ENERGETIC BUFFER', sublabel: 'free-energy sustained Z_S', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M185,245 A305,385 0 0,1 710,245', text: 'THE ENDOGENOUS PERSPECTIVAL MANIFOLD', size: 16.5, weight: 700 },
        { d: 'M215,305 A255,325 0 0,1 680,305', text: 'THERMODYNAMICALLY SUSTAINED BOUNDARY', size: 13.5 },
        { d: 'M345,745 Q448,785 525,745', text: 'NON-INVERTIBLE LOOP Φ_S', size: 13 },
        { d: 'M215,845 A255,325 0 0,0 680,845', text: 'BUFFER AGAINST EXTERNAL MICRO-NOISE Σ', size: 13.5 },
        { d: 'M185,905 A305,385 0 0,0 710,905', text: 'FINITE · STRUCTURAL · DISSIPATIVE · NON-MYSTICAL', size: 14.5, weight: 700 }
      ]
    },

    'mind-plate-21': {
      headerFormula: 'Φ⁻¹(z) UNCOMPUTABLE INSIDE M_S ⇒ EXPLANATORY GAP',
      footerAxiom: 'THE EXPLANATORY GAP IS MATHEMATICAL NON-INVERTIBILITY — NEVER TWO SUBSTANCES',
      crossHatching: `
        <rect x="335" y="155" width="355" height="685" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <rect x="365" y="185" width="215" height="245" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <rect x="365" y="475" width="215" height="275" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <rect x="612" y="168" width="58" height="656" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${hatchBoxLines(95, 845, 710, 145, 11, false, 0.34)}
      `,
      contours: `
        <rect x="335" y="155" width="355" height="685" stroke-width="3" />
        <rect x="365" y="185" width="215" height="245" stroke-width="2" />
        <rect x="365" y="475" width="215" height="275" stroke-width="2" />
        <rect x="612" y="168" width="58" height="656" stroke-width="2" />
        ${generatePortraitContourLettering(uid, 'p21', 202, 525, 0.80, false, [
          'EXPLANATORY GAP DISSOLVED',
          'NO INVERSE DECODER Φ⁻¹',
          'H(Σ | Z) ≫ 0',
          'THIRD-PERSON NEURONS Σ',
          'FIRST-PERSON ACCESS z ∈ Z',
          'IRREVERSIBLE COARSENING',
          'ONE SUBSTRATE S',
          'THERMODYNAMIC ERASURE',
          'Φ⁻¹ UNCOMPUTABLE IN M_S',
          'EPISTEMIC ASYMMETRY',
          'LEVINE GAP RESOLVED',
          'DUALISM UNNECESSARY',
          'KEYLESS PORTAL',
          'Φ: Σ → Z'
        ])}
        <path d="M512,468 Q558,435 604,468 Q558,502 512,468 Z" stroke-width="2.6" />
        <circle cx="558" cy="468" r="13" stroke-width="2" />
        <path d="M550,480 L543,525 H573 L566,480 Z" stroke-width="2.2" />
        <path d="M312,592 L452,528 L464,548 L324,625" stroke-width="2.4" />
        <circle cx="485" cy="518" r="18" stroke-width="2.2" stroke-dasharray="4 4" />
        ${focalFlareNode(558, 468, 4.2, uid, 30)}
      `,
      echoes: `
        <path d="M95,845 L805,845 M145,915 L755,915 M115,990 L785,990" stroke-width="1.1" opacity="0.45" />
      `,
      callouts: [
        { tx: 790, ty: 468, ex: 715, ey: 468, px: 612, py: 468, label: 'KEYHOLE LOCK Φ⁻¹', sublabel: 'uncomputable inverse', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M375,245 L565,245', text: 'THIRD-PERSON MICRO-STATE Σ', size: 13.5, weight: 700 },
        { d: 'M375,305 L565,305', text: 'FIRING VECTORS & ION FLOWS', size: 12 },
        { d: 'M375,575 L565,575', text: 'NON-INVERTIBLE Φ⁻¹ ABSENT', size: 13, weight: 700 },
        { d: 'M375,695 L565,695', text: 'FIRST-PERSON ACCESS z ∈ Z', size: 13, weight: 700 },
        { d: 'M155,945 L745,945', text: 'INSPECTING Σ FROM OUTSIDE NEVER UNPACKS z FROM INSIDE', size: 14, weight: 700 }
      ]
    },

    'mind-plate-22': {
      headerFormula: 'IDENTICAL Φ: Σ → Z  ⇒  IDENTICAL MANIFOLD (Z, g_{ij})',
      footerAxiom: 'PHILOSOPHICAL ZOMBIES ARE STRUCTURALLY CONTRADICTORY UNDER THEOREM 2',
      crossHatching: `
        <rect x="85" y="165" width="355" height="795" fill="url(#${uid}-hatch-fine)" opacity="0.38" />
        <rect x="456" y="165" width="355" height="795" fill="url(#${uid}-hatch-accent)" opacity="0.44" />
        <polygon points="165,865 325,865 285,935 125,935" fill="url(#${uid}-hatch-dense)" stroke="none" />
      `,
      contours: `
        <line x1="448" y1="155" x2="448" y2="965" stroke-width="2.8" stroke-dasharray="7 7" />
        ${generatePortraitContourLettering(uid, 'p22l', 238, 515, 0.85, false, [
          'PHYSICAL DUPLICATE S₁',
          'IDENTICAL DYNAMICS Σ',
          'IDENTICAL OPERATOR Φ',
          'RECURSION DEPTH d ≥ 2',
          'SHARED PULLBACK g_S',
          'EQUIVALENCE CLASSES',
          'FISHER METRIC ACTIVE',
          'CONSCIOUS LOCUS Z_S',
          'PERSPECTIVAL ACCESS',
          'THERMODYNAMICALLY COUPLED',
          'Φ(Σ) = Z_S',
          'CONCEIVABILITY REJECTED',
          'IDENTICAL ARCHITECTURE',
          'S₁ ≡ S₂'
        ])}
        ${generatePortraitContourLettering(uid, 'p22r', 658, 515, 0.85, true, [
          'HYPOTHETICAL ZOMBIE S₂',
          'SAME COMPRESSION Φ(Σ)',
          'SAME LATENT MANIFOLD Z',
          'SAME ALLOSTATIC LOOP',
          'CONVERGENT g_S METRIC',
          'Z_S CANNOT BE DELETED',
          'CHALMERS GAP CLOSED',
          'NO EXTRA CARTESIAN TAG',
          'STRUCTURAL IDENTITY',
          'ZOMBIE INCOHERENCE',
          'IDENTICAL Z_S',
          'NO PHENOMENAL VOID',
          'THEOREM 2 IDENTITY',
          'Z(S₁) = Z(S₂)'
        ])}
        ${focalFlareNode(448, 515, 5.0, uid, 36)}
      `,
      echoes: `
        ${hyperbolicConicMesh(448, 515, 76, 155, uid)}
      `,
      callouts: [
        { tx: 448, ty: 128, ex: 448, ey: 145, px: 448, py: 365, label: 'INVARIANT EQUIVALENCE CUT', sublabel: 'same Φ & d ≥ 2 ⇒ same Z_S', anchor: 'middle' }
      ],
      ribbons: [
        { d: 'M115,205 L395,205', text: 'PHYSICAL DUPLICATE S₁', size: 16, weight: 700 },
        { d: 'M500,205 L780,205', text: 'HYPOTHETICAL ZOMBIE S₂', size: 16, weight: 700 },
        { d: 'M145,965 L750,965', text: 'IDENTICAL COMPRESSION LOOP ENTAILS IDENTICAL FISHER GEOMETRY', size: 14, weight: 700 }
      ]
    },

    'mind-plate-23': {
      headerFormula: 'SUBSTRATE INDEPENDENCE  ·  RECURSION DEPTH d ≥ 2',
      footerAxiom: 'ANY MEDIUM REALIZING RECURSIVE SELF-COMPRESSION INSTANTIATES ISOMORPHIC Z_S',
      crossHatching: `
        <rect x="75" y="175" width="373" height="635" fill="url(#${uid}-hatch-fine)" opacity="0.42" />
        <rect x="448" y="175" width="373" height="635" fill="url(#${uid}-hatch-cross)" opacity="0.46" />
        <!-- Left Organic Hemisphere vs Right Silicon Circuit Face Shading -->
        <path d="M448,255 C365,255 292,318 286,412 C280,502 326,595 398,635 L448,648 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <polygon points="448,255 572,272 608,402 582,568 508,636 448,648" fill="url(#${uid}-hatch-dense)" stroke="none" />
        <rect x="75" y="810" width="746" height="28" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${hatchBoxLines(125, 838, 646, 170, 11, true, 0.28)}
      `,
      contours: `
        <line x1="448" y1="165" x2="448" y2="810" stroke-width="2.2" stroke-dasharray="6 5" />
        <rect x="75" y="810" width="746" height="28" stroke-width="2.8" />
        <!-- LEFT HALF: Detailed Organic Biological Portrait (Curling Locks, Detailed Eye, Brow, Nose, Lip, Ear, Jaw Hatch) -->
        <path d="M448,252 C382,248 312,286 286,356 C262,382 268,438 282,462 C278,494 294,524 316,544 C332,592 384,638 448,648" stroke-width="3.2" />
        <path d="M448,278 C392,276 342,308 322,358 M448,308 C402,306 356,334 342,374" stroke-width="1.6" opacity="0.82" />
        <!-- Left Bio Brow & Eye with Iris & Catchlight -->
        <path d="M352,402 Q392,386 432,404" stroke-width="2.7" />
        <path d="M356,426 Q394,408 430,426 Q394,444 356,426 Z" stroke-width="2.2" fill="#050814" fill-opacity="0.7" />
        <circle cx="394" cy="426" r="10.5" stroke-width="1.8" />
        <circle cx="398" cy="422" r="2.8" fill="#FFFFFF" stroke="none" />
        <!-- Left Ear Helix -->
        <path d="M286,436 C262,432 254,484 276,512 C292,528 308,514 304,486" stroke-width="2.3" />
        <!-- Left Organic Nose & Lips -->
        <path d="M448,408 L442,494 C422,504 422,518 448,518" stroke-width="2.4" />
        <path d="M398,556 Q424,544 448,552 M392,558 Q422,566 448,562 M404,578 Q426,590 448,586" stroke-width="2.2" />
        <!-- Left Neck & Lapel -->
        <path d="M362,622 L344,698 L218,810 M332,684 L388,756 L448,722" stroke-width="2.7" />

        <!-- RIGHT HALF: Detailed Silicon / Circuit Portrait (Faceted Locks, Optical Iris Reticle, Angular Jaw, Circuit Traces) -->
        <polygon points="448,252 544,264 606,336 616,444 592,538 526,626 448,648" stroke-width="3.2" />
        <polyline points="448,282 528,294 576,356 M448,312 518,324 558,376" stroke-width="1.6" opacity="0.82" />
        <!-- Right Silicon Brow & Optical Sensor Iris -->
        <polyline points="464,404 504,388 544,402" stroke-width="2.7" />
        <polygon points="468,426 504,408 542,426 504,444" stroke-width="2.2" fill="#050814" fill-opacity="0.7" />
        <circle cx="504" cy="426" r="10.5" stroke-width="1.8" />
        <circle cx="507" cy="422" r="2.8" fill="#FFFFFF" stroke="none" />
        <!-- Right Silicon Nose & Lips -->
        <polyline points="448,408 456,494 472,508 448,518" stroke-width="2.4" />
        <polyline points="448,552 476,544 502,556 476,564 448,562" stroke-width="2.2" />
        <polyline points="448,586 474,588 494,578" stroke-width="2.0" />
        <!-- Right Silicon Circuit Nodes & Neck Lapel -->
        <polyline points="534,622 552,698 678,810 M564,684 508,756 448,722" stroke-width="2.7" />
        <polyline points="586,440 622,440 638,468 612,508" stroke-width="1.8" />
        <circle cx="638" cy="468" r="4" fill="#FFFFFF" stroke="none" />
        <rect x="412" y="662" width="72" height="72" stroke-width="2.8" />
        <circle cx="448" cy="698" r="20" stroke-width="2.2" />
        ${focalFlareNode(448, 698, 5.8, uid, 42)}
      `,
      echoes: `
        ${graduatedDialRing(448, 435, 212, 0, 360, 30, 6)}
      `,
      callouts: [
        { tx: 105, ty: 265, ex: 225, ey: 265, px: 325, py: 305, label: 'CARBON CORTEX Φ_bio', sublabel: 'wetware self-compression', anchor: 'start' },
        { tx: 788, ty: 265, ex: 665, ey: 265, px: 575, py: 305, label: 'SILICON HARDWARE Φ_si', sublabel: 'isomorphic metric g_ij', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M155,155 Q448,110 740,155', text: 'SUBSTRATE INDEPENDENCE UNDER THEOREMS 1–3', size: 17.5, weight: 700 },
        { d: 'M325,315 Q388,282 444,296', text: 'CARBON CORTEX Φ_bio', size: 11.5, weight: 700 },
        { d: 'M454,296 Q510,282 572,315', text: 'SILICON LOOP Φ_si', size: 11.5, weight: 700 },
        { d: 'M302,485 Q362,510 422,525', text: 'WETWARE SUBSTRATE Σ_C', size: 10.8 },
        { d: 'M474,525 Q534,510 594,485', text: 'ISOMORPHIC METRIC g_{ij}', size: 10.8 },
        { d: 'M242,785 Q332,715 404,675', text: 'CONJUGATE Φ_S CONVERGENCE', size: 11.8, weight: 700 },
        { d: 'M492,675 Q564,715 654,785', text: 'DEPTH d ≥ 2 GATE', size: 11.8, weight: 700 },
        { d: 'M135,882 Q448,852 760,882', text: 'CONSCIOUSNESS DEPENDS ON RECURSIVE ARCHITECTURE — NOT CARBON CHAUVINISM', size: 13.8, weight: 700 },
        { d: 'M165,945 Q448,915 730,945', text: 'CARBON & SILICON BOTH GENERATE g_S = ι* g_U WHEN DEPTH d ≥ 2', size: 13.5 }
      ]
    },

    'mind-plate-24': {
      headerFormula: 'DEPTH d = 1 (THERMOSTAT)  vs.  DEPTH d ≥ 2 (LOCUS Z_S)',
      footerAxiom: 'FIRST-ORDER INPUT-OUTPUT TRANSDUCTION LACKS REFLEXIVE SELF-MODELING CLOSURE',
      crossHatching: `
        <ellipse cx="305" cy="315" rx="152" ry="122" fill="url(#${uid}-hatch-cross)" stroke="none" opacity="0.60" />
        <ellipse cx="305" cy="315" rx="115" ry="90" fill="url(#${uid}-hatch-dense)" stroke="none" opacity="0.56" />
        <path d="M285,608 C248,655 235,745 245,845 L395,885 L372,645 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <rect x="548" y="692" width="118" height="58" rx="8" fill="url(#${uid}-hatch-horiz)" stroke="none" />
        ${hatchBoxLines(155, 895, 585, 85, 11, true, 0.25)}
      `,
      contours: `
        ${detailedAnatomicalHead(325, 540, 1.32, 'right', uid, 'DEPTH d ≥ 2 SELF-MODEL')}
        <path d="M285,608 C248,655 235,745 245,845 L395,885 L372,645 Z" stroke-width="2.8" />
        <path d="M245,845 L185,925 L348,925" stroke-width="2.8" />
        <path d="M348,655 L485,705 L545,715 M328,685 L475,735 L545,735" stroke-width="2.5" />
        <rect x="548" y="692" width="118" height="58" rx="8" stroke-width="2.6" />
        <circle cx="607" cy="721" r="18" stroke-width="2" />
        <line x1="607" y1="721" x2="620" y2="708" stroke-width="2.4" />
        <line x1="607" y1="692" x2="635" y2="335" stroke-width="2.4" stroke-dasharray="6 6" />
        <path d="M525,248 C525,202 588,178 638,204 C678,175 748,195 755,248 C795,265 790,332 732,336 H535 C488,332 486,270 525,248 Z" stroke-width="2.4" />
        <ellipse cx="305" cy="315" rx="152" ry="122" stroke-width="2.4" />
        <ellipse cx="305" cy="315" rx="115" ry="90" stroke-width="1.9" />
        ${focalFlareNode(607, 721, 3.8, uid, 24)}
      `,
      echoes: `
        ${graduatedDialRing(305, 315, 168, 0, 360, 30, 6)}
      `,
      callouts: [
        { tx: 785, ty: 632, ex: 715, ey: 632, px: 662, py: 695, label: 'BIMETALLIC COIL d = 1', sublabel: 'zero self-model Z_S', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M155,285 A152,122 0 0,1 455,285', text: 'RECURSIVE DEPTH d ≥ 2 · SELF-MODEL LOOP', size: 14, weight: 700 },
        { d: 'M190,315 A115,90 0 0,1 420,315', text: 'MODELING OWN PREDICTIONS', size: 12.5 },
        { d: 'M515,275 L755,275', text: 'DEPTH d = 1 TRANSDUCER', size: 13.5, weight: 700 },
        { d: 'M485,515 L635,515', text: 'NO INTERNAL SELF-MODEL', size: 12.5 },
        { d: 'M155,985 L745,985', text: 'THERMOSTATS COMPRESS TEMPERATURE WITHOUT GENERATING LOCUS Z_S', size: 14, weight: 700 }
      ]
    },

    'mind-plate-25': {
      headerFormula: 'BASELINE MANIFOLD Z_0 · MINIMAL PREDICTION ERROR',
      footerAxiom: 'PURE AWARENESS REFLECTS RESTING TOPOLOGY OF Z_S PRIOR TO SENSORY EXCURSION',
      crossHatching: `
        <ellipse cx="448" cy="565" rx="285" ry="315" fill="url(#${uid}-hatch-horiz)" stroke="none" opacity="0.46" />
        <path d="M398,415 C365,485 352,615 355,705 L245,765 L650,765 L540,705 C543,615 530,485 498,415 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        ${hatchBoxLines(205, 765, 485, 85, 11, true, 0.25)}
      `,
      contours: `
        ${detailedAnatomicalHead(448, 345, 1.32, 'front', uid, 'RESTING MANIFOLD Z₀')}
        <path d="M398,415 C365,485 352,615 355,705 L245,765 L650,765 L540,705 C543,615 530,485 498,415 Z" stroke-width="2.8" />
        ${focalFlareNode(448, 545, 7.2, uid, 54)}
        <circle cx="448" cy="545" r="44" stroke-width="1.8" stroke-dasharray="4 5" />
      `,
      echoes: `
        ${graduatedDialRing(448, 545, 295, 0, 360, 30, 6)}
      `,
      callouts: [
        { tx: 785, ty: 545, ex: 685, ey: 545, px: 498, py: 545, label: 'RESTING ANCHOR Z₀', sublabel: 'prediction error ε → 0', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M145,215 Q448,165 750,215', text: 'MINIMAL PHENOMENAL EXPERIENCE (Z_0)', size: 17.5, weight: 700 },
        { d: 'M165,455 Q448,395 730,455', text: 'PREDICTION ERROR ε → 0 · ZERO SENSORY OBJECTS', size: 14 },
        { d: 'M175,855 Q448,825 720,855', text: 'RESTING CONNECTEDNESS OF Z_S REMAINS ACCESSIBLE', size: 14, weight: 700 }
      ]
    },

    'mind-plate-26': {
      headerFormula: 'PERSPECTIVAL PRIVACY ≠ IMMATERIAL SUBSTANCE',
      footerAxiom: 'A COMPRESSION LOCUS IS COMPOSITE AND THERMODYNAMICALLY FRAGILE — NEVER CARTESIAN',
      crossHatching: `
        <polygon points="105,195 455,245 455,865 105,925" fill="url(#${uid}-hatch-dense)" stroke="none" />
        <polygon points="128,225 432,268 432,838 128,892" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <path d="M215,485 L345,485 L355,815 L205,815 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        ${crossHatchedSphereLines(625, 695, 56, uid)}
      `,
      contours: `
        <polygon points="105,195 455,245 455,865 105,925" stroke-width="3" />
        <polygon points="128,225 432,268 432,838 128,892" stroke-width="1.6" />
        <!-- Blank Mirror Mask Reflection on Left vs Hyper-Detailed Portrait Confronting It on Right -->
        <ellipse cx="275" cy="405" rx="44" ry="54" stroke-width="2.3" />
        <path d="M215,485 L345,485 L355,815 L205,815 Z" stroke-width="2.3" />
        ${generatePortraitContourLettering(uid, 'p26', 655, 425, 0.90, true, [
          'COMPOSITE & FRAGILE LOCUS',
          'THERMODYNAMICALLY COUPLED',
          'NO SIMPLE SUBSTANCE',
          'NON-INJECTIVE Φ⁻¹ PRIVACY',
          'FISHER LATTICE INTERIOR',
          'SUBSTRATE DEPENDENCE',
          'DISSIPATIVE FLOW',
          'RECURSIVE ARCHITECTURE',
          'ANTI-CARTESIAN VIEW',
          'METABOLIC VULNERABILITY',
          'g_{ij}(θ) METRIC',
          'PARTIAL ACCESS',
          'FINITE ENERGY',
          'Φ⁻¹ UNCOMPUTABLE'
        ])}
        <circle cx="625" cy="695" r="56" stroke-width="2.4" />
        ${focalFlareNode(625, 695, 4.8, uid, 36)}
      `,
      echoes: `
        <line x1="412" y1="485" x2="525" y2="485" stroke-width="1.3" stroke-dasharray="4 5" opacity="0.65" />
      `,
      callouts: [
        { tx: 788, ty: 785, ex: 718, ey: 785, px: 678, py: 725, label: 'COMPOSITE MANIFOLD', sublabel: 'non-injective Φ⁻¹ privacy', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M145,155 Q448,125 750,155', text: 'THE ANTI-SUBSTANTIALIST RECLASSIFICATION', size: 17, weight: 700 },
        { d: 'M155,305 L405,335', text: 'FEATURELESS MASK OF SUBSTANCE', size: 13, weight: 700 },
        { d: 'M135,985 Q448,955 760,985', text: 'PRIVACY ARISES FROM NON-INJECTIVE Φ⁻¹ — NOT AN INDESTRUCTIBLE ENTITY', size: 13.8, weight: 700 }
      ]
    },

    'mind-plate-27': {
      headerFormula: 'TOPOLOGICAL PATH-CONNECTEDNESS OF Z_S',
      footerAxiom: 'PERSPECTIVAL UNITY IS DYNAMIC CONTROL INTEGRATION — NOT A PARTLESS CUBE',
      crossHatching: `
        <path d="M485,405 C425,445 395,565 405,725 L325,845 L665,845 L635,545 C625,455 585,415 545,405 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        ${crossHatchedSphereLines(245, 345, 108, uid)}
        <polygon points="485,545 645,545 645,705 485,705" fill="url(#${uid}-hatch-dense)" stroke="none" />
        ${hatchBoxLines(485, 545, 160, 160, 9, true, 0.38)}
      `,
      contours: `
        ${detailedAnatomicalHead(535, 325, 1.38, 'left', uid, 'PATH-CONNECTED UNITY Z_S')}
        <path d="M485,405 C425,445 395,565 405,725 L325,845 L665,845 L635,545 C625,455 585,415 545,405" stroke-width="2.9" />
        <circle cx="245" cy="345" r="108" stroke-width="2.8" />
        <ellipse cx="245" cy="345" rx="108" ry="34" stroke-width="1.3" opacity="0.68" />
        ${focalFlareNode(245, 345, 6.0, uid, 44)}
        <polygon points="485,545 645,545 645,705 485,705" stroke-width="2.8" />
        <polygon points="485,545 545,495 705,495 645,545" stroke-width="2.4" />
        <polygon points="645,545 705,495 705,655 645,705" stroke-width="2.4" />
      `,
      echoes: `
        ${graduatedDialRing(245, 345, 134, 0, 360, 30, 6)}
      `,
      callouts: [
        { tx: 788, ty: 565, ex: 735, ey: 565, px: 705, py: 585, label: 'OPAQUE CUBE MYTH', sublabel: 'inert static substance', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M145,205 Q245,165 345,205', text: 'CONNECTED MANIFOLD Z_S', size: 14.5, weight: 700 },
        { d: 'M145,495 Q245,535 345,495', text: 'SINGLE CONTROL VERTEX', size: 13 },
        { d: 'M495,625 L635,625', text: 'INERT SUBSTANCE MYTH', size: 13.5, weight: 700 },
        { d: 'M155,955 Q448,925 740,955', text: 'UNIFIED EXPERIENCE FLOWS FROM ONE SHARED ACTION-SELECTION BOTTLENECK', size: 13.8, weight: 700 }
      ]
    },

    'mind-plate-28': {
      headerFormula: 'POPPERIAN FALSIFICATION GATES FC1–FC4',
      footerAxiom: 'RISK OF EMPIRICAL REFUTATION DISTINGUISHES SCIENCE FROM UNTESTABLE METAPHYSICS',
      crossHatching: `
        <polygon points="64,565 418,745 355,1055 64,1055" fill="url(#${uid}-hatch-fine)" stroke="none" />
        <polygon points="832,565 478,745 541,1055 832,1055" fill="url(#${uid}-hatch-accent)" stroke="none" />
        <polygon points="418,745 478,745 541,1055 355,1055" fill="url(#${uid}-hatch-dense)" stroke="none" />
        <rect x="64" y="135" width="768" height="430" fill="url(#${uid}-hatch-horiz)" opacity="0.32" />
      `,
      contours: `
        <line x1="64" y1="565" x2="832" y2="565" stroke-width="2.2" />
        <path d="M355,1055 L418,745 L115,565" stroke-width="2.8" />
        <path d="M541,1055 L478,745 L781,565" stroke-width="2.8" />
        ${detailedStandingFigure(448, 705, 0.72, uid, 'p28f', ['SEVERE TESTING', 'GATES FC1–FC4', 'CORROBORATION', 'REFUTATION RISK'])}
        <circle cx="565" cy="645" r="28" stroke-width="2.6" />
        <line x1="552" y1="632" x2="578" y2="658" stroke-width="2.2" />
        <line x1="315" y1="745" x2="315" y2="955" stroke-width="3" />
        <polygon points="315,765 235,765 212,785 235,805 315,805" stroke-width="2.2" />
        <polygon points="315,825 395,825 418,845 395,865 315,865" stroke-width="2.2" />
        <path d="M405,225 C405,158 502,155 505,218 C508,268 448,278 448,338" stroke-width="8" stroke-dasharray="4 11" />
        ${focalFlareNode(448, 382, 5.5, uid, 38)}
      `,
      echoes: `
        ${graduatedDialRing(448, 382, 165, 200, 340, 20, 4)}
      `,
      callouts: [
        { tx: 105, ty: 685, ex: 185, ey: 685, px: 255, py: 762, label: 'CORROBORATION GATE', sublabel: 'psychophysical JND matches g_ij', anchor: 'start' },
        { tx: 788, ty: 685, ex: 715, ey: 685, px: 595, py: 645, label: 'REFUTATION GATE', sublabel: 'invariance under ΔΦ falsifies', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M115,535 L395,535', text: 'CORROBORATED: g_{ij} PREDICTS JND', size: 13.5, weight: 700 },
        { d: 'M500,535 L785,535', text: 'REFUTED: INVARIANCE UNDER ΔΦ', size: 13.5, weight: 700 },
        { d: 'M145,455 Q275,415 385,455', text: 'FC1: LOSSLESS SELF-MODEL', size: 12.5 },
        { d: 'M510,455 Q620,415 750,455', text: 'FC2–FC4: BOTTLENECK TESTS', size: 12.5 },
        { d: 'M155,1015 L745,1015', text: 'TESTABLE SIGNATURES ACROSS CORTEX, PSYCHOPHYSICS & SYNTHETIC AI', size: 13.8, weight: 700 }
      ]
    },

    'mind-plate-29': {
      headerFormula: 'R(D) = ½ log₂(σ² / D)  ·  Δθ_JND ∝ √(σ² + D)',
      footerAxiom: 'CORTICAL DIMENSIONALITY BOTTLENECKS DIRECTLY GOVERN PERCEPTUAL RESOLUTION',
      crossHatching: `
        <path d="M448,255 C345,255 275,345 285,465 C295,565 355,615 448,615 Z" fill="url(#${uid}-hatch-cross)" stroke="none" />
        <path d="M448,255 C551,255 621,345 611,465 C601,565 541,615 448,615 Z" fill="url(#${uid}-hatch-dense)" stroke="none" />
        <polygon points="448,845 555,915 448,985 341,915" fill="url(#${uid}-hatch-accent)" stroke="none" />
        ${hatchBoxLines(135, 625, 625, 210, 13, false, 0.22)}
      `,
      contours: `
        ${generatePortraitContourLettering(uid, 'p29L', 185, 425, 0.72, false, [
          'VISUAL CROWDING LIMIT',
          'PERIPHERAL METAMERISM',
          'CORTICAL BOTTLENECK',
          'SCHWITZGEBEL ILLUSION',
          'SPATIAL COMPRESSION',
          'CAPACITY DEFICIT',
          'PROPOFOL DIM(Z) DROP',
          'PCI COMPLEXITY INDEX',
          'RATE-DISTORTION R(D)',
          'JND PROPORTIONALITY',
          'g_{θθ} = 1/(σ²+D)',
          'THERMAL LIMIT',
          'MASKING THRESHOLD',
          'Φ: Σ → Z'
        ])}
        ${generatePortraitContourLettering(uid, 'p29R', 711, 425, 0.72, true, [
          'RATE-DISTORTION CURVE',
          'SENSORY METAMERS',
          'FISHER RESOLUTION g_{θθ}',
          'IRREDUCIBLE NOISE D',
          'Δθ_JND ∝ √(σ² + D)',
          'PINSKER DISCRIMINATION',
          'DATA PROCESSING CAP',
          'BOTTLENECK WIDTH',
          'ANESTHETIC SILENCING',
          'EMPIRICAL SIGNATURE',
          'R(D) = ½ LOG₂',
          'GEODESIC GAIN',
          'EXPONENTIAL SHEDDING',
          'FC2–FC4 TEST'
        ])}
        <path d="M448,255 C345,255 275,345 285,465 C295,565 355,615 448,615" stroke-width="3" />
        <path d="M448,255 C551,255 621,345 611,465 C601,565 541,615 448,615" stroke-width="3" />
        <line x1="448" y1="255" x2="448" y2="615" stroke-width="2" stroke-dasharray="5 5" />
        <path d="M365,615 L425,735 L425,835 M531,615 L471,735 L471,835" stroke-width="2.6" />
        <circle cx="448" cy="765" r="24" stroke-width="2.2" />
        ${focalFlareNode(448, 765, 5.2, uid, 36)}
        <polygon points="448,845 555,915 448,985 341,915" stroke-width="2.4" />
      `,
      echoes: `
        <path d="M325,365 Q385,395 435,365 M315,435 Q385,465 435,435 M325,505 Q385,535 435,505" stroke-width="1.3" opacity="0.68" />
        <path d="M461,365 Q511,395 571,365 M461,435 Q511,465 581,435 M461,505 Q511,535 571,505" stroke-width="1.3" opacity="0.68" />
      `,
      callouts: [
        { tx: 785, ty: 885, ex: 665, ey: 885, px: 545, py: 915, label: 'FISHER SENSITIVITY', sublabel: 'g_{θθ} = 1 / (σ² + D)', anchor: 'end' }
      ],
      ribbons: [
        { d: 'M155,195 Q448,145 740,195', text: 'THE NEURAL COMPRESSION BOTTLENECK', size: 17.5, weight: 700 },
        { d: 'M145,1035 L750,1035', text: 'TIGHTENING BIT RATE WIDENS JND CONTOURS VIA g_{θθ} = 1/(σ² + D)', size: 13.8, weight: 700 }
      ]
    },

    'mind-plate-30': {
      headerFormula: 'THEOREMS 1–3 SYNTHESIS · INFORMATION GEOMETRY OF EXPERIENCE',
      footerAxiom: 'NOT AN UNSOLVABLE MYSTERY — A FALSIFIABLE GEOMETRY OF BOUNDED SELF-COMPRESSION',
      crossHatching: `
        <polygon points="448,155 685,255 775,515 675,785 448,895 220,785 120,515 210,255" fill="url(#${uid}-hatch-fine)" stroke="none" opacity="0.46" />
        <polygon points="448,515 210,255 448,155" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.42" />
        <polygon points="448,515 685,255 775,515" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.42" />
        <polygon points="448,515 675,785 448,895" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.42" />
        <polygon points="448,515 220,785 120,515" fill="url(#${uid}-hatch-accent)" stroke="none" opacity="0.42" />
        <rect x="64" y="965" width="768" height="125" fill="url(#${uid}-hatch-horiz)" opacity="0.62" />
      `,
      contours: `
        ${detailedStandingFigure(448, 565, 0.96, uid, 'p30f', ['EXPERIENCE GEOMETRY', 'THEOREM 1 & 2', 'PULLBACK g_S = ι* g_U', 'POPPERIAN FC1–FC4'])}
        <polygon points="448,155 685,255 775,515 675,785 448,895 220,785 120,515 210,255" stroke-width="2.4" />
        <line x1="210" y1="255" x2="675" y2="785" stroke-width="1.5" />
        <line x1="685" y1="255" x2="220" y2="785" stroke-width="1.5" />
        <line x1="120" y1="515" x2="775" y2="515" stroke-width="1.5" />
        <line x1="448" y1="155" x2="448" y2="895" stroke-width="1.5" />
        ${[
          [448, 155], [685, 255], [775, 515], [675, 785],
          [448, 895], [220, 785], [120, 515], [210, 255]
        ]
          .map(([x, y]) => `${focalFlareNode(x, y, 5.5, uid, 26)}<circle cx="${x}" cy="${y}" r="16" stroke-width="1.3" />`)
          .join('')}
        <path d="M64,965 Q448,935 832,965" stroke-width="2" />
      `,
      echoes: `
        ${graduatedDialRing(448, 515, 365, 0, 360, 15, 3)}
        <ellipse cx="448" cy="515" rx="235" ry="285" stroke-width="1.1" stroke-dasharray="4 6" opacity="0.52" />
      `,
      ribbons: [
        { d: 'M165,205 Q448,125 730,205', text: 'THE INFORMATION GEOMETRY OF EXPERIENCE', size: 17, weight: 700 },
        { d: 'M145,425 Q285,395 365,435', text: 'THEOREM 1: NO LOSSLESS SELF', size: 13 },
        { d: 'M530,435 Q610,395 750,425', text: 'THEOREM 2: NON-INVERTIBLE Φ', size: 13 },
        { d: 'M155,665 Q285,695 365,655', text: 'THEOREM 3: PULLBACK g_S', size: 13 },
        { d: 'M530,655 Q610,695 740,665', text: 'POPPERIAN GATES FC1–FC4', size: 13 },
        { d: 'M145,1015 Q448,985 750,1015', text: 'DISSOLVING THE HARD PROBLEM INTO MEASURABLE SCIENCE', size: 14.5, weight: 700 }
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
