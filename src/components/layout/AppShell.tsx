import { useState, type CSSProperties, type ReactNode } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { AnimatedBackground } from "@/components/layout/AnimatedBackground";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileTopBar } from "@/components/layout/MobileTopBar";
import { SidebarPanelContent } from "@/components/layout/SidebarPanelContent";

const SIDEBAR_STORAGE_KEY = "profile-wars-sidebar-open";

export function AppShell({
  children,
}: {
  children: (openMobileDrawer: () => void) => ReactNode;
}) {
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
      <AnimatedBackground />

      <div className="relative z-10 flex min-h-[100dvh] w-full">
        <nav aria-label="Participant rankings sidebar" className="hidden md:block">
          <AppSidebar />
        </nav>

        <MobileTopBar onOpenDrawer={() => setDrawerOpen(true)} />

        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SheetContent
            side="left"
            className="flex h-[100dvh] w-[min(88vw,340px)] flex-col border-r border-white/10 bg-[#080a12]/95 p-0 backdrop-blur-xl"
          >
            <SheetHeader className="shrink-0 border-b border-white/10 px-4 py-3 text-left">
              <SheetTitle className="text-sm font-semibold text-zinc-100">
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
          <main className="relative flex min-h-[100dvh] w-full flex-1 flex-col">
            {children(() => setDrawerOpen(true))}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
