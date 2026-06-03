"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "./button";

const highlightPills = ["Admin approved", "QR scan sync", "Automated pricing"];

const heroStats = [
  { label: "Active Nodes", value: "10k+" },
  { label: "Sync Accuracy", value: "99.8%" },
  { label: "Sync speed", value: "Low-Latency" },
];

const containerVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const statsVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.05 },
  },
};

export function GlowyWavesHero() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetMouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId;
    let time = 0;

    const computeThemeColors = () => {
      // Hex colors derived directly from Flutter AppColors
      return {
        backgroundTop: "#060913", // Deep navy cyber space
        backgroundBottom: "#0F172A", // Slate dark mix
        wavePalette: [
          {
            offset: 0,
            amplitude: 60,
            frequency: 0.003,
            color: "rgba(69, 115, 209, 0.5)", // brand-primary (#4573D1)
            opacity: 0.35,
          },
          {
            offset: Math.PI / 2,
            amplitude: 75,
            frequency: 0.0026,
            color: "rgba(77, 126, 226, 0.4)", // brand-grad-1 (#4D7EE2)
            opacity: 0.3,
          },
          {
            offset: Math.PI,
            amplitude: 50,
            frequency: 0.0034,
            color: "rgba(35, 69, 137, 0.3)", // brand-grad-2 (#234589)
            opacity: 0.25,
          },
          {
            offset: Math.PI * 1.5,
            amplitude: 65,
            frequency: 0.0022,
            color: "rgba(148, 163, 184, 0.15)", // soft grey
            opacity: 0.2,
          },
          {
            offset: Math.PI * 2,
            amplitude: 45,
            frequency: 0.004,
            color: "rgba(255, 255, 255, 0.08)", // subtle white highlight
            opacity: 0.15,
          },
        ],
      };
    };

    let themeColors = computeThemeColors();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const mouseInfluence = prefersReducedMotion ? 10 : 50;
    const influenceRadius = prefersReducedMotion ? 150 : 250;
    const smoothing = prefersReducedMotion ? 0.04 : 0.08;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const recenterMouse = () => {
      const centerPoint = { x: canvas.width / 2, y: canvas.height / 2 };
      mouseRef.current = centerPoint;
      targetMouseRef.current = centerPoint;
    };

    const handleResize = () => {
      resizeCanvas();
      recenterMouse();
    };

    const handleMouseMove = (event) => {
      targetMouseRef.current = { x: event.clientX, y: event.clientY };
    };

    const handleMouseLeave = () => {
      recenterMouse();
    };

    resizeCanvas();
    recenterMouse();

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const drawWave = (wave) => {
      ctx.save();
      ctx.beginPath();

      const centerY = canvas.height / 2;
      const dy = centerY - mouseRef.current.y;
      const dySq = dy * dy;
      const influenceRadiusSq = influenceRadius * influenceRadius;
      const step = 8; // Double the rendering and calculation efficiency using a smart step increment

      for (let x = 0; x <= canvas.width; x += step) {
        const dx = x - mouseRef.current.x;
        const distSq = dx * dx + dySq;
        
        let mouseEffect = 0;
        if (distSq < influenceRadiusSq) {
          const distance = Math.sqrt(distSq);
          const influence = 1 - distance / influenceRadius;
          mouseEffect =
            influence *
            mouseInfluence *
            Math.sin(time * 0.001 + x * 0.01 + wave.offset);
        }

        const y =
          centerY +
          Math.sin(x * wave.frequency + time * 0.002 + wave.offset) *
            wave.amplitude +
          Math.sin(x * wave.frequency * 0.4 + time * 0.003) *
            (wave.amplitude * 0.45) +
          mouseEffect;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.lineWidth = 1.5; // Premium, ultra-crisp line weight
      ctx.strokeStyle = wave.color;
      ctx.globalAlpha = wave.opacity;
      
      // Removed performance killer: CPU-bound ctx.shadowBlur
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      time += 1;

      mouseRef.current.x +=
        (targetMouseRef.current.x - mouseRef.current.x) * smoothing;
      mouseRef.current.y +=
        (targetMouseRef.current.y - mouseRef.current.y) * smoothing;

      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, themeColors.backgroundTop);
      gradient.addColorStop(1, themeColors.backgroundBottom);

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalAlpha = 1;

      themeColors.wavePalette.forEach(drawWave);

      animationId = window.requestAnimationFrame(animate);
    };

    animationId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      className="relative isolate flex min-h-[90vh] w-full items-center justify-center overflow-hidden bg-[#060913]"
      role="region"
      aria-label="Glowing waves hero section"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-80"
        style={{ filter: "drop-shadow(0 0 12px rgba(69, 115, 209, 0.25))" }}
        aria-hidden="true"
      />

      {/* Cyber grid overlays */}
      <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none z-0" />

      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full glow-orb-primary opacity-30 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-12 text-center md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full"
        >
          {/* Tagline */}
          <motion.div
            variants={itemVariants}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/60 px-4 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-brand-primary"
          >
            <Sparkles
              className="h-3.5 w-3.5 text-brand-primary"
              aria-hidden="true"
            />
            High-Compliance Technology Providers
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="mb-4 text-3xl font-extrabold tracking-tight text-brand-white md:text-5xl lg:text-6xl leading-tight"
          >
            Intelligent Systems.{" "}
            <span className="bg-linear-to-r from-brand-grad-1 to-brand-primary bg-clip-text text-transparent text-glow block sm:inline">
              Seamless Integration.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mb-8 max-w-2xl text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed"
          >
            <span className="font-bold text-slate-200">
              MSSC Hitech Company
            </span>{" "}
            delivers low-latency utility diagnostics, secure platform
            interfaces, and advanced mobile systems co-designed with physical
            hardware layers. We build corporate utility infrastructures trusted
            by developers and network operations worldwide.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button
              size="lg"
              className="group gap-1.5 rounded-lg px-6 py-2 h-auto text-xs uppercase tracking-[0.15em]"
              onClick={() => {
                document
                  .getElementById("verification")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Directory
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="rounded-lg px-6 py-2 h-auto text-xs uppercase tracking-[0.15em]"
              onClick={() => {
                document
                  .getElementById("app-showcase")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Discover App
            </Button>
          </motion.div>

          {/* Highlights */}
          <motion.ul
            variants={itemVariants}
            className="mb-8 flex flex-wrap items-center justify-center gap-2 text-[9px] uppercase tracking-[0.15em] text-slate-400 font-bold"
          >
            {highlightPills.map((pill) => (
              <li
                key={pill}
                className="rounded-full border border-white/5 bg-slate-950/40 px-3.5 py-1.5 backdrop-blur-md"
              >
                {pill}
              </li>
            ))}
          </motion.ul>

          {/* Horizontal stats directory */}
          <motion.div
            variants={statsVariants}
            className="grid gap-4 rounded-xl border border-white/6 bg-slate-950/40 p-4 backdrop-blur-md sm:grid-cols-3 w-full max-w-2xl mx-auto shadow-card text-left font-mono"
          >
            {heroStats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="space-y-0.5"
              >
                <div className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-sans font-bold">
                  {stat.label}
                </div>
                <div className="text-xl font-bold text-brand-white">
                  {stat.value}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
