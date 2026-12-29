import type { Ficha } from '../tipos';

export default {
  nombre: 'Celebración',
  grupo: 'Ventanas',
  funcion: 'celebracion',
  ventana: true,
  resumen: 'Celebra un logro importante.',
  pantallas: ['Cumplió un desafío', 'Le alcanza un elegido', 'Llegó su premio'],
  usar: ['Una sola vez por logro.'],
  evitar: ['Más de una celebración seguida.', 'Para avisos comunes: ahí va una notificación.'],
  propiedades: {
    id: { descripcion: 'Único. Sirve para abrirla.', tipo: 'texto', obligatoria: true },
    destacado: { descripcion: 'Primera línea, en negrita.', tipo: 'texto', obligatoria: true },
    titulo: { descripcion: 'Segunda línea.', tipo: 'texto', obligatoria: true },
    texto: { descripcion: 'Qué logró y qué sigue.', tipo: 'texto', obligatoria: true },
    puntos: { descripcion: 'Cifra grande.', tipo: 'número', porDefecto: 'sin cifra' },
    foto: {
      descripcion: 'Foto del premio, si no hay cifra.',
      tipo: 'datos',
      forma: '{ url, recortada? }',
      porDefecto: 'sin foto',
    },
    accion: { descripcion: 'Botón principal.', tipo: 'texto', obligatoria: true },
    salida: { descripcion: 'Enlace para cerrar.', tipo: 'texto', obligatoria: true },
  },
  ejemplo: { nombre: 'Con puntos', datos: {
    id: 'v-desafio',
    destacado: '¡Felicidades!',
    titulo: 'Cumpliste tu desafío',
    texto: 'Activaste 7 clientes. Tus puntos pasan a revisión y se cargan los primeros días hábiles de enero.',
    puntos: 250,
    accion: 'Ver mi desafío',
    salida: 'Seguir en Inicio',
  } },
  variantes: [
    {
      nombre: 'Con premio',
      datos: {
        id: 'v-premio',
        titulo: 'Ya te alcanza para tus audífonos',
        texto: 'Cuesta 640 puntos y te quedarían 607.',
        puntos: undefined,
        accion: 'Canjear ahora',
        salida: 'Seguir juntando',
        foto: { url: 'fotos/audifonos-recortada.webp', recortada: true },
      },
    },
    { nombre: 'Celular', datos: { id: 'v-celular' }, celular: true, alto: 720 },
  ],
  estados: [
    { nombre: 'Con puntos', detalle: 'Cifra grande.', situacion: 'listo' },
    { nombre: 'Con premio', detalle: 'Foto del premio.', situacion: 'listo' },
    { nombre: 'Confeti que cae', detalle: 'Falta construirlo.', situacion: 'por hacer' },
  ],
  medidas: [
    ['Ancho', '500 px; todo el ancho en celular'],
    ['Cabecera', '190 px; 170 en celular'],
    ['Radio', '14 px; en celular, solo arriba'],
    ['Cifra', 'Familjen Grotesk en negrita, 92 px'],
    ['Título', 'Familjen Grotesk, 32 px; 28 en celular'],
  ],
  accesibilidad: ['Usa `dialog`: el teclado queda dentro y se cierra con Escape.', 'Se abre con `abrirVentana(id)`.'],
} satisfies Ficha;
