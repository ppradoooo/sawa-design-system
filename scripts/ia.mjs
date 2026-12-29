// Junta reglas, tokens, estilos y componentes en un solo archivo para entregarlo a una IA.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';
const servidor = await createServer({ configFile: 'vite.config.ts', server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { fichas } = await servidor.ssrLoadModule('/sitio/fichas/index.ts');
const { coloresDe, htmlDeFicha } = await servidor.ssrLoadModule('/sitio/colores.js');
const tokens = JSON.parse(readFileSync('src/tokens/tokens.json', 'utf8'));
const nombres = Object.entries(tokens.iconografia.svg).map(([n, svg]) => [svg.slice(svg.indexOf('>') + 1), n]);
/** Los íconos se nombran en vez de repetirse: están completos en iconografia.svg. */
const corto = (html) => html.replace(/<svg class="sw-icono" width="(\d+)"[^>]*>([\s\S]*?<\/svg>)/g, (todo, ancho, dentro) => {
  const n = nombres.find(([d]) => d === dentro)?.[1];
  return n ? `[ícono ${n} ${ancho}px]` : todo;
}).replace(/<svg class="sw-ilustracion"[\s\S]*?<\/svg>/g, '[medalla de ilustracion.svg]');
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const datos = {
  version,
  nombre: 'Design system de la plataforma de incentivos de Sawa',
  reglas: readFileSync('AGENTS.md', 'utf8').split('\n## Dónde está')[0].trim(),
  comoLeerlo: 'Las referencias entre llaves, como {color.accion}, apuntan a otra parte de este archivo. En el html de cada componente, [ícono nombre 24px] se reemplaza por ese dibujo de iconografia.svg con la clase sw-icono. El CSS completo está en estilos.',
  ...tokens,
  componentes: fichas.map((f) => ({
    nombre: f.nombre, grupo: f.grupo, funcion: f.funcion, resumen: f.resumen, pantallas: f.pantallas, usar: f.usar, evitar: f.evitar, propiedades: f.propiedades,
    estados: f.estados.map((e) => `${e.nombre}: ${e.detalle}${e.situacion === 'listo' ? '' : ` (${e.situacion})`}`), medidas: Object.fromEntries(f.medidas), colores: coloresDe(f), accesibilidad: f.accesibilidad,
    html: corto(htmlDeFicha(f)),
  })),
  estilos: ['src/tokens/tokens.css', 'src/tokens/letra.css', 'src/estilos.css'].map((a) => readFileSync(a, 'utf8')).join('\n').replace(/@import[^\n]*\n/g, '').replace(/^.*sw-simula-(foco|encima|presion) :is.*\n/gm, '').replace(/, \.sw-simula-[^,{)]+/g, '').replace(/ Las clases sw-simula[^*]*/, ' '),
};
writeFileSync('sawa-design-system-ia.json', JSON.stringify(datos, null, 1));
console.log('Archivo para la IA listo:', fichas.length, 'componentes,', Math.round(JSON.stringify(datos).length / 1024), 'KB');

// El mismo contenido, repartido en archivos chicos, para que Claude lo lea solo cuando lo necesita.
const lugar = 'plugin/skills/sawa-design-system', refs = `${lugar}/referencias`;
rmSync(lugar, { recursive: true, force: true });
mkdirSync(`${refs}/componentes`, { recursive: true });
mkdirSync('plugin/.claude-plugin', { recursive: true });
const json = (archivo, d) => writeFileSync(archivo, `${JSON.stringify(d, null, 1)}\n`);
const { reglas, comoLeerlo, componentes, estilos, iconografia: { svg, ...iconografia }, ...base } = datos;
writeFileSync(`${lugar}/SKILL.md`, readFileSync('scripts/plugin.md', 'utf8').replace('{{version}}', version).replace('{{reglas}}', reglas.replace(/^# .*\n+/, '')));
writeFileSync(`${refs}/estilos.css`, `/* Design system de Sawa ${version} */\n@import url('https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;600;700&family=Lato:wght@400;700&display=swap');\n${estilos}`);
writeFileSync(`${refs}/componentes.md`, `# Componentes\n\n${[...new Set(componentes.map((c) => c.grupo))].map((g) => `## ${g}\n\n${componentes.filter((c) => c.grupo === g).map((c) => `- **${c.nombre}** (\`${c.funcion}\`): ${c.resumen}`).join('\n')}\n`).join('\n')}`);
componentes.forEach((c) => json(`${refs}/componentes/${c.funcion}.json`, c));
json(`${refs}/iconos.json`, svg);
json(`${refs}/tokens.json`, { ...base, iconografia });
json('plugin/.claude-plugin/plugin.json', { name: 'sawa-design-system', displayName: 'Design system de Sawa', version, description: 'Colores, letra, componentes y reglas de la plataforma de incentivos de Sawa.', author: { name: 'Sawa' } });
await servidor.close();
