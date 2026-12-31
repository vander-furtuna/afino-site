export type BandKind = "bell" | "low-shelf" | "high-shelf" | "high-pass";

export interface Band {
  kind: BandKind;
  hz: number;
  gainDb: number;
  q: number;
}

export type PresetGroup = "flat" | "quick" | "traditional" | "professional";

export interface Preset {
  name: string;
  use: string;
  group: PresetGroup;
  bands: readonly Band[];
}

/** Os controles do modo Simples: a força vai de 0 a 100, e os tons, de -12 a +12 dB. */
export interface Mix {
  strength: number;
  bass: number;
  mid: number;
  treble: number;
}
