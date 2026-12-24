import { text, type Lang } from "@/data/i18n";

export function ResearchNotebook({ lang }: { lang: Lang }) {
  const { research: t, soon } = text[lang];
  return <section id="research" className="coming-section coming-research" aria-labelledby="research-title">
    <span className="editorial-label">{t.label}</span>
    <div className="coming-heading">
      <h2 id="research-title">{t.title} <i>{t.accent}</i></h2>
      <span className="coming-badge">{soon}</span>
    </div>
    <p>{t.text}</p>
  </section>;
}
