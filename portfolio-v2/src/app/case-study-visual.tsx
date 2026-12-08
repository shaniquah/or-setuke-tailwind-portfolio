import type { WorkEntry } from "../content/profile";

type VisualType = WorkEntry["visual"];

const diagrams: Record<
  VisualType,
  { eyebrow: string; nodes: readonly string[]; caption: string }
> = {
  workflow: {
    eyebrow: "WORKFLOW / VALIDATION",
    nodes: ["Request", "Review", "Decision", "Documents"],
    caption: "Conceptual workflow illustration",
  },
  collaboration: {
    eyebrow: "SUPPORT / ESCALATION",
    nodes: ["Conversation", "Context", "Human support", "Resolution"],
    caption: "Conceptual support journey",
  },
  release: {
    eyebrow: "BUILD / RELEASE",
    nodes: ["Commit", "Build", "Verify", "Release"],
    caption: "Conceptual release sequence",
  },
  product: {
    eyebrow: "PRODUCT / OPERATIONS",
    nodes: ["People", "Workflows", "Controls", "Outcomes"],
    caption: "Conceptual product map",
  },
};

export function CaseStudyVisual({
  type,
  index,
}: {
  type: VisualType;
  index: number;
}) {
  const diagram = diagrams[type];

  return (
    <figure className={`case-visual case-visual--${type}`}>
      <p className="case-visual-label">
        FIELD NOTE / {String(index).padStart(2, "0")}
      </p>
      <p className="case-visual-eyebrow">{diagram.eyebrow}</p>
      <ol className="diagram-steps" aria-label={diagram.caption}>
        {diagram.nodes.map((node, nodeIndex) => (
          <li key={node}>
            <span className="diagram-node-index">
              {String(nodeIndex + 1).padStart(2, "0")}
            </span>
            <span>{node}</span>
          </li>
        ))}
      </ol>
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
