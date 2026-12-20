import katex from 'katex';

export default function MathText({ text }: { text: string }) {
  return <>{text.split(/(\$[^$]+\$)/g).map((part, i) => part.startsWith('$') && part.endsWith('$')
    ? <span key={i} className="inline-math" dangerouslySetInnerHTML={{ __html: katex.renderToString(part.slice(1,-1), { throwOnError: false, trust: false, output: 'htmlAndMathml' }) }} />
    : <span key={i}>{part}</span>)}</>;
}
