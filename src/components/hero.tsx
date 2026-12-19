import { useState } from "react";
import { ArrowDownRight, RotateCcw } from "lucide-react";
import { site } from "@/lib/site";

const strands = Array.from({ length: 25 }, (_, i) => {
  const y = 18 + i * 11;
  const first = 139 + i * 1.7;
  const last = 104 + i * 5.2;
  return `M -12 ${y} C 100 ${y - 37}, 165 ${y + 20}, 229 ${first} S 395 ${last}, 530 ${last - 60}`;
});

export function Hero() {
  const [motionRun, setMotionRun] = useState(0);

  return (
    <section className="signal-hero" id="top" aria-labelledby="hero-heading">
      <div className="shell signal-grid">
        <div className="signal-copy">
          <p className="signal-kicker">
            <span /> {site.name}
          </p>
          <h1 id="hero-heading">{site.role}</h1>
          <p className="signal-lead">
            I use emissions data, nature-risk research, and cost analysis to compare practical
            options.
          </p>
          <a className="signal-cta" href="#work">
            See selected work <ArrowDownRight size={16} aria-hidden="true" />
          </a>
        </div>
        <figure
          className="signal-figure"
          aria-label="Illustration of evidence, analysis and decision"
        >
          <div className="signal-label">
            <span>METHOD / 01</span>
            <button
              className="signal-replay"
              type="button"
              onClick={() => setMotionRun((run) => run + 1)}
            >
              <RotateCcw size={13} aria-hidden="true" /> Replay motion
            </button>
          </div>
          <svg
            key={motionRun}
            className="signal-art"
            viewBox="0 0 520 280"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="signal-flow" x1="0" x2="1">
                <stop offset="0" stopColor="#5d9b9b" stopOpacity=".12" />
                <stop offset=".58" stopColor="#83bdb0" stopOpacity=".69" />
                <stop offset="1" stopColor="#d2e9c4" stopOpacity=".78" />
              </linearGradient>
              <linearGradient id="signal-trace" x1="0" x2="1">
                <stop offset="0" stopColor="#52978a" stopOpacity="0" />
                <stop offset=".62" stopColor="#d1efa8" />
                <stop offset="1" stopColor="#e6ffbd" />
              </linearGradient>
            </defs>
            <g className="signal-strands" stroke="url(#signal-flow)" strokeWidth="1" fill="none">
              {strands.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <path
              className="signal-trace"
              pathLength="1"
              d="M -12 150 C 100 113 165 170 229 159 S 395 170 530 110"
              stroke="url(#signal-trace)"
              strokeWidth="2.5"
              fill="none"
            />
            <circle className="signal-node" cx="229" cy="159" r="7" fill="#d1efa8" />
            <circle
              className="signal-ring"
              cx="229"
              cy="159"
              r="15"
              stroke="#bde49e"
              strokeOpacity=".55"
              fill="none"
            />
          </svg>
          <figcaption className="signal-caption">
            <span>01 Evidence</span>
            <span>02 Analysis</span>
            <span>03 Decision</span>
          </figcaption>
        </figure>
      </div>
      <div className="shell signal-proof">
        <div className="signal-proof-line">
          <span>FEATURED RESEARCH</span>
          <strong>Nature risk &amp; biodiversity finance</strong>
        </div>
      </div>
    </section>
  );
}
