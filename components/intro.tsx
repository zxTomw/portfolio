import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { Studio } from "@/components/studio/studio";

export function Intro() {
  return (
    <section className="hero page-width" aria-labelledby="intro-title">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> A LITTLE INTRODUCTION
          </p>
          <h1 id="intro-title">
            Curious mind.
            <br />
            <em>Builder at heart.</em>
          </h1>
          <p className="hero-description">
            Hey, I’m <strong>Tom</strong> — a computer science student at{" "}
            <a href="https://uwaterloo.ca/" target="_blank" rel="noreferrer">
              Waterloo.
              <svg viewBox="0 0 80 5" aria-hidden="true">
                <path d="M1 3 Q40 0 79 3" />
              </svg>
            </a>{" "}
            I build robots, useful software, and the occasional thing just to
            see if I can.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowDownRight size={18} />
            </a>
            <a
              className="text-link resume-link"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              My résumé <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-footnote">
            <span className="hand-drawn-arrow" aria-hidden="true">
              ↳
            </span>
            <span>A few projects. A lot of curiosity.</span>
          </div>
        </div>
        <Studio />
      </div>
      <div className="hero-baseline">
        <p>
          <MapPin size={13} /> Waterloo, Ontario
        </p>
        <a href="#work">
          A LOOK AROUND <ArrowDown size={13} />
        </a>
        <p className="hero-baseline-note">MADE OF MANY LITTLE INTERESTS</p>
      </div>
    </section>
  );
}
