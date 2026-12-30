import { Link, Navigate, useParams } from "react-router-dom";
import { allProjects, getProjectBySlug } from "../data/projectsData";

function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const hasVideoPreview = Boolean(project.previewVideoUrl);
  const currentIndex = allProjects.findIndex(
    (item) => item.slug === project.slug,
  );
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  const projectType = project.downloadNote
    ? "Direct App Download"
    : project.demoUrl
      ? "Live Deployed App"
      : "Repository / Build";

  return (
    <div className="page project-detail-page">
      <div className="project-back-row">
        <Link to="/projects" className="inline-link">
          ← Back to Projects
        </Link>
      </div>

      <section className="page-header project-header">
        <h1>{project.title}</h1>
        <p className="project-header-summary">{project.oneLiner}</p>

        {project.demoUrl || project.repoUrl ? (
          <div className="preview-actions project-hero-actions">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="is-primary"
              >
                Live Demo ↗
              </a>
            ) : null}
            {project.repoUrl ? (
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                View Repository ↗
              </a>
            ) : null}
          </div>
        ) : null}

        {project.downloadNote ? (
          <p className="project-download-note">{project.downloadNote}</p>
        ) : null}
      </section>

      <section className="preview-section">
        <div className="preview-card cinematic-preview">
          <img
            src={project.previewImage}
            alt={`${project.title} preview`}
            loading="lazy"
          />
          {hasVideoPreview ? (
            <div className="preview-overlay">
              <a
                href={project.previewVideoUrl}
                target="_blank"
                rel="noreferrer"
                className="preview-play-button"
                aria-label={`Play ${project.title} preview video`}
                title="Play preview"
              >
                <span aria-hidden="true" className="play-icon" />
              </a>
            </div>
          ) : null}
        </div>
      </section>

      <section className="project-core-grid">
        <article className="case-card objective-card">
          <h2>Overview</h2>

          <div className="case-block">
            <p className="case-label">Problem</p>
            <p>{project.problem}</p>
          </div>

          <div className="case-block">
            <p className="case-label">Approach</p>
            <p>{project.approach}</p>
          </div>

          <div className="case-block">
            <p className="case-label">Solution</p>
            <p>{project.solution}</p>
          </div>
        </article>

        <article className="case-card stack-card">
          <h2>Tech Stack</h2>
          <div className="chip-row">
            {project.tech.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="stack-card-meta">
            <div>
              <p className="case-label">Type</p>
              <strong>{projectType}</strong>
            </div>
            <div>
              <p className="case-label">Technologies</p>
              <strong>{project.tech.length} tools & frameworks</strong>
            </div>
          </div>
        </article>
      </section>

      <section className="outcomes-grid">
        <article className="case-card">
          <h2>Key Outcomes</h2>
          <ul>
            {project.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </article>
        <article className="case-card">
          <h2>Learnings</h2>
          <ul>
            {project.learnings.map((learning) => (
              <li key={learning}>{learning}</li>
            ))}
          </ul>
        </article>
      </section>

      <nav className="project-detail-nav" aria-label="Project navigation">
        <Link
          to={`/projects/${prevProject.slug}`}
          className="project-detail-nav-link is-prev"
        >
          <span className="project-detail-nav-label">← Previous Project</span>
          <span className="project-detail-nav-title">{prevProject.title}</span>
        </Link>
        <Link to="/projects" className="inline-link project-detail-nav-back">
          ← Back to Projects
        </Link>
        <Link
          to={`/projects/${nextProject.slug}`}
          className="project-detail-nav-link is-next"
        >
          <span className="project-detail-nav-label">Next Project →</span>
          <span className="project-detail-nav-title">{nextProject.title}</span>
        </Link>
      </nav>
    </div>
  );
}

export default ProjectDetailPage;
