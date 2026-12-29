import type { Ficha } from '../tipos';
import { vacio } from '../../src/index';

export default {
  nombre: 'Movimientos',
  grupo: 'Canjes',
  funcion: 'movimientos',
  directo: 'lista',
  ancho: 440,
  resumen: 'Muestra los puntos que entraron y salieron.',
  pantallas: ['Mis puntos'],
  usar: ['Del más reciente al más antiguo.'],
  evitar: ['Rojo para lo que se gastó: un canje es un logro.'],
  propiedades: {
    lista: {
      descripcion: 'Cada movimiento. Los puntos pueden ser positivos, negativos o 0.',
      tipo: 'datos',
      forma: 'lista de { titulo, detalle, puntos }',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    lista: [
      { titulo: 'Sartén de 28 cm', detalle: '22 dic, cancelado y devuelto', puntos: 0 },
      { titulo: 'Cafetera de filtro', detalle: '15 dic, en ruta', puntos: -590 },
      { titulo: 'Venta de noviembre', detalle: '11 dic, llegaste al 97%', puntos: 700 },
    ],
  } },
  estados: [
    { nombre: 'Suma', detalle: 'Naranja, con signo más.', situacion: 'listo' },
    { nombre: 'Resta', detalle: 'Azul, con signo menos.', situacion: 'listo' },
    { nombre: 'Sin cambio', detalle: 'Azul, 0.', situacion: 'listo' },
    { nombre: 'Sin movimientos', detalle: 'Dice que tiene 0 puntos e invita a ver los desafíos. Usa el componente Vacío.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Sin movimientos', ancho: 440, piezas: () => [['Usa el componente Vacío', vacio({ titulo: 'Tienes 0 puntos por ahora', texto: 'Completa un desafío y empieza a sumar.', accion: 'Ver desafíos' })]] },
  ],
  medidas: [['Relleno', '16 px arriba y abajo'], ['Letra', 'Lato, 16 px'], ['Puntos', 'Lato en negrita, 16 px']],
  accesibilidad: ['El signo dice si suma o resta: no depende del color.'],
} satisfies Ficha;
