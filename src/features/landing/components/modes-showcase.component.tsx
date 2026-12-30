"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Tabs } from "radix-ui";
import { useState } from "react";

import { AppWindow } from "@/shared/components/window/app-window.component";

import { MODES } from "../constants/modes.constant";

const THEMES = [
  { theme: "light", className: "dark:hidden" },
  { theme: "dark", className: "hidden dark:block" },
];

export function ModesShowcase() {
  const [mode, setMode] = useState<string>(MODES[0].id);

  return (
    <section id="modos" className="page py-14 md:py-20">
      <h2 data-reveal className="max-w-[22ch] text-3xl tracking-tight md:text-5xl">Comece simples e vá até onde quiser</h2>
      <Tabs.Root value={mode} onValueChange={setMode} className="mt-10 grid items-start gap-8 lg:grid-cols-[19rem_1fr] lg:gap-10">
        <Tabs.List aria-label="Modos do programa" className="grid gap-1">
          {MODES.map(({ id, name, description }) => (
            <Tabs.Trigger
              data-reveal
              key={id}
              value={id}
              className="focus-ring hover:bg-selected data-[state=active]:bg-selected rounded-control relative px-5 py-4 text-left transition-colors"
            >
              {mode === id && (
                <motion.span
                  aria-hidden
                  layoutId="mode-indicator"
                  transition={{ duration: 0.2, ease: [0, 0, 0, 1] }}
                  className="bg-primary absolute inset-y-0 left-0 my-auto h-8 w-[3px] rounded-full"
                />
              )}
              <span className="font-display block text-lg font-semibold">{name}</span>
              <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">{description}</span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {MODES.map(({ id, alt }) => (
          <Tabs.Content key={id} value={id} tabIndex={-1} data-reveal className="data-[state=active]:animate-swap">
            <AppWindow>
              {THEMES.map(({ theme, className }) => (
                <Image key={theme} src={`/screens/${id}-${theme}.webp`} alt={alt} width={1482} height={899} unoptimized className={`w-full ${className}`} />
              ))}
            </AppWindow>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  );
}
