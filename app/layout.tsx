import type { Metadata, Viewport } from "next";
import { Anton, Bangers, Archivo, Permanent_Marker } from "next/font/google";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--f-anton", display: "swap" });
const bangers = Bangers({ weight: "400", subsets: ["latin"], variable: "--f-bangers", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], weight: ["500", "800"], variable: "--f-archivo", display: "swap" });
const marker = Permanent_Marker({ weight: "400", subsets: ["latin"], variable: "--f-marker", display: "swap" });

export const metadata: Metadata = {
  title: "Hookhouse | UGC ads that hook",
  description: "Hookhouse makes scroll-stopping UGC video ads and ad creatives for brands. Browse the portfolio by category and send a brief.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b0b1a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${bangers.variable} ${archivo.variable} ${marker.variable}`}>
      <body>{children}</body>
    </html>
  );
}
