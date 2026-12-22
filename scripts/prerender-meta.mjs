// Post-build: emit dist/<route>/index.html for every route with route-specific
// <title>, description, canonical and Open Graph / Twitter tags, so crawlers and
// link-preview scrapers that don't run JavaScript still see the right metadata.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { PAGE_META, SITE_URL, getMeta, getUrl } from "../src/constants/seo.js";
import { blogPosts, gallery, myProjects } from "../src/constants/index.js";

const dist = new URL("../dist/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const template = readFileSync(join(dist, "index.html"), "utf8");

const esc = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const setAttr = (html, selectorRe, attr, value) =>
  html.replace(selectorRe, (tag) => tag.replace(new RegExp(`${attr}="[^"]*"`), `${attr}="${esc(value)}"`));

// --- Structured data -------------------------------------------------------
const abs = (p) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);
const PERSON = { "@id": `${SITE_URL}/#person` };
// Full Person node: Google's image-metadata parser wants a typed Person/Organization
// for `creator`, and a bare @id reference resolves to "Thing" on pages that don't
// define the node.
const PERSON_FULL = { ...PERSON, "@type": "Person", name: "Moksh Kulshrestha", url: `${SITE_URL}/` };
const PHOTO = "/assets/moksh-kulshrestha.jpg";

const imageObject = (src, name, caption) => ({
  "@type": "ImageObject",
  contentUrl: abs(src),
  url: abs(src),
  name,
  ...(caption && { caption }),
  creator: PERSON_FULL,
  creditText: "Moksh Kulshrestha",
  copyrightNotice: "© Moksh Kulshrestha",
  license: `${SITE_URL}/contact`,
  acquireLicensePage: `${SITE_URL}/contact`,
});

const jsonLdFor = (path) => {
  if (path === "/about") {
    return {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: getUrl(path),
      name: "About Moksh Kulshrestha",
      mainEntity: PERSON,
      primaryImageOfPage: imageObject(PHOTO, "Moksh Kulshrestha", "Moksh Kulshrestha, AI/ML Engineer"),
    };
  }
  if (path === "/gallery") {
    return {
      "@context": "https://schema.org",
      "@type": "ImageGallery",
      url: getUrl(path),
      name: "Photos of Moksh Kulshrestha",
      about: PERSON,
      author: PERSON,
      image: gallery.map((g) => imageObject(g.src, `${g.title} — Moksh Kulshrestha`, g.caption)),
    };
  }
  const post = blogPosts.find((p) => path === `/blogs/${p.id}`);
  if (post) {
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      url: getUrl(path),
      image: abs(post.image),
      author: { ...PERSON, "@type": "Person", name: "Moksh Kulshrestha", url: `${SITE_URL}/` },
      keywords: post.tags.join(", "),
    };
  }
  const project = myProjects.find((p) => path === `/projects/${p.slug}`);
  if (project) {
    return {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      url: getUrl(path),
      image: abs(project.image),
      creator: PERSON,
      ...(project.year && { dateCreated: project.year }),
    };
  }
  return null;
};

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
  const ld = jsonLdFor(pathname);
  if (ld) {
    const json = JSON.stringify(ld).replace(/</g, "\\u003c");
    html = html.replace("</head>", `  <script type="application/ld+json">${json}</script>\n  </head>`);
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

// --- Sitemap with images (Google Images reads <image:image>) ----------------
const imagesFor = (path) => {
  if (path === "/") return ["/assets/moksh-kulshrestha.webp"];
  if (path === "/about") return [PHOTO];
  if (path === "/gallery") return gallery.map((g) => g.src);
  const post = blogPosts.find((p) => path === `/blogs/${p.id}`);
  if (post?.image) return [post.image];
  const project = myProjects.find((p) => path === `/projects/${p.slug}`);
  if (project) return [project.image, project.poster].filter(Boolean);
  return [];
};
const priority = (path) => (path === "/" ? "1.0" : ["/projects", "/about", "/gallery", "/blogs"].includes(path) ? "0.9" : "0.7");
const xmlEsc = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const today = new Date().toISOString().slice(0, 10);
const urls = ["/", ...routes.map((r) => r.path)].map((path) => {
  const imgs = [...new Set(imagesFor(path))]
    .map((src) => `\n    <image:image><image:loc>${xmlEsc(abs(encodeURI(src)))}</image:loc></image:image>`)
    .join("");
  return `  <url>\n    <loc>${xmlEsc(getUrl(path))}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority(path)}</priority>${imgs}\n  </url>`;
});
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`;
writeFileSync(join(dist, "sitemap.xml"), sitemap);
console.log(`prerender-meta: sitemap with ${urls.length} pages and ${(sitemap.match(/<image:loc>/g) || []).length} images`);
