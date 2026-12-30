"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { CurveShape } from "./curve-shape.component";
import { useEqualizer } from "./equalizer-provider.component";

const HEIGHT = 300;
const RISE_SECONDS = 1.2;

/**
 * A curva escolhida, de ponta a ponta do elemento pai. Ela nasce reta e toma forma quando aparece na tela.
 * É só decoração: a janela do começo descreve a mesma curva.
 */
export function CurveHorizon() {
  const { levels } = useEqualizer();
  const place = useRef<HTMLDivElement>(null);
  const seen = useInView(place, { once: true, amount: 0.35 });
  const [risen, setRisen] = useState(false);
  const [flat] = useState(() => levels.map(() => 0));

  useEffect(() => {
    if (!seen) return;
    const timer = setTimeout(() => setRisen(true), RISE_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [seen]);

  return (
    <div ref={place} className="absolute inset-0">
      <CurveShape levels={seen ? levels : flat} height={HEIGHT} areaBottom={HEIGHT} areaFill="fading" seconds={risen ? 0.3 : RISE_SECONDS} />
    </div>
  );
}
