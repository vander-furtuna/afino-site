import type { Release } from "../types/release.type";

export const REPOSITORY_URL = "https://github.com/vander-furtuna/afino";

/** A versão que o botão baixa. Atualize a cada publicação, com os tamanhos. Com `null`, o botão fica desligado e os links para o código somem. */
export const RELEASE: Release | null = {
  version: "0.5.0-beta.1",
  url: `${REPOSITORY_URL}/releases/tag/v0.5.0-beta.1`,
  downloadSize: "16 MB",
  installedSize: "65 MB",
};
