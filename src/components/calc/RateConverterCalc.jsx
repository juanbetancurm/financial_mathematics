import { useState } from 'react';
import { Calc, Controls, Field, Output, Readout, Segmented, Select, Stats, Trace } from '../controls';
import { num, percent } from '../../lib/format';
import { PERIODOS, effectiveFromNominal, equivalentEffective, nominalFromEffective } from '../../lib/finance';

const OPCIONES = Object.entries(PERIODOS).map(([k, v]) => ({ value: k, label: `${v.label} (m = ${v.m})` }));

/**
 * Traductor de tasas. Todo pasa por la efectiva anual, que es la única base
 * en la que dos anuncios distintos se pueden comparar.
 */
export default function RateConverterCalc({ inicial = {} }) {
  const [tipo, setTipo] = useState(inicial.tipo ?? 'nominal');
  const [valorPct, setValorPct] = useState(inicial.valorPct ?? 24);
  const [periodo, setPeriodo] = useState(inicial.periodo ?? 'trimestral');
  const [destino, setDestino] = useState(inicial.destino ?? 'mensual');

  const v = valorPct / 100;
  const { m, meses, label } = PERIODOS[periodo];
  const dest = PERIODOS[destino];

  let ip, ie, nominalOrigen;
  if (tipo === 'nominal') {
    ip = v / m;
    ie = effectiveFromNominal(v, m);
    nominalOrigen = v;
  } else if (tipo === 'periodica') {
    ip = v;
    ie = Math.pow(1 + v, m) - 1;
    nominalOrigen = v * m;
  } else {
    ie = v;
    ip = Math.pow(1 + v, 1 / m) - 1;
    nominalOrigen = ip * m;
  }

  const ipDestino = Math.pow(1 + ie, 1 / dest.m) - 1;
  const nominalDestino = nominalFromEffective(ie, dest.m);
  const equivalenteDirecta = equivalentEffective(ip, meses, dest.meses);

  const trazas = {
    nominal: [
      'Nominal → periódica → efectiva anual',
      { h: 'i_p =', t: `J / m = ${percent(v, 2)} / ${m} = ${percent(ip, 4)} ${label}` },
      { h: 'i_e =', t: `(1 + ${num(ip, 6)})^${m} − 1 = ${percent(ie, 4)} efectivo anual` },
    ],
    periodica: [
      'Periódica → efectiva anual',
      { h: 'i_e =', t: `(1 + ${num(ip, 6)})^${m} − 1 = ${percent(ie, 4)} efectivo anual` },
      { h: 'J =', t: `i_p × m = ${percent(ip, 4)} × ${m} = ${percent(nominalOrigen, 4)} nominal` },
    ],
    efectiva: [
      'Efectiva anual → periódica (raíz, nunca división)',
      { h: 'i_p =', t: `(1 + ${num(v, 6)})^(1/${m}) − 1 = ${percent(ip, 4)} ${label}` },
      { h: 'J =', t: `${percent(ip, 4)} × ${m} = ${percent(nominalOrigen, 4)} nominal` },
    ],
  };

  return (
    <Calc titulo="Traductor de tasas · nominal, efectiva y equivalentes" chip="Calculadora">
      <Controls>
        <Segmented
          label="La tasa que tengo es…"
          value={tipo}
          onChange={setTipo}
          options={[
            { value: 'nominal', label: 'Nominal' },
            { value: 'periodica', label: 'Periódica' },
            { value: 'efectiva', label: 'Efectiva anual' },
          ]}
        />
        <Field
          label={tipo === 'efectiva' ? 'Tasa efectiva anual' : 'Valor de la tasa'}
          suffix="%"
          value={valorPct}
          onChange={setValorPct}
          min={0.5}
          max={60}
          step={0.1}
        />
        {tipo !== 'efectiva' && (
          <Select
            label={tipo === 'nominal' ? 'Capitalizable…' : 'Período de la tasa'}
            value={periodo}
            onChange={setPeriodo}
            options={OPCIONES}
          />
        )}
        {tipo === 'efectiva' && (
          <Select label="Quiero verla como tasa…" value={periodo} onChange={setPeriodo} options={OPCIONES} />
        )}
        <Select label="Convertir además a período…" value={destino} onChange={setDestino} options={OPCIONES} />
      </Controls>

      <Output>
        <Readout
          label="Tasa efectiva anual (la base común)"
          value={percent(ie, 4)}
          nota="Es la única forma de comparar dos anuncios expresados en dialectos distintos."
        />
        <Trace lines={trazas[tipo]} />
        <Stats
          items={[
            { k: `Periódica ${label}`, v: percent(ip, 4) },
            { k: `Periódica ${dest.label}`, v: percent(ipDestino, 4) },
            { k: `Nominal cap. ${dest.label}`, v: percent(nominalDestino, 4) },
            { k: 'Nominal del origen', v: percent(nominalOrigen, 4) },
          ]}
        />
        <Trace
          lines={[
            `Equivalencia directa entre períodos: (1 + i_${label[0].toUpperCase()})^(${dest.meses}/${meses}) − 1`,
            { h: '  =', t: `${percent(equivalenteDirecta, 4)} ${dest.label}` },
            {
              h: 'Ojo:',
              t: `multiplicar o dividir daría ${percent((ip * dest.meses) / meses, 4)} — incorrecto, porque la conversión es geométrica.`,
            },
          ]}
        />
      </Output>
    </Calc>
  );
}
