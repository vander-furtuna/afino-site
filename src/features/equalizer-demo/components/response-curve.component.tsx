"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

const WIDTH = 1000;
const HEIGHT = 300;
const RANGE_DB = 18;
const FREQUENCY_MARKS = [
  { hz: 50, label: "50" },
  { hz: 100, label: "100" },
  { hz: 200, label: "200" },
  { hz: 500, label: "500" },
  { hz: 1000, label: "1k" },
  { hz: 2000, label: "2k" },
  { hz: 5000, label: "5k" },
  { hz: 10_000, label: "10k" },
];
const LEVEL_MARKS = [12, 0, -12];

const xOf = (hz: number) => Math.log10(hz / 20) / 3;
const yOf = (db: number) => (1 - Math.max(-RANGE_DB, Math.min(RANGE_DB, db)) / RANGE_DB) / 2;

function linePath(levels: readonly number[]): string {
  const step = WIDTH / (levels.length - 1);
  return `M${levels.map((db, i) => `${(i * step).toFixed(1)} ${(yOf(db) * HEIGHT).toFixed(1)}`).join("L")}`;
}

const areaPath = (line: string) => `${line}L${WIDTH} ${HEIGHT / 2}L0 ${HEIGHT / 2}Z`;

/** O desenho da curva. `levels` são as alturas em dB, de 20 Hz a 20 kHz na escala do ouvido. */
export function ResponseCurve({ levels, label }: { levels: readonly number[]; label: string }) {
  const gradientId = useId();
  const line = useRef<SVGPathElement>(null);
  const area = useRef<SVGPathElement>(null);
  const shown = useRef(levels);
  const reducedMotion = useReducedMotion();
  // O React desenha só a primeira curva. As seguintes são escritas direto no SVG, quadro a quadro.
  const [firstPath] = useState(() => linePath(levels));

  useEffect(() => {
    const from = shown.current;
    const draw = (progress: number) => {
      const now = levels.map((to, i) => (from[i] ?? 0) + (to - (from[i] ?? 0)) * progress);
      const path = linePath(now);
      shown.current = now;
      line.current?.setAttribute("d", path);
      area.current?.setAttribute("d", areaPath(path));
    };
    if (reducedMotion) {
      draw(1);
      return;
    }
    const animation = animate(0, 1, { duration: 0.3, ease: [0, 0, 0, 1], onUpdate: draw });
    return () => animation.stop();
  }, [levels, reducedMotion]);

  return (
    <figure aria-label={label} className="bg-card rounded-overlay relative h-52 overflow-hidden border sm:h-72">
      <svg aria-hidden viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={WIDTH} y2="0">
            <stop offset="0" stopColor="var(--curve-1)" />
            <stop offset="0.35" stopColor="var(--curve-2)" />
            <stop offset="0.65" stopColor="var(--curve-3)" />
            <stop offset="1" stopColor="var(--curve-4)" />
          </linearGradient>
        </defs>
        <g stroke="var(--grid)" vectorEffect="non-scaling-stroke">
          {FREQUENCY_MARKS.map(({ hz }) => (
            <path key={hz} d={`M${xOf(hz) * WIDTH} 0V${HEIGHT}`} vectorEffect="non-scaling-stroke" />
          ))}
          {LEVEL_MARKS.map((db) => (
            <path key={db} d={`M0 ${yOf(db) * HEIGHT}H${WIDTH}`} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        <path ref={area} d={areaPath(firstPath)} fill={`url(#${gradientId})`} opacity="0.2" />
        <path ref={line} d={firstPath} fill="none" stroke={`url(#${gradientId})`} strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div aria-hidden className="text-muted-foreground text-xs">
        {LEVEL_MARKS.map((db) => (
          <span key={db} className="absolute left-2 -translate-y-full pb-0.5" style={{ top: `${yOf(db) * 100}%` }}>
            {db > 0 ? `+${db}` : db < 0 ? `−${-db}` : 0} dB
          </span>
        ))}
        {FREQUENCY_MARKS.map(({ hz, label: text }) => (
          <span key={hz} className="absolute bottom-1.5 pl-1.5" style={{ left: `${xOf(hz) * 100}%` }}>
            {text}
          </span>
        ))}
      </div>
    </figure>
  );
}
