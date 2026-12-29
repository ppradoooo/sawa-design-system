import type { Ficha } from '../tipos';

export default {
  nombre: 'Escalera',
  grupo: 'Ranking',
  funcion: 'escalera',
  ancho: 596,
  resumen: 'Muestra de un vistazo el lugar de la persona en su equipo.',
  pantallas: ['Inicio', 'Desafíos'],
  usar: ['En grupos de hasta siete personas.'],
  evitar: ['Mostrarla si el cliente desactivó el ranking.'],
  propiedades: {
    lugar: { descripcion: 'Lugar de la persona.', tipo: 'número', minimo: 1, maximo: 7, obligatoria: true },
    total: { descripcion: 'Personas en el grupo. Diseñada para siete.', tipo: 'número', obligatoria: true },
    avance: {
      descripcion: 'Porcentaje de la persona, para lectores de pantalla.',
      tipo: 'número',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { lugar: 3, total: 7, avance: 83 } },
  variantes: [{ nombre: 'Primer lugar', datos: { lugar: 1, avance: 93 } }],
  estados: [
    { nombre: 'En camino', detalle: 'La persona va más ancha y en azul.', situacion: 'listo' },
    { nombre: 'Primer lugar', detalle: 'La persona queda al final, arriba.', situacion: 'listo' },
  ],
  medidas: [
    ['Alto total', '196 px'],
    ['Primer escalón', '36 px; cada uno sube 16'],
    ['Espacio', '8 px'],
    ['Radio', '8 px, solo arriba'],
    ['Letra', 'Familjen Grotesk en negrita, 16 px; 24 en el propio'],
  ],
  accesibilidad: ['Se lee como una frase: «Vas 3.º de 7, con 83%».'],
} satisfies Ficha;
