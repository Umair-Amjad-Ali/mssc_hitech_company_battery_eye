"use client";

import PhoneShowcase from "./PhoneShowcase";
import { APP_LINKS } from "../constants";

export default function AppShowcase() {
  return (
    <section
      id="app-showcase"
      className="py-12 bg-[#060913] text-slate-350 relative overflow-hidden border-b border-slate-900/80"
    >
      {/* Background glowing orbs */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full glow-orb-primary opacity-30 z-0 pointer-events-none"></div>
      <div className="absolute bottom-[-150px] left-[-150px] w-[450px] h-[450px] rounded-full glow-orb-secondary opacity-20 z-0 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Phone Showcase Carousel */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="bg-white/5 border border-white/10 p-5 rounded-[44px] shadow-2xl backdrop-blur-md">
              <PhoneShowcase />
            </div>
          </div>

          {/* Right Column: App details and download badges */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-bold text-[10px] uppercase tracking-widest mb-3 shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.1)]">
              Flagship Utility Application
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-white tracking-tight mb-3 leading-tight">
              Introducing{" "}
              <span className="bg-linear-to-r from-blue-400 to-brand-primary bg-clip-text text-transparent drop-shadow-sm">
                Battery Eye
              </span>
            </h2>

            <p className="text-slate-400 text-sm sm:text-base font-medium leading-relaxed max-w-xl mb-5">
              Developed as <strong>MSSC TECH Company&#39;s</strong> signature
              platform utility, <strong>Battery Eye</strong> is a
              professional-grade fleet inventory and sale-capture solution. It
              empowers technicians and supervisors with secure user-roles,
              barcode camera scanning, and offline-resilient operations.
            </p>

            {/* Feature checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg text-left mb-6">
              {/* Feature 1 */}
              <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white/2 border border-white/5 hover:bg-white/4 transition-colors">
                <div className="w-5 h-5 rounded-full bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-brand-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <span className="font-extrabold text-slate-200 text-xs sm:text-sm block">
                    100% Admin Approved
                  </span>
                  <span className="text-slate-500 text-[10px] sm:text-xs font-semibold block mt-0.5">
                    Role-Based Access Control screens.
                  </span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white/2 border border-white/5 hover:bg-white/4 transition-colors">
                <div className="w-5 h-5 rounded-full bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-brand-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <span className="font-extrabold text-slate-200 text-xs sm:text-sm block">
                    Camera QR Scanning
                  </span>
                  <span className="text-slate-500 text-[10px] sm:text-xs font-semibold block mt-0.5">
                    Instant barcode validation field inputs.
                  </span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white/2 border border-white/5 hover:bg-white/4 transition-colors">
                <div className="w-5 h-5 rounded-full bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-brand-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <span className="font-extrabold text-slate-200 text-xs sm:text-sm block">
                    Automated Calculations
                  </span>
                  <span className="text-slate-500 text-[10px] sm:text-xs font-semibold block mt-0.5">
                    Discounts, taxes, and parts modifiers.
                  </span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-start gap-3 p-2.5 rounded-xl bg-white/2 border border-white/5 hover:bg-white/4 transition-colors">
                <div className="w-5 h-5 rounded-full bg-brand-primary/20 border border-brand-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 text-brand-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <span className="font-extrabold text-slate-200 text-xs sm:text-sm block">
                    Stock Logistics Sync
                  </span>
                  <span className="text-slate-500 text-[10px] sm:text-xs font-semibold block mt-0.5">
                    Audits truck fleet inventories on-the-fly.
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full">
              <a
                href={APP_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 px-5 py-3 bg-white text-black rounded-2xl hover:scale-[1.02] sm:hover:scale-105 transition-all duration-300 w-full sm:w-auto overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-linear-to-r from-transparent via-black/10 to-transparent skew-x-12 z-0"></div>

                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 fill-current relative z-10 shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
                </svg>
                <div className="text-left leading-tight relative z-10">
                  <span className="text-[9px] text-slate-700 block font-bold uppercase tracking-wider">
                    Download on the
                  </span>
                  <span className="text-base font-black tracking-tight">
                    App Store
                  </span>
                </div>
              </a>

              <a
                href={APP_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 px-5 py-3 bg-slate-900 border border-slate-700/80 text-white rounded-2xl hover:scale-[1.02] sm:hover:scale-105 hover:bg-slate-850 hover:border-slate-600 transition-all duration-300 w-full sm:w-auto overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(69,115,209,0.25)]"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-linear-to-r from-transparent via-white/10 to-transparent skew-x-12 z-0"></div>

                <svg
                  viewBox="0 0 24 24"
                  className="w-6 h-6 relative z-10 shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="#4285F4"
                    d="M3.609 1.814L13.792 12 3.61 22.186a2.373 2.373 0 0 1-.61-1.631V3.445c0-.629.23-1.206.609-1.631z"
                  />
                  <path
                    fill="#34A853"
                    d="M17.18 8.613l-3.388 3.387 3.388 3.387 3.856-2.193c.87-.495.87-1.896 0-2.391l-3.856-2.19z"
                  />
                  <path
                    fill="#EA4335"
                    d="M3.609 1.814L13.792 12l3.388-3.387L6.009.68C5.228.236 4.314.492 3.609 1.814z"
                  />
                  <path
                    fill="#FBBC04"
                    d="M3.609 22.186C4.314 23.508 5.228 23.764 6.009 23.32l11.171-6.353-3.388-3.387L3.609 22.186z"
                  />
                </svg>
                <div className="text-left leading-tight relative z-10">
                  <span className="text-[9px] text-slate-400 block font-bold uppercase tracking-wider">
                    GET IT ON
                  </span>
                  <span className="text-base font-black tracking-tight text-white">
                    Google Play
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
