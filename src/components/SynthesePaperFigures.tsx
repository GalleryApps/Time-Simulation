/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Argument-Carrying Programmatic Scientific Vector Figures for the Split Paper 15 Programme:
 * - Paper I (Synthese): Figures 1–2
 * - Paper II (Formal & Physical Apparatus): Figures 3–6
 * - Paper III (Experimental-Design Note): Figures 7–8
 *
 * Zero AI-generated raster images; strictly deterministic programmatic SVG diagrams
 * matching Springer Nature transparency and technical-illustration guidelines.
 */

import React, { useState } from 'react';
import { formatSvgMathMarkup } from '../utils/formatMathUnicode';
import { SYNTHESE_FIGURES, type SyntheseFigureSpec } from '../types/synthesePaperFigures';

export { SYNTHESE_FIGURES, type SyntheseFigureSpec };

// Strictly empty: zero generative AI raster images are used in any manuscript figure.
export const SYNTHESE_FIGURE_PLATE_IMAGES: Record<
  string,
  { imagePath: string; cropDeckledEdge?: boolean }
> = {};

export interface SynthesePlateSpec {
  id: string;
  plateNumber: string;
  anchorChapter: number;
  title: string;
  imagePath: string;
  cropDeckledEdge?: boolean;
  caption: string;
}

export const SYNTHESE_PLATES: SynthesePlateSpec[] = [];

export const SynthesePlateCard: React.FC<{ plate: SynthesePlateSpec }> = ({ plate }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <figure className="my-10 bg-[#08182E] text-[#F0F6FA] border border-[#51677B]/60 p-5 sm:p-8 shadow-lg">
      <div className="pb-3 mb-5 border-b border-[#51677B]/50 flex items-center justify-between gap-4 text-xs font-mono">
        <span className="text-[#E5EFF5] tracking-widest uppercase">
          {plate.plateNumber} · Chapter {plate.anchorChapter}
        </span>
        <span className="text-[#87B9B2] tracking-wider uppercase">
          Programmatic Vector Schematic
        </span>
      </div>

      {!imgError ? (
        <div className="w-full aspect-[210/297] bg-[#08182E] overflow-hidden flex items-center justify-center">
          <img
            src={plate.imagePath}
            alt={plate.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-contain bg-[#08182E] ${
              plate.cropDeckledEdge ? 'scale-[1.04]' : ''
            }`}
          />
        </div>
      ) : (
        <div className="aspect-[210/297] w-full border border-[#51677B]/60 bg-[#0B203B] flex flex-col items-center justify-center p-8 text-center">
          <span className="font-mono text-xs text-[#87B9B2]">{plate.plateNumber}</span>
          <span className="font-['Playfair_Display'] text-lg text-[#F0F6FA] mt-2 font-normal">{plate.title}</span>
        </div>
      )}

      <figcaption className="mt-5 pt-4 border-t border-[#51677B]/50 space-y-1.5">
        <div className="font-['Playfair_Display'] text-lg text-[#F0F6FA] font-normal">
          {plate.title}
        </div>
        <p className="text-sm leading-relaxed text-[#BFD0DA]">
          {plate.caption}
        </p>
      </figcaption>
    </figure>
  );
};

export const SyntheseFigureCard: React.FC<{ fig: SyntheseFigureSpec }> = ({ fig }) => {
  const formattedSvg = formatSvgMathMarkup(fig.svgMarkup);
  const isLightScientific = fig.theme === 'light-scientific';

  if (isLightScientific) {
    return (
      <figure className="my-10 bg-[#FFFFFF] text-[#000000] border border-[#14335A]/35 p-5 sm:p-8 shadow-sm">
        <div className="pb-3 mb-5 border-b border-[#000000]/20 flex items-center justify-between gap-4 text-xs font-mono">
          <span className="text-[#14335A] font-semibold tracking-widest uppercase tabular-nums">
            {fig.figureNumber} · {fig.anchorChapter === 0 ? 'Abstract' : `Chapter ${fig.anchorChapter}`}
          </span>
          <span className="text-[#0F294A] tracking-wider uppercase">
            Scientific Vector Schematic
          </span>
        </div>

        <div
          className="w-full aspect-[210/297] bg-[#FFFFFF] overflow-hidden [&>svg]:w-full [&>svg]:h-full [&>svg]:block"
          dangerouslySetInnerHTML={{ __html: formattedSvg }}
        />

        <figcaption className="mt-5 pt-4 border-t border-[#14335A]/25 space-y-1.5">
          <div className="font-['Playfair_Display'] text-lg text-[#000000] font-normal">
            {fig.title}
          </div>
          <p className="text-sm leading-relaxed text-[#1E293B]">
            {fig.caption}
          </p>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="my-10 bg-[#08182E] text-[#F0F6FA] border border-[#51677B]/60 p-5 sm:p-8 shadow-lg">
      <div className="pb-3 mb-5 border-b border-[#51677B]/50 flex items-center justify-between gap-4 text-xs font-mono">
        <span className="text-[#E5EFF5] tracking-widest uppercase tabular-nums">
          {fig.figureNumber} · {fig.anchorChapter === 0 ? 'Abstract' : `Chapter ${fig.anchorChapter}`}
        </span>
        <span className="text-[#87B9B2] tracking-wider uppercase">
          Programmatic Vector Schematic
        </span>
      </div>

      <div
        className="w-full aspect-[210/297] bg-[#08182E] overflow-hidden [&>svg]:w-full [&>svg]:h-full [&>svg]:block"
        dangerouslySetInnerHTML={{ __html: formattedSvg }}
      />

      <figcaption className="mt-5 pt-4 border-t border-[#51677B]/50 space-y-1.5">
        <div className="font-['Playfair_Display'] text-lg text-[#F0F6FA] font-normal">
          {fig.title}
        </div>
        <p className="text-sm leading-relaxed text-[#BFD0DA]">
          {fig.caption}
        </p>
      </figcaption>
    </figure>
  );
};
