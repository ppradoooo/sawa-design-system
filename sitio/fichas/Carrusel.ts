import type { Ficha } from '../tipos';

export default {
  nombre: 'Carrusel',
  grupo: 'Desafíos',
  funcion: 'carrusel',
  resumen: 'Muestra lo más importante de Inicio, un banner a la vez.',
  pantallas: ['Inicio'],
  usar: ['Con dos a cinco banners.', 'Con lo más urgente en el primero.'],
  evitar: ['Esconder ahí algo que no esté en otra parte.', 'Dos carruseles en la misma pantalla.'],
  propiedades: {
    banners: {
      descripcion: 'Los banners, el más importante primero.',
      tipo: 'datos',
      forma: 'lista de banner',
      obligatoria: true,
    },
    etiqueta: { descripcion: 'Nombre para lectores de pantalla.', tipo: 'texto', porDefecto: 'Destacados' },
    pausado: { descripcion: 'Parte quieto.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Dos banners', datos: {
    banners: [
      {
        tipo: 'desafio',
        antetitulo: 'Tu desafío',
        titulo: 'Vende',
        destacado: '$6.000.000 más',
        segundaLinea: 'y suma',
        segundoDestacado: '700 puntos',
        avance: 87,
        datos: ['Llevas $41.500.000', 'Quedan 11 días'],
        accion: 'Ver cómo lograrlo',
        foto: { url: 'fotos/equipo-banner.webp', urlCelular: 'fotos/equipo-banner-celular.webp' },
      },
      {
        tipo: 'premio',
        antetitulo: 'Premio ganado',
        titulo: '🎉',
        destacado: '¡Lo lograste!',
        segundaLinea: 'Ya puedes canjear tu hervidor',
        detalle: 'Cuesta 368 puntos y te quedarían 179.',
        accion: 'Canjear ahora',
        foto: { url: 'fotos/hervidor-banner.webp', urlCelular: 'fotos/hervidor-banner-celular.webp' },
      },
    ],
    etiqueta: 'Destacados',
    pausado: false,
  } },
  variantes: [{ nombre: 'Celular', datos: {}, celular: true, alto: 340 }],
  estados: [
    { nombre: 'Avanza solo', detalle: 'Cambia cada 6 segundos.', situacion: 'listo' },
    { nombre: 'En pausa', detalle: 'El botón cambia a reproducir.', situacion: 'listo' },
    { nombre: 'Con el cursor encima', detalle: 'Espera mientras lo miran.', situacion: 'listo' },
    { nombre: 'Un solo banner', detalle: 'No muestra controles.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
  ],
  medidas: [
    ['Alto', 'El del banner: 268 px; 252 en celular'],
    ['Espacio entre banners', '16 px'],
    ['Punto', '8 px; 24 de ancho el elegido'],
    ['Área del punto', '28 x 44 px'],
    ['Botón de pausa', '44 px'],
    ['Controles', 'Abajo a la derecha; centrados bajo el banner en celular'],
  ],
  accesibilidad: [
    'Tiene botón de pausa, y no se mueve si la persona pidió menos movimiento.',
    'Solo el banner a la vista recibe el teclado.',
    'En celular se desliza con el dedo.',
  ],
} satisfies Ficha;
