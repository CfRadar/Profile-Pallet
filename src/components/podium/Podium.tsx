import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PodiumColumn } from "@/components/podium/PodiumColumn";
import { useCalm } from "@/context/CalmContext";
import type { ProfileRecord, YearKey } from "@/types/profile";

interface PodiumProps {
  year: YearKey;
  topThree: ProfileRecord[];
  onSelect: (profile: ProfileRecord) => void;
}

export function Podium({ year, topThree, onSelect }: PodiumProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { calmMode } = useCalm();
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState<boolean>(() =>
    typeof document !== "undefined"
      ? document.visibilityState === "hidden"
      : false,
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const staticPose = Boolean(reduceMotion) || calmMode;
  const effectsPaused = staticPose || !inView || tabHidden;

  const first = topThree[0];
  const second = topThree[1];
  const third = topThree[2];

  if (!first || !second || !third) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="w-full overflow-x-clip"
      style={{ contain: "layout paint" }}
    >
      <AnimatePresence mode="wait">
        <m.div
          key={year}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="mx-auto flex w-full max-w-4xl items-end justify-center gap-1.5 px-2 sm:gap-5 sm:px-4 md:gap-7"
        >
          {/* Order left to right: 2nd, 1st, 3rd */}
          <PodiumColumn
            profile={second}
            rank={2}
            year={year}
            effectsPaused={effectsPaused}
            staticPose={staticPose}
            onSelect={onSelect}
          />
          <PodiumColumn
            profile={first}
            rank={1}
            year={year}
            effectsPaused={effectsPaused}
            staticPose={staticPose}
            onSelect={onSelect}
          />
          <PodiumColumn
            profile={third}
            rank={3}
            year={year}
            effectsPaused={effectsPaused}
            staticPose={staticPose}
            onSelect={onSelect}
          />
        </m.div>
      </AnimatePresence>
    </div>
  );
}
