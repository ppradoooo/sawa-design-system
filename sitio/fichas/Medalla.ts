import type { Ficha } from '../tipos';
import { tarjetaMedalla } from '../../src/index';

export default {
  nombre: 'Medalla',
  grupo: 'Logros',
  funcion: 'tarjetaMedalla',
  ancho: 302,
  resumen: 'Reconoce un logro con hechos.',
  pantallas: ['Mis logros', 'Muro'],
  usar: ['Cuatro por fila en web, una por fila en celular.'],
  evitar: ['Frases vacías como «¡Eres increíble!»: di qué logró.'],
  propiedades: {
    nombre: { descripcion: 'Nombre del logro.', tipo: 'texto', obligatoria: true },
    texto: { descripcion: 'Por qué la ganó o cómo ganarla.', tipo: 'texto', obligatoria: true },
    fecha: { descripcion: 'Cuándo la ganó.', tipo: 'texto', porDefecto: 'vacío' },
    dibujo: {
      descripcion: 'Dibujo de la medalla.',
      tipo: 'opción',
      opciones: ['medalla-primer-desafio', 'medalla-primer-premio', 'medalla-primer-cliente'],
      obligatoria: true,
    },
    porGanar: { descripcion: 'Atenuada, con un enlace para saber cómo ganarla.', tipo: 'sí o no', porDefecto: 'no' },
  },
  ejemplo: { nombre: 'Ejemplo', datos: {
    nombre: 'Primer desafío',
    texto: 'Cumpliste el primero.',
    fecha: '15 de octubre',
    dibujo: 'medalla-primer-desafio',
    porGanar: false,
  } },
  estados: [
    { nombre: 'Ganada', detalle: 'Borde continuo y fecha.', situacion: 'listo' },
    { nombre: 'Por ganar', detalle: 'Borde cortado, medalla al 45% y enlace.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 260, piezas: () => [['Ganada', tarjetaMedalla({ nombre: 'Primer premio', texto: 'Tu primer canje.', fecha: '14 de diciembre', dibujo: 'medalla-primer-premio' })], ['Por ganar', tarjetaMedalla({ nombre: 'Constancia', texto: 'Cumple diciembre y la ganas.', dibujo: 'medalla-primer-desafio', porGanar: true })]] },
  ],
  medidas: [['Relleno', '20 px'], ['Medalla', '84 px'], ['Radio', '10 px'], ['Nombre', 'Lato en negrita, 16 px']],
  accesibilidad: ['El nombre va escrito: el dibujo es decorativo.'],
} satisfies Ficha;
