import type { Ficha } from '../tipos';
import { botonTexto } from '../../src/index';
import { conCursor, conFoco, conPresion } from '../ayuda';

export default {
  nombre: 'Botón de texto',
  grupo: 'Base',
  funcion: 'botonTexto',
  resumen: 'La acción de menor peso. Es el botón más usado de la plataforma.',
  pantallas: ['Inicio', 'Catálogo', 'Mis puntos', 'Notificaciones', 'Bienvenida', 'ventanas'],
  usar: [
    'Normal: para lo que complementa al principal, como «Ver todo» o «Seguir juntando».',
    'Con flecha: para entrar al detalle de un desafío.',
    'Discreto: para lo que casi nadie necesita, como «Omitir» o «Quitar».',
    'Volver: arriba a la izquierda, con el nombre de la pantalla anterior.',
  ],
  evitar: [
    'Usarlo para la acción más importante.',
    'Más de dos juntos.',
    '«Haz clic aquí»: el texto dice qué pasará.',
  ],
  propiedades: {
    texto: { descripcion: 'Lo que dice el botón.', tipo: 'texto', obligatoria: true },
    forma: {
      descripcion: 'Normal va subrayado. Flecha lleva a un detalle. Discreto es gris. Volver regresa.',
      tipo: 'opción',
      opciones: ['normal', 'flecha', 'discreto', 'volver'],
      porDefecto: 'normal',
    },
    deshabilitado: { descripcion: 'No se puede tocar.', tipo: 'sí o no', porDefecto: 'no' },
    etiqueta: {
      descripcion: 'Texto para lectores de pantalla, si se repite en la pantalla.',
      tipo: 'texto',
      porDefecto: 'el mismo texto',
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { texto: 'Seguir mi canje', forma: 'normal', deshabilitado: false } },
  variantes: [
    { nombre: 'Con flecha', datos: { texto: 'Cómo lograrlo', forma: 'flecha' } },
    { nombre: 'Discreto', datos: { texto: 'Omitir', forma: 'discreto' } },
    { nombre: 'Volver', datos: { texto: 'Desafíos', forma: 'volver' } },
  ],
  estados: [
    { nombre: 'Normal', detalle: 'Azul y subrayado.', situacion: 'listo' },
    { nombre: 'Con el cursor encima', detalle: 'Cambia a naranja de texto.', situacion: 'listo' },
    { nombre: 'Presionado', detalle: 'Naranja, con subrayado más grueso.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Deshabilitado', detalle: 'Gris, sin subrayado.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 200, piezas: () => [['Normal', botonTexto({ texto: 'Ver todo' })], ['Con el cursor encima', conCursor(botonTexto({ texto: 'Ver todo' }))], ['Presionado', conPresion(botonTexto({ texto: 'Ver todo' }))], ['Foco', conFoco(botonTexto({ texto: 'Ver todo' }))], ['Deshabilitado', botonTexto({ texto: 'Ver todo', deshabilitado: true })]] },
  ],
  medidas: [
    ['Alto para tocar', '44 px'],
    ['Letra', 'Lato en negrita, 16 px. Discreto y volver, sin negrita'],
    ['Subrayado', 'Separado 4 px. Con flecha, 6 px y línea de 2'],
    ['Ícono', 'Flecha de 20 px; volver de 24'],
  ],
  accesibilidad: [
    'Se distingue por el subrayado, no solo por el color.',
    'Si abre otra dirección, usa una etiqueta `a` con la misma clase.',
  ],
} satisfies Ficha;
