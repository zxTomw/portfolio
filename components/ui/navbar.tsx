import { ArrowUpRight, Asterisk } from "lucide-react";

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="site-nav page-width" aria-label="Main navigation">
        <a
          className="wordmark"
          href="#main"
          aria-label="Tom Wang, back to the top"
        >
          <span className="wordmark-symbol">
            <Asterisk size={25} strokeWidth={1.7} />
          </span>
          tom wang<span className="wordmark-dot">.</span>
        </a>
        <div className="nav-links">
          <a href="#work">The work</a>
          <a href="#about">The person</a>
          <a className="nav-contact" href="#contact">
            Say hello <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}
