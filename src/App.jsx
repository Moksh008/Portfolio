import { lazy, Suspense, useEffect } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";

import Footer from "./sections/Footer";
import PageLayout from "./components/PageLayout";
import CommandPalette from "./components/CommandPalette";
import { SITE_URL, getMeta, getPost, getProject, getUrl } from "./constants/seo";

// Route-level code splitting keeps the heavy 3D / globe bundles off the initial load
const Hero = lazy(() => import("./sections/Hero"));
const About = lazy(() => import("./sections/About"));
const Projects = lazy(() => import("./sections/Projects"));
const Experiences = lazy(() => import("./sections/Experiences"));
const Certificate = lazy(() => import("./sections/Certificate"));
const Gallery = lazy(() => import("./sections/Gallery"));
const Contact = lazy(() => import("./sections/Contact"));
const Blogs = lazy(() => import("./sections/Blogs"));
const BlogPostDetail = lazy(() => import("./sections/BlogPostDetail"));
const ProjectPage = lazy(() => import("./sections/ProjectPage"));
// Three.js room: only downloaded when someone opens /workspace
const Workspace = lazy(() => import("./sections/Workspace"));

// Start each new page at the top (keeps position when only the query changes)
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Updates <title> and meta description on every route change
const PageMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const post = getPost(pathname);
    const meta = getMeta(pathname);
    const url = getUrl(pathname);
    const setMeta = (selector, attr, value) =>
      document.querySelector(selector)?.setAttribute(attr, value);

    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[name="twitter:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", meta.title);
    setMeta('meta[name="twitter:description"]', "content", meta.description);
    const shareImage = post?.image || getProject(pathname)?.image;
    if (shareImage) {
      const img = `${SITE_URL}${shareImage}`;
      setMeta('meta[property="og:image"]', "content", img);
      setMeta('meta[name="twitter:image"]', "content", img);
    }

    // Per-article structured data
    const LD_ID = "article-ld";
    document.getElementById(LD_ID)?.remove();
    if (post) {
      const ld = document.createElement("script");
      ld.id = LD_ID;
      ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: post.image ? `${SITE_URL}${post.image}` : undefined,
        author: { "@type": "Person", name: post.author || "Moksh Kulshrestha", url: `${SITE_URL}/` },
        mainEntityOfPage: url,
        keywords: post.tags?.join(", "),
      });
      document.head.appendChild(ld);
    }
  }, [pathname]);

  return null;
};

const page = (Component) => (
  <PageLayout>
    <Component />
  </PageLayout>
);

const App = () => {
  const { pathname } = useLocation();
  const immersive = pathname.startsWith("/workspace");
  return (
    <div className="w-full relative bg-black">
      <PageMeta />
      <ScrollToTop />
      <CommandPalette />
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={page(About)} />
          <Route path="/projects" element={page(Projects)} />
          <Route path="/projects/:slug" element={page(ProjectPage)} />
          <Route path="/workspace" element={<Workspace />} />
          <Route path="/atlas" element={<Navigate to="/workspace" replace />} />
          <Route path="/experiences" element={page(Experiences)} />
          <Route path="/certificates" element={page(Certificate)} />
          <Route path="/gallery" element={page(Gallery)} />
          <Route path="/blogs" element={page(Blogs)} />
          <Route path="/blogs/:id" element={page(BlogPostDetail)} />
          <Route path="/contact" element={page(Contact)} />
        </Routes>
      </Suspense>

      {/* Global Footer (hidden in the full-screen 3D workspace) */}
      {!immersive && (
        <div className="container mx-auto max-w-7xl">
          <Footer />
        </div>
      )}
    </div>
  );
};

export default App;
