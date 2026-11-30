import { defineConfig } from 'vite';

// Приложение публикуется на GitHub Pages в подпапке /team-store/ —
// без base ассеты ищутся в корне домена и на хостинге не находятся.
export default defineConfig({
  base: '/team-store/',
});
