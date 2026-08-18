import { Callout, Exercise, Formula, Section, Table } from '../../components/ui';
import CompoundCalc from '../../components/calc/CompoundCalc';

export default function Part7() {
  return (
    <>
      <Section n="7.1" title="El problema y la idea clave">
        <Table
          head={['Pregunta real', 'Incógnita']}
          rows={[
            ['¿Qué rentabilidad obtuve realmente?', 'i'],
            ['¿Cuánto tardaré en llegar a mi meta?', 'n'],
          ]}
        />
        <p>
          Ahora la incógnita está dentro de una potencia. Como aᵇ ≠ bᵃ, la potenciación tiene dos operaciones inversas
          distintas.
        </p>
        <Table
          head={['Si la incógnita es…', 'Está en la…', 'Operación inversa']}
          rows={[
            ['i', 'Base (1 + i)', 'Raíz n-ésima'],
            ['n', 'Exponente', 'Logaritmo'],
          ]}
        />
        <Callout tipo="clave">
          <p>
            En interés simple, i y n compartían el producto i·n. En interés compuesto dejan de ser intercambiables: son
            dos preguntas estructuralmente diferentes.
          </p>
        </Callout>
      </Section>

      <Section n="7.2" title="Los dos despejes">
        <h3>Tasa: la incógnita está en la base</h3>
        <Formula>{'F = P(1 + i)^n   (1 + i)^n = frac{F}{P}   1 + i = (frac{F}{P})^{1/n}'}</Formula>
        <p>La raíz n-ésima pregunta qué factor, multiplicado por sí mismo n veces, produce F/P.</p>
        <Formula highlight>{'i = (frac{F}{P})^{1/n} - 1'}</Formula>

        <h3>Tiempo: la incógnita está en el exponente</h3>
        <Formula>{'(1 + i)^n = frac{F}{P}   n·log(1 + i) = log(F/P)'}</Formula>
        <p>
          La propiedad log(aᵇ) = b·log(a) «baja» el exponente y vuelve lineal la ecuación. Sirve ln o log, siempre que
          se use la misma base arriba y abajo.
        </p>
        <Formula highlight>{'n = frac{log(F/P)}{log(1 + i)}'}</Formula>
      </Section>

      <Section n="7.3" title="La regla del 72 y sus límites">
        <Formula highlight>{'"Tiempo aproximado para duplicar" ≈ frac{72}{"tasa en %"}'}</Formula>
        <Table
          head={['Tasa', 'Regla del 72', 'Valor exacto']}
          numeric={[1, 2]}
          rows={[
            ['2 % mensual', '≈ 36 meses', '35,0 meses'],
            ['6 % por período', '≈ 12 períodos', '11,9 períodos'],
          ]}
        />
        <p>
          Como n = ln(2)/ln(1 + i) y ln(1 + i) ≈ i para tasas pequeñas, aparece aproximadamente 69,3. Se usa 72 porque
          tiene muchos divisores y compensa parte del sesgo.
        </p>
        <Callout tipo="error" titulo="Es una brújula, no el resultado">
          <p>
            La aproximación empeora al crecer la tasa. Sirve para anticipar un orden de magnitud o detectar una respuesta
            absurda. Para duplicar en 5 años, 72/5 sugiere 14,4 %, pero el valor exacto es 14,8698 % anual.
          </p>
        </Callout>
      </Section>

      <Section n="7.4" title="Calculadora de tasa y tiempo">
        <p>Elige i o n como incógnita y comprueba el resultado sustituyéndolo de nuevo en F = P(1 + i)ⁿ.</p>
        <CompoundCalc inicial={{ incognita: 'i', P: 100, F: 200, n: 18 }} />
      </Section>

      <Section n="7.5" title="Ejemplo: cálculo de la tasa">
        <p>
          Una persona invirtió <strong>$100</strong> y retiró <strong>$200</strong> año y medio después. Quiere expresar
          esa rentabilidad como tasa mensual compuesta.
        </p>
        <Exercise n="7.1" tipo="Ejemplo resuelto" pregunta="Calcula la tasa mensual y explica por qué no se divide 100 % entre 18.">
          <ol>
            <li>La respuesta será mensual, así que n = 1,5 × 12 = 18 meses.</li>
            <li>F/P = 200/100 = 2: el dinero se duplicó.</li>
            <li>1 + i = 2¹⁄¹⁸ = 1,03925926.</li>
          </ol>
          <Formula highlight>{'i = 3,9259 % "mensual"'}</Formula>
          <p>
            La inversión rindió el equivalente de 3,93 % cada mes con reinversión. Dividir 100 % entre 18 daría 5,55 %,
            pero ese reparto lineal pertenece al interés simple.
          </p>
        </Exercise>
      </Section>

      <Section n="7.6" title="Ejemplo: cálculo del tiempo">
        <p>
          Un ahorrador tiene <strong>$1.500.000</strong>, busca llegar a <strong>$2.412.655,88</strong> y recibe{' '}
          <strong>2 % mensual compuesto</strong>.
        </p>
        <Exercise n="7.2" tipo="Ejemplo resuelto" pregunta="¿Cuántos meses debe esperar?">
          <Formula>{'frac{F}{P} = frac{2.412.655,88}{1.500.000} = 1,60843725'}</Formula>
          <Formula>{'n = frac{ln(1,60843725)}{ln(1,02)} = frac{0,47526305}{0,01980263}'}</Formula>
          <Formula highlight>{'n = 24 "meses"'}</Formula>
          <p>Comprobación: 1.500.000(1,02)²⁴ = 2.412.655,88.</p>
          <p>La regla del 72 estima 36 meses para duplicar; como aquí se busca 1,61 veces el capital, 24 meses es razonable.</p>
        </Exercise>
      </Section>

      <Section n="7.7" title="Ejemplo: duplicar y triplicar no son proporcionales">
        <p>Un inversionista quiere duplicar y triplicar su capital al 3 % mensual compuesto.</p>
        <Exercise n="7.3" tipo="Comparación" pregunta="Calcula ambos tiempos y contrasta la intuición lineal.">
          <Formula>{'n_{duplicar} = frac{ln 2}{ln 1,03} = 23,45 "meses"'}</Formula>
          <Formula>{'n_{triplicar} = frac{ln 3}{ln 1,03} = 37,17 "meses"'}</Formula>
          <Table
            head={['Régimen', 'Duplicar', 'Triplicar', 'Razón']}
            numeric={[1, 2, 3]}
            rows={[
              ['Simple al 2,5 %', '40 meses', '80 meses', '× 2 exacto'],
              ['Compuesto al 3 %', '23,45 meses', '37,17 meses', '× 1,58'],
            ]}
          />
          <p>
            Triplicar no toma el doble. El capital llega cada vez más rápido porque avanza sobre bases mayores. La razón
            ln(3)/ln(2) = 1,585 es independiente de la tasa.
          </p>
        </Exercise>
      </Section>

      <Section n="7.8" title="Errores y herramientas">
        <Table
          head={['Error', 'Por qué está mal', 'Cómo evitarlo']}
          rows={[
            ['Dividir la rentabilidad total entre n', 'Solo es correcto a interés simple', 'Con capitalización usa la raíz'],
            ['Multiplicar una mensual por 12', 'Obtiene una nominal, no la efectiva', 'Usa (1 + i)¹² − 1'],
            ['Olvidar la unidad de la respuesta', 'La fórmula no sabe qué período deseas', 'Elige la unidad de n antes de sustituir'],
            ['Usar la regla del 72 como cálculo', 'Es una aproximación', 'Úsala solo para verificar'],
          ]}
        />
        <h3>Cuando hay más de dos flujos</h3>
        <p>La tasa suele perder su solución cerrada y debe calcularse numéricamente.</p>
        <Table
          head={['Herramienta', 'Cuándo usarla']}
          rows={[
            ['TASA en una hoja de cálculo', 'Series de pagos uniformes'],
            ['TIR', 'Flujos de caja irregulares'],
            ['Buscar objetivo', 'Cualquier ecuación que no se despeje'],
          ]}
        />
      </Section>

      <Section n="7.9" title="Ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Por qué se necesitan logaritmos para hallar n pero no para hallar i?">
          <p>n está en el exponente y su inversa es el logaritmo; i está en la base y se despeja con una raíz.</p>
        </Exercise>
        <Exercise n={2} tipo="Tasa" pregunta="¿A qué tasa anual se duplica un capital en 5 años?">
          <p>i = 2¹⁄⁵ − 1 = <strong>14,8698 % anual</strong>, no el 14,4 % aproximado de la regla del 72.</p>
        </Exercise>
        <Exercise n={3} tipo="Tiempo" pregunta="¿Cuánto tarda en triplicarse un capital al 3 % mensual?">
          <p>n = ln(3)/ln(1,03) = <strong>37,17 meses</strong>.</p>
        </Exercise>
        <Exercise n={4} tipo="Rentabilidad" pregunta="Compraste acciones en $4.000.000 y las vendiste en $7.500.000 tres años después. ¿Rentabilidad anual efectiva?">
          <p>i = (7.500.000/4.000.000)¹⁄³ − 1 = <strong>23,3106 % anual</strong>.</p>
          <p>Comprobación: 4.000.000(1,2331063)³ = 7.500.000.</p>
        </Exercise>
      </Section>
    </>
  );
}
