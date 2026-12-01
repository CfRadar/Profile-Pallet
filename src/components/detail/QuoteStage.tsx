import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Quote as QuoteIcon } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  TypingText,
  TypingTextCursor,
} from "@/components/animate-ui/primitives/texts/typing";
import { useEnterKey } from "@/hooks/useEnterKey";
import { useIsMobile } from "@/hooks/useIsMobile";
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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(8px)", scale: 0.98 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      onClick={handleAdvance}
      className="mx-auto flex w-full max-w-3xl flex-1 cursor-pointer flex-col items-center justify-center px-4 py-12 text-center select-none sm:px-8"
    >
      <span className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {participantName}
      </span>

      <QuoteIcon
        className="mb-5 h-7 w-7 text-primary/60"
        aria-hidden="true"
      />

      {/* Screen reader exposes full quote; animated characters are aria-hidden */}
      <blockquote
        aria-label={`"${quote.text}" by ${quote.author}`}
        className="min-h-[5.5rem] text-xl font-semibold leading-relaxed tracking-tight text-white sm:text-3xl md:text-4xl"
      >
        <span aria-hidden="true">
          “
          {instant ? (
            <span>
              {quote.text}
              <span className="ml-1 inline-block h-[1em] w-0.5 align-middle bg-primary animate-pulse" />
            </span>
          ) : (
            <TypingText
              text={quote.text}
              duration={CHAR_DURATION_MS}
              delay={60}
              loop={false}
            >
              <TypingTextCursor className="ml-1 inline-block h-[0.95em] w-0.5 align-middle bg-primary" />
            </TypingText>
          )}
          ”
        </span>
      </blockquote>

      <m.p
        initial={{ opacity: 0, y: 6 }}
        animate={finished ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
        transition={{ duration: 0.25 }}
        className="mt-5 text-sm font-medium text-muted-foreground sm:text-base"
      >
        - {quote.author}
      </m.p>

      <m.div
        initial={{ opacity: 0, y: 8 }}
        animate={finished ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.25, delay: 0.08 }}
        className="mt-10 flex flex-col items-center gap-3"
      >
        <Button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleAdvance();
          }}
          className="min-h-[44px] gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90"
        >
          <span>{isMobile ? "Continue" : "Press Enter to continue"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>

        <span className="text-xs text-muted-foreground/80">
          {finished
            ? "Tap anywhere or press Enter"
            : "Tap or press Enter to skip typing"}
        </span>
      </m.div>
    </m.div>
  );
}
