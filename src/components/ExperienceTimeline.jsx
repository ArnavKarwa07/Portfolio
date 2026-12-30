import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

function getStartTimestamp(range) {
  const startPart = range.split("-")[0].trim();
  const monthYearTime = Date.parse(`1 ${startPart}`);

  if (!Number.isNaN(monthYearTime)) {
    return monthYearTime;
  }

  const year = Number.parseInt(startPart, 10);
  if (!Number.isNaN(year)) {
    return new Date(year, 0, 1).getTime();
  }

  return Number.MAX_SAFE_INTEGER;
}

function ExperienceTimeline({ items }) {
  const sortedItems = useMemo(
    () =>
      [...items].sort(
        (a, b) => getStartTimestamp(b.dates) - getStartTimestamp(a.dates),
      ),
    [items],
  );
  const [activeIndex, setActiveIndex] = useState(null);
  const timelineWrapRef = useRef(null);
  const nodeRefs = useRef([]);
  const triggerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const wasOpenRef = useRef(false);
  const active = activeIndex === null ? null : sortedItems[activeIndex];

  const openModal = (index, triggerEl) => {
    triggerRef.current = triggerEl || nodeRefs.current[index] || null;
    setActiveIndex(index);
  };

  const closeModal = () => setActiveIndex(null);

  useEffect(() => {
    if (activeIndex === null) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return undefined;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }

      const focusable = Array.from(
        dialog.querySelectorAll(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === first ||
          !dialog.contains(document.activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !dialog.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  useLayoutEffect(() => {
    const wrap = timelineWrapRef.current;

    if (!wrap) {
      return undefined;
    }

    const updateConnectorLengths = () => {
      const wrapRect = wrap.getBoundingClientRect();
      const railTop = wrapRect.top + wrapRect.height / 2;

      nodeRefs.current.forEach((node, index) => {
        if (!node) {
          return;
        }

        const card = node.querySelector(".timeline-node-card");

        if (!card) {
          return;
        }

        const cardRect = card.getBoundingClientRect();
        const connectorLength =
          index % 2 === 0
            ? Math.max(0, railTop - cardRect.bottom)
            : Math.max(0, cardRect.top - railTop);

        node.style.setProperty("--connector-length", `${connectorLength}px`);
      });
    };

    updateConnectorLengths();

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateConnectorLengths);

    resizeObserver?.observe(wrap);
    window.addEventListener("resize", updateConnectorLengths);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateConnectorLengths);
    };
  }, [sortedItems.length]);

  const modal = active ? (
    <div className="experience-modal-backdrop" onClick={closeModal}>
      <article
        ref={dialogRef}
        key={`${active.company}-${active.role}`}
        className="timeline-detail-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exp-modal-title"
        aria-describedby="exp-modal-desc"
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="experience-modal-close"
          onClick={closeModal}
          aria-label="Close details"
        >
          <span aria-hidden="true">×</span>
        </button>

        <p className="timeline-modal-kicker">Experience Node</p>
        <h3 id="exp-modal-title">{active.company}</h3>
        <p className="timeline-modal-role">
          {active.role} / {active.dates}
        </p>

        <p id="exp-modal-desc" className="timeline-detail-intro">
          {active.details.description}
        </p>
        <ul className="timeline-detail-list">
          {active.details.contributions.map((contribution) => (
            <li key={contribution}>{contribution}</li>
          ))}
        </ul>
        <p className="timeline-detail-impact">
          <strong>Impact:</strong> {active.details.impact}
        </p>
        <p className="timeline-detail-impact">
          <strong>Learning:</strong> {active.details.learnings}
        </p>
        {active.details.links?.length ? (
          <div className="timeline-detail-links" aria-label="Experience links">
            {active.details.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        ) : null}
        <div className="timeline-stack">
          {active.details.stack.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </article>
    </div>
  ) : null;

  return (
    <section
      className="experience-timeline-wrap"
      aria-label="Experience timeline"
      ref={timelineWrapRef}
    >
      <div className="timeline-rail" />
      <div
        className="timeline-nodes"
        style={{ "--timeline-count": sortedItems.length }}
      >
        {sortedItems.map((item, index) => (
          <button
            key={`${item.company}-${item.role}`}
            type="button"
            className={`timeline-node ${index % 2 === 0 ? "is-upper" : "is-lower"} ${index === activeIndex ? "is-active" : ""}`}
            aria-haspopup="dialog"
            aria-label={`View details for ${item.company}, ${item.role}`}
            ref={(element) => {
              nodeRefs.current[index] = element;
            }}
            onClick={(event) => openModal(index, event.currentTarget)}
          >
            <span className="timeline-node-card">
              <span className="timeline-company">
                {item.shortCompany || item.company}
              </span>
              <span className="timeline-role">{item.role}</span>
              <span className="timeline-meta-row">
                <span className="timeline-dates">{item.dates}</span>
              </span>
              <span className="timeline-affordance" aria-hidden="true">
                Details ↗
              </span>
            </span>
          </button>
        ))}
      </div>

      {modal ? createPortal(modal, document.body) : null}
    </section>
  );
}

export default ExperienceTimeline;
