import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { host: '127.0.0.1' },
  build: { rollupOptions: { output: { manualChunks: {
    firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
    mathematics: ['katex'],
    react: ['react', 'react-dom'],
  } } } },
});
