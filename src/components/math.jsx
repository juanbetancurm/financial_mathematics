/**
 * Composición de fórmulas con estructura matemática real (MathML nativo).
 *
 * MathML lo pintan directamente Chrome, Firefox y Safari: las fracciones se
 * apilan, los exponentes se colocan sobre la línea base y los lectores de
 * pantalla lo anuncian como matemáticas. Cero dependencias y cero bytes.
 *
 * ── Sintaxis de autoría ──────────────────────────────────────────────
 *   frac{a}{b}   fracción apilada       →  a sobre b
 *   a/b          división en línea      →  a / b  (dentro de exponentes, etc.)
 *   x^n  x^{..}  exponente
 *   i_p  i_{..}  subíndice
 *   ( ... )      paréntesis visibles, se estiran con su contenido
 *   { ... }      agrupación invisible
 *   "texto"      prosa dentro de la fórmula
 *   3+ espacios  hueco ancho entre ecuaciones de la misma línea
 *   salto        cada línea es una fila; se alinean por el primer «=»
 *
 * Los decimales van con coma y los miles con punto (12.000.000 = 0,92 · X):
 * el tokenizador trata «.» y «,» como parte del número solo si les sigue un
 * dígito, así que la coma que separa argumentos nunca se confunde.
 */

import { Fragment } from 'react';

const LETRA = /[A-Za-zÁÉÍÓÚáéíóúÑñΣσφπΔμ]/;
const DIGITO = /[0-9]/;

/* ------------------------------------------------------------------ */
/* Tokenizador                                                         */
/* ------------------------------------------------------------------ */
function tokenizar(src) {
  const out = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];

    if (c === ' ') {
      let j = i;
      while (src[j] === ' ') j++;
      out.push({ t: j - i >= 3 ? 'hueco' : 'esp' });
      i = j;
      continue;
    }
    if (c === '"') {
      const fin = src.indexOf('"', i + 1);
      const j = fin === -1 ? src.length : fin;
      out.push({ t: 'texto', v: src.slice(i + 1, j) });
      i = j + 1;
      continue;
    }
    if (src.startsWith('frac{', i)) {
      out.push({ t: 'frac' });
      i += 4; // deja la «{» para que la lea el analizador de grupos
      continue;
    }
    if (c === '{' || c === '}' || c === '^' || c === '_') {
      out.push({ t: c });
      i++;
      continue;
    }
    if (c === '(' || c === ')') {
      out.push({ t: 'par', v: c });
      i++;
      continue;
    }
    if (DIGITO.test(c) || (c === '$' && DIGITO.test(src[i + 1] ?? ''))) {
      let j = c === '$' ? i + 1 : i;
      while (
        j < src.length &&
        (DIGITO.test(src[j]) || ((src[j] === '.' || src[j] === ',') && DIGITO.test(src[j + 1] ?? '')))
      ) {
        j++;
      }
      out.push({ t: 'num', v: src.slice(i, j) });
      i = j;
      continue;
    }
    if (LETRA.test(c)) {
      let j = i;
      while (j < src.length && LETRA.test(src[j])) j++;
      out.push({ t: 'id', v: src.slice(i, j) });
      i = j;
      continue;
    }
    out.push({ t: 'op', v: c });
    i++;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Analizador                                                          */
/* ------------------------------------------------------------------ */
function analizarSecuencia(toks, pos, parar) {
  const nodos = [];
  while (pos.i < toks.length) {
    const tk = toks[pos.i];
    if (parar && tk.t === parar) break;

    const atomo = analizarAtomo(toks, pos);
    if (atomo === null) continue;

    // Postfijos ^ y _ , en cualquier orden, sobre el átomo anterior
    let nodo = atomo;
    let sup = null;
    let sub = null;
    while (pos.i < toks.length && (toks[pos.i].t === '^' || toks[pos.i].t === '_')) {
      const tipo = toks[pos.i].t;
      pos.i++;
      const arg = analizarAtomo(toks, pos);
      if (tipo === '^') sup = arg;
      else sub = arg;
    }
    if (sup && sub) nodo = { k: 'subsup', base: nodo, sub, sup };
    else if (sup) nodo = { k: 'sup', base: nodo, sup };
    else if (sub) nodo = { k: 'sub', base: nodo, sub };

    nodos.push(nodo);
  }
  return nodos;
}

function analizarAtomo(toks, pos) {
  const tk = toks[pos.i];
  if (!tk) return null;

  switch (tk.t) {
    case 'esp':
      pos.i++;
      return null; // MathML ya espacia los operadores
    case 'hueco':
      pos.i++;
      return { k: 'hueco' };
    case 'num':
      pos.i++;
      return { k: 'num', v: tk.v };
    case 'id':
      pos.i++;
      return { k: 'id', v: tk.v };
    case 'texto':
      pos.i++;
      return { k: 'texto', v: tk.v };
    case 'frac': {
      pos.i++; // «frac»
      const num = analizarGrupo(toks, pos);
      const den = analizarGrupo(toks, pos);
      return { k: 'frac', num, den };
    }
    case '{': {
      pos.i++;
      const kids = analizarSecuencia(toks, pos, '}');
      pos.i++; // «}»
      return { k: 'fila', kids };
    }
    case 'par': {
      if (tk.v === ')') {
        pos.i++;
        return { k: 'op', v: ')' };
      }
      pos.i++;
      const kids = [];
      while (pos.i < toks.length && !(toks[pos.i].t === 'par' && toks[pos.i].v === ')')) {
        const a = analizarAtomo(toks, pos);
        if (a === null) continue;
        let n = a;
        let sup = null;
        let sub = null;
        while (pos.i < toks.length && (toks[pos.i].t === '^' || toks[pos.i].t === '_')) {
          const tipo = toks[pos.i].t;
          pos.i++;
          const arg = analizarAtomo(toks, pos);
          if (tipo === '^') sup = arg;
          else sub = arg;
        }
        if (sup && sub) n = { k: 'subsup', base: n, sub, sup };
        else if (sup) n = { k: 'sup', base: n, sup };
        else if (sub) n = { k: 'sub', base: n, sub };
        kids.push(n);
      }
      pos.i++; // «)»
      return { k: 'fila', kids, parentesis: true };
    }
    default:
      pos.i++;
      return { k: 'op', v: tk.v };
  }
}

function analizarGrupo(toks, pos) {
  while (toks[pos.i] && toks[pos.i].t === 'esp') pos.i++;
  if (!toks[pos.i] || toks[pos.i].t !== '{') return { k: 'fila', kids: [] };
  pos.i++;
  const kids = analizarSecuencia(toks, pos, '}');
  pos.i++;
  return { k: 'fila', kids };
}

const analizarLinea = (src) => analizarSecuencia(tokenizar(src), { i: 0 }, null);

/* ------------------------------------------------------------------ */
/* Render a MathML                                                     */
/* ------------------------------------------------------------------ */
// Operadores que deben quedar pegados a lo que siguen (signo, no binario)
const GRANDES = new Set(['Σ', '∑', '∏']);
// Nombres de función: van en redonda y llevan un espacio fino antes del argumento
// (se escribe «ln 3», no «ln3»).
const FUNCIONES = new Set(['log', 'ln', 'exp', 'sen', 'sin', 'cos', 'tan', 'máx', 'mín', 'lím']);

const FINO = ' ';

function pintar(nodo, key) {
  switch (nodo.k) {
    case 'num':
      return <mn key={key}>{nodo.v}</mn>;
    case 'id':
      if (GRANDES.has(nodo.v)) {
        return (
          <mo key={key} largeop="true">
            {nodo.v}
          </mo>
        );
      }
      if (FUNCIONES.has(nodo.v)) {
        return (
          <mrow key={key}>
            <mi mathvariant="normal">{nodo.v}</mi>
            <mspace width="0.18em" />
          </mrow>
        );
      }
      return <mi key={key}>{nodo.v}</mi>;
    // El espacio fino evita que el texto se pegue al número anterior («24 meses»).
    case 'texto':
      return <mtext key={key}>{FINO + nodo.v}</mtext>;
    case 'op':
      return <mo key={key}>{nodo.v}</mo>;
    case 'hueco':
      return <mspace key={key} width="2.4em" />;
    case 'fila':
      return (
        <mrow key={key}>
          {nodo.parentesis && <mo>(</mo>}
          {nodo.kids.map(pintar)}
          {nodo.parentesis && <mo>)</mo>}
        </mrow>
      );
    case 'frac':
      return (
        <mfrac key={key}>
          {envolver(nodo.num)}
          {envolver(nodo.den)}
        </mfrac>
      );
    case 'sup':
      return (
        <msup key={key}>
          {envolver(nodo.base)}
          {envolver(nodo.sup)}
        </msup>
      );
    case 'sub':
      return (
        <msub key={key}>
          {envolver(nodo.base)}
          {envolver(nodo.sub)}
        </msub>
      );
    case 'subsup':
      return (
        <msubsup key={key}>
          {envolver(nodo.base)}
          {envolver(nodo.sub)}
          {envolver(nodo.sup)}
        </msubsup>
      );
    default:
      return null;
  }
}

/** mfrac, msup y msub exigen exactamente 2 (o 3) hijos: todo va dentro de un mrow. */
function envolver(nodo) {
  if (!nodo) return <mrow />;
  if (nodo.k === 'fila' && !nodo.parentesis) return <mrow>{nodo.kids.map(pintar)}</mrow>;
  return <mrow>{pintar(nodo, 0)}</mrow>;
}

/** Parte una línea por el primer «=» de nivel superior, para alinear filas. */
function partirPorIgual(nodos) {
  const k = nodos.findIndex((n) => n.k === 'op' && (n.v === '=' || n.v === '≡'));
  if (k === -1) return null;
  return { izq: nodos.slice(0, k), signo: nodos[k].v, der: nodos.slice(k + 1) };
}

/* ------------------------------------------------------------------ */
/* Componentes públicos                                                */
/* ------------------------------------------------------------------ */

/** Fórmula en bloque. Varias líneas se alinean por el «=». */
export function Ecuacion({ children }) {
  const fuente = String(children).trim();
  const lineas = fuente.split('\n').map((l) => l.trim()).filter(Boolean);

  if (lineas.length === 1) {
    return (
      <math display="block" className="mat mat-una">
        <mrow>{analizarLinea(lineas[0]).map(pintar)}</mrow>
      </math>
    );
  }

  const filas = lineas.map(analizarLinea);
  const partidas = filas.map(partirPorIgual);
  const alineables = partidas.every(Boolean);

  // La alineación por el «=» se hace con CSS Grid, no con <mtable>: Chrome no
  // implementa `columnalign`, y ni `text-align` ni los márgenes automáticos
  // mueven el contenido de una celda MathML (es una caja de bloque interna).
  // Como elementos de una rejilla, en cambio, `justify-self` funciona igual
  // que con cualquier otra caja.
  if (!alineables) {
    return (
      <div className="ecuaciones ecuaciones-libres">
        {filas.map((nodos, k) => (
          <math display="block" className="mat" key={k}>
            <mrow>{nodos.map(pintar)}</mrow>
          </math>
        ))}
      </div>
    );
  }

  return (
    <div className="ecuaciones">
      {partidas.map((p, k) => (
        <Fragment key={k}>
          <math display="block" className="mat eq-izq">
            <mrow>{p.izq.map(pintar)}</mrow>
          </math>
          <math display="block" className="mat eq-signo">
            <mo>{p.signo}</mo>
          </math>
          <math display="block" className="mat eq-der">
            <mrow>{p.der.map(pintar)}</mrow>
          </math>
        </Fragment>
      ))}
    </div>
  );
}

/** Fórmula dentro de un párrafo, con la misma notación. */
export function M({ children }) {
  return (
    <math className="mat mat-inline">
      <mrow>{analizarLinea(String(children).trim()).map(pintar)}</mrow>
    </math>
  );
}
