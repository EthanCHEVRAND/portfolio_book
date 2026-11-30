import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  build: { minify: 'esbuild', cssMinify: true },
  plugins: [
    vue(),
    tailwindcss(),
    { name: 'compact-html', transformIndexHtml: { order: 'post', handler: (html: string) => html.replace(/>\s+</g, '><').trim() } },
  ],
});
