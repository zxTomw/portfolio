import { ArrowUp, ArrowUpRight, Asterisk } from "lucide-react";
import type { SiteLinks } from "@/lib/cms";
import { CopyEmail } from "@/components/contact";

export function Footer({ links }: { links: SiteLinks }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="page-width">
        <div className="contact-topline">
          <p className="eyebrow">
            <span className="section-number">04</span> GOOD THINGS START WITH A
            CONVERSATION
          </p>
          <Asterisk size={34} strokeWidth={1} />
        </div>
        <div className="contact-layout">
          <h2>
            Something in mind?
            <br />
            <em>Let’s make it happen.</em>
          </h2>
          <div className="contact-copy">
            <p>
              A project, a question, or just a hello —<br />
              I’d be happy to hear from you.
            </p>
            <div className="email-row">
              <a href={`mailto:${links.email}`}>
                {links.email} <ArrowUpRight size={19} />
              </a>
              <CopyEmail email={links.email} />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <a className="footer-signature" href="#main">
            tom wang<span>.</span>
          </a>
          <p>Built with curiosity & a little Three.js.</p>
          <div className="footer-links">
            <a href={links.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={12} />
            </a>
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={12} />
            </a>
            <a className="back-to-top" href="#main" aria-label="Back to top">
              <ArrowUp size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
