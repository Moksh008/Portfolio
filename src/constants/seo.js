import { blogPosts } from "./index.js";

export const SITE_NAME = "Moksh K.";
export const SITE_URL = "https://mokshk.vercel.app";

export const PAGE_META = {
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

export const getPost = (pathname) => {
  const match = pathname.match(/^\/blogs\/(.+)$/);
  return match ? blogPosts.find((p) => p.id === match[1]) : undefined;
};

export const normalizePath = (pathname) => pathname.replace(/\/$/, "") || "/";

export const getMeta = (pathname) => {
  const post = getPost(pathname);
  if (post) {
    return {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.description || PAGE_META["/blogs"].description,
    };
  }
  return PAGE_META[normalizePath(pathname)] || PAGE_META["/"];
};

export const getUrl = (pathname) => `${SITE_URL}${normalizePath(pathname) === "/" ? "/" : normalizePath(pathname)}`;
