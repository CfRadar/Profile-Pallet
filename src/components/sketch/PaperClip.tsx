import { cn } from "@/lib/utils";

interface PaperClipProps {
  className?: string;
  color?: string;
}

export function PaperClip({
  className,
  color = "var(--graphite)",
}: PaperClipProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 56"
      fill="none"
      className={cn(
        "pointer-events-none absolute -top-4 right-5 z-20 h-11 w-6",
        className,
      )}
    >
      <path
        d="M8 18 V41 C8 47.5 19 47.5 19 41 V11 C19 5.5 10.5 5.5 10.5 11 V36 C10.5 39.5 16 39.5 16 36 V16"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
