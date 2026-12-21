import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base: './' memastikan aset JS/CSS/gambar selalu terbaca di GitHub Pages
// tidak peduli apa nama repository GitHub yang digunakan.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
