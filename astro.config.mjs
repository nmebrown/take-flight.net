import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';
import vueDevTools from 'vite-plugin-vue-devtools';

// https://astro.build/config
export default defineConfig({
  integrations: [vue({ jsx: true })],
  vite: {
    plugins: [vueDevTools()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
});
