import { useState } from "react";
import {
  Home,
  PanelLeftClose,
  PanelLeftOpen,
  Volume2,
  VolumeX,
} from "lucide-react";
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
import { SidebarPanelContent } from "@/components/layout/SidebarPanelContent";
import { isSoundEnabled, playClick, setSoundEnabled } from "@/lib/sound";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";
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
    <Sidebar
      collapsible="icon"
      className="border-r border-white/10 bg-[#080a12]/90 backdrop-blur-xl"
    >
      <SidebarHeader className="flex flex-row items-center justify-between border-b border-white/10 px-3 py-2.5">
        {!isCollapsed && (
          <span className="truncate text-sm font-semibold tracking-tight text-zinc-100">
            Profile Palette
          </span>
        )}
        <div className="flex items-center gap-1">
          {!isCollapsed && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={handleToggleSound}
                    aria-label={soundOn ? "Mute sound effects" : "Enable sound effects"}
                    className="min-h-[44px] min-w-[44px] rounded-xl text-zinc-300 hover:bg-white/[0.08] hover:text-white"
                  />
                }
              >
                {soundOn ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4 text-muted-foreground" />
                )}
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {soundOn ? "Mute sound" : "Enable sound"}
              </TooltipContent>
            </Tooltip>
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
                  className="min-h-[44px] min-w-[44px] rounded-xl text-zinc-300 hover:bg-white/[0.08] hover:text-white"
                />
              }
            >
              {isCollapsed ? (
                <PanelLeftOpen className="h-5 w-5" />
              ) : (
                <PanelLeftClose className="h-5 w-5" />
              )}
            </TooltipTrigger>
            <TooltipContent side="right">
              {isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            </TooltipContent>
          </Tooltip>
        </div>
      </SidebarHeader>

      <SidebarContent className="min-h-0 flex-1 overflow-hidden">
        {isCollapsed ? (
          <div className="flex flex-col items-center gap-3 py-3">
            <Tooltip>
              <TooltipTrigger
                render={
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
                        : "text-zinc-300 hover:bg-white/[0.08] hover:text-white",
                    )}
                  />
                }
              >
                <Home className="h-5 w-5" />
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
