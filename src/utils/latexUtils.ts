/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Unified LaTeX rendering helpers for Paper 17:
 * - KaTeX HTML+MathML rendering for React views
 * - Standalone MathML rendering for self-contained HTML exports
 * - Pure Unicode + sub/sup conversion for direct A4 jsPDF typography
 */

import katex from 'katex';

export function escapeHtmlBasic(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderKatexString(
  expr: string,
  displayMode: boolean,
  output: 'htmlAndMathml' | 'mathml' | 'html' = 'htmlAndMathml'
): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      output
    });
  } catch {
    return `<code>${escapeHtmlBasic(expr)}</code>`;
  }
}

const UNICODE_SUB_REV: Record<string, string> = {
  '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
  '₊': '+', '₋': '-', 'ᵢ': 'i'
};
const UNICODE_SUP_REV: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁺': '+', '⁻': '-', 'ⁿ': 'n', 'ʳ': 'r', 'ⁱ': 'i', 'ʲ': 'j', 'ᶜ': 'c'
};

const UNICODE_TO_LATEX_SYMBOL: Array<[RegExp, string]> = [
  [/∃\u0338/g, '\\nexists '],
  [/∄/g, '\\nexists '],
  [/∃/g, '\\exists '],
  [/∀/g, '\\forall '],
  [/¬/g, '\\neg '],
  [/∧/g, '\\land '],
  [/∨/g, '\\lor '],
  [/⊥/g, '\\perp '],
  [/∅/g, '\\emptyset '],
  [/∈/g, '\\in '],
  [/∉/g, '\\notin '],
  [/⊂/g, '\\subset '],
  [/⊆/g, '\\subseteq '],
  [/⊃/g, '\\supset '],
  [/↪/g, '\\hookrightarrow '],
  [/⇒/g, '\\implies '],
  [/→/g, '\\to '],
  [/←/g, '\\leftarrow '],
  [/↔/g, '\\leftrightarrow '],
  [/⇔/g, '\\iff '],
  [/≥/g, '\\ge '],
  [/≤/g, '\\le '],
  [/≫/g, '\\gg '],
  [/≪/g, '\\ll '],
  [/≠/g, '\\neq '],
  [/≈/g, '\\approx '],
  [/≅/g, '\\cong '],
  [/∼/g, '\\sim '],
  [/∝/g, '\\propto '],
  [/≡/g, '\\equiv '],
  [/⟨/g, '\\langle '],
  [/⟩/g, '\\rangle '],
  [/∞/g, '\\infty '],
  [/∂/g, '\\partial '],
  [/∇/g, '\\nabla '],
  [/∫/g, '\\int '],
  [/∑/g, '\\sum '],
  [/∏/g, '\\prod '],
  [/×/g, '\\times '],
  [/·/g, '\\cdot '],
  [/±/g, '\\pm '],
  [/⊕/g, '\\oplus '],
  [/∥|‖/g, '\\parallel '],
  [/½/g, '\\frac{1}{2} '],
  [/−/g, '-'],
  [/–/g, '\\text{--}'],
  [/Σ/g, '\\Sigma '],
  [/Φ/g, '\\Phi '],
  [/Δ/g, '\\Delta '],
  [/Γ/g, '\\Gamma '],
  [/Θ/g, '\\Theta '],
  [/Λ/g, '\\Lambda '],
  [/Ω/g, '\\Omega '],
  [/Π/g, '\\Pi '],
  [/Ψ/g, '\\Psi '],
  [/α/g, '\\alpha '],
  [/β/g, '\\beta '],
  [/γ/g, '\\gamma '],
  [/δ/g, '\\delta '],
  [/ε/g, '\\varepsilon '],
  [/ϵ/g, '\\epsilon '],
  [/η/g, '\\eta '],
  [/θ/g, '\\theta '],
  [/ι/g, '\\iota '],
  [/κ/g, '\\kappa '],
  [/λ/g, '\\lambda '],
  [/μ/g, '\\mu '],
  [/ν/g, '\\nu '],
  [/ξ/g, '\\xi '],
  [/π/g, '\\pi '],
  [/ρ/g, '\\rho '],
  [/σ/g, '\\sigma '],
  [/τ/g, '\\tau '],
  [/φ/g, '\\varphi '],
  [/χ/g, '\\chi '],
  [/ψ/g, '\\psi '],
  [/ω/g, '\\omega ']
];

/**
 * Converts HTML-encoded unicode equations (`eq.unicodeHtml`) into valid KaTeX LaTeX.
 */
export function unicodeHtmlToLatex(unicodeHtml: string): string {
  let s = unicodeHtml
    .replace(/<sup>(.*?)<\/sup>/gi, (_, inner) => `^{${inner}}`)
    .replace(/<sub>(.*?)<\/sub>/gi, (_, inner) => `_{${inner}}`)
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, '\\; ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/√det\(([^)]+)\)/g, '\\sqrt{\\det($1)}')
    .replace(/√\(([^)]+)\)/g, '\\sqrt{$1}')
    .replace(/√([A-Za-z0-9_^{}]+)/g, '\\sqrt{$1}')
    .replace(/[₀₁₂₃₄₅₆₇₈₉₊₋ᵢ]+/g, (run) => `_{${[...run].map((c) => UNICODE_SUB_REV[c] ?? c).join('')}}`)
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿʳⁱʲᶜ]+/g, (run) => `^{${[...run].map((c) => UNICODE_SUP_REV[c] ?? c).join('')}}`);

  for (const [re, tex] of UNICODE_TO_LATEX_SYMBOL) {
    s = s.replace(re, tex);
  }

  // Wrap known plain English words inside mathematical display strings
  s = s
    .replace(/\b(cannot generate|acts strictly as a narrowing valve|for all|and|or|in)\b/g, (m) => `\\text{ ${m} }`)
    .replace(/\b(state|Dec|log|ln|min|inf|lim|det|dim|avg|eff|gen|soma|micro|bio|diss|erase|aperture|task|extra|phenom|access|agg|comp|threshold)\b/g, (m) => `\\mathrm{${m}}`)
    .replace(/\\I_\\infty/g, '\\mathcal{I}_\\infty')
    .replace(/(^|\s)I_\\infty/g, '$1\\mathcal{I}_\\infty')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return s;
}

/**
 * Converts inline or display LaTeX inside prose strings (`$...$`, `$$...$$`) into clean BMP
 * Unicode + `{sub}/{sup}` expressions that `parseMathSegments` in `formatMathUnicode.ts` renders cleanly.
 */
export function latexExprToReadableMath(expr: string): string {
  let s = expr.trim();

  // Unwrap \frac{a}{b} (iteratively for simple nested braces)
  for (let pass = 0; pass < 3; pass++) {
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, num: string, den: string) => {
      if (num.trim() === '1' && den.trim() === '2') return '½';
      return `${num.trim()}/${den.trim()}`;
    });
  }

  // Handle accents / sqrt / text wrappers
  s = s
    .replace(/\\hat\{\\Pi\}/g, 'Π̂')
    .replace(/\\hat\{([^{}]+)\}/g, '$1')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
    .replace(/\\(?:text|mathrm|mathbf|mathit|operatorname)\{([^{}]*)\}/g, '$1')
    .replace(/\\mathcal\{I\}/g, 'I')
    .replace(/\\mathcal\{([^{}]*)\}/g, '$1')
    .replace(/\\mathbb\{R\}/g, 'ℝ')
    .replace(/\\mathbb\{([^{}]*)\}/g, '$1');

  const TEX_CMD_MAP: Array<[RegExp, string]> = [
    [/\\hookrightarrow(?![A-Za-z])/g, '↪'],
    [/\\leftrightarrow(?![A-Za-z])/g, '↔'],
    [/\\longrightarrow(?![A-Za-z])/g, '→'],
    [/\\Rightarrow(?![A-Za-z])/g, '⇒'],
    [/\\rightarrow(?![A-Za-z])/g, '→'],
    [/\\leftarrow(?![A-Za-z])/g, '←'],
    [/\\implies(?![A-Za-z])/g, '⇒'],
    [/\\iff(?![A-Za-z])/g, '⇔'],
    [/\\to(?![A-Za-z])/g, '→'],
    [/\\langle(?![A-Za-z])/g, '⟨'],
    [/\\rangle(?![A-Za-z])/g, '⟩'],
    [/\\parallel(?![A-Za-z])/g, '∥'],
    [/\\partial(?![A-Za-z])/g, '∂'],
    [/\\nexists(?![A-Za-z])/g, '∄'],
    [/\\exists(?![A-Za-z])/g, '∃'],
    [/\\forall(?![A-Za-z])/g, '∀'],
    [/\\approx(?![A-Za-z])/g, '≈'],
    [/\\propto(?![A-Za-z])/g, '∝'],
    [/\\infty(?![A-Za-z])/g, '∞'],
    [/\\equiv(?![A-Za-z])/g, '≡'],
    [/\\cong(?![A-Za-z])/g, '≅'],
    [/\\sim(?![A-Za-z])/g, '∼'],
    [/\\oplus(?![A-Za-z])/g, '⊕'],
    [/\\times(?![A-Za-z])/g, '×'],
    [/\\cdot(?![A-Za-z])/g, '·'],
    [/\\circ(?![A-Za-z])/g, '∘'],
    [/\\perp(?![A-Za-z])/g, '⊥'],
    [/\\land(?![A-Za-z])/g, '∧'],
    [/\\lor(?![A-Za-z])/g, '∨'],
    [/\\neg(?![A-Za-z])/g, '¬'],
    [/\\neq(?![A-Za-z])/g, '≠'],
    [/\\geq(?![A-Za-z])/g, '≥'],
    [/\\leq(?![A-Za-z])/g, '≤'],
    [/\\ge(?![A-Za-z])/g, '≥'],
    [/\\le(?![A-Za-z])/g, '≤'],
    [/\\gg(?![A-Za-z])/g, '≫'],
    [/\\ll(?![A-Za-z])/g, '≪'],
    [/\\notin(?![A-Za-z])/g, '∉'],
    [/\\subseteq(?![A-Za-z])/g, '⊆'],
    [/\\subset(?![A-Za-z])/g, '⊂'],
    [/\\supset(?![A-Za-z])/g, '⊃'],
    [/\\setminus(?![A-Za-z])/g, '\\'],
    [/\\nabla(?![A-Za-z])/g, '∇'],
    [/\\empty(?:set)?(?![A-Za-z])/g, '∅'],
    [/\\quad(?![A-Za-z])/g, '  '],
    [/\\qquad(?![A-Za-z])/g, '   '],
    [/\\mid(?![A-Za-z])/g, '|'],
    [/\\in(?![A-Za-z])/g, '∈'],
    [/\\dots(?![A-Za-z])/g, '…'],
    [/\\cdots(?![A-Za-z])/g, '⋯'],
    [/\\ldots(?![A-Za-z])/g, '…'],
    [/\\pm(?![A-Za-z])/g, '±'],
    [/\\int(?![A-Za-z])/g, '∫'],
    [/\\sum(?![A-Za-z])/g, '∑'],
    [/\\prod(?![A-Za-z])/g, '∏'],
    [/\\Sigma(?![A-Za-z])/g, 'Σ'],
    [/\\Phi(?![A-Za-z])/g, 'Φ'],
    [/\\Delta(?![A-Za-z])/g, 'Δ'],
    [/\\Gamma(?![A-Za-z])/g, 'Γ'],
    [/\\Theta(?![A-Za-z])/g, 'Θ'],
    [/\\Lambda(?![A-Za-z])/g, 'Λ'],
    [/\\Omega(?![A-Za-z])/g, 'Ω'],
    [/\\Pi(?![A-Za-z])/g, 'Π'],
    [/\\Psi(?![A-Za-z])/g, 'Ψ'],
    [/\\alpha(?![A-Za-z])/g, 'α'],
    [/\\beta(?![A-Za-z])/g, 'β'],
    [/\\gamma(?![A-Za-z])/g, 'γ'],
    [/\\delta(?![A-Za-z])/g, 'δ'],
    [/\\varepsilon(?![A-Za-z])/g, 'ε'],
    [/\\epsilon(?![A-Za-z])/g, 'ϵ'],
    [/\\eta(?![A-Za-z])/g, 'η'],
    [/\\theta(?![A-Za-z])/g, 'θ'],
    [/\\iota(?![A-Za-z])/g, 'ι'],
    [/\\kappa(?![A-Za-z])/g, 'κ'],
    [/\\lambda(?![A-Za-z])/g, 'λ'],
    [/\\mu(?![A-Za-z])/g, 'μ'],
    [/\\nu(?![A-Za-z])/g, 'ν'],
    [/\\xi(?![A-Za-z])/g, 'ξ'],
    [/\\pi(?![A-Za-z])/g, 'π'],
    [/\\rho(?![A-Za-z])/g, 'ρ'],
    [/\\sigma(?![A-Za-z])/g, 'σ'],
    [/\\tau(?![A-Za-z])/g, 'τ'],
    [/\\varphi(?![A-Za-z])/g, 'φ'],
    [/\\phi(?![A-Za-z])/g, 'φ'],
    [/\\chi(?![A-Za-z])/g, 'χ'],
    [/\\psi(?![A-Za-z])/g, 'ψ'],
    [/\\omega(?![A-Za-z])/g, 'ω'],
    [/\\ln(?![A-Za-z])/g, 'ln'],
    [/\\log(?![A-Za-z])/g, 'log'],
    [/\\exp(?![A-Za-z])/g, 'exp'],
    [/\\min(?![A-Za-z])/g, 'min'],
    [/\\max(?![A-Za-z])/g, 'max'],
    [/\\inf(?![A-Za-z])/g, 'inf'],
    [/\\sup(?![A-Za-z])/g, 'sup'],
    [/\\lim(?![A-Za-z])/g, 'lim'],
    [/\\dim(?![A-Za-z])/g, 'dim'],
    [/\\det(?![A-Za-z])/g, 'det'],
    [/\\hbar(?![A-Za-z])/g, 'ħ'],
    [/\\text–/g, '–'],
    [/\\text—/g, '—']
  ];

  for (const [re, rep] of TEX_CMD_MAP) {
    s = s.replace(re, rep);
  }

  s = s
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}')
    .replace(/\\,/g, ' ')
    .replace(/\\;/g, ' ')
    .replace(/\\:/g, ' ')
    .replace(/\\!/g, '')
    .replace(/\\text([A-Za-z0-9–-]+)/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  // Clean trailing spaces right after symbol tokens before punctuation/subscripts
  s = s.replace(/([ΣΦΔΓΘΛΩΠΨαβγδεϵηθικλμνξπρστυφχψω])\s+([_^,.;:)\]])/g, '$1$2');
  return s;
}

/**
 * Replaces `$$...$$` and `$...$` blocks inside prose with readable Unicode math for jsPDF output.
 */
export function latexProseToReadableMath(raw: string): string {
  if (!raw || !raw.includes('$')) return raw;
  return raw
    .replace(/\$\$([^$]+)\$\$/g, (_, inner: string) => latexExprToReadableMath(inner))
    .replace(/\$([^$\n]+)\$/g, (_, inner: string) => latexExprToReadableMath(inner));
}

function renderNonBoldHtmlTokens(
  raw: string,
  katexOutput: 'htmlAndMathml' | 'mathml' | 'html'
): string {
  // Split display math $$...$$, inline math $...$, and inline code `...`
  const tokenSplit = raw.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|`[^`]+`)/g);
  return tokenSplit
    .map((seg) => {
      if (!seg) return '';
      if (seg.startsWith('$$') && seg.endsWith('$$') && seg.length >= 4) {
        return `<div class="katex-block">${renderKatexString(seg.slice(2, -2), true, katexOutput)}</div>`;
      }
      if (seg.startsWith('$') && seg.endsWith('$') && seg.length >= 2) {
        return renderKatexString(seg.slice(1, -1), false, katexOutput);
      }
      if (seg.startsWith('`') && seg.endsWith('`') && seg.length >= 2) {
        return `<code>${escapeHtmlBasic(seg.slice(1, -1))}</code>`;
      }
      const italicSplit = seg.split(/(\*(?!\s)[^*\n]+?(?<!\s)\*)/g);
      return italicSplit
        .map((itSeg, k) => {
          if (!itSeg) return '';
          if (k % 2 === 1) return `<em>${escapeHtmlBasic(itSeg.slice(1, -1))}</em>`;
          return escapeHtmlBasic(itSeg);
        })
        .join('');
    })
    .join('');
}

export function renderInlineProseHtmlWithKatex(
  raw: string,
  katexOutput: 'htmlAndMathml' | 'mathml' | 'html' = 'mathml'
): string {
  const boldSplit = raw.split(/(\*\*[^\n]+?\*\*)/g);
  return boldSplit
    .map((bSeg, j) => {
      if (!bSeg) return '';
      if (j % 2 === 1) {
        return `<strong>${renderNonBoldHtmlTokens(bSeg.slice(2, -2), katexOutput)}</strong>`;
      }
      return renderNonBoldHtmlTokens(bSeg, katexOutput);
    })
    .join('');
}
