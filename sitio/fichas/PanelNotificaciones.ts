import type { Ficha } from '../tipos';

export default {
  nombre: 'Panel de notificaciones',
  grupo: 'Avisos',
  funcion: 'panelNotificaciones',
  resumen: 'Reúne los últimos avisos al tocar Notificaciones en el menú.',
  pantallas: ['Notificaciones', 'en web y celular'],
  usar: ['En web, flotando junto al menú.', 'En celular, subiendo desde abajo sobre un velo.'],
  evitar: ['Listas muy largas: el resto va en «Ver todas».'],
  propiedades: {
    lista: {
      descripcion: 'Cada aviso, el más reciente primero. Cuenta solo los que están sin leer.',
      tipo: 'datos',
      forma: 'lista de { titulo, fecha, texto, icono, accion, sinLeer, problema }',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Con avisos sin leer', datos: {
    lista: [
      {
        titulo: 'No pudimos enviar tu sartén de 28 cm',
        fecha: '22 dic',
        texto: 'Se agotó. Ya te devolvimos los 551 puntos.',
        icono: 'problema',
        accion: 'Elegir otro',
        sinLeer: true,
        problema: true,
      },
      {
        titulo: 'Tus audífonos llegaron',
        fecha: '21 dic',
        texto: 'Puedes pedir un cambio hasta el 24.',
        icono: 'listo',
        sinLeer: true,
      },
      {
        titulo: 'Tu cafetera va en camino',
        fecha: '18 dic',
        texto: 'Te avisaremos cuando llegue.',
        icono: 'en-camino',
        accion: 'Seguir mi canje',
      },
    ],
  } },
  variantes: [
    {
      nombre: 'Al día',
      datos: {
        lista: [
          {
            titulo: 'Tu cafetera va en camino',
            fecha: '18 dic',
            texto: 'Te avisaremos cuando llegue.',
            icono: 'en-camino',
            accion: 'Seguir mi canje',
          },
        ],
      },
    },
    { nombre: 'Celular', datos: {}, celular: true, alto: 480 },
  ],
  estados: [
    {
      nombre: 'Con avisos sin leer',
      detalle: 'Dice cuántos hay y ofrece marcarlos como leídos.',
      situacion: 'listo',
    },
    { nombre: 'Al día', detalle: 'Dice «Estás al día» y no muestra esa opción.', situacion: 'listo' },
    { nombre: 'Sin avisos', detalle: 'Falta diseñarlo.', situacion: 'por hacer' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
  ],
  medidas: [
    ['Ancho', '420 px; todo el ancho en celular'],
    ['Alto máximo', '720 px; 90% de la pantalla en celular'],
    ['Relleno', '24 px; 12 abajo'],
    ['Radio', '14 px; en celular, solo arriba'],
    ['Título', 'Familjen Grotesk, 24 px'],
  ],
  accesibilidad: [
    'Es una ventana con nombre: el lector anuncia «Notificaciones».',
    'Al abrirlo, lleva el foco al botón Cerrar; al cerrarlo, devuélvelo a la campana.',
    '«Marcar como leídas» y «Cerrar» avisan con `sw-cambio`.',
  ],
} satisfies Ficha;
