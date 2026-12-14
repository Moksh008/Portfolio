import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { openCommandPalette } from "./CommandPalette";

export const NAV_LINKS = [
  { to: "/projects", label: "Work" },
  { to: "/experiences", label: "Experience" },
  { to: "/certificates", label: "Achievements" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blogs", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export const WorkspaceLink = ({ className = "" }) => (
  <Link
    to="/workspace"
    className={`group relative inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-full border border-lavender/50 bg-lavender/10 hover:bg-lavender/20 text-white transition-colors ${className}`}
  >
    <span className="relative flex size-2">
      <span className="absolute inline-flex w-full h-full rounded-full bg-aqua" style={{ animation: "atlasGlow 2s ease-in-out infinite" }} />
      <span className="relative inline-flex rounded-full size-2 bg-aqua" />
    </span>
    3D Workspace
  </Link>
);

const SiteNav = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className="sticky top-0 z-30 w-full px-3 pt-4 md:px-6 md:pt-6" aria-label="Main">
      <div className="mx-auto border shadow-lg max-w-6xl rounded-2xl border-white/10 bg-[#06091f]/75 backdrop-blur-md shadow-black/30">
      <div className="flex items-center justify-between w-full gap-4 px-4 py-3 md:px-6">
        <Link to="/" className="font-serif text-xl font-medium tracking-tight transition-colors hover:text-white/70">
          Moksh K.
        </Link>

        <div className="items-center hidden gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-1.5 text-sm rounded-md transition-colors ${
                  isActive ? "text-white bg-white/10" : "text-white/60 hover:text-white"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <WorkspaceLink />
          </span>
          <button
            onClick={openCommandPalette}
            className="hidden md:inline-flex items-center gap-2 px-2.5 py-1.5 text-xs rounded-md border border-white/15 text-white/60 hover:text-white hover:border-white/30 cursor-pointer"
            aria-label="Search the site"
          >
            Search
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 font-sans">{isMac ? "⌘" : "Ctrl"} K</kbd>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="p-2 rounded-md cursor-pointer lg:hidden hover:bg-white/10"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="px-4 pb-4 lg:hidden" style={{ animation: "fadeSlideIn 0.2s ease both" }}>
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm rounded-md border ${
                    isActive ? "text-white bg-white/10 border-white/20" : "text-white/70 border-white/10"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3">
            <span className="sm:hidden">
              <WorkspaceLink />
            </span>
            <button
              onClick={openCommandPalette}
              className="px-3 py-1.5 text-sm rounded-full border border-white/15 text-white/70 cursor-pointer"
            >
              Search
            </button>
          </div>
        </div>
      )}
      </div>
    </nav>
  );
};

export default SiteNav;
