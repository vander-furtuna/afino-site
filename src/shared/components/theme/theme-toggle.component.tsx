"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";

import { Button } from "@/shared/components/ui/button";

import { THEME_KEY } from "./theme.constant";

function switchTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Sem armazenamento, a escolha vale até fechar a página.
  }
}

/** Onde o navegador permite, a página inteira passa de um tema ao outro aos poucos. */
function toggleTheme() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) switchTheme();
  else document.startViewTransition(switchTheme);
}

export function ThemeToggle() {
  return (
    <Button variant="subtle" size="icon" aria-label="Trocar entre tema claro e escuro" onClick={toggleTheme}>
      <MoonIcon aria-hidden size={18} className="animate-pop dark:hidden" />
      <SunIcon aria-hidden size={18} className="animate-pop hidden dark:block" />
    </Button>
  );
}
