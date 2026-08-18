import { Callout, Exercise, Formula, Section, Table } from '../../components/ui';
import CompoundComparisonLab from '../../components/calc/CompoundComparisonLab';

export default function Part5() {
  return (
    <>
      <Section n="5.1" title="El problema">
        <p>
          En el interés simple, los intereses ganados quedan «muertos»: no producen nada. Pero un ahorrador racional
          reinvierte lo que gana, y un banco que no cobra intereses sobre los intereses vencidos está regalando dinero.
          El <strong>interés compuesto</strong> representa esa realidad: cada interés se incorpora a la base y empieza a
          trabajar por su cuenta.
        </p>
        <Callout tipo="vocab" titulo="Tres definiciones para el cuaderno">
          <p>
            <strong>Interés compuesto:</strong> los intereses ganados se suman al capital y, desde ese momento, también
            empiezan a generar intereses.
          </p>
          <p>
            <strong>Capitalizar:</strong> convertir los intereses en capital, sumándolos a la base sobre la que se
            calcularán los próximos intereses.
          </p>
          <p>
            <strong>Período de capitalización:</strong> intervalo al final del cual se capitalizan los intereses: mes,
            trimestre, semestre, año, etc.
          </p>
        </Callout>
        <Callout tipo="error" titulo="No es un detalle del contrato">
          <p>
            «3 % mensual» significa que <em>cada mes</em> se aplica el 3 % y el interés resultante se incorpora al capital.
            Una tasa sin período está incompleta; si no se menciona ninguno, se asume anual por convención.
          </p>
        </Callout>
      </Section>

      <Section n="5.2" title="La bola de nieve: intereses que trabajan">
        <p>
          Imagina un préstamo de $100 al 5 % mensual. La regla nueva es sencilla: al terminar cada mes, el interés se
          «pega» a la deuda.
        </p>
        <Table
          head={['Mes', 'Base del cálculo', 'Interés del mes', 'Nueva deuda']}
          numeric={[2, 3]}
          rows={[
            ['1', '$100,00', '$5,00', '$105,00'],
            ['2', '$105,00 —ya incluye el interés anterior—', '$5,25', '$110,25'],
            ['3', '$110,25', '$5,51', '$115,76'],
          ]}
        />
        <p>
          El interés crece porque la tasa se aplica sobre una cantidad cada vez mayor. La metáfora de la bola de nieve
          es exacta: al crecer la bola, recoge más nieve en la siguiente vuelta.
        </p>
        <Formula>{'F_k = F_{k-1}(1 + i)'}</Formula>
        <Callout tipo="clave">
          <p>
            Con una tasa positiva y sin retiros, <strong>base mayor → interés mayor</strong>. Esa base cambiante es toda la
            diferencia frente al interés simple.
          </p>
        </Callout>
      </Section>

      <Section n="5.3" title="Simple y compuesto, cara a cara">
        <Table
          head={['Aspecto', 'Interés simple', 'Interés compuesto']}
          rows={[
            ['Capital base', 'Nunca cambia', 'Cambia cada período'],
            ['Intereses periódicos', 'Iguales', 'Crecientes si i > 0'],
            ['Tipo de crecimiento', 'Lineal: una recta', 'Exponencial: una curva'],
            ['Regla de un período', 'Fₖ = Fₖ₋₁ + P·i', 'Fₖ = Fₖ₋₁(1 + i)'],
            ['Operación repetida', 'Sumar P·i', 'Multiplicar por (1 + i)'],
            ['Fórmula resultante', 'F = P(1 + i·n)', 'F = P(1 + i)ⁿ'],
          ]}
        />
        <Callout tipo="clave" titulo="La diferencia entera en una línea">
          <p>
            En el simple se repite una <strong>suma</strong>, por eso aparece el producto i·n. En el compuesto se repite
            una <strong>multiplicación</strong>, por eso aparece la potencia (1 + i)ⁿ.
          </p>
        </Callout>
      </Section>

      <Section n="5.4" title="Laboratorio: ver cómo nace la diferencia">
        <p>
          Usa el mismo capital y la misma tasa en ambos regímenes. Avanza período por período: primero observa cuánto se
          suma, después construye las ecuaciones y finalmente revisa la huella completa en la tabla.
        </p>
        <CompoundComparisonLab />
      </Section>

      <Section n="5.5" title="Ejemplo: los dos regímenes, lado a lado">
        <p>
          Un ahorrador deposita <strong>$1.000.000</strong> durante <strong>6 meses</strong> al{' '}
          <strong>3 % mensual</strong>. Una oferta usa interés simple y la otra capitaliza cada mes.
        </p>
        <Exercise n="5.1" tipo="Ejemplo resuelto" pregunta="Calcula el saldo mes a mes y explica la diferencia final.">
          <Table
            head={['Mes', 'Simple: interés', 'Simple: saldo', 'Compuesto: interés', 'Compuesto: saldo']}
            numeric={[1, 2, 3, 4]}
            rows={[
              ['1', '$30.000', '$1.030.000', '$30.000,00', '$1.030.000,00'],
              ['2', '$30.000', '$1.060.000', '$30.900,00', '$1.060.900,00'],
              ['3', '$30.000', '$1.090.000', '$31.827,00', '$1.092.727,00'],
              ['4', '$30.000', '$1.120.000', '$32.781,81', '$1.125.508,81'],
              ['5', '$30.000', '$1.150.000', '$33.765,26', '$1.159.274,07'],
              ['6', '$30.000', '$1.180.000', '$34.778,22', '$1.194.052,29'],
            ]}
          />
          <Formula highlight>{'$1.194.052,29 - $1.180.000 = $14.052,29'}</Formula>
          <p>
            En la columna simple el interés nunca cambia porque la base siempre es $1.000.000. En la compuesta pasa de
            $30.000 a $34.778,22. Los $14.052,29 finales son exactamente los intereses que ganaron los intereses:
            capital, tasa y plazo fueron idénticos.
          </p>
        </Exercise>
      </Section>

      <Section n="5.6" title="Identificar el período de capitalización">
        <p>
          Un estudiante encuentra tres anuncios: «2,5 % mensual», «1,2 % trimestral» y «18 % anual» sin ninguna otra
          aclaración. Debe identificar cada cuánto se capitaliza y qué tasa se aplica en ese momento.
        </p>
        <Exercise n="5.2" tipo="Lectura de tasas" pregunta="Interpreta correctamente los tres anuncios.">
          <Table
            head={['Anuncio', 'Período de capitalización', 'Tasa aplicada', 'Razón']}
            rows={[
              ['2,5 % mensual', 'Mensual', '2,5 % cada mes', 'La tasa nombra su propio período'],
              ['1,2 % trimestral', 'Trimestral', '1,2 % cada trimestre', 'El período viene unido a la tasa'],
              ['18 % anual', 'Anual, por convención', '18 % al año', 'No se anunció otro período'],
            ]}
          />
          <p>
            Más adelante aparecerán anuncios como «24 % anual capitalizable trimestralmente», donde el número anunciado
            no es la tasa aplicada en cada trimestre. La Parte 9 enseña a traducirlos.
          </p>
        </Exercise>
      </Section>

      <Section n="5.7" title="Preguntas de comprensión">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Qué significa exactamente capitalizar un interés?">
          <p>Sumarlo al capital al final del período de capitalización para que, desde entonces, también genere intereses.</p>
        </Exercise>
        <Exercise n={2} tipo="Conceptual" pregunta="¿Por qué los intereses compuestos de cada período son crecientes?">
          <p>
            Porque, si i &gt; 0 y no hay retiros, la base crece en cada período. Una tasa constante aplicada sobre una base
            mayor produce un interés mayor.
          </p>
        </Exercise>
        <Exercise
          n={3}
          tipo="Decisión"
          pregunta="Con la misma tasa anual, ¿prefieres capitalización mensual o semestral como ahorrador?"
        >
          <p>
            Mensual: cuanto antes se capitaliza un interés, antes empieza a producir sus propios intereses. La ventaja
            está en cuándo se incorpora, no en repetir arbitrariamente la tasa anual.
          </p>
        </Exercise>
      </Section>
    </>
  );
}
