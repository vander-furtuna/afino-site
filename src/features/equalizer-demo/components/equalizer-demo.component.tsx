"use client";

import { useState } from "react";

import { AppWindow } from "@/shared/components/window/app-window.component";
import { Slider } from "@/shared/components/ui/slider";
import { Switch } from "@/shared/components/ui/switch";

import { SONGS } from "../constants/songs.constant";
import type { Mix } from "../domain/preset.entity";
import { useBassPulse } from "../hooks/use-bass-pulse.hook";
import { useEqualizerPlayer } from "../hooks/use-equalizer-player.hook";
import { CompareButton } from "./compare-button.component";
import { useEqualizer } from "./equalizer-provider.component";
import { PresetPicker } from "./preset-picker.component";
import { ResponseCurve } from "./response-curve.component";
import { SongCredit } from "./song-credit.component";
import { SongPlayer } from "./song-player.component";

const TONES: { key: keyof Mix; label: string }[] = [
  { key: "bass", label: "Graves" },
  { key: "mid", label: "Médios" },
  { key: "treble", label: "Agudos" },
];

const decimal = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function formatDb(value: number): string {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${decimal.format(Math.abs(value))} dB`;
}

/** Os mesmos avisos do programa. */
function describeVolume(on: boolean, comparing: boolean, preGain: number): string {
  if (!on) return "Som original";
  if (comparing) return "Ouvindo sem efeito";
  if (Math.round(preGain * 10) === 0) return "Sem mudança no volume";
  return `Volume reduzido em ${decimal.format(-preGain)} dB para não distorcer`;
}

export function EqualizerDemo() {
  const { on, setOn, preset, setPreset, mix, setMix, comparing, setComparing, levels, settings } = useEqualizer();
  const [song, setSong] = useState(SONGS[0]);
  const player = useEqualizerPlayer(song, settings);
  useBassPulse(player.status === "playing", player.readBass);

  const setLevel = (key: keyof Mix) => ([value]: number[]) => {
    if (value !== undefined) setMix((current) => ({ ...current, [key]: value }));
  };

  return (
    <>
      <AppWindow>
        <SongPlayer
          song={song}
          status={player.status}
          position={player.position}
          onToggle={player.toggle}
          onSeek={player.seek}
          onSongChange={(next) => {
            setSong(next);
            player.change(next);
          }}
        />
        <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[13rem_minmax(0,1fr)]">
          <div className="relative">
            <PresetPicker selected={preset} onSelect={setPreset} />
          </div>
          <div className="bg-layer min-w-0 border-t p-4 sm:p-6 md:rounded-tl-lg md:border-l">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div key={preset.name} className="animate-swap">
                <h2 className="text-xl sm:text-2xl">{preset.name}</h2>
                <p className="text-muted-foreground text-sm first-letter:uppercase">{preset.use}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 sm:justify-end">
                <label className="flex h-9 items-center gap-3 text-sm">
                  {on ? "Ligado" : "Desligado"}
                  <Switch checked={on} onCheckedChange={setOn} aria-label="Equalizador" />
                </label>
                <CompareButton disabled={!on} onCompare={setComparing} />
              </div>
            </div>
            <ResponseCurve
              levels={levels}
              label={on ? `Curva do preset ${preset.name}, de 20 Hz a 20 kHz` : "Curva reta: o equalizador está desligado"}
            />
            <p className="text-muted-foreground mt-2 text-sm" data-testid="volume-note">
              {describeVolume(on, comparing, settings.preGainDb)}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-4">
              {TONES.map(({ key, label }) => (
                <div key={key}>
                  <p aria-hidden className="flex justify-between text-sm">
                    {label}
                    <span className="text-muted-foreground tabular-nums">{formatDb(mix[key])}</span>
                  </p>
                  <Slider
                    min={-12}
                    max={12}
                    step={0.5}
                    value={[mix[key]]}
                    onValueChange={setLevel(key)}
                    disabled={!on}
                    aria-label={label}
                    aria-valuetext={formatDb(mix[key])}
                  />
                </div>
              ))}
              <div>
                <p aria-hidden className="flex justify-between text-sm">
                  Força do preset
                  <span className="text-muted-foreground tabular-nums">{mix.strength}%</span>
                </p>
                <Slider
                  min={0}
                  max={100}
                  step={5}
                  value={[mix.strength]}
                  onValueChange={setLevel("strength")}
                  disabled={!on}
                  aria-label="Força do preset"
                  aria-valuetext={`${mix.strength}%`}
                />
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
      <p className="text-muted-foreground mt-4 text-sm">
        O teste usa os mesmos filtros do Afino, dentro do navegador, e só muda o som desta página. Com fones, os graves aparecem melhor.
      </p>
      <SongCredit song={song} />
    </>
  );
}
