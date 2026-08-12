import { useState } from 'react';
import { Calc, Controls, Field, Output, Readout, Segmented, Stats, Trace, Warn } from '../controls';
import { money, moneyAuto, num, percent } from '../../lib/format';
import { simpleFuture, simplePresent, simpleRate, simpleTime } from '../../lib/finance';

const INCOGNITAS = [
  { value: 'F', label: 'F' },
  { value: 'P', label: 'P' },
  { value: 'i', label: 'i' },
  { value: 'n', label: 'n' },
];

/**
 * Resuelve F = P(1 + i·n) para cualquiera de las cuatro variables.
 * Es la regla práctica del tema: con tres datos siempre se despeja el cuarto.
 */
export default function SimpleInterestCalc({ inicial = {} }) {
  const [incognita, setIncognita] = useState(inicial.incognita ?? 'F');
  const [P, setP] = useState(inicial.P ?? 6000000);
  const [F, setF] = useState(inicial.F ?? 7200000);
  const [iPct, setIPct] = useState(inicial.iPct ?? 2.5);
  const [n, setN] = useState(inicial.n ?? 8);
  const [unidad, setUnidad] = useState(inicial.unidad ?? 'meses');

  const i = iPct / 100;
  let valor, etiqueta, formula, lineas, aviso = null;

  if (incognita === 'F') {
    valor = simpleFuture(P, i, n);
    etiqueta = 'Valor futuro F';
    formula = 'F = P(1 + i·n)';
    lineas = [
      { h: 'F =', t: `${moneyAuto(P)} × (1 + ${num(i, 4)} × ${num(n, 2)})` },
      { h: '  =', t: `${moneyAuto(P)} × ${num(1 + i * n, 6)}` },
      { h: '  =', t: money(valor) },
    ];
  } else if (incognita === 'P') {
    valor = simplePresent(F, i, n);
    etiqueta = 'Valor presente P';
    formula = 'P = F / (1 + i·n)';
    lineas = [
      { h: 'P =', t: `${moneyAuto(F)} / (1 + ${num(i, 4)} × ${num(n, 2)})` },
      { h: '  =', t: `${moneyAuto(F)} / ${num(1 + i * n, 6)}` },
      { h: '  =', t: money(valor) },
    ];
  } else if (incognita === 'i') {
    valor = simpleRate(P, F, n);
    etiqueta = `Tasa i (${unidad === 'meses' ? 'mensual' : 'por período'})`;
    formula = 'i = (F/P − 1) / n';
    lineas = [
      { h: 'F/P =', t: num(F / P, 6) },
      { h: 'i =', t: `(${num(F / P, 6)} − 1) / ${num(n, 2)}` },
      { h: '  =', t: `${num(valor, 6)} = ${percent(valor, 4)}` },
    ];
    if (F <= P) aviso = 'Para que exista una tasa positiva se necesita F mayor que P.';
  } else {
    valor = simpleTime(P, F, i);
    etiqueta = `Tiempo n (${unidad})`;
    formula = 'n = (F/P − 1) / i';
    lineas = [
      { h: 'F/P =', t: num(F / P, 6) },
      { h: 'n =', t: `(${num(F / P, 6)} − 1) / ${num(i, 4)}` },
      { h: '  =', t: `${num(valor, 3)} ${unidad}` },
    ];
    if (F <= P) aviso = 'Para que el tiempo sea positivo se necesita F mayor que P.';
  }

  const Pv = incognita === 'P' ? valor : P;
  const Fv = incognita === 'F' ? valor : F;
  const iv = incognita === 'i' ? valor : i;
  const nv = incognita === 'n' ? valor : n;
  const interes = Fv - Pv;

  const valorMostrado =
    incognita === 'i' ? percent(valor, 4) : incognita === 'n' ? `${num(valor, 3)} ${unidad}` : money(valor);

  return (
    <Calc titulo="Interés simple · F = P(1 + i·n)" chip="Calculadora">
      <Controls>
        <Segmented label="¿Qué quiero hallar?" value={incognita} onChange={setIncognita} options={INCOGNITAS} />
        {incognita !== 'P' && (
          <Field label="Capital inicial P" value={P} onChange={setP} min={100000} max={50000000} step={100000} />
        )}
        {incognita !== 'F' && (
          <Field label="Valor futuro F" value={F} onChange={setF} min={100000} max={80000000} step={100000} />
        )}
        {incognita !== 'i' && (
          <Field label="Tasa i" suffix="% por período" value={iPct} onChange={setIPct} min={0.1} max={10} step={0.05} />
        )}
        {incognita !== 'n' && (
          <Field label="Número de períodos n" value={n} onChange={setN} min={1} max={60} step={1} decimales={0} />
        )}
        <Segmented
          label="Unidad de tiempo"
          value={unidad}
          onChange={setUnidad}
          options={[
            { value: 'meses', label: 'Meses' },
            { value: 'trimestres', label: 'Trimestres' },
            { value: 'años', label: 'Años' },
          ]}
        />
      </Controls>

      <Output>
        <Readout
          label={etiqueta}
          value={valorMostrado}
          nota={`La tasa y el número de períodos están ambos en ${unidad}: coherencia de unidades.`}
        />
        {aviso && <Warn>{aviso}</Warn>}
        <Trace lines={[formula, ...lineas]} />
        <Stats
          items={[
            { k: 'Intereses I', v: moneyAuto(interes) },
            { k: 'Factor (1+i·n)', v: num(1 + iv * nv, 6) },
            { k: 'Interés por período', v: moneyAuto(Pv * iv) },
          ]}
        />
      </Output>
    </Calc>
  );
}
