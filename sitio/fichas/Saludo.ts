import type { Ficha } from '../tipos';

export default {
  nombre: 'Saludo',
  grupo: 'Navegación',
  funcion: 'saludo',
  resumen: 'Recibe a la persona y le cuenta lo último que pasó.',
  pantallas: ['Inicio'],
  usar: ['Al comienzo de Inicio.', 'Con una sola idea en el mensaje.'],
  evitar: ['Reproches por no haber entrado.', 'Usar «hoy» o «ayer»: va la fecha.'],
  propiedades: {
    nombre: { descripcion: 'Nombre de la persona.', tipo: 'texto', obligatoria: true },
    mensaje: { descripcion: 'Lo último que pasó, en una frase.', tipo: 'texto', obligatoria: true },
    accion: { descripcion: 'Enlace después del mensaje.', tipo: 'texto', porDefecto: 'sin enlace' },
    medallas: {
      descripcion: 'Medallas ganadas, con nombre y dibujo.',
      tipo: 'datos',
      forma: 'lista de { nombre, dibujo }',
      porDefecto: 'sin medallas',
    },
    resumen: { descripcion: 'Cuántos logros tiene.', tipo: 'texto', porDefecto: 'vacío' },
    ultima: { descripcion: 'La medalla más reciente.', tipo: 'texto', porDefecto: 'vacío' },
  },
  ejemplo: { nombre: 'Con logros', datos: {
    nombre: 'Camila',
    mensaje: 'Tu cafetera va en camino. Ve eligiendo la taza.',
    accion: 'Seguir mi canje',
    resumen: '3 medallas y 2 premios',
    ultima: 'Primer cliente',
    medallas: [
      { nombre: 'Primer desafío', dibujo: 'medalla-primer-desafio' },
      { nombre: 'Primer premio', dibujo: 'medalla-primer-premio' },
      { nombre: 'Primer cliente', dibujo: 'medalla-primer-cliente' },
    ],
  } },
  variantes: [
    {
      nombre: 'Persona nueva',
      datos: { nombre: 'Daniela', mensaje: 'Tus ventas se convierten en premios.', accion: undefined, medallas: [] },
    },
    { nombre: 'Celular', datos: { resumen: '3 medallas', ultima: '2 premios' }, celular: true, alto: 210 },
  ],
  estados: [
    { nombre: 'Con logros', detalle: 'Muestra medallas a la derecha.', situacion: 'listo' },
    { nombre: 'Persona nueva', detalle: 'Solo saludo y mensaje.', situacion: 'listo' },
  ],
  medidas: [
    ['Alto web', '112 px'],
    ['Relleno', '16 x 24 px; 16 en celular'],
    ['Medallas', '68 px; 44 en celular'],
    ['Letra del saludo', 'Familjen Grotesk en negrita, 32 px; 28 en celular'],
    ['Letra del mensaje', 'Lato, 16 px'],
  ],
  accesibilidad: [
    'El saludo es el título principal de la página.',
    'Cada medalla tiene su nombre para lectores de pantalla.',
  ],
} satisfies Ficha;
