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
  title: {
    default: "MSSC TECH Company | Battery Eye App - Fleet & Battery Diagnostics",
    template: "%s | MSSC TECH Company",
  },
  description:
    "Official corporate website of MSSC TECH Company, providing technology and logistics solutions, including, business process optimization, and logistics support for businesses seeking efficient and scalable technology-driven operations. Discover the Battery Eye App—the industry-leading solution for real-time fleet diagnostics, asset tracking, and analytics.",
  keywords: [
    "MSSC TECH Company",
    "MSSC TECH",
    "Battery Eye",
    "Battery Eye App",
    "technology solutions",
    "logistics support",
    "process optimization",
    "battery diagnostics",
    "battery health monitor",
    "fleet inventory tracker",
    "smart hardware integrations",
    "iOS battery tool",
    "Android battery analyzer",
    "fleet logistics optimization",
    "BMS diagnostics app",
    "business process optimization",
    "logistics technology",
  ],
  authors: [{ name: "MSSC TECH Company" }],
  creator: "MSSC TECH Company",
  publisher: "MSSC TECH Company",
  metadataBase: new URL("https://mssctech.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "MSSC TECH Company | Battery Eye App - Fleet & Battery Diagnostics",
    description:
      "Official corporate website of MSSC TECH Company, creators of Battery Eye—a premium app for professional-grade battery health, safety monitoring, and logistics optimization.",
    url: "https://mssctech.com",
    siteName: "MSSC TECH Company",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MSSC TECH Company | Battery Eye App",
    description:
      "Official corporate website of MSSC TECH Company, creators of Battery Eye—a premium app for professional-grade battery health, safety monitoring, and logistics optimization.",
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
