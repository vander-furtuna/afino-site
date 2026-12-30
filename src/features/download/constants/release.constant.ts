import type { Release } from "../types/release.type";

export const REPOSITORY_URL = "https://github.com/vander-furtuna/afino";

/**
 * A versão que o botão baixa. `null` enquanto nada foi publicado: o botão fica desligado e os links para o código somem,
 * porque o repositório ainda é privado. Ao publicar, preencha, por exemplo:
 * { version: "0.5.0-beta.1", url: `${REPOSITORY_URL}/releases/tag/v0.5.0-beta.1` }
 */
export const RELEASE: Release | null = null;
