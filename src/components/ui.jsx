import { useId, useState } from 'react';
import { Ecuacion } from './math';

/* ------------------------------------------------------------------
   Sección numerada con ancla
   ------------------------------------------------------------------ */
export function Section({ n, title, id, children }) {
  const slug = id ?? `s-${String(n).replace(/\./g, '-')}`;
  return (
    <section className="section" id={slug}>
      <h2>
        {n && <span className="section-n">{n}</span>}
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------
   Las tres fases de comprensión
   ------------------------------------------------------------------ */
const FASES = {
  1: 'Una forma inicial de verlo',
  2: 'Una forma un poco más técnica de verlo podría ser',
  3: 'Lo que la teoría dice es',
};

export function Phases({ children }) {
  return <div className="phases">{children}</div>;
}

export function Phase({ level = 1, children }) {
  return (
    <article className={`phase phase-${level}`}>
      <div className="phase-label">
        <span className="phase-dot" aria-hidden="true">
          {level}
        </span>
        <span>{FASES[level]}</span>
      </div>
      <div className="phase-body">{children}</div>
    </article>
  );
}

/* ------------------------------------------------------------------
   Fórmula destacada
   ------------------------------------------------------------------ */
export function Formula({ children, caption, highlight = false }) {
  return (
    <figure className={`formula${highlight ? ' highlight' : ''}`}>
      <Ecuacion>{children}</Ecuacion>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export { M } from './math';

/* ------------------------------------------------------------------
   Avisos
   ------------------------------------------------------------------ */
const TITULOS = {
  clave: 'Idea clave',
  nota: 'Atención',
  error: 'Errores frecuentes',
  vocab: 'Vocabulario nuevo',
  real: 'Aplicación real',
};

export function Callout({ tipo = 'clave', titulo, children }) {
  return (
    <aside className={`callout callout-${tipo}`}>
      <div className="callout-title">{titulo ?? TITULOS[tipo]}</div>
      {children}
    </aside>
  );
}

/* ------------------------------------------------------------------
   Tabla
   ------------------------------------------------------------------ */
export function Table({ head, rows, numeric = [] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} className={numeric.includes(i) ? 'num' : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((c, ci) => (
                <td key={ci} className={numeric.includes(ci) ? 'num' : undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------
   Ejemplo resuelto — mantiene la estructura Qué / Por qué / Cómo
   por dentro, pero el título ya no la nombra.
   ------------------------------------------------------------------ */
export function Example({ etiqueta = 'Ejemplo resuelto', titulo, children }) {
  return (
    <div className="example">
      <div className="example-head">
        <span className="kicker">{etiqueta}</span>
        <b>{titulo}</b>
      </div>
      <div className="example-body">{children}</div>
    </div>
  );
}

export function Step({ label, children }) {
  return (
    <div className="example-step">
      <div className="step-label">{label}</div>
      {children}
    </div>
  );
}

export const Que = ({ children }) => <Step label="Qué">{children}</Step>;
export const PorQue = ({ children }) => <Step label="Por qué">{children}</Step>;
export const Como = ({ children }) => <Step label="Cómo">{children}</Step>;

export const R = ({ children }) => <span className="result">{children}</span>;
export const Aside = ({ children }) => <p className="aside-note">{children}</p>;

/**
 * Aclaración en lenguaje llano justo después de un término técnico.
 * Va en un tono más suave para que no compita con la frase principal.
 *   el deudor <Aclara>quien recibió el dinero y debe devolverlo</Aclara>
 */
export function Aclara({ children, prefijo = 'es decir,' }) {
  return (
    <span className="aclara">
      {' '}
      ({prefijo} {children})
    </span>
  );
}

/** Paso numerado de un ejemplo resuelto. */
export function Paso({ n, titulo, children }) {
  return (
    <li className="paso">
      {titulo && <b className="paso-titulo">{titulo}</b>}
      {children}
    </li>
  );
}

export const Pasos = ({ children }) => <ol className="pasos">{children}</ol>;

/* ------------------------------------------------------------------
   Ejercicio con solución oculta
   ------------------------------------------------------------------ */
export function Exercise({ n, tipo, pregunta, children }) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();
  return (
    <div className="exercise">
      <div className="exercise-q">
        <span className="exercise-n" aria-hidden="true">
          {n}
        </span>
        <div>
          {tipo && <span className="badge">{tipo}</span>}
          <p>{pregunta}</p>
        </div>
      </div>
      <button
        type="button"
        className="exercise-toggle"
        aria-expanded={abierto}
        aria-controls={id}
        onClick={() => setAbierto((v) => !v)}
      >
        {abierto ? '▾ Ocultar solución' : '▸ Ver solución'}
      </button>
      {/* Se renderiza siempre y se oculta con `hidden`, para que al imprimir la
          hoja salga con las soluciones incluidas. */}
      <div className="exercise-a" id={id} hidden={!abierto}>
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Preguntas de comprensión (lista de ejercicios)
   ------------------------------------------------------------------ */
export function Exercises({ children }) {
  return <div>{children}</div>;
}
