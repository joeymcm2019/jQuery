import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    minify: false,
    cssMinify: false,
    rolldownOptions: {
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
