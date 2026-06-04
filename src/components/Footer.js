"use client";

import Link from "next/link";
import { CORPORATE_INFO } from "../constants";

export default function Footer() {
  return (
    <footer className="bg-[#04070F] text-slate-400 py-10 border-t border-slate-900 relative z-10 text-xs">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          {/* Branding Column */}
          <div className="md:col-span-5 flex flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-brand-white shadow-lg shadow-brand-primary/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                  stroke="currentColor"
                  className="w-4.5 h-4.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                  />
                </svg>
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight text-brand-white">
                  MSSC TECH
                </span>
                <span className="text-[9px] block font-bold text-slate-500 tracking-widest uppercase leading-none">
                  Company
                </span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed max-w-sm">
              MSSC TECH Company provides technology and logistics solutions,
              including, business process optimization, and logistics support
              for businesses seeking efficient and scalable technology-driven
              operations.
            </p>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-3">
            <h4 className="text-brand-white text-xs uppercase font-extrabold tracking-widest mb-3">
              Navigations
            </h4>
            <ul className="space-y-2 font-bold text-[11px] text-slate-400">
              <li>
                <a
                  href="/#hero"
                  className="hover:text-brand-primary transition-colors"
                >
                  Back to Top
                </a>
              </li>
              <li>
                <a
                  href="/#features"
                  className="hover:text-brand-primary transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  className="hover:text-brand-primary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#verification"
                  className="hover:text-brand-primary transition-colors"
                >
                  Verification
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-brand-white text-xs uppercase font-extrabold tracking-widest mb-3">
              Legal & Audits
            </h4>
            <ul className="space-y-2 font-bold text-[11px]">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-brand-primary text-brand-primary hover:underline transition-all cursor-pointer"
                >
                  Privacy Policy Agreement
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-brand-primary text-brand-primary hover:underline transition-all cursor-pointer"
                >
                  Terms and Conditions Agreement
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-slate-900 my-6" />

        {/* Copyright line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-bold text-slate-500">
          <span>{CORPORATE_INFO.copyright}</span>
          <span>Support Mail: {CORPORATE_INFO.supportEmail}</span>
        </div>
      </div>
    </footer>
  );
}
