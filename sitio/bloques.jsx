import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import tokens from '../src/tokens/tokens.json';
import { iconos, ilustraciones } from '../src/tokens/dibujos';
import { boton, botonIcono, botonTexto, campo, contraste, filtros } from '../src/index';

/** Modo claro u oscuro de las muestras. Se cambia en la barra de arriba. */
export const Tema = createContext('claro');
const quitarLlaves = (t) => String(t).replace(/\{\w+\.([\w-]+)\}/g, '$1');

/* ---------- Copiar ---------- */
const useCopiar = (texto) => {
  const [listo, setListo] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); setListo(true); setTimeout(() => setListo(false), 1400); } catch { /* el navegador no lo permite */ }
  };
  return [listo, copiar];
};
export const Copiar = ({ texto, children }) => {
  const [listo, copiar] = useCopiar(texto);
  return <button type="button" className="d-copiar" onClick={copiar} title={`Copiar ${texto}`}><code>{children ?? texto}</code><span aria-live="polite">{listo ? 'Copiado' : 'Copiar'}</span></button>;
};
export const BotonCopiar = ({ texto, children, secundario, enlace, etiqueta }) => {
  const [listo, copiar] = useCopiar(texto);
  return <button type="button" className={enlace ? 'd-enlace' : secundario ? 'd-boton d-boton--borde' : 'd-boton'} onClick={copiar} aria-live="polite" aria-label={etiqueta && !listo ? etiqueta : undefined}>{listo ? 'Copiado' : children}</button>;
};

/** Trae el archivo para la IA cuando se abre la página, para copiarlo entero. */
export const CopiarArchivoIA = () => {
  const [texto, setTexto] = useState('');
  useEffect(() => { import('../sawa-design-system-ia.json?raw').then((m) => setTexto(m.default)); }, []);
  return <div className="d-todo">{texto && <BotonCopiar texto={texto}>Copiar el archivo completo</BotonCopiar>}<p>Pégalo en un archivo nuevo llamado <code>sawa-design-system-ia.json</code>. Pesa {texto ? Math.round(texto.length / 1024) : '…'} KB.</p></div>;
};

/* ---------- Código con color ---------- */
const REGLAS = {
  html: /(<!--[\s\S]*?-->)|(<\/?[\w-]+|\/?>)|("[^"]*")/g,
  css: /(\/\*[\s\S]*?\*\/)|(--[\w-]+|@[\w-]+)|('[^']*'|#[0-9A-Fa-f]{3,8}\b)/g,
  ts: /(\/\/[^\n]*)|\b(import|from|const|true|false|undefined)\b|('(?:[^'\\]|\\.)*'|`[^`]*`)/g,
};
export const Codigo = ({ lenguaje = 'ts', children }) => {
  const texto = String(children).trimEnd(), partes = [];
  let i = 0;
  for (const m of texto.matchAll(REGLAS[lenguaje] ?? REGLAS.ts)) {
    if (m.index > i) partes.push(texto.slice(i, m.index));
    partes.push(<span key={m.index} className={m[1] ? 'd-nota' : m[2] ? 'd-clave' : 'd-valor'}>{m[0]}</span>);
    i = m.index + m[0].length;
  }
  return <pre className="d-pre" tabIndex={0}><code>{partes}{texto.slice(i)}</code></pre>;
};
export const BloqueCodigo = ({ titulo, lenguaje, codigo, secundario }) => <div className="d-codigo">
  <div className="d-codigo__cabeza"><strong>{titulo}</strong><BotonCopiar texto={codigo} secundario={secundario}>{secundario ? `Solo ${titulo}` : `Copiar ${titulo}`}</BotonCopiar></div>
  <Codigo lenguaje={lenguaje}>{codigo}</Codigo>
</div>;

/* ---------- Muestras ---------- */
export const Html = ({ html, ...resto }) => <div {...resto} dangerouslySetInnerHTML={{ __html: html }} />;
/** Pieza dentro de la página, o aislada si es una ventana o se mira en celular. */
export const Muestra = ({ html, titulo, ancho, celular, ventana, alto = 640 }) => {
  const tema = useContext(Tema), marco = useRef(null), [medido, setMedido] = useState(0);
  const aislada = celular || ventana;
  useEffect(() => {
    if (!aislada) return undefined;
    const pintar = () => marco.current?.contentWindow?.postMessage({ tipo: 'pintar', html, tema, ventana }, '*');
    const alLlegar = (e) => { if (e.source === marco.current?.contentWindow && e.data?.tipo === 'lista') pintar(); if (e.source === marco.current?.contentWindow && e.data?.tipo === 'alto') setMedido(e.data.alto); };
    addEventListener('message', alLlegar);
    pintar();
    const caja = marco.current?.parentElement;
    if (caja) caja.scrollLeft = (caja.scrollWidth - caja.clientWidth) / 2;
    return () => removeEventListener('message', alLlegar);
  }, [aislada, html, tema, ventana]);
  if (aislada) return <div className="d-marco" tabIndex={celular ? undefined : 0} role={celular ? undefined : 'group'} aria-label={celular ? undefined : `${titulo}, ancho web`} style={{ maxWidth: celular ? 392 : undefined }}><iframe ref={marco} title={titulo} src="./vista.html" style={{ minWidth: celular ? undefined : 768, height: medido || alto }} /></div>;
  return <div className="d-muestra" data-tema={tema}><Html html={html} style={ancho ? { maxWidth: ancho } : undefined} /></div>;
};

export const Tabla = ({ columnas, filas }) => (
  <div className="d-tabla" tabIndex={0} role="group" aria-label={`Tabla: ${columnas.join(', ')}`}><table><thead><tr>{columnas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
    <tbody>{filas.map((f, i) => <tr key={i}>{f.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
);
const enPantallas = (e) => e.$extensions.pantallas;

/* ---------- Color ---------- */
export const Colores = ({ nombres }) => (
  <div className="d-colores">{nombres.map((n) => {
    const c = tokens.color[n], { claro, oscuro } = c.$extensions.modo;
    return <div className="d-color" key={n}>
      <div className="d-color__muestra"><span style={{ background: claro }} /><span style={{ background: oscuro }} /></div>
      <div className="d-color__texto"><strong>{n}</strong><p>{c.$description}.</p><p className="d-suave">Se usa en: {enPantallas(c)}</p></div>
      <div className="d-color__valores"><span>Claro <code>{claro}</code></span><span>Oscuro <code>{oscuro}</code></span><Copiar texto={`var(--sw-color-${n})`} /></div>
    </div>;
  })}</div>
);
export const Contrastes = ({ pares }) => (
  <Tabla columnas={['Texto', 'Fondo', 'Claro', 'Oscuro']} filas={pares.map(([t, f]) => [t, f, ...['claro', 'oscuro'].map((m) => {
    const a = tokens.color[t].$extensions.modo[m], b = tokens.color[f].$extensions.modo[m], r = contraste(a, b);
    return <span className="d-par"><i style={{ background: b, color: a }}>Aa</i>{r.toFixed(1).replace('.', ',')} · {r >= 4.5 ? 'Cumple' : 'No sirve para texto'}</span>;
  })])} />
);
export const Degradados = () => (
  <div className="d-grilla d-grilla--ancha">{Object.entries(tokens.degradado).map(([n, v]) => (
    <div key={n}><div className="d-doble"><span style={{ backgroundColor: tokens.color['banner-fondo'].$extensions.modo.claro, backgroundImage: v.$extensions.modo.claro }} /><span style={{ backgroundColor: tokens.color['banner-fondo'].$extensions.modo.oscuro, backgroundImage: v.$extensions.modo.oscuro }} /></div>
      <strong>{n}</strong><p>{v.$description}. {enPantallas(v)}.</p><Copiar texto={`var(--sw-degradado-${n})`} /></div>
  ))}</div>
);

/* ---------- Letra ---------- */
export const Estilos = ({ grupo }) => (
  <div className="d-letras">{grupo.map(([n, muestra]) => {
    const e = tokens.letra.estilos[n], v = e.$value, { tamano, interlineado, entreLetras } = e.$extensions;
    return <div className="d-letra" key={n}>
      <div className="d-letra__muestra" style={{ fontFamily: v.fontFamily, fontSize: tamano.web, fontWeight: v.fontWeight, lineHeight: v.lineHeight, letterSpacing: v.letterSpacing }}>{muestra}</div>
      <div className="d-letra__datos"><div><strong>{n}</strong><p>{e.$description}.</p><p className="d-suave">Se usa en: {enPantallas(e)}</p></div>
        <Tabla columnas={['Dónde', 'Tamaño', 'Interlineado', 'Entre letras', 'Peso']} filas={[['Web', tamano.web, interlineado.web, entreLetras.web, v.fontWeight], ['Celular', tamano.celular, interlineado.celular, entreLetras.celular, v.fontWeight]]} />
        <Copiar texto={`sw-texto-${n}`} /></div>
    </div>;
  })}</div>
);

/* ---------- Medidas ---------- */
export const Espacios = () => (
  <Tabla columnas={['Medida', 'Muestra', 'Cuándo usarlo', 'Se usa en', 'Código']} filas={Object.entries(tokens.espacio).map(([n, v]) => [
    <strong>{v.$value}</strong>, <span className="d-espacio" style={{ width: v.$value }} />, v.$description, enPantallas(v), <Copiar texto={`var(--sw-espacio-${n})`} />])} />
);
export const Radios = () => (
  <div className="d-grilla">{Object.entries(tokens.radio).map(([n, v]) => (
    <div key={n}><div className="d-radio" style={{ borderRadius: v.$value }}>{n === 'circulo' ? 'Completo' : v.$value}</div><strong>{n}</strong><p>{v.$description}.</p><Copiar texto={`var(--sw-radio-${n})`} /></div>
  ))}</div>
);
const ACENTOS = { boton: 'botón', opcion: 'opción', menu: 'menú', escalon: 'escalón', pestana: 'pestaña', desafio: 'desafío', desafios: 'desafíos', tamano: 'tamaño', notificacion: 'notificación', linea: 'línea' };
const nombre = (s) => { const t = s.replaceAll('-', ' ').replace(/[a-z]+/g, (p) => ACENTOS[p] ?? p); return t[0].toUpperCase() + t.slice(1); };
export const RadioPorElemento = () => <Tabla columnas={['Elemento', 'Muestra', 'Radio']} filas={Object.entries(tokens.bordes.radioPorElemento).map(([e, r]) => [nombre(e), <span className="d-mini" style={{ borderRadius: r }} />, r === '1000px' ? 'Completo' : r])} />;
export const Grosores = () => <Tabla columnas={['Elemento', 'Muestra', 'Borde']} filas={Object.entries(tokens.bordes.grosor).map(([e, g]) => [nombre(e), <span className="d-linea" style={{ borderTop: g.split(', ')[0].replace(/\{color\.([\w-]+)\}/, 'var(--sw-color-$1)') }} />, quitarLlaves(g).replace('solid', 'continuo').replace('dashed', 'cortado')])} />;
export const Sombras = () => (
  <div className="d-grilla d-grilla--aire">{Object.entries(tokens.sombra).map(([n, v]) => (
    <div key={n}><div className="d-sombra" style={{ boxShadow: v.$value }} /><strong>{n}</strong><p>{v.$description}.</p><code className="d-suave">{v.$value}</code><Copiar texto={`var(--sw-sombra-${n})`} /></div>
  ))}</div>
);

/* ---------- Dibujos ---------- */
export const Iconos = () => <div className="d-iconos">{Object.entries(iconos).map(([n, svg]) => <div key={n}><span dangerouslySetInnerHTML={{ __html: svg }} /><Copiar texto={`icono('${n}')`}>{n}</Copiar></div>)}</div>;
export const Ilustraciones = () => <div className="d-grilla">{Object.entries(ilustraciones).map(([n, svg]) => <div key={n}><div className="d-ilustracion" dangerouslySetInnerHTML={{ __html: svg }} /><Copiar texto={`ilustracion('${n}')`}>{n}</Copiar></div>)}</div>;
export const ListaDe = ({ datos }) => <Tabla columnas={['Aspecto', 'Regla']} filas={Object.entries(datos).map(([k, v]) => [nombre(k.replace(/[A-Z]/g, (c) => ` ${c.toLowerCase()}`)), quitarLlaves(Array.isArray(v) ? v.join(', ') : v)])} />;
export const Fotos = ({ lista, ancha }) => <div className={ancha ? 'd-fotos d-fotos--ancha' : 'd-fotos'}>{lista.map(([archivo, texto]) => <figure key={archivo}><img src={`./fotos/${archivo}.webp`} alt="" /><figcaption>{texto}</figcaption></figure>)}</div>;

/* ---------- Estados ---------- */
const texto = 'Canjear';
const PIEZAS = [
  ['Botón principal', (x) => boton({ texto, ...x })],
  ['Botón con borde', (x) => boton({ texto, tipo: 'borde', ...x })],
  ['Botón de texto', (x) => botonTexto({ texto, deshabilitado: x.deshabilitado })],
  ['Botón de ícono', (x) => botonIcono({ icono: 'cerrar', etiqueta: 'Cerrar', deshabilitado: x.deshabilitado })],
  ['Filtro elegido', (x) => filtros({ etiqueta: 'Ejemplo', opciones: ['Todos'], deshabilitado: x.deshabilitado })],
  ['Filtro sin elegir', (x) => filtros({ etiqueta: 'Ejemplo', opciones: ['Todos'], elegida: 1, deshabilitado: x.deshabilitado })],
];
export const MatrizEstados = () => [['claro', 'Modo claro'], ['oscuro', 'Modo oscuro']].map(([tema, titulo]) => (
  <React.Fragment key={tema}><h2>{titulo}</h2><div className="d-matriz" data-tema={tema} tabIndex={0} role="group" aria-label={`Estados en ${titulo.toLowerCase()}`}><table>
    <thead><tr>{['Pieza', 'Normal', 'Cursor encima', 'Presionado', 'Foco', 'Deshabilitado', 'Cargando'].map((e) => <th key={e} scope="col">{e}</th>)}</tr></thead>
    <tbody>{PIEZAS.map(([n, f], i) => <tr key={n}><th scope="row">{n}</th>
      <td><Html html={f({})} /></td>{['encima', 'presion', 'foco'].map((s) => <td key={s}><Html className={`sw-simula-${s}`} html={f({})} /></td>)}<td><Html html={f({ deshabilitado: true })} /></td>
      <td>{i < 2 ? <Html html={f({ texto: 'Canjeando', cargando: true })} /> : 'No aplica'}</td></tr>)}</tbody></table></div></React.Fragment>
));
export const CamposEstados = () => (
  <div className="d-estados" style={{ '--ancho': '260px' }}>
    <Html html={campo({ id: 'm1', etiqueta: 'Comuna', ejemplo: 'Ej.: Providencia' })} />
    <Html className="sw-simula-foco" html={campo({ id: 'm2', etiqueta: 'Comuna', valor: 'Providencia' })} />
    <Html html={campo({ id: 'm3', etiqueta: 'Comuna', error: 'Escribe la comuna.' })} />
    <Html html={campo({ id: 'm4', etiqueta: 'Comuna', valor: 'Providencia', deshabilitado: true })} />
  </div>
);
