"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Asterisk } from "lucide-react";

export function Navbar() {
  const home = usePathname() === "/";
  return <header className={home ? "mast cover-nav" : "mast"}>
    <Link className="signature" href="/" aria-label="Ines Tchekpo home"><Asterisk size={36}/>IT</Link>
    <nav aria-label="Primary">
      <Link href="/#projects">Projects</Link>
      <Link href="/#research">Research &amp; writing</Link>
      <a href="#contact">Contact</a>
    </nav>
    <a className="download" href={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Ines-Tchekpo-CV.pdf"} download>Download résumé <Download size={16}/></a>
  </header>;
}
