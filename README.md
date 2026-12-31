# Página del Sistema de Ventas

Página para presentar el Sistema de Ventas de DISOFT: qué problemas resuelve, cómo se ve, qué trae la demo, descarga del instalador y contacto por WhatsApp e Instagram.

React 19, Vite, React Router y CSS propio, las mismas tecnologías que el [portafolio](https://github.com/dilanruizb/Portfolio2026). Se publica en Vercel.

```bash
npm install
npm run dev      # abre en http://localhost:5173
npm run build    # genera dist/
npm run preview  # prueba lo generado
```

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Textos, WhatsApp, Instagram, preguntas | `src/data/content.js` |
| Problema principal (hoy es provisorio) | `mainProblem` en `src/data/content.js` |
| Páginas legales y datos de quien vende | `legal` en `src/data/content.js` |
| Protecciones de seguridad del sitio | `vercel.json` |
| Colores y diseño | `src/styles/global.css` |
| Capturas | `public/capturas/`: `nombre.webp` y `nombre-800.webp` (800 px de ancho) |
| Imagen al compartir el enlace | `public/og-image.jpg` (1200 x 630) |

## Publicar en Vercel

1. En [vercel.com/new](https://vercel.com/new), importar este repositorio. Vercel detecta Vite solo; no hay que configurar nada.
2. El dominio de producción se toma automáticamente para la vista previa y el sitemap. Para forzar otro, cargar la variable `SITE_URL` (por ejemplo `https://ejemplo.com`, sin barra final) y volver a publicar.

## Más contexto

- [docs/CONTEXTO.md](docs/CONTEXTO.md): pedido original y decisiones.
- [docs/PRODUCTO.md](docs/PRODUCTO.md): qué hace el sistema y qué no prometer.
- [docs/PENDIENTES.md](docs/PENDIENTES.md): lo que falta decidir y hacer.
