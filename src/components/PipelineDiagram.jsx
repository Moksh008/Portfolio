// Animated "how it works" flow for a project: each step is a node, and a pulse
// travels along the connectors to suggest data moving through the system.
// Horizontal on wide screens, vertical on phones.

const Connector = ({ index }) => (
  <>
    {/* horizontal (md+) */}
    <div className="relative self-center flex-none hidden w-8 h-px overflow-hidden md:block lg:w-10 bg-white/10">
      <span
        className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-lavender to-transparent"
        style={{ animation: `pipePulse 2.4s ease-in-out ${index * 0.35}s infinite` }}
      />
    </div>
    {/* vertical (mobile) */}
    <div className="relative w-px h-6 mx-auto overflow-hidden md:hidden bg-white/10">
      <span
        className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-transparent via-lavender to-transparent"
        style={{ animation: `pipePulseY 2.4s ease-in-out ${index * 0.35}s infinite` }}
      />
    </div>
  </>
);

const PipelineDiagram = ({ steps }) => {
  if (!steps?.length) return null;
  return (
    <div className="flex flex-col md:flex-row md:items-stretch" role="list" aria-label="How it works">
      {steps.map(([label, detail], i) => (
        <div key={label} className="contents">
          {i > 0 && <Connector index={i} />}
          <div
            role="listitem"
            className="relative flex-1 min-w-0 px-3 py-3 text-center border rounded-xl border-white/10 bg-white/[0.03]"
          >
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 text-[10px] font-semibold rounded-full bg-[#0b0f2a] border border-white/10 text-sand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-sm font-semibold leading-snug text-white/90">{label}</p>
            {detail && <p className="mt-1 text-xs leading-snug text-neutral-400">{detail}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PipelineDiagram;
