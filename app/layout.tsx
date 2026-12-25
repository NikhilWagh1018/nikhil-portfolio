import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Nikhil Wagh — Software Developer",
  description: "Portfolio of Nikhil Wagh, a software developer building practical web, mobile and backend solutions.",
  openGraph: { title: "Nikhil Wagh — Software Developer", description: profile.intro, type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar />{children}<footer className="site-footer"><div className="container footer-inner"><Link href="/" className="brand">NW<span>.</span></Link><p>Designed & built with care by Nikhil Wagh.</p><a href="#top">Back to top ↑</a></div></footer></body></html>;
}
