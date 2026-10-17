import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  GraduationCap,
} from "lucide-react";

export function About() {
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
            I’m Tom Wang, a computer science student at the University of
            Waterloo. I’m interested in that place where software meets the real
            world — a robot finding its way, a camera making sense of its
            surroundings, an interface making something complicated feel simple.
          </p>
          <p>
            I like building across the stack, understanding how the pieces fit,
            and getting my hands on the parts I don’t know yet. Most of my
            favourite projects start with a pretty simple question:{" "}
            <em>“What if I tried this?”</em>
          </p>
          <a
            className="text-link"
            href="https://github.com/zxTomw"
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
            <Cpu size={19} />
            <div>
              <h3>Software that moves</h3>
              <p>Robotics, perception, and autonomous systems.</p>
            </div>
            <span>01</span>
          </div>
          <div className="interest-item">
            <BookOpen size={19} />
            <div>
              <h3>Tools that make things click</h3>
              <p>Useful AI and better ways to learn.</p>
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
              <span>Honours Computer Science</span>
              <span>2022 — 2027 (expected)</span>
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
