export interface Song {
  id: string;
  /** Estilo que aparece na lista. */
  style: string;
  title: string;
  artist: string;
  src: string;
  /** Onde o artista oferece a gravação. */
  sourceUrl: string;
  license: { name: string; url: string };
}
