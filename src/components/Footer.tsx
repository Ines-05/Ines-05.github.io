import { ArrowUpRight } from "lucide-react";
import { text, type Lang } from "@/data/i18n";

export function Footer({ lang }: { lang: Lang }) {
  const t = text[lang].footer;
  return <footer className="closing" id="contact">
    <h2>{t.title} <i>{t.accent}</i></h2>
    <p>{t.text}</p>
    <div><a href="mailto:inestchekpo5@gmail.com">inestchekpo5@gmail.com <ArrowUpRight/></a>
      <a href="https://github.com/Ines-05">GitHub <ArrowUpRight/></a>
      <a href="https://www.linkedin.com/in/in%C3%A8s-tchekpo-86508726b">LinkedIn <ArrowUpRight/></a>
    </div>
  </footer>;
}
