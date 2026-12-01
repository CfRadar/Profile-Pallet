import { cn } from "@/lib/utils";

interface SpiralBindingProps {
  orientation?: "vertical" | "horizontal";
  count?: number;
  className?: string;
}

export function SpiralBinding({
  orientation = "vertical",
  count = 16,
  className,
}: SpiralBindingProps) {
  const rings = Array.from({ length: count });

  if (orientation === "horizontal") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none flex w-full items-center justify-around px-4",
          className,
        )}
      >
        {rings.map((_, idx) => (
          <svg key={idx} viewBox="0 0 20 26" className="h-6 w-5 overflow-visible">
            <circle cx="10" cy="20" r="3" fill="var(--graphite-soft)" opacity="0.35" />
            <path
              d="M7 20 C4 12, 5 3, 10 3 C15 3, 16 12, 13 20"
              fill="none"
              stroke="var(--graphite)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-2 -left-2.5 z-30 flex flex-col justify-between py-2",
        className,
      )}
    >
      {rings.map((_, idx) => (
        <svg key={idx} viewBox="0 0 26 20" className="h-5 w-6 overflow-visible">
          <circle cx="19" cy="10" r="2.8" fill="var(--graphite-soft)" opacity="0.35" />
          <path
            d="M19 7 C11 4, 3 5, 3 10 C3 15, 11 16, 19 13"
            fill="none"
            stroke="var(--graphite)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}
