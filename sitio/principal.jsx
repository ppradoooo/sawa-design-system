import './estilos-base.js';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { iniciar } from '../src/index';
import { version } from '../package.json';
import { iconos } from '../src/tokens/dibujos';
import { fichas } from './fichas/index';
import { paginas } from './paginas/index.js';
import { PaginaComponente, PaginaVariante } from './componente.jsx';
import { Codigo, Tema } from './bloques.jsx';

iniciar(document);
const simple = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const ruta = (...partes) => `#/${partes.map((p) => simple(p).replace(/[^a-z0-9]+/g, '-')).join('/')}`;

const MENU = [];
[...paginas.filter((p) => !p.primera && !p.ultima).map((p) => ({ ...p, buscar: p.nombre })), ...fichas.map((f) => ({ grupo: f.grupo, nombre: f.nombre, ficha: f, buscar: `${f.nombre} ${f.funcion} ${f.resumen}` })), ...paginas.filter((p) => p.primera || p.ultima).map((p) => ({ ...p, buscar: p.nombre }))].forEach((p) => {
  const pagina = { ...p, ruta: ruta(p.grupo, p.nombre) };
  if (p.ficha) {
    pagina.hijas = [...(p.ficha.muestras ?? []).map((m) => ({ nombre: m.nombre, muestra: m })), ...(p.ficha.variantes ?? []).map((v) => ({ nombre: v.nombre, variante: v }))]
      .map((h) => ({ ...h, ruta: ruta(p.grupo, p.nombre, h.nombre), madre: pagina }));
  }
  let g = MENU.find((x) => x.nombre === p.grupo);
  if (!g) MENU.push(g = { nombre: p.grupo, paginas: [] });
  if (p.primera) g.paginas.unshift(pagina); else g.paginas.push(pagina);
});
const TODAS = MENU.flatMap((g) => g.paginas), HIJAS = TODAS.flatMap((p) => p.hijas ?? []);
const buscarRuta = () => [...TODAS, ...HIJAS].find((p) => p.ruta === decodeURI(location.hash)) ?? TODAS[0];

const Trazo = ({ children }) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
const Flecha = () => <Trazo><path d="M6 9l6 6 6-6" /></Trazo>;
const Hoja = () => <Trazo><path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6" /></Trazo>;
const Pieza = () => <Trazo><path d="M4 4h16v16H4zM4 12h16M12 4v16" /></Trazo>;
const Marca = () => <Trazo><path d="M7 4h10v16l-5-4-5 4z" /></Trazo>;

/** Etiquetas de las páginas escritas a mano. */
const PARTES = {
  pre: ({ children }) => <Codigo lenguaje={/language-(\w+)/.exec(children.props.className ?? '')?.[1]}>{children.props.children}</Codigo>,
};

const EnEstaPagina = ({ pagina, lugar }) => {
  const [titulos, setTitulos] = useState([]), [actual, setActual] = useState('');
  useEffect(() => {
    const t = [...lugar.current.querySelectorAll('h2')].filter((h) => !h.closest('.d-muestra, .d-probador, .d-letra'));
    t.forEach((h) => { h.id ||= simple(h.textContent).replace(/[^a-z0-9]+/g, '-'); h.tabIndex = -1; });
    setTitulos(t.map((h) => [h.id, h.textContent]));
    const mirar = () => {
      const fin = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      setActual((fin ? t.at(-1) : t.filter((h) => h.getBoundingClientRect().top < 160).at(-1) ?? t[0])?.id);
    };
    mirar();
    addEventListener('scroll', mirar, { passive: true });
    return () => removeEventListener('scroll', mirar);
  }, [pagina, lugar]);
  if (titulos.length < 2) return <aside />;
  return <aside><nav aria-labelledby="en-esta"><p id="en-esta">En esta página</p><ul>{titulos.map(([id, t]) => <li key={id}><button type="button" aria-current={actual === id ? 'true' : undefined} onClick={() => { const h = document.getElementById(id); h?.scrollIntoView(); h?.focus({ preventScroll: true }); }}>{t}</button></li>)}</ul></nav></aside>;
};

const Entrada = ({ p, actual }) => {
  const madre = actual.madre ?? actual, abierta = p === madre && p.hijas?.length > 0;
  return <li>
    <a href={p.ruta} aria-current={p === actual && !abierta ? 'page' : undefined}>{p.ficha ? <Pieza /> : <Hoja />}{p.nombre}</a>
    {abierta && <ul className="d-hijas">
      <li><a href={p.ruta} aria-current={p === actual ? 'page' : undefined}><Hoja />Documentación</a></li>
      {p.hijas.map((h) => <li key={h.ruta}><a href={h.ruta} aria-current={h === actual ? 'page' : undefined}><Marca />{h.nombre}</a></li>)}
    </ul>}
  </li>;
};
const Grupo = ({ g, actual, buscando, cerrado, alternar }) => {
  const abierto = buscando || !cerrado, id = `grupo-${ruta(g.nombre).slice(2)}`;
  return <section><h2><button type="button" aria-expanded={abierto} aria-controls={id} onClick={alternar}><Flecha />{g.nombre}</button></h2>
    <ul id={id} hidden={!abierto}>{g.paginas.map((p) => <Entrada key={p.ruta} p={p} actual={actual} />)}</ul></section>;
};
const Elegir = ({ titulo, opciones, valor, alElegir }) => <div className="d-elegir d-elegir--junto" role="group" aria-label={titulo}>{opciones.map(([n, v, icono]) => <button type="button" key={n} aria-pressed={valor === v} onClick={() => alElegir(v)} {...(icono ? { className: 'd-solo-icono', 'aria-label': n, title: n, dangerouslySetInnerHTML: { __html: iconos[icono] } } : { children: n })} />)}</div>;

const Sitio = () => {
  const [pagina, setPagina] = useState(buscarRuta), [tema, setTema] = useState('claro'), [celular, setCelular] = useState(() => innerWidth < 860);
  const [texto, setTexto] = useState(''), [abierto, setAbierto] = useState(false), [cerrados, setCerrados] = useState({}), [amplia, setAmplia] = useState(false);
  const lugar = useRef(null), primera = useRef(true);
  useEffect(() => {
    const alCambiar = () => { setPagina(buscarRuta()); setAbierto(false); };
    addEventListener('hashchange', alCambiar);
    return () => removeEventListener('hashchange', alCambiar);
  }, []);
  useEffect(() => {
    document.title = `${pagina.madre ? `${pagina.madre.nombre}: ` : ''}${pagina.nombre} · Design system de Sawa`;
    setCerrados((c) => ({ ...c, [(pagina.madre ?? pagina).grupo]: false }));
    const actual = document.querySelector('.d-menu [aria-current]');
    (document.querySelector('.d-hijas') ?? actual)?.scrollIntoView({ block: 'nearest' });
    actual?.closest('li').scrollIntoView({ block: 'nearest' });
    if (primera.current) { primera.current = false; return; }
    scrollTo(0, 0);
    lugar.current.focus({ preventScroll: true });
  }, [pagina]);
  const buscado = simple(texto.trim());
  const grupos = useMemo(() => (buscado ? MENU.map((g) => ({ ...g, paginas: g.paginas.filter((p) => simple(`${g.nombre} ${p.buscar}`).includes(buscado)) })).filter((g) => g.paginas.length) : MENU), [buscado]);
  const base = pagina.madre ?? pagina, i = TODAS.indexOf(base), Pagina = pagina.Contenido;
  return <Tema value={tema}>
    <a className="d-saltar" href="#contenido" onClick={(e) => { e.preventDefault(); lugar.current.focus(); }}>Ir al contenido</a>
    <div className="d-sitio" data-amplia={amplia && !!base.ficha}>
      <header className="d-lado" data-abierto={abierto}>
        <div className="d-lado__cabeza"><a className="d-marca" href={TODAS[0].ruta}>Sawa · Design system</a>
          <a className="d-version" href={TODAS.at(-1).ruta} aria-label={`Versión ${version}, ver historial de cambios`}>{version}</a>
          <button type="button" className="d-boton d-boton--borde d-menu-boton" aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)}>{abierto ? 'Cerrar' : 'Menú'}</button></div>
        <nav id="menu" className="d-menu" aria-label="Páginas">
          <div className="d-buscar"><Trazo><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" /></Trazo><input id="buscar" type="search" aria-label="Buscar componentes" value={texto} placeholder="Buscar componentes" onChange={(e) => setTexto(e.target.value)} /></div>
          <div className="d-menu__lista">{grupos.map((g) => <Grupo key={g.nombre} g={g} actual={pagina} buscando={!!buscado} cerrado={cerrados[g.nombre]} alternar={() => setCerrados((c) => ({ ...c, [g.nombre]: !c[g.nombre] }))} />)}
            <p aria-live="polite">{grupos.length ? '' : 'No hay páginas con ese nombre.'}</p></div>
        </nav>
      </header>
      <div className="d-derecha">
        {base.ficha && <div className="d-barra" role="region" aria-label="Opciones de las muestras">
          <Elegir titulo="Modo de las muestras" opciones={[['Claro', 'claro'], ['Oscuro', 'oscuro']]} valor={tema} alElegir={setTema} />
          {!pagina.muestra && <Elegir titulo="Ancho de las muestras" opciones={[['Web', false, 'computador'], ['Celular', true, 'telefono']]} valor={celular} alElegir={setCelular} />}
          <button type="button" className="d-enlace d-amplia" aria-pressed={amplia} onClick={() => setAmplia(!amplia)}><Trazo>{amplia ? <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /> : <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />}</Trazo>{amplia ? 'Mostrar menú' : 'Ver más grande'}</button>
        </div>}
        <div className="d-cuerpo">
          <main id="contenido" ref={lugar} tabIndex={-1} className="d-pagina" key={pagina.ruta}>
            {pagina.madre ? <PaginaVariante ficha={base.ficha} variante={pagina.variante} muestra={pagina.muestra} celular={celular} /> : base.ficha ? <PaginaComponente ficha={base.ficha} celular={celular} /> : <Pagina components={PARTES} />}
            {!pagina.madre && <nav className="d-siguiente" aria-label="Anterior y siguiente">{i > 0 ? <a href={TODAS[i - 1].ruta}><small>Anterior</small>{TODAS[i - 1].nombre}</a> : <span />}{i < TODAS.length - 1 && <a href={TODAS[i + 1].ruta}><small>Siguiente</small>{TODAS[i + 1].nombre}</a>}</nav>}
          </main>
          <EnEstaPagina pagina={pagina} lugar={lugar} />
        </div>
      </div>
    </div>
  </Tema>;
};
createRoot(document.querySelector('#sitio')).render(<Sitio />);
