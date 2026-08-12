import { Aclara, Aside, Callout, Como, Example, Exercise, Formula, Paso, Pasos, Phase, Phases, PorQue, Que, R, Section, Table } from '../../components/ui';
import CashFlowDiagram from '../../components/CashFlowDiagram';
import SimpleInterestCalc from '../../components/calc/SimpleInterestCalc';

export default function Part1() {
  return (
    <>
      <Section n="1.1" title="El problema que se aborda">
        <p>
          Alguien presta o invierte un capital P durante n períodos a una tasa i pactada. Preguntas naturales: ¿cuánto
          interés se genera?, ¿cuánto se deberá pagar (o se recibirá) al final?, y a la inversa, si sé cuánto pagaré al
          final, ¿cuánto me prestaron realmente hoy? El <strong>interés simple</strong> es la regla de cálculo más
          elemental para responderlas.
        </p>
      </Section>

      <Section n="1.2" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Supón que le prestas $200 a tu hermano y acuerdan que cada mes te dará $6 de «agradecimiento» (interés).
              Con interés <strong>simple</strong>, el agradecimiento se calcula siempre sobre los $200 originales. El mes
              1 te debe $6, el mes 2 otros $6, el mes 3 otros $6. Nunca cambia, porque siempre se calcula sobre los
              mismos $200. Si el préstamo dura 6 meses, el agradecimiento total es 6 × $6 = $36, y tu hermano te devuelve
              $236. La deuda crece como una escalera con escalones todos del mismo tamaño.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              <strong>Definición.</strong> Interés simple es aquel en el cual los intereses devengados
              <Aclara>los que ya se han generado, aunque todavía no se hayan cobrado</Aclara> en un período{' '}
              <strong>no ganan intereses</strong> en los períodos siguientes, se paguen o no. Los intereses se calculan
              siempre sobre el capital inicial, o sobre el saldo insoluto
              <Aclara>la parte del capital que todavía no se ha devuelto</Aclara> si hubo abonos por el camino.
            </p>
            <p>
              <strong>Características:</strong>
            </p>
            <ul>
              <li>El capital base no varía durante toda la operación (los intereses no se capitalizan, es decir, no se suman al capital para generar más intereses).</li>
              <li>La tasa se aplica siempre sobre el mismo capital.</li>
              <li>Los intereses de cada período son siempre iguales.</li>
            </ul>
            <p>
              <strong>Cálculo del interés.</strong> El interés total es directamente proporcional al capital y al tiempo.
              Duplicar el capital duplica el interés; duplicar el tiempo también. La constante de proporcionalidad es la
              tasa:
            </p>
            <Formula>{'I = P · i · n'}</Formula>
            <p>
              <strong>Valor futuro.</strong> Al final se devuelve el capital más los intereses acumulados:
            </p>
            <Formula highlight caption="Fórmula del valor futuro a interés simple.">
              {'F = P + I = P + P·i·n\nF = P(1 + i·n)'}
            </Formula>
            <p>
              <strong>Valor presente.</strong> Es la misma ecuación despejada para P. Responde: «si sé que pagaré F
              dentro de n períodos, ¿a cuánto equivale hoy esa obligación?».
            </p>
            <Formula>{'P = frac{F}{1 + i·n}'}</Formula>
          </Phase>

          <Phase level={3}>
            <p>
              Sea P &gt; 0 el capital inicial, i &gt; 0 la tasa de interés simple por período y n &gt; 0 el número de
              períodos (no necesariamente entero: n = 38/30 meses es válido). El monto acumulado es la función lineal del
              tiempo
            </p>
            <Formula>{'F(n) = P(1 + i·n)'}</Formula>
            <p>
              Supuestos del modelo: (a) los intereses causados no se incorporan a la base de cálculo (no capitalización);
              (b) la tasa es constante durante toda la operación; (c) i y n están en la misma unidad temporal. El
              crecimiento es <strong>aritmético o lineal</strong>: incrementos iguales de P·i por período. La relación de
              equivalencia inducida es P ~ F si y solo si F = P(1 + i·n); nótese que, a diferencia del interés compuesto,
              esta equivalencia <strong>no es consistente</strong> al fraccionar el tiempo en subperíodos (trasladar de 0
              a n directamente no da lo mismo que trasladar de 0 a k y de k a n), lo cual es una de sus debilidades
              teóricas y explica su uso restringido a operaciones de corto plazo.
            </p>
            <p>
              <strong>Desventaja principal.</strong> Su aplicación en el mundo financiero moderno es limitada; en el
              fondo desconoce el valor del dinero en el tiempo, porque los intereses no pagados no generan rendimiento y
              pierden poder adquisitivo.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="1.3" title="Símbolos y unidades">
        <Table
          head={['Símbolo', 'Qué es', 'Unidad y ubicación']}
          rows={[
            ['P', 'Valor presente', 'unidades monetarias, en t = 0'],
            ['F', 'Valor futuro', 'unidades monetarias, en t = n'],
            ['i', 'Tasa de interés simple por período', 'decimal por período'],
            ['n', 'Número de períodos', 'misma unidad de tiempo que i'],
            ['I', 'Intereses totales', 'unidades monetarias; I = F − P = P·i·n'],
          ]}
        />
      </Section>

      <Section n="1.4" title="Construcción de la fórmula, paso a paso">
        <p>
          ¿Por qué F = P(1 + i·n) tiene esa estructura? Sigamos período a período con P = $2.000 e i = 1,5 % mensual:
        </p>
        <Table
          head={['Momento', 'Interés del período', 'Saldo acumulado']}
          numeric={[1, 2]}
          rows={[
            ['Fin del mes 1', '2.000 × 0,015 = $30', '$2.030'],
            ['Fin del mes 2', '2.000 × 0,015 = $30 (¡sobre el capital original, no sobre 2.030!)', '$2.060'],
            ['Fin del mes n', 'se han sumado n intereses iguales de $30', '2.000 + n × 30'],
          ]}
        />
        <p>
          Generalizando: F = P + n·(P·i) = <strong>P(1 + i·n)</strong>. El factor (1 + i·n) «empaqueta» el capital (el 1)
          más los n intereses proporcionales (el i·n). La multiplicación por n —y no una potencia— refleja que los
          intereses se <strong>suman</strong> sin reinvertirse.
        </p>
      </Section>

      <Section n="1.5" title="Calculadora">
        <p>
          Con tres de las cuatro variables siempre se despeja la cuarta. Cambia la incógnita y observa cómo la misma
          ecuación responde preguntas distintas.
        </p>
        <SimpleInterestCalc />
      </Section>

      <Section n="1.6" title="Ejemplos resueltos">
        <Example etiqueta="Ejemplo A · valor futuro" titulo="¿Cuánto habrá que pagar dentro de 8 meses?">
          <Que>
            <p>
              Valor a cancelar dentro de 8 meses por un préstamo de <strong>$6.000.000</strong> recibido hoy, al{' '}
              <strong>2,5 % mensual simple</strong>.
            </p>
          </Que>
          <PorQue>
            <p>
              El deudor
              <Aclara>quien recibió el dinero prestado y tendrá que devolverlo</Aclara> necesita saber cuánto dinero debe
              tener disponible en la fecha de pago. El acreedor
              <Aclara>quien prestó el dinero y espera recuperarlo</Aclara> necesita saber cuánto exigir para que el
              préstamo le compense el tiempo que estuvo sin su dinero.
            </p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Anotar lo que sabemos y lo que buscamos">
                <p>
                  El capital <Aclara prefijo="o sea,">el dinero que se presta al principio</Aclara> es P = 6.000.000. La
                  tasa es i = 2,5 % mensual, que dentro de las fórmulas se escribe en decimal: 0,025. El plazo es
                  n = 8 meses. Lo que buscamos es F, el valor futuro.
                </p>
                <Aside>
                  Comprobación rápida: la tasa es mensual y el plazo está en meses. Las dos unidades coinciden, así que
                  podemos seguir.
                </Aside>
              </Paso>

              <Paso titulo="Elegir la fórmula">
                <p>Buscamos el valor final de un capital a interés simple, así que usamos:</p>
                <Formula>{'F = P(1 + i·n)'}</Formula>
              </Paso>

              <Paso titulo="Reemplazar los números">
                <Formula>
                  {'F = 6.000.000 × (1 + 0,025 × 8)\nF = 6.000.000 × (1 + 0,20)\nF = 6.000.000 × 1,20'}
                </Formula>
                <Aside>
                  Fíjate en el 1,20: dice que cada peso prestado se convierte en 1,20 pesos. El peso original más 20
                  centavos de interés.
                </Aside>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'F = $7.200.000'}</Formula>
                <p>
                  Es decir: $6.000.000 de hoy y $7.200.000 de dentro de 8 meses valen lo mismo si la tasa es 2,5 %
                  mensual simple.
                </p>
              </Paso>

              <Paso titulo="Comprobar cuánto de eso es interés">
                <Formula>{'I = P · i · n\nI = 6.000.000 × 0,025 × 8\nI = $1.200.000'}</Formula>
                <p>
                  Y encaja con el resultado anterior: 6.000.000 + 1.200.000 = 7.200.000. <R>Todo cuadra</R>.
                </p>
              </Paso>
            </Pasos>
          </Como>
          <CashFlowDiagram
            n={8}
            unidad="meses"
            pov="deudor (quien recibe el préstamo)"
            flows={[
              { t: 0, monto: 6000000 },
              { t: 8, monto: -7200000 },
            ]}
            caption="Quien pide el préstamo recibe el dinero hoy (flecha hacia arriba, en el mes 0) y lo devuelve al final (flecha hacia abajo, en el mes 8)."
          />
        </Example>

        <Example etiqueta="Ejemplo B · valor presente" titulo="¿Cuánto se recibió realmente al firmar?">
          <Que>
            <p>
              Una persona debe pagar <strong>$8.400.000</strong> dentro de dos años y medio; la tasa pactada es{' '}
              <strong>2 % trimestral simple</strong>. ¿Cuál fue el valor inicial de la obligación
              <Aclara>o sea, cuánto dinero le entregaron de verdad el día que firmó</Aclara>?
            </p>
          </Que>
          <PorQue>
            <p>
              Saber el valor presente permite responder cuánto dinero «de hoy» representa una promesa de pago futura. Es
              lo que hace falta para comparar deudas, para negociar documentos y para juzgar si un precio a plazos es
              razonable o abusivo.
            </p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Poner el tiempo en la misma unidad que la tasa">
                <p>
                  La tasa es <em>trimestral</em>, así que el plazo también tiene que ir en trimestres. Un año tiene 4
                  trimestres, y dos años y medio son 2,5 × 4 = <strong>10 trimestres</strong>.
                </p>
                <p>Entonces: F = 8.400.000; i = 0,02 por trimestre; n = 10 trimestres. Buscamos P.</p>
              </Paso>

              <Paso titulo="Elegir la fórmula">
                <p>
                  El dato que conocemos está en el futuro y lo que buscamos está en el presente, así que despejamos P de
                  la fórmula anterior:
                </p>
                <Formula>{'P = frac{F}{1 + i·n}'}</Formula>
                <Aside>
                  Dividir «deshace» el crecimiento. Multiplicar lleva el dinero hacia adelante en el tiempo; dividir lo
                  trae hacia atrás.
                </Aside>
              </Paso>

              <Paso titulo="Reemplazar los números">
                <Formula>
                  {'P = frac{8.400.000}{1 + 0,02 × 10}\nP = frac{8.400.000}{1,20}'}
                </Formula>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'P = $7.000.000'}</Formula>
                <p>
                  Quien acepta pagar $8.400.000 en 10 trimestres al 2 % trimestral, en realidad recibió el equivalente
                  de $7.000.000 hoy. Los <strong>$1.400.000</strong> restantes no son un cobro caprichoso:{' '}
                  <R>son el precio del tiempo</R>.
                </p>
              </Paso>

              <Paso titulo="Comprobar hacia atrás">
                <p>Si el resultado es correcto, al llevar $7.000.000 hacia adelante deben salir los $8.400.000:</p>
                <Formula>{'7.000.000 × 1,20 = 8.400.000 ✓'}</Formula>
              </Paso>
            </Pasos>
          </Como>
        </Example>
      </Section>

      <Section n="1.7" title="Errores y confusiones frecuentes">
        <Callout tipo="error">
          <ul>
            <li>
              <strong>Mezclar unidades:</strong> usar tasa mensual con n en años. Siempre convertir uno de los dos.
            </li>
            <li>
              Creer que el 3,5 % mensual «equivale» a 42 % anual en todo contexto. En interés simple sí (0,035 × 12),
              pero esa multiplicación será <em>incorrecta</em> en interés compuesto (Parte 9).
            </li>
            <li>
              Sumar P y F directamente («debo 6 millones más 7,2 millones»): valores en fechas distintas no se suman.
            </li>
            <li>Olvidar que la tasa se escribe en decimal dentro de las fórmulas (3,5 % → 0,035).</li>
          </ul>
        </Callout>
      </Section>

      <Section n="1.8" title="Preguntas y ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Por qué a interés simple los intereses de cada período son siempre iguales?">
          <p>
            Porque la base de cálculo nunca cambia: la tasa se aplica siempre sobre el capital inicial. Como P e i son
            constantes, el producto P·i —el interés de cada período— también lo es.
          </p>
        </Exercise>

        <Exercise n={2} tipo="Conceptual" pregunta="¿Qué significa financieramente el factor (1 + i·n)?">
          <p>
            Es el número por el que se multiplica cada peso prestado para saber en cuánto se convierte: el 1 representa
            el capital que se devuelve y el i·n, los n intereses proporcionales acumulados.
          </p>
        </Exercise>

        <Exercise n={3} tipo="Conceptual" pregunta="Si te ofrecen pagar una deuda «con los mismos pesos» dentro de un año, ¿quién gana y por qué?">
          <p>
            Gana el deudor, quien recibió el dinero. Devolver la misma cifra un año después un año después significa devolver menos poder de compra y
            además dejar sin usar, a quien prestó, la oportunidad de haber invertido ese dinero. La diferencia es exactamente el
            valor del dinero en el tiempo, que en ese trato queda sin cobrar.
          </p>
        </Exercise>

        <Exercise n={4} tipo="Cálculo" pregunta="¿Cuánto acumulan $3.000.000 en 9 meses al 1,8 % mensual simple?">
          <p>
            <Formula>{'F = 3.000.000 × (1 + 0,018 × 9)\nF = 3.000.000 × 1,162\nF = $3.486.000'}</Formula>
            Los intereses acumulados fueron <R>$486.000</R>.
          </p>
        </Exercise>

        <Exercise n={5} tipo="Cálculo" pregunta="¿Cuál es el valor presente de $4.960.000 pagaderos en 15 meses al 1,6 % mensual simple?">
          <p>
            <Formula>{'P = frac{4.960.000}{1 + 0,016 × 15} = frac{4.960.000}{1,24} = $4.000.000'}</Formula>
            Los <R>$960.000</R> de diferencia son el costo del tiempo.
          </p>
        </Exercise>

        <Exercise
          n={6}
          tipo="Conceptual"
          pregunta="¿Por qué se afirma que el interés simple «desconoce el valor del dinero en el tiempo»?"
        >
          <p>
            Porque los intereses causados y no pagados quedan «congelados»: no producen nuevos intereses. Es decir, se
            trata ese dinero como si no tuviera valor en el tiempo, justo lo contrario del principio con el que arranca
            toda la materia.
          </p>
        </Exercise>
      </Section>

    </>
  );
}
