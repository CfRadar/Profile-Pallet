import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface TapMark {
  id: number;
  x: number;
  y: number;
  variant: "circle" | "star";
}

const MAX_MARKS = 6;

export function TapMarks() {
  const reduceMotion = useReducedMotion();
  const [marks, setMarks] = useState<TapMark[]>([]);
  const nextId = useRef(1);

  useEffect(() => {
    if (reduceMotion) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest("button, a, [role='tab']")) return;

      const id = nextId.current++;
      const mark: TapMark = {
        id,
        x: e.clientX,
        y: e.clientY,
        variant: id % 2 === 0 ? "circle" : "star",
      };

      setMarks((prev) => [...prev.slice(-(MAX_MARKS - 1)), mark]);
      setTimeout(() => {
        setMarks((prev) => prev.filter((m) => m.id !== id));
      }, 360);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [reduceMotion]);

  if (reduceMotion || marks.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {marks.map((m) => (
        <svg
          key={m.id}
          viewBox="0 0 40 40"
          style={{
            left: m.x - 20,
            top: m.y - 20,
            color: "var(--year-accent)",
          }}
          className="absolute h-10 w-10 animate-ping"
        >
          {m.variant === "circle" ? (
            <path
              d="M20 5 C29 5, 35 12, 34 21 C33 30, 26 35, 18 34 C10 33, 5 26, 6 18 C7 10, 14 6, 22 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M20 4 L20 12 M20 28 L20 36 M4 20 L12 20 M28 20 L36 20 M9 9 L14 14 M26 26 L31 31 M31 9 L26 14 M14 26 L9 31"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
        </svg>
      ))}
    </div>
  );
}
