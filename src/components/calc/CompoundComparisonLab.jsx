import { useEffect, useMemo, useRef, useState } from 'react';
import { buildComparisonRows } from '../../lib/compoundComparison';
import { moneyAuto, num } from '../../lib/format';
import './compound-comparison.css';

const MAX_PERIODS = 10;
const VIEWS = [
  { id: 'growth', n: '01', label: 'Gráficas y suma' },
  { id: 'equations', n: '02', label: 'Formación de ecuaciones' },
  { id: 'history', n: '03', label: 'Huella de cada período' },
];

function PeriodControls({ period, onChange }) {
  return (
    <div className="comparison-period-controls" aria-label="Control de períodos">
      <button type="button" onClick={() => onChange(period - 1)} disabled={period === 0} aria-label="Período anterior">
        ←
      </button>
      <div className="comparison-period-track">
        {Array.from({ length: MAX_PERIODS + 1 }, (_, value) => (
          <button
            type="button"
            key={value}
            className={value === period ? 'current' : value < period ? 'past' : ''}
            onClick={() => onChange(value)}
            aria-current={value === period ? 'step' : undefined}
            aria-label={value === 0 ? 'Ir al inicio' : `Ir al período ${value}`}
          >
            {value}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange(period + 1)}
        disabled={period === MAX_PERIODS}
        aria-label="Período siguiente"
      >
        →
      </button>
      <button type="button" className="comparison-reset" onClick={() => onChange(0)} disabled={period === 0}>
        Volver al inicio
      </button>
    </div>
  );
}

function GrowthChart({ rows, period }) {
  const width = 900;
  const height = 380;
  const frame = { left: 78, right: 24, top: 26, bottom: 48 };
  const plotWidth = width - frame.left - frame.right;
  const plotHeight = height - frame.top - frame.bottom;
  const maximum = Math.max(...rows.map((row) => row.compoundAmount), ...rows.map((row) => row.simpleAmount));
  const minimum = rows[0].simpleAmount * 0.94;
  const ceiling = Math.max(maximum * 1.06, minimum + 1);
  const x = (n) => frame.left + (n / MAX_PERIODS) * plotWidth;
  const y = (value) => frame.top + ((ceiling - value) / (ceiling - minimum)) * plotHeight;
  const visible = rows.slice(0, period + 1);
  const path = (key) => visible.map((row, index) => `${index ? 'L' : 'M'} ${x(row.period)} ${y(row[key])}`).join(' ');
  const area = period < 2
    ? ''
    : [
        ...visible.map((row) => `${x(row.period)},${y(row.compoundAmount)}`),
        ...visible.slice().reverse().map((row) => `${x(row.period)},${y(row.simpleAmount)}`),
      ].join(' ');

  return (
    <figure className="comparison-chart-card">
      <div className="comparison-chart-head">
        <div>
          <h3>Monto acumulado</h3>
          <p>Los períodos futuros se revelan al avanzar.</p>
        </div>
        <div className="comparison-legend" aria-label="Leyenda">
          <span className="simple"><i />Simple</span>
          <span className="compound"><i />Compuesto</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="comparison-chart-title comparison-chart-desc">
        <title id="comparison-chart-title">Crecimiento del interés simple y compuesto</title>
        <desc id="comparison-chart-desc">
          En el período {period}, el monto simple es {moneyAuto(rows[period].simpleAmount)} y el compuesto{' '}
          {moneyAuto(rows[period].compoundAmount)}.
        </desc>
        {Array.from({ length: 5 }, (_, tick) => {
          const value = minimum + ((ceiling - minimum) * tick) / 4;
          const yy = y(value);
          return (
            <g key={tick}>
              <line className="comparison-grid-line" x1={frame.left} y1={yy} x2={width - frame.right} y2={yy} />
              <text className="comparison-axis-label" x={frame.left - 10} y={yy + 4} textAnchor="end">
                {moneyAuto(value)}
              </text>
            </g>
          );
        })}
        {rows.map((row) => (
          <text className="comparison-axis-label" key={row.period} x={x(row.period)} y={height - 14} textAnchor="middle">
            {row.period}
          </text>
        ))}
        <line className="comparison-axis" x1={frame.left} y1={frame.top} x2={frame.left} y2={height - frame.bottom} />
        <line className="comparison-axis" x1={frame.left} y1={height - frame.bottom} x2={width - frame.right} y2={height - frame.bottom} />
        {area && <polygon className="comparison-gap-area" points={area} />}
        <line className="comparison-current-guide" x1={x(period)} y1={frame.top} x2={x(period)} y2={height - frame.bottom} />
        <path className="comparison-line simple" d={path('simpleAmount')} />
        <path className="comparison-line compound" d={path('compoundAmount')} />
        {visible.map((row) => (
          <g key={row.period}>
            <circle className="comparison-dot simple" cx={x(row.period)} cy={y(row.simpleAmount)} r={row.period === period ? 6 : 4} />
            <circle className="comparison-dot compound" cx={x(row.period)} cy={y(row.compoundAmount)} r={row.period === period ? 6 : 4} />
          </g>
        ))}
        <text className="comparison-axis-title" x={14} y={16}>MONTO (COP)</text>
        <text className="comparison-axis-title" x={width - frame.right} y={height - 2} textAnchor="end">PERÍODOS</text>
      </svg>
    </figure>
  );
}

function GrowthView({ rows, period }) {
  const row = rows[period];
  const previous = rows[Math.max(0, period - 1)];

  return (
    <div className="comparison-growth-layout">
      <GrowthChart rows={rows} period={period} />
      <aside className="comparison-readout" aria-live="polite">
        <div className="comparison-balances">
          <div className="simple"><small>Simple</small><strong>{moneyAuto(row.simpleAmount)}</strong></div>
          <div className="compound"><small>Compuesto</small><strong>{moneyAuto(row.compoundAmount)}</strong></div>
        </div>
        <article className="comparison-increment simple">
          <header><strong>Interés simple</strong><span>Se calcula sobre P</span></header>
          <div className="comparison-money-sum">
            <span><small>Monto anterior</small><b>{moneyAuto(previous.simpleAmount)}</b></span>
            <i>+</i><span><small>Se suma</small><b>{moneyAuto(row.simpleInterest)}</b></span>
            <i>=</i><span><small>Nuevo monto</small><b>{moneyAuto(row.simpleAmount)}</b></span>
          </div>
          <p>{period === 0 ? 'En t = 0 todavía no se genera interés.' : `${moneyAuto(row.simpleBase)} × ${num(row.simpleInterest / row.simpleBase * 100, 2)} % = ${moneyAuto(row.simpleInterest)}`}</p>
        </article>
        <article className="comparison-increment compound">
          <header><strong>Interés compuesto</strong><span>Se calcula sobre Fₙ₋₁</span></header>
          <div className="comparison-money-sum">
            <span><small>Monto anterior</small><b>{moneyAuto(row.compoundBase)}</b></span>
            <i>+</i><span><small>Se suma</small><b>{moneyAuto(row.compoundInterest)}</b></span>
            <i>=</i><span><small>Nuevo monto</small><b>{moneyAuto(row.compoundAmount)}</b></span>
          </div>
          <p>{period === 0 ? 'En t = 0 todavía no se genera interés.' : `${moneyAuto(row.compoundBase)} × ${num(row.compoundInterest / row.compoundBase * 100, 2)} % = ${moneyAuto(row.compoundInterest)}`}</p>
        </article>
        <div className="comparison-gap"><span>Interés sobre intereses acumulado</span><strong>{moneyAuto(row.gap)}</strong></div>
      </aside>
    </div>
  );
}

function EquationsView({ rows, period, ratePct }) {
  const row = rows[period];
  const previousPower = period <= 1 ? 'P' : `P(1 + i)${period - 1}`;

  if (period === 0) {
    return (
      <div className="comparison-equations">
        <article className="simple"><h3>Interés simple</h3><p>F₀ = P = {moneyAuto(row.simpleAmount)}</p><small>Avanza un período para iniciar la construcción aditiva.</small></article>
        <article className="compound"><h3>Interés compuesto</h3><p>F₀ = P = {moneyAuto(row.compoundAmount)}</p><small>El primer factor aparecerá al avanzar.</small></article>
      </div>
    );
  }

  return (
    <div className="comparison-equations">
      <article className="simple">
        <header><h3>Interés simple</h3><span>Suma → producto</span></header>
        <div className="comparison-chain">
          {Array.from({ length: period + 1 }, (_, k) => <span key={k}>F<sub>{k}</sub> = {k === 0 ? 'P' : `P + ${k}Pi`}</span>)}
        </div>
        <ol>
          <li><b>Base fija:</b> siempre se usa P = {moneyAuto(row.simpleBase)}.</li>
          <li><b>Sumar:</b> F<sub>{period}</sub> = F<sub>{period - 1}</sub> + Pi.</li>
          <li><b>Acumular:</b> F<sub>{period}</sub> = P + {period}Pi.</li>
          <li><b>Factorizar:</b> F<sub>n</sub> = P(1 + i·n) = {moneyAuto(row.simpleAmount)}.</li>
        </ol>
      </article>
      <article className="compound">
        <header><h3>Interés compuesto</h3><span>Base anterior → factor → potencia</span></header>
        <div className="comparison-chain">
          {Array.from({ length: period + 1 }, (_, k) => <span key={k}>F<sub>{k}</sub> = {k === 0 ? 'P' : `F${k - 1}(1 + i)`}</span>)}
        </div>
        <ol>
          <li><b>Base actual:</b> F<sub>{period - 1}</sub> = {previousPower}.</li>
          <li><b>Sumar:</b> F<sub>{period}</sub> = F<sub>{period - 1}</sub> + F<sub>{period - 1}</sub>i.</li>
          <li><b>Factorizar:</b> F<sub>{period}</sub> = F<sub>{period - 1}</sub>(1 + i).</li>
          <li><b>Sustituir:</b> F<sub>n</sub> = P(1 + i)<sup>{period}</sup> = {moneyAuto(row.compoundAmount)} al {num(ratePct, 2)} %.</li>
        </ol>
      </article>
    </div>
  );
}

function HistoryView({ rows, period }) {
  const current = rows[period];
  return (
    <div className="comparison-history">
      <div className="comparison-history-summary">
        <span><small>Capital inicial</small><strong>{moneyAuto(rows[0].simpleAmount)}</strong></span>
        <span><small>Interés simple total</small><strong>{moneyAuto(current.simpleAmount - rows[0].simpleAmount)}</strong></span>
        <span><small>Interés compuesto total</small><strong>{moneyAuto(current.compoundAmount - rows[0].compoundAmount)}</strong></span>
        <span><small>Brecha actual</small><strong>{moneyAuto(current.gap)}</strong></span>
      </div>
      <div className="table-wrap comparison-history-table">
        <table>
          <thead>
            <tr><th rowSpan="2">Período</th><th colSpan="3">Interés simple</th><th colSpan="3">Interés compuesto</th><th rowSpan="2">Brecha</th></tr>
            <tr><th>Base P</th><th>+ Interés</th><th>Monto</th><th>Base anterior</th><th>+ Interés</th><th>Monto</th></tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const future = row.period > period;
              const cell = (value) => future ? '—' : moneyAuto(value);
              return (
                <tr key={row.period} className={future ? 'future' : row.period === period ? 'current' : 'past'}>
                  <td>{row.period === 0 ? 'Inicio' : row.period}</td>
                  <td>{cell(row.simpleBase)}</td><td>{row.period === 0 || future ? '—' : `+ ${moneyAuto(row.simpleInterest)}`}</td><td>{cell(row.simpleAmount)}</td>
                  <td>{cell(row.compoundBase)}</td><td>{row.period === 0 || future ? '—' : `+ ${moneyAuto(row.compoundInterest)}`}</td><td>{cell(row.compoundAmount)}</td>
                  <td>{cell(row.gap)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function CompoundComparisonLab() {
  const [capital, setCapital] = useState(100000);
  const [ratePct, setRatePct] = useState(5);
  const [capitalDraft, setCapitalDraft] = useState('100000');
  const [rateDraft, setRateDraft] = useState('5');
  const [period, setPeriod] = useState(0);
  const [view, setView] = useState('growth');
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const rows = useMemo(() => buildComparisonRows(capital, ratePct / 100, MAX_PERIODS), [capital, ratePct]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousActive = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = [...dialogRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      )];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActive instanceof HTMLElement && previousActive.isConnected) previousActive.focus();
    };
  }, [isOpen]);

  const apply = () => {
    const nextCapital = Number(String(capitalDraft).replace(/[^0-9]/g, ''));
    const nextRate = Number(rateDraft);
    setCapital(Number.isFinite(nextCapital) && nextCapital > 0 ? nextCapital : 100000);
    setRatePct(Number.isFinite(nextRate) && nextRate >= 0 ? nextRate : 5);
    setPeriod(0);
  };
  const usePreset = (nextCapital, nextRate = ratePct) => {
    setCapital(nextCapital);
    setCapitalDraft(String(nextCapital));
    setRatePct(nextRate);
    setRateDraft(String(nextRate));
    setPeriod(0);
  };
  const setSafePeriod = (value) => setPeriod(Math.max(0, Math.min(MAX_PERIODS, Number(value))));

  return (
    <>
      <article className="comparison-launch-card">
        <div>
          <span className="rotulo">Laboratorio interactivo</span>
          <h3>Compara el crecimiento sin perder detalle</h3>
          <p>El laboratorio se abre sobre toda la pantalla para dar espacio a la gráfica, las ecuaciones y la tabla.</p>
        </div>
        <button type="button" className="comparison-launch-button" onClick={() => setIsOpen(true)}>
          Abrir simulador en pantalla completa <span aria-hidden="true">↗</span>
        </button>
      </article>

      {isOpen && (
        <div
          className="comparison-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="comparison-modal-title"
          ref={dialogRef}
        >
          <button
            type="button"
            className="comparison-close"
            aria-label="Cerrar simulador"
            onClick={() => setIsOpen(false)}
            ref={closeButtonRef}
          >
            <span aria-hidden="true">×</span>
          </button>
          <div className="compound-comparison-breakout comparison-fullscreen">
            <div className="compound-comparison">
        <header className="comparison-header">
          <div><span className="rotulo">Laboratorio visual</span><h3 id="comparison-modal-title">El dinero en el tiempo</h3><p>Interés simple y compuesto con el mismo capital, tasa y plazo.</p></div>
          <div className="comparison-live"><span>Capital <b>{moneyAuto(capital)}</b></span><span>Tasa <b>{num(ratePct, 2)} %</b></span></div>
        </header>

        <div className="comparison-config">
          <label>Capital inicial P<input value={capitalDraft} inputMode="numeric" onChange={(event) => setCapitalDraft(event.target.value)} /></label>
          <div className="comparison-presets"><button type="button" onClick={() => usePreset(100000)}>$100.000</button><button type="button" onClick={() => usePreset(10000000)}>$10 millones</button></div>
          <label>Tasa i por período<input type="number" min="0" step="0.01" value={rateDraft} onChange={(event) => setRateDraft(event.target.value)} /><span>%</span></label>
          <div className="comparison-presets"><button type="button" onClick={() => usePreset(capital, 5)}>5 %</button><button type="button" onClick={() => usePreset(capital, 11)}>11 %</button></div>
          <button type="button" className="comparison-apply" onClick={apply}>Aplicar monto y tasa</button>
        </div>

        <div className="comparison-tabs" role="tablist" aria-label="Vistas del laboratorio">
          {VIEWS.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={view === item.id} onClick={() => setView(item.id)}>
              <b>{item.n}</b>{item.label}
            </button>
          ))}
        </div>

        <section className="comparison-panel" role="tabpanel">
          <header className="comparison-panel-head">
            <div><span>{VIEWS.find((item) => item.id === view).n}</span><div><h3>{VIEWS.find((item) => item.id === view).label}</h3><p>{view === 'growth' ? 'La recta conserva el incremento; la curva cambia la base.' : view === 'equations' ? 'De la suma al factor común; del producto repetido a la potencia.' : 'Base, interés y monto: cada fila conserva la evidencia.'}</p></div></div>
            <b>{period === 0 ? 'Inicio' : `Período ${period}`}</b>
          </header>
          {view === 'growth' && <GrowthView rows={rows} period={period} />}
          {view === 'equations' && <EquationsView rows={rows} period={period} ratePct={ratePct} />}
          {view === 'history' && <HistoryView rows={rows} period={period} />}
          <PeriodControls period={period} onChange={setSafePeriod} />
              </section>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
