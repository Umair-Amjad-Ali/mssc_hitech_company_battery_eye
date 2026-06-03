"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import {
  FileText,
  ShieldAlert,
  UserCheck,
  Shield,
  HelpCircle,
  Activity,
  Globe,
} from "lucide-react";

export default function TermsAndConditions() {
  return (
    <div className="flex flex-col min-h-screen bg-[#060913] text-slate-350 antialiased relative selection:bg-brand-primary selection:text-white">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-primary/4 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-blue-500/4 blur-[100px]" />
      </div>

      {/* Global Header */}
      <Header />

      {/* Main Content Area */}
      <main className="grow max-w-4xl mx-auto px-6 py-16 md:py-24 relative z-10 w-full">
        <div className="border border-white/6 bg-slate-950/40 backdrop-blur-md rounded-2xl p-6 sm:p-10 shadow-2xl space-y-8">
          {/* Header Title Block */}
          <div className="border-b border-white/6 pb-6 space-y-3">
            <span className="inline-flex items-center gap-2 text-brand-primary font-bold text-[9px] uppercase tracking-[0.25em] bg-brand-primary/8 border border-brand-primary/20 px-3 py-1 rounded-md shadow-sm">
              <FileText className="w-3.5 h-3.5" />
              Compliance Agreement
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Terms and Conditions for Battery Eye
            </h1>
            <p className="text-slate-500 text-xs font-mono">
              Last updated: February 23, 2026
            </p>
          </div>

          {/* Terms content details */}
          <div className="space-y-8 text-sm leading-relaxed text-slate-300">
            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                1. Introduction
              </h2>
              <p className="text-slate-400">
                Welcome to Battery Eye (the &quot;Application&quot;). These
                Terms and Conditions govern your use of the Application, which
                is provided as an internal enterprise tool for fleet, inventory,
                and service management. By downloading, accessing, or using the
                Application, you agree to comply with and be bound by these
                Terms. If you do not agree with these Terms, you must not use
                the Application.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                2. Enterprise Use and Accounts
              </h2>
              <p className="text-slate-400">
                This Application is strictly for use by authorized employees,
                contractors, and personnel of the Company.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs text-slate-400">
                <li>
                  <strong className="text-slate-200">Account Creation:</strong>{" "}
                  You cannot create or register your own account. All accounts,
                  roles, and access levels (e.g., Admin, Dispatcher, Technician,
                  Tow Employee) are provisioned and managed strictly by the
                  Company Administrator.
                </li>
                <li>
                  <strong className="text-slate-200">Account Security:</strong>{" "}
                  You are responsible for maintaining the confidentiality of
                  your login credentials and any vehicle or truck passcodes
                  assigned to you during your shift. You must not share your
                  access credentials or passcodes with unauthorized individuals.
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                3. User Responsibilities
              </h2>
              <p className="text-slate-400">
                When using the Application, you agree to:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs text-slate-400">
                <li>
                  Provide accurate and truthful information when logging data,
                  transferring inventory (e.g., scanning batteries and entering
                  quantities), and completing services.
                </li>
                <li>
                  Follow standard company protocols when accepting, rejecting,
                  or initiating transfer requests.
                </li>
                <li>
                  Ensure that any photos uploaded (e.g., for delivery completion
                  or issue reporting) are accurate, appropriate, and relate
                  directly to the service provided.
                </li>
              </ul>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                4. Prohibited Uses
              </h2>
              <p className="text-slate-400">
                You may not use the Application to:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs text-slate-400">
                <li>
                  Falsify inventory records, transfer logs, or service reports.
                </li>
                <li>
                  Reverse engineer, decompile, or attempt to extract the source
                  code of the Application.
                </li>
                <li>
                  Use the Application for any personal or non-commercial purpose
                  outside of your official employment duties.
                </li>
                <li>Transmit any malicious code, viruses, or harmful data.</li>
              </ul>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                5. App Updates and Availability
              </h2>
              <p className="text-slate-400">
                We are committed to ensuring the Application is as useful and
                efficient as possible. We reserve the right to make changes to
                the Application, its features, or its functionality at any time.
              </p>
              <p className="text-slate-400">
                The Application requires an active internet connection (Wi-Fi or
                mobile data) to function properly (e.g., for database syncing
                and real-time inventory tracking). The Company does not take
                responsibility for the Application not working at full
                functionality if you do not have access to an active network
                connection.
              </p>
            </div>

            {/* Section 6 */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                6. Termination of Access
              </h2>
              <p className="text-slate-400">
                Because this is an enterprise management tool, your access to
                the Application is directly tied to your employment or
                authorization status with the Company. The Company Administrator
                reserves the right to suspend, restrict, or terminate your
                access to the Application at any time, without prior notice, for
                any reason, including upon the termination of your employment or
                a violation of these Terms.
              </p>
            </div>

            {/* Section 7 */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                7. Changes to These Terms
              </h2>
              <p className="text-slate-400">
                We may update our Terms and Conditions from time to time to
                reflect changes in our business practices or legal requirements.
                We will notify you of any changes by posting the new Terms and
                Conditions on this page and updating the &quot;Last
                updated&quot; date at the top. You are advised to review these
                Terms periodically.
              </p>
            </div>

            {/* Contact Box */}
            <div className="p-5 rounded-xl border border-white/6 bg-slate-900/30 space-y-2 mt-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-brand-primary" />
                8. Contact Us
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                If you have any questions, concerns, or technical issues
                regarding these Terms and Conditions or the Application, please
                contact your Company Administrator or reach out to our support
                team at:
              </p>
              <div className="pt-1.5 text-xs">
                <span className="text-slate-500 mr-2">Email Support:</span>
                <a
                  href="mailto:coo.sage.hitech@gmail.com"
                  className="text-brand-primary hover:underline font-bold transition-all"
                >
                  coo.sage.hitech@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
