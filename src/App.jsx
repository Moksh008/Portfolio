import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Footer from "./sections/Footer";
import PageLayout from "./components/PageLayout";
import { blogPosts } from "./constants";

// Route-level code splitting keeps the heavy 3D / globe bundles off the initial load
const Hero = lazy(() => import("./sections/Hero"));
const About = lazy(() => import("./sections/About"));
const Projects = lazy(() => import("./sections/Projects"));
const Experiences = lazy(() => import("./sections/Experiences"));
const Certificate = lazy(() => import("./sections/Certificate"));
const Contact = lazy(() => import("./sections/Contact"));
const Blogs = lazy(() => import("./sections/Blogs"));
const BlogPostDetail = lazy(() => import("./sections/BlogPostDetail"));

const SITE_NAME = "Moksh K.";

const PAGE_META = {
  "/": {
    title: "Moksh K. — AI/ML Engineer & Full-Stack Developer",
    description:
      "Moksh Kulshrestha — AI/ML engineer and full-stack developer building agentic AI systems, GraphRAG pipelines, and production web apps.",
  },
  "/about": {
    title: `About | ${SITE_NAME}`,
    description: "About Moksh Kulshrestha — background, skills and interests in AI/ML and full-stack development.",
  },
  "/projects": {
    title: `Projects | ${SITE_NAME}`,
    description: "Projects by Moksh Kulshrestha: agentic AI, GraphRAG, generative AI and full-stack applications.",
  },
  "/experiences": {
    title: `Experience | ${SITE_NAME}`,
    description: "Work experience, hackathon wins and achievements of Moksh Kulshrestha.",
  },
  "/certificates": {
    title: `Certificates | ${SITE_NAME}`,
    description: "Certifications and courses completed by Moksh Kulshrestha.",
  },
  "/blogs": {
    title: `Blogs | ${SITE_NAME}`,
    description: "Articles on agentic AI, GraphRAG, Web3 and machine learning by Moksh Kulshrestha.",
  },
  "/contact": {
    title: `Contact | ${SITE_NAME}`,
    description: "Get in touch with Moksh Kulshrestha.",
  },
};

// Updates <title> and meta description on every route change
const PageMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const blogMatch = pathname.match(/^\/blogs\/(.+)$/);
    const post = blogMatch && blogPosts.find((p) => p.id === blogMatch[1]);
    const meta = post
      ? {
          title: `${post.title} | ${SITE_NAME}`,
          description: post.description || PAGE_META["/blogs"].description,
        }
      : PAGE_META[pathname.replace(/\/$/, "") || "/"] || PAGE_META["/"];

    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description);
  }, [pathname]);

  return null;
};

const page = (Component) => (
  <PageLayout>
    <Component />
  </PageLayout>
);

const App = () => {
  return (
    <div className="w-full relative bg-black">
      <PageMeta />
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={page(About)} />
          <Route path="/projects" element={page(Projects)} />
          <Route path="/experiences" element={page(Experiences)} />
          <Route path="/certificates" element={page(Certificate)} />
          <Route path="/blogs" element={page(Blogs)} />
          <Route path="/blogs/:id" element={page(BlogPostDetail)} />
          <Route path="/contact" element={page(Contact)} />
        </Routes>
      </Suspense>

      {/* Global Footer */}
      <main className="container mx-auto max-w-7xl">
        <Footer />
      </main>
    </div>
  );
};

export default App;
