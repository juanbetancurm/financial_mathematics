import { Aclara, Aside, Callout, Como, Example, Exercise, Formula, Paso, Pasos, Phase, Phases, PorQue, Que, R, Section, Table } from '../../components/ui';
import CashFlowDiagram from '../../components/CashFlowDiagram';
import DiscountCalc from '../../components/calc/DiscountCalc';

export default function Part3() {
  return (
    <>
      <Section n="3.1" title="El problema que se aborda">
        <p>
          Una empresa tiene un <strong>pagaré</strong> —un papel firmado en el que alguien promete pagar una suma fija en
          una fecha futura— por $36.000.000 que vence en 8 meses. Pero necesita dinero <strong>hoy</strong>.
          Solución: venderle el documento a un inversionista (usualmente un banco) <em>antes</em> del vencimiento,
          recibiendo menos que el valor escrito. La rebaja que aplica el comprador se llama <strong>descuento</strong>, y
          equivale a cobrar los intereses por anticipado. La pregunta es: ¿cuánto dinero recibe hoy el vendedor? Hay dos
          maneras de calcularlo, y dan resultados distintos.
        </p>

        <Callout tipo="vocab">
          <ul>
            <li>
              <strong>Valor nominal (F):</strong> la cifra escrita en el documento, que se cobrará el día del vencimiento.
            </li>
            <li>
              <strong>Valor efectivo (Ve):</strong> el dinero que de verdad recibe hoy quien vende el documento.
            </li>
            <li>
              <strong>Tasa de descuento (d):</strong> el porcentaje por período que el comprador aplica para calcular la
              rebaja.
            </li>
            <li>
              <strong>Descuento (D):</strong> la rebaja en pesos: D = valor nominal − valor efectivo.
            </li>
          </ul>
        </Callout>
      </Section>

      <Section n="3.2" title="Las tres formas de entenderlo">
        <Phases>
          <Phase level={1}>
            <p>
              Imagina que tienes un vale que dice «vale por $200, cobrable en diciembre», pero estamos en junio y quieres
              el dinero ya. Tu tío te ofrece comprártelo, pero no te dará los $200 completos: te dará menos, porque él
              tendrá que esperar hasta diciembre para cobrar. Esa rebaja es el descuento. Y hay dos formas de calcular la
              rebaja: una la calcula sobre los $200 del vale (más rebaja para ti), y otra sobre el dinero que de verdad
              te entrega (rebaja más justa). Por eso una se llama descuento <em>comercial</em> y la otra descuento{' '}
              <em>racional</em> o justo.
            </p>
          </Phase>

          <Phase level={2}>
            <p>
              <strong>Descuento comercial:</strong> los intereses se calculan sobre el <strong>valor nominal</strong> F.
            </p>
            <Formula caption="El comprador dice: «te cobro d por período, durante los n períodos que faltan, sobre el valor del papel». Lo que entrega es lo que resta.">
              {'D = F · d · n   "(descuento en pesos)"\nVe = F − D = F(1 − d·n)   "(valor efectivo)"'}
            </Formula>
            <p>
              <strong>Descuento racional (o justo):</strong> los intereses se calculan sobre el{' '}
              <strong>valor efectivo</strong>, es decir, sobre el dinero realmente entregado. Eso convierte el problema
              en un simple cálculo de valor presente a interés simple:
            </p>
            <Formula>{'Ve = frac{F}{1 + d·n}\nD = F − Ve'}</Formula>

            <p>
              <strong>Comparación.</strong> Documento de $500 a 10 meses, tasa de descuento del 2,5 % mensual:
            </p>
            <Table
              head={['Método', 'Descuento D', 'Recibe hoy Ve']}
              numeric={[1, 2]}
              rows={[
                ['Comercial: D = 500 × 0,025 × 10', '$125', <strong key="a">$375</strong>],
                ['Racional: Ve = 500 / 1,25', '$100', <strong key="b">$400</strong>],
              ]}
            />
            <p>
              Para la misma operación, <strong>el descuento comercial siempre es mayor</strong> (y el vendedor recibe
              menos). Por eso lo prefieren los bancos y demás intermediarios, que son quienes compran esos documentos. Desde el punto de vista conceptual, el
              correcto es el racional: los intereses deberían cobrarse sobre el dinero efectivamente prestado, no sobre
              una cantidad que aún no existe.
            </p>
            <Callout tipo="clave" titulo="¿Por qué el comercial castiga más?">
              <p>
                Porque aplica la tasa sobre F, que es mayor que Ve. Es cobrar intereses sobre dinero que el vendedor
                nunca recibió.
              </p>
            </Callout>
          </Phase>

          <Phase level={3}>
            <p>Sea F el valor nominal exigible en t = n y d la tasa de descuento simple por período.</p>
            <ul>
              <li>
                <strong>Descuento comercial:</strong> Ve = F(1 − d·n), válido solo si d·n &lt; 1. Si d·n ≥ 1 el valor
                efectivo sería nulo o negativo, un absurdo económico que revela la inconsistencia del modelo para plazos
                largos.
              </li>
              <li>
                <strong>Descuento racional:</strong> Ve = F(1 + d·n)⁻¹, que coincide con el valor presente a interés
                simple y por tanto hereda su interpretación de equivalencia.
              </li>
            </ul>
            <p>
              Relación entre ambos: el descuento comercial sobre F equivale a un interés simple sobre Ve a una tasa{' '}
              <em>mayor</em> que d. La tasa de interés implícita del descuento comercial es
            </p>
            <Formula>{'i = frac{d}{1 − d·n} > d'}</Formula>
            <p>
              creciente con el plazo: el costo efectivo de descontar comercialmente se encarece a medida que falta más
              tiempo para el vencimiento.
            </p>
            <p>
              <strong>Caso con dos etapas:</strong> si el documento <em>gana intereses</em> —su valor nominal no los
              incluye— primero se capitaliza el valor del título hasta el vencimiento con su propia tasa,
              F = P(1 + i·n), y luego se descuenta ese F con la tasa d del comprador.
            </p>
          </Phase>
        </Phases>
      </Section>

      <Section n="3.3" title="Calculadora">
        <p>
          Mueve el plazo hacia arriba y observa dos cosas a la vez: cómo se abre la brecha entre los dos métodos y cómo
          la tasa que el descuento comercial cobra de verdad se aleja de la tasa anunciada.
        </p>
        <DiscountCalc />
      </Section>

      <Section n="3.4" title="Ejemplo resuelto">
        <Example etiqueta="Ejemplo · descuento de un pagaré" titulo="¿Cuánto recibe hoy quien vende el documento?">
          <Que>
            <p>
              Pagaré de <strong>$36.000.000</strong> que vence
              <Aclara prefijo="o sea,">cuya fecha de cobro llega</Aclara> en 8 meses; se vende hoy con una tasa de
              descuento del <strong>1,5 % mensual simple</strong>. Calcular lo que recibe el dueño con (a) descuento
              comercial y (b) descuento racional. El valor nominal ya incluye los intereses.
            </p>
          </Que>
          <PorQue>
            <p>
              El dueño necesita liquidez
              <Aclara>dinero disponible ya, no dentro de ocho meses</Aclara> y debe decidir si el precio que le ofrecen
              es aceptable. Quien compra el documento necesita fijar un precio que le compense la espera.
            </p>
          </PorQue>
          <Como>
            <Pasos>
              <Paso titulo="Anotar lo que sabemos">
                <p>
                  F = 36.000.000 (lo que dice el papel); d = 0,015 por mes; n = 8 meses. Buscamos Ve, el dinero que
                  recibe hoy el vendedor, por los dos métodos.
                </p>
              </Paso>

              <Paso titulo="Método comercial · calcular la rebaja sobre el valor del papel">
                <Formula>{'D = F · d · n'}</Formula>
                <Formula>{'D = 36.000.000 × 0,015 × 8 = $4.320.000'}</Formula>
                <Aside>Son ocho meses de interés al 1,5 %, calculados sobre el papel completo.</Aside>
              </Paso>

              <Paso titulo="Método comercial · restar esa rebaja">
                <Formula>{'Ve = F − D'}</Formula>
                <Formula highlight>{'Ve = 36.000.000 − 4.320.000 = $31.680.000'}</Formula>
              </Paso>

              <Paso titulo="Método racional · calcular sobre el dinero que sí se entrega">
                <Formula>{'Ve = frac{F}{1 + d·n}'}</Formula>
                <Formula>{'Ve = frac{36.000.000}{1 + 0,015 × 8} = frac{36.000.000}{1,12}'}</Formula>
                <Formula highlight>{'Ve = $32.142.857,14'}</Formula>
              </Paso>

              <Paso titulo="Comparar los dos resultados">
                <Formula>{'32.142.857,14 − 31.680.000 = $462.857,14'}</Formula>
                <p>
                  Con el método racional el vendedor recibe <R>$462.857 más</R> por exactamente el mismo documento.
                </p>
              </Paso>

              <Paso titulo="Comprobar cuál de los dos es justo">
                <p>
                  Si quien compra invierte lo que pagó, durante los 8 meses, a su propia tasa del 1,5 %, ¿cuánto debería
                  tener al final? Con el método racional:
                </p>
                <Formula>{'32.142.857,14 × 1,12 = $36.000.000 ✓'}</Formula>
                <p>
                  Justo lo que vale el papel: gana exactamente la tasa que anunció. Con el método comercial, en cambio,
                  pagó menos y cobra lo mismo:
                </p>
                <Formula>{'frac{36.000.000}{31.680.000} = 1,1364   →   13,64 % "en 8 meses"'}</Formula>
                <Formula>{'frac{13,64 %}{8} = 1,70 % "mensual"'}</Formula>
                <p>
                  Cobró en realidad un <strong>1,70 % mensual</strong>, no el 1,5 % que decía. Esa es la diferencia entre
                  los dos métodos, en números.
                </p>
              </Paso>
            </Pasos>
          </Como>
          <CashFlowDiagram
            n={8}
            unidad="meses"
            pov="vendedor del pagaré"
            flows={[
              { t: 0, monto: 32142857, label: 'Ve', dir: 'up' },
              { t: 8, monto: -36000000, label: 'F = 36.000.000', dir: 'down' },
            ]}
            caption="El vendedor recibe hoy el valor efectivo y cede el derecho a cobrar el valor nominal en el mes 8."
          />
        </Example>
      </Section>

      <Section n="3.5" title="Errores frecuentes">
        <Callout tipo="error">
          <ul>
            <li>
              Confundir la tasa de descuento d con la tasa de interés i: numéricamente iguales producen resultados
              distintos, porque se aplican sobre bases distintas (F frente a Ve).
            </li>
            <li>Aplicar descuento comercial a plazos largos: puede dar valores efectivos absurdos, cercanos a cero.</li>
            <li>Olvidar capitalizar primero cuando el documento gana intereses y su valor nominal no los incluye.</li>
          </ul>
        </Callout>
      </Section>

      <Section n="3.6" title="Preguntas y ejercicios">
        <Exercise
          n={1}
          tipo="Conceptual"
          pregunta="¿Por qué el descuento comercial siempre es mayor que el racional para los mismos F, d y n?"
        >
          <p>
            Porque F &gt; Ve y la tasa se aplica sobre la base mayor. El comercial cobra intereses sobre una cantidad que
            el vendedor todavía no tiene; el racional los cobra sobre el dinero que sí entrega.
          </p>
        </Exercise>

        <Exercise
          n={2}
          tipo="Cálculo"
          pregunta="Dos documentos: $4.000.000 a 5 meses y $6.000.000 a 10 meses, se venden hoy con tasa de descuento del 2 % mensual. Halla el valor efectivo total con descuento racional y con descuento comercial."
        >
          <p>
            <strong>Racional:</strong> 4.000.000 / 1,10 + 6.000.000 / 1,20 = 3.636.364 + 5.000.000 ={' '}
            <R>$8.636.364</R>.
          </p>
          <p>
            <strong>Comercial:</strong> 4.000.000 × (1 − 0,10) + 6.000.000 × (1 − 0,20) = 3.600.000 + 4.800.000 ={' '}
            <R>$8.400.000</R>.
          </p>
          <p>La diferencia a favor del vendedor, $236.364, es exactamente el sobrecosto de descontar comercialmente.</p>
        </Exercise>

        <Exercise
          n={3}
          tipo="Cálculo"
          pregunta="¿A qué tasa de interés simple equivale un descuento comercial del 1,8 % mensual a 10 meses?"
        >
          <p>
            <Formula>{'i = frac{d}{1 − d·n} = frac{0,018}{1 − 0,18} = frac{0,018}{0,82} = 2,20 % "mensual"'}</Formula>
            El papel anuncia 1,8 % pero <R>cobra en realidad 2,20 %</R>.
          </p>
        </Exercise>
      </Section>

      <Section n="3.7" title="Aplicación real">
        <Callout tipo="real">
          <p>
            El descuento de facturas y pagarés —lo que se conoce como <em>factoring</em>— es una de las formas más usadas por
            las pequeñas empresas para conseguir dinero: venden lo que otros les deben, cobrando algo menos, para no
            tener que esperar a que les paguen. También se aplica a los títulos que se
            emiten «al descuento» —sin cupón de intereses—, cuya rentabilidad proviene de comprarlos por debajo del valor
            nominal.
          </p>
        </Callout>
      </Section>
    </>
  );
}
