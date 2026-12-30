"use client";

import { CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react";
import { Select as SelectPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "@/shared/utils/cn.util";

const Select = SelectPrimitive.Root;
const SelectValue = SelectPrimitive.Value;

function SelectTrigger({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      className={cn(
        "focus-ring group border-control-border border-b-control-edge bg-control hover:bg-control-hover active:text-muted-foreground rounded-control flex h-10 w-full items-center justify-between gap-2 border px-3 text-left text-sm transition-colors [&>span]:truncate",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <CaretDownIcon aria-hidden size={14} className="shrink-0 transition-[translate] duration-150 group-active:translate-y-0.5" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

/** Como no Windows, a lista abre com o item escolhido por cima do campo. */
function SelectContent({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn("bg-flyout rounded-overlay shadow-flyout animate-unfold z-40 overflow-hidden border", className)}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="grid h-6 place-items-center">
          <CaretUpIcon aria-hidden size={12} />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="grid h-6 place-items-center">
          <CaretDownIcon aria-hidden size={12} />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

/** Com `description`, passe também o texto do campo em `SelectValue`: sem ele, as duas linhas iriam para lá. */
function SelectItem({ className, children, description, ...props }: React.ComponentProps<typeof SelectPrimitive.Item> & { description?: string }) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "group data-highlighted:bg-selected data-[state=checked]:bg-selected rounded-control relative cursor-pointer px-3 py-2 text-sm outline-none select-none not-first:mt-0.5",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="bg-primary absolute inset-y-0 left-0 my-auto h-4 w-[3px] scale-y-0 rounded-full transition-transform duration-150 group-active:scale-y-60 group-data-[state=checked]:scale-y-100"
      />
      <SelectPrimitive.ItemText>
        {children}
        {description && <span className="text-muted-foreground block text-xs"> {description}</span>}
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue };
