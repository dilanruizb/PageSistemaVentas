import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mainProblem, site } from "./src/data/content.js";

// Dominio público, sin barra final. En Vercel se toma solo el dominio de producción del proyecto;
// SITE_URL permite forzar otro.
const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE_URL = process.env.SITE_URL || (production ? `https://${production}` : "");

// Título, descripción, vista previa al compartir, robots.txt y sitemap.xml.
function seo() {
  const abs = (path) => `${SITE_URL}${path}`;
  const meta = (attrs) => ({ tag: "meta", attrs, injectTo: "head" });
  return {
    name: "pagina-seo",
    transformIndexHtml() {
      return [
        { tag: "title", children: site.title, injectTo: "head" },
        meta({ name: "description", content: site.description }),
        meta({ property: "og:type", content: "website" }),
        meta({ property: "og:site_name", content: site.brand }),
        meta({ property: "og:locale", content: "es_AR" }),
        meta({ property: "og:title", content: site.title }),
        meta({ property: "og:description", content: site.description }),
        meta({ property: "og:image", content: abs("/og-image.jpg") }),
        meta({ property: "og:image:width", content: "1200" }),
        meta({ property: "og:image:height", content: "630" }),
        meta({ name: "twitter:card", content: "summary_large_image" }),
        ...(SITE_URL
          ? [
              meta({ property: "og:url", content: abs("/") }),
              { tag: "link", attrs: { rel: "canonical", href: abs("/") }, injectTo: "head" },
            ]
          : []),
      ];
    },
    generateBundle() {
      if (mainProblem.provisional) {
        this.warn("El problema principal sigue siendo provisorio (mainProblem en src/data/content.js).");
      }
      const sitemapLine = SITE_URL ? `\nSitemap: ${abs("/sitemap.xml")}\n` : "";
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n${sitemapLine}` });
      if (!SITE_URL) return;
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${abs("/")}</loc></url>\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig({ plugins: [react(), seo()] });
