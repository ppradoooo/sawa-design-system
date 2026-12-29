import type { Ficha } from '../tipos';
import { ordenar } from '../../src/index';
import { conFoco } from '../ayuda';

export default {
  nombre: 'Ordenar',
  grupo: 'Base',
  funcion: 'ordenar',
  resumen: 'Cambia el orden de una lista.',
  pantallas: ['Catálogo'],
  usar: ['Cuando hay cuatro opciones o más y solo se elige una.'],
  evitar: ['Para dos o tres opciones: ahí van los filtros.'],
  propiedades: {
    etiqueta: { descripcion: 'Qué se está eligiendo.', tipo: 'texto', obligatoria: true },
    opciones: { descripcion: 'Lista de opciones.', tipo: 'datos', forma: 'lista de textos', obligatoria: true },
    elegida: { descripcion: 'Posición de la opción elegida, desde 0.', tipo: 'número', porDefecto: '0' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    etiqueta: 'Ordenar por',
    opciones: ['Relevancia', 'Menos puntos', 'Más puntos', 'Nombre A-Z', 'Nombre Z-A'],
    elegida: 0,
  } },
  estados: [
    { nombre: 'Normal', detalle: 'Muestra la opción elegida.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Abierto', detalle: 'Usa la lista propia del equipo.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 260, piezas: () => [['Normal', ordenar({ etiqueta: 'Ordenar por', opciones: ['Relevancia'] })], ['Foco', conFoco(ordenar({ etiqueta: 'Ordenar por', opciones: ['Relevancia'] }))]] },
  ],
  medidas: [['Alto', '44 px'], ['Radio', '8 px'], ['Letra', 'Lato, 16 px']],
  accesibilidad: ['Usa un `select` real: en celular abre el selector del teléfono.'],
} satisfies Ficha;
