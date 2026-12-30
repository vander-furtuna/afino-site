import type { PresetGroup } from "../domain/preset.entity";
import { FACTORY_PRESETS } from "./factory-presets.constant";

const GROUPS: { id: PresetGroup; label: string }[] = [
  { id: "flat", label: "Sem ajuste" },
  { id: "quick", label: "Ajustes rápidos" },
  { id: "traditional", label: "Tradicionais" },
  { id: "professional", label: "Referência" },
];

/** Os presets na ordem em que aparecem na tela, que é diferente da ordem interna do programa. */
export const PRESET_GROUPS = GROUPS.map((group) => ({
  ...group,
  presets: FACTORY_PRESETS.filter((preset) => preset.group === group.id),
}));
