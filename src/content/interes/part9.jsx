import { Aclara, Aside, Callout, Como, Example, Exercise, Formula, Paso, Pasos, Phase, Phases, PorQue, Que, R, Section, Table } from '../../components/ui';
import CreditCompareCalc from '../../components/calc/CreditCompareCalc';
import RateConverterCalc from '../../components/calc/RateConverterCalc';

export default function Part9() {
  return (
    <>
      <Section n="9.1" title="El problema que se aborda">
        <p>
          El mercado anuncia tasas de mil maneras: «36 % anual capitalizable mensualmente», «3 % mensual», «30 % efectivo
          anual», «36 % trimestre anticipado»… Se suele hablar, con razón, de una verdadera <em>babel de tasas</em>.
          ¿Cómo comparar créditos u opciones de ahorro anunciados en dialectos distintos? Se necesita (a) entender qué
          promete cada forma de anunciar y (b) un procedimiento para traducirlas todas a una base común. Esa base común
          es la <strong>tasa efectiva anual</strong>.
        </p>

        <Callout tipo="vocab">
          <ul>
            <li>
              <strong>Tasa periódica (i_p):</strong> la tasa que efectivamente se aplica en cada período de
              capitalización. Por ejemplo, 3 % mensual.
            </li>
            <li>
              <strong>Tasa nominal (J):</strong> una tasa <em>anual de nombre</em>, que solo sirve para calcular la
              periódica: J = i_p × m, donde m es el número de capitalizaciones por año. «36 % capitalizable
              mensualmente» significa i_p = 36 % / 12 = 3 % mensual. La nominal <strong>no</strong> mide el rendimiento
              real del año; es una convención de anuncio.
            </li>
            <li>
              <strong>Tasa efectiva anual (i_e):</strong> lo que de verdad se gana —o se paga— en un año, contando que
              los intereses se van reinvirtiendo por el camino. Es la única tasa con la que se puede comparar todo.
            </li>
            <li>
              <strong>Tasas equivalentes:</strong> dos tasas con períodos de capitalización distintos son equivalentes
              si, aplicadas al mismo capital durante el mismo plazo, producen el mismo monto final, es decir, la misma
              efectiva.
            </li>
          </ul>
        </Callout>
      </Section>

      <Section n="9.2" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Imagina dos alcancías mágicas. Las dos dicen en su etiqueta «te doy 12 caramelos por cada 100 al año». Pero
              la primera te entrega 1 caramelo cada mes, y tú lo metes de vuelta y ese caramelo también empieza a
              producir. La segunda te entrega los 12 juntos al final. ¿Cuál es mejor? La primera: al final del año
              tendrás un poco más de 12, porque tus caramelos nuevos también trabajaron. La etiqueta —los «12
              anunciados»— es la tasa <strong>nominal</strong>: el nombre. Lo que de verdad terminas teniendo es la tasa{' '}
              <strong>efectiva</strong>: la realidad. Y dos alcancías con etiquetas diferentes pueden ser «gemelas» si al
              final del año te dejan exactamente igual de rico: eso son tasas equivalentes.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              <strong>Relación nominal ↔ periódica</strong> (es una división o multiplicación, por definición):
            </p>
            <Formula caption="m = número de períodos de capitalización en el año: 12 mensual, 4 trimestral, 2 semestral…">
              {'i_p = frac{J}{m}          J = i_p × m'}
            </Formula>
            <p>
              <strong>Ecuación de la tasa efectiva</strong> (aquí sí hay matemática de verdad): invertir 1 peso durante
              un año a la periódica i_p, capitalizando m veces, produce (1+i_p)^m. El crecimiento total del año es:
            </p>
            <Formula highlight>{'i_e = (1 + i_p)^m − 1 = (1 + frac{J}{m})^m − 1'}</Formula>
            <p>
              Es la fórmula del interés compuesto aplicada a un año, restándole el capital inicial —el −1— para quedarse
              solo con el rendimiento.
            </p>
            <p>
              <strong>Ejemplo:</strong> 24 % nominal capitalizable trimestralmente. i_p = 24 % / 4 = 6 % trimestral.
              i_e = (1,06)⁴ − 1 = 1,262477 − 1 = <strong>26,25 % efectivo anual</strong>. El «24 %» del anuncio esconde
              un costo real del 26,25 %.
            </p>

            <Callout tipo="clave" titulo="Cuatro hechos que hay que tener siempre presentes">
              <ol>
                <li>
                  Si la capitalización es anual (m = 1), efectiva = nominal. En cualquier otro caso,{' '}
                  <strong>efectiva &gt; nominal</strong>.
                </li>
                <li>
                  A igual nominal, <strong>más capitalizaciones ⇒ mayor efectiva</strong>.
                </li>
                <li>
                  Las tasas nominales con distintos períodos de capitalización <strong>no son comparables</strong> entre
                  sí; solo las efectivas lo son.
                </li>
                <li>
                  Las efectivas <strong>no se dividen ni se multiplican</strong> para cambiar de período: se les hallan
                  equivalentes con raíces y potencias.
                </li>
              </ol>
            </Callout>

            <p>
              <strong>Tasas equivalentes: los cuatro casos de conversión.</strong>
            </p>
            <Table
              head={['Caso', 'Dada', 'Hallar', 'Herramienta']}
              rows={[
                ['1', 'Efectiva', 'Efectiva', '(1+i_A)^(períodos de A en B) = 1 + i_B'],
                ['2', 'Efectiva', 'Nominal', 'raíz para hallar la periódica, luego × m'],
                ['3', 'Nominal', 'Efectiva', '÷ m para la periódica, luego (1+i_p)^m − 1'],
                ['4', 'Nominal', 'Nominal', 'pasar por la efectiva como puente'],
              ]}
            />
            <p>
              La regla maestra de todos los casos:{' '}
              <strong>igualar los factores de crecimiento de un mismo plazo</strong>. Por ejemplo, si i_M es mensual e
              i_T trimestral equivalente, en un trimestre deben producir lo mismo: (1+i_M)³ = (1+i_T).
            </p>
          </Phase>

          <Phase level={3}>
            <p>
              Sea J la tasa nominal anual con frecuencia de capitalización m ∈ ℕ. La tasa periódica es i_p = J/m y el
              factor anual de acumulación (1 + J/m)^m, de donde i_e(J, m) = (1 + J/m)^m − 1. Propiedades: i_e es
              estrictamente creciente en m para J fijo; el límite cuando m → ∞ de (1+J/m)^m es e^J, lo que define la
              capitalización continua y da la cota superior i_e ≤ e^J − 1.
            </p>
            <p>
              Dos pares (J₁, m₁) y (J₂, m₂) son equivalentes si y solo si (1+J₁/m₁)^m₁ = (1+J₂/m₂)^m₂. La familia de
              tasas periódicas equivalentes satisface (1+i_p)^m = 1 + i_e para cada frecuencia m, de donde
            </p>
            <Formula>{'i_p = (1 + i_e)^{1/m} − 1'}</Formula>
            <p>
              es decir: la conversión correcta entre efectivas de distinto período es <strong>geométrica</strong>
              —raíces y potencias— y nunca aritmética. Existen además tasas <strong>anticipadas</strong>, en las que el
              interés se cobra al inicio del período; su vencida equivalente es i = i_a / (1 − i_a).
            </p>
            <p>En una hoja de cálculo: INT.EFECTIVO(J; m) para nominal → efectiva, y TASA.NOMINAL(i_e; m) para el camino inverso.</p>
          </Phase>
        </Phases>
      </Section>

      <Section n="9.3" title="Traductor de tasas">
        <p>
          Todo pasa por la efectiva anual. Introduce cualquier anuncio del mercado y observa cómo se traduce a las demás
          formas, y en cuánto se equivocaría quien multiplicara o dividiera en lugar de radicar.
        </p>
        <RateConverterCalc />
      </Section>

      <Section n="9.4" title="Ejemplos resueltos">
        <Example etiqueta="Ejemplo A · nominal a efectiva (caso 3)" titulo="¿Cuál es el costo real de un crédito semestre vencido?">
          <Que>
            <p>Préstamo al <strong>18 % anual semestre vencido</strong>. Hallar la efectiva anual.</p>
          </Que>
          <PorQue>
            <p>El deudor necesita el costo real anual para comparar contra otros bancos.</p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Traducir la nominal a la tasa que se aplica de verdad">
                <p>
                  «Semestre vencido» quiere decir que el año se parte en 2 semestres, así que m = 2. La tasa nominal
                  solo sirve para esto:
                </p>
                <Formula>{'i_p = frac{J}{m} = frac{18 %}{2} = 9 % "semestral"'}</Formula>
              </Paso>

              <Paso titulo="Elegir la fórmula de la efectiva">
                <Formula>{'i_e = (1 + i_p)^m − 1'}</Formula>
              </Paso>

              <Paso titulo="Reemplazar los números">
                <Formula>{'i_e = (1,09)^2 − 1 = 1,1881 − 1'}</Formula>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'i_e = 18,81 % "efectivo anual"'}</Formula>
                <p>
                  Los 0,81 puntos de más sobre el 18 % anunciado <R>no son un cobro escondido</R>: son el efecto de que
                  los intereses del primer semestre se quedan trabajando durante el segundo.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>

        <Example etiqueta="Ejemplo B · efectiva a efectiva (caso 1)" titulo="¿Qué tasa trimestral equivale a una mensual?">
          <Que>
            <p>¿Qué tasa trimestral equivale al <strong>1,8 % mensual</strong>?</p>
          </Que>
          <PorQue>
            <p>Cambiar la periodicidad de pago de un contrato sin alterar su costo real.</p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Contar cuántos períodos de la primera caben en la segunda">
                <p>Un trimestre son 3 meses, así que la tasa mensual se aplica 3 veces dentro de un trimestre.</p>
              </Paso>

              <Paso titulo="Igualar los factores de crecimiento del mismo plazo">
                <Formula>{'(1 + i_T) = (1 + i_M)^3'}</Formula>
              </Paso>

              <Paso titulo="Reemplazar los números">
                <Formula>{'1 + i_T = (1,018)^3 = 1,054978'}</Formula>
              </Paso>

              <Paso titulo="Resultado">
                <Formula highlight>{'i_T = 5,50 % "trimestral"'}</Formula>
              </Paso>

              <Paso titulo="Ver por qué no vale multiplicar">
                <Formula>{'1,8 % × 3 = 5,4 % "— y está mal"'}</Formula>
                <p>
                  Faltan 0,10 puntos. Son <R>los intereses del primer mes ganando intereses</R> durante el segundo y el
                  tercero.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>

        <Example etiqueta="Ejemplo C · comparar dos créditos" titulo="Misma nominal, distinta capitalización">
          <Que>
            <p>Elegir entre <strong>24 % MV</strong> (capitalización mensual) y <strong>24 % TV</strong> (trimestral).</p>
          </Que>
          <PorQue>
            <p>Decisión real de endeudamiento: las nominales iguales engañan.</p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Traducir el primero a efectiva anual">
                <p>«MV» significa mes vencido: el año se parte en 12, así que m = 12.</p>
                <Formula>{'i_p = frac{24 %}{12} = 2 % "mensual"'}</Formula>
                <Formula>{'i_e = (1,02)^{12} − 1 = 26,82 % "efectivo anual"'}</Formula>
              </Paso>

              <Paso titulo="Traducir el segundo a efectiva anual">
                <p>«TV» significa trimestre vencido: el año se parte en 4, así que m = 4.</p>
                <Formula>{'i_p = frac{24 %}{4} = 6 % "trimestral"'}</Formula>
                <Formula>{'i_e = (1,06)^4 − 1 = 26,25 % "efectivo anual"'}</Formula>
              </Paso>

              <Paso titulo="Comparar en la misma base">
                <Formula highlight>{'26,25 % < 26,82 %'}</Formula>
                <p>
                  <R>Conviene el 24 % TV.</R> Los dos anuncios decían «24 %», pero uno cuesta 0,57 puntos más al año.
                </p>
              </Paso>

              <Paso titulo="Quedarse con la regla">
                <p>
                  A igual tasa anunciada, <strong>cuantas menos veces se capitalice, más barato para quien debe</strong>.
                  Y al revés si eres tú quien ahorra.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>

        <Example etiqueta="Ejemplo D · nominal a nominal (caso 4)" titulo="La efectiva como puente entre dos anuncios">
          <Que>
            <p>
              Convertir <strong>24 % capitalizable mensualmente</strong> en su nominal equivalente capitalizable
              trimestralmente.
            </p>
          </Que>
          <PorQue>
            <p>
              Dos anuncios distintos pueden esconder exactamente el mismo contrato. Traducirlos evita creer que uno es
              más caro que el otro.
            </p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Bajar de la nominal a la periódica">
                <Formula>{'i_p = frac{24 %}{12} = 2 % "mensual"'}</Formula>
              </Paso>

              <Paso titulo="Pasar de mensual a trimestral">
                <p>Tres meses caben en un trimestre, así que se aplica tres veces:</p>
                <Formula>{'i_T = (1,02)^3 − 1 = 6,1208 % "trimestral"'}</Formula>
              </Paso>

              <Paso titulo="Subir de la periódica a la nominal">
                <Formula>{'J = i_T × m = 0,061208 × 4'}</Formula>
                <Formula highlight>{'J = 24,48 % "capitalizable trimestralmente"'}</Formula>
              </Paso>

              <Paso titulo="Comprobar que son la misma cosa">
                <Formula>{'(1,02)^{12} − 1 = 26,82 %\n(1,061208)^4 − 1 = 26,82 % ✓'}</Formula>
                <p>
                  Cobrar 2 % cada mes y cobrar 6,12 % cada trimestre son <R>exactamente el mismo contrato</R>, contado
                  de dos maneras. Las dos cuestan 26,82 % efectivo anual.
                </p>
              </Paso>
            </Pasos>
          </Como>
        </Example>
      </Section>

      <Section n="9.5" title="Comparador de créditos">
        <p>
          Pon la misma tasa nominal en los dos y cambia solo la frecuencia de capitalización: verás aparecer, en pesos,
          la diferencia que el anuncio ocultaba.
        </p>
        <CreditCompareCalc />
      </Section>

      <Section n="9.6" title="Errores frecuentes: los más costosos de toda la materia">
        <Callout tipo="error">
          <ul>
            <li>
              <strong>Multiplicar la mensual por 12</strong> para hallar la anual efectiva: eso da la nominal, que
              subestima el costo real.
            </li>
            <li>
              <strong>Dividir la efectiva anual entre 12</strong> para hallar la mensual. La correcta es la raíz
              doceava: i_m = (1+i_e)^(1/12) − 1.
            </li>
            <li>
              Comparar créditos por su tasa nominal («ambos dicen 24 %, da igual»): sin conocer m no hay comparación
              válida.
            </li>
            <li>
              Decir «12 % efectivo anual capitalizable mensualmente»: es una contradicción. Las efectivas no se
              capitalizan, <em>resultan</em> de capitalizar.
            </li>
          </ul>
        </Callout>
      </Section>

      <Section n="9.7" title="Preguntas y ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Por qué la efectiva supera a la nominal siempre que m > 1?">
          <p>
            Porque los intereses intermedios se reinvierten y generan intereses adicionales dentro del mismo año. La
            nominal solo suma; la efectiva multiplica.
          </p>
        </Exercise>

        <Exercise n={2} tipo="Cálculo" pregunta="Halla la efectiva anual del 20 % nominal capitalizable trimestralmente.">
          <p>
            <Formula>{'i_p = frac{20 %}{4} = 5 % "trimestral"\ni_e = (1,05)^4 − 1 = 21,55 % "efectivo anual"'}</Formula>
          </p>
        </Exercise>

        <Exercise n={3} tipo="Cálculo" pregunta="¿Qué tasa mensual equivale al 26,25 % efectivo anual?">
          <p>
            <Formula>{'i_m = (1,262477)^{1/12} − 1 = 1,96 % "mensual"'}</Formula>
            Comprueba: <R>(1,019613)¹² ≈ 1,262477</R>.
          </p>
        </Exercise>

        <Exercise
          n={4}
          tipo="Decisión"
          pregunta="Un banco ofrece 12 % convertible anualmente y otro 11,3 % convertible mensualmente para un depósito a 12 meses. ¿Cuál conviene al ahorrador?"
        >
          <p>
            12 % anual → 12 % EA. 11,3 % capitalizable mensualmente → (1 + 0,113/12)¹² − 1 = 11,90 % EA.{' '}
            <R>Conviene el 12 % convertible anualmente</R>, aunque la diferencia de nominales «suene» a menos de un punto:
            la capitalización mensual recupera 0,60 puntos, pero no los 0,70 que separan los anuncios.
          </p>
        </Exercise>
      </Section>

      <Section n="9.8" title="Aplicación real">
        <Callout tipo="real">
          <p>
            Es la mejor defensa que tiene cualquier consumidor: leer la letra pequeña de las tarjetas de crédito —que
            anuncian tasas mensuales pequeñitas escondiendo efectivas anuales enormes—, comparar CDT
            <Aclara>certificados de depósito a término: un ahorro que se deja quieto en el banco por un plazo pactado</Aclara>{' '}
            entre bancos, y entender por qué la ley obliga a publicar la tasa efectiva anual. La obliga justamente para
            que nadie se pueda esconder detrás de un anuncio confuso.
          </p>
        </Callout>
      </Section>
    </>
  );
}
