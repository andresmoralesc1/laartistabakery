import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Artista Bakery · Obrador de Repostería en Cali",
  description:
    "Galletas estilo New York de 120g rellenas, torta húmeda Choco Milo y cheesecake artesanal horneados cada mañana en Ciudad Jardín, Cali.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={cn(
        plusJakarta.variable,
        fraunces.variable,
        ibmPlexMono.variable
      )}
    >
      <body className="min-h-screen bg-[#F8F5F0] font-sans text-[#1B1613] antialiased">
        {children}
      </body>
    </html>
  );
}
