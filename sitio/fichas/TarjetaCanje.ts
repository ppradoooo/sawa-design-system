import type { Ficha } from '../tipos';

export default {
  nombre: 'Tarjeta de canje',
  grupo: 'Canjes',
  funcion: 'tarjetaCanje',
  ancho: 596,
  resumen: 'Reúne todo lo que la persona necesita saber de un canje.',
  pantallas: ['Mis puntos'],
  usar: ['Una por canje, la más reciente primero.'],
  evitar: ['Humor cuando algo salió mal.'],
  propiedades: {
    estado: { descripcion: 'En proceso o Finalizado, con el motivo.', tipo: 'texto', obligatoria: true },
    titulo: { descripcion: 'Qué pasó.', tipo: 'texto', obligatoria: true },
    texto: { descripcion: 'Fechas y puntos.', tipo: 'texto', obligatoria: true },
    paso: {
      descripcion: 'Muestra los pasos.',
      tipo: 'opción',
      opciones: ['Ingresado', 'Confirmado', 'En ruta', 'Entregado'],
      porDefecto: 'sin pasos',
    },
    destino: { descripcion: 'Dónde llega.', tipo: 'datos', forma: '{ nombre, direccion }', porDefecto: 'sin destino' },
    accion: { descripcion: 'Texto del enlace.', tipo: 'texto', porDefecto: 'sin enlace' },
  },
  ejemplo: { nombre: 'En proceso', datos: {
    estado: 'En proceso',
    titulo: 'Tu cafetera va en camino',
    texto: 'Canjeada el 15 de diciembre por 590 puntos. Llega a más tardar el 24 de diciembre.',
    paso: 'En ruta',
    destino: { nombre: 'Casa', direccion: 'Av. Ejemplo 123, depto. 45, Santiago' },
    accion: 'Tengo un problema',
  } },
  variantes: [
    {
      nombre: 'Cancelado',
      datos: {
        estado: 'Finalizado: cancelado',
        titulo: 'Sartén de 28 cm: canje cancelado',
        texto: 'Se agotó antes de confirmarlo. El 22 de diciembre te devolvimos los 551 puntos.',
        paso: undefined,
        destino: undefined,
        accion: undefined,
      },
    },
    {
      nombre: 'Entregado',
      datos: {
        estado: 'Finalizado: entregado',
        titulo: 'Tus audífonos llegaron',
        texto: 'Entregados el 21 de diciembre. Puedes pedir un cambio hasta el 24.',
        paso: undefined,
        destino: undefined,
      },
    },
  ],
  estados: [
    { nombre: 'En proceso', detalle: 'Con pasos y destino.', situacion: 'listo' },
    { nombre: 'Cancelado', detalle: 'Explica qué pasó y qué se devolvió.', situacion: 'listo' },
    { nombre: 'Entregado', detalle: 'Permite avisar un problema.', situacion: 'listo' },
  ],
  medidas: [['Relleno', '20 px; 8 abajo'], ['Radio', '10 px'], ['Título', 'Familjen Grotesk, 16 px']],
  accesibilidad: ['El estado está escrito, no depende del color.'],
} satisfies Ficha;
