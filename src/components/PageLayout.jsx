import SiteNav from "./SiteNav";

const PageLayout = ({ children, title }) => {
  return (
    <div className="min-h-screen bg-[#030412] text-white flex flex-col w-full relative z-10 overflow-x-clip">
      {/* Box Grid Background Pattern */}
      <div
        className="absolute inset-0 pointer-events-none z-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_20%,#000_60%,transparent_100%)]"
      />

      <SiteNav />

      {/* Page Content */}
      <main className="relative z-10 flex-grow w-full px-6 py-8 mx-auto max-w-7xl md:px-24">
        {title && (
          <h1 className="mb-12 text-3xl font-medium md:text-5xl text-white/90">
            {title}
          </h1>
        )}
        <div className="animate-[fadeSlideIn_0.4s_ease_both]">
          {children}
        </div>
      </main>
    </div>
  );
};

export default PageLayout;
