import { Aclara, Aside, Callout, Como, Example, Exercise, Formula, Paso, Pasos, Phase, Phases, PorQue, Que, R, Section } from '../../components/ui';
import CashFlowDiagram from '../../components/CashFlowDiagram';
import ValueEquationCalc from '../../components/calc/ValueEquationCalc';

export default function Part4() {
  return (
    <>
      <Section n="4.1" title="El problema que se aborda">
        <p>
          En la vida real las deudas se <strong>renegocian</strong>, o sea, se vuelven a acordar con otras fechas o cuotas: «en vez de pagar como habíamos acordado, ¿puedo
          pagar con dos cuotas en otras fechas?». Para que el cambio sea justo, el nuevo plan de pagos debe producir{' '}
          <strong>el mismo efecto económico</strong> que el original. Pero las cantidades están en fechas distintas y no
          se pueden comparar directamente. La herramienta que lo resuelve es la <strong>ecuación de valor</strong>: una
          igualdad entre dos conjuntos de flujos, todos trasladados a una misma fecha.
        </p>
        <Callout tipo="vocab" titulo="Término nuevo · fecha focal">
          <p>
            La fecha elegida para trasladar y comparar todos los flujos. Es el «punto de encuentro» donde por fin se
            puede usar el signo igual.
          </p>
        </Callout>
      </Section>

      <Section n="4.2" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Imagina que dos amigos quieren comparar sus colecciones de canicas, pero uno cuenta en docenas y el otro de
              una en una. Antes de comparar deben pasar todo a la misma unidad. Con el dinero en el tiempo pasa igual: un
              pago de hoy y un pago de dentro de 6 meses están en «unidades» distintas. La ecuación de valor lleva todos
              los pagos a una misma fecha —como pasar todo a canicas sueltas— y solo entonces los iguala.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              <strong>Regla de oro:</strong> deudas ≡ pagos, pero solo cuando todo está en la fecha focal.
            </p>
            <Formula highlight caption="Todos los flujos, deudas y pagos, trasladados previamente a la fecha focal.">
              {'Σ "deudas" = Σ "pagos"'}
            </Formula>
            <p>¿Cómo se traslada un valor a interés simple? Con las dos operaciones ya conocidas:</p>
            <ul>
              <li>
                Hacia el <strong>futuro</strong> (de t a t + k): multiplicar por (1 + i·k).
              </li>
              <li>
                Hacia el <strong>presente</strong> (de t a t − k): dividir entre (1 + i·k).
              </li>
            </ul>
            <p>
              <strong>Pasos del método:</strong>
            </p>
            <ol>
              <li>Dibujar el flujo de caja con todas las obligaciones originales y todos los pagos propuestos.</li>
              <li>
                Elegir la fecha focal. A interés simple el resultado{' '}
                <strong>cambia ligeramente según la fecha focal elegida</strong> —otra debilidad del modelo—; por
                convención suele usarse la fecha 0 o la del último pago. En interés compuesto este problema desaparece.
              </li>
              <li>Trasladar cada cantidad a la fecha focal.</li>
              <li>Igualar y despejar la incógnita, usualmente el valor de una cuota X.</li>
            </ol>
          </Phase>

          <Phase level={3}>
            <p>
              Una ecuación de valor es la imposición de equivalencia financiera entre dos conjuntos de flujos
              {' '}&#123;(D_j, t_j)&#125; y &#123;(X_k, s_k)&#125; respecto a una fecha focal t_f y una tasa i:
            </p>
            <Formula>{'Σ_j D_j · φ(t_j → t_f) = Σ_k X_k · φ(s_k → t_f)'}</Formula>
            <p>
              donde el factor de traslado a interés simple es φ(t → t_f) = (1 + i·(t_f − t)) si t_f &gt; t, y
              (1 + i·(t − t_f))⁻¹ si t_f &lt; t. Como estos factores <strong>no</strong> satisfacen
              φ(a→b)·φ(b→c) = φ(a→c), la solución depende de t_f. La dependencia es leve en plazos cortos y desaparece
              bajo interés compuesto, donde el factor exponencial sí es multiplicativo.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="4.3" title="Calculadora">
        <p>
          Cambia la fecha focal manteniendo todo lo demás igual: a interés simple la cuota se mueve, a interés compuesto
          no. Es la manera más rápida de ver, con números, la debilidad teórica del modelo lineal.
        </p>
        <ValueEquationCalc />
      </Section>

      <Section n="4.4" title="Ejemplo resuelto">
        <Example etiqueta="Ejemplo · dos cuotas iguales" titulo="¿De cuánto debe ser cada cuota?">
          <Que>
            <p>
              Una compradora adquiere una motocicleta cuyo precio de contado es <strong>$12.000.000</strong> y la pagará
              con <strong>dos cuotas iguales X</strong>, una en el mes 4 y otra en el mes 8, con financiación al{' '}
              <strong>2 % mensual simple</strong>. Hallar X.
            </p>
          </Que>
          <PorQue>
            <p>
              Quien vende debe fijar cuotas que le compensen exactamente el precio de contado
              <Aclara>lo que costaría pagando todo de una vez, hoy</Aclara> más el costo de esperar. Quien compra debe
              poder verificar que no le están cobrando de más. Sin una ecuación de valor, cualquier cifra sería
              arbitraria.
            </p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Dibujar el flujo de caja">
                <p>
                  Desde el punto de vista de quien vende: entrega hoy una moto que vale $12.000.000 y recibe dos cuotas
                  iguales más adelante.
                </p>
                <CashFlowDiagram
                  n={8}
                  unidad="meses"
                  pov="vendedor"
                  flows={[
                    { t: 0, monto: -12000000, label: '12.000.000', dir: 'down' },
                    { t: 4, monto: 1, label: 'X', dir: 'up' },
                    { t: 8, monto: 1, label: 'X', dir: 'up' },
                  ]}
                />
              </Paso>

              <Paso titulo="Elegir la fecha focal">
                <p>
                  Elegimos el <strong>momento 0</strong>, que es donde está el precio de contado. Todo lo demás habrá
                  que traerlo hasta ahí.
                </p>
              </Paso>

              <Paso titulo="Traer cada cuota al momento 0">
                <p>Las dos cuotas vienen del futuro, así que cada una se divide por su factor:</p>
                <Formula>
                  {'"la cuota del mes 4" → frac{X}{1 + 0,02 × 4} = frac{X}{1,08} = 0,92592593 · X\n"la cuota del mes 8" → frac{X}{1 + 0,02 × 8} = frac{X}{1,16} = 0,86206897 · X'}
                </Formula>
                <Aside>
                  Fíjate en los dos factores: 0,926 y 0,862. Cuanto más lejos está el pago, menos pesa visto desde hoy.
                </Aside>
              </Paso>

              <Paso titulo="Plantear la igualdad y despejar">
                <Formula>
                  {'12.000.000 = frac{X}{1,08} + frac{X}{1,16}\n12.000.000 = 0,92592593·X + 0,86206897·X = 1,78799489·X\nX = frac{12.000.000}{1,78799489}'}
                </Formula>
                <Formula highlight>{'X = $6.711.428,57'}</Formula>
              </Paso>

              <Paso titulo="Interpretar el resultado">
                <p>
                  Dos pagos de <R>$6.711.429</R> en los meses 4 y 8 equivalen exactamente a $12.000.000 de contado, al
                  2 % mensual. En total se pagan $13.422.857, es decir $1.422.857 más que de contado. No es un abuso:{' '}
                  <strong>es el precio del tiempo</strong>, lo que cuesta llevarse la moto hoy y pagarla después.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>
      </Section>

      <Section n="4.5" title="Errores frecuentes">
        <Callout tipo="error">
          <ul>
            <li>
              Igualar cantidades sin trasladarlas («12.000.000 = X + X, luego X = 6.000.000»): ignora el valor del dinero
              en el tiempo y regala los intereses.
            </li>
            <li>Trasladar en la dirección equivocada: multiplicar cuando se debe dividir.</li>
            <li>Cambiar de fecha focal a mitad del cálculo.</li>
          </ul>
        </Callout>
      </Section>

      <Section n="4.6" title="Preguntas y ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Por qué es necesario elegir una fecha focal?">
          <p>
            Porque solo en una fecha común los valores son comparables y el signo «=» tiene sentido financiero. Sin ella
            estaríamos sumando cantidades expresadas en «unidades» distintas.
          </p>
        </Exercise>

        <Exercise
          n={2}
          tipo="Cálculo"
          pregunta="Una deuda de $15.000.000 de hoy se pagará con un abono de $5.000.000 en el mes 3 y un pago final X en el mes 6, al 1,8 % mensual simple, con fecha focal en 0. Halla X."
        >
          <p>
            <Formula>{'15.000.000 = frac{5.000.000}{1,054} + frac{X}{1,108}\n15.000.000 − 4.743.833 = frac{X}{1,108}\nX = 10.256.167 × 1,108\nX = $11.363.833'}</Formula>
          </p>
        </Exercise>

        <Exercise
          n={3}
          tipo="Interpretación"
          pregunta="En el diagrama del ejemplo anterior, ¿por qué las X apuntan hacia arriba desde el punto de vista del vendedor?"
        >
          <p>
            Porque para el vendedor son entradas de dinero. Desde el punto de vista de la compradora el mismo diagrama se
            dibuja al revés: la moto entra en el mes 0 y las cuotas salen en los meses 4 y 8.
          </p>
        </Exercise>
      </Section>

      <Section n="4.7" title="Aplicación real">
        <Callout tipo="real">
          <p>
            Refinanciar una deuda —volver a pactarla con otro plan de pago—, cambiar las fechas de las cuotas, juntar varias
            deudas en una sola, y cualquier venta a plazos con cuotas en fechas poco regulares.
          </p>
        </Callout>
      </Section>
    </>
  );
}
