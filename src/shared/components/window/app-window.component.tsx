import { MinusIcon, SquareIcon, XIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn.util";

/** A moldura de uma janela do Windows 11. Os botões do canto são só desenho. */
export function AppWindow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("bg-acrylic rounded-overlay shadow-window overflow-hidden border backdrop-blur-3xl backdrop-saturate-150", className)}>
      <div aria-hidden className="flex h-9 items-center gap-2 pl-4 text-xs">
        <Image src="/afino.svg" alt="" width={16} height={16} unoptimized />
        <span>Afino</span>
        <span className="text-muted-foreground">Beta</span>
        <span className="ml-auto flex [&>span]:grid [&>span]:h-9 [&>span]:w-11 [&>span]:place-items-center">
          <span><MinusIcon size={12} /></span>
          <span><SquareIcon size={11} /></span>
          <span><XIcon size={12} /></span>
        </span>
      </div>
      {children}
    </div>
  );
}
