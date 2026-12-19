type Study = {
  tag: string;
  labels: string[];
  color: string;
  paths: string[];
};

const studies: Record<string, Study> = {
  "iit-madras": {
    tag: "NATURE & BUSINESS",
    labels: ["Ecosystem dependencies", "Business risks", "Financing options"],
    color: "#456b51",
    paths: [
      "M18 122 C90 128 90 35 174 64 S224 124 288 81 S380 70 464 31",
      "M18 88 C98 92 105 18 179 44 S241 96 286 65 S385 41 464 14",
      "M18 141 C88 151 116 63 185 88 S250 145 307 103 S378 99 464 56",
    ],
  },
  phfi: {
    tag: "HEALTHCARE DECARBONIZATION",
    labels: ["Emissions inventory", "Reduction options", "Payback analysis"],
    color: "#52747b",
    paths: [
      "M22 116 H110 V38 H192 V118 H264 V66 H338 V118 H444",
      "M22 134 H144 V88 H218 V142 H309 V110 H444",
      "M22 78 H74 V20 H126 V78 H212 V44 H280 V78 H444",
    ],
  },
  bfil: {
    tag: "BRANCH AUDIT & CONTROLS",
    labels: ["Review records", "Document gaps", "Follow up"],
    color: "#626e47",
    paths: [
      "M40 135 V22 H306 V135 H40 Z M70 54 H270 M70 80 H239 M70 106 H281",
      "M176 146 H431 V49 H325",
      "M272 54 L284 66 L306 44 M241 80 L253 92 L275 70 M282 106 L294 118 L316 96",
    ],
  },
  edc: {
    tag: "ENTREPRENEURSHIP OPERATIONS",
    labels: ["Budget", "Coordinate funding", "Deliver programmes"],
    color: "#746448",
    paths: [
      "M26 131 H454 M26 93 H454 M26 54 H454",
      "M54 131 H180 M137 93 H296 M257 54 H428",
      "M151 131 V93 M274 93 V54 M399 54 V24",
    ],
  },
  "climate-desk": {
    tag: "INDEPENDENT SECTOR RESEARCH",
    labels: ["Climate & agri-tech", "Business models", "Investment questions"],
    color: "#527369",
    paths: [
      "M24 28 H117 Q148 28 148 59 V76 Q148 86 163 86 H226",
      "M24 137 H117 Q148 137 148 107 V96 Q148 86 163 86 H226",
      "M226 86 H281 Q301 86 312 66 L327 40 Q337 24 358 24 H451 M226 86 H281 Q301 86 312 108 L327 134 Q337 150 358 150 H451",
    ],
  },
};

export function ProjectVisual({ slug }: { slug: string }) {
  const study = studies[slug];
  if (!study) return null;
  return (
    <div className={`project-visual project-visual--${slug}`} aria-hidden="true">
      <div className="project-visual-head">
        <span>{study.tag}</span>
        <span>APPROACH</span>
      </div>
      <svg viewBox="0 0 480 168" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        <g
          stroke={study.color}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          {study.paths.map((d, index) => (
            <path
              key={d}
              d={d}
              pathLength={1}
              className={index === 2 ? "project-visual-trace" : undefined}
              strokeWidth={index === 2 ? 2.6 : 1.4}
              opacity={index === 2 ? 1 : index === 0 ? 0.68 : 0.4}
            />
          ))}
        </g>
      </svg>
      <ol>
        {study.labels.map((label, index) => (
          <li key={label}>
            <span>0{index + 1}</span>
            {label}
          </li>
        ))}
      </ol>
    </div>
  );
}
