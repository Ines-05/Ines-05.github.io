"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const notes = [
  {
    number: "01", type: "Representation learning", title: "Listening to the heart.",
    question: "What changes when I turn a heartbeat into an image?",
    body: "I passed the same CirCor heart recording through two pipelines. One reads samples directly. The other turns sound into a log-mel spectrogram, which shows how energy at different frequencies changes over time.",
    finding: "I compared the shapes of the resulting tokens and checked the data flow. The tokenizers were randomly initialized. Training and evaluation are still needed to study which representation is more useful.",
    label: "Exploratory experiment", tags: ["Heart sounds", "Self-supervised learning"], href: "#pcg"
  },
  {
    number: "02", type: "Healthcare access", title: "Beyond the model.",
    question: "Where could AI fit into breast cancer diagnosis in Benin?",
    body: "In my literature review, I followed the steps between a first consultation and a diagnosis. If a patient can get an ultrasound closer to home, who reviews the scan and how does she reach the next appointment?",
    finding: "I proposed a pathway connecting local ultrasound, clinician assessment, and referral follow-up. Evaluating it would mean tracking whether patients complete referrals as well as studying AI-assisted image interpretation.",
    label: "Literature review & proposed pathway", tags: ["Benin", "Diagnostic access"], href: "#benin"
  }
];

export function ResearchNotebook() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const note = notes[selected];
  return <section className="research-notebook" id="research" aria-labelledby="research-title">
    <div className="notebook-intro">
      <span className="editorial-label">02 / RESEARCH NOTEBOOK</span>
      <h2 id="research-title">Following <br/>the <i>questions.</i></h2>
      <p>Experiments, literature reviews, and what I’m learning along the way.</p>
      <div className="notebook-tabs" role="tablist" aria-label="Research notes" aria-orientation="vertical">
        {notes.map((entry,index) => <button key={entry.number} type="button" role="tab"
          ref={node => { tabs.current[index] = node; }}
          id={"note-tab-" + index} aria-controls={"note-panel-" + index}
          aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
          onClick={() => setSelected(index)}
          onKeyDown={event => {
            let next = selected;
            if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (selected + 1) % notes.length;
            else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (selected + notes.length - 1) % notes.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = notes.length - 1;
            else return;
            event.preventDefault(); setSelected(next); tabs.current[next]?.focus();
          }}>
          <span>{entry.number}</span><span>{entry.title}<small>{entry.type}</small></span><ArrowUpRight size={17}/>
        </button>)}
      </div>
      <p className="notebook-interests">ALSO EXPLORING <span>AI safety & model evaluation</span></p>
    </div>
    <div className="notebook-page" role="tabpanel" id={"note-panel-" + selected}
      aria-labelledby={"note-tab-" + selected} tabIndex={0}>
      <div key={selected} className="note-entry">
        <div className="note-page-meta"><span>NOTE {note.number}</span><span>{note.label}</span></div>
        <h3>{note.question}</h3>
        <div className="note-text"><h4>The question</h4><p>{note.body}</p>
          <h4>Where it stands</h4><p>{note.finding}</p></div>
        <div className="note-page-footer"><div>{note.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span>{note.number} / 02</span></div>
      </div>
    </div>
  </section>;
}
