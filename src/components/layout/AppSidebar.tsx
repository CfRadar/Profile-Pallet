import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SketchCircle, SketchLine, Tape } from "@/components/sketch";
import {
  DoodleCalm,
  DoodleHome,
  DoodlePanelLeft,
  DoodleSoundOff,
  DoodleSoundOn,
} from "@/components/doodles/icons";
import { SpiralBinding } from "@/components/layout/SpiralBinding";
import { SidebarPanelContent } from "@/components/layout/SidebarPanelContent";
import { useCalm } from "@/context/CalmContext";
import { useYear } from "@/context/YearContext";
import { isSoundEnabled, playClick, setSoundEnabled } from "@/lib/sound";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { year } = useYear();
  const { calmMode, toggleCalmMode } = useCalm();
  const [soundOn, setSoundOn] = useState<boolean>(() => isSoundEnabled());

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playClick();
  };

  return (
    <Sidebar
      collapsible="icon"
      className="relative border-r-2 border-[var(--graphite)]/75 bg-[var(--paper-card)] text-[var(--graphite)] paper-shadow"
    >
      <SpiralBinding count={18} />
      {!isCollapsed && <Tape seed="sidebar-top-tape" variant="top" className="-top-2.5" />}

      <SidebarHeader className="flex flex-row items-center justify-between border-b-[1.5px] border-dashed border-[var(--graphite)]/25 px-3 py-2.5 pl-5">
        {!isCollapsed && (
          <div className="min-w-0">
            <span className="block truncate font-display text-xl tracking-tight text-[var(--graphite)]">
              Profile Palette
            </span>
            <SketchLine
              key={year}
              seed={`title-squiggle-${year}`}
              variant="squiggle"
              color="var(--year-accent)"
              strokeWidth={2}
              drawIn
              className="h-2 w-28"
            />
          </div>
        )}

        <div className="flex items-center gap-1">
          {!isCollapsed && (
            <>
              <Tooltip>
                <TooltipTrigger
                  render={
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
                          ? "border-[var(--graphite)] bg-[var(--year-accent-soft)] text-[var(--graphite)]"
                          : "border-transparent bg-[var(--paper-card)] hover:bg-[var(--year-accent-soft)]/45",
                      )}
                    />
                  }
                >
                  <DoodleCalm className="h-5 w-5" />
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  {calmMode ? "Calm mode: On" : "Calm mode: Off"}
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={handleToggleSound}
                      aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}
                      className="min-h-[44px] min-w-[44px] rounded-[4px] text-[var(--graphite)] hover:bg-[var(--year-accent-soft)]/45"
                    />
                  }
                >
                  {soundOn ? (
                    <DoodleSoundOn className="h-5 w-5" />
                  ) : (
                    <DoodleSoundOff className="h-5 w-5 text-[var(--graphite-soft)]" />
                  )}
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  {soundOn ? "Mute sound" : "Enable sound"}
                </TooltipContent>
              </Tooltip>
            </>
          )}

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    playClick();
                    toggleSidebar();
                  }}
                  aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                  className="min-h-[44px] min-w-[44px] rounded-[4px] text-[var(--graphite)] hover:bg-[var(--year-accent-soft)]/45"
                />
              }
            >
              <DoodlePanelLeft collapsed={isCollapsed} className="h-5 w-5" />
            </TooltipTrigger>
            <TooltipContent side="right">
              {isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            </TooltipContent>
          </Tooltip>
        </div>
      </SidebarHeader>

      <SidebarContent className="min-h-0 flex-1 overflow-hidden">
        {isCollapsed ? (
          <div className="flex flex-col items-center gap-3 py-3 pl-1">
            <Tooltip>
              <TooltipTrigger
                render={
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
                      "relative min-h-[44px] min-w-[44px] rounded-[4px] text-[var(--graphite)] hover:bg-[var(--year-accent-soft)]/45",
                    )}
                  />
                }
              >
                {isHome && (
                  <SketchCircle
                    seed="rail-home"
                    color="var(--year-accent)"
                    strokeWidth={2}
                  />
                )}
                <DoodleHome
                  className="h-5 w-5"
                  style={{
                    color: isHome ? "var(--year-accent)" : "var(--graphite)",
                  }}
                />
              </TooltipTrigger>
              <TooltipContent side="right">Home (Podium)</TooltipContent>
            </Tooltip>
          </div>
        ) : (
          <SidebarPanelContent />
        )}
      </SidebarContent>
    </Sidebar>
  );
}
