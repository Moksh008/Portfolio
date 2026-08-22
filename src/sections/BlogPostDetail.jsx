import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../constants";

const BlogPostDetail = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => String(p.id) === String(id));

  if (!post) {
    return (
      <div className="py-20 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Article Not Found</h2>
        <p className="text-neutral-400 mb-8">The requested blog post could not be located.</p>
        <Link
          to="/blogs"
          className="px-6 py-2.5 rounded-lg bg-[#141836] hover:bg-[#1f244a] text-white font-medium border border-white/20 transition-all"
        >
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto py-8 text-white space-y-8 animate-[fadeSlideIn_0.4s_ease_forwards]">
      {/* Navigation & Header Controls */}
      <div className="flex items-center justify-between">
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#141836] hover:bg-[#1f244a] text-white/80 hover:text-white border border-white/20 transition-all cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          Back to Blogs
        </Link>

        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#181c3a] text-indigo-300 border border-white/20">
          {post.category}
        </span>
      </div>

      {/* Hero Header Info */}
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-xs text-neutral-400">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
          <span>•</span>
          <span>By {post.author}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
          {post.title}
        </h1>

        <p className="text-lg text-neutral-300 leading-relaxed font-normal">
          {post.description}
        </p>

        {/* Action / Resource Links (GitHub, Paper, LinkedIn) */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {post.githubUrl && (
            <a
              href={post.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-[#141836] hover:bg-[#1f244a] text-white border border-white/20 transition-all hover:scale-[1.02]"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
              </svg>
              <span>GitHub Code</span>
            </a>
          )}

          {post.paperUrl && (
            <a
              href={post.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-[#141836] hover:bg-[#1f244a] text-white border border-white/20 transition-all hover:scale-[1.02]"
            >
              📄 <span>Research Paper</span>
            </a>
          )}

          {post.linkedinUrl && (
            <a
              href={post.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-[#0077b5]/20 hover:bg-[#0077b5]/40 text-sky-300 border border-[#0077b5]/40 transition-all hover:scale-[1.02]"
            >
              <svg className="w-3.5 h-3.5 fill-current text-sky-400" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
              <span>LinkedIn Post</span>
            </a>
          )}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          {post.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 text-xs rounded-full bg-[#161a35] text-neutral-300 border border-white/10"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Featured Cover Image */}
      {post.image && (
        <div className="relative w-full h-72 md:h-96 rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        </div>
      )}

      {/* Formatted Article Body */}
      <div className="prose prose-invert max-w-none space-y-6 pt-4 text-neutral-300 text-base md:text-lg leading-relaxed border-t border-white/10">
        {post.content ? (
          post.content
            .split("\n\n")
            .filter((paragraph) => paragraph.trim().length > 0)
            .map((block, idx) => {
              const trimmed = block.trim();

              if (trimmed.startsWith("### ")) {
                return (
                  <h3
                    key={idx}
                    className="text-xl md:text-2xl font-bold text-indigo-300 pt-4 pb-1"
                  >
                    {trimmed.replace("### ", "")}
                  </h3>
                );
              }

              if (trimmed.startsWith("## ")) {
                return (
                  <h2
                    key={idx}
                    className="text-2xl md:text-3xl font-bold text-white pt-6 pb-2 border-b border-white/10"
                  >
                    {trimmed.replace("## ", "")}
                  </h2>
                );
              }

              if (trimmed.startsWith("---")) {
                return <hr key={idx} className="my-8 border-white/10" />;
              }

              if (trimmed.startsWith("> ")) {
                return (
                  <blockquote
                    key={idx}
                    className="p-4 my-4 rounded-xl bg-[#141836] border-l-4 border-indigo-500 italic text-white/90"
                  >
                    {trimmed.replace("> ", "")}
                  </blockquote>
                );
              }

              if (trimmed.startsWith("```")) {
                const codeLines = trimmed.split("\n");
                const language = codeLines[0].replace("```", "").trim();
                const codeContent = codeLines.slice(1, -1).join("\n");

                return (
                  <div key={idx} className="my-6 rounded-xl overflow-hidden border border-white/15 bg-[#090c21]">
                    {language && (
                      <div className="px-4 py-2 bg-[#121633] text-xs font-mono text-neutral-400 border-b border-white/10 uppercase tracking-wider flex items-center justify-between">
                        <span>{language}</span>
                        <span>Code Snippet</span>
                      </div>
                    )}
                    <pre className="p-4 text-sm font-mono text-emerald-400 overflow-x-auto">
                      <code>{codeContent}</code>
                    </pre>
                  </div>
                );
              }

              if (trimmed.startsWith("1.") || trimmed.startsWith("- ")) {
                const items = trimmed.split("\n");
                return (
                  <ul key={idx} className="list-disc list-inside space-y-2 pl-4 text-neutral-300">
                    {items.map((item, itemIdx) => (
                      <li key={itemIdx}>{item.replace(/^(\d+\.|-)\s*/, "")}</li>
                    ))}
                  </ul>
                );
              }

              return <p key={idx}>{trimmed}</p>;
            })
        ) : (
          <p>{post.description}</p>
        )}
      </div>

      {/* Embedded LinkedIn Post Card */}
      {post.linkedinUrl && (
        <div className="my-8 p-6 rounded-2xl bg-[#0c102a] border border-[#0077b5]/40 shadow-2xl space-y-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-24 h-24 fill-current text-sky-400" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
            </svg>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3">
              <img
                src="/assets/image.png"
                alt="Moksh Kulshrestha"
                className="w-12 h-12 rounded-full object-cover border-2 border-white/20 shadow-md"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-white text-base">Moksh Kulshrestha</h4>
                  <span className="text-xs px-2 py-0.5 rounded bg-[#0077b5]/20 text-sky-300 font-medium">LinkedIn Post</span>
                </div>
                <p className="text-xs text-neutral-400">AI/ML Developer · HackIndia National Finalist</p>
              </div>
            </div>

            <a
              href={post.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-[#0077b5] hover:bg-[#005e93] text-white transition-all shadow-lg hover:scale-105"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
              <span>View Post on LinkedIn ↗</span>
            </a>
          </div>

          <div className="p-4 rounded-xl bg-[#141836] border border-white/10 text-xs text-neutral-300 leading-relaxed font-sans relative z-10">
            <p className="font-medium text-white mb-1">🔗 Original LinkedIn Post & Community Discussion:</p>
            <p className="text-neutral-400 italic">"{post.title}"</p>
            <p className="text-[11px] text-sky-400 mt-2 font-mono">{post.linkedinUrl}</p>
          </div>
        </div>
      )}

      {/* Author Bio Footer */}
      <div className="pt-10 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src="/assets/image.png"
            alt="Moksh Kulshrestha"
            className="w-14 h-14 rounded-full object-cover object-top border-2 border-white/20"
          />
          <div>
            <h4 className="font-bold text-white text-base">Written by Moksh Kulshrestha</h4>
            <p className="text-xs text-neutral-400">AI/ML Engineer · Building Intelligent Systems & Scalable Architectures</p>
          </div>
        </div>

        <Link
          to="/blogs"
          className="px-5 py-2.5 rounded-lg bg-[#141836] hover:bg-[#1f244a] text-white text-sm font-medium border border-white/20 transition-all"
        >
          Explore More Articles →
        </Link>
      </div>
    </article>
  );
};

export default BlogPostDetail;
