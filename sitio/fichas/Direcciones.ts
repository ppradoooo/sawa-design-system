import type { Ficha } from '../tipos';
import { vacio } from '../../src/index';

export default {
  nombre: 'Direcciones',
  grupo: 'Canjes',
  funcion: 'direcciones',
  directo: 'lista',
  ancho: 596,
  resumen: 'Administra dónde se reciben los premios.',
  pantallas: ['Mis datos'],
  usar: ['En el perfil, con una dirección principal.'],
  evitar: ['Más de tres direcciones.'],
  propiedades: {
    lista: {
      descripcion: 'Hasta tres direcciones.',
      tipo: 'datos',
      forma: 'lista de { nombre, direccion, principal }',
      obligatoria: true,
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    lista: [
      { nombre: 'Casa', direccion: 'Av. Ejemplo 123, depto. 45, Santiago', principal: true },
      { nombre: 'Trabajo', direccion: 'Calle Muestra 456, oficina 8, Providencia' },
    ],
  } },
  estados: [
    { nombre: 'Principal', detalle: 'Lleva la etiqueta «Principal».', situacion: 'listo' },
    { nombre: 'Otra', detalle: 'Permite usarla como principal.', situacion: 'listo' },
    { nombre: 'Sin direcciones', detalle: 'Invita a agregar la primera dirección. Usa el componente Vacío.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Sin direcciones', ancho: 440, piezas: () => [['Usa el componente Vacío', vacio({ titulo: 'Agrega tu dirección', texto: 'Así sabremos dónde entregar tus premios.', accion: 'Agregar dirección' })]] },
  ],
  medidas: [['Relleno', '16 px'], ['Espacio', '8 px'], ['Radio', '10 px'], ['Dirección', 'Lato en negrita, 16 px']],
  accesibilidad: ['«Editar» se repite: agrega el nombre de la dirección a la etiqueta si hay más de una.'],
} satisfies Ficha;
