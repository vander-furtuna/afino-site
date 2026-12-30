"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "@/shared/utils/cn.util";

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "focus-ring group border-track data-[state=checked]:border-primary data-[state=checked]:bg-primary inline-flex h-5 w-10 shrink-0 items-center rounded-full border px-[3px] transition-colors duration-150",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="bg-muted-foreground data-[state=checked]:bg-primary-foreground block size-3 rounded-full transition-transform duration-150 group-hover:scale-115 data-[state=checked]:translate-x-5" />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
