import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, projects } from "../data";
import { GithubIcon } from "./BrandIcons";

function ProjectPreview({ project }) {
  if (project.preview.type === "image") {
    return (
      <div className="project-preview project-preview--image">
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${project.name} live demo`}
        >
          <img
            src={project.preview.image}
            alt={project.preview.alt}
            loading="lazy"
            decoding="async"
          />
        </a>
        <span className="project-preview__badge">{project.preview.label}</span>
      </div>
    );
  }

  if (project.preview.type === "live") {
    return (
      <div className="project-preview project-preview--live">
        <iframe
          src={project.demo}
          title={`${project.name} live application preview`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-forms"
        />
        <span className="project-preview__badge">{project.preview.label}</span>
      </div>
    );
  }

  return (
    <div className="project-preview project-preview--repository" aria-label={`${project.name} repository preview`}>
      <div className="repository-preview__heading">
        <span>{project.preview.label}</span>
        <span>Source tree</span>
      </div>
      <ul>
        {project.preview.files.map((path) => {
          const isDirectory = path.endsWith("/");
          const encodedPath = path
            .replace(/\/$/, "")
            .split("/")
            .map(encodeURIComponent)
            .join("/");
          const link = `${project.github}/${isDirectory ? "tree" : "blob"}/main/${encodedPath}`;

          return (
            <li key={path}>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">{isDirectory ? "▸" : "↳"}</span>
                <code>{path}</code>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ProjectCard({ project, index, compact = false }) {
  return (
    <article className={`project-card${compact ? " project-card--compact" : ""}`}>
      <ProjectPreview project={project} />
      <p className="project-preview__note">{project.preview.note}</p>

      <div className="project-card__content">
        <div className="project-card__eyebrow">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{project.category}</span>
        </div>
        <h3 className="project-card__title">{project.name}</h3>
        <p className="project-card__description">{project.description}</p>

        <ul className="project-card__highlights">
          {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>

        <ul className="project-card__stack" aria-label={`${project.name} technology stack`}>
          {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>

        <div className="project-card__actions">
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              <ArrowUpRight size={16} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>

        <details className="project-details">
          <summary>View Details</summary>
          <div className="project-details__body">
            {project.details.map((detail) => (
              <section key={detail.title}>
                <h4>{detail.title}</h4>
                <p>{detail.text}</p>
              </section>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState(projectCategories[0]);
  const filteredProjects = useMemo(
    () => projects.filter((project) =>
      activeCategory === projectCategories[0] || project.categories.includes(activeCategory),
    ),
    [activeCategory],
  );
  const featured = filteredProjects.filter((project) => project.featured);
  const additional = filteredProjects.filter((project) => !project.featured);

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="eyebrow">projects</div>
        <h2 className="section-title" id="projects-title">Intelligent products, built for real workflows.</h2>
        <p className="section-sub">
          Eight projects across Agentic AI, machine learning, full-stack engineering, and data analytics.
        </p>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {projectCategories.map((category) => (
            <button
              type="button"
              key={category}
              className={`project-filter${activeCategory === category ? " is-active" : ""}`}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="visually-hidden" aria-live="polite">
          {filteredProjects.length} projects shown
        </p>

        {featured.length > 0 && (
          <section className="project-group" aria-labelledby="featured-projects-title">
            <h3 className="project-group__title" id="featured-projects-title">Featured Projects</h3>
            <div className="projects__grid projects__grid--featured">
              {featured.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={projects.indexOf(project)}
                />
              ))}
            </div>
          </section>
        )}

        {additional.length > 0 && (
          <section className="project-group" aria-labelledby="additional-projects-title">
            <h3 className="project-group__title" id="additional-projects-title">More Projects</h3>
            <div className="projects__grid projects__grid--additional">
              {additional.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={projects.indexOf(project)}
                  compact
                />
              ))}
            </div>
          </section>
        )}

        {filteredProjects.length === 0 && (
          <p className="project-empty">No projects match this category yet.</p>
        )}
      </div>

      <style>{`
        .project-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 0 0 28px;
        }
        .project-filter {
          padding: 7px 12px;
          border: 1px solid var(--line);
          border-radius: 6px;
          background: transparent;
          color: var(--text-dim);
          font-size: 12px;
          transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
        }
        .project-filter:hover, .project-filter.is-active {
          border-color: var(--teal);
          color: var(--text);
        }
        .project-filter.is-active { background: rgba(78, 201, 176, 0.08); }
        .project-group + .project-group { margin-top: 32px; }
        .project-group__title {
          margin-bottom: 14px;
          color: var(--text-dim);
          font-size: 15px;
          font-weight: 600;
        }
        .projects__grid {
          display: grid;
          align-items: stretch;
          gap: 20px;
        }
        .projects__grid--featured { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .projects__grid--additional { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .project-card {
          min-width: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: var(--bg-card);
          border: 1px solid var(--line);
          border-radius: 10px;
          transition: transform 0.18s ease, border-color 0.18s ease;
        }
        .project-card:hover {
          transform: translateY(-2px);
          border-color: rgba(78, 201, 176, 0.65);
        }
        .project-card--compact { border-radius: 8px; }
        .project-preview {
          position: relative;
          aspect-ratio: 16 / 9;
          min-height: 150px;
          overflow: hidden;
          background: var(--bg-raised);
        }
        .project-preview--live iframe {
          width: 100%;
          height: 100%;
          border: 0;
          pointer-events: none;
        }
        .project-preview--image a,
        .project-preview--image img {
          display: block;
          width: 100%;
          height: 100%;
        }
        .project-preview--image img {
          object-fit: contain;
          background: var(--bg-raised);
        }
        .project-preview__badge {
          position: absolute;
          right: 8px;
          bottom: 8px;
          padding: 4px 7px;
          border-radius: 4px;
          background: rgba(13, 17, 23, 0.9);
          color: var(--amber);
          font-size: 10px;
        }
        .project-preview--repository {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 10px;
          padding: 14px 16px;
        }
        .repository-preview__heading {
          display: flex;
          justify-content: space-between;
          gap: 8px;
          color: var(--teal);
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
        }
        .repository-preview__heading span:last-child { color: var(--text-faint); }
        .project-preview--repository ul {
          display: grid;
          gap: 5px;
          margin: 0;
          padding: 0;
          list-style: none;
        }
        .project-preview--repository a {
          display: flex;
          min-width: 0;
          gap: 7px;
          color: var(--text-dim);
          font-size: 10px;
        }
        .project-preview--repository a:hover { color: var(--amber); }
        .project-preview--repository a span { color: var(--teal); }
        .project-preview--repository code {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .project-preview__note {
          min-height: 30px;
          padding: 8px 16px 0;
          color: var(--text-faint);
          font-size: 10px;
          line-height: 1.45;
        }
        .project-card__content {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 14px 16px 16px;
        }
        .project-card--compact .project-card__content { padding: 12px 14px 14px; }
        .project-card__eyebrow {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin-bottom: 6px;
          color: var(--teal);
          font-family: var(--font-mono);
          font-size: 10px;
          line-height: 1.5;
        }
        .project-card__eyebrow span:first-child { color: var(--amber); flex: 0 0 auto; }
        .project-card__title {
          margin-bottom: 7px;
          color: var(--text);
          font-size: 18px;
          font-weight: 600;
          line-height: 1.35;
        }
        .project-card--compact .project-card__title { font-size: 16px; }
        .project-card__description {
          margin-bottom: 10px;
          color: var(--text-dim);
          font-size: 13px;
          line-height: 1.55;
        }
        .project-card__highlights {
          display: grid;
          gap: 5px;
          margin: 0 0 12px;
          padding: 0;
          list-style: none;
        }
        .project-card__highlights li {
          position: relative;
          padding-left: 13px;
          color: var(--text-dim);
          font-size: 11.5px;
          line-height: 1.45;
        }
        .project-card__highlights li::before {
          position: absolute;
          left: 0;
          color: var(--amber);
          content: "›";
        }
        .project-card__stack {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin: auto 0 12px;
          padding: 0;
          list-style: none;
        }
        .project-card__stack li {
          padding: 4px 7px;
          border: 1px solid var(--line);
          border-radius: 4px;
          color: var(--text-dim);
          font-family: var(--font-mono);
          font-size: 9px;
        }
        .project-card__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .project-card__actions a {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border: 1px solid var(--line);
          border-radius: 5px;
          color: var(--text);
          font-size: 11px;
          transition: border-color 0.15s ease, color 0.15s ease;
        }
        .project-card__actions a:hover { border-color: var(--teal); color: var(--teal); }
        .project-details {
          margin-top: 12px;
          border-top: 1px solid var(--line-soft);
        }
        .project-details summary {
          padding-top: 9px;
          color: var(--amber);
          cursor: pointer;
          font-size: 11px;
        }
        .project-details__body {
          display: grid;
          gap: 10px;
          padding-top: 10px;
        }
        .project-details__body h4 {
          margin-bottom: 3px;
          color: var(--text);
          font-size: 11px;
        }
        .project-details__body p {
          color: var(--text-dim);
          font-size: 11px;
          line-height: 1.5;
        }
        .project-empty { color: var(--text-dim); }
        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          clip-path: inset(50%);
          white-space: nowrap;
        }
        @media (max-width: 980px) {
          .projects__grid--additional { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 720px) {
          .project-filters { gap: 6px; margin-bottom: 22px; }
          .project-filter { font-size: 11px; }
          .projects__grid--featured, .projects__grid--additional {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .project-preview { min-height: 170px; }
          .project-group + .project-group { margin-top: 24px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .project-card, .project-filter, .project-card__actions a { transition: none; }
        }
      `}</style>
    </section>
  );
}
