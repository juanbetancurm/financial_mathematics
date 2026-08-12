import { Aclara, Aside, Callout, Como, Example, Exercise, Formula, Paso, Pasos, Phase, Phases, PorQue, Que, R, Section } from '../../components/ui';
import CashFlowDiagram from '../../components/CashFlowDiagram';
import ValueEquationCalc from '../../components/calc/ValueEquationCalc';

export default function Part8() {
  return (
    <>
      <Section n="8.1" title="El problema que se aborda">
        <p>
          El mismo de la Parte 4 —renegociar planes de pago garantizando el mismo efecto económico— pero con la regla de
          capitalización realista. Es lo que hacen los bancos todos los días: juntar varias deudas en una, cambiar de fecha
          las cuotas o sustituir varios pagos por uno solo.
        </p>
      </Section>

      <Section n="8.2" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Es el mismo juego de «pasar todas las canicas a la misma unidad antes de comparar», solo que ahora la
              máquina que traslada el dinero en el tiempo es la bola de nieve: para llevar dinero hacia el futuro lo
              multiplicas por (1+i) tantas veces como períodos avances, y para traerlo al presente lo divides las mismas
              veces. Y hay una buena noticia: con esta máquina no importa a qué fecha lleves todo, porque el resultado
              del reparto justo siempre es el mismo.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              <strong>Pasos del método:</strong>
            </p>
            <ol>
              <li>Dibujar el flujo de caja con las deudas originales y los pagos propuestos, cada uno en su fecha.</li>
              <li>
                Elegir la <strong>fecha focal</strong>. Novedad clave:{' '}
                <strong>a interés compuesto la solución no depende de la fecha focal</strong>, por la propiedad
                multiplicativa del factor (1+i)ⁿ. Así que se elige la más cómoda.
              </li>
              <li>
                Trasladar todo a la fecha focal: hacia el futuro se multiplica por (1+i)^k; hacia el presente se divide
                por (1+i)^k, donde k es la distancia en períodos.
              </li>
              <li>Plantear Σ deudas = Σ pagos en la fecha focal y despejar.</li>
            </ol>
          </Phase>

          <Phase level={3}>
            <p>
              Con factor de traslado φ(t → t_f) = (1+i)^(t_f − t) —válido tanto si t_f es mayor como menor que t, usando
              exponentes negativos—, la propiedad de grupo φ(a→b)·φ(b→c) = φ(a→c) garantiza que la ecuación
            </p>
            <Formula>{'Σ D_j · φ(t_j → t_f) = Σ X_k · φ(s_k → t_f)'}</Formula>
            <p>
              tiene el mismo conjunto solución para todo t_f: multiplicar ambos lados por (1+i)^(t_f′ − t_f) la
              transforma en la ecuación con la otra fecha focal. Esta invariancia es la razón técnica por la que el
              interés compuesto es el estándar teórico de las finanzas. El método se extiende también al cálculo de
              fechas desconocidas y a la resolución numérica cuando la incógnita no se despeja en forma cerrada.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="8.3" title="Calculadora">
        <p>
          Pon el modelo en «compuesto» y alterna la fecha focal: la diferencia entre ambas respuestas cae a cero. Vuelve
          a «simple» y reaparece. Esa es, en una sola pantalla, la diferencia estructural entre los dos modelos.
        </p>
        <ValueEquationCalc inicial={{ modo: 'compuesto', deuda: 25000000, iPct: 1.2, t1: 3, t2: 9 }} />
      </Section>

      <Section n="8.4" title="Ejemplo resuelto">
        <Example etiqueta="Ejemplo · abono y pago final" titulo="¿Cuánto queda por pagar al final?">
          <Que>
            <p>
              Hoy se recibe un préstamo de <strong>$15.000.000</strong> al <strong>1,8 % mensual compuesto</strong>. Se
              pacta pagarlo con $6.000.000 en el mes 5 y un pago final X en el mes 10. Hallar X.
            </p>
          </Que>
          <PorQue>
            <p>
              El banco necesita asegurarse de que los dos pagos le devuelven exactamente su dinero más lo que debe ganar por
              la espera. El cliente necesita saber, sin sorpresas, cuánto tendrá que pagar al final.
            </p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Dibujar el flujo de caja">
                <p>
                  Desde el punto de vista del deudor
                  <Aclara>quien recibe el préstamo y tiene que devolverlo</Aclara>: entra dinero hoy y salen dos pagos.
                </p>
                <CashFlowDiagram
                  n={10}
                  unidad="meses"
                  pov="deudor (quien recibe el préstamo)"
                  flows={[
                    { t: 0, monto: 15000000 },
                    { t: 5, monto: -6000000 },
                    { t: 10, monto: -1, label: 'X', dir: 'down' },
                  ]}
                />
              </Paso>

              <Paso titulo="Elegir la fecha focal">
                <p>
                  Elegimos el <strong>mes 10</strong>. Como todo lo demás está antes, solo habrá que multiplicar: nos
                  ahorramos las divisiones.
                </p>
              </Paso>

              <Paso titulo="Llevar la deuda hasta el mes 10">
                <Formula>{'15.000.000 × (1,018)^{10} = 15.000.000 × 1,195302'}</Formula>
                <Formula>{'= $17.929.536'}</Formula>
              </Paso>

              <Paso titulo="Llevar el abono hasta el mes 10">
                <p>El abono del mes 5 viaja 5 meses, no 10, porque solo hay 5 meses entre el mes 5 y el mes 10:</p>
                <Formula>{'6.000.000 × (1,018)^5 = 6.000.000 × 1,093299'}</Formula>
                <Formula>{'= $6.559.793'}</Formula>
                <Aside>
                  Al llegar al mes 10 la deuda ha «engordado» hasta 17,93 millones, y el abono —que estuvo 5 meses
                  trabajando a favor de quien debe— cubre 6,56 millones de esa cifra.
                </Aside>
              </Paso>

              <Paso titulo="Plantear la igualdad y despejar">
                <Formula>{'17.929.536 = 6.559.793 + X'}</Formula>
                <Formula highlight>{'X = $11.369.742'}</Formula>
              </Paso>

              <Paso titulo="Comprobar cambiando la fecha focal al mes 0">
                <p>Si de verdad da igual dónde comparemos, con la fecha focal en 0 debe salir el mismo número:</p>
                <Formula>
                  {'15.000.000 = frac{6.000.000}{(1,018)^5} + frac{X}{(1,018)^{10}}\n15.000.000 − 5.487.978 = frac{X}{1,195302}\nX = 9.512.022 × 1,195302'}
                </Formula>
                <Formula>{'X ≈ $11.369.742 ✓'}</Formula>
                <p>
                  <R>Misma respuesta</R>. Eso es lo que hace especial al interés compuesto.
                </p>
              </Paso>

              <Paso titulo="Interpretar el resultado">
                <Formula>{'6.000.000 + 11.369.742 = $17.369.742\n17.369.742 − 15.000.000 = $2.369.742'}</Formula>
                <p>
                  Pagar $6.000.000 en el mes 5 y $11.369.742 en el mes 10 equivale exactamente a los $15.000.000
                  recibidos hoy, al 1,8 % mensual. Los $2.369.742 de más son los intereses de la operación.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>
      </Section>

      <Section n="8.5" title="Errores frecuentes">
        <Callout tipo="error">
          <ul>
            <li>Sumar pagos de fechas distintas sin trasladar.</li>
            <li>Contar mal las distancias k: el abono del mes 5 dista 5 períodos del mes 10, no 10.</li>
            <li>Mezclar convenciones: trasladar unos flujos con interés simple y otros con compuesto.</li>
          </ul>
        </Callout>
      </Section>

      <Section n="8.6" title="Preguntas y ejercicios">
        <Exercise
          n={1}
          tipo="Conceptual"
          pregunta="¿Por qué a interés compuesto la fecha focal es irrelevante y a interés simple no?"
        >
          <p>
            Porque (1+i)ᵃ·(1+i)ᵇ = (1+i)⁽ᵃ⁺ᵇ⁾ hace consistentes los traslados encadenados, mientras que el factor lineal
            (1 + i·n) no cumple esa propiedad.
          </p>
        </Exercise>

        <Exercise
          n={2}
          tipo="Cálculo"
          pregunta="Una deuda de $25.000.000 de hoy al 1,2 % mensual se paga con dos cuotas iguales X en los meses 3 y 9. Halla X."
        >
          <p>
            <Formula>{'25.000.000 = frac{X}{(1,012)^3} + frac{X}{(1,012)^9}\n25.000.000 = X(0,964847 + 0,898205) = 1,863052 · X\nX ≈ $13.418.843'}</Formula>
          </p>
        </Exercise>

        <Exercise
          n={3}
          tipo="Interpretación"
          pregunta="Redibuja el flujo del ejemplo anterior desde el punto de vista del banco. ¿Qué cambia?"
        >
          <p>
            Solo los signos: el préstamo es una salida (flecha hacia abajo) en el mes 0 y los dos pagos son entradas
            (flechas hacia arriba). Las magnitudes y la ecuación de valor son idénticas.
          </p>
        </Exercise>
      </Section>

      <Section n="8.7" title="Aplicación real">
        <Callout tipo="real">
          <p>
            Reestructurar un crédito —cambiarle las condiciones cuando alguien no puede pagar como había pactado—, la compra
            de cartera —cuando un banco te «compra» la deuda que tienes con otro y te ofrece mejores condiciones—, juntar
            varias deudas en una sola cuota, y la base de las <strong>tablas de amortización</strong>
            <Aclara>el cuadro que muestra, cuota por cuota, cuánto va para intereses y cuánto rebaja la deuda</Aclara>{' '}
            con que se pagan las hipotecas y los créditos de vehículo.
          </p>
        </Callout>
      </Section>
    </>
  );
}
