import { Link, useParams } from "react-router-dom";
import { myProjects } from "../constants";
import ProjectLinks from "../components/ProjectLinks";
import PipelineDiagram from "../components/PipelineDiagram";

const SectionLabel = ({ children }) => (
  <h2 className="mb-4 text-sm font-semibold tracking-widest uppercase text-sand">{children}</h2>
);

const ProjectPage = () => {
  const { slug } = useParams();
  const index = myProjects.findIndex((p) => p.slug === slug);
  const project = myProjects[index];

  if (!project) {
    return (
      <div className="py-24 text-center">
        <h1 className="text-heading">Project not found</h1>
        <p className="mt-3 subtext">It may have been renamed.</p>
        <Link to="/projects" className="inline-block mt-8 underline underline-offset-4 text-white/80 hover:text-white">
          ← All projects
        </Link>
      </div>
    );
  }

  const prev = myProjects[(index - 1 + myProjects.length) % myProjects.length];
  const next = myProjects[(index + 1) % myProjects.length];
  const { title, description, subDescription, image, tags, badge, categories, year, video, poster, pipeline } = project;

  return (
    <article className="max-w-4xl mx-auto">
      <Link to="/projects" className="text-sm text-white/50 hover:text-white">
        ← All projects
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {badge && (
            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-400/10 text-amber-300 border border-amber-300/30">
              🏆 {badge}
            </span>
          )}
          {categories?.map((c) => (
            <span key={c} className="px-2.5 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-white/60">
              {c}
            </span>
          ))}
          {year && <span className="text-xs text-white/40">{year}</span>}
        </div>
        <h1 className="text-3xl font-bold leading-tight md:text-5xl text-balance">{title}</h1>
        <p className="max-w-3xl mt-4 text-lg leading-relaxed text-neutral-300">{description}</p>
        <div className="mt-6">
          <ProjectLinks project={project} size="lg" />
        </div>
      </header>

      <div className="mt-10 overflow-hidden border rounded-2xl border-white/10 bg-black">
        {video ? (
          <video
            src={video}
            poster={poster || image}
            className="w-full aspect-video"
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${title} demo video`}
          />
        ) : (
          <img src={image} alt={title} className="object-cover w-full aspect-[2.2/1]" />
        )}
      </div>

      {pipeline && (
        <section className="mt-14">
          <SectionLabel>How it works</SectionLabel>
          <PipelineDiagram steps={pipeline} />
        </section>
      )}

      <section className="mt-14">
        <SectionLabel>What I built</SectionLabel>
        <ul className="space-y-4">
          {subDescription.map((item, i) => (
            <li key={i} className="flex gap-4 leading-relaxed text-neutral-300">
              <span className="mt-1 text-sm font-semibold tabular-nums text-lavender">{String(i + 1).padStart(2, "0")}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <SectionLabel>Tech stack</SectionLabel>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag.id} className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 text-white/80">
              {tag.name}
            </span>
          ))}
        </div>
      </section>

      <section className="p-6 mt-14 border rounded-2xl border-white/10 bg-gradient-to-br from-[#0e1230] to-[#06091f]">
        <p className="font-semibold">See it on my desk</p>
        <p className="mt-1 text-sm text-neutral-400">
          Open my 3D workspace with {title.split(" — ")[0]} on the monitor{project.pipeline ? " and its design on the whiteboard" : ""}.
        </p>
        <Link
          to={`/workspace?look=monitor&project=${project.slug}`}
          className="inline-flex items-center gap-2 px-4 py-2 mt-4 text-sm font-medium rounded-lg bg-lavender/20 border border-lavender/40 hover:bg-lavender/30"
        >
          Open in the 3D workspace →
        </Link>
      </section>

      <nav className="grid gap-4 mt-14 sm:grid-cols-2" aria-label="More projects">
        {[["← Previous", prev], ["Next →", next]].map(([label, p]) => (
          <Link
            key={label}
            to={`/projects/${p.slug}`}
            className={`group p-5 border rounded-2xl border-white/10 hover:border-white/30 transition-colors ${label.startsWith("Next") ? "sm:text-right" : ""}`}
          >
            <p className="text-xs tracking-widest uppercase text-white/40">{label}</p>
            <p className="mt-1 font-semibold group-hover:text-white text-white/85">{p.title.split(" — ")[0]}</p>
          </Link>
        ))}
      </nav>
    </article>
  );
};

export default ProjectPage;
