import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../constants";

const Meta = ({ post }) => (
  <div className="flex items-center gap-2 text-xs text-neutral-400">
    <span>{post.date}</span>
    <span aria-hidden>·</span>
    <span>{post.readTime}</span>
  </div>
);

const CategoryBadge = ({ children }) => (
  <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-black/60 backdrop-blur-md text-aqua border border-aqua/30">
    {children}
  </span>
);

const FeaturedCard = ({ post }) => (
  <Link
    to={`/blogs/${post.id}`}
    className="relative grid overflow-hidden border group rounded-3xl border-white/10 hover:border-white/30 bg-[#0a0d26] md:grid-cols-[1.25fr_1fr] transition-colors"
  >
    <div className="relative overflow-hidden aspect-[16/9] md:aspect-auto md:min-h-[340px]">
      <img src={post.image} alt="" className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0a0d26] via-transparent to-transparent" />
      <div className="absolute flex gap-2 top-4 left-4">
        <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-white text-black">Latest</span>
        <CategoryBadge>{post.category}</CategoryBadge>
      </div>
    </div>
    <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
      <Meta post={post} />
      <h2 className="text-2xl font-bold leading-tight md:text-3xl group-hover:text-aqua transition-colors text-balance">{post.title}</h2>
      <p className="leading-relaxed text-neutral-400 line-clamp-4">{post.description}</p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold transition-transform text-white/90 group-hover:translate-x-1">
        Read the story →
      </span>
    </div>
  </Link>
);

const PostCard = ({ post }) => (
  <Link
    to={`/blogs/${post.id}`}
    className="flex flex-col overflow-hidden transition-all duration-300 border group rounded-2xl bg-[#0a0d26] border-white/10 hover:border-white/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-lavender/10"
  >
    <div className="relative overflow-hidden aspect-[16/9]">
      <img src={post.image} alt="" loading="lazy" className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d26] via-transparent to-transparent opacity-80" />
      <div className="absolute top-3 left-3">
        <CategoryBadge>{post.category}</CategoryBadge>
      </div>
    </div>
    <div className="flex flex-col flex-grow gap-3 p-5">
      <Meta post={post} />
      <h3 className="text-lg font-bold leading-snug transition-colors group-hover:text-aqua line-clamp-3">{post.title}</h3>
      <p className="text-sm leading-relaxed text-neutral-400 line-clamp-3">{post.description}</p>
      <div className="flex flex-wrap gap-1.5 pt-3 mt-auto border-t border-white/10">
        {post.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="px-2 py-0.5 text-[11px] rounded-md bg-white/5 text-neutral-400">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  </Link>
);

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // only show categories that actually have posts
  const categories = useMemo(() => {
    const counts = blogPosts.reduce((m, p) => m.set(p.category, (m.get(p.category) || 0) + 1), new Map());
    return [["All", blogPosts.length], ...counts];
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      post.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const showFeatured = selectedCategory === "All" && !q && filteredPosts.length > 0;
  const [featured, ...rest] = showFeatured ? filteredPosts : [null, ...filteredPosts];

  return (
    <div className="max-w-6xl py-6 mx-auto space-y-10 text-white">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs tracking-[0.2em] uppercase text-[#d6995c]">Writing</p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Build logs & deep dives</h1>
        <p className="text-sm leading-relaxed text-neutral-400 md:text-base">
          How I built each project, what worked, what didn&apos;t, and the numbers behind it. Plus notes on agentic AI, GraphRAG and machine learning.
        </p>
      </header>

      <div className="flex flex-col items-start justify-between gap-4 pb-6 border-b md:flex-row md:items-center border-white/10">
        <div className="flex flex-wrap gap-2">
          {categories.map(([category, count]) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer border ${
                selectedCategory === category ? "bg-white text-black border-white" : "bg-white/[0.03] text-neutral-400 border-white/10 hover:border-white/25 hover:text-white"
              }`}
            >
              {category} <span className={selectedCategory === category ? "text-black/50" : "text-white/30"}>{count}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search articles & topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 pl-10 text-sm rounded-xl bg-white/[0.03] text-white border border-white/15 focus:outline-none focus:border-white/40 transition-colors placeholder:text-neutral-500"
            aria-label="Search articles"
          />
          <svg className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="py-16 text-center border rounded-2xl border-white/10 bg-white/[0.02]">
          <p className="text-lg text-neutral-400">No articles found matching your search.</p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="px-4 py-2 mt-4 text-xs font-medium text-white rounded-md cursor-pointer bg-white/10 hover:bg-white/20"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {featured && <FeaturedCard post={featured} />}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Blogs;
