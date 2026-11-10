import type { Metadata } from "next";
import Link from "next/link";
import { references, site } from "@/content/site";
import { Cursor } from "@/components/Cursor";
import { ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";

const total = references.reduce((n, s) => n + s.links.length, 0);

export const metadata: Metadata = {
  title: `References — ${site.name}`,
  description: `${total} sites ${site.name} keeps open while designing and building: motion, brand, type, inspiration and the rules.`,
};

const host = (href: string) => new URL(href).hostname.replace(/^www\./, "");

export default function References() {
  return (
    <>
      <Reveal />
      <Cursor />
      <SiteHeader page="references" />

      <main className="refs">
        <section className="refs-head" aria-labelledby="refs-title">
          <h1 id="refs-title" className="refs-title">
            references<span className="name-dot">.</span>
          </h1>
          <p className="refs-lede">
            <span className="tag-italic">the shelf</span> I reach for. {total} sites I keep open while I design and
            build, sorted by what they&rsquo;re good for.
          </p>
        </section>

        <div className="shelves">
          {references.map((shelf, i) => (
            <section
              key={shelf.title}
              className="shelf"
              data-tone={shelf.tone}
              data-wide={shelf.links.length > 6 || undefined}
              aria-labelledby={`shelf-${i}`}
              data-reveal
            >
              <header className="shelf-head">
                <span className="shelf-index">{String(i + 1).padStart(2, "0")}</span>
                <h2 id={`shelf-${i}`} className="shelf-title">
                  {shelf.title}
                </h2>
                <span className="shelf-count">{shelf.links.length}</span>
              </header>
              <p className="shelf-note">{shelf.note}</p>
              <ul className="shelf-links">
                {shelf.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noreferrer" className="shelf-link">
                      <span className="shelf-name">{l.name}</span>
                      <span className="shelf-host">{host(l.href)}</span>
                      <ArrowUpRight className="icon shelf-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <footer className="site-footer refs-footer">
          <span>© 2026 {site.name}</span>
          <span>Got one I should add? {site.social}</span>
          <Link href="/">Back home</Link>
        </footer>
      </main>
    </>
  );
}
