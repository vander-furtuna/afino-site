"use client";

import { createContext, type ReactNode, useContext, useMemo, useState } from "react";

import { FACTORY_PRESETS } from "../constants/factory-presets.constant";
import { applyMix, curveDb, preGainDb, spreadFrequencies } from "../domain/curve.rule";
import type { Mix, Preset } from "../domain/preset.entity";

const FREQUENCIES = spreadFrequencies(161);
const NEUTRAL_MIX: Mix = { strength: 100, bass: 0, mid: 0, treble: 0 };
const INITIAL_PRESET = FACTORY_PRESETS.find(({ name }) => name === "Eletrônica") ?? (FACTORY_PRESETS[0] as Preset);

function useEqualizerState() {
  const [on, setOn] = useState(true);
  const [preset, setPreset] = useState(INITIAL_PRESET);
  const [mix, setMix] = useState(NEUTRAL_MIX);
  const [comparing, setComparing] = useState(false);

  const { levels, settings } = useMemo(() => {
    const bands = on ? applyMix(preset.bands, mix) : [];
    // Na comparação, só os filtros saem. O volume continua o mesmo, porque o som mais alto sempre parece melhor.
    const heard = comparing ? [] : bands;
    return { levels: curveDb(heard, FREQUENCIES), settings: { bands: heard, preGainDb: preGainDb(bands) } };
  }, [on, preset, mix, comparing]);

  return { on, setOn, preset, setPreset, mix, setMix, comparing, setComparing, levels, settings };
}

const EqualizerContext = createContext<ReturnType<typeof useEqualizerState> | null>(null);

/** Guarda as escolhas do equalizador, para a janela e o rodapé mostrarem a mesma curva. */
export function EqualizerProvider({ children }: { children: ReactNode }) {
  return <EqualizerContext value={useEqualizerState()}>{children}</EqualizerContext>;
}

export function useEqualizer() {
  const state = useContext(EqualizerContext);
  if (!state) throw new Error("useEqualizer precisa do EqualizerProvider");
  return state;
}
