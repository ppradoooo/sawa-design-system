import type { Ficha } from '../tipos';

export default {
  nombre: 'Publicación',
  grupo: 'Avisos',
  funcion: 'publicacion',
  ancho: 388,
  resumen: 'Comparte una novedad del equipo en el muro.',
  pantallas: ['Muro'],
  usar: ['Dos por fila en web, una en celular.'],
  evitar: ['Señalar a quien va último.'],
  propiedades: {
    fecha: { descripcion: 'Cuándo se publicó.', tipo: 'texto', obligatoria: true },
    titulo: { descripcion: 'Qué pasó.', tipo: 'texto', obligatoria: true },
    texto: { descripcion: 'Una frase.', tipo: 'texto', obligatoria: true },
    meGusta: { descripcion: 'Cantidad.', tipo: 'número', obligatoria: true },
    comentarios: { descripcion: 'Cantidad.', tipo: 'número', obligatoria: true },
    accion: { descripcion: 'Texto del enlace.', tipo: 'texto', porDefecto: 'sin enlace' },
    foto: {
      descripcion: 'Foto con `url`.',
      tipo: 'datos',
      forma: '{ url, recortada? }',
      porDefecto: 'sin foto',
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    fecha: '15 dic',
    titulo: 'El equipo superó el 70% de la meta',
    texto: 'Siete personas empujando el mismo resultado.',
    meGusta: 24,
    comentarios: 7,
    accion: 'Ver el desafío',
  } },
  estados: [
    { nombre: 'Normal', detalle: 'Corazón en línea.', situacion: 'listo' },
    { nombre: 'Con «me gusta»', detalle: 'Corazón naranja relleno.', situacion: 'listo' },
    { nombre: 'Comentarios abiertos', detalle: 'Falta diseñarlo.', situacion: 'por hacer' },
  ],
  medidas: [
    ['Foto', '230 px de alto'],
    ['Relleno', '16 x 20 px'],
    ['Radio', '14 px'],
    ['Título', 'Familjen Grotesk, 20 px'],
  ],
  accesibilidad: ['«Me gusta» dice cuántos hay y si está marcado.', 'Falta sumar uno al número cuando se marca.'],
} satisfies Ficha;
