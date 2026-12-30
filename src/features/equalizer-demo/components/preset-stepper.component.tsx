"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

import { type CSSProperties, useState } from "react";

import { Button } from "@/shared/components/ui/button";

import { PRESET_GROUPS } from "../constants/preset-groups.constant";
import { useEqualizer } from "./equalizer-provider.component";

const PRESETS = PRESET_GROUPS.flatMap(({ presets }) => presets);

/** Passa pelos presets sem voltar à janela do começo da página. */
export function PresetStepper() {
  const { on, setOn, preset, setPreset } = useEqualizer();

  const [direction, setDirection] = useState(1);

  const move = (by: number) => () => {
    const index = (PRESETS.indexOf(preset) + by + PRESETS.length) % PRESETS.length;
    setPreset(PRESETS[index] ?? preset);
    setOn(true);
    setDirection(by);
  };

  return (
    <fieldset aria-label="Preset da curva" className="bg-control border-control-border rounded-control flex w-fit items-center border">
      <Button variant="subtle" size="icon" aria-label="Preset anterior" onClick={move(-1)}>
        <CaretLeftIcon aria-hidden size={16} />
      </Button>
      <output className="w-44 overflow-hidden text-center text-sm">
        <span key={on ? preset.name : ""} className="animate-swap block" style={{ "--swap-from": `${direction * 16}px 0` } as CSSProperties}>
          {on ? preset.name : "Som original"}
        </span>
      </output>
      <Button variant="subtle" size="icon" aria-label="Próximo preset" onClick={move(1)}>
        <CaretRightIcon aria-hidden size={16} />
      </Button>
    </fieldset>
  );
}
