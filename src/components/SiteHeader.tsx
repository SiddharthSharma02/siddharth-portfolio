import Link from "next/link";
import { site } from "@/content/site";
import { Instagram, XLogo } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

// Shared by the home page and /references. Anchors point home when we're elsewhere.
export function SiteHeader({ page = "home" }: { page?: "home" | "references" }) {
  const home = page === "home";
  return (
    <header className="site-header">
      <Link href={home ? "#top" : "/"} className="monogram" aria-label={home ? "Siddharth Sharma, back to top" : "Siddharth Sharma, home"}>
        SS
      </Link>
      <div className="header-handle">
        <a href={site.links.instagram} target="_blank" rel="noreferrer" aria-label="Instagram @siduism">
          <Instagram className="icon" />
        </a>
        <a href={site.links.x} target="_blank" rel="noreferrer" aria-label="X @siduism">
          <XLogo className="icon" />
        </a>
        <span className="handle-text">{site.social}</span>
      </div>
      <nav className="header-end" aria-label="Main">
        <Link href="/references" className="nav-link" aria-current={home ? undefined : "page"}>
          References
        </Link>
        <Link href={home ? "#contact" : "/#contact"} className="contact-pill">
          Contact<span className="pill-extra">&nbsp;me</span>
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
