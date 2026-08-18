import { Callout, Exercise, Formula, Section, Table } from '../../components/ui';
import CashFlowDiagram from '../../components/CashFlowDiagram';
import CompoundCalc from '../../components/calc/CompoundCalc';

export default function Part6() {
  return (
    <>
      <Section n="6.1" title="La fórmula básica de la materia">
        <p>
          Las preguntas son las mismas de siempre —¿en cuánto se convierte P?, ¿cuánto vale hoy F?— pero ahora bajo la
          regla de capitalización. Anualidades, gradientes, amortizaciones y evaluación de proyectos se construyen sobre
          esta fórmula.
        </p>
        <h3>El punto de partida: un solo período</h3>
        <p>Si al inicio hay un saldo S, al final del período hay:</p>
        <Formula>{'S_{final} = S + S·i = S(1 + i)'}</Formula>
        <p>
          Factorizar convierte una suma en un producto. Ese paso explica por qué después aparecen potencias, no una
          multiplicación de la tasa por el tiempo.
        </p>
        <Callout tipo="vocab" titulo="Factor de capitalización">
          <p><strong>(1 + i)</strong>. Avanzar un período significa multiplicar el saldo por ese factor.</p>
        </Callout>
      </Section>

      <Section n="6.2" title="Período a período: dónde nace el exponente">
        <p>Sea Fₖ el saldo al final del período k, con F₀ = P:</p>
        <Table
          head={['Período', 'Desarrollo', 'Resultado']}
          rows={[
            ['1', 'F₁ = P + P·i', 'P(1 + i)'],
            ['2', 'F₂ = F₁(1 + i) = [P(1 + i)](1 + i)', 'P(1 + i)²'],
            ['3', 'F₃ = F₂(1 + i) = [P(1 + i)²](1 + i)', 'P(1 + i)³'],
            ['4', 'F₄ = F₃(1 + i) = [P(1 + i)³](1 + i)', 'P(1 + i)⁴'],
          ]}
        />
        <p>
          En el período 2 no aparece una regla nueva: el mismo factor está multiplicando dos veces, y eso es exactamente
          lo que significa elevar al cuadrado. Después se usa aᵐ·aⁿ = aᵐ⁺ⁿ.
        </p>
        <Formula>{'F = P·(1 + i)(1 + i)(1 + i) … (1 + i)   "n factores"'}</Formula>
        <Formula highlight caption="n cuenta cuántas veces se aplicó el factor; por eso i y n deben usar el mismo período.">
          {'F = P(1 + i)^n'}
        </Formula>
      </Section>

      <Section n="6.3" title="Los dos caminos coinciden y aparece el valor presente">
        <p>Con P = $100, i = 10 % anual y n = 3 años:</p>
        <Table
          head={['Fin del año', 'Cálculo recursivo', 'Fórmula cerrada', 'Interés del año']}
          numeric={[3]}
          rows={[
            ['1', '100 × 1,10 = 110', '100(1,10)¹ = 110', '$10,00'],
            ['2', '110 × 1,10 = 121', '100(1,10)² = 121', '$11,00'],
            ['3', '121 × 1,10 = 133,10', '100(1,10)³ = 133,10', '$12,10'],
          ]}
        />
        <p>
          La potencia solo resume multiplicaciones sucesivas. A interés simple, el resultado sería $130; los $3,10 de
          diferencia son intereses sobre intereses.
        </p>
        <Formula highlight caption="Descontar es capitalizar hacia atrás.">
          {'P = frac{F}{(1 + i)^n} = F(1 + i)^{-n}'}
        </Formula>
        <Exercise n="+" tipo="Profundización opcional" pregunta="Demostración por inducción de Fₙ = P(1 + i)ⁿ">
          <ul>
            <li><strong>Base n = 0:</strong> F₀ = P(1 + i)⁰ = P.</li>
            <li><strong>Hipótesis:</strong> supón Fₖ = P(1 + i)ᵏ.</li>
            <li><strong>Paso:</strong> Fₖ₊₁ = Fₖ(1 + i) = P(1 + i)ᵏ(1 + i) = P(1 + i)ᵏ⁺¹.</li>
          </ul>
          <p>La sucesión de saldos es una progresión geométrica de razón (1 + i) y primer término P.</p>
        </Exercise>
      </Section>

      <Section n="6.4" title="Calculadora de valor futuro y presente">
        <p>Cambia la incógnita y comprueba los cálculos hacia adelante o hacia atrás.</p>
        <CompoundCalc />
      </Section>

      <Section n="6.5" title="Ejemplo: valor futuro">
        <p>
          Un ahorrador invierte <strong>$1.000.000</strong> al <strong>3 % mensual compuesto</strong> durante{' '}
          <strong>6 meses</strong>. ¿Cuánto tendrá al final?
        </p>
        <Exercise n="6.1" tipo="Ejemplo resuelto" pregunta="Proyecta el monto y comprueba el resultado período a período.">
          <ol>
            <li>Las unidades coinciden: tasa mensual y n en meses.</li>
            <li>F = P(1 + i)ⁿ = 1.000.000(1,03)⁶.</li>
            <li>(1,03)⁶ = 1,19405230.</li>
          </ol>
          <Formula highlight>{'F = 1.000.000 × 1,19405230 = $1.194.052,29'}</Formula>
          <p>
            Comprobación: 1.030.000 → 1.060.900 → 1.092.727 → 1.125.508,81 → 1.159.274,07 → 1.194.052,29.
            A interés simple habría ganado $180.000; los $14.052,29 adicionales son intereses sobre intereses.
          </p>
        </Exercise>
      </Section>

      <Section n="6.6" title="Ejemplo: cuánto separa al simple del compuesto">
        <p>Ahora conserva P = $1.000.000 e i = 3 % mensual, pero amplía el plazo a 12 meses.</p>
        <Exercise n="6.2" tipo="Comparación" pregunta="Calcula ambos montos y mide la brecha.">
          <Table
            head={['Régimen', 'Fórmula', 'Cálculo', 'Resultado']}
            numeric={[3]}
            rows={[
              ['Simple', 'F = P(1 + i·n)', '1.000.000(1 + 0,36)', '$1.360.000,00'],
              ['Compuesto', 'F = P(1 + i)ⁿ', '1.000.000(1,03)¹²', '$1.425.760,89'],
              ['Brecha', '', '', '$65.760,89'],
            ]}
          />
          <p>
            A 6 meses la brecha era $14.052; a 12 meses es $65.761, casi cinco veces mayor aunque el plazo solo se
            duplicó. Esa es la firma del crecimiento exponencial frente al lineal.
          </p>
        </Exercise>
      </Section>

      <Section n="6.7" title="Ejemplo: valor presente">
        <p>
          Un padre necesitará <strong>$2.000.000</strong> para una matrícula dentro de <strong>6 meses</strong>. El banco
          paga <strong>1,5 % mensual</strong>. ¿Cuánto debe depositar hoy?
        </p>
        <Exercise n="6.3" tipo="Ejemplo resuelto" pregunta="Trae la meta futura al presente y comprueba hacia adelante.">
          <Formula>{'P = frac{2.000.000}{(1,015)^6} = frac{2.000.000}{1,09344326}'}</Formula>
          <Formula highlight>{'P = $1.829.084,39'}</Formula>
          <p>Comprobación: $1.829.084,39 × 1,09344326 = $2.000.000.</p>
          <p>
            Depositar ese valor hoy garantiza la meta; los $170.915,61 restantes los pone el interés compuesto, no el
            ahorrador.
          </p>
          <CashFlowDiagram
            n={6}
            unidad="meses"
            pov="el ahorrador"
            flows={[{ t: 0, monto: -1829084.39, label: 'depósito hoy' }, { t: 6, monto: 2000000, label: 'meta' }]}
          />
        </Exercise>
      </Section>

      <Section n="6.8" title="Ejemplo: plazo fraccionario">
        <p>
          Una inversión de <strong>$25.000.000</strong> al <strong>3 % mensual compuesto</strong> se liquida después de{' '}
          <strong>38 días</strong>. Usa el mes comercial de 30 días.
        </p>
        <Exercise n="6.4" tipo="Ejemplo resuelto" pregunta="Convierte el plazo y calcula el monto.">
          <Formula>{'n = frac{38}{30} = 1,2666… "meses"'}</Formula>
          <Formula>{'F = 25.000.000(1,03)^{38/30} = 25.000.000 × 1,03815090'}</Formula>
          <Formula highlight>{'F = $25.953.772,49'}</Formula>
          <p>
            El exponente fraccionario representa un período completo más una fracción de otro. Conserva todos los
            decimales del factor y redondea solo el resultado final.
          </p>
        </Exercise>
      </Section>

      <Section n="6.9" title="Los cinco errores del valor futuro y presente">
        <Table
          head={['Error', 'Por qué está mal', 'Cómo evitarlo']}
          rows={[
            ['Multiplicar en vez de elevar', 'F = P(1 + i·n) pertenece al interés simple', 'Identifica el régimen antes de escribir'],
            ['Mezclar unidades', 'i y n dejan de describir el mismo paso', 'Escribe la unidad junto a cada dato'],
            ['Pensar que descontar quita dinero', 'En realidad busca el capital capaz de reproducir F', 'Comprueba capitalizando hacia adelante'],
            ['Usar tasa constante cuando cambia', 'Se requiere P(1+i₁)(1+i₂)…(1+iₙ)', 'Lee si el contrato mantiene la tasa'],
            ['Redondear el factor antes del final', 'El error se amplifica al multiplicarlo por P', 'Redondea únicamente el resultado'],
          ]}
        />
      </Section>

      <Section n="6.10" title="Ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Por qué aparece el exponente n?">
          <p>Porque cuenta cuántas veces se aplica el factor (1 + i), una vez por período de capitalización.</p>
        </Exercise>
        <Exercise n={2} tipo="Cálculo" pregunta="$25.000.000 al 3 % mensual durante 38 días. Halla F.">
          <p>F = 25.000.000(1,03)³⁸⁄³⁰ = <strong>$25.953.772,49</strong>.</p>
        </Exercise>
        <Exercise n={3} tipo="Valor presente" pregunta="¿Cuánto valen hoy $10.000 recibibles en 5 años al 30 % anual?">
          <p>P = 10.000/(1,30)⁵ = <strong>$2.693,29</strong>. El presente es apenas el 27 % del futuro.</p>
        </Exercise>
        <Exercise n={4} tipo="Interpretación" pregunta="¿Por qué un mismo F vale menos hoy cuanto mayor es i?">
          <p>
            Mecánicamente, aumenta el divisor (1 + i)ⁿ. Financieramente, una tasa mayor necesita menos capital presente
            para reproducir la misma cantidad futura.
          </p>
        </Exercise>
        <Exercise n={5} tipo="Aplicación" pregunta="Un salario de $200.000 se reajusta 20 % cada año. ¿Cuánto será en 5 años?">
          <p>F = 200.000(1,20)⁵ = <strong>$497.664</strong>. Un reajuste acumulado usa el mismo mecanismo compuesto.</p>
        </Exercise>
      </Section>
    </>
  );
}
