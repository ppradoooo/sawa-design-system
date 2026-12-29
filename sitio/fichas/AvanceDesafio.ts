import type { Ficha } from '../tipos';

export default {
  nombre: 'Avance del desafío',
  grupo: 'Desafíos',
  funcion: 'avanceDesafio',
  ancho: 585,
  resumen: 'Muestra el avance dentro del detalle de un desafío.',
  pantallas: ['Detalle de venta', 'Detalle de clientes'],
  usar: ['Arriba del detalle, una sola vez.'],
  evitar: ['«Te faltan»: usa «Vende $6.000.000 más».'],
  propiedades: {
    titulo: { descripcion: 'Lo que falta por hacer, dicho como acción.', tipo: 'texto', obligatoria: true },
    plazo: { descripcion: 'Cuánto tiempo queda.', tipo: 'texto', obligatoria: true },
    avance: { descripcion: 'De 0 a 100.', tipo: 'número', minimo: 0, maximo: 100, obligatoria: true },
    detalle: { descripcion: 'Lo que lleva y el total.', tipo: 'texto', obligatoria: true },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    titulo: 'Vende $6.000.000 más',
    plazo: 'Quedan 11 días',
    avance: 87,
    detalle: '$41.500.000 de $47.500.000',
  } },
  estados: [
    { nombre: 'En camino', detalle: 'Barra parcial.', situacion: 'listo' },
    { nombre: 'Cumplido', detalle: 'Falta diseñarlo.', situacion: 'por hacer' },
  ],
  medidas: [
    ['Relleno', '20 px'],
    ['Radio', '10 px'],
    ['Barra', '12 px'],
    ['Título', 'Familjen Grotesk en negrita, 20 px'],
  ],
  accesibilidad: ['El avance está escrito bajo la barra.'],
} satisfies Ficha;
