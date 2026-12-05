import { useEffect } from "react";
import { hasFinePointer, prefersReducedMotion } from "./motion";

const TILT_DEGREES = 9;
const MAGNET_PULL = 0.22;

const reset = (el) => {
  ["--rx", "--ry"].forEach((prop) => el.style.removeProperty(prop));
  el.style.removeProperty("translate");
};

/**
 * One delegated listener for all cursor effects. Elements opt in with
 * data-fx="spot" (light follows cursor), "tilt" (3D lean) or "magnet"
 * (pulls towards cursor). All of them receive --mx / --my.
 */
export const usePointerFx = () => {
  useEffect(() => {
    if (!hasFinePointer()) return;
    const still = prefersReducedMotion();
    let current = null;

    const onMove = (e) => {
      const el = e.target.closest?.("[data-fx]") ?? null;
      if (current && current !== el) reset(current);
      current = el;
      if (!el) return;

      const box = el.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (still) return;

      const dx = x / box.width - 0.5;
      const dy = y / box.height - 0.5;
      if (el.dataset.fx === "tilt") {
        el.style.setProperty("--rx", `${-dy * TILT_DEGREES}deg`);
        el.style.setProperty("--ry", `${dx * TILT_DEGREES}deg`);
      } else if (el.dataset.fx === "magnet") {
        el.style.translate = `${dx * box.width * MAGNET_PULL}px ${dy * box.height * MAGNET_PULL}px`;
      }
    };
    const onLeave = () => {
      if (current) reset(current);
      current = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, []);
};
