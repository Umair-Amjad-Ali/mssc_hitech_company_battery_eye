"use client";

import { useState } from "react";
import { CORPORATE_INFO } from "../constants";
import { FeatureCard, FeatureType } from "@/components/ui/grid-feature-cards";
import {
  ShieldCheck,
  Building2,
  Mail,
  MapPin,
  Phone,
  Globe,
  Check,
  Copy,
} from "lucide-react";

export default function VerificationPanel() {
  const [copiedText, setCopiedText] = useState("");

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(fieldName);
    setTimeout(() => setCopiedText(""), 3000);
  };

  const CopyBtn = ({ field, value }: { field: string; value: string }) => (
    <button
      onClick={() => copyToClipboard(value, field)}
      className="ml-3 p-1.5 rounded-lg bg-white/3 border border-white/6 hover:bg-brand-primary/20 hover:border-brand-primary/40 text-slate-500 hover:text-brand-primary transition-all duration-200 cursor-pointer shrink-0 inline-flex"
      title="Copy to clipboard"
    >
      {copiedText === field ? (
        <Check className="w-3.5 h-3.5 text-green-400" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );

  // Map your existing CORPORATE_INFO into the grid features array
  const features: FeatureType[] = [
    {
      title: "Legal Organization",
      icon: Building2,
      description: (
        <div className="flex items-center justify-between">
          <span className="font-semibold text-brand-white break-all">
            {CORPORATE_INFO.legalName}
          </span>
          <CopyBtn field="entity" value={CORPORATE_INFO.legalName} />
        </div>
      ),
    },
    {
      title: "Support Email",
      icon: Mail,
      description: (
        <div className="flex items-center justify-between">
          <span className="font-semibold text-brand-white break-all">
            {CORPORATE_INFO.supportEmail}
          </span>
          <CopyBtn field="email" value={CORPORATE_INFO.supportEmail} />
        </div>
      ),
    },
    {
      title: "Registered Address",
      icon: MapPin,
      description: (
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-brand-white">
              {CORPORATE_INFO.addressPlaceholder}
            </span>
            <span className="text-[10px] text-slate-500">
              {CORPORATE_INFO.addressOperatorNotice}
            </span>
          </div>
          <CopyBtn field="address" value={CORPORATE_INFO.addressPlaceholder} />
        </div>
      ),
    },
    {
      title: "Authorized Phone",
      icon: Phone,
      description: (
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-brand-white">
              {CORPORATE_INFO.phonePlaceholder}
            </span>
            <span className="text-[10px] text-slate-500">
              {CORPORATE_INFO.phoneRegistryNotice}
            </span>
          </div>
          <CopyBtn field="phone" value={CORPORATE_INFO.phonePlaceholder} />
        </div>
      ),
    },
    {
      title: "Registrant Status",
      icon: ShieldCheck,
      description: (
        <div className="flex items-center gap-2 mt-1">
          <div className="w-2 h-2 rounded-full bg-green-400" />
          <span className="font-semibold text-green-400 uppercase tracking-wider">
            {CORPORATE_INFO.registrantStatus}
          </span>
        </div>
      ),
    },
    {
      title: "Domain Validation",
      icon: Globe,
      description: (
        <div className="flex items-center mt-1">
          <span className="font-semibold text-brand-white">
            {CORPORATE_INFO.domainValidation}
          </span>
        </div>
      ),
    },
  ];

  return (
    <section
      id="verification"
      className="py-16 md:py-24 bg-[#060913] text-slate-400 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-primary/4 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-blue-500/4 blur-[100px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl space-y-12 px-6 relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 text-brand-primary font-bold text-[10px] uppercase tracking-[0.2em] bg-brand-primary/8 border border-brand-primary/20 px-4 py-1.5 rounded-full shadow-lg shadow-brand-primary/5 mb-6">
            <ShieldCheck className="w-3.5 h-3.5" />
            Developer Review Verification
          </span>
          <h2 className="text-3xl font-bold tracking-wide text-balance md:text-4xl lg:text-5xl xl:font-extrabold text-white">
            Connect with{" "}
            <span className="bg-linear-to-r from-blue-400 to-brand-primary bg-clip-text text-transparent">
              {CORPORATE_INFO.legalName}
            </span>
          </h2>
          <p className="text-slate-400 mt-4 text-sm tracking-wide text-balance md:text-base max-w-2xl mx-auto">
            Below directory coordinates display our registered corporate
            identifiers matching global business registries for swift entity
            audit clearance.
          </p>
        </div>

        <div
          className="grid grid-cols-1 divide-x divide-y divide-white/6 border border-white/6 bg-slate-950/40 backdrop-blur-sm sm:grid-cols-2 md:grid-cols-3 rounded-2xl overflow-hidden shadow-2xl"
        >
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
