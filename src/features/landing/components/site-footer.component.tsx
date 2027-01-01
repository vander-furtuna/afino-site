import Image from "next/image";

import { RELEASE, REPOSITORY_URL } from "@/features/download/constants/release.constant";
import { CurveHorizon } from "@/features/equalizer-demo/components/curve-horizon.component";
import { PresetStepper } from "@/features/equalizer-demo/components/preset-stepper.component";
import { DeveloperLogo } from "@/shared/components/brand/developer-logo.component";

import { SECTIONS } from "../constants/sections.constant";

const CODE_LINKS = [
  { href: REPOSITORY_URL, label: "Código no GitHub" },
  { href: `${REPOSITORY_URL}/issues/new/choose`, label: "Contar um problema" },
  { href: `${REPOSITORY_URL}/blob/main/LICENSE`, label: "Licença" },
];

const LINKS = [{ href: "#experimentar", label: "Testar com música" }, ...SECTIONS, ...(RELEASE ? CODE_LINKS : [])];

export function SiteFooter() {
  return (
    <footer className="bg-layer overflow-hidden border-t">
      <div className="page pt-16 md:pt-24">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div data-reveal>
            <p className="font-display flex items-center gap-4 text-6xl font-semibold tracking-tight md:gap-5 md:text-8xl">
              <Image src="/afino.svg" alt="" width={104} height={104} unoptimized className="-ml-2 size-16 md:-ml-4 md:size-26" />
              Afino
            </p>
            <p className="text-muted-foreground mt-5 max-w-[38ch] text-lg">Equalizador nativo, leve e de código aberto para Windows 11, em versão beta.</p>
          </div>
          <div data-reveal>
            <p className="text-muted-foreground mb-4 text-sm">Desenvolvido por</p>
            <DeveloperLogo className="w-56 md:w-72" />
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-8 border-t pt-8 md:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Links do rodapé">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              {LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="focus-ring rounded-control link-grow pb-0.5">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <PresetStepper />
        </div>
      </div>
      <div className="relative flex h-[26rem] items-end md:h-[34rem]" data-testid="footer-curve">
        <CurveHorizon />
        <p className="page text-muted-foreground relative pb-8 text-sm">
          Afino, com a licença Apache 2.0. Windows é marca da Microsoft, que não tem relação com este projeto.
        </p>
      </div>
    </footer>
  );
}
