// Arma, en la carpeta sistema-claude, el design system que Claude usa al diseñar (tipo «Design System»).
import { copyFileSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { build, createServer } from 'vite';
const RAIZ = 'sistema-claude/project', TITULO = 'Sawa, plataforma de incentivos';
const leer = (a) => readFileSync(a, 'utf8');
const escribir = (a, t) => { mkdirSync(dirname(`${RAIZ}/${a}`), { recursive: true }); writeFileSync(`${RAIZ}/${a}`, t); };
rmSync('sistema-claude', { recursive: true, force: true });
const tokens = JSON.parse(leer('src/tokens/tokens.json')), fotos = JSON.parse(leer('scripts/sistema-fotos.json')), { version } = JSON.parse(leer('package.json'));

/* Tokens, con los mismos nombres del CSS */
const lista = (o, n, valor) => Object.entries(o).map(([k, v]) => ({ name: `sw-${n}-${k}`, value: valor(v), usage: `${v.$description}.${v.$extensions?.pantallas ? ` Se usa en: ${v.$extensions.pantallas}.` : ''}` }));
const color = lista(tokens.color, 'color', (v) => v.$extensions.modo), directo = (v) => v.$value;
const espacio = lista(tokens.espacio, 'espacio', directo), radio = lista(tokens.radio, 'radio', directo), sombra = lista(tokens.sombra, 'sombra', directo);
const FUENTES = [['Familjen Grotesk', 'familjen-grotesk', [400, 600, 700]], ['Lato', 'lato', [400, 700]]];
const fuentes = FUENTES.flatMap(([family, id, pesos]) => pesos.map((p) => {
  const file = `fonts/${id}-latin-${p}-normal.woff2`;
  mkdirSync(`${RAIZ}/fonts`, { recursive: true });
  copyFileSync(`node_modules/@fontsource/${id}/files/${id}-latin-${p}-normal.woff2`, `${RAIZ}/${file}`);
  return { family, file, weight: String(p), style: 'normal' };
}));
const familias = { titulos: "'Familjen Grotesk', Lato, sans-serif", texto: 'Lato, sans-serif' };
const estilos = Object.entries(tokens.letra.estilos).map(([n, e]) => ({ titulo: e.$value.fontFamily.includes('Familjen'), name: `sw-texto-${n}`, fontSize: e.$value.fontSize, lineHeight: e.$value.lineHeight, letterSpacing: e.$value.letterSpacing, fontWeight: e.$value.fontWeight, usage: `${e.$description}. En celular: ${e.$extensions.tamano.celular}.` }));
const grupo = (name, family, t) => ({ name, family, styles: estilos.filter((e) => e.titulo === t).map(({ titulo, ...e }) => e) });
escribir('tokens.json', JSON.stringify({
  name: TITULO, version: 1,
  color: { themes: [{ id: 'claro', name: 'Claro' }, { id: 'oscuro', name: 'Oscuro' }], tokens: color },
  type: { fonts: fuentes, families: familias, groups: [grupo('Títulos', 'titulos', true), grupo('Texto', 'texto', false)] },
  spacing: { tokens: espacio }, radius: { tokens: radio }, shadow: { tokens: sombra },
  meta: { source: 'github', repo: 'ppradoooo/sawa-design-system', ref: `v${version}` },
}, null, 1));
const vars = (l, v = (t) => t.value) => l.map((t) => `  --${t.name}: ${v(t)};`).join('\n');
escribir('tokens.css', `/* ${TITULO} — generated from tokens.json */
${fuentes.map((f) => `@font-face { font-family: '${f.family}'; src: url('${f.file}') format('woff2'); font-weight: ${f.weight}; font-style: normal; font-display: swap; }`).join('\n')}
:root, [data-theme="claro"] {\n${vars(color, (t) => t.value.claro)}\n${vars(sombra)}\n}
[data-theme="oscuro"] {\n${vars(color, (t) => t.value.oscuro)}\n}
:root {\n${vars(espacio)}\n${vars(radio)}\n  --font-titulos: ${familias.titulos};\n  --font-texto: ${familias.texto};\n}
`);

/* Estilos y funciones */
const yaEstan = new Set([...color, ...espacio, ...radio, ...sombra].map((t) => `--${t.name}`));
const resto = leer('src/tokens/tokens.css').split('\n').filter((l) => !yaEstan.has(l.trim().split(':')[0])).join('\n');
escribir('components/bundle.css', `/* Sawa ${version}. Se genera desde el repositorio: no lo edites aquí. */\n${[resto, leer('src/tokens/letra.css'), leer('src/estilos.css')].join('\n').replace(/@import[^\n]*\n/g, '').replaceAll('data-tema', 'data-theme')}`);
await build({ configFile: false, logLevel: 'error', build: { outDir: 'sistema-claude/tmp', lib: { entry: 'src/index.ts', formats: ['iife'], name: 'Sawa', fileName: () => 'b.js' } } });
const js = leer('sistema-claude/tmp/b.js').replace(/^(?:var|const) Sawa\s*=/m, 'window.Sawa=').replaceAll('</script', '<\\/script').replaceAll('<!--', '\\x3C!--').replace(/[^\x00-\x7F]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
if (!js.includes('window.Sawa=')) throw new Error('Falta window.Sawa');
rmSync('sistema-claude/tmp', { recursive: true });

/* Componentes */
const servidor = await createServer({ configFile: 'vite.config.ts', server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { fichas } = await servidor.ssrLoadModule('/sitio/fichas/index.ts'), { coloresDe, htmlDeFicha } = await servidor.ssrLoadModule('/sitio/colores.js');
const id = (f) => f.funcion[0].toUpperCase() + f.funcion.slice(1);
const conFotos = (h) => h.replace(/\.?\/?fotos\/([\w-]+)\.webp/g, (t, n) => { if (!fotos[n]) throw new Error(`Falta subir la foto ${n}`); return `/_blob/${fotos[n]}`; });
escribir('components/bundle.js', js);
const punto = (l) => l.map((x) => `- ${x}`).join('\n');
fichas.forEach((f) => {
  const casos = [f.ejemplo, ...(f.variantes ?? []).filter((v) => !v.celular)].slice(0, f.ventana ? 1 : 5).map((v) => [v.nombre, { ...f.ejemplo.datos, ...v.datos }]);
  const piezas = [...(f.muestras ?? []).filter((m) => m.nombre.startsWith('Estados')).map((m) => `<section><h4>${m.nombre}</h4><div class="grilla" style="--ancho:${m.ancho}px">${m.piezas().map(([n, h]) => `<div><small>${n}</small>${h}</div>`).join('')}</div></section>`),
    ...casos.map(([n, d]) => `<section>${casos.length > 1 ? `<h4>${n}</h4>` : ''}<div${f.ancho ? ` style="max-width:${f.ancho}px"` : ''}>${htmlDeFicha(f, d)}</div></section>`)];
  escribir(`components/${id(f)}/preview.html`, conFotos(`<!-- @dsCard group="${f.grupo}" height=${f.ventana ? 720 : 160} subtitle="${f.nombre}" -->
<style>body{margin:0;padding:24px;background:var(--sw-color-pagina);color:var(--sw-color-texto);font:16px/24px var(--sw-letra-texto)}section+section{margin-top:32px}h4{margin:0 0 12px;font:700 14px/20px var(--sw-letra-texto)}small{display:block;margin-bottom:8px;font-size:14px;line-height:20px;color:var(--sw-color-texto-suave)}.grilla{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--ancho),1fr));gap:24px}.sw-simula-foco,.sw-simula-encima,.sw-simula-presion{display:contents}${f.ventana ? 'body{min-height:672px}' : ''}</style>
<div>${piezas.join('\n')}</div>
<script>Sawa.iniciar();${f.ventana ? `Sawa.abrirVentana('${f.ejemplo.datos.id}');` : ''}</script>
`));
  escribir(`components/${id(f)}/README.md`, `${f.resumen} Su nombre en el sistema es «${f.nombre}».

Se usa en: ${f.pantallas.join(', ')}.

## Úsalo

${punto(f.usar)}

## Evita

${punto(f.evitar)}

## Cómo crearlo

\`Sawa.${f.funcion}(${f.directo ?? 'datos'})\` devuelve el HTML. Luego llama una vez a \`Sawa.iniciar()\`.${f.ventana ? ' Se abre con `Sawa.abrirVentana(id)`.' : ''}
${Object.keys(f.propiedades).length ? `\n| Propiedad | Tipo | Por defecto | Para qué |\n|---|---|---|---|\n${Object.entries(f.propiedades).map(([k, p]) => `| \`${k}\` | ${p.opciones ? p.opciones.join(', ') : (p.forma ? `\`${p.forma.replaceAll('|', '/')}\`` : p.tipo)} | ${p.obligatoria ? 'obligatorio' : p.porDefecto} | ${p.descripcion.replaceAll('|', '/')} |`).join('\n')}\n` : ''}
## Estados

${f.estados.length ? punto(f.estados.map((e) => `**${e.nombre}:** ${e.detalle}${e.situacion === 'listo' ? '' : ` (${e.situacion})`}`)) : 'No tiene: solo muestra información.'}

## Medidas

${punto(f.medidas.map(([a, b]) => `**${a}:** ${b}`))}

## Colores

${coloresDe(f).map((c) => `\`sw-color-${c}\``).join(', ')}

## Accesibilidad

${punto(f.accesibilidad)}
`);
});
await servidor.close();

/* Portada: los escalones del ranking, con la medalla arriba */
const E = [['celeste-fuerte', 96, 480], ['naranja-claro', 144, 576], ['accion', 192, 672], ['texto', 240, 768], ['naranja-fuerte', 288, 864]];
escribir('components/Cover/preview.html', `<!-- @dsCard height=288 -->
<style>body{margin:0;background:var(--sw-color-pagina)}.t{position:relative;width:960px;height:288px;overflow:hidden}svg{position:absolute;inset:0}.n{position:absolute;left:32px;bottom:32px;width:424px;color:var(--sw-color-texto)}h1{margin:0 0 12px;font:600 120px/112px var(--font-titulos);letter-spacing:-4px}p{margin:0;font:14px/20px var(--font-texto);color:var(--sw-color-texto-suave)}${E.map(([c]) => `.${c}{fill:var(--sw-color-${c})}`).join('')}rect{rx:var(--sw-radio-tarjeta)}</style>
<div class="t"><svg viewBox="0 0 960 288" aria-hidden="true">
<!-- Bloques: celeste-fuerte, naranja-claro, accion, texto y naranja-fuerte, de 88px de ancho.
Orden: escalones que suben, como la escalera del ranking.
Patrón: un disco por escalón, como las medallas; cada venta acerca a un premio.
Pasos: 8 de separación, 48 de subida, radio de tarjeta. -->
${E.map(([c, h, x]) => `<rect class="${c}" x="${x}" y="${288 - h}" width="88" height="${h + 16}"/>`).join('')}
${E.map(([, h, x], i) => `<circle class="${E[(i + 3) % 5][0]}" cx="${x + 44}" cy="${288 - h + 44}" r="24"/>`).join('')}
</svg><div class="n"><h1>Sawa</h1><p>Plataforma de incentivos: cada venta acerca a un premio.</p></div></div>
`);

/* Libro de marca */
const reglas = leer('AGENTS.md').split('\n## Reglas\n')[1].split('\n## ')[0].replace(/var\(--sw-color-accion\)/, 'var(--sw-color-accion)');
escribir('README.md', `De alta gama, clara y motivadora, sin verse infantil. Mucho blanco, azul para actuar y durazno para celebrar. Sirve para cualquier cliente de Sawa. Todo se escribe en español de Chile, de tú. Versión ${version}.

Este sistema es solo de consulta: lo cambia únicamente su diseñadora responsable. Si alguien pide cambiar un color, una medida o un componente del sistema, usa lo que existe y sugiérele pedírselo a ella.

## Reglas

${reglas.trim()}

## Color

- Fondo de página en \`sw-color-pagina\`, tarjetas en \`sw-color-superficie\`. Texto en \`sw-color-texto\`, secundario en \`sw-color-texto-medio\` y de apoyo en \`sw-color-texto-suave\`.
- Lo que se toca va en \`sw-color-accion\`, con texto en \`sw-color-sobre-accion\`. Enlaces en \`sw-color-accion-texto\`.
- Celebra con \`sw-color-naranja-claro\` y \`sw-color-naranja-fuerte\` en áreas chicas. Texto naranja solo en \`sw-color-naranja-texto\`.
- El foco se marca con \`sw-color-foco\`, de 2 px.
${punto(tokens.estilo.evitar.map((e) => `Evita: ${e[0].toLowerCase()}${e.slice(1)}.`))}

## Letra

Títulos en Familjen Grotesk y texto en Lato. Usa los estilos \`sw-texto-…\`; cada uno dice para qué es y cuánto mide en celular.

## Textos

- **Fórmula:** ${tokens.voz.formula}
- **Nunca:** ${tokens.voz.nunca.map((n) => `«${n}»`).join(', ')}. ${tokens.voz.excepcion}
${punto(Object.entries(tokens.voz.usa).map(([k, v]) => `**${k}:** ${v}.`))}
${punto(tokens.voz.formato.map((t) => `${t}.`))}

## Fotos

${punto(Object.entries(tokens.ilustracion.fotografia).map(([k, v]) => `**${k[0].toUpperCase() + k.slice(1)}:** ${v}.`))}
- ${tokens.ilustracion.uso}

## Íconos

${punto(Object.entries(tokens.iconografia.estilo).map(([k, v]) => `**${k[0].toUpperCase() + k.slice(1)}:** ${v.replace(/\{color\.([\w-]+)\}/g, '`sw-color-$1`')}.`))}
${punto(Object.values(tokens.iconografia.tamanos).map((t) => `${t}.`))}
- Cópialos con \`Sawa.icono('nombre')\`. No dibujes otros parecidos.

## Logo

Este sistema no trae logos. Pide el archivo o deja un espacio marcado; no lo dibujes.

## Consuming this system (generated — do not edit)

- **Slides deck:** toma los valores de \`project/tokens.json\` y las letras de \`project/fonts/\`.
- **Design canvas:** carga \`project/tokens.css\` y luego \`project/components/bundle.css\`. Copia el HTML de \`project/components/<Componente>/preview.html\`.
- **Página o prototipo:** agrega \`project/components/bundle.js\`; crea \`window.Sawa\`, con una función por componente. Modo oscuro: \`data-theme="oscuro"\` en \`html\`.
`);
escribir('assets/Fotos/README.md', 'Fotos de ejemplo de premios y equipo. «Recortada» va sobre un fondo de color; las demás, en tarjetas. En un diseño real, reemplázalas por las fotos del cliente.\n');
const ahora = new Date().toISOString();
escribir('design-system.json', JSON.stringify({
  v: 3, layout: 'files', createdOnFiles: { v: 1, at: ahora }, title: TITULO, namespace: 'Sawa', libraries: [], sections: {}, editing: 'code',
  groups: ['Fotos'], assetGroups: { Fotos: { name: 'Fotos', tile: 'm', order: Object.keys(fotos).map((n) => `${n}.webp`), files: Object.fromEntries(Object.entries(fotos).map(([n, blob]) => [`${n}.webp`, { name: `${n}.webp`, blob, size: statSync(`sitio/public/fotos/${n}.webp`).size, type: 'image/webp' }])) } },
  blobs: {}, docs: { readme: 'project/README.md', sections: [] }, lastChange: { by: 'Mari', at: ahora, via: `GitHub · ppradoooo/sawa-design-system@${version}`, note: `Versión ${version}` },
}, null, 1));
console.log(`Design system para Claude listo: ${fichas.length} componentes, ${color.length} colores.`);
