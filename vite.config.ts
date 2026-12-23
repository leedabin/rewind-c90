import { defineConfig } from 'vite';

// base를 상대 경로로 두어 GitHub Pages의 하위 주소와 게시된 페이지 어디서든 그대로 열린다
export default defineConfig({
  base: './',
  server: { port: 5173 },
  build: {
    target: 'es2022',
    sourcemap: process.env.MAP === '1',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 900,
    rollupOptions: { output: { entryFileNames: 'js/[name].js', chunkFileNames: 'js/[name].js', assetFileNames: 'css/[name][extname]' } },
  },
});
