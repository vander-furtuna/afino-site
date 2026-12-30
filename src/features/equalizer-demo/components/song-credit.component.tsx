import type { Song } from "../domain/song.entity";

const LINK = "focus-ring text-link rounded-control underline underline-offset-2";

/** O crédito que a licença de cada gravação pede. */
export function SongCredit({ song: { title, artist, sourceUrl, license } }: { song: Song }) {
  return (
    <p className="text-muted-foreground mt-2 text-sm" data-testid="song-credit">
      Música:{" "}
      <a href={sourceUrl} className={LINK}>
        {title}
      </a>
      , {artist} (
      <a href={license.url} className={LINK}>
        {license.name}
      </a>
      ). Trecho de um minuto, com o volume ajustado.
    </p>
  );
}
