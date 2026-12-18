# Lavadero Reynoso

Sitio web de Lavadero Reynoso (Tandil): https://lavadero-reynoso.netlify.app

Hecho con [Astro](https://astro.build) como sitio **estático**: el HTML sale completo (bueno para Google),
las imágenes se convierten solas a WebP y casi no se usa JavaScript.

## Editar datos (precios, horarios, servicios, reseñas)

Todo está en **`lavadero-reynoso/src/data/negocio.ts`**. Buscá `COMPLETAR` para ver lo que falta.
Las fotos van en `lavadero-reynoso/src/assets/img/` (JPG o PNG grandes: Astro las optimiza).

## Desarrollo

```bash
cd lavadero-reynoso
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/ para probar
```

Requiere Node 22.22 o superior.

## Deploy (Netlify)

- **Automático:** si el sitio de Netlify está conectado a este repo, cada push a `main` se publica solo (config en `netlify.toml`).
- **Manual:**
  ```bash
  cd lavadero-reynoso
  npm run build
  npx netlify deploy --prod --dir dist
  ```

## Después de publicar

1. Google Search Console: verificar el sitio y enviar `https://lavadero-reynoso.netlify.app/sitemap-index.xml`.
2. Probar el Schema en https://search.google.com/test/rich-results
3. Poner el link del sitio en la ficha de Google Business y en la bio de Instagram.
