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
      {/* Background */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full glow-orb-primary opacity-20 z-0"></div>
      <Header />
      <GlowyWavesHero />
      <AppShowcase />
      <Features />
      <VerificationPanel />
      <About />
      <Footer />
    </div>
  );
}
