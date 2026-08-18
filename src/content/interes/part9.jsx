import { Callout, Exercise, Formula, Section, Table } from '../../components/ui';
import CreditCompareCalc from '../../components/calc/CreditCompareCalc';
import RateConverterCalc from '../../components/calc/RateConverterCalc';

export default function Part9() {
  return (
    <>
      <Section n="9.1" title="La babel de tasas">
        <p>
          El mercado habla en dialectos distintos: «36 % anual capitalizable mensualmente», «3 % mensual», «30 %
          efectivo anual», «36 % trimestre anticipado». Para comparar hay que entender cada anuncio y traducirlo a una
          base común: la <strong>tasa efectiva anual (TEA)</strong>.
        </p>
        <Table
          head={['Capa', 'Símbolo', 'Qué representa', '¿Actúa sobre el dinero?']}
          rows={[
            ['Tasa periódica', 'iₚ', 'La aplicada al saldo en cada capitalización', 'Sí: es la que hace crecer'],
            ['Tasa nominal', 'J', 'Una etiqueta anual para obtener iₚ', 'No: J nunca se aplica completa'],
            ['Tasa efectiva anual', 'iₑ o TEA', 'Lo que realmente creció en un año', 'Sí: es el resultado anual'],
          ]}
        />
        <Callout tipo="clave" titulo="La idea que desbloquea todo">
          <p>
            Una tasa periódica es efectiva para su propio período. «2 % mensual» ya es efectiva mensual: se usa
            directamente. Lo que no significa es «24 % efectivo anual».
          </p>
        </Callout>
      </Section>

      <Section n="9.2" title="MV, TV, SV… ¿qué significan?">
        <p>
          Una sigla de dos letras describe una tasa nominal anual: la primera indica cada cuánto se capitaliza
          (M = mensual, T = trimestral, S = semestral); la segunda indica cuándo se cobra
          (V = vencido, A = anticipado).
        </p>
        <Table
          head={['Primera letra', 'Período', 'm por año']}
          numeric={[2]}
          rows={[
            ['M', 'Mensual', '12'], ['B', 'Bimestral', '6'], ['T', 'Trimestral', '4'],
            ['C', 'Cuatrimestral', '3'], ['S', 'Semestral', '2'], ['A', 'Anual', '1'],
          ]}
        />
        <Callout tipo="vocab" titulo="Cómo leer 30 % TV">
          <p>
            «30 % nominal anual, capitalizable trimestralmente, con intereses vencidos». Su periódica es 30 % ÷ 4 =
            <strong> 7,5 % trimestral</strong>.
          </p>
        </Callout>
      </Section>

      <Section n="9.3" title="Reconocer una tasa a primera vista">
        <Callout tipo="clave" titulo="Regla de oro de la notación">
          <p>
            Las siglas MV, TV o SV son exclusivas de tasas <strong>nominales</strong>. Una efectiva se escribe EA,
            efectiva mensual, trimestral, etc.
          </p>
        </Callout>
        <p>
          «12 % efectivo anual capitalizable mensualmente» es contradictorio: las efectivas no se capitalizan; resultan
          de capitalizar tasas periódicas.
        </p>
        <Table
          head={['El enunciado dice…', 'Tipo', 'Qué hacer']}
          rows={[
            ['24 % MV o nominal capitalizable mensualmente', 'Nominal', 'Dividir entre m para obtener iₚ'],
            ['2 % mensual o 7,5 % trimestral', 'Efectiva del período', 'Usarla directamente'],
            ['26,82 % EA o efectivo anual', 'Efectiva anual', 'Usarla o hallar otra periódica con una raíz'],
          ]}
        />
      </Section>

      <Section n="9.4" title="Cómo se conectan nominal, periódica y efectiva">
        <h3>Nominal ↔ periódica: una definición</h3>
        <Formula>{'i_p = frac{J}{m}   J = i_p·m'}</Formula>
        <h3>Periódica → efectiva: aquí sí aparece la capitalización</h3>
        <p>Un peso capitalizado m veces a iₚ termina en (1 + iₚ)ᵐ. El crecimiento neto del año es:</p>
        <Formula highlight>{'i_e = (1 + i_p)^m - 1 = (1 + frac{J}{m})^m - 1'}</Formula>
        <Callout tipo="clave">
          <p>
            La nominal <strong>suma</strong> tasas periódicas; la efectiva las <strong>multiplica</strong>. La diferencia
            son intereses sobre intereses.
          </p>
        </Callout>
        <Table
          head={['#', 'Hecho clave']}
          rows={[
            ['1', 'Si m = 1, efectiva = nominal. Si m > 1 e i > 0, efectiva > nominal'],
            ['2', 'A igual nominal, más capitalizaciones producen mayor efectiva'],
            ['3', 'Nominales con distinto m no son comparables; las efectivas sí'],
            ['4', 'Las efectivas no se dividen ni multiplican para cambiar de período: se usan raíces y potencias'],
          ]}
        />
        <Exercise n="+" tipo="Ilustración" pregunta="¿Por qué 12 % nominal mensual produce más que 12 % nominal semestral?">
          <Table
            head={['Frecuencia', 'iₚ', 'Parte simple', 'Interés sobre interés', 'TEA']}
            numeric={[2, 3, 4]}
            rows={[
              ['Semestral', '6 %', '$120', '$3,60', '12,36 %'],
              ['Mensual', '1 %', '$120', '$6,83', '12,68 %'],
            ]}
          />
          <p>
            La parte simple es idéntica. Toda la ventaja mensual proviene de que cada interés entra antes al capital y
            trabaja por más tiempo.
          </p>
        </Exercise>
      </Section>

      <Section n="9.5" title="Los cuatro casos de conversión">
        <Table
          head={['Caso', 'Dada', 'Hallar', 'Procedimiento']}
          rows={[
            ['1', 'Efectiva', 'Efectiva de otro período', 'Igualar factores del mismo plazo'],
            ['2', 'Efectiva', 'Nominal', 'Raíz para iₚ y después × m'],
            ['3', 'Nominal', 'Efectiva', '÷ m para iₚ y después (1 + iₚ)ᵐ − 1'],
            ['4', 'Nominal', 'Nominal', 'Pasar por una efectiva como puente'],
          ]}
        />
        <Formula highlight>{'(1 + i_M)^3 = 1 + i_T'}</Formula>
        <p>Esta igualdad dice que tres meses y un trimestre deben producir exactamente el mismo factor de crecimiento.</p>
      </Section>

      <Section n="9.6" title="Traductor interactivo de tasas">
        <p>Selecciona el tipo de tasa de entrada y compara sus equivalentes antes de evaluar una oferta.</p>
        <RateConverterCalc />
      </Section>

      <Section n="9.7" title="Ejemplo: la tasa real de una tarjeta de crédito">
        <p>Una tarjeta anuncia <strong>24 % MV</strong>: nominal anual capitalizable mensualmente.</p>
        <Exercise n="9.1" tipo="Caso 3 · nominal a efectiva" pregunta="Halla la tasa periódica y la TEA.">
          <Formula>{'i_p = frac{24 %}{12} = 2 % "mensual"'}</Formula>
          <Formula highlight>{'i_e = (1,02)^{12} - 1 = 26,8242 % "EA"'}</Formula>
          <p>
            El 24 % del anuncio nunca se aplica. El costo real anual es 26,82 %; los 2,82 puntos adicionales provienen
            de los intereses sobre intereses.
          </p>
        </Exercise>
      </Section>

      <Section n="9.8" title="Ejemplo: nominal con capitalización trimestral">
        <p>Un crédito se anuncia como <strong>36 % TV</strong>: nominal anual capitalizable trimestralmente.</p>
        <Exercise n="9.2" tipo="Caso 3 · nominal a efectiva" pregunta="Calcula su costo efectivo anual.">
          <Formula>{'i_p = frac{36 %}{4} = 9 % "trimestral"'}</Formula>
          <Formula highlight>{'i_e = (1,09)^4 - 1 = 41,1582 % "EA"'}</Formula>
          <p>El anuncio de 36 % esconde un costo real de 41,16 %, más de cinco puntos adicionales.</p>
        </Exercise>
      </Section>

      <Section n="9.9" title="Ejemplo: efectiva de un período a otro">
        <p>Un contrato paga <strong>2,2 % efectivo mensual</strong> y debe expresarse como tasa efectiva trimestral.</p>
        <Exercise n="9.3" tipo="Caso 1" pregunta="Iguala el crecimiento de tres meses con el de un trimestre.">
          <Formula>{'1 + i_T = (1 + i_M)^3 = (1,022)^3 = 1,06746265'}</Formula>
          <Formula highlight>{'i_T = 6,7463 % "trimestral"'}</Formula>
          <p>No es 2,2 × 3 = 6,6 %. La diferencia refleja la reinversión dentro del trimestre.</p>
        </Exercise>
      </Section>

      <Section n="9.10" title="Ejemplo: efectiva a nominal">
        <p>
          Una distribuidora cobra <strong>18 % efectivo anual</strong>, pero su contrato exige expresarlo como nominal
          semestral vencida.
        </p>
        <Exercise n="9.4" tipo="Caso 2" pregunta="Halla la efectiva semestral y después la nominal SV.">
          <Formula>{'i_p = (1 + 0,18)^{1/2} - 1 = 8,6278 % "semestral"'}</Formula>
          <Formula highlight>{'J = 8,6278 % × 2 = 17,2556 % "SV"'}</Formula>
          <Table
            head={['Semestre', 'Base', 'Interés']}
            numeric={[1, 2]}
            rows={[
              ['1', '$100,0000', '$8,6278'],
              ['2', '$108,6278', '$9,3722'],
              ['Total anual', '', '$18,0000'],
            ]}
          />
          <p>
            La nominal quedó por debajo del 18 % porque suma dos veces el interés del primer semestre e ignora que el
            segundo se calculó sobre una base mayor. La nominal es la efectiva menos los intereses sobre intereses.
          </p>
        </Exercise>
      </Section>

      <Section n="9.11" title="Ejemplo: nominal a nominal">
        <p>
          Un proveedor cobra <strong>18 % SV</strong>, pero el cliente necesita la tasa nominal mensual equivalente sin
          cambiar el costo real.
        </p>
        <Exercise n="9.5" tipo="Caso 4" pregunta="Usa una tasa efectiva como puente.">
          <Table
            head={['Paso', 'Operación', 'Resultado']}
            rows={[
              ['1', '18 % ÷ 2', '9 % semestral'],
              ['2', '(1,09)¹⁄⁶ − 1', '1,4467 % mensual'],
              ['3', '1,4467 % × 12', '17,3599 % MV'],
            ]}
          />
          <p>Comprobación: (1,09)² = (1,014467)¹² = 1,1881; ambas etiquetas equivalen a 18,81 % EA.</p>
          <Callout tipo="clave" titulo="El espejo del hecho 2">
            <p>A igual efectiva, más capitalizaciones implican una nominal menor.</p>
          </Callout>
        </Exercise>
      </Section>

      <Section n="9.12" title="Comparar créditos con la misma nominal">
        <p>Un empresario compara 30 % MV y 30 % TV. El número anunciado es el mismo; la capitalización no.</p>
        <Exercise n="9.6" tipo="Comparación" pregunta="¿Cuál conviene al deudor?">
          <Table
            head={['Opción', 'Tasa periódica', 'TEA']}
            rows={[
              ['30 % MV', '2,5 % mensual', '34,4889 %'],
              ['30 % TV', '7,5 % trimestral', '33,5469 %'],
            ]}
          />
          <p><strong>Conviene 30 % TV</strong>: tiene casi un punto menos de costo real.</p>
        </Exercise>
        <CreditCompareCalc />
      </Section>

      <Section n="9.13" title="Tres ofertas en dialectos distintos">
        <p>Un deudor recibe tres cotizaciones: A = 2,4 % mensual; B = 30 % MV; C = 32 % EA.</p>
        <Exercise n="9.7" tipo="Síntesis" pregunta="Convierte las tres a TEA y elige.">
          <Table
            head={['Banco', 'Conversión', 'TEA']}
            numeric={[2]}
            rows={[
              ['A', '(1,024)¹² − 1', '32,9228 %'],
              ['B', '2,5 % mensual → (1,025)¹² − 1', '34,4889 %'],
              ['C', 'Ya es efectiva anual', '32,0000 %'],
            ]}
          />
          <Formula highlight>{'C (32,00 %) < A (32,92 %) < B (34,49 %)'}</Formula>
          <p>
            Conviene el banco C. A simple vista, su 32 % parecía mayor que el 30 % de B; después de traducir, el orden es
            exactamente el contrario. Comparar números sin convertir puede llevar a elegir la opción más cara.
          </p>
        </Exercise>
      </Section>

      <Section n="9.14" title="Los errores más costosos de la materia">
        <Table
          head={['Error', 'Por qué falla', 'Operación correcta']}
          rows={[
            ['Multiplicar la mensual por 12 para la TEA', 'Eso produce una nominal', '(1 + iₘ)¹² − 1'],
            ['Dividir la TEA entre 12', 'Ignora la reinversión dentro del año', '(1 + iₑ)¹⁄¹² − 1'],
            ['Comparar créditos por su nominal', 'Sin m no hay comparación válida', 'Convertir ambos a TEA'],
            ['Decir efectiva anual capitalizable mensualmente', 'Una efectiva resulta de capitalizar', 'Decidir si es nominal o efectiva'],
            ['Poner MV o TV a una efectiva', 'Las siglas son exclusivas de nominales', 'Usar EA o efectiva del período'],
          ]}
        />
        <Callout tipo="error" titulo="Por qué dividir 30 % EA entre 12 se pasa de la meta">
          <p>
            30 % ÷ 12 = 2,5 % mensual, pero (1,025)¹² − 1 = 34,4889 %. La mensual correcta es
            (1,30)¹⁄¹² − 1 = <strong>2,2104 %</strong>.
          </p>
        </Callout>
      </Section>

      <Section n="9.15" title="Ejercicios">
        <Exercise n={1} tipo="Conceptual" pregunta="¿Por qué la efectiva supera a la nominal cuando m > 1?">
          <p>Porque los intereses intermedios se reinvierten. La nominal suma; la efectiva multiplica.</p>
        </Exercise>
        <Exercise n={2} tipo="Nominal a efectiva" pregunta="Halla la TEA del 26 % nominal capitalizable trimestralmente.">
          <p>iₚ = 26 % ÷ 4 = 6,5 %; TEA = (1,065)⁴ − 1 = <strong>28,6466 %</strong>.</p>
        </Exercise>
        <Exercise n={3} tipo="Efectivas equivalentes" pregunta="¿Qué mensual equivale a 41,1582 % EA?">
          <p>iₘ = (1,411582)¹⁄¹² − 1 = <strong>2,9142 % mensual</strong>.</p>
        </Exercise>
        <Exercise n={4} tipo="Decisión" pregunta="Para ahorrar 12 meses: 10 % convertible anualmente o 9,5 % convertible mensualmente. ¿Cuál conviene?">
          <p>El primero produce 10 % EA; el segundo, (1 + 0,095/12)¹² − 1 = 9,9247 %. Conviene el 10 % anual.</p>
        </Exercise>
        <Exercise n={5} tipo="Nominal equivalente" pregunta="Convierte 24 % MV a una nominal trimestral equivalente.">
          <p>2 % mensual → (1,02)³ − 1 = 6,1208 % trimestral → × 4 = <strong>24,4832 % TV</strong>.</p>
        </Exercise>
      </Section>
    </>
  );
}
