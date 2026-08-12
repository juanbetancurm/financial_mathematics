import { useState } from 'react';
import { Calc, Controls, Field, Output, Readout, Segmented, Stats, Trace, Warn } from '../controls';
import { money, moneyAuto, num, percent } from '../../lib/format';
import { compoundFuture, compoundPresent, compoundRate, compoundTime, simpleFuture } from '../../lib/finance';

const INCOGNITAS = [
  { value: 'F', label: 'F' },
  { value: 'P', label: 'P' },
  { value: 'i', label: 'i' },
  { value: 'n', label: 'n' },
];

/** Resuelve F = P(1 + i)^n para cualquiera de las cuatro variables. */
export default function CompoundCalc({ inicial = {} }) {
  const [incognita, setIncognita] = useState(inicial.incognita ?? 'F');
  const [P, setP] = useState(inicial.P ?? 2000000);
  const [F, setF] = useState(inicial.F ?? 2262816);
  const [iPct, setIPct] = useState(inicial.iPct ?? 2.5);
  const [n, setN] = useState(inicial.n ?? 5);
  const [unidad, setUnidad] = useState(inicial.unidad ?? 'meses');

  const i = iPct / 100;
  let valor, etiqueta, formula, lineas, aviso = null;

  if (incognita === 'F') {
    valor = compoundFuture(P, i, n);
    etiqueta = 'Valor futuro F';
    formula = 'F = P(1 + i)^n';
    lineas = [
      { h: 'F =', t: `${moneyAuto(P)} × (1 + ${num(i, 4)})^${num(n, 2)}` },
      { h: '  =', t: `${moneyAuto(P)} × ${num(Math.pow(1 + i, n), 8)}` },
      { h: '  =', t: money(valor) },
    ];
  } else if (incognita === 'P') {
    valor = compoundPresent(F, i, n);
    etiqueta = 'Valor presente P';
    formula = 'P = F / (1 + i)^n';
    lineas = [
      { h: '(1+i)^n =', t: num(Math.pow(1 + i, n), 8) },
      { h: 'P =', t: `${moneyAuto(F)} / ${num(Math.pow(1 + i, n), 8)}` },
      { h: '  =', t: money(valor) },
    ];
  } else if (incognita === 'i') {
    valor = compoundRate(P, F, n);
    etiqueta = 'Tasa i por período';
    formula = 'i = (F/P)^(1/n) − 1     ← radicación';
    lineas = [
      { h: 'F/P =', t: num(F / P, 6) },
      { h: 'raíz n:', t: `${num(F / P, 6)}^(1/${num(n, 2)}) = ${num(Math.pow(F / P, 1 / n), 8)}` },
      { h: 'i =', t: percent(valor, 4) },
      { h: 'Ojo:', t: `repartir linealmente daría ${percent((F / P - 1) / n, 4)}, que es incorrecto.` },
    ];
    if (F <= P || n <= 0) aviso = 'Se necesita F mayor que P y n positivo.';
  } else {
    valor = compoundTime(P, F, i);
    etiqueta = `Tiempo n (${unidad})`;
    formula = 'n = ln(F/P) / ln(1 + i)     ← logaritmos';
    lineas = [
      { h: 'F/P =', t: num(F / P, 6) },
      { h: 'ln(F/P) =', t: num(Math.log(F / P), 6) },
      { h: 'ln(1+i) =', t: num(Math.log(1 + i), 6) },
      { h: 'n =', t: `${num(valor, 3)} ${unidad}` },
    ];
    if (F <= P) aviso = 'Se necesita F mayor que P.';
  }

  const Pv = incognita === 'P' ? valor : P;
  const Fv = incognita === 'F' ? valor : F;
  const iv = incognita === 'i' ? valor : i;
  const nv = incognita === 'n' ? valor : n;
  const equivalenteSimple = simpleFuture(Pv, iv, nv);

  const valorMostrado =
    incognita === 'i' ? percent(valor, 4) : incognita === 'n' ? `${num(valor, 3)} ${unidad}` : money(valor);

  return (
    <Calc titulo="Interés compuesto · F = P(1 + i)ⁿ" chip="Calculadora">
      <Controls>
        <Segmented label="¿Qué quiero hallar?" value={incognita} onChange={setIncognita} options={INCOGNITAS} />
        {incognita !== 'P' && (
          <Field label="Capital inicial P" value={P} onChange={setP} min={100000} max={50000000} step={100000} />
        )}
        {incognita !== 'F' && (
          <Field label="Valor futuro F" value={F} onChange={setF} min={100000} max={99000000} step={100000} />
        )}
        {incognita !== 'i' && (
          <Field label="Tasa i" suffix="% por período" value={iPct} onChange={setIPct} min={0.1} max={12} step={0.05} />
        )}
        {incognita !== 'n' && (
          <Field label="Número de períodos n" value={n} onChange={setN} min={1} max={120} step={1} decimales={0} />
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
          nota="Cada período multiplica por el mismo factor (1 + i): el exponente cuenta cuántas veces se aplicó."
        />
        {aviso && <Warn>{aviso}</Warn>}
        <Trace lines={[formula, ...lineas]} />
        <Stats
          items={[
            { k: 'Intereses I', v: moneyAuto(Fv - Pv) },
            { k: 'Factor (1+i)ⁿ', v: num(Math.pow(1 + iv, nv), 6) },
            { k: 'A interés simple sería', v: moneyAuto(equivalenteSimple) },
            { k: 'Interés sobre interés', v: moneyAuto(Fv - equivalenteSimple) },
          ]}
        />
      </Output>
    </Calc>
  );
}
