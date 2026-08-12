import { Callout, Exercise, Formula, Phase, Phases, Section, Table } from '../../components/ui';
import SimpleVsCompoundLab from '../../components/calc/SimpleVsCompoundLab';

export default function Part5() {
  return (
    <>
      <Section n="5.1" title="El problema que se aborda">
        <p>
          En el interés simple los intereses ganados quedan «muertos»: no producen nada. Pero cualquier ahorrador con cabeza
          reinvierte lo que gana, y un banco que no cobra intereses sobre los intereses vencidos está regalando dinero.
          El <strong>interés compuesto</strong> modela la realidad dominante del sistema financiero: los intereses de
          cada período <strong>se suman al capital</strong> y, desde ese momento, también generan intereses.
        </p>

        <Callout tipo="vocab">
          <ul>
            <li>
              <strong>Capitalizar:</strong> convertir los intereses en capital, o sea, sumarlos al montón sobre el que se
              calcularán los intereses siguientes. Desde ese momento, esos intereses también generan intereses.
            </li>
            <li>
              <strong>Período de capitalización:</strong> el intervalo de tiempo al final del cual los intereses se
              capitalizan (mensual, trimestral, semestral, anual…). Es un dato esencial de toda operación compuesta:
              «3 % mensual» dice que cada mes los intereses se incorporan al capital. Convención: si no se menciona, se
              asume anual.
            </li>
          </ul>
        </Callout>
      </Section>

      <Section n="5.2" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Vuelve al préstamo a tu hermano: $200 al 4 % mensual, pero ahora con una regla nueva. El primer mes gana
              $8, y esos $8 <strong>se pegan</strong> a la deuda: ahora debe $208. El segundo mes el 4 % se calcula sobre
              $208, o sea $8,32, y la deuda pasa a $216,32. Cada mes el «agradecimiento» es un poquito mayor que el
              anterior, porque se calcula sobre una cantidad cada vez más grande. Es como una bola de nieve rodando
              cuesta abajo: crece, y al crecer, recoge todavía más nieve en cada vuelta. Eso es capitalizar: la ganancia
              se convierte en parte de la bola.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              <strong>Definición.</strong> En el interés compuesto, los intereses devengados en cada período se
              capitalizan, formando un nuevo capital sobre el cual se liquidan los intereses del período siguiente.
            </p>
            <Table
              head={['Interés simple', 'Interés compuesto']}
              rows={[
                ['El capital base nunca cambia', 'El capital cambia cada período (crece)'],
                ['La tasa se aplica siempre sobre lo mismo', 'La tasa se aplica sobre una base cada vez mayor'],
                ['Intereses periódicos iguales', 'Intereses periódicos crecientes'],
                ['Crecimiento lineal (recta)', 'Crecimiento exponencial (curva)'],
              ]}
            />
            <Callout tipo="nota" titulo="Una ilustración clásica: el esquema de Ponzi">
              <p>
                Un deudor debe $200 al 4 % mensual; para pagar pide prestados $208, luego $216,32, luego $224,97… La
                deuda crece en razón geométrica de 1,04 cada mes. El interés compuesto es exactamente ese motor
                multiplicativo: para bien del ahorrador, o para mal del deudor que no paga.
              </p>
            </Callout>
          </Phase>

          <Phase level={3}>
            <p>
              El interés compuesto define la dinámica recursiva F_k = F_&#123;k−1&#125;·(1 + i), con F_0 = P, donde i es
              la tasa periódica y cada paso k corresponde a un período de capitalización. La solución de la recurrencia
              es
            </p>
            <Formula highlight>{'F_n = P(1 + i)^n'}</Formula>
            <p>
              una progresión geométrica de razón (1 + i). Supuestos: (a) capitalización íntegra de los intereses al final
              de cada período; (b) tasa constante; (c) reinversión implícita a la misma tasa i. Esta última es una
              limitación práctica importante: si las tasas de mercado varían, la fórmula básica sobreestima o subestima
              el resultado, lo que motiva las fórmulas de tasa variable F = P(1+i₁)(1+i₂)···(1+i_n).
            </p>
            <p>
              El período de capitalización m —la frecuencia con la que se capitaliza dentro de un año— es parte de la
              especificación del contrato: una tasa «12 % anual capitalizable mensualmente» no produce el mismo monto que
              «12 % anual capitalizable trimestralmente». Eso se desarrolla en la Parte 9.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="5.3" title="La recta y la curva, lado a lado">
        <p>
          Con plazos cortos la diferencia entre los dos modelos parece un detalle. Alarga el número de períodos y la
          franja sombreada entre las dos curvas —los intereses que produjeron los intereses— deja de ser un detalle.
        </p>
        <SimpleVsCompoundLab />
      </Section>

      <Section n="5.4" title="Preguntas de comprensión">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Qué significa exactamente «capitalizar» un interés?">
          <p>Sumarlo al capital para que en adelante también genere intereses.</p>
        </Exercise>
        <Exercise n={2} tipo="Conceptual" pregunta="¿Por qué a interés compuesto los intereses de cada período son crecientes?">
          <p>Porque la base de cálculo crece cada período: la tasa es la misma, pero se aplica sobre más dinero.</p>
        </Exercise>
        <Exercise
          n={3}
          tipo="Decisión"
          pregunta="Si un banco te ofrece la misma tasa con capitalización mensual o semestral, ¿cuál prefieres como ahorrador y por qué?"
        >
          <p>
            Mensual: cuanto antes se capitaliza, antes empiezan los intereses a producir intereses. Como deudor, la
            preferencia se invierte.
          </p>
        </Exercise>
      </Section>
    </>
  );
}
