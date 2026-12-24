"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Asterisk } from "lucide-react";
import { home, text, type Lang } from "@/data/i18n";

export function Navbar({ lang }: { lang: Lang }) {
  const path = usePathname().replace(/\/$/, "");
  const atHome = path === "" || path === "/fr";
  const t = text[lang].nav;
  const other: Lang = lang === "fr" ? "en" : "fr";
  const page = path.replace(/^\/fr/, "").slice(1);
  return <header className={atHome ? "mast cover-nav" : "mast"}>
    <Link className="signature" href={home(lang)} aria-label={t.home}><Asterisk size={36}/>IT</Link>
    <nav aria-label={t.label}>
      <Link href={home(lang) + "#projects"}>{t.projects}</Link>
      <Link href={home(lang) + "#research"}>{t.research}</Link>
      <a href="#contact">{t.contact}</a>
      <Link className="lang-switch" href={home(other) + (page ? page + "/" : "")} hrefLang={other} lang={other} aria-label={t.otherLabel}>{t.other}</Link>
    </nav>
    <a className="download" href={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Ines-Tchekpo-CV.pdf"} download>{t.resume} <Download size={16}/></a>
  </header>;
}
