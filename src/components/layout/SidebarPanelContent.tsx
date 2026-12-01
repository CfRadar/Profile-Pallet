import { useMemo, useState } from "react";
import { Home } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { YearSwitcher } from "@/components/list/YearSwitcher";
import { SearchBox } from "@/components/list/SearchBox";
import { ProfileList } from "@/components/list/ProfileList";
import { useYear } from "@/context/YearContext";
import { useDebounce } from "@/hooks/useDebounce";
import { filterProfiles, getProfilesByYear } from "@/data/profiles";
import { playClick } from "@/lib/sound";
import { cn } from "@/lib/utils";
import type { ProfileRecord } from "@/types/profile";

interface SidebarPanelContentProps {
  onNavigate?: () => void;
}

export function SidebarPanelContent({ onNavigate }: SidebarPanelContentProps) {
  const { year, setYear } = useYear();
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 120);
  const navigate = useNavigate();
  const location = useLocation();
  const { id: activeId } = useParams<{ id: string }>();

  const isHome = location.pathname === "/";

  const yearProfiles = useMemo(() => getProfilesByYear(year), [year]);
  const filtered = useMemo(
    () => filterProfiles(yearProfiles, debouncedSearch),
    [yearProfiles, debouncedSearch],
  );

  const handleHome = () => {
    playClick();
    navigate("/");
    onNavigate?.();
  };

  const handleSelectProfile = (profile: ProfileRecord) => {
    playClick();
    navigate(`/profile/${profile.year}/${profile.id}`);
    onNavigate?.();
  };

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 p-3">
      <Button
        type="button"
        variant={isHome ? "default" : "secondary"}
        onClick={handleHome}
        className={cn(
          "min-h-[44px] w-full justify-start gap-2.5 rounded-xl font-medium",
          isHome
            ? "bg-primary text-primary-foreground shadow-sm"
            : "border border-white/10 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08]",
        )}
      >
        <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Home (Podium)</span>
      </Button>

      <YearSwitcher year={year} onChange={setYear} />

      <SearchBox value={search} onChange={setSearch} />

      <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
        <span>{year} Year Ranking</span>
        <span className="tabular-nums">
          {filtered.length} / {yearProfiles.length}
        </span>
      </div>

      <Separator className="bg-white/10" />

      <ProfileList
        year={year}
        profiles={filtered}
        activeId={activeId}
        onSelect={handleSelectProfile}
      />
    </div>
  );
}
