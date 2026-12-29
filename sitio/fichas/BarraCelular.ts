import type { Ficha } from '../tipos';

export default {
  nombre: 'Barra celular',
  grupo: 'Navegación',
  funcion: 'barraCelular',
  directo: 'seccion',
  ancho: 358,
  resumen: 'Lleva a las secciones en el celular.',
  pantallas: ['Inicio', 'en celular'],
  usar: ['Fija abajo, en todas las pantallas de celular.'],
  evitar: ['Más de cuatro opciones.', 'Usarla en computador.'],
  propiedades: {
    seccion: {
      descripcion: 'Sección activa: Inicio, Desafíos, Premios o Novedades.',
      tipo: 'datos',
      forma: '{ activa }',
      porDefecto: 'Inicio',
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { seccion: { activa: 'Inicio' } } },
  variantes: [{ nombre: 'En Premios', datos: { seccion: { activa: 'Premios' } } }],
  estados: [
    { nombre: 'Opción activa', detalle: 'Fondo blanco, texto azul en negrita.', situacion: 'listo' },
    { nombre: 'Opción normal', detalle: 'Texto celeste sobre azul.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
  ],
  medidas: [
    ['Tamaño', '358 x 68 px'],
    ['Opción', '52 px de alto'],
    ['Ícono', '24 px'],
    ['Radio', '14 px'],
    ['Letra', 'Lato, 14 px'],
  ],
  accesibilidad: ['La sección actual se marca con `aria-current`.'],
} satisfies Ficha;
