/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Full-Page A4 Scientific & Philosophical Illustration Component for Paper 17:
 * "Consciousness as a Thermodynamic Compression Artifact"
 *
 * Renders all 30 white ink detailed portrait plates across the 7 preserved
 * monograph grounds (#3D0720, #40353C, #1E1F36, #01010F, #4C1E06, #1B2118, #212629)
 * infused 1-to-1 with all 30 unique dark muted shades, detailed anatomical faces,
 * intaglio cross-hatching, Paper 15/16 geometric schematics, and contour lettering.
 */

import React from 'react';
import {
  MIND_PLATES_META,
  type MindPlateMetaSpec,
  type MindSeriesKey
} from '../types/mindCompressionPaperFigures';
import { formatSvgMathMarkup } from '../utils/formatMathUnicode';

export { MIND_PLATES_META, type MindPlateMetaSpec, type MindSeriesKey };

export interface MindPlateSpec extends MindPlateMetaSpec {
  imagePath: string;
}

export const MIND_PLATES: MindPlateSpec[] = MIND_PLATES_META.map((meta) => ({
  ...meta,
  imagePath: ''
}));

export const MindPlateCard: React.FC<{ plate: MindPlateSpec }> = ({ plate }) => {
  return (
    <figure
      className="my-10 p-6 sm:p-8 text-[#FAF8F4]"
      style={{
        backgroundColor: plate.bgHex,
        borderColor: plate.accentHex,
        borderWidth: '1px',
        borderStyle: 'solid'
      }}
    >
      <div
        className="pb-3 mb-5 border-b flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
        style={{ borderColor: plate.accentHex }}
      >
        <span className="text-[#FAF8F4] tracking-wide">
          {plate.plateNumber} · Chapter {plate.anchorChapter} ({plate.anchorSection})
        </span>
        <span className="text-[#E6ECF5]/85">
          Ground: {plate.groundName} ({plate.bgHex}) · {plate.hueGroup}: {plate.shadeName} ({plate.shadeHex}) · Accent: {plate.accentShadeName} ({plate.accentHex})
        </span>
      </div>

      {plate.svgMarkup ? (
        <div
          className="mx-auto w-full max-w-[620px] aspect-[210/297] overflow-hidden flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
          style={{
            backgroundColor: plate.bgHex,
            borderColor: plate.accentHex,
            borderWidth: '1px',
            borderStyle: 'solid'
          }}
          dangerouslySetInnerHTML={{ __html: formatSvgMathMarkup(plate.svgMarkup) }}
        />
      ) : (
        <div
          className="mx-auto w-full max-w-[620px] aspect-[210/297] flex flex-col items-center justify-center p-8 text-center"
          style={{
            backgroundColor: plate.bgHex,
            borderColor: plate.accentHex,
            borderWidth: '1px',
            borderStyle: 'solid'
          }}
        >
          <span className="font-mono text-xs text-[#FAF8F4]">{plate.plateNumber}</span>
          <span className="font-['Playfair_Display'] text-lg text-[#FAF8F4] mt-2 font-normal">{plate.title}</span>
        </div>
      )}

      <figcaption
        className="mt-6 pt-4 border-t space-y-2"
        style={{ borderColor: plate.accentHex }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="font-['Playfair_Display'] text-lg text-[#FAF8F4] font-normal">
            {plate.title}
          </div>
          <span className="font-mono text-[11px] text-[#E6ECF5]/75">
            {plate.series}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[#E8EEF8]">
          {plate.caption}
        </p>
        <p className="font-mono text-[11px] text-[#DCE8FF]/75">
          Layered accent spectrum: {plate.layeredShades.join(' · ')}
        </p>
      </figcaption>
    </figure>
  );
};
