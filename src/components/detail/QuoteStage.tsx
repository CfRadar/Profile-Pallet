import { useCallback, useEffect, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { TypingText } from "@/components/animate-ui/primitives/texts/typing";
import { SketchBox, SketchLine } from "@/components/sketch";
import { SpiralBinding } from "@/components/layout/SpiralBinding";
import { DoodleCurvedArrow, DoodleQuote } from "@/components/doodles/icons";
import { DoodlePencil } from "@/components/doodles/icons/decorations";
import { useEnterKey } from "@/hooks/useEnterKey";
import { useIsMobile } from "@/hooks/useIsMobile";
import { seededTilt } from "@/lib/seed";
import { playClick, playReveal, playTypeTick } from "@/lib/sound";
import type { Quote } from "@/data/quotes";

interface QuoteStageProps {
  quote: Quote;
  participantName: string;
  onContinue: () => void;
}

const CHAR_DURATION_MS = 28;

export function QuoteStage({
  quote,
  participantName,
  onContinue,
}: QuoteStageProps) {
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [finished, setFinished] = useState<boolean>(Boolean(reduceMotion));
  const [instant, setInstant] = useState<boolean>(Boolean(reduceMotion));

  const tilt = isMobile ? 0 : seededTilt(participantName, 0.5);

  useEffect(() => {
    setFinished(Boolean(reduceMotion));
    setInstant(Boolean(reduceMotion));
  }, [quote.text, reduceMotion]);

  useEffect(() => {
    if (finished || instant) return;
    const totalMs = quote.text.length * CHAR_DURATION_MS + 180;
    const timer = setTimeout(() => setFinished(true), totalMs);
    const tickInterval = setInterval(() => {
      playTypeTick();
    }, 65);
    return () => {
      clearTimeout(timer);
      clearInterval(tickInterval);
    };
  }, [quote.text, finished, instant]);

  const handleAdvance = useCallback(() => {
    if (!finished) {
      playClick();
      setInstant(true);
      setFinished(true);
      return;
    }
    playReveal();
    onContinue();
  }, [finished, onContinue]);

  useEnterKey(handleAdvance, true);

  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={
        reduceMotion
          ? { opacity: 0 }
          : { rotateY: -78, opacity: 0, transformOrigin: "left center" }
      }
      transition={{ duration: 0.28, ease: "easeOut" }}
      onClick={handleAdvance}
      className="mx-auto flex w-full max-w-3xl flex-1 cursor-pointer flex-col items-center justify-center px-3 py-8 select-none sm:px-8"
      style={{ perspective: 1200 }}
    >
      <div
        style={{ transform: `rotate(${tilt}deg)` }}
        className="relative w-full"
      >
        <SketchBox
          seed={`quote-page-${participantName}`}
          edge="cut"
          tape="corners"
          fill="solid-paper"
          paperColor="var(--paper-card)"
          strokeWidth={2}
          className="w-full"
          contentClassName="relative overflow-hidden px-6 py-10 pl-10 sm:px-12 sm:py-14 sm:pl-16"
        >
          {/* Top horizontal spiral rings */}
          <SpiralBinding
            orientation="horizontal"
            count={isMobile ? 9 : 14}
            className="absolute inset-x-0 -top-3"
          />

          {/* Red left margin line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-7 w-[1.5px] bg-[var(--pencil-red)]/45 sm:left-11"
          />

          {/* Notebook ruled lines (subtle) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(47, 111, 214, 0.16) 36px)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="mb-3 font-margin text-2xl text-[var(--text-blue)]">
              {participantName}
            </span>

            <DoodleQuote className="mb-4 h-7 w-9 text-[var(--graphite-soft)]" />

            {/* Screen reader exposes full quote; animated characters are aria-hidden */}
            <blockquote
              aria-label={`"${quote.text}" by ${quote.author}`}
              className="min-h-[6rem] font-sans text-[22px] font-normal leading-[1.45] text-[var(--graphite)] sm:text-[28px]"
            >
              <span aria-hidden="true">
                "
                {instant ? (
                  <span>{quote.text}</span>
                ) : (
                  <TypingText
                    text={quote.text}
                    duration={CHAR_DURATION_MS}
                    delay={60}
                    loop={false}
                  />
                )}
                "
                {/* Hand-drawn pencil caret */}
                <m.span
                  animate={
                    reduceMotion
                      ? undefined
                      : { rotate: [-6, 6, -6], y: [0, -2, 0] }
                  }
                  transition={{ duration: 0.45, repeat: Infinity }}
                  className="ml-1.5 inline-flex align-middle text-[var(--year-accent)]"
                >
                  <DoodlePencil className="h-5 w-5 sm:h-6 sm:w-6" />
                </m.span>
              </span>
            </blockquote>

            {/* Author + hand-drawn underline */}
            <m.div
              initial={{ opacity: 0, y: 6 }}
              animate={finished ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.25 }}
              className="mt-5 inline-flex flex-col items-center"
            >
              <p className="font-display text-xl text-[var(--graphite-soft)] sm:text-2xl">
                {quote.author}
              </p>
              {finished && (
                <SketchLine
                  seed={`author-ul-${participantName}`}
                  color="var(--year-accent)"
                  strokeWidth={2}
                  drawIn
                  className="mt-0.5 h-2 w-36"
                />
              )}
            </m.div>

            {/* Hint / Continue control */}
            <m.div
              initial={{ opacity: 0, y: 8 }}
              animate={finished ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.25, delay: 0.08 }}
              className="mt-8 flex flex-col items-center gap-2"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleAdvance();
                }}
                className="group inline-flex min-h-[44px] items-center gap-2 focus-visible:outline-none"
              >
                {isMobile ? (
                  <SketchBox
                    seed="quote-continue-tab"
                    edge="cut"
                    fill="solid-paper"
                    paperColor="var(--year-accent-soft)"
                    strokeWidth={1.8}
                    contentClassName="flex min-h-[44px] items-center gap-2 px-5 py-2 text-base font-semibold text-[var(--graphite)]"
                  >
                    <span>Continue</span>
                  </SketchBox>
                ) : (
                  <span className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border-2 border-[var(--graphite)]/40 bg-[var(--paper-card-alt)] px-4 py-1.5 font-margin text-2xl text-[var(--text-blue)] underline decoration-dashed underline-offset-4">
                    <span>press Enter</span>
                    <DoodleCurvedArrow variant="down-right" className="h-6 w-7" />
                  </span>
                )}
              </button>
            </m.div>
          </div>
        </SketchBox>
      </div>
    </m.div>
  );
}
