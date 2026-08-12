const nf = (min, max) =>
  new Intl.NumberFormat('es-CO', { minimumFractionDigits: min, maximumFractionDigits: max });

const f0 = nf(0, 0);
const f2 = nf(2, 2);
const f4 = nf(4, 4);
const f6 = nf(6, 6);

/** $1.234.567,89 — el separador de miles es punto y el decimal es coma. */
export function money(v, decimales = 2) {
  if (!Number.isFinite(v)) return '—';
  const abs = Math.abs(v);
  const cuerpo = decimales === 0 ? f0.format(abs) : f2.format(abs);
  return `${v < 0 ? '−' : ''}$${cuerpo}`;
}

/** Redondea a peso entero cuando la cifra es grande; conserva centavos si es pequeña. */
export function moneyAuto(v) {
  if (!Number.isFinite(v)) return '—';
  return money(v, Math.abs(v) >= 100000 ? 0 : 2);
}

/** 3,5 % — recibe decimal (0,035) y devuelve porcentaje. */
export function percent(v, decimales = 2) {
  if (!Number.isFinite(v)) return '—';
  const fmt = decimales <= 2 ? f2 : decimales <= 4 ? f4 : f6;
  return `${fmt.format(v * 100)} %`;
}

/** Número suelto con decimales controlados (factores, exponentes, etc.). */
export function num(v, decimales = 4) {
  if (!Number.isFinite(v)) return '—';
  const fmt = decimales === 0 ? f0 : decimales <= 2 ? f2 : decimales <= 4 ? f4 : f6;
  return fmt.format(v);
}

/** Convierte "2,5" o "2.5" a 2.5 — el usuario puede escribir con coma. */
export function parseNumber(texto) {
  if (typeof texto === 'number') return texto;
  const limpio = String(texto).replace(/\s/g, '').replace(/\./g, '').replace(',', '.');
  const v = Number(limpio);
  return Number.isFinite(v) ? v : NaN;
}

/** Pluraliza la unidad de tiempo. */
export function periodos(n, unidad = 'mes') {
  const plural = { mes: 'meses', trimestre: 'trimestres', semestre: 'semestres', año: 'años', período: 'períodos' };
  return `${num(n, Number.isInteger(n) ? 0 : 2)} ${n === 1 ? unidad : plural[unidad] ?? unidad + 's'}`;
}
