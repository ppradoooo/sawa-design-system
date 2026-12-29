import type { Ficha } from '../tipos';

export default {
  nombre: 'Pasos',
  grupo: 'Desafíos',
  funcion: 'pasos',
  directo: 'lista',
  ancho: 620,
  resumen: 'Explica cómo lograr un desafío, en orden.',
  pantallas: ['Detalle de venta', 'Detalle de clientes'],
  usar: ['Con dos a cuatro pasos cortos.'],
  evitar: ['Para listas sin orden.'],
  propiedades: {
    lista: {
      descripcion: 'Cada paso, en orden.',
      tipo: 'datos',
      forma: 'lista de { titulo, texto }',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    lista: [
      { titulo: 'Vende a cualquier cliente', texto: 'Todas tus ventas del mes suman.' },
      { titulo: 'Llega al 95%', texto: 'Desde ahí ganas 700 puntos.' },
      { titulo: 'Sigue y gana más', texto: 'Al 100% y al 120% suben tus puntos.' },
    ],
  } },
  estados: [],
  medidas: [
    ['Relleno', '16 x 20 px'],
    ['Número', '44 px'],
    ['Espacio entre pasos', '8 px'],
    ['Radio', '10 px'],
    ['Título', 'Lato en negrita, 16 px'],
  ],
  accesibilidad: ['Es una lista numerada real.'],
} satisfies Ficha;
