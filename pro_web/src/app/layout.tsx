import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google"; // Corrected import name
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "Mohamed Ali Alsherif | AI-Focused Software Developer",
  description: "Portfolio of Mohamed Ali Alsherif, AI-Focused Software Developer specializing in autonomous systems, agentic AI, and backend architectures. Building production-ready AI solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-background text-foreground overflow-x-hidden`}>
        <div className="fixed inset-0 bg-grid pointer-events-none z-[0] opacity-30" />
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
