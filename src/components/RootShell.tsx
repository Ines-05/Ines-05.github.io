import "@/app/globals.css";
import "@/app/studio.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Lang } from "@/data/i18n";

/** The page frame shared by the English and French root layouts. */
export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar lang={lang}/>
        <main id="main-content" className="flex-1">{children}</main>
        <Footer lang={lang}/>
      </body>
    </html>
  );
}
