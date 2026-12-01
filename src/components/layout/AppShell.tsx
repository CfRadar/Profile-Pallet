import { useState, type CSSProperties, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { PencilFilter } from "@/components/sketch";
import { Margin } from "@/components/doodles/Margin";
import { PencilCursor } from "@/components/fx/PencilCursor";
import { TapMarks } from "@/components/fx/TapMarks";
import { AnimatedBackground } from "@/components/layout/AnimatedBackground";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileTopBar } from "@/components/layout/MobileTopBar";
import { SidebarPanelContent } from "@/components/layout/SidebarPanelContent";
import { SpiralBinding } from "@/components/layout/SpiralBinding";
import { useCalm } from "@/context/CalmContext";
import { useYear } from "@/context/YearContext";

const SIDEBAR_STORAGE_KEY = "profile-wars-sidebar-open";

export function AppShell({
  children,
}: {
  children: (openMobileDrawer: () => void) => ReactNode;
}) {
  const { year } = useYear();
  const { calmMode } = useCalm();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSidebarChange = (open: boolean) => {
    setSidebarOpen(open);
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, String(open));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <SidebarProvider
      open={sidebarOpen}
      onOpenChange={handleSidebarChange}
      style={
        {
          "--sidebar-width": "320px",
          "--sidebar-width-icon": "64px",
        } as CSSProperties
      }
      className="relative min-h-[100dvh] w-full overflow-x-hidden bg-transparent"
    >
      <PencilFilter />
      <AnimatedBackground calmMode={calmMode} />
      <Margin year={year} routeKey={location.pathname} calmMode={calmMode} />
      <PencilCursor calmMode={calmMode} />
      <TapMarks />

      <div className="relative z-10 flex min-h-[100dvh] w-full">
        <nav aria-label="Participant rankings sidebar" className="hidden md:block">
          <AppSidebar />
        </nav>

        <MobileTopBar onOpenDrawer={() => setDrawerOpen(true)} />

        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SheetContent
            side="left"
            className="relative flex h-[100dvh] w-[min(88vw,340px)] flex-col border-r-2 border-[var(--graphite)] bg-[var(--paper-card)] p-0 text-[var(--graphite)]"
          >
            <SpiralBinding count={15} />
            <SheetHeader className="shrink-0 border-b-[1.5px] border-dashed border-[var(--graphite)]/25 px-4 py-3 pl-6 text-left">
              <SheetTitle className="font-display text-xl text-[var(--graphite)]">
                Profile Palette
              </SheetTitle>
              <SheetDescription className="sr-only">
                Filter and select participants by year
              </SheetDescription>
            </SheetHeader>
            <div className="min-h-0 flex-1 overflow-hidden">
              <SidebarPanelContent onNavigate={() => setDrawerOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>

        <SidebarInset className="min-w-0 flex-1 bg-transparent pt-16 md:pt-0">
          <div className="relative flex min-h-[100dvh] w-full flex-1 flex-col">
            {children(() => setDrawerOpen(true))}
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
