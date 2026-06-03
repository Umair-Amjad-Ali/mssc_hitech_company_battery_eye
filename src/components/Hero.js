"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative z-10 pt-16 pb-16 md:pt-20 md:pb-20 bg-[#060913] border-b border-slate-900/80 overflow-hidden"
    >
      {/* Background Grids and Soft Glowing Radial Orbs */}
      <div className="absolute inset-0 cyber-grid opacity-20 z-0"></div>
      <div className="absolute top-[-150px] left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] rounded-full glow-orb-primary opacity-45 z-0"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        {/* Compliance Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-brand-primary font-bold text-[9px] uppercase tracking-wider mb-6 shadow-md shadow-brand-primary/10">
          <span className="flex h-1.5 w-1.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-primary"></span>
          </span>
          High-Compliance Technology Providers
        </div>

        {/* Bespoke Centered Headline */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-white leading-tight mb-5 animate-fade-in-up">
          Intelligent Systems. <br />
          <span className="bg-linear-to-r from-brand-grad-1 to-brand-primary bg-clip-text text-transparent text-glow">
            Seamless Integration.
          </span>
        </h1>

        {/* Clean, Simple Subtitle */}
        <p className="text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed max-w-xl mx-auto mb-8 animate-fade-in-up">
          <strong>MSSC Hitech Company</strong> delivers low-latency utility
          diagnostics, secure platform interfaces, and advanced mobile systems
          co-designed with physical hardware layers. We build corporate utility
          infrastructures trusted by developers and network operations
          worldwide.
        </p>

        {/* Simple Action Trigger */}
        <div className="flex justify-center gap-4 mb-12 animate-fade-in-up">
          <a
            href="#verification"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-brand-primary hover:bg-brand-grad-1 text-brand-white font-bold text-xs shadow-lg shadow-brand-primary/25 hover:shadow-brand-primary/45 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
          >
            Explore Verification Directory
          </a>
          <a
            href="#app-showcase"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-slate-900 border border-slate-850 hover:bg-slate-850 text-slate-350 font-bold text-xs transition-all duration-200 cursor-pointer"
          >
            Discover Battery Eye App
          </a>
        </div>

        {/* Unique, Simple, but Highly Attractive Horizontal Corporate Console (Bespoke Look) */}
        <div className="w-full max-w-2xl mx-auto bg-slate-950/40 rounded-xl p-4.5 border border-white/6 shadow-card backdrop-blur-md hover:border-brand-primary/30 transition-all duration-300 animate-float text-left font-mono text-[9px] text-slate-400">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* System Status Node */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
              <span className="font-bold text-brand-white">
                MSSC HITECH CONSOLE
              </span>
            </div>

            {/* Performance Parameters (Horizontal list) */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-400 font-sans font-bold">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-600 uppercase text-[8px]">
                  Active Nodes
                </span>
                <span className="text-brand-white text-xs font-black">
                  10k+
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-600 uppercase text-[8px]">
                  Accuracy
                </span>
                <span className="text-brand-primary text-xs font-black">
                  99.8%
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-slate-600 uppercase text-[8px]">
                  Sync status
                </span>
                <span className="text-brand-white text-xs font-black">
                  ONLINE
                </span>
              </div>
            </div>

            {/* Platform indicator */}
            <div className="text-[8px] uppercase tracking-wider font-bold text-slate-600 font-sans hidden sm:block">
              NODE SECURE
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
