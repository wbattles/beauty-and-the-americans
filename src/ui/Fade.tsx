import { useEffect, useRef, useState, type ReactNode } from "react";

// Shows its children, and lets what was there before fade out when id changes.
export function Fade({
  id,
  still,
  children,
}: {
  id: string;
  still: boolean;
  children: ReactNode;
}) {
  const [layer, change] = useState({ id, key: 0, old: null as ReactNode });
  const latest = useRef(children);
  if (layer.id !== id) change({ id, key: layer.key + 1, old: latest.current });
  useEffect(() => {
    latest.current = children;
  });
  useEffect(() => {
    if (!layer.old) return;
    const timer = setTimeout(
      () => change((l) => (l.key === layer.key ? { ...l, old: null } : l)),
      still ? 0 : 900,
    );
    return () => clearTimeout(timer);
  }, [layer.key]);
  return (
    <>
      {layer.old && !still && (
        <div className="fade leaving" key={layer.key - 1} aria-hidden="true">
          {layer.old}
        </div>
      )}
      <div className="fade" key={layer.key}>
        {children}
      </div>
    </>
  );
}
