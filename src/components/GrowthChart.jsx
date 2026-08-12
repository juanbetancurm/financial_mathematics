import { moneyAuto, num } from '../lib/format';
import { compoundFuture, simpleFuture } from '../lib/finance';

/**
 * Curva de crecimiento: recta (interés simple) frente a exponencial (compuesto).
 * La franja entre ambas es, literalmente, "los intereses sobre los intereses".
 */
export default function GrowthChart({
  P = 1000,
  i = 0.03,
  n = 24,
  mostrarSimple = true,
  mostrarCompuesto = true,
  unidad = 'meses',
  caption,
}) {
  const W = 760;
  const H = 330;
  const m = { top: 18, right: 20, bottom: 42, left: 76 };
  const iw = W - m.left - m.right;
  const ih = H - m.top - m.bottom;

  const pasos = Math.min(Math.max(Math.round(n * 4), 24), 400);
  const puntos = Array.from({ length: pasos + 1 }, (_, k) => {
    const t = (k / pasos) * n;
    return { t, s: simpleFuture(P, i, t), c: compoundFuture(P, i, t) };
  });

  const maxY = Math.max(
    ...puntos.map((p) => Math.max(mostrarCompuesto ? p.c : 0, mostrarSimple ? p.s : 0))
  );
  const minY = P * 0.92;
  const sx = (t) => m.left + (t / n) * iw;
  const sy = (v) => m.top + ih - ((v - minY) / (maxY - minY || 1)) * ih;

  const path = (key) =>
    puntos.map((p, k) => `${k === 0 ? 'M' : 'L'}${sx(p.t).toFixed(1)} ${sy(p[key]).toFixed(1)}`).join(' ');

  const area =
    `${path('c')} ` +
    puntos
      .slice()
      .reverse()
      .map((p) => `L${sx(p.t).toFixed(1)} ${sy(p.s).toFixed(1)}`)
      .join(' ') +
    ' Z';

  const ticksY = 5;
  const ejeY = Array.from({ length: ticksY }, (_, k) => minY + ((maxY - minY) * k) / (ticksY - 1));
  const pasoX = Math.max(1, Math.ceil(n / 8));
  const ejeX = [];
  for (let t = 0; t <= n + 1e-9; t += pasoX) ejeX.push(Math.round(t));

  const fin = puntos[puntos.length - 1];
  const brecha = fin.c - fin.s;

  return (
    <figure className="viz">
      <div className="viz-frame">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={caption ?? 'Comparación de crecimiento'}>
          {/* Rejilla */}
          {ejeY.map((v, k) => (
            <g key={k}>
              <line x1={m.left} y1={sy(v)} x2={W - m.right} y2={sy(v)} stroke="var(--border)" strokeWidth="1" />
              <text
                x={m.left - 10}
                y={sy(v) + 4}
                fontSize="11"
                textAnchor="end"
                fill="var(--text-3)"
                fontFamily="var(--mono)"
              >
                {moneyAuto(v)}
              </text>
            </g>
          ))}
          {ejeX.map((t) => (
            <text
              key={t}
              x={sx(t)}
              y={H - m.bottom + 20}
              fontSize="11"
              textAnchor="middle"
              fill="var(--text-3)"
              fontFamily="var(--mono)"
            >
              {t}
            </text>
          ))}
          <text
            x={m.left + iw / 2}
            y={H - 6}
            fontSize="11.5"
            textAnchor="middle"
            fill="var(--text-3)"
            fontFamily="var(--sans)"
          >
            {unidad}
          </text>

          {/* Brecha: intereses sobre intereses */}
          {mostrarSimple && mostrarCompuesto && (
            <path d={area} fill="var(--accent)" opacity="0.16" />
          )}

          {mostrarSimple && (
            <path d={path('s')} fill="none" stroke="var(--text-3)" strokeWidth="2.6" strokeDasharray="7 5" />
          )}
          {mostrarCompuesto && <path d={path('c')} fill="none" stroke="var(--accent)" strokeWidth="3" />}

          {/* Puntos finales */}
          {mostrarSimple && <circle cx={sx(n)} cy={sy(fin.s)} r="4.5" fill="var(--text-3)" />}
          {mostrarCompuesto && <circle cx={sx(n)} cy={sy(fin.c)} r="4.5" fill="var(--accent)" />}
        </svg>

        <div className="legend">
          {mostrarCompuesto && (
            <span>
              <i style={{ background: 'var(--accent)' }} /> Compuesto · {moneyAuto(fin.c)}
            </span>
          )}
          {mostrarSimple && (
            <span>
              <i style={{ background: 'var(--text-3)' }} /> Simple · {moneyAuto(fin.s)}
            </span>
          )}
          {mostrarSimple && mostrarCompuesto && (
            <span>
              <i style={{ background: 'var(--accent)', opacity: 0.45, height: 10 }} /> Intereses sobre intereses ·{' '}
              {moneyAuto(brecha)}
            </span>
          )}
        </div>
      </div>
      <figcaption className="viz-caption">
        {caption ??
          `Capital inicial ${moneyAuto(P)} a ${num(i * 100, 2)} % por período durante ${n} ${unidad}.`}
      </figcaption>
    </figure>
  );
}
