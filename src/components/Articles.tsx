import { ResearchNotebook } from "@/components/ResearchNotebook";

export function Articles({ archive = false }: { archive?: boolean }) {
  const Heading = archive ? "h1" : "h2";
  return <>
    {!archive && <ResearchNotebook/>}
    <section id="articles" className="coming-section coming-articles" aria-labelledby="journal-title">
      <span className="editorial-label">03 / ARTICLES</span>
      <div className="coming-heading">
        <Heading id="journal-title">Thinking <i>out loud.</i></Heading>
        <span className="coming-badge">Coming soon</span>
      </div>
      <p>Articles and reflections will appear here when they’re ready to share.</p>
    </section>
  </>;
}
