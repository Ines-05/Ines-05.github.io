import { ResearchNotebook } from "@/components/ResearchNotebook";
import { text, type Lang } from "@/data/i18n";

export function Articles({ lang, archive = false }: { lang: Lang; archive?: boolean }) {
  const { articles: t, soon } = text[lang];
  const Heading = archive ? "h1" : "h2";
  return <>
    {!archive && <ResearchNotebook lang={lang}/>}
    <section id="articles" className="coming-section coming-articles" aria-labelledby="journal-title">
      <span className="editorial-label">{t.label}</span>
      <div className="coming-heading">
        <Heading id="journal-title">{t.title} <i>{t.accent}</i></Heading>
        <span className="coming-badge">{soon}</span>
      </div>
      <p>{t.text}</p>
    </section>
  </>;
}
