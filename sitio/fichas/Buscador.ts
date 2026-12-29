import type { Ficha } from '../tipos';
import { buscador } from '../../src/index';
import { conFoco } from '../ayuda';

export default {
  nombre: 'Buscador',
  grupo: 'Base',
  funcion: 'buscador',
  resumen: 'Encuentra un premio por nombre o categoría.',
  pantallas: ['Catálogo'],
  usar: ['En listas largas, junto a los filtros.'],
  evitar: ['En listas de menos de diez elementos.'],
  propiedades: {
    id: { descripcion: 'Único en la página.', tipo: 'texto', obligatoria: true },
    etiqueta: { descripcion: 'Nombre para lectores de pantalla.', tipo: 'texto', obligatoria: true },
    ejemplo: { descripcion: 'Ayuda dentro del campo.', tipo: 'texto', obligatoria: true },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { id: 'buscar', etiqueta: 'Buscar un premio', ejemplo: 'Buscar un premio o categoría' } },
  estados: [
    { nombre: 'Vacío', detalle: 'Muestra el ejemplo.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Sin resultados', detalle: 'Usa el componente Vacío.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 260, piezas: () => [['Vacío', buscador({ id: 'e1', etiqueta: 'Buscar', ejemplo: 'Buscar un premio' })], ['Foco', conFoco(buscador({ id: 'e2', etiqueta: 'Buscar', ejemplo: 'Buscar un premio' }))]] },
  ],
  medidas: [['Alto', '52 px'], ['Ancho máximo', '340 px'], ['Ícono', '20 px, a 16 px del borde'], ['Radio', '8 px']],
  accesibilidad: ['La etiqueta no se ve, pero se lee en voz alta.'],
} satisfies Ficha;
