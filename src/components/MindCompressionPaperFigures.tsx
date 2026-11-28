/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Full-Page A4 Scientific & Philosophical Illustration Component for Paper 17:
 * "The Eternal Conscious Space: An Information-Geometric Theory of Body-Independent
 *  Awareness, Aggregate Sets, and Trans-Dimensional Experience"
 *
 * Renders all 12 curated dark-ground plates (Plates I-XII) across the 7 preserved
 * monograph grounds (#3D0720, #40353C, #1E1F36, #01010F, #4C1E06, #1B2118, #212629),
 * uniting 6 custom-illustrated JPEGs (Plates I-VI) and 6 vector portrait-and-metric plates
 * (Plates VII-XII) in Paper 15/16 anatomical engraving grammar with KaTeX captions.
 */

import React, { useState } from 'react';
import {
  MIND_PLATES_META,
  type MindPlateMetaSpec,
  type MindSeriesKey
} from '../types/mindCompressionPaperFigures';
import { formatSvgMathMarkup } from '../utils/formatMathUnicode';
import { renderInlineProseWithLatex } from './MathDisplay';
import plate01Img from '../assets/images/mind_p01_eternal_space_1795896233410.jpg';
import plate02Img from '../assets/images/mind_p02_fisher_manifold_1795896235291.jpg';
import plate03Img from '../assets/images/mind_p03_somatic_aperture_1795896235442.jpg';
import plate04Img from '../assets/images/mind_p04_atomic_aggregate_1795896236316.jpg';
import plate05Img from '../assets/images/mind_p05_eternal_witness_1795896238169.jpg';
import plate06Img from '../assets/images/mind_p06_chiral_synthesis_1795896238728.jpg';

export { MIND_PLATES_META, type MindPlateMetaSpec, type MindSeriesKey };

const PLATE_IMAGE_BY_FILE: Record<string, string> = {
  'mind_p01_eternal_space_1795896233410.jpg': plate01Img,
  'mind_p02_fisher_manifold_1795896235291.jpg': plate02Img,
  'mind_p03_somatic_aperture_1795896235442.jpg': plate03Img,
  'mind_p04_atomic_aggregate_1795896236316.jpg': plate04Img,
  'mind_p05_eternal_witness_1795896238169.jpg': plate05Img,
  'mind_p06_chiral_synthesis_1795896238728.jpg': plate06Img
};

export interface MindPlateSpec extends MindPlateMetaSpec {
  imagePath: string;
}

export const MIND_PLATES: MindPlateSpec[] = MIND_PLATES_META.map((meta) => ({
  ...meta,
  imagePath: meta.imageFile ? (PLATE_IMAGE_BY_FILE[meta.imageFile] ?? '') : ''
}));

export const MindPlateCard: React.FC<{ plate: MindPlateSpec }> = ({ plate }) => {
  const [imgFailed, setImgFailed] = useState(false);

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
          {plate.series}
        </span>
      </div>

      {plate.imagePath && !imgFailed ? (
        <div
          className="mx-auto w-full max-w-[620px] aspect-[210/297] overflow-hidden flex items-center justify-center"
          style={{
            backgroundColor: plate.bgHex,
            borderColor: plate.accentHex,
            borderWidth: '1px',
            borderStyle: 'solid'
          }}
        >
          <img
            src={plate.imagePath}
            alt={`${plate.plateNumber}: ${plate.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain"
          />
        </div>
      ) : plate.svgMarkup ? (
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
          <span className="font-['Playfair_Display'] text-lg text-[#FAF8F4] mt-2 font-normal">
            {renderInlineProseWithLatex(plate.title)}
          </span>
        </div>
      )}

      <figcaption
        className="mt-6 pt-4 border-t space-y-2"
        style={{ borderColor: plate.accentHex }}
      >
        <div className="font-['Playfair_Display'] text-lg text-[#FAF8F4] font-normal">
          {renderInlineProseWithLatex(plate.title)}
        </div>
        <p className="text-sm leading-relaxed text-[#E8EEF8]">
          {renderInlineProseWithLatex(plate.caption)}
        </p>
      </figcaption>
    </figure>
  );
};
