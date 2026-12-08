// Swarmline.jsx
// Integrates the upstream autonomous screen-reconstruction engine (swarm-rebuild/swarm.js)
// into the React portfolio with idempotent lifecycle management, React StrictMode safety,
// and respects MotionContext & prefers-reduced-motion.

import { useEffect, useRef } from "react";
import { useMotion } from "../context/MotionContext";

// Script load state singleton to avoid race conditions
let scriptLoadPromise = null;

function loadSwarmScript() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.__swarmRebuild) return Promise.resolve();

  if (!scriptLoadPromise) {
    scriptLoadPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[src="/swarm-rebuild/swarm.js"]');
      if (existing) {
        if (window.__swarmRebuild) {
          resolve();
          return;
        }
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", (e) => reject(e), { once: true });
        return;
      }

      const script = document.createElement("script");
      script.src = "/swarm-rebuild/swarm.js";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = (e) => reject(e);
      document.body.appendChild(script);
    });
  }

  return scriptLoadPromise;
}

export const Swarmline = () => {
  const { enabled } = useMotion();
  const isMountedRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    let cancelled = false;

    // Check system preference
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!enabled || prefersReducedMotion) {
      // If motion is disabled, ensure engine is stopped
      if (window.__swarmRebuild?.app) {
        window.__swarmRebuild.stop(false);
      }
      return () => {
        isMountedRef.current = false;
      };
    }

    // Motion is enabled: load script safely and start engine
    loadSwarmScript()
      .then(() => {
        if (cancelled || !isMountedRef.current) return;
        if (!window.__swarmRebuild) return;

        // If not already running, start it
        if (!window.__swarmRebuild.app) {
          window.__swarmRebuild.start();
        }
      })
      .catch((err) => {
        console.warn("[Swarmline] Failed to load swarm engine script:", err);
      });

    return () => {
      cancelled = true;
      isMountedRef.current = false;
      // When unmounting or when enabled turns false: stop cleanly
      if (window.__swarmRebuild?.app) {
        window.__swarmRebuild.stop(false);
      }
    };
  }, [enabled]);

  return null;
};

export default Swarmline;
