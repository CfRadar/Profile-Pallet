import firstYearRaw from "@/data/1st_year_ranking.json";
import secondYearRaw from "@/data/2nd_year_ranking.json";
import thirdYearRaw from "@/data/3rd_year_ranking.json";
import { ANURAG_QUOTE, QUOTES, type Quote } from "@/data/quotes";
import type { Profile, ProfileRecord, YearKey } from "@/types/profile";

function slugifyRollNumber(rollNumber: string, fallback: string): string {
  const cleaned = rollNumber
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || fallback;
}

function buildRecords(
  rawList: Profile[],
  startQuoteIndex: number,
  seenIds: Set<string>,
): ProfileRecord[] {
  return rawList.map((profile, idx) => {
    const baseId = slugifyRollNumber(profile.roll_number, `${profile.year}-${profile.rank}`);
    let id = baseId;
    let suffix = 2;
    while (seenIds.has(id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    seenIds.add(id);

    return {
      ...profile,
      id,
      quoteIndex: (startQuoteIndex + idx) % QUOTES.length,
    };
  });
}

const seenIds = new Set<string>();
const firstYearList = buildRecords(firstYearRaw as Profile[], 0, seenIds);
const secondYearList = buildRecords(secondYearRaw as Profile[], firstYearList.length, seenIds);
const thirdYearList = buildRecords(
  thirdYearRaw as Profile[],
  firstYearList.length + secondYearList.length,
  seenIds,
);

export const PROFILES_BY_YEAR: Record<YearKey, ProfileRecord[]> = {
  "1st": firstYearList,
  "2nd": secondYearList,
  "3rd": thirdYearList,
};

export const ALL_PROFILES: ProfileRecord[] = [
  ...firstYearList,
  ...secondYearList,
  ...thirdYearList,
];

export function getProfilesByYear(year: YearKey): ProfileRecord[] {
  return PROFILES_BY_YEAR[year];
}

export function getTopThreeByYear(year: YearKey): ProfileRecord[] {
  return PROFILES_BY_YEAR[year].slice(0, 3);
}

export function getProfileById(year: YearKey, id: string): ProfileRecord | undefined {
  return PROFILES_BY_YEAR[year].find((p) => p.id === id);
}

export function getAdjacentProfiles(
  year: YearKey,
  id: string,
): { prev: ProfileRecord | null; next: ProfileRecord | null } {
  const list = PROFILES_BY_YEAR[year];
  const index = list.findIndex((p) => p.id === id);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
  };
}

export function filterProfiles(list: ProfileRecord[], query: string): ProfileRecord[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.roll_number.toLowerCase().includes(q) ||
      p.branch.toLowerCase().includes(q) ||
      p.vertical.toLowerCase().includes(q),
  );
}

export function getProfileQuote(profile: ProfileRecord): Quote {
  if (profile.id === "24t5111") {
    return ANURAG_QUOTE;
  }
  return QUOTES[profile.quoteIndex];
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
