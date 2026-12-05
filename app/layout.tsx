import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Team Transformers · Bodybuilding coaching",
  description:
    "Coaching from Shivansh Sharma, UIBFF Pro Card physique athlete and Level 2 certified transformation coach: 1-on-1 consultation, Fat to Fit, Skinny to Beast and competition prep. In Jalandhar and online across India.",
};

export const viewport: Viewport = {
  themeColor: "#f3f5f6",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>{children}</body>
    </html>
  );
}
