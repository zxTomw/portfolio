import { ArrowUpRight, CornerDownRight } from "lucide-react";
import { experiences } from "@/portfolio";

export function Experiences() {
  return (
    <section
      className="experience-section section-spacing"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="page-width">
        <div className="section-topline">
          <p className="eyebrow">
            <span className="section-number">02</span> ALONG THE WAY
          </p>
          <a
            className="text-link"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            The full résumé <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="experience-layout">
          <div className="experience-intro">
            <h2 id="experience-title">
              Good work.
              <br />
              <em>Good people.</em>
            </h2>
            <p>
              A few places where I’ve learned by doing, with people who care
              about what they build.
            </p>
            <CornerDownRight
              className="experience-doodle"
              size={46}
              strokeWidth={1}
            />
          </div>
          <div className="experience-list">
            {experiences.map((experience) => (
              <article className="experience-item" key={experience.company}>
                <div className="experience-dot" />
                <p className="experience-date">{experience.date}</p>
                <h3>{experience.company}</h3>
                <p className="experience-role">{experience.role}</p>
                <p className="experience-description">
                  {experience.description}
                </p>
                <div className="experience-tags">
                  {experience.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
