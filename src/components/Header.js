"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { APP_LINKS } from "../constants";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#060913]/85 backdrop-blur-md border-b border-slate-900/80 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/#hero"
          className="flex items-center gap-2.5 hover:opacity-90 transition-opacity cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-brand-white shadow-lg shadow-brand-primary/20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
              />
            </svg>
          </div>
          <div>
            <span className="font-black text-lg tracking-tight text-brand-white">
              MSSC TECH
            </span>
            <span className="text-[9px] block font-bold text-slate-500 tracking-wider uppercase leading-none">
              Company
            </span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6 font-bold text-slate-300 text-xs">
          <a
            href="/#hero"
            className="hover:text-brand-primary transition-colors"
          >
            Home
          </a>
          <a
            href="/#app-showcase"
            className="hover:text-brand-primary transition-colors"
          >
            Product
          </a>
          <a
            href="/#features"
            className="hover:text-brand-primary transition-colors"
          >
            Features
          </a>
          <a
            href="/#verification"
            className="hover:text-brand-primary transition-colors bg-slate-900/40 px-2.5 py-1 rounded-md border border-slate-800/80"
          >
            Verification
          </a>
          <a
            href="/#about"
            className="hover:text-brand-primary transition-colors"
          >
            About
          </a>
          <Link
            href="/privacy"
            className="hover:text-brand-primary transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="hover:text-brand-primary transition-colors"
          >
            Terms
          </Link>
        </nav>
        <div className="hidden md:flex">
          <a
            href={APP_LINKS.adminPanel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg bg-brand-primary hover:bg-brand-grad-1 text-brand-white font-bold text-xs shadow-md shadow-brand-primary/20 hover:shadow-brand-primary/40 transition-all duration-200 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-3.5 h-3.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25V9m12 0a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 9v9.75A2.25 2.25 0 006.75 21h10.5a2.25 2.25 0 002.25-2.25V9z"
              />
            </svg>
            Login
          </a>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1.5 text-slate-300 hover:text-brand-primary focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </div>
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-16 left-4 right-4 md:hidden bg-slate-950/95 backdrop-blur-xl border border-white/10 rounded-2xl py-5 px-6 flex flex-col gap-4 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] z-50 overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-brand-primary/10 blur-xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-blue-500/10 blur-xl pointer-events-none" />

            <div className="flex flex-col gap-1 z-10 text-xs">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 pl-2">
                Navigation
              </span>
              <a
                href="/#hero"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-semibold text-slate-200 hover:text-brand-primary py-2 px-3 rounded-xl hover:bg-white/3 transition-all duration-200"
              >
                <span>Home</span>
                <span className="text-slate-600">→</span>
              </a>
              <a
                href="/#app-showcase"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-semibold text-slate-200 hover:text-brand-primary py-2 px-3 rounded-xl hover:bg-white/3 transition-all duration-200"
              >
                <span>Product</span>
                <span className="text-slate-600">→</span>
              </a>
              <a
                href="/#features"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-semibold text-slate-200 hover:text-brand-primary py-2 px-3 rounded-xl hover:bg-white/3 transition-all duration-200"
              >
                <span>Features</span>
                <span className="text-slate-600">→</span>
              </a>
              <a
                href="/#verification"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-semibold text-slate-200 hover:text-brand-primary py-2 px-3 rounded-xl hover:bg-white/3 transition-all duration-200"
              >
                <span>Verification</span>
                <span className="text-slate-600">→</span>
              </a>
              <a
                href="/#about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between font-semibold text-slate-200 hover:text-brand-primary py-2 px-3 rounded-xl hover:bg-white/3 transition-all duration-200"
              >
                <span>About</span>
                <span className="text-slate-600">→</span>
              </a>
            </div>

            <div className="flex flex-col gap-1.5 z-10 border-t border-white/5 pt-3 text-xs">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 pl-2">
                Legal &amp; Compliance
              </span>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/privacy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-medium text-slate-400 hover:text-brand-primary py-1.5 px-3 rounded-lg bg-white/2 hover:bg-white/4 border border-white/5 text-center transition-all duration-200"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-medium text-slate-400 hover:text-brand-primary py-1.5 px-3 rounded-lg bg-white/2 hover:bg-white/4 border border-white/5 text-center transition-all duration-200"
                >
                  Terms of Use
                </Link>
              </div>
            </div>

            <a
              href={APP_LINKS.adminPanel}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="relative overflow-hidden z-10 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-grad-1 text-brand-white font-bold text-center text-xs shadow-lg shadow-brand-primary/20 transition-all duration-200 cursor-pointer mt-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25V9m12 0a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 9v9.75A2.25 2.25 0 006.75 21h10.5a2.25 2.25 0 002.25-2.25V9z"
                />
              </svg>
              Login to Admin Portal
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
