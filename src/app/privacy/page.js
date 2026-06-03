"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ShieldCheck, Lock, Globe, Clock, HelpCircle, Eye } from "lucide-react";

export default function PrivacyPolicy() {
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
              <Eye className="w-3.5 h-3.5" />
              Privacy Compliance
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Privacy Policy for Battery Eye
            </h1>
            <p className="text-slate-500 text-xs font-mono">
              Last updated: February 23, 2026
            </p>
          </div>

          {/* Privacy content details */}
          <div className="space-y-8 text-sm leading-relaxed text-slate-300">
            {/* Introduction */}
            <div className="space-y-3">
              <p className="text-slate-400">
                This Privacy Policy describes Our policies and procedures on the
                collection, use and disclosure of Your information when You use
                the Service and tells You about Your privacy rights and how the
                law protects You.
              </p>
              <p className="text-slate-400">
                We use Your Personal Data to provide and improve the Service. By
                using the Service, You agree to the collection and use of
                information in accordance with this Privacy Policy.
              </p>
            </div>

            {/* Interpretation and Definitions */}
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Interpretation and Definitions
              </h2>

              <div className="space-y-3 pl-4 border-l border-white/6">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Interpretation
                </h3>
                <p className="text-xs text-slate-400">
                  The words whose initial letters are capitalized have meanings
                  defined under the following conditions. The following
                  definitions shall have the same meaning regardless of whether
                  they appear in singular or in plural.
                </p>

                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider pt-2">
                  Definitions
                </h3>
                <p className="text-xs text-slate-400">
                  For the purposes of this Privacy Policy:
                </p>

                <ul className="space-y-3 text-xs text-slate-400">
                  <li>
                    <strong className="text-slate-200">Account:</strong> A
                    unique account created for You to access our Service or
                    parts of our Service.
                  </li>
                  <li>
                    <strong className="text-slate-200">Affiliate:</strong> An
                    entity that controls, is controlled by, or is under common
                    control with a party, where &quot;control&quot; means
                    ownership of 50% or more of the shares, equity interest or
                    other securities entitled to vote for election of directors
                    or other managing authority.
                  </li>
                  <li>
                    <strong className="text-slate-200">Application:</strong>{" "}
                    Refers to Battery Eye, the software program provided by the
                    Company.
                  </li>
                  <li>
                    <strong className="text-slate-200">Company:</strong>{" "}
                    (referred to as either &quot;the Company&quot;,
                    &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this
                    Privacy Policy) refers to Battery Eye.
                  </li>
                  <li>
                    <strong className="text-slate-200">Country:</strong> Refers
                    to United States, Canada and Israel.
                  </li>
                  <li>
                    <strong className="text-slate-200">Device:</strong> Any
                    device that can access the Service such as a computer, a
                    cell phone or a digital tablet.
                  </li>
                  <li>
                    <strong className="text-slate-200">Personal Data:</strong>{" "}
                    (or &quot;Personal Information&quot;) is any information
                    that relates to an identified or identifiable individual. We
                    use these terms interchangeably unless a law uses a specific
                    term.
                  </li>
                  <li>
                    <strong className="text-slate-200">Service:</strong> Refers
                    to the Application.
                  </li>
                  <li>
                    <strong className="text-slate-200">
                      Service Provider:
                    </strong>{" "}
                    Any natural or legal person who processes the data on behalf
                    of the Company. It refers to third-party companies or
                    individuals employed by the Company to facilitate the
                    Service, to provide the Service on behalf of the Company, to
                    perform services related to the Service or to assist the
                    Company in analyzing how the Service is used.
                  </li>
                  <li>
                    <strong className="text-slate-200">Usage Data:</strong>{" "}
                    Refers to data collected automatically, either generated by
                    the use of the Service or from the Service infrastructure
                    itself (for example, the duration of a page visit).
                  </li>
                  <li>
                    <strong className="text-slate-200">You:</strong> The
                    individual accessing or using the Service, or the company,
                    or other legal entity on behalf of which such individual is
                    accessing or using the Service, as applicable.
                  </li>
                </ul>
              </div>
            </div>

            {/* Collecting and Using Your Personal Data */}
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Collecting and Using Your Personal Data
              </h2>

              <div className="space-y-4 pl-4 border-l border-white/6">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Types of Data Collected
                </h3>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-300">
                    Personal Data
                  </h4>
                  <p className="text-xs text-slate-400">
                    While using Our Service, We may ask You to provide Us with
                    certain personally identifiable information that can be used
                    to contact or identify You. Personally identifiable
                    information may include, but is not limited to:
                  </p>
                  <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                    <li>Email address</li>
                    <li>First name and last name</li>
                    <li>Phone number</li>
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-slate-300">
                    Usage Data
                  </h4>
                  <p className="text-xs text-slate-400">
                    Usage Data is collected automatically when using the
                    Service.
                  </p>
                  <p className="text-xs text-slate-400">
                    Usage Data may include information such as Your Device&#39;s
                    Internet Protocol address (e.g. IP address), browser type,
                    browser version, the pages of our Service that You visit,
                    the time and date of Your visit, the time spent on those
                    pages, unique device identifiers and other diagnostic data.
                  </p>
                  <p className="text-xs text-slate-400">
                    When You access the Service by or through a mobile device,
                    We may collect certain information automatically, including,
                    but not limited to, the type of mobile device You use, Your
                    mobile device&#39;s unique ID, the IP address of Your mobile
                    device, Your mobile operating system, the type of mobile
                    Internet browser You use, unique device identifiers and
                    other diagnostic data.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-slate-300">
                    Information Collected while Using the Application
                  </h4>
                  <p className="text-xs text-slate-400">
                    While using Our Application, in order to provide features of
                    Our Application, We may collect, with Your prior permission:
                  </p>
                  <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                    <li>
                      Pictures and other information from your Device&#39;s
                      camera and photo library
                    </li>
                  </ul>
                  <p className="text-xs text-slate-400">
                    We use this information to provide features of Our Service,
                    to improve and customize Our Service. The information may be
                    uploaded to the Company&#39;s servers and/or a Service
                    Provider&#39;s server or it may be simply stored on Your
                    device. You can enable or disable access to this information
                    at any time, through Your Device settings.
                  </p>
                </div>
              </div>
            </div>

            {/* Use of Your Personal Data */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Use of Your Personal Data
              </h2>
              <p className="text-slate-400">
                The Company may use Personal Data for the following purposes:
              </p>
              <ul className="list-disc pl-5 text-xs text-slate-400 space-y-2">
                <li>
                  <strong className="text-slate-200">
                    To provide and maintain our Service:
                  </strong>{" "}
                  including to monitor the usage of our Service.
                </li>
                <li>
                  <strong className="text-slate-200">
                    To manage Your Account:
                  </strong>{" "}
                  to manage Your registration as a user of the Service. The
                  Personal Data You provide can give You access to different
                  functionalities of the Service that are available to You as a
                  registered user.
                </li>
                <li>
                  <strong className="text-slate-200">
                    For the performance of a contract:
                  </strong>{" "}
                  the development, compliance and undertaking of the purchase
                  contract for the products, items or services You have
                  purchased or of any other contract with Us through the
                  Service.
                </li>
                <li>
                  <strong className="text-slate-200">To contact You:</strong> To
                  contact You by email, telephone calls, SMS, or other
                  equivalent forms of electronic communication, such as a mobile
                  application&#39;s push notifications regarding updates or
                  informative communications related to the functionalities,
                  products or contracted services, including the security
                  updates, when necessary or reasonable for their
                  implementation.
                </li>
                <li>
                  <strong className="text-slate-200">
                    To provide You with news and offers:
                  </strong>{" "}
                  general information about other goods, services and events
                  which We offer that are similar to those that you have already
                  purchased or inquired about unless You have opted not to
                  receive such information.
                </li>
                <li>
                  <strong className="text-slate-200">
                    To manage Your requests:
                  </strong>{" "}
                  To attend and manage Your requests to Us.
                </li>
                <li>
                  <strong className="text-slate-200">
                    For business transfers:
                  </strong>{" "}
                  We may use Your Personal Data to evaluate or conduct a merger,
                  divestiture, restructuring, reorganization, dissolution, or
                  other sale or transfer of some or all of Our assets, whether
                  as a going concern or as part of bankruptcy, liquidation, or
                  similar proceeding, in which Personal Data held by Us about
                  our Service users is among the assets transferred.
                </li>
                <li>
                  <strong className="text-slate-200">
                    For other purposes:
                  </strong>{" "}
                  such as data analysis, identifying usage trends, determining
                  the effectiveness of our promotional campaigns and to evaluate
                  and improve our Service, products, services, marketing and
                  your experience.
                </li>
              </ul>
              <p className="text-slate-400 pt-2">
                We may share Your Personal Data in the following situations:
              </p>
              <ul className="list-disc pl-5 text-xs text-slate-400 space-y-2">
                <li>
                  <strong className="text-slate-200">
                    With Service Providers:
                  </strong>{" "}
                  We may share Your Personal Data with Service Providers to
                  monitor and analyze the use of our Service, to contact You.
                </li>
                <li>
                  <strong className="text-slate-200">
                    For business transfers:
                  </strong>{" "}
                  in connection with, or during negotiations of, any merger,
                  sale of Company assets, financing, or acquisition of all or a
                  portion of Our business to another company.
                </li>
                <li>
                  <strong className="text-slate-200">With Affiliates:</strong>{" "}
                  We will require those affiliates to honor this Privacy Policy.
                </li>
                <li>
                  <strong className="text-slate-200">
                    With business partners:
                  </strong>{" "}
                  to offer You certain products, services or promotions.
                </li>
                <li>
                  <strong className="text-slate-200">With Your consent:</strong>{" "}
                  We may disclose Your Personal Data for any other purpose with
                  Your consent.
                </li>
              </ul>
            </div>

            {/* Retention of Your Personal Data */}
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Retention of Your Personal Data
              </h2>
              <p className="text-slate-400">
                The Company will retain Your Personal Data only for as long as
                is necessary for the purposes set out in this Privacy Policy. We
                will retain and use Your Personal Data to the extent necessary
                to comply with our legal obligations (for example, if We are
                required to retain Your data to comply with applicable laws),
                resolve disputes, and enforce our legal agreements and policies.
              </p>
              <p className="text-slate-400">
                Where possible, We apply shorter retention periods and/or reduce
                identifiability by deleting, aggregating, or anonymizing data.
                Unless otherwise stated, the retention periods below are maximum
                periods (&quot;up to&quot;) and We may delete or anonymize data
                sooner when it is no longer needed:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl border border-white/6 bg-slate-900/20 space-y-1">
                  <h4 className="text-xs font-bold text-slate-200">
                    Account Information
                  </h4>
                  <p className="text-xs text-slate-400">
                    <strong className="text-slate-200">User Accounts:</strong>{" "}
                    Retained for the duration of your account relationship plus
                    up to 24 months after account closure.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-white/6 bg-slate-900/20 space-y-1">
                  <h4 className="text-xs font-bold text-slate-200">
                    Customer Support Data
                  </h4>
                  <p className="text-xs text-slate-400">
                    <strong className="text-slate-200">
                      Support &amp; Chats:
                    </strong>{" "}
                    Up to 24 months from the ticket or chat closure to resolve
                    follow-ups.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-white/6 bg-slate-900/20 space-y-1">
                  <h4 className="text-xs font-bold text-slate-200">
                    Usage Data
                  </h4>
                  <p className="text-xs text-slate-400">
                    <strong className="text-slate-200">App Stats:</strong> Up to
                    24 months to understand feature adoption and service
                    improvements.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-white/6 bg-slate-900/20 space-y-1">
                  <h4 className="text-xs font-bold text-slate-200">
                    Server Logs
                  </h4>
                  <p className="text-xs text-slate-400">
                    <strong className="text-slate-200">Access Logs:</strong> Up
                    to 24 months for security monitoring and troubleshooting
                    purposes.
                  </p>
                </div>
              </div>
            </div>

            {/* Transfer of Your Personal Data */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Transfer of Your Personal Data
              </h2>
              <p className="text-slate-400">
                Your information, including Personal Data, is processed at the
                Company&#39;s operating offices and in any other places where
                the parties involved in the processing are located. It means
                that this information may be transferred to — and maintained on
                — computers located outside of Your state, province, country or
                other governmental jurisdiction where the data protection laws
                may differ from those from Your jurisdiction.
              </p>
              <p className="text-slate-400">
                Where required by applicable law, We will ensure that
                international transfers of Your Personal Data are subject to
                appropriate safeguards and supplementary measures.
              </p>
            </div>

            {/* Delete Your Personal Data */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Delete Your Personal Data
              </h2>
              <p className="text-slate-400 font-semibold">
                This Application is an internal enterprise tool designed for
                employees and authorized personnel. Users cannot create their
                own accounts; all accounts and login credentials are provided
                and centrally managed by the Company Administrator.
              </p>
              <p className="text-slate-400">
                Because of this centralized enterprise management, users cannot
                delete their accounts directly from within the Application. To
                request the deletion of your account, or to request the removal
                of your Personal Data, you must contact your Company
                Administrator directly or contact us at:{" "}
                <a
                  href="mailto:coo.sage.hitech@gmail.com"
                  className="text-brand-primary hover:underline font-bold transition-all"
                >
                  coo.sage.hitech@gmail.com
                </a>
                .
              </p>
            </div>

            {/* Disclosure of Your Personal Data */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Disclosure of Your Personal Data
              </h2>
              <ul className="list-disc pl-5 text-xs text-slate-400 space-y-2">
                <li>
                  <strong className="text-slate-200">
                    Business Transactions:
                  </strong>{" "}
                  If the Company is involved in a merger, acquisition or asset
                  sale, Your Personal Data may be transferred. We will provide
                  notice before Your Personal Data is transferred and becomes
                  subject to a different Privacy Policy.
                </li>
                <li>
                  <strong className="text-slate-200">Law enforcement:</strong>{" "}
                  Under certain circumstances, the Company may be required to
                  disclose Your Personal Data if required to do so by law or in
                  response to valid requests by public authorities (e.g. a court
                  or a government agency).
                </li>
                <li>
                  <strong className="text-slate-200">
                    Other legal requirements:
                  </strong>{" "}
                  To comply with a legal obligation, protect and defend the
                  rights or property of the Company, prevent possible wrongdoing
                  in connection with the Service, protect the personal safety of
                  Users, or protect against legal liability.
                </li>
              </ul>
            </div>

            {/* Security of Your Personal Data */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Security of Your Personal Data
              </h2>
              <p className="text-slate-400">
                The security of Your Personal Data is important to Us, but
                remember that no method of transmission over the Internet, or
                method of electronic storage is 100% secure. While We strive to
                use commercially reasonable means to protect Your Personal Data,
                We cannot guarantee its absolute security.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="space-y-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2 uppercase tracking-wide">
                <span className="w-1.5 h-5 rounded bg-brand-primary inline-block shrink-0"></span>
                Children&#39;s Privacy
              </h2>
              <p className="text-slate-400">
                Our Service does not address anyone under the age of 16. We do
                not knowingly collect personally identifiable information from
                anyone under the age of 16. If You are a parent or guardian and
                You are aware that Your child has provided Us with Personal
                Data, please contact Us.
              </p>
            </div>

            {/* Contact Box */}
            <div className="p-5 rounded-xl border border-white/6 bg-slate-900/30 space-y-2 mt-4">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-brand-primary" />
                Contact Us
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                If you have any questions about this Privacy Policy, You can
                contact us:
              </p>
              <div className="pt-1.5 text-xs">
                <span className="text-slate-500 mr-2">By Email:</span>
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
