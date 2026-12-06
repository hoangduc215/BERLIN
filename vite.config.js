import { defineConfig } from 'vite';

export default defineConfig(({ command, isPreview }) => ({
  // Repository name on GitHub Pages is BERLIN -> https://<username>.github.io/BERLIN/
  base: command === 'build' || isPreview ? '/BERLIN/' : '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        notFound: '404.html',
      },
    },
  },
}));
