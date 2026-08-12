import { Aclara, Callout, Formula, Phase, Phases, Section, Table } from '../../components/ui';
import CashFlowDiagram from '../../components/CashFlowDiagram';

export default function Part0() {
  return (
    <>
      <Section n="0.1" title="El problema que lo origina todo">
        <p>
          Imagina que alguien te ofrece elegir: recibir <strong>$1.000.000 hoy</strong>, o recibir exactamente{' '}
          <strong>$1.000.000 dentro de un año</strong>. Casi todo el mundo elige recibirlo hoy. ¿Por qué? Tres razones:
        </p>
        <ol>
          <li>
            <strong>Inflación:</strong> con el paso del tiempo los precios suben. El mismo dinero compra menos cosas
            dentro de un año.
          </li>
          <li>
            <strong>Oportunidad:</strong> si tienes el dinero hoy puedes invertirlo, prestarlo o usarlo para generar más
            dinero. Esperar un año significa renunciar a esa oportunidad.
          </li>
          <li>
            <strong>Riesgo:</strong> el futuro es incierto. Quien promete pagarte dentro de un año podría no cumplir.
          </li>
        </ol>

        <Callout tipo="clave" titulo="El principio central de toda la materia">
          <p>
            Una cantidad de dinero hoy vale más que la misma cantidad en el futuro. A este fenómeno se le llama{' '}
            <strong>valor del dinero en el tiempo</strong>.
          </p>
        </Callout>

        <p>
          Consecuencia práctica fundamental:{' '}
          <strong>cantidades de dinero ubicadas en fechas distintas no se pueden sumar ni comparar directamente.</strong>{' '}
          $100 de hoy y $100 de dentro de un año son cosas diferentes, aunque el número sea el mismo. Toda la matemática
          financiera existe para resolver ese problema: cómo comparar, sumar y transformar cantidades de dinero que están
          en momentos distintos del tiempo.
        </p>
      </Section>

      <Section n="0.2" title="El interés">
        <Phases>
          <Phase level={1}>
            <p>
              Si le prestas tu bicicleta a un amigo por una semana, es justo que te dé algo a cambio, porque durante esa
              semana tú no pudiste usarla. Con el dinero pasa igual: si prestas tu dinero, quien lo usa te devuelve un
              poco más de lo que le prestaste. Ese «poco más» se llama <strong>interés</strong>. Es como el alquiler que
              se paga por usar el dinero de otra persona.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              El interés es el arriendo pagado por un dinero tomado en préstamo durante un tiempo determinado. Si hoy
              prestas una cantidad P (por <em>presente</em>) y después de un tiempo recibes una cantidad mayor F (por{' '}
              <em>futuro</em>), la diferencia entre ambas es el interés:
            </p>
            <Formula highlight>{'I = F − P'}</Formula>
            <ul>
              <li>
                <strong>I</strong> = valor de los intereses, en unidades monetarias (pesos, dólares).
              </li>
              <li>
                <strong>F</strong> = valor futuro: la cantidad total que se recibe o paga al final de la operación.
              </li>
              <li>
                <strong>P</strong> = valor presente: la cantidad inicial prestada o invertida.
              </li>
            </ul>
            <p>
              Ejemplo: depositas $750.000 en una cuenta de ahorros y a los 6 meses el saldo es $825.000. El interés
              ganado fue I = 825.000 − 750.000 = <strong>$75.000</strong>. Esos $75.000 son la <em>medida</em> del valor
              del dinero en el tiempo en esa operación.
            </p>
          </Phase>

          <Phase level={3}>
            <p>
              El interés es la compensación monetaria exigida por el prestamista
              <Aclara>quien presta</Aclara> por transferir temporalmente poder de compra al prestatario
              <Aclara>quien recibe el préstamo</Aclara>, renunciando a liquidez y asumiendo riesgo de crédito e
              inflación. Formalmente, si P
              es el capital en t = 0 y F el monto en t = n, se define I ≡ F − P ≥ 0 bajo el supuesto de tasas no
              negativas. El interés es una magnitud <strong>absoluta</strong> (en unidades monetarias) y, por sí sola, no
              es comparable entre operaciones de distinto capital o plazo; para ello se requiere una tasa.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="0.3" title="La tasa de interés">
        <p>
          <strong>El problema que resuelve.</strong> Decir «gané $5.000 de intereses» no dice mucho: no es lo mismo ganar
          $5.000 sobre un préstamo de $100.000 en un mes que sobre $10.000.000 en un año. Se necesita un indicador{' '}
          <em>relativo</em> que permita comparar operaciones de distinto tamaño y plazo.
        </p>
        <p>
          <strong>Definición.</strong> La tasa de interés (i) es la razón entre el interés ganado y el capital inicial,
          para un período determinado:
        </p>
        <Formula highlight>{'i = frac{I}{P}'}</Formula>
        <p>
          El resultado es un número decimal que se multiplica por 100 para expresarlo como porcentaje. Si presté $100.000
          y gané $5.000 en un mes: i = 5.000 / 100.000 = 0,05 = <strong>5 % mensual</strong>.
        </p>

        <Callout tipo="nota" titulo="Punto crítico que se olvida al empezar">
          <p>
            Una tasa de interés siempre lleva asociado un <strong>período de tiempo</strong> (mensual, trimestral,
            anual…). «5 %» a secas es ambiguo; «5 % mensual» es información completa. Por convención, si no se especifica
            el período, la tasa se entiende anual.
          </p>
        </Callout>

        <Phases>
          <Phase level={3}>
            <p>
              La tasa i es adimensional en lo monetario pero tiene dimensión temporal implícita (por período). En todos
              los modelos de esta guía, la coherencia dimensional exige que la tasa i y el número de períodos n estén
              expresados en la misma unidad de tiempo: tasa mensual con n en meses, tasa anual con n en años.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="0.4" title="Equivalencia">
        <p>
          <strong>El problema que resuelve.</strong> Si no se pueden comparar directamente valores en fechas distintas,
          ¿cómo decide un inversionista entre «recibir $200 hoy» o «recibir $250 dentro de un año»? Necesitamos un
          criterio para declarar que dos cantidades en fechas diferentes producen el mismo efecto económico.
        </p>

        <Phases>
          <Phase level={1}>
            <p>
              Piensa en una semilla y un árbol. Una semilla hoy y un árbol dentro de unos años pueden ser «lo mismo» si
              la semilla, plantada, se convierte exactamente en ese árbol. Con el dinero pasa igual: $200 de hoy y $250
              dentro de un año pueden ser «lo mismo» si al guardar los $200 en el banco se convierten exactamente en $250
              en un año.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              Dos cantidades ubicadas en fechas diferentes son <strong>equivalentes</strong> si, a una tasa de interés
              dada, una se transforma en la otra por acumulación de intereses. Con una tasa del 25 % anual, $200 hoy son
              equivalentes a $250 dentro de un año, porque 200 + 200 × 0,25 = 250. Para un inversionista cuya exigencia
              de rendimiento es 25 % anual, es <em>indiferente</em> recibir $200 hoy o $250 en un año.
            </p>
            <Callout tipo="clave" titulo="La equivalencia es relativa">
              <p>
                Depende de la tasa que cada persona exige. Para quien exige 25 % anual, $200 hoy ≡ $250 en un año. Para
                quien exige apenas 10 %, no: a esa persona le bastarían $220 dentro de un año para sentirse igual de bien
                que con $200 hoy. Un mismo par de cifras es equivalente para una y no para la otra.
              </p>
            </Callout>
          </Phase>

          <Phase level={3}>
            <p>
              La relación de equivalencia financiera es, para una tasa fija i, una relación de equivalencia en sentido
              matemático (reflexiva, simétrica, transitiva) sobre el conjunto de pares (monto, fecha). Esta propiedad es
              la que legitima las <strong>ecuaciones de valor</strong> que se estudian más adelante: permite trasladar
              cualquier flujo a una fecha común —la fecha focal— y operar algebraicamente allí.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="0.5" title="Los símbolos de la materia">
        <p>
          En matemáticas financieras existe cierta anarquía de notación entre textos. La convención que usaremos en toda
          esta guía es la siguiente:
        </p>
        <Table
          head={['Símbolo', 'Significado', 'Unidad']}
          rows={[
            [<strong key="p">P</strong>, 'Suma presente de dinero (capital, valor inicial)', 'unidades monetarias'],
            [<strong key="f">F</strong>, 'Suma futura de dinero después de n períodos', 'unidades monetarias'],
            [<strong key="a">A</strong>, 'Cuota periódica e igual (de una anualidad)', 'unidades monetarias por período'],
            [<strong key="I">I</strong>, 'Valor de los intereses', 'unidades monetarias'],
            [<strong key="i">i</strong>, 'Tasa de interés por período', 'decimal por período'],
            [<strong key="n">n</strong>, 'Número de períodos', 'períodos'],
            [<strong key="g">G</strong>, 'Gradiente: variación de una cuota respecto a la anterior', 'unidades monetarias'],
          ]}
        />
        <Callout tipo="clave" titulo="Regla práctica">
          <p>
            Todo problema de matemáticas financieras involucra al menos <strong>4</strong> de estos símbolos, y para
            resolverlo se deben conocer al menos <strong>3</strong>.
          </p>
        </Callout>
      </Section>

      <Section n="0.6" title="El flujo de caja">
        <p>
          Antes de usar el término, definámoslo: un <strong>flujo de caja</strong> es la representación del dinero que{' '}
          <strong>entra</strong> y <strong>sale</strong> de una persona, empresa, proyecto o inversión, en{' '}
          <strong>momentos específicos del tiempo</strong>. Sus elementos:
        </p>
        <ul>
          <li>
            <strong>Entradas (ingresos):</strong> dinero que se recibe. Se consideran flujos <strong>positivos</strong>.
          </li>
          <li>
            <strong>Salidas (egresos):</strong> dinero que se paga. Se consideran flujos <strong>negativos</strong>.
          </li>
          <li>
            <strong>Fechas:</strong> cada flujo ocurre en un momento concreto (mes 0, mes 3, año 5…).
          </li>
          <li>
            <strong>Punto de vista:</strong> el mismo movimiento es entrada para uno y salida para otro. Cuando un banco
            presta $1.000.000, para el cliente es una entrada en el momento 0 y las cuotas son salidas; para el banco es
            exactamente al revés. <strong>Siempre hay que declarar desde qué punto de vista se dibuja el flujo.</strong>
          </li>
        </ul>

        <p>
          El <strong>diagrama de flujo de caja</strong> (o diagrama de tiempo) es la herramienta gráfica que lo resume:
        </p>

        <CashFlowDiagram
          n={5}
          unidad="períodos"
          pov="quien invierte"
          flows={[
            { t: 0, monto: -1, label: 'P', dir: 'down' },
            { t: 5, monto: 1, label: 'F = ?', dir: 'up' },
          ]}
          caption="Se entrega P hoy (flecha hacia abajo, salida) y se recibe F al cabo de 5 períodos (flecha hacia arriba, entrada)."
        />

        <ul>
          <li>
            La <strong>línea horizontal</strong> es el tiempo, dividido en períodos iguales. Avanza de izquierda (hoy,
            momento 0) a derecha (futuro).
          </li>
          <li>
            Las <strong>flechas hacia arriba</strong> son entradas de dinero; las <strong>flechas hacia abajo</strong>{' '}
            son salidas.
          </li>
          <li>
            Cada flecha se coloca exactamente en la fecha en que el dinero se mueve, porque —recordemos— el valor del
            dinero depende de <em>cuándo</em> ocurre.
          </li>
        </ul>

        <Callout tipo="clave" titulo="¿Por qué ayuda tanto?">
          <p>
            Porque convierte un enunciado verbal enredado («pago una cuota inicial, luego dos pagos, uno en el mes 8…»)
            en una imagen donde se ve de inmediato qué cantidades hay, dónde están y qué se busca. Es el primer paso
            recomendado para <em>todo</em> problema de esta materia.
          </p>
        </Callout>
      </Section>
    </>
  );
}
