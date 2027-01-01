export interface Release {
  version: string;
  /** Página da versão no GitHub, com o instalador e o SHA-256. */
  url: string;
  /** Tamanho do arquivo baixado, como “16 MB”. */
  downloadSize: string;
  /** Espaço ocupado depois de instalar, como o Windows mostra em Aplicativos. */
  installedSize: string;
}
