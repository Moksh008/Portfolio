const ArrowUpRight = ({ className = "size-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

export const GithubIcon = ({ className = "size-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

export const linkBtn =
  "inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md border transition-all duration-150 active:scale-[0.97]";

const ProjectLinks = ({ project, size = "sm" }) => (
  <div className="flex flex-wrap gap-2">
    {project.live && (
      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className={`${linkBtn} bg-white text-black border-white hover:bg-white/85 ${size === "lg" ? "px-4 py-2" : ""}`}
      >
        Live demo <ArrowUpRight />
      </a>
    )}
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className={`${linkBtn} bg-[#141836] text-white/85 border-white/20 hover:bg-[#1f244a] hover:border-white/40 ${size === "lg" ? "px-4 py-2" : ""}`}
      >
        <GithubIcon /> Code
      </a>
    )}
  </div>
);

export default ProjectLinks;
