import type { Band, BandKind, Mix } from "./preset.entity";

const DEFAULT_RATE = 48_000;
const USUAL_RATES = [44_100, 48_000, 96_000];
const LOWEST_HZ = 20;
const HIGHEST_HZ = 20_000;
const PEAK_STEPS = 600;

interface Coefficients {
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

function design(band: Band, rate: number): Coefficients {
  const w = (2 * Math.PI * band.hz) / rate;
  const [b0, b1, b2, a0, a1, a2] = DESIGNS[band.kind](
    Math.cos(w),
    Math.sin(w) / (2 * band.q),
    10 ** (band.gainDb / 40),
  );
  return { b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0 };
}

function responseDb(k: Coefficients, hz: number, rate: number): number {
  const w = (2 * Math.PI * hz) / rate;
  const power = (x: number, y: number, z: number) =>
    (x + y * Math.cos(w) + z * Math.cos(2 * w)) ** 2 + (y * Math.sin(w) + z * Math.sin(2 * w)) ** 2;
  return 10 * Math.log10(Math.max(power(k.b0, k.b1, k.b2), 1e-30) / power(1, k.a1, k.a2));
}

/** A força muda só os ganhos do preset. Os tons entram depois, inteiros. */
export function applyMix(bands: readonly Band[], mix: Mix): Band[] {
  const tones: Band[] = [
    { kind: "low-shelf", hz: 120, gainDb: mix.bass, q: 0.71 },
    { kind: "bell", hz: 1000, gainDb: mix.mid, q: 0.6 },
    { kind: "high-shelf", hz: 5000, gainDb: mix.treble, q: 0.71 },
  ];
  return [...bands.map((band) => ({ ...band, gainDb: (band.gainDb * mix.strength) / 100 })), ...tones].filter(
    ({ kind, gainDb }) => kind === "high-pass" || gainDb !== 0,
  );
}

/** `count` frequências de 20 Hz a 20 kHz, igualmente espaçadas na escala do ouvido. */
export function spreadFrequencies(count: number): number[] {
  return Array.from({ length: count }, (_, i) => LOWEST_HZ * (HIGHEST_HZ / LOWEST_HZ) ** (i / (count - 1)));
}

/** Altura da curva inteira, em dB, em cada frequência pedida. */
export function curveDb(bands: readonly Band[], frequencies: readonly number[], rate = DEFAULT_RATE): number[] {
  const designs = bands.map((band) => design(band, rate));
  return frequencies.map((hz) => designs.reduce((sum, k) => sum + responseDb(k, hz, rate), 0));
}

/** Quanto o programa baixa o volume, em dB (zero ou negativo), para o ponto mais alto da curva não distorcer. */
export function preGainDb(bands: readonly Band[]): number {
  const frequencies = spreadFrequencies(PEAK_STEPS + 1);
  const peaks = USUAL_RATES.map((rate) => Math.max(...curveDb(bands, frequencies, rate)));
  return Math.min(0, -Math.max(...peaks));
}
