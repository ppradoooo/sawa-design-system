import type { Ficha } from '../tipos';
import { puntosClientes } from '../../src/index';

export default {
  nombre: 'Avance por clientes',
  grupo: 'Base',
  funcion: 'puntosClientes',
  resumen: 'Un punto por cliente: muestra cuántos van y cuántos quedan.',
  pantallas: ['Inicio', 'Detalle de clientes'],
  usar: ['Cuando el desafío se cuenta de a uno, hasta diez.'],
  evitar: ['Con más de diez: ahí va la barra.'],
  propiedades: {
    hechos: { descripcion: 'Clientes logrados.', tipo: 'número', minimo: 0, maximo: 10, obligatoria: true },
    total: { descripcion: 'Clientes del desafío.', tipo: 'número', minimo: 1, maximo: 10, obligatoria: true },
  },
  ejemplo: { nombre: 'Ejemplo', datos: { hechos: 5, total: 7 } },
  estados: [
    { nombre: 'En camino', detalle: 'Algunos puntos llenos.', situacion: 'listo' },
    { nombre: 'Completo', detalle: 'Todos llenos.', situacion: 'listo' },
    { nombre: 'Sin avance', detalle: 'Todos vacíos.', situacion: 'listo' },
  ],
  muestras: [
    { nombre: 'Estados', ancho: 200, piezas: () => [['Sin avance', puntosClientes({ hechos: 0, total: 7 })], ['En camino', puntosClientes({ hechos: 5, total: 7 })], ['Completo', puntosClientes({ hechos: 7, total: 7 })]] },
  ],
  medidas: [['Punto', '18 px'], ['Espacio', '8 px'], ['Borde', '2 px']],
  accesibilidad: ['Es decorativo: acompáñalo con «5 de 7 clientes».'],
} satisfies Ficha;
