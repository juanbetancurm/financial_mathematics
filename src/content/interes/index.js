import Part0 from './part0';
import Part1 from './part1';
import Part2 from './part2';
import Part3 from './part3';
import Part4 from './part4';
import Part5 from './part5';
import Part6 from './part6';
import Part7 from './part7';
import Part8 from './part8';
import Part9 from './part9';
import Cierre from './cierre';

/**
 * Un módulo temático = metadatos + lista de secciones.
 * Para añadir un tema nuevo basta con crear otra carpeta con esta misma forma
 * y registrarla en ../registry.js — nada más del sistema necesita cambiar.
 */
const modulo = {
  id: 'interes',
  titulo: 'Conceptos fundamentales del interés',
  subtitulo: 'Valor del dinero en el tiempo, interés simple y compuesto, descuentos, ecuaciones de valor y tasas',
  descripcion:
    'Desde por qué un peso de hoy vale más que un peso de mañana hasta cómo traducir cualquier tasa del mercado a una base comparable. Diez partes, con calculadoras, gráficas y ejercicios resueltos.',
  intro:
    'Esta guía empieza por los cimientos —el valor del dinero en el tiempo, el interés, la equivalencia y el flujo de caja— y sobre ellos desarrolla el interés simple, los descuentos, las ecuaciones de valor, el interés compuesto y la traducción entre tasas. Cada tema se presenta en tres fases: una forma inicial de verlo, una versión un poco más técnica y, por último, el enunciado teórico completo.',
  secciones: [
    {
      id: 'cimientos',
      n: 'Parte 0',
      titulo: 'Los cimientos',
      resumen: 'Valor del dinero en el tiempo, interés, tasa, equivalencia, símbolos y flujo de caja.',
      Component: Part0,
    },
    {
      id: 'simple-vf-vp',
      n: 'Parte 1',
      titulo: 'Interés simple: valor futuro y valor presente',
      resumen: 'La regla lineal F = P(1 + i·n) y su despeje hacia el presente.',
      Component: Part1,
    },
    {
      id: 'simple-tasa-tiempo',
      n: 'Parte 2',
      titulo: 'Interés simple: tasa y tiempo',
      resumen: 'Cuando lo que falta es la rentabilidad obtenida o el plazo necesario.',
      Component: Part2,
    },
    {
      id: 'descuentos',
      n: 'Parte 3',
      titulo: 'Descuento comercial y descuento racional',
      resumen: 'Vender un documento antes de su vencimiento: dos formas de calcular la rebaja.',
      Component: Part3,
    },
    {
      id: 'ecuaciones-simple',
      n: 'Parte 4',
      titulo: 'Ecuaciones de valor a interés simple',
      resumen: 'Renegociar deudas trasladando todos los flujos a una fecha focal.',
      Component: Part4,
    },
    {
      id: 'compuesto-conceptos',
      n: 'Parte 5',
      titulo: 'Interés compuesto: conceptos y capitalización',
      resumen: 'Cuando los intereses se suman al capital y empiezan a producir por su cuenta.',
      Component: Part5,
    },
    {
      id: 'compuesto-vf-vp',
      n: 'Parte 6',
      titulo: 'Interés compuesto: valor futuro y valor presente',
      resumen: 'La fórmula básica de la materia: F = P(1 + i)ⁿ, y su inversa, descontar.',
      Component: Part6,
    },
    {
      id: 'compuesto-tasa-tiempo',
      n: 'Parte 7',
      titulo: 'Interés compuesto: tasa y tiempo',
      resumen: 'Aquí entran las raíces y los logaritmos.',
      Component: Part7,
    },
    {
      id: 'ecuaciones-compuesto',
      n: 'Parte 8',
      titulo: 'Ecuaciones de valor a interés compuesto',
      resumen: 'La fecha focal deja de importar, y eso lo cambia todo.',
      Component: Part8,
    },
    {
      id: 'tasas',
      n: 'Parte 9',
      titulo: 'Tasa nominal, efectiva y equivalentes',
      resumen: 'El diccionario para traducir cualquier anuncio del mercado.',
      Component: Part9,
    },
    {
      id: 'cierre',
      n: 'Cierre',
      titulo: 'El mapa completo',
      resumen: 'Los seis hilos de la guía, recogidos, y lo que viene después.',
      Component: Cierre,
    },
  ],
};

export default modulo;
