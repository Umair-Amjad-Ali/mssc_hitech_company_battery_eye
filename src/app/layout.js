import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "MSSC Hitech Company",
  description:
    "Official corporate website of MSSC Hitech Company. Discover the Battery Eye App—the industry-leading solution for real-time battery diagnostics, state-of-health tracking, and predictive analytics.",
  keywords: [
    "MSSC Hitech Company",
    "Battery Eye",
    "Battery Eye App",
    "battery diagnostics",
    "battery health monitor",
    "battery life tracker",
    "battery diagnostics utility",
    "smart hardware integrations",
    "iOS battery tool",
    "Android battery analyzer",
  ],
  authors: [{ name: "MSSC Hitech Company" }],
  creator: "MSSC Hitech Company",
  publisher: "MSSC Hitech Company",
  metadataBase: new URL("https://msschitechcompany.info"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "MSSC Hitech Company | Battery Eye App",
    description:
      "Official corporate landing page of MSSC Hitech Company, creators of Battery Eye—a premium app for professional-grade battery health and safety monitoring.",
    url: "https://msschitechcompany.info",
    siteName: "MSSC Hitech Company",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased smooth-scroll`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-[#060913] text-slate-400 selection:bg-brand-primary selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
