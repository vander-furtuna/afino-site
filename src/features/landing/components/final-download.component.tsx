import Image from "next/image";

import { DownloadAction } from "@/features/download/components/download-action.component";
import { RELEASE } from "@/features/download/constants/release.constant";

export function FinalDownload() {
  return (
    <section className="page pt-8 pb-24 md:pb-32">
      <div className="bg-layer rounded-overlay relative isolate overflow-hidden border px-6 py-14 md:px-14 md:py-20">
        <Image
          data-pulse
          data-reveal
          src="/afino.svg"
          alt=""
          width={560}
          height={560}
          unoptimized
          className="pointer-events-none absolute transform-[scale(calc(1+var(--pulse,0)*0.05))] will-change-transform -right-24 -bottom-40 -z-10 w-[30rem] max-w-none max-md:opacity-25"
        />
        <h2 data-reveal className="max-w-[16ch] text-3xl tracking-tight md:text-5xl">Ouça a diferença no seu computador</h2>
        <div data-reveal className="mt-8">
          <DownloadAction release={RELEASE} id="final-download" />
        </div>
      </div>
    </section>
  );
}
