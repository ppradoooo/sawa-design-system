import type { Ficha } from '../tipos';
import { segmentado } from '../../src/index';
import { conCursor, conFoco } from '../ayuda';

export default {
  nombre: 'Selector de dos opciones',
  grupo: 'Base',
  funcion: 'segmentado',
  resumen: 'Elige entre dos caminos que se excluyen.',
  pantallas: ['Mis datos'],
  usar: ['Con dos opciones cortas.'],
  evitar: ['Con tres opciones o más.'],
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
  ejemplo: { nombre: 'Ejemplo', datos: { etiqueta: 'Selector de dos opciones', opciones: ['WhatsApp', 'Correo'], elegida: 0 } },
  estados: [
    { nombre: 'Elegida', detalle: 'Fondo de tarjeta y texto en negrita.', situacion: 'listo' },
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
    { nombre: 'Estados', ancho: 300, piezas: () => [['Primera elegida', segmentado({ etiqueta: 'A', opciones: ['WhatsApp', 'Correo'] })], ['Segunda elegida', segmentado({ etiqueta: 'B', opciones: ['WhatsApp', 'Correo'], elegida: 1 })], ['Con el cursor encima', conCursor(segmentado({ etiqueta: 'D', opciones: ['WhatsApp', 'Correo'] }))], ['Foco en todas', conFoco(segmentado({ etiqueta: 'C', opciones: ['WhatsApp', 'Correo'] }))], ['Deshabilitado', segmentado({ etiqueta: 'E', opciones: ['WhatsApp', 'Correo'], deshabilitado: true })]] },
  ],
  medidas: [
    ['Alto', '44 px, más 4 px de margen interior'],
    ['Radio', '8 px'],
    ['Letra', 'Lato, 16 px; negrita en la elegida'],
  ],
  accesibilidad: [
    'Cada opción informa si está elegida con `aria-pressed`.',
    'Al elegir se envía el evento `sw-cambio` con el texto de la opción.',
  ],
} satisfies Ficha;
