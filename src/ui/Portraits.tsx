import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cast, dressed, outfits } from "../engine/game";

// Supporting cast, with only the expressions they have.
const others: Record<string, string[]> = {
  Chair: ["neutral", "skeptical", "shy"],
  Ken: ["neutral", "happy"],
  Producer: ["neutral", "skeptical"],
  Ito: ["neutral", "determined", "happy"],
};
const everyday = [
  "neutral",
  "talking",
  "happy",
  "thinking",
  "skeptical",
  "surprised",
  "determined",
  "shy",
];

export function Portraits({
  worn,
  metIto,
}: {
  worn: string[];
  metIto: boolean;
}) {
  const [actor, select] = useState(cast[0]);
  const [pose, setPose] = useState(0);
  const poses = others[actor] ?? [
    ...everyday,
    ...(actor === "Akane" ? ["angry"] : []),
    ...worn.flatMap((outfit) => dressed.map((mood) => outfit + "-" + mood)),
  ];
  const move = (delta: number) =>
    setPose((pose + delta + poses.length) % poses.length);
  return (
    <div className="portraits">
      <div className="cast">
        {[
          ...cast,
          ...Object.keys(others).filter((name) => name !== "Ito" || metIto),
        ].map((name) => (
          <button
            key={name}
            aria-pressed={actor === name}
            onClick={() => {
              select(name);
              setPose(0);
            }}
          >
            {name === "Ito" ? "Mrs. Ito" : name}
          </button>
        ))}
      </div>
      <div className="preview">
        <img
          alt={actor + " • " + poses[pose]}
          src={"/assets/" + actor + "-" + poses[pose] + ".webp"}
        />
        <button aria-label="Previous portrait" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <button aria-label="Next portrait" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="caption" aria-live="polite">
        {poses[pose].replace("-", " · ")} · {pose + 1} / {poses.length}
      </div>
      {worn.length < outfits.length && (
        <p>New outfits appear here once you’ve seen them in the story.</p>
      )}
    </div>
  );
}
