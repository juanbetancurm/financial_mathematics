import { useId } from 'react';
import { num } from '../lib/format';

/**
 * `layout="ancho"` apila los controles arriba y deja la salida a todo el ancho.
 * Es lo que necesitan las calculadoras cuyo resultado es un SVG: en dos columnas
 * la gráfica se queda en ~300 px y sus rótulos dejan de leerse.
 */
export function Calc({ titulo, chip, layout = 'columnas', children }) {
  return (
    <div className="calc">
      <div className="calc-head">
        {chip && <span className="chip">{chip}</span>}
        <b>{titulo}</b>
      </div>
      <div className={`calc-body${layout === 'ancho' ? ' calc-ancho' : ''}`}>{children}</div>
    </div>
  );
}

export const Controls = ({ children }) => <div className="calc-controls">{children}</div>;
export const Output = ({ children }) => <div className="calc-output">{children}</div>;

/** Campo numérico con slider opcional. */
export function Field({ label, value, onChange, min, max, step = 1, suffix, hint, slider = true, decimales = 2 }) {
  const id = useId();
  const clamp = (v) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, v));
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {suffix ? ` (${suffix})` : ''}
      </label>
      <div className="field-row">
        <input
          id={id}
          type="number"
          value={Number.isFinite(value) ? value : ''}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const v = Number(e.target.value);
            onChange(Number.isFinite(v) ? clamp(v) : value);
          }}
        />
      </div>
      {slider && min !== undefined && max !== undefined && (
        <input
          type="range"
          aria-label={`${label} (deslizador)`}
          value={Number.isFinite(value) ? value : min}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      )}
      {hint && <span className="hint">{hint}</span>}
      {!hint && slider && min !== undefined && (
        <span className="hint">
          {num(min, decimales)} – {num(max, decimales)}
        </span>
      )}
    </div>
  );
}

/** Selector segmentado (2–4 opciones). */
export function Segmented({ label, value, onChange, options }) {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      <div className="seg" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Select({ label, value, onChange, options }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Readout({ label, value, nota }) {
  return (
    <div className="readout">
      <div className="readout-label">{label}</div>
      <div className="readout-value">{value}</div>
      {nota && <div className="readout-note">{nota}</div>}
    </div>
  );
}

export function Stats({ items }) {
  return (
    <div className="stat-row">
      {items.map((it, k) => (
        <div className="stat" key={k}>
          <div className="k">{it.k}</div>
          <div className="v">{it.v}</div>
        </div>
      ))}
    </div>
  );
}

/** Traza del cálculo, línea a línea. */
export function Trace({ lines }) {
  return (
    <div className="trace">
      {lines.map((l, k) => (
        <div key={k}>
          {typeof l === 'string' ? l : (
            <>
              <span className="th">{l.h}</span> <span className="tk">{l.t}</span>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export const Warn = ({ children }) => <div className="warn-inline">{children}</div>;
