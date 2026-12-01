import { ListOrdered } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Podium } from "@/components/podium/Podium";
import { useYear } from "@/context/YearContext";
import { getTopThreeByYear } from "@/data/profiles";
import { playClick } from "@/lib/sound";

interface HomePageProps {
  onOpenMobileDrawer: () => void;
}

export function HomePage({ onOpenMobileDrawer }: HomePageProps) {
  const { year } = useYear();
  const navigate = useNavigate();
  const topThree = getTopThreeByYear(year);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-6 px-3 py-6 md:justify-between md:gap-0 sm:px-6 sm:py-10">
      {/* Top Banner */}
      <div className="flex flex-col items-center text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
          Profile Palette
        </h1>

        <AnimatePresence mode="wait">
          <m.p
            key={year}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="mt-1.5 text-sm font-medium text-muted-foreground sm:mt-2 sm:text-base"
          >
            Top 3 ({year} Year)
          </m.p>
        </AnimatePresence>
      </div>

      {/* Podium */}
      <div className="my-2 flex w-full items-end justify-center md:my-8 md:flex-1">
        <Podium
          year={year}
          topThree={topThree}
          onSelect={(p) => {
            playClick();
            navigate(`/profile/${p.year}/${p.id}`);
          }}
        />
      </div>

      {/* Mobile CTA to open full ranking drawer */}
      <div className="flex w-full flex-col items-center gap-3 md:hidden">
        <Button
          type="button"
          onClick={() => {
            playClick();
            onOpenMobileDrawer();
          }}
          className="min-h-[44px] w-full max-w-xs gap-2 rounded-xl border border-white/15 bg-white/[0.07] text-sm font-semibold text-white hover:bg-white/[0.12]"
          variant="secondary"
        >
          <ListOrdered className="h-4 w-4" aria-hidden="true" />
          <span>View full ranking</span>
        </Button>
      </div>
    </div>
  );
}
