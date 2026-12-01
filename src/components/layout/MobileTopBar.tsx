import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DoodleCalm,
  DoodleHome,
  DoodleMenu,
  DoodleSoundOff,
  DoodleSoundOn,
} from "@/components/doodles/icons";
import { useCalm } from "@/context/CalmContext";
import { isSoundEnabled, playClick, setSoundEnabled } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface MobileTopBarProps {
  onOpenDrawer: () => void;
}

export function MobileTopBar({ onOpenDrawer }: MobileTopBarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { calmMode, toggleCalmMode } = useCalm();
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playClick();
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-[var(--paper-card)] px-3 py-2 text-[var(--graphite)] md:hidden"
      style={{ paddingTop: "max(0.5rem, env(safe-area-inset-top))" }}
    >
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => {
            playClick();
            onOpenDrawer();
          }}
          aria-label="Open ranking menu"
          className="min-h-[44px] min-w-[44px] rounded-[4px] text-[var(--graphite)] hover:bg-[var(--year-accent-soft)]/45"
        >
          <DoodleMenu className="h-5 w-5" />
        </Button>
        <span className="font-display text-xl tracking-tight text-[var(--graphite)]">
          Profile Palette
        </span>
      </div>

      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => {
            playClick();
            toggleCalmMode();
          }}
          aria-label={calmMode ? "Disable Calm mode" : "Enable Calm mode"}
          aria-pressed={calmMode}
          className={cn(
            "min-h-[44px] min-w-[44px] rounded-[4px] border-2 text-[var(--graphite)] transition-colors",
            calmMode
              ? "border-[var(--graphite)] bg-[var(--year-accent-soft)]"
              : "border-transparent bg-[var(--paper-card)] hover:bg-[var(--year-accent-soft)]/45",
          )}
        >
          <DoodleCalm className="h-5 w-5" />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleToggleSound}
          aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}
          className="min-h-[44px] min-w-[44px] rounded-[4px] text-[var(--graphite)] hover:bg-[var(--year-accent-soft)]/45"
        >
          {soundOn ? (
            <DoodleSoundOn className="h-5 w-5" />
          ) : (
            <DoodleSoundOff className="h-5 w-5 text-[var(--graphite-soft)]" />
          )}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => {
            playClick();
            navigate("/");
          }}
          aria-label="Home (Podium)"
          className={cn(
            "relative min-h-[44px] min-w-[44px] rounded-[4px] border-2 text-[var(--graphite)] transition-colors",
            isHome
              ? "border-[var(--year-accent)] bg-[var(--year-accent-soft)]"
              : "border-transparent bg-[var(--paper-card)] hover:bg-[var(--year-accent-soft)]/45",
          )}
        >
          <DoodleHome
            className="h-5 w-5"
            style={{ color: isHome ? "var(--year-accent)" : "var(--graphite)" }}
          />
        </Button>
      </div>

      {/* Torn paper bottom edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 10"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-2 h-2.5 w-full"
      >
        <path
          d="M0,0 L400,0 L400,5 L382,3 L366,7 L348,4 L330,8 L312,3 L294,7 L276,4 L258,8 L240,3 L222,7 L204,4 L186,8 L168,3 L150,7 L132,4 L114,8 L96,3 L78,7 L60,4 L42,8 L24,3 L8,6 L0,4 Z"
          fill="var(--paper-card)"
        />
        <path
          d="M0,4 L8,6 L24,3 L42,8 L60,4 L78,7 L96,3 L114,8 L132,4 L150,7 L168,3 L186,8 L204,4 L222,7 L240,3 L258,8 L276,4 L294,7 L312,3 L330,8 L348,4 L366,7 L382,3 L400,5"
          fill="none"
          stroke="var(--graphite)"
          strokeWidth="1.4"
        />
      </svg>
    </header>
  );
}
