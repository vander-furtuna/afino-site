import { useEffect, useRef } from "react";

import { FACTORY_PRESETS } from "../constants/factory-presets.constant";
import type { Preset, PresetGroup } from "../domain/preset.entity";

const GROUPS: { id: PresetGroup; label: string }[] = [
  { id: "flat", label: "Sem ajuste" },
  { id: "quick", label: "Ajustes rápidos" },
  { id: "traditional", label: "Tradicionais" },
  { id: "professional", label: "Referência" },
];

/** A lista de presets: uma coluna no computador e uma fileira que rola para o lado no celular. */
export function PresetPicker({ selected, onSelect }: { selected: Preset; onSelect: (preset: Preset) => void }) {
  const list = useRef<HTMLDivElement>(null);

  // No celular, o preset inicial pode começar fora da fileira visível. Rola só a lista, nunca a página.
  useEffect(() => {
    const chosen = list.current?.querySelector<HTMLElement>("label:has(:checked)");
    if (list.current && chosen) list.current.scrollLeft = chosen.offsetLeft - 8;
  }, []);

  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Preset</legend>
      <div ref={list} className="scrollbar-hidden relative flex gap-1 overflow-x-auto p-2 md:absolute md:inset-0 md:flex-col md:overflow-x-hidden md:overflow-y-auto">
        {GROUPS.map(({ id, label }) => (
          <fieldset key={id} aria-label={label} className="flex shrink-0 gap-1 md:flex-col md:pb-2">
            <p aria-hidden className="text-muted-foreground hidden px-3 pt-1 pb-1 text-xs md:block">
              {label}
            </p>
            {FACTORY_PRESETS.filter(({ group }) => group === id).map((preset) => (
              <label
                key={preset.name}
                className="hover:bg-selected has-checked:bg-selected has-focus-visible:outline-foreground rounded-control relative flex h-9 shrink-0 cursor-pointer items-center px-3 text-sm whitespace-nowrap transition-colors has-focus-visible:outline-2 has-focus-visible:-outline-offset-2"
              >
                <input
                  type="radio"
                  name="preset"
                  value={preset.name}
                  checked={preset === selected}
                  onChange={() => onSelect(preset)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  className="bg-primary absolute bottom-0 left-1/2 h-[3px] w-4 -translate-x-1/2 scale-0 rounded-full transition-transform duration-150 peer-checked:scale-100 md:top-1/2 md:bottom-auto md:left-0 md:h-4 md:w-[3px] md:translate-x-0 md:-translate-y-1/2"
                />
                {preset.name}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
    </fieldset>
  );
}
