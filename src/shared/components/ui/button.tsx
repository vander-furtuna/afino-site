import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type * as React from "react";

import { cn } from "@/shared/utils/cn.util";

const buttonVariants = cva(
  "focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-control border font-normal whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.97] disabled:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        accent: "border-black/10 border-b-black/30 bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80 disabled:border-transparent disabled:bg-disabled disabled:text-disabled-foreground",
        standard: "border-control-border border-b-control-edge bg-control text-foreground hover:bg-control-hover active:text-muted-foreground disabled:opacity-60",
        subtle: "border-transparent text-foreground hover:bg-selected active:text-muted-foreground",
      },
      size: { default: "h-9 px-4 text-sm", lg: "h-11 px-6 text-base", icon: "size-10" },
    },
    defaultVariants: { variant: "standard", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";

  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
