import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SketchLine } from "@/components/sketch";
import { DoodleClose, DoodleSearch } from "@/components/doodles/icons";

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBox({ value, onChange }: SearchBoxProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative pb-1">
      <div className="relative flex items-center">
        <DoodleSearch
          className="pointer-events-none absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--graphite-soft)]"
        />
        <Input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search name, roll, branch..."
          aria-label="Search participants by name, roll number, branch, or vertical"
          className="min-h-[44px] rounded-none border-0 bg-transparent pl-8 pr-10 text-base text-[var(--graphite)] shadow-none placeholder:font-margin placeholder:text-xl placeholder:text-[var(--graphite-soft)]/80 focus-visible:ring-0"
        />
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="absolute right-0 top-1/2 h-9 w-9 -translate-y-1/2 text-[var(--graphite-soft)] hover:bg-transparent hover:text-[var(--graphite)]"
          >
            <DoodleClose className="h-4 w-4" />
          </Button>
        )}
      </div>
      <SketchLine
        seed="search-underline"
        color={focused ? "var(--year-accent)" : "var(--graphite-soft)"}
        strokeWidth={focused ? 2.6 : 1.6}
        className="h-2.5"
      />
    </div>
  );
}
