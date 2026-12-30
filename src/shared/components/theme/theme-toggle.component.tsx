"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";

import { Button } from "@/shared/components/ui/button";

import { THEME_KEY } from "./theme.constant";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Sem armazenamento, a escolha vale até fechar a página.
  }
}

export function ThemeToggle() {
  return (
    <Button variant="subtle" size="icon" aria-label="Trocar entre tema claro e escuro" onClick={toggleTheme}>
      <MoonIcon aria-hidden size={18} className="dark:hidden" />
      <SunIcon aria-hidden size={18} className="hidden dark:block" />
    </Button>
  );
}
