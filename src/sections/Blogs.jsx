import React, { useState } from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../constants";

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "AI & ML", "Web3", "Machine Learning", "Web Dev"];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-10 py-6 text-white">
      {/* Header Banner */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Engineering & Technical Writing
        </h1>
        <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
          Deep-dives into Generative AI, agentic LLM workflows, machine learning optimization, and Web3 architectures.
        </p>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-b border-white/10 pb-6">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                selectedCategory === category
                  ? "bg-[#1f244a] text-white border border-white/30 shadow-md"
                  : "bg-[#0c0f2a] text-neutral-400 border border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search articles & topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 pl-10 text-xs rounded-xl bg-[#0c0f2a] text-white border border-white/15 focus:outline-none focus:border-white/40 transition-colors placeholder:text-neutral-500"
          />
          <svg
            className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Blog Cards Grid */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-16 border border-white/15 rounded-2xl bg-[#0c0f2a]">
          <p className="text-neutral-400 text-lg">No articles found matching your search.</p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 px-4 py-2 text-xs font-medium rounded-md bg-[#161a35] hover:bg-[#20254a] text-white transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blogs/${post.id}`}
              className="group relative flex flex-col justify-between rounded-2xl bg-[#0c0f2a] border border-white/15 hover:border-white/40 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
            >
              {/* Cover Image */}
              {post.image && (
                <div className="relative w-full h-48 sm:h-52 overflow-hidden border-b border-white/10">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f2a] via-transparent to-transparent opacity-80" />
                  
                  <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full bg-[#0c0f2a]/80 backdrop-blur-md text-indigo-300 border border-white/20">
                    {post.category}
                  </span>
                </div>
              )}

              {/* Card Content */}
              <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs text-neutral-400">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-neutral-400 text-sm leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                {/* Tags & Read Button */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 text-[11px] rounded-md bg-[#161a35] text-neutral-300 border border-white/10"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center text-xs font-semibold text-white/90 group-hover:text-white group-hover:translate-x-1 transition-all duration-200 flex-shrink-0">
                    Read Article →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Blogs;
