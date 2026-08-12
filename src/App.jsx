import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { getModulo, getSeccion, modulos, proximos } from './content/registry';
import logoMarca from './assets/logo-marca.webp';
import logoPortada from './assets/logo-portada.webp';

/* ------------------------------------------------------------------
   Tema claro / oscuro
   Misma clave («theme») y mismo valor por defecto que la landing, para que
   la elección del usuario viaje entre los dos sitios. El atributo ya viene
   puesto por el script en línea de index.html; aquí solo se mantiene.
   ------------------------------------------------------------------ */
function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || localStorage.getItem('theme') || 'light'
  );
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

/* Iconos del conmutador de tema, iguales a los de la landing. */
const IconoSol = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" />
    {[
      [12, 2, 12, 5],
      [12, 19, 12, 22],
      [2, 12, 5, 12],
      [19, 12, 22, 12],
      [4.93, 4.93, 7.05, 7.05],
      [16.95, 16.95, 19.07, 19.07],
      [4.93, 19.07, 7.05, 16.95],
      [16.95, 7.05, 19.07, 4.93],
    ].map(([x1, y1, x2, y2]) => (
      <line
        key={`${x1}-${y1}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ))}
  </svg>
);

const IconoLuna = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconoMenu = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {[7, 12, 17].map((y) => (
      <line key={y} x1="4" y1={y} x2="20" y2={y} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    ))}
  </svg>
);

/* ------------------------------------------------------------------
   Ancho de pantalla: en móvil la barra lateral es un cajón superpuesto;
   en escritorio es una columna que se puede plegar y desplegar.
   ------------------------------------------------------------------ */
const CONSULTA_MOVIL = '(max-width: 900px)';

function useEsMovil() {
  const [esMovil, setEsMovil] = useState(() => window.matchMedia(CONSULTA_MOVIL).matches);
  useEffect(() => {
    const mq = window.matchMedia(CONSULTA_MOVIL);
    const alCambiar = (e) => setEsMovil(e.matches);
    mq.addEventListener('change', alCambiar);
    return () => mq.removeEventListener('change', alCambiar);
  }, []);
  return esMovil;
}

const preferenciaGuardada = () => localStorage.getItem('mf-sidebar') !== 'cerrada';

/* ------------------------------------------------------------------
   Estructura
   ------------------------------------------------------------------ */
function TopBar({ theme, toggleTheme, onMenu, mostrarMenu, menuAbierto }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        {mostrarMenu && (
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={onMenu}
            aria-expanded={menuAbierto}
            aria-controls="indice-modulo"
            aria-label={menuAbierto ? 'Ocultar el índice' : 'Mostrar el índice'}
            title={menuAbierto ? 'Ocultar el índice' : 'Mostrar el índice'}
          >
            <IconoMenu />
          </button>
        )}
        <Link to="/" className="brand">
          {/* Decorativo: el nombre del sitio va justo al lado, en texto. */}
          <img className="brand-mark" src={logoMarca} alt="" width="128" height="128" />
          <span className="brand-text">
            <b>Matemáticas Financieras</b>
            <span>Guía interactiva</span>
          </span>
        </Link>
        <div className="topbar-spacer" />
        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
          title={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
        >
          {theme === 'dark' ? <IconoSol /> : <IconoLuna />}
        </button>
      </div>
    </header>
  );
}

function Sidebar({ modulo, abierta, cerrar, esMovil }) {
  // Al navegar solo tiene sentido cerrar el cajón en móvil: en escritorio la
  // columna se queda como el usuario la dejó.
  const alNavegar = esMovil ? cerrar : undefined;

  return (
    <>
      {abierta && esMovil && (
        <button type="button" className="scrim" onClick={cerrar} aria-label="Cerrar el índice" />
      )}
      <nav
        id="indice-modulo"
        className={`sidebar${abierta ? ' open' : ''}`}
        aria-label="Índice del módulo"
        aria-hidden={!abierta}
      >
        {modulo ? (
          <>
            <p className="side-title">{modulo.titulo}</p>
            <ul className="side-list">
              {modulo.secciones.map((s) => (
                <li key={s.id}>
                  <NavLink to={`/m/${modulo.id}/${s.id}`} onClick={alNavegar}>
                    <span className="side-n">{s.n.replace('Parte ', '')}</span>
                    <span>{s.titulo}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <p className="side-title">Módulos</p>
        <ul className="side-list">
          {modulos.map((m) => (
            <li key={m.id}>
              <NavLink to={`/m/${m.id}`} end onClick={alNavegar}>
                <span className="side-n">▸</span>
                <span>{m.titulo}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

/* ------------------------------------------------------------------
   Páginas
   ------------------------------------------------------------------ */
function Home() {
  return (
    <div className="reading">
      <div className="hero">
        <img className="hero-logo" src={logoPortada} alt="" width="720" height="442" />
        <p className="eyebrow">Guía interactiva</p>
        <h1>Matemáticas financieras, con las manos en los números</h1>
        <p className="lead">
          Cada concepto se explica en tres fases —una forma inicial de verlo, una versión un poco más técnica y el
          enunciado teórico completo— y viene acompañado de calculadoras, diagramas de flujo de caja y ejercicios con
          solución desplegable.
        </p>
      </div>

      <h2>Módulos disponibles</h2>
      <div className="module-grid">
        {modulos.map((m) => (
          <Link key={m.id} to={`/m/${m.id}`} className="module-card">
            <span className="tag tag-live">Disponible</span>
            <h3>{m.titulo}</h3>
            <p>{m.descripcion}</p>
          </Link>
        ))}
        {proximos.map((p) => (
          <div key={p.id} className="module-card disabled">
            <span className="tag tag-soon">En preparación</span>
            <h3>{p.titulo}</h3>
            <p>{p.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ModuleIndex() {
  const { moduloId } = useParams();
  const modulo = getModulo(moduloId);
  if (!modulo) return <Navigate to="/" replace />;

  return (
    <div className="reading">
      <div className="part-head">
        <p className="part-kicker">Módulo</p>
        <h1>{modulo.titulo}</h1>
        <p className="lead">{modulo.subtitulo}</p>
      </div>
      <p>{modulo.intro}</p>

      <div className="toc-grid">
        {modulo.secciones.map((s) => (
          <Link key={s.id} to={`/m/${modulo.id}/${s.id}`} className="toc-card">
            <span className="toc-n">{s.n}</span>
            <b>{s.titulo}</b>
            <span>{s.resumen}</span>
          </Link>
        ))}
      </div>

      <Link to={`/m/${modulo.id}/${modulo.secciones[0].id}`} className="module-card" style={{ display: 'inline-block' }}>
        <b>Empezar por {modulo.secciones[0].n} →</b>
      </Link>
    </div>
  );
}

function SectionPage() {
  const { moduloId, seccionId } = useParams();
  const datos = getSeccion(moduloId, seccionId);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  if (!datos) return <Navigate to="/" replace />;
  const { modulo, seccion, anterior, siguiente, indice, total } = datos;
  const Contenido = seccion.Component;

  return (
    <div className="reading">
      <div className="part-head">
        <p className="part-kicker">
          {seccion.n} · {indice + 1} de {total} · {modulo.titulo}
        </p>
        <h1>{seccion.titulo}</h1>
        <p className="lead">{seccion.resumen}</p>
      </div>

      <Contenido />

      <nav className="pager" aria-label="Navegación entre partes">
        {anterior ? (
          <Link to={`/m/${modulo.id}/${anterior.id}`}>
            <small>← Anterior</small>
            <b>{anterior.titulo}</b>
          </Link>
        ) : (
          <Link to={`/m/${modulo.id}`}>
            <small>← Volver</small>
            <b>Índice del módulo</b>
          </Link>
        )}
        {siguiente ? (
          <Link to={`/m/${modulo.id}/${siguiente.id}`} className="next">
            <small>Siguiente →</small>
            <b>{siguiente.titulo}</b>
          </Link>
        ) : (
          <Link to="/" className="next">
            <small>Fin del módulo →</small>
            <b>Volver a la portada</b>
          </Link>
        )}
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------
   App
   ------------------------------------------------------------------ */
export default function App() {
  const [theme, toggleTheme] = useTheme();
  const esMovil = useEsMovil();
  const { pathname } = useLocation();
  const moduloId = pathname.startsWith('/m/') ? pathname.split('/')[2] : null;
  const modulo = moduloId ? getModulo(moduloId) : null;

  // En móvil arranca cerrada; en escritorio, como el usuario la dejó la última vez.
  const [menuAbierto, setMenuAbierto] = useState(
    () => !window.matchMedia(CONSULTA_MOVIL).matches && preferenciaGuardada()
  );

  // Al cruzar el punto de ruptura se recalcula el estado por defecto.
  useEffect(() => {
    setMenuAbierto(esMovil ? false : preferenciaGuardada());
  }, [esMovil]);

  // Solo se recuerda la preferencia de escritorio: en móvil siempre empieza cerrada.
  useEffect(() => {
    if (!esMovil) localStorage.setItem('mf-sidebar', menuAbierto ? 'abierta' : 'cerrada');
  }, [menuAbierto, esMovil]);

  // Navegar cierra el cajón en móvil, pero no pliega la columna en escritorio.
  useEffect(() => {
    if (esMovil) setMenuAbierto(false);
  }, [pathname, esMovil]);

  const conSidebar = Boolean(modulo) && menuAbierto && !esMovil;

  return (
    <div className="app">
      <TopBar
        theme={theme}
        toggleTheme={toggleTheme}
        onMenu={() => setMenuAbierto((v) => !v)}
        mostrarMenu={Boolean(modulo)}
        menuAbierto={menuAbierto}
      />
      <div className={`shell${conSidebar ? '' : ' shell-full'}`}>
        {modulo && (
          <Sidebar
            modulo={modulo}
            abierta={menuAbierto}
            cerrar={() => setMenuAbierto(false)}
            esMovil={esMovil}
          />
        )}
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/m/:moduloId" element={<ModuleIndex />} />
            <Route path="/m/:moduloId/:seccionId" element={<SectionPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
