import type { Metadata } from "next";
import { Suspense } from "react";
import { Playfair_Display, Work_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/context/AppContext";
import { PricingPulse } from "@/components/layout/PricingPulse";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RequestReportModal } from "@/components/modals/RequestReportModal";
import { ProjectQuickViewModal } from "@/components/modals/ProjectQuickViewModal";
import { RightOfReplyModal } from "@/components/modals/RightOfReplyModal";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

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
      suppressHydrationWarning
      className={`${playfair.variable} ${workSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-[#0A0B0E] text-[#F4F4F0] font-sans selection:bg-[#D9B878]/30 selection:text-[#F4F4F0]">
        <AppProvider>
          {/* Top Sourced Pricing Pulse */}
          <PricingPulse />

          {/* Sticky Header with Navigation wrapped in Suspense for usePathname */}
          <Suspense fallback={<div className="h-[74px] border-b border-[var(--line)]" />}>
            <Navbar />
          </Suspense>

          {/* Main Page Content */}
          <Suspense fallback={<div className="min-h-[50vh]" />}>
            <div className="flex-1">
              {children}
            </div>
          </Suspense>

          {/* Global Footer */}
          <Footer />

          {/* Global Modals */}
          <RequestReportModal />
          <ProjectQuickViewModal />
          <RightOfReplyModal />
        </AppProvider>
      </body>
    </html>
  );
}
