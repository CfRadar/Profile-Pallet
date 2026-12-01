import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

const CALM_STORAGE_KEY = "profile-wars-calm-mode";

function getDefaultCalmMode(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const saved = localStorage.getItem(CALM_STORAGE_KEY);
    if (saved !== null) return saved === "true";
  } catch {
    // Ignore storage errors
  }
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const mem = (navigator as { deviceMemory?: number }).deviceMemory;
  const lowMem = typeof mem === "number" && mem <= 2;
  return prefersReduced || lowMem;
}

interface CalmContextValue {
  calmMode: boolean;
  toggleCalmMode: () => void;
}

const CalmContext = createContext<CalmContextValue | undefined>(undefined);

export function CalmProvider({ children }: { children: ReactNode }) {
  const [calmMode, setCalmMode] = useState<boolean>(getDefaultCalmMode);

  const toggleCalmMode = () => {
    setCalmMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(CALM_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <CalmContext.Provider value={{ calmMode, toggleCalmMode }}>
      {children}
    </CalmContext.Provider>
  );
}

export function useCalm(): CalmContextValue {
  const ctx = useContext(CalmContext);
  if (!ctx) {
    throw new Error("useCalm must be used within a CalmProvider");
  }
  return ctx;
}
