import type { Ficha } from '../tipos';
import { alerta } from '../../src/index';

export default {
  nombre: 'Alerta',
  grupo: 'Avisos',
  funcion: 'alerta',
  ancho: 560,
  resumen: 'Explica algo importante dentro de la página, junto a lo que afecta.',
  pantallas: ['Cualquier pantalla'],
  usar: [
    'Cuando la persona debe saberlo antes de seguir.',
    'Arriba del contenido que afecta.',
    'En un problema: di qué pasó y qué puede hacer.',
  ],
  evitar: [
    'Más de una a la vez en la misma pantalla.',
    'Para confirmar una acción chica: ahí va el mensaje breve.',
    'Para el error de un campo: va bajo el campo.',
  ],
  propiedades: {
    tipo: {
      descripcion: 'Qué clase de aviso es. Cambia el ícono y el color.',
      tipo: 'opción',
      opciones: ['informacion', 'listo', 'advertencia', 'problema'],
      porDefecto: 'informacion',
    },
    titulo: { descripcion: 'Qué pasa, en una frase.', tipo: 'texto', obligatoria: true },
    texto: { descripcion: 'Qué significa o qué se resolvió.', tipo: 'texto', porDefecto: 'sin texto' },
    accion: { descripcion: 'El paso que sigue.', tipo: 'texto', porDefecto: 'sin acción' },
    cerrar: { descripcion: 'Permite cerrarla.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Información', datos: {
    tipo: 'informacion',
    titulo: 'Tus puntos están en revisión',
    texto: 'Se cargan los primeros días hábiles de enero.',
    accion: '',
    cerrar: false,
  } },
  variantes: [
    {
      nombre: 'Listo',
      datos: {
        tipo: 'listo',
        titulo: 'Tu dirección quedó guardada',
        texto: 'La usaremos en tus próximos canjes.',
        cerrar: true,
      },
    },
    {
      nombre: 'Advertencia',
      datos: {
        tipo: 'advertencia',
        titulo: 'A tu desafío le quedan 2 días',
        texto: 'Con $6.000.000 más sumas 700 puntos.',
        accion: 'Ver cómo lograrlo',
      },
    },
    {
      nombre: 'Problema',
      datos: {
        tipo: 'problema',
        titulo: 'No pudimos enviar tu hervidor',
        texto: 'Se agotó. Ya te devolvimos los 368 puntos.',
        accion: 'Elegir otro',
      },
    },
  ],
  estados: [
    { nombre: 'Información', detalle: 'Celeste.', situacion: 'listo' },
    { nombre: 'Listo', detalle: 'Verde, con visto bueno.', situacion: 'listo' },
    { nombre: 'Advertencia', detalle: 'Amarillo, con triángulo.', situacion: 'listo' },
    { nombre: 'Problema', detalle: 'Rojo, con signo de exclamación.', situacion: 'listo' },
    { nombre: 'Con botón cerrar', detalle: 'Desaparece al cerrarla.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 320, piezas: () => [['Información', alerta({ titulo: 'Tus puntos están en revisión', texto: 'Se cargan en enero.' })], ['Listo', alerta({ tipo: 'listo', titulo: 'Tu dirección quedó guardada', cerrar: true })], ['Advertencia', alerta({ tipo: 'advertencia', titulo: 'A tu desafío le quedan 2 días', texto: 'Con $6.000.000 más sumas 700 puntos.' })], ['Problema', alerta({ tipo: 'problema', titulo: 'No pudimos enviar tu hervidor', texto: 'Ya te devolvimos los 368 puntos.', accion: 'Elegir otro' })]] },
  ],
  medidas: [
    ['Relleno', '16 px'],
    ['Espacio', '12 px'],
    ['Ícono', '24 px'],
    ['Radio', '10 px'],
    ['Letra', 'Lato, 16 px; título en negrita'],
  ],
  accesibilidad: [
    'El problema se lee de inmediato; los otros, sin interrumpir.',
    'El tipo se entiende por el ícono y el texto, no solo por el color.',
  ],
} satisfies Ficha;
