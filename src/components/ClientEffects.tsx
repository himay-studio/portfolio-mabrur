"use client";

/* R4: scroll reveal for every page. Content stays visible when JS is off, because .reveal only hides
   once the .js class lands on <html>. Respects prefers-reduced-motion.

   A MutationObserver watches for .reveal nodes added AFTER the initial pass
   (deep-link results, async state changes, form submissions, etc). Without it,
   those late .reveal elements never get observed and stay at opacity 0, which is
   exactly the HIM-169 defect. The observer makes reveal work for dynamically
   inserted content too, not just the initial DOM. (Cloned from portfolio-kilau
   post-HIM-169, NOT MilkyBreeze.) */

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealAll = () => {
      document.querySelectorAll<HTMLElement>(".reveal:not(.in)").forEach((n) => n.classList.add("in"));
    };

    if (reduce) {
      revealAll();
      const mo = new MutationObserver(revealAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    /* reveal immediately if already on screen, otherwise watch for scroll-in */
    const observe = (node: HTMLElement) => {
      if (node.getBoundingClientRect().top < window.innerHeight) node.classList.add("in");
      else io.observe(node);
    };

    /* check a node and its subtree for un-revealed .reveal elements */
    const check = (el: HTMLElement) => {
      if (el.classList?.contains("reveal") && !el.classList.contains("in")) observe(el);
      el.querySelectorAll<HTMLElement>(".reveal:not(.in)").forEach(observe);
    };

    /* initial pass: anything present at mount */
    check(document.body);

    /* late pass: .reveal nodes inserted after mount */
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1) check(node as HTMLElement);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
