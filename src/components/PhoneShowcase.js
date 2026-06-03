"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { SCREENSHOTS } from "../constants";

export default function PhoneShowcase() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-play screenshot carousel
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SCREENSHOTS.length);
    }, 4500); // Slightly longer for the smooth fade
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setIsPlaying(false);
    setActiveSlide((prev) => (prev + 1) % SCREENSHOTS.length);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveSlide(
      (prev) => (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length,
    );
  };

  return (
    <div className="flex flex-col items-center justify-center">
      {/* ─── Premium Phone Hardware Shell ─── */}
      <div className="relative w-[230px] h-[470px] sm:w-[250px] sm:h-[500px] bg-slate-950 rounded-[2.5rem] shadow-2xl border-[5px] border-slate-800 p-1 flex items-center justify-center z-10">
        {/* Hardware side buttons */}
        <div className="absolute left-[-7px] top-20 w-[2px] h-8 bg-slate-700 rounded-l-sm"></div>
        <div className="absolute left-[-7px] top-32 w-[2px] h-12 bg-slate-700 rounded-l-sm"></div>
        <div className="absolute left-[-7px] top-48 w-[2px] h-12 bg-slate-700 rounded-l-sm"></div>
        <div className="absolute right-[-7px] top-32 w-[2px] h-16 bg-slate-700 rounded-r-sm"></div>

        {/* Inner Screen Bezel */}
        <div
          className="relative w-full h-full rounded-4xl overflow-hidden bg-black group shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {/* Dynamic Island / Modern Notch */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-full z-40 flex items-center justify-between px-3 shadow-sm border border-white/5">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-800/80 border border-black flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-blue-900/40"></div>
            </div>
            {/* Camera indicator dot */}
            <div className="w-1 h-1 rounded-full bg-green-500/80 shadow-[0_0_4px_rgba(34,197,94,0.6)]"></div>
          </div>

          {/* Screenshot Render - Buttery Smooth Crossfade */}
          <div className="w-full h-full relative bg-slate-950">
            <AnimatePresence initial={false}>
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={SCREENSHOTS[activeSlide].src}
                  alt={SCREENSHOTS[activeSlide].title || "App Screenshot"}
                  fill
                  sizes="(max-width: 640px) 230px, 250px"
                  className="object-cover object-center pointer-events-none select-none"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Glass Glare Overlay for realistic screen look */}
          <div className="absolute inset-0 bg-linear-to-tr from-white/0 via-white/2 to-white/10 pointer-events-none z-20"></div>

          {/* Bottom Fade to make progress bar readable */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-black/80 to-transparent pointer-events-none z-20"></div>

          {/* Arrow Buttons - Appear on hover */}
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-black/90 hover:scale-110 transition-all duration-300 z-30 cursor-pointer"
            aria-label="Previous Slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="w-3.5 h-3.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-black/90 hover:scale-110 transition-all duration-300 z-30 cursor-pointer"
            aria-label="Next Slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="w-3.5 h-3.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

          {/* Minimalist Progress Indicators inside the screen */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-30 px-3">
            {SCREENSHOTS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveSlide(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlide
                    ? "w-5 bg-white shadow-[0_0_5px_rgba(255,255,255,0.5)]"
                    : "w-1.5 bg-white/40 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
