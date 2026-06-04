"use client";

import { ShieldCheck, Smartphone, Cpu } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-[#060913] border-b border-white/5"
    >
      {/* Reduced max-width to bring elements closer together naturally */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* ─── Left: Simple Corporate Brand Card ─── */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 sm:p-8 shadow-xl relative overflow-hidden">
            {/* Very subtle background grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[20px_20px]" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center text-brand-primary shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Corporate Profile
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">
                MSSC TECH
              </h3>
              <p className="text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-4">
                Est. 2024
              </p>

              <div className="h-px w-full bg-white/5 my-4" />

              <p className="text-sm text-slate-400 leading-relaxed font-medium">
                Provides technology and logistics solutions, including, business
                process optimization, and logistics support for businesses
                seeking efficient and scalable technology-driven operations.
              </p>
            </div>
          </div>

          {/* ─── Right: Simplified Text & Features ─── */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-snug tracking-tight">
              Innovating at the Intersection of Hardware & Software
            </h2>

            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              <strong className="text-slate-200">MSSC TECH Company</strong>{" "}
              provides technology and logistics solutions, including, business
              process optimization, and logistics support for businesses seeking
              efficient and scalable technology-driven operations. Our flagship
              product, the{" "}
              <strong className="text-slate-200">Battery Eye App</strong>,
              empowers businesses and field operators with secure diagnostics
              and resource auditing.
            </p>

            {/* Simple, compact feature rows */}
            <div className="flex flex-col gap-3">
              {/* Feature 1 */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/2 border border-white/5 hover:bg-white/4 transition-colors">
                <ShieldCheck className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-200 mb-1">
                    Safety-First Focus
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Strict cell safety guidelines across all internal
                    architectures.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/2 border border-white/5 hover:bg-white/4 transition-colors">
                <Smartphone className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-200 mb-1">
                    Cross-Platform Utility
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Extreme mobile compatibility across iOS and Android systems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
