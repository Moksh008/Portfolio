import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import ProjectLinks from "./ProjectLinks";
import PipelineDiagram from "./PipelineDiagram";

const ProjectDetails = ({ project, closeModal }) => {
  const { title, description, subDescription, image, tags, badge, categories, year, video, poster, pipeline, slug } = project;

  // Close on Escape and lock background scroll while open
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [closeModal]);

  // Portal to <body>: the page wrapper keeps a transform from its entrance
  // animation, which would otherwise trap this fixed overlay inside it.
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto border shadow-2xl rounded-2xl bg-gradient-to-b from-[#0e1230] to-[#06091f] border-white/10"
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          aria-label="Close"
          className="absolute z-10 p-2 rounded-md cursor-pointer top-4 right-4 bg-black/60 backdrop-blur hover:bg-white/20"
        >
          <img src="/assets/close.svg" alt="" className="w-5 h-5" />
        </button>
        {video ? (
          <video
            src={video}
            poster={poster || image}
            className="w-full bg-black aspect-video rounded-t-2xl"
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${title} demo video`}
          />
        ) : (
          <div className="relative">
            <img src={image} alt={title} className="w-full aspect-[2.2/1] object-cover rounded-t-2xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e1230] via-transparent to-transparent rounded-t-2xl" />
          </div>
        )}
        <div className={`relative p-6 md:p-8 ${video ? "" : "-mt-8"}`}>
          <div className="flex flex-wrap items-center gap-2 mb-3">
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
          <h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">{title}</h2>
          <p className="mb-6 leading-relaxed text-neutral-300">{description}</p>

          <h3 className="mb-3 text-sm font-semibold tracking-widest uppercase text-sand">Highlights</h3>
          <ul className="mb-6 space-y-3">
            {subDescription.map((item, i) => (
              <li key={i} className="flex gap-3 leading-relaxed text-neutral-400">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-lavender" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {pipeline && (
            <>
              <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-sand">How it works</h3>
              <div className="mb-8">
                <PipelineDiagram steps={pipeline} />
              </div>
            </>
          )}

          <h3 className="mb-3 text-sm font-semibold tracking-widest uppercase text-sand">Tech stack</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag) => (
              <span key={tag.id} className="px-3 py-1 text-sm rounded-full bg-white/5 border border-white/10 text-white/80">
                {tag.name}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ProjectLinks project={project} size="lg" />
            {slug && (
              <Link
                to={`/projects/${slug}`}
                onClick={closeModal}
                className="text-sm underline text-white/70 hover:text-white underline-offset-4"
              >
                Open full case study →
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

export default ProjectDetails;
