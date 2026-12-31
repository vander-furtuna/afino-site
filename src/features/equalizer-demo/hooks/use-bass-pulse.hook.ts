"use client";

import { useReducedMotion } from "motion/react";
import { useEffect } from "react";

/** A batida é medida contra o pico recente, que cai aos poucos: funciona em música baixa ou alta. */
const PEAK_DECAY = 0.998;

/** Enquanto a música toca, passa a força do grave (0 a 1) para os elementos com `data-pulse`, na variável `--pulse`. */
export function useBassPulse(playing: boolean, readBass: () => number) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const targets = document.querySelectorAll<HTMLElement>("[data-pulse]");
    let peak = 1e-4;
    let level = 0;
    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      // Conta em quadros de 60 Hz, para o ritmo ser o mesmo em qualquer tela.
      const frames = Math.min(Math.max(now - last, 0) / 16.7, 6);
      last = now;
      // Sobe depressa e desce devagar, para pulsar sem piscar.
      const amplitude = readBass();
      peak = Math.max(amplitude, peak * PEAK_DECAY ** frames, 1e-4);
      const beat = (amplitude / peak) ** 2;
      level += (beat - level) * (1 - (beat > level ? 0.75 : 0.94) ** frames);
      for (const target of targets) target.style.setProperty("--pulse", level.toFixed(3));
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      for (const target of targets) target.style.removeProperty("--pulse");
    };
  }, [playing, reducedMotion, readBass]);
}
