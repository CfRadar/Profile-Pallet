import type { SVGProps } from "react";
import { m, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface DoodleProps extends SVGProps<SVGSVGElement> {
  draw?: boolean;
  strokeWidth?: number;
}

function StrokePath({
  d,
  draw,
  strokeWidth = 2,
}: {
  d: string;
  draw?: boolean;
  strokeWidth?: number;
}) {
  const reduceMotion = useReducedMotion();
  if (draw && !reduceMotion) {
    return (
      <m.path
        d={d}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      />
    );
  }
  return (
    <path
      d={d}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

export function DoodleHome({ className, draw, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath
        draw={draw}
        strokeWidth={strokeWidth}
        d="M3.2 10.6 C6.5 7.4, 9.2 5.1, 12.1 3.2 C15.2 5.4, 18.1 7.8, 20.9 10.4"
      />
      <StrokePath
        draw={draw}
        strokeWidth={strokeWidth}
        d="M5.4 9.5 C5.2 13.8, 5.5 17.5, 5.6 20.4 C9.8 20.6, 14.3 20.3, 18.4 20.5 C18.6 17.2, 18.5 13.4, 18.7 9.4"
      />
      <StrokePath
        draw={draw}
        strokeWidth={strokeWidth}
        d="M10.1 20.3 C10.0 17.2, 10.2 15.1, 10.1 13.6 C11.4 13.4, 12.8 13.5, 13.9 13.7 C14.0 15.6, 13.8 17.9, 13.9 20.4"
      />
    </svg>
  );
}

export function DoodleMenu({ className, draw, strokeWidth = 2.1, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath draw={draw} strokeWidth={strokeWidth} d="M3.6 6.8 Q12.2 6.1 20.4 6.9" />
      <StrokePath draw={draw} strokeWidth={strokeWidth} d="M3.8 12.1 Q11.8 12.7 20.2 11.9" />
      <StrokePath draw={draw} strokeWidth={strokeWidth} d="M3.5 17.4 Q12.4 16.8 20.5 17.5" />
    </svg>
  );
}

export function DoodleClose({ className, draw, strokeWidth = 2.1, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath draw={draw} strokeWidth={strokeWidth} d="M5.4 5.6 Q12.2 11.8 18.7 18.5" />
      <StrokePath draw={draw} strokeWidth={strokeWidth} d="M18.6 5.4 Q11.8 12.1 5.3 18.7" />
    </svg>
  );
}

export function DoodleSearch({ className, draw, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath
        draw={draw}
        strokeWidth={strokeWidth}
        d="M10.8 4.2 C14.9 4.1, 17.4 6.8, 17.2 10.6 C17.0 14.5, 14.3 17.1, 10.5 17.0 C6.8 16.9, 4.1 14.1, 4.2 10.4 C4.3 6.7, 7.1 4.3, 10.8 4.2 Z"
      />
      <StrokePath draw={draw} strokeWidth={strokeWidth} d="M15.6 15.4 Q18.1 17.9 20.4 20.2" />
    </svg>
  );
}

export function DoodleSearchEmpty({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      className={cn("h-12 w-12", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M21 8 C30 7.8, 35 13.5, 34.5 21.2 C34.1 29.2, 28.4 34.4, 20.6 34.2 C13.1 34.0, 7.8 28.5, 8.1 20.8 C8.4 13.2, 13.8 8.2, 21 8 Z"
      />
      <StrokePath strokeWidth={strokeWidth + 0.4} d="M30.8 30.6 L40.5 40.2" />
      <StrokePath
        strokeWidth={strokeWidth}
        d="M18.5 16.5 C18.8 14.2, 23.6 14.1, 23.8 16.8 C24.0 19.1, 21.1 19.7, 21.1 22.4"
      />
      <circle cx="21.1" cy="26.4" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DoodleSoundOn({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M4.2 9.4 L7.8 9.2 L12.6 5.4 L12.8 18.6 L7.9 14.7 L4.1 14.6 Z"
      />
      <StrokePath strokeWidth={strokeWidth} d="M16.1 8.8 C17.6 10.6, 17.6 13.4, 16.1 15.2" />
      <StrokePath strokeWidth={strokeWidth} d="M18.9 6.2 C21.3 9.6, 21.3 14.4, 18.9 17.8" />
    </svg>
  );
}

export function DoodleSoundOff({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M4.2 9.4 L7.8 9.2 L12.6 5.4 L12.8 18.6 L7.9 14.7 L4.1 14.6 Z"
      />
      <StrokePath strokeWidth={strokeWidth} d="M16.2 9.2 L20.6 14.8" />
      <StrokePath strokeWidth={strokeWidth} d="M20.5 9.1 L16.1 14.9" />
    </svg>
  );
}

export function DoodleArrowLeft({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath strokeWidth={strokeWidth} d="M19.5 12.1 Q12.1 11.7 4.8 12.2" />
      <StrokePath strokeWidth={strokeWidth} d="M10.4 6.6 Q7.4 9.5 4.5 12.1 Q7.6 14.9 10.6 17.6" />
    </svg>
  );
}

export function DoodleArrowRight({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath strokeWidth={strokeWidth} d="M4.5 12.2 Q11.8 11.7 19.2 12.0" />
      <StrokePath strokeWidth={strokeWidth} d="M13.6 6.4 Q16.6 9.3 19.5 12.0 Q16.5 14.9 13.4 17.5" />
    </svg>
  );
}

export function DoodleCurvedArrow({
  variant = "down-right",
  className,
  strokeWidth = 1.9,
  ...props
}: DoodleProps & { variant?: "down-right" | "down-left" | "up-right" | "up-left" }) {
  const transformMap = {
    "down-right": undefined,
    "down-left": "scale(-1, 1)",
    "up-right": "scale(1, -1)",
    "up-left": "scale(-1, -1)",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 32"
      fill="none"
      stroke="currentColor"
      style={{ transform: transformMap[variant] }}
      className={cn("h-7 w-9", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M4 5 C14 4, 24 10, 30 24"
      />
      <StrokePath
        strokeWidth={strokeWidth}
        d="M23 21 L30.4 25.2 L33.5 17.5"
      />
    </svg>
  );
}

export function DoodleChevron({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-4 w-4", className)}
      {...props}
    >
      <StrokePath strokeWidth={strokeWidth} d="M6.2 9.2 Q9.2 12.4 12.1 15.2 Q15.0 12.1 17.9 9.0" />
    </svg>
  );
}

export function DoodleExternalLink({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-4 w-4", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M13.8 5.2 L19.1 5.0 L18.9 10.4"
      />
      <StrokePath strokeWidth={strokeWidth} d="M18.8 5.2 Q14.4 9.6 10.4 13.7" />
      <StrokePath
        strokeWidth={strokeWidth}
        d="M11.2 6.6 L5.4 6.8 L5.2 18.6 L17.2 18.5 L17.1 13.1"
      />
    </svg>
  );
}

export function DoodleCheck({ className, draw, strokeWidth = 2.2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-4 w-4", className)}
      {...props}
    >
      <StrokePath
        draw={draw}
        strokeWidth={strokeWidth}
        d="M4.6 12.6 Q7.6 15.8 9.8 18.2 Q14.1 11.4 19.6 6.2"
      />
    </svg>
  );
}

export function DoodleCross({ className, strokeWidth = 2.2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-4 w-4", className)}
      {...props}
    >
      <StrokePath strokeWidth={strokeWidth} d="M6.2 6.4 L17.9 17.7" />
      <StrokePath strokeWidth={strokeWidth} d="M17.8 6.1 L6.1 17.9" />
    </svg>
  );
}

export function DoodlePanelLeft({
  collapsed = false,
  className,
  strokeWidth = 2,
  ...props
}: DoodleProps & { collapsed?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M4.2 4.4 L19.8 4.2 L19.6 19.7 L4.3 19.6 Z"
      />
      <StrokePath strokeWidth={strokeWidth} d="M9.2 4.5 L9.4 19.5" />
      {collapsed ? (
        <StrokePath strokeWidth={strokeWidth} d="M13.2 9.4 L16.1 12.0 L13.1 14.6" />
      ) : (
        <StrokePath strokeWidth={strokeWidth} d="M16.1 9.4 L13.1 12.0 L16.2 14.6" />
      )}
    </svg>
  );
}

export function DoodleList({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <circle cx="4.5" cy="7" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="12.2" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="4.5" cy="17.4" r="1.3" fill="currentColor" stroke="none" />
      <StrokePath strokeWidth={strokeWidth} d="M8.5 7.1 Q14.2 6.7 20.1 7.0" />
      <StrokePath strokeWidth={strokeWidth} d="M8.5 12.2 Q14.0 12.6 20.0 12.1" />
      <StrokePath strokeWidth={strokeWidth} d="M8.5 17.4 Q14.4 17.0 20.2 17.5" />
    </svg>
  );
}

export function DoodleEye({ className, strokeWidth = 1.9, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-4 w-4", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M2.8 12.1 C6.2 6.8, 17.8 6.8, 21.2 12.1 C17.8 17.4, 6.2 17.4, 2.8 12.1 Z"
      />
      <circle cx="12" cy="12" r="2.6" strokeWidth={strokeWidth} />
    </svg>
  );
}

export function DoodleEyeOff({ className, strokeWidth = 1.9, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-4 w-4", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M3.2 12.1 C6.5 7.4, 17.5 7.4, 20.8 12.1 C17.5 16.8, 6.5 16.8, 3.2 12.1 Z"
      />
      <StrokePath strokeWidth={strokeWidth} d="M4.2 19.2 L19.8 4.8" />
    </svg>
  );
}

export function DoodleBarChart({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath strokeWidth={strokeWidth} d="M3.8 19.5 L20.4 19.4" />
      <StrokePath strokeWidth={strokeWidth} d="M6.2 19.3 L6.3 12.4 L9.4 12.5 L9.3 19.3" />
      <StrokePath strokeWidth={strokeWidth} d="M11.1 19.3 L11.2 6.4 L14.4 6.5 L14.3 19.3" />
      <StrokePath strokeWidth={strokeWidth} d="M16.1 19.3 L16.2 9.8 L19.3 9.7 L19.2 19.3" />
    </svg>
  );
}

export function DoodleQuote({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-6 w-8", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M6.2 16.8 C5.8 12.2, 7.2 7.8, 11.4 5.4 M10.8 13.8 C12.5 13.6, 13.4 15.1, 13.1 16.8 C12.8 18.6, 10.5 19.2, 8.9 18.8 C6.8 18.2, 6.3 16.4, 6.4 14.5"
      />
      <StrokePath
        strokeWidth={strokeWidth}
        d="M19.2 16.8 C18.8 12.2, 20.2 7.8, 24.4 5.4 M23.8 13.8 C25.5 13.6, 26.4 15.1, 26.1 16.8 C25.8 18.6, 23.5 19.2, 21.9 18.8 C19.8 18.2, 19.3 16.4, 19.4 14.5"
      />
    </svg>
  );
}

export function DoodleAlert({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M12.1 3.6 L21.1 19.4 L3.1 19.6 Z"
      />
      <StrokePath strokeWidth={strokeWidth} d="M12.0 9.4 L12.1 14.2" />
      <circle cx="12.1" cy="16.9" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DoodleCalm({ className, strokeWidth = 2, ...props }: DoodleProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <StrokePath
        strokeWidth={strokeWidth}
        d="M18.8 5.4 C11.6 5.2, 6.2 9.4, 5.6 16.8 C12.8 17.6, 18.2 12.6, 18.8 5.4 Z"
      />
      <StrokePath
        strokeWidth={strokeWidth}
        d="M5.4 18.8 C8.8 14.6, 12.6 11.2, 17.2 7.8"
      />
    </svg>
  );
}
