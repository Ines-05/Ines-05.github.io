"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projectsFor, researchProjects } from "@/data/research";
import { text, type Lang } from "@/data/i18n";
import { ProjectVisual } from "@/components/ProjectVisual";

const papers = ["#ece9f3", "#d4c7f1", "#dddde2", "#bfb0da"];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// How each card lies while it waits under the front one.
const scatter = [
  { x: -14, y: 10, angle: -7 },
  { x: 24, y: -12, angle: 9 },
  { x: -27, y: -3, angle: -12 },
  { x: 12, y: 21, angle: 5 },
];
// Screens of scrolling per card, and the point within it where the card is open.
const SPAN = 105;
const OPEN_AT = .4;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** A paper deck: the front card opens by itself, closes, then is thrown aside. */
export function ProjectShowcase({ lang }: { lang: Lang }) {
  const projects = projectsFor(lang);
  const t = text[lang].work;
  const count = projects.length;
  const total = String(count).padStart(2, "0");
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [deck, setDeck] = useState(false);
  const [open, setOpen] = useState(-1);

  // Scroll position that puts a given card in front.
  function scrollToCard(index: number, behavior: ScrollBehavior) {
    const section = root.current!;
    const unit = (section.offsetHeight - window.innerHeight) / count;
    window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + unit * (index + OPEN_AT), behavior });
  }

  useEffect(() => {
    const section = root.current!;
    const cards = Array.from(section.querySelectorAll<HTMLElement>(".work-card"));
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 640px)");
    let frame = 0;

    function update() {
      frame = 0;
      if (!motion.matches) return;
      const unit = (section.offsetHeight - window.innerHeight) / count;
      const position = Math.max(0, Math.min(count - .001, -section.getBoundingClientRect().top / unit));
      cards.forEach((card, i) => {
        const thrown = i === count - 1 ? 0 : clamp((position - i - .7) / .3);
        const waiting = clamp((i - position) / .4);
        const place = scatter[i % scatter.length];
        card.style.transform =
          "translate(calc(" + (place.x * waiting) + "px - " + (thrown * 115) + "%), " +
          (place.y * waiting - thrown * 60) + "px) rotate(" + (place.angle * waiting - thrown * 18) + "deg)";
        card.style.opacity = String(1 - clamp((thrown - .6) / .4));
      });
      const current = Math.floor(position);
      const local = position - current;
      setActive(current);
      // Arrive closed, open to show the project, then close before leaving.
      const started = section.getBoundingClientRect().top <= window.innerHeight * .1;
      setOpen(started && local >= .18 && (local < .66 || current === count - 1) ? current : -1);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    function configure() {
      section.classList.toggle("deck", motion.matches);
      cards.forEach(card => card.removeAttribute("style"));
      cards.forEach((card, i) => {
        card.style.setProperty("--paper", papers[i % papers.length]);
        card.style.zIndex = String(count - i);
      });
      setDeck(motion.matches);
      update();
    }

    configure();
    motion.addEventListener("change", configure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      motion.removeEventListener("change", configure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  // A link such as /#neya was followed before the deck's anchors existed.
  useEffect(() => {
    if (!deck || !researchProjects.some(project => "#" + project.id === location.hash)) return;
    const timer = setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" }), 100);
    return () => clearTimeout(timer);
  }, [deck]);

  return <section id="projects" ref={root} style={{ "--count": count } as React.CSSProperties} className="work" aria-labelledby="work-title">
    {/* In the deck all cards share one spot, so links point at a scroll position instead. */}
    {deck && projects.map((project, index) =>
      <span key={project.id} id={project.id} className="work-anchor"
        style={{ top: (index + OPEN_AT) * SPAN + "svh" }}/>)}
    <div className="work-stage">
    <header className="work-heading">
      <span>{t.label}</span>
      <h2 id="work-title">{t.title} <i>{t.accent}</i></h2>
    </header>
    <div className="work-stack">
      {projects.map((project, index) =>
        <article key={project.id} id={deck ? undefined : project.id} className={"work-card" + (open === index ? " is-open" : "")} inert={deck && index !== active}
          style={{ "--paper": papers[index % papers.length] } as React.CSSProperties}>
          {/* What the card looks like while it sits in the deck. */}
          <div className="card-face" aria-hidden="true" onClick={() => scrollToCard(index, "smooth")}>
            <div className="paper-meta"><span>{t.note} / {project.number}</span><span>↗</span></div>
            <span className="paper-category">{project.category}</span>
            <p className="face-title">{project.title}</p>
            <p className="paper-question">{project.question}</p>
            <div className="paper-bottom"><span>{project.status}</span></div>
          </div>
          <div className="card-open">
          <figure className="work-visual">
            {project.screenshot
              ? <a href={project.links[0]?.url} target="_blank" rel="noopener noreferrer" aria-label={t.open + project.title}>
                  <Image src={basePath + project.screenshot.src} alt={project.screenshot.alt} width={1280} height={860}/>
                </a>
              : <ProjectVisual id={project.id} lang={lang}/>}
            {project.visualCaption && <figcaption>{project.visualCaption}</figcaption>}
          </figure>
          <div className="work-body">
            <p className="work-meta">{project.number} / {total} · {project.category} · {project.status}</p>
            <h3>{project.title}</h3>
            <p className="work-description">{project.description}</p>
            <ul className="work-tags" aria-label={t.methods}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            {project.links.length > 0 && <div className="work-links">
              {project.links.map(link =>
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label} <ArrowUpRight size={16}/>
                </a>)}
            </div>}
          </div>
          </div>
        </article>)}
    </div>
      {deck && <nav className="work-dots" aria-label={t.browse}>
        {projects.map((project, index) =>
          <button key={project.id} type="button" aria-label={t.show + project.title}
            aria-current={index === active ? "true" : undefined}
            onClick={() => scrollToCard(index, "smooth")}><span/></button>)}
      </nav>}
    </div>
  </section>;
}
