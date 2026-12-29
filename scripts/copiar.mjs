import { copyFileSync } from 'node:fs';
copyFileSync('src/tokens/tokens.css', 'dist/tokens.css');
copyFileSync('src/tokens/tokens.json', 'dist/tokens.json');
