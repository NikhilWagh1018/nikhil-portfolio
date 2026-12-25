"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [{ href: "/#work", label: "Work" }, { href: "/#about", label: "About" }, { href: "/#experience", label: "Experience" }, { href: "/#contact", label: "Contact" }];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header"><nav className="nav-shell container">
      <Link href="/" className="brand" aria-label="Nikhil Wagh home">NW<span>.</span></Link>
      <div className="desktop-nav">{links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}</div>
      <a className="nav-cta" href="/Nikhil-Wagh-Resume.pdf" target="_blank" rel="noreferrer">Resume <span>↗</span></a>
      <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      {open && <div className="mobile-nav">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}<a href="/Nikhil-Wagh-Resume.pdf">Download resume ↗</a></div>}
    </nav></header>
  );
}
