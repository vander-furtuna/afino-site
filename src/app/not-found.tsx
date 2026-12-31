import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/shared/components/ui/button";

export const metadata: Metadata = { title: "Página não encontrada | Afino" };

export default function NotFound() {
  return (
    <main className="page grid min-h-svh place-content-center justify-items-start gap-4">
      <h1 className="text-4xl">Esta página não existe</h1>
      <p className="text-muted-foreground">O endereço pode ter mudado ou ter sido digitado errado.</p>
      <Button asChild variant="accent">
        <Link href="/">Ir para o início</Link>
      </Button>
    </main>
  );
}
