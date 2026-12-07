import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets:["latin"], variable:"--font-inter" });
const mono = JetBrains_Mono({ subsets:["latin"], variable:"--font-mono" });
export const metadata: Metadata = { title:"Ahmed El-tayeb Yosof | Penetration Tester & Full-Stack Developer", description:"Penetration tester and full-stack developer from Omdurman, Sudan. Responsible disclosure, secure code, honest reports." };
export default function RootLayout({ children }:{ children:React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${mono.variable}`}><body>{children}</body></html>;
}
