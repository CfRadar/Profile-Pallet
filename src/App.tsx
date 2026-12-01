import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LazyMotion, domAnimation } from "motion/react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";
import { YearProvider } from "@/context/YearContext";
import { AppShell } from "@/components/layout/AppShell";
import { HomePage } from "@/pages/HomePage";

const LazyProfilePage = lazy(() =>
  import("@/pages/ProfilePage").then((m) => ({ default: m.ProfilePage })),
);

function ProfileLoadingSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 p-4 sm:p-8">
      <Skeleton className="h-24 w-full rounded-2xl bg-white/[0.06]" />
      <Skeleton className="h-44 w-full rounded-2xl bg-white/[0.06]" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Skeleton className="h-32 w-full rounded-2xl bg-white/[0.06]" />
        <Skeleton className="h-32 w-full rounded-2xl bg-white/[0.06]" />
      </div>
    </div>
  );
}

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <TooltipProvider>
        <YearProvider>
          <BrowserRouter>
            <AppShell>
              {(openMobileDrawer) => (
                <Routes>
                  <Route
                    path="/"
                    element={<HomePage onOpenMobileDrawer={openMobileDrawer} />}
                  />
                  <Route
                    path="/profile/:year/:id"
                    element={
                      <Suspense fallback={<ProfileLoadingSkeleton />}>
                        <LazyProfilePage />
                      </Suspense>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              )}
            </AppShell>
          </BrowserRouter>
        </YearProvider>
      </TooltipProvider>
    </LazyMotion>
  );
}

export default App;
