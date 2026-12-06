import { defineConfig } from 'vite';

export default defineConfig(({ command, isPreview }) => ({
  // Repository name on GitHub Pages is HMD -> https://<username>.github.io/HMD/
  base: command === 'build' || isPreview ? '/HMD/' : '/',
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
