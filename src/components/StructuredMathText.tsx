import { memo, useMemo } from 'react';
import {
  parseStructuredStatement,
  type ParseStructuredOptions,
  type StructuredBlock,
} from '../engine/statementLayout';
import { MathText } from './MathText';

export type StructuredTone = 'accent' | 'blue' | 'gold' | 'red';

interface StructuredMathTextProps {
  text: string;
  className?: string;
  disableLinks?: boolean;
  /** Visual density: 'statement' gives generous textbook breathing room; 'compact' fits callout bands. */
  variant?: 'statement' | 'compact';
  /** Color tone for part badges so lists harmonize with blue (Key Idea) and gold (Takeaway) bands. */
  tone?: StructuredTone;
  parseOptions?: ParseStructuredOptions;
}

const TONE_BADGE_CLASSES: Record<StructuredTone, string> = {
  accent: 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]',
  blue: 'bg-[var(--blue)]/12 text-[var(--blue)] border-[var(--blue)]/30',
  gold: 'bg-[var(--gold-soft)] text-[var(--gold)] border-[var(--gold)]/35',
  red: 'bg-[var(--red)]/12 text-[var(--red)] border-[var(--red)]/35',
};

const TONE_RAIL_CLASSES: Record<StructuredTone, string> = {
  accent: 'border-[var(--accent-border)]',
  blue: 'border-[var(--blue)]/30',
  gold: 'border-[var(--gold)]/35',
  red: 'border-[var(--red)]/35',
};

const TONE_NESTED_MARKER_CLASSES: Record<StructuredTone, string> = {
  accent: 'text-[var(--accent)]',
  blue: 'text-[var(--blue)]',
  gold: 'text-[var(--gold)]',
  red: 'text-[var(--red)]',
};

function splitParagraphs(text: string): string[] {
  if (!text.includes('\n\n')) return [text];
  const parts = text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

function renderBlocks(
  blocks: StructuredBlock[],
  keyPrefix: string,
  variant: 'statement' | 'compact',
  tone: StructuredTone,
  disableLinks: boolean,
  depth: number
) {
  const isCompact = variant === 'compact';
  const badgeClass = TONE_BADGE_CLASSES[tone];
  const railClass = TONE_RAIL_CLASSES[tone];
  const nestedMarkerClass = TONE_NESTED_MARKER_CLASSES[tone];

  return blocks.map((block, bIdx) => {
    const key = `${keyPrefix}-${bIdx}`;
    const prevBlock = bIdx > 0 ? blocks[bIdx - 1] : null;

    if (block.type === 'paragraph') {
      const afterListSpacing =
        prevBlock && prevBlock.type === 'list'
          ? isCompact
            ? 'pt-1'
            : 'pt-2.5 border-t border-[var(--island-border)]/70'
          : '';
      const paragraphs = splitParagraphs(block.text);
      if (paragraphs.length === 1) {
        return (
          <p key={key} className={`m-0 whitespace-pre-line ${afterListSpacing}`}>
            <MathText text={paragraphs[0]} disableLinks={disableLinks} />
          </p>
        );
      }
      return (
        <div key={key} className={`space-y-2.5 ${afterListSpacing}`}>
          {paragraphs.map((para, pIdx) => (
            <p key={`${key}-p-${pIdx}`} className="m-0 whitespace-pre-line">
              <MathText text={para} disableLinks={disableLinks} />
            </p>
          ))}
        </div>
      );
    }

    if (block.type === 'list') {
      const isNested = depth > 0;
      const listSpacing = isNested
        ? 'mt-2 pl-3 border-l-2 space-y-1.5 ' + railClass
        : isCompact
          ? 'space-y-1.5 mt-1.5'
          : 'divide-y divide-[var(--island-border)]/65';
      const markerWidthClass =
        block.style === 'roman' ? 'min-w-[34px]' : 'min-w-[28px]';

      return (
        <ol
          key={key}
          data-structured-list={block.style}
          className={`list-none m-0 p-0 ${listSpacing}`}
        >
          {block.items.map((item, iIdx) => {
            const rowPadding = isNested
              ? 'py-0.5'
              : isCompact
                ? 'py-0.5'
                : 'py-2 first:pt-1 last:pb-0.5';

            return (
              <li
                key={`${key}-li-${iIdx}`}
                className={`grid grid-cols-[auto_1fr] gap-x-2.5 items-baseline ${rowPadding}`}
              >
                {isNested ? (
                  <span
                    className={`font-bold tabular-nums text-[0.9em] select-none min-w-[2.2em] ${nestedMarkerClass}`}
                    aria-hidden="true"
                  >
                    {item.marker}
                  </span>
                ) : (
                  <span
                    className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-md border text-[11.5px] font-bold leading-none tabular-nums select-none ${markerWidthClass} ${badgeClass}`}
                    aria-hidden="true"
                  >
                    {item.marker}
                  </span>
                )}

                <div className="min-w-0">
                  {(item.heading || item.body) && (
                    <div className="whitespace-pre-line">
                      {item.heading && (
                        <>
                          <strong className="font-bold text-[var(--ink)]">
                            <MathText text={item.heading} disableLinks={disableLinks} />
                          </strong>
                          {item.body ? ': ' : ''}
                        </>
                      )}
                      {item.body && (
                        <MathText text={item.body} disableLinks={disableLinks} />
                      )}
                    </div>
                  )}

                  {item.subBlocks && item.subBlocks.length > 0 && (
                    <div className="space-y-1.5">
                      {renderBlocks(
                        item.subBlocks,
                        `${key}-sub-${iIdx}`,
                        variant,
                        tone,
                        disableLinks,
                        depth + 1
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      );
    }

    // MCQ choices grid: (A) (B) (C) (D)
    const gridCols =
      block.layout === 'compact'
        ? 'grid-cols-2 sm:grid-cols-4'
        : block.layout === 'two-col'
          ? 'grid-cols-1 sm:grid-cols-2'
          : 'grid-cols-1';

    return (
      <ol
        key={key}
        data-structured-choices={block.layout}
        aria-label="Answer choices"
        className={`list-none m-0 p-0 grid gap-2 ${gridCols}`}
      >
        {block.items.map((choice) => (
          <li
            key={`${key}-opt-${choice.letter}`}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[var(--bg)]/65 border border-[var(--island-border)] min-w-0"
          >
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-md border text-[11px] font-bold leading-none shrink-0 select-none ${badgeClass}`}
              aria-hidden="true"
            >
              {choice.letter}
            </span>
            <span className="min-w-0 leading-snug">
              <MathText text={choice.text} disableLinks={disableLinks} />
            </span>
          </li>
        ))}
      </ol>
    );
  });
}

/**
 * Renders mathematical statements and multi-part prose with automatic textbook formatting:
 * lead-in paragraphs, vertically aligned sub-parts ((1)/(2), (a)/(b), (i)/(ii)), nested
 * sub-lists, and clean responsive MCQ option grids ((A)/(B)/(C)/(D)).
 *
 * Plain single-paragraph strings fall back directly to <MathText /> with zero extra DOM weight.
 */
export const StructuredMathText = memo(function StructuredMathText({
  text,
  className,
  disableLinks = false,
  variant = 'statement',
  tone = 'accent',
  parseOptions,
}: StructuredMathTextProps) {
  const detectChoices = parseOptions?.detectChoices ?? true;
  const allowLooseIntro = parseOptions?.allowLooseIntro ?? true;

  const blocks = useMemo(
    () =>
      parseStructuredStatement(text, {
        detectChoices,
        allowLooseIntro,
      }),
    [text, detectChoices, allowLooseIntro]
  );

  // Fast path: plain paragraph(s) with no list/choices overhead
  if (blocks.length === 1 && blocks[0].type === 'paragraph') {
    const paragraphs = splitParagraphs(blocks[0].text);
    if (paragraphs.length === 1) {
      return (
        <div className={`whitespace-pre-line ${className || ''}`}>
          <MathText text={paragraphs[0]} disableLinks={disableLinks} />
        </div>
      );
    }
    return (
      <div
        data-structured-prose="true"
        className={`space-y-2.5 ${className || ''}`}
      >
        {paragraphs.map((para, pIdx) => (
          <p key={`p-${pIdx}`} className="m-0 whitespace-pre-line">
            <MathText text={para} disableLinks={disableLinks} />
          </p>
        ))}
      </div>
    );
  }

  const stackGap = variant === 'compact' ? 'space-y-2' : 'space-y-3';

  return (
    <div
      data-structured-prose="true"
      className={`${stackGap} ${className || ''}`}
    >
      {renderBlocks(blocks, 'blk', variant, tone, disableLinks, 0)}
    </div>
  );
});
