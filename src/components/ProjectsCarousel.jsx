import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

function getVisibleCount() {
  if (typeof window === "undefined") {
    return 3;
  }

  if (window.innerWidth < 425) {
    return 1;
  }

  if (window.innerWidth < 1024) {
    return 2;
  }

  return 3;
}

function getPrefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ProjectsCarousel({ projects }) {
  const [index, setIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [userPaused, setUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    getPrefersReducedMotion,
  );
  const total = projects.length;

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(getVisibleCount());
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    setPrefersReducedMotion(mediaQuery.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const visibleProjects = useMemo(() => {
    if (!total) {
      return [];
    }

    const safeVisibleCount = Math.min(visibleCount, total);
    return Array.from(
      { length: safeVisibleCount },
      (_, offset) => projects[(index + offset) % total],
    );
  }, [index, projects, total, visibleCount]);

  const autoRotateDisabled =
    total <= 1 || userPaused || isHovered || isFocused || prefersReducedMotion;

  useEffect(() => {
    if (autoRotateDisabled) {
      return undefined;
    }

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, 6000);

    return () => clearInterval(timer);
  }, [autoRotateDisabled, total]);

  const goPrev = () => {
    if (!total) {
      return;
    }

    setIndex((current) => (current - 1 + total) % total);
  };

  const goNext = () => {
    if (!total) {
      return;
    }

    setIndex((current) => (current + 1) % total);
  };

  const handleKeyDown = (event) => {
    if (total <= 1 || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <section
      className="project-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="carousel-controls">
        <button type="button" onClick={goPrev} aria-label="Previous project">
          Prev
        </button>
        <div className="carousel-center-controls">
          <div
            className="carousel-dots"
            role="group"
            aria-label="Choose a featured project"
          >
            {projects.map((item, dotIndex) => (
              <button
                type="button"
                key={item.slug}
                aria-label={`Go to ${item.title}`}
                aria-current={dotIndex === index ? "true" : undefined}
                className={dotIndex === index ? "is-active" : ""}
                onClick={() => setIndex(dotIndex)}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-pause-btn"
            onClick={() => setUserPaused((current) => !current)}
            aria-pressed={userPaused}
            aria-label={
              prefersReducedMotion
                ? "Auto-rotation disabled due to reduced motion preference"
                : userPaused
                  ? "Play featured projects auto-rotation"
                  : "Pause featured projects auto-rotation"
            }
            disabled={prefersReducedMotion}
          >
            {prefersReducedMotion ? "Paused" : userPaused ? "Play" : "Pause"}
          </button>
        </div>
        <button type="button" onClick={goNext} aria-label="Next project">
          Next
        </button>
      </div>

      <div
        className="carousel-track-three"
        aria-live={autoRotateDisabled ? "polite" : "off"}
        style={{ "--carousel-cols": visibleProjects.length || 1 }}
      >
        {visibleProjects.map((project, visibleIndex) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            className="carousel-brief-card-link"
          >
            <article
              className="carousel-brief-card"
              style={{ "--card-order": visibleIndex }}
            >
              <div className="carousel-media">
                <img
                  src={project.previewImage}
                  alt={`${project.title} preview`}
                  loading="lazy"
                />
              </div>
              <div className="carousel-content">
                <p className="kicker">Featured Project</p>
                <h3>{project.title}</h3>
                <p>{project.oneLiner}</p>
                <div className="chip-row">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <span className="inline-link">View project</span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default ProjectsCarousel;
