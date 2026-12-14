import { blogPosts, myProjects } from "./index.js";

export const SITE_NAME = "Moksh Kulshrestha";
export const SITE_URL = "https://mokshk.tech";

export const PAGE_META = {
  "/": {
    title: "Moksh Kulshrestha — AI/ML Engineer",
    description:
      "Moksh Kulshrestha — AI/ML engineer and full-stack developer building agentic AI systems, GraphRAG pipelines, and production web apps.",
  },
  "/about": {
    title: `About | ${SITE_NAME}`,
    description: "About Moksh Kulshrestha — background, skills and interests in AI/ML and full-stack development.",
  },
  "/projects": {
    title: `Projects | ${SITE_NAME}`,
    description: "Projects by Moksh Kulshrestha: Satark UPI scam shield, MCP gateway, agentic AI, GraphRAG, generative AI and full-stack applications.",
  },
  "/experiences": {
    title: `Experience | ${SITE_NAME}`,
    description: "Work experience, hackathon wins and achievements of Moksh Kulshrestha, including Top 8 at RAKSHAM (IIT Delhi x Amazon).",
  },
  "/certificates": {
    title: `Certificates | ${SITE_NAME}`,
    description: "Achievements of Moksh Kulshrestha: Top 8 at RAKSHAM (IIT Delhi x Amazon x I4C), Amazon Smbhav 2026 invitee, 1st Place GenAI Hackathon at IIT Bhubaneswar, and more.",
  },
  "/gallery": {
    title: `Photos of Moksh Kulshrestha — Hackathons, Summits & Events`,
    description: "Photos of Moksh Kulshrestha at hackathon finales, summits and events: RAKSHAM at IIT Delhi, Bharat Mandapam, IIT Bhubaneswar, HackIndia and more.",
  },
  "/blogs": {
    title: `Blog | ${SITE_NAME}`,
    description: "Build logs and deep dives by Moksh Kulshrestha: how Satark, the Mini MCP Gateway, ORCA and other AI projects were built, plus notes on agentic AI and GraphRAG.",
  },
  "/workspace": {
    title: `The Workspace | ${SITE_NAME}`,
    description:
      "Step into Moksh Kulshrestha's 3D workspace: projects on the monitor, hackathon trophies on the shelf, system designs on the whiteboard and the Satark demo playing on the phone.",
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

export const getProject = (pathname) => {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? myProjects.find((p) => p.slug === match[1]) : undefined;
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
  const project = getProject(pathname);
  if (project) {
    return {
      title: `${project.title.split(" — ")[0]} — ${project.title.split(" — ")[1] || "Project"} | ${SITE_NAME}`,
      description: project.description,
    };
  }
  return PAGE_META[normalizePath(pathname)] || PAGE_META["/"];
};

export const getUrl = (pathname) => `${SITE_URL}${normalizePath(pathname) === "/" ? "/" : normalizePath(pathname)}`;
