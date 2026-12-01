import { cn } from "@/lib/utils";
import { seededTilt } from "@/lib/seed";

interface TapeProps {
  seed?: string | number;
  className?: string;
  color?: string;
  variant?: "top" | "corner-left" | "corner-right";
}

export function Tape({
  seed = "tape",
  className,
  color = "var(--year-tape)",
  variant = "top",
}: TapeProps) {
  const angle =
    variant === "corner-left"
      ? -28 + seededTilt(seed, 4)
      : variant === "corner-right"
        ? 28 + seededTilt(seed, 4)
        : seededTilt(seed, 5);

  const posClass =
    variant === "corner-left"
      ? "-top-2.5 -left-4 h-5 w-14"
      : variant === "corner-right"
        ? "-top-2.5 -right-4 h-5 w-14"
        : "-top-3 left-1/2 h-6 w-20 -translate-x-1/2";

  return (
    <span
      aria-hidden="true"
      style={{
        backgroundColor: color,
        transform: `rotate(${angle}deg)`,
        clipPath:
          "polygon(3% 4%, 97% 0%, 100% 35%, 96% 70%, 99% 96%, 2% 100%, 0% 65%, 4% 28%)",
      }}
      className={cn(
        "pointer-events-none absolute z-20 block border-y border-black/10 opacity-90",
        posClass,
        className,
      )}
    />
  );
}
