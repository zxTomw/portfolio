import { ArrowUpRight, Search, Code2, Cpu, GraduationCap } from "lucide-react";

export function About({ github }: { github: string }) {
  return (
    <section
      className="about-section section-spacing page-width"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="section-topline">
        <p className="eyebrow">
          <span className="section-number">03</span> THE PERSON BEHIND THE
          PROJECTS
        </p>
      </div>
      <div className="about-layout">
        <div className="about-copy">
          <h2 id="about-title">
            Still learning.
            <br />
            <em>Always tinkering.</em>
          </h2>
          <p>
            I’m Tom Wang, a computer science co-op student at the University of
            Waterloo. These days, I’m building merchant-facing software at Faire
            and researching browser-native retrieval with the Castorini Research
            Group. I’m interested in making powerful systems feel
            straightforward to use.
          </p>
          <p>
            My work has taken me from industrial sensor streams and healthcare
            platforms to robotics, mobile apps, and local AI. I like
            understanding how the pieces fit, then making them simpler to work
            with. Most of my favourite projects still start with a pretty simple
            question: <em>“What if I tried this?”</em>
          </p>
          <a
            className="text-link"
            href={github}
            target="_blank"
            rel="noreferrer"
          >
            See what I’m tinkering with <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="field-notes">
          <div className="field-notes-top">
            <span>FIELD NOTES</span>
            <span>TW / 001</span>
          </div>
          <div className="field-notes-heading">
            A few recurring themes<span aria-hidden="true">↙</span>
          </div>
          <div className="interest-item">
            <Search size={19} />
            <div>
              <h3>Search that stays local</h3>
              <p>Browser-native retrieval, RAG, and on-device AI.</p>
            </div>
            <span>01</span>
          </div>
          <div className="interest-item">
            <Cpu size={19} />
            <div>
              <h3>Systems you can rely on</h3>
              <p>Resilient services, message brokers, and data pipelines.</p>
            </div>
            <span>02</span>
          </div>
          <div className="interest-item">
            <Code2 size={19} />
            <div>
              <h3>Care in the little details</h3>
              <p>Thoughtful interfaces. Well-built systems.</p>
            </div>
            <span>03</span>
          </div>
          <div className="education-note">
            <GraduationCap size={22} />
            <div>
              <strong>University of Waterloo</strong>
              <span>Bachelor of Computer Science, Co-op</span>
              <span>Expected April 2027</span>
            </div>
          </div>
          <p className="train-footnote">
            And yes, that’s a tiny ION train on the shelf.
            <br />A little piece of Waterloo, brought indoors.
          </p>
        </div>
      </div>
    </section>
  );
}
