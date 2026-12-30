import { Link } from "react-router-dom";
import { landingCards, personal } from "../data/personalData";

function LandingPage() {
  const assetBase = `${import.meta.env.BASE_URL}assets/`;
  const portraitSrc = `${assetBase}${personal.portrait}`;
  const resumeHref = `${assetBase}${personal.resumeUrl}`;

  return (
    <div className="page landing-page">
      <section className="landing-orbital-hero">
        <p className="eyebrow hero-meta">{personal.location}</p>

        <figure className="hero-portrait-wrap">
          <img src={portraitSrc} alt={`${personal.name} portrait`} />
        </figure>

        <article className="hero-manifesto">
          <h1>{personal.headline}</h1>
          <p className="hero-intro">{personal.intro}</p>
          <p className="hero-summary">{personal.summary}</p>
          <div className="hero-actions">
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${personal.name} resume PDF in a new tab`}
            >
              Resume <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label={`Email ${personal.name} at ${personal.email}`}
            >
              Email Me
            </a>
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${personal.name} on LinkedIn (opens in a new tab)`}
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${personal.name} on GitHub (opens in a new tab)`}
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        <div className="traits">
          {personal.traits.map((trait) => (
            <span key={trait}>{trait}</span>
          ))}
        </div>
      </section>

      <section className="landing-highlights" aria-label="Highlights">
        {personal.highlights.map((item, index) => (
          <div
            key={item.label}
            className="landing-highlight-item"
            data-stagger={index}
          >
            <p className="landing-highlight-value">{item.value}</p>
            <p className="landing-highlight-label">{item.label}</p>
            <p className="landing-highlight-note">{item.note}</p>
          </div>
        ))}
      </section>

      <section
        className="landing-cards-grid"
        aria-label="Primary navigation cards"
      >
        {landingCards.map((card, index) => (
          <Link
            key={card.title}
            to={card.path}
            className="landing-nav-card"
            style={{ "--card-accent": card.accent }}
            data-stagger={index}
          >
            <p className="card-index" aria-hidden="true">
              0{index + 1}
            </p>
            <h2>{card.title}</h2>
            <p>{card.description}</p>
            <span className="landing-card-cta" aria-hidden="true">
              Explore →
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default LandingPage;
