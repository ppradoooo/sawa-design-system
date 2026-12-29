import React, { useContext, useMemo, useState } from 'react';
import tokens from '../src/tokens/tokens.json';
import { iconos } from '../src/tokens/dibujos';
import { cssDe, htmlDe } from './codigo';
import { coloresDe, htmlDeFicha } from './colores.js';
import { BloqueCodigo, BotonCopiar, Codigo, Copiar, Html, Muestra, Tabla, Tema } from './bloques.jsx';

/** Escribe los datos como TypeScript. */
const literal = (v, s = '') => {
  if (typeof v === 'string') return `'${v.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
  if (Array.isArray(v)) return v.every((x) => typeof x !== 'object') ? `[${v.map((x) => literal(x)).join(', ')}]` : `[\n${v.map((x) => `${s}  ${literal(x, `${s}  `)},`).join('\n')}\n${s}]`;
  if (v && typeof v === 'object') {
    const p = Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => `${k}: ${literal(x, `${s}  `)}`), linea = `{ ${p.join(', ')} }`;
    return linea.length < 74 && !linea.includes('\n') ? linea : `{\n${p.map((x) => `${s}  ${x},`).join('\n')}\n${s}}`;
  }
  return String(v);
};
const dibujar = (ficha, datos) => { try { return htmlDeFicha(ficha, datos); } catch { return ''; } };

/* ---------- Modifica ---------- */
const Datos = ({ id, valor, cambiar }) => {
  const [texto, setTexto] = useState(() => (valor === undefined ? '' : JSON.stringify(valor, null, 2))), [mal, setMal] = useState(false);
  const alEscribir = (t) => {
    setTexto(t);
    if (!t.trim()) { setMal(false); cambiar(undefined); return; }
    try { cambiar(JSON.parse(t)); setMal(false); } catch { setMal(true); }
  };
  return <><textarea id={id} rows={Math.min(10, texto.split('\n').length)} spellCheck={false} value={texto} aria-invalid={mal} aria-describedby={mal ? `${id}-mal` : undefined} onChange={(e) => alEscribir(e.target.value)} />{mal && <p id={`${id}-mal`} className="d-mal">Revisa las comillas y las comas: así no se puede leer.</p>}</>;
};
const Control = ({ id, p, valor, cambiar }) => {
  if (p.tipo === 'sí o no') return <div className="d-elegir" role="group" aria-labelledby={`${id}-n`}>{[['No', false], ['Sí', true]].map(([n, v]) => <button type="button" key={n} aria-pressed={!!valor === v} onClick={() => cambiar(v)}>{n}</button>)}</div>;
  if (p.tipo === 'opción' && p.opciones.length < 5) return <div className="d-elegir" role="group" aria-labelledby={`${id}-n`}>{p.opciones.map((o) => <button type="button" key={o} aria-pressed={(valor ?? p.porDefecto) === o} onClick={() => cambiar(o)}>{o}</button>)}</div>;
  if (p.tipo === 'opción' || p.tipo === 'ícono') return <select id={id} value={valor ?? ''} onChange={(e) => cambiar(e.target.value || undefined)}>{!p.obligatoria && <option value="">{p.porDefecto}</option>}{(p.opciones ?? Object.keys(iconos)).map((o) => <option key={o}>{o}</option>)}</select>;
  if (p.tipo === 'número' && p.maximo) return <div className="d-rango"><input id={id} type="range" min={p.minimo ?? 0} max={p.maximo} value={valor ?? 0} onChange={(e) => cambiar(Number(e.target.value))} /><output htmlFor={id}>{valor ?? 0} de {p.maximo}</output></div>;
  if (p.tipo === 'número') return <input id={id} type="number" min={p.minimo} max={p.maximo} value={valor ?? ''} onChange={(e) => cambiar(e.target.value === '' ? undefined : Number(e.target.value))} />;
  if (p.tipo === 'datos') return <Datos id={id} valor={valor} cambiar={cambiar} />;
  return <input id={id} type="text" value={valor ?? ''} onChange={(e) => cambiar(e.target.value || (p.obligatoria ? '' : undefined))} />;
};
const Propiedades = ({ ficha, datos, setDatos, vuelta, cambio, restablecer }) => (
  <div className="d-controles"><table><thead><tr><th scope="col">Nombre</th><th scope="col">Descripción</th><th scope="col">Por defecto</th><th scope="col"><span>Control</span>{cambio && <button type="button" className="d-enlace" onClick={restablecer}>Restablecer</button>}</th></tr></thead>
    <tbody>{Object.entries(ficha.propiedades).map(([k, p]) => {
      const id = `${ficha.funcion}-${k}`, suelto = p.tipo === 'sí o no' || (p.tipo === 'opción' && p.opciones.length < 5);
      return <tr key={`${k}-${vuelta}`}>
        <th scope="row">{suelto ? <span id={`${id}-n`}>{k}</span> : <label htmlFor={id}>{k}</label>}</th>
        <td>{conCodigo(p.descripcion)}<code className="d-tipo">{p.forma ?? p.tipo}</code></td>
        <td>{!p.obligatoria && <span className="d-solo-celular">Por defecto</span>}<code className="d-tipo">{p.obligatoria ? 'obligatorio' : p.porDefecto}</code></td>
        <td><Control id={id} p={p} valor={datos[k]} cambiar={(v) => setDatos((d) => ({ ...d, [k]: v }))} /></td>
      </tr>;
    })}</tbody></table></div>
);

/* ---------- Copia el código ---------- */
const Codigos = ({ ficha, datos }) => {
  const [modo, setModo] = useState('html'), crudo = dibujar(ficha, datos);
  const { html, css } = useMemo(() => (crudo ? { html: htmlDe(crudo), css: cssDe(crudo) } : { html: '', css: '' }), [crudo]);
  const vivo = /data-sw=/.test(html), dato = ficha.directo ? datos[ficha.directo] : datos;
  const ts = [
    `import { ${[ficha.funcion, ficha.ventana && 'abrirVentana', vivo && 'iniciar'].filter(Boolean).join(', ')} } from '@sawa/design-system';`,
    "import '@sawa/design-system/estilos.css';", '',
    `const html = ${ficha.funcion}(${dato && Object.values(dato).some((x) => x !== undefined) ? literal(dato) : ''});`,
    "document.querySelector('#lugar').innerHTML = html;",
    vivo && 'iniciar(); // una sola vez por página',
    ficha.ventana && `abrirVentana('${datos.id}');`,
  ].filter((l) => l !== false && l !== undefined).join('\n');
  return <>
    <div className="d-elegir d-elegir--junto" role="group" aria-label="Tipo de código">{[['html', 'HTML y CSS'], ['ts', 'TypeScript']].map(([k, n]) => <button type="button" key={k} aria-pressed={modo === k} onClick={() => setModo(k)}>{n}</button>)}</div>
    {modo === 'html' ? <>
      <div className="d-todo"><BotonCopiar texto={`<style>\n${css}\n</style>\n\n${html}`}>Copiar todo</BotonCopiar><p>HTML y CSS juntos, para probar la pieza. En un proyecto, carga <code>estilos.css</code> una sola vez y copia solo el HTML.</p></div>
      <BloqueCodigo titulo="HTML" lenguaje="html" codigo={html} secundario />
      <BloqueCodigo titulo="CSS" lenguaje="css" codigo={css} secundario />
      {ficha.ventana && <p className="d-suave">Para abrir la ventana: <code>{`document.getElementById('${datos.id}').showModal()`}</code></p>}
      {vivo && <p className="d-suave">El HTML muestra la pieza como está ahora. Lo que pasa al tocarla se programa aparte, o viene listo en TypeScript.</p>}
    </> : <BloqueCodigo titulo="TypeScript" lenguaje="ts" codigo={ts} />}
  </>;
};

const SITUACION = { listo: ['d-listo', 'Listo'], 'por aprobar': ['d-aprobar', 'Por aprobar'], 'por hacer': ['d-hacer', 'Por hacer'] };
const Lista = ({ titulo, textos, no }) => <div className={no ? 'd-uso--no' : ''}><h3>{titulo}</h3><ul>{textos.map((t) => <li key={t}>{t}</li>)}</ul></div>;
/** Convierte `código` en etiqueta de código. */
const conCodigo = (t) => t.split('`').map((x, i) => (i % 2 ? <code key={i}>{x}</code> : x));
const VerCodigo = ({ html }) => {
  const [abierto, setAbierto] = useState(false), codigo = useMemo(() => htmlDe(html), [html]);
  return <div className="d-ver"><div><button type="button" className="d-enlace" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>{abierto ? 'Ocultar código' : 'Ver código'}</button><BotonCopiar texto={codigo} enlace>Copiar HTML</BotonCopiar></div>{abierto && <Codigo lenguaje="html">{codigo}</Codigo>}</div>;
};
const datosDe = (ficha, v) => (v ? { ...ficha.ejemplo.datos, ...v.datos } : ficha.ejemplo.datos);
const Variante = ({ ficha, v, celular }) => {
  const datos = datosDe(ficha, v), html = dibujar(ficha, datos);
  return <section className="d-variante"><h3>{v.nombre}</h3><Muestra html={html} titulo={`${ficha.nombre}: ${v.nombre}`} ancho={ficha.ancho} celular={celular || v.celular} ventana={ficha.ventana && datos.id} alto={v.alto} /><VerCodigo html={html} /></section>;
};
const Piezas = ({ m }) => <div className="d-muestra" data-tema={useContext(Tema)}><div className="d-estados" style={{ '--ancho': `${m.ancho}px` }}>{m.piezas().map(([n, h]) => <div key={n}><small>{n}</small><Html html={h} />
  {h.includes('sw-simula-') ? <p className="d-solo">Automático: viene en el CSS</p> : <BotonCopiar texto={htmlDe(h)} enlace etiqueta={`Copiar HTML: ${n}`}>Copiar HTML</BotonCopiar>}</div>)}</div></div>;

/** Propiedades (cerradas al inicio) y código. La muestra va arriba, o dentro de «Modifica» si arriba están las variantes. */
const Taller = ({ ficha, inicial, titulo, celular, dentro }) => {
  const [datos, setDatos] = useState(inicial), [vuelta, setVuelta] = useState(0), [abierto, setAbierto] = useState(false);
  const muestra = <Muestra html={dibujar(ficha, datos)} titulo={titulo} ancho={ficha.ancho} celular={celular} ventana={ficha.ventana && datos.id} alto={ficha.ventana ? 680 : 480} />;
  return <>
    {!dentro && muestra}

    {Object.keys(ficha.propiedades).length > 0 && <>
      <h2 id="modifica" className="d-plegable"><button type="button" aria-expanded={abierto} aria-controls="modifica-panel" onClick={() => setAbierto(!abierto)}>Modifica (opcional)<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></button></h2>
      <div id="modifica-panel" hidden={!abierto}>{abierto && <>
        <p>Estas son las propiedades del componente: los datos que recibe, como su texto o su tamaño. Cambia un valor en la columna <strong>Control</strong> y mira el resultado arriba.</p>
        {dentro && muestra}
        <Propiedades ficha={ficha} datos={datos} setDatos={setDatos} vuelta={vuelta} cambio={datos !== inicial} restablecer={() => { setDatos(inicial); setVuelta((n) => n + 1); }} /></>}</div>
    </>}

    <h2 id="codigo">Copia el código</h2>
    <p>{datos === inicial ? 'Si modificas algo, el código cambia solo.' : 'Ya incluye lo que modificaste.'}</p>
    <Codigos ficha={ficha} datos={datos} />
  </>;
};

/** Una variante sola, con sus propiedades y su código. */
export const PaginaVariante = ({ ficha, variante, muestra, celular }) => {
  const inicial = useMemo(() => datosDe(ficha, variante), [ficha, variante]);
  return <>
    <p className="d-grupo">{ficha.nombre}</p>
    <h1>{(variante ?? muestra).nombre}</h1>
    {muestra ? <Piezas m={muestra} /> : <Taller ficha={ficha} inicial={inicial} titulo={`${ficha.nombre}: ${variante.nombre}`} celular={celular || variante.celular} />}
  </>;
};

export const PaginaComponente = ({ ficha, celular }) => {
  const conVariantes = !!(ficha.muestras || ficha.variantes);
  return <>
    <h1>{ficha.nombre}</h1>
    <p className="d-resumen">{ficha.resumen}</p>
    <p className="d-suave">Se usa en: {ficha.pantallas.join(', ')}.</p>
    {conVariantes && <><h2 id="variantes">Variantes y estados a la vista</h2>
      {!ficha.muestras?.some((m) => m.nombre.startsWith('Estados')) && <Variante ficha={ficha} v={ficha.ejemplo} celular={celular} />}
      {ficha.muestras?.map((m) => <section className="d-variante" key={m.nombre}><h3>{m.nombre}</h3><Piezas m={m} /></section>)}
      {ficha.variantes?.map((v) => <Variante key={v.nombre} ficha={ficha} v={v} celular={celular} />)}</>}
    <Taller ficha={ficha} inicial={ficha.ejemplo.datos} titulo={ficha.nombre} celular={celular} dentro={conVariantes} />

    <h2 id="uso">Cuándo usarlo</h2>
    <div className="d-uso"><Lista titulo="Úsalo" textos={ficha.usar} /><Lista titulo="Evita" textos={ficha.evitar} no /></div>

    <h2 id="estados">Estados</h2>
    {ficha.estados.length ? <Tabla columnas={['Estado', 'Qué cambia', 'Situación']} filas={ficha.estados.map((e) => { const [clase, t] = SITUACION[e.situacion]; return [<strong>{e.nombre}</strong>, conCodigo(e.detalle), <span className={`d-situacion ${clase}`}>{t}</span>]; })} /> : <p>No tiene estados: solo muestra información.</p>}

    <h2 id="medidas">Medidas</h2>
    <Tabla columnas={['Parte', 'Medida']} filas={ficha.medidas} />

    <h2 id="colores">Colores que usa</h2>
    <p>Suma todos sus estados y variantes.</p>
    <Tabla columnas={['Color', 'Claro', 'Oscuro', 'Código']} filas={coloresDe(ficha).map((n) => {
      const { claro, oscuro } = tokens.color[n].$extensions.modo, punto = (v) => <span className="d-punto"><i style={{ background: v }} /><code>{v}</code></span>;
      return [n, punto(claro), punto(oscuro), <Copiar texto={`var(--sw-color-${n})`} />];
    })} />

    <h2 id="accesibilidad">Accesibilidad</h2>
    <ul>{ficha.accesibilidad.map((t) => <li key={t}>{conCodigo(t)}</li>)}</ul>
  </>;
};
