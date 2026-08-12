import { Aclara, Aside, Callout, Como, Example, Exercise, Formula, Paso, Pasos, Phase, Phases, PorQue, Que, R, Section } from '../../components/ui';
import CompoundCalc from '../../components/calc/CompoundCalc';

export default function Part7() {
  return (
    <>
      <Section n="7.1" title="El problema que se aborda">
        <p>
          Igual que en la Parte 2, pero bajo capitalización compuesta: «¿qué rentabilidad obtuve realmente?» y «¿cuánto
          tardaré en llegar a mi meta?». La diferencia matemática es profunda: como la incógnita está dentro de una
          potencia —la tasa, en la base— o en el exponente —el tiempo—, despejarlas requiere <strong>radicación</strong>{' '}
          y <strong>logaritmos</strong>, las herramientas de álgebra que conviene tener frescas antes de empezar.
        </p>
      </Section>

      <Section n="7.2" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Sabes que la bola de nieve empezó pesando 100 y terminó pesando 200 después de varias vueltas. Dos
              misterios posibles: ¿cuánto creció en cada vuelta? (la tasa) o ¿cuántas vueltas dio? (el tiempo). Para el
              primero hay que «repartir» el crecimiento total entre las vueltas, pero no en partes iguales como una
              torta, sino encontrando el multiplicador que, repetido, produce el total: eso es sacar una raíz. Para el
              segundo hay que contar cuántas veces cabe el multiplicador dentro del crecimiento total, y para eso los
              matemáticos inventaron los logaritmos, que son precisamente «contadores de multiplicaciones».
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              <strong>Cálculo de la tasa.</strong> De F = P(1+i)ⁿ, con i como incógnita:
            </p>
            <Formula>{'(1 + i)^n = frac{F}{P}   →   1 + i = (frac{F}{P})^{1/n}   →   i = (frac{F}{P})^{1/n} − 1'}</Formula>
            <p>
              Sacar la raíz n-ésima es la operación inversa de elevar a la n: pregunta «¿qué factor, multiplicado por sí
              mismo n veces, produce F/P?».
            </p>
            <p>
              <strong>Cálculo del tiempo.</strong> Con n como incógnita, se aplican logaritmos —de cualquier base— a
              ambos lados:
            </p>
            <Formula>{'(1 + i)^n = frac{F}{P}   →   n·log(1 + i) = log(F/P)   →   n = frac{log(F/P)}{log(1 + i)}'}</Formula>
            <p>
              El logaritmo «baja» el exponente (propiedad log aᵇ = b·log a), convirtiendo la ecuación exponencial en una
              lineal.
            </p>
          </Phase>

          <Phase level={3}>
            <p>
              i = (F/P)^(1/n) − 1 es la <strong>tasa interna de rendimiento</strong> de una operación de pago único,
              única solución real positiva por la monotonía estricta de (1+i)ⁿ en i. Por su parte,
              n = ln(F/P)/ln(1+i) es continua en el plazo; los contratos suelen redondear n al período completo o pactar
              interpolaciones. Cuando existen múltiples flujos —no solo P y F— la tasa ya no admite solución cerrada y se
              calcula numéricamente (funciones TASA o TIR de una hoja de cálculo, o su herramienta de búsqueda de
              objetivo).
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="7.3" title="Calculadora">
        <p>
          Selecciona «i» o «n» como incógnita: la traza muestra explícitamente dónde entra la raíz y dónde entra el
          logaritmo, y en el caso de la tasa compara el resultado correcto con el reparto lineal incorrecto.
        </p>
        <CompoundCalc inicial={{ incognita: 'i', P: 500000, F: 900000, n: 15 }} />
      </Section>

      <Section n="7.4" title="Ejemplos resueltos">
        <Example etiqueta="Ejemplo A · cálculo de la tasa" titulo="¿Qué tasa mensual arrojó la inversión?">
          <Que>
            <p>
              <strong>$500.000</strong> invertidos hoy se convierten en <strong>$900.000</strong> en 15 meses. ¿Qué tasa
              mensual arrojó la operación?
            </p>
          </Que>
          <PorQue>
            <p>Antes de comparar una inversión con otras —o con la inflación— hay que saber cuánto rindió de verdad.</p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Anotar lo que sabemos">
                <p>
                  P = 500.000; F = 900.000; n = 15 meses. Expresamos el plazo en meses porque queremos que la tasa
                  resulte mensual.
                </p>
              </Paso>

              <Paso titulo="Ver cuánto se multiplicó el dinero">
                <Formula>{'frac{F}{P} = frac{900.000}{500.000} = 1,8'}</Formula>
                <p>El dinero creció un 80 % en total durante los 15 meses.</p>
              </Paso>

              <Paso titulo="Elegir la fórmula">
                <p>Buscamos el multiplicador que, repetido 15 veces, produce 1,8. Eso es una raíz:</p>
                <Formula>{'i = (frac{F}{P})^{1/n} − 1'}</Formula>
              </Paso>

              <Paso titulo="Sacar la raíz">
                <Formula>{'1 + i = (1,8)^{1/15} = 1,039964'}</Formula>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'i = 0,039964 ≈ 4,00 % "mensual"'}</Formula>
                <p>La inversión rindió el equivalente a un 4 % cada mes, contando que lo ganado se reinvertía.</p>
              </Paso>

              <Paso titulo="Ver por qué no vale repartir a la ligera">
                <Formula>{'frac{80 %}{15} = 5,33 % "mensual — y está mal"'}</Formula>
                <p>
                  Repartir el 80 % entre los 15 meses da 5,33 %, y está mal. <R>Ignora que los últimos meses trabajaron
                  sobre un saldo mayor</R> que los primeros, así que hace falta menos tasa de la que parece.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>

        <Example etiqueta="Ejemplo B · cálculo del tiempo" titulo="¿Cuántos meses hasta la meta?">
          <Que>
            <p>
              ¿Cuántos meses tarda <strong>$2.000.000</strong> en convertirse en <strong>$2.859.006</strong> al 1,5 %
              mensual?
            </p>
          </Que>
          <PorQue>
            <p>Planificación de metas bajo capitalización realista.</p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Ver cuánto tiene que crecer el dinero">
                <Formula>{'(1,015)^n = frac{2.859.006}{2.000.000} = 1,429503'}</Formula>
              </Paso>

              <Paso titulo="Elegir la herramienta">
                <p>
                  La incógnita está arriba, en el exponente. Para bajarla de ahí se usan logaritmos
                  <Aclara>una operación que cuenta cuántas veces hay que multiplicar algo por sí mismo</Aclara>:
                </p>
                <Formula>{'n = frac{log(F/P)}{log(1 + i)}'}</Formula>
              </Paso>

              <Paso titulo="Reemplazar los números">
                <Formula>{'n = frac{log(1,429503)}{log(1,015)} = frac{0,155185}{0,006466}'}</Formula>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'n = 24 "meses"'}</Formula>
                <p>Dos años exactos.</p>
              </Paso>

              <Paso titulo="Comprobar hacia adelante">
                <Formula>{'2.000.000 × (1,015)^{24} ≈ 2.859.006 ✓'}</Formula>
              </Paso>
            </Pasos>
          </Como>
        </Example>

        <Callout tipo="clave" titulo="Regla mental útil: la regla del 72">
          <p>
            El tiempo aproximado de duplicación es 72 / tasa en porcentaje. Al 2 % por período: unos 36 períodos; al 6 %:
            unos 12. Sirve para verificar órdenes de magnitud antes de confiar en la calculadora.
          </p>
        </Callout>
      </Section>

      <Section n="7.5" title="Errores frecuentes">
        <Callout tipo="error">
          <ul>
            <li>Dividir la rentabilidad total entre n para obtener la tasa periódica: eso solo es correcto a interés simple.</li>
            <li>Multiplicar una tasa mensual por 12 para «anualizarla»: anticipo del error central de la Parte 9.</li>
            <li>Olvidar que la unidad temporal de la respuesta la fija cómo expresaste n.</li>
          </ul>
        </Callout>
      </Section>

      <Section n="7.6" title="Preguntas y ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Por qué se necesitan logaritmos para hallar n pero no para hallar i?">
          <p>
            Porque n está en el exponente —ecuación exponencial— mientras que i está en la base, y para despejar una base
            basta con radicar.
          </p>
        </Exercise>

        <Exercise n={2} tipo="Cálculo" pregunta="¿A qué tasa anual se duplica un capital en 6 años?">
          <p>
            <Formula>{'i = (2)^{1/6} − 1 = 12,25 % "anual"'}</Formula>
          </p>
        </Exercise>

        <Exercise n={3} tipo="Cálculo" pregunta="¿Cuánto tarda en triplicarse un capital al 2 % mensual?">
          <p>
            <Formula>{'n = frac{ln 3}{ln 1,02} = frac{1,0986}{0,01980} ≈ 55,5 "meses"'}</Formula>
            <R>Algo más de cuatro años y medio.</R>
          </p>
        </Exercise>
      </Section>

      <Section n="7.7" title="Aplicación real">
        <Callout tipo="real">
          <p>
            Saber cuánto rindió de verdad una inversión que ya pasó (acciones, una finca), comparar fondos entre sí, estimar
            cuánto falta para una meta larga —una vivienda, la pensión— y expresar correctamente en términos anuales un
            rendimiento medido en otro plazo.
          </p>
        </Callout>
      </Section>
    </>
  );
}
