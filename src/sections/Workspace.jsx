import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import Room from "../components/workspace/Room";
import { openCommandPalette } from "../components/CommandPalette";
import { Certificate, blogPosts, gallery, myProjects } from "../constants";

const EMAIL = "mokshkulshrestha@gmail.com";

const SHORT = (job) => {
  if (/RAKSHAM/i.test(job)) return "RAKSHAM · Top 8";
  if (/Bhubaneswar/i.test(job)) return "IIT BBS · 1st";
  if (/SharkTank/i.test(job)) return "SharkTank · Win";
  if (/HackIndia/i.test(job)) return "HackIndia · Win";
  if (/CampusLeet/i.test(job)) return "CampusLeet · Win";
  if (/Smbhav/i.test(job)) return "Smbhav 2026";
  return job.split(",")[0].slice(0, 16);
};

// The objects you can click, in the order the chips show them
const OBJECTS = [
  { id: "monitor", label: "Monitor", hint: "Projects", icon: "🖥️" },
  { id: "phone", label: "Phone", hint: "Satark demo", icon: "📱" },
  { id: "trophies:0", label: "Trophy shelf", hint: "Hackathon wins", icon: "🏆" },
  { id: "whiteboard", label: "Whiteboard", hint: "System designs", icon: "📋" },
  { id: "books:0", label: "Bookshelf", hint: "Blog posts", icon: "📚" },
  { id: "corkboard", label: "Corkboard", hint: "Photos", icon: "📌" },
  { id: "frame", label: "Photo frame", hint: "About me", icon: "🖼️" },
  { id: "neon", label: "Neon sign", hint: "Contact", icon: "💬" },
];

const TOOLTIPS = {
  monitor: "Monitor — browse projects",
  phone: "Phone — Satark demo video",
  trophies: "Trophy shelf — hackathon wins",
  whiteboard: "Whiteboard — how my systems work",
  books: "Bookshelf — blog posts",
  corkboard: "Corkboard — photos from events",
  frame: "Photo frame — about me",
  neon: "Neon sign — get in touch",
};

const Btn = ({ to, href, children, primary, onClick }) => {
  const cls = `inline-flex items-center px-3 py-1.5 text-sm rounded-md transition-colors ${
    primary ? "font-medium text-black bg-white hover:bg-white/85" : "border border-white/20 hover:bg-white/10"
  }`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls}>{children}</a>;
  return <button onClick={onClick} className={`${cls} cursor-pointer`}>{children}</button>;
};

const Stepper = ({ index, count, onChange, label }) => (
  <div className="flex items-center gap-2 text-xs text-white/60">
    <button onClick={() => onChange((index - 1 + count) % count)} className="grid border rounded-full cursor-pointer size-7 place-items-center border-white/15 hover:bg-white/10" aria-label={`Previous ${label}`}>
      ←
    </button>
    <span className="tabular-nums">
      {index + 1} / {count}
    </span>
    <button onClick={() => onChange((index + 1) % count)} className="grid border rounded-full cursor-pointer size-7 place-items-center border-white/15 hover:bg-white/10" aria-label={`Next ${label}`}>
      →
    </button>
  </div>
);

const Kicker = ({ children, color = "#33c2cc" }) => (
  <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color }}>
    {children}
  </p>
);

// ---------------------------------------------------------------------------
function PanelContent({ focus, data, monitorIndex, setMonitorIndex, boardIndex, setBoardIndex, select }) {
  const [kind, sub] = focus.split(":");
  const i = Number(sub) || 0;

  if (kind === "monitor") {
    const p = data.projects[monitorIndex];
    return (
      <>
        <div className="flex items-center justify-between pr-7">
          <Kicker>On the monitor · Projects</Kicker>
          <Stepper index={monitorIndex} count={data.projects.length} onChange={setMonitorIndex} label="project" />
        </div>
        {p.badge && <p className="mt-4 text-xs font-semibold text-amber-300">🏆 {p.badge}</p>}
        <h2 className="mt-2 text-lg font-semibold leading-snug">{p.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400 line-clamp-5">{p.description}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {p.tags?.slice(0, 6).map((t) => (
            <span key={t.id ?? t.name} className="px-2 py-0.5 text-[11px] rounded-full bg-white/5 text-white/60">
              {t.name}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-5">
          <Btn to={`/projects/${p.slug}`} primary>Case study →</Btn>
          {p.pipeline && (
            <Btn
              onClick={() => {
                setBoardIndex(Math.max(0, data.boardProjects.indexOf(p)));
                select("whiteboard");
              }}
            >
              See the diagram
            </Btn>
          )}
        </div>
      </>
    );
  }

  if (kind === "phone") {
    const p = data.projects.find((x) => x.video);
    return (
      <>
        <Kicker color="#57db96">Playing on the phone</Kicker>
        <p className="mt-4 text-xs font-semibold text-amber-300">🏆 {p.badge}</p>
        <h2 className="mt-2 text-lg font-semibold leading-snug">{p.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400 line-clamp-4">{p.description}</p>
        <video src={p.video} poster={p.poster} controls muted playsInline className="w-full mt-4 border rounded-lg border-white/10 md:hidden" />
        <div className="flex flex-wrap gap-2 mt-5">
          <Btn to={`/projects/${p.slug}`} primary>Full case study →</Btn>
        </div>
      </>
    );
  }

  if (kind === "trophies") {
    const a = data.achievements[i];
    return (
      <>
        <div className="flex items-center justify-between pr-7">
          <Kicker color="#f3c24f">Trophy shelf</Kicker>
          <Stepper index={i} count={data.achievements.length} onChange={(n) => select(`trophies:${n}`)} label="achievement" />
        </div>
        <p className="mt-4 text-xs text-[#d6995c]">{a.date}</p>
        <h2 className="mt-1 text-lg font-semibold leading-snug">{a.job}</h2>
        <p className="mt-1 text-sm text-white/50">{a.title}</p>
        <div className="mt-3 space-y-2 text-sm leading-relaxed text-neutral-400">
          {a.contents?.slice(0, 2).map((c, k) => (
            <p key={k} className="line-clamp-4">{c}</p>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-5">
          <Btn to="/certificates" primary>All achievements →</Btn>
          <Btn to="/gallery">Photos</Btn>
        </div>
      </>
    );
  }

  if (kind === "whiteboard") {
    const p = data.boardProjects[boardIndex];
    return (
      <>
        <Kicker color="#7a57db">Whiteboard · system design</Kicker>
        <p className="mt-3 text-sm text-neutral-400">Pick a project to sketch how it works:</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {data.boardProjects.map((bp, k) => (
            <button
              key={bp.slug}
              onClick={() => setBoardIndex(k)}
              className={`px-2.5 py-1 text-xs rounded-full border cursor-pointer transition-colors ${
                k === boardIndex ? "bg-white text-black border-white" : "border-white/15 text-white/70 hover:text-white hover:border-white/40"
              }`}
            >
              {bp.title.split(" — ")[0].split(" (")[0]}
            </button>
          ))}
        </div>
        <ol className="mt-4 space-y-1.5 text-sm">
          {p.pipeline.map(([label, detail], k) => (
            <li key={k} className="flex gap-2">
              <span className="text-white/35 tabular-nums">{k + 1}.</span>
              <span>
                <span className="text-white">{label}</span>
                {detail && <span className="text-neutral-500"> — {detail}</span>}
              </span>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2 mt-5">
          <Btn to={`/projects/${p.slug}`} primary>Case study →</Btn>
        </div>
      </>
    );
  }

  if (kind === "books") {
    const b = data.posts[i];
    return (
      <>
        <div className="flex items-center justify-between pr-7">
          <Kicker color="#d6995c">Bookshelf · Blog</Kicker>
          <Stepper index={i} count={data.posts.length} onChange={(n) => select(`books:${n}`)} label="post" />
        </div>
        <p className="mt-4 text-xs text-white/50">
          {b.category} · {b.date} · {b.readTime}
        </p>
        <h2 className="mt-1 text-lg font-semibold leading-snug">{b.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400 line-clamp-4">{b.description}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          <Btn to={`/blogs/${b.id}`} primary>Read post →</Btn>
          <Btn to="/blogs">All posts</Btn>
        </div>
      </>
    );
  }

  if (kind === "corkboard") {
    return (
      <>
        <Kicker color="#d6995c">Corkboard · Gallery</Kicker>
        <h2 className="mt-3 text-lg font-semibold">Hackathons, finals & milestones</h2>
        <div className="grid grid-cols-3 gap-1.5 mt-4">
          {data.photoItems.map((g) => (
            <img key={g.src} src={g.src} alt={g.title} title={g.title} className="object-cover w-full rounded-md aspect-square" loading="lazy" />
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mt-5">
          <Btn to="/gallery" primary>Open gallery →</Btn>
        </div>
      </>
    );
  }

  if (kind === "frame") {
    return (
      <>
        <Kicker>Photo frame · About</Kicker>
        <div className="flex items-center gap-3 mt-4">
          <img src="/assets/moksh-kulshrestha.webp" alt="Moksh Kulshrestha" className="object-cover rounded-full size-12" />
          <div>
            <h2 className="text-lg font-semibold leading-tight">Moksh Kulshrestha</h2>
            <p className="text-xs text-white/50">AI/ML Engineer · agentic AI & on-device ML</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-neutral-400">
          I build AI systems that hold up outside the notebook: multi-agent pipelines, GraphRAG and on-device models. Top 8 nationally at RAKSHAM (IIT Delhi × Amazon), 1st at the IIT Bhubaneswar GenAI hackathon, and one published Indian patent.
        </p>
        <div className="flex flex-wrap gap-2 mt-5">
          <Btn to="/about" primary>About me →</Btn>
          <Btn href="/assets/resume.pdf">Resume</Btn>
        </div>
      </>
    );
  }

  if (kind === "neon") {
    return <ContactPanel />;
  }
  return null;
}

function ContactPanel() {
  const [copied, setCopied] = useState(false);
  return (
    <>
      <Kicker color="#ff5fa2">Open to work</Kicker>
      <h2 className="mt-3 text-lg font-semibold leading-snug">Hiring for an AI/ML role, or want to build something together?</h2>
      <p className="mt-2 text-sm text-neutral-400">The fastest way to reach me is email. I usually reply within a day.</p>
      <div className="flex flex-wrap gap-2 mt-5">
        <Btn to="/contact" primary>Send a message →</Btn>
        <Btn
          onClick={() => {
            navigator.clipboard?.writeText(EMAIL);
            setCopied(true);
          }}
        >
          {copied ? "Copied ✓" : "Copy email"}
        </Btn>
        <Btn href="https://www.linkedin.com/in/moksh-k-6ab504231/">LinkedIn</Btn>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------
export default function Workspace() {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const reduceMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });
  const [params, setParams] = useSearchParams();
  const [ready, setReady] = useState(false);
  const [focus, setFocus] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [monitorIndex, setMonitorIndex] = useState(0);
  const [boardIndex, setBoardIndex] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const data = useMemo(() => {
    const photoItems = gallery.filter((g) => g.category !== "Milestones").slice(0, 6);
    return {
      projects: myProjects,
      boardProjects: myProjects.filter((p) => p.pipeline?.length),
      achievements: Certificate.map((a) => ({ ...a, gold: /winner|1st/i.test(a.job), short: SHORT(a.job) })),
      posts: blogPosts,
      photoItems,
      photos: photoItems.map((g) => g.src),
      profile: "/assets/moksh-kulshrestha.webp",
    };
  }, []);

  const select = useCallback(
    (id) => {
      setFocus(id);
      setHovered(null);
      const next = new URLSearchParams(params);
      if (id) next.set("look", id);
      else next.delete("look");
      setParams(next, { replace: true });
    },
    [params, setParams]
  );

  // deep links: /workspace?look=monitor&project=satark
  useEffect(() => {
    const look = params.get("look");
    const slug = params.get("project");
    if (slug) {
      const k = data.projects.findIndex((p) => p.slug === slug);
      if (k >= 0) setMonitorIndex(k);
      const b = data.boardProjects.findIndex((p) => p.slug === slug);
      if (b >= 0) setBoardIndex(b);
    }
    if (look) {
      const t = setTimeout(() => setFocus(look), 1800);
      return () => clearTimeout(t);
    }
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // monitor cycles through projects while you're not looking at it
  useEffect(() => {
    if (focus?.startsWith("monitor") || reduceMotion) return;
    const t = setInterval(() => setMonitorIndex((n) => (n + 1) % data.projects.length), 5000);
    return () => clearInterval(t);
  }, [focus, reduceMotion, data.projects.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !document.querySelector('[aria-label="Search the site"][role="dialog"]')) select(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [select]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => (document.body.style.cursor = "");
  }, [hovered]);

  const focusKind = focus?.split(":")[0];
  const tooltip = hovered && !isMobile ? TOOLTIPS[hovered.split(":")[0]] : null;
  const trophyLabel = hovered?.startsWith("trophies:") ? data.achievements[Number(hovered.split(":")[1])]?.job : null;
  const bookLabel = hovered?.startsWith("books:") ? data.posts[Number(hovered.split(":")[1])]?.title : null;

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#05061a] text-white" onPointerMove={(e) => setMouse({ x: e.clientX, y: e.clientY })}>
      <div className="absolute inset-0 z-0">
        <Room
          data={data}
          focus={focus}
          hovered={hovered}
          setHovered={setHovered}
          onSelect={select}
          onReady={() => setReady(true)}
          reduceMotion={reduceMotion}
          isMobile={isMobile}
          panelOpen={!!focus}
          monitorIndex={monitorIndex}
          boardIndex={boardIndex}
        />
      </div>

      {/* loading veil */}
      <div
        className={`absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[#05061a] transition-opacity duration-700 ${ready ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        aria-hidden={ready}
      >
        <span className="relative flex size-3">
          <span className="absolute inline-flex w-full h-full rounded-full opacity-70 bg-aqua animate-ping" />
          <span className="relative inline-flex rounded-full size-3 bg-aqua" />
        </span>
        <p className="text-sm text-white/50">Turning on the lights…</p>
      </div>

      {/* top bar */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-between gap-4 p-4 pointer-events-none md:p-6">
        <div className={`pointer-events-auto transition-opacity duration-300 ${focus ? "opacity-0 pointer-events-none" : ""}`}>
          <Link to="/" className="text-sm text-white/60 hover:text-white">
            ← Moksh Kulshrestha
          </Link>
          <h1 className="mt-1 text-xl font-semibold md:text-2xl">The Workspace</h1>
          <p className="max-w-xs mt-1 text-xs text-white/50 md:text-sm">
            {isMobile ? "Tap anything in the room. Drag to look around." : "Click anything in the room. Drag to look around, Esc to step back."}
          </p>
        </div>
        <div className="flex gap-2 pointer-events-auto">
          <button onClick={openCommandPalette} className="px-3 py-1.5 text-xs border rounded-full cursor-pointer border-white/15 bg-black/30 text-white/70 hover:text-white">
            Search <kbd className="hidden ml-1 text-white/40 md:inline">Ctrl K</kbd>
          </button>
          <Link to="/projects" className="hidden px-3 py-1.5 text-xs border rounded-full sm:block border-white/15 bg-black/30 text-white/70 hover:text-white">
            Plain list view
          </Link>
        </div>
      </div>

      {/* hover tooltip */}
      {tooltip && (
        <div className="fixed z-20 px-2.5 py-1 text-xs rounded-md pointer-events-none bg-black/80 text-white/90 whitespace-nowrap" style={{ left: mouse.x + 14, top: mouse.y + 14 }}>
          {trophyLabel || bookLabel || tooltip}
        </div>
      )}

      {/* detail panel: right side on desktop, bottom sheet on phones */}
      {focus && (
        <div
          key={focusKind}
          className="absolute z-20 overflow-y-auto border shadow-2xl border-white/10 bg-[#070a1f]/90 backdrop-blur-md inset-x-2 bottom-2 max-h-[46vh] rounded-2xl p-5 md:inset-x-auto md:right-6 md:top-24 md:bottom-auto md:w-[380px] md:max-h-[calc(100vh-8rem)]"
          style={{ animation: "fadeSlideIn 0.25s ease both" }}
          role="dialog"
          aria-label="Object details"
        >
          <button onClick={() => select(null)} className="absolute p-1 cursor-pointer top-3 right-3 text-white/50 hover:text-white" aria-label="Step back">
            ✕
          </button>
          <PanelContent
            focus={focus}
            data={data}
            monitorIndex={monitorIndex}
            setMonitorIndex={setMonitorIndex}
            boardIndex={boardIndex}
            setBoardIndex={setBoardIndex}
            select={select}
          />
          <button onClick={() => select(null)} className="w-full py-2 mt-5 text-xs border rounded-md cursor-pointer border-white/10 text-white/60 hover:text-white hover:bg-white/5">
            ← Step back into the room
          </button>
        </div>
      )}

      {/* object chips: accessible navigation for everything in the room */}
      {!(focus && isMobile) && (
        <nav className="absolute inset-x-0 bottom-0 z-10 p-3 md:p-6" aria-label="Objects in the room">
          <div className="flex gap-2 pb-1 overflow-x-auto no-scrollbar md:flex-wrap md:justify-center">
            {OBJECTS.map((o) => {
              const active = focusKind === o.id.split(":")[0];
              return (
                <button
                  key={o.id}
                  onClick={() => select(active ? null : o.id)}
                  onMouseEnter={() => setHovered(o.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={`shrink-0 flex items-center gap-2 px-3 py-2 text-left border rounded-xl cursor-pointer transition-colors ${
                    active ? "bg-white text-black border-white" : "bg-black/40 border-white/10 hover:border-white/30 backdrop-blur"
                  }`}
                >
                  <span aria-hidden>{o.icon}</span>
                  <span>
                    <span className="block text-xs font-medium leading-tight">{o.label}</span>
                    <span className={`block text-[10px] leading-tight ${active ? "text-black/60" : "text-white/45"}`}>{o.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
