import { ArrowDown } from "lucide-react";
import { Articles } from "@/components/Articles";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { text, type Lang } from "@/data/i18n";

export function HomePage({ lang }: { lang: Lang }) {
  const { hero } = text[lang];
  return <>
    <section className="cover">
      <div className="splash" aria-hidden="true">
        {hero.splash.map(word => <span key={word}>{word}</span>)}
      </div>
      <div className="intro">
        <div className="title">
          <h1>Ines <i>Tchekpo</i></h1>
          <p className="bio">{hero.bio}</p>
        </div>
      </div>
      <a href="#projects">{hero.explore} <ArrowDown size={18}/></a>
    </section>
    <ProjectShowcase lang={lang}/>
    <Articles lang={lang}/>
  </>;
}
