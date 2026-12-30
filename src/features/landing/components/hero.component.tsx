import Image from "next/image";

import { DownloadAction } from "@/features/download/components/download-action.component";
import { RELEASE } from "@/features/download/constants/release.constant";
import { EqualizerDemo } from "@/features/equalizer-demo/components/equalizer-demo.component";
import { Button } from "@/shared/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 md:pb-20">
      {/* O símbolo do Afino em tamanho grande faz o papel do papel de parede: a janela translúcida deixa ele passar. */}
      <Image
        src="/afino.svg"
        alt=""
        width={900}
        height={900}
        unoptimized
        priority
        className="pointer-events-none absolute -top-10 left-1/2 -z-10 w-[34rem] max-w-none opacity-20 lg:opacity-(--bloom) max-lg:-translate-x-1/4 lg:-top-24 lg:ml-0 lg:w-[56rem]"
      />
      <div className="page pt-16 pb-14 md:pt-24 md:pb-20">
        <h1 className="max-w-[13ch] text-5xl leading-[1.05] tracking-tight md:text-7xl">Ajuste o som do Windows inteiro</h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed md:text-xl">
          O Afino é um equalizador leve e de código aberto para Windows 11. Ele muda o som de tudo o que toca na saída que você escolher.
        </p>
        <div className="mt-8">
          <DownloadAction release={RELEASE} id="hero-download">
            <Button asChild size="lg">
              <a href="#experimentar">Experimentar os presets</a>
            </Button>
          </DownloadAction>
        </div>
      </div>
      <div id="experimentar" className="page scroll-mt-20">
        <EqualizerDemo />
        <p className="text-muted-foreground mt-4 text-sm">
          Esta demonstração desenha a mesma curva do programa. Ela não toca nem muda o som do seu computador.
        </p>
      </div>
    </section>
  );
}
