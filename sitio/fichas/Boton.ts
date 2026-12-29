import type { Ficha } from '../tipos';
import { boton } from '../../src/index';
import { conCursor, conFoco, conPresion } from '../ayuda';

export default {
  nombre: 'Botón',
  grupo: 'Base',
  funcion: 'boton',
  resumen: 'Inicia una acción importante, como canjear o continuar. Hay tres niveles: principal, con borde y de texto, que tiene su propia página.',
  pantallas: ['Inicio', 'Confirmar', 'Entrar', 'Persona nueva'],
  usar: [
    'Principal: para la acción más importante de un bloque, una sola vez.',
    'Con borde: para la segunda opción, junto al principal.',
    'De texto: para todo lo demás. Míralo en Botón de texto.',
    'Con un verbo: Canjear ahora, Ver cómo lograrlo.',
  ],
  evitar: [
    'Dos botones principales en el mismo bloque.',
    'Deshabilitarlo sin explicar qué falta. Mejor déjalo activo y muestra el error al tocarlo.',
    'Emojis o mayúsculas sostenidas en el texto.',
  ],
  propiedades: {
    texto: { descripcion: 'Lo que dice el botón.', tipo: 'texto', obligatoria: true },
    tipo: {
      descripcion: 'Principal es azul; borde es la segunda opción.',
      tipo: 'opción',
      opciones: ['principal', 'borde'],
      porDefecto: 'principal',
    },
    tamano: {
      descripcion: 'Alto según el lugar.',
      tipo: 'opción',
      opciones: ['compacto', 'normal', 'grande'],
      porDefecto: 'normal',
    },
    ancho: { descripcion: 'Ocupa todo el ancho disponible.', tipo: 'sí o no', porDefecto: 'no' },
    deshabilitado: { descripcion: 'No se puede tocar.', tipo: 'sí o no', porDefecto: 'no' },
    cargando: {
      descripcion: 'Muestra un círculo que gira y evita tocarlo dos veces.',
      tipo: 'sí o no',
      porDefecto: 'no',
    },
    icono: { descripcion: 'Ícono al final del texto.', tipo: 'ícono', porDefecto: 'sin ícono' },
    etiqueta: {
      descripcion: 'Texto para lectores de pantalla, si el botón necesita más contexto.',
      tipo: 'texto',
      porDefecto: 'el mismo texto',
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    texto: 'Ver cómo lograrlo',
    tipo: 'principal',
    tamano: 'normal',
    ancho: false,
    deshabilitado: false,
    cargando: false,
  } },
  variantes: [
    { nombre: 'Compacto con ícono', datos: { texto: 'Canjear', tamano: 'compacto', icono: 'canjear' } },
    {
      nombre: 'Grande, a todo el ancho',
      datos: { texto: 'Canjear y enviar a Casa', tamano: 'grande', ancho: true },
    },
  ],
  estados: [
    { nombre: 'Normal', detalle: 'Fondo azul, o blanco con borde.', situacion: 'listo' },
    {
      nombre: 'Con el cursor encima',
      detalle: 'Principal: azul más oscuro. Con borde: fondo celeste.',
      situacion: 'listo',
    },
    { nombre: 'Presionado', detalle: 'Un tono más fuerte que con el cursor encima.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Deshabilitado', detalle: 'Fondo gris y texto suave. No se puede tocar.', situacion: 'listo' },
    {
      nombre: 'Cargando',
      detalle: 'Círculo que gira y texto en curso, como «Canjeando».',
      situacion: 'listo',
    },
  ],
  muestras: [
    { nombre: 'Estados del principal', ancho: 200, piezas: () => [['Principal, normal', boton({ texto: 'Canjear ahora' })], ['Con el cursor encima', conCursor(boton({ texto: 'Canjear ahora' }))], ['Presionado', conPresion(boton({ texto: 'Canjear ahora' }))], ['Foco', conFoco(boton({ texto: 'Canjear ahora' }))], ['Deshabilitado', boton({ texto: 'Canjear ahora', deshabilitado: true })], ['Cargando', boton({ texto: 'Canjeando', cargando: true })]] },
    { nombre: 'Estados con borde', ancho: 200, piezas: () => [['Con borde, normal', boton({ texto: 'Canjear ahora', tipo: 'borde' })], ['Con el cursor encima', conCursor(boton({ texto: 'Canjear ahora', tipo: 'borde' }))], ['Presionado', conPresion(boton({ texto: 'Canjear ahora', tipo: 'borde' }))], ['Foco', conFoco(boton({ texto: 'Canjear ahora', tipo: 'borde' }))], ['Deshabilitado', boton({ texto: 'Canjear ahora', tipo: 'borde', deshabilitado: true })], ['Cargando', boton({ texto: 'Canjeando', tipo: 'borde', cargando: true })]] },
  ],
  medidas: [
    ['Alto compacto', '40 px a la vista, 44 para tocar. En la tarjeta de producto'],
    ['Alto normal', '44 px, en banners y tarjetas'],
    ['Alto grande', '52 px, en ventanas y en el ingreso'],
    ['Relleno lateral', '12, 16 o 24 px según el alto'],
    ['Radio', '8 px'],
    ['Letra', 'Lato en negrita, 16 px; 14 en el compacto'],
  ],
  accesibilidad: [
    'Es un `button` real: funciona con teclado.',
    'Mientras carga usa `aria-busy`: cambia también el texto, para que se entienda sin ver el círculo.',
    'El texto cumple contraste en todos sus estados, en claro y oscuro.',
  ],
} satisfies Ficha;
