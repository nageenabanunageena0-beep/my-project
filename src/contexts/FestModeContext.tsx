import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type FestMode = "pre-fest" | "live";

const FestModeContext = createContext<{
  mode: FestMode;
  setMode: (m: FestMode) => void;
  toggle: () => void;
  isLive: boolean;
  isPreFest: boolean;
}>({
  mode: "pre-fest",
  setMode: () => {},
  toggle: () => {},
  isLive: false,
  isPreFest: true,
});

const STORAGE_KEY = "festos:mode";

export const FestModeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setModeState] = useState<FestMode>(() => {
    if (typeof window === "undefined") return "pre-fest";
    return (localStorage.getItem(STORAGE_KEY) as FestMode) || "pre-fest";
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      /* ignore */
    }
  }, [mode]);

  const setMode = (m: FestMode) => setModeState(m);
  const toggle = () => setModeState((m) => (m === "pre-fest" ? "live" : "pre-fest"));

  return (
    <FestModeContext.Provider
      value={{ mode, setMode, toggle, isLive: mode === "live", isPreFest: mode === "pre-fest" }}
    >
      {children}
    </FestModeContext.Provider>
  );
};

export const useFestMode = () => useContext(FestModeContext);
