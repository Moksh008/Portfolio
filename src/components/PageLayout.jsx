import React from 'react';
import { Link } from 'react-router-dom';

const PageLayout = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-[#030412] text-white flex flex-col w-full relative z-10 overflow-hidden">
      {/* Box Grid Background Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_20%,#000_60%,transparent_100%)]" 
      />

      {/* Minimalist Navigation Bar */}
      <nav className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-24 py-8 flex justify-between items-center border-b border-white/10">
        <div className="font-serif text-xl font-medium tracking-tight">
          <Link to="/" className="hover:text-white/70 transition-colors">
            Moksh K.
          </Link>
        </div>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium rounded-md bg-[#161a35] hover:bg-[#20254a] text-white/80 border border-white/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left">
            <path d="m12 19-7-7 7-7"/>
            <path d="M19 12H5"/>
          </svg>
          back to home
        </Link>
      </nav>

      {/* Page Content */}
      <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-6 md:px-24 py-8">
        {title && (
          <h1 className="text-3xl md:text-5xl font-medium mb-12 text-white/90">
            {title}
          </h1>
        )}
        <div className="animate-[fadeSlideIn_0.4s_ease_forwards]">
          {children}
        </div>
      </main>
    </div>
  );
};

export default PageLayout;
