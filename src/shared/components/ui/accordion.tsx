"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "@/shared/utils/cn.util";

const Accordion = AccordionPrimitive.Root;

function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn("bg-card rounded-control overflow-hidden border", className)} {...props} />;
}

function AccordionTrigger({ children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="font-sans font-normal">
      <AccordionPrimitive.Trigger
        className="focus-ring hover:bg-card-hover group flex min-h-16 w-full items-center justify-between gap-4 px-5 py-3 text-left transition-colors focus-visible:-outline-offset-2"
        {...props}
      >
        {children}
        <CaretDownIcon aria-hidden className="text-muted-foreground size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content className="data-[state=closed]:animate-collapse data-[state=open]:animate-expand overflow-hidden" {...props}>
      <div className="text-muted-foreground bg-layer border-t px-5 py-4 leading-relaxed">{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
