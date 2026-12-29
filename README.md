# Design system de Sawa

Colores, letra y componentes de la plataforma de incentivos de Sawa, en HTML, CSS y TypeScript. Sirven para cualquier cliente.

## Verlo en tu computador

Necesitas Node.js 22 o superior.

```bash
npm install
npm run sitio
```

Se abre en `http://localhost:6006`. Arriba puedes cambiar entre claro y oscuro.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run sitio` | Abre el sitio para trabajar |
| `npm run sitio:construir` | Genera el sitio en `sitio-listo` |
| `npm run build` | Genera la librería en `dist` |
| `npm run tokens` | Actualiza los estilos desde `tokens.json` |
| `npm run ia` | Genera `sawa-design-system-ia.json`, el archivo para entregar a una IA |
| `npm run tipos` | Revisa los tipos |
| `npm run probar` | Revisa el contraste de los colores de cliente, después de `build` |
| `npm run cambio -- mejora "Agregado: …"` | Sube la versión y anota el cambio en `CHANGELOG.md`. Puede ser `correccion`, `mejora` o `mayor` |
| `npm run revisar` | Hace todo lo anterior. Úsalo antes de subir un cambio |

## Carpetas

- `src/tokens/tokens.json`: colores, medidas, íconos y medallas. Es lo único que se edita para cambiarlos.
- `src/componentes`: una función por componente. Recibe datos y devuelve HTML.
- `src/estilos.css`: estilos de todos los componentes.
- `sitio/fichas`: la documentación de cada componente.
- `sitio/paginas`: las páginas de fundamentos.
- `AGENTS.md`: las reglas para trabajar con una IA.
- `plugin`: lo que lee Claude. Se genera con `npm run ia`; no se edita a mano.
- `CHANGELOG.md`: el historial de cambios. También es la última página del sitio.

## Cómo se usa y qué falta

Está en la página Inicio del sitio (`sitio/paginas/Inicio.mdx`).

## Quién puede cambiarlo

Solo la diseñadora responsable, dueña de este repositorio. El repositorio es público: cualquiera puede leerlo, pero solo ella puede cambiarlo. No agregues colaboradores, porque en un repositorio personal también podrían modificarlo.

**Cuidado:** todo lo que se sube queda a la vista de cualquiera. No agregues logos ni datos de clientes, contraseñas, datos de personas ni información interna.

## Cómo llega a todos

1. Se hace el cambio en una rama y se registra con `npm run cambio`.
2. Se abre un pull request. GitHub revisa que todo funcione y que el cambio esté registrado.
3. Al aprobarlo, la próxima conversación de cualquier persona del equipo ya usa la versión nueva.

### Cómo lo lee Claude

El equipo usa la skill `sawa-design-system`, que lee este repositorio al empezar cada conversación. No guarda copias: siempre usa lo que está en la rama `main`.

La skill se comparte desde Claude. Para reforzarla, un propietario de la cuenta corporativa puede pegar esto en Organization settings > Organization and access > Organization instructions:

> Antes de crear o cambiar cualquier interfaz, página, HTML, artifact, mockup o componente visual para Sawa o sus clientes, usa la skill sawa-design-system y sigue sus reglas. Usa solo sus componentes, colores, letra y medidas. Si falta algo, dilo antes de inventarlo. Al terminar, di qué versión usaste.

En Claude Code también se puede instalar con `/plugin marketplace add ppradoooo/sawa-design-system`.

El design system de Claude se arma con `node scripts/sistema.mjs`, en la carpeta `sistema-claude`, y se actualiza con cada versión nueva.

## Sitio y fotos

- El sitio se comparte como artifact de Claude. No lo publiques en GitHub Pages: quedaría abierto a internet.
- Las fotos de `sitio/public/fotos` son ejemplos de premios para la documentación y no se incluyen en la librería.
