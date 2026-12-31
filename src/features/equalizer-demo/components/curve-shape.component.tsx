"use client";

import { animate, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

const WIDTH = 1000;
const RANGE_DB = 18;

/** Altura de um nível no desenho: 0 no alto (+18 dB) e 1 embaixo (−18 dB). */
export const yOf = (db: number) => (1 - Math.max(-RANGE_DB, Math.min(RANGE_DB, db)) / RANGE_DB) / 2;

function linePath(levels: readonly number[], height: number): string {
  const step = WIDTH / (levels.length - 1);
  return `M${levels.map((db, i) => `${(i * step).toFixed(1)} ${(yOf(db) * height).toFixed(1)}`).join("L")}`;
}

interface CurveShapeProps {
  /** Alturas em dB, de 20 Hz a 20 kHz na escala do ouvido. */
  levels: readonly number[];
  height: number;
  /** Até onde a área desce. */
  areaBottom: number;
  /** Preenchimento da área: por igual ou sumindo para baixo. */
  areaFill: "even" | "fading";
  /** Duração da passagem de uma curva para outra. */
  seconds?: number;
  children?: ReactNode;
}

/** A linha e a área da curva, com o degradê do Afino. Ocupa todo o elemento pai, que precisa ser posicionado. */
export function CurveShape({ levels, height, areaBottom, areaFill, seconds = 0.3, children }: CurveShapeProps) {
  const id = useId();
  const line = useRef<SVGPathElement>(null);
  const area = useRef<SVGPathElement>(null);
  const shown = useRef(levels);
  const reducedMotion = useReducedMotion();
  // O React desenha só a primeira curva. As seguintes são escritas direto no SVG, quadro a quadro.
  const [firstPath] = useState(() => linePath(levels, height));
  const areaEnd = `L${WIDTH} ${areaBottom}L0 ${areaBottom}Z`;

  useEffect(() => {
    const from = shown.current;
    const draw = (progress: number) => {
      const now = levels.map((to, i) => (from[i] ?? 0) + (to - (from[i] ?? 0)) * progress);
      const path = linePath(now, height);
      shown.current = now;
      line.current?.setAttribute("d", path);
      area.current?.setAttribute("d", path + areaEnd);
    };
    if (reducedMotion) {
      draw(1);
      return;
    }
    const animation = animate(0, 1, { duration: seconds, ease: [0, 0, 0, 1], onUpdate: draw });
    return () => animation.stop();
  }, [levels, height, areaEnd, seconds, reducedMotion]);

  return (
    <svg aria-hidden viewBox={`0 0 ${WIDTH} ${height}`} preserveAspectRatio="none" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={`${id}color`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={WIDTH} y2="0">
          <stop offset="0" stopColor="var(--curve-1)" />
          <stop offset="0.35" stopColor="var(--curve-2)" />
          <stop offset="0.65" stopColor="var(--curve-3)" />
          <stop offset="1" stopColor="var(--curve-4)" />
        </linearGradient>
        {areaFill === "fading" && (
          <>
            <linearGradient id={`${id}fade`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.1" stopColor="white" stopOpacity="0.85" />
              <stop offset="0.85" stopColor="white" stopOpacity="0.04" />
            </linearGradient>
            <mask id={`${id}mask`} maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={height}>
              <rect width={WIDTH} height={height} fill={`url(#${id}fade)`} />
            </mask>
          </>
        )}
      </defs>
      {children}
      <path
        ref={area}
        data-pulse
        className={areaFill === "even" ? "opacity-[calc(0.2+var(--pulse,0)*0.25)]" : "opacity-[calc(0.8+var(--pulse,0)*0.2)]"}
        d={firstPath + areaEnd}
        fill={`url(#${id}color)`}
        mask={areaFill === "fading" ? `url(#${id}mask)` : undefined}
      />
      <path ref={line} d={firstPath} fill="none" stroke={`url(#${id}color)`} strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
