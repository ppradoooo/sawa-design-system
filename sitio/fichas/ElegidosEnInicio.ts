import type { Ficha } from '../tipos';

export default {
  nombre: 'Elegidos en Inicio',
  grupo: 'Premios',
  funcion: 'elegidosEnInicio',
  ancho: 720,
  resumen: 'Muestra en Inicio los premios por los que va la persona.',
  pantallas: ['Inicio'],
  usar: ['En Inicio, bajo el carrusel y junto al ranking.'],
  evitar: ['Mostrar más de dos: el resto va en Favoritos.'],
  propiedades: {
    premios: {
      descripcion: 'Hasta dos. Si no hay, invita a elegir uno.',
      tipo: 'datos',
      forma: 'lista de premio elegido',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Con premios', datos: {
    premios: [
      {
        nombre: 'Audífonos',
        avance: 85,
        mensaje: 'Con 93 puntos más',
        detalle: 'lo logras. Tu desafío de venta suma 700',
        foto: { url: 'fotos/audifonos-recortada.webp', recortada: true },
      },
      {
        nombre: 'Robot de cocina',
        avance: 48,
        mensaje: 'Con 573 puntos más',
        detalle: 'lo logras. Tu desafío de venta suma 700',
        foto: { url: 'fotos/robot-de-cocina-recortada.webp', recortada: true },
      },
    ],
  } },
  variantes: [
    {
      nombre: 'Uno ya le alcanza',
      datos: {
        premios: [
          {
            nombre: 'Hervidor',
            avance: 100,
            mensaje: '¡Ya te alcanza!',
            detalle: 'Cuesta 368 puntos y te quedarían 179.',
            yaAlcanza: true,
            foto: { url: 'fotos/hervidor-recortada.webp', recortada: true },
          },
          {
            nombre: 'Robot de cocina',
            avance: 48,
            mensaje: 'Con 573 puntos más',
            detalle: 'lo logras. Tu desafío de venta suma 700',
            foto: { url: 'fotos/robot-de-cocina-recortada.webp', recortada: true },
          },
        ],
      },
    },
    { nombre: 'Sin premios', datos: { premios: [] } },
    { nombre: 'Celular', datos: {}, celular: true, alto: 340 },
  ],
  estados: [
    { nombre: 'Con premios', detalle: 'Durazno el primero y celeste el segundo.', situacion: 'listo' },
    { nombre: 'Ya le alcanza', detalle: 'Agrega el botón Canjear.', situacion: 'listo' },
    { nombre: 'Sin premios', detalle: 'Una frase y el botón «Elegir un premio».', situacion: 'listo' },
  ],
  medidas: [['Espacio', '16 px'], ['Título', 'Familjen Grotesk, 24 px'], ['Foto', '138 px de alto']],
  accesibilidad: ['El título es un encabezado: el lector de pantalla puede saltar a esta parte.'],
} satisfies Ficha;
