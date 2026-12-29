import type { Ficha } from '../tipos';
import { desplegable } from '../../src/index';
import { conFoco } from '../ayuda';

export default {
  nombre: 'Desplegable',
  grupo: 'Base',
  funcion: 'desplegable',
  ancho: 670,
  resumen: 'Guarda información secundaria hasta que la persona la pide.',
  pantallas: ['Mis datos', 'Detalle del premio'],
  usar: ['Para condiciones, detalles o ajustes poco frecuentes.'],
  evitar: ['Para esconder plazos o condiciones que la persona debe ver antes de decidir.'],
  propiedades: {
    titulo: { descripcion: 'Lo que siempre se ve.', tipo: 'texto', obligatoria: true },
    detalle: { descripcion: 'Dato breve a la derecha.', tipo: 'texto', porDefecto: 'vacío' },
    contenido: { descripcion: 'Lo que aparece al abrir.', tipo: 'texto', obligatoria: true },
    abierto: { descripcion: 'Si parte abierto.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    titulo: 'Cómo te ven en el ranking',
    detalle: 'Solo mi puesto',
    contenido: 'Elige qué ven las demás personas de tu equipo.',
    abierto: false,
  } },
  estados: [
    { nombre: 'Cerrado', detalle: 'Flecha hacia abajo.', situacion: 'listo' },
    { nombre: 'Abierto', detalle: 'Flecha hacia arriba y contenido visible.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 280, piezas: () => [['Cerrado', desplegable({ titulo: 'Qué incluye', contenido: 'Detalle.' })], ['Abierto', desplegable({ titulo: 'Qué incluye', contenido: 'Detalle.', abierto: true })], ['Foco', conFoco(desplegable({ titulo: 'Qué incluye', contenido: 'Detalle.' }))]] },
  ],
  medidas: [['Alto', '56 px'], ['Letra del título', 'Lato en negrita, 16 px'], ['Letra del detalle', 'Lato, 14 px']],
  accesibilidad: ['Usa `details` y `summary`: funciona sin TypeScript.'],
} satisfies Ficha;
