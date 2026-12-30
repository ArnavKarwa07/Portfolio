import { useLayoutEffect, useRef, useState } from "react";

function SkillsGraph({ tree }) {
  const [activeDomain, setActiveDomain] = useState(tree.domains[0]);
  const [activeDomainX, setActiveDomainX] = useState("50%");
  const graphRef = useRef(null);
  const stageRef = useRef(null);
  const branchRefs = useRef({});

  useLayoutEffect(() => {
    const graph = graphRef.current;
    const stage = stageRef.current;
    const activeButton = branchRefs.current[activeDomain.name];

    const updateConnectorX = () => {
      const containerBounds = (stage || graph)?.getBoundingClientRect();
      const buttonBounds = activeButton?.getBoundingClientRect();

      if (!containerBounds || !buttonBounds || containerBounds.width === 0) {
        return;
      }

      const center =
        ((buttonBounds.left + buttonBounds.width / 2 - containerBounds.left) /
          containerBounds.width) *
        100;
      setActiveDomainX(`${center}%`);
    };

    updateConnectorX();

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateConnectorX);

    if (graph) {
      resizeObserver?.observe(graph);
    }
    if (stage) {
      resizeObserver?.observe(stage);
    }
    if (activeButton) {
      resizeObserver?.observe(activeButton);
    }

    window.addEventListener("resize", updateConnectorX);
    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateConnectorX);
    };
  }, [activeDomain]);

  return (
    <section className="skills-graph-shell skills-tree-shell" ref={graphRef}>
      <div className="skills-tree-root-stage">
        <div className="skills-root">{tree.root}</div>
        <span className="skills-tree-trunk" aria-hidden="true" />
        <span className="skills-tree-rail" aria-hidden="true" />
      </div>

      <div
        className="skills-tree-branches"
        role="group"
        aria-label="Skill domains"
      >
        {tree.domains.map((domain) => {
          const isActive = activeDomain.name === domain.name;
          return (
            <button
              type="button"
              key={domain.name}
              aria-pressed={isActive}
              ref={(element) => {
                branchRefs.current[domain.name] = element;
              }}
              className={`branch-node skills-tree-branch ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveDomain(domain)}
            >
              <span>{domain.name}</span>
            </button>
          );
        })}
      </div>

      <section
        className="skills-tree-modules-stage"
        ref={stageRef}
        key={activeDomain.name}
        style={{ "--active-domain-x": activeDomainX }}
      >
        <span className="skills-tree-active-trunk" aria-hidden="true" />
        <span className="skills-tree-modules-rail" aria-hidden="true" />
        <div className="skills-domain-header">
          <p className="skills-domain-summary">{activeDomain.summary}</p>
          <span className="skills-domain-count">
            {activeDomain.skills.length}{" "}
            {activeDomain.skills.length === 1 ? "skill" : "skills"}
          </span>
        </div>
        <div
          className="skills-tree-modules"
          role="list"
          aria-label={`${activeDomain.name} skills`}
        >
          {activeDomain.skills.map((skill, index) => (
            <span
              key={skill}
              role="listitem"
              style={{ "--skill-order": index }}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </section>
  );
}

export default SkillsGraph;
