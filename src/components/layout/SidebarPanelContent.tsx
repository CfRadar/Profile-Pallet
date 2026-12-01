import { useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Highlighter, SketchCircle, SketchLine } from "@/components/sketch";
import { DoodleHome } from "@/components/doodles/icons";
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
    <div
      className="flex h-full min-h-0 flex-col gap-3 p-3 pl-5"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(47, 111, 214, 0.06) 32px)",
      }}
    >
      <Button
        type="button"
        variant="ghost"
        onClick={handleHome}
        className={cn(
          "relative min-h-[44px] w-full justify-start gap-2.5 rounded-[4px] border-2 border-[var(--graphite)] bg-[var(--paper-card)] px-3 text-[18px] font-normal text-[var(--graphite)] hover:bg-[var(--year-accent-soft)]/50",
          isHome && "bg-[var(--year-accent-soft)]",
        )}
      >
        {isHome && (
          <SketchCircle
            seed="home-btn-circle"
            color="var(--year-accent)"
            strokeWidth={2}
          />
        )}
        <DoodleHome
          className="h-5 w-5 shrink-0"
          style={{ color: isHome ? "var(--year-accent)" : "var(--graphite)" }}
        />
        {isHome ? (
          <Highlighter color="var(--highlighter)">Home (Podium)</Highlighter>
        ) : (
          <span>Home (Podium)</span>
        )}
      </Button>

      <YearSwitcher year={year} onChange={setYear} />

      <SearchBox value={search} onChange={setSearch} />

      <div className="flex items-center justify-between px-1 font-body text-[14px] text-[var(--graphite-soft)]">
        <span>{year} year list</span>
        <span className="tabular-nums font-bold">
          {filtered.length} / {yearProfiles.length}
        </span>
      </div>

      <SketchLine
        seed="sidebar-divider"
        color="rgba(37, 43, 39, 0.35)"
        strokeWidth={1.4}
        className="h-2 shrink-0"
      />

      <ProfileList
        year={year}
        profiles={filtered}
        activeId={activeId}
        onSelect={handleSelectProfile}
      />
    </div>
  );
}
