import type { Metadata } from "next";
import { Suspense } from "react";
import { Manrope, Source_Serif_4, Geist } from "next/font/google";
import "lenis/dist/lenis.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://piondigital.id"),
  title: {
    default: "PionDigital | Solusi Digital untuk Bisnis",
    template: "%s | PionDigital",
  },
  description: "PionDigital membangun website, strategi digital, dan pengalaman konten yang siap tumbuh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={cn("h-full", "antialiased", manrope.variable, sourceSerif.variable, "font-sans", geist.variable)}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={<header className="h-[76px] bg-[#111214] lg:h-[120px]" />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
