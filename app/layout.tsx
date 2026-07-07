import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deal Oracle — A Concept in Research",
  description: "A due-diligence concept at Island Development Crew. Not yet built — and we won't pretend otherwise.",
  metadataBase: new URL("https://deal-oracle-site.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
