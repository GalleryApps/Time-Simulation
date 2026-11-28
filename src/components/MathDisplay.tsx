import React, { useMemo } from 'react';
import katex from 'katex';

interface MathDisplayProps {
  math: string;
  block?: boolean;
  className?: string;
}

export const MathDisplay: React.FC<MathDisplayProps> = React.memo(({ math, block = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        output: 'htmlAndMathml',
      });
    } catch {
      return `<code class="font-mono text-xs text-amber-400">${math}</code>`;
    }
  }, [math, block]);

  if (block) {
    return (
      <div
        className={`my-2 overflow-x-auto py-1 ${className || 'text-current'}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={`inline-block align-baseline px-0.5 ${className || 'text-current'}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

function renderNonBoldProseNodes(text: string, nextKey: () => number): React.ReactNode[] {
  const tokenSplit = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|`[^`]+`)/g);
  const nodes: React.ReactNode[] = [];
  for (let i = 0; i < tokenSplit.length; i++) {
    const seg = tokenSplit[i];
    if (!seg) continue;
    if (seg.startsWith('$$') && seg.endsWith('$$') && seg.length >= 4) {
      nodes.push(<MathDisplay key={nextKey()} math={seg.slice(2, -2)} block />);
      continue;
    }
    if (seg.startsWith('$') && seg.endsWith('$') && seg.length >= 2) {
      nodes.push(<MathDisplay key={nextKey()} math={seg.slice(1, -1)} />);
      continue;
    }
    if (seg.startsWith('`') && seg.endsWith('`') && seg.length >= 2) {
      nodes.push(
        <code
          key={nextKey()}
          className="font-mono text-[0.86em] px-1 py-0.5 bg-[#FAF6EC] dark:bg-[#062429] border border-[#E2D6C1] dark:border-[#186876]/40 text-[#11505C] dark:text-[#6CB2BD]"
        >
          {seg.slice(1, -1)}
        </code>
      );
      continue;
    }
    const italicSplit = seg.split(/(\*(?!\s)[^*\n]+?(?<!\s)\*)/g);
    for (let k = 0; k < italicSplit.length; k++) {
      const itSeg = italicSplit[k];
      if (!itSeg) continue;
      if (k % 2 === 1) {
        nodes.push(<em key={nextKey()}>{renderNonBoldProseNodes(itSeg.slice(1, -1), nextKey)}</em>);
      } else {
        nodes.push(<React.Fragment key={nextKey()}>{itSeg}</React.Fragment>);
      }
    }
  }
  return nodes;
}

export function renderInlineProseWithLatex(text: string): React.ReactNode[] {
  let keyCounter = 0;
  const nextKey = () => keyCounter++;
  const boldSplit = text.split(/(\*\*[^\n]+?\*\*)/g);
  const nodes: React.ReactNode[] = [];
  for (let j = 0; j < boldSplit.length; j++) {
    const bSeg = boldSplit[j];
    if (!bSeg) continue;
    if (j % 2 === 1) {
      nodes.push(
        <strong key={nextKey()} className="font-semibold text-[#161A1D] dark:text-[#FAF6EC]">
          {renderNonBoldProseNodes(bSeg.slice(2, -2), nextKey)}
        </strong>
      );
    } else {
      nodes.push(...renderNonBoldProseNodes(bSeg, nextKey));
    }
  }
  return nodes;
}

export const RichLatexParagraphs: React.FC<{ text: string; dropCap?: boolean }> = ({
  text,
  dropCap = false,
}) => {
  const lines = text.split('\n');
  return (
    <div className="space-y-3">
      {lines.map((line, idx) => {
        if (line.startsWith('### ')) {
          return (
            <h4
              key={idx}
              className="pt-3 font-['Playfair_Display'] font-normal text-lg text-[#4A0E33] dark:text-[#C974A6]"
            >
              {renderInlineProseWithLatex(line.slice(4))}
            </h4>
          );
        }
        return (
          <p
            key={idx}
            className={
              dropCap && idx === 0
                ? "first-letter:float-left first-letter:text-5xl first-letter:font-['Playfair_Display'] first-letter:text-[#4A0E33] dark:first-letter:text-[#C974A6] first-letter:mr-3 first-letter:mt-1 first-letter:leading-none"
                : ''
            }
          >
            {renderInlineProseWithLatex(line)}
          </p>
        );
      })}
    </div>
  );
};
