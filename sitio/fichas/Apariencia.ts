import type { Ficha } from '../tipos';
import { apariencia } from '../../src/index';
import { conCursor, conFoco } from '../ayuda';

export default {
  nombre: 'Selector de apariencia',
  grupo: 'Base',
  funcion: 'apariencia',
  resumen: 'Cambia entre modo claro, oscuro o el del equipo.',
  pantallas: ['Mis datos'],
  usar: ['En el perfil, una sola vez.'],
  evitar: ['Para otras decisiones: usa filtros o el selector de dos opciones.'],
  propiedades: {
    etiqueta: { descripcion: 'Nombre del grupo para lectores de pantalla.', tipo: 'texto', obligatoria: true },
    opciones: { descripcion: 'Textos de cada opción.', tipo: 'datos', forma: 'lista de textos', obligatoria: true },
    elegida: {
      descripcion: 'Posición de la opción elegida, desde 0.',
      tipo: 'número',
      minimo: 0,
      maximo: 2,
      porDefecto: '0',
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { etiqueta: 'Selector de apariencia', opciones: ['Claro', 'Oscuro', 'Automático'], elegida: 0 } },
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
    { nombre: 'Estados', ancho: 300, piezas: () => [['Primera elegida', apariencia({ etiqueta: 'A', opciones: ['Claro', 'Oscuro', 'Automático'] })], ['Segunda elegida', apariencia({ etiqueta: 'B', opciones: ['Claro', 'Oscuro', 'Automático'], elegida: 1 })], ['Con el cursor encima', conCursor(apariencia({ etiqueta: 'D', opciones: ['Claro', 'Oscuro', 'Automático'] }))], ['Foco en todas', conFoco(apariencia({ etiqueta: 'C', opciones: ['Claro', 'Oscuro', 'Automático'] }))], ['Deshabilitado', apariencia({ etiqueta: 'E', opciones: ['Claro', 'Oscuro', 'Automático'], deshabilitado: true })]] },
  ],
  medidas: [['Alto', '44 px'], ['Espacio', '8 px'], ['Radio', '8 px'], ['Letra', 'Lato en negrita, 16 px']],
  accesibilidad: [
    'Cada opción informa si está elegida con `aria-pressed`.',
    'Al elegir se envía el evento `sw-cambio` con el texto de la opción.',
  ],
} satisfies Ficha;
