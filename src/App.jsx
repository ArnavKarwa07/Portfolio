import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import PageTransition from "./components/PageTransition";
import LandingPage from "./pages/LandingPage";
import ExperiencePage from "./pages/ExperiencePage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import SkillsPage from "./pages/SkillsPage";
import { getProjectBySlug } from "./data/projectsData";

const DEFAULT_META = {
  title: "Arnav Karwa | AI Engineer & Software Developer",
  description:
    "Portfolio of Arnav Karwa — AI Engineer & Software Developer building agentic AI, MCP tooling, computer vision, and full-stack web apps.",
};

const ROUTE_META = {
  "/": DEFAULT_META,
  "/experience": {
    title: "Experience | Arnav Karwa",
    description:
      "Internships, research experience, education, and certifications of Arnav Karwa across AI engineering and full-stack software development.",
  },
  "/projects": {
    title: "Projects | Arnav Karwa",
    description:
      "Featured and additional projects by Arnav Karwa spanning agentic AI, MCP servers, computer vision, data science, and full-stack web apps.",
  },
  "/skills": {
    title: "Skills | Arnav Karwa",
    description:
      "Interactive map of Arnav Karwa's languages, AI & ML stack, frontend, backend, database, analytics, and engineering tools.",
  },
};

function getRouteMeta(pathname) {
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  if (ROUTE_META[normalizedPath]) {
    return ROUTE_META[normalizedPath];
  }

  const projectMatch = normalizedPath.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    let slug = projectMatch[1];
    try {
      slug = decodeURIComponent(slug);
    } catch {
      // Keep raw segment if percent-encoding is malformed.
    }
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        title: `${project.title} | Arnav Karwa`,
        description:
          project.oneLiner ||
          "Detailed project overview, architecture, technologies, and outcomes by Arnav Karwa.",
      };
    }
    return {
      title: "Project | Arnav Karwa",
      description:
        "Detailed project overview, architecture, technologies, and outcomes by Arnav Karwa.",
    };
  }

  return DEFAULT_META;
}

function AppRoutes() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      <Route
        path="/"
        element={
          <PageTransition>
            <LandingPage />
          </PageTransition>
        }
      />
      <Route
        path="/experience"
        element={
          <PageTransition>
            <ExperiencePage />
          </PageTransition>
        }
      />
      <Route
        path="/projects"
        element={
          <PageTransition>
            <ProjectsPage />
          </PageTransition>
        }
      />
      <Route
        path="/projects/:slug"
        element={
          <PageTransition>
            <ProjectDetailPage />
          </PageTransition>
        }
      />
      <Route
        path="/skills"
        element={
          <PageTransition>
            <SkillsPage />
          </PageTransition>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  const location = useLocation();
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );
  const [themeSwitching, setThemeSwitching] = useState(false);
  const [routeAnnouncement, setRouteAnnouncement] = useState("");
  const hasMountedRef = useRef(false);
  const wipeTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.lang = "en";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        theme === "dark" ? "#151918" : "#f8f8f4",
      );
    }
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const meta = getRouteMeta(location.pathname);
    document.title = meta.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", meta.description);

    if (hasMountedRef.current) {
      setRouteAnnouncement(`Navigated to ${meta.title}`);
    } else {
      hasMountedRef.current = true;
    }
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (wipeTimerRef.current) {
        clearTimeout(wipeTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
    setThemeSwitching(true);

    if (wipeTimerRef.current) {
      clearTimeout(wipeTimerRef.current);
    }

    wipeTimerRef.current = setTimeout(() => {
      setThemeSwitching(false);
    }, 520);
  };

  const handleSkipToContent = (event) => {
    event.preventDefault();
    const main = document.getElementById("main-content");
    if (main) {
      main.focus();
    }
  };

  return (
    <div className={`app-shell ${themeSwitching ? "theme-switching" : ""}`}>
      <a
        href="#main-content"
        className="skip-link"
        onClick={handleSkipToContent}
      >
        Skip to main content
      </a>
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {routeAnnouncement}
      </div>
      <div className="theme-wipe" aria-hidden="true" />
      <SiteHeader theme={theme} onToggleTheme={handleToggleTheme} />
      <main id="main-content" className="page-shell" tabIndex={-1}>
        <AppRoutes />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
