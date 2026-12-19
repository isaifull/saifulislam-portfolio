import { type KeyboardEvent, useRef, useState } from "react";
import { skillGroups } from "@/lib/site";

const summaries = [
  "Research and measure the environmental problem.",
  "Give teams the evidence to weigh risk and cost.",
  "Carry analysis through budgets, people and delivery.",
];

export function Skills() {
  const [active, setActive] = useState(0);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = skillGroups.length - 1;
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? last
          : event.key === "ArrowRight"
            ? (index + 1) % skillGroups.length
            : event.key === "ArrowLeft"
              ? (index + last) % skillGroups.length
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    controls.current[next]?.focus();
  }

  return (
    <section id="skills" className="practice-section" aria-labelledby="skills-heading">
      <div className="shell">
        <div className="practice-intro">
          <div>
            <p className="portfolio-label">CAPABILITIES</p>
            <h2 id="skills-heading">Skills in practice</h2>
          </div>
          <p>What I do, and where I’ve put it to use.</p>
        </div>
        <div className="practice-browser">
          <div role="tablist" aria-label="Skill areas" className="practice-tabs">
            {skillGroups.map((group, index) => (
              <button
                key={group.title}
                type="button"
                role="tab"
                id={`practice-tab-${index}`}
                aria-selected={active === index}
                aria-controls={`practice-panel-${index}`}
                tabIndex={active === index ? 0 : -1}
                ref={(el) => {
                  controls.current[index] = el;
                }}
                onClick={() => setActive(index)}
                onKeyDown={(event) => handleKey(event, index)}
              >
                <span aria-hidden="true">0{index + 1}</span>
                {group.title}
              </button>
            ))}
          </div>
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="practice-panel"
              id={`practice-panel-${index}`}
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`practice-tab-${index}`}
              hidden={index !== active}
            >
              <p>{summaries[index]}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
