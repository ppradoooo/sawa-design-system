import type { Ficha } from '../tipos';
import { tarjetaProducto, type TarjetaProducto } from '../../src/index';
import { conCursor } from '../ayuda';

export default {
  nombre: 'Tarjeta de producto',
  grupo: 'Premios',
  funcion: 'tarjetaProducto',
  ancho: 236,
  resumen: 'Muestra un premio del catálogo y qué tan cerca está.',
  pantallas: ['Inicio', 'Catálogo', 'Detalle de venta'],
  usar: [
    'En grillas: 4 por fila en Inicio, 5 en Catálogo y 2 en celular.',
    'Con el botón Canjear solo si los puntos alcanzan.',
    'Siempre con una foto real del premio.',
  ],
  evitar: [
    'Usar un dibujo o un ícono en lugar de la foto.',
    'Escribir «no te alcanza» o «te faltan».',
    'Mostrar el botón y el estado a la vez.',
  ],
  propiedades: {
    nombre: { descripcion: 'Nombre del premio. Se corta si no cabe.', tipo: 'texto', obligatoria: true },
    categoria: { descripcion: 'Categoría.', tipo: 'texto', obligatoria: true },
    puntos: { descripcion: 'Cuánto cuesta.', tipo: 'número', obligatoria: true },
    puntosAntes: {
      descripcion: 'Precio anterior. En tarjetas angostas no se ve.',
      tipo: 'número',
      porDefecto: 'sin precio anterior',
    },
    descuento: { descripcion: 'Porcentaje de oferta.', tipo: 'número', porDefecto: 'sin oferta' },
    nota: { descripcion: 'Evaluación. Sin nota dice «Nuevo».', tipo: 'texto', porDefecto: 'Nuevo' },
    avance: { descripcion: 'De 0 a 100.', tipo: 'número', minimo: 0, maximo: 100, obligatoria: true },
    favorito: { descripcion: 'Si está guardado.', tipo: 'sí o no', porDefecto: 'no' },
    estado: {
      descripcion: 'Texto en vez del botón: «Falta poco», «A un desafío» o «Llevas 547».',
      tipo: 'texto',
      porDefecto: 'muestra Canjear',
    },
    foto: {
      descripcion: 'Foto real del premio, nunca un dibujo. Con `recortada` se ve completo y con aire alrededor.',
      tipo: 'datos',
      forma: '{ url, recortada? }',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Puede canjear', datos: {
    nombre: 'Hervidor',
    categoria: 'Electrohogar',
    puntos: 368,
    nota: '4,5',
    avance: 100,
    favorito: false,
    foto: { url: 'fotos/hervidor.webp' },
  } },
  variantes: [
    {
      nombre: 'En oferta',
      datos: {
        nombre: 'Batería portátil',
        categoria: 'Tecnología',
        puntos: 315,
        puntosAntes: 370,
        descuento: 15,
        nota: '4,6',
        foto: { url: 'fotos/bateria.webp' },
      },
    },
    {
      nombre: 'En camino y favorito',
      datos: {
        nombre: 'Audífonos',
        categoria: 'Tecnología',
        puntos: 640,
        nota: '4,7',
        avance: 85,
        estado: 'Falta poco',
        favorito: true,
        foto: { url: 'fotos/audifonos.webp' },
      },
    },
    {
      nombre: 'Con foto recortada',
      datos: {
        nombre: 'Robot de cocina',
        categoria: 'Electrohogar',
        puntos: 1120,
        nota: '4,8',
        avance: 48,
        estado: 'A un desafío',
        foto: { url: 'fotos/robot-de-cocina-recortada.webp', recortada: true },
      },
    },
  ],
  estados: [
    { nombre: 'Puede canjear', detalle: 'Barra llena y botón.', situacion: 'listo' },
    { nombre: 'En camino', detalle: 'Barra parcial y un texto.', situacion: 'listo' },
    { nombre: 'En oferta', detalle: 'Descuento y precio anterior.', situacion: 'listo' },
    { nombre: 'Favorito', detalle: 'Corazón naranja relleno.', situacion: 'listo' },
    { nombre: 'Con el cursor encima', detalle: 'Aparece una sombra.', situacion: 'listo' },
    { nombre: 'Sin foto', detalle: 'El premio no se publica hasta tenerla.', situacion: 'listo' },
    { nombre: 'Agotado', detalle: 'Al confirmar abre la ventana Premio agotado.', situacion: 'listo' },
    { nombre: 'Cargando', detalle: 'Usa el componente Cargando, forma tarjeta.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 212, piezas: () => [...([['Puede canjear', {}], ['Falta poco', { avance: 79, estado: 'Falta poco' }], ['A un desafío', { avance: 48, estado: 'A un desafío' }], ['En oferta', { puntosAntes: 434, descuento: 15 }], ['Favorito', { favorito: true }], ['Nuevo, sin nota', { nota: undefined }]] as [string, Partial<TarjetaProducto>][]).map(([n, x]): [string, string] => [n, tarjetaProducto({ nombre: 'Hervidor', categoria: 'Electrohogar', puntos: 368, nota: '4,5', avance: 100, foto: { url: 'fotos/hervidor.webp' }, ...x })]), ['Con el cursor encima', conCursor(tarjetaProducto({ nombre: 'Hervidor', categoria: 'Electrohogar', puntos: 368, nota: '4,5', avance: 100, foto: { url: 'fotos/hervidor.webp' } }))]] },
  ],
  medidas: [
    ['Relleno', '8 px'],
    ['Radio', '14 px; 10 en la foto'],
    ['Foto', 'Alto de 86% del ancho, ajustado al número par más cercano'],
    ['Corazón', '44 px'],
    ['Nombre', 'Familjen Grotesk en negrita, 16 px'],
    ['Puntos', 'Lato en negrita, 16 px'],
  ],
  accesibilidad: [
    'El botón dice en voz alta qué premio se canjea y por cuántos puntos.',
    'El corazón avisa si está guardado y envía `sw-cambio`.',
  ],
} satisfies Ficha;
