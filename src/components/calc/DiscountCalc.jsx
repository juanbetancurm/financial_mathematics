import { useState } from 'react';
import { Calc, Controls, Field, Output, Readout, Stats, Trace, Warn } from '../controls';
import { money, moneyAuto, num, percent } from '../../lib/format';
import { commercialDiscount, impliedRateFromCommercial, rationalDiscount } from '../../lib/finance';

/** Descuento comercial frente a descuento racional sobre el mismo documento. */
export default function DiscountCalc({ inicial = {} }) {
  const [F, setF] = useState(inicial.F ?? 36000000);
  const [dPct, setDPct] = useState(inicial.dPct ?? 1.5);
  const [n, setN] = useState(inicial.n ?? 8);

  const d = dPct / 100;
  const com = commercialDiscount(F, d, n);
  const rac = rationalDiscount(F, d, n);
  const diferencia = rac.Ve - com.Ve;
  const iImplicita = impliedRateFromCommercial(d, n);

  return (
    <Calc titulo="Descuento comercial frente a descuento racional" chip="Calculadora">
      <Controls>
        <Field label="Valor nominal F" value={F} onChange={setF} min={1000000} max={200000000} step={1000000} />
        <Field label="Tasa de descuento d" suffix="% por período" value={dPct} onChange={setDPct} min={0.25} max={6} step={0.05} />
        <Field label="Períodos que faltan n" value={n} onChange={setN} min={1} max={36} step={1} decimales={0} />
        <Stats
          items={[
            { k: 'd · n', v: num(d * n, 4) },
            { k: 'Diferencia a favor del vendedor', v: moneyAuto(diferencia) },
          ]}
        />
      </Controls>

      <Output>
        {!com.valido && (
          <Warn>
            Con d·n = {num(d * n, 3)} ≥ 1 el descuento comercial dejaría al vendedor sin nada (o con un valor
            negativo). Es el absurdo que revela por qué este modelo no sirve para plazos largos.
          </Warn>
        )}
        <Readout
          label="Recibe hoy · descuento racional"
          value={money(rac.Ve)}
          nota={`Descuento de ${moneyAuto(rac.D)}. Los intereses se calculan sobre el dinero realmente entregado.`}
        />
        <Readout
          label="Recibe hoy · descuento comercial"
          value={money(com.Ve)}
          nota={`Descuento de ${moneyAuto(com.D)}. Los intereses se calculan sobre el valor nominal, que es mayor.`}
        />
        <Trace
          lines={[
            'Comercial:  D = F·d·n        Ve = F(1 − d·n)',
            { h: 'D =', t: `${moneyAuto(F)} × ${num(d, 4)} × ${n} = ${money(com.D)}` },
            { h: 'Ve =', t: `${moneyAuto(F)} − ${moneyAuto(com.D)} = ${money(com.Ve)}` },
            ' ',
            'Racional:   Ve = F / (1 + d·n)',
            { h: 'Ve =', t: `${moneyAuto(F)} / ${num(1 + d * n, 6)} = ${money(rac.Ve)}` },
            ' ',
            { h: 'Costo real del comercial:', t: `i = d/(1 − d·n) = ${percent(iImplicita, 4)} por período` },
          ]}
        />
        <Stats
          items={[
            { k: 'Tasa pactada d', v: percent(d, 2) },
            { k: 'Tasa que cobra de verdad el comercial', v: percent(iImplicita, 4) },
            { k: 'Sobrecosto', v: percent(iImplicita - d, 4) },
          ]}
        />
      </Output>
    </Calc>
  );
}
