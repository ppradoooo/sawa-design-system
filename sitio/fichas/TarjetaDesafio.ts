import type { Ficha } from '../tipos';
import { tarjetaDesafio } from '../../src/index';
import { conCursor } from '../ayuda';

export default {
  nombre: 'Tarjeta de desafío',
  grupo: 'Desafíos',
  funcion: 'tarjetaDesafio',
  ancho: 620,
  resumen: 'Resume un desafío activo y lleva a su detalle.',
  pantallas: ['Inicio'],
  usar: ['Para los desafíos que no están en el banner.'],
  evitar: ['Mostrar solo un porcentaje: di cuánto lleva.'],
  propiedades: {
    titulo: { descripcion: 'Qué hay que lograr.', tipo: 'texto', obligatoria: true },
    puntos: { descripcion: 'Puntos que suma.', tipo: 'número', obligatoria: true },
    datos: { descripcion: 'Avance y plazo.', tipo: 'datos', forma: 'dos textos', obligatoria: true },
    clientes: {
      descripcion: 'Muestra puntos por cliente.',
      tipo: 'datos',
      forma: '{ hechos, total }',
      porDefecto: 'sin puntos',
    },
    avance: { descripcion: 'Muestra barra, de 0 a 100. Se usa si no hay clientes.', tipo: 'número', porDefecto: '0' },
    accion: { descripcion: 'Texto del enlace.', tipo: 'texto', porDefecto: 'Cómo lograrlo' },
    foto: {
      descripcion: 'Foto con `url`.',
      tipo: 'datos',
      forma: '{ url, recortada? }',
      porDefecto: 'sin foto',
    },
  },
  ejemplo: { nombre: 'Por clientes', datos: {
    titulo: 'Activa 2 clientes más',
    puntos: 250,
    datos: ['5 de 7 clientes', 'Quedan 11 días'],
    clientes: { hechos: 5, total: 7 },
    accion: 'Cómo lograrlo',
  } },
  variantes: [
    {
      nombre: 'Por avance',
      datos: {
        titulo: 'Lleguen al 95% en equipo',
        puntos: 600,
        datos: ['Van en 72%', 'Quedan 4 días'],
        clientes: undefined,
        avance: 76,
      },
    },
    { nombre: 'Celular', datos: {}, celular: true, alto: 220 },
  ],
  estados: [
    { nombre: 'Normal', detalle: 'Borde de 1 px.', situacion: 'listo' },
    { nombre: 'Con el cursor encima', detalle: 'Aparece una sombra.', situacion: 'listo' },
    { nombre: 'Cumplido', detalle: 'Falta diseñarlo.', situacion: 'por hacer' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 400, piezas: () => [['Normal', tarjetaDesafio({ titulo: 'Activa 2 clientes', puntos: 250, datos: ['5 de 7', '11 días'], clientes: { hechos: 5, total: 7 } })], ['Con el cursor encima', conCursor(tarjetaDesafio({ titulo: 'Activa 2 clientes', puntos: 250, datos: ['5 de 7', '11 días'], clientes: { hechos: 5, total: 7 } }))]] },
  ],
  medidas: [
    ['Alto mínimo', '168 px; 158 en celular'],
    ['Foto', '190 px de ancho; 104 en celular'],
    ['Relleno', '16 x 24 px; 16 en celular'],
    ['Radio', '10 px'],
    ['Título', 'Familjen Grotesk en negrita, 20 px; 16 en celular'],
  ],
  accesibilidad: ['El avance está escrito, además del dibujo.'],
} satisfies Ficha;
