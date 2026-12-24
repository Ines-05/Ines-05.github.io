import type { Metadata } from "next";
import "./globals.css";
import "./studio.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ines Tchekpo — Healthcare AI & Research",
  description: "MSc student in Engineering Artificial Intelligence at CMU-Africa. Exploring healthcare AI, AI safety, representation learning, and applied machine learning systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
