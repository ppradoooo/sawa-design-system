import type { Ficha } from '../tipos';
import { vacio } from '../../src/index';

export default {
  nombre: 'Notificación',
  grupo: 'Avisos',
  funcion: 'notificaciones',
  directo: 'lista',
  ancho: 440,
  resumen: 'Cuenta algo que pasó y ofrece el paso que sigue.',
  pantallas: ['Notificaciones'],
  usar: ['Con una sola idea y, como máximo, un enlace.'],
  evitar: ['Humor en los problemas.', '«Hoy» o «ayer»: usa la fecha.'],
  propiedades: {
    lista: {
      descripcion: 'Cada aviso, el más reciente primero.',
      tipo: 'datos',
      forma: 'lista de { titulo, fecha, texto, icono, accion, sinLeer, problema }',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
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
  estados: [
    { nombre: 'Sin leer', detalle: 'Punto naranja a la derecha.', situacion: 'listo' },
    { nombre: 'Leída', detalle: 'Sin punto.', situacion: 'listo' },
    { nombre: 'Problema', detalle: 'Círculo rojo suave con ícono rojo.', situacion: 'listo' },
    { nombre: 'Sin notificaciones', detalle: 'Dice que no hay notificaciones. No lleva acción. Usa el componente Vacío.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Sin notificaciones', ancho: 440, piezas: () => [['Usa el componente Vacío', vacio({ titulo: 'No tienes notificaciones' })]] },
  ],
  medidas: [
    ['Círculo', '44 px'],
    ['Ícono', '24 px'],
    ['Título', 'Lato en negrita, 16 px'],
    ['Texto', 'Lato, 16 px'],
    ['Punto', '8 px'],
  ],
  accesibilidad: ['El punto dice «Sin leer» en voz alta.'],
} satisfies Ficha;
