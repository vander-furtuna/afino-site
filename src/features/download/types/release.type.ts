export interface Release {
  version: string;
  /** Link direto do instalador. */
  installerUrl: string;
  /** Página da versão no GitHub, com as notas e o SHA-256. */
  notesUrl: string;
  /** Tamanho do arquivo baixado, como “16 MB”. */
  downloadSize: string;
  /** Espaço ocupado depois de instalar, como o Windows mostra em Aplicativos. */
  installedSize: string;
}
