import { ArrowDown } from "lucide-react";
import { Articles } from "@/components/Articles";
import { ProjectPile } from "@/components/ProjectPile";



export default function HomePage() {
  return <>
    <section className="cover">
      <div className="splash" aria-hidden="true">
        {["Welcome", "Mikwabo", "Ekabo"].map(word => <span key={word}>{word}</span>)}
      </div>
      <div className="intro">
        <div className="title">
          <h1>Ines <i>Tchekpo</i></h1>
          <p className="bio">What can a model learn from a heartbeat? When should a health chatbot say “I don’t know”? These questions guide my work in healthcare AI and my interest in AI safety.</p>
        </div>
      </div>
      <a href="#projects">Explore my work <ArrowDown size={18}/></a>
    </section>
    <ProjectPile/>
    <Articles/>
  </>;
}
