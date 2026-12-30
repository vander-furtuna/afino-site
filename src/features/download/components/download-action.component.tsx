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
            <a href={release.url} aria-describedby={noteId}>
              <DownloadSimpleIcon aria-hidden size={20} />
              Baixar a versão beta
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
      <p id={noteId} className="text-muted-foreground mt-3 text-sm">
        {release ? `Versão ${release.version}, para Windows 11 de 64 bits.` : "A versão beta ainda não foi publicada."}
      </p>
    </div>
  );
}
