import { moneyAuto } from '../lib/format';

/**
 * Diagrama de flujo de caja en SVG.
 *
 * flows: [{ t, monto, label?, dir? }]
 *   - monto > 0  → entrada (flecha hacia arriba)
 *   - monto < 0  → salida  (flecha hacia abajo)
 *   - dir: fuerza la dirección ('up' | 'down') cuando el monto es una incógnita
 *   - label: texto a mostrar; si se omite se formatea el monto
 */
export default function CashFlowDiagram({
  n = 6,
  unidad = 'meses',
  flows = [],
  pov,
  caption,
  ancho = 760,
}) {
  const padX = 46;
  const midY = 132;
  const alto = 232;
  const paso = (ancho - padX * 2) / Math.max(n, 1);
  const x = (t) => padX + t * paso;

  const marcas = Array.from({ length: n + 1 }, (_, k) => k);
  const alturaFlecha = 78;

  return (
    <figure className="viz">
      <div className="viz-frame">
        <svg viewBox={`0 0 ${ancho} ${alto}`} role="img" aria-label={caption ?? 'Diagrama de flujo de caja'}>
          <defs>
            <marker id="cf-up" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M5 0 L10 10 L0 10 Z" fill="var(--pos)" />
            </marker>
            <marker id="cf-down" viewBox="0 0 10 10" refX="5" refY="9" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M5 0 L10 10 L0 10 Z" fill="var(--neg)" />
            </marker>
          </defs>

          {/* Eje del tiempo */}
          <line x1={padX - 18} y1={midY} x2={ancho - padX + 26} y2={midY} stroke="var(--text)" strokeWidth="2" />
          <path
            d={`M${ancho - padX + 26} ${midY} l-9 -5 v10 z`}
            fill="var(--text)"
          />
          <text x={ancho - padX + 32} y={midY + 20} fontSize="12" fill="var(--text-3)" fontFamily="var(--sans)">
            {unidad}
          </text>

          {/* Marcas de período */}
          {marcas.map((k) => (
            <g key={k}>
              <line x1={x(k)} y1={midY - 6} x2={x(k)} y2={midY + 6} stroke="var(--text)" strokeWidth="1.6" />
              <text
                x={x(k)}
                y={midY + 24}
                fontSize="12"
                textAnchor="middle"
                fill="var(--text-3)"
                fontFamily="var(--mono)"
              >
                {k}
              </text>
            </g>
          ))}

          {/* Flujos */}
          {flows.map((f, idx) => {
            const arriba = f.dir ? f.dir === 'up' : f.monto > 0;
            const color = arriba ? 'var(--pos)' : 'var(--neg)';
            const y2 = arriba ? midY - alturaFlecha : midY + alturaFlecha;
            const textoY = arriba ? y2 - 12 : y2 + 20;
            const etiqueta = f.label ?? moneyAuto(Math.abs(f.monto));
            return (
              <g key={idx}>
                <line
                  x1={x(f.t)}
                  y1={midY}
                  x2={x(f.t)}
                  y2={y2}
                  stroke={color}
                  strokeWidth="2.4"
                  markerEnd={arriba ? 'url(#cf-up)' : 'url(#cf-down)'}
                />
                <text
                  x={x(f.t)}
                  y={textoY}
                  fontSize="13.5"
                  fontWeight="700"
                  textAnchor="middle"
                  fill={color}
                  fontFamily="var(--mono)"
                >
                  {arriba ? '+' : '−'}
                  {etiqueta}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="legend">
          <span>
            <i style={{ background: 'var(--pos)' }} /> Entrada (recibe)
          </span>
          <span>
            <i style={{ background: 'var(--neg)' }} /> Salida (paga)
          </span>
          {pov && <span>Punto de vista: <strong>{pov}</strong></span>}
        </div>
      </div>
      {caption && <figcaption className="viz-caption">{caption}</figcaption>}
    </figure>
  );
}
