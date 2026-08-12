import { useState } from 'react';
import { Calc, Controls, Field, Output, Readout, Segmented, Stats, Trace } from '../controls';
import CashFlowDiagram from '../CashFlowDiagram';
import { money, moneyAuto, num, percent } from '../../lib/format';
import { shiftFactor, solveEqualInstallments } from '../../lib/finance';

/**
 * Ecuación de valor con dos cuotas iguales X.
 * Cambiar la fecha focal deja ver la diferencia central entre los dos modelos:
 * a interés simple el resultado se mueve; a interés compuesto no.
 */
export default function ValueEquationCalc({ inicial = {} }) {
  const [modo, setModo] = useState(inicial.modo ?? 'simple');
  const [deuda, setDeuda] = useState(inicial.deuda ?? 12000000);
  const [iPct, setIPct] = useState(inicial.iPct ?? 2);
  const [t1, setT1] = useState(inicial.t1 ?? 4);
  const [t2, setT2] = useState(inicial.t2 ?? 8);
  const [dondeFocal, setDondeFocal] = useState(inicial.dondeFocal ?? 'inicio');

  const i = iPct / 100;
  const maxT = Math.max(t1, t2);
  // La fecha focal se guarda como "inicio" o "final" para que siga siendo válida
  // aunque el usuario mueva los meses de las cuotas.
  const focal = dondeFocal === 'inicio' ? 0 : maxT;
  const otraFocal = dondeFocal === 'inicio' ? maxT : 0;

  const pagos = [{ t: t1 }, { t: t2 }];
  const deudas = [{ t: 0, monto: deuda }];
  const { X, coefficients } = solveEqualInstallments({ deudas, pagos, i, mode: modo, focal });

  // Mismo problema resuelto en la otra fecha focal, para mostrar la dependencia.
  const alt = solveEqualInstallments({ deudas, pagos, i, mode: modo, focal: otraFocal });
  const desviacion = Math.abs(alt.X - X);

  return (
    <Calc titulo="Ecuación de valor · dos cuotas iguales" chip="Calculadora" layout="ancho">
      <Controls>
        <Segmented
          label="Modelo de acumulación"
          value={modo}
          onChange={setModo}
          options={[
            { value: 'simple', label: 'Simple' },
            { value: 'compuesto', label: 'Compuesto' },
          ]}
        />
        <Field label="Valor de contado (deuda en t = 0)" value={deuda} onChange={setDeuda} min={1000000} max={80000000} step={500000} />
        <Field label="Tasa i" suffix="% mensual" value={iPct} onChange={setIPct} min={0.25} max={6} step={0.05} />
        <Field label="Mes de la primera cuota" value={t1} onChange={setT1} min={1} max={24} step={1} decimales={0} />
        <Field label="Mes de la segunda cuota" value={t2} onChange={setT2} min={1} max={36} step={1} decimales={0} />
        <Segmented
          label="Fecha focal"
          value={dondeFocal}
          onChange={setDondeFocal}
          options={[
            { value: 'inicio', label: 'Mes 0' },
            { value: 'final', label: `Mes ${maxT}` },
          ]}
        />
      </Controls>

      <Output>
        <Readout
          label="Valor de cada cuota X"
          value={money(X)}
          nota={`Total pagado ${moneyAuto(2 * X)} · sobrecosto respecto al contado ${moneyAuto(2 * X - deuda)}.`}
        />
        <Trace
          lines={[
            `Σ deudas (en la fecha focal ${focal}) = Σ pagos (en la fecha focal ${focal})`,
            {
              h: 'Deuda →',
              t: `${moneyAuto(deuda)} × ${num(shiftFactor(0, focal, i, modo), 8)} = ${money(
                deuda * shiftFactor(0, focal, i, modo)
              )}`,
            },
            { h: `X del mes ${t1} →`, t: `X × ${num(coefficients[0], 8)}` },
            { h: `X del mes ${t2} →`, t: `X × ${num(coefficients[1], 8)}` },
            { h: 'X =', t: `${money(deuda * shiftFactor(0, focal, i, modo))} / ${num(coefficients[0] + coefficients[1], 8)}` },
            { h: '  =', t: money(X) },
          ]}
        />
        <Stats
          items={[
            { k: `Con fecha focal ${otraFocal}`, v: moneyAuto(alt.X) },
            { k: 'Diferencia entre fechas focales', v: moneyAuto(desviacion) },
            { k: 'Desviación relativa', v: percent(desviacion / X, 4) },
          ]}
        />
        <p style={{ fontSize: '0.88rem', color: 'var(--text-3)', margin: 0 }}>
          {modo === 'compuesto'
            ? 'A interés compuesto la diferencia entre fechas focales es cero: el factor (1+i)ⁿ es multiplicativo, así que trasladar todo a una u otra fecha da la misma respuesta.'
            : 'A interés simple la respuesta cambia según la fecha focal elegida. Esa inconsistencia es una debilidad real del modelo, no un error de cálculo.'}
        </p>
        <CashFlowDiagram
          n={maxT}
          unidad="meses"
          pov="vendedor"
          flows={[
            { t: 0, monto: -deuda, label: moneyAuto(deuda), dir: 'down' },
            { t: t1, monto: X, label: 'X', dir: 'up' },
            { t: t2, monto: X, label: 'X', dir: 'up' },
          ]}
          caption="El vendedor entrega el bien hoy (salida) y recibe las dos cuotas en sus fechas (entradas)."
        />
      </Output>
    </Calc>
  );
}
