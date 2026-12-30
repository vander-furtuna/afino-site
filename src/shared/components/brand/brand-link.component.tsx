import Image from "next/image";

/** O símbolo e o nome, com link para o começo da página. */
export function BrandLink() {
  return (
    <a href="#inicio" className="focus-ring rounded-control flex items-center gap-2.5 py-1 pr-2">
      <Image src="/afino.svg" alt="" width={28} height={28} unoptimized />
      <span className="font-display text-lg font-semibold">Afino</span>
      <span className="text-muted-foreground text-sm">Beta</span>
    </a>
  );
}
