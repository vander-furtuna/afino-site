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
        className="focus-ring border-control-border bg-control grid size-5 place-items-center rounded-full border shadow-sm"
      >
        <span className="bg-primary size-2.5 rounded-full transition-transform duration-150 group-hover:scale-125 group-active:scale-90" />
      </SliderPrimitive.Thumb>
    </SliderPrimitive.Root>
  );
}

export { Slider };
