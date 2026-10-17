import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Box,
  ChevronDown,
  Cpu,
  Database,
  Github,
  Gitlab,
  MoveUpRight,
  Search,
} from "lucide-react";
import type { ProjectCard, SiteLinks } from "@/lib/cms";

function RagboxPreview() {
  return (
    <div className="ragbox-preview" aria-hidden="true">
      <div className="ragbox-window-bar">
        <span>
          <Box size={14} /> ragbox
        </span>
        <span>RAG, IN YOUR BROWSER</span>
      </div>
      <div className="ragbox-window-content">
        <div className="ragbox-query">
          <Search size={13} />
          <span>What can my browser do?</span>
          <span>↵</span>
        </div>
        <div className="ragbox-pipeline">
          <div>
            <Database size={18} />
            <span>01 / RETRIEVE</span>
            <strong>DuckDB-Wasm</strong>
            <small>BM25 search · persistent indexes</small>
          </div>
          <ArrowRight size={17} />
          <div>
            <Cpu size={18} />
            <span>02 / GENERATE</span>
            <strong>Local LLM</strong>
            <small>WebGPU · cited answers</small>
          </div>
        </div>
        <p className="ragbox-device-note">
          <span /> Your documents. Your device.
        </p>
      </div>
    </div>
  );
}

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

export function Projects({
  projects,
  links,
}: {
  projects: ProjectCard[];
  links: SiteLinks;
}) {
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
          href={links.github}
          target="_blank"
          rel="noreferrer"
        >
          More on GitHub <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="project-grid">
        {projects.map((project) => {
          const sourceUrl = project.github || project.gitlab;
          const sourceHost = project.github ? "GitHub" : "GitLab";
          const Visual = sourceUrl ? "a" : "div";

          return (
            <article
              className={`project project-${project.theme}`}
              id={project.id}
              key={project.id}
            >
              <Visual
                className="project-visual"
                {...(sourceUrl
                  ? {
                      href: sourceUrl,
                      target: "_blank",
                      rel: "noreferrer",
                      "aria-label": `View ${project.title} on ${sourceHost}`,
                    }
                  : {})}
              >
                <span className="visual-project-number">
                  P—{project.number}
                </span>
                {project.image ? (
                  <div className="project-image-wrap">
                    <Image
                      src={project.image}
                      alt={
                        project.imageAlt || `${project.title} project preview`
                      }
                      fill
                      sizes="(max-width: 700px) 100vw, 50vw"
                      className="project-image"
                      unoptimized={
                        project.image.startsWith("/api/") ||
                        /^https?:\/\//.test(project.image)
                      }
                    />
                  </div>
                ) : project.theme === "ragbox" ? (
                  <RagboxPreview />
                ) : project.theme === "chess" ? (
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
                  <div className="generic-project-preview" aria-hidden="true">
                    <Braces size={44} strokeWidth={1} />
                    <span>{project.title}</span>
                  </div>
                )}
                <div className="visual-caption">
                  <span>{project.caption}</span>
                  {sourceUrl && (
                    <span className="visual-arrow">
                      <MoveUpRight size={18} />
                    </span>
                  )}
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
                {!project.image && project.theme === "ragbox" && (
                  <span className="visual-label">ILLUSTRATED PIPELINE</span>
                )}
                {!project.image &&
                  (project.theme === "notes" || project.theme === "chess") && (
                    <span className="visual-label" style={{ color: "#657756" }}>
                      ILLUSTRATED PREVIEW
                    </span>
                  )}
              </Visual>
              <div className="project-information">
                <p className="project-category">{project.category}</p>
                <div className="project-title-row">
                  <h3>
                    {sourceUrl ? (
                      <a href={sourceUrl} target="_blank" rel="noreferrer">
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <div className="project-source-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="project-github"
                        aria-label={`${project.title} on GitHub`}
                      >
                        <Github size={19} />
                      </a>
                    )}
                    {project.gitlab && (
                      <a
                        href={project.gitlab}
                        target="_blank"
                        rel="noreferrer"
                        className="project-github"
                        aria-label={`${project.title} on GitLab`}
                      >
                        <Gitlab size={19} />
                      </a>
                    )}
                  </div>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                {project.detail && (
                  <details className="project-detail">
                    <summary>
                      A little more about the build <ChevronDown size={14} />
                    </summary>
                    <p>{project.detail}</p>
                    {sourceUrl && (
                      <a href={sourceUrl} target="_blank" rel="noreferrer">
                        Explore the code <ArrowUpRight size={14} />
                      </a>
                    )}
                  </details>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <div className="workbench-note">
        <span className="workbench-icon">
          <Braces size={19} />
        </span>
        <p>
          <span>Also built</span> <strong>AllSet</strong> — a cross-platform AI
          recipe companion with React Native and Expo, a NestJS semantic-search
          API, and LangChain tool calling with support for multiple language
          models.
        </p>
      </div>
    </section>
  );
}
