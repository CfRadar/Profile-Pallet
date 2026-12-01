import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { YearKey } from "@/types/profile";

interface YearContextValue {
  year: YearKey;
  setYear: (year: YearKey) => void;
}

const YearContext = createContext<YearContextValue | undefined>(undefined);

export function YearProvider({ children }: { children: ReactNode }) {
  const [year, setYear] = useState<YearKey>("1st");

  useEffect(() => {
    document.documentElement.setAttribute("data-year", year);
  }, [year]);

  return (
    <YearContext.Provider value={{ year, setYear }}>
      {children}
    </YearContext.Provider>
  );
}

export function useYear(): YearContextValue {
  const ctx = useContext(YearContext);
  if (!ctx) {
    throw new Error("useYear must be used within a YearProvider");
  }
  return ctx;
}
