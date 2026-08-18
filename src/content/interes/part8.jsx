import { Callout, Exercise, Formula, Section, Table } from '../../components/ui';
import CashFlowDiagram from '../../components/CashFlowDiagram';
import ValueEquationCalc from '../../components/calc/ValueEquationCalc';

export default function Part8() {
  return (
    <>
      <Section n="8.1" title="El problema y la buena noticia">
        <p>
          Las ecuaciones de valor permiten renegociar un plan de pagos sin cambiar su efecto económico: unificar deudas,
          mover cuotas o sustituir varios pagos por uno. La regla sigue siendo llevar todos los flujos a una fecha común
          antes de igualarlos.
        </p>
        <Table
          head={['Dirección del traslado', 'Operación']}
          rows={[
            ['Hacia el futuro, k períodos', 'Multiplicar por (1 + i)ᵏ'],
            ['Hacia el presente, k períodos', 'Dividir entre (1 + i)ᵏ'],
          ]}
        />
        <Callout tipo="clave" titulo="La buena noticia">
          <p>
            A interés compuesto, el resultado <strong>no depende de la fecha focal</strong>. Puedes elegir la más cómoda y
            la solución será la misma.
          </p>
        </Callout>
      </Section>

      <Section n="8.2" title="Los cuatro pasos">
        <Table
          head={['Paso', 'Acción', 'Consejo']}
          rows={[
            ['1', 'Dibujar deudas y pagos en sus fechas', 'Declara el punto de vista'],
            ['2', 'Elegir una fecha focal', 'La más lejana suele evitar divisiones'],
            ['3', 'Trasladar todo a esa fecha', '× hacia el futuro; ÷ hacia el presente'],
            ['4', 'Plantear Σ deudas = Σ pagos', 'Despeja solo después de trasladar'],
          ]}
        />
        <Formula highlight>{'Σ "deudas en la fecha focal" = Σ "pagos en la fecha focal"'}</Formula>
        <p>
          Elegir el momento más lejano convierte normalmente todos los traslados en multiplicaciones y reduce errores de
          redondeo.
        </p>
      </Section>

      <Section n="8.3" title="Calculadora de cuotas equivalentes">
        <p>Compara el resultado compuesto con otras configuraciones y fechas de pago.</p>
        <ValueEquationCalc inicial={{ modo: 'compuesto', deuda: 20000000, iPct: 1.5, t1: 4, t2: 8 }} />
      </Section>

      <Section n="8.4" title="Ejemplo: abono intermedio y pago final">
        <p>
          Una persona recibe hoy <strong>$10.000.000</strong> al <strong>2 % mensual compuesto</strong>. Pagará{' '}
          <strong>$4.000.000 en el mes 6</strong> y un saldo X en el mes 12.
        </p>
        <CashFlowDiagram
          n={12}
          unidad="meses"
          pov="el deudor"
          flows={[{ t: 0, monto: 10000000 }, { t: 6, monto: -4000000 }, { t: 12, monto: -8177768.27, label: 'X' }]}
        />
        <Exercise n="8.1" tipo="Ejemplo resuelto" pregunta="Calcula X con fecha focal en el mes 12 y comprueba desde el mes 0.">
          <Table
            head={['Flujo', 'Origen', 'Distancia', 'Factor', 'Valor en t = 12']}
            numeric={[4]}
            rows={[
              ['$10.000.000', 'mes 0', '12 períodos', '(1,02)¹² = 1,26824179', '$12.682.417,95'],
              ['$4.000.000', 'mes 6', '6 períodos', '(1,02)⁶ = 1,12616242', '$4.504.649,68'],
              ['X', 'mes 12', '0 períodos', '1', 'X'],
            ]}
          />
          <Formula>{'12.682.417,95 = 4.504.649,68 + X'}</Formula>
          <Formula highlight>{'X = $8.177.768,27'}</Formula>
          <p>Comprobación con fecha focal 0:</p>
          <Formula>{'10.000.000 = frac{4.000.000}{(1,02)^6} + frac{X}{(1,02)^{12}}'}</Formula>
          <p>
            Ambas fechas producen el mismo X. Pagar $4.000.000 en el mes 6 y $8.177.768,27 en el 12 equivale exactamente
            al préstamo inicial a la tasa pactada.
          </p>
        </Exercise>
      </Section>

      <Section n="8.5" title="Ejemplo: dos deudas convertidas en un solo pago">
        <p>
          Una empresa debe <strong>$3.000.000 en el mes 3</strong> y <strong>$5.000.000 en el mes 9</strong>. Propone un
          único pago X en el mes 6, con tasa de 2 % mensual compuesto.
        </p>
        <Callout tipo="nota" titulo="La fecha focal está en medio">
          <p>Una deuda viaja hacia el futuro y la otra hacia el presente; se usan las dos direcciones en el mismo problema.</p>
        </Callout>
        <CashFlowDiagram
          n={9}
          unidad="meses"
          pov="el deudor"
          flows={[{ t: 3, monto: -3000000 }, { t: 6, monto: -7895235.68, label: 'X' }, { t: 9, monto: -5000000 }]}
        />
        <Exercise n="8.2" tipo="Ejemplo resuelto" pregunta="Traslada ambas obligaciones al mes 6.">
          <Table
            head={['Obligación', 'Dirección', 'Operación', 'Valor en t = 6']}
            numeric={[3]}
            rows={[
              ['$3.000.000, mes 3', '3 períodos al futuro', '× (1,02)³', '$3.183.624,00'],
              ['$5.000.000, mes 9', '3 períodos al presente', '÷ (1,02)³', '$4.711.611,68'],
            ]}
          />
          <Formula highlight>{'X = 3.183.624 + 4.711.611,68 = $7.895.235,68'}</Formula>
          <p>
            El pago único es menor que la suma nominal de $8.000.000 porque la obligación mayor se adelanta tres meses,
            mientras la menor se aplaza tres meses. El efecto neto reduce el valor equivalente.
          </p>
        </Exercise>
      </Section>

      <Section n="8.6" title="Por qué la fecha focal es irrelevante">
        <p>El factor compuesto cumple la propiedad de composición:</p>
        <Formula highlight>{'(1 + i)^a · (1 + i)^b = (1 + i)^{a + b}'}</Formula>
        <p>
          Trasladar de 0 a k y después de k a n da exactamente lo mismo que trasladar de 0 a n de una vez. El factor
          simple no posee esa propiedad:
        </p>
        <Formula>{'(1 + i·a)(1 + i·b) = 1 + i(a + b) + i^2ab ≠ 1 + i(a + b)'}</Formula>
        <p>El término i²ab sobrante son precisamente los intereses sobre intereses que el régimen simple ignora.</p>
        <Exercise n="+" tipo="Profundización opcional" pregunta="Ver la equivalencia algebraica en el ejemplo 8.1">
          <Formula>{'X = (10.000.000 - frac{4.000.000}{(1,02)^6})(1,02)^{12}'}</Formula>
          <Formula>{'X = 10.000.000(1,02)^{12} - 4.000.000(1,02)^6'}</Formula>
          <p>
            La última línea es exactamente la ecuación con fecha focal en el mes 12. Cambiar de focal equivale a
            multiplicar toda una igualdad por una constante no nula, lo cual no cambia su solución.
          </p>
        </Exercise>
      </Section>

      <Section n="8.7" title="Los cinco errores de las ecuaciones de valor">
        <Table
          head={['Error', 'Por qué está mal', 'Cómo evitarlo']}
          rows={[
            ['Sumar fechas distintas sin trasladar', 'Ignora el valor del dinero en el tiempo', 'Todo flujo lleva su factor'],
            ['Contar mal la distancia k', 'Mes 6 a mes 12 son 6 períodos, no 12', 'Marca distancias en el diagrama'],
            ['Mezclar simple y compuesto', 'Usa máquinas de traslado incompatibles', 'Declara el régimen al inicio'],
            ['Multiplicar solo un sumando', 'Debe trasladarse toda la igualdad', 'Usa paréntesis explícitos'],
            ['Redondear factores intermedios', 'El error crece con el capital', 'Conserva precisión hasta el final'],
          ]}
        />
      </Section>

      <Section n="8.8" title="Ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Por qué la fecha focal es irrelevante en compuesto y no en simple?">
          <p>
            Porque los factores compuestos se componen: (1 + i)ᵃ(1 + i)ᵇ = (1 + i)ᵃ⁺ᵇ. En simple aparece el término
            adicional i²ab y se rompe esa consistencia.
          </p>
        </Exercise>
        <Exercise n={2} tipo="Cuotas" pregunta="Una deuda de $20.000.000 hoy al 1,5 % mensual se paga con dos cuotas iguales en los meses 4 y 8. Halla X.">
          <Formula>{'20.000.000 = frac{X}{(1,015)^4} + frac{X}{(1,015)^8}'}</Formula>
          <p>20.000.000 = 1,82989535X, por tanto <strong>X = $10.929.586,75</strong>.</p>
        </Exercise>
        <Exercise n={3} tipo="Diagrama" pregunta="Redibuja el ejemplo 8.1 desde el punto de vista del banco. ¿Qué cambia?">
          <p>Solo los signos: el préstamo es una salida y los pagos son entradas. Los valores numéricos no cambian.</p>
        </Exercise>
        <Exercise n={4} tipo="Verificación" pregunta="Resuelve el ejercicio 2 con fecha focal en el mes 8.">
          <Formula>{'20.000.000(1,015)^8 = X(1,015)^4 + X'}</Formula>
          <p>22.529.851,74 = 2,06136355X, por tanto <strong>X = $10.929.586,75</strong>, idéntico.</p>
        </Exercise>
      </Section>
    </>
  );
}
