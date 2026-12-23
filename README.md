# Portafolio de Santiago Otalora

Página personal en React, Vite y Tailwind CSS.

## Uso local

Requiere Node.js 22.12 o superior.

```bash
npm install
npm run dev      # vista local en http://localhost:5173
npm run build    # genera dist/
npm run preview  # sirve dist/ para revisarlo
```

El contenido está en `src/content.js`; los estilos, en `src/index.css`.

## Publicación

`.github/workflows/deploy.yml` compila y publica en GitHub Pages con cada push a `main`.
En el repositorio, *Settings → Pages → Source* debe estar en **GitHub Actions**.
