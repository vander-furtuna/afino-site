import { CaretDownIcon, PauseIcon, PlayIcon } from "@phosphor-icons/react";

import { Button } from "@/shared/components/ui/button";
import { Slider } from "@/shared/components/ui/slider";

import { SONG_SECONDS, SONGS } from "../constants/songs.constant";
import type { Song } from "../domain/song.entity";
import type { PlayerStatus } from "../hooks/use-equalizer-player.hook";

function formatTime(seconds: number): string {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

interface SongPlayerProps {
  song: Song;
  status: PlayerStatus;
  position: number;
  onToggle: () => void;
  onSongChange: (song: Song) => void;
  onSeek: (seconds: number) => void;
}

export function SongPlayer({ song, status, position, onToggle, onSongChange, onSeek }: SongPlayerProps) {
  const active = status === "playing" || status === "loading";

  return (
    <div className="border-t px-4 py-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:flex-nowrap">
        <Button variant="accent" size="icon" className="rounded-full" aria-label={active ? "Pausar" : "Tocar"} onClick={onToggle}>
          {active ? (
            <PauseIcon key="pause" aria-hidden weight="fill" size={18} className="animate-pop" />
          ) : (
            <PlayIcon key="play" aria-hidden weight="fill" size={18} className="animate-pop" />
          )}
        </Button>
        <div className="relative min-w-0 flex-1 sm:max-w-80">
          <select
            aria-label="Música"
            value={song.id}
            onChange={({ target }) => {
              const next = SONGS.find(({ id }) => id === target.value);
              if (next) onSongChange(next);
            }}
            className="focus-ring border-control-border border-b-control-edge bg-control hover:bg-control-hover rounded-control h-10 w-full cursor-pointer appearance-none truncate border pr-9 pl-3 text-sm"
          >
            {SONGS.map(({ id, style, title }) => (
              <option key={id} value={id}>
                {style}: {title}
              </option>
            ))}
          </select>
          <CaretDownIcon aria-hidden size={14} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" />
        </div>
        <div className="flex w-full items-center gap-3 sm:w-auto sm:flex-1">
          <Slider
            min={0}
            max={SONG_SECONDS}
            step={1}
            value={[Math.min(position, SONG_SECONDS)]}
            onValueChange={([value]) => value !== undefined && onSeek(value)}
            aria-label="Posição na música"
            aria-valuetext={`${formatTime(position)} de ${formatTime(SONG_SECONDS)}`}
          />
          <span aria-hidden className="text-muted-foreground shrink-0 text-xs tabular-nums">
            {formatTime(position)} / {formatTime(SONG_SECONDS)}
          </span>
        </div>
      </div>
      <output className="block text-sm not-empty:mt-2">
        {status === "failed" ? "Não consegui tocar esta música neste navegador. Tente de novo ou escolha outra." : null}
      </output>
    </div>
  );
}
