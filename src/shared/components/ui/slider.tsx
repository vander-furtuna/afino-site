"use client";

import { Slider as SliderPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "@/shared/utils/cn.util";

/** Um valor só. O nome vai na alça, que é quem recebe o foco. */
function Slider({
  className,
  "aria-label": label,
  "aria-valuetext": valueText,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("group relative flex h-8 w-full touch-none items-center select-none data-disabled:opacity-50", className)}
      {...props}
    >
      <SliderPrimitive.Track className="bg-track relative h-1 w-full grow rounded-full">
        <SliderPrimitive.Range className="bg-primary absolute h-full rounded-full" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={label}
        aria-valuetext={valueText}
        className="focus-ring block size-5 rounded-full"
      >
        {/* Uma figura só, sem sombra: em telas a 125%, a sombra e as medidas quebradas fazem o ponto parecer fora do centro. */}
        <svg aria-hidden viewBox="0 0 20 20" className="block size-5">
          <circle cx="10" cy="10" r="10" className="fill-control" />
          <circle cx="10" cy="10" r="9.5" fill="none" className="stroke-control-edge" />
          <circle cx="10" cy="10" className="fill-primary transition-[r] duration-150 [r:6px] group-hover:[r:7px] group-active:[r:5px]" />
        </svg>
      </SliderPrimitive.Thumb>
    </SliderPrimitive.Root>
  );
}

export { Slider };
