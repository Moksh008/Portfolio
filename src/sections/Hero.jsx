import { useState } from "react";
import { Link } from "react-router-dom";
import { openCommandPalette } from "../components/CommandPalette";

const HIGHLIGHTS = [
  { value: "Top 8", label: "nationally at RAKSHAM", sub: "IIT Delhi × Amazon × I4C" },
  { value: "1", label: "Indian patent published", sub: "AI agent guardrails" },
  { value: "1st", label: "GenAI Hackathon", sub: "IIT Bhubaneswar, 125+ teams" },
];

const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("mokshkulshrestha@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
    }, 2000);
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/moksh-k-6ab504231/",
      icon: (
        <svg className="w-5 h-5 fill-current text-sky-400" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com/moksh008",
      icon: (
        <svg className="w-5 h-5 fill-current text-white" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
        </svg>
      ),
    },
    {
      name: "X",
      href: "https://x.com/Moksh272",
      icon: (
        <svg className="w-5 h-5 fill-current text-neutral-300" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      name: "LeetCode",
      href: "https://leetcode.com/u/moksh72/",
      icon: (
        <svg className="w-5 h-5 fill-current text-amber-400" viewBox="0 0 24 24">
          <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.178 1.823.645l2.697 2.607c.502.5.502 1.31 0 1.81-.501.5-1.31.5-1.812 0l-2.709-2.617c-.126-.126-.374-.216-.541-.216s-.415.09-.54.216l-4.32 4.38c-.125.126-.216.373-.216.54 0 .168.091.415.216.541l4.333 4.363c.125.126.373.216.54.216.168 0 .415-.09.541-.216l2.709-2.617c.502-.5 1.311-.5 1.812 0 .502.501.502 1.31 0 1.81zm5.228-6.19c-.502-.501-1.311-.501-1.812 0l-9.697 9.697c-.502.502-.502 1.31 0 1.812.501.502 1.31.502 1.812 0l9.697-9.697c.502-.502.502-1.31 0-1.812z"/>
        </svg>
      ),
    },
    {
      name: "Codeforces",
      href: "https://codeforces.com/profile/mokshkulshrestha",
      icon: (
        <svg className="w-5 h-5 fill-current text-sky-500" viewBox="0 0 24 24">
          <path d="M4.5 7.5A1.5 1.5 0 0 1 6 9v10.5A1.5 1.5 0 0 1 4.5 21h-3A1.5 1.5 0 0 1 0 19.5V9a1.5 1.5 0 0 1 1.5-1.5h3zm7.5-4.5A1.5 1.5 0 0 1 13.5 4.5v15a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 7.5 19.5v-15A1.5 1.5 0 0 1 9 3h3zm7.5 9a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-6a1.5 1.5 0 0 1 1.5-1.5h3z"/>
        </svg>
      ),
    },
    {
      name: "Hugging Face",
      href: "https://huggingface.co/Moksh72",
      icon: (
        <span className="text-base">🤗</span>
      ),
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden w-full" id="home">
      {/* Background: a pre-rendered snapshot of the blurred astronaut scene.
          Looks the same as the old live 3D render, but ~20 KB instead of ~4 MB. */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <picture>
          <source media="(max-width: 640px)" srcSet="/assets/hero-bg-mobile.webp" />
          <img
            src="/assets/hero-bg-desktop.webp"
            alt=""
            fetchPriority="high"
            className="object-cover w-full h-full"
            style={{ animation: "heroDrift 24s ease-in-out infinite" }}
          />
        </picture>
      </div>

      {/* Foreground Minimalist Content */}
      <div className="relative z-10 w-full text-white min-h-screen flex flex-col justify-center">
        <div className="w-full max-w-5xl mx-auto px-6 md:px-24 flex flex-col space-y-8">

          <div className="flex flex-col md:flex-row gap-6 md:gap-12">
            <div className="flex flex-col items-center text-center md:items-start md:text-left gap-6 flex-shrink-0">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pt-1">
                {/* Left: Profile Picture */}
                <img
                  src="/assets/moksh-kulshrestha.webp"
                  alt="Moksh Kulshrestha"
                  className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover object-top border-2 border-white/20 shadow-xl flex-shrink-0"
                />

                {/* Right: Name, Subtitle, Resume/Email buttons, and Social Logos */}
                <div className="flex flex-col items-center sm:items-start space-y-2.5">
                  <h1 className="font-serif text-3xl md:text-5xl font-medium leading-tight tracking-tight shadow-lg">
                    Hi, I&apos;m Moksh
                  </h1>
                  <p className="text-white/60 text-sm md:text-base">
                    AI/ML Engineer · agentic AI &amp; on-device ML
                  </p>

                  {/* Resume and Email Action Buttons */}
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setIsResumeOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#141836] hover:bg-[#1f244a] text-white/90 border border-white/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] cursor-pointer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <line x1="10" y1="9" x2="8" y2="9"></line>
                      </svg>
                      <span>Resume</span>
                    </button>

                    <button
                      onClick={copyEmail}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#141836] hover:bg-[#1f244a] text-white/90 border border-white/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <img src="assets/copy-done.svg" className="w-4 h-4" alt="copied" />
                          <span className="text-emerald-400 font-semibold">Email Copied!</span>
                        </>
                      ) : (
                        <>
                          <img src="assets/copy.svg" className="w-4 h-4" alt="copy" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Social Media Profile Logos - Clean Standalone Icons */}
                  <div className="pt-1 flex items-center gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-all duration-200 hover:scale-125 opacity-80 hover:opacity-100 flex items-center justify-center p-1"
                        title={social.name}
                        aria-label={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="md:pt-6 md:border-l md:border-white/10 md:pl-8">
              <p className="text-white/50 text-xs lowercase mb-3">currently exploring</p>
              <div className="space-y-1">
                <p className="text-white/70 text-sm lowercase">multi-agent systems</p>
                <p className="text-white/70 text-sm lowercase">on-device llms</p>
                <p className="text-white/70 text-sm lowercase">graphrag</p>
              </div>
            </div>
          </div>

          <section className="max-w-3xl pt-4">
            <p className="text-base leading-relaxed opacity-90 text-pretty">
              AI/ML Engineer with 1+ years experience building production Machine Learning, Deep Learning, NLP, and Generative AI systems. Shipping agentic AI & GraphRAG pipelines processing 10,000+ records daily.
            </p>
          </section>

          {/* Headline achievements */}
          

          {/* Featured work highlight — gets the strongest project in front of visitors immediately */}
          <Link
            to="/projects"
            className="group flex items-center gap-4 max-w-3xl p-3 pr-5 rounded-xl border border-amber-300/25 bg-[#0e1230]/80 backdrop-blur hover:border-amber-300/50 hover:bg-[#141836]/90 transition-colors"
            style={{ animation: "fadeSlideIn 0.4s ease both" }}
          >
            <img
              src="/assets/projects/satark.webp"
              alt=""
              className="hidden object-cover w-24 h-16 rounded-lg sm:block shrink-0 border border-white/10"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-amber-300">🏆 Top 8 nationally · RAKSHAM (IIT Delhi × Amazon)</p>
              <p className="mt-0.5 text-sm font-medium text-white/90">
                Satark: an on-device AI shield that stops UPI scams before you pay
              </p>
            </div>
            <span className="text-sm text-white/50 group-hover:text-white whitespace-nowrap transition-colors">
              See work →
            </span>
          </Link>

          {/* 3D workspace call-to-action */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/workspace"
              className="group relative inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-aqua/40 bg-[#06121f]/80 backdrop-blur hover:border-aqua/80 transition-colors overflow-hidden"
            >
              <span
                className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_50%,rgba(51,194,204,0.25),transparent_60%)]"
                style={{ animation: "atlasGlow 3s ease-in-out infinite" }}
              />
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex w-full h-full rounded-full bg-aqua animate-ping opacity-60" />
                <span className="relative inline-flex rounded-full size-2.5 bg-aqua" />
              </span>
              <span className="relative">
                <span className="block text-sm font-semibold">Step into my 3D workspace</span>
                <span className="block text-xs text-white/55">Click the monitor, trophies, whiteboard and more</span>
              </span>
              <span className="relative text-white/50 group-hover:text-white group-hover:translate-x-0.5 transition-transform">→</span>
            </Link>
            <button
              onClick={openCommandPalette}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 text-xs rounded-lg border border-white/15 text-white/55 hover:text-white cursor-pointer bg-black/20"
            >
              Search everything <kbd className="px-1.5 py-0.5 rounded bg-white/10">Ctrl K</kbd>
            </button>
          </div>

          <div className="relative pt-4">
            <section className="pt-2">
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {[
                  { label: "about", to: "/about", delay: "0s" },
                  { label: "projects", to: "/projects", delay: "0.08s" },
                  { label: "experiences", to: "/experiences", delay: "0.16s" },
                  { label: "achievements", to: "/certificates", delay: "0.24s" },
                  { label: "gallery", to: "/gallery", delay: "0.32s" },
                  { label: "blogs", to: "/blogs", delay: "0.40s" },
                  { label: "contact", to: "/contact", delay: "0.48s" },
                ].map((item, index) => (
                  <Link
                    key={index}
                    to={item.to}
                    className="group inline-flex items-center justify-center text-center gap-2 px-4 py-1.5 text-sm font-medium rounded-md bg-[#141836] hover:bg-[#1f244a] hover:text-white hover:border-white/40 active:bg-white/20 active:text-white active:border-white/50 text-white/80 border border-white/20 transition-all duration-150 hover:ring-1 hover:ring-white/15 active:scale-[0.97]"
                    style={{
                      animation: "fadeSlideIn 0.4s ease forwards",
                      animationDelay: item.delay,
                      opacity: 0,
                    }}
                  >
                    {item.label}
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-white/40 group-hover:text-white/80 group-hover:-rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </Link>
                ))}
              </div>
            </section>
          </div>

        </div>
      </div>

      {/* Resume Viewer Dialog Modal */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-[fadeIn_0.2s_ease-out]">
          <div className="relative w-full max-w-4xl bg-[#090c21] border border-white/20 rounded-2xl flex flex-col h-[85vh] shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/15 bg-[#0e122b]">
              <div className="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                <h3 className="text-lg font-bold text-white">Moksh Kulshrestha — Resume</h3>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="/assets/resume.pdf"
                  download="Moksh_Kulshrestha_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                  </svg>
                  Download PDF
                </a>
                <button
                  onClick={() => setIsResumeOpen(false)}
                  className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18"></path>
                    <path d="m6 6 12 12"></path>
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Body: PDF Viewer */}
            <div className="flex-1 w-full bg-neutral-900 overflow-hidden">
              <iframe
                src="/assets/resume.pdf"
                className="w-full h-full border-none"
                title="Moksh Kulshrestha Resume"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};


export default Hero;
