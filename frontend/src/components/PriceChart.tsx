import { useId, useLayoutEffect, useRef, useState } from 'react';
import demo from '../data/demo-history.json';
import { priceCurve } from '../lib/price-curve.mjs';

// static: desenho completo, parado (recibo do hero, "como funciona").
// story: o traço é revelado pela anatomia, que escreve --story-x num ancestral;
// o trecho Forest e o ponto final só aparecem no ato 4 (CSS por data-act).
type Mode = 'static' | 'story';

export function PriceChart({ real = false, small = false, mode = 'static' }: { real?: boolean; small?: boolean; mode?: Mode }) {
  const clipId = useId();
  const revealId = useId();
  const titleId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 1000, height: 220 });
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      const box = node.getBoundingClientRect();
      const next = { width: Math.round(box.width), height: Math.round(box.height) };
      if (next.width > 0 && next.height > 0) setSize(previous => previous.width === next.width && previous.height === next.height ? previous : next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const data = real ? demo.points : demo.points.slice(0, -1);
  // Normalize the shorter facade timeline, keeping the same vertical price scale.
  const normalized = data.map(p => ({ ...p, position: p.position / data.at(-1)!.position }));
  const curve = priceCurve(normalized, Math.max(100, size.width - 36), size.height);
  const last = curve.points.at(-1)!;
  const peak = curve.points[5];
  const facade = curve.points[8];
  const showDates = !small && size.width >= 420;
  return (
    <div ref={ref} className={`price-chart price-chart--${mode} ${small ? 'price-chart--small' : 'price-chart--large'} ${real ? 'price-chart--real' : ''}`}>
      <svg viewBox={`-18 0 ${size.width} ${size.height}`} role="img" aria-labelledby={titleId}>
        <title id={titleId}>{real
          ? 'Exemplo ilustrativo: preço normal de R$ 3.450, alta para R$ 6.000, falsa promoção de R$ 3.600 e novo mínimo de R$ 3.200.'
          : 'Exemplo ilustrativo: o preço sobe de R$ 3.450 para R$ 6.000 e cai para R$ 3.600. Ainda está R$ 150 mais caro que antes.'}</title>
        <defs>
          <clipPath id={clipId}><rect x={curve.points.at(-2)!.x} y="0" width={size.width} height={size.height} /></clipPath>
          {/* Anatomia: o retângulo cresce em x com --story-x (scaleX a partir da esquerda). */}
          {mode === 'story' && <clipPath id={revealId}><rect className="story-reveal" x="0" y={-24} width={size.width - 36} height={size.height + 48} /></clipPath>}
        </defs>
        <path className="price-baseline" d={`M0 ${curve.baselineY}H${size.width - 36}`} />
        <g className="price-lines" clipPath={mode === 'story' ? `url(#${revealId})` : undefined}>
          <path className="price-line" d={curve.path} />
          {real && <path className="price-line price-line--real" d={curve.path} clipPath={`url(#${clipId})`} />}
        </g>
        <g className="price-end" transform={`translate(${last.x},${last.y})`}>
          <circle className="price-end-ring" r={small ? 9 : 13} />
          <circle className="price-end-dot" r={small ? 4 : 5.5} />
        </g>
        {showDates && <g className="price-dates" aria-hidden="true">
          <text x={peak.x} y={peak.y + 30}>15 NOV · R$ 6.000</text>
          <text x={facade.x - 10} y={facade.y - 18}>27 NOV</text>
        </g>}
      </svg>
    </div>
  );
}
