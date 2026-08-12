// Prueba temporal: renderiza cada ruta a texto para detectar errores de JSX/runtime.
// La app es solo de navegador; aquí se simulan las dos APIs que usa al arrancar.
globalThis.localStorage = { getItem: () => null, setItem: () => {} };
globalThis.window = globalThis.window ?? {};
globalThis.window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
globalThis.window.scrollTo = () => {};
globalThis.document = globalThis.document ?? {
  documentElement: { dataset: {}, getAttribute: () => null, setAttribute() {} },
};

import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './src/App';
import { modulos } from './src/content/registry';

const rutas = ['/'];
for (const m of modulos) {
  rutas.push(`/m/${m.id}`);
  for (const s of m.secciones) rutas.push(`/m/${m.id}/${s.id}`);
}

let fallos = 0;
for (const ruta of rutas) {
  try {
    const html = renderToString(
      <StaticRouter location={ruta}>
        <App />
      </StaticRouter>
    );
    console.log(`OK   ${ruta.padEnd(34)} ${String(html.length).padStart(7)} chars`);
  } catch (e) {
    fallos++;
    console.log(`FALLA ${ruta}\n   ${e.message}\n${e.stack?.split('\n').slice(1, 4).join('\n')}`);
  }
}
console.log(fallos === 0 ? '\nTodas las rutas renderizan.' : `\n${fallos} rutas fallaron.`);
process.exit(fallos === 0 ? 0 : 1);
