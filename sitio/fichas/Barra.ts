import type { Ficha } from '../tipos';
import { barra } from '../../src/index';

export default {
  nombre: 'Barra de avance',
  grupo: 'Base',
  funcion: 'barra',
  ancho: 420,
  resumen: 'Muestra cuánto se ha avanzado hacia un premio o desafío.',
  pantallas: ['Inicio', 'Catálogo', 'Ranking', 'Detalle de venta'],
  usar: ['Junto a un texto que diga el avance.'],
  evitar: ['Sola: un porcentaje sin explicación no se entiende.'],
  propiedades: {
    avance: { descripcion: 'De 0 a 100.', tipo: 'número', minimo: 0, maximo: 100, obligatoria: true },
    tamano: {
      descripcion: 'Alto según el lugar.',
      tipo: 'opción',
      opciones: ['fina', 'normal', 'gruesa'],
      porDefecto: 'normal',
    },
    sobreColor: {
      descripcion: 'Fondo blanco, para usar sobre una superficie de color.',
      tipo: 'sí o no',
      porDefecto: 'no',
    },
    otros: { descripcion: 'Color de otras personas, en el ranking.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { avance: 85, tamano: 'normal', sobreColor: false, otros: false } },
  variantes: [
    { nombre: 'Sobre un fondo de color', datos: { avance: 87, tamano: 'gruesa', sobreColor: true } },
    { nombre: 'De otra persona', datos: { avance: 76, tamano: 'fina', otros: true } },
  ],
  estados: [
    { nombre: 'En camino', detalle: 'Barra parcial.', situacion: 'listo' },
    { nombre: 'Completa', detalle: 'Barra llena.', situacion: 'listo' },
    { nombre: 'Sin avance', detalle: 'Solo el fondo.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 200, piezas: () => [['Sin avance', barra({ avance: 0 })], ['En camino', barra({ avance: 60 })], ['Completa', barra({ avance: 100 })]] },
  ],
  medidas: [
    ['Fina', '6 px, en tarjetas y ranking'],
    ['Normal', '8 px'],
    ['Gruesa', '12 px, en el detalle'],
    ['Movimiento', 'Crece en 1,1 s al aparecer'],
  ],
  accesibilidad: ['Es decorativa y los lectores de pantalla la saltan: el dato va en el texto.'],
} satisfies Ficha;
