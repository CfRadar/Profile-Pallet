import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SketchBox } from "@/components/sketch";
import { IllustratedPedestal } from "@/components/podium/IllustratedPedestal";
import { Nameplate } from "@/components/podium/Nameplate";
import { OrbitCanvas } from "@/components/podium/OrbitCanvas";
import { getInitials } from "@/data/profiles";
import { useIsMobile } from "@/hooks/useIsMobile";
import { seededTilt } from "@/lib/seed";
import { cn } from "@/lib/utils";
import type { ProfileRecord, YearKey } from "@/types/profile";

interface PodiumColumnProps {
  profile: ProfileRecord;
  rank: 1 | 2 | 3;
  year: YearKey;
  effectsPaused: boolean;
  staticPose: boolean;
  onSelect: (profile: ProfileRecord) => void;
}

const RANK_WIDTH_CLASS: Record<1 | 2 | 3, string> = {
  1: "w-[98px] sm:w-[178px] md:w-[196px]",
  2: "w-[92px] sm:w-[168px] md:w-[184px]",
  3: "w-[88px] sm:w-[158px] md:w-[172px]",
};

export function PodiumColumn({
  profile,
  rank,
  year,
  effectsPaused,
  staticPose,
  onSelect,
}: PodiumColumnProps) {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({
    w: rank === 1 ? 220 : rank === 2 ? 194 : 172,
    h: rank === 1 ? 310 : rank === 2 ? 275 : 245,
  });
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const checkCompact = () => setIsCompact(window.innerWidth < 380);
    checkCompact();
    window.addEventListener("resize", checkCompact);
    return () => window.removeEventListener("resize", checkCompact);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        setStageSize({ w: Math.round(width), h: Math.round(height) });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const d0 = rank === 3 ? 0 : rank === 2 ? 0.14 : 0.28;
  const polaroidTilt = isMobile ? 0 : seededTilt(`polaroid-${profile.id}`, 0.5);

  return (
    <m.button
      type="button"
      onClick={() => onSelect(profile)}
      whileHover={staticPose || reduceMotion ? undefined : { y: -4, scale: 1.03 }}
      whileTap={staticPose || reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(
        "group relative flex shrink-0 flex-col items-center focus-visible:outline-none",
        RANK_WIDTH_CLASS[rank],
      )}
    >
      <span className="sr-only">View details for </span>
      {/* Visual Stage: OrbitCanvas (back & front) + Avatar + Illustrated Pedestal */}
      <div
        ref={stageRef}
        className="relative flex w-full flex-col items-center pt-2"
      >
        <OrbitCanvas
          year={year}
          rank={rank}
          isMobile={isMobile}
          isCompact={isCompact}
          paused={effectsPaused || staticPose}
          width={stageSize.w}
          height={stageSize.h}
        />

        {/* Step 7: Polaroid Avatar resting on eraser cap */}
        <m.div
          initial={staticPose ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            staticPose
              ? { duration: 0 }
              : { type: "spring", stiffness: 320, damping: 20, delay: d0 + 0.16 }
          }
          style={{ transform: `rotate(${polaroidTilt}deg)` }}
          className="relative z-20 -mb-2 sm:-mb-3"
        >
          <SketchBox
            seed={`polaroid-${profile.id}`}
            edge="cut"
            tape="top"
            fill="solid-paper"
            paperColor="var(--paper-card)"
            strokeWidth={1.7}
            className="p-1 pb-2 sm:p-1.5 sm:pb-3"
          >
            <Avatar className="h-12 w-12 rounded-[2px] border border-[var(--graphite)]/70 sm:h-16 sm:w-16 md:h-20 md:w-20">
              {profile.profile_image_url && (
                <AvatarImage src={profile.profile_image_url} alt={profile.name} />
              )}
              <AvatarFallback className="rounded-[2px] bg-[var(--paper-card-alt)] font-display text-base font-bold text-[var(--graphite)] sm:text-xl">
                {getInitials(profile.name)}
              </AvatarFallback>
            </Avatar>
          </SketchBox>
        </m.div>

        {/* Faceted Cel-Shaded Pedestal */}
        <IllustratedPedestal
          year={year}
          rank={rank}
          compact={isCompact}
          staticPose={staticPose}
        />
      </div>

      {/* Taped Opaque Nameplate */}
      <m.div
        initial={staticPose ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={
          staticPose
            ? { duration: 0 }
            : { type: "spring", stiffness: 340, damping: 22, delay: d0 + 0.24 }
        }
        className="w-full flex justify-center"
      >
        <Nameplate profile={profile} rank={rank} />
      </m.div>
    </m.button>
  );
}
