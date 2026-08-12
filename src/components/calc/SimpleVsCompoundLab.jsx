import { useState } from 'react';
import { Calc, Controls, Field, Output, Segmented, Stats } from '../controls';
import GrowthChart from '../GrowthChart';
import { moneyAuto, num, percent } from '../../lib/format';
import { compoundFuture, simpleFuture } from '../../lib/finance';

/** Laboratorio visual: la recta contra la curva, y la brecha entre ambas. */
export default function SimpleVsCompoundLab({ inicial = {} }) {
  const [P, setP] = useState(inicial.P ?? 2000000);
  const [iPct, setIPct] = useState(inicial.iPct ?? 2.5);
  const [n, setN] = useState(inicial.n ?? 24);
  const [ver, setVer] = useState('ambos');

  const i = iPct / 100;
  const fs = simpleFuture(P, i, n);
  const fc = compoundFuture(P, i, n);
  const brecha = fc - fs;

  return (
    <Calc titulo="Laboratorio: recta contra curva" chip="Gráfica" layout="ancho">
      <Controls>
        <Field label="Capital inicial P" value={P} onChange={setP} min={100000} max={20000000} step={100000} />
        <Field label="Tasa i" suffix="% por período" value={iPct} onChange={setIPct} min={0.25} max={8} step={0.25} />
        <Field label="Períodos n" value={n} onChange={setN} min={3} max={120} step={1} decimales={0} />
        <Segmented
          label="Mostrar"
          value={ver}
          onChange={setVer}
          options={[
            { value: 'ambos', label: 'Ambos' },
            { value: 'simple', label: 'Simple' },
            { value: 'compuesto', label: 'Compuesto' },
          ]}
        />
        <Stats
          items={[
            { k: 'Simple', v: moneyAuto(fs) },
            { k: 'Compuesto', v: moneyAuto(fc) },
            { k: 'Brecha', v: moneyAuto(brecha) },
            { k: 'Brecha / P', v: percent(brecha / P, 2) },
          ]}
        />
      </Controls>

      <Output>
        <GrowthChart
          P={P}
          i={i}
          n={n}
          mostrarSimple={ver !== 'compuesto'}
          mostrarCompuesto={ver !== 'simple'}
          caption={`Con ${moneyAuto(P)} al ${num(iPct, 2)} % por período: a interés simple el capital crece en escalones iguales (recta); a interés compuesto cada período parte de una base mayor (curva). Mueve los períodos y observa cómo la franja sombreada entre ambas —los intereses sobre intereses— se abre.`}
        />
      </Output>
    </Calc>
  );
}
