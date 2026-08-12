import interes from './interes';

/**
 * Registro de módulos publicados. Añadir un tema nuevo es:
 *   1. crear src/content/<tema>/ con un index.js que exporte { id, titulo, secciones… }
 *   2. importarlo aquí y agregarlo a `modulos`
 *   3. quitarlo de `proximos` si estaba anunciado
 * El enrutado, la barra lateral y la navegación se construyen solos a partir de esto.
 */
export const modulos = [interes];

/** Temas anunciados pero todavía sin contenido. Se muestran en gris en la portada. */
export const proximos = [
  {
    id: 'anualidades',
    titulo: 'Anualidades',
    descripcion: 'Series de cuotas iguales: valor presente, valor futuro, cuotas vencidas y anticipadas, perpetuidades.',
  },
  {
    id: 'gradientes',
    titulo: 'Gradientes',
    descripcion: 'Series de cuotas que crecen o decrecen con una regla aritmética o geométrica.',
  },
  {
    id: 'amortizacion',
    titulo: 'Amortización y capitalización',
    descripcion: 'Cómo se reparte cada cuota entre intereses y abono a capital; tablas de amortización.',
  },
  {
    id: 'evaluacion',
    titulo: 'Evaluación de proyectos',
    descripcion: 'VPN, TIR, relación beneficio-costo y criterios de decisión de inversión.',
  },
];

export const getModulo = (id) => modulos.find((m) => m.id === id);

export const getSeccion = (moduloId, seccionId) => {
  const m = getModulo(moduloId);
  if (!m) return null;
  const idx = m.secciones.findIndex((s) => s.id === seccionId);
  if (idx === -1) return null;
  return {
    modulo: m,
    seccion: m.secciones[idx],
    anterior: idx > 0 ? m.secciones[idx - 1] : null,
    siguiente: idx < m.secciones.length - 1 ? m.secciones[idx + 1] : null,
    indice: idx,
    total: m.secciones.length,
  };
};
