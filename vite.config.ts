import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';
import pkg from './package.json' with { type: 'json' };

export default defineConfig({
  build: {
    // Userscripts get read and audited before people install them; keep the output legible.
    minify: false,
    cssMinify: false,
  },
  plugins: [
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'Rogues Gallery — Dark mode + Manage Comics cleanup',
        namespace: 'rogues-gallery-userscript',
        version: pkg.version,
        description: pkg.description,
        match: ['https://roguesgallerytx.com/*'],
        // document-start so the dark theme is in place before the site's light theme paints
        'run-at': 'document-start',
        noframes: true,
        grant: 'none',
      },
      build: {
        fileName: 'rogues-gallery.user.js',
      },
    }),
  ],
});
