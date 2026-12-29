import type { Ficha } from '../tipos';
import { campo } from '../../src/index';
import { conCursor, conFoco } from '../ayuda';

export default {
  nombre: 'Campo de texto',
  grupo: 'Base',
  funcion: 'campo',
  ancho: 412,
  resumen: 'Pide un dato breve.',
  pantallas: ['Dirección nueva', 'Entrar'],
  usar: ['Con la etiqueta arriba, siempre a la vista.', 'Con el error escrito como acción: «Escribe la comuna».'],
  evitar: [
    'Usar el ejemplo como etiqueta: desaparece al escribir.',
    '«Campo inválido» o «Error»: no dicen qué hacer.',
  ],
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
    tipo: {
      descripcion: 'Teclado que se abre en el celular.',
      tipo: 'opción',
      opciones: ['text', 'email', 'tel'],
      porDefecto: 'text',
    },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    id: 'direccion',
    etiqueta: 'Calle y número',
    valor: '',
    ejemplo: 'Ej.: Av. Ejemplo 123',
    tipo: 'text',
    ayuda: '',
    error: '',
    deshabilitado: false,
  } },
  variantes: [{ nombre: 'Con error', datos: { error: 'Escribe la calle y el número.' } }],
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
    { nombre: 'Estados', ancho: 260, piezas: () => [['Vacío', campo({ id: 'e0', etiqueta: 'Calle y número', ejemplo: 'Ej.: Av. Ejemplo 123' })], ['Escrito', campo({ id: 'e1', etiqueta: 'Calle y número', valor: 'Av. Ejemplo 123' })], ['Con el cursor encima', conCursor(campo({ id: 'e2', etiqueta: 'Calle y número', valor: 'Av. Ejemplo 123' }))], ['Foco', conFoco(campo({ id: 'e3', etiqueta: 'Calle y número', valor: 'Av. Ejemplo 123' }))], ['Con ayuda', campo({ id: 'e4', etiqueta: 'Calle y número', ayuda: 'Agrega el número de departamento si tienes.' })], ['Error', campo({ id: 'e5', etiqueta: 'Calle y número', error: 'Escribe la calle y el número.' })], ['Deshabilitado', campo({ id: 'e6', etiqueta: 'Calle y número', valor: 'Av. Ejemplo 123', deshabilitado: true })]] },
  ],
  medidas: [
    ['Alto', '52 px'],
    ['Relleno lateral', '16 px'],
    ['Radio', '8 px'],
    ['Letra', 'Lato, 16 px'],
    ['Espacio con la etiqueta', '8 px'],
    ['Error y ayuda', '14 px, a 8 px del campo'],
  ],
  accesibilidad: [
    'La etiqueta está unida al campo.',
    'El error se lee en voz alta apenas aparece.',
    'El error se entiende por el texto, no solo por el color.',
    'La letra de 16 px evita que el iPhone acerque la pantalla al escribir.',
  ],
} satisfies Ficha;
