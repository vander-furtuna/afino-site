import type { Song } from "../domain/song.entity";

/** Os trechos têm 60 segundos. A origem e o corte de cada gravação estão em docs/music.md. */
export const SONG_SECONDS = 60;

const CC_BY = { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/deed.pt-br" };
const PUBLIC_DOMAIN = { name: "domínio público", url: "https://creativecommons.org/publicdomain/mark/1.0/deed.pt-br" };
const INCOMPETECH = "https://incompetech.com/music/royalty-free/music.html";

export const SONGS: readonly [Song, ...Song[]] = [
  {
    id: "edm",
    style: "Eletrônica",
    title: "EDM Detection Mode",
    artist: "Kevin MacLeod",
    src: "/music/edm-detection-mode.mp3",
    sourceUrl: INCOMPETECH,
    license: CC_BY,
  },
  {
    id: "pop-rock",
    style: "Pop rock",
    title: "She Dreams in Blue",
    artist: "Josh Woodward",
    src: "/music/she-dreams-in-blue.mp3",
    sourceUrl: "https://www.joshwoodward.com/song/SheDreamsinBlue",
    license: CC_BY,
  },
  {
    id: "hip-hop",
    style: "Hip hop",
    title: "Lewis and Dekalb",
    artist: "Kevin MacLeod",
    src: "/music/lewis-and-dekalb.mp3",
    sourceUrl: INCOMPETECH,
    license: CC_BY,
  },
  {
    id: "funk",
    style: "Funk",
    title: "Funkorama",
    artist: "Kevin MacLeod",
    src: "/music/funkorama.mp3",
    sourceUrl: INCOMPETECH,
    license: CC_BY,
  },
  {
    id: "metal",
    style: "Metal",
    title: "Metalmania",
    artist: "Kevin MacLeod",
    src: "/music/metalmania.mp3",
    sourceUrl: INCOMPETECH,
    license: CC_BY,
  },
  {
    id: "comedy",
    style: "Trilha de vídeo",
    title: "Monkeys Spinning Monkeys",
    artist: "Kevin MacLeod",
    src: "/music/monkeys-spinning-monkeys.mp3",
    sourceUrl: INCOMPETECH,
    license: CC_BY,
  },
  {
    id: "orchestra",
    style: "Orquestra",
    title: "Na gruta do rei da montanha, de Grieg",
    artist: "coleção Musopen",
    src: "/music/grieg-mountain-king.mp3",
    sourceUrl: "https://archive.org/details/MusopenCollectionAsFlac",
    license: PUBLIC_DOMAIN,
  },
];
