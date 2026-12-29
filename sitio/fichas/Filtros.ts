import type { Ficha } from '../tipos';
import { filtros } from '../../src/index';
import { conCursor, conFoco } from '../ayuda';

export default {
  nombre: 'Filtros',
  grupo: 'Base',
  funcion: 'filtros',
  resumen: 'Reduce una lista según un criterio.',
  pantallas: ['Catálogo', 'Mis datos', 'Mis puntos'],
  usar: ['Con dos a cuatro opciones a la vista.'],
  evitar: ['Para cambiar de sección: ahí van las pestañas.'],
  propiedades: {
    etiqueta: { descripcion: 'Nombre del grupo para lectores de pantalla.', tipo: 'texto', obligatoria: true },
    opciones: { descripcion: 'Textos de cada opción.', tipo: 'datos', forma: 'lista de textos', obligatoria: true },
    elegida: {
      descripcion: 'Posición de la opción elegida, desde 0.',
      tipo: 'número',
      minimo: 0,
      maximo: 1,
      porDefecto: '0',
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { etiqueta: 'Filtros', opciones: ['Todos', 'Me alcanza'], elegida: 0 } },
  estados: [
    { nombre: 'Elegida', detalle: 'Fondo azul y texto blanco.', situacion: 'listo' },
    { nombre: 'Sin elegir', detalle: 'Se puede tocar.', situacion: 'listo' },
    { nombre: 'Con el cursor encima', detalle: 'Cambia el fondo o el color del texto.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Presionado', detalle: 'Un tono más fuerte que con el cursor encima.', situacion: 'listo' },
    { nombre: 'Deshabilitado', detalle: 'Fondo gris y texto suave. No se puede tocar.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 300, piezas: () => [['Primera elegida', filtros({ etiqueta: 'A', opciones: ['Todos', 'Me alcanza'] })], ['Segunda elegida', filtros({ etiqueta: 'B', opciones: ['Todos', 'Me alcanza'], elegida: 1 })], ['Con el cursor encima', conCursor(filtros({ etiqueta: 'D', opciones: ['Todos', 'Me alcanza'] }))], ['Foco en todas', conFoco(filtros({ etiqueta: 'C', opciones: ['Todos', 'Me alcanza'] }))], ['Deshabilitado', filtros({ etiqueta: 'E', opciones: ['Todos', 'Me alcanza'], deshabilitado: true })]] },
  ],
  medidas: [
    ['Alto', '44 px'],
    ['Relleno lateral', '16 px'],
    ['Espacio', '8 px'],
    ['Radio', '8 px'],
    ['Letra', 'Lato en negrita, 14 px'],
  ],
  accesibilidad: [
    'Cada opción informa si está elegida con `aria-pressed`.',
    'Al elegir se envía el evento `sw-cambio` con el texto de la opción.',
  ],
} satisfies Ficha;
