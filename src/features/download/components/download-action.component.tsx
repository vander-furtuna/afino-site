import { DownloadSimpleIcon } from "@phosphor-icons/react/ssr";

import type { ReactNode } from "react";

import { Button } from "@/shared/components/ui/button";

import type { Release } from "../types/release.type";

/** O botão de baixar, com outra ação ao lado em `children`. Sem versão publicada, ele aparece desligado e diz por quê. */
export function DownloadAction({ release, id, children }: { release: Release | null; id: string; children?: ReactNode }) {
  const noteId = `${id}-note`;

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {release ? (
          <Button asChild variant="accent" size="lg">
            <a href={release.installerUrl} aria-describedby={noteId}>
              <DownloadSimpleIcon aria-hidden size={20} />
              Baixar a versão beta ({release.installedSize})
            </a>
          </Button>
        ) : (
          <Button variant="accent" size="lg" disabled aria-describedby={noteId}>
            <DownloadSimpleIcon aria-hidden size={20} />
            Baixar a versão beta
          </Button>
        )}
        {children}
      </div>
      <p id={noteId} className="text-muted-foreground mt-3 max-w-[52ch] text-sm">
        {release ? `Versão ${release.version}, para Windows 11 de 64 bits. Ocupa ${release.installedSize} depois de instalado, e o download tem ${release.downloadSize}.` : "A versão beta ainda não foi publicada."}
      </p>
      {release && (
        <p className="mt-2 text-sm">
          <a href={release.notesUrl} target="_blank" rel="noopener" className="focus-ring rounded-control underline underline-offset-4">
            Notas da versão e SHA-256<span className="sr-only"> (abre em outra aba)</span>
          </a>
        </p>
      )}
    </div>
  );
}
