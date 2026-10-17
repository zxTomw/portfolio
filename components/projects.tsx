import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  ChevronDown,
  Github,
  MoveUpRight,
} from "lucide-react";
import { projectList, socialLinks } from "@/portfolio";

function ChessPreview() {
  const pieces = [
    "♜",
    "♞",
    "♝",
    "♛",
    "♚",
    "♝",
    "♞",
    "♜",
    ...Array(8).fill("♟"),
    ...Array(32).fill(""),
    ...Array(8).fill("♙"),
    "♖",
    "♘",
    "♗",
    "♕",
    "♔",
    "♗",
    "♘",
    "♖",
  ];
  return (
    <div className="chess-terminal" aria-hidden="true">
      <div className="terminal-bar">
        <span />
        <span />
        <span />
        <p>tom@waterloo: ~/cli-chess</p>
      </div>
      <div className="terminal-body">
        <p className="terminal-command">
          <span>❯</span> ./chess --opponent ai
        </p>
        <div className="chess-board">
          {pieces.map((piece, i) => (
            <span
              key={i}
              className={
                (Math.floor(i / 8) + i) % 2 ? "square-dark" : "square-light"
              }
            >
              {piece}
            </span>
          ))}
        </div>
        <div className="terminal-bottom">
          <span>WHITE TO MOVE</span>
          <span>
            thinking ahead<span className="terminal-cursor">_</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section
      className="work-section section-spacing page-width"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="section-topline">
        <p className="eyebrow">
          <span className="section-number">01</span> SELECTED WORK
        </p>
        <span className="section-aside">
          A FEW THINGS I’VE PUT INTO THE WORLD
        </span>
      </div>
      <div className="section-heading-row">
        <h2 id="work-title">
          Ideas are nice.
          <br />
          <em>Making them real is better.</em>
        </h2>
        <a
          className="text-link"
          href={socialLinks.github}
          target="_blank"
          rel="noreferrer"
        >
          More on GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="project-grid">
        {projectList.map((project) => (
          <article
            className={`project project-${project.theme}`}
            id={project.id}
            key={project.id}
          >
            <a
              className="project-visual"
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${project.title} on GitHub`}
            >
              <span className="visual-project-number">P—{project.number}</span>
              {project.theme === "chess" ? (
                <ChessPreview />
              ) : project.theme === "notes" ? (
                <div className="notes-preview" aria-hidden="true">
                  <div className="notes-window-bar">
                    <span className="notes-mark">
                      <Braces size={15} />
                    </span>{" "}
                    personalnotes
                    <span className="notes-window-label">
                      YOUR SECOND BRAIN
                    </span>
                  </div>
                  <div className="notes-window-content">
                    <span className="notes-hello">
                      A little less scattered.
                    </span>
                    <p>
                      Make room for
                      <br />
                      <em>understanding.</em>
                    </p>
                    <div className="notes-mini-cards">
                      <div>
                        <span>↗</span> Your notes.
                        <br />
                        Connected.
                      </div>
                      <div>
                        <span>✧</span> A fresh
                        <br />
                        perspective.
                      </div>
                      <div>
                        <span>≋</span> The bigger
                        <br />
                        picture.
                      </div>
                    </div>
                    <span className="notes-input">
                      Ask your notes anything <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>
              ) : (
                <div className="project-image-wrap">
                  <Image
                    src={project.image}
                    alt={
                      project.theme === "robot"
                        ? "The robot and its LiDAR cost map in a navigation simulation"
                        : "The NaviGoose Raspberry Pi and camera hardware prototype"
                    }
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                    className="project-image"
                  />
                </div>
              )}
              <div className="visual-caption">
                <span>{project.caption}</span>
                <span className="visual-arrow">
                  <MoveUpRight size={18} />
                </span>
              </div>
              {project.theme === "robot" && (
                <span className="visual-label">
                  <span /> AUTONOMOUS NAVIGATION
                </span>
              )}
              {project.theme === "goose" && (
                <span className="visual-label">
                  BUILT TO SEE A LITTLE FURTHER
                </span>
              )}
              {(project.theme === "notes" || project.theme === "chess") && (
                <span className="visual-label" style={{ color: "#657756" }}>
                  ILLUSTRATED PREVIEW
                </span>
              )}
            </a>
            <div className="project-information">
              <p className="project-category">{project.category}</p>
              <div className="project-title-row">
                <h3>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    {project.title}
                  </a>
                </h3>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-github"
                  aria-label={`${project.title} source code`}
                >
                  <Github size={19} />
                </a>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <details className="project-detail">
                <summary>
                  A little more about the build <ChevronDown size={14} />
                </summary>
                <p>{project.detail}</p>
                <a href={project.github} target="_blank" rel="noreferrer">
                  Explore the code <ArrowUpRight size={14} />
                </a>
              </details>
            </div>
          </article>
        ))}
      </div>
      <div className="workbench-note">
        <span className="workbench-icon">
          <Braces size={19} />
        </span>
        <p>
          <span>Also on the workbench</span> <strong>AllSet</strong> — an AI
          recipe companion, built with React Native, LangChain, and NestJS.
        </p>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          aria-label="Read about AllSet in my résumé"
        >
          <ArrowRight size={20} />
        </a>
      </div>
    </section>
  );
}
