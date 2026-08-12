import { Aclara, Aside, Callout, Como, Example, Exercise, Formula, Paso, Pasos, Phase, Phases, PorQue, Que, R, Section, Table } from '../../components/ui';
import CashFlowDiagram from '../../components/CashFlowDiagram';
import CompoundCalc from '../../components/calc/CompoundCalc';

export default function Part6() {
  return (
    <>
      <Section n="6.1" title="El problema que se aborda">
        <p>
          El mismo de la Parte 1 —¿en cuánto se convierte P?, ¿cuánto vale hoy F?— pero bajo la regla realista de
          capitalización. La fórmula resultante es, con razón, la <strong>fórmula básica de las matemáticas
          financieras</strong>: casi todo lo demás en la materia (anualidades, amortizaciones, evaluación de proyectos)
          se construye sobre ella.
        </p>
      </Section>

      <Section n="6.2" title="Construcción de la fórmula, período a período">
        <p>Con P = $200, i = 8 % = 0,08 y n = 3 años:</p>
        <Table
          head={['Momento', 'Cálculo', 'Saldo', 'Interés del año']}
          numeric={[2, 3]}
          rows={[
            ['Fin del año 1', '200 + 200 × 0,08 = 200 × 1,08', '$216,00', '$16,00'],
            ['Fin del año 2', '216 × 1,08 (¡sobre capital + intereses!)', '$233,28', '$17,28'],
            ['Fin del año 3', '233,28 × 1,08', '$251,94', '$18,66'],
          ]}
        />
        <p>Cada año consiste en multiplicar por el mismo factor 1,08. Tres años equivalen a multiplicar tres veces:</p>
        <Formula>{'F = 200 × 1,08 × 1,08 × 1,08 = 200 × (1,08)^3 = 251,94'}</Formula>
        <Callout tipo="clave" titulo="Qué significa el exponente">
          <p>
            No es un atajo sin significado: <strong>cuenta cuántas veces se aplicó el factor de crecimiento</strong>, una
            por cada período de capitalización.
          </p>
        </Callout>
        <Formula highlight caption="El factor (1 + i)ⁿ se llama factor de capitalización en pago único: transforma un peso de hoy en su equivalente de dentro de n períodos.">
          {'F = P(1 + i)^n'}
        </Formula>
        <p>
          Compárese con el simple: a interés simple F = 200 × (1 + 0,08 × 3) = $248. Los <strong>$3,94</strong> de
          diferencia son exactamente los «intereses sobre intereses». Con plazos cortos la diferencia es pequeña; con
          plazos largos, enorme —crecimiento exponencial frente a lineal—.
        </p>
        <p>
          <strong>Valor presente.</strong> Despejando P:
        </p>
        <Formula>{'P = frac{F}{(1 + i)^n}'}</Formula>
        <p>
          Dividir por (1+i)ⁿ «devuelve» un valor futuro al presente; a esta operación se le llama{' '}
          <strong>descontar</strong>
          <Aclara>traer al día de hoy una cantidad que está en el futuro</Aclara>, y al factor 1/(1+i)ⁿ se le llama
          factor de descuento.
        </p>
      </Section>

      <Section n="6.3" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Ya viste que la bola de nieve se multiplica por lo mismo en cada vuelta. Si cada vuelta la multiplica por
              1,08 y da 3 vueltas, el tamaño final es el inicial multiplicado por 1,08 tres veces seguidas. Los
              matemáticos, en lugar de escribir «×1,08 ×1,08 ×1,08», escriben (1,08)³. El numerito de arriba solo cuenta
              las vueltas. Y si conoces el tamaño final de la bola y quieres saber cómo empezó, haces lo contrario:
              divides por 1,08 tantas veces como vueltas dio.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              El valor futuro se obtiene multiplicando el capital por (1 + i) una vez por período; el valor presente,
              dividiendo. Ambas fórmulas son la misma ecuación despejada de dos maneras, y las dos exigen lo mismo que
              siempre: que i y n estén en la misma unidad de tiempo.
            </p>
            <Formula>{'F = P(1 + i)^n          P = frac{F}{(1 + i)^n}'}</Formula>
          </Phase>

          <Phase level={3}>
            <p>F(n) = P(1+i)ⁿ es la única solución de la recurrencia geométrica de la Parte 5. Propiedades relevantes:</p>
            <ul>
              <li>
                <strong>Consistencia temporal:</strong> (1+i)ᵃ·(1+i)ᵇ = (1+i)⁽ᵃ⁺ᵇ⁾; trasladar de 0 a n directamente
                equivale a trasladar de 0 a k y de k a n. Esto hace que la equivalencia compuesta sea una verdadera
                relación de equivalencia independiente de la ruta, y que las ecuaciones de valor no dependan de la fecha
                focal (Parte 8).
              </li>
              <li>
                <strong>n fraccionario:</strong> la fórmula se extiende a n ∈ ℝ⁺ por convención exponencial; por ejemplo,
                50 días con tasa mensual → n = 50/30.
              </li>
              <li>
                <strong>Crecimiento exponencial:</strong> F(n) = P·e^(n·ln(1+i)); para i pequeño, ln(1+i) ≈ i, lo que
                conecta con la capitalización continua.
              </li>
            </ul>
            <p>
              En una hoja de cálculo: VF(tasa; nper; pago; VA) y VA(tasa; nper; pago; VF), con la convención de signos
              habitual —el VA se ingresa negativo si es un egreso—.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="6.4" title="Calculadora">
        <CompoundCalc />
      </Section>

      <Section n="6.5" title="Ejemplos resueltos">
        <Example etiqueta="Ejemplo A · valor futuro" titulo="¿Cuánto acumula un depósito en 5 meses?">
          <Que>
            <p>
              <strong>$2.000.000</strong> invertidos 5 meses al <strong>2,5 % mensual compuesto</strong>. ¿Cuánto se
              acumula?
            </p>
          </Que>
          <PorQue>
            <p>Es la operación de ahorro más básica: proyectar el saldo final de un depósito con reinversión de intereses.</p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Anotar lo que sabemos">
                <p>
                  P = 2.000.000; i = 0,025 por mes; n = 5 meses. La tasa es mensual y el plazo está en meses: las
                  unidades coinciden.
                </p>
              </Paso>

              <Paso titulo="Hacerlo primero a mano, mes a mes">
                <p>Cada mes el saldo se multiplica por 1,025:</p>
                <Table
                  head={['Mes', 'Cálculo', 'Saldo']}
                  numeric={[2]}
                  rows={[
                    ['1', '2.000.000 × 1,025', '$2.050.000,00'],
                    ['2', '2.050.000 × 1,025', '$2.101.250,00'],
                    ['3', '2.101.250 × 1,025', '$2.153.781,25'],
                    ['4', '2.153.781,25 × 1,025', '$2.207.625,78'],
                    ['5', '2.207.625,78 × 1,025', '$2.262.816,43'],
                  ]}
                />
              </Paso>

              <Paso titulo="Elegir la fórmula">
                <p>Multiplicar cinco veces por lo mismo es exactamente lo que significa elevar a la quinta:</p>
                <Formula>{'F = P(1 + i)^n'}</Formula>
              </Paso>

              <Paso titulo="Reemplazar los números">
                <Formula>{'F = 2.000.000 × (1,025)^5\nF = 2.000.000 × 1,13140821'}</Formula>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'F = $2.262.816,43'}</Formula>
                <p>
                  <R>Los dos caminos dan lo mismo</R>: la potencia no es más que un resumen de las cinco
                  multiplicaciones de la tabla.
                </p>
              </Paso>

              <Paso titulo="Comparar con el interés simple">
                <Formula>{'"compuesto" → 2.262.816 − 2.000.000 = $262.816\n"simple" → 2.000.000 × 0,025 × 5 = $250.000'}</Formula>
                <p>
                  Los <strong>$12.816</strong> de diferencia son los intereses que ganaron los propios intereses.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>

        <Example etiqueta="Ejemplo B · comparación directa" titulo="Simple y compuesto sobre el mismo capital">
          <Que>
            <p>$2.000.000 al 2,5 % mensual durante 12 meses, con las dos reglas de acumulación.</p>
          </Que>
          <PorQue>
            <p>Poner los dos modelos sobre la misma operación es la forma más nítida de medir cuánto vale reinvertir.</p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Calcularlo con la regla simple">
                <Formula>{'F = P(1 + i·n)\nF = 2.000.000 × (1 + 12 × 0,025) = 2.000.000 × 1,30'}</Formula>
                <Formula>{'F = $2.600.000'}</Formula>
              </Paso>

              <Paso titulo="Calcularlo con la regla compuesta">
                <Formula>{'F = P(1 + i)^n\nF = 2.000.000 × (1,025)^{12} = 2.000.000 × 1,34488882'}</Formula>
                <Formula highlight>{'F = $2.689.777,65'}</Formula>
              </Paso>

              <Paso titulo="Medir la diferencia">
                <Formula>{'2.689.777,65 − 2.600.000 = $89.777,65'}</Formula>
                <p>
                  Esa brecha <R>crece cuanto más largo es el plazo</R>. Es la parte del rendimiento que existe solo
                  porque los intereses se volvieron a poner a trabajar en vez de quedarse quietos.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>

        <Example etiqueta="Ejemplo C · valor presente" titulo="¿Cuánto hay que depositar hoy para llegar a la meta?">
          <Que>
            <p>
              Una familia necesita <strong>$5.000.000</strong> dentro de 9 meses; el banco paga{' '}
              <strong>1,2 % mensual</strong>. ¿Cuánto debe depositar hoy?
            </p>
          </Que>
          <PorQue>
            <p>Planificación de metas: convertir una necesidad futura en la acción concreta de hoy.</p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Anotar lo que sabemos">
                <p>F = 5.000.000 (la meta); i = 0,012 por mes; n = 9 meses. Buscamos P, el depósito de hoy.</p>
              </Paso>

              <Paso titulo="Elegir la fórmula">
                <p>El dato conocido está en el futuro y la incógnita en el presente, así que despejamos P:</p>
                <Formula>{'P = frac{F}{(1 + i)^n}'}</Formula>
              </Paso>

              <Paso titulo="Calcular primero el factor de crecimiento">
                <Formula>{'(1,012)^9 = 1,113332'}</Formula>
              </Paso>

              <Paso titulo="Reemplazar y dividir">
                <Formula>{'P = frac{5.000.000}{1,113332}'}</Formula>
                <Formula highlight>{'P ≈ $4.491.024'}</Formula>
              </Paso>

              <Paso titulo="Comprobar hacia adelante">
                <Formula>{'4.491.024 × 1,113332 ≈ 5.000.000 ✓'}</Formula>
                <p>
                  Depositar $4.491.024 hoy alcanza justo la meta. Los <strong>$508.976</strong> que faltan{' '}
                  <R>los pone el interés compuesto</R>, no la familia.
                </p>
              </Paso>
            </Pasos>
          </Como>
          <CashFlowDiagram
            n={9}
            unidad="meses"
            pov="la familia que ahorra"
            flows={[
              { t: 0, monto: -4491024 },
              { t: 9, monto: 5000000, label: '5.000.000 (meta)' },
            ]}
          />
        </Example>
      </Section>

      <Section n="6.6" title="Errores frecuentes">
        <Callout tipo="error">
          <ul>
            <li>Multiplicar en vez de exponenciar: F = P(1 + i·n) es simple, no compuesto.</li>
            <li>Incoherencia de unidades entre i y n: el error número uno de toda la materia.</li>
            <li>
              Creer que el valor presente «le quita» dinero al futuro. Descontar no es rebajar arbitrariamente: es
              responder cuánto habría que invertir hoy para reproducir ese futuro.
            </li>
            <li>
              Aplicar la fórmula básica cuando la tasa cambia período a período. En ese caso hay que usar
              F = P(1+i₁)(1+i₂)···(1+i_n).
            </li>
          </ul>
        </Callout>
      </Section>

      <Section n="6.7" title="Preguntas y ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="Explica con tus palabras por qué el exponente n aparece en la fórmula.">
          <p>Porque cuenta las veces que se aplica el factor (1 + i), una por cada período de capitalización.</p>
        </Exercise>

        <Exercise
          n={2}
          tipo="Cálculo"
          pregunta="$18.000.000 al 2,4 % mensual durante 50 días. Halla F. (Pista: n = 50/30.)"
        >
          <p>
            <Formula>{'F = 18.000.000 × (1,024)^{50/30} = 18.000.000 × 1,040319 ≈ $18.725.745'}</Formula>
            <R>El plazo partido no es un problema</R>: el exponente admite valores que no son enteros.
          </p>
        </Exercise>

        <Exercise n={3} tipo="Cálculo" pregunta="¿Cuál es el valor presente de $20.000 recibibles en 6 años al 25 % anual?">
          <p>
            <Formula>{'P = frac{20.000}{(1,25)^6} = frac{20.000}{3,814697} ≈ $5.242,88'}</Formula>
            <R>A tasas altas, el futuro lejano vale poquísimo hoy.</R>
          </p>
        </Exercise>

        <Exercise n={4} tipo="Interpretación" pregunta="¿Por qué un mismo F vale menos en presente cuanto mayor es i?">
          <p>
            Porque una tasa mayor significa que se necesita menos capital hoy para reproducir el mismo futuro. La
            exigencia de rendimiento «encoge» el valor actual de las promesas.
          </p>
        </Exercise>
      </Section>

      <Section n="6.8" title="Aplicación real">
        <Callout tipo="real">
          <p>
            CDT y cuentas de ahorro, para saber en cuánto se convertirá un depósito; crecimiento de salarios con reajuste anual —un sueldo de
            $3.000.000 con aumento del 8 % anual llega a 3.000.000 × (1,08)⁵ = <strong>$4.407.984</strong> en cinco
            años—; inflación acumulada; y el precio justo que hoy tiene cualquier promesa de un pago único en el futuro.
          </p>
        </Callout>
      </Section>
    </>
  );
}
