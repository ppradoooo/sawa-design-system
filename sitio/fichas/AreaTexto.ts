import type { Ficha } from '../tipos';
import { areaTexto } from '../../src/index';
import { conCursor, conFoco } from '../ayuda';

export default {
  nombre: 'Área de texto',
  grupo: 'Base',
  funcion: 'areaTexto',
  ancho: 412,
  resumen: 'Pide una respuesta más larga.',
  pantallas: ['Novedades', 'al enviar una idea'],
  usar: ['Para comentarios, ideas o contar un problema.'],
  evitar: ['Para datos cortos: ahí va el campo de texto.'],
  propiedades: {
    id: { descripcion: 'Une la etiqueta con el campo. Único en la página.', tipo: 'texto', obligatoria: true },
    etiqueta: { descripcion: 'Nombre del dato, siempre visible.', tipo: 'texto', obligatoria: true },
    valor: { descripcion: 'Lo ya escrito.', tipo: 'texto', porDefecto: 'vacío' },
    ejemplo: { descripcion: 'Ayuda dentro del campo.', tipo: 'texto', porDefecto: 'vacío' },
    ayuda: { descripcion: 'Explicación debajo del campo.', tipo: 'texto', porDefecto: 'sin ayuda' },
    error: {
      descripcion: 'Qué debe hacer la persona. Reemplaza a la ayuda.',
      tipo: 'texto',
      porDefecto: 'sin error',
    },
    deshabilitado: { descripcion: 'No se puede escribir.', tipo: 'sí o no', porDefecto: 'no' },
    lineas: { descripcion: 'Alto inicial en líneas.', tipo: 'número', porDefecto: '2' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    id: 'idea',
    etiqueta: 'Tu idea',
    ejemplo: 'Me gustaría…',
    lineas: 2,
    ayuda: '',
    error: '',
    deshabilitado: false,
  } },
  estados: [
    { nombre: 'Vacío', detalle: 'Muestra el ejemplo.', situacion: 'listo' },
    { nombre: 'Escrito', detalle: 'Muestra lo que puso la persona.', situacion: 'listo' },
    { nombre: 'Con el cursor encima', detalle: 'Borde azul.', situacion: 'listo' },
    {
      nombre: 'Foco',
      detalle: 'Borde de 2 px separado 2 px, con el color foco. Se ve en claro y oscuro.',
      situacion: 'listo',
    },
    { nombre: 'Con ayuda', detalle: 'Texto suave debajo.', situacion: 'listo' },
    {
      nombre: 'Error',
      detalle: 'Mensaje naranja en negrita debajo. El borde naranja es propuesta.',
      situacion: 'listo',
    },
    { nombre: 'Deshabilitado', detalle: 'Fondo gris, sin borde.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 260, piezas: () => [['Vacío', areaTexto({ id: 'e0', etiqueta: 'Calle y número', ejemplo: 'Ej.: Av. Ejemplo 123' })], ['Escrito', areaTexto({ id: 'e1', etiqueta: 'Calle y número', valor: 'Av. Ejemplo 123' })], ['Con el cursor encima', conCursor(areaTexto({ id: 'e2', etiqueta: 'Calle y número', valor: 'Av. Ejemplo 123' }))], ['Foco', conFoco(areaTexto({ id: 'e3', etiqueta: 'Calle y número', valor: 'Av. Ejemplo 123' }))], ['Con ayuda', areaTexto({ id: 'e4', etiqueta: 'Calle y número', ayuda: 'Agrega el número de departamento si tienes.' })], ['Error', areaTexto({ id: 'e5', etiqueta: 'Calle y número', error: 'Escribe la calle y el número.' })], ['Deshabilitado', areaTexto({ id: 'e6', etiqueta: 'Calle y número', valor: 'Av. Ejemplo 123', deshabilitado: true })]] },
  ],
  medidas: [['Alto', '2 líneas al partir'], ['Relleno', '12 x 16 px'], ['Radio', '8 px'], ['Letra', 'Lato, 16 px']],
  accesibilidad: [
    'La etiqueta está unida al campo.',
    'El error se lee en voz alta apenas aparece.',
    'El error se entiende por el texto, no solo por el color.',
    'La letra de 16 px evita que el iPhone acerque la pantalla al escribir.',
  ],
} satisfies Ficha;
