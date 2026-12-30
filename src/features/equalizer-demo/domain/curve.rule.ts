import { type Coefficients, designBand } from "./design-band.rule";
import type { Band, Mix } from "./preset.entity";

const DEFAULT_RATE = 48_000;
const USUAL_RATES = [44_100, 48_000, 96_000];
const LOWEST_HZ = 20;
const HIGHEST_HZ = 20_000;
const PEAK_STEPS = 600;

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
  const designs = bands.map((band) => designBand(band, rate));
  return frequencies.map((hz) => designs.reduce((sum, k) => sum + responseDb(k, hz, rate), 0));
}

/** Quanto o programa baixa o volume, em dB (zero ou negativo), para o ponto mais alto da curva não distorcer. */
export function preGainDb(bands: readonly Band[]): number {
  const frequencies = spreadFrequencies(PEAK_STEPS + 1);
  const peaks = USUAL_RATES.map((rate) => Math.max(...curveDb(bands, frequencies, rate)));
  return Math.min(0, -Math.max(...peaks));
}
