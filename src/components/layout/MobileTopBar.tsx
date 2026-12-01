import { useState } from "react";
import { Home, Menu, Volume2, VolumeX } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { isSoundEnabled, playClick, setSoundEnabled } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface MobileTopBarProps {
  onOpenDrawer: () => void;
}

export function MobileTopBar({ onOpenDrawer }: MobileTopBarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playClick();
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#080a12]/90 px-3 py-2 backdrop-blur-xl md:hidden"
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
          className="min-h-[44px] min-w-[44px] rounded-xl text-zinc-200 hover:bg-white/[0.08]"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <span className="text-sm font-semibold tracking-tight text-zinc-100">
          Profile Palette
        </span>
      </div>

      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleToggleSound}
          aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}
          className="min-h-[44px] min-w-[44px] rounded-xl text-zinc-200 hover:bg-white/[0.08]"
        >
          {soundOn ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4 text-muted-foreground" />
          )}
        </Button>

        <Button
          type="button"
          variant={isHome ? "default" : "ghost"}
          size="icon"
          onClick={() => {
            playClick();
            navigate("/");
          }}
          aria-label="Home (Podium)"
          className={cn(
            "min-h-[44px] min-w-[44px] rounded-xl",
            isHome
              ? "bg-primary text-primary-foreground"
              : "text-zinc-200 hover:bg-white/[0.08]",
          )}
        >
          <Home className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
