import type { NextConfig } from 'next';

// El sitio se publica en GitHub Pages (hosting estático): `next build` genera la carpeta
// `out/` con HTML, CSS, JS e imágenes listos para servir. Ver .github/workflows/deploy.yml.
const nextConfig: NextConfig = {
  output: 'export',
  images: {
    // GitHub Pages no tiene servidor para optimizar imágenes: se sirven tal cual
    // (las locales ya están en WebP y las remotas vienen de Cloudinary).
    unoptimized: true,
  },
};

export default nextConfig;
