import { defineConfig } from 'vite';
import { cpSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [{
    name: 'copy-birthday-media',
    closeBundle() {
      const source = resolve('media');
      const destination = resolve('dist/media');
      if (existsSync(source)) cpSync(source, destination, { recursive: true });
    },
  }],
});