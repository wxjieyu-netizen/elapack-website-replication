import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function revealElement(el: Element) {
  el.classList.add("is-visible");
  // A re-render that changes an element's className rewrites the
  // whole attribute and drops the class above, which would leave the
  // element stuck on `.reveal { opacity: 0 }` forever. The data
  // attribute is never managed by React, so it survives.
  el.setAttribute("data-revealed", "");
}

export function useScrollReveal() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(".reveal"));

    const revealVisibleOrPassed = () => {
      const cutoff = window.innerHeight * 1.15;
      elements.forEach((el) => {
        if (el.hasAttribute("data-revealed")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= cutoff) {
          revealElement(el);
        }
      });
    };

    // Reveal above-the-fold and already-scrolled elements synchronously on mount
    revealVisibleOrPassed();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "200px 0px 120px 0px" }
    );

    elements.forEach((el) => {
      if (!el.hasAttribute("data-revealed")) {
        observer.observe(el);
      }
    });

    // Fallback for jump-scrolls (e.g. anchor links or programmatic scrollTo)
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealVisibleOrPassed);
    };
  }, [pathname, search]);
}
