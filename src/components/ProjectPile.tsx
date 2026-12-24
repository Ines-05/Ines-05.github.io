"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { researchProjects } from "@/data/research";

const placements = [
  { x: -14, y: 10, angle: -7, paper: "#ece9f3" },
  { x: 24, y: -12, angle: 9, paper: "#d4c7f1" },
  { x: -27, y: -3, angle: -12, paper: "#dddde2" },
  { x: 12, y: 21, angle: 5, paper: "#bfb0da" },
];

export function ProjectPile() {
  const root = useRef<HTMLElement>(null);
  const expandedRef = useRef(false);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const section = root.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 620px)");
    let frame = 0;
    let last = -1;
    function update() {
      frame = 0;
      if (!motion.matches || expandedRef.current) return;
      const rect = section.getBoundingClientRect();
      const unit = (rect.height - window.innerHeight) / researchProjects.length;
      const position = Math.max(0, Math.min(3.999, -rect.top / unit));
      const current = Math.min(3, Math.floor(position));
      if (current !== last) {
        last = current;
        setActive(current);
        setExpanded(false);
      }
      cards.current.forEach((card, i) => {
        if (!card) return;
        const place = placements[i];
        const throwProgress = Math.max(0, Math.min(1, (position - i - .58) / .42));
        const turn = i === 3 ? 0 : throwProgress;
        card.style.setProperty("--throw-x", turn * -560 + "px");
        card.style.setProperty("--throw-y", turn * -100 + "px");
        card.style.setProperty("--throw-angle", turn * -35 + "deg");
        card.style.opacity = String(1 - turn);
        card.style.setProperty("--lift", i === current ? "0px" : place.y + "px");
      });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    function configure() {
      section.classList.toggle("pile-scrolling", motion.matches);
      cards.current.forEach(card => {
        card?.style.removeProperty("opacity");
        card?.style.setProperty("--throw-x", "0px");
        card?.style.setProperty("--throw-y", "0px");
        card?.style.setProperty("--throw-angle", "0deg");
      });
      last = -1;
      update();
    }
    const resize = new ResizeObserver(() => {
      const stage = section.querySelector<HTMLElement>(".pile-stage")!;
      section.style.setProperty("--open-stage-height", stage.offsetHeight + "px");
      schedule();
    });
    resize.observe(section.querySelector<HTMLElement>(".pile-stage")!);
    resize.observe(section);
    configure();
    const anchorFrame = requestAnimationFrame(() => {
      const id = location.hash.slice(1);
      if (!id) return;
      const projectIndex = researchProjects.findIndex(project => project.id === id);
      if (projectIndex >= 0 && motion.matches) {
        const unit = (section.offsetHeight - window.innerHeight) / researchProjects.length;
        window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + unit * (projectIndex + .06), behavior: "instant" });
      } else document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    });
    motion.addEventListener("change", configure);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      resize.disconnect();
      motion.removeEventListener("change", configure);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(anchorFrame);
    };
  }, []);

  function select(index: number) {
    expandedRef.current = false;
    setExpanded(false);
    const section = root.current!;
    if (section.classList.contains("pile-scrolling")) {
      const unit = (section.offsetHeight - window.innerHeight) / researchProjects.length;
      window.scrollTo({ top: window.scrollY + section.getBoundingClientRect().top + unit * (index + .06), behavior: "smooth" });
    } else setActive(index);
  }

  function openCard() {
    expandedRef.current = true;
    setExpanded(true);
  }
  const project = researchProjects[active];
  return <section id="projects" ref={root} className="pile-section" data-expanded={expanded} aria-label="Selected projects" onKeyDown={event => { if (event.key === "Escape" && expanded) select(active); }}>
    <div className="pile-stage">
      <header className="pile-heading"><span>01 — SELECTED WORK</span><h2>A few things <br/>I’ve <i>explored.</i></h2></header>
      <div className="pile-layout">
        <div className={"pile-table" + (expanded ? " is-expanded" : "")}>
          {researchProjects.map((item, index) => {
            const front = active === index;
            const place = placements[index];
            return <article key={item.id} id={item.id} ref={node => { cards.current[index] = node; }}
              inert={!front} aria-hidden={!front}
              className={"paper-card" + (front ? " front" : "") + (index < active ? " spent" : "")}
              style={{ "--paper": place.paper, "--x": place.x + "px", "--lift": place.y + "px", "--angle": place.angle + "deg", zIndex: 4 - index } as CSSProperties}>
              <div className="paper-surface" onClick={event => {
                if (front && !(event.target as HTMLElement).closest("button, a")) openCard();
              }}>
                <div className="paper-meta"><span>FIELD NOTE / {item.number}</span><span>↗</span></div>
                <span className="paper-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p className="paper-question">{item.question}</p>
                <div className="paper-details" id={"detail-" + item.id}>
                  <h4>My contribution</h4><p>{item.contribution}</p>
                  <h4>Current evidence</h4><p>{item.evidence}</p>
                  <h4>Next direction</h4><p>{item.next}</p>
                  {item.id === "neya" && <a href="https://thesis-five-psi.vercel.app/" target="_blank" rel="noopener noreferrer">Visit Neya <ArrowUpRight size={16}/></a>}
                </div>
                <div className="paper-bottom"><span>{item.status}</span>
                  <button type="button" aria-expanded={front && expanded} aria-controls={"detail-" + item.id}
                    onClick={() => expanded ? select(active) : openCard()}>{expanded ? "Close card" : "Open card"} {expanded ? <X size={16}/> : <Plus size={16}/>}</button>
                </div>
              </div>
            </article>;
          })}
        </div>
        <div className="pile-text">
          <div key={project.id} className="pile-description" aria-live="polite">
            <span className="pile-counter">{project.number} / 04</span>
            <h3>{project.title}</h3><p>{project.description}</p>
            <div className="pile-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
            {project.id === "neya" && <a className="pile-visit" href="https://thesis-five-psi.vercel.app/" target="_blank" rel="noopener noreferrer">Visit Neya <ArrowUpRight size={16}/></a>}
          </div>
          <nav className="pile-controls" aria-label="Browse projects">
            <button onClick={() => select(active - 1)} disabled={active === 0} aria-label="Previous project"><ArrowLeft size={19}/></button>
            <div>{researchProjects.map((item,index) => <button key={item.id} aria-label={"Show " + item.title} aria-current={index === active ? "true" : undefined} onClick={() => select(index)}><span/></button>)}</div>
            <button onClick={() => select(active + 1)} disabled={active === 3} aria-label="Next project"><ArrowRight size={19}/></button>
          </nav>
          <p className="pile-hint">Scroll to turn the cards. Open a card to read more.</p>
        </div>
      </div>
    </div>
  </section>;
}
