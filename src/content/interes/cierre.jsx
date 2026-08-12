import { Callout, Section } from '../../components/ui';

export default function Cierre() {
  return (
    <>
      <Section n="10.1" title="El mapa completo">
        <ol>
          <li>
            <strong>El dinero cambia de valor con el tiempo</strong> → nace el <strong>interés</strong> como medida y la{' '}
            <strong>tasa</strong> como indicador relativo.
          </li>
          <li>
            Dos reglas de acumulación: <strong>simple</strong> (lineal, F = P(1 + i·n), intereses muertos) y{' '}
            <strong>compuesta</strong> (exponencial, F = P(1+i)ⁿ, intereses que procrean).
          </li>
          <li>
            Cada regla permite despejar cualquiera de las cuatro variables (F, P, i, n); el compuesto exige raíces y
            logaritmos.
          </li>
          <li>
            El <strong>descuento</strong> —comercial o racional— traduce el valor presente al mundo de los títulos
            negociados antes de vencer.
          </li>
          <li>
            Las <strong>ecuaciones de valor</strong> aplican la equivalencia para renegociar obligaciones; solo en
            compuesto son independientes de la fecha focal.
          </li>
          <li>
            Las <strong>tasas nominal, efectiva y equivalentes</strong> son el diccionario para traducir cualquier
            anuncio del mercado a una base comparable: la efectiva anual.
          </li>
        </ol>
      </Section>

      <Section n="10.2" title="Qué viene después">
        <Callout tipo="clave" titulo="Con estos cimientos ya estás listo para">
          <ul>
            <li>
              <strong>Anualidades:</strong> series de cuotas iguales, el corazón de todo crédito y de todo plan de
              ahorro.
            </li>
            <li>
              <strong>Gradientes:</strong> series de cuotas que crecen o decrecen con una regla.
            </li>
            <li>
              <strong>Amortización:</strong> cómo se reparte cada cuota entre lo que se va en intereses y lo que de verdad
              rebaja la deuda.
            </li>
          </ul>
          <p>
            Los tres se construyen sobre exactamente lo que acabas de ver: trasladar valores en el tiempo con el factor
            (1+i)ⁿ y exigir equivalencia en una fecha común.
          </p>
        </Callout>
      </Section>
    </>
  );
}
