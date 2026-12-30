import { Link } from "react-router-dom";
import { personal } from "../data/personalData";

const footerNavItems = [
  { label: "Home", path: "/" },
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
  { label: "Skills", path: "/skills" },
];

function SiteFooter() {
  const resumeHref = `${import.meta.env.BASE_URL}assets/${personal.resumeUrl}`;

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-identity">
          <p className="site-footer-brand">{personal.name}</p>
          <p className="site-footer-note">
            Building useful products across full-stack, data, and AI.
          </p>
        </div>
        <div className="site-footer-links">
          <a
            href={`mailto:${personal.email}`}
            aria-label={`Email ${personal.name} at ${personal.email}`}
          >
            Email
          </a>
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${personal.name} resume PDF in a new tab`}
          >
            Resume <span aria-hidden="true">↗</span>
          </a>
          <a
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${personal.name} on GitHub (opens in a new tab)`}
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${personal.name} on LinkedIn (opens in a new tab)`}
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
        <nav className="site-footer-nav" aria-label="Footer navigation">
          {footerNavItems.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-footer-bottom">
          <p className="site-footer-smallprint">
            Available for full-time roles, internships, product work, and
            collaboration.
          </p>
          <p className="site-footer-copyright">© 2026 Arnav Karwa</p>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
