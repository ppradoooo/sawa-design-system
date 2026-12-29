import type { Ficha } from '../tipos';

export default {
  nombre: 'Vacío',
  grupo: 'Avisos',
  funcion: 'vacio',
  resumen: 'Explica por qué no hay nada que mostrar y ofrece un paso.',
  pantallas: ['Catálogo sin resultados'],
  usar: [
    'Cuando una búsqueda o un filtro no trae resultados.',
    'Cuando la persona todavía no tiene canjes, avisos o direcciones.',
    'Cuando algo no se pudo cargar.',
  ],
  evitar: ['Dejar la pantalla en blanco.', '«Aún no tienes…»: invita a hacer algo.'],
  propiedades: {
    titulo: { descripcion: 'Qué pasa, en una frase.', tipo: 'texto', obligatoria: true },
    texto: { descripcion: 'Una explicación breve.', tipo: 'texto', porDefecto: 'sin texto' },
    accion: { descripcion: 'El paso que sigue.', tipo: 'texto', porDefecto: 'sin acción' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { titulo: 'No encontramos premios con ese filtro', texto: '', accion: 'Ver todo el catálogo' } },
  variantes: [
    {
      nombre: 'Primera vez',
      datos: {
        titulo: 'Tus canjes aparecerán aquí',
        texto: 'Elige un premio y sigue su camino hasta tu puerta.',
        accion: 'Ver premios',
      },
    },
    { nombre: 'Sin movimientos', datos: { titulo: 'Tienes 0 puntos por ahora', texto: 'Completa un desafío y empieza a sumar.', accion: 'Ver desafíos' } },
    { nombre: 'Sin notificaciones', datos: { titulo: 'No tienes notificaciones', texto: '', accion: '' } },
    { nombre: 'Sin direcciones', datos: { titulo: 'Agrega tu dirección', texto: 'Así sabremos dónde entregar tus premios.', accion: 'Agregar dirección' } },
    {
      nombre: 'No se pudo cargar',
      datos: {
        titulo: 'No pudimos cargar tus premios',
        texto: 'Tus puntos están a salvo. Revisa tu conexión.',
        accion: 'Intentar de nuevo',
      },
    },
  ],
  estados: [
    { nombre: 'Sin resultados', detalle: 'Título y acción.', situacion: 'listo' },
    { nombre: 'Primera vez', detalle: 'Agrega una frase que invita.', situacion: 'listo' },
    { nombre: 'Sin movimientos, notificaciones o direcciones', detalle: 'Dice qué hay y, si se puede hacer algo, lo ofrece.', situacion: 'listo' },
    {
      nombre: 'No se pudo cargar',
      detalle: 'Dice qué pasó y permite intentar de nuevo.',
      situacion: 'listo',
    },
  ],
  medidas: [['Relleno', '24 px arriba y abajo'], ['Título', 'Familjen Grotesk, 16 px'], ['Texto', 'Lato, 16 px']],
  accesibilidad: ['El título es un encabezado: ajusta su nivel según la pantalla.'],
} satisfies Ficha;
