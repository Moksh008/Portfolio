import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { blogPosts, myProjects } from "../constants";

const OPEN_EVENT = "open-command-palette";
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_EVENT));

const EMAIL = "mokshkulshrestha@gmail.com";

const buildItems = () => [
  { group: "Explore", label: "The Workspace — explore my 3D room", to: "/workspace", keywords: "3d room three.js explore workspace desk" },
  { group: "Pages", label: "Home", to: "/" },
  { group: "Pages", label: "Projects", to: "/projects", keywords: "work portfolio" },
  { group: "Pages", label: "Experience", to: "/experiences", keywords: "jobs internship" },
  { group: "Pages", label: "Achievements", to: "/certificates", keywords: "awards hackathons certificates" },
  { group: "Pages", label: "Gallery", to: "/gallery", keywords: "photos" },
  { group: "Pages", label: "Blog", to: "/blogs", keywords: "articles writing" },
  { group: "Pages", label: "About", to: "/about" },
  { group: "Pages", label: "Contact", to: "/contact", keywords: "email hire message" },
  ...myProjects.map((p) => ({
    group: "Projects",
    label: p.title.split(" — ")[0],
    hint: p.title.split(" — ")[1],
    to: `/projects/${p.slug}`,
    keywords: [p.description, ...(p.categories || []), ...p.tags.map((t) => t.name)].join(" "),
  })),
  ...blogPosts.map((b) => ({ group: "Blog", label: b.title, to: `/blogs/${b.id}`, keywords: (b.tags || []).join(" ") })),
  { group: "Actions", label: "Copy email address", action: "copy-email", keywords: EMAIL },
  { group: "Actions", label: "Open resume (PDF)", href: "/assets/resume.pdf", keywords: "cv" },
  { group: "Actions", label: "GitHub", href: "https://github.com/moksh008" },
  { group: "Actions", label: "LinkedIn", href: "https://www.linkedin.com/in/moksh-k-6ab504231/" },
];

const score = (item, q) => {
  if (!q) return 1;
  const label = item.label.toLowerCase();
  const hay = `${label} ${item.hint || ""} ${item.keywords || ""}`.toLowerCase();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.every((w) => hay.includes(w))) return 0;
  return label.startsWith(words[0]) ? 3 : label.includes(words[0]) ? 2 : 1;
};

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const navigate = useNavigate();
  const items = useMemo(buildItems, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const results = useMemo(
    () =>
      items
        .map((it, i) => ({ it, s: score(it, query.trim()), i }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s || a.i - b.i)
        .slice(0, 12)
        .map((r) => r.it),
    [items, query]
  );

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = (item) => {
    if (!item) return;
    if (item.action === "copy-email") {
      navigator.clipboard?.writeText(EMAIL);
      setToast("Email copied");
      setTimeout(() => setToast(""), 1600);
      return;
    }
    setOpen(false);
    if (item.href) window.open(item.href, "_blank", "noopener");
    else navigate(item.to);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    }
  };

  if (!open) return null;

  let lastGroup = null;
  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center px-4 pt-[12vh] bg-black/70 backdrop-blur-sm"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search the site"
    >
      <div
        className="w-full max-w-xl overflow-hidden border shadow-2xl rounded-2xl border-white/15 bg-[#0b0f2a]"
        style={{ animation: "fadeSlideIn 0.15s ease both" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 border-b border-white/10">
          <svg viewBox="0 0 24 24" className="size-4 text-white/40" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search projects, posts, pages… try “graph” or “security”"
            className="flex-1 py-4 text-sm bg-transparent outline-none placeholder:text-white/35"
            aria-label="Search"
          />
          <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-white/10 text-white/50">Esc</kbd>
        </div>
        <ul ref={listRef} className="max-h-[50vh] overflow-y-auto py-2" role="listbox">
          {results.length === 0 && <li className="px-4 py-6 text-sm text-center text-white/40">No matches</li>}
          {results.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={`${item.group}-${item.label}`}>
                {header && <p className="px-4 pt-3 pb-1 text-[10px] tracking-widest uppercase text-white/35">{header}</p>}
                <button
                  data-index={i}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => run(item)}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-sm cursor-pointer ${
                    i === active ? "bg-white/10 text-white" : "text-white/75"
                  }`}
                >
                  <span className="truncate">
                    {item.label}
                    {item.hint && <span className="ml-2 text-white/35">{item.hint}</span>}
                  </span>
                  {i === active && <span className="text-xs text-white/40 shrink-0">↵</span>}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between px-4 py-2 text-[11px] border-t border-white/10 text-white/35">
          <span>↑↓ to move · ↵ to open</span>
          {toast && <span className="text-emerald-400">{toast}</span>}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CommandPalette;
