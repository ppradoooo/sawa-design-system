import React, { useState } from 'react';
import { banner, barraCelular, boton, botonTexto, coloresMarca, contraste, cssMarca, listaRanking, menuWeb, saludo, tarjetaProducto } from '../src/index';
import { BloqueCodigo } from './bloques.jsx';

const EJEMPLOS = [['Amarillo', '#FFC400', '#0F5C63'], ['Rojo', '#D7263D', '#2B2D42'], ['Verde', '#00A651', '#0B3D2E'], ['Celeste', '#7FD1E8', '#0B4F6C'], ['Morado', '#6A1B9A', '#F2994A'], ['Gris', '#8A8A8A', '#BBBBBB']];
const uno = (n) => n.toFixed(1).replace('.', ',');
const tono = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), M = Math.max(r, g, b), d = M - Math.min(r, g, b);
  if (d < 60) return -1;
  return ((M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360;
};
const notasDe = (principal, acento, c) => {
  const t = tono(principal), notas = [], cual = (v) => (v === c.accion ? 'el color principal' : 'el azul oscuro del texto');
  if (c.accion !== principal) notas.push(`Oscureció un poco el color principal, a ${c.accion}, para que el texto se lea.`);
  if (c['sobre-accion'] !== '#FFFFFF') notas.push('Puso texto oscuro sobre el color principal.');
  if (c['accion-borde'] !== c.accion) notas.push('Agregó un borde a los botones, para separarlos del blanco.');
  if (c['accion-texto'] !== acento) notas.push(`El acento es muy claro para textos: los enlaces usan ${cual(c['accion-texto'])}.`);
  if (c['naranja-claro'] !== acento) notas.push(`Las barras usan ${cual(c['naranja-claro'])}, para que se vean.`);
  if (t >= 0 && (t < 18 || t > 342)) notas.push('Se parece al rojo de los problemas. Las alertas llevan siempre ícono y texto.');
  if (t > 40 && t < 62) notas.push('Se parece al amarillo de advertencia. Las alertas llevan siempre ícono y texto.');
  if (t > 90 && t < 165) notas.push('Se parece al verde de listo. Las alertas llevan siempre ícono y texto.');
  return notas.length ? notas : ['Nada: los dos colores funcionan como vienen.'];
};
const Elegir = ({ titulo, opciones, valor, alElegir }) => <fieldset><legend>{titulo}</legend><div className="d-elegir">{opciones.map(([nombre, v, color]) => <button type="button" key={nombre} aria-pressed={valor === v} onClick={() => alElegir(v)}>{color && <i style={{ background: color }} />}{nombre}</button>)}</div></fieldset>;

export const Probador = () => {
  const [principal, setPrincipal] = useState('#FFC400'), [acento, setAcento] = useState('#0F5C63');
  const [fondo, setFondo] = useState('blanco'), [modo, setModo] = useState('claro');
  const colores = coloresMarca({ principal, acento }), c = colores[modo], css = cssMarca('nombre', { principal, acento });
  const variables = Object.fromEntries(Object.entries(c).map(([k, v]) => [`--sw-color-${k}`, v]));
  const enlaceEn = modo === 'claro' ? '#D9E9F6' : '#27435F', pista = modo === 'claro' ? '#E1E7ED' : '#30445A', tarjeta = modo === 'claro' ? '#FFFFFF' : '#17263A';
  const medidas = [['Texto del botón', contraste(c['sobre-accion'], c.accion), '4,5'], ['Enlaces', contraste(c['accion-texto'], enlaceEn), '4,5'], ['Barras de avance', contraste(c['naranja-claro'], pista), '3'], ['Borde del botón', contraste(c['accion-borde'], tarjeta), '3']];
  const html = `${menuWeb({ activa: 'Inicio', cliente: 'Cliente', puntos: 547, sinLeer: 2, persona: 'Camila Rojas', iniciales: 'CR', fondo })}<div class="d-probador__pantalla">${
    saludo({ nombre: 'Camila', mensaje: 'Tu cafetera va en camino.', accion: 'Seguir mi canje', resumen: '1 medalla', ultima: 'Primer desafío', medallas: [{ nombre: 'Primer desafío', dibujo: 'medalla-primer-desafio' }] })}${
    banner({ tipo: 'premio', antetitulo: 'Premio ganado', titulo: '🎉', destacado: '¡Lo lograste!', segundaLinea: 'Ya te alcanza', detalle: 'Cuesta 368 puntos.', accion: 'Canjear ahora', foto: { url: './fotos/hervidor-banner.webp' } })}<div class="d-probador__fila">${
    tarjetaProducto({ nombre: 'Audífonos', categoria: 'Tecnología', puntos: 640, nota: '4,7', avance: 85, favorito: true, foto: { url: './fotos/audifonos.webp' } })}<div>${barraCelular({ activa: 'Inicio' })}<p>${boton({ texto: 'Canjear' })}${boton({ texto: 'Editar', tipo: 'borde' })}${botonTexto({ texto: 'Ver todo' })}</p>${
    listaRanking([{ nombre: 'Paula Ríos', iniciales: 'PR', avance: 88 }, { nombre: 'Tú', iniciales: 'Tú', avance: 83, propia: true }])}</div></div></div>`;
  return <>
    <div className="d-probador">
      <div className="d-probador__controles">
        <label><input type="color" value={principal} onChange={(e) => setPrincipal(e.target.value.toUpperCase())} /><span><strong>Color principal</strong><br />{principal}</span></label>
        <label><input type="color" value={acento} onChange={(e) => setAcento(e.target.value.toUpperCase())} /><span><strong>Color de acento</strong><br />{acento}</span></label>
        <Elegir titulo="Fondo del menú web" opciones={[['Blanco', 'blanco'], ['De la marca', 'marca']]} valor={fondo} alElegir={setFondo} />
        <Elegir titulo="Modo" opciones={[['Claro', 'claro'], ['Oscuro', 'oscuro']]} valor={modo} alElegir={setModo} />
      </div>
      <Elegir titulo="O parte de un ejemplo" opciones={EJEMPLOS.map(([n, p, a]) => [n, p + a, p])} valor={principal + acento} alElegir={(v) => { setPrincipal(v.slice(0, 7)); setAcento(v.slice(7)); }} />
      <div className="d-probador__vista" data-tema={modo} style={variables} dangerouslySetInnerHTML={{ __html: html }} />
      <div className="d-probador__resultado">
        <div><h3>Contraste</h3><dl>{medidas.map(([n, v, m]) => <div key={n}><dt>{n}</dt><dd><strong>{uno(v)}</strong> mínimo {m}</dd></div>)}</dl></div>
        <div aria-live="polite"><h3>Qué hizo el sistema</h3><ul>{notasDe(principal, acento, colores.claro).map((t) => <li key={t}>{t}</li>)}</ul></div>
      </div>
    </div>
    <BloqueCodigo titulo="CSS de este cliente" lenguaje="css" codigo={css} />
  </>;
};
