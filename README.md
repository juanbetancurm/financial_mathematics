# Matemáticas Financieras · Guía interactiva

Aplicación React (Vite) con el material de **conceptos fundamentales del interés**: valor del dinero en el
tiempo, interés simple y compuesto, descuentos, ecuaciones de valor y traducción entre tasas.

Cada concepto se presenta en **tres fases**:

1. *Una forma inicial de verlo*
2. *Una forma un poco más técnica de verlo podría ser*
3. *Lo que la teoría dice es*

Y cada parte trae calculadoras en vivo, diagramas de flujo de caja en SVG, gráficas de crecimiento y
ejercicios con solución desplegable.

---

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/
npm run preview    # sirve dist/ en el puerto 4173
npm run smoke      # renderiza todas las rutas y falla si alguna revienta
```

`npm run smoke` compila la app en modo SSR y renderiza cada ruta a texto. No sustituye a unas pruebas
de verdad, pero atrapa en segundos los errores de JSX, imports rotos y excepciones en render —que es
justo lo que se rompe al añadir un módulo nuevo.

---

## Despliegue en el VPS

La imagen es multietapa: Node compila, nginx sirve estáticos. El contenedor final no lleva Node.

```bash
docker compose up -d --build          # queda escuchando en el puerto 8080 del host
curl http://localhost:8080/healthz    # -> ok
```

Para actualizar tras un cambio:

```bash
git pull && docker compose up -d --build
```

### Detrás de un proxy inverso

Si en el VPS ya hay Traefik, Caddy o un nginx del host terminando TLS, cambia en
`docker-compose.yml`:

```yaml
    # ports:
    #   - '8080:80'
    expose:
      - '80'
    networks:
      - proxy
```

y enruta hacia el contenedor por la red interna. El `nginx.conf` de la imagen ya resuelve lo que
importa para una SPA:

- `try_files $uri $uri/ /index.html` — las rutas del enrutador de React funcionan al recargar o al
  entrar directamente por URL.
- `/assets/` con `Cache-Control: immutable` — los ficheros llevan hash en el nombre.
- `index.html` con `no-cache` — un despliegue nuevo se ve de inmediato.
- `/healthz` para el healthcheck de Docker o del balanceador.

---

## Cómo añadir un tema nuevo

La estructura está pensada para crecer sin tocar el andamiaje.

1. Crea `src/content/<tema>/` con un fichero por sección (`part0.jsx`, `part1.jsx`, …) y un
   `index.js` que exporte:

   ```js
   export default {
     id: 'anualidades',
     titulo: 'Anualidades',
     subtitulo: '…',
     descripcion: '…',   // aparece en la tarjeta de la portada
     intro: '…',         // aparece en el índice del módulo
     secciones: [
       { id: 'concepto', n: 'Parte 0', titulo: '…', resumen: '…', Component: Part0 },
     ],
   };
   ```

2. Impórtalo en `src/content/registry.js` y añádelo a `modulos`. Quítalo de `proximos` si estaba
   anunciado.

3. Ya está: el enrutado (`/m/:modulo/:seccion`), la barra lateral, la navegación anterior/siguiente y
   la portada se construyen solos a partir del registro.

### Fórmulas

Las ecuaciones se componen con **MathML nativo** (`src/components/math.jsx`): fracciones apiladas,
exponentes sobre la línea base y alineación por el «=». Lo pintan directamente Chrome, Firefox y
Safari, los lectores de pantalla lo anuncian como matemáticas y no añade ninguna dependencia.

`<Formula>` recibe una cadena con esta sintaxis:

| | |
|---|---|
| `frac{a}{b}` | fracción apilada |
| `a/b` | división en línea (útil dentro de exponentes) |
| `x^n` · `x^{1/n}` | exponente |
| `i_p` · `i_{ab}` | subíndice |
| `( … )` | paréntesis visibles, se estiran con su contenido |
| `{ … }` | agrupación invisible |
| `"texto"` | prosa dentro de la fórmula |
| 3+ espacios | hueco ancho entre ecuaciones de la misma línea |
| salto de línea | una fila más; las filas se alinean por el primer «=» |

```jsx
<Formula highlight>{'P = frac{F}{(1 + i)^n}'}</Formula>
<Formula>{'Ve = frac{F}{1 + d·n}\nD = F − Ve'}</Formula>
```

Los decimales van con coma y los miles con punto (`12.000.000 = 0,92 · X`): el tokenizador trata `.`
y `,` como parte del número solo si les sigue un dígito. Para una fórmula dentro de un párrafo está
`<M>` con la misma sintaxis.

**Dos rarezas de MathML en Chrome** que conviene no volver a tropezar:

1. `columnalign` de `<mtable>` no está implementado, y ni `text-align` ni los márgenes automáticos
   mueven el contenido de una celda (es una caja de bloque interna de MathML). Por eso la alineación
   por el «=» se hace con **CSS Grid fuera de MathML**: cada lado es un `<math>` independiente y
   `justify-self` lo coloca.
2. No hay que sobrescribir `display` del elemento `<math>`: rompe el `display: block math` que
   maqueta y centra la fórmula.

### Tono y accesibilidad del texto

La guía está pensada para estudiantes jóvenes sin base técnica. Dos convenciones sostienen eso:

- **Todo ejemplo se resuelve por pasos numerados** con `<Pasos>` y `<Paso titulo="…">`. Cada paso
  hace una sola cosa: anotar los datos, elegir la fórmula, reemplazar, dar el resultado y —siempre
  que se pueda— comprobarlo hacia atrás. Las sustituciones van en `<Formula>`, nunca en línea
  dentro del párrafo.
- **Cada término técnico se aclara en llano la primera vez que aparece**, con `<Aclara>`:

  ```jsx
  El deudor<Aclara>quien recibió el dinero prestado y tendrá que devolverlo</Aclara> necesita…
  ```

  Se pinta en un tono más suave para que no compita con la frase principal. Acepta `prefijo` si
  «es decir,» no encaja: `<Aclara prefijo="o sea,">…</Aclara>`.

Al añadir contenido nuevo conviene mantener las dos: un término sin aclarar rompe la promesa de la
guía, y un ejemplo resuelto de un tirón no se puede seguir.

### Piezas reutilizables

| Dónde | Qué hay |
|---|---|
| `src/lib/finance.js` | Todas las fórmulas, como funciones puras. Única fuente de verdad de los cálculos. |
| `src/lib/format.js` | Formato de moneda y porcentaje en convención `es-CO`. |
| `src/components/ui.jsx` | `Section`, `Phases`/`Phase`, `Formula`, `Callout`, `Table`, `Example` + `Que`/`PorQue`/`Como`, `Pasos`/`Paso`, `Exercise`, `Aclara`. |
| `src/components/controls.jsx` | Andamiaje de calculadoras: `Calc`, `Field`, `Segmented`, `Readout`, `Trace`, `Stats`. |
| `src/components/CashFlowDiagram.jsx` | Diagrama de flujo de caja en SVG. |
| `src/components/GrowthChart.jsx` | Curva simple frente a compuesta, con la brecha sombreada. |
| `src/components/calc/` | Las calculadoras concretas. |

Las calculadoras nuevas deberían calcular **siempre** a través de `src/lib/finance.js`, nunca con
aritmética suelta dentro del componente: así los números del texto y los de la pantalla no pueden
divergir.

---

## Sistema de diseño

Diseñado para el **tema oscuro** y derivado de los valores reales de la landing de LabOlavs
(`Other/landing-page`), medidos sobre su render, no inferidos de su hoja de estilos. Todo vive en los
tokens de la cabecera de `src/styles.css`; para reafinar la identidad no hace falta tocar
componentes.

### Las tres reglas

1. **La jerarquía la da la luminancia**, no las sombras ni los degradados. Cada superficie sube un
   escalón: `--bg` → `--surface` → `--surface-2` → `--surface-3`. En oscuro no hay sombras.
2. **La separación se hace con bordes de 1 px** de muy baja opacidad (`--border`: blanco al 7 % en
   oscuro, tinta al 11 % en claro), nunca con marcos de color.
3. **El color se reserva para lo que significa algo**: un dato, un estado, un rótulo. Ninguna
   superficie grande va teñida.

| | Claro | Oscuro |
|---|---|---|
| Fondo | `#f7f9fc` | `#050e1a` |
| Superficies | `#ffffff` / `#f1f5fa` / `#e8eef6` | `#0a1524` / `#0e1b2c` / `#142438` |
| Borde | `rgba(11,33,58,.11)` | `rgba(255,255,255,.07)` |
| Texto | `#0f2136` / `#43596f` / `#6f8398` | `#eaf0f8` / `#a7b8cd` / `#7286a0` |
| Acento | `#2563eb` | `#60a5fa` |

- **Semánticos apagados**: `--pos` teal, `--neg` arcilla, `--warn` ámbar, `--theory` violeta. Se usan
  como **barra lateral de 2 px, rótulo o contorno**, nunca como relleno de un bloque. La gráfica es
  monocroma: compuesto en acento, simple en `--text-3` a trazos, y la brecha en acento al 16 %.
- **Tipografía**: `Aptos, Trebuchet MS, Segoe UI, system-ui`. Títulos en peso 700 con tracking
  moderado (−0,018 a −0,028 em). Sin fuentes web: cero peticiones externas.
- **Un solo adorno recurrente**: el rótulo en versalitas espaciadas con un punto plano de acento
  (`.eyebrow`, `.part-kicker`, `.side-title`, `.step-label`). Sin texturas, sin halos, sin degradados
  en las superficies.
- **Radios**: 18 px en tarjetas grandes, 12 px en bloques, 8 px en controles.
- **Icono**: `public/favicon.svg` es **copia exacta** del favicon de la landing; los PNG de respaldo
  se generaron de ese mismo archivo. El logo de la app (la calculadora) sigue siendo la marca de la
  barra superior y de la portada — solo el icono de pestaña es compartido.
- **Tema**: se guarda en `localStorage` bajo la clave `theme`, **la misma que usa la landing**, así
  que la elección del usuario viaja entre los dos sitios. Igual que allí, el valor por defecto es
  claro (no se consulta `prefers-color-scheme`) y un script en línea en `index.html` fija
  `data-theme` antes del primer pintado para que no haya destello.

### Logo de la app

`src/assets/logo-marca.webp` (barra superior) y `src/assets/logo-portada.webp` (portada), derivados
de `../logoFinMath.png`. Ver «Regenerar el logo» más abajo.

### Regenerar el logo

El original, `../logoFinMath.png`, es un render de 1536×1024 y **1,46 MB** — cientos de veces más
grande de lo que hace falta para una marca de 30 px. Vive fuera de `web/`, así que no entra ni en el
bundle ni en el contexto de Docker.

El alfa del original es un recorte limpio (≈50 % transparente, ≈50 % opaco), no un fondo negro: por
eso la marca puede ir suelta sobre la página, sin recuadro, y funciona igual en claro y en oscuro.

| Archivo | Origen | Tamaño |
|---|---|---|
| `src/assets/logo-marca.webp` | recorte 150,4 1010×1010 → 128 px | 6,2 KB |
| `src/assets/logo-portada.webp` | escena 138,102 1306×801 → 720 px | 40,7 KB |

El recorte de la marca (`left: 150, top: 4, 1010×1010`) encuadra la calculadora **con la moneda
frontal completa y aire alrededor**. Recortes más ajustados dejan la calculadora tocando los bordes
y a tamaño de barra parece un icono cortado; la escena completa, en cambio, se vuelve ilegible.
Si cambia el logo, mantener ese criterio: el sujeto entero, con margen.

Para regenerarlos hace falta `sharp` (no es dependencia del proyecto; instálalo suelto):

```bash
npm i -D sharp
node -e "
const sharp = require('sharp');
const M = { left: 150, top: 4, width: 1010, height: 1010 };
const E = { left: 138, top: 102, width: 1306, height: 801 };
sharp('../logoFinMath.png').extract(M).resize(128).webp({quality:88,effort:6}).toFile('src/assets/logo-marca.webp');
sharp('../logoFinMath.png').extract(E).resize(720).webp({quality:82,effort:6}).toFile('src/assets/logo-portada.webp');
"
npm un sharp
```

### Regenerar el favicon

`public/favicon.svg` es **copia byte a byte** de `Other/landing-page/public/favicon.svg`. Si el
favicon de la landing cambia, cópialo otra vez y regenera los PNG **del mismo archivo**:

```bash
cp ../Other/landing-page/public/favicon.svg public/favicon.svg
npm i -D sharp
node -e "
const sharp = require('sharp');
for (const [px, out] of [[32,'favicon-32.png'],[180,'apple-touch-icon.png'],[192,'favicon-192.png']])
  sharp('public/favicon.svg', {density:600}).resize(px,px,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}})
    .png({palette:true,quality:90,effort:10}).toFile('public/'+out);
"
npm un sharp
```

Nota: el `favicon.svg` de la landing son **275 KB** de trazados vectorizados. Es pesado para un
icono, pero se copia tal cual para que no haya deriva entre los dos sitios. Si algún día se
optimiza, conviene hacerlo en la landing y volver a copiarlo aquí.

## Detalles de implementación

- **Sin dependencias de terceros en tiempo de ejecución** más allá de React y el enrutador: las
  gráficas y los diagramas son SVG escrito a mano, así que no hay CDN ni fuentes externas que
  cargar.
- **Calculadoras con salida gráfica** (`layout="ancho"` en `<Calc>`) apilan los controles arriba y
  dejan el SVG a todo el ancho; en dos columnas la gráfica se quedaba en ~300 px y sus rótulos
  dejaban de leerse.
- **Accesibilidad**: navegación por teclado con `:focus-visible` visible, `aria-pressed` en los
  selectores segmentados, `aria-expanded` en las soluciones desplegables y `role="img"` con
  etiqueta en cada SVG.
- **Impresión**: al imprimir se ocultan la barra lateral y la navegación, y las soluciones de los
  ejercicios se despliegan.
