import type { Lang } from "@/data/i18n";
import { Ribbon } from "lucide-react";

/** Drawn references for projects that have no screenshot to show yet. */
export function ProjectVisual({ id, lang }: { id: string; lang: Lang }) {
  const fr = lang === "fr";
  if (id === "neya") return <a className="visual-logo" href="https://thesis-five-psi.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label={fr ? "Ouvrir Neya" : "Open Neya"}>
    <Ribbon aria-hidden="true" strokeWidth={1.6}/><span>Neya</span>
  </a>;
  if (id === "pcg") return <HeartSound fr={fr}/>;
  if (id === "talkplay") return <Flow label={fr ? "Pipeline de recherche" : "Retrieval pipeline"}
    steps={fr
      ? ["L’auditeur et son contexte", "Recherche entre utilisateurs", "Voisins ajustés selon la culture", "Recommandation musicale"]
      : ["Listener and their context", "User-to-user retrieval", "Culture-adjusted neighbours", "Music recommendation"]}
    note={fr ? "La recherche est évaluée comme un composant à part" : "Retrieval is evaluated as its own component"}/>;
  return null;
}

function Flow({ label, steps, note }: { label: string; steps: string[]; note: string }) {
  return <div className="visual-panel">
    <p className="visual-label">{label}</p>
    <ol className="visual-flow">{steps.map(step => <li key={step}>{step}</li>)}</ol>
    <p className="visual-note">{note}</p>
  </div>;
}

// Two soft bursts per beat (the “lub” and the “dub”), generated rather than recorded.
const samples = Array.from({ length: 240 }, (_, i) => {
  const t = (i % 80) / 80;
  const burst = (centre: number, width: number) => Math.exp(-(((t - centre) / width) ** 2));
  return burst(.18, .045) + .65 * burst(.52, .035) + .04;
});

function HeartSound({ fr }: { fr: boolean }) {
  const wave = samples.map((level, i) =>
    "M" + (i * 2 + 1) + " " + (50 - level * 44 * Math.abs(Math.sin(i * 1.9))).toFixed(1) +
    "V" + (50 + level * 44 * Math.abs(Math.cos(i * 1.3))).toFixed(1)).join("");

  return <div className="visual-panel">
    <p className="visual-label">{fr ? "Forme d’onde" : "Waveform"}</p>
    <svg viewBox="0 0 480 100" role="img" aria-label={fr ? "Forme d’onde illustrative de bruits cardiaques, en paires de battements" : "Illustrative heart-sound waveform with repeating pairs of beats"}>
      <path d={wave} stroke="#d3bbfa" strokeWidth="1.2" fill="none"/>
    </svg>
    <p className="visual-label">{fr ? "Vue log-mel" : "Log-mel view"}</p>
    <svg viewBox="0 0 480 120" role="img" aria-label={fr ? "Spectrogramme log-mel illustratif des mêmes battements" : "Illustrative log-mel spectrogram of the same beats"}>
      {Array.from({ length: 60 }, (_, x) => Array.from({ length: 12 }, (_, y) => {
        const energy = Math.min(1, samples[x * 4 + 2] * (1 - y / 15) + samples[x * 4] * .25);
        return <rect key={x + "-" + y} x={x * 8} y={110 - y * 10} width="7" height="9"
          fill="#b797f5" opacity={(.08 + energy * .9).toFixed(2)}/>;
      }))}
    </svg>
  </div>;
}
