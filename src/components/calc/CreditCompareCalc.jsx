import { useState } from 'react';
import { Calc, Controls, Field, Output, Readout, Select, Stats } from '../controls';
import { moneyAuto, percent } from '../../lib/format';
import { PERIODOS, effectiveFromNominal } from '../../lib/finance';

const OPCIONES = Object.entries(PERIODOS).map(([k, v]) => ({ value: k, label: `${v.label} (m = ${v.m})` }));

/** Dos anuncios de tasa nominal, traducidos a la misma base para poder elegir. */
export default function CreditCompareCalc({ inicial = {} }) {
  const [ja, setJa] = useState(inicial.ja ?? 24);
  const [ma, setMa] = useState(inicial.ma ?? 'mensual');
  const [jb, setJb] = useState(inicial.jb ?? 24);
  const [mb, setMb] = useState(inicial.mb ?? 'trimestral');
  const [monto, setMonto] = useState(inicial.monto ?? 10000000);

  const iea = effectiveFromNominal(ja / 100, PERIODOS[ma].m);
  const ieb = effectiveFromNominal(jb / 100, PERIODOS[mb].m);
  const barato = iea < ieb ? 'A' : ieb < iea ? 'B' : 'empate';
  const costoA = monto * iea;
  const costoB = monto * ieb;

  return (
    <Calc titulo="¿Cuál crédito conviene?" chip="Comparador">
      <Controls>
        <Field label="Crédito A · tasa nominal anual" suffix="%" value={ja} onChange={setJa} min={1} max={60} step={0.1} />
        <Select label="A · capitalizable" value={ma} onChange={setMa} options={OPCIONES} />
        <Field label="Crédito B · tasa nominal anual" suffix="%" value={jb} onChange={setJb} min={1} max={60} step={0.1} />
        <Select label="B · capitalizable" value={mb} onChange={setMb} options={OPCIONES} />
        <Field label="Monto de referencia" value={monto} onChange={setMonto} min={1000000} max={100000000} step={1000000} />
      </Controls>

      <Output>
        <Readout
          label={barato === 'empate' ? 'Las dos cuestan lo mismo' : `Conviene el crédito ${barato}`}
          value={
            barato === 'empate'
              ? percent(iea, 4)
              : `${percent(Math.min(iea, ieb), 4)} frente a ${percent(Math.max(iea, ieb), 4)}`
          }
          nota={
            barato === 'empate'
              ? 'Distinto anuncio, mismo costo real: son tasas equivalentes.'
              : `Sobre ${moneyAuto(monto)} en un año, la diferencia de costo es ${moneyAuto(Math.abs(costoA - costoB))}.`
          }
        />
        <Stats
          items={[
            { k: 'A · periódica', v: percent(ja / 100 / PERIODOS[ma].m, 4) },
            { k: 'A · efectiva anual', v: percent(iea, 4) },
            { k: 'B · periódica', v: percent(jb / 100 / PERIODOS[mb].m, 4) },
            { k: 'B · efectiva anual', v: percent(ieb, 4) },
          ]}
        />
        <p style={{ fontSize: '0.88rem', color: 'var(--text-3)', margin: 0 }}>
          Pon la misma tasa nominal en ambos y cambia solo la frecuencia de capitalización: a igual nominal, más
          capitalizaciones significan mayor costo efectivo para quien debe.
        </p>
      </Output>
    </Calc>
  );
}
