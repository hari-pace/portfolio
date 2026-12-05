import { useLayoutEffect } from "react";
import { prefersReducedMotion } from "./motion";

/**
 * Animates every `[data-reveal]` element in the first time it scrolls into view.
 * Content is only hidden once this has run, so it can never be stuck invisible.
 */
export const useReveal = () => {
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.setAttribute("data-shown", "");
          observer.unobserve(target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    root.setAttribute("data-motion", "");
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      root.removeAttribute("data-motion");
    };
  }, []);
};
