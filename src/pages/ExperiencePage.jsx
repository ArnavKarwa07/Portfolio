import { experienceItems } from "../data/experienceData";
import { personal } from "../data/personalData";
import ExperienceTimeline from "../components/ExperienceTimeline";

function ExperiencePage() {
  const internshipCount = experienceItems.filter((item) =>
    item.role.toLowerCase().includes("intern"),
  ).length;

  const highlights = [
    {
      title: "Years Building",
      value: "2+",
      note: "Hands-on delivery across AI engineering, CV, backend, and full-stack.",
    },
    {
      title: "Internships",
      value: String(internshipCount),
      note: "bizAmica, LegitReach, Harbinger, and IAM with measurable outcomes.",
    },
    {
      title: "Community",
      value: "23k+",
      note: "Built and scaled an active community with 45+ meetups.",
    },
  ];

  return (
    <div className="page experience-page">
      <section className="page-header">
        <p className="eyebrow">Experience</p>
        <h1>Experience Timeline</h1>
        <p>
          Select any timeline node to open a floating detail modal with impact,
          contributions, and stack.
        </p>
      </section>

      <ExperienceTimeline items={experienceItems} />

      <section
        className="experience-bottom-grid"
        aria-label="Experience summary"
      >
        {highlights.map((item) => (
          <article key={item.title} className="experience-stat-card">
            <p>{item.title}</p>
            <h2>{item.value}</h2>
            <span>{item.note}</span>
          </article>
        ))}
      </section>

      <section
        className="outcomes-grid"
        aria-label="Education and certifications"
      >
        <article className="case-card">
          <h2>Education</h2>
          <p>
            <strong>{personal.education.institution}</strong> —{" "}
            {personal.education.location}
          </p>
          <p>{personal.education.degree}</p>
          <p>
            CGPA: {personal.education.cgpa} · {personal.education.dates}
          </p>
        </article>
        <article className="case-card">
          <h2>Certifications</h2>
          <ul>
            {personal.certifications.map((cert) => (
              <li key={cert.title}>
                {cert.title} — {cert.date}
              </li>
            ))}
          </ul>
          {personal.certificationsUrl ? (
            <div className="preview-actions">
              <a
                href={personal.certificationsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="View certificates on Google Drive (opens in a new tab)"
              >
                View Certificates <span aria-hidden="true">↗</span>
              </a>
            </div>
          ) : null}
        </article>
      </section>
    </div>
  );
}

export default ExperiencePage;
