// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// ⚠️ ВАЖНО: замените на реальные значения перед публикацией.
// USERNAME — ваш логин на GitHub.
const SITE = 'https://zgainer.github.io';

// BASE — имя репозитория на GitHub (с ведущим и замыкающим слэшем).
// Для адреса вида https://USERNAME.github.io/Site_Tsipes/ оставьте как есть.
const BASE = '/tsipes/';

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
