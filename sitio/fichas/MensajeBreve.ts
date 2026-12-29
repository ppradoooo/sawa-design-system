import type { Ficha } from '../tipos';

export default {
  nombre: 'Mensaje breve',
  grupo: 'Avisos',
  funcion: 'mensajeBreve',
  resumen: 'Confirma algo que ya se hizo y desaparece solo.',
  pantallas: ['Mis datos', 'Favoritos'],
  usar: ['Para confirmar acciones chicas: guardar, quitar, cambiar.', 'De a uno: el nuevo reemplaza al anterior.'],
  evitar: [
    'Para errores o para algo que la persona deba leer sí o sí: desaparece.',
    'Para logros: ahí va una celebración.',
  ],
  propiedades: {
    texto: { descripcion: 'Qué pasó, en una frase.', tipo: 'texto', obligatoria: true },
    accion: { descripcion: 'Una acción corta, como «Deshacer».', tipo: 'texto', porDefecto: 'sin acción' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { texto: 'Guardamos tu dirección', accion: '' } },
  variantes: [{ nombre: 'Con acción', datos: { texto: 'Quitaste los audífonos de tus elegidos', accion: 'Deshacer' } }],
  estados: [
    { nombre: 'Sin acción', detalle: 'Se va a los 3,2 segundos.', situacion: 'listo' },
    { nombre: 'Con acción', detalle: 'Se va a los 8 segundos.', situacion: 'listo' },
  ],
  medidas: [
    ['Relleno', '16 x 20 px'],
    ['Radio', '10 px'],
    ['Letra', 'Lato, 16 px'],
    ['Lugar', 'Abajo al centro: a 40 px en web y 104 en celular, sobre el menú'],
  ],
  accesibilidad: ['Se lee en voz alta sin interrumpir.', 'Para mostrarlo usa `mostrarMensaje({ texto })`.'],
} satisfies Ficha;
