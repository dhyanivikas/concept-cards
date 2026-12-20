import type { GraphSpec } from './types';
import { useId } from 'react';

export default function Graph({ spec }: { spec: GraphSpec }) {
  const id = useId().replaceAll(':', '');
  const x = (n: number) => 160 + n * 24;
  const y = (n: number) => 150 - n * 24;
  if (spec.kind === 'numberline' && spec.interval) {
    const { boundary, direction, closed } = spec.interval;
    return <svg className="math-graph numberline" viewBox="0 0 320 110" role="img" aria-label={spec.label}>
      <line x1="20" x2="300" y1="50" y2="50" stroke="#a4b4ae" strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => i - 5).map(n => <g key={n}><line x1={x(n)} x2={x(n)} y1="44" y2="56" stroke="#a4b4ae" /><text x={x(n)} y="78" textAnchor="middle">{n}</text></g>)}
      <line x1={x(boundary)} x2={direction === 'left' ? 22 : 298} y1="50" y2="50" stroke="#287964" strokeWidth="5" />
      <path d={direction === 'left' ? 'M32 43 L22 50 L32 57' : 'M288 43 L298 50 L288 57'} fill="none" stroke="#287964" strokeWidth="3" />
      <circle cx={x(boundary)} cy="50" r="7" fill={closed ? '#287964' : 'white'} stroke="#287964" strokeWidth="3" />
    </svg>;
  }
  return <svg className="math-graph" viewBox="0 0 320 310" role="img" aria-label={spec.label}>
    <defs><clipPath id={id}><rect x="26" y="16" width="268" height="268" /></clipPath></defs>
    <g clipPath={`url(#${id})`}>
      {Array.from({ length: 11 }, (_, i) => i - 5).map(n => <g key={n} className="gridline"><line x1={x(n)} x2={x(n)} y1="16" y2="284" /><line x1="26" x2="294" y1={y(n)} y2={y(n)} /></g>)}
      <line x1="26" x2="294" y1={y(0)} y2={y(0)} className="axis" /><line x1={x(0)} x2={x(0)} y1="16" y2="284" className="axis" />
      {spec.lines?.map((l, i) => <line key={i} x1={x(l.from ?? -6)} x2={x(l.to ?? 6)} y1={y(l.m*(l.from ?? -6)+l.b)} y2={y(l.m*(l.to ?? 6)+l.b)} stroke={l.color || '#287964'} strokeWidth="3" strokeDasharray={l.dashed ? '6 5' : undefined} />)}
      {spec.points?.map((p, i) => <g key={i}><circle cx={x(p.x)} cy={y(p.y)} r="5" fill={p.open ? 'white' : '#234f45'} stroke="#234f45" strokeWidth="2" />{p.label && <text x={x(p.x)+8} y={y(p.y)-10}>{p.label}</text>}</g>)}
    </g>
    {[-4,-2,2,4].map(n => <g key={n}><text x={x(n)} y={y(0)+17} textAnchor="middle">{n}</text><text x={x(0)-10} y={y(n)+4} textAnchor="end">{n}</text></g>)}
    <text x="298" y={y(0)-8}>x</text><text x={x(0)+9} y="16">y</text>
  </svg>;
}
