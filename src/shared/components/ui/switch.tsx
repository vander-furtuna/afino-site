"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "@/shared/utils/cn.util";

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "focus-ring group block h-5 w-10 shrink-0 cursor-pointer rounded-full",
        className,
      )}
      {...props}
    >
      {/* Uma figura só, para o círculo e a moldura terem sempre o mesmo centro. */}
      <svg aria-hidden viewBox="0 0 40 20" className="block h-5 w-10">
        <rect
          x="0.5"
          y="0.5"
          width="39"
          height="19"
          rx="9.5"
          className="stroke-track group-data-[state=checked]:fill-primary group-data-[state=checked]:stroke-primary fill-transparent transition-[fill,stroke] duration-150"
        />
        <circle
          cy="10"
          className="fill-muted-foreground group-data-[state=checked]:fill-primary-foreground transition-[r,cx,fill] duration-150 [cx:10px] [r:6px] group-hover:[r:7px] group-data-[state=checked]:[cx:30px]"
        />
      </svg>
    </SwitchPrimitive.Root>
  );
}

export { Switch };
