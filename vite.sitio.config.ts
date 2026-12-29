import mdx from '@mdx-js/rollup';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
const en = (a: string) => fileURLToPath(new URL(a, import.meta.url));
export default defineConfig({
  root: en('./sitio'),
  base: './',
  plugins: [{ enforce: 'pre', ...mdx({ include: ['**/*.mdx', '**/CHANGELOG.md'] }) }],
  server: { port: 6006, open: true, fs: { allow: ['..'] } },
  build: { outDir: en('./sitio-listo'), emptyOutDir: true, chunkSizeWarningLimit: 1200, rolldownOptions: { input: { index: en('./sitio/index.html'), vista: en('./sitio/vista.html') } } },
});
