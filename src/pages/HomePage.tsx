import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useNavigate } from "react-router-dom";
import { SketchBox, SketchLine } from "@/components/sketch";
import { DoodleCurvedArrow, DoodleList } from "@/components/doodles/icons";
import {
  DoodleBolt,
  DoodleDroplet,
  DoodleFlame,
} from "@/components/doodles/icons/decorations";
import { Podium } from "@/components/podium/Podium";
import { EraserTransition } from "@/components/effects/EraserTransition";
import { useYear } from "@/context/YearContext";
import { getTopThreeByYear } from "@/data/profiles";
import { playClick, playYearEffect } from "@/lib/sound";
import type { YearKey } from "@/types/profile";

interface HomePageProps {
  onOpenMobileDrawer: () => void;
}

const HINT_STORAGE_KEY = "profile-palette-podium-hint-seen";

const YEAR_ELEMENT_ICON: Record<YearKey, typeof DoodleFlame> = {
  "1st": DoodleFlame,
  "2nd": DoodleDroplet,
  "3rd": DoodleBolt,
};

export function HomePage({ onOpenMobileDrawer }: HomePageProps) {
  const { year } = useYear();
  const navigate = useNavigate();
  const topThree = getTopThreeByYear(year);

  const prevYearRef = useRef<YearKey>(year);
  const [isErasing, setIsErasing] = useState(false);
  const [showTapHint, setShowTapHint] = useState<boolean>(() => {
    try {
      return localStorage.getItem(HINT_STORAGE_KEY) !== "true";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (prevYearRef.current !== year) {
      prevYearRef.current = year;
      setIsErasing(true);
      const eraseTimer = setTimeout(() => setIsErasing(false), 600);
      const soundTimer = setTimeout(() => playYearEffect(year), 420);
      return () => {
        clearTimeout(eraseTimer);
        clearTimeout(soundTimer);
      };
    }
  }, [year]);

  const ElementIcon = YEAR_ELEMENT_ICON[year];

  const handleSelectProfile = (id: string, targetYear: YearKey) => {
    playClick();
    if (showTapHint) {
      setShowTapHint(false);
      try {
        localStorage.setItem(HINT_STORAGE_KEY, "true");
      } catch {
        // Ignore storage errors
      }
    }
    navigate(`/profile/${targetYear}/${id}`);
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-6 px-3 py-6 md:justify-between md:gap-0 sm:px-6 sm:py-10">
      {/* Top Banner on opaque paper strips */}
      <div className="flex flex-col items-center gap-2 text-center">
        <SketchBox
          seed={`title-strip-${year}`}
          edge="cut"
          fill="solid-paper"
          paperColor="var(--paper-card)"
          strokeWidth={1.8}
          contentClassName="flex flex-col items-center px-6 py-2.5 sm:px-8 sm:py-3"
        >
          <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--graphite)] sm:text-5xl md:text-6xl">
            Profile Palette
          </h1>
          <SketchLine
            key={year}
            seed={`home-squiggle-${year}`}
            variant="squiggle"
            color="var(--year-accent)"
            strokeWidth={2.4}
            drawIn
            className="mt-0.5 h-3 w-44 sm:w-60"
          />
        </SketchBox>

        <SketchBox
          seed={`subtitle-strip-${year}`}
          edge="cut"
          fill="solid-paper"
          paperColor="var(--paper-card)"
          strokeWidth={1.5}
          contentClassName="px-4 py-1"
        >
          <AnimatePresence mode="wait">
            <m.p
              key={year}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2 text-lg font-medium text-[var(--graphite-soft)]"
            >
              <span>Top 3 of {year} Year</span>
              <ElementIcon
                className="h-5 w-5"
                style={{ color: "var(--year-accent)" }}
              />
            </m.p>
          </AnimatePresence>
        </SketchBox>
      </div>

      {/* Podium + Eraser Transition + First-visit Margin Annotation */}
      <div className="relative my-2 flex w-full flex-col items-center justify-end md:my-8 md:flex-1">
        <EraserTransition activeKey={`eraser-${year}`} isErasing={isErasing} />

        {showTapHint && (
          <div
            aria-hidden="true"
            className="mb-1 flex items-center gap-1 self-end pr-6 sm:pr-16"
            style={{ color: "var(--pencil-blue)" }}
          >
            <span className="font-margin text-2xl leading-none -rotate-3">
              tap a column
            </span>
            <DoodleCurvedArrow variant="down-left" className="h-6 w-8" />
          </div>
        )}

        <Podium
          year={year}
          topThree={topThree}
          onSelect={(p) => handleSelectProfile(p.id, p.year)}
        />
      </div>

      {/* Mobile Top 3 Quick List + View full ranking CTA */}
      <div className="flex w-full flex-col items-center gap-3 md:hidden">
        <div className="w-full max-w-md space-y-2">
          {topThree.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectProfile(p.id, p.year)}
              className="w-full text-left focus-visible:outline-none"
            >
              <SketchBox
                seed={`mobile-top3-${p.id}`}
                edge="cut"
                fill="solid-paper"
                paperColor="var(--paper-card)"
                strokeWidth={1.6}
                className="w-full"
                contentClassName="flex min-h-[52px] items-center justify-between gap-3 px-3.5 py-2"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="font-display text-2xl font-bold tabular-nums text-[var(--graphite)]">
                    #{i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-ui text-lg font-semibold leading-tight text-[var(--graphite)]">
                      {p.name}
                    </p>
                    <p className="truncate font-sans text-sm text-[var(--graphite-soft)]">
                      {p.branch}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-[4px] border-2 border-[var(--graphite)] bg-[var(--paper-card-alt)] px-2 py-0.5 font-sans text-base font-bold tabular-nums text-[var(--graphite)]">
                  {p.final_score.toFixed(1)}
                </span>
              </SketchBox>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            playClick();
            onOpenMobileDrawer();
          }}
          className="w-full max-w-xs focus-visible:outline-none"
        >
          <SketchBox
            seed="mobile-full-ranking-btn"
            edge="cut"
            fill="solid-paper"
            paperColor="var(--paper-card)"
            strokeWidth={1.8}
            className="w-full"
            contentClassName="flex min-h-[44px] items-center justify-center gap-2 px-4 py-2 text-base font-semibold text-[var(--graphite)]"
          >
            <DoodleList className="h-5 w-5" />
            <span>View full ranking</span>
          </SketchBox>
        </button>
      </div>
    </div>
  );
}
