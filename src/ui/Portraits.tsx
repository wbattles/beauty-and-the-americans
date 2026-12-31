import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cast = ["Akane", "Will", "Emiko", "Hikari", "Yumi", "Rina"];
const poses = [
  "neutral",
  "talking",
  "happy",
  "thinking",
  "skeptical",
  "surprised",
  "determined",
  "shy",
];

export function Portraits() {
  const [actor, select] = useState(cast[0]);
  const [pose, setPose] = useState(0);
  const move = (delta: number) =>
    setPose((pose + delta + poses.length) % poses.length);
  return (
    <div className="portraits">
      <div className="cast">
        {cast.map((name) => (
          <button
            key={name}
            aria-pressed={actor === name}
            onClick={() => select(name)}
          >
            {name}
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
        {poses[pose]} · {pose + 1} / {poses.length}
      </div>
    </div>
  );
}
