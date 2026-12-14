import { Link } from "react-router-dom";
import { NAV_LINKS } from "../components/SiteNav";
import { openCommandPalette } from "../components/CommandPalette";

const EMAIL = "mokshkulshrestha@gmail.com";

const SOCIALS = [
  { name: "GitHub", href: "https://github.com/moksh008" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/moksh-k-6ab504231/" },
  { name: "X", href: "https://x.com/Moksh272" },
  { name: "LeetCode", href: "https://leetcode.com/u/moksh72/" },
  { name: "Hugging Face", href: "https://huggingface.co/Moksh72" },
];

const Footer = () => (
  <footer className="pt-10 pb-8 c-space text-neutral-400">
    <div className="mb-10 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
    <div className="grid gap-10 md:grid-cols-3">
      <div>
        <p className="font-serif text-xl text-white">Moksh K.</p>
        <p className="max-w-xs mt-2 text-sm">
          AI/ML engineer building agentic systems, GraphRAG pipelines and on-device ML.
        </p>
        <a href={`mailto:${EMAIL}`} className="inline-block mt-4 text-sm text-white/80 underline underline-offset-4 hover:text-white">
          {EMAIL}
        </a>
      </div>

      <nav aria-label="Footer">
        <p className="mb-3 text-xs tracking-widest uppercase text-white/40">Explore</p>
        <ul className="grid grid-cols-2 text-sm gap-y-2">
          <li><Link to="/workspace" className="hover:text-white">3D Workspace</Link></li>
          {NAV_LINKS.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="hover:text-white">{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <p className="mb-3 text-xs tracking-widest uppercase text-white/40">Elsewhere</p>
        <ul className="space-y-2 text-sm">
          {SOCIALS.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">
                {s.name} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-10 text-xs border-t border-white/5 text-white/35">
      <p>© {new Date().getFullYear()} Moksh Kulshrestha · Built with React, Three.js &amp; Tailwind</p>
      <button onClick={openCommandPalette} className="cursor-pointer hover:text-white">
        Press Ctrl K to search
      </button>
    </div>
  </footer>
);

export default Footer;
