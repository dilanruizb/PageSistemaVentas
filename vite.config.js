import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { legal, mainProblem, site } from "./src/data/content.js";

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
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: site.name,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Windows 10, Windows 11",
            publisher: { "@type": "Organization", name: site.brand },
          }),
          injectTo: "head",
        },
        ...(SITE_URL
          ? [
              meta({ property: "og:url", content: abs("/") }),
              { tag: "link", attrs: { rel: "canonical", href: abs("/") }, injectTo: "head" },
            ]
          : []),
      ];
    },
    // Una copia de index.html por página, con su título y su dirección, más la de «no existe» (404 real en Vercel).
    writeBundle(options) {
      const html = readFileSync(join(options.dir, "index.html"), "utf8");
      const variant = ({ title, description = site.description, path }) =>
        html
          .replaceAll(site.title, title)
          .replaceAll(site.description, description)
          .replaceAll(`"${abs("/")}"`, `"${abs(path)}"`);
      for (const page of legal.pages) writeFileSync(join(options.dir, `${page.path}.html`), variant(page));
      writeFileSync(join(options.dir, "404.html"), variant({ title: `Página no encontrada | ${site.brand}`, path: "/404" }));
    },
    generateBundle() {
      if (!legal.owner.name) {
        this.warn("Faltan los datos de quien vende (legal.owner en src/data/content.js).");
      }
      if (mainProblem.provisional) {
        this.warn("El problema principal sigue siendo provisorio (mainProblem en src/data/content.js).");
      }
      const sitemapLine = SITE_URL ? `\nSitemap: ${abs("/sitemap.xml")}\n` : "";
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n${sitemapLine}` });
      if (!SITE_URL) return;
      const urls = ["/", ...legal.pages.map((page) => page.path)].map((path) => `  <url><loc>${abs(path)}</loc></url>`).join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig({ plugins: [react(), seo()] });
