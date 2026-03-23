import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deal Oracle — AI-Powered Due Diligence | Sentinel Suite",
  description:
    "Deal Oracle delivers precision risk scoring, comparable analysis, and red flag detection for institutional-grade due diligence. Part of the Sentinel Intelligence Suite by Island Development Crew.",
  keywords: [
    "deal analysis",
    "due diligence",
    "risk scoring",
    "AI due diligence",
    "comparable analysis",
    "investment intelligence",
    "red flag detection",
    "Sentinel suite",
    "Island Development Crew",
  ],
  authors: [{ name: "Island Development Crew LLC" }],
  openGraph: {
    title: "Deal Oracle — AI-Powered Due Diligence",
    description:
      "Precision risk scoring, comparable analysis, and red flag detection. Autonomous intelligence for every deal.",
    type: "website",
    siteName: "Deal Oracle by Island Development Crew",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deal Oracle — AI-Powered Due Diligence",
    description:
      "Precision risk scoring, comparable analysis, and red flag detection. Autonomous intelligence for every deal.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
