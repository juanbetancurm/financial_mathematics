import { Aclara, Aside, Callout, Como, Example, Exercise, Formula, Paso, Pasos, Phase, Phases, PorQue, Que, R, Section } from '../../components/ui';
import SimpleInterestCalc from '../../components/calc/SimpleInterestCalc';

export default function Part2() {
  return (
    <>
      <Section n="2.1" title="El problema que se aborda">
        <p>
          Hasta ahora conocíamos P, i, n y calculábamos F (o al revés). Pero en la vida real muchas veces se conocen las
          cantidades y falta <strong>la tasa</strong> («invertí X y recibí Y: ¿qué rentabilidad obtuve?») o{' '}
          <strong>el tiempo</strong> («¿cuánto debo esperar para que mi inversión llegue a cierta meta?»). Como la
          ecuación F = P(1 + i·n) tiene cuatro variables, conocer tres siempre permite despejar la cuarta.
        </p>
      </Section>

      <Section n="2.2" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Si guardaste $200 y meses después tienes $260, ganaste $60. Para saber «qué tan buena» fue la alcancía, no
              basta con los $60: importa cuánto pusiste y cuánto esperaste. La <strong>tasa</strong> es la respuesta a
              «¿cuánto gané por cada peso, en cada mes?». Y si conoces la tasa, también puedes preguntar al revés:
              «¿cuántos meses necesito para llegar a $260?». Son las mismas piezas del rompecabezas; solo cambia cuál
              falta.
            </p>
          </Phase>

          <Phase level={2}>
            <p>Partimos de F = P(1 + i·n) y despejamos con álgebra elemental.</p>
            <Formula caption="Tasa de interés.">
              {'frac{F}{P} = 1 + i·n   →   i·n = frac{F}{P} − 1   →   i = frac{frac{F}{P} − 1}{n}'}
            </Formula>
            <Formula caption="Tiempo de negociación.">{'n = frac{frac{F}{P} − 1}{i}'}</Formula>
            <p>
              Observa la simetría: i y n juegan papeles intercambiables dentro del producto i·n. El cociente F/P —cuánto
              se multiplicó el dinero— menos 1 es el <strong>rendimiento total</strong> del período completo; dividirlo
              entre n lo reparte por período (da la tasa), y dividirlo entre i dice cuántos períodos hacen falta.
            </p>
          </Phase>

          <Phase level={3}>
            <p>De F = P(1 + i·n), con P, F &gt; 0 y F &gt; P:</p>
            <Formula>{'i = frac{F − P}{P·n} = frac{I}{P·n}          n = frac{F − P}{P·i} = frac{I}{P·i}'}</Formula>
            <p>
              La primera expresión revela el significado profundo: la tasa es el interés total I repartido
              proporcionalmente entre el capital y el tiempo. La unidad de i queda determinada por la unidad de n: si n
              está en meses, i resulta mensual. La solución es única y cerrada —no requiere logaritmos, a diferencia del
              caso compuesto—, consecuencia directa de la linealidad del modelo.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="2.3" title="Calculadora">
        <p>Cambia la incógnita a «i» o a «n» para ver los dos despejes en acción sobre la misma ecuación.</p>
        <SimpleInterestCalc inicial={{ incognita: 'i', P: 1200000, F: 1254000, n: 9, iPct: 0.5 }} />
      </Section>

      <Section n="2.4" title="Ejemplos resueltos">
        <Example etiqueta="Ejemplo A · cálculo de la tasa" titulo="¿Qué rentabilidad mensual dio la cuenta?">
          <Que>
            <p>
              Se depositan <strong>$1.200</strong> y a los 9 meses se retiran <strong>$1.254</strong>. Hallar la tasa
              mensual simple.
            </p>
          </Que>
          <PorQue>
            <p>
              La tasa es el idioma común para comparar inversiones. Solo convirtiendo el resultado a una tasa se puede
              juzgar si el banco pagó bien o mal frente a otras opciones.
            </p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Anotar lo que sabemos">
                <p>P = 1.200 (lo que se depositó); F = 1.254 (lo que se retiró); n = 9 meses. Buscamos i.</p>
              </Paso>

              <Paso titulo="Elegir la fórmula">
                <p>Es la ecuación de siempre, despejada para la tasa:</p>
                <Formula>{'i = frac{frac{F}{P} − 1}{n}'}</Formula>
              </Paso>

              <Paso titulo="Ver primero cuánto creció el dinero en total">
                <Formula>{'frac{F}{P} = frac{1.254}{1.200} = 1,045'}</Formula>
                <p>
                  El dinero se multiplicó por 1,045, o sea que creció un <strong>4,5 % en total</strong> a lo largo de
                  los nueve meses.
                </p>
              </Paso>

              <Paso titulo="Repartir ese crecimiento entre los meses">
                <Formula>{'i = frac{1,045 − 1}{9} = frac{0,045}{9} = 0,005'}</Formula>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'i = 0,5 % "mensual"'}</Formula>
                <p>
                  Cada mes, cada peso ganó medio centavo. Es una rentabilidad
                  <Aclara>lo que rinde el dinero, cuánto gana</Aclara> muy baja, la típica de una cuenta de ahorros
                  corriente.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>

        <Example etiqueta="Ejemplo B · cálculo del tiempo" titulo="¿Cuántos meses hay que esperar?">
          <Que>
            <p>
              ¿Cuánto tiempo se necesita para que <strong>$400</strong> se conviertan en <strong>$520</strong> al 2 %
              mensual simple?
            </p>
          </Que>
          <PorQue>
            <p>
              Quien ahorra suele tener una meta concreta: una matrícula, una cuota inicial. Cuánto hay que esperar es
              una decisión tan importante como cuánto rinde.
            </p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Anotar lo que sabemos">
                <p>P = 400; F = 520; i = 0,02 por mes. Buscamos n.</p>
              </Paso>

              <Paso titulo="Elegir la fórmula">
                <p>La misma ecuación, ahora despejada para el tiempo:</p>
                <Formula>{'n = frac{frac{F}{P} − 1}{i}'}</Formula>
              </Paso>

              <Paso titulo="Reemplazar los números">
                <Formula>{'n = frac{frac{520}{400} − 1}{0,02} = frac{1,30 − 1}{0,02} = frac{0,30}{0,02}'}</Formula>
                <Aside>
                  Léelo así: el dinero tiene que crecer un 30 % en total, y cada mes aporta 2 puntos. ¿Cuántos aportes
                  de 2 hacen falta para llegar a 30?
                </Aside>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'n = 15 "meses"'}</Formula>
                <p>
                  La meta se alcanza en un año y tres meses. Si hiciera falta antes, solo hay dos caminos:{' '}
                  <R>buscar una tasa mayor o partir de un capital mayor</R>.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>
      </Section>

      <Section n="2.5" title="Errores frecuentes">
        <Callout tipo="error">
          <ul>
            <li>Reportar la tasa sin período («gané el 4,5 %»): siempre indicar si es mensual, semestral, etcétera.</li>
            <li>Confundir el rendimiento total del plazo (F/P − 1) con la tasa periódica.</li>
            <li>
              Usar estas fórmulas lineales cuando la operación es a interés compuesto: allí los despejes cambian por
              completo y aparecen raíces y logaritmos.
            </li>
          </ul>
        </Callout>
      </Section>

      <Section n="2.6" title="Preguntas y ejercicios">
        <Exercise
          n={1}
          tipo="Conceptual"
          pregunta="¿Por qué en interés simple la tasa se obtiene con una simple división y no con raíces?"
        >
          <p>
            Porque el crecimiento es lineal: el interés total es exactamente proporcional a i y a n. Al no haber
            reinversión, la tasa no queda encerrada dentro de una potencia y basta con repartir el rendimiento total
            entre los períodos.
          </p>
        </Exercise>

        <Exercise n={2} tipo="Cálculo" pregunta="Invertiste $180.000 y a los 8 meses retiras $237.600. Halla la tasa mensual simple.">
          <p>
            <Formula>{'frac{F}{P} = frac{237.600}{180.000} = 1,32   →   "creció un 32 % en total"'}</Formula>
            <Formula>{'i = frac{0,32}{8} = 4 % "mensual"'}</Formula>
          </p>
        </Exercise>

        <Exercise n={3} tipo="Cálculo" pregunta="¿Cuánto tardas en duplicar una inversión al 2 % mensual simple?">
          <p>
            Duplicar significa que F/P = 2, o sea un crecimiento total del 100 %.
            <Formula>{'n = frac{2 − 1}{0,02} = 50 "meses"'}</Formula>
            <R>Algo más de cuatro años.</R>
          </p>
        </Exercise>
      </Section>

      <Section n="2.7" title="Aplicación real">
        <Callout tipo="real">
          <p>
            Evaluar cuánto se ganó de verdad en una compraventa —«compré un lote en $80 millones y lo vendí en $98 millones
            dieciocho meses después: ¿qué tasa gané?»— y estimar plazos de metas de ahorro de corto plazo.
          </p>
        </Callout>
      </Section>
    </>
  );
}
