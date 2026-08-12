/**
 * Núcleo de fórmulas. Funciones puras, sin dependencias de React:
 * son la única fuente de verdad para todas las calculadoras y gráficas.
 * Convención: `i` y `d` en decimal por período; `n` en la misma unidad de tiempo.
 */

/* ---------- Interés simple ---------- */

export const simpleFuture = (P, i, n) => P * (1 + i * n);
export const simplePresent = (F, i, n) => F / (1 + i * n);
export const simpleRate = (P, F, n) => (F / P - 1) / n;
export const simpleTime = (P, F, i) => (F / P - 1) / i;
export const simpleInterest = (P, i, n) => P * i * n;

/* ---------- Interés compuesto ---------- */

export const compoundFuture = (P, i, n) => P * Math.pow(1 + i, n);
export const compoundPresent = (F, i, n) => F / Math.pow(1 + i, n);
export const compoundRate = (P, F, n) => Math.pow(F / P, 1 / n) - 1;
export const compoundTime = (P, F, i) => Math.log(F / P) / Math.log(1 + i);

/* ---------- Descuentos ---------- */

/** Descuento comercial: los intereses se calculan sobre el valor nominal. */
export function commercialDiscount(F, d, n) {
  const D = F * d * n;
  return { D, Ve: F - D, valido: d * n < 1 };
}

/** Descuento racional o justo: los intereses se calculan sobre el valor efectivo. */
export function rationalDiscount(F, d, n) {
  const Ve = F / (1 + d * n);
  return { D: F - Ve, Ve, valido: true };
}

/** Tasa de interés simple implícita en un descuento comercial. */
export const impliedRateFromCommercial = (d, n) => d / (1 - d * n);

/* ---------- Traslado de valores y ecuaciones de valor ---------- */

/**
 * Factor que traslada un peso desde el instante `from` hasta `to`.
 * En simple el factor NO es multiplicativo (por eso la fecha focal importa);
 * en compuesto sí lo es (por eso deja de importar).
 */
export function shiftFactor(from, to, i, mode) {
  const k = to - from;
  if (mode === 'compuesto') return Math.pow(1 + i, k);
  return k >= 0 ? 1 + i * k : 1 / (1 + i * -k);
}

/**
 * Resuelve una ecuación de valor con cuotas iguales X.
 * deudas: [{ t, monto }] ; pagos: [{ t }] (todos valen X)
 */
export function solveEqualInstallments({ deudas, pagos, i, mode, focal }) {
  const ladoDeudas = deudas.reduce((acc, d) => acc + d.monto * shiftFactor(d.t, focal, i, mode), 0);
  const coefficients = pagos.map((p) => shiftFactor(p.t, focal, i, mode));
  const suma = coefficients.reduce((a, b) => a + b, 0);
  return { X: ladoDeudas / suma, ladoDeudas, coefficients, suma };
}

/* ---------- Tasas: nominal, efectiva, equivalentes ---------- */

export const periodicFromNominal = (J, m) => J / m;
export const nominalFromPeriodic = (ip, m) => ip * m;

/** Efectiva anual a partir de una nominal anual capitalizable m veces. */
export const effectiveFromNominal = (J, m) => Math.pow(1 + J / m, m) - 1;

/** Nominal anual capitalizable m veces a partir de una efectiva anual. */
export const nominalFromEffective = (ie, m) => (Math.pow(1 + ie, 1 / m) - 1) * m;

/** Periódica equivalente a una efectiva anual, para m períodos por año. */
export const periodicFromEffective = (ie, m) => Math.pow(1 + ie, 1 / m) - 1;

/**
 * Convierte una tasa efectiva de un período a otro.
 * `mesesOrigen`/`mesesDestino`: duración de cada período en meses.
 */
export const equivalentEffective = (i, mesesOrigen, mesesDestino) =>
  Math.pow(1 + i, mesesDestino / mesesOrigen) - 1;

/** Tasa vencida equivalente a una anticipada del mismo período. */
export const vencidaFromAnticipada = (ia) => ia / (1 - ia);

/* ---------- Utilidades ---------- */

/** Número de períodos por año según la etiqueta de periodicidad. */
export const PERIODOS = {
  mensual: { m: 12, meses: 1, label: 'mensual' },
  bimestral: { m: 6, meses: 2, label: 'bimestral' },
  trimestral: { m: 4, meses: 3, label: 'trimestral' },
  cuatrimestral: { m: 3, meses: 4, label: 'cuatrimestral' },
  semestral: { m: 2, meses: 6, label: 'semestral' },
  anual: { m: 1, meses: 12, label: 'anual' },
};

/** Serie de saldos período a período, para tablas y gráficas. */
export function seriesSaldos(P, i, n, mode) {
  const pts = [];
  for (let k = 0; k <= n; k++) {
    pts.push({
      k,
      valor: mode === 'compuesto' ? compoundFuture(P, i, k) : simpleFuture(P, i, k),
    });
  }
  return pts;
}
