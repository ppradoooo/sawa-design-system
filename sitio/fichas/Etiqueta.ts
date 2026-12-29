import type { Ficha } from '../tipos';

export default {
  nombre: 'Etiqueta',
  grupo: 'Base',
  funcion: 'etiqueta',
  resumen: 'Clasifica con una o dos palabras.',
  pantallas: ['Detalle de venta', 'Mis datos'],
  usar: ['Para el tipo de desafío o para marcar la dirección principal.'],
  evitar: ['Como botón: no se puede tocar.'],
  propiedades: {
    texto: { descripcion: 'Una o dos palabras.', tipo: 'texto', obligatoria: true },
    chica: { descripcion: 'Versión para ir junto a un texto.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { texto: 'Acumulativo', chica: false } },
  variantes: [{ nombre: 'Chica', datos: { texto: 'Principal', chica: true } }],
  estados: [],
  medidas: [['Relleno', '8 x 12 px; 2 x 8 en la chica'], ['Radio', '8 px'], ['Letra', 'Lato en negrita, 14 px']],
  accesibilidad: ['Es texto común: se lee en orden.'],
} satisfies Ficha;
