import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import GitHubActivity from "../components/GitHubActivity";
import ProjectDetails from "../components/ProjectDetails";
import ProjectLinks, { GithubIcon, linkBtn } from "../components/ProjectLinks";
import { myProjects } from "../constants";

const TagPills = ({ tags, limit }) => (
  <div className="flex flex-wrap gap-1.5">
    {(limit ? tags.slice(0, limit) : tags).map((tag) => (
      <span
        key={tag.id}
        className="px-2 py-0.5 text-xs rounded-full bg-white/5 border border-white/10 text-white/70"
      >
        {tag.name}
      </span>
    ))}
  </div>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-400/10 text-amber-300 border border-amber-300/30">
    🏆 {children}
  </span>
);

const FeaturedProject = ({ project, onOpen }) => (
  <article
    style={{ animation: "fadeSlideIn 0.5s ease both" }}
    className="group relative grid overflow-hidden border cursor-pointer md:grid-cols-5 rounded-2xl border-white/10 bg-gradient-to-br from-[#0e1230] to-[#06091f] hover:border-white/25 transition-colors"
    onClick={onOpen}
  >
    <div className="relative overflow-hidden md:col-span-3 aspect-[16/9] md:aspect-auto">
      {project.video ? (
        <video
          src={project.video}
          poster={project.poster || project.image}
          className="absolute inset-0 object-cover w-full h-full"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${project.title} demo`}
        />
      ) : (
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
        />
      )}
      {!project.video && (
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-[#0b0f2a]/80" />
      )}
      <span className="absolute px-2.5 py-1 text-xs font-semibold tracking-wider uppercase rounded-md top-4 left-4 bg-black/60 backdrop-blur text-white/90 border border-white/15">
        Featured
      </span>
    </div>
    <div className="flex flex-col gap-4 p-6 md:col-span-2 md:p-8">
      {project.badge && <Badge>{project.badge}</Badge>}
      <h2 className="text-2xl font-bold leading-tight md:text-3xl">{project.title}</h2>
      <p className="text-sm leading-relaxed text-neutral-400 md:text-base">{project.description}</p>
      <TagPills tags={project.tags} />
      <div className="flex flex-wrap items-center gap-3 pt-2 mt-auto">
        <ProjectLinks project={project} size="lg" />
        <Link
          to={`/projects/${project.slug}`}
          onClick={(e) => e.stopPropagation()}
          className="text-sm underline text-white/70 hover:text-white underline-offset-4"
        >
          Case study →
        </Link>
      </div>
    </div>
  </article>
);

const ProjectCard = ({ project, onOpen, index }) => (
  <article
    style={{ animation: "fadeSlideIn 0.4s ease both", animationDelay: `${Math.min(index * 0.05, 0.3)}s` }}
    onClick={onOpen}
    className="flex flex-col overflow-hidden border cursor-pointer group rounded-2xl border-white/10 bg-[#0a0d24] hover:border-white/25 hover:-translate-y-1 transition-[transform,border-color] duration-200"
  >
    <div className="relative overflow-hidden aspect-[2.2/1]">
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d24] via-transparent to-transparent" />
      {project.year && (
        <span className="absolute px-2 py-0.5 text-xs rounded-md top-3 right-3 bg-black/60 backdrop-blur text-white/80">
          {project.year}
        </span>
      )}
    </div>
    <div className="flex flex-col flex-1 gap-3 p-5">
      {project.badge && (
        <div>
          <Badge>{project.badge}</Badge>
        </div>
      )}
      <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
      <p className="text-sm text-neutral-400 line-clamp-3">{project.description}</p>
      <TagPills tags={project.tags} limit={4} />
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 mt-auto border-t border-white/5">
        <ProjectLinks project={project} />
        <span className="text-sm text-white/50 group-hover:text-white transition-colors">Details →</span>
      </div>
    </div>
  </article>
);

const Projects = () => {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const featured = myProjects.find((p) => p.featured);
  const rest = myProjects.filter((p) => p !== featured);

  const categories = useMemo(
    () => ["All", ...new Set(myProjects.flatMap((p) => p.categories || []))],
    []
  );
  const filtered = active === "All" ? rest : rest.filter((p) => p.categories?.includes(active));

  const stats = [
    { value: myProjects.length, label: "Projects shipped" },
    { value: myProjects.filter((p) => p.badge).length, label: "Award-winning builds" },
    { value: myProjects.filter((p) => p.live).length, label: "Live demos" },
  ];

  return (
    <section id="work" className="relative section-spacing">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-sm tracking-widest uppercase text-sand">Selected work</p>
          <h1 className="text-heading">Things I&apos;ve built</h1>
          <p className="max-w-xl mt-3 subtext">
            Agentic AI, RAG and on-device ML systems, from hackathon finales to production. Click any project for the full story.
          </p>
        </div>
        <dl className="flex gap-6 md:gap-10">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-bold md:text-4xl">{s.value}</dd>
              <dd className="text-xs text-neutral-500">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {featured && (
        <div className="mt-10">
          <FeaturedProject project={featured} onOpen={() => setSelected(featured)} />
        </div>
      )}

      <div className="flex flex-wrap gap-2 mt-12" role="tablist" aria-label="Filter projects">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`px-4 py-1.5 text-sm rounded-full border cursor-pointer transition-all duration-150 ${
              active === c
                ? "bg-white text-black border-white"
                : "bg-transparent text-white/70 border-white/15 hover:border-white/40 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* keyed by filter so cards replay their entrance animation on change */}
      <div key={active} className="grid gap-5 mt-6 sm:grid-cols-2">
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} onOpen={() => setSelected(project)} />
        ))}
      </div>

      <GitHubActivity />

      <div className="flex justify-center mt-12">
        <a
          href="https://github.com/moksh008"
          target="_blank"
          rel="noreferrer"
          className={`${linkBtn} px-5 py-2 bg-[#141836] text-white/85 border-white/20 hover:bg-[#1f244a] hover:border-white/40`}
        >
          <GithubIcon /> More on GitHub
        </a>
      </div>

      <AnimatePresence>
        {selected && <ProjectDetails project={selected} closeModal={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
