import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { notFoundRoute, siteRoutes, type SiteRoute } from "./src/utils/routes";
import masterProfile from "./src/data/master-profile.json";
import personas from "./src/data/career-personas.json";

/** Base path: "/" for username.github.io or a custom domain, "/repo-name/" for project pages. */
const base = normalizeBase(process.env.VITE_BASE ?? "/");
/** Absolute public URL of the site (with trailing slash). Enables canonical URLs, Open Graph URLs and sitemap.xml. */
const siteUrl = process.env.VITE_SITE_URL ? process.env.VITE_SITE_URL.replace(/\/*$/, "/") : undefined;

function normalizeBase(value: string): string {
  const trimmed = value.replace(/^\/*|\/*$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);

const absoluteUrl = (path: string) => (siteUrl ? new URL(path === "/" ? "" : `${path.slice(1)}/`, siteUrl).toString() : undefined);

function renderRoute(template: string, route: SiteRoute): string {
  const url = absoluteUrl(route.path);
  const image = siteUrl ? new URL(masterProfile.person.photo, siteUrl).toString() : undefined;
  const persona = personas.find((item) => `/${item.slug}` === route.path);

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: masterProfile.person.name,
      jobTitle: masterProfile.person.headline,
      email: masterProfile.person.email,
      sameAs: Object.values(masterProfile.person.links),
      ...(image ? { image } : {}),
      ...(url ? { url } : {}),
      knowsAbout: persona
        ? [persona.label, ...persona.targetRoles]
        : ["Technical product management", "Enterprise architecture", "Solution architecture", "Responsible AI", "Cloud architecture", "Platform engineering"],
    },
  }).replace(/</g, "\\u003c");

  const extra = [
    url ? `<link rel="canonical" href="${escapeHtml(url)}" />` : "",
    url ? `<meta property="og:url" content="${escapeHtml(url)}" />` : "",
    image ? `<meta property="og:image" content="${escapeHtml(image)}" />` : "",
    `<script type="application/ld+json">${structuredData}</script>`,
  ].filter(Boolean).join("\n    ");

  const content = [
    `<main><h1>${escapeHtml(route.heading)}</h1>`,
    ...route.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`),
    route.list?.length ? `<ul>${route.list.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "",
    `<nav aria-label="Site">${siteRoutes.map((item) => `<a href="${base}${item.path === "/" ? "" : `${item.path.slice(1)}/`}">${escapeHtml(item.heading)}</a>`).join(" ")}</nav></main>`,
  ].join("");

  return template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(route.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_m, a: string, b: string) => `${a}${escapeHtml(route.description)}${b}`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, (_m, a: string, b: string) => `${a}${escapeHtml(route.title)}${b}`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, (_m, a: string, b: string) => `${a}${escapeHtml(route.description)}${b}`)
    .replace("<!--seo-extra-->", () => extra)
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
}

/** Prerenders one index.html per route (so direct links and refreshes work on GitHub Pages), a 404 fallback, sitemap.xml and robots.txt. */
function staticRoutesPlugin(): Plugin {
  let outDir = "dist";
  return {
    name: "static-routes",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = join(outDir, "index.html");
      const template = readFileSync(indexPath, "utf8");

      for (const route of siteRoutes) {
        const html = renderRoute(template, route);
        if (route.path === "/") {
          writeFileSync(indexPath, html);
          continue;
        }
        const dir = join(outDir, route.path.slice(1));
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, "index.html"), html);
      }
      writeFileSync(join(outDir, "404.html"), renderRoute(template, notFoundRoute));

      if (siteUrl) {
        const urls = siteRoutes.map((route) => `  <url><loc>${absoluteUrl(route.path)}</loc></url>`).join("\n");
        writeFileSync(join(outDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
        writeFileSync(join(outDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", siteUrl)}\n`);
      } else {
        writeFileSync(join(outDir, "robots.txt"), "User-agent: *\nAllow: /\n");
        console.warn("[static-routes] VITE_SITE_URL is not set: sitemap.xml, canonical URLs and absolute Open Graph URLs were skipped.");
      }
    },
  };
}

/** Lists the PDFs present in public/resumes so the UI only offers downloads that exist. */
function resumeFiles(): string[] {
  const dir = resolve(__dirname, "public", "resumes");
  return existsSync(dir) ? readdirSync(dir).filter((name) => name.toLowerCase().endsWith(".pdf")) : [];
}

export default defineConfig({
  base,
  plugins: [react(), staticRoutesPlugin()],
  define: {
    __RESUME_FILES__: JSON.stringify(resumeFiles()),
  },
  server: { host: "127.0.0.1" },
});
