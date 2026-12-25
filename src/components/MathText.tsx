import katex from 'katex';
import { memo, useMemo } from 'react';
import { useTheoremLink, type TheoremLinkContextValue } from '../context/TheoremLinkContext';
import { tokenizeTheoremLinks } from '../engine/theoremLinks';

export interface MathSegment {
  type: 'text' | 'inline' | 'display';
  content: string;
}

const MAX_SEGMENTS_CACHE = 1500;
const SEGMENTS_CACHE = new Map<string, MathSegment[]>();

const MAX_KATEX_CACHE = 4000;
const KATEX_HTML_CACHE = new Map<string, string>();

/**
 * Splits a string containing $...$ (inline) and $$...$$ (display) LaTeX segments.
 * Handles escaped \$ cleanly and never leaves raw unparsed $ delimiters for valid pairs.
 */
export function splitMathSegments(input: string): MathSegment[] {
  if (!input) return [];
  const cached = SEGMENTS_CACHE.get(input);
  if (cached) {
    // True O(1) LRU promotion on hit
    SEGMENTS_CACHE.delete(input);
    SEGMENTS_CACHE.set(input, cached);
    return cached;
  }

  const segments: MathSegment[] = [];
  let i = 0;
  let textBuf = '';
  const n = input.length;

  const flushText = () => {
    if (textBuf.length > 0) {
      segments.push({ type: 'text', content: textBuf });
      textBuf = '';
    }
  };

  while (i < n) {
    // Escaped dollar sign \$ -> literal $
    if (input[i] === '\\' && i + 1 < n && input[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    // Display math $$...$$
    if (input[i] === '$' && i + 1 < n && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        flushText();
        segments.push({ type: 'display', content: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$
    if (input[i] === '$') {
      let end = -1;
      for (let j = i + 1; j < n; j++) {
        if (input[j] === '\\' && j + 1 < n) {
          j++;
          continue;
        }
        if (input[j] === '$') {
          end = j;
          break;
        }
      }
      if (end !== -1 && end > i + 1) {
        flushText();
        segments.push({ type: 'inline', content: input.slice(i + 1, end).trim() });
        i = end + 1;
        continue;
      }
    }

    textBuf += input[i];
    i++;
  }

  flushText();
  if (SEGMENTS_CACHE.size >= MAX_SEGMENTS_CACHE) {
    const oldest = SEGMENTS_CACHE.keys().next().value;
    if (oldest !== undefined) SEGMENTS_CACHE.delete(oldest);
  }
  SEGMENTS_CACHE.set(input, segments);
  return segments;
}

export function renderKatexHtml(latex: string, displayMode: boolean): string {
  const key = `${displayMode ? 'D' : 'I'}:${latex}`;
  const cached = KATEX_HTML_CACHE.get(key);
  if (cached !== undefined) {
    // True O(1) LRU promotion on hit
    KATEX_HTML_CACHE.delete(key);
    KATEX_HTML_CACHE.set(key, cached);
    return cached;
  }

  let html: string;
  try {
    html = katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    html = latex;
  }

  if (KATEX_HTML_CACHE.size >= MAX_KATEX_CACHE) {
    const oldest = KATEX_HTML_CACHE.keys().next().value;
    if (oldest !== undefined) KATEX_HTML_CACHE.delete(oldest);
  }
  KATEX_HTML_CACHE.set(key, html);
  return html;
}

interface MathTextProps {
  text: string;
  className?: string;
  disableLinks?: boolean;
}

function renderProseRun(
  content: string,
  keyPrefix: string,
  linkCtx: TheoremLinkContextValue,
  disableLinks: boolean
) {
  const navigate = !disableLinks ? linkCtx.navigateToItem : null;
  if (!navigate) {
    return <span key={keyPrefix}>{content}</span>;
  }

  const parts = tokenizeTheoremLinks(content, {
    currentItemKey: linkCtx.currentItemKey,
    currentChapter: linkCtx.currentChapter,
  });

  if (parts.length === 1 && parts[0].type === 'text') {
    return <span key={keyPrefix}>{content}</span>;
  }

  return (
    <span key={keyPrefix}>
      {parts.map((part, pIdx) => {
        if (part.type === 'text') {
          return <span key={`${keyPrefix}-t-${pIdx}`}>{part.text}</span>;
        }
        const target = part.item;
        const label = `Open ${target.badge}: ${target.title} (Ch.${target.chapter})`;
        return (
          <button
            key={`${keyPrefix}-l-${pIdx}`}
            type="button"
            className="theorem-inline-link"
            title={label}
            aria-label={label}
            data-theorem-ref={`ch${target.chapter}/${target.id}`}
            onMouseEnter={(e) => {
              linkCtx.openPreview?.(target, e.currentTarget, 'hover');
            }}
            onMouseLeave={() => {
              linkCtx.scheduleClosePreview?.();
            }}
            onFocus={(e) => {
              linkCtx.openPreview?.(target, e.currentTarget, 'hover');
            }}
            onBlur={() => {
              linkCtx.scheduleClosePreview?.();
            }}
            onClick={(e) => {
              e.stopPropagation();
              const isCoarsePointer =
                typeof window !== 'undefined' &&
                Boolean(window.matchMedia?.('(pointer: coarse)').matches);
              if (
                isCoarsePointer &&
                linkCtx.openPreview &&
                !linkCtx.isPreviewOpenFor?.(target)
              ) {
                linkCtx.openPreview(target, e.currentTarget, 'tap');
                return;
              }
              linkCtx.closePreview?.();
              navigate(target);
            }}
          >
            {part.text}
          </button>
        );
      })}
    </span>
  );
}

function renderMathRuns(
  text: string,
  prefix: string,
  linkCtx: TheoremLinkContextValue,
  disableLinks: boolean
) {
  return splitMathSegments(text).map((seg, idx) => {
    const key = `${prefix}-${idx}`;
    if (seg.type === 'text') {
      return renderProseRun(seg.content, key, linkCtx, disableLinks);
    }
    const html = renderKatexHtml(seg.content, seg.type === 'display');
    return (
      <span
        key={key}
        className={seg.type === 'display' ? 'math-display-block' : 'math-inline'}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  });
}

/** Renders mixed prose (with **bold** + clickable theorem links) + $inline$ / $$display$$ KaTeX cleanly in Light & Dark themes. */
export const MathText = memo(function MathText({
  text,
  className,
  disableLinks = false,
}: MathTextProps) {
  const linkCtx = useTheoremLink();

  const nodes = useMemo(() => {
    const chunks = text.split(/(\*\*[^*]+\*\*)/g);
    return chunks.map((chunk, idx) => {
      if (chunk.startsWith('**') && chunk.endsWith('**') && chunk.length > 4) {
        return (
          <strong key={`b-${idx}`} className="font-bold text-[var(--ink)]">
            {renderMathRuns(chunk.slice(2, -2), `b-${idx}`, linkCtx, disableLinks)}
          </strong>
        );
      }
      return (
        <span key={`n-${idx}`}>
          {renderMathRuns(chunk, `n-${idx}`, linkCtx, disableLinks)}
        </span>
      );
    });
  }, [text, linkCtx, disableLinks]);

  return <span className={className}>{nodes}</span>;
});

interface MathBlockProps {
  latex: string;
  className?: string;
  inline?: boolean;
}

/** Renders a pure LaTeX string directly with KaTeX (no $ delimiters required). */
export const MathBlock = memo(function MathBlock({
  latex,
  className,
  inline = false,
}: MathBlockProps) {
  const html = useMemo(() => renderKatexHtml(latex, !inline), [latex, inline]);
  return (
    <span
      className={`${inline ? 'math-inline' : 'math-display-line'} ${className || ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
