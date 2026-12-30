import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProjectsCarousel from "../components/ProjectsCarousel";
import { personal } from "../data/personalData";
import {
  additionalProjects,
  featuredProjects,
  projectCategories,
} from "../data/projectsData";

const ALL_CATEGORY = "All";

function ProjectsPage() {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);

  const archiveProjects = useMemo(() => {
    const featuredSlugs = new Set(
      featuredProjects.map((project) => project.slug),
    );
    const priorityOrder = new Map([
      ["pattern-recognition-speech", 1],
      ["courtos", 2],
      ["themonitor", 3],
      ["stockpilot", 4],
      ["nyayalens-ai", 5],
      ["dynamic-finance-agent", 6],
      ["uidai-geospatial-equity", 7],
      ["clausecraft", 8],
      ["defectfill", 9],
      ["multiplayer-server", 10],
      ["face-recognition-system", 11],
    ]);

    return additionalProjects
      .filter((project) => !featuredSlugs.has(project.slug))
      .sort((a, b) => {
        const rankA = priorityOrder.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
        const rankB = priorityOrder.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
        return rankA - rankB;
      });
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = new Map();
    counts.set(ALL_CATEGORY, archiveProjects.length);
    for (const category of projectCategories) {
      counts.set(category, 0);
    }
    for (const project of archiveProjects) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }
    return counts;
  }, [archiveProjects]);

  const filterOptions = [ALL_CATEGORY, ...projectCategories];

  const filteredArchive = useMemo(() => {
    if (activeCategory === ALL_CATEGORY) {
      return archiveProjects;
    }

    return archiveProjects.filter(
      (project) => project.category === activeCategory,
    );
  }, [activeCategory, archiveProjects]);

  const visibleArchive =
    activeCategory === ALL_CATEGORY && !showAll
      ? filteredArchive.slice(0, 5)
      : filteredArchive;

  return (
    <div className="page projects-page">
      <section className="page-header">
        <p className="eyebrow">Projects</p>
        <h1>My work.</h1>
        <p>Featured projects rotate above. More projects are listed below.</p>
      </section>

      <ProjectsCarousel projects={featuredProjects} />

      <section className="project-grid-section">
        <h2>More Projects</h2>
        <div
          className="project-filters"
          role="group"
          aria-label="Filter projects by category"
        >
          {filterOptions.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryCounts.get(category) ?? 0;

            return (
              <button
                key={category}
                type="button"
                className={`project-filter-btn${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {visibleArchive.length === 0 ? (
          <div className="project-empty-state" role="status" aria-live="polite">
            <p>No projects match the selected category.</p>
            <button
              type="button"
              className="project-filter-btn"
              onClick={() => setActiveCategory(ALL_CATEGORY)}
            >
              Reset filter
            </button>
          </div>
        ) : (
          <div className="project-list" role="list">
            {visibleArchive.map((project, index) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="project-list-row"
                data-stagger={index}
                role="listitem"
              >
                <div className="project-row-body">
                  <h3>{project.title}</h3>
                  <p>{project.oneLiner}</p>
                  <div className="project-row-tags">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
                <span className="project-row-arrow" aria-hidden="true">
                  View →
                </span>
              </Link>
            ))}
          </div>
        )}

        {activeCategory === ALL_CATEGORY && filteredArchive.length > 5 ? (
          <button
            type="button"
            className="archive-toggle"
            onClick={() => setShowAll((current) => !current)}
          >
            {showAll ? "Show less" : "Show all projects"}
          </button>
        ) : null}
      </section>

      <section className="projects-bottom-callout">
        <p className="eyebrow">Open to Collaboration</p>
        <h2>Want to build something useful together?</h2>
        <p>
          I enjoy building practical products where speed, quality, and clear
          outcomes matter.
        </p>
        <div className="callout-actions">
          <a href={personal.social.linkedin} target="_blank" rel="noreferrer">
            Start a conversation
          </a>
          <a
            href={`${import.meta.env.BASE_URL}assets/${personal.resumeUrl}`}
            target="_blank"
            rel="noreferrer"
          >
            View resume
          </a>
        </div>
      </section>
    </div>
  );
}

export default ProjectsPage;
