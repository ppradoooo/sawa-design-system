import type { Ficha } from '../tipos';
import { pestanas } from '../../src/index';
import { conCursor, conFoco } from '../ayuda';

export default {
  nombre: 'Pestañas',
  grupo: 'Base',
  funcion: 'pestanas',
  resumen: 'Cambia entre partes de una misma pantalla.',
  pantallas: ['Desafíos', 'Novedades', 'Perfil'],
  usar: ['Con dos a cuatro partes del mismo nivel.', 'Con la cantidad entre paréntesis si ayuda.'],
  evitar: ['Para filtrar una lista: ahí van los filtros.'],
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
  ejemplo: { nombre: 'Ejemplo', datos: { etiqueta: 'Pestañas', opciones: ['Activos', 'Por validar (2)', 'Cerrados'], elegida: 0 } },
  estados: [
    { nombre: 'Elegida', detalle: 'Texto azul y línea de 2 px abajo.', situacion: 'listo' },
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
    { nombre: 'Estados', ancho: 300, piezas: () => [['Primera elegida', pestanas({ etiqueta: 'A', opciones: ['Activos', 'Por validar (2)', 'Cerrados'] })], ['Segunda elegida', pestanas({ etiqueta: 'B', opciones: ['Activos', 'Por validar (2)', 'Cerrados'], elegida: 1 })], ['Con el cursor encima', conCursor(pestanas({ etiqueta: 'D', opciones: ['Activos', 'Por validar (2)', 'Cerrados'] }))], ['Foco en todas', conFoco(pestanas({ etiqueta: 'C', opciones: ['Activos', 'Por validar (2)', 'Cerrados'] }))], ['Deshabilitado', pestanas({ etiqueta: 'E', opciones: ['Activos', 'Por validar (2)', 'Cerrados'], deshabilitado: true })]] },
  ],
  medidas: [['Alto', '44 px'], ['Espacio', '24 px'], ['Línea activa', '2 px'], ['Letra', 'Lato en negrita, 16 px']],
  accesibilidad: [
    'Cada opción informa si está elegida con `aria-pressed`.',
    'Al elegir se envía el evento `sw-cambio` con el texto de la opción.',
  ],
} satisfies Ficha;
