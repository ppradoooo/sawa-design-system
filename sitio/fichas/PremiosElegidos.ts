import type { Ficha } from '../tipos';

export default {
  nombre: 'Elegidos en Favoritos',
  grupo: 'Premios',
  funcion: 'premiosElegidos',
  ancho: 600,
  resumen: 'Administra los premios elegidos con un pin.',
  pantallas: ['Favoritos', 'Favoritos sin premios elegidos'],
  usar: ['En Favoritos, arriba de los guardados.', 'Cuando no hay ninguno, con un premio propuesto.'],
  evitar: ['Más de tres premios.', 'En el catálogo: ahí va la tarjeta de producto.'],
  propiedades: {
    elegidos: {
      descripcion: 'Los que eligió, hasta tres.',
      tipo: 'datos',
      forma: 'lista de { nombre, avance, mensaje, foto }',
      obligatoria: true,
    },
    propuesto: {
      descripcion: 'Premio que se propone en el espacio libre. Sin él, y con al menos uno elegido, va «Agregar otro».',
      tipo: 'datos',
      forma: '{ nombre, avance, mensaje, foto, pregunta, origen }',
      porDefecto: 'sin propuesta',
    },
  },
  ejemplo: { nombre: 'Un premio elegido', datos: {
    elegidos: [
      {
        nombre: 'Audífonos',
        avance: 85,
        mensaje: 'Con 93 puntos más lo logras',
        foto: { url: 'fotos/audifonos-recortada.webp', recortada: true },
      },
    ],
    propuesto: undefined,
  } },
  variantes: [
    {
      nombre: 'Sin premios elegidos',
      datos: {
        elegidos: [],
        propuesto: {
          nombre: 'Freidora de aire',
          avance: 55,
          mensaje: 'Estás a un desafío',
          foto: { url: 'fotos/freidora-recortada.webp', recortada: true },
          pregunta: '¿Vas por tu freidora de aire?',
          origen: 'De tus guardados',
        },
      },
    },
    {
      nombre: 'Dos elegidos',
      datos: {
        elegidos: [
          {
            nombre: 'Audífonos',
            avance: 85,
            mensaje: 'Con 93 puntos más lo logras',
            foto: { url: 'fotos/audifonos-recortada.webp', recortada: true },
          },
          {
            nombre: 'Robot de cocina',
            avance: 48,
            mensaje: 'Estás a un desafío',
            foto: { url: 'fotos/robot-de-cocina-recortada.webp', recortada: true },
          },
        ],
      },
    },
    {
      nombre: 'Tres elegidos',
      datos: {
        elegidos: [
          {
            nombre: 'Audífonos',
            avance: 85,
            mensaje: 'Con 93 puntos más lo logras',
            foto: { url: 'fotos/audifonos-recortada.webp', recortada: true },
          },
          {
            nombre: 'Robot de cocina',
            avance: 48,
            mensaje: 'Estás a un desafío',
            foto: { url: 'fotos/robot-de-cocina-recortada.webp', recortada: true },
          },
          {
            nombre: 'Hervidor',
            avance: 100,
            mensaje: 'Ya te alcanza',
            foto: { url: 'fotos/hervidor-recortada.webp', recortada: true },
          },
        ],
      },
    },
    {
      nombre: 'Celular, sin premios elegidos',
      datos: {
        elegidos: [],
        propuesto: {
          nombre: 'Freidora de aire',
          avance: 55,
          mensaje: 'Estás a un desafío',
          foto: { url: 'fotos/freidora-recortada.webp', recortada: true },
          pregunta: '¿Vas por tu freidora de aire?',
          origen: 'De tus guardados',
        },
      },
      celular: true,
      alto: 280,
    },
    {
      nombre: 'Celular, dos elegidos',
      datos: {
        elegidos: [
          {
            nombre: 'Audífonos',
            avance: 85,
            mensaje: 'Con 93 puntos más lo logras',
            foto: { url: 'fotos/audifonos-recortada.webp', recortada: true },
          },
          {
            nombre: 'Robot de cocina',
            avance: 48,
            mensaje: 'Estás a un desafío',
            foto: { url: 'fotos/robot-de-cocina-recortada.webp', recortada: true },
          },
        ],
      },
      celular: true,
      alto: 280,
    },
  ],
  estados: [
    { nombre: 'Elegido', detalle: 'Fondo celeste y pin relleno.', situacion: 'listo' },
    { nombre: 'Propuesto', detalle: 'Borde cortado, foto atenuada y pin en línea.', situacion: 'listo' },
    { nombre: 'Agregar otro', detalle: 'Botón con borde cortado, cuando hay uno o dos.', situacion: 'listo' },
    { nombre: 'Espacio libre', detalle: 'Silueta gris. No se puede tocar.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
  ],
  medidas: [
    ['Columnas', '3 en web, 2 en celular'],
    ['Foto', '150 px; 112 en celular'],
    ['Pin', '44 px, ícono de 24'],
    ['Barra', '8 px, hasta 130 de ancho'],
    ['Radio', '10 px'],
  ],
  accesibilidad: [
    'El pin dice qué hace y con qué premio.',
    'Al tocarlo envía `sw-cambio` con el premio y si se elige o se quita.',
    'Las siluetas no se leen en voz alta.',
  ],
} satisfies Ficha;
