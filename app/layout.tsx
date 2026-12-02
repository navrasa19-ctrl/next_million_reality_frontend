import type { Metadata } from "next";
import { Suspense } from "react";
import "./fonts.css";
import "./generated-tailwind.css";
import "./home-original.css";
import { AppProvider } from "@/lib/context/AppContext";
import { SiteHeader, SiteFooter } from "@/components/layout/SiteChrome";


import { ProjectQuickViewModal } from "@/components/modals/ProjectQuickViewModal";
import { RightOfReplyModal } from "@/components/modals/RightOfReplyModal";

export const metadata: Metadata = {
  title: "NextMillion Realty — Independent Real Estate Intelligence for Gurgaon",
  description: "Evidence-led real estate intelligence for your next million. Builder Report Cards, NextMillion Score, registered transaction benchmarks, and verified appreciation scenarios for the Gurgaon market.",
  keywords: [
    "Gurgaon real estate",
    "Builder Report Card",
    "NextMillion Score",
    "Dwarka Expressway property",
    "Golf Course Extension",
    "Haryana RERA verification",
    "Gurgaon property investment"
  ],
  authors: [{ name: "NextMillion Realty Research Desk" }],
  openGraph: {
    title: "NextMillion Realty — Know Before You Buy",
    description: "Independent real estate intelligence for Gurgaon. No paid listings, zero commissions, transparent ranges.",
    siteName: "NextMillion Realty",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href={"https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,600;1,6..96,500;1,6..96,600&family=Manrope:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#0A0B0E] text-[#F4F4F0] font-sans selection:bg-[#D9B878]/30 selection:text-[#F4F4F0]">
        <AppProvider>
          <SiteHeader />

          {/* Main Page Content */}
          <Suspense fallback={<div className="min-h-[50vh]" />}>
            <div className="flex-1">
              {children}
            </div>
          </Suspense>

          <SiteFooter />

          {/* Global Modals */}
          <ProjectQuickViewModal />
          <RightOfReplyModal />
        </AppProvider>
      </body>
    </html>
  );
}
