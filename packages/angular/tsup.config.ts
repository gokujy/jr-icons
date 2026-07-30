import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { 'public-api': '.angular-build/public-api.js' },
  format: ['esm'],
  dts: false,
  sourcemap: true,
  clean: true,
  splitting: true,
  treeshake: true,
  target: 'es2022',
  external: ['@angular/common', '@angular/core', '@jr-icons/core'],
});
