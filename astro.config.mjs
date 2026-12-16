// @ts-check
import { defineConfig } from 'astro/config';

// En GitHub Pages el sitio vive en /<repo>/. Las variables las define el workflow de despliegue.
const site = process.env.SITE_URL;
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
