import type { Ficha } from '../tipos';
import { pasosCanje } from '../../src/index';

export default {
  nombre: 'Pasos del canje',
  grupo: 'Canjes',
  funcion: 'pasosCanje',
  directo: 'actual',
  ancho: 500,
  resumen: 'Muestra en qué va un canje.',
  pantallas: ['Mis puntos'],
  usar: ['Dentro de la tarjeta de un canje en proceso.'],
  evitar: ['En canjes terminados.'],
  propiedades: {
    actual: {
      descripcion: 'En qué paso va.',
      tipo: 'opción',
      opciones: ['Ingresado', 'Confirmado', 'En ruta', 'Entregado'],
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { actual: 'En ruta' } },
  estados: [
    { nombre: 'Hecho', detalle: 'Círculo azul y línea azul.', situacion: 'listo' },
    { nombre: 'Actual', detalle: 'Círculo azul y nombre en negrita.', situacion: 'listo' },
    { nombre: 'Pendiente', detalle: 'Círculo gris.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 380, piezas: () => [['Ingresado', pasosCanje('Ingresado')],['Confirmado', pasosCanje('Confirmado')],['En ruta', pasosCanje('En ruta')],['Entregado', pasosCanje('Entregado')]] },
  ],
  medidas: [['Círculo', '26 px'], ['Línea', '2 px'], ['Letra', 'Lato, 14 px']],
  accesibilidad: ['Es una lista ordenada y marca el paso actual.'],
} satisfies Ficha;
