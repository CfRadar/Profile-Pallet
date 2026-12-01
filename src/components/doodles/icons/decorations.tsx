import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

type DProps = SVGProps<SVGSVGElement>;

export function DoodleCrown({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-8", className)}
      {...props}
    >
      <path d="M4.5 20.5 L3.2 7.5 L11.5 13.8 L18.2 4.2 L24.6 13.7 L32.8 7.3 L31.2 20.6 Z" />
      <path d="M5.2 23.2 Q18.1 22.4 30.8 23.3" />
    </svg>
  );
}

export function DoodleLaurel({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      className={cn("h-6 w-20", className)}
      {...props}
    >
      <path d="M22 24 C12 20, 8 12, 11 4" />
      <path d="M10 10 C6 9, 5 6, 8 5 C11 5, 12 8, 10 10 Z" />
      <path d="M11 16 C6 16, 5 13, 8 11 C11 11, 13 14, 11 16 Z" />
      <path d="M16 21 C11 22, 9 19, 12 17 C15 17, 17 19, 16 21 Z" />
      <path d="M58 24 C68 20, 72 12, 69 4" />
      <path d="M70 10 C74 9, 75 6, 72 5 C69 5, 68 8, 70 10 Z" />
      <path d="M69 16 C74 16, 75 13, 72 11 C69 11, 67 14, 69 16 Z" />
      <path d="M64 21 C69 22, 71 19, 68 17 C65 17, 63 19, 64 21 Z" />
    </svg>
  );
}

export function DoodleRibbonMedal({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-7 w-6", className)}
      {...props}
    >
      <path d="M8 2 L12 12 M20 2 L16 12" />
      <circle cx="14" cy="19" r="7.2" />
      <path d="M14 14.8 L15.4 17.6 L18.4 18 L16.2 20.1 L16.8 23.1 L14 21.6 L11.2 23.1 L11.8 20.1 L9.6 18 L12.6 17.6 Z" />
    </svg>
  );
}

export function DoodleStarRibbon({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
      {...props}
    >
      <path d="M14 3.5 L16.9 9.5 L23.5 10.4 L18.7 15 L19.9 21.6 L14 18.4 L8.1 21.6 L9.3 15 L4.5 10.4 L11.1 9.5 Z" />
      <path d="M10.5 20.2 L8.8 27.5 L12.2 24.8 M17.5 20.2 L19.2 27.5 L15.8 24.8" />
    </svg>
  );
}

export function DoodleStar({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <path d="M12.1 3.2 L14.6 8.9 L20.8 9.6 L16.1 13.7 L17.4 19.8 L12.0 16.6 L6.6 19.8 L7.9 13.7 L3.2 9.6 L9.4 8.9 Z" />
    </svg>
  );
}

export function DoodleSparkle({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <path d="M12 3 Q12.6 11.4 21 12 Q12.6 12.6 12 21 Q11.4 12.6 3 12 Q11.4 11.4 12 3 Z" />
    </svg>
  );
}

export function DoodleFlame({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <path d="M12.2 2.8 C15.8 7.5, 19.2 11.4, 18.8 16.8 C18.5 21.4, 15.6 24.4, 11.8 24.4 C7.8 24.4, 5.1 21.2, 5.4 16.6 C5.7 13.2, 7.6 10.8, 9.1 9.2 C9.0 11.4, 10.2 12.6, 11.1 12.8 C10.4 9.5, 11.1 6.1, 12.2 2.8 Z" />
    </svg>
  );
}

export function DoodleDroplet({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <path d="M12.1 3.2 C15.8 8.8, 18.6 13.1, 18.4 16.8 C18.2 20.6, 15.5 23.1, 12.0 23.1 C8.5 23.1, 5.8 20.6, 5.6 16.8 C5.4 13.1, 8.3 8.8, 12.1 3.2 Z" />
      <path d="M9.4 15.8 C9.2 17.8, 10.2 19.2, 11.6 19.8" />
    </svg>
  );
}

export function DoodleBolt({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <path d="M13.8 2.6 L5.6 13.6 L11.4 13.8 L9.8 23.4 L18.6 11.8 L12.6 11.6 Z" />
    </svg>
  );
}

export function DoodleWave({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      className={cn("h-4 w-8", className)}
      {...props}
    >
      <path d="M2 11 C7 5, 12 5, 17 11 C22 17, 27 17, 34 9" />
    </svg>
  );
}

export function DoodlePaperBoat({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-9", className)}
      {...props}
    >
      <path d="M3 15 L33 15 L27 21 L9 21 Z" />
      <path d="M18 4 L18 15 M18 4 L9 15 M18 4 L27 15" />
    </svg>
  );
}

export function DoodleCloud({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={cn("h-5 w-8", className)}
      {...props}
    >
      <path d="M9 18 C5.5 18, 3.5 15.5, 4.2 12.6 C4.7 10.4, 6.8 9.2, 8.8 9.5 C9.8 5.8, 13.5 4.2, 17.2 5.4 C19.5 4.2, 23.5 5.2, 24.8 8.4 C28.2 8.2, 31.2 10.6, 31.2 13.8 C31.2 16.5, 29.0 18.0, 26.0 18.0 Z" />
    </svg>
  );
}

export function DoodleRocket({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
      {...props}
    >
      <path d="M14 3 C18 7, 19.5 13, 18 19 L10 19 C8.5 13, 10 7, 14 3 Z" />
      <circle cx="14" cy="11" r="2.2" />
      <path d="M10 15 L6 19 L9.5 19 M18 15 L22 19 L18.5 19 M11.5 22 L12 25 M14 21 L14 26 M16.5 22 L16 25" />
    </svg>
  );
}

export function DoodleLightBulb({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={cn("h-6 w-5", className)}
      {...props}
    >
      <path d="M8.8 18.2 C7.2 16.4, 6.2 14.2, 6.4 11.4 C6.6 7.4, 9.2 5.2, 12.1 5.2 C15.2 5.2, 17.8 7.6, 17.6 11.5 C17.4 14.3, 16.2 16.3, 14.8 18.2 Z" />
      <path d="M9.4 20.8 L14.4 20.6 M10.1 23.2 L13.7 23.1" />
    </svg>
  );
}

export function DoodleGear({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 3.4 L12 6.1 M12 17.9 L12 20.6 M3.4 12 L6.1 12 M17.9 12 L20.6 12 M5.9 5.9 L7.8 7.8 M16.2 16.2 L18.1 18.1 M18.1 5.9 L16.2 7.8 M7.8 16.2 L5.9 18.1" />
    </svg>
  );
}

export function DoodleBattery({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={cn("h-4 w-7", className)}
      {...props}
    >
      <path d="M3 4 L23 4 L23 14 L3 14 Z M23.5 7 L26 7 L26 11 L23.5 11" />
      <path d="M13.5 6.2 L10.5 9.5 L13.2 9.5 L11.8 12.2" />
    </svg>
  );
}

export function DoodleCodeBrackets({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      className={cn("h-5 w-6", className)}
      {...props}
    >
      <path d="M9.5 4.5 C6.5 4.8, 6.8 9.8, 4.5 12 C6.8 14.2, 6.5 19.2, 9.5 19.5" />
      <path d="M18.5 4.5 C21.5 4.8, 21.2 9.8, 23.5 12 C21.2 14.2, 21.5 19.2, 18.5 19.5" />
    </svg>
  );
}

export function DoodleTerminal({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 26 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      className={cn("h-5 w-6", className)}
      {...props}
    >
      <path d="M4.5 6.2 L10.6 11.1 L4.4 15.8" />
      <path d="M13.2 15.8 L21.4 15.6" />
    </svg>
  );
}

export function DoodlePencil({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
      {...props}
    >
      <path d="M4.5 21.5 L6.8 14.2 L17.8 3.2 L22.6 8.0 L11.6 19.0 Z" />
      <path d="M15.4 5.6 L20.2 10.4 M6.8 14.2 L11.6 19.0" />
    </svg>
  );
}

export function DoodleCoffee({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 26 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={cn("h-5 w-6", className)}
      {...props}
    >
      <path d="M5 10 L18 10 L17 19 C17 20.5, 6 20.5, 6 19 Z" />
      <path d="M18 11.5 C21 11.5, 21.5 16.5, 17.5 16.5" />
      <path d="M8.5 7 C7.8 5, 9.5 4, 8.8 2.5 M13.2 7 C12.5 5, 14.2 4, 13.5 2.5" />
    </svg>
  );
}

export function DoodlePaperPlane({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 26 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-5 w-6", className)}
      {...props}
    >
      <path d="M3.2 12.2 L22.4 4.2 L17.6 20.4 L11.8 14.6 Z" />
      <path d="M22.2 4.4 L11.8 14.6 L11.6 19.5" />
    </svg>
  );
}

export function DoodleSpiral({ className, ...props }: DProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className={cn("h-5 w-5", className)}
      {...props}
    >
      <path d="M12 12 C12 10.5, 14 10.5, 14 12 C14 14.5, 10 14.5, 10 12 C10 8.5, 16 8.5, 16 12 C16 16.5, 8 16.5, 8 12 C8 6.5, 18 6.5, 18 12" />
    </svg>
  );
}
