import type { Ficha } from '../tipos';

export default {
  nombre: 'Avatar',
  grupo: 'Base',
  funcion: 'avatar',
  resumen: 'Representa a una persona con sus iniciales.',
  pantallas: ['Ranking', 'Menú', 'Muro'],
  usar: ['Junto al nombre de la persona.'],
  evitar: ['Fotos de la persona: van sus iniciales.'],
  propiedades: {
    iniciales: { descripcion: 'Dos letras.', tipo: 'texto', obligatoria: true },
    tipo: {
      descripcion: 'Normal en listas, menú en la navegación, propio para la persona que mira.',
      tipo: 'opción',
      opciones: ['normal', 'menu', 'propio'],
      porDefecto: 'normal',
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { iniciales: 'FA', tipo: 'normal' } },
  variantes: [
    { nombre: 'En el menú', datos: { iniciales: 'CR', tipo: 'menu' } },
    { nombre: 'Propio', datos: { iniciales: 'Tú', tipo: 'propio' } },
  ],
  estados: [],
  medidas: [['Normal y propio', '40 px'], ['Menú', '44 px'], ['Letra', 'Lato en negrita, 14 px; 16 en el menú']],
  accesibilidad: ['Acompáñalo con el nombre escrito.'],
} satisfies Ficha;
