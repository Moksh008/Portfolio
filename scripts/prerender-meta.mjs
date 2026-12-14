// Post-build: emit dist/<route>/index.html for every route with route-specific
// <title>, description, canonical and Open Graph / Twitter tags, so crawlers and
// link-preview scrapers that don't run JavaScript still see the right metadata.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { PAGE_META, SITE_URL, getMeta, getUrl } from "../src/constants/seo.js";
import { blogPosts, myProjects } from "../src/constants/index.js";

const dist = new URL("../dist/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const template = readFileSync(join(dist, "index.html"), "utf8");

const esc = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const setAttr = (html, selectorRe, attr, value) =>
  html.replace(selectorRe, (tag) => tag.replace(new RegExp(`${attr}="[^"]*"`), `${attr}="${esc(value)}"`));

const render = (pathname, image) => {
  const meta = getMeta(pathname);
  const url = getUrl(pathname);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = setAttr(html, /<meta name="description"[^>]*>/, "content", meta.description);
  html = setAttr(html, /<link rel="canonical"[^>]*>/, "href", url);
  html = setAttr(html, /<meta property="og:url"[^>]*>/, "content", url);
  html = setAttr(html, /<meta property="og:title"[^>]*>/, "content", meta.title);
  html = setAttr(html, /<meta property="og:description"[^>]*>/, "content", meta.description);
  html = setAttr(html, /<meta name="twitter:url"[^>]*>/, "content", url);
  html = setAttr(html, /<meta name="twitter:title"[^>]*>/, "content", meta.title);
  html = setAttr(html, /<meta name="twitter:description"[^>]*>/, "content", meta.description);
  if (image) {
    html = setAttr(html, /<meta property="og:image"[^>]*>/, "content", `${SITE_URL}${image}`);
    html = setAttr(html, /<meta name="twitter:image"[^>]*>/, "content", `${SITE_URL}${image}`);
  }
  return html;
};

const routes = [
  ...Object.keys(PAGE_META).filter((r) => r !== "/").map((r) => ({ path: r })),
  ...blogPosts.map((p) => ({ path: `/blogs/${p.id}`, image: p.image })),
  ...myProjects.map((p) => ({ path: `/projects/${p.slug}`, image: p.image })),
];

for (const { path, image } of routes) {
  const dir = join(dist, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), render(path, image));
}
console.log(`prerender-meta: wrote ${routes.length} route pages`);
