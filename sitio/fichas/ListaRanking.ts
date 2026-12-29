import type { Ficha } from '../tipos';

export default {
  nombre: 'Lista',
  grupo: 'Ranking',
  funcion: 'listaRanking',
  directo: 'personas',
  ancho: 596,
  resumen: 'Compara el avance de todo el equipo.',
  pantallas: ['Ranking', 'Detalle de venta'],
  usar: ['En la ventana de ranking y en el detalle del desafío.'],
  evitar: ['Mostrar montos de venta de otras personas: solo porcentajes.'],
  propiedades: {
    personas: {
      descripcion: 'En orden, de primero a último.',
      tipo: 'datos',
      forma: 'lista de { nombre, iniciales, avance, propia }',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    personas: [
      { nombre: 'Felipe Araya', iniciales: 'FA', avance: 91 },
      { nombre: 'Paula Ríos', iniciales: 'PR', avance: 88 },
      { nombre: 'Tú', iniciales: 'Tú', avance: 83, propia: true },
      { nombre: 'Diego Paredes', iniciales: 'DP', avance: 76 },
    ],
  } },
  estados: [
    {
      nombre: 'Fila propia',
      detalle: 'Fondo celeste, nombre en negrita y barra naranja.',
      situacion: 'listo',
    },
    { nombre: 'Otras filas', detalle: 'Barra azul grisácea.', situacion: 'listo' },
  ],
  medidas: [
    ['Alto mínimo de la fila', '56 px'],
    ['Relleno lateral', '16 px'],
    ['Avatar', '40 px'],
    ['Barra', '6 px'],
    ['Letra', 'Lato, 16 px'],
  ],
  accesibilidad: ['Es una lista numerada y las medallas también dicen el lugar.'],
} satisfies Ficha;
