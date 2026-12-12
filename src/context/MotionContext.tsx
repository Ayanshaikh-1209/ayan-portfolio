import { createContext, useContext, useState, ReactNode, useEffect } from "react";

const STORAGE_KEY = "as_portfolio_motion";

type MotionContextType = {
  enabled: boolean;
  toggle: () => void;
};

const MotionContext = createContext<MotionContextType | undefined>(undefined);

export const MotionProvider = ({ children }: { children: ReactNode }) => {
  const getInitialPreference = (): boolean => {
    if (typeof window === "undefined") return true;

    // 1. Check brand-specific persistent storage
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        return stored === "true";
      }
    } catch {
      // Ignore localStorage access restrictions if any
    }

    try {
      return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      return true;
    }
  };

  const [enabled, setEnabled] = useState<boolean>(getInitialPreference);

  const toggle = () => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore localStorage write error
      }
      return next;
    });
  };

  // Sync document attribute whenever enabled changes
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute(
        "data-reduced-motion",
        enabled ? "false" : "true"
      );
    }
  }, [enabled]);

  // Listen to OS-level system preferences when no manual override exists
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handler = (e: MediaQueryListEvent) => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        // Only override if the user has not manually set a preference
        if (stored === null) {
          setEnabled(!e.matches);
        }
      } catch {
        setEnabled(!e.matches);
      }
    };

    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <MotionContext.Provider value={{ enabled, toggle }}>
      {children}
    </MotionContext.Provider>
  );
};

export const useMotion = () => {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useMotion must be used within MotionProvider");
  }
  return ctx;
};
