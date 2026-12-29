import type { Ficha } from '../tipos';

export default {
  nombre: 'Cargando',
  grupo: 'Avisos',
  funcion: 'cargando',
  ancho: 236,
  resumen: 'Ocupa el lugar del contenido mientras llega.',
  pantallas: ['Propuesta. Toma la silueta gris de los premios por elegir', 'en Favoritos'],
  usar: ['Si la espera pasa de medio segundo.', 'Con la misma forma de lo que va a aparecer.'],
  evitar: [
    'Un círculo que gira en medio de la pantalla.',
    'Mostrarlo tras tocar un botón: ahí carga el mismo botón.',
  ],
  propiedades: {
    forma: {
      descripcion: 'Qué se está cargando.',
      tipo: 'opción',
      opciones: ['tarjeta', 'lista', 'texto'],
      porDefecto: 'tarjeta',
    },
    etiqueta: { descripcion: 'Lo que escucha quien usa un lector de pantalla.', tipo: 'texto', porDefecto: 'Cargando' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { forma: 'tarjeta', etiqueta: 'Cargando premios' } },
  variantes: [
    { nombre: 'Lista', datos: { forma: 'lista', etiqueta: 'Cargando notificaciones' } },
    { nombre: 'Texto', datos: { forma: 'texto' } },
  ],
  estados: [
    { nombre: 'Tarjeta', detalle: 'Para premios.', situacion: 'listo' },
    { nombre: 'Lista', detalle: 'Para notificaciones y ranking.', situacion: 'listo' },
    { nombre: 'Texto', detalle: 'Para párrafos.', situacion: 'listo' },
  ],
  medidas: [
    ['Línea', '10 px de alto, separadas 12'],
    ['Tarjeta', 'Radio 14 px y foto de 86% del ancho'],
    ['Movimiento', 'Ninguno'],
  ],
  accesibilidad: ['Avisa que está cargando con un texto que no se ve.'],
} satisfies Ficha;
