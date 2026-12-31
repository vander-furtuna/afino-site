import { describe, expect, it } from "vitest";

import reference from "../../../../tests/fixtures/core-curves.json";
import { FACTORY_PRESETS } from "../constants/factory-presets.constant";
import { applyMix, curveDb, preGainDb, spreadFrequencies } from "./curve.rule";

// As frequências e os valores saíram do código C++ do programa (docs/testing.md).
const REFERENCE_HZ = [20, 45, 105, 230, 500, 1000, 2500, 5000, 9000, 14_000, 20_000];

describe("curva comparada com o motor do Afino", () => {
  it("tem os mesmos presets, na mesma ordem", () => {
    expect(FACTORY_PRESETS.map(({ name, use, bands }) => ({ name, use, bands }))).toEqual(
      reference.presets.map(({ name, use, bands }) => ({ name, use, bands })),
    );
  });

  it.each(reference.presets)("$name: curva e volume iguais aos do programa", ({ bands, cases }) => {
    for (const { curveDb: expected, preGainDb: expectedPreGain, ...mix } of cases) {
      const mixed = applyMix(bands as Parameters<typeof applyMix>[0], mix);
      const got = curveDb(mixed, REFERENCE_HZ);
      expect(got).toHaveLength(expected.length);
      got.forEach((value, i) => expect(value).toBeCloseTo(expected[i] ?? Number.NaN, 3));
      expect(preGainDb(mixed)).toBeCloseTo(expectedPreGain, 3);
    }
  });
});

describe("limites", () => {
  it("sem filtros, a curva é reta e o volume não muda", () => {
    expect(curveDb([], [20, 1000, 20_000])).toEqual([0, 0, 0]);
    expect(preGainDb([])).toBeCloseTo(0);
  });

  it("uma curva que só abaixa não mexe no volume", () => {
    expect(preGainDb([{ kind: "bell", hz: 1000, gainDb: -6, q: 1 }])).toBeCloseTo(0, 2);
  });

  it("espalha as frequências de 20 Hz a 20 kHz", () => {
    const [first, middle, last] = spreadFrequencies(3);
    expect(first).toBe(20);
    expect(middle).toBeCloseTo(632.46, 1);
    expect(last).toBeCloseTo(20_000);
  });
});
