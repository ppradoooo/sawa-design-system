import type { Ficha } from '../tipos';
import { premioElegido } from '../../src/index';
import { conFoco } from '../ayuda';

export default {
  nombre: 'Premio elegido',
  grupo: 'Premios',
  funcion: 'premioElegido',
  ancho: 289,
  resumen: 'Recuerda en Inicio los premios que la persona eligió.',
  pantallas: ['Inicio'],
  usar: ['Hasta dos, alternando durazno y celeste.'],
  evitar: ['Decir cuánto falta: di qué suma.'],
  propiedades: {
    nombre: { descripcion: 'Nombre del premio.', tipo: 'texto', obligatoria: true },
    avance: { descripcion: 'De 0 a 100.', tipo: 'número', minimo: 0, maximo: 100, obligatoria: true },
    mensaje: { descripcion: 'Lo que suma, en negrita.', tipo: 'texto', obligatoria: true },
    detalle: { descripcion: 'Lo que logra.', tipo: 'texto', obligatoria: true },
    fondo: {
      descripcion: 'Color tras la foto.',
      tipo: 'opción',
      opciones: ['durazno', 'celeste'],
      porDefecto: 'durazno',
    },
    foto: {
      descripcion: 'Foto real del premio, nunca un dibujo. Con `recortada` se ve completo y con aire alrededor.',
      tipo: 'datos',
      forma: '{ url, recortada? }',
      obligatoria: true,
    },
    yaAlcanza: { descripcion: 'Agrega el botón Canjear.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    nombre: 'Audífonos',
    avance: 85,
    mensaje: 'Con 93 puntos más',
    detalle: 'lo logras. Tu desafío de venta suma 700',
    fondo: 'durazno',
    foto: { url: 'fotos/audifonos-recortada.webp', recortada: true },
  } },
  variantes: [
    {
      nombre: 'Ya le alcanza',
      datos: {
        nombre: 'Hervidor',
        avance: 100,
        mensaje: '¡Ya te alcanza!',
        detalle: 'Cuesta 368 puntos y te quedarían 179.',
        yaAlcanza: true,
        foto: { url: 'fotos/hervidor-recortada.webp', recortada: true },
      },
    },
    {
      nombre: 'Celeste',
      datos: {
        nombre: 'Robot de cocina',
        avance: 48,
        mensaje: 'Con 573 puntos más',
        fondo: 'celeste',
        foto: { url: 'fotos/robot-de-cocina-recortada.webp', recortada: true },
      },
    },
  ],
  estados: [
    { nombre: 'En camino', detalle: 'Barra parcial.', situacion: 'listo' },
    { nombre: 'Ya le alcanza', detalle: 'Aparece el botón Canjear debajo.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 240, piezas: () => [['Durazno', premioElegido({ nombre: 'Audífonos', avance: 85, mensaje: 'Con 93 puntos más', detalle: 'lo logras', foto: { url: 'fotos/audifonos-recortada.webp', recortada: true } })], ['Foco', conFoco(premioElegido({ nombre: 'Audífonos', avance: 85, mensaje: 'Con 93 puntos más', detalle: 'lo logras', foto: { url: 'fotos/audifonos-recortada.webp', recortada: true } }))]] },
  ],
  medidas: [['Foto', '138 px de alto'], ['Radio', '10 px'], ['Nombre', 'Lato en negrita, 16 px'], ['Barra', '8 px']],
  accesibilidad: ['Toda la pieza es un botón que lleva al premio.'],
} satisfies Ficha;
