import type { Band, BandKind } from "./preset.entity";

export interface Coefficients {
  b0: number;
  b1: number;
  b2: number;
  a1: number;
  a2: number;
}

type RawCoefficients = readonly [b0: number, b1: number, b2: number, a0: number, a1: number, a2: number];

/** Fórmulas do Audio EQ Cookbook (W3C), iguais às de `src/core/filters.h` no programa. */
const DESIGNS: Record<BandKind, (c: number, alpha: number, a: number) => RawCoefficients> = {
  bell: (c, alpha, a) => [1 + alpha * a, -2 * c, 1 - alpha * a, 1 + alpha / a, -2 * c, 1 - alpha / a],
  "low-shelf": (c, alpha, a) => {
    const s = 2 * Math.sqrt(a) * alpha;
    return [
      a * (a + 1 - (a - 1) * c + s),
      2 * a * (a - 1 - (a + 1) * c),
      a * (a + 1 - (a - 1) * c - s),
      a + 1 + (a - 1) * c + s,
      -2 * (a - 1 + (a + 1) * c),
      a + 1 + (a - 1) * c - s,
    ];
  },
  "high-shelf": (c, alpha, a) => {
    const s = 2 * Math.sqrt(a) * alpha;
    return [
      a * (a + 1 + (a - 1) * c + s),
      -2 * a * (a - 1 + (a + 1) * c),
      a * (a + 1 + (a - 1) * c - s),
      a + 1 - (a - 1) * c + s,
      2 * (a - 1 - (a + 1) * c),
      a + 1 - (a - 1) * c - s,
    ];
  },
  "high-pass": (c, alpha) => [(1 + c) / 2, -(1 + c), (1 + c) / 2, 1 + alpha, -2 * c, 1 - alpha],
};

/** Os coeficientes de um filtro para uma taxa de amostragem. Servem para desenhar a curva e para tocar o som. */
export function designBand(band: Band, rate: number): Coefficients {
  const w = (2 * Math.PI * band.hz) / rate;
  const [b0, b1, b2, a0, a1, a2] = DESIGNS[band.kind](
    Math.cos(w),
    Math.sin(w) / (2 * band.q),
    10 ** (band.gainDb / 40),
  );
  return { b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0 };
}
