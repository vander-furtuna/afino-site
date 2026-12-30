"use client";

import { useEffect } from "react";

const STEP_MS = 70;

/**
 * Faz os elementos com `data-reveal` subirem de leve quando aparecem na tela, uma vez só.
 * Só esconde o que ainda está abaixo da tela: sem JavaScript ou com menos movimento, tudo já nasce visível.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (element) => element.getBoundingClientRect().top > innerHeight,
    );
    for (const element of waiting) element.dataset.reveal = "waiting";

    const observer = new IntersectionObserver(
      (entries) => {
        // Os que aparecem juntos entram em sequência.
        entries
          .filter(({ isIntersecting }) => isIntersecting)
          .forEach(({ target }, order) => {
            observer.unobserve(target);
            (target as HTMLElement).dataset.reveal = "";
            target.animate([{ opacity: 0, translate: "0 28px", offset: 0 }], {
              duration: 700,
              delay: Math.min(order, 6) * STEP_MS,
              easing: "cubic-bezier(0.1, 0.9, 0.2, 1)",
              fill: "backwards",
            });
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const element of waiting) observer.observe(element);

    return () => {
      observer.disconnect();
      for (const element of waiting) element.dataset.reveal = "";
    };
  }, []);

  return null;
}
