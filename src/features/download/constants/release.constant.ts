import type { Release } from "../types/release.type";

export const REPOSITORY_URL = "https://github.com/vander-furtuna/afino";

const VERSION = "0.5.0-beta.1";

/** A versão que o botão baixa. Atualize a cada publicação: `VERSION` e os tamanhos. Com `null`, o botão fica desligado e os links para o código somem. */
export const RELEASE: Release | null = {
  version: VERSION,
  // O GitHub troca o espaço de “Instalar Afino.exe” por um ponto.
  installerUrl: `${REPOSITORY_URL}/releases/download/v${VERSION}/Instalar.Afino.exe`,
  notesUrl: `${REPOSITORY_URL}/releases/tag/v${VERSION}`,
  downloadSize: "16 MB",
  installedSize: "65 MB",
};
