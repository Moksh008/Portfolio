import { Fragment, useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { blogPosts, myProjects } from "../constants";
import PipelineDiagram from "../components/PipelineDiagram";

// ---------------------------------------------------------------------------
// Tiny markdown-ish renderer for the post bodies in constants
// ---------------------------------------------------------------------------
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Strip the common leading indentation so posts can be written indented or not
const dedent = (text) => {
  const lines = text.replace(/^\n+|\s+$/g, "").split("\n");
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join("\n");
};

// **bold**, *italic*, `code` and [links](url)
const Inline = ({ text }) => {
  const parts = [];
  const re = /(\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|(?<![\w*])\*([^*\s][^*]*?)\*(?![\w*]))/g;
  let last = 0;
  let m;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[2]) parts.push(<strong key={k++} className="font-semibold text-white">{m[2]}</strong>);
    else if (m[3]) parts.push(<code key={k++} className="px-1.5 py-0.5 text-[0.9em] rounded bg-white/10 text-aqua font-mono">{m[3]}</code>);
    else if (m[4]) {
      const internal = m[5].startsWith("/");
      parts.push(
        internal ? (
          <Link key={k++} to={m[5]} className="underline text-aqua underline-offset-2 hover:text-white">{m[4]}</Link>
        ) : (
          <a key={k++} href={m[5]} target="_blank" rel="noreferrer" className="underline text-aqua underline-offset-2 hover:text-white">{m[4]}</a>
        )
      );
    } else if (m[6]) parts.push(<em key={k++} className="text-white/90">{m[6]}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((p, i) => <Fragment key={i}>{p}</Fragment>);
};

const parseBlocks = (content) => {
  const text = dedent(content);
  const blocks = [];
  // keep fenced code together even if it contains blank lines
  const chunks = text.split(/(```[\s\S]*?```)/g);
  chunks.forEach((chunk) => {
    if (chunk.startsWith("```")) return blocks.push(chunk.trim());
    chunk
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean)
      .forEach((b) => blocks.push(b));
  });
  return blocks;
};

function Block({ block, project }) {
  if (block.startsWith("```")) {
    const lines = block.split("\n");
    const language = lines[0].replace("```", "").trim();
    const code = lines.slice(1, -1).join("\n");
    return (
      <figure className="my-2 overflow-hidden border rounded-xl border-white/10 bg-[#070a1c]">
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/[0.03]">
          <span className="flex gap-1.5" aria-hidden>
            <span className="rounded-full size-2.5 bg-[#ff5f57]" />
            <span className="rounded-full size-2.5 bg-[#febc2e]" />
            <span className="rounded-full size-2.5 bg-[#28c840]" />
          </span>
          <span className="font-mono text-[11px] tracking-wider uppercase text-white/40">{language || "code"}</span>
        </div>
        <pre className="p-4 overflow-x-auto font-mono text-[13px] leading-relaxed text-emerald-300">
          <code>{code}</code>
        </pre>
      </figure>
    );
  }

  if (block.startsWith(":::pipeline")) {
    if (!project?.pipeline) return null;
    return (
      <figure className="p-4 my-2 border rounded-2xl border-white/10 bg-gradient-to-br from-[#10143a] to-[#070a1f] md:p-6">
        <figcaption className="mb-4 text-[11px] tracking-[0.2em] uppercase text-lavender">How it works</figcaption>
        <PipelineDiagram steps={project.pipeline} />
      </figure>
    );
  }

  if (block.startsWith(":::stats")) {
    const stats = block
      .split("\n")
      .slice(1)
      .map((l) => l.split("|").map((x) => x.trim()))
      .filter((x) => x.length === 2);
    return (
      <div className="grid grid-cols-2 gap-3 my-2 md:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="p-4 border rounded-xl border-white/10 bg-white/[0.03]">
            <p className="text-xl font-bold text-transparent md:text-2xl bg-clip-text bg-gradient-to-r from-white to-aqua">{value}</p>
            <p className="mt-1 text-xs leading-snug text-neutral-400">{label}</p>
          </div>
        ))}
      </div>
    );
  }

  if (block.startsWith(":::callout")) {
    return (
      <aside className="relative p-5 my-2 overflow-hidden border rounded-xl border-aqua/30 bg-aqua/[0.06]">
        <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-aqua to-lavender" />
        <p className="text-base leading-relaxed text-white/90">
          <span className="mr-2" aria-hidden>💡</span>
          <Inline text={block.replace(":::callout", "").trim()} />
        </p>
      </aside>
    );
  }

  if (block.startsWith(":::video")) {
    if (!project?.video) return null;
    return (
      <video
        src={project.video}
        poster={project.poster}
        controls
        muted
        playsInline
        preload="none"
        className="w-full my-2 border rounded-xl border-white/10"
      />
    );
  }

  if (block.startsWith("### ")) {
    const t = block.slice(4);
    return <h3 id={slugify(t)} className="pt-2 text-xl font-semibold text-white scroll-mt-28 md:text-2xl">{t}</h3>;
  }
  if (block.startsWith("## ")) {
    const t = block.slice(3);
    return (
      <h2 id={slugify(t)} className="pt-8 text-2xl font-bold tracking-tight text-white scroll-mt-28 md:text-3xl">
        {t}
      </h2>
    );
  }
  if (block.startsWith("---")) return <hr className="my-6 border-white/10" />;
  if (block.startsWith("> ")) {
    return (
      <blockquote className="py-1 pl-5 my-2 text-lg italic border-l-2 border-lavender text-white/85">
        <Inline text={block.replace(/^>\s?/gm, "")} />
      </blockquote>
    );
  }
  if (/^\d+\.\s/.test(block)) {
    return (
      <ol className="pl-1 space-y-3">
        {block.split("\n").map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex-none grid mt-0.5 text-xs font-semibold rounded-full size-6 place-items-center bg-lavender/20 text-lavender">{i + 1}</span>
            <span><Inline text={item.replace(/^\d+\.\s*/, "")} /></span>
          </li>
        ))}
      </ol>
    );
  }
  if (block.startsWith("- ")) {
    return (
      <ul className="pl-1 space-y-2">
        {block.split("\n").map((item, i) => (
          <li key={i} className="flex gap-3">
            <span className="flex-none mt-2.5 rounded-full size-1.5 bg-aqua" />
            <span><Inline text={item.replace(/^-\s*/, "")} /></span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <Inline text={block.replace(/\s*\n\s*/g, " ")} />
    </p>
  );
}

// ---------------------------------------------------------------------------
const ReadingProgress = () => {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-50 h-0.5 pointer-events-none" aria-hidden>
      <div className="h-full origin-left bg-gradient-to-r from-aqua via-lavender to-fuchsia" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
};

const TableOfContents = ({ headings }) => {
  const [active, setActive] = useState(headings[0]?.id);
  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [headings]);
  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 text-[11px] tracking-[0.2em] uppercase text-white/40">On this page</p>
      <ul className="space-y-1 border-l border-white/10">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`block py-1 -ml-px pl-3 border-l transition-colors leading-snug ${
                active === h.id ? "border-aqua text-white" : "border-transparent text-white/45 hover:text-white/80"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

const ActionLink = ({ href, children, tone = "default" }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
      tone === "linkedin"
        ? "bg-[#0077b5]/20 hover:bg-[#0077b5]/40 text-sky-300 border-[#0077b5]/40"
        : tone === "primary"
          ? "bg-white text-black border-white hover:bg-white/85"
          : "bg-white/5 hover:bg-white/10 text-white border-white/15"
    }`}
  >
    {children}
  </a>
);

// ---------------------------------------------------------------------------
const BlogPostDetail = () => {
  const { id } = useParams();
  const index = blogPosts.findIndex((p) => String(p.id) === String(id));
  const post = blogPosts[index];
  const project = post?.project ? myProjects.find((p) => p.slug === post.project) : null;

  const blocks = useMemo(() => (post?.content ? parseBlocks(post.content) : []), [post]);
  const headings = useMemo(
    () => blocks.filter((b) => b.startsWith("## ")).map((b) => ({ text: b.slice(3), id: slugify(b.slice(3)) })),
    [blocks]
  );

  if (!post) {
    return (
      <div className="py-20 text-center text-white">
        <h2 className="mb-4 text-3xl font-bold">Article Not Found</h2>
        <p className="mb-8 text-neutral-400">The requested blog post could not be located.</p>
        <Link to="/blogs" className="px-6 py-2.5 rounded-lg bg-[#141836] hover:bg-[#1f244a] text-white font-medium border border-white/20">
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  const prev = blogPosts[index - 1];
  const next = blogPosts[index + 1];
  const related = blogPosts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);

  return (
    <article className="py-6 text-white">
      <ReadingProgress />

      {/* Header */}
      <header className="max-w-3xl mx-auto space-y-5 text-center">
        <Link to="/blogs" className="inline-flex items-center gap-1.5 text-sm text-white/50 hover:text-white">
          ← All articles
        </Link>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-400">
          <span className="px-2.5 py-1 font-semibold border rounded-full text-aqua border-aqua/30 bg-aqua/10">{post.category}</span>
          <span>{post.date}</span>
          <span aria-hidden>·</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="text-3xl font-bold leading-[1.15] tracking-tight md:text-5xl text-balance">{post.title}</h1>
        <p className="text-lg leading-relaxed text-neutral-300 text-pretty">{post.description}</p>
        <div className="flex items-center justify-center gap-3 pt-1">
          <img src="/assets/moksh-kulshrestha.webp" alt="" className="object-cover border rounded-full size-9 border-white/20" />
          <div className="text-left">
            <p className="text-sm font-medium">{post.author}</p>
            <p className="text-xs text-white/45">AI/ML Engineer</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {project && (
            <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-white text-black hover:bg-white/85">
              Project case study →
            </Link>
          )}
          {post.liveUrl && <ActionLink href={post.liveUrl}>Live demo ↗</ActionLink>}
          {post.githubUrl && <ActionLink href={post.githubUrl}>GitHub ↗</ActionLink>}
          {post.paperUrl && <ActionLink href={post.paperUrl}>📄 Research paper</ActionLink>}
          {post.linkedinUrl && <ActionLink href={post.linkedinUrl} tone="linkedin">LinkedIn post ↗</ActionLink>}
        </div>
      </header>

      {/* Cover */}
      {post.image && (
        <div className="relative max-w-5xl mx-auto mt-10 overflow-hidden border shadow-2xl rounded-2xl border-white/10 aspect-[2/1] md:aspect-[2.4/1]">
          <img src={post.image} alt="" className="object-cover w-full h-full" />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      )}

      {/* Body + table of contents */}
      <div className="grid max-w-5xl gap-12 mx-auto mt-12 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="max-w-none min-w-0 space-y-6 text-base leading-[1.8] text-neutral-300 md:text-[17px]">
          {blocks.length ? blocks.map((b, i) => <Block key={i} block={b} project={project} />) : <p>{post.description}</p>}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-6">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 text-xs border rounded-full bg-white/[0.03] text-neutral-300 border-white/10">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {headings.length > 1 && (
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <TableOfContents headings={headings} />
            </div>
          </aside>
        )}
      </div>

      <div className="max-w-5xl mx-auto mt-14 space-y-10">
        {/* Related project */}
        {project && (
          <Link
            to={`/projects/${project.slug}`}
            className="flex flex-col overflow-hidden border group md:flex-row rounded-2xl border-white/10 bg-gradient-to-br from-[#10143a] to-[#070a1f] hover:border-white/25"
          >
            <img src={project.poster || project.image} alt="" className="object-cover w-full md:w-72 aspect-video md:aspect-auto" loading="lazy" />
            <div className="p-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-lavender">The project behind this post</p>
              {project.badge && <p className="mt-2 text-xs font-semibold text-amber-300">🏆 {project.badge}</p>}
              <h3 className="mt-2 text-xl font-semibold leading-snug">{project.title}</h3>
              <p className="mt-2 text-sm text-neutral-400 line-clamp-2">{project.description}</p>
              <span className="inline-block mt-4 text-sm font-medium text-white/80 group-hover:text-white group-hover:translate-x-0.5 transition-transform">
                Read the case study →
              </span>
            </div>
          </Link>
        )}

        {/* Author */}
        <div className="flex flex-col items-center justify-between gap-6 p-6 border rounded-2xl md:flex-row border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <img src="/assets/moksh-kulshrestha.webp" alt="Moksh Kulshrestha" className="object-cover object-top border-2 rounded-full w-14 h-14 border-white/20" />
            <div>
              <h4 className="text-base font-bold">Written by Moksh Kulshrestha</h4>
              <p className="text-xs text-neutral-400">AI/ML Engineer · agentic AI & on-device ML</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link to="/contact" className="px-4 py-2 text-sm font-medium text-black bg-white rounded-lg hover:bg-white/85">
              Get in touch
            </Link>
            <Link to="/blogs" className="px-4 py-2 text-sm border rounded-lg border-white/20 hover:bg-white/10">
              More articles
            </Link>
          </div>
        </div>

        {/* Prev / next */}
        <nav className="grid gap-4 sm:grid-cols-2" aria-label="More articles">
          {prev ? (
            <Link to={`/blogs/${prev.id}`} className="p-5 border rounded-xl border-white/10 hover:border-white/30 bg-white/[0.02]">
              <p className="text-xs text-white/40">← Newer</p>
              <p className="mt-1 font-medium leading-snug line-clamp-2">{prev.title}</p>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={`/blogs/${next.id}`} className="p-5 text-right border rounded-xl border-white/10 hover:border-white/30 bg-white/[0.02]">
              <p className="text-xs text-white/40">Older →</p>
              <p className="mt-1 font-medium leading-snug line-clamp-2">{next.title}</p>
            </Link>
          )}
        </nav>

        {related.length > 0 && (
          <section>
            <p className="mb-4 text-[11px] tracking-[0.2em] uppercase text-white/40">Keep reading</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link key={r.id} to={`/blogs/${r.id}`} className="flex gap-4 p-3 border group rounded-xl border-white/10 hover:border-white/30 bg-white/[0.02]">
                  <img src={r.image} alt="" className="flex-none object-cover w-24 rounded-lg aspect-[4/3]" loading="lazy" />
                  <div className="min-w-0">
                    <p className="text-xs text-white/40">{r.readTime}</p>
                    <p className="mt-1 text-sm font-medium leading-snug line-clamp-3 group-hover:text-aqua">{r.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};

export default BlogPostDetail;
