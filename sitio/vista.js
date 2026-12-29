// Página aislada: muestra una pieza con el ancho de un celular, o una ventana abierta.
import './estilos-base.js';
import { abrirVentana, iniciar } from '../src/index';

iniciar(document);
document.body.className = 'd-aislada';
const lugar = document.querySelector('#vista');
addEventListener('message', ({ source, data }) => {
  if (source !== parent || data?.tipo !== 'pintar') return;
  document.documentElement.dataset.tema = data.tema;
  lugar.innerHTML = data.html;
  if (data.ventana) abrirVentana(data.ventana);
  requestAnimationFrame(medir);
});
/** Avisa cuánto mide la pieza, para que el marco no deje espacio en blanco. */
const medir = () => {
  const todo = [...lugar.querySelectorAll('*')], ventana = lugar.querySelector('dialog[open]');
  if (!ventana && todo.some((e) => getComputedStyle(e).position === 'fixed')) return;
  const alto = ventana ? ventana.offsetHeight + ventana.scrollHeight - ventana.clientHeight + 96
    : Math.max(0, ...todo.map((e) => e.getBoundingClientRect().bottom + scrollY)) + 16;
  if (alto > 16) parent.postMessage({ tipo: 'alto', alto: Math.ceil(alto / 2) * 2 }, '*');
};
new ResizeObserver(medir).observe(lugar);
addEventListener('load', medir, true);
addEventListener('click', () => setTimeout(medir, 50));
document.fonts.ready.then(medir);
parent.postMessage({ tipo: 'lista' }, '*');
