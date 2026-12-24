import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllArticles } from "@/lib/articles";
import { ResearchNotebook } from "@/components/ResearchNotebook";

export async function Articles({ archive = false }: { archive?: boolean }) {
  const articles = await getAllArticles();
  const [featured, ...others] = articles;
  const Heading = archive ? "h1" : "h2";
  return <>
    {!archive && <ResearchNotebook/>}
    <section id="articles" className="article-journal" aria-labelledby="journal-title">
      <header className="journal-heading">
        <div><span className="editorial-label">03 / ARTICLES</span>
          <Heading id="journal-title">Thinking <i>out loud.</i></Heading></div>
        <p>Notes on building AI systems, <br/>evaluating them, and sharing what I learn.</p>
      </header>
      {featured && <div className="journal-grid">
        <Link className="journal-feature" href={"/articles/" + featured.slug}>
          <div className="journal-meta"><span>FEATURED ARTICLE</span><span>{featured.readTime}</span></div>
          <h3>{featured.title}</h3>
          <p>{featured.excerpt}</p>
          <div className="journal-feature-bottom"><span>{featured.tags[0]}</span><span>Read article <ArrowUpRight size={19}/></span></div>
        </Link>
        <div className="journal-list">{others.map(article =>
          <Link key={article.slug} href={"/articles/" + article.slug} className="journal-row">
            <div className="journal-meta"><span>{article.tags[0]}</span><span>{article.readTime}</span></div>
            <h3>{article.title}</h3><p>{article.excerpt}</p>
            <div className="journal-row-bottom"><time dateTime={article.date}>{new Date(article.date).toLocaleDateString("en-GB",{month:"short",year:"numeric",timeZone:"UTC"})}</time><ArrowUpRight size={20}/></div>
          </Link>)}
        </div>
      </div>}
      {!archive && <div className="journal-end"><span>A place to put ideas into words.</span><Link href="/articles">Browse articles <ArrowUpRight size={16}/></Link></div>}
    </section>
  </>;
}
