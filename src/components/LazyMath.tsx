import 'katex/dist/katex.min.css';
import { MathBlock, MathText } from './MathText';

export function LazyMathText({
  text,
  className,
  disableLinks,
}: {
  text: string;
  className?: string;
  disableLinks?: boolean;
}) {
  return <MathText text={text} className={className} disableLinks={disableLinks} />;
}

export function LazyMathBlock({
  latex,
  className,
  inline = false,
}: {
  latex: string;
  className?: string;
  inline?: boolean;
}) {
  return <MathBlock latex={latex} className={className} inline={inline} />;
}

export default LazyMathText;
