"use client";

import Header from "../components/Header";
import { GlowyWavesHero } from "../components/ui/glowy-waves-hero-shadcnui";
import AppShowcase from "../components/AppShowcase";
import Features from "../components/Features";
import About from "../components/About";
import VerificationPanel from "../components/VerificationPanel";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#060913] text-slate-400 antialiased relative selection:bg-brand-primary selection:text-white">
      {/* Top Background Orbs */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full glow-orb-primary opacity-20 z-0"></div>

      {/* Navigation Header */}
      <Header />

      {/* Hero Section - Premium Reactive Canvas Waves & Corporate Focus */}
      <GlowyWavesHero />

      {/* Dedicated Battery Eye Product Showcase (Mockup, Carousel, Specs, and Downloads) */}
      <AppShowcase />

      {/* App Capabilities & Features grid */}
      <Features />

      {/* D-U-N-S Organization Review Board */}
      <VerificationPanel />

      {/* Corporate DNA & Profile */}
      <About />

      {/* Footer */}
      <Footer />
    </div>
  );
}
